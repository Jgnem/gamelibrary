(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=512,t={10:new URL(``+new URL(`sym-10-DM-ERmk7.webp`,import.meta.url).href,``+import.meta.url).href,J:new URL(``+new URL(`sym-j-BcoQnH6m.webp`,import.meta.url).href,``+import.meta.url).href,Q:new URL(``+new URL(`sym-q-jCnQYJ3Z.webp`,import.meta.url).href,``+import.meta.url).href,K:new URL(``+new URL(`sym-k-DJK48TS8.webp`,import.meta.url).href,``+import.meta.url).href,A:new URL(``+new URL(`sym-a-DQOLcnEM.webp`,import.meta.url).href,``+import.meta.url).href,hay:new URL(``+new URL(`sym-haybale-CV6asMJg.webp`,import.meta.url).href,``+import.meta.url).href,cas:new URL(``+new URL(`sym-cas-S7zNd2eY.webp`,import.meta.url).href,``+import.meta.url).href,pit:new URL(``+new URL(`sym-pit-BcCJqExA.webp`,import.meta.url).href,``+import.meta.url).href,dog:new URL(``+new URL(`sym-dog-PHwcebxo.webp`,import.meta.url).href,``+import.meta.url).href,wld:new URL(``+new URL(`sym-wld-BoZiHdcU.webp`,import.meta.url).href,``+import.meta.url).href},n=new URL(``+new URL(`bottle-tile-D4kvrpA-.webp`,import.meta.url).href,``+import.meta.url).href,r=new URL(``+new URL(`background-desktop-muted-DIs2zQyC.webp`,import.meta.url).href,``+import.meta.url).href,i=new URL(``+new URL(`background-mobile-final-OXyc5S_l.webp`,import.meta.url).href,``+import.meta.url).href;function a(e){return new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error(`Failed to load asset: ${e}`)),r.src=e})}function o(t){let n=Math.min(1,e/Math.max(t.width,t.height)),r=Math.max(1,Math.round(t.width*n)),i=Math.max(1,Math.round(t.height*n)),a=document.createElement(`canvas`);a.width=r,a.height=i;let o=a.getContext(`2d`,{willReadFrequently:!0});o.drawImage(t,0,0,r,i);let s=o.getImageData(0,0,r,i),c=s.data;if([[1,1],[r-2,1],[1,i-2],[r-2,i-2]].map(([e,t])=>c[(t*r+e)*4+3]).every(e=>e<8))return{canvas:a,w:r,h:i};let l=0,u=0,d=0;for(let[e,t]of[[1,1],[r-2,1],[1,i-2],[r-2,i-2]]){let n=(t*r+e)*4;l+=c[n],u+=c[n+1],d+=c[n+2]}l/=4,u/=4,d/=4;let f=u>140&&u>l*1.6&&u>d*1.6,p=(f?150:70)**2,m=e=>{let t=c[e]-l,n=c[e+1]-u,r=c[e+2]-d;return t*t+n*n+r*r},h=new Uint8Array(r*i);if(f)for(let e=0;e<r*i;e+=1)m(e*4)<p&&(h[e]=1);else{let e=new Int32Array(r*i),t=0,n=0,a=t=>{!h[t]&&m(t*4)<p&&(h[t]=1,e[n++]=t)};for(let e=0;e<r;e+=1)a(e),a((i-1)*r+e);for(let e=0;e<i;e+=1)a(e*r),a(e*r+(r-1));for(;t<n;){let n=e[t++],o=n%r;o>0&&a(n-1),o<r-1&&a(n+1),n>=r&&a(n-r),n<r*(i-1)&&a(n+r)}}for(let e=0;e<r*i;e+=1){let t=e*4;if(h[e]){c[t+3]=0;continue}let n=e%r;if((n>0&&h[e-1]||n<r-1&&h[e+1]||e>=r&&h[e-r]||e<r*(i-1)&&h[e+r])&&(c[t+3]=Math.min(c[t+3],150),f)){let e=Math.max(c[t],c[t+2])+24;c[t+1]>e&&(c[t+1]=e)}}o.putImageData(s,0,0);let g=r,_=i,v=-1,y=-1;for(let e=0;e<i;e+=1)for(let t=0;t<r;t+=1)c[(e*r+t)*4+3]>8&&(t<g&&(g=t),t>v&&(v=t),e<_&&(_=e),e>y&&(y=e));if(v<0)return{canvas:a,w:r,h:i};let b=v-g+1,x=y-_+1,S=document.createElement(`canvas`);return S.width=b,S.height=x,S.getContext(`2d`).drawImage(a,g,_,b,x,0,0,b,x),{canvas:S,w:b,h:x}}function s(e){let{canvas:t,w:n,h:r}=e,i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`,{willReadFrequently:!0});a.drawImage(t,0,0);let o=a.getImageData(0,0,n,r),s=o.data;for(let e=0;e<s.length;e+=4){let t=(s[e]*.3+s[e+1]*.59+s[e+2]*.11)*.72;s[e]=t,s[e+1]=t,s[e+2]=t}return a.putImageData(o,0,0),{canvas:i,w:n,h:r}}function c(e,[t,n,r],i=.55){let{canvas:a,w:o,h:s}=e,c=document.createElement(`canvas`);c.width=o,c.height=s;let l=c.getContext(`2d`,{willReadFrequently:!0});l.drawImage(a,0,0);let u=l.getImageData(0,0,o,s),d=u.data;for(let e=0;e<d.length;e+=4){let a=(d[e]*.3+d[e+1]*.59+d[e+2]*.11)/255;d[e]=d[e]*(1-i)+t*a*i,d[e+1]=d[e+1]*(1-i)+n*a*i,d[e+2]=d[e+2]*(1-i)+r*a*i}return l.putImageData(u,0,0),{canvas:c,w:o,h:s}}var l={symbols:new Map,bottleTile:null,bottleTileEmpty:null,bottleTileBeer:null,bottleTileWine:null,bottleTileMoonshine:null,bottleTileJug:null,bottleTileBarrel:null};async function u(){let e=Object.entries(t),[r,i]=await Promise.all([Promise.all(e.map(([,e])=>a(e))),a(n)]);e.forEach(([e],t)=>{l.symbols.set(String(e),o(r[t]))}),l.bottleTile=o(i),l.bottleTileEmpty=s(l.bottleTile),l.bottleTileBeer=c(l.bottleTile,[255,176,46]),l.bottleTileWine=c(l.bottleTile,[168,32,72]),l.bottleTileMoonshine=c(l.bottleTile,[255,244,200],.7),l.bottleTileJug=c(l.bottleTile,[214,128,36],.65),l.bottleTileBarrel=c(l.bottleTile,[255,96,24],.75)}function d(e){return l.symbols.get(String(e))||null}function f(e=`closed`){return e===`empty`?l.bottleTileEmpty:e===`beer`?l.bottleTileBeer:e===`wine`?l.bottleTileWine:e===`moonshine`?l.bottleTileMoonshine:e===`jug`?l.bottleTileJug:e===`barrel`?l.bottleTileBarrel:l.bottleTile}function p(e,t,n,r,i,a,o={}){if(!t)return;let{alpha:s=1,scaleX:c=1,scaleY:l=1,shadow:u=null}=o,d=Math.min(i/t.w,a/t.h),f=t.w*d*c,p=t.h*d*l;e.save(),e.globalAlpha=s,u&&(e.shadowColor=u.color,e.shadowBlur=u.blur,e.shadowOffsetY=u.offsetY||0),e.drawImage(t.canvas,n-f/2,r-p/2,f,p),e.restore()}function m(e,t,n,r,i={}){e.save(),e.translate(t,n),e.scale((i.sx??1)*(i.scale??1),(i.sy??1)*(i.scale??1)),e.globalAlpha*=i.alpha??1;let a=r,o=e.createLinearGradient(0,-a*.4,0,a*.4);o.addColorStop(0,`#fff0a0`),o.addColorStop(.5,`#e9ad32`),o.addColorStop(1,`#875010`),e.fillStyle=`#273a19`,e.strokeStyle=o,e.lineWidth=a*.045,e.beginPath(),e.roundRect(-a*.42,-a*.42,a*.84,a*.84,a*.08),e.fill(),e.stroke(),e.fillStyle=`#d5a465`,e.strokeStyle=`#71451e`,e.lineWidth=a*.022,e.beginPath(),e.moveTo(-a*.12,-a*.29),e.lineTo(a*.12,-a*.29),e.lineTo(a*.075,-a*.16),e.bezierCurveTo(a*.36,a*.13,a*.24,a*.22,0,a*.22),e.bezierCurveTo(-a*.24,a*.22,-a*.36,a*.13,-a*.075,-a*.16),e.closePath(),e.fill(),e.stroke(),e.beginPath(),e.moveTo(-a*.1,-a*.15),e.lineTo(a*.1,-a*.15),e.stroke(),e.fillStyle=`#fff0a0`;for(let[t,n,r]of[[-.08,.01,-.5],[.08,.03,.5],[0,.11,.2]])e.beginPath(),e.ellipse(a*t,a*n,a*.026,a*.05,r,0,Math.PI*2),e.fill();e.font=`900 ${a*.16}px system-ui, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=`#fff0a0`,e.fillText(`BONUS`,0,a*.32),e.restore()}function h(e,t,n,r,i={}){e.save(),e.translate(t,n),e.scale(i.scaleX??1,i.scaleY??1),e.globalAlpha*=i.alpha??1,e.fillStyle=`#65491f`,e.strokeStyle=`#e9bd5a`,e.lineWidth=r*.025,e.beginPath(),e.roundRect(-r*.34,-r*.32,r*.68,r*.64,r*.12),e.fill(),e.stroke();for(let[t,n,i]of[[-.16,-.1,-.5],[.03,-.13,.4],[.18,.02,-.3],[-.11,.13,.6],[.07,.15,-.6]])e.fillStyle=`#ffe2a0`,e.beginPath(),e.ellipse(r*t,r*n,r*.038,r*.085,i,0,Math.PI*2),e.fill();e.restore()}var g={gray:{top:`#b89468`,bottom:`#777d84`,text:`#23262a`},amber:{top:`#ffcf5c`,bottom:`#cf7d05`,text:`#4d3100`},green:{top:`#74dd80`,bottom:`#239a33`,text:`#08340f`},purple:{top:`#bd66e0`,bottom:`#67248c`,text:`#ffffff`},orange:{top:`#ffb759`,bottom:`#dd6300`,text:`#4f2400`}},_={10:{color:`gray`,label:`10`},J:{color:`gray`,label:`J`},Q:{color:`gray`,label:`Q`},K:{color:`gray`,label:`K`},A:{color:`gray`,label:`A`},hay:{color:`amber`,label:`Hay`},cas:{color:`amber`,label:`Cas`},pit:{color:`green`,label:`Pit`},dog:{color:`green`,label:`Dog`},wld:{color:`purple`,label:`CHICK`},hen:{color:`orange`,label:`Hen`}},v={haystack:`hay`,cassava:`cas`,pitchfork:`pit`,dog:`dog`,wild:`wld`,chicken:`wld`,hen:`hen`};function y(e){let t=String(e);if(_[t])return _[t];let n=v[t.toLowerCase()];return n&&_[n]?_[n]:{color:`gray`,label:t}}var b=null;function x(e){b=Math.max(.1,Math.round(e*100)/100)}function S(){return b??(typeof window<`u`&&window.devicePixelRatio||1)}function C(e,t){if(typeof document<`u`&&document.createElement){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}if(typeof OffscreenCanvas<`u`)return new OffscreenCanvas(e,t);throw Error(`No canvas factory available.`)}function ee(e,t,n,r,i,a){let o=Math.min(a,r/2,i/2);e.beginPath(),e.moveTo(t+o,n),e.arcTo(t+r,n,t+r,n+i,o),e.arcTo(t+r,n+i,t,n+i,o),e.arcTo(t,n+i,t,n,o),e.arcTo(t,n,t+r,n,o),e.closePath()}var te=new Map;function ne(e,t,n){let r=Math.max(D,O),i=Math.ceil(r*.2),a=r+i*2,o=C(Math.round(a*n),Math.round(a*n)),s=o.getContext(`2d`);s.scale(n,n);let c=y(e),l=g[c.color]||g.gray,u=D*.94,f=O*.94,p=Math.min(u,f),m=i+r/2,h=i+r/2,b=String(e),x=d(_[b]?b:v[b.toLowerCase()]||b);if(x){let e=c.color===`gray`,t=b===`pit`?1.18:e?.64:1,n=Math.min(u/x.w,f/x.h)*t,r=1.1,l=Math.min(x.w*n*r,u),d=Math.min(x.h*n*r,f);return s.save(),e&&(s.filter=`saturate(45%)`),s.shadowColor=`rgba(0,0,0,0.55)`,s.shadowBlur=p*.08,s.shadowOffsetY=p*.03,s.drawImage(x.canvas,m-l/2,h-d/2,l,d),s.restore(),{canvas:o,sprite:a,margin:i}}let S=p*.24;s.font=`700 ${Math.round(S)}px system-ui, sans-serif`,s.textAlign=`center`,s.textBaseline=`middle`;let ee=p*.94;return s.save(),s.shadowColor=`rgba(0,0,0,0.35)`,s.shadowBlur=S*.12,s.shadowOffsetY=S*.06,s.lineJoin=`round`,s.lineWidth=Math.max(1,S*.06),s.strokeStyle=`rgba(0,0,0,0.35)`,s.strokeText(c.label,m,h,ee),s.restore(),s.fillStyle=l.top,s.fillText(c.label,m,h,ee),{canvas:o,sprite:a,margin:i}}function re(e,t){let n=S(),r=`${e}|${t}|${n}`,i=te.get(r);return i||(i=ne(e,t,n),te.set(r,i)),i}function ie(e,t,n,r,i,a={}){if(t==null)return;if(t===`seed`)return h(e,n,r,i,a);if(t===`bonus`)return m(e,n,r,i,{sx:a.scaleX,sy:a.scaleY,alpha:a.alpha});let{scaleX:o=1,scaleY:s=1,alpha:c=1,removing:l=!1,isWild:u=!1,isSticky:d=!1}=a,f=re(t,i),p=f.sprite*o,_=f.sprite*s;e.save(),(c<1||l)&&(e.globalAlpha=(l?.4:1)*c),e.drawImage(f.canvas,n-p/2,r-_/2,p,_),e.restore();let v=i-i*.08*2;if(u){let t=v*.12;e.save(),e.beginPath(),e.arc(n+v/2-t,r-v/2+t,t,0,Math.PI*2),e.fillStyle=g.purple.bottom,e.fill(),e.lineWidth=1.5,e.strokeStyle=`rgba(255,255,255,0.85)`,e.stroke(),e.restore()}d&&oe(e,n,r,i,1,!0)}function ae(e,t,n){let r=t-D/2,i=n-O/2,a=r+D,o=i+O;e.fillStyle=`#1a1209`,e.fillRect(r-.5,i-.5,D+1,O+1);let s=Math.max(1,Math.round(O*.012)),c=s%2==1?.5:0;e.save(),e.lineWidth=s,e.strokeStyle=`rgba(105,63,28,0.72)`,e.beginPath(),e.moveTo(Math.round(a)+c,i),e.lineTo(Math.round(a)+c,o),e.moveTo(r,Math.round(o)+c),e.lineTo(a,Math.round(o)+c),e.stroke(),e.lineWidth=1,e.strokeStyle=`rgba(235,166,78,0.16)`,e.beginPath(),e.moveTo(Math.round(r)+c,i),e.lineTo(Math.round(r)+c,o),e.moveTo(r,Math.round(i)+c),e.lineTo(a,Math.round(i)+c),e.stroke(),e.restore()}function oe(e,t,n,r,i=1,a=!1){let o=r-r*.06*2,s=t-o/2,c=n-o/2,l=o*.2;e.save(),e.globalAlpha=i,e.lineWidth=Math.max(3,r*.07),e.strokeStyle=`#ffd700`,e.shadowColor=`rgba(255,215,0,0.85)`,e.shadowBlur=r*.2,a&&e.setLineDash([r*.12,r*.08]),ee(e,s,c,o,o,l),e.stroke(),e.restore()}var w=1672,T=941,se=6,ce=6,E={x:452,y:192,w:756,h:618},D=E.w/se,O=E.h/ce,k=E.w,A=E.h,le=O,j={x:1216,y:242,w:456,h:700},ue=1,de={x:0,y:0,w,h:T},fe=null;function pe(){return fe?fe.clientWidth/w:1}function me(e){let t=typeof e==`string`?document.querySelector(e):e;if(!t)throw Error(`initStage: container element not found.`);fe=t;let n=localStorage.getItem(`tdf-display-mode`),a=n?n===`mobile`:window.innerHeight>window.innerWidth;a&&(w=941,T=1672,Object.assign(E,{x:24,y:485,w:804,h:720}),Object.assign(j,{x:500,y:900,w:456,h:700}),ue=.8),D=E.w/se,O=E.h/ce,k=E.w,A=E.h,le=O,Object.assign(de,{x:0,y:0,w,h:T}),t.style.position=`relative`,a?(t.style.backgroundImage=`url(${i})`,document.body.style.background=`#11120f`):t.style.backgroundImage=`url(${r})`,t.style.backgroundSize=`100% 100%`,t.style.overflow=`hidden`,t.classList.add(a?`tdf-mobile`:`tdf-desktop`);function o(){let e=a?parseFloat(getComputedStyle(document.body).paddingBottom):0,n=Math.max(1,document.documentElement.clientHeight-e),r=a?E.y*.8:0,i=Math.min(document.documentElement.clientWidth/w,n/(T-r),a?Math.max(1,n-60)/(T-E.y):1/0),o=Math.max(0,T*i-n);t.style.marginTop=`-${o}px`,t.style.setProperty(`--stage-crop-top`,`${o}px`),t.style.width=`${w*i}px`,t.style.height=`${T*i}px`,document.documentElement.style.setProperty(`--tdf-stage-w`,`${Math.round(w*i)}px`),document.documentElement.style.setProperty(`--tdf-stage-h`,`${Math.round(T*i)}px`)}return o(),{stage:t,resizeStage:o}}function he(e,t){if(!fe)throw Error(`mountStageCanvas: initStage must run first.`);let n=document.createElement(`canvas`);t&&(n.className=t),n.style.position=`absolute`,n.style.left=`${e.x/w*100}%`,n.style.top=`${e.y/T*100}%`,n.style.width=`${e.w/w*100}%`,n.style.height=`${e.h/T*100}%`,fe.appendChild(n);let r=n.getContext(`2d`);function i(){n.style.left=`${e.x/w*100}%`,n.style.top=`${e.y/T*100}%`,n.style.width=`${e.w/w*100}%`,n.style.height=`${e.h/T*100}%`;let t=typeof window<`u`&&window.devicePixelRatio||1,i=pe();n.width=Math.max(1,Math.round(e.w*i*t)),n.height=Math.max(1,Math.round(e.h*i*t)),r.setTransform(i*t,0,0,i*t,0,0)}return i(),{canvas:n,ctx:r,resize:i}}function ge(e){let{resizeStage:t}=me(e),n=he(E,`game-grid`);function r(){t(),n.resize();let e=typeof window<`u`&&window.devicePixelRatio||1;x(pe()*e)}return r(),{canvas:n.canvas,ctx:n.ctx,cellSize:le,resize:r,resizeStage:t}}function M(e,t){return{x:t*D+D/2,y:e*O+O/2}}function _e(e){return{x:E.x+e.x,y:E.y+e.y}}var N={cols:6,rows:6},ve=5e3,ye={10:12,J:12,Q:10,K:10,A:8,hay:7,cas:6,pit:5,dog:4,wld:3},be={spawn_chance:.12,min_seeds:2,max_seeds:7,moved_wild_cluster_limit:2},xe={10:[0,0,0,0,.081881,.137805,.219684,.331651,.495413,.717103,.992831,1.378402,1.929738,2.756801,3.583866],J:[0,0,0,0,.081881,.137805,.219684,.331651,.495413,.717103,.992831,1.378402,1.929738,2.756801,3.583866],Q:[0,0,0,0,.109843,.193847,.303689,.469457,.717103,1.04675,1.488245,2.095622,3.032529,4.135202,5.513486],K:[0,0,0,0,.109843,.193847,.303689,.469457,.717103,1.04675,1.488245,2.095622,3.032529,4.135202,5.513486],A:[0,0,0,0,.165886,.27561,.441493,.661297,.992831,1.488245,2.095622,3.032529,4.135202,5.789331,7.719068],hay:[0,0,0,0,.331651,.551336,.882988,1.378402,2.095622,3.032529,4.41093,6.340549,8.821741,12.129881,15.438019],cas:[0,0,0,0,.551336,.936907,1.488245,2.315306,3.583866,5.237994,7.44334,10.751479,14.886682,20.676015,26.465225],pit:[0,0,0,0,.992831,1.654128,2.646958,4.135202,6.340549,9.37296,13.232554,19.021884,26.465225,36.941095,47.416848],dog:[0,0,0,0,1.654128,2.756801,4.41093,6.892006,10.475752,15.438019,22.054296,31.703101,44.108708,61.752074,79.395439]},Se={spawn_chance:.16,count_weights:[{count:1,weight:70},{count:2,weight:20},{count:3,weight:10}]},Ce={buff_values:[{value:3,weight:70},{value:5,weight:25},{value:10,weight:5}]},we={max_value:25,ferment_interval:10,ferment_amount:1},Te={max_steps:7,step_multipliers:[1,1,1,2,2,3,4]},Ee={count:5,shot_chance:1,guaranteed_chickens:3,buffs_persist:!1,bottles_disabled:!0},De=`wld`,Oe=Object.keys(ye),ke=Oe.reduce((e,t)=>e+ye[t],0),Ae=Oe.filter(e=>e!==De),je=Ae.reduce((e,t)=>e+ye[t],0);function Me(e,t){let n=Math.random()*t;for(let t of e)if(n-=ye[t],n<0)return t;return e[e.length-1]}function Ne(){return Me(Oe,ke)}function Pe(){return Array.from({length:N.rows},()=>Array.from({length:N.cols},()=>null))}function Fe(e){return e.map(e=>e.slice())}function Ie(){let e=Pe();for(let t=0;t<N.rows;t+=1)for(let n=0;n<N.cols;n+=1)e[t][n]=Ne();return e}function Le(e,t){let n=[[-1,0],[1,0],[0,-1],[0,1]],r=[];for(let[i,a]of n){let n=e+i,o=t+a;n>=0&&n<N.rows&&o>=0&&o<N.cols&&r.push({row:n,col:o})}return r}function P(e){return`${e.row},${e.col}`}function Re(e){let t=new Map(e.map(e=>[P(e),e])),n=new Set,r=[];for(let i of e){if(n.has(P(i)))continue;let e=[],a=[i];for(n.add(P(i));a.length;){let r=a.pop();e.push(r);for(let e of Le(r.row,r.col)){let r=P(e);t.has(r)&&!n.has(r)&&(n.add(r),a.push(t.get(r)))}}r.push(e)}return r}function ze(e){let t=new Set;for(let n=0;n<N.rows;n+=1)for(let r=0;r<N.cols;r+=1){let i=e[n][r];i!==null&&i!==De&&xe[i]&&t.add(i)}let n=[];for(let r of t){let t=[];for(let n=0;n<N.rows;n+=1)for(let i=0;i<N.cols;i+=1){let a=e[n][i];a===r?t.push({row:n,col:i,isWild:!1}):a===De&&t.push({row:n,col:i,isWild:!0})}for(let e of Re(t)){let t=e.filter(e=>!e.isWild).length;e.length>=5&&t>=1&&n.push({symbol:r,cells:e})}}return n}function Be(e,{sharedWilds:t=[],sharedWildLimit:n=2}={}){let r=ze(e);r.sort((e,t)=>t.cells.length-e.cells.length);let i=new Map,a=new Set(t.map(P)),o=[];for(let e of r){let t=e.cells.filter(e=>!(e.isWild&&(i.get(P(e))||0)>=(a.has(P(e))?n:1)));for(let n of Re(t)){let t=n.filter(e=>!e.isWild).length;if(n.length>=5&&t>=1){for(let e of n)e.isWild&&i.set(P(e),(i.get(P(e))||0)+1);o.push({symbol:e.symbol,cells:n.map(e=>({row:e.row,col:e.col}))})}}}return o}function Ve(e){let t=Pe();for(let n=0;n<N.cols;n+=1){let r=[];for(let t=0;t<N.rows;t+=1)e[t][n]!==null&&r.push(e[t][n]);let i=N.rows-1;for(let e=r.length-1;e>=0;--e,--i)t[i][n]=r[e];for(;i>=0;)t[i][n]=null,--i}return t}function He(e){let t=Fe(e);for(let e=0;e<N.rows;e+=1)for(let n=0;n<N.cols;n+=1)t[e][n]===null&&(t[e][n]=Me(Ae,je));return t}function Ue(e,t=xe){let n=0;for(let r of Be(e)){let e=t[r.symbol];if(!e)continue;let i=Math.min(r.cells.length,e.length-1);n+=e[i]}return n}var We=typeof process<`u`&&process.argv&&process.argv[1];if(We&&decodeURIComponent(import.meta.url).endsWith(We.replace(/\\/g,`/`))){let e=e=>e.map(e=>e.map(e=>String(e??`·`).padStart(3,` `)).join(` `)).join(`
`);for(let t=1;t<=10;t+=1){let n=Ie(),r=Be(n),i=Ue(n);if(console.log(`\n=== Sample grid #${t} ===`),console.log(e(n)),r.length===0)console.log(`clusters: none (no 5+ clusters)`);else{console.log(`clusters: ${r.length}`);for(let e of r)console.log(`  ${e.symbol} × ${e.cells.length}`)}console.log(`total win multiplier: ${i.toFixed(2)}`)}}function F(e,t,n,r=[],i={}){let a=t.length,o=a>0?t[0].length:0;e.clearRect(0,0,k,A);for(let t=0;t<a;t+=1)for(let r=0;r<o;r+=1){let{x:i,y:a}=M(t,r,n);ae(e,i,a,n)}i.drawUnderlay&&i.drawUnderlay(e);for(let r=0;r<a;r+=1)for(let a=0;a<o;a+=1){let{x:o,y:s}=M(r,a,n);(!i.hiddenCells||!i.hiddenCells.has(`${r},${a}`))&&ie(e,t[r][a],o,s,n,{})}for(let t of r||[]){let{x:r,y:i}=M(t.row,t.col,n);oe(e,r,i,n,1)}i.drawOverlay&&i.drawOverlay(e)}var Ge=`tdf-bounce-percent`,Ke=100;try{Ke=Number(globalThis.localStorage?.getItem(Ge)??100)}catch{}var qe=Number.isFinite(Ke)?Math.max(0,Math.min(200,Ke))/100:1;function Je(e){qe=e/100;try{globalThis.localStorage?.setItem(Ge,String(e))}catch{}}var Ye=[{id:`notice`,label:`Chicken spots a bottle`,scene:`drink`},{id:`skid`,label:`Chicken skids into feed`,scene:`sack`},{id:`rack`,label:`Bottle rack sway`,scene:`free`},{id:`stamp`,label:`Multiplier stamp`,scene:`stamp-demo`},{id:`hat`,label:`Farmer loses his hat`,scene:`win-20`},{id:`barn`,label:`Barn window lights up`,scene:`late`},{id:`chaff`,label:`Chaff on landing`},{id:`trails`,label:`Light trails between winning symbols`},{id:`fireflies`,label:`Fireflies during cascades`}],Xe=new Map,Ze=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`);for(let{id:e}of Ye){let t=!0;try{t=globalThis.localStorage?.getItem(`tdf-fx-`+e)!==`off`}catch{}Xe.set(e,t)}function Qe(e){return Xe.get(e)}function I(e){return Xe.get(e)&&!Ze?.matches}function $e(e,t){Xe.set(e,t);try{globalThis.localStorage?.setItem(`tdf-fx-`+e,t?`on`:`off`)}catch{}}function et(e,t,n){let r=n/155;if(r<0||r>=1)return;let i=t.cellSize;e.save(),e.translate(t.x,t.targetY+i*.37),e.globalAlpha=(1-r)*.85,e.fillStyle=`#ffd488`;for(let t=0;t<3;t++){let n=t===1?-1:1,a=n*i*(.14+r*(.12+t*.055)),o=-i*(.13+t*.035)*Math.sin(Math.PI*r);e.beginPath(),e.ellipse(a,o,i*.036,i*.013,n*(.4+r*2),0,Math.PI*2),e.fill()}e.restore()}function tt(e){let t=[];for(let{cells:n}of e){let e=new Set(n.map(({row:e,col:t})=>e+`,`+t));for(let{row:r,col:i}of n)for(let[n,a]of[[r+1,i],[r,i+1]])e.has(n+`,`+a)&&t.push([M(r,i),M(n,a)])}return t}function nt(e,t,n,r){e.save(),e.globalAlpha=Math.sin(Math.PI*r)*.8,e.lineWidth=Math.max(1,n*.024),e.strokeStyle=`#ffdc88`,e.fillStyle=`#fff6cf`;for(let[i,a]of t){let t=i.x+(a.x-i.x)*r,o=i.y+(a.y-i.y)*r;e.beginPath(),e.moveTo(i.x,i.y),e.lineTo(t,o),e.stroke(),e.beginPath(),e.arc(t,o,n*.037,0,Math.PI*2),e.fill()}e.restore()}function rt(e,t,n,r){e.save(),t.forEach(({row:t,col:i})=>{let{x:a,y:o}=M(t,i),s=t*3+i*5,c=Math.sin(s+r*5)*n*.22,l=(.18-r*.68)*n;e.globalAlpha=Math.sin(r*Math.PI)*.24,e.fillStyle=`#d9ff76`,e.beginPath(),e.arc(a+c,o+l,n*.07,0,Math.PI*2),e.fill(),e.globalAlpha*=3,e.fillStyle=`#ffffb0`,e.beginPath(),e.arc(a+c,o+l,n*.025,0,Math.PI*2),e.fill()}),e.restore()}var it=1.14,at=.84,ot=1.14,st=.94,ct=typeof matchMedia==`function`?matchMedia(`(prefers-reduced-motion: reduce)`):null,lt=e=>e*e*(3-2*e),ut={fall:400,ease:ht,spring:!1,bounce:0,settle:0,squash:0},dt={fall:450,ease:gt,spring:!0,bounce:100,settle:130,squash:45},ft={fall:300,ease:gt,spring:!0,bounce:100,settle:130,squash:45},pt=16;function mt(e){return e.fall+(e.spring?e.bounce+e.settle:0)}var L=(e,t,n)=>e+(t-e)*n;function ht(e){return e*e*e}function gt(e){return e*e}function _t(e){return e<.5?2*e*e:1-(-2*e+2)**2/2}function vt(e){return e*(2-e)}function yt(e){return 1-(1-e)**3}var bt=()=>typeof performance<`u`&&performance.now?performance.now():Date.now(),xt=e=>typeof requestAnimationFrame<`u`?requestAnimationFrame(e):setTimeout(()=>e(bt()),pt);function R(e,t){return new Promise(n=>{let r=bt();(function i(){let a=Math.min(1,(bt()-r)/e);t(a),a<1?xt(i):n()})()})}function St(e){return new Promise(t=>setTimeout(t,e))}function Ct(e,t,n,r,i,a,o){return{symbol:e,x:t,startY:n,targetY:r,delay:i,cellSize:a,timing:o}}function wt(e,t){let n=.01,r=(e(Math.min(1,t+n))-e(Math.max(0,t-n)))/(2*n),i=(e(1)-e(1-2*n))/(2*n);return(i>0?Math.min(1,r/i):0)*Math.min(1,(1-t)/.15)}function Tt(e,t,n=dt){let{startY:r,targetY:i}=t,{fall:a,bounce:o,settle:s,squash:c,ease:l}=n,u=ct?.matches??!1,d=n.spring&&!u&&qe>0,f=(n.overshoot??9)*qe,p=(n.bounceBack??6)*qe,m=n.squashX??1.14,h=n.squashY??.84;if(r===i)return{y:i,sx:1,sy:1,settled:!0};if(e<=0)return{y:r,sx:1,sy:1,settled:!1};if(e<a){let t=e/a,n=d?i+f:i,o=1,s=1;if(d){let e=wt(l,t);o=L(1,st,e),s=L(1,ot,e)}if(d&&t>.88){let e=lt((t-.88)/.12);o=L(o,m,e),s=L(s,h,e)}return{y:L(r,n,l(t)),sx:o,sy:s,settled:!1}}if(!d)return{y:i,sx:1,sy:1,settled:!0};let g=e-a,_;if(g<o)_=L(i+f,i-p,vt(g/o));else if(g<o+s){let e=(g-o)/s;if(!n.afterBounce)_=L(i-p,i,yt(e));else if(e<.62)_=L(i-p,i,(e/.62)**2);else{let t=(e-.62)/.38;_=i-n.afterBounce*qe*4*t*(1-t)}}else _=i;let v=1,y=1,b=Math.min(c,o);if(g<b){let e=lt(g/b);v=L(m,1,e),y=L(h,1,e)}else if(g<o){let e=lt((g-b)/(o-b));v=L(1,.96,e),y=L(1,1.06,e)}else if(g<o+s){let e=lt((g-o)/s);v=L(.96,1,e),y=L(1.06,1,e)}return{y:_,sx:v,sy:y,settled:g>=o+s}}function Et(e,{width:t,height:n,drawBackground:r,drawOverlay:i,symbols:a,clip:o=!1,timing:s=dt}){let c=0;for(let e of a){let t=e.delay+mt(e.timing||s);t>c&&(c=t)}let l=(r,c)=>{e.save(),o&&(e.beginPath(),e.rect(0,0,t,n),e.clip()),!c&&i&&i(e,r);for(let t of a){let n=c?{y:t.targetY,sx:1,sy:1}:Tt(r-t.delay,t,t.timing||s);t.draw?t.draw(e,t.x,n.y,t.cellSize,{sx:n.sx,sy:n.sy}):ie(e,t.symbol,t.x,n.y,t.cellSize,{scaleX:n.sx,scaleY:n.sy})}if(!c&&I(`chaff`))for(let t of a){let n=t.timing||s;n.spring&&t.symbol!=null&&t.startY<t.targetY&&et(e,t,r-t.delay-n.fall)}e.restore()};return new Promise(i=>{let a=bt();(function o(){let s=bt()-a;e.clearRect(0,0,t,n),r&&r(e),l(s,!1),s<c?xt(o):(e.clearRect(0,0,t,n),r&&r(e),l(s,!0),i())})()})}function Dt(e,t,n,r=null,i={}){let a=t.length,o=a>0?t[0].length:0;if(a===0||o===0)return Promise.resolve();let s=k,c=A,l=(a+1)*n,u=r?520:0,d=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,f=t.map((e,t)=>d?dt:{...dt,fall:dt.fall+(a-1-t)*15,bounceBack:n*.2,afterBounce:n*.045,settle:185}),p=[],m=[];for(let e=0;e<a;e+=1)for(let a=0;a<o;a+=1){let{x:o,y:s}=M(e,a,n);m.push({x:o,y:s});let c=a*70,d=r&&r[e]?r[e][a]:null;if(d!=null){let t=Ct(d,o,s,s+l,c,n,ut),r=i.exitCellOverrides?.get(`${e},${a}`);r?.symbol!==void 0&&(t.symbol=r.symbol),r?.draw&&(t.draw=r.draw),p.push(t)}let h=i.cellOverrides?i.cellOverrides.get(`${e},${a}`):null,g=Ct(h&&h.symbol!==void 0?h.symbol:t[e][a],o,s-l,s,c+u,n,f[e]);h&&h.draw&&(g.draw=h.draw),p.push(g)}return Et(e,{width:s,height:c,drawBackground:e=>{for(let t of m)ae(e,t.x,t.y,n);i.drawUnderlay&&i.drawUnderlay(e)},drawOverlay:i.drawOverlay,symbols:p,clip:!0})}var Ot=e=>`${e.row},${e.col}`;function kt(e){return e>=20?{top:`#9b641a`,bottom:`#55300d`,edge:`#301909`,light:`#fff3b1`,ink:`#ffc348`,glow:`#ffd064`}:e>=10?{top:`#244879`,bottom:`#142741`,edge:`#09182c`,light:`#d8fcff`,ink:`#65dfff`,glow:`#69dfff`}:{top:`#8d2830`,bottom:`#50151d`,edge:`#300e15`,light:`#ffe0ba`,ink:`#e79a6f`,glow:`#f9a171`}}function At(e,t,n,r,i=1){let a=Math.min(1,Math.max(0,i)),o=r*(.39+.055*(1-a));e.save(),e.globalAlpha*=Math.min(1,a*4),e.lineCap=`round`;for(let[i,a]of[[`#17242b`,.085],[`#f6edcf`,.042]]){e.strokeStyle=i,e.lineWidth=r*a,e.beginPath();for(let r=0;r<4;r++){let i=r*Math.PI/2;e.moveTo(t+Math.cos(i+.2)*o,n+Math.sin(i+.2)*o),e.arc(t,n,o,i+.2,i+Math.PI/2-.2),e.moveTo(t+Math.cos(i)*o*.68,n+Math.sin(i)*o*.68),e.lineTo(t+Math.cos(i)*o*1.12,n+Math.sin(i)*o*1.12)}e.stroke()}e.restore()}function jt(e,t,n,{scale:r=1,alpha:i=1,angle:a=0}={}){let{x:o,y:s}=M(t.row,t.col),c=kt(t.value),l=`×${t.value}`,u=n*(l.length>3?.36:.46);e.save(),e.globalAlpha*=i,e.translate(o,s),e.rotate(a),e.scale(r,r),e.font=`900 ${u}px system-ui, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.lineJoin=`round`,e.strokeStyle=c.edge,e.lineWidth=n*.085,e.strokeText(l,0,1);let d=e.createLinearGradient(0,-u/2,0,u/2);d.addColorStop(0,c.light),d.addColorStop(1,c.ink),e.fillStyle=d,e.fillText(l,0,1),e.restore()}function Mt(e,t,n){e.save(),e.font=`900 ${n*.3}px system-ui, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`;for(let r of t){let t=M(r.row,r.col),i=`×${r.value}`,a=kt(r.value),o=e.measureText(i).width+n*.12,s=t.x+D/2-o-n*.03,c=t.y-n*.47;e.fillStyle=a.edge,e.fillRect(s,c,o,n*.36),e.fillStyle=a.light,e.fillText(i,s+o/2,c+n*.18)}e.restore()}function Nt(e){let t=new Map((e.effectiveBuffs||[]).map(e=>[Ot(e),e])),n=new Set,r=new Set((e.persistentBuffs||[]).map(Ot));return e.tumble.steps.map((i,a)=>{let o=[],s=[],c=(e.boostedClusters||[]).filter(e=>e.step===a),l=0;for(let e of i.clusters){let i=o.length,a=!1;for(let i of e.cells){let e=Ot(i);!t.has(e)||n.has(e)||(n.add(e),a=!0,o.push({...t.get(e),consumed:!r.has(e)}))}a&&c[l]&&s.push({...c[l++],cells:e.cells,applied:o.slice(i)})}return{buffs:o,awards:s}})}function Pt(e,t,n,r,i=1){for(let i of t.buffs)jt(e,i,n,{scale:1+Math.sin(Math.min(1,r*3)*Math.PI)*.15});if(!t.awards.length)return;let a=t.awards[Math.min(t.awards.length-1,Math.floor(r*t.awards.length))],o=a.cells.map(e=>M(e.row,e.col)),s=Math.max(D,Math.min(k-D,o.reduce((e,t)=>e+t.x,0)/o.length)),c=Math.max(n*.2,Math.min(A-n*.35,Math.min(...o.map(e=>e.y))-n*.57)),l=`${(a.baseWin*i).toFixed(2)} × ${a.factor} = ${a.win.toFixed(2)}x`;e.save(),e.font=`900 ${n*.24}px system-ui, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`;let u=Math.min(k-12,e.measureText(l).width+n*.3),d=Math.max(u/2+6,Math.min(k-u/2-6,s));if(I(`stamp`)){let i=r===1?1:r*t.awards.length%1;for(let t of a.applied){let r=M(t.row,t.col);e.save(),e.translate((d-r.x)*i,(c-r.y)*i-Math.sin(i*Math.PI)*n*.32),jt(e,t,n,{scale:1-.4*i,alpha:Math.sin(i*Math.PI)}),e.restore()}}e.fillStyle=`rgba(16, 23, 20, 0.94)`,e.fillRect(d-u/2,c-n*.19,u,n*.38),e.strokeStyle=`#d9c89c`,e.lineWidth=1.5,e.strokeRect(d-u/2,c-n*.19,u,n*.38),e.fillStyle=`#fff3cd`,e.fillText(l,d,c,u-10),e.restore()}function Ft(){let e=document.querySelector(`#stage`);if(!e||e.querySelector(`.barn-window`))return;let t=document.createElement(`div`);t.className=`barn-window`,t.setAttribute(`aria-hidden`,`true`),t.innerHTML=`<svg viewBox="0 0 32 30" preserveAspectRatio="none"><g fill="#463216"><ellipse cx="15" cy="21" rx="8" ry="5"/><circle cx="21" cy="15" r="3.6"/><path d="m23 14 5 2-5 1 M9 20 3 13l1 8 6 3 M13 24v5h2v-5 M18 24v5h2v-5"/></g><path stroke="#6d512e" stroke-width="2" d="M16 0v30M0 13h32"/></svg>`,e.append(t),t.querySelector(`g`).animate([{transform:`translateX(-95%)`},{transform:`translateX(95%)`}],{duration:1100,delay:200,fill:`both`});let n=t.animate([{opacity:0},{opacity:.95,offset:.2},{opacity:.95,offset:.8},{opacity:0}],{duration:1500});n.onfinish=()=>t.remove()}var It=120,Lt=100,Rt=30;function zt(e){return e>=4?{...ft,fall:Math.max(230,ft.fall-35),bounce:120,settle:140,squash:60,overshoot:17,bounceBack:9,squashX:it+.04,squashY:at-.04}:e===3?{...ft,fall:Math.max(230,ft.fall-45),bounce:112,settle:136,squash:53,overshoot:14,bounceBack:8,squashX:it+.025,squashY:at-.025}:e===2?{...ft,fall:Math.max(240,ft.fall-25),bounce:106,settle:130,squash:49,overshoot:12,bounceBack:7,squashX:it+.015,squashY:at-.015}:ft}function Bt(e){return e>=4?160:e===3?140:e===2?125:It}function Vt(e){return e>=4?85:e===3?45:Rt}function Ht(e,t,n){if(e<3)return{x:0,y:0};let r=n*(e>=4?.035:.018)*(1-t*.35);return{x:Math.sin(t*Math.PI*12)*r,y:Math.cos(t*Math.PI*10)*r*.55}}function Ut(e,t,n,r,i){if(t<3)return;let a=t>=4?.18:.09;e.save(),e.globalAlpha=a*(.55+.45*Math.sin(n*Math.PI)),e.fillStyle=t>=4?`#8b5cff`:`#ffd35a`,e.fillRect(0,0,r,i),e.restore()}function Wt(e,t){let n=e.map(e=>e.slice());for(let{row:e,col:r}of t)n[e][r]=null;return He(Ve(n))}async function Gt(e,t,n,r={}){if(!t||t.length===0)return null;let i=t[0].grid.length,a=t[0].grid[0].length,o=k,s=A,c=e=>{for(let t=0;t<i;t+=1)for(let r=0;r<a;r+=1){let{x:i,y:a}=M(t,r,n);ae(e,i,a,n)}},l=null;for(let u=0;u<t.length;u+=1){let d=t[u],f=Number.isFinite(d.cascadeLevel)?d.cascadeLevel:1,p=[...new Map(d.clusters.flatMap(e=>e.cells).map(e=>[`${e.row},${e.col}`,e])).values()],m=d.nextGrid||(u+1<t.length?t[u+1].grid:Wt(d.grid,p));l=m;let h=Bt(f);f===4&&I(`barn`)&&Ft();let g=tt(d.clusters);await R(h,t=>{e.clearRect(0,0,o,s);let l=Ht(f,t,n);e.save(),e.translate(l.x,l.y),c(e),r.drawUnderlay&&r.drawUnderlay(e,t*h);for(let t=0;t<i;t+=1)for(let i=0;i<a;i+=1){let{x:a,y:o}=M(t,i,n);(!r.hiddenCells||!r.hiddenCells.has(`${t},${i}`))&&ie(e,d.grid[t][i],a,o,n,{})}Ut(e,f,t,o,s),I(`trails`)&&nt(e,g,n,t),f>=2&&I(`fireflies`)&&rt(e,p,n,t);let u=.35+.65*Math.abs(Math.sin(t*Math.PI*2));for(let t of p){let{x:r,y:i}=M(t.row,t.col,n);oe(e,r,i,n,u)}r.drawOverlay&&r.drawOverlay(e,t*h),e.restore()}),r.onStepFlash&&r.hiddenWinnerCells?.clear(),r.onStepFlash&&await r.onStepFlash(u,d);let _=new Set(r.hiddenWinnerCells||[]),v=r.buffPresentation?.[u];v?.buffs.length&&await R(Math.max(650,v.awards.length*650),t=>{F(e,d.grid,n,p,{hiddenCells:new Set([...r.hiddenCells||[],..._]),drawUnderlay:r.drawUnderlay,drawOverlay:e=>{Pt(e,v,n,t,d.winMultiplier||1),r.drawOverlay&&r.drawOverlay(e,t*650)}})}),r.onStepResolved&&r.onStepResolved(u,d);let y=Array.from({length:a},()=>new Set);for(let{row:e,col:t}of p)y[t].add(e);let b=[],x=[];for(let e=0;e<a;e+=1){let t=y[e],a=t.size;if(a===0){for(let t=0;t<i;t+=1){let{x:i,y:a}=M(t,e,n);(!r.hiddenCells||!r.hiddenCells.has(`${t},${e}`))&&x.push({symbol:m[t][e],x:i,y:a})}continue}let o=Math.max(...t),s=a*n,c=e*40;for(let t=0;t<i;t+=1){let i=M(t,e,n);t>o?(!r.hiddenCells||!r.hiddenCells.has(`${t},${e}`))&&x.push({symbol:m[t][e],x:i.x,y:i.y}):(!r.hiddenCells||!r.hiddenCells.has(`${t},${e}`))&&b.push(Ct(m[t][e],i.x,i.y-s,i.y,c,n))}}let S=e=>{c(e),r.drawUnderlay&&r.drawUnderlay(e,0);for(let t of x)ie(e,t.symbol,t.x,t.y,n,{})},C=p.filter(e=>!r.hiddenCells||!r.hiddenCells.has(`${e.row},${e.col}`)).filter(e=>!_.has(`${e.row},${e.col}`)).map(e=>{let{x:t,y:r}=M(e.row,e.col,n);return{symbol:d.grid[e.row][e.col],x:t,y:r}});await Et(e,{width:o,height:s,drawBackground:S,drawOverlay:(e,t)=>{let i=Math.max(0,1-t/Lt);if(i>0){let t=(1-i)*n*.35,r=1-(1-i)*.25;for(let a of C)ie(e,a.symbol,a.x,a.y+t,n,{alpha:i,scaleX:r,scaleY:r})}r.drawOverlay&&r.drawOverlay(e,t)},symbols:b,timing:zt(f)}),await St(Vt(f))}return l}var Kt=`rgba(255,207,92,0.95)`,qt={beer:`rgba(255,176,46,0.95)`,wine:`rgba(214,60,110,0.95)`,moonshine:`rgba(255,246,214,1)`,jug:`rgba(230,140,40,1)`,barrel:`rgba(255,96,24,1)`};function Jt(e){return`${e.row},${e.col}`}function Yt(e,t,n,r,i={}){let{variant:a=`closed`,alpha:o=1,scale:s=1,sx:c=1,sy:l=1,glow:u=0}=i,d=r*.9*s;p(e,f(a),t,n,d,d,{alpha:o,scaleX:c,scaleY:l,shadow:u>0?{color:qt[a]||Kt,blur:r*(.1+u*.22)}:{color:`rgba(0,0,0,0.5)`,blur:r*.08,offsetY:r*.03}})}function Xt(e,t,n=null){let r=new Map;for(let n=0;n<t.row;n+=1)r.set(`${n},${t.col}`,{symbol:e[n+1][t.col]});return r.set(Jt(t),{draw:(e,t,r,i,a={})=>n?n(e,t,r,i,a):Yt(e,t,r,i,{variant:`closed`,sx:a.sx,sy:a.sy})}),r}var z=e=>Math.max(0,Math.min(1,e)),Zt=typeof matchMedia==`function`?matchMedia(`(prefers-reduced-motion: reduce)`):null;function Qt(e,t=0){let n=Math.min(t,5)*.018,r=z((e-n)/(1-n)),i=z((r-.1)/.4);return{local:r,run:i,eat:z((r-.5)/.3),travel:i*i*(3-2*i)}}function $t(e,t,n,r,i,{drinking:a=!1}={}){let{local:o,run:s,eat:c,travel:l}=i,u=Zt?.matches,d=Math.sign(n.x-t.x)||1,f=Math.sin(s*Math.PI*6),p=s>0&&s<1,m=Math.sin(z(o/.1)*Math.PI),h=Math.sin(c*Math.PI*3)**2,g=Math.sin(z((o-.8)/.2)*Math.PI),_=u?0:p?Math.abs(f)*.09:g*.09,v=a&&I(`notice`)?Math.min(z(o/.035),z((.16-o)/.04)):0,y=!a&&I(`skid`)?z((o-.42)/.24):0,b=Math.sin(y*Math.PI)*.13,x=l+v*.065+b,S=t.x+(n.x-t.x)*x,C=t.y+(n.y-t.y)*x,ee=C-r*_;if(e.save(),!u){if(e.fillStyle=`rgba(42, 25, 12, .22)`,e.beginPath(),e.ellipse(S,C+r*.32,r*(.25-_),r*.045,0,0,Math.PI*2),e.fill(),p)for(let t=0;t<4;t++){let n=(s*3+t/4)%1;e.globalAlpha=(1-n)*Math.sin(s*Math.PI)*.5,e.fillStyle=`#e7c68b`,e.beginPath(),e.ellipse(S-d*r*(.16+n*.3),C+r*(.3-n*.1),r*(.025+n*.06),r*(.02+n*.035),0,0,Math.PI*2),e.fill()}e.globalAlpha=1}if(e.save(),e.translate(S,ee+(u?0:h*r*.07)),e.rotate(v*(Math.sign(n.y-t.y)||d)*.22-d*b*1.4),y>0&&y<1){e.save(),e.strokeStyle=`#d88d37`,e.lineCap=`round`,e.lineWidth=r*.034,e.globalAlpha=Math.sin(y*Math.PI);for(let t of[-1,1]){let n=t*Math.sin(y*Math.PI*4);e.beginPath(),e.moveTo(t*r*.08,r*.26),e.lineTo((t*.08+n*.14)*r,r*(.37-Math.max(0,n)*.05)),e.lineTo((t*.08+n*.14+d*.07)*r,r*.37),e.stroke()}e.restore()}e.rotate(u?0:d*(-m*.13+(p?.13+f*.07:0)+h*(a?-.2:.22))+(a?Math.sin(o*42)*g*.17:0));let te=Math.min(z(o/.1),z((1-o)/.1));if(!u&&n.x>t.x&&e.scale(Math.cos(te*Math.PI),1),ie(e,`wld`,0,0,r,{scaleX:u?1:1+m*.1+h*.12-_*.5,scaleY:u?1:1-m*.12-h*.16+_*.6}),e.restore(),!u&&c>0&&c<1)for(let t=0;t<6;t++){let n=(c*3+t/6)%1;e.globalAlpha=(1-n)*Math.sin(c*Math.PI),e.fillStyle=a?`#e0ff93`:`#ffe29a`,e.beginPath(),e.ellipse(S+d*r*.13+Math.cos(t*2.4)*r*n*.3,C+r*(.18-Math.sin(n*Math.PI)*.3),r*.018,r*.028,t,0,Math.PI*2),e.fill()}a&&o>.8&&(e.globalAlpha=g,e.fillStyle=`#d7ff72`,e.font=`bold ${r*.15}px sans-serif`,e.textAlign=`center`,e.fillText(`DRUNK!`,S,C-r*.4)),e.restore()}var en=`wld`,tn=3,nn=500,rn=Te.max_steps;function an(e){return Te.step_multipliers[e-1]||1}var on=Object.keys(ye).filter(e=>e!==en),sn=on.reduce((e,t)=>e+ye[t],0);function cn(e){return e.map(e=>e.slice())}function B(e,t){return`${e},${t}`}function ln(e){let[t,n]=e.split(`,`).map(Number);return{row:t,col:n}}function un(e){let t=e()*sn;for(let e of on)if(t-=ye[e],t<0)return e;return on[on.length-1]}function dn(e){let t=xe[e.symbol];return t?t[Math.min(e.cells.length,t.length-1)]:0}function fn(e){let t=0;for(let n of e)t+=dn(n);return t}function pn(e,t){let n=Array.from({length:N.rows},()=>Array.from({length:N.cols},()=>null));for(let r=0;r<N.cols;r+=1){for(let i=0;i<N.rows;i+=1)t.has(B(i,r))&&(n[i][r]=e[i][r]);let i=[];for(let n=0;n<N.rows;n+=1)!t.has(B(n,r))&&e[n][r]!==null&&i.push(e[n][r]);let a=i.length-1;for(let e=N.rows-1;e>=0;--e)t.has(B(e,r))||(n[e][r]=a>=0?i[a]:null,--a)}return n}function mn(e,t){for(let n=0;n<N.rows;n+=1)for(let r=0;r<N.cols;r+=1)e[n][r]===null&&(e[n][r]=un(t));return e}function hn(e){return e===2?.3:e===3?.6:+(e>=4)}function gn(e,t,n,r,i){let a=hn(r);if(a===0||i()>=a)return[];let o=[];for(let r=0;r<N.rows;r+=1)for(let i=0;i<N.cols;i+=1){let a=B(r,i);e[r][i]!==null&&e[r][i]!==en&&!t.has(a)&&!n.has(a)&&o.push({row:r,col:i})}if(o.length===0)return[];let s=o[Math.floor(i()*o.length)],c=B(s.row,s.col),l=e[s.row][s.col];return e[s.row][s.col]=en,n.add(c),[{...s,original:l}]}function _n(e,t,n){for(let r of t){let t=B(r.row,r.col);n.has(t)||(e[r.row][r.col]=r.original)}}function vn(e,t=Math.random,n={}){let r=!!n.persistentStickyWilds,i=!!n.temporaryWilds,a=new Set((n.injectedStickyWilds||[]).map(e=>B(e.row,e.col))),o=cn(e),s=new Set,c=new Set((n.initialStickyWilds||[]).map(e=>B(e.row,e.col))),l=[],u=[],d=0,f=n.startLevel||0,p=(r?rn:nn)-f;for(let e=0;e<p;e+=1){let p=e+f+1,m=new Set,h=i?gn(o,c,m,p,t):[],g=Be(o,e===0?{sharedWilds:n.sharedWilds||[],sharedWildLimit:n.sharedWildLimit||2}:{});if(g.length===0){_n(o,h,new Set);break}let _=r?an(p):1,v=fn(g)*_;d+=v;let y=new Set,b=[];for(let e of g)for(let{row:t,col:n}of e.cells){if(o[t][n]!==en)continue;let e=B(t,n);r?!m.has(e)&&!a.has(e)&&!c.has(e)&&c.size<tn&&(c.add(e),y.add(e),b.push({row:t,col:n})):!s.has(e)&&!y.has(e)&&(y.add(e),b.push({row:t,col:n}))}let x=r?new Set([...c,...a]):new Set([...y,...a]),S=Array.from(x).map(ln),C={cascadeLevel:p,winAmount:v,winMultiplier:_,stickyWildCount:x.size,temporaryWildCount:h.length};r&&u.push(C);let ee={grid:cn(o),clusters:g,stepWin:v,winMultiplier:_,stickyWilds:b.map(e=>({...e}))};r&&Object.assign(ee,{cascadeLevel:p,activeStickyWilds:S.map(e=>({...e})),temporaryWilds:h.map(({row:e,col:t})=>({row:e,col:t})),addedTemporaryWilds:h.map(e=>({...e})),cascadeLog:C});let te=new Set(g.flatMap(e=>e.cells.map(e=>B(e.row,e.col)))),ne=new Set(h.map(e=>B(e.row,e.col)).filter(e=>te.has(e)));_n(o,h,ne);let re=cn(o);for(let e of g)for(let{row:t,col:n}of e.cells){let e=B(t,n);x.has(e)||(re[t][n]=null)}if(!r)for(let e of s){if(a.has(e))continue;let[t,n]=e.split(`,`).map(Number);re[t][n]=null}r?o=mn(pn(re,x),t):(o=mn(pn(re,x),t),s=y),ee.nextGrid=cn(o),l.push(ee)}let m=r?Array.from(c).map(ln):l.length?l[l.length-1].stickyWilds:[];return{steps:l,finalGrid:cn(o),totalWin:d,stickyWilds:m.map(e=>({...e})),temporaryWilds:[],temporaryWildCount:u.reduce((e,t)=>e+t.temporaryWildCount,0),cascadeLevel:l.length,cascadeLog:u}}var yn=typeof process<`u`&&process.argv&&process.argv[1];if(yn&&decodeURIComponent(import.meta.url).endsWith(yn.replace(/\\/g,`/`)))for(let e=1;e<=5;e+=1){let t=vn(Ie(),Math.random,{persistentStickyWilds:!0,temporaryWilds:!0});console.log(`tumble #${e}: steps=${t.steps.length}, totalWin=${t.totalWin.toFixed(2)}, stickyWilds=${t.stickyWilds.length}, temporaryWildCount=${t.temporaryWildCount}`),t.steps.forEach(e=>{console.log(`  level ${e.cascadeLevel}: clusters=${e.clusters.length}, stepWin=${e.stepWin.toFixed(2)}, sticky=${e.stickyWilds.length}, temp=${e.temporaryWilds.length}`)})}var V=e=>`${e.row},${e.col}`;function bn(e,t,n=Math.random,r=new Set){let i=[],a=[];e.forEach((e,n)=>e.forEach((e,o)=>{let s={row:n,col:o};r.has(V(s))||(e===`wld`?a.push(s):e!=null&&!(n===t.row&&o===t.col)&&i.push(s))}));let o=Math.min(i.length,be.min_seeds+Math.floor(n()*(be.max_seeds-be.min_seeds+1))),s=[];for(let e=0;e<o;e++)s.push(i.splice(Math.floor(n()*i.length),1)[0]);let c=new Set,l=[];for(let e of a){let t=s.find(t=>!c.has(V(t))&&Math.abs(t.row-e.row)+Math.abs(t.col-e.col)===1);t&&(c.add(V(t)),l.push({from:e,to:{...t}}))}return{seeds:s,moves:l}}function xn(e,t,n){let r=e.map(e=>e.slice());r[t.row][t.col]=null;for(let e of n.seeds)r[e.row][e.col]=`seed`;for(let e of n.moves)r[e.from.row][e.from.col]=null,r[e.to.row][e.to.col]=`wld`;return r}function Sn(e,t,n=Math.random){let r=new Set(t.map(V)),i=e.map(e=>e.map(()=>null)),a=[];for(let t=0;t<e[0].length;t++){let n=[],o=[];for(let s=0;s<e.length;s++)r.has(V({row:s,col:t}))?(i[s][t]=e[s][t],a.push({from:{row:s,col:t},to:{row:s,col:t}})):(o.push(s),e[s][t]!==null&&n.push(s));let s=o.length-n.length;o.forEach((r,o)=>{let c=o<s?o-s:n[o-s];c>=0&&(i[r][t]=e[c][t]),a.push({from:{row:c,col:t},to:{row:r,col:t}})})}return mn(i,n),{settledGrid:i,falls:a}}function Cn(e,t,n=Math.random){if(n()>=be.spawn_chance)return null;let r=new Set(t.steps.flatMap(e=>e.clusters.flatMap(e=>e.cells.map(e=>e.col)))),i=e[0].map((e,t)=>t).filter(e=>!r.has(e));if(!i.length)return null;let a={row:Math.floor(n()*e.length),col:i[Math.floor(n()*i.length)]},o=t.finalGrid.map(e=>e.slice());for(let e=0;e<a.row;e++)o[e][a.col]=t.finalGrid[e+1][a.col];o[a.row][a.col]=`bonus`;let s=bn(o,a,n),c=xn(o,a,s),l=t.stickyWilds.map(e=>s.moves.find(t=>V(t.from)===V(e))?.to||e),u=Sn(c,l,n),d=s.moves.map(e=>u.falls.find(t=>V(t.from)===V(e.to)).to),f=vn(u.settledGrid,n,{persistentStickyWilds:!0,temporaryWilds:!0,startLevel:t.steps.length,initialStickyWilds:l,sharedWilds:d,sharedWildLimit:be.moved_wild_cluster_limit});return{cell:a,before:o,plan:s,movedGrid:c,...u,tumble:f}}var wn=e=>`${e.row},${e.col}`;async function Tn(e,t,n,r,{farmer:i,drawUnderlay:a,plan:o,gravity:s,source:c=`sack`,onPhase:l=()=>{}}){let u=t.map(e=>e.slice()),d=M(r.row,r.col),f=(t={})=>F(e,u,n,[],{drawUnderlay:a,...t});u[r.row][r.col]=c===`chicken`?`wld`:`bonus`,f(),c===`chicken`?(l(`aim`),await i.shootAt(_e(d))):l(`feeding`),u[r.row][r.col]=null,l(`burst`),await R(260,e=>f({drawOverlay:t=>{t.save(),t.globalAlpha=1-e,t.strokeStyle=`#fff0a0`,t.lineWidth=n*.05*(1-e),t.beginPath(),t.arc(d.x,d.y,n*(.12+e*.65),0,Math.PI*2),t.stroke();for(let r=0;r<10;r++){let i=r*Math.PI/5,a=n*e*.8;t.fillStyle=r%2?`#d5a465`:`#fff0a0`,t.fillRect(d.x+Math.cos(i)*a,d.y+Math.sin(i)*a,n*.055,n*.07)}t.restore()}})),l(`spread`),await R(600,e=>f({drawOverlay:t=>{let r=1-(1-e)**3;for(let e of o.seeds){let i=M(e.row,e.col);h(t,d.x+(i.x-d.x)*r,d.y+(i.y-d.y)*r-Math.sin(Math.PI*r)*n,n,{scaleX:.35+r*.65,scaleY:.35+r*.65})}}}));for(let e of o.seeds)u[e.row][e.col]=`seed`;l(`landed`),await R(300,()=>f());let p=o.moves.map(e=>e.to);if(p.length){let e=new Set([...o.moves.map(e=>e.from),...p].map(wn));l(`eat`),await R(1400,t=>f({hiddenCells:e,drawOverlay:e=>{for(let[r,i]of p.entries()){let a=M(i.row,i.col),o=1-Qt(t,r).eat;h(e,a.x,a.y,n,{scaleX:o,scaleY:o,alpha:o})}for(let[r,i]of o.moves.entries())$t(e,M(i.from.row,i.from.col),M(i.to.row,i.to.col),n,Qt(t,r))}}));for(let e of o.moves)u[e.from.row][e.from.col]=null,u[e.to.row][e.to.col]=`wld`}return f(),s?.settledGrid&&(l(`gravity`),await En(e,n,s,a)),l(`complete`),s?.settledGrid||xn(t,r,o)}async function En(e,t,n,r){let i=n.settledGrid.map(e=>e.map(()=>null)),a=[];for(let{from:e,to:r}of n.falls){let o=n.settledGrid[r.row][r.col];if(e.row===r.row)i[r.row][r.col]=o;else{let n=M(r.row,r.col),i=M(e.row,e.col);a.push(Ct(o,n.x,i.y,n.y,r.col*40,t))}}await Et(e,{width:k,height:A,symbols:a,timing:ft,drawBackground:e=>F(e,i,t,[],{drawUnderlay:r})}),F(e,n.settledGrid,t,[],{drawUnderlay:r})}function Dn(e,t){let n=document.querySelector(`#stage`),r=_e(M(e.row,e.col)),i=document.createElement(`div`);i.className=`feeding-time`,i.textContent=`FEEDING TIME`,i.setAttribute(`role`,`status`),Object.assign(i.style,{position:`absolute`,zIndex:`8`,pointerEvents:`none`,top:`${(r.y-t*.6)/T*100}%`,fontSize:`${Math.max(18,t*pe()*.42)}px`,fontWeight:`950`,whiteSpace:`nowrap`,color:`#ffe68d`,textShadow:`0 2px 0 #51300c, 0 0 6px #000, 0 0 12px #000`,transform:`translate(-50%, -100%)`,transition:`opacity 350ms ease`}),n.append(i);let a=i.offsetWidth/2,o=r.x/w*n.clientWidth;i.style.left=`${Math.max(a+8,Math.min(n.clientWidth-a-8,o))}px`,setTimeout(()=>{i.style.opacity=`0`},1700),setTimeout(()=>i.remove(),2100)}var On=new WeakMap;function kn(){if(matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let e=document.querySelector(`.game-grid`);if(!e)return;let t=Math.min(6,Math.max(2,e.getBoundingClientRect().width*.008)),n=[[0,0],[-1,.4],[.8,-.5],[-.55,.3],[.3,-.15],[-.12,.05],[0,0]];for(let e of document.querySelectorAll(`.game-grid, .bonus-tile-layer`)){On.get(e)?.cancel();let r=e.animate(n.map(([e,n])=>({translate:`${e*t}px ${n*t}px`})),{duration:240,easing:`ease-out`});On.set(e,r),r.onfinish=()=>{On.get(e)===r&&On.delete(e)}}}var An=`#dfb54e`,jn=`#f0d078`,Mn=`#a87e2a`,Nn=`#a06a2c`,Pn=`#f4b585`,Fn=`#d9905c`,In=`#e07a52`,Ln=`#8a5527`,Rn=`#6b3f18`,zn=`#fdf7ea`,Bn=`#5a1d0c`,Vn=`#bc3620`,Hn=`#8c2312`,Un=`#d95a36`,Wn=`#2e6ca8`,Gn=`#1f4d7d`,Kn=`#4a8ac2`,qn=`#b97f35`,Jn=`#8a5a1e`,Yn=`#7a4418`,Xn=`#d9a740`,Zn=`#a05e24`,Qn=`#6b3c12`,$n=`#8a8f94`,er=`#4a4e52`,tr=`#8a4f1e`,nr=`#5f3410`,rr=`#fff7cf`,ir=`#ffb63d`,H=674,ar={x:245,y:H},or={x:246,y:272,r:56},U=372,W=478,G={x:278,y:428},sr=240,cr=Math.PI-.55,lr={x:168,y:442},ur={x:214,y:306};function dr(e){return Math.cos(e)<0?-1:1}function fr(e,t,n){let r=t-e;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return e+r*n}function pr(e,t,n,r){e.save(),e.lineCap=`round`,e.lineJoin=`round`,e.lineWidth=n,e.strokeStyle=r,e.beginPath(),e.moveTo(t[0][0],t[0][1]),t.length===3?e.quadraticCurveTo(t[1][0],t[1][1],t[2][0],t[2][1]):e.lineTo(t[1][0],t[1][1]),e.stroke(),e.restore()}function mr(e,t,n,r){e.save(),e.translate(t,n),e.fillStyle=qn,e.strokeStyle=Jn,e.lineWidth=2,e.beginPath();for(let t=0;t<16;t+=1){let n=t/16*Math.PI*2,i=t%2==0?r:r*.55;e.lineTo(Math.cos(n)*i,Math.sin(n)*i)}e.closePath(),e.fill(),e.stroke(),e.restore()}function hr(e,t,n,r,i,a){e.save(),t(e),e.clip(),e.fillStyle=Vn,e.fillRect(n,r,i,a),e.lineWidth=6,e.strokeStyle=Hn,e.globalAlpha=.5;for(let t=0;t<=5;t+=1){let o=n+t/5*i;e.beginPath(),e.moveTo(o,r),e.lineTo(o,r+a),e.stroke();let s=r+t/5*a;e.beginPath(),e.moveTo(n,s),e.lineTo(n+i,s),e.stroke()}e.lineWidth=2,e.strokeStyle=Un,e.globalAlpha=.6;for(let t=0;t<=5;t+=1){let o=n+t/5*i+8;e.beginPath(),e.moveTo(o,r),e.lineTo(o,r+a),e.stroke()}e.restore()}function gr(e,t,n){e.fillStyle=Zn,e.strokeStyle=Qn,e.lineWidth=3,e.beginPath(),e.moveTo(t-18,n-46),e.lineTo(t+20,n-46),e.lineTo(t+22,n-12),e.quadraticCurveTo(t+24,n-2,t+12,n-2),e.lineTo(t-38,n-2),e.quadraticCurveTo(t-52,n-2,t-50,n-14),e.quadraticCurveTo(t-48,n-26,t-26,n-28),e.quadraticCurveTo(t-20,n-36,t-18,n-46),e.closePath(),e.fill(),e.stroke(),e.fillStyle=Qn,e.beginPath(),e.roundRect?e.roundRect(t-52,n-6,76,8,4):e.rect(t-52,n-6,76,8),e.fill(),e.strokeStyle=Qn,e.lineWidth=2.5;for(let r=0;r<3;r+=1){let i=n-40+r*9;e.beginPath(),e.moveTo(t-12,i),e.lineTo(t+12,i+5),e.moveTo(t+12,i),e.lineTo(t-12,i+5),e.stroke()}}function _r(e){for(let[t,n]of[[208,0],[282,2]])e.fillStyle=Wn,e.strokeStyle=Gn,e.lineWidth=3,e.beginPath(),e.moveTo(t-24,W-12),e.lineTo(t+24,W-12),e.lineTo(t+21,H-44),e.lineTo(t-21,H-44),e.closePath(),e.fill(),e.stroke(),e.fillStyle=Kn,e.beginPath(),e.roundRect?e.roundRect(t-24,H-62+n,48,20,6):e.rect(t-24,H-62+n,48,20),e.fill(),e.stroke();mr(e,292,H-110,14),gr(e,204,H),gr(e,286,H)}function vr(e){let t=or.x-38/2,n=or.y+or.r*.9,r=U-n-4;e.fillStyle=Pn,e.strokeStyle=Fn,e.lineWidth=2,e.beginPath(),e.roundRect?e.roundRect(t,n,38,r,6):e.rect(t,n,38,r),e.fill(),e.stroke();let i=e=>{e.beginPath(),e.moveTo(172,382),e.quadraticCurveTo(178,U-14,210,U-16),e.lineTo(295,U-16),e.quadraticCurveTo(326,U-12,330,384),e.lineTo(324,484),e.lineTo(180,484),e.closePath()};hr(e,i,165,U-20,170,130),e.strokeStyle=Hn,e.lineWidth=3,i(e),e.stroke(),e.fillStyle=Hn,e.beginPath(),e.moveTo(212,U-16),e.lineTo(238,378),e.lineTo(262,U-16),e.closePath(),e.fill(),e.fillStyle=Pn,e.beginPath(),e.moveTo(226,U-14),e.lineTo(238,U-2),e.lineTo(250,U-14),e.closePath(),e.fill(),e.fillStyle=Wn,e.strokeStyle=Gn,e.lineWidth=3,e.beginPath(),e.roundRect?e.roundRect(216,376,76,W-U-2,8):e.rect(216,376,76,W-U-2),e.fill(),e.stroke(),e.lineWidth=14,e.strokeStyle=Wn,e.beginPath(),e.moveTo(224,384),e.lineTo(206,U-14),e.moveTo(284,384),e.lineTo(300,U-14),e.stroke(),e.strokeStyle=Gn,e.lineWidth=2.5,e.strokeRect(232,398,44,30),mr(e,272,446,15),e.fillStyle=Xn,e.strokeStyle=Jn;for(let t of[226,282])e.beginPath(),e.arc(t,386,6,0,Math.PI*2),e.fill(),e.stroke();e.fillStyle=Wn,e.strokeStyle=Gn,e.lineWidth=3,e.beginPath(),e.moveTo(180,482),e.lineTo(324,482),e.lineTo(320,512),e.lineTo(184,512),e.closePath(),e.fill(),e.stroke(),e.fillStyle=Yn,e.fillRect(180,W-8,144,18),e.strokeStyle=Qn,e.strokeRect(180,W-8,144,18),e.fillStyle=Xn,e.beginPath(),e.roundRect?e.roundRect(240,W-12,26,24,4):e.rect(240,W-12,26,24),e.fill(),e.stroke()}function yr(e,t,n){let{x:r,y:i,r:a}=or,o=t.drunk,s=t.headTilt+Math.sin(n*1.05)*.024+Math.sin(n*.48)*.045+o*.1+o*Math.sin(n*1.7)*.12;e.save(),e.translate(r,i),e.rotate(s),e.fillStyle=Nn,e.strokeStyle=Rn,e.lineWidth=2;for(let[t,n,r]of[[-a*.95,-a*.1,a*.3],[a*.95,-a*.15,a*.28],[a*.85,a*.25,a*.22]])e.beginPath(),e.ellipse(t,n,r,r*.8,0,0,Math.PI*2),e.fill();e.fillStyle=Pn,e.strokeStyle=Fn,e.lineWidth=2.5,e.beginPath(),e.ellipse(0,0,a*.95,a,0,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=Ln,e.strokeStyle=Rn,e.lineWidth=2.5,e.beginPath(),e.moveTo(-a*.92,a*.05),e.quadraticCurveTo(-a*1.02,a*.75,-a*.62,a*1.1),e.lineTo(-a*.42,a*1.32),e.lineTo(-a*.26,a*1.14),e.lineTo(-a*.06,a*1.38),e.lineTo(a*.14,a*1.15),e.lineTo(a*.34,a*1.34),e.lineTo(a*.5,a*1.08),e.quadraticCurveTo(a*1.02,a*.72,a*.92,a*.05),e.quadraticCurveTo(a*.55,a*.28,a*.4,a*.3),e.quadraticCurveTo(0,a*.34,-a*.4,a*.3),e.quadraticCurveTo(-a*.55,a*.28,-a*.92,a*.05),e.closePath(),e.fill(),e.stroke();let c=Math.min(1,o*3);e.save(),e.globalAlpha=1-c,e.strokeStyle=Bn,e.lineWidth=3,e.lineCap=`round`,e.beginPath(),e.moveTo(-a*.27,a*.62),e.quadraticCurveTo(0,a*.63,a*.27,a*.62),e.stroke(),e.globalAlpha=c;let l=1+o*.25+Math.sin(n*2.1)*.03*c;e.fillStyle=Bn,e.beginPath(),e.ellipse(0,a*.72,a*.34,a*.26*l,0,0,Math.PI*2),e.fill(),e.fillStyle=zn,e.beginPath(),e.ellipse(0,a*.58,a*.3,a*.1,0,0,Math.PI),e.fill(),e.restore(),e.fillStyle=Ln,e.strokeStyle=Rn,e.lineWidth=2;for(let t of[-1,1])e.beginPath(),e.ellipse(t*a*.3,a*.44,a*.34,a*.13,t*.35,0,Math.PI*2),e.fill(),e.stroke();e.strokeStyle=An,e.lineWidth=3.5,e.beginPath(),e.moveTo(-a*.3,a*.55),e.lineTo(-a*1.15,a*.28),e.stroke(),e.strokeStyle=Mn,e.lineWidth=1.5,e.beginPath(),e.moveTo(-a*1.15,a*.28),e.lineTo(-a*1.32,a*.34),e.moveTo(-a*1.15,a*.28),e.lineTo(-a*1.28,a*.2),e.stroke(),e.globalAlpha=.08+o*.72,e.fillStyle=In;for(let t of[-1,1])e.beginPath(),e.ellipse(t*a*.6,a*.22,a*.2,a*.14,0,0,Math.PI*2),e.fill();e.globalAlpha=1,e.fillStyle=`rgb(${L(217,226,o)}, ${L(144,103,o)}, ${L(92,61,o)})`,e.strokeStyle=Fn,e.lineWidth=2.5,e.beginPath(),e.ellipse(-a*.02,a*.3,a*.26,a*.22,0,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`rgba(255,255,255,0.35)`,e.beginPath(),e.ellipse(-a*.1,a*.24,a*.07,a*.05,0,0,Math.PI*2),e.fill();let u=Math.min(.9,.12+o*.55+t.blink*.85);for(let t of[-1,1]){let n=t*a*.38-a*.02,r=-a*.08,i=a*.22,s=a*.2;e.save(),e.translate(n,r),e.fillStyle=`#fdf6e8`,e.strokeStyle=`#3b2412`,e.lineWidth=2,e.beginPath(),e.ellipse(0,0,i,s,0,0,Math.PI*2),e.fill(),e.fillStyle=`#2a1608`,e.beginPath(),e.arc(-i*.2,s*(.1+o*.25),a*.075,0,Math.PI*2),e.fill(),e.fillStyle=Pn,e.beginPath(),e.ellipse(0,-s+s*2*u*.5,i*1.05,s*u,0,Math.PI,0),e.fill(),e.strokeStyle=`#3b2412`,e.lineWidth=2.5,e.beginPath(),e.ellipse(0,0,i,s,0,Math.PI+.25,-.25),e.stroke(),e.beginPath(),e.moveTo(-i,-s*(1-u)),e.quadraticCurveTo(0,-s*(1-u)+s*u*.9,i,-s*(1-u)),e.stroke(),e.restore()}e.strokeStyle=Nn,e.lineWidth=7,e.lineCap=`round`,e.beginPath(),e.moveTo(-a*.6,-a*.34),e.quadraticCurveTo(-a*.4,-a*.5,-a*.16,-a*.38),e.moveTo(a*.12,-a*.38),e.quadraticCurveTo(a*.36,-a*.52,a*.58,-a*.36),e.stroke(),e.save(),e.translate(0,-a*.85*(t.hatLift||0)),e.rotate((t.hatLift||0)*.16),e.rotate(-.05+o*.08),e.fillStyle=An,e.strokeStyle=Mn,e.lineWidth=3,e.beginPath(),e.ellipse(0,-a*.6,a*1.55,a*.4,-.04,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=An;for(let[t,n,r]of[[-a*1.5,-a*.62,2.9],[a*1.5,-a*.55,.25],[-a*1.2,-a*.42,2.5],[a*1.25,-a*.75,-.3]])e.save(),e.translate(t,n),e.rotate(r),e.beginPath(),e.moveTo(0,0),e.lineTo(a*.32,-a*.05),e.lineTo(0,a*.09),e.closePath(),e.fill(),e.restore();e.fillStyle=jn,e.beginPath(),e.moveTo(-a*.85,-a*.66),e.quadraticCurveTo(-a*.95,-a*1.5,-a*.1,-a*1.62),e.quadraticCurveTo(a*.75,-a*1.58,a*.82,-a*.62),e.closePath(),e.fill(),e.strokeStyle=Mn,e.stroke(),e.fillStyle=Mn,e.fillRect(-a*.88,-a*.92,a*1.72,a*.2),e.restore(),e.restore()}function br(e,t,n){e.save(),e.translate(G.x,G.y),e.rotate(t),e.scale(1,dr(t)),e.translate(-n*14,0),e.fillStyle=tr,e.strokeStyle=nr,e.lineWidth=2.5,e.beginPath(),e.moveTo(-16,-8),e.lineTo(-64,2),e.quadraticCurveTo(-80,6,-78,22),e.lineTo(-68,28),e.lineTo(-20,12),e.closePath(),e.fill(),e.stroke(),e.fillStyle=er,e.beginPath(),e.roundRect?e.roundRect(-18,-9,52,18,3):e.rect(-18,-9,52,18),e.fill(),e.strokeStyle=er,e.lineWidth=4.5,e.beginPath(),e.arc(2,20,11,.25,Math.PI-.25),e.stroke(),e.fillStyle=tr,e.strokeStyle=nr,e.lineWidth=2,e.beginPath(),e.roundRect?e.roundRect(34,-4,66,10,4):e.rect(34,-4,66,10),e.fill(),e.stroke(),e.fillStyle=$n,e.fillRect(30,-8,sr-30,6),e.fillStyle=er,e.fillRect(30,-3.5,sr-30,3),e.fillStyle=$n,e.fillRect(sr-4,-10,6,10),e.fillRect(sr-14,-12,4,5),e.restore()}function xr(e,t,n,r=0){if(n<=0)return;let i=246-r*14,a=G.x+Math.cos(t)*i,o=G.y+Math.sin(t)*i;e.save(),e.translate(a,o),e.rotate(t),e.globalAlpha=n,e.shadowColor=ir,e.shadowBlur=40,e.fillStyle=ir;let s=30+n*30;e.beginPath();for(let t=0;t<8;t+=1){let n=t/8*Math.PI*2,r=t%2==0?s:s*.38;e.lineTo(Math.cos(n)*r*1.35,Math.sin(n)*r)}e.closePath(),e.fill(),e.fillStyle=rr,e.beginPath(),e.ellipse(0,0,s*.55,s*.4,0,0,Math.PI*2),e.fill();let c=1-n;e.shadowBlur=0,e.strokeStyle=ir,e.lineWidth=2+n*2,e.beginPath(),e.ellipse(10+c*25,0,12+c*46,8+c*29,0,0,Math.PI*2),e.stroke();for(let t of[-.65,-.3,.2,.6]){let n=32+c*60;e.beginPath(),e.moveTo(Math.cos(t)*n,Math.sin(t)*n),e.lineTo(Math.cos(t)*(n+14),Math.sin(t)*(n+14)),e.stroke()}e.restore()}function Sr(e,t,n,r){let i=t.recoil*14,a=Math.cos(r),o=Math.sin(r),s=dr(r),c={x:G.x+a*(-4-i)-o*18*s,y:G.y+o*(-4-i)+a*18*s},l=90+Math.sin(n*1.15)*5*(1-t.aim),u={x:G.x+a*(l-i),y:G.y+o*(l-i)},d=(t,n,r,i)=>{let a=(t+r.x)/2+i.x,o=(n+r.y)/2+i.y;pr(e,[[t,n],[a,o]],30,Vn),e.fillStyle=Hn,e.beginPath(),e.arc(a,o,16,0,Math.PI*2),e.fill(),pr(e,[[a,o],[r.x,r.y]],22,Pn),e.fillStyle=Pn,e.strokeStyle=Fn,e.lineWidth=2,e.beginPath(),e.arc(r.x,r.y,14,0,Math.PI*2),e.fill(),e.stroke()};d(322,382,c,{x:10,y:18}),d(182,382,u,{x:-8,y:22})}function Cr(e,t){let n=t.bottle;if(!n||n.alpha<=0)return;e.save(),e.translate(n.x,n.y),e.rotate(n.rot||0);let r=104*(n.scale||1);p(e,f(n.variant||`full`),0,0,r,r,{alpha:n.alpha,shadow:n.glow?{color:`rgba(255,207,92,0.9)`,blur:14+n.glow*16}:void 0}),e.restore()}function wr(e,t,n){if(!(n<=0)){e.save();for(let r=0;r<3;r+=1){let i=(t*.5+r*.37)%1,a=or.x+78+Math.sin((t+r*2.1)*2.4)*12,o=or.y-40-i*120;e.globalAlpha=n*Math.sin(i*Math.PI)*.85,e.strokeStyle=`#fff2c8`,e.lineWidth=2.5,e.beginPath(),e.arc(a,o,6+i*8,0,Math.PI*2),e.stroke()}e.restore()}}function Tr(e,t,n){if(t.smoke<=0)return;let r=G.x+Math.cos(n)*250,i=G.y+Math.sin(n)*250,a=1-t.smoke;e.save(),e.globalAlpha=t.smoke*.5,e.fillStyle=`#cfd4d8`;for(let t=0;t<3;t+=1)e.beginPath(),e.arc(r+Math.cos(n)*(10+a*46)+(t-1)*9,i+Math.sin(n)*(10+a*46)-a*22-t*6,6+a*14+t*3,0,Math.PI*2),e.fill();e.restore()}function Er(e){e.save(),e.fillStyle=`#132008`,e.globalAlpha=.26,e.beginPath(),e.ellipse(ar.x,678,122,15,0,0,Math.PI*2),e.fill(),e.globalAlpha=.38;for(let t of[190,272])e.beginPath(),e.ellipse(t,677,42,6.5,0,0,Math.PI*2),e.fill();e.restore()}function Dr(e,t,n){e.save(),Er(e),_r(e);let r=t.gunAngle;e.save(),e.translate(ar.x,W),e.rotate(t.bodySway),e.scale(1,1-t.drunk*.055),e.translate(-ar.x,-478+t.bob),vr(e),yr(e,t,n),br(e,r,t.recoil),Sr(e,t,n,r),xr(e,r,t.flash,t.recoil),Tr(e,t,r),Cr(e,t),wr(e,n,t.drunk),e.restore(),e.restore()}function Or(){let{canvas:e,ctx:t,resize:n}=he(j,`farmer-actor`);e.style.pointerEvents=`none`;let r=ue,i=(e,t)=>({x:ar.x+(e-ar.x)*r,y:H+(t-H)*r}),a={bob:0,sway:0,bodySway:0,headTilt:0,blink:0,aim:0,gunAngle:cr,recoil:0,flash:0,smoke:0,drunk:0,bottle:null},o=performance.now(),s=1.5,c=0,l=0,u=Promise.resolve(),d=matchMedia(`(prefers-reduced-motion: reduce)`);e.setAttribute(`role`,`img`),e.setAttribute(`aria-label`,`Farmer: sober`),e.dataset.drunkLevel=`0`,(function e(){let n=(performance.now()-o)/1e3,i=a.drunk,c=Math.max(0,(i-.65)/.35)*Math.max(0,Math.sin(n*1.6))**12*3;a.bob=d.matches?0:Math.sin(n*1.9)*(1.2+i*3)-c,a.bodySway=a.sway+i*.045+(d.matches?0:Math.sin(n*.95)*(.028+i*i*.12)+Math.sin(n*.43)*.012+Math.sin(n*2.1)*i*i*.025),n>s&&(n>s+.14?(a.blink=0,s=n+1.6+Math.random()*2.4):a.blink=Math.sin((n-s)/.14*Math.PI)),t.clearRect(0,0,j.w,j.h),t.save(),t.translate(ar.x*(1-r),H*(1-r)),t.scale(r,r),Dr(t,a,d.matches?0:n),t.restore(),requestAnimationFrame(e)})();function f(e,t){let n=e-ar.x,r=(t-W+a.bob)*(1-a.drunk*.055),o=Math.cos(a.bodySway),s=Math.sin(a.bodySway);return i(ar.x+n*o-r*s,W+n*s+r*o)}function p(e){let t=f(G.x+Math.cos(e)*246,G.y+Math.sin(e)*246);return{x:j.x+t.x,y:j.y+t.y,angle:e}}let m=.7;async function h(e){let t=a.gunAngle,n=f(G.x,G.y),r=Math.atan2(e.y-(j.y+n.y),e.x-(j.x+n.x));return r<0&&r>-Math.PI+m&&(r=-Math.PI+m),await R(240,e=>{let n=_t(e);a.gunAngle=fr(t,r,n),a.aim=Math.max(a.aim,n),a.headTilt=L(0,-.1,n)}),r}function g(){R(560,e=>{a.flash=e<.32?1-e/.32:0,a.recoil=Math.sin(Math.min(1,e*2.2)*Math.PI)*(1-e*.35),a.smoke=e>.1?1-(e-.1)/.9:0}).then(async()=>{let e=a.gunAngle;await R(280,t=>{a.gunAngle=fr(e,cr,yt(t)),a.aim=1-t,a.headTilt=L(-.1,0,t)})})}return{canvas:e,tossHat(){I(`hat`)&&R(820,e=>{a.hatLift=4*e*(1-e)})},resize:n,setDrunk(t){let n=Math.max(0,Math.min(3,Math.round(Number(t)||0)));if(n===l)return u;l=n;let r=a.drunk,i=n/3,o=++c;return e.dataset.drunkLevel=String(n),e.setAttribute(`aria-label`,`Farmer: ${[`sober`,`tipsy`,`drunk`,`shitfaced`][n]}`),u=R(d.matches?1:800,e=>{o===c&&(a.drunk=L(r,i,_t(e)))}),u},async shootAt(e){let t=await h(e);return await St(70),g(),kn(),p(t)},catchScreenPoint(){let t=e.getBoundingClientRect(),n=f(lr.x,lr.y);return{x:t.left+n.x/j.w*t.width,y:t.top+n.y/j.h*t.height}},chipScreenPoint(){let t=e.getBoundingClientRect(),n=i(75,350);return{x:t.left+n.x/j.w*t.width,y:t.top+n.y/j.h*t.height}},async drinkBottle(){a.bottle={variant:`full`,x:lr.x,y:lr.y,rot:0,scale:1,alpha:1,glow:.6},await R(220,e=>{let t=_t(e);a.bottle.x=L(lr.x,ur.x,t),a.bottle.y=L(lr.y,ur.y,t),a.bottle.rot=L(0,1.9,t),a.bottle.glow=.6*(1-t),a.headTilt=L(0,.22,t)}),await R(420,e=>{let t=Math.sin(e*Math.PI*3);a.bottle.rot=1.9+t*.14,a.bottle.y=ur.y-Math.abs(t)*4,a.headTilt=.22+Math.abs(t)*.04}),a.bottle.variant=`empty`;let e={x:a.bottle.x,y:a.bottle.y,rot:a.bottle.rot};await R(320,t=>{let n=yt(t);a.headTilt=L(.24,0,n),a.bottle.x=e.x+n*170,a.bottle.y=e.y-Math.sin(n*Math.PI)*140+n*210,a.bottle.rot=e.rot+n*3.6,a.bottle.alpha=1-Math.max(0,(n-.55)/.45)}),a.bottle=null},async rackRifle(){let e=a.gunAngle;await R(180,t=>{let n=yt(t);a.gunAngle=fr(e,Math.PI-.18,n),a.aim=Math.max(a.aim,n*.7)}),await R(300,e=>{a.recoil=Math.abs(Math.sin(e*Math.PI*2))*.7}),a.recoil=0,await St(220);let t=a.gunAngle;await R(240,e=>{a.gunAngle=fr(t,cr,yt(e)),a.aim=.7*(1-e)})},setRampage(e){let t=a.gunAngle,n=a.aim;return R(260,r=>{let i=_t(r);a.gunAngle=fr(t,e?Math.PI-.22:cr,i),a.aim=L(n,e?.6:0,i)})}}}var kr=380,Ar=460,jr=`#ff5a2c`;function Mr(e,t){return _e(M(e,t))}function Nr(e,t,n){let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)}function Pr(e,t,n,r,i,a){let o=r*.09,s=[],c=[[-r,-r],[r,-r],[r,r],[-r,r]],l=0;for(let e=0;e<4;e+=1){let[r,u]=c[e],[d,f]=c[(e+1)%4];for(let e=0;e<4;e+=1){let c=e/4,p=r+(d-r)*c,m=u+(f-u)*c,h=(Nr(i,a,l)-.5)*2*o,g=(Nr(i,a,l+100)-.5)*2*o;s.push([t+p+h,n+m+g]),l+=1}}e.beginPath(),e.moveTo(s[0][0],s[0][1]);for(let t=1;t<s.length;t+=1)e.lineTo(s[t][0],s[t][1]);e.closePath()}function Fr(e,t,n,r={}){let{alpha:i=1,reveal:a=1,pulse:o=0}=r,{x:s,y:c}=M(t.row,t.col),l=(n/2-n*.025)*(.8+.2*a),u=kt(t.value);e.save(),e.globalAlpha=i*Math.min(1,a*1.6),e.translate(s,c),e.scale(D/O,1),I(`stamp`)&&e.rotate((1-a)*-.24),e.translate(-s,-c),Pr(e,s,c,l,t.row,t.col);let d=e.createLinearGradient(s,c-l,s,c+l);d.addColorStop(0,u.top),d.addColorStop(1,u.bottom),e.fillStyle=d,o>0&&(e.shadowColor=u.glow,e.shadowBlur=n*.16*o),e.fill(),e.shadowBlur=0,e.lineWidth=Math.max(2,n*.035),e.strokeStyle=u.edge,e.stroke(),e.save(),Pr(e,s,c,l,t.row,t.col),e.clip(),e.globalAlpha*=.22,e.fillStyle=u.edge,e.fillRect(s-l,c-l*.45,l*2,l*.12),e.fillRect(s-l,c+l*.3,l*2,l*.1),e.restore(),e.restore(),r.showValue!==!1&&jt(e,t,n,{alpha:i*Math.min(1,a*1.6),scale:.8+a*.2})}function Ir(e,t,n,r={}){if(!(!t||t.length===0))for(let i of t)Fr(e,i,n,r)}function Lr(e,t,n,r,i){At(e,t,n,r*(1.25-yt(Math.min(1,i/.7))*.25),i)}function Rr(e){let t=[];for(let n=0;n<16;n+=1){let r=n%2==0,i=n/16*Math.PI*2+Math.random()*.5;t.push({feather:r,angle:i,dist:e*(.35+Math.random()*.55),size:e*(r?.09+Math.random()*.06:.04+Math.random()*.03),spin:(Math.random()-.5)*7,droop:r?e*(.12+Math.random()*.2):0})}return t}function zr(e,t,n,r,i,a){e.save(),a<.25&&(e.globalAlpha=(1-a/.25)*.9,e.fillStyle=`#ffffff`,e.beginPath(),e.arc(t,n,r*.4*(1-a*.5),0,Math.PI*2),e.fill());let o=Math.min(1,a/.7);e.globalAlpha=(1-o)*.7,e.strokeStyle=`#ffd35a`,e.lineWidth=Math.max(2,r*.045*(1-o)),e.beginPath(),e.arc(t,n,r*(.2+o*.55),0,Math.PI*2),e.stroke();let s=yt(a);for(let r of i){let i=t+Math.cos(r.angle)*r.dist*s,o=n+Math.sin(r.angle)*r.dist*s+r.droop*a*a;e.save(),e.translate(i,o),e.rotate(r.angle+r.spin*a),e.globalAlpha=Math.max(0,1-a*1.15),r.feather?(e.fillStyle=`#fff6e0`,e.beginPath(),e.ellipse(0,0,r.size,r.size*.42,0,0,Math.PI*2),e.fill()):(e.fillStyle=a<.4?`#ffb02e`:jr,e.beginPath(),e.arc(0,0,r.size,0,Math.PI*2),e.fill()),e.restore()}e.restore()}async function Br(e,t,n,r,i={}){let a=i.farmer||null,o=i.revealed||[],s=i.highlights||[],{x:c,y:l}=M(r.row,r.col),u=o.slice(),d=new Set(i.hiddenWinners||[]),f=r=>F(e,t,n,s,{hiddenCells:d,drawUnderlay:e=>Ir(e,u,n),drawOverlay:r});await Promise.all([a?a.shootAt(Mr(r.row,r.col)):Promise.resolve(),R(kr,e=>{f(t=>Lr(t,c,l,n,e))})]),d.add(`${r.row},${r.col}`);let p=Rr(n);await R(Ar,i=>{F(e,t,n,s,{hiddenCells:d,drawUnderlay:e=>{Ir(e,u,n),Fr(e,r,n,{reveal:yt(Math.max(0,(i-.15)/.85))})},drawOverlay:e=>zr(e,c,l,n,p,i)})});let m=o.findIndex(e=>e.row===r.row&&e.col===r.col);m>=0?o.splice(m,1,{...r}):o.push({...r}),i.hiddenWinners&&i.hiddenWinners.add(`${r.row},${r.col}`)}async function Vr(e,t,n,r,{farmer:i,revealed:a}){if(t[r.row]?.[r.col]!==`wld`)throw Error(`Bottle shot target must be a chicken`);let{x:o,y:s}=M(r.row,r.col),c=r=>F(e,t,n,[],{drawUnderlay:e=>Ir(e,a,n),drawOverlay:r});await Promise.all([i.shootAt(Mr(r.row,r.col)),R(kr,e=>c(t=>Lr(t,o,s,n,e)))]);let l=a.findIndex(e=>e.row===r.row&&e.col===r.col);l>=0?a.splice(l,1,{...r}):a.push({...r}),await R(550,e=>c(t=>{I(`stamp`)&&Fr(t,r,n,{reveal:Math.min(1,e*3),alpha:1-e}),jt(t,r,n,{scale:1+Math.sin(e*Math.PI)*.2,angle:I(`stamp`)?-.24*(1-e)**3:0})}))}var Hr=.1,Ur=10,Wr=.1,Gr=`drunk-farmer-hud-style`;function Kr(e){return Number(e||0).toFixed(2)}function qr(e){let t=Math.round(Number(e||Hr)/Wr)*Wr;return Math.min(Ur,Math.max(Hr,Number(t.toFixed(1))))}function Jr(){if(document.getElementById(Gr))return;let e=document.createElement(`style`);e.id=Gr,e.textContent=`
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
      box-sizing: border-box;
      width: 100%; height: 100%; max-width: none; max-height: none;
      margin: 0; border: 0; padding: 12px;
      background: transparent;
      pointer-events: auto;
    }
    .game-hud__overlay::backdrop { background: rgba(0,0,0,.68); }
    .game-hud__overlay[open] {
      display: grid;
    }
    .game-hud__paytable-card {
      width: min(920px, 100%); box-sizing: border-box;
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
      z-index: 2;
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
    .game-hud__paytable-section { container-type: inline-size; }
    .table-swipe-hint { display:none; }
    @container (max-width: 759px) { .table-swipe-hint { display:block; } }
    .game-hud__paytable-table canvas { width:20px; height:20px; vertical-align:middle; margin-right:5px; }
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
    .game-hud--mobile .game-hud__demo { top: max(12px, env(safe-area-inset-top)); left: 50%; transform: translateX(-50%); }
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
      left: calc(50% - 78px); transform: translateX(-50%); text-align:center;
      /* Stats line: 0.44 of the stage below center, but never clipped by the
         window edge (short landscape windows put 0.44 past the bottom). */
      top: calc(100% - var(--tdf-footer) + 65px);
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
      top: calc(100% - var(--tdf-footer) + 65px);
      transform: translateX(-50%);
      text-align: center;
    }
    .game-hud--mobile .game-hud__control-bar .game-hud__bet {
      display: contents;
    }
    .game-hud--mobile .game-hud__control-bar .game-hud__icon-btn {
      position: absolute;
      top: calc(100% - var(--tdf-footer) + 32px);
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
      top: calc(100% - var(--tdf-footer) + 65px);
      transform: translateX(-50%);
      min-width: 0;
      text-align: center;
      pointer-events: auto;
    }
    .game-hud--mobile .game-hud__control-bar .game-hud__spin {
      position: absolute;
      left: 50%;
      top: calc(100% - var(--tdf-footer) + 32px);
      transform: translate(-50%, -50%);
      width: 58px;
      height: 58px;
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
      width: 42px;
      height: 42px;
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
      position: absolute; z-index: 5; pointer-events: none; width: clamp(12px, calc(var(--tdf-stage-w) * .045), 30px);
      border: 2px solid #b99150; border-radius: 16px;
      background: #19170feF; box-shadow: inset 0 0 12px #0009, 0 3px 10px #0008;
    }
    .drunk-meter__fill {
      position: absolute; inset: 0; border-radius: 13px;
      background: linear-gradient(to top, #728641, #d6b555 70%, #ffe29a);
      transform: scaleY(var(--fill, 0)); transform-origin: bottom;
      transition: transform 300ms ease-out;
    }
    .game-hud__bottle-slot { position:absolute; left:0; right:0; height:33.333333%; }
    .game-hud__bottle-slot:nth-of-type(1) { bottom:0; }
    .game-hud__bottle-slot:nth-of-type(2) { bottom:33.333333%; border-bottom:1px solid #fff6; }
    .game-hud__bottle-slot:nth-of-type(3) { bottom:66.666667%; border-bottom:1px solid #fff6; }
    .drunk-meter__value { position:absolute; top:calc(100% + 8px); left:50%; transform:translateX(-50%); font-size:11px; font-weight:900; color:#ffe6a3; }
    @media(prefers-reduced-motion:reduce) { .drunk-meter__fill { transition:none; } }
  `,document.head.appendChild(e)}function Yr(){let e=Array.from({length:10},(e,t)=>t+5),t={hay:`Hay bale`,cas:`Cassava`,pit:`Pitchfork`,dog:`Dog`};return`
    <p class="table-swipe-hint">Swipe to see more cluster sizes →</p>
    <div class="game-hud__paytable-table-wrap" tabindex="0" role="region" aria-label="Payouts by cluster size">
      <table class="game-hud__paytable-table">
        <thead><tr><th>Symbol</th>${e.map(e=>`<th>${e===14?`14+`:e}</th>`).join(``)}</tr></thead>
        <tbody>${Object.entries(xe).filter(([,e])=>Array.isArray(e)).map(([n,r])=>{let i=e.map(e=>`<td>${Kr(r[e]||0)}x</td>`).join(``);return`<tr><td><canvas width="48" height="48" aria-hidden="true" data-symbol="${n}"></canvas>${t[n]||n}</td>${i}</tr>`}).join(``)}</tbody>
      </table>
    </div>
  `}function Xr(){return`
    <div class="game-hud__info-grid">
      <div class="game-hud__paytable-row">
        <span class="game-hud__paytable-symbol">Bottles and free spins</span>
        <span class="game-hud__paytable-text">Chickens can drink adjacent bottles before collection. Only collected bottles count. The tiles beneath them are removed and the board refills. One or two collected bottles give up to one or two shots, each at a different remaining chicken. If no chicken remains, no shot is fired. Each hit gives the cell a multiplier (${Ce.buff_values.map(e=>`x${e.value}`).join(`, `)}). It can boost a win on this spin and stays until a later winning cluster uses it. Three collected bottles award ${Ee.count} free spins instead. The meter stays full throughout the feature and resets on the next paid spin.</span>
      </div>
      <div class="game-hud__paytable-row">
        <span class="game-hud__paytable-symbol">Chicken wilds</span>
        <span class="game-hud__paytable-text">Chickens are wild and substitute for other symbols. Each free spin starts with at least ${Ee.guaranteed_chickens} chickens. Every chicken in a winning cluster is shot. New free spin multipliers last for that spin only. Multipliers in the same cluster add together. Each cell can boost one win per spin.</span>
      </div>
      <div class="game-hud__paytable-row">
        <span class="game-hud__paytable-symbol">Limits</span>
        <span class="game-hud__paytable-text">The maximum win is ${ve}× your bet. The target return to player (RTP) is 94–96%. These values are provisional.</span>
      </div>
    </div>
  `}function Zr(e){e.className=`game-hud`,e.innerHTML=`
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
      <div class="game-hud__bet" aria-label="Bet">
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
      <label class="game-hud__mode" aria-label="Switch between desktop and mobile layouts">
        <input type="checkbox" data-hud="display-mode">
        <span class="game-hud__mode-track">
          <span class="game-hud__mode-option game-hud__mode-option--desktop" title="Desktop">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"></rect><path d="M8 20h8M12 16v4"></path></svg>
          </span>
          <span class="game-hud__mode-option game-hud__mode-option--mobile" title="Mobile">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2"></rect><path d="M11 18h2"></path></svg>
          </span>
        </span>
      </label>
      <button class="game-hud__paytable" type="button" data-hud="paytable" aria-label="Open paytable">?</button>
    </div>
    <div class="game-hud__bottle-rack" role="meter" aria-label="Bottle meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
      <span class="drunk-meter__fill"></span>
      ${[1,2,3].map(e=>`<div class="game-hud__bottle-slot" data-bottle-slot="${e}" style="bottom:${(e-1)*100/3}%" aria-hidden="true"></div>`).join(``)}
      <span class="drunk-meter__value" aria-hidden="true">0%</span>
    </div>
    <div class="game-hud__event" data-hud="event-win">
      <span class="game-hud__label">Bonus win</span>
      <span class="game-hud__value" data-hud="event-win-value">0.00x</span>
      <span class="game-hud__event-spin" data-hud="event-spin"></span>
    </div>
    <div class="game-hud__demo" aria-label="Demo">
        <button class="game-hud__demo-btn" type="button" data-hud="demo" title="Preview all features without changing your balance">DEMO</button>
      </div>
      <div class="game-hud__demo game-hud__demo--hidden" aria-hidden="true">
        <button class="game-hud__demo-btn" type="button" data-hud="demo-beer">Small</button>
        <button class="game-hud__demo-btn" type="button" data-hud="demo-wine">Big</button>
        <button class="game-hud__demo-btn" type="button" data-hud="demo-moonshine">Mega</button>
        <button class="game-hud__demo-btn" type="button" data-hud="demo-jug">Ultra</button>
        <button class="game-hud__demo-btn" type="button" data-hud="demo-barrel">Full</button>
    </div>
    <dialog class="game-hud__overlay" data-hud="overlay" aria-labelledby="paytable-heading">
      <div class="game-hud__paytable-card">
        <div class="game-hud__paytable-head">
          <h2 id="paytable-heading" class="game-hud__paytable-title">Paytable</h2>
          <button class="game-hud__paytable-close" type="button" data-hud="paytable-close" aria-label="Close paytable">x</button>
        </div>
        <div class="game-hud__paytable-body">
          <div class="game-hud__paytable-grid">
            <section class="game-hud__paytable-section">
              <h3>Cluster pays</h3>
              ${Yr()}
              <p class="game-hud__paytable-note">Five or more matching symbols connected horizontally or vertically form a winning cluster. Payouts are multiples of your bet. Chickens substitute for other symbols and have no payout of their own.</p>
            </section>
            <section class="game-hud__paytable-section">
              <h3>Game rules</h3>
              ${Xr()}
            </section>
          </div>
        </div>
      </div>
    </dialog>
  `}function Qr(e,t={}){let n=typeof e==`string`?document.querySelector(e):e;if(!n)throw Error(`initHud: container element not found.`);Jr(),Zr(n);for(let e of n.querySelectorAll(`[data-symbol]`)){let t=d(e.dataset.symbol);if(!t)continue;let n=48/Math.max(t.w,t.h),r=t.w*n,i=t.h*n;e.getContext(`2d`).drawImage(t.canvas,(48-r)/2,(48-i)/2,r,i)}let r=Number(t.balance??0),i=qr(t.bet??1),a=Number(t.lastWin??0),o=0,s=0,c=!1,l=``,u=!1,f={balance:n.querySelector(`[data-hud="balance"]`),lastWin:n.querySelector(`[data-hud="last-win"]`),bet:n.querySelector(`[data-hud="bet"]`),displayMode:n.querySelector(`[data-hud="display-mode"]`),eventBox:n.querySelector(`[data-hud="event-win"]`),eventWin:n.querySelector(`[data-hud="event-win-value"]`),eventSpin:n.querySelector(`[data-hud="event-spin"]`),spin:n.querySelector(`[data-hud="spin"]`),betMinus:n.querySelector(`[data-hud="bet-minus"]`),betPlus:n.querySelector(`[data-hud="bet-plus"]`),paytable:n.querySelector(`[data-hud="paytable"]`),demo:n.querySelector(`[data-hud="demo"]`),demoBeer:n.querySelector(`[data-hud="demo-beer"]`),demoWine:n.querySelector(`[data-hud="demo-wine"]`),demoMoonshine:n.querySelector(`[data-hud="demo-moonshine"]`),demoJug:n.querySelector(`[data-hud="demo-jug"]`),demoBarrel:n.querySelector(`[data-hud="demo-barrel"]`),overlay:n.querySelector(`[data-hud="overlay"]`),paytableClose:n.querySelector(`[data-hud="paytable-close"]`)};function p(){f.balance.textContent=`${Kr(r)}x`,f.lastWin.textContent=`${Kr(a)}x`,f.bet.textContent=`${Kr(i)}x`,f.eventWin.textContent=`${Kr(s)}x`,f.eventSpin.textContent=l?`Free spin ${l}`:``,f.eventBox.classList.toggle(`is-visible`,c),f.spin.disabled=u,f.demo.disabled=u,f.betMinus.disabled=u||i<=Hr,f.betPlus.disabled=u||i>=Ur,f.demoBeer.disabled=u,f.demoWine.disabled=u,f.demoMoonshine.disabled=u,f.demoJug.disabled=u,f.demoBarrel.disabled=u}function m(e){let n=qr(e);n!==i&&(i=n,p(),t.onBetChange&&t.onBetChange(i))}function h(e){e?(f.overlay.showModal(),f.paytableClose.focus()):(f.overlay.close(),f.paytable.focus())}f.betMinus.addEventListener(`click`,()=>m(i-Wr)),f.betPlus.addEventListener(`click`,()=>m(i+Wr));let g=localStorage.getItem(`tdf-display-mode`),_=g?g===`mobile`:window.innerHeight>window.innerWidth;f.displayMode.checked=_,f.displayMode.addEventListener(`change`,()=>{localStorage.setItem(`tdf-display-mode`,f.displayMode.checked?`mobile`:`desktop`),window.location.reload()}),f.spin.addEventListener(`click`,()=>{t.onSpin&&t.onSpin()}),f.demo.addEventListener(`click`,()=>{u||t.onDemo?.()}),f.demoBeer.addEventListener(`click`,()=>{t.onDemoBottle&&t.onDemoBottle(`beer`)}),f.demoWine.addEventListener(`click`,()=>{t.onDemoBottle&&t.onDemoBottle(`wine`)}),f.demoMoonshine.addEventListener(`click`,()=>{t.onDemoBottle&&t.onDemoBottle(`moonshine`)}),f.demoJug.addEventListener(`click`,()=>{t.onDemoBottle&&t.onDemoBottle(`jug`)}),f.demoBarrel.addEventListener(`click`,()=>{t.onDemoBottle&&t.onDemoBottle(`barrel`)}),f.paytable.addEventListener(`click`,()=>h(!0)),f.paytableClose.addEventListener(`click`,()=>h(!1)),f.overlay.addEventListener(`click`,e=>{e.target===f.overlay&&h(!1)});let v=document.querySelector(`#stage`);function y(){let e=!!(v&&v.classList.contains(`tdf-mobile`)),t=v&&v.clientWidth||window.innerWidth;n.classList.toggle(`game-hud--compact`,!e&&Math.min(t,window.innerWidth)<560),n.classList.toggle(`game-hud--mobile`,e),n.classList.toggle(`game-hud--desktop`,!e)}window.addEventListener(`resize`,y),y();let b=n.querySelector(`.game-hud__bottle-rack`),x=[...b.querySelectorAll(`[data-bottle-slot]`)];if(v){v.append(b);let e=E.x+E.w;b.style.left=`calc(${100*e/w}% + 5px)`,b.style.top=`${100*(E.y+E.h*.18)/T}%`,b.style.height=`${100*E.h*.64/T}%`}return p(),{spinButton:f.spin,getBet:()=>i,getLastWin:()=>a,setSpinDisabled(e){u=!!e,t.onBusyChange?.(u),p()},setBalance(e){r=Number(e||0),p()},setLastWin(e){a=Number(e||0),p()},bottleSlots:x,getBottleCount:()=>o,setBottleCount(e){let t=Math.max(0,Math.min(3,Math.trunc(e)));o=t;let n=t===3?100:t*100/3;b.style.setProperty(`--fill`,t/3),b.setAttribute(`aria-valuenow`,n.toFixed(4)),b.setAttribute(`aria-valuetext`,`${n.toFixed(1)} percent, ${t} of 3 bottles`),b.querySelector(`.drunk-meter__value`).textContent=`${Math.round(n)}%`},showEventWin(e=0,t=``){s=Number(e||0),c=!0,l=t,p()},setEventWin(e,t){s=Number(e||0),t!==void 0&&(l=t),p()},hideEventWin(){s=0,c=!1,l=``,p()}}}var $r=`drunk-farmer-win-celebration-style`,ei=[{id:`super`,label:`SUPER WIN`,min:100},{id:`mega`,label:`MEGA WIN`,min:50},{id:`big`,label:`BIG WIN`,min:20},{id:`nice`,label:`NICE WIN`,min:5},{id:`win`,label:`WIN`,min:1}],ti={win:900,nice:1100,big:1500,mega:1900,super:2300},ni=900,ri=250;function ii(e){return`${Number(e||0).toFixed(2)}x`}function ai(e,t){let n=t>0?e/t:0;return ei.find(e=>n>=e.min)||null}function oi(){if(document.getElementById($r))return;let e=document.createElement(`style`);e.id=$r,e.textContent=`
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
      transition: opacity ${ri}ms ease;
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
  `,document.head.appendChild(e)}function si(e){return 1-(1-e)**3}function ci(){return!!document.querySelector(`#stage.tdf-mobile`)}function li(e){let t=document.createElement(`div`);return t.className=`win-toast${ci()?` win-toast--mobile`:``}`,t.textContent=`WIN ${ii(e)}`,document.body.appendChild(t),setTimeout(()=>t.remove(),1150),new Promise(e=>setTimeout(e,450))}function ui({win:e,tier:t,label:n,isFreeSpinTotal:r}){return new Promise(i=>{let a=document.createElement(`div`);a.className=`win-celebration win-celebration--${t.id}${ci()?` win-celebration--mobile`:``}`,a.innerHTML=`
      <div class="win-celebration__inner">
        ${r?`<span class="win-celebration__sub">TOTAL WIN</span>`:``}
        <span class="win-celebration__label"></span>
        <span class="win-celebration__amount">${ii(0)}</span>
      </div>
    `,a.querySelector(`.win-celebration__label`).textContent=n||t.label;let o=a.querySelector(`.win-celebration__amount`);document.body.appendChild(a),requestAnimationFrame(()=>a.classList.add(`is-visible`));let s=ti[t.id]||1200,c=performance.now(),l=0,u=0,d=!1;function f(t){cancelAnimationFrame(l),o.textContent=ii(e),u=setTimeout(p,t)}function p(){d||(d=!0,clearTimeout(u),a.classList.remove(`is-visible`),setTimeout(()=>{a.remove(),i()},ri))}function m(t){let n=Math.min(1,(t-c)/s);if(o.textContent=ii(e*si(n)),n>=1){f(ni);return}l=requestAnimationFrame(m)}l=requestAnimationFrame(m)})}function di({win:e=0,bet:t=1,label:n,tier:r,isFreeSpinTotal:i=!1}={}){let a=r||ai(e,t);return!a||e<=0?Promise.resolve():(oi(),a.id===`win`&&!i?li(e):ui({win:e,tier:a,label:n,isFreeSpinTotal:i}))}function fi(e,t){let n=e.reduce((e,t)=>e+t.weight,0),r=t()*n;for(let t of e)if(r-=t.weight,r<0)return t;return e[e.length-1]}function pi(e,t,n=Math.random){let r=[];t.forEach((e,t)=>e.forEach((e,n)=>{e===`wld`&&r.push({row:t,col:n})}));let i=[],a=e===3?0:Math.min(e,r.length);for(let e=0;e<a;e++){let e=r.splice(Math.floor(n()*r.length),1)[0];i.push({...e,value:fi(Ce.buff_values,n).value})}return{shots:i.map(e=>({...e,shot:!0})),buffed:i,shotCount:i.length}}function mi(e,t,n=Math.random,r={}){let i=!!r.freeSpin,a=i?Ee.shot_chance:0,o=new Set,s=[];for(let t of e.steps)for(let e of t.clusters)for(let{row:n,col:r}of e.cells){if(t.grid[n][r]!==`wld`)continue;let e=`${n},${r}`;o.has(e)||(o.add(e),s.push({row:n,col:r}))}let c=[],l=[];for(let{row:e,col:t}of s){let r=a>0&&n()<a,i=0;r&&(i=fi(Ce.buff_values,n).value,l.push({row:e,col:t,value:i})),c.push({row:e,col:t,shot:r,value:i})}return{shotChance:a,freeSpin:i,shots:c,buffed:l,chickenCount:c.length,shotCount:l.length}}function hi(e,t){if(t.length===0)return{win:e.totalWin,boostedClusters:[]};let n=new Map(t.map(e=>[`${e.row},${e.col}`,e.value])),r=new Set,i=0,a=[];return e.steps.forEach((e,t)=>{let o=e.winMultiplier||1;for(let s of e.clusters){let e=dn(s),c=0;for(let e of s.cells){let t=`${e.row},${e.col}`,i=n.get(t);i&&!r.has(t)&&(c+=i,r.add(t))}let l=c>0?c:1,u=e*l*o;i+=u,l>1&&a.push({step:t,symbol:s.symbol,size:s.cells.length,baseWin:e,factor:l,win:u})}}),{win:i,boostedClusters:a}}function gi(e,t){let n=new Map(e.map(e=>[`${e.row},${e.col}`,{value:e.value,age:e.age||0}]));for(let e of t){let t=`${e.row},${e.col}`,r=n.get(t);n.set(t,{value:r===void 0?e.value:Math.min(r.value+e.value,we.max_value),age:0})}return Array.from(n,([e,{value:t,age:n}])=>{let[r,i]=e.split(`,`).map(Number);return{row:r,col:i,value:t,age:n}})}function _i(e,t,n,r={}){let i=r.persistFresh!==!1;if(e.length===0)return[];let a=new Set;for(let e of n.steps)for(let t of e.clusters)for(let{row:e,col:n}of t.cells)a.add(`${e},${n}`);let o=new Set(t.map(e=>`${e.row},${e.col}`)),s=[];for(let t of e){let e=`${t.row},${t.col}`;if(i&&o.has(e))s.push({...t,age:0});else if(!a.has(e)){let e=(t.age||0)+1,n=we.ferment_interval>0&&e%we.ferment_interval===0?Math.min(t.value+we.ferment_amount,we.max_value):t.value;s.push({...t,value:n,age:e})}}return s}function vi(){return{count:0}}function yi(e,t=Math.random){let n=t()<Se.spawn_chance?fi(Se.count_weights,t).count:0,r=Array.from({length:N.rows*N.cols},(e,t)=>({row:Math.floor(t/N.cols),col:t%N.cols})),i=[];for(let e=0;e<n;e++)i.push(r.splice(Math.floor(t()*r.length),1)[0]);return{state:{count:n},count:n,cells:i,bottleSpawned:n>0,triggerEvent:n===3}}function bi(){let e=typeof globalThis<`u`&&globalThis.crypto||typeof window<`u`&&window.crypto||typeof self<`u`&&self.crypto;if(!e||!e.subtle)throw Error(`Web Crypto API (crypto.subtle) is not available in this environment.`);return e}function xi(e){let t=``;for(let n=0;n<e.length;n+=1)t+=e[n].toString(16).padStart(2,`0`);return t}function Si(e=32){let t=new Uint8Array(e);return bi().getRandomValues(t),xi(t)}function Ci(e=16){let t=new Uint8Array(e);return bi().getRandomValues(t),xi(t)}var wi=e=>`${e.row},${e.col}`;function Ti(e,t,n=Math.random){let r=e.map(e=>e.slice()),i=new Set,a=[];e.forEach((n,r)=>n.forEach((n,o)=>{if(n!==`wld`)return;let s=t.find(t=>!i.has(wi(t))&&e[t.row][t.col]!==`wld`&&Math.abs(r-t.row)+Math.abs(o-t.col)===1);s&&(i.add(wi(s)),a.push({from:{row:r,col:o},to:{...s}}))}));for(let{from:e,to:t}of a)r[e.row][e.col]=null,r[t.row][t.col]=`wld`;let o=t.filter(e=>!i.has(wi(e)));if(!t.length)return{drinks:a,events:[],remainingCells:o,grid:r,sharedWilds:[]};let s=r.map(e=>e.slice());for(let e of o)r[e.row][e.col]=null;let c=r.map(e=>e.slice()),l=r,u=[],d=new Set,f=new Set(t.map(wi));for(let{to:e}of a){let t=l.map(e=>e.slice()),r=bn(t,e,n,f);l=xn(t,e,r);for(let e of r.moves)d.delete(wi(e.from)),d.add(wi(e.to));u.push({cell:e,before:t,plan:r,movedGrid:l})}let p=Sn(l,[],n);u.length&&Object.assign(u.at(-1),p);let m=p.falls.filter(e=>d.has(wi(e.from))).map(e=>e.to);return{drinks:a,drunkGrid:s,collectionGrid:c,gravity:p,events:u,remainingCells:o,grid:p.settledGrid,sharedWilds:m}}var Ei=Object.freeze({IDLE:`IDLE`,SPINNING:`SPINNING`,TUMBLING:`TUMBLING`,RESULT:`RESULT`});function Di(){return{phase:Ei.IDLE,bottle:vi(),persistentBuffs:[],freeSpins:{remaining:0,total:0,sessionWin:0},seeds:{serverSeed:Si(),clientSeed:Ci(),nonce:0},spinCount:0,lastResult:null}}function Oi(e,t){let n=[],r=0;for(let t=0;t<N.rows;t+=1)for(let i=0;i<N.cols;i+=1)e[t][i]===`wld`?r+=1:n.push({row:t,col:i});let i=Ee.guaranteed_chickens-r;for(;i>0&&n.length>0;){let r=Math.floor(t()*n.length),{row:a,col:o}=n[r];n.splice(r,1),e[a][o]=`wld`,--i}}function ki(e,t){let n=e.seeds.nonce+1;return{phase:Ei.RESULT,seeds:{...e.seeds,nonce:n},spinCount:e.spinCount+1,lastResult:t}}function Ai(e,t=Math.random){let n=e.freeSpins||{remaining:0,total:0,sessionWin:0},r=n.remaining>0,i=r?{state:vi(),count:0,cells:[],bottleSpawned:!1,triggerEvent:!1}:yi(e.bottle,t),a=Ie();r&&Oi(a,t);let o=Ti(a,i.cells,t),s=o.remainingCells.length;i.triggerEvent=s===3,i.state={count:s};let c=o.grid,l=pi(s,c,t),u=vn(c,t,{persistentStickyWilds:!0,temporaryWilds:!0,sharedWilds:o.sharedWilds,sharedWildLimit:be.moved_wild_cluster_limit}),d=mi(u,0,t,{freeSpin:r}),f=[...l.buffed,...d.buffed],p=gi(e.persistentBuffs,f),m,h=!r&&!i.bottleSpawned?Cn(a,u,t):null,g=h?{...u,steps:[...u.steps,...h.tumble.steps],totalWin:u.totalWin+h.tumble.totalWin,cascadeLog:[...u.cascadeLog,...h.tumble.cascadeLog],cascadeLevel:u.steps.length+h.tumble.steps.length,temporaryWildCount:u.temporaryWildCount+h.tumble.temporaryWildCount,finalGrid:h.tumble.finalGrid}:u,{win:_,boostedClusters:v}=hi(g,p),y=_i(p,f,g,{persistFresh:!r||Ee.buffs_persist}),b=Math.min(_,ve),x=null;if(r){let e=n.sessionWin;b=Math.min(b,ve-e);let t=e+b,r=n.remaining-1;x={index:n.total-n.remaining+1,total:n.total,remaining:r,sessionWin:t},m=r>0?{remaining:r,total:n.total,sessionWin:t}:{remaining:0,total:0,sessionWin:0}}else m=i.triggerEvent?{remaining:Ee.count,total:Ee.count,sessionWin:0}:n;let S={serverSeed:e.seeds.serverSeed,clientSeed:e.seeds.clientSeed,nonce:e.seeds.nonce+1},C={baseWin:_,totalWin:b,isFreeSpin:r,seedInfo:S,grid:a,cascadeGrid:c,drunkChickens:o,tumble:g,baseTumble:u,seedBonus:h,chickenShots:d,bottleShots:l,boostedClusters:v,freeSpins:x,freeSpinsQueued:!r&&i.triggerEvent?Ee.count:0,baseWinRaw:g.totalWin,effectiveBuffs:p,persistentBuffs:y,cascadeLevel:g.cascadeLevel,cascadeLog:g.cascadeLog,temporaryWildCount:g.temporaryWildCount,bottle:{spawned:i.bottleSpawned,count:s,spawnedCount:i.count,cells:i.cells,collectedCells:o.remainingCells,triggerFreeSpins:i.triggerEvent,frozen:r},phases:[Ei.SPINNING,Ei.TUMBLING,Ei.RESULT]};return{state:{...e,...ki(e,C),bottle:i.state,persistentBuffs:y,freeSpins:m},result:C}}var ji=(e=5,t=0)=>[{row:2,col:2,value:e,age:t}],Mi=e=>e.tumble.steps.some(e=>e.clusters.some(e=>e.cells.some(e=>e.row===2&&e.col===2))),Ni=[{id:`stamp-demo`,label:`Multiplier stamp and payout`,description:`A chicken gets a multiplier and a winning cluster lands on its cell.`,matches:e=>e.bottleShots.buffed.some(t=>e.tumble.steps.some(e=>e.clusters.some(e=>e.cells.some(e=>e.row===t.row&&e.col===t.col))))},{id:`empty`,label:`Spin without a win`,description:`The symbols land without forming a winning cluster.`,matches:e=>!e.bottle.spawnedCount&&!e.seedBonus&&e.totalWin===0},{id:`cascade`,label:`Clusters and cascades`,description:`Five or more matching neighbors pay out and disappear. New symbols fall into place.`,matches:e=>!e.bottle.spawnedCount&&!e.seedBonus&&e.baseTumble.steps.length>=2},{id:`late`,label:`Late cascades`,description:`Cascade payouts increase from step four. Each spin can have up to seven paying steps.`,matches:e=>e.baseTumble.steps.length>=4},{id:`wild`,label:`Chicken wild`,description:`A chicken substitutes for another symbol and stays in place during cascades after it helps form a winning cluster.`,matches:e=>e.baseTumble.steps.length>=2&&e.baseTumble.steps[0].stickyWilds.length>0},{id:`temporary`,label:`Temporary chicken`,description:`An extra wild can appear before the game checks for clusters in a later cascade.`,matches:e=>e.baseTumble.steps.some(e=>e.temporaryWilds.length>0)},{id:`one`,label:`One bottle, one shot`,description:`A bottle is collected and its cell refills. The farmer shoots a remaining chicken to give its cell a multiplier.`,matches:e=>e.bottle.count===1&&e.bottleShots.buffed.length===1},{id:`two`,label:`Two bottles, two shots`,description:`Two different chickens receive cell multipliers of ×3, ×5 or ×10.`,matches:e=>e.bottle.count===2&&e.bottleShots.buffed.length===2},{id:`no-target`,label:`Bottle without a chicken`,description:`The bottle is collected and the symbols fall. With no chicken on the board, the farmer takes no shot.`,matches:e=>e.bottle.count>0&&e.bottle.count<3&&e.bottleShots.buffed.length===0},{id:`drink`,label:`Drinking chicken and scattered seeds`,description:`A chicken moves to a neighboring bottle and drinks it. When shot, it leaves the board and scatters 2–7 seeds. Other chickens move to the seeds to eat.`,matches:e=>e.drunkChickens.drinks.length>0&&e.drunkChickens.events.some(e=>e.plan.moves.length>0)},{id:`sack`,label:`Feed sack`,description:`The sack scatters seeds. Chickens move to neighboring seeds, then symbols fall and the board is checked for new clusters.`,matches:e=>e.seedBonus?.plan.moves.length>0},{id:`waiting`,label:`Waiting multiplier`,description:`The multiplier stays on its cell while symbols fall. It waits until a winning cluster covers that cell.`,buffs:()=>ji(),matches:e=>!Mi(e)&&!e.bottle.spawnedCount},{id:`consume`,label:`Waiting multiplier pays out`,description:`A stored multiplier boosts the next win on its cell and is used up. Each cell can boost one win per spin.`,buffs:()=>ji(),matches:e=>Mi(e)&&!e.bottle.spawnedCount},{id:`stack`,label:`Stacking multipliers`,description:`A new shot adds to the multiplier already on the cell, up to ×25.`,buffs:()=>ji(23),matches:e=>e.bottleShots.buffed.some(e=>e.row===2&&e.col===2)},{id:`ferment`,label:`Fermenting multiplier`,description:`Every ten spins a waiting multiplier increases by one, up to ×25. This preview starts after nine spins.`,buffs:()=>ji(5,we.ferment_interval-1),matches:e=>!Mi(e)&&!e.bottle.spawnedCount},{id:`free`,label:`Three bottles and five free spins`,description:`Three collected bottles award five free spins. Each starts with at least three chickens. Chickens in winning clusters are shot. New multipliers last only for that free spin.`,matches:e=>e.freeSpinsQueued>0},...[1,5,20,50,100].map((e,t)=>({id:`win-${e}`,label:[`WIN`,`NICE WIN`,`BIG WIN`,`MEGA WIN`,`SUPER WIN`][t],description:`Preview the win celebration for ${e}× your bet.`,celebration:e})),{id:`free-summary`,label:`Free spins win total`,description:`See the total win at the end of a free spins feature.`,celebration:25,freeSummary:!0},{id:`cap`,label:`Maximum win of 5000×`,description:`Preview the celebration at the 5000× cap. The amount is for demonstration only.`,celebration:5e3}];async function Pi(e,t){for(let n=0;n<3e4;n++){let r=Ai(e);if(t(r.result))return r;n%100==99&&await new Promise(e=>setTimeout(e,0))}throw Error(`Could not prepare the demo. Please try again.`)}function Fi(e){let t=document.createElement(`style`);t.textContent=`
    .game-settings, .settings-gear { position:fixed; color:#ffe9a8; background:#16200cf5; border:1px solid #bb9854; box-shadow:0 4px 16px #0007; }
    .settings-gear { right:max(10px,env(safe-area-inset-right)); bottom:max(10px,env(safe-area-inset-bottom)); z-index:20; width:44px; height:44px; border-radius:50%; font-size:26px; cursor:pointer; }
    .game-settings { inset:auto max(10px,env(safe-area-inset-right)) calc(max(10px,env(safe-area-inset-bottom)) + 52px) auto; margin:0; width:min(276px,calc(100vw - 52px)); max-height:calc(100dvh - 96px); overflow:auto; padding:14px; border-radius:12px; font-size:14px; }
    .game-settings label { display:flex; justify-content:space-between; font-weight:700; }
    .game-settings input { accent-color:#ffd16b; }
    .game-settings input[type=range] { width:100%; height:32px; margin:4px 0; }
    .game-settings fieldset { margin:4px 0 10px; padding:6px 0; border:0; border-top:1px solid #826b3c; }
    .game-settings legend { padding-right:8px; color:#ffda83; font-weight:800; }
    .game-settings fieldset label { align-items:center; min-height:44px; cursor:pointer; }
    .game-settings input[type=checkbox] { width:19px; height:19px; }
    .effect-row { display:flex; gap:8px; align-items:center; }
    .effect-row label { flex:1; gap:5px; }
    .effect-preview { min-height:40px; padding:4px 9px; border:1px solid #826b3c; border-radius:7px; background:#29371b; color:#ffe9a8; font:inherit; cursor:pointer; }
    .effect-preview:disabled { opacity:.45; cursor:default; }
    .event-tests { border-top:1px solid #826b3c; }
    .event-tests summary { cursor:pointer; padding:12px; font-weight:800; min-height:24px; }
    .event-tests__body { padding:0 10px 10px; max-height:min(30vh,270px); overflow:auto; overscroll-behavior:contain; }
    .event-tests p { margin:0 0 10px; line-height:1.45; }
    .event-tests button { display:block; width:100%; min-height:44px; margin-top:6px; padding:8px; text-align:left; font:inherit; color:#ffe9a8; border:1px solid #826b3c; border-radius:6px; background:#29371b; cursor:pointer; }
    .event-tests button:hover { background:#42512a; }
    .event-tests button:active { background:#596338; }
    .event-tests button:focus-visible,.event-tests summary:focus-visible { outline:3px solid #ffd75e; outline-offset:2px; }
    .event-tests button:disabled { opacity:.45; cursor:not-allowed; }
    .event-tests [aria-pressed=true] { border-color:#ffd75e; }
  `,document.head.append(t);let n=document.createElement(`details`);n.className=`event-tests`;let r=document.createElement(`button`);r.type=`button`,r.className=`settings-gear`,r.textContent=`⚙`,r.setAttribute(`aria-label`,`Settings`);let i=document.createElement(`section`);i.className=`game-settings`,i.popover=`auto`,i.setAttribute(`aria-label`,`Settings`),r.popoverTargetElement=i,i.innerHTML=`<label for="bounce-strength">Bounce strength <output for="bounce-strength"></output></label><input id="bounce-strength" type="range" min="0" max="200" step="5">`;let a=i.querySelector(`input`),o=i.querySelector(`output`);a.value=String(Math.round(qe*100));function s(){o.value=a.value+` %`,a.setAttribute(`aria-valuetext`,o.value)}s(),a.addEventListener(`input`,()=>{Je(a.valueAsNumber),s()});let c=document.createElement(`summary`);c.textContent=`Preview game events`;let l=document.createElement(`div`);l.className=`event-tests__body`;let u=document.createElement(`p`);u.textContent=`Choose an event to preview. Your balance and game state are restored afterward.`,u.setAttribute(`role`,`status`),l.append(u);let d=Ni.map(t=>{let r=document.createElement(`button`);return r.type=`button`,r.textContent=t.label,r.title=t.description,r.dataset.eventTest=t.id,r.setAttribute(`aria-pressed`,`false`),r.addEventListener(`click`,async()=>{u.textContent=t.description,n.open=!1,i.hidePopover(),r.setAttribute(`aria-pressed`,`true`);try{await e(t)}finally{r.setAttribute(`aria-pressed`,`false`)}}),l.append(r),r});n.append(c,l);let f=document.createElement(`fieldset`),p=document.createElement(`legend`);p.textContent=`Animations`,f.append(p);let m=!1,h=[];function g(){for(let{button:e,id:t}of h)e.disabled=m||!Qe(t)}for(let{id:t,label:n,scene:r}of Ye){let a=document.createElement(`label`),o=document.createElement(`input`);o.type=`checkbox`,o.checked=Qe(t),o.addEventListener(`change`,()=>{$e(t,o.checked),g()}),a.append(n,o);let s=document.createElement(`div`);if(s.className=`effect-row`,s.append(a),r){let a=document.createElement(`button`);a.type=`button`,a.className=`effect-preview`,a.textContent=`Preview`,a.setAttribute(`aria-label`,`Preview: `+n),a.addEventListener(`click`,()=>{i.hidePopover(),e(Ni.find(e=>e.id===r))}),h.push({button:a,id:t}),s.append(a)}f.append(s)}return g(),i.append(f,n),document.body.append(r,i),{setBusy(e){m=e,d.forEach(e=>{e.disabled=m}),g()}}}function Ii(e,t,n,r){p(e,f(),t,n,r*.82,r*.9)}function Li(e){return new Map(e.map(e=>[`${e.row},${e.col}`,{draw:Ii}]))}async function Ri(e,t,n,r,i,a,o,s){n=n.map(e=>e.slice());let c=i.slice(),l=()=>F(e,n,r,[],{hiddenCells:new Set(c.map(e=>`${e.row},${e.col}`)),drawUnderlay:o,drawOverlay:e=>c.forEach(t=>{let n=M(t.row,t.col);Ii(e,n.x,n.y,r)})});await R(400,l);let u=document.createElement(`canvas`);u.style.cssText=`position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:45`,u.width=window.innerWidth*devicePixelRatio,u.height=window.innerHeight*devicePixelRatio;let d=u.getContext(`2d`);d.scale(devicePixelRatio,devicePixelRatio),document.body.appendChild(u);try{for(let e=0;e<i.length;e++){let i=c.shift();n[i.row][i.col]=null;let o=M(i.row,i.col);await R(550,n=>{l();let i=t.getBoundingClientRect(),s=a.bottleSlots[e].getBoundingClientRect(),c=i.left+o.x/k*i.width,u=i.top+o.y/A*i.height,f=n*n*(3-2*n);d.clearRect(0,0,window.innerWidth,window.innerHeight);let p=r/A*i.height*(1-f)+s.height*.7*f;Ii(d,c+(s.x+s.width/2-c)*f,u+(s.y+s.height/2-u)*f-Math.sin(n*Math.PI)*35,p)}),a.setBottleCount(e+1),e===2&&I(`rack`)&&(a.bottleSlots[0].parentElement.animate([{rotate:`0deg`},{rotate:`8deg`},{rotate:`-5deg`},{rotate:`2deg`},{rotate:`0deg`}],{duration:530,easing:`ease-out`}),a.bottleSlots.forEach((e,t)=>{let n=document.createElement(`span`);n.className=`bottle-clink`,e.append(n);let r=n.animate([{opacity:0,rotate:`0deg`},{opacity:1,rotate:t%2?`-14deg`:`14deg`,offset:.26},{opacity:1,rotate:t%2?`8deg`:`-8deg`,offset:.54},{opacity:0,rotate:`0deg`}],{duration:480,delay:t*35,fill:`both`});r.onfinish=()=>n.remove()})),s?.(e+1)}}finally{u.remove()}F(e,n,r,[],{drawUnderlay:o})}var zi=e=>`${e.row},${e.col}`;async function Bi(e,t,n,r,i,a){if(!r.drinks.length)return;let o=new Set([...i,...r.drinks.flatMap(e=>[e.from,e.to])].map(zi)),s=new Map(r.drinks.map((e,t)=>[zi(e.to),t]));await R(1500,c=>F(e,t,n,[],{hiddenCells:o,drawUnderlay:a,drawOverlay:e=>{for(let t of i){let r=M(t.row,t.col),i=s.has(zi(t))?1-Qt(c,s.get(zi(t))).eat:1;i&&Ii(e,r.x,r.y,n*i)}for(let[t,i]of r.drinks.entries())$t(e,M(i.from.row,i.from.col),M(i.to.row,i.to.col),n,Qt(c,t),{drinking:!0})}}))}async function Vi(e,t,n,r,i){!n.events.length&&n.gravity&&await En(e,t,n.gravity,i);for(let a of n.events)await Tn(e,a.before,t,a.cell,{farmer:r,drawUnderlay:i,plan:a.plan,gravity:a,source:`chicken`})}await u();var K=1e3,q=Di(),{canvas:Hi,ctx:J,cellSize:Y,resize:Ui}=ge(`#stage`),X=Or();function Wi(e){return e.win>=20*e.bet&&X.tossHat(),di(e)}var Gi=he(E,`bonus-tile-layer`);Gi.canvas.style.pointerEvents=`none`,Gi.canvas.style.zIndex=`3`;var Z=null;function Ki(){let e=Gi.ctx;if(e.clearRect(0,0,k,A),!Z)return;let{row:t,col:n}=Z;for(let r=0;r<=t;r++){let{x:i,y:a}=M(r,n);ae(e,i,a,Y),r===t?m(e,i,a,Y):ie(e,$[r+1][n],i,a,Y)}}var qi=Fi(e=>ta(e)),Q=Qr(`#hud`,{balance:K,bet:1,lastWin:0,onSpin:ea,onDemo:()=>ta(),onBusyChange:e=>qi.setBusy(e)}),$=Ie(),Ji=[],Yi=e=>Ir(e,Ji,Y),Xi={drawUnderlay:e=>Ir(e,Ji,Y,{showValue:!1}),drawOverlay:e=>Mt(e,Ji,Y)};F(J,$,Y,[],Xi),window.addEventListener(`resize`,()=>{Ui(),X.resize(),Gi.resize(),Ki(),Q.spinButton.disabled||F(J,$,Y,[],Xi)});function Zi(e,t=1500){let n=document.createElement(`div`);n.className=`event-banner`,n.textContent=e,document.querySelector(`#stage`).appendChild(n),setTimeout(()=>n.remove(),t)}var Qi=650,$i=e=>new Promise(t=>setTimeout(t,e));async function ea(){if(Q.spinButton.disabled)return;let e=Q.getBet();if(!(K<e)){Q.setSpinDisabled(!0);try{K-=e,Q.setBalance(K),Q.setLastWin(0),Q.setBottleCount(0),X.setDrunk(0);let t=await ra(e),n=t,r=q.freeSpins.remaining>0;for(;q.freeSpins.remaining>0;)await $i(Qi),n+=await ra(e);na&&(X.setRampage(!1),na=!1,Q.hideEventWin()),Q.setLastWin(n),r&&n-t>0&&await Wi({win:n-t,bet:e,label:`FREE SPINS WIN`,isFreeSpinTotal:!0})}finally{Q.setSpinDisabled(!1)}}}async function ta(e=null){if(Q.spinButton.disabled)return;let t={gameState:q,balance:K,lastGrid:$,lastBuffs:Ji,lastBonusCell:Z,lastWin:Q.getLastWin(),bottleCount:Q.getBottleCount()},n=document.createElement(`div`);n.className=`event-chip`,n.setAttribute(`role`,`status`),n.style.pointerEvents=`auto`,Object.assign(n.style,{animation:`none`,left:`50%`,top:`calc(var(--stage-crop-top, 0px) + 8px)`,width:`min(90%, 620px)`,boxSizing:`border-box`,whiteSpace:`normal`,textAlign:`center`});let r=document.createElement(`span`),i=document.createElement(`button`);i.className=`demo-stop`,i.textContent=`End demo`,i.style.marginLeft=`12px`;let a=!1;i.onclick=()=>{a=!0,i.disabled=!0,r.textContent=`Stopping after this spin…`},n.append(r,i),document.querySelector(`#stage`).appendChild(n),Q.setSpinDisabled(!0),q=Di(),Ji=[];try{let t=e?[e]:Ni;for(let[n,i]of t.entries()){if(a)break;if(r.textContent=e?i.label:`DEMO ${n+1}/${t.length} · ${i.label}`,i.celebration){await Wi({win:i.celebration*Q.getBet(),bet:Q.getBet(),...i.freeSummary?{label:`FREE SPINS WIN`,isFreeSpinTotal:!0}:{}});continue}q=Di(),q.persistentBuffs=i.buffs?.()||[],Ji=q.persistentBuffs.map(e=>({...e}));let o=await Pi(q,i.matches);if(a)break;for(Q.setBottleCount(0),X.setDrunk(0),Q.setLastWin(await ra(Q.getBet(),o));!a&&q.freeSpins.remaining>0;)await $i(Qi),await ra(Q.getBet());a||await $i(900)}}catch(e){console.error(`Demo:`,e),Zi(`The demo could not play. Please try again.`)}finally{({gameState:q,balance:K,lastGrid:$,lastBuffs:Ji,lastBonusCell:Z}=t),X.setRampage(!1),na=!1;let e=t.bottleCount;X.setDrunk(e),Q.hideEventWin(),Q.setBalance(K),Q.setLastWin(t.lastWin),Q.setBottleCount(e),Ki(),F(J,$,Y,[],Xi),n.remove(),Q.setSpinDisabled(!1)}}var na=!1;async function ra(e,t=null){let n=q.freeSpins.remaining>0;X.setDrunk(n?3:0),n&&(Zi(`FREE SPIN ${q.freeSpins.total-q.freeSpins.remaining+1}/${q.freeSpins.total}`,1100),na||=(await X.setRampage(!0),!0));let{state:r,result:i}=t||Ai(q);q=r;let a=i.bottle,o=i.seedBonus?.cell||null,s=a.spawnedCount>0?{cellOverrides:Li(a.cells)}:o?{cellOverrides:Xt(i.grid,o,m)}:{};s.drawUnderlay=Yi,Z&&(s.exitCellOverrides=Xt($,Z,m)),Z=null,Ki(),await Dt(J,i.grid,Y,$,s),Z=o,o&&($=i.grid,Ki(),Dn(o,Y)),await Bi(J,i.grid,Y,i.drunkChickens,a.cells,Yi),a.count>0&&(await Ri(J,Hi,i.drunkChickens.drunkGrid||i.grid,Y,a.collectedCells,Q,Yi,e=>X.setDrunk(e)),a.triggerFreeSpins&&(Zi(`${i.freeSpinsQueued} FREE SPINS!`),await X.rackRifle())),await Vi(J,Y,i.drunkChickens,X,Yi);let c=i.chickenShots?i.chickenShots.buffed:[],l=i.effectiveBuffs||[],u=Nt(i),d=new Set(c.map(e=>`${e.row},${e.col}`)),f=Ji.map(e=>({...e}));for(let e of i.bottleShots.buffed){let t=l.find(t=>t.row===e.row&&t.col===e.col);await Vr(J,i.cascadeGrid,Y,t,{farmer:X,revealed:f})}let p=e=>Ir(e,f,Y),h=e=>{let t=new Set(u[e].buffs.filter(e=>e.consumed).map(e=>`${e.row},${e.col}`));for(let e=f.length-1;e>=0;e--)t.has(`${f[e].row},${f[e].col}`)&&f.splice(e,1)},g=new Map,_=new Map;i.tumble.steps.forEach((e,t)=>{for(let n of e.clusters)for(let e of n.cells){let r=`${e.row},${e.col}`;if(d.has(r)&&!_.has(r)){_.set(r,n.cells.map(e=>({row:e.row,col:e.col})));let e=l.find(e=>`${e.row},${e.col}`===r);g.has(t)||g.set(t,[]),g.get(t).push(e)}}});let v=new Set;if($=await Gt(J,i.baseTumble.steps,Y,{hiddenWinnerCells:v,buffPresentation:u.slice(0,i.baseTumble.steps.length),onStepResolved:h,drawUnderlay:(e,t)=>Ir(e,f,Y,{pulse:.5+.5*Math.sin((t||0)/160)}),onStepFlash:async(e,t)=>{let n=g.get(e);if(n)for(let e of n){let n=_.get(`${e.row},${e.col}`)||[];await Br(J,t.grid,Y,e,{farmer:X,revealed:f,highlights:n,hiddenWinners:v})}}})||i.cascadeGrid,F(J,$,Y,[],{drawUnderlay:p}),o){let e=i.seedBonus.before;Z=null,Ki(),$=await Tn(J,e,Y,o,{farmer:X,drawUnderlay:p,plan:i.seedBonus.plan,gravity:i.seedBonus}),await Gt(J,i.seedBonus.tumble.steps,Y,{drawUnderlay:p,buffPresentation:u.slice(i.baseTumble.steps.length),onStepResolved:e=>h(i.baseTumble.steps.length+e)}),$=i.seedBonus.tumble.finalGrid}Ji=i.persistentBuffs||[],F(J,$,Y,[],Xi);let y=i.totalWin*e;return K+=y,Q.setBalance(K),i.isFreeSpin&&i.freeSpins&&Q.showEventWin(i.freeSpins.sessionWin*e,`${i.freeSpins.index}/${i.freeSpins.total}`),!i.isFreeSpin&&y>0&&await Wi({win:y,bet:e}),console.log(`spin`,{isFreeSpin:i.isFreeSpin,spinWin:y,balance:K}),y}