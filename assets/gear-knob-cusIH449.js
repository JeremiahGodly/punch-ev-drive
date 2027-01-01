import{n as e}from"./main-DY_m045T.js";var t=[{id:`P`,label:`P`,angle:-120,desc:`Park (locked)`},{id:`R`,label:`R`,angle:-40,desc:`Reverse (W to reverse)`},{id:`N`,label:`N`,angle:40,desc:`Neutral (freewheel)`},{id:`D`,label:`D`,angle:120,desc:`Drive (W to go forward)`}];function n(n){let{ui:r}=n||{};if(!r)return{update(){},dispose(){}};let i=document.createElement(`style`);i.textContent=`
    .gknob {
      position: fixed;
      left: calc(50% + 228px);
      bottom: calc(16px + env(safe-area-inset-bottom, 0px));
      width: 108px;
      height: 108px;
      border-radius: 50%;
      background: radial-gradient(circle at 35% 30%, #2a313a 0%, #14191f 62%, #0a0d11 100%);
      border: 2px solid rgba(255, 255, 255, 0.18);
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 255, 255, 0.14);
      pointer-events: auto;
      z-index: 30;
      user-select: none;
      -webkit-user-select: none;
      touch-action: none;
      transition: border-color 0.15s, box-shadow 0.15s;
      font-family: system-ui, -apple-system, sans-serif;
    }
    .gknob.ready {
      border-color: rgba(70, 224, 138, 0.78);
      box-shadow: 0 0 18px rgba(70, 224, 138, 0.25), 0 10px 26px rgba(0, 0, 0, 0.52);
    }
    .gknob.deny {
      border-color: rgba(255, 90, 77, 0.95);
      box-shadow: 0 0 20px rgba(255, 90, 77, 0.45), 0 10px 26px rgba(0, 0, 0, 0.52);
    }
    .gknob-dial {
      position: absolute;
      inset: 22px;
      border-radius: 50%;
      background: conic-gradient(from 0deg, #3a424d, #1f252c, #444d58, #1c2228, #3a424d);
      border: 1px solid rgba(255, 255, 255, 0.22);
      box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.65);
      transition: transform 0.22s cubic-bezier(0.22, 1.2, 0.36, 1);
      pointer-events: none;
    }
    .gknob-dial::after {
      content: '';
      position: absolute;
      left: 50%;
      top: 5px;
      width: 4px;
      height: 15px;
      margin-left: -2px;
      border-radius: 3px;
      background: #4cc2ff;
      box-shadow: 0 0 8px #4cc2ff;
    }
    .gknob[data-g="P"] .gknob-dial::after { background: #ffb547; box-shadow: 0 0 8px #ffb547; }
    .gknob[data-g="R"] .gknob-dial::after { background: #ff5a4d; box-shadow: 0 0 8px #ff5a4d; }
    .gknob[data-g="N"] .gknob-dial::after { background: #cfd8df; box-shadow: 0 0 6px #cfd8df; }
    .gknob-cur {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      font-size: 18px;
      font-weight: 800;
      color: #f4f7f9;
      pointer-events: none;
      text-shadow: 0 1px 4px rgba(0, 0, 0, 0.8);
    }
    .gknob-btn {
      position: absolute;
      width: 26px;
      height: 26px;
      margin: -13px 0 0 -13px;
      padding: 0;
      border: none;
      border-radius: 50%;
      background: rgba(12, 16, 20, 0.72);
      color: #93a1ab;
      font-size: 11px;
      font-weight: 800;
      cursor: pointer;
      display: grid;
      place-items: center;
      touch-action: none;
      transition: color 0.12s, background 0.12s, transform 0.12s;
    }
    .gknob-btn:hover { color: #ffffff; background: rgba(255, 255, 255, 0.16); }
    .gknob-btn.on { color: #051018; background: #4cc2ff; transform: scale(1.08); }
    .gknob[data-g="P"] .gknob-btn[data-g="P"].on { background: #ffb547; }
    .gknob[data-g="R"] .gknob-btn[data-g="R"].on { background: #ff5a4d; color: #fff; }
    .gknob[data-g="N"] .gknob-btn[data-g="N"].on { background: #e1e7ec; }
    .gknob-hint {
      position: absolute;
      left: 50%;
      bottom: -16px;
      transform: translateX(-50%);
      white-space: nowrap;
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.04em;
      color: #aebac2;
      text-shadow: 0 1px 3px rgba(0, 0, 0, 0.9);
      pointer-events: none;
    }
    .gknob.ready .gknob-hint { color: #46e08a; }
    .touch .gknob {
      left: auto;
      right: calc(14px + env(safe-area-inset-right, 0px));
      bottom: calc(196px + env(safe-area-inset-bottom, 0px));
      width: 82px;
      height: 82px;
    }
    .touch .gknob-dial { inset: 18px; }
    .touch .gknob-cur { font-size: 15px; }
    .touch .gknob-btn { width: 24px; height: 24px; margin: -12px 0 0 -12px; font-size: 10px; }
    .touch .gknob-hint { font-size: 8px; bottom: -13px; }
    .modding .gknob, #menu:not([hidden]) ~ #ui .gknob { opacity: 0; pointer-events: none; }
  `,document.head.appendChild(i);let a=document.createElement(`div`);a.className=`gknob`,a.dataset.g=`D`,a.title=`Hold Brake (S / Space) to shift P / R / N / D`;let o=document.createElement(`div`);o.className=`gknob-dial`;let s=document.createElement(`div`);s.className=`gknob-cur`,s.textContent=`D`;let c=document.createElement(`div`);c.className=`gknob-hint`,c.textContent=`HOLD BRK`,a.append(o,s,c);let l={};for(let e of t){let t=document.createElement(`button`);t.type=`button`,t.className=`gknob-btn`,t.dataset.g=e.id,t.textContent=e.label,t.title=`${e.desc} — hold brake to shift`;let n=(e.angle-90)*Math.PI/180;t.style.left=`${(50+Math.cos(n)*40).toFixed(1)}%`,t.style.top=`${(50+Math.sin(n)*40).toFixed(1)}%`;let r=0;t.addEventListener(`pointerdown`,t=>{t.preventDefault(),t.stopPropagation(),r=performance.now(),m(e.id)}),t.addEventListener(`click`,t=>{t.stopPropagation(),performance.now()-r<350||m(e.id)}),a.appendChild(t),l[e.id]=t}r.appendChild(a);let u=0,d=``;function f(e){let t=document.querySelector(`#msg`);t&&(t.textContent=e,t.classList.add(`on`),clearTimeout(f.t),f.t=setTimeout(()=>t.classList.remove(`on`),2e3))}function p(){let e=window.__sim;return e?!!(document.querySelector(`.tc-brake.on`)||(e.input?.br||0)>.05||(e.car?.foot||0)>.05||e.keys?.has(`KeyS`)||e.keys?.has(`ArrowDown`)||e.keys?.has(`Space`)):!1}function m(n){let r=window.__sim;if(!r?.ev||!r?.car)return!1;if(r.ev.gear===n)return!0;if(!p())return u=.55,a.classList.add(`deny`),f(`Hold brake (S / Space) to shift gear`),e.tap?.(),!1;if((n===`P`||n===`R`)&&Math.abs(r.car.speed)>2.2)return u=.55,a.classList.add(`deny`),f(`Stop the car before shifting to `+n),!1;r.ev.gear=n,n===`P`?(r.ev.hold=!0,r.ev.torque=0):n===`N`?(r.ev.hold=!1,r.ev.torque=0):(n===`R`||n===`D`)&&(r.car.revT=0),e.latch?e.latch():e.tap?.();let i=t.find(e=>e.id===n);return f(i?i.desc:n),h(n),!0}function h(e){if(e===d)return;d=e,a.dataset.g=e,s.textContent=e;let n=t.find(t=>t.id===e)||t[3];o.style.transform=`rotate(${n.angle}deg)`;for(let t of Object.keys(l))l[t].classList.toggle(`on`,t===e)}function g(e){e.preventDefault();let n=t.findIndex(e=>e.id===(window.__sim?.ev?.gear||`D`));m(t[Math.max(0,Math.min(t.length-1,n+(e.deltaY>0?1:-1)))].id)}a.addEventListener(`wheel`,g,{passive:!1});let _={shift:m,get gear(){return window.__sim?.ev?.gear||`D`}};return window.__gearKnob=_,{update:function(e){let t=window.__sim;if(!t?.ev)return;h(t.ev.gear||`D`);let n=p();a.classList.toggle(`ready`,n&&u<=0),c.textContent=n?`BRAKE READY`:`HOLD BRK`,u>0&&(u-=e)<=0&&a.classList.remove(`deny`)},dispose:function(){a.removeEventListener(`wheel`,g),a.remove(),i.remove(),window.__gearKnob===_&&delete window.__gearKnob}}}export{n as default};