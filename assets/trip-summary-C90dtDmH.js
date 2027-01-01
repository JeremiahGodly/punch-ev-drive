function e(e){return Number.isFinite(e)?e:0}function t(t){let n=t&&t.ui?t.ui:null;if(!n)return{update(){},dispose(){}};let r=!1,i=0,a=0,o=.25,s=new Float32Array(240),c=0,l=0,u=``,d=``,f=``,p=``,m=``,h=``,g=``,_=document.createElement(`style`);_.textContent=`
    .ev-trip-panel {
      position: fixed;
      top: calc(176px + env(safe-area-inset-top, 0px));
      right: calc(14px + env(safe-area-inset-right, 0px));
      width: 268px;
      padding: 12px 14px 10px;
      border-radius: 12px;
      background: rgba(14, 18, 24, 0.84);
      border: 1px solid rgba(255, 255, 255, 0.16);
      color: #eef2f6;
      font-family: system-ui, -apple-system, sans-serif;
      font-variant-numeric: tabular-nums;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
      pointer-events: auto;
      z-index: 30;
      display: none;
    }
    body.offroad .ev-trip-panel {
      right: auto;
      left: calc(14px + env(safe-area-inset-left, 0px));
      top: calc(256px + env(safe-area-inset-top, 0px));
    }
    .ev-trip-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 8px;
    }
    .ev-trip-title {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #9bb0c3;
    }
    .ev-trip-close {
      width: 24px;
      height: 24px;
      border: 0;
      border-radius: 6px;
      background: rgba(255, 255, 255, 0.08);
      color: #dce5ee;
      font-size: 14px;
      line-height: 1;
      cursor: pointer;
    }
    .ev-trip-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px 12px;
      margin-bottom: 10px;
    }
    .ev-trip-cell {
      display: flex;
      flex-direction: column;
    }
    .ev-trip-lbl {
      font-size: 10px;
      color: #8fa3b5;
      letter-spacing: 0.03em;
    }
    .ev-trip-val {
      font-size: 14px;
      font-weight: 700;
      color: #f4f8fb;
    }
    .ev-trip-val-regen {
      color: #46e09a;
    }
    .ev-trip-canvas {
      display: block;
      width: 100%;
      height: 82px;
      border-radius: 6px;
      background: rgba(7, 10, 14, 0.72);
    }
    .ev-trip-foot {
      margin-top: 4px;
      display: flex;
      justify-content: space-between;
      font-size: 9px;
      color: #7c90a3;
    }
  `,document.head.appendChild(_);let v=document.createElement(`div`);v.className=`ev-trip-panel`;let y=document.createElement(`div`);y.className=`ev-trip-head`;let b=document.createElement(`span`);b.className=`ev-trip-title`,b.textContent=`Trip Computer (T)`;let x=document.createElement(`button`);x.type=`button`,x.className=`ev-trip-close`,x.textContent=`×`,x.setAttribute(`aria-label`,`Close trip summary`),y.appendChild(b),y.appendChild(x),v.appendChild(y);let S=document.createElement(`div`);S.className=`ev-trip-grid`;function C(e,t){let n=document.createElement(`div`);n.className=`ev-trip-cell`;let r=document.createElement(`span`);r.className=`ev-trip-lbl`,r.textContent=e;let i=document.createElement(`span`);return i.className=t?`ev-trip-val ${t}`:`ev-trip-val`,i.textContent=`--`,n.appendChild(r),n.appendChild(i),S.appendChild(n),i}let w=C(`Distance`),T=C(`Avg Speed`),E=C(`Efficiency (net)`),D=C(`Est. Range`),O=C(`Energy Used`),k=C(`Recovered`,`ev-trip-val-regen`),A=C(`% Recovered`,`ev-trip-val-regen`);v.appendChild(S);let j=document.createElement(`canvas`);j.className=`ev-trip-canvas`,j.width=240,j.height=82,v.appendChild(j);let M=document.createElement(`div`);M.className=`ev-trip-foot`;let N=document.createElement(`span`);N.textContent=`-60s`;let P=document.createElement(`span`);P.textContent=`Power ↑  Regen ↓`;let F=document.createElement(`span`);F.textContent=`now`,M.appendChild(N),M.appendChild(P),M.appendChild(F),v.appendChild(M),n.appendChild(v);let I=j.getContext(`2d`);function L(e){r!==e&&(r=e,v.style.display=r?`block`:`none`,r&&(o=.25))}function R(){L(!1)}function z(e){let t=e.target&&e.target.tagName;t!==`INPUT`&&t!==`TEXTAREA`&&t!==`SELECT`&&(e.repeat||e.key!==`t`&&e.key!==`T`||L(!r))}return x.addEventListener(`click`,R),window.addEventListener(`keydown`,z),{update:function(t,n){if(!n)return;let _=t>0&&t<1?t:0;if(!n.paused&&(i+=_,(a+=_)>=.25)){(a-=.25)>.25&&(a=0);let t=Number.isFinite(n.batteryKw)?n.batteryKw:-Math.max(0,e(n.regenKw));s[c]=t,c=(c+1)%240,l<240&&l++}r&&(o+=_)>=.25&&(o=0,function(t){let n=Math.max(0,e(t.distanceKm)),r=Math.max(0,e(t.energyUsedWh)),a=Math.max(0,e(t.energyRegenWh)),o=Math.max(0,e(t.rangeKm)),_=i>1?n/(i/3600):0,v=r-a,y=n>=.01?v/n:null,b=r>=.1?a/r*100:null,x=`${n.toFixed(2)} km`,S=`${_.toFixed(1)} km/h`,C=y===null?`--`:`${Math.round(y)} Wh/km`,M=`${Math.round(o)} km`,N=`${r.toFixed(0)} Wh`,P=`${a.toFixed(0)} Wh`,F=b===null?`--`:`${b.toFixed(1)}%`;x!==u&&(u=x,w.textContent=x),S!==d&&(d=S,T.textContent=S),C!==f&&(f=C,E.textContent=C),M!==g&&(g=M,D.textContent=M),N!==p&&(p=N,O.textContent=N),P!==m&&(m=P,k.textContent=P),F!==h&&(h=F,A.textContent=F),function(){if(!I)return;let e=j.width,t=j.height;I.clearRect(0,0,e,t);let n=40,r=20;for(let e=0;e<l;e++){let t=(c-l+e+240)%240,i=s[t];i>n&&(n=i),-i>r&&(r=-i)}let i=n+r,a=Math.round(n/i*(t-8))+4;if(I.strokeStyle=`rgba(255, 255, 255, 0.08)`,I.lineWidth=1,I.beginPath(),I.moveTo(0,4),I.lineTo(e,4),I.moveTo(0,t-4),I.lineTo(e,t-4),I.stroke(),I.strokeStyle=`rgba(255, 255, 255, 0.34)`,I.beginPath(),I.moveTo(0,a+.5),I.lineTo(e,a+.5),I.stroke(),l<2)return;let o=e/239,u=240-l,d=(t-8)/i;I.save(),I.beginPath(),I.rect(0,0,e,a),I.clip(),I.beginPath(),I.moveTo(u*o,a);for(let e=0;e<l;e++){let t=(c-l+e+240)%240,n=s[t];I.lineTo((u+e)*o,a-n*d)}I.lineTo((u+l-1)*o,a),I.closePath(),I.fillStyle=`rgba(255, 132, 74, 0.32)`,I.fill(),I.beginPath();for(let e=0;e<l;e++){let t=(c-l+e+240)%240,n=s[t],r=(u+e)*o,i=a-n*d;e===0?I.moveTo(r,i):I.lineTo(r,i)}I.strokeStyle=`#ff8a52`,I.lineWidth=1.5,I.stroke(),I.restore(),I.save(),I.beginPath(),I.rect(0,a,e,t-a),I.clip(),I.beginPath(),I.moveTo(u*o,a);for(let e=0;e<l;e++){let t=(c-l+e+240)%240,n=s[t];I.lineTo((u+e)*o,a-n*d)}I.lineTo((u+l-1)*o,a),I.closePath(),I.fillStyle=`rgba(62, 224, 143, 0.32)`,I.fill(),I.beginPath();for(let e=0;e<l;e++){let t=(c-l+e+240)%240,n=s[t],r=(u+e)*o,i=a-n*d;e===0?I.moveTo(r,i):I.lineTo(r,i)}I.strokeStyle=`#3ee08f`,I.lineWidth=1.5,I.stroke(),I.restore(),I.fillStyle=`rgba(200, 215, 228, 0.65)`,I.font=`9px sans-serif`,I.textAlign=`left`,I.textBaseline=`top`,I.fillText(`+${Math.round(n)} kW`,4,5),I.textBaseline=`bottom`,I.fillText(`-${Math.round(r)} kW`,4,t-5)}()}(n))},dispose:function(){x.removeEventListener(`click`,R),window.removeEventListener(`keydown`,z),v.parentNode&&v.parentNode.removeChild(v),_.parentNode&&_.parentNode.removeChild(_)}}}export{t as default};