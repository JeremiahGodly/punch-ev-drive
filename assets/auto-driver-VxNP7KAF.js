import{d as e,l as t,p as n,s,u as i}from"./main-Dt52h08r.js";var a=3,o=[`eco`,`city`,`sport`],r={milk:{v:22,lat:4.1,brk:2.2,mode:`sport`,regen:2},gran:{v:13.5,lat:1.9,brk:1.05,mode:`city`,regen:2},trap:{v:60,lat:5.5,brk:0,mode:`sport`,regen:0,pass:!0},meds:{v:27,lat:5,brk:2.5,mode:`sport`,regen:2},regen:{v:17,lat:3.9,brk:0,mode:`city`,regen:3,noBrake:!0},eco:{v:12,lat:3,brk:1.4,mode:`eco`,regen:3},cake:{v:12,lat:1.7,brk:.9,mode:`eco`,regen:3},lap:{v:30,lat:5.2,brk:0,mode:`sport`,regen:2,pass:!0},water:{v:6.5,mode:`city`,regen:2,crawl:!0},tea:{v:9.5,mode:`sport`,regen:2,crawl:!0},solar:{v:4.8,mode:`city`,regen:2,crawl:!0,featScale:.55},scrap:{v:5.5,mode:`city`,regen:3,crawl:!0},climber:{v:4.8,mode:`city`,regen:3,crawl:!0,featScale:.52},mast:{v:6,mode:`sport`,regen:2,crawl:!0},cells:{v:5.8,mode:`sport`,regen:2,crawl:!0,featScale:.58},rocks:{v:5,mode:`city`,regen:3,crawl:!0,featScale:.58},drill:{v:6,mode:`sport`,regen:2,crawl:!0},dish:{v:5.8,mode:`sport`,regen:2,crawl:!0,featScale:.58}},c={v:25,lat:4.6,brk:2.2,mode:`sport`,regen:2},l={v:6,mode:`city`,regen:2,crawl:!0};function u(u){let{input:d,action:f,ui:p}=u||{};if(!d||!p)return{update(){},dispose(){}};let m=!1,h=!1,g=0,_=0,v=`Idle`,y=``,b=!1,x=0,S=null,C=!1,w=!1,T=document.createElement(`style`);T.textContent=`
    .ai-drv {
      position: fixed;
      left: calc(14px + env(safe-area-inset-left, 0px));
      top: calc(190px + env(safe-area-inset-top, 0px));
      width: 196px;
      padding: 7px 10px;
      border-radius: 12px;
      background: rgba(10, 15, 19, 0.78);
      border: 1px solid rgba(255, 255, 255, 0.14);
      color: #eef2f6;
      font-family: system-ui, -apple-system, sans-serif;
      font-variant-numeric: tabular-nums;
      pointer-events: auto;
      z-index: 25;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .ai-drv[hidden] {
      display: none;
    }
    .ai-drv-row {
      display: flex;
      gap: 5px;
    }
    .ai-drv-swap {
      flex: none;
      padding: 4px 8px;
      min-height: 28px;
      border-radius: 8px;
      border: 1px solid rgba(255, 162, 31, 0.5);
      background: rgba(255, 162, 31, 0.16);
      color: #ffd38a;
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
    }
    .ai-drv[data-swap="true"] .ai-drv-swap {
      background: #ffa21f;
      color: #261600;
      border-color: transparent;
    }
    .ai-drv[data-on="true"] {
      border-color: rgba(70, 224, 138, 0.55);
      background: rgba(10, 28, 22, 0.84);
    }
    .ai-drv-btn {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      width: 100%;
      padding: 4px 8px;
      min-height: 28px;
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: rgba(255, 255, 255, 0.08);
      color: #f3f6f7;
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
    }
    .ai-drv[data-on="true"] .ai-drv-btn {
      background: #46e08a;
      color: #04200f;
      border-color: transparent;
    }
    .ai-drv-st {
      font-size: 10px;
      line-height: 1.3;
      color: #a7b3bb;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .touch .ai-drv {
      top: calc(108px + env(safe-area-inset-top, 0px));
      width: 120px;
      padding: 4px 6px;
    }
    .modding .ai-drv, #menu:not([hidden]) ~ #ui .ai-drv {
      opacity: 0.4;
    }
  `,document.head.appendChild(T);let E=document.createElement(`div`);E.className=`ai-drv`,E.dataset.on=`false`;let D=document.createElement(`div`);D.className=`ai-drv-row`;let O=document.createElement(`button`);O.type=`button`,O.className=`ai-drv-btn`,O.style.flex=`1`,O.innerHTML=`<span>AI Driver</span><span>OFF</span>`,O.title=`Toggle autonomous driver agent (O)`;let k=document.createElement(`button`);k.type=`button`,k.className=`ai-drv-swap`,k.textContent=`Swap`,k.title=`Drive to amber battery swap bay and park`,D.append(O,k);let A=document.createElement(`div`);A.className=`ai-drv-st`,A.textContent=`Idle · O to toggle`,E.append(D,A),p.appendChild(E);function j(){h&&=(d.throttle=0,d.brake=0,d.steer=0,d.active=!1,!1)}let M=()=>window.__sim?.shop?.game?.fitted?.autopilot===`pro`;function N(){let e=document.querySelector(`#msg`);e&&(e.textContent=`Locked: buy Autonomous AI Suite (₹1,50,000) in Modify → Power`,e.classList.add(`on`),clearTimeout(N.t),N.t=setTimeout(()=>e.classList.remove(`on`),2800))}function P(e){e&&!M()?N():(m=!!e,_=0,x=0,m?v=`Engaged`:(C=!1,w=!1,j(),v=`Idle · O to toggle`),L())}function F(){M()?(C=!0,w=!1,m=!0,_=0,x=0,v=`Heading to swap bay`,L()):N()}function I(){P(!m)}function L(){b!==m&&(b=m,E.dataset.on=String(m),O.lastElementChild.textContent=m?`ON`:`OFF`),E.dataset.swap=String(C),y!==v&&(y=v,A.textContent=v)}function R(){I()}function z(){C?(C=!1,L()):F()}function B(e){if(e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;let t=e.target&&e.target.tagName;t!==`INPUT`&&t!==`TEXTAREA`&&t!==`SELECT`&&(e.code===`KeyO`?I():m&&/^(KeyW|KeyA|KeyS|KeyD|ArrowUp|ArrowDown|ArrowLeft|ArrowRight|Space)$/.test(e.code)&&P(!1))}O.addEventListener(`click`,R),k.addEventListener(`click`,z),window.addEventListener(`keydown`,B);function V(e,t,n,s){if(!(g>0)){if(n.mode&&e.mode!==n.mode){let t=o.indexOf(e.mode),s=o.indexOf(n.mode);if(t>=0&&s>=0){f(`mode`),g=.25;return}}n.regen!==void 0&&e.regen!==n.regen?(f(e.regen<n.regen?`regenUp`:`regenDown`),g=.2):(s&&n.crawl!==void 0&&!!t.crawl!=!!n.crawl||!s&&t.crawl)&&(f(`crawl`),g=.35)}}let H={enable:P,goSwap:F,toggle:I,setLane(e){S=e},get enabled(){return m},status:()=>({enabled:m,swapMode:C,statusText:v})};return window.__driver=H,{update:function(o,u){g>0&&(g-=o);let f=M();if(E.hidden=!f,!f){m&&P(!1);return}if(!m)return;let p=window.__sim;if(!p||!p.car||!p.ev||u?.paused){j(),u?.paused&&(v=`Paused · waiting`,L());return}let{car:y,ev:b}=p,T=p.shop?.missions?.run,D=y.cur.p,O=t(D.x,D.z).d>6,k=e(D.x,D.z),A=T?.active?!T.t?.road:O&&k.t&&k.d<10,N;if(C&&!T?.active){let e=t(D.x,D.z),a=(s-e.s+i.L)%i.L,o=a>i.L/2?a-i.L:a;if(p.shop?.feed?.held){w=!0,v=`Swapping battery...`,j(),L();return}if(w&&b.soc>.95){C=!1,w=!1,v=`Swapped! ${Math.round(b.soc*100)}%`,j(),L();return}let r=o<42&&o>-6?1.85+6.85*n((34-o)/22,0,1):1.85,c=o>90?18:o>28?6.5:o>10?3.5:1.6;V(b,y,{v:c,lat:3.5,brk:1.8,mode:`city`,regen:2},!1);let l=(e.i+Math.round((4+Math.max(y.speed,1)*.45)/i.ds))%i.M,u=i.x[l]+i.tz[l]*r,d=i.z[l]-i.tx[l]*r,f=Math.atan2(u-D.x,d-D.z)-y.heading,m=Math.atan2(Math.sin(f),Math.cos(f)),h=4+Math.max(y.speed,1)*.45,g=Math.max(y.speed,1),_=Math.atan(4.9*Math.sin(m)/h)*(1+g*g*9e-4),x=.6/(1+(g/11.5)**1.7)+.022,S=n(.18+(c-y.speed)*.35),T=n(-(c-y.speed)*.25-.08);o<=1.2&&o>=-3.5?(S=0,T=Math.abs(y.speed)>.15?.6:.4,v=`Swap bay parked · ${Math.round(b.soc*100)}%`):v=`To swap · ${Math.round(o)}m · ${Math.round(Math.abs(y.speed)*3.6)}km/h`,T>.02&&(S=0),N=[S,T,n(_/x,-1,1)]}else if(A){let e=T?.active&&!T.t?.road?T.t:k.t,t=T?.active&&!T.t?.road?T.job.up:!0,s=T?.active&&r[T.job.id]||l;V(b,y,s,!0),N=function(e,t,s,i,a){let o=e.cur.p,r=0,c=1e9;for(let e=0;e<t.M;e+=2){let n=(t.x[e]-o.x)**2+(t.z[e]-o.z)**2;n<c&&(c=n,r=e)}let l=Math.max(Math.abs(e.speed),1),u=4.2+l*.55,d=n(r+(s?1:-1)*Math.round(u/t.ds),0,t.M-1),f=Math.atan2(t.x[d]-o.x,t.z[d]-o.z)-e.heading,p=Math.atan(4.9*Math.sin(Math.atan2(Math.sin(f),Math.cos(f)))/u),m=.6/(1+(l/11.5)**1.7)+.022,h=0,g=r/t.M;for(let[,e,n]of t.feats)g>e-.02&&g<n&&(h=1);let v=Math.min(i.v,h?i.v*(i.featScale||.62):i.v)-e.speed;_=n(_+v*.004,0,1);let y=n(.12+v*.3+_),b=n(-v*.25-.15);return b>0&&(y=0),a?.active&&!a.t?.road&&Math.hypot(o.x-a.goal.x,o.z-a.goal.z)<8.5&&(y=0,b=Math.abs(e.speed)>.55?.55:.25),[y,b,n(p/m,-1,1)]}(y,e,t,s,T);let i=Math.round(Math.abs(y.speed)*3.6),a=T?.active?`${Math.round(T.left)}m`:e.name;v=`${T?.active?T.job.name:`Trail`} · ${i}km/h · ${a}`}else{let e=T?.active&&r[T.job.id]||c;V(b,y,e,!1),N=function(e,s,o){let r=e.cur.p,c=t(r.x,r.z),l=Math.max(e.speed,1),u=5+l*.55,d=c.i,f=(d+Math.round(u/i.ds))%i.M,p=S===null?1.85:S,m=i.x[f]+i.tz[f]*p,h=i.z[f]-i.tx[f]*p,g=Math.atan2(m-r.x,h-r.z)-e.heading,_=Math.atan(4.9*Math.sin(Math.atan2(Math.sin(g),Math.cos(g)))/u)*(1+l*l*9e-4),v=.6/(1+(l/11.5)**1.7)+.022,y=s.v;for(let e=0;e<44;e++){let t=(d+e)%i.M,n=Math.sqrt(s.lat/Math.max(Math.abs(i.k[t]),.001));y=Math.min(y,Math.sqrt(n*n+4.4*e*i.ds))}let b=y-e.speed>-.6?n(.2+(y-e.speed)*.35):0,x=n(-(y-e.speed)*.22-.1);if(s.pass)o?.job?.lim?.speed&&(b=Math.max(b,y>e.speed?1:.9),x=Math.min(x,y<e.speed?x:0));else if(o?.active&&o.t?.road){let t=o.left,i=2*(s.brk||2.2),r=Math.sqrt(Math.max(0,i*Math.max(0,t-a)));s.noBrake?(e.speed>r&&(b=0),x=t<9.5?n(e.speed>.4?.6:.35):0):e.speed>r&&(b=0,x=Math.max(x,n((e.speed-r)*.5+.05,0,.85))),t<5.5&&Math.abs(e.speed)<.7&&(b=0,x=.5)}return s.noBrake&&(!o?.active||o.left>=9.5)&&(x=0),x>.02&&(b=0),[b,x,n(_/v,-1,1),c]}(y,e,T);let s=Math.round(Math.abs(y.speed)*3.6),o=T?.active?`${Math.round(T.left)}m`:`SOC ${Math.round(b.soc*100)}%`;v=`${T?.active?T.job.name:`Road`} · ${s}km/h · ${o}`}d.throttle=N[0],d.brake=N[1],d.steer=-N[2],d.active=!0,h=!0,N[0]>.45&&Math.abs(y.speed)<.35&&!b.hold?(x+=o)>4&&(v=`Stuck · ${v}`):x=0,L()},dispose:function(){j(),O.removeEventListener(`click`,R),k.removeEventListener(`click`,z),window.removeEventListener(`keydown`,B),E.remove(),T.remove(),window.__driver===H&&delete window.__driver}}}export{u as default};