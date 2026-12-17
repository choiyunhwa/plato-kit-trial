(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=(e,t,n,r,i)=>({no:e,area:t,name:n,topic:r,open:!!i,...i&&{activity:i}}),t=[e(1,`입체구성`,`솔리드`,`입체도형 관찰·분류`,`solid`),e(2,`평면퍼즐`,`속성블록`,`평면도형 관찰·분류`,`attr`),e(3,`공간측정`,`길이막대`,`길이 비교·어림·측정·구성`,`rods`),e(4,`입체구성`,`쌓기나무`,`모양 구성, 개수와 방향`,`stack`),e(5,`평면퍼즐`,`칠교`,`칠교 모양 만들기`,`tangram`),e(6,`공간측정`,`색종이`,`종이 접기·구멍 뚫기·펼치기`,`paper`),e(7,`입체구성`,`미니지오플릭`,`입체도형 구성, 면과 전개도`,`net`),e(8,`평면퍼즐`,`패턴블록`,`테셀레이션과 넓이`,`tiling`),e(9,`공간측정`,`리플렉터미러`,`거울 반사와 대칭`,`mirror`),e(10,`입체구성`,`컬러큐브`,`층수와 위·앞·옆 모양 추리`,`color`),e(11,`평면퍼즐`,`펜토미노`,`블록 구분과 평면도형 이동`,`pento`),e(12,`공간측정`,`투명종이`,`투명종이와 구멍 난 종이 겹치기`,`overlay`)];function n(e,t){let{kit:n,week:r,active:i}=t,a=document.createElement(`nav`);a.className=`week-tabs`,a.setAttribute(`aria-label`,`${n.no}호 ${n.name} ${r}주차`),a.innerHTML=`<div class="week-tabs-list" role="tablist"></div><p class="week-tabs-where"></p>`,a.querySelector(`.week-tabs-where`).textContent=`${n.no}호 ${n.name} · ${r}주차`;let o=a.querySelector(`.week-tabs-list`);[[`lab`,`연구실`],[`learn`,`${r}주차 문제`],[`versus`,`대전`]].forEach(([n,r])=>{let a=document.createElement(`button`);a.type=`button`,a.textContent=r,a.dataset.tab=n,a.setAttribute(`role`,`tab`),a.setAttribute(`aria-controls`,e.id),a.setAttribute(`aria-selected`,String(n===i)),n===`versus`&&!t.versus?(a.setAttribute(`aria-disabled`,`true`),a.setAttribute(`aria-label`,`대전, 준비 중`),a.title=`대전 준비 중`,o.append(a)):(n!==i&&a.addEventListener(`click`,()=>t.select(n)),o.append(a))}),o.addEventListener(`keydown`,e=>{if(e.key!==`ArrowLeft`&&e.key!==`ArrowRight`)return;let n=t.versus?[`lab`,`learn`,`versus`]:[`lab`,`learn`],r=n.indexOf(i),a=e.key===`ArrowRight`?1:-1;t.select(n[(r+a+n.length)%n.length])});let s=matchMedia(`(max-width: 1199px), (max-height: 500px)`),c=()=>{let t=s.matches?e.querySelector(`main .back`):null;a.classList.toggle(`inline`,!!t);let n=t?.closest(`.kit-play .side`);n?n.prepend(a):t?t.after(a):e.before(a),document.body.classList.toggle(`with-week-tabs`,!t)};return s.addEventListener(`change`,c),c(),e.setAttribute(`role`,`tabpanel`),e.setAttribute(`aria-label`,i===`lab`?`연구실`:i===`versus`?`대전`:`${r}주차 문제`),{remove(){s.removeEventListener(`change`,c),a.remove(),document.body.classList.remove(`with-week-tabs`),e.removeAttribute(`role`),e.removeAttribute(`aria-label`)}}}var r=[1,2,3,4],i=(e,t)=>Math.floor(e*4/Math.max(t,1))+1,a=(e,t)=>Math.ceil((e-1)*t/4),o={prev:`M15 5l-7 7 7 7`,mute:`M4 9v6h4l5 4V5L8 9zM16.5 9.5l5 5M21.5 9.5l-5 5`,fullscreen:`M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5`,scissors:`M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.1 7.9L20 18M8.1 16.1L20 6`,next:`M9 5l7 7-7 7`,lock:`M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z`,check:`M5 13l4 4 10-11`,remove:`M5 12h14`,reset:`M4 12a8 8 0 1 0 3-6.2M4 4v5h5`,turnLeft:`M9 14l-4-4 4-4M5 10h9a5 5 0 0 1 0 10h-3`,turnRight:`M15 14l4-4-4-4M19 10h-9a5 5 0 0 0 0 10h3`,unfold:`M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4`,play:`M8 5l11 7-11 7z`,star:`M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z`,zoom:`M4 10a6 6 0 1 0 12 0 6 6 0 1 0-12 0M15 15l5 5`,sound:`M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11`,hand:`M10 13V5a1.5 1.5 0 0 1 3 0v6h3.5a2 2 0 0 1 2 2l-.5 6H9l-3.5-5.5 1.5-1.2L10 14`,more:`M12 5.5v.01M12 12v.01M12 18.5v.01`,book:`M4 5.5h5.5A2.5 2.5 0 0 1 12 8v11a2 2 0 0 0-2-2H4zM20 5.5h-5.5A2.5 2.5 0 0 0 12 8v11a2 2 0 0 1 2-2h6z`,game:`M7 8h10a4 4 0 0 1 4 4v2.5a2.5 2.5 0 0 1-4.3 1.7L15 14.5H9l-1.7 1.7A2.5 2.5 0 0 1 3 14.5V12a4 4 0 0 1 4-4zM8 10.5v3M6.5 12h3M15.5 11.5v.01M17.5 13v.01`,versus:`M5 19l9-9M14 6l4-1-1 4M19 19l-9-9M10 6L6 5l1 4M4 16l4 4M20 16l-4 4`},s=e=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${o[e]}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,c=0,l=e=>{c=e};function u(e,t,n,o,l){e.innerHTML=`
    <main class="kit-play">
      <canvas class="scene"></canvas>
      <nav class="side" aria-label="문제 고르기">
        <div class="head">
          <button class="back" type="button" aria-label="교구 목록">${s(`prev`)}</button>
          <div class="title"><h1></h1><p class="label where"></p></div>
        </div>
        <div class="groups"></div>
      </nav>
      <div class="stage">${l.stage}</div>
      <aside class="mission" aria-label="미션">
        <div class="brief">
          <h2 class="label kind-name"></h2>
          <p class="task"></p>
          ${l.goal}
          <div class="feedback"><span class="stamp" hidden>${s(`check`)}</span><p class="story" role="status"></p></div>
        </div>
        <div class="answer">
          ${l.answer}
          <button class="check" type="button">${s(`check`)}확인</button>
          <button class="next" type="button" hidden>다음 문제${s(`next`)}</button>
        </div>
      </aside>
    </main>`;let u=t=>e.querySelector(t),d=t=>[...e.querySelectorAll(t)],f=u(`main`),p=u(`.scene`),m=u(`.where`),h=u(`.story`),g=u(`.stamp`),_=u(`.kind-name`),v=u(`.task`),y=u(`.next`),b=u(`.check`);u(`h1`).textContent=t.name,p.setAttribute(`aria-label`,l.scene);let x=[],S=u(`.groups`),C=e=>i(e,o.length),w=r.filter(e=>o.some((t,n)=>C(n)===e)).map(e=>{let t=document.createElement(`section`),n=document.createElement(`button`),r=document.createElement(`div`);return t.className=`group`,r.className=`picks`,n.type=`button`,n.className=`kind week`,n.textContent=`${e}주차`,c?t.append(r):t.append(n,r),o.forEach((t,n)=>{if(C(n)!==e)return;let i=document.createElement(`button`);i.type=`button`,i.className=`pnum`,i.textContent=String(n+1),i.insertAdjacentHTML(`beforeend`,`<span class="tick" hidden>${s(`check`)}</span>`),x[n]=i,r.append(i)}),c&&e!==c||S.append(t),{week:e,button:n,row:r,first:a(e,o.length)}}),T=-1;return{find:u,all:d,main:f,canvas:p,stage:u(`.stage`),back:u(`.back`),next:y,check:b,picks:x,weeks:w,update({index:e,note:r,solved:i,busy:a,done:s}){let l=o[e].kind,u=o.length,d=T!==e;Object.assign(f.dataset,{index:String(e),kind:l,week:String(C(e)),solved:String(i),busy:String(a)}),m.textContent=`${t.no}호 · ${e+1}/${u}`,w.forEach(t=>{let n=t.week===C(e);t.button.setAttribute(`aria-expanded`,String(n)),t.row.hidden=!n}),x.forEach((t,n)=>{n===e?t.setAttribute(`aria-current`,`true`):t.removeAttribute(`aria-current`),t.setAttribute(`aria-label`,`${n+1}번 문제${s.has(n)?`, 풀었음`:``}`),t.querySelector(`.tick`).hidden=!s.has(n)}),d&&(T=e,_.textContent=n.find(e=>e.kind===l).label,v.textContent=o[e].text),h.textContent=r,g.hidden=!i;let p=document.activeElement===b;return y.hidden=!i||e===u-1||!!c&&C(e+1)!==c,b.hidden=!y.hidden,p&&b.hidden&&y.focus(),b.setAttribute(`aria-disabled`,String(i)),y.setAttribute(`aria-disabled`,String(a)),d}}}var d=1e3,f=1001,p=1002,m=1003,h=1004,g=1005,_=1006,v=1007,y=1008,b=1009,x=1010,S=1011,C=1012,w=1013,T=1014,E=1015,D=1016,O=1017,k=1018,A=1020,j=35902,M=35899,N=1021,P=1022,F=1023,I=1026,L=1027,ee=1028,te=1029,ne=1030,R=1031,z=1033,B=33776,V=33777,H=33778,re=33779,U=35840,ie=35841,ae=35842,oe=35843,W=36196,se=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,G=37820,Te=37821,K=36492,Ee=36494,q=36495,De=36283,Oe=36284,ke=36285,Ae=36286,je=2300,Me=2301,Ne=2302,Pe=2303,Fe=2400,Ie=2401,Le=2402,Re=3200,ze=`srgb`,Be=`srgb-linear`,Ve=`linear`,He=`srgb`,Ue=7680,We=35044,Ge=2e3;function Ke(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function qe(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Je(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ye(){let e=Je(`canvas`);return e.style.display=`block`,e}var Xe={};function Ze(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Qe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function J(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function $e(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function et(...e){let t=e.join(` `);t in Xe||(Xe[t]=!0,J(...e))}function tt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var nt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},rt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},it=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),at=1234567,ot=Math.PI/180,st=180/Math.PI;function ct(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(it[e&255]+it[e>>8&255]+it[e>>16&255]+it[e>>24&255]+`-`+it[t&255]+it[t>>8&255]+`-`+it[t>>16&15|64]+it[t>>24&255]+`-`+it[n&63|128]+it[n>>8&255]+`-`+it[n>>16&255]+it[n>>24&255]+it[r&255]+it[r>>8&255]+it[r>>16&255]+it[r>>24&255]).toLowerCase()}function lt(e,t,n){return Math.max(t,Math.min(n,e))}function ut(e,t){return(e%t+t)%t}function dt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ft(e,t,n){return e===t?0:(n-e)/(t-e)}function pt(e,t,n){return(1-n)*e+n*t}function mt(e,t,n,r){return pt(e,t,1-Math.exp(-n*r))}function ht(e,t=1){return t-Math.abs(ut(e,t*2)-t)}function gt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function _t(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function vt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function yt(e,t){return e+Math.random()*(t-e)}function bt(e){return e*(.5-Math.random())}function xt(e){e!==void 0&&(at=e);let t=at+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function St(e){return e*ot}function Ct(e){return e*st}function wt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Tt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Et(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Dt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:J(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Ot(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kt(e,t){if(t.constructor===Float32Array)return e;let n=Ot(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function At(e,t){if(t.constructor===Float32Array)return e;let n=Ot(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var jt={DEG2RAD:ot,RAD2DEG:st,generateUUID:ct,clamp:lt,euclideanModulo:ut,mapLinear:dt,inverseLerp:ft,lerp:pt,damp:mt,pingpong:ht,smoothstep:gt,smootherstep:_t,randInt:vt,randFloat:yt,randFloatSpread:bt,seededRandom:xt,degToRad:St,radToDeg:Ct,isPowerOfTwo:wt,ceilPowerOfTwo:Tt,floorPowerOfTwo:Et,setQuaternionFromProperEuler:Dt,normalize:At,denormalize:kt},Y=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:J(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nt.copy(this).projectOnVector(e),this.sub(Nt)}reflect(e){return this.sub(Nt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nt=new X,Pt=new Mt,Ft=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return et(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(It.makeScale(e,t)),this}rotate(e){return et(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(It.makeRotation(-e)),this}translate(e,t){return et(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(It.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},It=new Ft,Lt=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rt=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zt(){let e={enabled:!0,workingColorSpace:Be,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Vt(e.r),e.g=Vt(e.g),e.b=Vt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ht(e.r),e.g=Ht(e.g),e.b=Ht(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ve:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Be]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:Lt,fromXYZ:Rt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:r,transfer:He,toXYZ:Lt,fromXYZ:Rt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),e}var Bt=zt();function Vt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ht(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ut,Wt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ut===void 0&&(Ut=Je(`canvas`)),Ut.width=e.width,Ut.height=e.height;let t=Ut.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ut}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Je(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Vt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Vt(t[e]/255)*255):t[e]=Vt(t[e]);return{data:t,width:e.width,height:e.height}}return J(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Gt=0,Kt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gt++}),this.uuid=ct(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(qt(r[t].image)):e.push(qt(r[t]))}else e=qt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function qt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Wt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(J(`Texture: Unable to serialize Texture.`),{})}var Jt=0,Yt=new X,Xt=class e extends rt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=f,i=f,a=_,o=y,s=F,c=b,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jt++}),this.uuid=ct(),this.name=``,this.source=new Kt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new Y(0,0),this.repeat=new Y(1,1),this.center=new Y(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yt).x}get height(){return this.source.getSize(Yt).y}get depth(){return this.source.getSize(Yt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){J(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?J(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case d:e.x-=Math.floor(e.x);break;case f:e.x=e.x<0?0:1;break;case p:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case d:e.y-=Math.floor(e.y);break;case f:e.y=e.y<0?0:1;break;case p:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null,Xt.DEFAULT_MAPPING=300,Xt.DEFAULT_ANISOTROPY=1;var Zt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qt=class extends rt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Xt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Kt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},$t=class extends Qt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},en=class extends Xt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=m,this.minFilter=m,this.wrapR=f,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},tn=class extends Xt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=m,this.minFilter=m,this.wrapR=f,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},nn=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/rn.setFromMatrixColumn(e,0).length(),i=1/rn.setFromMatrixColumn(e,1).length(),a=1/rn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(on,e,sn)}lookAt(e,t,n){let r=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),cn.crossVectors(n,un),cn.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),cn.crossVectors(n,un)),cn.normalize(),ln.crossVectors(un,cn),r[0]=cn.x,r[4]=ln.x,r[8]=un.x,r[1]=cn.y,r[5]=ln.y,r[9]=un.y,r[2]=cn.z,r[6]=ln.z,r[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=rn.set(r[0],r[1],r[2]).length(),o=rn.set(r[4],r[5],r[6]).length(),s=rn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),an.copy(this);let c=1/a,l=1/o,u=1/s;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=l,an.elements[5]*=l,an.elements[6]*=l,an.elements[8]*=u,an.elements[9]*=u,an.elements[10]*=u,t.setFromRotationMatrix(an),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rn=new X,an=new nn,on=new X(0,0,0),sn=new X(1,1,1),cn=new X,ln=new X,un=new X,dn=new nn,fn=new Mt,pn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-lt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(lt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:J(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fn.setFromEuler(this),this.setFromQuaternion(fn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER=`XYZ`;var mn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},hn=0,gn=new X,_n=new Mt,vn=new nn,yn=new X,bn=new X,xn=new X,Sn=new Mt,Cn=new X(1,0,0),wn=new X(0,1,0),Tn=new X(0,0,1),En={type:`added`},Dn={type:`removed`},On={type:`childadded`,child:null},kn={type:`childremoved`,child:null},An=class e extends rt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hn++}),this.uuid=ct(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new X,n=new pn,r=new Mt,i=new X(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new nn},normalMatrix:{value:new Ft}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _n.setFromAxisAngle(e,t),this.quaternion.multiply(_n),this}rotateOnWorldAxis(e,t){return _n.setFromAxisAngle(e,t),this.quaternion.premultiply(_n),this}rotateX(e){return this.rotateOnAxis(Cn,e)}rotateY(e){return this.rotateOnAxis(wn,e)}rotateZ(e){return this.rotateOnAxis(Tn,e)}translateOnAxis(e,t){return gn.copy(e).applyQuaternion(this.quaternion),this.position.add(gn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cn,e)}translateY(e){return this.translateOnAxis(wn,e)}translateZ(e){return this.translateOnAxis(Tn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yn.copy(e):yn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),bn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(bn,yn,this.up):vn.lookAt(yn,bn,this.up),this.quaternion.setFromRotationMatrix(vn),r&&(vn.extractRotation(r.matrixWorld),_n.setFromRotationMatrix(vn),this.quaternion.premultiply(_n.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?($e(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(En),On.child=e,this.dispatchEvent(On),On.child=null):$e(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dn),kn.child=e,this.dispatchEvent(kn),kn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(En),On.child=e,this.dispatchEvent(On),On.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bn,e,xn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bn,Sn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};An.DEFAULT_UP=new X(0,1,0),An.DEFAULT_MATRIX_AUTO_UPDATE=!0,An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=class extends An{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Mn={type:`move`},Nn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new jn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Pn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},In={h:0,s:0,l:0};function Ln(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Rn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Bt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Bt.workingColorSpace){if(e=ut(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ln(i,r,e+1/3),this.g=Ln(i,r,e),this.b=Ln(i,r,e-1/3)}return Bt.colorSpaceToWorking(this,r),this}setStyle(e,t=ze){function n(t){t!==void 0&&parseFloat(t)<1&&J(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:J(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);J(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ze){let n=Pn[e.toLowerCase()];return n===void 0?J(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vt(e.r),this.g=Vt(e.g),this.b=Vt(e.b),this}copyLinearToSRGB(e){return this.r=Ht(e.r),this.g=Ht(e.g),this.b=Ht(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ze){return Bt.workingToColorSpace(zn.copy(this),e),Math.round(lt(zn.r*255,0,255))*65536+Math.round(lt(zn.g*255,0,255))*256+Math.round(lt(zn.b*255,0,255))}getHexString(e=ze){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Bt.workingColorSpace){Bt.workingToColorSpace(zn.copy(this),t);let n=zn.r,r=zn.g,i=zn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Bt.workingColorSpace){return Bt.workingToColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=ze){Bt.workingToColorSpace(zn.copy(this),e);let t=zn.r,n=zn.g,r=zn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+t,Fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fn),e.getHSL(In);let n=pt(Fn.h,In.h,t),r=pt(Fn.s,In.s,t),i=pt(Fn.l,In.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new Rn;Rn.NAMES=Pn;var Bn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new Rn(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vn=class extends An{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hn=new X,Un=new X,Wn=new X,Gn=new X,Kn=new X,qn=new X,Jn=new X,Yn=new X,Xn=new X,Zn=new X,Qn=new Zt,$n=new Zt,er=new Zt,tr=class e{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Hn.subVectors(e,t),r.cross(Hn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Hn.subVectors(r,t),Un.subVectors(n,t),Wn.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(Un),s=Hn.dot(Wn),c=Un.dot(Un),l=Un.dot(Wn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Gn)!==null&&Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Gn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Gn.x),s.addScaledVector(a,Gn.y),s.addScaledVector(o,Gn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Qn.setScalar(0),$n.setScalar(0),er.setScalar(0),Qn.fromBufferAttribute(e,t),$n.fromBufferAttribute(e,n),er.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Qn,i.x),a.addScaledVector($n,i.y),a.addScaledVector(er,i.z),a}static isFrontFacing(e,t,n,r){return Hn.subVectors(n,t),Un.subVectors(e,t),Hn.cross(Un).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),Hn.cross(Un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Kn.subVectors(r,n),qn.subVectors(i,n),Yn.subVectors(e,n);let s=Kn.dot(Yn),c=qn.dot(Yn);if(s<=0&&c<=0)return t.copy(n);Xn.subVectors(e,r);let l=Kn.dot(Xn),u=qn.dot(Xn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Kn,a);Zn.subVectors(e,i);let f=Kn.dot(Zn),p=qn.dot(Zn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(qn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Jn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Jn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Kn,a).addScaledVector(qn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nr=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ir.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ir.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ir.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ir):ir.fromBufferAttribute(r,t),ir.applyMatrix4(e.matrixWorld),this.expandByPoint(ir);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ar.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ar.copy(e.boundingBox)),ar.applyMatrix4(e.matrixWorld),this.union(ar)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ir),ir.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fr),pr.subVectors(this.max,fr),or.subVectors(e.a,fr),sr.subVectors(e.b,fr),cr.subVectors(e.c,fr),lr.subVectors(sr,or),ur.subVectors(cr,sr),dr.subVectors(or,cr);let t=[0,-lr.z,lr.y,0,-ur.z,ur.y,0,-dr.z,dr.y,lr.z,0,-lr.x,ur.z,0,-ur.x,dr.z,0,-dr.x,-lr.y,lr.x,0,-ur.y,ur.x,0,-dr.y,dr.x,0];return!gr(t,or,sr,cr,pr)||(t=[1,0,0,0,1,0,0,0,1],!gr(t,or,sr,cr,pr))?!1:(mr.crossVectors(lr,ur),t=[mr.x,mr.y,mr.z],gr(t,or,sr,cr,pr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ir).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ir).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rr=[new X,new X,new X,new X,new X,new X,new X,new X],ir=new X,ar=new nr,or=new X,sr=new X,cr=new X,lr=new X,ur=new X,dr=new X,fr=new X,pr=new X,mr=new X,hr=new X;function gr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){hr.fromArray(e,a);let o=i.x*Math.abs(hr.x)+i.y*Math.abs(hr.y)+i.z*Math.abs(hr.z),s=t.dot(hr),c=n.dot(hr),l=r.dot(hr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var _r=new X,vr=new Y,yr=0,br=class extends rt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=We,this.updateRanges=[],this.gpuType=E,this.version=0,this._normalizationScale=e===void 0?void 0:Ot(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.applyMatrix3(e),this.setXY(t,vr.x,vr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix3(e),this.setXYZ(t,_r.x,_r.y,_r.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix4(e),this.setXYZ(t,_r.x,_r.y,_r.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyNormalMatrix(e),this.setXYZ(t,_r.x,_r.y,_r.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.transformDirection(e),this.setXYZ(t,_r.x,_r.y,_r.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?kt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?At(e,this.array):Math.round(e*t)}},xr=class extends br{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Sr=class extends br{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Cr=class extends br{constructor(e,t,n){super(new Float32Array(e),t,n)}},wr=new nr,Tr=new X,Er=new X,Dr=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?wr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);let t=Tr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Tr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Er.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(Er)),this.expandByPoint(Tr.copy(e.center).sub(Er))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Or=0,kr=new nn,Ar=new An,jr=new X,Mr=new nr,Nr=new nr,Pr=new X,Fr=class e extends rt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Or++}),this.uuid=ct(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ke(e)?Sr:xr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Ft().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return kr.makeRotationFromQuaternion(e),this.applyMatrix4(kr),this}rotateX(e){return kr.makeRotationX(e),this.applyMatrix4(kr),this}rotateY(e){return kr.makeRotationY(e),this.applyMatrix4(kr),this}rotateZ(e){return kr.makeRotationZ(e),this.applyMatrix4(kr),this}translate(e,t,n){return kr.makeTranslation(e,t,n),this.applyMatrix4(kr),this}scale(e,t,n){return kr.makeScale(e,t,n),this.applyMatrix4(kr),this}lookAt(e){return Ar.lookAt(e),Ar.updateMatrix(),this.applyMatrix4(Ar.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Cr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&J(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)$e(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Mr.setFromBufferAttribute(n),this.morphTargetsRelative?(Pr.addVectors(this.boundingBox.min,Mr.min),this.boundingBox.expandByPoint(Pr),Pr.addVectors(this.boundingBox.max,Mr.max),this.boundingBox.expandByPoint(Pr)):(this.boundingBox.expandByPoint(Mr.min),this.boundingBox.expandByPoint(Mr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)$e(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new X,1/0);else if(e){let n=this.boundingSphere.center;if(Mr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Nr.setFromBufferAttribute(n),this.morphTargetsRelative?(Pr.addVectors(Mr.min,Nr.min),Mr.expandByPoint(Pr),Pr.addVectors(Mr.max,Nr.max),Mr.expandByPoint(Pr)):(Mr.expandByPoint(Nr.min),Mr.expandByPoint(Nr.max))}Mr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Pr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Pr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Pr.fromBufferAttribute(a,t),o&&(jr.fromBufferAttribute(e,t),Pr.add(jr)),r=Math.max(r,n.distanceToSquared(Pr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&$e(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new br(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new X,s[e]=new X;let l=new X,u=new X,d=new X,f=new Y,p=new Y,m=new Y,h=new X,g=new X;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new X,b=new X,x=new X,S=new X;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new br(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new X,i=new X,a=new X,o=new X,s=new X,c=new X,l=new X,u=new X;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pr.fromBufferAttribute(e,t),Pr.normalize(),e.setXYZ(t,Pr.x,Pr.y,Pr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new br(a,r,i)}if(this.index===null)return J(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ir=new X,Lr=new X,Rr=new Ft,zr=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ir.subVectors(n,t).cross(Lr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ir),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rr.getNormalMatrix(e),r=this.coplanarPoint(Ir).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Br=0,Vr=class extends rt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Br++}),this.uuid=ct(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rn(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ue,this.stencilZFail=Ue,this.stencilZPass=Ue,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){J(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?J(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Rn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new zr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new Y().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Y().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Hr=new X,Ur=new X,Wr=new X,Gr=new X,Kr=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hr.copy(this.origin).addScaledVector(this.direction,t),Hr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ur.copy(e).add(t).multiplyScalar(.5),Wr.copy(t).sub(e).normalize(),Gr.copy(this.origin).sub(Ur);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Wr),o=Gr.dot(this.direction),s=-Gr.dot(Wr),c=Gr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ur).addScaledVector(Wr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Hr.subVectors(e.center,this.origin);let n=Hr.dot(this.direction),r=Hr.dot(Hr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Hr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,ee=E-F*D,te=O-P*A,ne=k-F*A,R=j-P*N,z=M-F*N,B=R*ne-z*te,V=L*z-ee*R,H=te*ee-ne*L;if(r){if(B<0||V<0||H<0)return null}else if((B<0||V<0||H<0)&&(B>0||V>0||H>0))return null;let re=B+V+H;if(re===0)return null;let U=I*(B*D+V*A+H*N);return(re>0?U<0:U>0)?null:this.at(U/re,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qr=class extends Vr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Rn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jr=new nn,Yr=new Kr,Xr=new Dr,Zr=new X,Qr=new X,$r=new X,ei=new X,ti=new X,ni=new X,ri=new X,ii=new X,Z=class extends An{constructor(e=new Fr,t=new qr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ni.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ti.fromBufferAttribute(s,e),a?ni.addScaledVector(ti,r):ni.addScaledVector(ti.sub(t),r))}t.add(ni)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(i),Yr.copy(e.ray).recast(e.near),Xr.containsPoint(Yr.origin)===!1&&(Yr.intersectSphere(Xr,Zr)===null||Yr.origin.distanceToSquared(Zr)>(e.far-e.near)**2)||(Jr.copy(i).invert(),Yr.copy(e.ray).applyMatrix4(Jr),(n.boundingBox===null||Yr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Yr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=oi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=oi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=oi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=oi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ai(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ii.copy(s),ii.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ii);return l<n.near||l>n.far?null:{distance:l,point:ii.clone(),object:e}}function oi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Qr),e.getVertexPosition(c,$r),e.getVertexPosition(l,ei);let u=ai(e,t,n,r,Qr,$r,ei,ri);if(u){let e=new X;tr.getBarycoord(ri,Qr,$r,ei,e),i&&(u.uv=tr.getInterpolatedAttribute(i,s,c,l,e,new Y)),a&&(u.uv1=tr.getInterpolatedAttribute(a,s,c,l,e,new Y)),o&&(u.normal=tr.getInterpolatedAttribute(o,s,c,l,e,new X),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new X,materialIndex:0};tr.getNormal(Qr,$r,ei,t.normal),u.face=t,u.barycoord=e}return u}var si=class extends Xt{constructor(e=null,t=1,n=1,r,i,a,o,s,c=m,l=m,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ci=new Dr,li=new Y(.5,.5),ui=new X,di=class{constructor(e=new zr,t=new zr,n=new zr,r=new zr,i=new zr,a=new zr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ge,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){return ci.center.set(0,0,0),ci.radius=.7071067811865476+li.distanceTo(e.center),ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ui.x=r.normal.x>0?e.max.x:e.min.x,ui.y=r.normal.y>0?e.max.y:e.min.y,ui.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ui)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fi=new nn,pi=class e{constructor(){this.coordinateSystem=Ge,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];fi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new di),n[e].setFromProjectionMatrix(fi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new di),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},mi=class extends Xt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hi=class extends Xt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},gi=class extends Xt{constructor(e,t,n=T,r,i,a,o=m,s=m,c,l=I,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Kt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_i=class extends gi{constructor(e,t=T,n=301,r,i,a=m,o=m,s,c=I){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},vi=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yi=class e extends Fr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Cr(c,3)),this.setAttribute(`normal`,new Cr(l,3)),this.setAttribute(`uv`,new Cr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new X;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},bi=class e extends Fr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new X,g=new X;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new Cr(o,3)),this.setAttribute(`normal`,new Cr(s,3)),this.setAttribute(`uv`,new Cr(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},xi=class e extends Fr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new X,l=new Y;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Cr(a,3)),this.setAttribute(`normal`,new Cr(o,3)),this.setAttribute(`uv`,new Cr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Si=class e extends Fr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Cr(u,3)),this.setAttribute(`normal`,new Cr(d,3)),this.setAttribute(`uv`,new Cr(f,2));function _(){let a=new X,_=new X,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new Y,m=new X,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ci=class e extends Si{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wi=class e extends Fr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Cr(i,3)),this.setAttribute(`normal`,new Cr(i.slice(),3)),this.setAttribute(`uv`,new Cr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new X,r=new X,i=new X;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new X;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new X;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new X,t=new X,n=new X,r=new X,o=new Y,s=new Y,c=new Y;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Ti=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){J(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new Y:new X);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new X,r=[],i=[],a=[],o=new X,s=new nn;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new X)}i[0]=new X,a[0]=new X;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(lt(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(lt(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ei=class extends Ti{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new Y){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Di=class extends Ei{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Oi(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ki=new X,Ai=new X,ji=new Oi,Mi=new Oi,Ni=new Oi,Pi=class extends Ti{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new X){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Ai.subVectors(r[0],r[1]).add(r[0]),c=Ai);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ki.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ki),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ji.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Mi.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Ni.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ji.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Mi.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Ni.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ji.calc(s),Mi.calc(s),Ni.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new X().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fi(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Ii(e,t){let n=1-e;return n*n*t}function Li(e,t){return 2*(1-e)*e*t}function Ri(e,t){return e*e*t}function zi(e,t,n,r){return Ii(e,t)+Li(e,n)+Ri(e,r)}function Bi(e,t){let n=1-e;return n*n*n*t}function Vi(e,t){let n=1-e;return 3*n*n*e*t}function Hi(e,t){return 3*(1-e)*e*e*t}function Ui(e,t){return e*e*e*t}function Wi(e,t,n,r,i){return Bi(e,t)+Vi(e,n)+Hi(e,r)+Ui(e,i)}var Gi=class extends Ti{constructor(e=new Y,t=new Y,n=new Y,r=new Y){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Y){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Wi(e,r.x,i.x,a.x,o.x),Wi(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ki=class extends Ti{constructor(e=new X,t=new X,n=new X,r=new X){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new X){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Wi(e,r.x,i.x,a.x,o.x),Wi(e,r.y,i.y,a.y,o.y),Wi(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qi=class extends Ti{constructor(e=new Y,t=new Y){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new Y){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ji=class extends Ti{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new X){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yi=class extends Ti{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(zi(e,r.x,i.x,a.x),zi(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xi=class extends Ti{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(zi(e,r.x,i.x,a.x),zi(e,r.y,i.y,a.y),zi(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zi=class extends Ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new Y){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Fi(o,s.x,c.x,l.x,u.x),Fi(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new Y().fromArray(n))}return this}},Qi=Object.freeze({__proto__:null,ArcCurve:Di,CatmullRomCurve3:Pi,CubicBezierCurve:Gi,CubicBezierCurve3:Ki,EllipseCurve:Ei,LineCurve:qi,LineCurve3:Ji,QuadraticBezierCurve:Yi,QuadraticBezierCurve3:Xi,SplineCurve:Zi}),$i=class extends Ti{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Qi[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Qi[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ea=class extends $i{constructor(e){super(),this.type=`Path`,this.currentPoint=new Y,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new qi(this.currentPoint.clone(),new Y(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Yi(this.currentPoint.clone(),new Y(e,t),new Y(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Gi(this.currentPoint.clone(),new Y(e,t),new Y(n,r),new Y(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Zi([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Ei(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ta=class extends ea{constructor(e){super(e),this.uuid=ct(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ea().fromJSON(n))}return this}};function na(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ra(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=ua(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return aa(a,o,n,s,c,l,0),o}function ra(e,t,n,r,i){let a;if(i===Pa(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ja(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ja(i/r|0,e[i],e[i+1],a);return a&&Ca(a,a.next)&&(Ma(a),a=a.next),a}function ia(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Ca(n,n.next)||Sa(n.prev,n,n.next)===0)){if(Ma(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function aa(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ha(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?sa(e,r,i,a):oa(e))t.push(c.i,e.i,l.i),Ma(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=ca(ia(e),t),aa(e,t,n,r,i,a,2)):o===2&&la(e,t,n,r,i,a):aa(ia(e),t,n,r,i,a,1);break}}}function oa(e){let t=e.prev,n=e,r=e.next;if(Sa(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&ba(i,s,a,c,o,l,m.x,m.y)&&Sa(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function sa(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Sa(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=_a(p,m,t,n,r),v=_a(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ba(s,u,c,d,l,f,y.x,y.y)&&Sa(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ba(s,u,c,d,l,f,b.x,b.y)&&Sa(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&ba(s,u,c,d,l,f,y.x,y.y)&&Sa(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&ba(s,u,c,d,l,f,b.x,b.y)&&Sa(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ca(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ca(r,i)&&wa(r,n,n.next,i)&&Oa(r,i)&&Oa(i,r)&&(t.push(r.i,n.i,i.i),Ma(n),Ma(n.next),n=e=i),n=n.next}while(n!==e);return ia(n)}function la(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&xa(o,e)){let s=Aa(o,e);o=ia(o,o.next),s=ia(s,s.next),aa(o,t,n,r,i,a,0),aa(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function ua(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ra(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(va(o))}i.sort(da);for(let e=0;e<i.length;e++)n=fa(i[e],n);return n}function da(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function fa(e,t){let n=pa(e,t);if(!n)return t;let r=Aa(n,e);return ia(r,r.next),ia(n,n.next)}function pa(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ca(e,n))return n;do{if(Ca(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&ya(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Oa(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ma(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function ma(e,t){return Sa(e.prev,e,t.prev)<0&&Sa(t.next,e,e.next)<0}function ha(e,t,n,r){let i=e;do i.z===0&&(i.z=_a(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,ga(i)}function ga(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function _a(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function va(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ya(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ba(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&ya(e,t,n,r,i,a,o,s)}function xa(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Da(e,t)&&(Oa(e,t)&&Oa(t,e)&&ka(e,t)&&(Sa(e.prev,e,t.prev)||Sa(e,t.prev,t))||Ca(e,t)&&Sa(e.prev,e,e.next)>0&&Sa(t.prev,t,t.next)>0)}function Sa(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ca(e,t){return e.x===t.x&&e.y===t.y}function wa(e,t,n,r){let i=Ea(Sa(e,t,n)),a=Ea(Sa(e,t,r)),o=Ea(Sa(n,r,e)),s=Ea(Sa(n,r,t));return!!(i!==a&&o!==s||i===0&&Ta(e,n,t)||a===0&&Ta(e,r,t)||o===0&&Ta(n,e,r)||s===0&&Ta(n,t,r))}function Ta(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ea(e){return e>0?1:e<0?-1:0}function Da(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&wa(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Oa(e,t){return Sa(e.prev,e,e.next)<0?Sa(e,t,e.next)>=0&&Sa(e,e.prev,t)>=0:Sa(e,t,e.prev)<0||Sa(e,e.next,t)<0}function ka(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Aa(e,t){let n=Na(e.i,e.x,e.y),r=Na(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ja(e,t,n,r){let i=Na(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Ma(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Na(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pa(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Fa=class{static triangulate(e,t,n=2){return na(e,t,n)}},Ia=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];La(e),Ra(n,e);let a=e.length;t.forEach(La);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Ra(n,t[e]);let o=Fa.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function La(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Ra(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var za=class e extends Fr{constructor(e=new ta([new Y(.5,.5),new Y(-.5,.5),new Y(-.5,-.5),new Y(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new Cr(r,3)),this.setAttribute(`uv`,new Cr(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Ba:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new X,b=new X,x=new X}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Ia.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Ia.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||$e(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new Y(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new Y(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=Ia.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);R(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);R(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=Ia.triangulateShape(e,t)}let I=F.length,L=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],L):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),R(x.x,x.y,x.z)):R(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],L):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),R(x.x,x.y,x.z)):R(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);R(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?R(i.x,i.y+g[s-1].y,g[s-1].x+n):R(i.x,i.y,c+n)}}}ee(),te();function ee(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<I;e++){let n=F[e];z(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<I;e++){let n=F[e];z(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<I;e++){let t=F[e];z(t[2],t[1],t[0])}for(let e=0;e<I;e++){let t=F[e];z(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function te(){let e=r.length/3,t=0;ne(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);B(t+r+n,t+i+n,t+i+a,t+r+a)}}}function R(e,t,n){a.push(e),a.push(t),a.push(n)}function z(e,t,i){V(e),V(t),V(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);H(o[0]),H(o[1]),H(o[2])}function B(e,t,i,a){V(e),V(t),V(a),V(t),V(i),V(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);H(s[0]),H(s[1]),H(s[3]),H(s[1]),H(s[2]),H(s[3])}function V(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function H(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Va(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Qi[i.type]().fromJSON(i)),new e(r,t.options)}},Ba={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new Y(a,o),new Y(s,c),new Y(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new Y(o,1-c),new Y(l,1-d),new Y(f,1-m),new Y(h,1-_)]:[new Y(s,1-c),new Y(u,1-d),new Y(p,1-m),new Y(g,1-_)]}};function Va(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Ha=class e extends wi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ua=class e extends Fr{constructor(e=[new Y(0,-.5),new Y(.5,0),new Y(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=lt(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new X,d=new Y,f=new X,p=new X,m=new X,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Cr(a,3)),this.setAttribute(`uv`,new Cr(o,2)),this.setAttribute(`normal`,new Cr(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Wa=class e extends wi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ga=class e extends Fr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Cr(p,3)),this.setAttribute(`normal`,new Cr(m,3)),this.setAttribute(`uv`,new Cr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ka=class e extends Fr{constructor(e=new ta([new Y(0,.5),new Y(-.5,-.5),new Y(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Cr(r,3)),this.setAttribute(`normal`,new Cr(i,3)),this.setAttribute(`uv`,new Cr(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Ia.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Ia.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Ia.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return qa(t,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function qa(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Ja=class e extends Fr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new X,d=new X,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Cr(p,3)),this.setAttribute(`normal`,new Cr(m,3)),this.setAttribute(`uv`,new Cr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ya=class e extends Fr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new X,f=new X,p=new X;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Cr(c,3)),this.setAttribute(`normal`,new Cr(l,3)),this.setAttribute(`uv`,new Cr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Xa=class extends Vr{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new Rn(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Za(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if($a(i))i.isRenderTargetTexture?(J(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if($a(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Qa(e){let t={};for(let n=0;n<e.length;n++){let r=Za(e[n]);for(let e in r)t[e]=r[e]}return t}function $a(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function eo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function to(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Bt.workingColorSpace}var no={clone:Za,merge:Qa},ro=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,io=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ao=class extends Vr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ro,this.fragmentShader=io,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Za(e.uniforms),this.uniformsGroups=eo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Rn().setHex(r.value);break;case`v2`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new X().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Zt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Ft().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new nn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},oo=class extends ao{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},so=class extends Vr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Rn(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Y(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},co=class extends so{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Y(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Rn(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Rn(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Rn(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return et(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){et(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},lo=class extends Vr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new Rn(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Y(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},uo=class extends Vr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Re,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fo=class extends Vr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function po(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function mo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ho=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},go=class extends ho{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fe,endingEnd:Fe}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ie:i=e,o=2*t-n;break;case Le:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ie:a=e,s=2*n-t;break;case Le:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},_o=class extends ho{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},vo=class extends ho{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yo=class extends ho{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=So(n,t,g,y,r);i[p]=bo(x,o,_,b,m)}return i}};function bo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function xo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function So(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=bo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=xo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Co=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=po(t,this.TimeBufferType),this.values=po(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:po(e.times,Array),values:po(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),mo(e.settings)&&(n.settings={inTangents:po(e.settings.inTangents,Array),outTangents:po(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case je:t=this.InterpolantFactoryMethodDiscrete;break;case Me:t=this.InterpolantFactoryMethodLinear;break;case Ne:t=this.InterpolantFactoryMethodSmooth;break;case Pe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return J(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return je;case this.InterpolantFactoryMethodLinear:return Me;case this.InterpolantFactoryMethodSmooth:return Ne;case this.InterpolantFactoryMethodBezier:return Pe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;mo(this.settings)&&(wo(this.settings.inTangents,e),wo(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;mo(this.settings)&&(To(this.settings.inTangents,e),To(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&($e(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){$e(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){$e(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&qe(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){$e(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ne,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,mo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function wo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function To(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Co.prototype.ValueTypeName=``,Co.prototype.TimeBufferType=Float32Array,Co.prototype.ValueBufferType=Float32Array,Co.prototype.DefaultInterpolation=Me;var Eo=class extends Co{constructor(e,t,n){super(e,t,n)}};Eo.prototype.ValueTypeName=`bool`,Eo.prototype.ValueBufferType=Array,Eo.prototype.DefaultInterpolation=je,Eo.prototype.InterpolantFactoryMethodLinear=void 0,Eo.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends Co{constructor(e,t,n,r){super(e,t,n,r)}};Do.prototype.ValueTypeName=`color`;var Oo=class extends Co{constructor(e,t,n,r){super(e,t,n,r)}};Oo.prototype.ValueTypeName=`number`;var ko=class extends ho{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Mt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ao=class extends Co{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ko(this.times,this.values,this.getValueSize(),e)}};Ao.prototype.ValueTypeName=`quaternion`,Ao.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends Co{constructor(e,t,n){super(e,t,n)}};jo.prototype.ValueTypeName=`string`,jo.prototype.ValueBufferType=Array,jo.prototype.DefaultInterpolation=je,jo.prototype.InterpolantFactoryMethodLinear=void 0,jo.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends Co{constructor(e,t,n,r){super(e,t,n,r)}};Mo.prototype.ValueTypeName=`vector`;var No={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Po(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Po(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Po(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Fo=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Io=class{constructor(e){this.manager=e===void 0?Fo:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Io.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Lo=new WeakMap,Ro=class extends Io{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=No.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Lo.get(a);e===void 0&&(e=[],Lo.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Je(`img`);function s(){l(),t&&t(this);let n=Lo.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Lo.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),No.remove(`image:${e}`);let n=Lo.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Lo.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),No.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},zo=class extends Io{constructor(e){super(e)}load(e,t,n,r){let i=new Xt,a=new Ro(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Bo=class extends An{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Rn(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vo=class extends Bo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rn(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ho=new nn,Uo=new X,Wo=new X,Go=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Y(512,512),this.mapType=b,this.map=null,this.mapPass=null,this.matrix=new nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new di,this._frameExtents=new Y(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Uo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uo),Wo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ho.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ho,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ho)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ko=new X,qo=new Mt,Jo=new X,Yo=class extends An{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=Ge,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ko,qo,Jo),Jo.x===1&&Jo.y===1&&Jo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,qo,Jo.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ko,qo,Jo),Jo.x===1&&Jo.y===1&&Jo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ko,qo,Jo.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xo=new X,Zo=new Y,Qo=new Y,$o=class extends Yo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=st*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ot*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return st*2*Math.atan(Math.tan(ot*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xo.x,Xo.y).multiplyScalar(-e/Xo.z),Xo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xo.x,Xo.y).multiplyScalar(-e/Xo.z)}getViewSize(e,t){return this.getViewBounds(e,Zo,Qo),t.subVectors(Qo,Zo)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ot*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},es=class extends Go{constructor(){super(new $o(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=st*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ts=class extends Bo{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new es}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ns=class extends Yo{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rs=class extends Go{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},is=class extends Bo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new rs}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},as=-90,os=1,ss=class extends An{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new $o(as,os,e,t);r.layers=this.layers,this.add(r);let i=new $o(as,os,e,t);i.layers=this.layers,this.add(i);let a=new $o(as,os,e,t);a.layers=this.layers,this.add(a);let o=new $o(as,os,e,t);o.layers=this.layers,this.add(o);let s=new $o(as,os,e,t);s.layers=this.layers,this.add(s);let c=new $o(as,os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},cs=class extends $o{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ls=`\\[\\]\\.:\\/`,us=RegExp(`[\\[\\]\\.:\\/]`,`g`),ds=`[^\\[\\]\\.:\\/]`,fs=`[^`+ls.replace(`\\.`,``)+`]`,ps=`((?:WC+[\\/:])*)`.replace(`WC`,ds),ms=`(WCOD+)?`.replace(`WCOD`,fs),hs=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ds),gs=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ds),_s=RegExp(`^`+ps+ms+hs+gs+`$`),vs=[`material`,`materials`,`bones`,`map`],ys=class{constructor(e,t,n){let r=n||bs.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bs=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(us,``)}static parseTrackName(e){let t=_s.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);vs.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){J(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){$e(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){$e(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){$e(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){$e(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){$e(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){$e(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){$e(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;$e(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){$e(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){$e(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bs.Composite=ys,bs.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},bs.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},bs.prototype.GetterByBindingType=[bs.prototype._getValue_direct,bs.prototype._getValue_array,bs.prototype._getValue_arrayElement,bs.prototype._getValue_toArray],bs.prototype.SetterByBindingTypeAndVersioning=[[bs.prototype._setValue_direct,bs.prototype._setValue_direct_setNeedsUpdate,bs.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bs.prototype._setValue_array,bs.prototype._setValue_array_setNeedsUpdate,bs.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bs.prototype._setValue_arrayElement,bs.prototype._setValue_arrayElement_setNeedsUpdate,bs.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bs.prototype._setValue_fromArray,bs.prototype._setValue_fromArray_setNeedsUpdate,bs.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xs=new nn,Ss=class{constructor(e,t,n=0,r=1/0){this.ray=new Kr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new mn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return xs.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xs),this}intersectObject(e,t=!0,n=[]){return ws(e,this,n,t),n.sort(Cs),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)ws(e[r],this,n,t);return n.sort(Cs),n}};function Cs(e,t){return e.distance-t.distance}function ws(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)ws(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Ts(e,t,n,r){let i=Es(r);switch(n){case N:return e*t;case ee:return e*t/i.components*i.byteLength;case te:return e*t/i.components*i.byteLength;case ne:return e*t*2/i.components*i.byteLength;case R:return e*t*2/i.components*i.byteLength;case P:return e*t*3/i.components*i.byteLength;case F:return e*t*4/i.components*i.byteLength;case z:return e*t*4/i.components*i.byteLength;case B:case V:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case H:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ie:case oe:return Math.max(e,16)*Math.max(t,8)/4;case U:case ae:return Math.max(e,8)*Math.max(t,8)/2;case W:case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case G:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case K:case Ee:case q:return Math.ceil(e/4)*Math.ceil(t/4)*16;case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Es(e){switch(e){case b:case x:return{byteLength:1,components:1};case C:case S:case D:return{byteLength:2,components:1};case O:case k:return{byteLength:2,components:4};case T:case w:case E:return{byteLength:4,components:1};case j:case M:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?J(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Ds(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Os(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var ks={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Q={common:{diffuse:{value:new Rn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Y(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Rn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Rn(16777215)},opacity:{value:1},center:{value:new Y(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},As={basic:{uniforms:Qa([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:ks.meshbasic_vert,fragmentShader:ks.meshbasic_frag},lambert:{uniforms:Qa([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Rn(0)},envMapIntensity:{value:1}}]),vertexShader:ks.meshlambert_vert,fragmentShader:ks.meshlambert_frag},phong:{uniforms:Qa([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Rn(0)},specular:{value:new Rn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ks.meshphong_vert,fragmentShader:ks.meshphong_frag},standard:{uniforms:Qa([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new Rn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ks.meshphysical_vert,fragmentShader:ks.meshphysical_frag},toon:{uniforms:Qa([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new Rn(0)}}]),vertexShader:ks.meshtoon_vert,fragmentShader:ks.meshtoon_frag},matcap:{uniforms:Qa([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:ks.meshmatcap_vert,fragmentShader:ks.meshmatcap_frag},points:{uniforms:Qa([Q.points,Q.fog]),vertexShader:ks.points_vert,fragmentShader:ks.points_frag},dashed:{uniforms:Qa([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ks.linedashed_vert,fragmentShader:ks.linedashed_frag},depth:{uniforms:Qa([Q.common,Q.displacementmap]),vertexShader:ks.depth_vert,fragmentShader:ks.depth_frag},normal:{uniforms:Qa([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:ks.meshnormal_vert,fragmentShader:ks.meshnormal_frag},sprite:{uniforms:Qa([Q.sprite,Q.fog]),vertexShader:ks.sprite_vert,fragmentShader:ks.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ks.background_vert,fragmentShader:ks.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:ks.backgroundCube_vert,fragmentShader:ks.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ks.cube_vert,fragmentShader:ks.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ks.equirect_vert,fragmentShader:ks.equirect_frag},distance:{uniforms:Qa([Q.common,Q.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ks.distance_vert,fragmentShader:ks.distance_frag},shadow:{uniforms:Qa([Q.lights,Q.fog,{color:{value:new Rn(0)},opacity:{value:1}}]),vertexShader:ks.shadow_vert,fragmentShader:ks.shadow_frag}};As.physical={uniforms:Qa([As.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Y(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Rn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Y},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Rn(0)},specularColor:{value:new Rn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Y},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:ks.meshphysical_vert,fragmentShader:ks.meshphysical_frag};var js={r:0,b:0,g:0},Ms=new nn,Ns=new Ft;Ns.set(-1,0,0,0,1,0,0,0,1);function Ps(e,t,n,r,i,a){let o=new Rn(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Z(new yi(1,1,1),new ao({name:`BackgroundCubeMaterial`,uniforms:Za(As.backgroundCube.uniforms),vertexShader:As.backgroundCube.vertexShader,fragmentShader:As.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ms.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ns),l.material.toneMapped=Bt.getTransfer(i.colorSpace)!==He,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Z(new Ga(2,2),new ao({name:`BackgroundMaterial`,uniforms:Za(As.background.uniforms),vertexShader:As.background.vertexShader,fragmentShader:As.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Bt.getTransfer(i.colorSpace)!==He,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(js,to(e)),n.buffers.color.setClear(js.r,js.g,js.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Fs(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Is(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Ls(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(J(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&J(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&J(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Rs(e){let t=this,n=null,r=0,i=!1,a=!1,o=new zr,s=new Ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var zs=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new mi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new yi(5,5,5),i=new ao({name:`CubemapFromEquirect`,uniforms:Za(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Z(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=_),new ss(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Bs=256,Vs=3,Hs=20,Us=256,Ws=16,Gs=3,Ks=new X,qs=new Rn,Js=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ss(1,10,null),this._boxMesh=new Z(new yi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Ks}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(qs));let h=new ss(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ec(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bs,Et(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Bs:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ys(e,!1,!1),n=Math.log2(e)-Vs;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ys(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=tc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ec()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Zs(),this._integrationMaterial=Qs());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Ws);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Gs)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Us*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$s());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Ys(e,t,n){return new zs(e,{minFilter:y,generateMipmaps:t,type:D,colorSpace:Be,depthBuffer:n})}function Xs(e,t,n){return new ao({name:e,uniforms:t,vertexShader:ks.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Zs(){return Xs(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Us}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Qs(){return Xs(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ws}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $s(){return Xs(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hs}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ec(){return Xs(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function tc(){return Xs(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function nc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new zs(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Js(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Js(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function rc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ic(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Sr:xr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function ac(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function oc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:$e(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function sc(e,t,n){let r=new WeakMap,i=new Zt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new en(h,p,m,u);g.type=E,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Y(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function cc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var lc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function uc(e,t,n,r,i,a){let o=new $t(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Fr;u.setAttribute(`position`,new Cr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Cr([0,2,0,0,2,0],2));let d=new oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Z(u,d),p=new ns(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new $t(t,n,{type:D,depthBuffer:!1,stencilBuffer:!1}),c=new $t(t,n,{type:D,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new gi(t,n),a===!0&&(l.format=L,l.type=A)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Bt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=lc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var dc=new Xt,fc=new gi(1,1),pc=new _i(1),mc=new en,hc=new tn,gc=new mi,_c=[],vc=[],yc=new Float32Array(16),bc=new Float32Array(9),xc=new Float32Array(4);function Sc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=_c[i];if(a===void 0&&(a=new Float32Array(i),_c[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Cc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function wc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Tc(e,t){let n=vc[t];n===void 0&&(n=new Int32Array(t),vc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Ec(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Dc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cc(n,t))return;e.uniform2fv(this.addr,t),wc(n,t)}}function Oc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Cc(n,t))return;e.uniform3fv(this.addr,t),wc(n,t)}}function kc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cc(n,t))return;e.uniform4fv(this.addr,t),wc(n,t)}}function Ac(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),wc(n,t)}else{if(Cc(n,r))return;xc.set(r),e.uniformMatrix2fv(this.addr,!1,xc),wc(n,r)}}function jc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),wc(n,t)}else{if(Cc(n,r))return;bc.set(r),e.uniformMatrix3fv(this.addr,!1,bc),wc(n,r)}}function Mc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),wc(n,t)}else{if(Cc(n,r))return;yc.set(r),e.uniformMatrix4fv(this.addr,!1,yc),wc(n,r)}}function Nc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Pc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cc(n,t))return;e.uniform2iv(this.addr,t),wc(n,t)}}function Fc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cc(n,t))return;e.uniform3iv(this.addr,t),wc(n,t)}}function Ic(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cc(n,t))return;e.uniform4iv(this.addr,t),wc(n,t)}}function Lc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Rc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cc(n,t))return;e.uniform2uiv(this.addr,t),wc(n,t)}}function zc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cc(n,t))return;e.uniform3uiv(this.addr,t),wc(n,t)}}function Bc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cc(n,t))return;e.uniform4uiv(this.addr,t),wc(n,t)}}function Vc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Hc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Vc(fc):dc,n.setTexture2D(t||a,i)}function Uc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||hc,i)}function Wc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Vc(pc):gc,n.setTextureCube(t||a,i)}function Gc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||mc,i)}function Kc(e){switch(e){case 5126:return Ec;case 35664:return Dc;case 35665:return Oc;case 35666:return kc;case 35674:return Ac;case 35675:return jc;case 35676:return Mc;case 5124:case 35670:return Nc;case 35667:case 35671:return Pc;case 35668:case 35672:return Fc;case 35669:case 35673:return Ic;case 5125:return Lc;case 36294:return Rc;case 36295:return zc;case 36296:return Bc;case 35678:case 36198:case 36298:case 36306:case 35682:return Hc;case 35679:case 36299:case 36307:return Uc;case 35680:case 36300:case 36308:case 36293:return Wc;case 36289:case 36303:case 36311:case 36292:return Gc}}function qc(e,t){e.uniform1fv(this.addr,t)}function Jc(e,t){let n=Sc(t,this.size,2);e.uniform2fv(this.addr,n)}function Yc(e,t){let n=Sc(t,this.size,3);e.uniform3fv(this.addr,n)}function Xc(e,t){let n=Sc(t,this.size,4);e.uniform4fv(this.addr,n)}function Zc(e,t){let n=Sc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Qc(e,t){let n=Sc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function $c(e,t){let n=Sc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function el(e,t){e.uniform1iv(this.addr,t)}function tl(e,t){e.uniform2iv(this.addr,t)}function nl(e,t){e.uniform3iv(this.addr,t)}function rl(e,t){e.uniform4iv(this.addr,t)}function il(e,t){e.uniform1uiv(this.addr,t)}function al(e,t){e.uniform2uiv(this.addr,t)}function ol(e,t){e.uniform3uiv(this.addr,t)}function sl(e,t){e.uniform4uiv(this.addr,t)}function cl(e,t,n){let r=this.cache,i=t.length,a=Tc(n,i);Cc(r,a)||(e.uniform1iv(this.addr,a),wc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Vc(fc):dc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ll(e,t,n){let r=this.cache,i=t.length,a=Tc(n,i);Cc(r,a)||(e.uniform1iv(this.addr,a),wc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||hc,a[e])}function ul(e,t,n){let r=this.cache,i=t.length,a=Tc(n,i);Cc(r,a)||(e.uniform1iv(this.addr,a),wc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Vc(pc):gc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function dl(e,t,n){let r=this.cache,i=t.length,a=Tc(n,i);Cc(r,a)||(e.uniform1iv(this.addr,a),wc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||mc,a[e])}function fl(e){switch(e){case 5126:return qc;case 35664:return Jc;case 35665:return Yc;case 35666:return Xc;case 35674:return Zc;case 35675:return Qc;case 35676:return $c;case 5124:case 35670:return el;case 35667:case 35671:return tl;case 35668:case 35672:return nl;case 35669:case 35673:return rl;case 5125:return il;case 36294:return al;case 36295:return ol;case 36296:return sl;case 35678:case 36198:case 36298:case 36306:case 35682:return cl;case 35679:case 36299:case 36307:return ll;case 35680:case 36300:case 36308:case 36293:return ul;case 36289:case 36303:case 36311:case 36292:return dl}}var pl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Kc(t.type)}},ml=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fl(t.type)}},hl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},gl=/(\w+)(\])?(\[|\.)?/g;function _l(e,t){e.seq.push(t),e.map[t.id]=t}function vl(e,t,n){let r=e.name,i=r.length;for(gl.lastIndex=0;;){let a=gl.exec(r),o=gl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){_l(n,l===void 0?new pl(s,e,t):new ml(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new hl(s),_l(n,e)),n=e}}}var yl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);vl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function bl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var xl=37297,Sl=0;function Cl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var wl=new Ft;function Tl(e){Bt._getMatrix(wl,Bt.workingColorSpace,e);let t=`mat3( ${wl.elements.map(e=>e.toFixed(4))} )`;switch(Bt.getTransfer(e)){case Ve:return[t,`LinearTransferOETF`];case He:return[t,`sRGBTransferOETF`];default:return J(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function El(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Cl(e.getShaderSource(t),r)}return i}function Dl(e,t){let n=Tl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Ol={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function kl(e,t){let n=Ol[t];return n===void 0?(J(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Al=new X;function jl(){return Bt.getLuminanceCoefficients(Al),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Al.x.toFixed(4)}, ${Al.y.toFixed(4)}, ${Al.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ml(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Fl).join(`
`)}function Nl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Pl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Fl(e){return e!==``}function Il(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ll(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Rl=/^[ \t]*#include +<([\w\d./]+)>/gm;function zl(e){return e.replace(Rl,Bl)}function Bl(e,t){let n=ks[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return zl(n)}var Vl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hl(e){return e.replace(Vl,Ul)}function Ul(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Wl(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Gl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Kl(e){return Gl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var ql={302:`ENVMAP_MODE_REFRACTION`};function Jl(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:ql[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Yl={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Xl(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Yl[e.combine]||`ENVMAP_BLENDING_NONE`}function Zl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Kl(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Jl(n),d=Xl(n),f=Ml(n),p=Nl(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Fl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Fl).join(`
`),g.length>0&&(g+=`
`)):(h=[Wl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Fl).join(`
`),g=[Wl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ks.tonemapping_pars_fragment,n.toneMapping===0?``:kl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ks.colorspace_pars_fragment,Dl(`linearToOutputTexel`,n.outputColorSpace),jl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Fl).join(`
`)),o=zl(o),o=Il(o,n),o=Ll(o,n),s=zl(s),s=Il(s,n),s=Ll(s,n),o=Hl(o),s=Hl(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=bl(i,i.VERTEX_SHADER,v),x=bl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=El(i,b,`vertex`),n=El(i,x,`fragment`);$e(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):J(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new yl(i,m),w=Pl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,xl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Sl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Ql=0,$l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new eu(e),t.set(e,n)),n}},eu=class{constructor(e){this.id=Ql++,this.code=e,this.usedTimes=0}};function tu(e){return e===1030||e===37490||e===36285}function nu(e,t,n,r,i,a){let o=new mn,s=new $l,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&J(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=As[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,I=!!b,L=I&&b.isPMREMTexture===!0,ee=!!i.aoMap,te=!!i.lightMap,ne=!!i.bumpMap&&i.wireframe===!1,R=!!i.normalMap,z=!!i.displacementMap,B=!!i.emissiveMap,V=!!i.metalnessMap,H=!!i.roughnessMap,re=i.anisotropy>0,U=i.clearcoat>0,ie=i.diffuseRoughness>0,ae=i.dispersion>0,oe=i.retroreflectivity>0,W=i.iridescence>0,se=i.sheen>0,ce=i.transmission>0,le=re&&!!i.anisotropyMap,ue=U&&!!i.clearcoatMap,de=U&&!!i.clearcoatNormalMap,fe=U&&!!i.clearcoatRoughnessMap,pe=ie&&!!i.diffuseRoughnessMap,me=W&&!!i.iridescenceMap,he=W&&!!i.iridescenceThicknessMap,ge=se&&!!i.sheenColorMap,_e=se&&!!i.sheenRoughnessMap,ve=!!i.specularMap,ye=!!i.specularColorMap,be=!!i.specularIntensityMap,xe=ce&&!!i.transmissionMap,Se=ce&&!!i.thicknessMap,Ce=!!i.gradientMap,we=!!i.alphaMap,G=i.alphaTest>0,Te=!!i.alphaHash,K=!!i.extensions,Ee=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ee=e.toneMapping);let q=L?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,De={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Bt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:I,envMapMode:I&&b.mapping,envMapPMREM:L,envMapMaxLod:L?q.length-1:null,envMapSize:L?q[0].width:null,aoMap:ee,lightMap:te,bumpMap:ne,normalMap:R,displacementMap:z,emissiveMap:B,normalMapObjectSpace:R&&i.normalMapType===1,normalMapTangentSpace:R&&i.normalMapType===0,packedNormalMap:R&&i.normalMapType===0&&tu(i.normalMap.format),metalnessMap:V,roughnessMap:H,anisotropy:re,anisotropyMap:le,clearcoat:U,clearcoatMap:ue,clearcoatNormalMap:de,clearcoatRoughnessMap:fe,diffuseRoughness:ie,diffuseRoughnessMap:pe,dispersion:ae,retroreflection:oe,iridescence:W,iridescenceMap:me,iridescenceThicknessMap:he,sheen:se,sheenColorMap:ge,sheenRoughnessMap:_e,specularMap:ve,specularColorMap:ye,specularIntensityMap:be,transmission:ce,transmissionMap:xe,thicknessMap:Se,gradientMap:Ce,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:we,alphaTest:G,alphaHash:Te,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ee&&p(i.aoMap.channel),lightMapUv:te&&p(i.lightMap.channel),bumpMapUv:ne&&p(i.bumpMap.channel),normalMapUv:R&&p(i.normalMap.channel),displacementMapUv:z&&p(i.displacementMap.channel),emissiveMapUv:B&&p(i.emissiveMap.channel),metalnessMapUv:V&&p(i.metalnessMap.channel),roughnessMapUv:H&&p(i.roughnessMap.channel),anisotropyMapUv:le&&p(i.anisotropyMap.channel),clearcoatMapUv:ue&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:de&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:me&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:he&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:_e&&p(i.sheenRoughnessMap.channel),specularMapUv:ve&&p(i.specularMap.channel),specularColorMapUv:ye&&p(i.specularColorMap.channel),specularIntensityMapUv:be&&p(i.specularIntensityMap.channel),transmissionMapUv:xe&&p(i.transmissionMap.channel),thicknessMapUv:Se&&p(i.thicknessMap.channel),alphaMapUv:we&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(R||re),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||we),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&R===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ee,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Bt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:B&&i.emissiveMap.isVideoTexture===!0&&Bt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:K&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(K&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return De.vertexUv1s=c.has(1),De.vertexUv2s=c.has(2),De.vertexUv3s=c.has(3),c.clear(),De}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=As[t];n=no.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Zl(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function ru(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function iu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function au(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ou(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||iu),r.length>1&&r.sort(t||au),i.length>1&&i.sort(t||au)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function su(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new ou,e.set(t,[i])):n>=r.length?(i=new ou,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function cu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new X,color:new Rn};break;case`SpotLight`:n={position:new X,direction:new X,color:new Rn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new X,color:new Rn,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new X,skyColor:new Rn,groundColor:new Rn};break;case`RectAreaLight`:n={color:new Rn,position:new X,halfWidth:new X,halfHeight:new X}}return e[t.id]=n,n}}}function lu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var uu=0;function du(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function fu(e){let t=new cu,n=lu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new X);let i=new X,a=new nn,o=new nn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(du);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=uu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function pu(e){let t=new fu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function mu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new pu(e),t.set(n,[a])):r>=i.length?(a=new pu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var hu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gu=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_u=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],vu=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],yu=new nn,bu=new X,xu=new X;function Su(e,t,n){let r=new di,i=new Y,a=new Y,o=new Zt,s=new uo,c=new fo,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new ao({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Y},radius:{value:4}},vertexShader:hu,fragmentShader:gu}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let h=new Fr;h.setAttribute(`position`,new br(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Z(h,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(J(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=y!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){J(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=g,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){J(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new $t(i.x,i.y,{format:ne,type:D,minFilter:_,magFilter:_,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new gi(i.x,i.y,E),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=I,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=m,d.map.depthTexture.magFilter=m}else l.isPointLight?(d.map=new zs(i.x),d.map.depthTexture=new _i(i.x,T)):(d.map=new $t(i.x,i.y),d.map.depthTexture=new gi(i.x,i.y,T)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=I,this.type===1?(d.map.depthTexture.compareFunction=g?518:515,d.map.depthTexture.minFilter=_,d.map.depthTexture.magFilter=_):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=m,d.map.depthTexture.magFilter=m);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&4294967294?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),bu.setFromMatrixPosition(l.matrixWorld),e.position.copy(bu),xu.copy(e.position),xu.add(_u[t]),e.up.copy(vu[t]),e.lookAt(xu),e.updateMatrixWorld(),n.makeTranslation(-bu.x,-bu.y,-bu.z),yu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(yu,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(g);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new $t(i.x,i.y,{format:ne,type:D}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,g,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,g,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Cu(e,t){function n(){let t=!1,n=new Zt,r=null,i=new Zt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?V(e.DEPTH_TEST):H(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=nt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?V(e.STENCIL_TEST):H(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Rn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let I=null,L={},ee=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new Zt().fromArray(ee),R=new Zt().fromArray(te);function z(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let B={};B[e.TEXTURE_2D]=z(e.TEXTURE_2D,e.TEXTURE_2D,1),B[e.TEXTURE_CUBE_MAP]=z(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[e.TEXTURE_2D_ARRAY]=z(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),B[e.TEXTURE_3D]=z(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),V(e.DEPTH_TEST),o.setFunc(3),ce(!1),le(1),V(e.CULL_FACE),W(0);function V(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function H(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function re(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function U(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ie(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function W(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(H(e.BLEND),g=!1);else if(g===!1&&(V(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:$e(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:$e(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:$e(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:$e(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ae[n],ae[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function se(t,n){t.side===2?H(e.CULL_FACE):V(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ce(r),t.blending===1&&t.transparent===!1?W(0):W(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?V(e.SAMPLE_ALPHA_TO_COVERAGE):H(e.SAMPLE_ALPHA_TO_COVERAGE)}function ce(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function le(t){t===0?H(e.CULL_FACE):(V(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ue(t){t!==k&&(N&&e.lineWidth(t),k=t)}function de(t,n,r){t?(V(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):H(e.POLYGON_OFFSET_FILL)}function fe(t){t?V(e.SCISSOR_TEST):H(e.SCISSOR_TEST)}function pe(t){t===void 0&&(t=e.TEXTURE0+M-1),I!==t&&(e.activeTexture(t),I=t)}function me(t,n,r){r===void 0&&(r=I===null?e.TEXTURE0+M-1:I);let i=L[r];i===void 0&&(i={type:void 0,texture:void 0},L[r]=i),(i.type!==t||i.texture!==n)&&(I!==r&&(e.activeTexture(r),I=r),e.bindTexture(t,n||B[t]),i.type=t,i.texture=n)}function he(){let t=L[I];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function ge(){try{e.compressedTexImage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function _e(){try{e.compressedTexImage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function ve(){try{e.texSubImage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function ye(){try{e.texSubImage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function be(){try{e.compressedTexSubImage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function xe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Se(){try{e.texStorage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Ce(){try{e.texStorage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function we(){try{e.texImage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function G(){try{e.texImage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Te(t){return d[t]===void 0?e.getParameter(t):d[t]}function K(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ee(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))}function q(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))}function De(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Oe(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function ke(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},I=null,L={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Rn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ne.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:V,disable:H,bindFramebuffer:re,drawBuffers:U,useProgram:ie,setBlending:W,setMaterial:se,setFlipSided:ce,setCullFace:le,setLineWidth:ue,setPolygonOffset:de,setScissorTest:fe,activeTexture:pe,bindTexture:me,unbindTexture:he,compressedTexImage2D:ge,compressedTexImage3D:_e,texImage2D:we,texImage3D:G,pixelStorei:K,getParameter:Te,updateUBOMapping:De,uniformBlockBinding:Oe,texStorage2D:Se,texStorage3D:Ce,texSubImage2D:ve,texSubImage3D:ye,compressedTexSubImage2D:be,compressedTexSubImage3D:xe,scissor:Ee,viewport:q,reset:ke}}function wu(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Y,u=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Je(`canvas`)}function D(e,t,n){let r=1,i=ke(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),J(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&J(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];J(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||J(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ve:Bt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,J(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function I(e){te(e.target)}function ee(e){ne(e.target)}function te(e){e.removeEventListener(`dispose`,I),F(e),z(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&b.delete(e)}function ne(e){e.removeEventListener(`dispose`,ee),F(e),V(e)}function R(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):te(t))}C.clear(),b.clear()}function z(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&B(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function B(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function V(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&te(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let H=0;function re(){H=0}function U(){return H}function ie(e){H=e}function ae(){let e=H;return e>=i.maxTextures&&J(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),H+=1,e}function oe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function W(t,i){let a=r.get(t);if(t.isVideoTexture&&De(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)J(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)J(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function ce(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function le(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ue={[d]:e.REPEAT,[f]:e.CLAMP_TO_EDGE,[p]:e.MIRRORED_REPEAT},de={[m]:e.NEAREST,[h]:e.NEAREST_MIPMAP_NEAREST,[g]:e.NEAREST_MIPMAP_LINEAR,[_]:e.LINEAR,[v]:e.LINEAR_MIPMAP_NEAREST,[y]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&J(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ue[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ue[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ue[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,de[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,de[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,fe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,I),P(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=oe(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&B(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=he(n.start,r.width,4),c=he(t.start,r.width,4);n.start<=i+1&&a===c&&he(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function _e(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=me(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Bt.getPrimaries(Bt.workingColorSpace),r=o.colorSpace===``?null:Bt.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=Oe(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);pe(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=N(o,t);if(o.isDepthTexture)p=M(o.format===L,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&ge(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023){if(r!==null){if(g){if(v){if(o.layerUpdates.size>0){let t=Ts(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else J(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?J(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v){if(o.layerUpdates.size>0){let i=Ts(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=ke(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=ke(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ve(t,o,s){if(o.image.length!==6)return;let c=me(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Bt.getPrimaries(Bt.workingColorSpace),r=o.colorSpace===``?null:Bt.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Oe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=N(o,h);pe(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=M(o.format===L,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?J(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=ke(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ye(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),q(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Ee(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function be(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;q(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);q(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?le(i.depthTexture,0):W(i.depthTexture,0);let u=c.__webglTexture,d=Ee(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)q(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)q(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Se(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)xe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?xe(i.__webglFramebuffer[0],t,0):xe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),be(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),be(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(t,n,i){let a=r.get(t);n!==void 0&&ye(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Se(t)}function we(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ee),P(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&q(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ee(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),be(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),pe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ye(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ye(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),pe(c,a),ye(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),pe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ye(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ye(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Se(t)}function G(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}}let Te=[];function K(t){if(t.samples>0){if(q(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Te.length=0,Te.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Te.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Te))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Ee(e){return Math.min(i.maxSamples,e.samples)}function q(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function De(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function Oe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Bt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&J(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):$e(`WebGLTextures: Unsupported texture color space:`,n)),t}function ke(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=ae,this.resetTextureUnits=re,this.getTextureUnits=U,this.setTextureUnits=ie,this.setTexture2D=W,this.setTexture2DArray=se,this.setTexture3D=ce,this.setTextureCube=le,this.rebindTextures=Ce,this.setupRenderTarget=we,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=q,this.dispose=R}function Tu(e,t){function n(n,r=``){let i,a=Bt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Eu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Du=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new vi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ao({vertexShader:Eu,fragmentShader:Du,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Z(new Ga(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ku=class extends rt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Ou,g={},_=t.getContextAttributes(),v=null,y=null,x=[],S=[],C=new Y,w=null,E=null,D=new $o;D.viewport=new Zt;let O=new $o;O.viewport=new Zt;let k=[D,O],j=new cs,M=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new Nn,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new Nn,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new Nn,x[e]=t),t.getHandSpace()};function P(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,P),r.removeEventListener(`selectstart`,P),r.removeEventListener(`selectend`,P),r.removeEventListener(`squeeze`,P),r.removeEventListener(`squeezestart`,P),r.removeEventListener(`squeezeend`,P),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}M=null,N=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,V.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&J(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&J(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,P),r.addEventListener(`selectstart`,P),r.addEventListener(`selectend`,P),r.addEventListener(`squeeze`,P),r.addEventListener(`squeezestart`,P),r.addEventListener(`squeezeend`,P),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,te),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?L:I,a=_.stencil?A:T);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new $t(d.textureWidth,d.textureHeight,{format:F,type:b,depthTexture:new gi(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new $t(f.framebufferWidth,f.framebufferHeight,{format:F,type:b,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),V.setContext(r),V.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=O.near=D.near=t,j.far=O.far=D.far=n,(M!==j.near||N!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,N=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,O.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;ne(j,i);for(let e=0;e<a.length;e++)ne(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),R(e,j,i)};function R(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=st*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let z=null;function B(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=k[n];o===void 0&&(o=new $o,o.layers.enable(n),o.viewport=new Zt,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new vi,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}z&&z(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let V=new Ds;V.setAnimationLoop(B),this.setAnimationLoop=function(e){z=e},this.dispose=function(){}}},Au=new nn,ju=new Ft;ju.set(-1,0,0,0,1,0,0,0,1);function Mu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,to(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Au.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ju),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Nu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?J(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):J(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Pu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fu=null;function Iu(){return Fu===null&&(Fu=new si(Pu,16,16,ne,D),Fu.name=`DFG_LUT`,Fu.minFilter=_,Fu.magFilter=_,Fu.wrapS=f,Fu.wrapT=f,Fu.generateMipmaps=!1,Fu.needsUpdate=!0),Fu}var Lu=class{constructor(e={}){let{canvas:t=Ye(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=b}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([z,R,te]),g=new Set([b,T,C,A,O,k]),_=new Uint32Array(4),v=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},S=null,w=null,E=[],j=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,P=!1,F=null,I=null,L=null,ee=null;this._outputColorSpace=ze;let ne=0,B=0,V=null,H=-1,re=null,U=new Zt,ie=new Zt,ae=null,oe=new Rn(0),W=0,se=t.width,ce=t.height,le=1,ue=null,de=null,fe=new Zt(0,0,se,ce),pe=new Zt(0,0,se,ce),me=!1,he=new di,ge=new pi,_e=!1,ve=!1,ye=new nn,be=new X,xe=new Zt,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function we(){return V===null?le:1}let G=n;function Te(e,n){return t.getContext(e,n)}let K,Ee,q,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,Be,Ve,He,Ue,We,Ke,qe,Je;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,et,!1),t.addEventListener(`webglcontextrestored`,nt,!1),t.addEventListener(`webglcontextcreationerror`,rt,!1),G===null){let t=`webgl2`;if(G=Te(t,e),G===null)throw Te(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Xe()}catch(e){throw t.removeEventListener(`webglcontextlost`,et,!1),t.removeEventListener(`webglcontextrestored`,nt,!1),t.removeEventListener(`webglcontextcreationerror`,rt,!1),$e(`WebGLRenderer: `+e.message),e}function Xe(){K=new rc(G),K.init(),Ke=new Tu(G,K),Ee=new Ls(G,K,e,Ke),q=new Cu(G,K),Ee.reversedDepthBuffer&&d&&q.buffers.depth.setReversed(!0),I=G.createFramebuffer(),L=G.createFramebuffer(),ee=G.createFramebuffer(),De=new oc(G),Oe=new ru,ke=new wu(G,K,q,Oe,Ee,Ke,De),Ae=new nc(N),je=new Os(G),qe=new Fs(G,je),Me=new ic(G,je,De,qe),Ne=new cc(G,Me,je,qe,De),He=new sc(G,Ee,ke),Re=new Rs(Oe),Pe=new nu(N,Ae,K,Ee,qe,Re),Fe=new Mu(N,Oe),Ie=new su,Le=new mu(K),Ve=new Ps(N,Ae,q,Ne,p,s),Be=new Su(N,Ne,Ee),Je=new Nu(G,De,Ee,q),Ue=new Is(G,K,De),We=new ac(G,K,De),De.programs=Pe.programs,N.capabilities=Ee,N.extensions=K,N.properties=Oe,N.renderLists=Ie,N.shadowMap=Be,N.state=q,N.info=De}m!==1009&&(M=new uc(m,t.width,t.height,o,r,i));let Qe=new ku(N,G);this.xr=Qe,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let e=K.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=K.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&(le=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){Qe.isPresenting?J(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*le,ce*le).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)$e(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){J(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(U)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),q.viewport(U.copy(fe).multiplyScalar(we()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),q.scissor(ie.copy(pe).multiplyScalar(we()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){q.setScissorTest(me=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(V!==null){let t=V.texture.format;e=h.has(t)}if(e){let e=V.texture.type,t=g.has(e),n=Ve.getClearColor(),r=Ve.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,G.clearBufferuiv(G.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,G.clearBufferiv(G.COLOR,0,v))}else r|=G.COLOR_BUFFER_BIT}t&&(r|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&G.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,et,!1),t.removeEventListener(`webglcontextrestored`,nt,!1),t.removeEventListener(`webglcontextcreationerror`,rt,!1),Ve.dispose(),Ie.dispose(),Le.dispose(),ke.dispose(),Oe.dispose(),Ae.dispose(),Ne.dispose(),Me.dispose(),qe.dispose(),Je.dispose(),Pe.dispose(),Qe.dispose(),Qe.removeEventListener(`sessionstart`,ut),Qe.removeEventListener(`sessionend`,dt),ft.stop()};function et(e){e.preventDefault(),Ze(`WebGLRenderer: Context Lost.`),P=!0}function nt(){Ze(`WebGLRenderer: Context Restored.`),P=!1;let e=De.autoReset,t=Be.enabled,n=Be.autoUpdate,r=Be.needsUpdate,i=Be.type;Xe(),De.autoReset=e,Be.enabled=t,Be.autoUpdate=n,Be.needsUpdate=r,Be.type=i}function rt(e){$e(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function it(e){let t=e.target;t.removeEventListener(`dispose`,it),at(t)}function at(e){ot(e),Oe.remove(e)}function ot(e){let t=Oe.get(e).programs;t!==void 0&&(t.forEach(function(e){Pe.releaseProgram(e)}),e.isShaderMaterial&&Pe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Se);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ct(e,t,n,r,i);q.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Me.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;qe.setup(i,r,s,n,c);let h,g=Ue;if(c!==null&&(h=je.get(c),g=We,g.setIndex(h)),i.isMesh)r.wireframe===!0?(q.setLineWidth(r.wireframeLinewidth*we()),g.setMode(G.LINES)):g.setMode(G.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),q.setLineWidth(e*we()),i.isLineSegments?g.setMode(G.LINES):i.isLineLoop?g.setMode(G.LINE_LOOP):g.setMode(G.LINE_STRIP)}else i.isPoints?g.setMode(G.POINTS):i.isSprite&&g.setMode(G.TRIANGLES);if(i.isBatchedMesh){if(K.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?je.get(c).bytesPerElement:1,o=Oe.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(G,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function st(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),_e===!0&&Re.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,yt(e,t,r),e.side=0,e.needsUpdate=!0,yt(e,t,r),e.side=2):yt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),w=Le.get(n),w.init(t),j.push(w),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),ve=this.localClippingEnabled,_e=Re.init(this.clippingPlanes,ve),_e===!0&&Re.setGlobalState(this.clippingPlanes,t),F!==null&&Be.render(w.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];st(o,n,t,e),r.add(o)}else st(i,n,t,e),r.add(i)}}),w=j.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Oe.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}K.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ct=null;function lt(e){ct&&ct(e)}function ut(){ft.stop()}function dt(){ft.start()}let ft=new Ds;ft.setAnimationLoop(lt),typeof self<`u`&&ft.setContext(self),this.setAnimationLoop=function(e){ct=e,Qe.setAnimationLoop(e),e===null?ft.stop():ft.start()},Qe.addEventListener(`sessionstart`,ut),Qe.addEventListener(`sessionend`,dt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){$e(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(P===!0)return;F!==null&&F.renderStart(e,t);let n=Qe.enabled===!0&&Qe.isPresenting===!0,r=M!==null&&(V===null||n)&&M.begin(N,V);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Qe.enabled===!0&&Qe.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(Qe.cameraAutoUpdate===!0&&Qe.updateCamera(t),t=Qe.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,V),w=Le.get(e,j.length),w.init(t),w.state.textureUnits=ke.getTextureUnits(),j.push(w),ye.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ge.setFromArrayCamera(t):he.setFromProjectionMatrix(ye,Ge,t.reversedDepth),ve=this.localClippingEnabled,_e=Re.init(this.clippingPlanes,ve),S=Ie.get(e,E.length),S.init(),E.push(S),this.info.render.frame++,Qe.enabled===!0&&Qe.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&pt(e,t,-1/0,N.sortObjects)}pt(e,t,0,N.sortObjects),S.finish(),F!==null&&F.updateLights(w.state.lightsArray),N.sortObjects===!0&&S.sort(ue,de),Ce=Qe.enabled===!1||Qe.isPresenting===!1||Qe.hasDepthSensing()===!1,Ce&&Ve.addToRenderList(S,e),this.info.autoReset===!0&&this.info.reset(),_e===!0&&Re.beginShadows();let i=w.state.shadowsArray;if(Be.render(i,e,t),_e===!0&&Re.endShadows(),(r&&M.hasRenderPass())===!1){let n=S.opaque,r=S.transmissive;if(w.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];ht(n,r,e,a)}Ce&&Ve.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];mt(S,e,n,n.viewport)}}else r.length>0&&ht(n,r,e,t),Ce&&Ve.render(e),mt(S,e,t)}V!==null&&B===0&&(ke.updateMultisampleRenderTarget(V),ke.updateRenderTargetMipmap(V)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),qe.resetDefaultState(),H=-1,re=null,j.pop(),j.length>0?(w=j[j.length-1],ke.setTextureUnits(w.state.textureUnits),_e===!0&&Re.setGlobalState(N.clippingPlanes,w.state.camera)):w=null,E.pop(),S=E.length>0?E[E.length-1]:null,F!==null&&F.renderEnd()};function pt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)w.pushLight(e),e.castShadow&&w.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&xe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ye);let i=Ne.update(e),a=e.material;a.visible&&S.push(e,i,a,n,xe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ge:he;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ne.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),xe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),xe.copy(e.boundingSphere.center)),xe.applyMatrix4(e.matrixWorld).applyMatrix4(ye)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&S.push(e,i,c,n,xe.z,s,t)}}else a.visible&&S.push(e,i,a,n,xe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)pt(i[e],t,n,r)}function mt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;w.setupLightsView(n),_e===!0&&Re.setGlobalState(N.clippingPlanes,n),r&&q.viewport(U.copy(r)),i.length>0&&gt(i,t,n),a.length>0&&gt(a,t,n),o.length>0&&gt(o,t,n),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function ht(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[r.id]===void 0){let e=K.has(`EXT_color_buffer_half_float`)||K.has(`EXT_color_buffer_float`);w.state.transmissionRenderTarget[r.id]=new $t(1,1,{generateMipmaps:!0,type:e?D:b,minFilter:y,samples:Math.max(4,Ee.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Bt.workingColorSpace})}let a=w.state.transmissionRenderTarget[r.id],o=r.viewport||U;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(oe),W=N.getClearAlpha(),W<1&&N.setClearColor(16777215,.5),N.clear(),Ce&&Ve.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),w.setupLightsView(r),_e===!0&&Re.setGlobalState(N.clippingPlanes,r),gt(e,n,r),ke.updateMultisampleRenderTarget(a),ke.updateRenderTargetMipmap(a),K.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_t(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ke.updateMultisampleRenderTarget(a),ke.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(oe,W),d!==void 0&&(r.viewport=d),N.toneMapping=u}function gt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_t(o,t,n,s,l,c)}}function _t(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function vt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function yt(e,t,n){t.isScene!==!0&&(t=Se);let r=Oe.get(e),i=w.state.lights,a=w.state.shadowsArray,o=i.state.version,s=Pe.getParameters(e,i.state,a,t,n,w.state.lightProbeGridArray),c=Pe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ae.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,it),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return St(e,s),d}else s.uniforms=Pe.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,N),d=Pe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Re.uniform),St(e,s),r.needsLights=Tt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=vt(w.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function bt(e,t,n,r,i){let a=Oe.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=yt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function xt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=yl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function St(e,t){let n=Oe.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ct(e,t,n,r,i){t.isScene!==!0&&(t=Se),ke.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=V===null?N.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Bt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ae.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Oe.get(r),y=w.state.lights;if(_e===!0&&(ve===!0||e!==re)){let t=e===re&&r.id===H;Re.setState(r,e,t)}let b=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Re.numPlanes||v.numIntersection!==Re.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===vt(w.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||S===!0)&&(C=S===!0?bt(r,t,i,s,h):yt(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,C,v));let T=!1,E=!1,D=!1,O=C.getUniforms(),k=v.uniforms;if(q.useProgram(C.program)&&(T=!0,E=!0,D=!0),r.id!==H&&(H=r.id,E=!0),T||re!==e){q.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(G,`projectionMatrix`,e.projectionMatrix),O.setValue(G,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(G,be.setFromMatrixPosition(e.matrixWorld)),Ee.logarithmicDepthBuffer&&O.setValue(G,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(G,`isOrthographic`,e.isOrthographicCamera===!0),re!==e&&(re=e,E=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(G,`sunShadowMap`,y.state.sunShadowMap,ke),y.state.directionalShadowMap.length>0&&O.setValue(G,`directionalShadowMap`,y.state.directionalShadowMap,ke),y.state.spotShadowMap.length>0&&O.setValue(G,`spotShadowMap`,y.state.spotShadowMap,ke),y.state.pointShadowMap.length>0&&O.setValue(G,`pointShadowMap`,y.state.pointShadowMap,ke)),i.isSkinnedMesh){O.setOptional(G,i,`bindMatrix`),O.setOptional(G,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(G,`boneTexture`,e.boneTexture,ke))}i.isBatchedMesh&&(O.setOptional(G,i,`batchingTexture`),O.setValue(G,`batchingTexture`,i._matricesTexture,ke),O.setOptional(G,i,`batchingIdTexture`),O.setValue(G,`batchingIdTexture`,i._indirectTexture,ke),O.setOptional(G,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(G,`batchingColorTexture`,i._colorsTexture,ke));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&He.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(G,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=Iu()),E){if(O.setValue(G,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&wt(k,D),a&&r.fog===!0&&Fe.refreshFogUniforms(k,a),Fe.refreshMaterialUniforms(k,r,le,ce,w.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=x,t=0;for(let n of w.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}yl.upload(G,xt(v),k,ke)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(yl.upload(G,xt(v),k,ke),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(G,`center`,i.center),O.setValue(G,`modelViewMatrix`,i.modelViewMatrix),O.setValue(G,`normalMatrix`,i.normalMatrix),O.setValue(G,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Je.update(n,C),Je.bind(n,C)}}return C}function wt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Tt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(e,t,n){let r=Oe.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Oe.get(e.texture).__webglTexture=t,Oe.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Oe.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){V=e,ne=t,B=n;let r=null,i=!1,a=!1;if(e){let o=Oe.get(e);if(o.__useDefaultFramebuffer!==void 0){q.bindFramebuffer(G.FRAMEBUFFER,o.__webglFramebuffer),U.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,q.viewport(U),q.scissor(ie),q.setScissorTest(ae),H=-1;return}if(o.__webglFramebuffer===void 0)ke.setupRenderTarget(e);else if(o.__hasExternalTextures)ke.rebindTextures(e,Oe.get(e.texture).__webglTexture,Oe.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Oe.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ke.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Oe.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ke.useMultisampledRTT(e)===!1?Oe.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,U.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else U.copy(fe).multiplyScalar(le).floor(),ie.copy(pe).multiplyScalar(le).floor(),ae=me;if(n!==0&&(r=I),q.bindFramebuffer(G.FRAMEBUFFER,r)&&q.drawBuffers(e,r),q.viewport(U),q.scissor(ie),q.setScissorTest(ae),i){let r=Oe.get(e.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Oe.get(e.textures[t]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Oe.get(e.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,t.__webglTexture,n)}H=-1};function Et(e){let t=Oe.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ee.textureFormatReadable(e.format),t.__typeReadable=Ee.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){$e(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Oe.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){q.bindFramebuffer(G.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+s);let u=Et(o);if(u.__formatReadable===!1){$e(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){$e(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&G.readPixels(t,n,r,i,Ke.convert(c),Ke.convert(l),a)}finally{let e=V===null?null:Oe.get(V).__webglFramebuffer;q.bindFramebuffer(G.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Oe.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){q.bindFramebuffer(G.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+s);let d=Et(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,f),G.bufferData(G.PIXEL_PACK_BUFFER,a.byteLength,G.STREAM_READ),G.readPixels(t,n,r,i,Ke.convert(l),Ke.convert(u),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let p=V===null?null:Oe.get(V).__webglFramebuffer;q.bindFramebuffer(G.FRAMEBUFFER,p);let m=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await tt(G,m,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,f),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,a),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(f),G.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ke.setTexture2D(e,0),G.copyTexSubImage2D(G.TEXTURE_2D,n,0,0,o,s,i,a),q.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ke.convert(t.format),_=Ke.convert(t.type),v;t.isData3DTexture?(ke.setTexture3D(t,0),v=G.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ke.setTexture2DArray(t,0),v=G.TEXTURE_2D_ARRAY):(ke.setTexture2D(t,0),v=G.TEXTURE_2D),q.activeTexture(G.TEXTURE0),q.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,t.flipY),q.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),q.pixelStorei(G.UNPACK_ALIGNMENT,t.unpackAlignment);let y=q.getParameter(G.UNPACK_ROW_LENGTH),b=q.getParameter(G.UNPACK_IMAGE_HEIGHT),x=q.getParameter(G.UNPACK_SKIP_PIXELS),S=q.getParameter(G.UNPACK_SKIP_ROWS),C=q.getParameter(G.UNPACK_SKIP_IMAGES);q.pixelStorei(G.UNPACK_ROW_LENGTH,h.width),q.pixelStorei(G.UNPACK_IMAGE_HEIGHT,h.height),q.pixelStorei(G.UNPACK_SKIP_PIXELS,l),q.pixelStorei(G.UNPACK_SKIP_ROWS,u),q.pixelStorei(G.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Oe.get(e),r=Oe.get(t),h=Oe.get(n.__renderTarget),g=Oe.get(r.__renderTarget);q.bindFramebuffer(G.READ_FRAMEBUFFER,h.__webglFramebuffer),q.bindFramebuffer(G.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Oe.get(e).__webglTexture,i,d+n),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Oe.get(t).__webglTexture,a,m+n)),G.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,G.DEPTH_BUFFER_BIT,G.NEAREST);q.bindFramebuffer(G.READ_FRAMEBUFFER,null),q.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Oe.has(e)){let n=Oe.get(e),r=Oe.get(t);q.bindFramebuffer(G.READ_FRAMEBUFFER,L),q.bindFramebuffer(G.DRAW_FRAMEBUFFER,ee);for(let e=0;e<c;e++)w?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,n.__webglTexture,i),T?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,r.__webglTexture,a),i===0?T?G.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):G.copyTexSubImage2D(v,a,f,p,l,u,o,s):G.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,G.COLOR_BUFFER_BIT,G.NEAREST);q.bindFramebuffer(G.READ_FRAMEBUFFER,null),q.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?G.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?G.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):G.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):G.texSubImage2D(G.TEXTURE_2D,a,f,p,o,s,g,_,h);q.pixelStorei(G.UNPACK_ROW_LENGTH,y),q.pixelStorei(G.UNPACK_IMAGE_HEIGHT,b),q.pixelStorei(G.UNPACK_SKIP_PIXELS,x),q.pixelStorei(G.UNPACK_SKIP_ROWS,S),q.pixelStorei(G.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&G.generateMipmap(v),q.unbindTexture()},this.initRenderTarget=function(e){Oe.get(e).__webglFramebuffer===void 0&&ke.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ke.setTextureCube(e,0):e.isData3DTexture?ke.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ke.setTexture2DArray(e,0):ke.setTexture2D(e,0),q.unbindTexture()},this.resetState=function(){ne=0,B=0,V=null,q.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ge}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Bt._getUnpackColorSpace()}},Ru=40,zu=450,Bu=`rect, polygon, polyline, circle, ellipse, path, line, text, image`,Vu=`defs, clipPath, mask, pattern, symbol, marker`;function Hu(e){let t=e.match(/rgba?\(([^)]+)\)/);if(!t)return null;let[n,r,i,a=`1`]=t[1].split(/[\s,/]+/).filter(Boolean),o=Number(a);return o>.01?{color:new Rn(`rgb(${n}, ${r}, ${i})`),alpha:o}:null}function Uu(e){let t=e.match(/url\("?#([^")]+)"?\)/)?.[1],n=t?document.getElementById(t):null;if(!(n instanceof SVGPatternElement))return null;let r=n.querySelector(`rect`),i=r&&Hu(getComputedStyle(r).fill);return i&&{...i,href:n.querySelector(`image`)?.getAttribute(`href`)??null}}function Wu(e){let t=1;for(let n=e;n&&n!==document.body;n=n.parentElement)t*=Number(getComputedStyle(n).opacity||1);return t}function Gu(e){let t=e.getScreenCTM();if(!t)return null;let n=(e,n)=>{let r=new DOMPoint(e,n).matrixTransform(t);return[r.x,r.y]},r=t=>Number(e.getAttribute(t)??0);if(e instanceof SVGRectElement){let t=e.x.baseVal.value,r=e.y.baseVal.value,i=e.width.baseVal.value,a=e.height.baseVal.value;return i>0&&a>0?{points:[n(t,r),n(t+i,r),n(t+i,r+a),n(t,r+a)],closed:!0}:null}if(e instanceof SVGCircleElement||e instanceof SVGEllipseElement){let t=r(`cx`),i=r(`cy`),a=e instanceof SVGCircleElement?e.r.baseVal.value:e.rx.baseVal.value,o=e instanceof SVGCircleElement?a:e.ry.baseVal.value;return a>0&&o>0?{points:Array.from({length:28},(e,r)=>n(t+a*Math.cos(r/28*Math.PI*2),i+o*Math.sin(r/28*Math.PI*2))),closed:!0}:null}if(e instanceof SVGPolygonElement||e instanceof SVGPolylineElement){let t=Array.from(e.points,e=>n(e.x,e.y));return t.length>1?{points:t,closed:e instanceof SVGPolygonElement}:null}if(e instanceof SVGLineElement)return{points:[n(r(`x1`),r(`y1`)),n(r(`x2`),r(`y2`))],closed:!1};if(e instanceof SVGPathElement){let r=e.getTotalLength();if(!r)return null;let i=Math.min(64,Math.max(8,Math.round(r*Math.hypot(t.a,t.b)/6))),a=Array.from({length:i+1},(t,a)=>{let o=e.getPointAtLength(r*a/i);return n(o.x,o.y)}),o=/z\s*$/i.test(e.getAttribute(`d`)??``);return{points:o?a.slice(0,-1):a,closed:o}}return null}var Ku=.2;function qu(e,t){if(e.length!==4)return[...e];let n=(e,t)=>{let n=Math.hypot(t[0]-e[0],t[1]-e[1])||1;return[(t[0]-e[0])/n,(t[1]-e[1])/n]};return e.map((r,i)=>{let a=n(r,e[(i+1)%4]),o=n(r,e[(i+3)%4]);return[r[0]+(a[0]+o[0])*t,r[1]+(a[1]+o[1])*t]})}var Ju=e=>({left:Math.min(...e.map(e=>e[0])),right:Math.max(...e.map(e=>e[0])),top:Math.min(...e.map(e=>e[1])),bottom:Math.max(...e.map(e=>e[1]))}),Yu=(e,t)=>Math.min(e.right,t.right)-Math.max(e.left,t.left)>1&&Math.min(e.bottom,t.bottom)-Math.max(e.top,t.top)>1,Xu=new Map;function Zu(e){let t=Xu.get(e);return t||(t=document.createElement(`style`),t.dataset.skin3d=`eraser`,t.textContent=`main.skin3d-on :is(${e}) svg *:not(.theater-keys *) { fill: none !important; stroke: none !important; }
main.skin3d-on [data-skin3d-hit='fill'] { pointer-events: visibleFill !important; }
main.skin3d-on [data-skin3d-hit='stroke'] { pointer-events: visibleStroke !important; }
main.skin3d-on [data-skin3d-hit='both'] { pointer-events: visible !important; }`,document.head.append(t),Xu.set(e,t)),t}function Qu(e,t){let n=t.fill!==`none`,r=t.stroke!==`none`,i=t.pointerEvents.toLowerCase(),a=i===`auto`||i===`visiblepainted`?n&&r?`both`:n?`fill`:r?`stroke`:null:null;e.getAttribute(`data-skin3d-hit`)!==a&&(a?e.setAttribute(`data-skin3d-hit`,a):e.removeAttribute(`data-skin3d-hit`))}function $u(e,t=`.stage, .tangram-kit-host, .choices`){let n=document.createElement(`canvas`);n.className=`skin3d`,n.setAttribute(`aria-hidden`,`true`),e.append(n),e.classList.add(`skin3d-on`);let r;try{r=new Lu({canvas:n,antialias:!0,alpha:!0})}catch(t){return console.error(t),n.remove(),e.classList.remove(`skin3d-on`),()=>{}}let i=Zu(t);r.setPixelRatio(Math.min(devicePixelRatio,2)),r.shadowMap.enabled=!0,r.shadowMap.type=1;let a=new Vn,o=new $o(Ru,1,1,1e4);o.up.set(0,0,-1),a.add(new Vo(`#ffffff`,`#e8e2d8`,1.7));let s=new is(`#ffffff`,1.5);s.castShadow=!0,s.shadow.mapSize.set(2048,2048),s.shadow.radius=4,s.shadow.bias=-8e-4,s.shadow.normalBias=.6,a.add(s,s.target);let c=new Z(new Ga(1,1).rotateX(-Math.PI/2),new Xa({opacity:.16,depthWrite:!1}));c.receiveShadow=!0,a.add(c);let l=new jn;a.add(l);let u=new Map;function d(e,t,n){let r=`${e}|${t.getHexString()}|${n.toFixed(2)}`,i=u.get(r);if(!i){let a={color:t,transparent:n<.99,opacity:n,depthWrite:n>=.99};i=e===`clay`?new co({...a,roughness:.85,metalness:0,sheen:.4,sheenRoughness:.8,sheenColor:new Rn(`#ffffff`)}):e===`solid`?new so({...a,roughness:.62,metalness:0}):new qr({...a,side:2}),u.set(r,i)}return i}let f=new Set,p=new Map,m=1,h=1,g={left:0,top:0};function _(){let t=e.getBoundingClientRect();g={left:t.left,top:t.top};let n=Math.max(1,Math.round(t.width)),i=Math.max(1,Math.round(t.height));if(n===m&&i===h)return!1;m=n,h=i,r.setSize(n,i,!1);let a=i/2/Math.tan(jt.degToRad(Ru/2));o.aspect=n/i,o.position.set(n/2,a,i/2),o.lookAt(n/2,0,i/2),o.near=a/10,o.far=a*2,o.updateProjectionMatrix(),c.scale.set(n*1.5,1,i*1.5),c.position.set(n/2,0,i/2);let l=Math.max(n,i);s.position.set(n/2-l*.35,l*1.2,i/2-l*.5),s.target.position.set(n/2,0,i/2),Object.assign(s.shadow.camera,{left:-l,right:l,top:l,bottom:-l,near:l*.2,far:l*3}),s.shadow.camera.updateProjectionMatrix();for(let e of p.values())v(e);return p.clear(),!0}function v(e){e.objects.forEach(e=>{e.removeFromParent();let t=e;t.geometry?.dispose();let n=t.material?.map;n&&f.has(n)&&(n.dispose(),f.delete(n),t.material.dispose())})}let y=([e,t])=>[e-g.left,t-g.top];function b(e,t,n,r,i=!1){let a=Ju(e),o=Math.min(a.right-a.left,a.bottom-a.top),s=n>=2&&o>8?i?Math.min(n*.45,o*.12,7):Math.min(1.2,n*.3,o*.08):0,c=i?s:0,l=(a.left+a.right)/2,u=(a.top+a.bottom)/2,d=e=>{let t=e[0]-l,n=e[1]-u,r=Math.hypot(t,n)||1;return[e[0]-t/r*c,e[1]-n/r*c]},f=new za(new ta(e.map(e=>{let[t,n]=y(d(e));return new Y(t,-n)})),{depth:Math.max(.2,n-s*2),bevelEnabled:s>0,bevelThickness:s,bevelSize:s,bevelSegments:i?5:2,curveSegments:6});f.rotateX(-Math.PI/2).translate(0,t+s,0);let p=new Z(f,r);return p.castShadow=n>=1.5&&r.opacity>.5,p.receiveShadow=!0,p}function x(e,t,n,r,i){let a=e.map(y),o=[],s=t?a.length:a.length-1;for(let e=0;e<s;e++){let[t,i]=a[e],[s,c]=a[(e+1)%a.length],l=Math.hypot(s-t,c-i);if(l<.01)continue;let u=(s-t)/l,d=(c-i)/l,f=-d*r,p=u*r,m=[t-u*r,i-d*r],h=[s+u*r,c+d*r],g=[[m[0]+f,m[1]+p],[h[0]+f,h[1]+p],[h[0]-f,h[1]-p],[m[0]-f,m[1]-p]];[0,1,2,0,2,3].forEach(e=>o.push(g[e][0],n,g[e][1]))}return o.length?new Z(new Fr().setAttribute(`position`,new Cr(o,3)),i):null}function S(e,t){let n=e.getBoundingClientRect(),r=getComputedStyle(e),i=Hu(r.fill);if(!i||!n.width||!n.height||!e.textContent?.trim())return null;let a=document.createElement(`canvas`);a.width=Math.ceil((n.width+8)*2),a.height=Math.ceil((n.height+8)*2);let o=a.getContext(`2d`),s=e.getScreenCTM(),c=parseFloat(r.fontSize)*(s?Math.hypot(s.a,s.b):1);o.scale(2,2),o.fillStyle=`#${i.color.getHexString()}`,o.globalAlpha=i.alpha,o.font=`${r.fontWeight} ${c}px ${r.fontFamily}`,o.textAlign=`center`,o.textBaseline=`middle`,o.fillText(e.textContent.trim(),n.width/2+4,n.height/2+4);let l=new hi(a);l.colorSpace=ze,f.add(l);let u=new Z(new Ga(n.width+8,n.height+8).rotateX(-Math.PI/2),new qr({map:l,transparent:!0,depthWrite:!1})),[d,p]=y([n.left+n.width/2,n.top+n.height/2]);return u.position.set(d,t,p),u.renderOrder=5,u}let C=new Map;function w(e,t,n,r){let i=C.get(t);i||(i=new zo().load(t,M),i.colorSpace=ze,C.set(t,i));let a=e.flatMap(e=>{let[t,r]=y(e);return[t,n,r]}),o=new Fr().setAttribute(`position`,new Cr(a,3)).setAttribute(`uv`,new Cr([0,1,1,1,1,0,0,0],2)).setIndex([0,1,2,0,2,3]),s=`art|${t}|${r.toFixed(2)}`,c=u.get(s);c||(c=new qr({map:i,transparent:!0,opacity:r,depthWrite:!1,side:2}),u.set(s,c));let l=new Z(o,c);return l.renderOrder=4,l}function T(){_(),i.disabled=!0;try{E()}finally{i.disabled=!1}}function E(){let r=[...e.querySelectorAll(t)].flatMap(e=>[...e.querySelectorAll(`svg`)]).filter(e=>!e.parentElement?.closest(`svg`)),i=[],a=new Set,o=new Set,s=new Set,c=document.activeElement,l=c instanceof SVGElement&&c.matches(`:focus-visible`)?c:null;for(let e of r)if(e.getClientRects().length)for(let t of e.querySelectorAll(Bu)){if(t.closest(Vu)||!t.getClientRects().length)continue;let e=getComputedStyle(t);if(e.display===`none`||e.visibility===`hidden`)continue;Qu(t,e);let n=Wu(t);if(n<.02)continue;if(t instanceof SVGTextElement){let r=t.getBoundingClientRect(),o={left:r.left,right:r.right,top:r.top,bottom:r.bottom},s=Math.max(0,...i.filter(e=>Yu(e.area,o)).map(e=>e.top))+.3,c=`t|${t.textContent}|${Math.round(r.left)},${Math.round(r.top)},${Math.round(r.width)}|${e.fill}|${s.toFixed(1)}|${n.toFixed(2)}`;a.add(t),D(t,c,()=>[S(t,s)]);continue}if(t instanceof SVGImageElement){let e=t.getScreenCTM(),r=t.href.baseVal;if(!e||!r)continue;let o=t.x.baseVal.value,c=t.y.baseVal.value,l=t.width.baseVal.value,u=t.height.baseVal.value;if(l<=0||u<=0)continue;let d=[[o,c],[o+l,c],[o+l,c+u],[o,c+u]].map(([t,n])=>{let r=new DOMPoint(t,n).matrixTransform(e);return[r.x,r.y]}),f=Ju(d),p=Math.max(0,...i.filter(e=>Yu(e.area,f)).map(e=>e.top))+.2;i.push({area:f,top:p+.1});let m=`i|${r}|${d.map(e=>`${e[0].toFixed(1)},${e[1].toFixed(1)}`).join(` `)}|${p.toFixed(2)}|${n.toFixed(2)}`;a.add(t),s.add(t),D(t,m,()=>[w(d,r,p,n)]);continue}let r=Gu(t);if(!r)continue;let c=r.closed?Uu(e.fill):null,u=t instanceof SVGRectElement?c?.href??null:null,f=Ju(r.points),p=r.closed?Hu(e.fill)??c:null,m=Hu(e.stroke),h=t.getScreenCTM(),g=e.vectorEffect===`non-scaling-stroke`||!h?1:Math.hypot(h.a,h.b),_=m?parseFloat(e.strokeWidth)*g:0,v=parseFloat(e.getPropertyValue(`--depth`)),y=e.getPropertyValue(`--clay`).trim()===`1`,C=p?Number.isFinite(v)?v:p.alpha*n<.99?1:3:0,T=Math.max(0,...i.filter(e=>Yu(e.area,f)).map(e=>e.top)),E=l&&(t===l||l.contains(t)),O=T+C;i.push({area:f,top:O+(_>=.6?.2:0)});let k=[r.points.map(e=>`${e[0].toFixed(1)},${e[1].toFixed(1)}`).join(` `),e.fill,e.stroke,_.toFixed(2),C,T.toFixed(2),n.toFixed(2),E,y].join(`|`);a.add(t),u&&o.add(t),D(t,k,()=>{let e=[],t=u?qu(r.points,Math.min(f.right-f.left,f.bottom-f.top)*Ku):r.points;return p&&t.length>2&&e.push(y?b(t,T,C,d(`clay`,p.color,p.alpha*n),!0):b(t,T,C,d(`solid`,p.color,p.alpha*n))),u&&e.push(w(r.points,u,O+.1,n)),m&&_>=.6&&!(u&&m.alpha<.7)&&e.push(x(r.points,r.closed,O+.15,Math.max(.5,_/2),d(`flat`,m.color,m.alpha*n))),E&&e.push(x(r.points,r.closed,O+.4,1.5,d(`flat`,new Rn(`#e08a00`),1))),e})}for(let[e,t]of p)a.has(e)||(v(t),p.delete(e));let u=String(p.size);n.dataset.shapes!==u&&(n.dataset.shapes=u);let f=String(o.size);n.dataset.art!==f&&(n.dataset.art=f);let m=String(s.size);n.dataset.images!==m&&(n.dataset.images=m)}function D(e,t,n){let r=p.get(e);if(r?.sig===t)return;r&&v(r);let i=n().filter(e=>!!e);i.forEach(e=>l.add(e)),p.set(e,{sig:t,objects:i})}let O=0,k=0,A=()=>e.getAnimations({subtree:!0}).some(e=>{let n=e.effect?.target;return e.playState===`running`&&n instanceof SVGElement&&!!n.closest(t)});function j(){k=0,T(),r.render(a,o);let e=A();n.dataset.moving!==String(e)&&(n.dataset.moving=String(e)),(performance.now()<O||e)&&(k=requestAnimationFrame(j))}let M=()=>{O=performance.now()+zu,k||=requestAnimationFrame(j)},N=new MutationObserver(e=>{e.some(e=>e.target!==n)&&M()});N.observe(e,{subtree:!0,childList:!0,attributes:!0,characterData:!0});let P=new ResizeObserver(M);P.observe(e);let F=[`pointerdown`,`pointermove`,`pointerup`,`keydown`,`focusin`,`focusout`,`transitionrun`,`transitionend`,`scroll`];return F.forEach(t=>e.addEventListener(t,M,!0)),window.addEventListener(`resize`,M),document.fonts?.ready.then(M,()=>{}),M(),()=>{cancelAnimationFrame(k),N.disconnect(),P.disconnect(),F.forEach(t=>e.removeEventListener(t,M,!0)),window.removeEventListener(`resize`,M);for(let e of p.values())v(e);p.clear(),f.forEach(e=>e.dispose()),C.forEach(e=>e.dispose()),u.forEach(e=>e.dispose()),c.geometry.dispose(),c.material.dispose(),r.dispose(),r.forceContextLoss(),n.remove(),e.classList.remove(`skin3d-on`)}}var ed={width:20,height:6},td=[{length:1,name:`흰`,color:`#f4f1ea`},{length:2,name:`빨간`,color:`#e0533d`},{length:3,name:`연두`,color:`#9ccc65`},{length:4,name:`보라`,color:`#9c6ade`},{length:5,name:`노란`,color:`#f2c230`},{length:6,name:`초록`,color:`#2e8b57`},{length:7,name:`검은`,color:`#3a3a3a`},{length:8,name:`갈색`,color:`#8d5a3b`},{length:9,name:`파란`,color:`#3f7fd0`},{length:10,name:`주황`,color:`#f08a24`}],nd=e=>td[e-1],rd=e=>Array.from({length:e},(e,t)=>[t,0]),id=e=>Array.from({length:e},(e,t)=>[0,t]),ad={width:8,height:10},od=(e,t=ed)=>Array.from({length:t.height},(t,n)=>e.reduce((e,t)=>e+t.cells.filter(([,e])=>t.y+e===n).length,0)),sd=`rod-art-defs`,cd=(e,t)=>`./models/rods/rod-${e}${t?`-up`:``}.png`;function ld(){if(document.getElementById(sd))return;let e=td.flatMap(({length:e,color:t})=>[!1,!0].map(n=>`<pattern id="rod-art-${e}${n?`-up`:``}" patternContentUnits="objectBoundingBox" width="1" height="1"><rect width="1" height="1" fill="${t}"/><image href="${cd(e,n)}" width="1" height="1" preserveAspectRatio="none"/></pattern>`)).join(``),t=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);t.id=sd,t.setAttribute(`aria-hidden`,`true`),t.setAttribute(`width`,`0`),t.setAttribute(`height`,`0`),t.style.cssText=`position:absolute;width:0;height:0;overflow:hidden`,t.innerHTML=`<defs>${e}</defs>`,document.body.append(t)}function ud(e,t=!1){return ld(),`url(#rod-art-${e}${t?`-up`:``})`}var dd=`http://www.w3.org/2000/svg`,fd=6,pd=1/3,md=.5,hd=[`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Enter`,` `,`r`,`R`,`f`,`F`,`Delete`,`Backspace`,`Escape`],gd=(e,t={})=>{let n=document.createElementNS(dd,e);for(let[e,r]of Object.entries(t))n.setAttribute(e,String(r));return n};function _d(e,t,n,r={}){let i=r.tray?.cols??fd,a=t.width/i,o=t.height+md,s=r.tray?.scale??pd,c=r.tray?.rowHeight??a,l=gd(`svg`,{class:`pento-svg`,role:`group`,"aria-label":r.label??`펜토미노 판과 조각 상자`}),u=gd(`g`,{class:`pento-grid`});for(let e=0;e<t.height;e++)for(let n=0;n<t.width;n++)u.append(gd(`rect`,{x:n,y:e,width:1,height:1,class:`pento-cell`}));let d=gd(`rect`,{x:0,y:o-.15,width:t.width,rx:.3,class:`pento-tray`}),f=e=>{let n=Math.max(r.tray?.minRows??0,Math.ceil(e/i));d.setAttribute(`height`,String(n*c+.3)),l.setAttribute(`viewBox`,`-0.25 -0.25 ${t.width+.5} ${o+n*c+.5}`)};f(2*i);let p=gd(`g`,{class:`pento-shadow`}),m=gd(`g`),h=gd(`g`,{class:`pento-ghost`,visibility:`hidden`});l.append(d,u,p,h,m),e.append(l);let g=new Map,_=[],v=e=>{if(e.at)return{x:e.at.x,y:e.at.y,scale:1};let t=_.indexOf(e);return{x:t%i*a+.1,y:o+Math.floor(t/i)*c+.1,scale:s}},y=(e,t)=>new DOMPoint(e,t).matrixTransform(l.getScreenCTM().inverse()),b=(e,t)=>{let n=new DOMPoint(e,t).matrixTransform(l.getScreenCTM());return{x:n.x,y:n.y}};function x(e,r){let i=null;e.addEventListener(`pointerdown`,t=>{if(i||t.button!==0)return;let n=_.find(e=>e.id===r),a=v(n),o=y(t.clientX,t.clientY);i={pointerId:t.pointerId,local:new DOMPoint((o.x-a.x)/a.scale,(o.y-a.y)/a.scale),start:o,moved:!1},m.append(e),e.setPointerCapture(t.pointerId),h.replaceChildren(...n.cells.map(([e,t])=>gd(`rect`,{x:e,y:t,width:1,height:1})))}),e.addEventListener(`pointermove`,n=>{if(!i||n.pointerId!==i.pointerId)return;let r=y(n.clientX,n.clientY);if(!i.moved&&Math.hypot(r.x-i.start.x,r.y-i.start.y)<.2)return;i.moved=!0,e.classList.add(`dragging`),e.setAttribute(`transform`,`translate(${r.x-i.local.x} ${r.y-i.local.y})`);let a=Math.round(r.x-i.local.x),o=Math.round(r.y-i.local.y);h.setAttribute(`visibility`,r.y<t.height?`visible`:`hidden`),h.setAttribute(`transform`,`translate(${a} ${o})`),h.dataset.at=`${a},${o}`});let a=a=>{if(!i||a.pointerId!==i.pointerId)return;let{moved:o,local:s}=i;if(i=null,e.classList.remove(`dragging`),h.setAttribute(`visibility`,`hidden`),!o||a.type!==`pointerup`){n.select(r);return}let c=y(a.clientX,a.clientY);n.drop(r,c.y<t.height?{x:Math.round(c.x-s.x),y:Math.round(c.y-s.y)}:null)};e.addEventListener(`pointerup`,a),e.addEventListener(`pointercancel`,a),e.addEventListener(`lostpointercapture`,a),e.addEventListener(`keydown`,e=>{hd.includes(e.key)&&(e.preventDefault(),n.key(r,e.key))})}return{render(e,t){_=e,f(e.length);for(let[t,n]of g)e.some(e=>e.id===t)||(n.remove(),g.delete(t));for(let n of e){let e=g.get(n.id);e||(e=gd(`g`,{class:`piece`,tabindex:0,role:`button`,"data-id":n.id}),x(e,n.id),g.set(n.id,e),m.append(e));let{x:r,y:i,scale:a}=v(n);e.setAttribute(`transform`,`translate(${r} ${i}) scale(${a})`),e.replaceChildren(...n.cells.map(([e,t],r)=>gd(`rect`,{x:e+.04,y:t+.04,width:.92,height:.92,rx:.12,fill:n.colors?.[r]??n.color})));for(let t of n.seams??[]){let[r,i]=n.cells[t-1],[a,o]=n.cells[t];e.append(gd(`circle`,{cx:(r+a)/2+.5,cy:(i+o)/2+.5,r:.2,class:`seam`}))}let o=Math.max(...n.cells.map(([e])=>e))+1,s=Math.max(...n.cells.map(([,e])=>e))+1;Object.assign(e.dataset,{at:n.at?`${n.at.x},${n.at.y}`:`tray`,size:`${o}x${s}`}),e.setAttribute(`aria-pressed`,String(n.id===t)),e.setAttribute(`aria-label`,`${n.name??`${n.id}번 조각`}, ${n.at?`판 위 ${n.at.x+1}열 ${n.at.y+1}줄`:`상자`}`)}let n=t===null?void 0:g.get(t);if(n&&m.lastChild!==n){let e=document.activeElement===n;m.append(n),e&&n.focus()}},setShadow(e){p.replaceChildren(...(e??[]).map(([e,t])=>gd(`rect`,{x:e,y:t,width:1,height:1})))},cellPoint:(e,t)=>b(e+.5,t+.5),piecePoint(e){let t=_.find(t=>t.id===e),n=v(t),[r,i]=t.cells[0];return b(n.x+(r+.5)*n.scale,n.y+(i+.5)*n.scale)},dropPoint(e,t,n){let[r,i]=_.find(t=>t.id===e).cells[0];return b(t+r+.5,n+i+.5)}}}function vd(e,t,n){e.innerHTML=`
    <main class="kit-play lab pento rods">
      <nav class="side" aria-label="연구실">
        <div class="head">
          <button class="back" type="button" aria-label="교구 목록">${s(`prev`)}</button>
          <div class="title"><h1></h1><p class="label where"></p></div>
        </div>
      </nav>
      <div class="stage">
        <div class="pento-host"></div>
        <ol class="rod-rows" aria-label="줄마다 이어 놓은 길이">${`<li></li>`.repeat(n)}</ol>
      </div>
      <aside class="mission" aria-label="연구실">
        <div class="brief">
          <p class="task">막대를 끌어 줄에 이어 놓아 봐요.</p>
          <p class="cubes" role="status"></p>
        </div>
        <div class="answer">
          <div class="tools rods-tools">
            <button class="act rotate" type="button">${s(`turnRight`)}돌리기</button>
            <button class="act tray" type="button">상자로</button>
            <button class="act reset" type="button">${s(`reset`)}처음부터</button>
          </div>
          <p class="story" role="status"></p>
        </div>
      </aside>
    </main>`;let r=t=>e.querySelector(t),i=r(`.cubes`),a=r(`.story`),o=r(`.tray`),c=r(`.rotate`),l=[...e.querySelectorAll(`.rod-rows li`)];return r(`h1`).textContent=`${t.name} 연구실`,r(`.where`).textContent=`${t.no}호`,{host:r(`.pento-host`),back:r(`.back`),tray:o,rotate:c,reset:r(`.reset`),update({lengths:e,placed:t,note:n,selected:r}){l.forEach((t,n)=>{let r=`${n+1}줄 ${e[n]?`${e[n]}칸`:`—`}`;t.textContent!==r&&(t.textContent=r)}),i.textContent=t===null?``:`놓은 막대 ${t}개`,a.textContent=n,[o,c].forEach(e=>e.setAttribute(`aria-disabled`,String(r===null)))}}}function yd(e){let t=Math.min(...e.map(([e])=>e)),n=Math.min(...e.map(([,e])=>e));return e.map(([e,r])=>[e-t,r-n]).sort((e,t)=>e[1]-t[1]||e[0]-t[0])}var bd=e=>yd(e.map(([e,t])=>[-t,e])),xd=e=>e.cells.map(([t,n])=>`${e.x+t},${e.y+n}`);function Sd(e,t,n){let r=new Set(t.filter(e=>e.id!==n.id).flatMap(xd));return n.cells.every(([t,i])=>{let a=n.x+t,o=n.y+i;return a>=0&&o>=0&&a<e.width&&o<e.height&&!r.has(`${a},${o}`)})}var Cd={tray:{cols:3,scale:.6,rowHeight:1,minRows:4},label:`길이막대 판과 막대 상자`},wd={tray:{cols:7,scale:.45,rowHeight:4.7,minRows:1},label:`길이막대 계단 판과 막대 상자`},Td=[1,2,3,4,5,6,7,8,9,10].map(e=>({parts:[e]})),Ed=e=>e.reduce((e,t)=>e+t,0);function Dd(e,t,n=Td,r=!1){let i=(e,t=r)=>t?id(e):rd(e),a=(e,t,n=null,a=r)=>{let o=t.flatMap(e=>Array.from({length:e},()=>nd(e).color)),s=t.slice(0,-1).map((e,n)=>Ed(t.slice(0,n+1))),c=t.length>1?`쿵쿵이가 붙인 막대(${t.map(e=>nd(e).name).join(`+`)})`:`길이 ${t[0]} ${nd(t[0]).name} 막대`;return{id:e,parts:t,cells:i(Ed(t),a),color:o[0],colors:o,seams:s,name:c,at:n}},o=()=>n.map((e,t)=>a(t+1,e.parts,e.at??null)),s=o(),c=null,l=``,u=()=>s.flatMap(e=>e.at?[{id:e.id,cells:e.cells,...e.at,parts:e.parts}]:[]),d=e=>s.find(t=>t.id===e),f=(e,t,n=d(e).cells)=>{s=s.map(r=>r.id===e?{...r,at:t,cells:n}:r)};function p(n,r,i,a=`여기에는 놓을 수 없어요.`){Sd(e,u(),{id:n,cells:d(n).cells,x:r,y:i})?(f(n,{x:r,y:i}),l=``):l=a,t()}function m(e){f(e,null,i(Ed(d(e).parts))),l=``,t()}function h(n){let r=d(n);if(!r.at)l=`판에 놓은 막대를 돌려요.`;else{let t=r.cells.some(([e])=>e!==0)?bd(r.cells):rd(r.cells.length);Sd(e,u().filter(e=>e.id!==n),{id:n,cells:t,...r.at})?(f(n,r.at,t),l=``):l=`여기서는 돌릴 수 없어요.`}t()}function g(n){for(let r=0;r<e.height;r++)for(let i=0;i<e.width;i++)if(Sd(e,u(),{id:n,cells:d(n).cells,x:i,y:r})){f(n,{x:i,y:r}),l=``,t();return}l=`빈 곳이 없어요.`,t()}function _(e){let n=d(e);if(n.parts.length<2){l=`붙은 막대를 골라 떼어요.`,t();return}let[i,...o]=n.parts,u=n.cells.some(([e])=>e!==0),f=Math.max(...s.map(e=>e.id))+1,p=n.at?!u:r,m=a(e,[i],n.at,p),h=a(f,o,n.at?u?{x:n.at.x+i,y:n.at.y}:{x:n.at.x,y:n.at.y+i}:null,p);s=s.flatMap(t=>t.id===e?[m,h]:[t]),c=e,l=`막대를 떼었어요.`,t()}return{get pieces(){return s},get selected(){return c},get note(){return l},setNote(e){l=e},placements:u,select(e){c=e,l=``,t()},drop(e,t){c=e,t?p(e,t.x,t.y):m(e)},key(e,n){let r=d(e);if(n===`Escape`){c=null,l=``,t();return}if(n===`Enter`||n===` `){c===e?r.at||g(e):(c=e,l=``,t());return}if(n===`r`||n===`R`){c=e,h(e);return}let i={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[n];(i||n===`Delete`||n===`Backspace`)&&(c=e,i?r.at?p(e,r.at.x+i[0],r.at.y+i[1],`더 옮길 수 없어요.`):(l=`Enter를 눌러 판에 놓아요.`,t()):m(e))},rotateSelected(){c===null?(l=`막대를 먼저 골라요.`,t()):h(c)},traySelected(){c===null?(l=`막대를 먼저 골라요.`,t()):m(c)},unglueSelected(){c===null?(l=`붙은 막대를 골라 떼어요.`,t()):_(c)},unglue:_,reset(){s=o(),c=null,l=``,t()}}}var Od=8,kd=e=>{let t=e.reduce((e,t)=>e+t,0),n=0,r=e.flatMap((e,t)=>{let r=[`<rect x="0" y="${n}" width="1" height="${e}" rx=".18" fill="${ud(e,!0)}"/>`,...t?[`<circle class="seam" cx=".5" cy="${n}" r=".22"/>`]:[]];return n+=e,r});return`<svg viewBox="-.1 -.1 1.2 ${t+.2}" style="--len:${t}" aria-hidden="true">${r.join(``)}</svg>`},Ad=(e,t,n)=>{e&&!n()&&e.classList.add(t)};function jd(e,t,n){if(!e||n())return;let r=e.cloneNode(!0);r.removeAttribute(`data-slot`),r.setAttribute(`class`,`rs-ghost`),typeof r.animate==`function`&&(t.append(r),r.animate([{transform:`none`,opacity:1},{transform:`translate(0px, -.8px)`,opacity:0}],{duration:240,easing:`ease-in`,fill:`forwards`}).finished.then(()=>r.remove(),()=>r.remove()))}function Md(e,t,n,r){let i=``,a=!1,o=0,s=0,c=()=>{let t=e.parentElement,n=getComputedStyle(t);return t.clientHeight-parseFloat(n.paddingTop)-parseFloat(n.paddingBottom)-(parseFloat(n.rowGap)||0)},l=()=>{let n=r?.()?.viewBox.baseVal,i=t.clientWidth,a=t.clientHeight;if(!n?.width||!n.height||!i||!a)return 0;let o=[...e.querySelectorAll(`.rs-rod svg`)];if(!o.length)return Math.min(i/n.width,a/n.height);let s=e=>{let t=getComputedStyle(e);return parseFloat(t.paddingTop)+parseFloat(t.paddingBottom)+parseFloat(t.borderTopWidth)+parseFloat(t.borderBottomWidth)},l=o[0].closest(`.rs-rod`),u=parseFloat(getComputedStyle(l).minHeight)||0,d=s(l),f=[];o.forEach(e=>{let t=e.closest(`.rs-rod`),n=t.offsetTop+t.offsetHeight,r=Number(e.style.getPropertyValue(`--len`))+.2,i=f.find(e=>Math.abs(e.bottom-n)<4);i?i.len=Math.max(i.len,r):f.push({bottom:n,len:r})});let p=f.map(e=>e.len),m=(parseFloat(getComputedStyle(e).rowGap)||0)*(p.length-1),h=c()-s(e)-m-2,g=0,_=p.map(()=>!1);for(let e=0;e<3;e++){let e=p.reduce((e,t,n)=>e+(_[n]?0:t),0);g=(h-p.reduce((e,t,n)=>e+(_[n]?u:d),0))/(n.height+e),_=p.map(e=>e*g+d<u)}return Math.min(i/n.width,g)},u=()=>{s=0;let t=l();!(t>0)||Math.abs(t-o)<.3||(o=t,e.classList.add(`rs-scaled`),e.style.setProperty(`--cell`,`${t.toFixed(2)}px`))};if(r){let n=new ResizeObserver(()=>{s||=requestAnimationFrame(u)});n.observe(t),n.observe(e)}function d(e,r){let i=null,a=!1;e.addEventListener(`pointerdown`,t=>{t.button===0&&(i={x:t.clientX,y:t.clientY,pointer:t.pointerId},a=!1,e.setPointerCapture(t.pointerId))}),e.addEventListener(`pointermove`,t=>{if(!i||t.pointerId!==i.pointer)return;let n=t.clientX-i.x,r=t.clientY-i.y;!a&&Math.hypot(n,r)<Od||(a=!0,e.classList.add(`dragging`),e.style.transform=`translate(${n}px, ${r}px)`)});let o=(o,s=!1)=>{if(!i||o.pointerId!==i.pointer)return;let c=a;if(i=null,a=!1,e.classList.remove(`dragging`),e.style.transform=``,s)return;let l=t.getBoundingClientRect(),u=o.clientX>=l.left&&o.clientX<=l.right&&o.clientY>=l.top&&o.clientY<=l.bottom;(!c||u)&&n(r)};e.addEventListener(`pointerup`,e=>o(e)),e.addEventListener(`pointercancel`,e=>o(e,!0)),e.addEventListener(`click`,e=>{e.detail===0&&n(r)})}return{render(t){let n=t.map(e=>`${e.id}:${e.parts.join(`+`)}`).join(`,`);if(n===i){r&&u();return}i=n;let o=a;a=!1,e.replaceChildren(...t.map((e,t)=>{let n=document.createElement(`button`);return n.type=`button`,n.className=o?`rs-rod rs-rise`:`rs-rod`,n.dataset.id=String(e.id),o&&n.style.setProperty(`--i`,String(t)),n.innerHTML=kd(e.parts),n.setAttribute(`aria-label`,e.name),d(n,e.id),n})),r&&u()},rise(e){e()||(a=!0,i=``)}}}var Nd=1200,Pd=1.9,Fd=1.4,Id=.45,Ld=.4,Rd=8;function zd(e,t,n,r){e.innerHTML=`<div class="rs-sky rl-sky" role="group" aria-label="회색 칸 채우기"><svg class="rs-svg" preserveAspectRatio="xMidYMid meet">
      <g class="rl-ground"></g><g class="rl-area"><rect class="rl-slot" y="0" height="1" rx=".1"/><g class="rl-load"></g></g>
      <g class="rl-shelves"></g><g class="rl-picks" role="group" aria-label="막대 상자"></g>
    </svg></div>`;let i=e.querySelector(`.rs-sky`),a=e.querySelector(`.rs-svg`),o=a.querySelector(`.rl-ground`),s=a.querySelector(`.rl-area`),c=a.querySelector(`.rl-slot`),l=a.querySelector(`.rl-load`),u=a.querySelector(`.rl-shelves`),d=a.querySelector(`.rl-picks`),f=1,p=1,m=0,h=0,g=[],_=!1,v=[],y=0,b=new Map;l.addEventListener(`click`,e=>{e.target.closest(`.rl-last`)&&r()});function x(){let e=i.getBoundingClientRect();if(!e.width||!e.height)return;let t=e.width/22,n=[],r=1;for(let i=0;i<4;i++){let i=44.5/t;r=Math.max(1,i),n=[[]];let a=0;for(let e of g){let t=Math.max(e,i);a>0&&a+t>21&&(n.push([]),a=0),n[n.length-1].push({n:e,x:a,w:t}),a+=t+Ld}let o=3.9+n.length*(r+Id),s=Math.min(e.width/22,e.height/o);if(Math.abs(s-t)<.5){t=s;break}t=s}y=t;let o=e=>2.5+e*(r+Id);a.setAttribute(`viewBox`,`-.5 -1.4 22 ${Fd+o(n.length)}`),b=new Map(n.flatMap((e,t)=>e.map(({n:e,x:n,w:i})=>[e,{x:n,y:o(t),w:i,h:r}]))),u.innerHTML=n.map((e,t)=>`<rect class="rl-shelf" x="-.3" y="${o(t)+r/2+.5}" width="21.6" height=".14" rx=".07"/>`).join(``)}function S(e){let t=d.contains(document.activeElement)?Number(document.activeElement.dataset.id):null,n=_;_=!1,d.innerHTML=e.map((e,t)=>{let r=b.get(e.id),i=e.parts[0];if(!r)return``;let a=r.x+(r.w-i)/2,o=r.y+(r.h-1)/2;return`<g class="rl-pick${n?` rl-pick-in`:``}" data-id="${e.id}" tabindex="0" role="button" aria-label="${e.name}" style="--i:${t}">
        <rect class="rl-hit" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="transparent"/>
        <rect class="rs-step" x="${a+.03}" y="${o+.03}" width="${i-.06}" height=".94" rx=".14" fill="${ud(i)}"/></g>`}).join(``),t!==null&&(d.querySelector(`[data-id="${t}"]`)??d.querySelector(`.rl-pick`))?.focus()}let C=null;d.addEventListener(`pointerdown`,e=>{let t=e.target.closest(`.rl-pick`);t&&e.button===0&&(C={id:Number(t.dataset.id),x:e.clientX,y:e.clientY,pointer:e.pointerId,moved:!1,item:t},t.setPointerCapture(e.pointerId))}),d.addEventListener(`pointermove`,e=>{if(!C||e.pointerId!==C.pointer)return;let t=e.clientX-C.x,n=e.clientY-C.y;if(!C.moved&&Math.hypot(t,n)<Rd)return;let r=a.getScreenCTM().a;C.moved=!0,C.item.classList.add(`dragging`),C.item.style.transform=`translate(${t/r}px, ${n/r}px)`});let w=(e,t=!1)=>{if(!C||e.pointerId!==C.pointer)return;let{id:r,moved:i,item:o}=C;if(C=null,o.classList.remove(`dragging`),o.style.transform=``,t)return;let s=new DOMPoint(e.clientX,e.clientY).matrixTransform(a.getScreenCTM().inverse());(!i||s.y<Pd)&&n(r)};d.addEventListener(`pointerup`,e=>w(e)),d.addEventListener(`pointercancel`,e=>w(e,!0)),d.addEventListener(`keydown`,e=>{let t=e.target.closest(`.rl-pick`);t&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),n(Number(t.dataset.id)))});let T=new ResizeObserver(()=>{let e=y;x(),Math.abs(y-e)>.5&&S(v)});return T.observe(i),{load(e,n){clearTimeout(m),p=e,f=n;let r=f+p,i=21.5;o.innerHTML=`<rect class="rs-hill rl-soil" x="-.5" y="0" width="${f+.5}" height="${Pd}"/><rect class="rs-hill rl-soil" x="${r}" y="0" width="${i-r}" height="${Pd}"/>
        <rect class="rs-hill rl-soil" x="${f}" y="1" width="${p}" height="0.8999999999999999"/>
        <rect class="rs-ground rl-grass" x="-.5" y="-.12" width="${f+.5}" height=".24" rx=".08"/><rect class="rs-ground rl-grass" x="${r}" y="-.12" width="${i-r}" height=".24" rx=".08"/>`,c.setAttribute(`x`,String(f)),c.setAttribute(`width`,String(p)),s.classList.remove(`done`),g=Array.from({length:10},(e,t)=>t+1).sort(()=>Math.random()-.5),x(),h=0,_=!t(),t()||s.animate?.([{opacity:0},{opacity:1}],{duration:320,easing:`ease-out`})},render(e,n){let r=f,a=l.querySelector(`.rl-last`);l.innerHTML=e.map((t,n)=>{let i=t.reduce((e,t)=>e+t,0),a=r+i>f+p,o=a?-1:0,s=t.map(e=>{let t=`<rect class="rs-step${a?` over`:``}" x="${r+.03}" y="${o+.03}" width="${e-.06}" height=".94" rx=".14" fill="${ud(e)}"/>`;return r+=e,t}).join(``);return`<g class="${n===e.length-1?`rl-last rs-take`:``}">${s}</g>`}).join(``),e.length>h?Ad(l.querySelector(`.rl-last`),`rs-drop`,t):e.length<h&&jd(a,l,t),h=e.length,v=n,S(n),i.setAttribute(`aria-label`,`땅의 회색 홈을 막대로 채워요. 놓은 막대 ${e.length}개.`)},shake(){Ad(l.querySelector(`.rl-last`),`rs-shake`,t)},shine(e){s.classList.add(`done`),m=window.setTimeout(e,t()?500:Nd)},stop(){clearTimeout(m)},dispose(){clearTimeout(m),T.disconnect()}}}var Bd=1.6,Vd=8,Hd=280;function Ud(e,t,n){e.innerHTML=`<div class="rs-sky ro-sky" role="group" aria-label="막대 자리 바꾸기"><p class="ro-prompt"></p><svg class="rs-svg" preserveAspectRatio="xMidYMax meet">
      <g class="ro-ground"></g><g class="ro-rods"></g></svg></div>
    <div class="rs-tray ro-tools" role="group" aria-label="차례 도구">
      <button class="rf-btn ro-done" type="button"><span>다 세웠어요</span></button>
    </div>`;let r=e.querySelector(`.rs-sky`),i=e.querySelector(`.rs-svg`),a=e.querySelector(`.ro-prompt`),o=i.querySelector(`.ro-ground`),s=i.querySelector(`.ro-rods`),c=1,l=[];e.querySelector(`.ro-done`).addEventListener(`click`,()=>n.done());let u=e=>s.querySelector(`[data-slot="${e}"]`),d=e=>{let t=new DOMPoint(e,0).matrixTransform(i.getScreenCTM().inverse());return Math.max(0,Math.min(c-1,Math.round((t.x-.45)/Bd)))},f=null;s.addEventListener(`pointerdown`,e=>{let t=e.target.closest(`.ro-rod`);t&&e.button===0&&(f={slot:Number(t.dataset.slot),x:e.clientX,y:e.clientY,pointer:e.pointerId,moved:!1,item:t},t.setPointerCapture(e.pointerId))}),s.addEventListener(`pointermove`,e=>{if(!f||e.pointerId!==f.pointer)return;let t=e.clientX-f.x,n=e.clientY-f.y;if(!f.moved&&Math.hypot(t,n)<Vd)return;let r=i.getScreenCTM().a;f.moved=!0,f.item.classList.add(`dragging`),f.item.style.transform=`translate(${t/r}px, ${n/r}px)`});let p=(e,t=!1)=>{if(!f||e.pointerId!==f.pointer)return;let{slot:r,moved:i,item:a}=f;if(f=null,a.classList.remove(`dragging`),a.style.transform=``,t)return;if(!i){n.pick(r);return}let o=d(e.clientX);o!==r&&n.swap(r,o)};return s.addEventListener(`pointerup`,e=>p(e)),s.addEventListener(`pointercancel`,e=>p(e,!0)),s.addEventListener(`keydown`,e=>{let t=e.target.closest(`.ro-rod`);if(!t)return;let r=Number(t.dataset.slot);e.key===`ArrowLeft`||e.key===`ArrowRight`?(e.preventDefault(),u(Math.max(0,Math.min(c-1,r+(e.key===`ArrowLeft`?-1:1))))?.focus()):e.key===`Enter`||e.key===` `?(e.preventDefault(),n.pick(r)):e.key===`Escape`&&n.cancel()}),{load(e,t,n){c=e,l=[],a.textContent=t,r.dataset.dir=n?`up`:`down`,i.setAttribute(`viewBox`,`-.8 -12.6 ${c*Bd+.2} 14`),o.innerHTML=`<rect class="rs-ground" x="-.8" y="0" width="${c*Bd+.2}" height="1.4" rx=".2"/>`+Array.from({length:c},(e,t)=>`<rect class="ro-spot" x="${t*Bd}" y="-.3" width=".9" height=".3" rx=".1"/>`).join(``)},render(e,n,i=[],o=[]){let c=s.contains(document.activeElement)?Number(document.activeElement.dataset.slot):null;s.innerHTML=e.map((e,t)=>`<g class="ro-rod${n===t?` ro-picked`:``}" data-slot="${t}" data-length="${e}" tabindex="0" role="button" aria-pressed="${n===t}"
        aria-label="길이 ${e} ${nd(e).name} 막대, ${t+1}번째 자리"><rect class="rs-step" x="${t*Bd}" y="${-e}" width=".9" height="${e}" rx=".14" fill="${ud(e,!0)}"/></g>`).join(``),c!==null&&u(c)?.focus(),t()||i.forEach(([e,t])=>u(t)?.animate?.([{transform:`translate(${(e-t)*Bd}px, 0px)`},{transform:`translate(${(e-t)*Bd/2}px, -.7px)`},{transform:`none`}],{duration:Hd,easing:`ease-in-out`})),o.forEach(e=>Ad(u(e),`ro-lift`,t)),l=e,r.setAttribute(`aria-label`,`${a.textContent} 막대 ${l.length}개의 자리를 바꿔 차례를 만들어요.`)},wobble(e){e.forEach(e=>Ad(u(e),`rs-wobble`,t))},cheer(){t()||[...s.querySelectorAll(`[data-slot]`)].forEach((e,t)=>e.animate?.([{transform:`none`},{transform:`translate(0px, -.6px)`},{transform:`none`}],{duration:420,delay:t*90,easing:`ease-out`}))}}}var Wd=`http://www.w3.org/2000/svg`,Gd=320;function Kd(e,t){let n=document.createElementNS(Wd,`g`);n.setAttribute(`class`,`rods-hero`),n.setAttribute(`aria-hidden`,`true`),n.innerHTML=`<g class="rods-hero-body"><ellipse cx="0" cy="-.02" rx=".34" ry=".08" fill="rgba(77,64,140,.25)"/>
    <rect x="-.3" y="-.72" width=".6" height=".7" rx=".28" fill="#3F6FB8"/>
    <circle cx="0" cy="-1.02" r=".34" fill="#FBEAD2" stroke="#2B2A4C" stroke-width=".04"/>
    <circle cx="-.11" cy="-1.05" r=".045" fill="#2B2A4C"/><circle cx=".11" cy="-1.05" r=".045" fill="#2B2A4C"/>
    <circle cx="-.2" cy="-.94" r=".06" fill="#F1B3A3"/><circle cx=".2" cy="-.94" r=".06" fill="#F1B3A3"/></g>`,n.style.pointerEvents=`none`,e.append(n);let r=e=>`translate(${e.x}px, ${e.y}px)`,i=null,a=0,o={x:0,y:0};function s(e){if(i?.cancel(),i=null,o=e[e.length-1],n.style.transform=r(o),t()||typeof n.animate!=`function`||e.length<2)return;let a=[];e.forEach((t,n)=>{if(n){let i=e[n-1];a.push({transform:r({x:(i.x+t.x)/2,y:Math.min(i.y,t.y)-.55}),easing:`ease-in`})}a.push({transform:r(t),easing:`ease-out`})}),i=n.animate(a,{duration:Gd*(e.length-1)})}return{element:n,place(e,t){i?.cancel(),i=null,a=t,o=e,n.style.transform=r(e)},bump(e){if(t()||typeof n.animate!=`function`)return;i?.cancel();let a={x:o.x+(e.x-o.x)*.35,y:Math.min(o.y,e.y)-.35};i=n.animate([{transform:r(o)},{transform:r(a),easing:`ease-out`},{transform:`${r(o)} rotate(-8deg)`,offset:.75},{transform:r(o)}],{duration:650})},stepTo(e,t){if(t===a)return;let n=a;a=t,s(n<t?e.slice(n,t+1):e.slice(t,n+1).reverse())}}}var qd=5.2,Jd=8,Yd=9.6,Xd=[`하양`,`빨강`,`연두`,`보라`,`노랑`,`초록`,`검정`,`갈색`,`파랑`,`주황`],Zd=e=>Xd[e-1];function Qd(e,t){let n=document.createElement(`div`);n.className=`rd-talk`,e.append(n);let r=[],i=()=>{let i=t.getScreenCTM();if(!i||!n.childElementCount)return;let a=e.getBoundingClientRect();n.style.setProperty(`--u`,`${i.a}px`),[...n.children].forEach((e,n)=>{let i=r[n]&&(r[n].from??t).getScreenCTM();if(!i)return;let o=new DOMPoint(r[n].x,r[n].y).matrixTransform(i);e.style.left=`${(o.x-a.left).toFixed(1)}px`,e.style.top=`${(o.y-a.top).toFixed(1)}px`})},a=e=>`<div class="rd-talk-at">${e.html}</div>`;return new ResizeObserver(i).observe(e),Object.assign(e=>t.getScreenCTM()?(r=[...e],n.innerHTML=r.map(a).join(``),i(),Math.max(0,...[...n.querySelectorAll(`.rd-bubble`)].map(e=>e.offsetHeight+9))):0,{add:e=>{r.push(e),n.insertAdjacentHTML(`beforeend`,a(e)),i()},place:i,layer:n})}var $d=(e,t)=>`${e}<span class="lf-word">는 나보다</span><span class="${t?`lf-up`:`lf-down`}" aria-hidden="true">${t?`▲`:`▼`}</span><b class="lf-word ${t?`lf-long`:`lf-short`}">${t?`길어`:`짧아`}</b>`,ef=e=>`<circle class="lf-eye" cx="-.2" cy="${e+.5}" r=".19"/><circle class="lf-eye" cx=".2" cy="${e+.5}" r=".19"/><circle class="lf-pupil" cx="-.16" cy="${e+.54}" r=".09"/><circle class="lf-pupil" cx=".24" cy="${e+.54}" r=".09"/>`,tf=e=>`<rect class="rs-step" x="-.45" y="${-e}" width=".9" height="${e}" rx=".14" fill="${ud(e,!0)}"/>${ef(-e)}`,nf=e=>{let t=e.charCodeAt(e.length-1)-44032;return`${e}${t>=0&&t%28?`은`:`는`}`},rf=(e,t)=>`${nf(Zd(e))} ${t.map((e,n)=>`${Zd(e.giver)}보다 ${n<t.length-1?e.longer?`길고`:`짧고`:e.longer?`길어요`:`짧아요`}`).join(`, `)}.`,af=(e,t)=>`아니야, 나보다 ${e<t?`짧잖아`:`길잖아`}~`;function of(e,t,n){e.innerHTML=`<div class="rs-sky rd-sky" role="group" aria-label="커튼 뒤 수수께끼 친구"><svg class="rs-svg" preserveAspectRatio="xMidYMid meet">
      <g class="rd-floor"></g><g class="rd-curtain"></g><g class="rd-givers"></g><g class="rd-measure"></g><g class="rd-cands" role="group" aria-label="후보 친구들"></g><g class="rd-front"></g></svg></div>`;let r=e.querySelector(`.rs-sky`),i=e.querySelector(`.rs-svg`),a=i.querySelector(`.rd-floor`),o=i.querySelector(`.rd-curtain`),s=i.querySelector(`.rd-givers`),c=i.querySelector(`.rd-measure`),l=i.querySelector(`.rd-cands`),u=null,d=new Map,f=0,p=e=>2+e*qd;function m(e){let t=r.clientWidth||600,n=r.clientHeight||400,a=p(e.clues.length)+2.2,o=Math.min(t/(a+1),n/26),s={need:2,up:0,front:12,wide:a,gap:2.4,left:1.4,bodyTop:e=>e};for(let r=0;r<4;r++){let r=46/o,c=Math.max(0,r-2.45),l=e=>Math.max(e+.2,r),u=Math.max(2.4,r+.3),d=(e.candidates.length-1)*u+2.8,p=Math.max(a,d),m=(p-d)/2+1.4,h=Math.max(10,...e.clues.map(e=>l(e.giver)+Math.max(2.55+c,.2+f/o)))+.2,g=1.3+.4+Math.max(...e.candidates.map(l));s={need:r,up:c,front:g,wide:p,gap:u,left:m,bodyTop:l};let _=Math.min(t/(p+.6),n/(h+g+1));if(i.setAttribute(`viewBox`,`-.6 ${-h} ${p+.6} ${h+g+1}`),Math.abs(_-o)<.2)break;o=_}return s}let h=(e,t)=>[t.left+e*t.gap,t.front],g=e=>p(e.clues.length)+.2,_=Qd(r,i),v=(e,t,n,r,i)=>{let a=e.longer?`길어`:`짧아`,o=n===`yes`?`맞아!`:n===`no`&&i!==null?af(i,e.giver):``,s=o?`<b class="lf-say ${n===`yes`?`lf-long`:`lf-short`}">${o}</b>`:$d(`<span class="rd-mark" aria-hidden="true">?</span>`,e.longer);return{x:p(t),y:-r.bodyTop(e.giver)-.2,html:`<div class="rd-bubble${o?` rd-replied`:``}" role="note" aria-label="${Zd(e.giver)}의 말: ${o||`그 친구는 나보다 ${a}`}">${s}</div>`}},y=null;l.addEventListener(`pointerdown`,e=>{let t=e.target.closest(`.rd-cand`);t&&e.button===0&&(y={i:Number(t.dataset.cand),x:e.clientX,y:e.clientY,pointer:e.pointerId,moved:!1,item:t},t.setPointerCapture(e.pointerId))}),l.addEventListener(`pointermove`,e=>{if(!y||e.pointerId!==y.pointer)return;let t=e.clientX-y.x,n=e.clientY-y.y;if(!y.moved&&Math.hypot(t,n)<Jd)return;let r=i.getScreenCTM().a;y.moved=!0,y.item.classList.add(`dragging`),y.item.style.transform=`translate(${t/r}px, ${n/r}px)`});let b=(e,t=!1)=>{if(!y||e.pointerId!==y.pointer)return;let{i:r,moved:a,item:o}=y;if(y=null,o.classList.remove(`dragging`),o.style.transform=``,t)return;let s=new DOMPoint(e.clientX,e.clientY).matrixTransform(i.getScreenCTM().inverse());(!a||s.y<1)&&n(r)};l.addEventListener(`pointerup`,e=>b(e)),l.addEventListener(`pointercancel`,e=>b(e,!0)),l.addEventListener(`keydown`,e=>{let t=e.target.closest(`.rd-cand`);t&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),n(Number(t.dataset.cand)))});let x={load(){d=new Map,u=null},render(e){let n=m(e),i=g(e),y=t=>e.found===t?[i,0]:e.checking===t?[p(e.step)+1.15,0]:h(t,n);a.innerHTML=`<rect class="lf-stage" x="-.6" y="0" width="${n.wide+.6}" height="1.3"/>`,s.innerHTML=e.clues.map((n,r)=>{let i=e.verdicts[r]??null,a=i===`yes`&&!t()?` rd-nod`:i===`no`&&!t()?` rd-shake`:``;return`<g class="lf-at" transform="translate(${p(r)} 0)"><g class="rd-giver${a}" data-giver="${r}" data-length="${n.giver}">${tf(n.giver)}</g></g>`}).join(``);let b=e.clues.map((t,r)=>{let i=e.asked??e.found;return v(t,r,e.verdicts[r]??null,n,i===null?null:e.candidates[i])}),S=e.found!==null;o.innerHTML=`<g class="lf-at" transform="translate(${i} 0)"><rect class="rd-shadow" x="-1.3" y="-9.6" width="2.6" height="${Yd}" rx=".3"/>
        <g class="rd-cloth${S?` rd-open`:``}"><rect class="rd-drape rd-left" x="-1.4" y="${-9.6-.2}" width="1.4" height="9.799999999999999" rx=".2"/><rect class="rd-drape rd-right" x="0" y="${-9.6-.2}" width="1.4" height="9.799999999999999" rx=".2"/></g>
        ${S?``:`<text class="rd-big-q" x="0" y="${-9.6/2}">?</text>`}</g>`,r.dataset.curtain=S?`open`:`closed`;let C=Math.min(n.gap-.2,Math.max(1.6,n.need));l.innerHTML=e.candidates.map((e,t)=>{let[r,i]=y(t);return`<g class="lf-at" transform="translate(${r} ${i})"><g class="rd-cand" data-cand="${t}" data-length="${e}" tabindex="0" role="button" aria-label="${Zd(e)} 친구(후보)">
          <rect class="lf-hit" x="${-C/2}" y="${-n.bodyTop(e)}" width="${C}" height="${n.bodyTop(e)}" fill="transparent"/>${tf(e)}</g></g>`}).join(``),e.found!==null&&b.push({x:i,y:-e.candidates[e.found]-.2,html:`<div class="rd-bubble rd-found" role="note" aria-label="수수께끼 친구: 나야, 나!"><b class="lf-say">나야, 나!</b></div>`});let w=_(b);if(e.checking!==null){let n=e.clues[e.step].giver,r=e.candidates[e.checking],i=p(e.step),a=!t()&&(u?.checking!==e.checking||u?.step!==e.step);c.innerHTML=`<g class="lf-tops${a?` lf-later`:``}"><line class="lf-top" x1="${i-1.1}" x2="${i+2.3}" y1="${-n}" y2="${-n}"/><line class="lf-top lf-top-base" x1="${i-1.1}" x2="${i+2.3}" y1="${-r}" y2="${-r}"/></g>`}else c.innerHTML=``;t()||e.candidates.forEach((e,t)=>{let n=d.get(t),r=y(t);if(!n||Math.abs(n[0]-r[0])<.01&&Math.abs(n[1]-r[1])<.01)return;let i=n[0]-r[0],a=n[1]-r[1];l.querySelector(`.rd-cand[data-cand="${t}"]`)?.animate?.([{transform:`translate(${i}px, ${a}px)`},{transform:`translate(${i/2}px, ${a/2-.5}px)`},{transform:`none`}],{duration:360,easing:`ease-in-out`})}),d=new Map(e.candidates.map((e,t)=>[t,y(t)])),r.dataset.checking=e.checking===null?``:String(e.checking),u=e,w>f+1&&(f=w,x.render(e))}},S=0;return new ResizeObserver(()=>{S||=requestAnimationFrame(()=>{S=0,f=0,u&&x.render(u)})}).observe(r),x}var sf=.5,cf=500,lf=350,uf=1e3,df=320,ff=800,pf=900,mf=600,hf={x:-4.9,y:-1},gf=2.2,_f=Math.hypot(-hf.x,-2.2-hf.y),vf=Math.atan2(-2.2-hf.y,-hf.x),yf=-80*Math.PI/180,bf=.16,xf=-7,Sf=`./models/rods/clip.png`,Cf=`./models/rods/clip-red.png`,wf=(e,t)=>[...e.querySelectorAll(`image.rf-clip`)].slice(t).forEach(e=>{e.setAttribute(`href`,Cf),e.classList.add(`rf-red`)}),Tf=(e,t,n=0)=>`<image class="rf-clip" href="${Sf}" x="${e-.25}" y="${t-.556}" width=".5" height="1.112"${n?` transform="rotate(${n} ${e} ${t})"`:``}/>`,Ef=e=>Tf(0,e+.5),Df=e=>1-(1-e)*(1-e),Of=e=>new Promise(t=>window.setTimeout(t,e));function kf(e,t,n,r){e.innerHTML=`<div class="rs-sky rf-sky" role="img"><svg class="rs-svg" viewBox="-8 ${xf} 16 20.6" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <rect class="rf-water" x="-3" y="${sf}" width="7" height="12.1" rx=".3"/>
      <rect class="rf-tank" x="-3" y="-.4" width="7" height="13" rx=".3"/>
      <rect class="rs-hill" x="-8" y="-.3" width="4.6" height="12.9" rx=".2"/><rect class="rs-ground" x="-8" y="-.45" width="4.6" height=".3" rx=".1"/>
      <g class="rf-fish-at"><g class="rf-swim"><g class="rf-fish"></g></g></g><g class="rf-fx"></g>
      <line class="rf-pole"/><line class="rf-string"/>
      <g class="rf-cast"><g class="rf-reel"><g class="rf-ghost-at" aria-hidden="true">${Tf(0,.5).replace(`rf-clip`,`rf-ghost`)}</g><g class="rf-chain"></g><path class="rf-hook" d=""/><g class="rf-marks"></g></g></g>
    </svg></div>
    <div class="rs-tray rf-box" role="group" aria-label="클립 상자">
      <button class="rf-btn add" type="button"><img class="rf-btn-clip" src="${Sf}" alt=""><span>클립 달기</span></button>
      <button class="rf-btn take" type="button"><span>클립 빼기</span></button>
    </div>`;let i=e.querySelector(`.rs-sky`),a=e.querySelector(`.rs-svg`),o=a.querySelector(`.rf-fish-at`),s=a.querySelector(`.rf-fish`),c=a.querySelector(`.rf-fx`),l=a.querySelector(`.rf-pole`),u=a.querySelector(`.rf-string`),d=a.querySelector(`.rf-cast`),f=a.querySelector(`.rf-reel`),p=a.querySelector(`.rf-chain`),m=a.querySelector(`.rf-hook`),h=a.querySelector(`.rf-marks`),g=a.querySelector(`.rf-ghost-at`),_=a.querySelector(`.rf-swim`),v=e.querySelector(`.add`),y=e.querySelector(`.take`),b=Kd(a,t),x=Qd(i,a),S=1,C=0,w=[],T=0,E=0,D=0;v.addEventListener(`click`,n),y.addEventListener(`click`,r),p.addEventListener(`click`,e=>{!w.length&&!T&&e.target.closest(`.rf-last`)&&r()});let O=(e,t)=>{D=t;let n={x:hf.x+_f*Math.cos(e),y:hf.y+_f*Math.sin(e)},r={x:n.x,y:n.y+t};l.setAttribute(`x1`,String(hf.x)),l.setAttribute(`y1`,String(hf.y)),l.setAttribute(`x2`,String(n.x)),l.setAttribute(`y2`,String(n.y)),u.setAttribute(`x1`,String(n.x)),u.setAttribute(`y1`,String(n.y)),u.setAttribute(`x2`,String(r.x)),u.setAttribute(`y2`,String(r.y)),d.setAttribute(`transform`,`translate(${r.x} ${r.y})`),x.place()},k=(e,t)=>new Promise(n=>{let r=performance.now(),i=a=>{let o=Math.min(1,(a-r)/e);t(o),o<1?T=requestAnimationFrame(i):(T=0,n())};T=requestAnimationFrame(i)}),A=(e,t,n)=>{let r=e.animate(t,{duration:n,easing:`ease-in-out`,fill:`forwards`});return w.push(r),r.finished.catch(()=>{})},j=()=>{E++,cancelAnimationFrame(T),T=0,w.forEach(e=>e.cancel()),w=[]},M=()=>{j(),[f,s].forEach(e=>{e.style.transform=``}),s.parentNode!==_&&(_.append(s),f.querySelector(`.rf-hang`)?.remove()),h.innerHTML=c.innerHTML=``,x([]),i.classList.remove(`short`,`long`,`caught`,`cast`),O(yf,0)},N=e=>({x:.62,y:e+.5,from:h,html:`<span class="rf-num" style="--i:${e}" aria-hidden="true">${e+1}</span>`}),P=e=>{if(e===`long`&&wf(p,S),e!==`short`)return``;let t=C+.62,n=S-.1;return`<path class="rf-gap" d="M-.75 ${t} h.3 M-.6 ${t} V${n} M-.75 ${n} h.3"/>`},F=()=>{if(s.parentNode!==_)return;let e=document.createElementNS(`http://www.w3.org/2000/svg`,`g`);e.setAttribute(`class`,`rf-hang`),e.setAttribute(`transform`,`translate(-.22 ${C+.55}) rotate(80)`),e.innerHTML=`<g class="rf-flap"></g>`,e.firstElementChild.append(s),f.insertBefore(e,m)},I=()=>`<g transform="translate(0 ${sf})"><g class="rf-splash"><path d="M-.7 0 q.2 -.5 .35 0 M-.15 0 q.15 -.7 .3 0 M.35 0 q.2 -.5 .35 0"/></g></g>`,L=()=>`<g class="rf-bubbles" transform="translate(.1 ${S-.3})">${[0,1,2].map(e=>`<circle cx="${e*.22-.2}" cy="0" r="${.09+e*.03}" style="--k:${e}"/>`).join(``)}</g>`;return{load(e){S=e,M(),o.setAttribute(`transform`,`translate(0 ${S})`),s.innerHTML=`<path class="rf-tail" d="M1.35 0 L1.9 -.35 L1.9 .35 Z"/><ellipse class="rf-body" cx=".75" cy="0" rx=".7" ry=".38"/><circle class="rf-eye" cx=".35" cy="-.08" r=".07"/>`,b.place({x:-5.6,y:-.45},0)},render(e,n){n||w.length||T||M();let r=!n&&e>C;C=e,p.innerHTML=Array.from({length:e},(t,n)=>`<g class="${n===e-1?`rf-last rs-take`:``}"><rect class="rf-hit" x="-.4" y="${n}" width=".8" height="1" fill="transparent"/>${Ef(n)}</g>`).join(``),i.classList.contains(`long`)&&wf(p,S),m.setAttribute(`d`,e?`M0 ${e} v.35 a.22 .22 0 0 1 -.44 0`:``),g.style.display=e?`none`:``,r&&!t()&&typeof f.animate==`function`&&f.animate([{transform:`none`},{transform:`translate(0px, .18px)`},{transform:`none`}],{duration:220,easing:`ease-out`}),v.disabled=n||e>=12,y.disabled=n||e===0,i.setAttribute(`aria-label`,`물통 속 물고기까지 닿을 만큼 클립을 이어 낚싯줄을 만들어요. 이은 클립 ${e}개.`)},async play(e,n){M();let r=E,o=()=>r===E;if(i.classList.add(e===`exact`?`caught`:e),t()||typeof f.animate!=`function`){O(vf,gf),i.classList.add(`cast`),h.innerHTML=P(e),x(Array.from({length:C},(e,t)=>N(t))),e===`exact`&&(F(),h.innerHTML=``,x([]),O(yf,0)),n();return}if(await k(cf,e=>O(yf+(vf-yf)*Df(e),0)),!o()||(await k(lf,e=>O(vf,gf*e*e)),!o()))return;i.classList.add(`cast`),c.innerHTML=I();let l=Math.min(160,uf/Math.max(1,C));for(let e=0;e<C;e++)if(x.add(N(e)),await Of(l),!o())return;if(e===`exact`){if(c.innerHTML=L(),F(),await Promise.all([k(df,e=>O(vf+bf*Math.sin(e*Math.PI),gf)),A(x.layer,[{opacity:1},{opacity:0}],df)]),!o()||(h.innerHTML=``,x([]),await k(ff,e=>{let t=e<.5?2*e*e:1-2*(1-e)*(1-e);O(vf+(yf-vf)*t,gf*(1-t))}),!o())||(await A(a.querySelector(`.rf-flap`),[{transform:`none`},{transform:`rotate(14deg)`},{transform:`rotate(-12deg)`},{transform:`rotate(6deg)`},{transform:`none`}],500),!o()))return}else if(h.insertAdjacentHTML(`beforeend`,P(e)),await A(s,e===`short`?[{transform:`none`},{transform:`rotate(-18deg)`},{transform:`rotate(-18deg)`},{transform:`none`}]:[{transform:`none`},{transform:`translate(1.1px, 0px)`},{transform:`translate(1.1px, 0px)`},{transform:`none`}],pf),!o())return;w.forEach(e=>e.cancel()),w=[],n()},async retract(e){j();let n=E;if(h.innerHTML=c.innerHTML=``,x([]),[f,s].forEach(e=>{e.style.transform=``}),!t()){let e=D;if(await k(mf*.4,t=>O(vf,e*(1-t))),n!==E||(await k(mf*.6,e=>O(vf+(yf-vf)*Df(e),0)),n!==E))return}M(),e()},reset:M}}var Af={left:-.6,right:12.6,top:-2.9,bottom:.5},jf=e=>Tf(e+.5,-.6,90),Mf=(e,t,n=``)=>t?`<rect class="rs-step${n}" x="-1.2" y="${-e-1}" width="1" height="1" rx=".14" fill="${ud(1,!0)}" transform="rotate(90)"/>`:`<rect class="rs-step${n}" x="${e}" y="-1.2" width="1" height="1" rx=".14" fill="${ud(1)}"/>`,Nf={clip:{name:`클립`,add:`클립 달기`,take:`클립 빼기`,icon:`<img class="rf-btn-clip" src="${Sf}" alt="">`,box:`클립 상자`},white:{name:`흰 막대`,add:`흰 막대 놓기`,take:`흰 막대 빼기`,icon:`<img class="rf-btn-rod" src="${cd(1,!1)}" alt="">`,box:`흰 막대 상자`}};function Pf(e,t,n,r,i){e.innerHTML=`<div class="rs-sky rm-sky" role="img"><svg class="rs-svg" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <rect class="rl-board" rx=".5"/>
      <g class="rm-turn"><line class="rm-end" y1="-1.3" y2="-.05"/><g class="rm-ghost" aria-hidden="true"></g>
        <g class="rm-rod"></g><g class="rm-clips"></g><g class="rm-marks"></g></g>
    </svg></div>
    <div class="rs-tray rf-box" role="group" aria-label="클립 상자">
      <button class="rf-btn add" type="button"><span>클립 달기</span></button>
      <button class="rf-btn take" type="button"><span>클립 빼기</span></button>
      <button class="rf-btn done" type="button"><span>다 쟀어요</span></button>
    </div>`;let a=e.querySelector(`.rs-sky`),o=e.querySelector(`.rs-svg`),s=o.querySelector(`.rl-board`),c=o.querySelector(`.rm-turn`),l=o.querySelector(`.rm-rod`),u=o.querySelector(`.rm-clips`),d=o.querySelector(`.rm-marks`),f=e.querySelector(`.add`),p=e.querySelector(`.take`),m=e.querySelector(`.done`),h=e.querySelector(`.rf-box`),g=Qd(a,o),_=1,v=0,y=0,b=`clip`,x=!1;f.addEventListener(`click`,n),p.addEventListener(`click`,r),m.addEventListener(`click`,i),u.addEventListener(`click`,e=>{e.target.closest(`.rm-last`)&&r()});let S=o.querySelector(`.rm-ghost`),C=o.querySelector(`.rm-end`);return{load(e,t,n,r){_=e,y=n,v=0,b=r,x=t===`v`;let i=Nf[r];a.dataset.unit=r,S.innerHTML=r===`clip`?jf(0).replace(`rf-clip`,`rf-ghost`):Mf(0,x,` rf-ghost`),f.innerHTML=`${i.icon}<span>${i.add}</span>`,p.innerHTML=`<span>${i.take}</span>`,f.querySelector(`img`)?.addEventListener(`error`,e=>{e.target.hidden=!0}),h.setAttribute(`aria-label`,i.box);let u=y*Math.PI/180,d=Math.cos(u),m=Math.sin(u),g=[[Af.left,Af.top],[Af.right,Af.top],[Af.right,Af.bottom],[Af.left,Af.bottom]].map(([e,t])=>[e*d-t*m,e*m+t*d]),w=g.map(e=>e[0]),T=g.map(e=>e[1]),E={x:Math.min(...w),y:Math.min(...T),w:Math.max(...w)-Math.min(...w),h:Math.max(...T)-Math.min(...T)};o.setAttribute(`viewBox`,`${E.x-.4} ${E.y-.4} ${E.w+.8} ${E.h+.8}`),s.setAttribute(`x`,String(E.x)),s.setAttribute(`y`,String(E.y)),s.setAttribute(`width`,String(E.w)),s.setAttribute(`height`,String(E.h)),c.setAttribute(`transform`,`rotate(${y})`),a.dataset.dir=t,a.dataset.angle=String(y),C.setAttribute(`x1`,String(e)),C.setAttribute(`x2`,String(e)),l.dataset.length=String(e),l.innerHTML=t===`v`?`<rect class="rs-step" x="-2.3" y="${-e}" width="1" height="${e}" rx=".14" fill="${ud(e,!0)}" transform="rotate(90)"/>`:`<rect class="rs-step" x="0" y="-2.3" width="${e}" height="1" rx=".14" fill="${ud(e)}"/>`},render(e,n){let r=e=>b===`clip`?jf(e):`${Mf(e,x)}${e?`<line class="rm-seam" x1="${e}" x2="${e}" y1="-1.2" y2="-.2"/>`:``}`;u.innerHTML=Array.from({length:e},(t,n)=>n===e-1?`<g class="rm-last rs-take">${b===`clip`?`<rect class="rf-hit" x="${n}" y="-1" width="1" height=".8" fill="transparent"/>`:``}${r(n)}</g>`:`<g>${r(n)}</g>`).join(``),e>v&&Ad(u.querySelector(`.rm-last`),`rm-clink`,t),v=e,d.innerHTML=``,g([]),S.style.display=e?`none`:``,f.disabled=n||e>=12,p.disabled=m.disabled=n||e===0,a.setAttribute(`aria-label`,b===`clip`?`${nd(_).name} 막대 옆에 클립을 이어 달아 재어요. 이은 클립 ${e}개.`:`${nd(_).name} 막대 옆에 흰 막대를 이어 놓아 재어요. 놓은 흰 막대 ${e}개.`)},mark(e){e===_?g(Array.from({length:e},(e,t)=>({x:t+.5,y:.1,from:d,html:`<span class="rf-num" style="--i:${t}" aria-hidden="true">${t+1}</span>`}))):e<_?d.innerHTML=`<path class="rf-gap" d="M${e+.05} -.9 v.6 M${e+.05} -.6 H${_-.05} M${_-.05} -.9 v.6"/>`:b===`clip`?wf(u,_):[...u.querySelectorAll(`.rs-step`)].slice(_).forEach(e=>e.classList.add(`over`))}}}var Ff=(e,t)=>t.longer?e>t.giver:e<t.giver,If=(e,t,n)=>Ff(e[n.about],{giver:e[t],longer:n.longer});function Lf(e,t){return e.some((n,r)=>{let i=t.flatMap((t,n)=>n===r?[e[t.about]]:t.about===r?[e[n]]:[]);return i.some(t=>t<e[r])&&i.some(t=>t>e[r])})}var Rf=[`더 길어요`,`더 짧아요`,`같아요`],zf=(e,t,n)=>t+Math.floor(e()*(n-t+1));function Bf(e,t){let n;if(e===`plain`){let e=zf(t,2,8),r=zf(t,2,7);r>=e&&r++,n=[{length:e,start:0},{length:r,start:0}]}else if(e===`shifted`){let e=zf(t,5,8),r=zf(t,2,e-2);n=[{length:e,start:0},{length:r,start:e-r+zf(t,1,2)}]}else if(e===`same`){let e=zf(t,3,7);n=[{length:e,start:0},{length:e,start:zf(t,1,3)}]}else{let e=zf(t,4,7),r=zf(t,1,e-1);n=[{length:e,start:0,glue:[r,e-r]},{length:e,start:zf(t,0,2)}]}return t()<.5&&(n=[n[1],n[0]]),{rods:n,focus:t()<.5?0:1}}var Vf=(e,t={x:0,y:0})=>Array.from({length:e},(e,n)=>[t.x+n,t.y]),Hf=([e,t])=>`${e},${t}`,Uf=e=>e.reduce((e,t)=>e+t,0),Wf=e=>e.glue?Uf(e.glue):e.length;function Gf(e){if(e.kind===`compare`){let t=e.rods.map(Wf),n=(e.want===`longest`?Math.max:Math.min)(...t);return[t.indexOf(n)]}if(e.kind===`longer`)return e.options.flatMap((t,n)=>t>e.base?[n]:[]);if(e.kind===`pair`){let t=Wf(e.rods[e.focus]),n=Wf(e.rods[1-e.focus]);return[t>n?0:t<n?1:2]}return e.kind===`riddle`?e.candidates.flatMap((t,n)=>e.clues.every(e=>Ff(t,e))?[n]:[]):e.kind===`culprit`?e.says.flatMap((t,n)=>If(e.friends,n,t)?[]:[n]):e.kind===`lay`?[e.lays.indexOf(`ok`)]:e.kind===`count`?[e.choices.indexOf(e.units)]:[]}function Kf(e){switch(e.kind){case`compare`:return e.rods.length;case`longer`:return e.options.length;case`pair`:return Rf.length;case`lay`:return e.lays.length;case`count`:return e.choices.length;default:return 0}}var qf=e=>e.kind===`longer`,Jf=e=>e.kind===`stairs`||e.kind===`make`||e.kind===`tile`||e.kind===`riddle`||e.kind===`culprit`;function Yf(e){if(e.kind===`stairs`){let t=e.glue??[];return[...e.placed.map(e=>[e]),...e.lengths.filter(n=>!e.placed.includes(n)&&!t.includes(n)).map(e=>[e]),...t.length?[t]:[]]}if(e.kind===`make`){let t=e.glue??[],n=e.without??[];return[...t.length?[t]:[],...[1,2,3,4,5,6,7,8,9,10].filter(e=>!t.includes(e)&&!n.includes(e)).map(e=>[e])]}return e.kind===`tile`?Array.from({length:10},()=>[1]):[]}var Xf=e=>e.order===`zigzag`?[...e.sequence??e.lengths]:[...e.lengths].sort((t,n)=>e.order===`up`?t-n:n-t),Zf=e=>e.length>=3&&e.every((t,n)=>n===0||(n%2?t>e[n-1]:t<e[n-1]));function Qf(e,t,n=[]){let r=e=>{for(let n=e.length-1;n>0;n--){let r=Math.floor(t()*(n+1));[e[n],e[r]]=[e[r],e[n]]}return e},i=[];for(let e=0;e<30&&(i=r([1,2,3,4,5,6,7,8,9]).slice(0,5),n.length===i.length&&i.every(e=>n.includes(e)));e++);if(e!==`zigzag`)return{lengths:i};let a=[...i].sort((e,t)=>e-t),o=r(a.slice(0,3)),s=r(a.slice(3));return{lengths:i,sequence:[o[0],s[0],o[1],s[1],o[2]]}}function $f(e,t){if(!e.length)return`clip`;let[n,r]=e.slice(-2);return e.length>=2&&n===r?n===`clip`?`white`:`clip`:t()<.5?`clip`:`white`}function ep(e,t,n=[]){let r=e=>{for(let n=e.length-1;n>0;n--){let r=Math.floor(t()*(n+1));[e[n],e[r]]=[e[r],e[n]]}return e},i=e===0?3:4,a=e===0?[!0]:e===1?[!1]:[!0,!1];for(let e=0;e<600;e++){let e=r([1,2,3,4,5,6,7,8,9]),o=a.map((t,n)=>({giver:e[n],longer:t})),s=e.slice(a.length),c=e=>o.every(t=>Ff(e,t)),l=s.filter(c),u=s.filter(e=>!c(e));if(!l.length||u.length<i-1)continue;let d=l[Math.floor(t()*l.length)],f=r([d,...r(u).slice(0,i-1)]);if(!(n.length===f.length&&f.every(e=>n.includes(e))))return{clues:o,candidates:f,answer:d}}return{clues:[{giver:4,longer:!0}],candidates:[2,6,3],answer:6}}function tp(e,t=[]){let n=t=>{for(let n=t.length-1;n>0;n--){let r=Math.floor(e()*(n+1));[t[n],t[r]]=[t[r],t[n]]}return t};for(let r=0;r<400;r++){let r=n([1,2,3,4,5,6,7,8,9]).slice(0,4);if(t.length===r.length&&r.every(e=>t.includes(e)))continue;let i=r.map((t,n)=>{let i=r.map((e,t)=>t).filter(e=>e!==n);return i[Math.floor(e()*i.length)]});if(i.some((e,t)=>i[e]===t))continue;let a=Math.floor(e()*r.length),o=i.map((e,t)=>({about:e,longer:r[e]>r[t]!=(t===a)}));if(Lf(r,o))return{friends:r,says:o,culprit:a}}return{friends:[4,5,3,7],says:[{about:2,longer:!1},{about:0,longer:!0},{about:3,longer:!0},{about:1,longer:!1}],culprit:1}}var np=(e,t)=>({x:e+1,y:ad.height-t});function rp(e,t){let n=e.findIndex((e,n)=>t[n]?.length!==1||t[n][0]!==e);return n<0?e.length:n}var ip=e=>e.flatMap((e,t)=>{if(!e)return[];let n=e.reduce((e,t)=>e+t,0);return[{id:t+1,cells:id(n),...np(t,n),parts:e}]}),ap=ad.width-2;function op(e,t,n){if(e.kind===`stairs`)return sp(e,t);if(e.kind===`make`||e.kind===`tile`){if(!t.length)return{solved:!1,reason:`empty`};let n=e.kind===`make`?e.target:e.length,r=new Set(Vf(n).map(Hf)),i=t.flatMap(e=>e.cells.map(([t,n])=>Hf([e.x+t,e.y+n])));if(i.some(e=>!r.has(e)))return{solved:!1,reason:`over`};if(new Set(i).size!==r.size)return{solved:!1,reason:`short`};let a=e.kind===`make`?e.limit:null;return a&&t.length!==a?{solved:!1,reason:`limit`}:{solved:!0}}if(!n.length)return{solved:!1,reason:`none`};let r=Gf(e);return r.length===n.length&&r.every(e=>n.includes(e))?{solved:!0}:{solved:!1,reason:`pick`}}function sp(e,t){if(!t.length)return{solved:!1,reason:`empty`};if(t.some(e=>e.parts.length>1))return{solved:!1,reason:`glued`};let n=Xf(e);if(t.length<n.length)return{solved:!1,reason:`missing`};let r=t.every(e=>e.cells.every(([e])=>e===0)),i=[...t].sort((e,t)=>e.x-t.x);return!r||i.some((e,t)=>e.x!==np(t,1).x||e.y+e.cells.length!==ad.height)?{solved:!1,reason:`align`}:i.every((e,t)=>e.parts[0]===n[t])?{solved:!0}:{solved:!1,reason:`order`}}var cp=e=>Number.isInteger(e)&&e>=1&&e<=10;function lp(e,t,n){let r=t.flat(),i=(e,t,a)=>{if(t===0)return!n||a.length===n?a:null;for(let n=e;n<r.length;n++)if(r[n]<=t){let e=i(n+1,t-r[n],[...a,r[n]]);if(e)return e}return null};return i(0,e,[])}function up(e,t=ed){return e.flatMap((e,n)=>{let r=`3호 ${n+1}번 문제:`;switch(e.kind){case`stairs`:{let t=e.lengths,n=e.glue??[];if(!t.every(cp)||new Set(t).size!==t.length||t.length>ap||Math.max(...t)>ad.height)return[`${r} 계단 막대는 서로 다른 길이로 계단 판 칸 수 이하여야 해요.`];if(!e.placed.every(e=>t.includes(e))||!n.every(n=>t.includes(n)&&!e.placed.includes(n)))return[`${r} 놓인·붙인 막대가 계단 막대에 없어요.`];let i=e.sequence??[];return e.order===`zigzag`&&(i.length!==t.length||!t.every(e=>i.includes(e))||!Zf(i))?[`${r} 지그재그 계단은 막대를 한 번씩 낮·높 번갈아 세워야 해요.`]:e.placed.length<t.length?[]:[`${r} 놓을 막대가 하나도 없어요.`]}case`compare`:{let n=e.rods.map(Wf);return n.every(cp)&&new Set(n).size===n.length&&e.rods.every(e=>e.start>=0&&e.start+Wf(e)<=t.width)&&n.length>=2?[]:[`${r} 막대는 길이가 서로 다른 2개 이상이고 판 안이어야 해요.`]}case`pair`:return e.rods.every(e=>cp(Wf(e))&&e.start>=0&&e.start+Wf(e)<=t.width)?[]:[`${r} 두 막대는 길이 1~10이고 판 안이어야 해요.`];case`riddle`:{let{clues:t,candidates:n}=e,i=t.map(e=>e.giver);if(!t.length||t.length>2||!i.every(cp)||new Set(i).size!==i.length)return[`${r} 단서 친구는 1~2명, 서로 다른 길이여야 해요.`];if(n.length<3||n.length>4||!n.every(cp)||new Set(n).size!==n.length||n.some(e=>i.includes(e)))return[`${r} 후보는 3~4명, 서로 다른 길이이고 단서 친구와 키가 달라야 해요.`];let a=Gf(e);return a.length===1&&n[a[0]]===e.answer?[]:[`${r} 모든 단서에 맞는 후보가 정확히 하나(수수께끼 친구)여야 해요.`]}case`culprit`:{let{friends:t,says:n}=e;if(t.length!==4||!t.every(cp)||new Set(t).size!==t.length)return[`${r} 친구는 4명, 서로 다른 길이여야 해요.`];if(n.length!==t.length||n.some((e,n)=>!Number.isInteger(e.about)||e.about<0||e.about>=t.length||e.about===n))return[`${r} 친구마다 다른 친구 하나에 대해 말해야 해요.`];let i=Gf(e);return i.length!==1||i[0]!==e.culprit?[`${r} 틀리게 말한 친구(범인)가 정확히 하나여야 해요.`]:Lf(t,n)?[]:[`${r} 한 친구가 누구보다는 길고 누구보다는 짧게 나와야 해요(상대성).`]}case`longer`:{let t=Gf(e);return e.options.every(cp)&&t.length>0&&t.length<e.options.length?[]:[`${r} 기준보다 긴 막대와 아닌 막대가 다 있어야 해요.`]}case`make`:{let n=e.target,i=lp(n,Yf(e),e.limit??null);return n<=t.width&&i?[]:[`${r} 상자 막대로 회색 줄을 채울 수 없어요.`]}case`tile`:return cp(e.length)?[]:[`${r} 잴 길이가 1~10이어야 해요.`];case`lay`:{let t=e.lays;return cp(e.length)&&t.filter(e=>e===`ok`).length===1&&new Set(t).size===t.length?[]:[`${r} 바르게 잰 그림이 하나뿐이고 그림이 서로 달라야 해요.`]}case`count`:{let t=e.choices;return cp(e.units)&&e.units>1&&new Set(t).size===t.length&&t.includes(e.units)?[]:[`${r} 보기에 흰 막대 수가 하나 있어야 해요.`]}}})}var dp=e=>lp(e.target,Yf(e),e.limit??null),fp=e=>e<.5?2*e*e:1-2*(1-e)*(1-e);function pp(e,t,n){let r=document.createElement(`canvas`);r.className=t,r.setAttribute(`aria-hidden`,`true`);let i;try{i=new Lu({canvas:r,antialias:!0,alpha:!0})}catch(e){return console.error(e),null}i.setPixelRatio(Math.min(devicePixelRatio,2)),i.shadowMap.enabled=!0,e.append(r);let a=new Vn;a.add(new Vo(`#ffffff`,`#d9cbb5`,1.6));let o=new is(`#ffffff`,1.6);o.castShadow=!0,o.shadow.mapSize.set(1024,1024),a.add(o,o.target);let s=new Map,c=[],l=0,u=0,d=new $o,f=()=>i.render(a,d),p={canvas:r,renderer:i,scene:a,sun:o,get camera(){return d},set camera(e){d=e},draw:f,tween:(e,t)=>new Promise(r=>{let i=u;if(n()){t(1),f(),r(!0);return}let a=performance.now(),o=n=>{if(i!==u){r(!1);return}let s=Math.min(1,(n-a)/e);t(s),f(),s<1?l=requestAnimationFrame(o):(l=0,r(!0))};l=requestAnimationFrame(o)}),stop(){u++,cancelAnimationFrame(l),l=0},empty(e){e.traverse(e=>{e instanceof Z&&(e.geometry.dispose(),(Array.isArray(e.material)?e.material:[e.material]).forEach(e=>e.dispose()))}),e.clear()},texture(e){let t=s.get(e);return t||(t=new zo().load(e,()=>f()),t.colorSpace=ze,s.set(e,t)),t},rodMaterial(e,t,n={}){return new so({color:`#ffffff`,map:p.texture(cd(e,t)),roughness:.6,...n})},onDispose(e){c.push(e)},dispose(){p.stop(),c.forEach(e=>e()),p.empty(a),s.forEach(e=>e.dispose()),s.clear(),i.dispose(),i.forceContextLoss(),r.remove()}};return p}var mp=`rect, circle, ellipse, line, path, image, text`,hp=450,gp={order:12,pair:12,fill:10,measure:28,riddle:10,culprit:10};function _p(e){let t=e.match(/rgba?\(([^)]+)\)/);if(!t)return null;let[n,r,i,a=`1`]=t[1].split(/[\s,/]+/).filter(Boolean);return Number(a)>.01?{color:new Rn(`rgb(${n}, ${r}, ${i})`),alpha:Number(a)}:null}var vp=e=>{let t=e.match(/rod-art-(\d+)(-up)?/);return t?{n:Number(t[1]),upright:!!t[2]}:null};function yp(e,t){let n=1;for(let r=e;r&&r!==t;r=r.parentElement)n*=Number(getComputedStyle(r).opacity||1);return n}function bp(e,t,n){let r=pp(e,`rl-3d`,n);if(!r)return null;let i=r,{canvas:a,renderer:o,scene:s,sun:c}=i;a.dataset.scene=t,e.classList.add(`rods-3d-on`);let l=new $o;i.camera=l;let u=new jn;s.add(u);let d=jt.degToRad(gp[t]),f=1,p=1,m={left:0,top:0};function h(){let t=e.getBoundingClientRect();m={left:t.left,top:t.top};let n=Math.max(1,Math.round(t.width)),r=Math.max(1,Math.round(t.height));if(n===f&&r===p)return;f=n,p=r,o.setSize(n,r,!1);let i=Math.max(n,r)*3,a=i*.1,s=n/2,u=-r/2+i*Math.tan(d);l.position.set(s,u,i),l.rotation.set(0,0,0),l.updateMatrixWorld();let h=a/i;l.projectionMatrix.makePerspective((0-s)*h,(n-s)*h,(0-u)*h,(-r-u)*h,a,i*2),l.projectionMatrixInverse.copy(l.projectionMatrix).invert();let g=Math.max(n,r);c.position.set(n*.2,g*.6,g*1.2),c.target.position.set(n/2,-r/2,0),Object.assign(c.shadow.camera,{left:-g,right:g,top:g,bottom:-g,near:g*.2,far:g*3}),c.shadow.camera.updateProjectionMatrix();for(let e of y.values())b(e);y.clear()}let g=([e,t])=>new Y(e-m.left,-(t-m.top)),_=new Map,v=(e,t)=>{let n=_.get(e);return n||(n=t(),_.set(e,n)),n},y=new Map,b=e=>e.objects.forEach(e=>{e.removeFromParent(),e.traverse(e=>{if(!(e instanceof Z))return;e.geometry.dispose();let t=e.material.map;t&&w.has(t)&&(t.dispose(),w.delete(t),e.material.dispose())})});function x(e,t,n,r,i){let a=e.map(g),o=new ta,s=e=>a[(e+a.length)%a.length];if(t>.5&&a.length===4){for(let e=0;e<4;e++){let n=s(e),r=s(e-1).clone().sub(n).normalize(),i=s(e+1).clone().sub(n).normalize(),a=n.clone().addScaledVector(r,t),c=n.clone().addScaledVector(i,t);e===0?o.moveTo(a.x,a.y):o.lineTo(a.x,a.y),o.quadraticCurveTo(n.x,n.y,c.x,c.y)}o.closePath()}else o.setFromPoints(a);let c=Math.min(a[0].distanceTo(a[1]??a[0]),a[0].distanceTo(a[a.length-1])),l=Math.min(r*.2,c*.1,3),[u,d,f]=[a[0],a[1]??a[0],a[a.length-1]],p=d.clone().sub(u),m=f.clone().sub(u),h=(e,t)=>{let n=new Y(e,t).sub(u);return new Y(n.dot(p)/(p.lengthSq()||1),1-n.dot(m)/(m.lengthSq()||1))},_=new za(o,{depth:Math.max(.2,r-l*2),bevelEnabled:l>.3,bevelThickness:l,bevelSize:l,bevelOffset:-l,bevelSegments:2,curveSegments:4,UVGenerator:{generateTopUV:(e,t,n,r,i)=>[n,r,i].map(e=>h(t[e*3],t[e*3+1])),generateSideWallUV:(e,t,n,r,i,a)=>[n,r,i,a].map(e=>h(t[e*3],t[e*3+1]))}});_.translate(0,0,n-r+l);let v=new Z(_,i);return v.castShadow=r>2,v.receiveShadow=!0,v}function S(e,t,n,r,i,a=[]){let o=new jn,s=t?e.length:e.length-1;for(let t=0;t<s;t++){let s=g(e[t]),c=g(e[(t+1)%e.length]),l=s.distanceTo(c);if(l<.5)continue;let u=[];if(a.length>=2&&a[0]>.5)for(let e=0;e<l;e+=a[0]+a[1])u.push([e,Math.min(l,e+a[0])]);else u.push([0,l]);for(let[e,t]of u){let a=new Z(new yi(t-e+r*2,r*2,Math.max(1,r)),i),u=s.clone().lerp(c,(e+t)/2/l);a.position.set(u.x,u.y,n+Math.max(1,r)/2),a.rotation.z=Math.atan2(c.y-s.y,c.x-s.x),o.add(a)}}return o}function C(e,t,n,r){let a=e.flatMap(e=>{let t=g(e);return[t.x,t.y,n+.5]}),o=new Z(new Fr().setAttribute(`position`,new Cr(a,3)).setAttribute(`uv`,new Cr([0,1,1,1,1,0,0,0],2)).setIndex([0,2,1,0,3,2]),v(`image|${t}|${r.toFixed(2)}`,()=>new qr({map:i.texture(t),transparent:!0,opacity:r,depthWrite:!1,side:2})));return o.renderOrder=4,o}let w=new Set;function T(e,t){let n=e.getBoundingClientRect(),r=getComputedStyle(e),i=_p(r.fill);if(!i||!n.width||!e.textContent?.trim())return null;let a=document.createElement(`canvas`);a.width=Math.ceil((n.width+8)*2),a.height=Math.ceil((n.height+8)*2);let o=a.getContext(`2d`),s=e.getScreenCTM(),c=parseFloat(r.fontSize)*(s?Math.hypot(s.a,s.b):1);o.scale(2,2),o.fillStyle=`#${i.color.getHexString()}`,o.font=`${r.fontWeight} ${c}px ${r.fontFamily}`,o.textAlign=`center`,o.textBaseline=`middle`,o.fillText(e.textContent.trim(),n.width/2+4,n.height/2+4);let l=new hi(a);l.colorSpace=ze,w.add(l);let u=new Z(new Ga(n.width+8,n.height+8),new qr({map:l,transparent:!0,depthWrite:!1})),d=g([n.left+n.width/2,n.top+n.height/2]);return u.position.set(d.x,d.y,t+1.5),u.renderOrder=5,u}function E(){h();let e=document.querySelector(`style[data-skin3d="eraser"]`);e&&(e.disabled=!0);try{D()}finally{e&&(e.disabled=!1)}}function D(){let t=new Set,n=0,r=0,o=0,s=0,c=[...e.querySelectorAll(`svg`)].filter(e=>!e.parentElement?.closest(`svg`));for(let e of c)if(e.getClientRects().length)for(let a of e.querySelectorAll(mp)){if(a.closest(`defs, pattern, clipPath, mask`)||!a.getClientRects().length)continue;let c=getComputedStyle(a);if(c.display===`none`||c.visibility===`hidden`)continue;let u=yp(a,e),d=a.getScreenCTM();if(u<.02||!d)continue;let h=Math.hypot(d.a,d.b),_=(e,t)=>{let n=new DOMPoint(e,t).matrixTransform(d);return[n.x,n.y]},y=(e,t)=>{let n=parseFloat(c.getPropertyValue(e));return Number.isFinite(n)?n:t},b=vp(c.fill),w=-y(`--t3`,0)*h,E=c.getPropertyValue(`--tint3`).trim();if(a instanceof SVGTextElement){let e=a.getBoundingClientRect(),n=`t|${a.textContent}|${Math.round(e.left)},${Math.round(e.top)}|${c.fill}|${w.toFixed(1)}`;t.add(a),O(a,n,()=>[T(a,w)]);continue}if(a instanceof SVGImageElement){let e=a.x.baseVal.value,n=a.y.baseVal.value,i=a.width.baseVal.value,o=a.height.baseVal.value,s=a.href.baseVal;if(i<=0||o<=0||!s)continue;let c=[_(e,n),_(e+i,n),_(e+i,n+o),_(e,n+o)];r++,t.add(a),O(a,`i|${s}|${c.flat().map(e=>e.toFixed(1))}|${u.toFixed(2)}|${w.toFixed(1)}`,()=>[C(c,s,w,u)]);continue}let D=[],k=!0,A=0,j=[];if(a instanceof SVGRectElement){let e=a.x.baseVal.value,t=a.y.baseVal.value,n=a.width.baseVal.value,r=a.height.baseVal.value;if(n<=0||r<=0)continue;D=[_(e,t),_(e+n,t),_(e+n,t+r),_(e,t+r)],A=Math.min(a.rx.baseVal.value*h,n*h/2,r*h/2)}else if(a instanceof SVGCircleElement||a instanceof SVGEllipseElement){let e=Number(a.getAttribute(`cx`)??0),t=Number(a.getAttribute(`cy`)??0),n=a instanceof SVGCircleElement?a.r.baseVal.value:a.rx.baseVal.value,r=a instanceof SVGCircleElement?n:a.ry.baseVal.value;if(n<=0||r<=0)continue;D=Array.from({length:24},(i,a)=>_(e+n*Math.cos(a/24*Math.PI*2),t+r*Math.sin(a/24*Math.PI*2)))}else if(a instanceof SVGLineElement)D=[_(a.x1.baseVal.value,a.y1.baseVal.value),_(a.x2.baseVal.value,a.y2.baseVal.value)],k=!1;else if(a instanceof SVGPathElement){let e=a.getTotalLength();if(!e)continue;let t=Math.max(8,Math.ceil(e*h/6));D=Array.from({length:t+1},(n,r)=>a.getPointAtLength(e*r/t)).map(e=>_(e.x,e.y)),k=_p(c.fill)!==null;let n=e*h/t*3;j=k?[D]:D.reduce((e,t,r)=>(!r||Math.hypot(t[0]-D[r-1][0],t[1]-D[r-1][1])>n?e.push([t]):e[e.length-1].push(t),e),[])}else continue;let M=k?_p(c.fill):null,N=_p(c.stroke),P=parseFloat(c.strokeWidth)*h;if(!b&&!M&&!(N&&P>=1))continue;let F=y(`--d3`,b?.9:.08)*h,I=c.strokeDasharray===`none`?[]:c.strokeDasharray.split(/[\s,]+/).map(e=>parseFloat(e)*h);b&&n++,N&&P>=1&&(!b||N.alpha>=.7)&&s++;let L=[D.flat().map(e=>e.toFixed(1)).join(`,`),c.fill,c.stroke,E,P.toFixed(1),F.toFixed(1),w.toFixed(1),u.toFixed(2),A.toFixed(1)].join(`|`);if(t.add(a),O(a,L,()=>{let e=[];if(b?e.push(x(D,A,w,F,v(`rod|${b.n}|${b.upright}|${u.toFixed(2)}|${E}`,()=>i.rodMaterial(b.n,b.upright,{transparent:u<.99,opacity:u,...E?{color:E}:{}})))):M&&e.push(x(D,A,w,F,v(`solid|${M.color.getHexString()}|${(M.alpha*u).toFixed(2)}`,()=>new so({color:M.color,roughness:.65,transparent:M.alpha*u<.99,opacity:M.alpha*u})))),N&&P>=1&&(!b||N.alpha>=.7)){let t=v(`line|${N.color.getHexString()}|${(N.alpha*u).toFixed(2)}`,()=>new qr({color:N.color,transparent:N.alpha*u<.99,opacity:N.alpha*u}));(j.length?j:[D]).forEach(n=>e.push(S(n,k&&n.length>2,w,P/2,t,I)))}return e}),b){let e=a.getBoundingClientRect(),t=g([e.left+e.width/2,e.top+e.height/2]),n=new X(t.x,t.y,w).project(l),r=(n.x+1)/2*f+m.left,i=(1-n.y)/2*p+m.top;o=Math.max(o,Math.hypot(r-(e.left+e.width/2),i-(e.top+e.height/2)))}}for(let[e,n]of y)t.has(e)||(b(n),y.delete(e));Object.assign(a.dataset,{rods:String(n),images:String(r),lines:String(s),offset:o.toFixed(1)})}function O(e,t,n){let r=y.get(e);if(r?.sig===t)return;r&&b(r);let i=n().filter(e=>!!e);i.forEach(e=>u.add(e)),y.set(e,{sig:t,objects:i})}let k=0,A=0,j=()=>e.getAnimations({subtree:!0}).some(e=>e.playState===`running`&&e.effect?.target instanceof SVGElement);function M(){A=0,E(),i.draw(),(performance.now()<k||j())&&(A=requestAnimationFrame(M))}let N=()=>{k=performance.now()+hp,A||=requestAnimationFrame(M)},P=new MutationObserver(e=>{e.some(e=>e.target!==a)&&N()});P.observe(e,{subtree:!0,childList:!0,attributes:!0,characterData:!0});let F=new ResizeObserver(N);F.observe(e);let I=[`pointerdown`,`pointermove`,`pointerup`,`transitionrun`,`transitionend`,`animationstart`,`scroll`];return I.forEach(t=>e.addEventListener(t,N,!0)),window.addEventListener(`resize`,N),i.onDispose(()=>{cancelAnimationFrame(A),P.disconnect(),F.disconnect(),I.forEach(t=>e.removeEventListener(t,N,!0)),window.removeEventListener(`resize`,N);for(let e of y.values())b(e);y.clear(),_.forEach(e=>e.dispose()),w.forEach(e=>e.dispose()),e.classList.remove(`rods-3d-on`)}),N(),{canvas:a,dispose:()=>i.dispose()}}var xp={calm:`plpm-calm`},Sp={calm:!1},Cp={};function wp(e){if(e in Cp)return Cp[e];try{let t=localStorage.getItem(xp[e]);return t===null?Sp[e]:t===`on`}catch{return Sp[e]}}var Tp=()=>wp(`calm`)||typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches;typeof document<`u`&&document.documentElement.toggleAttribute(`data-calm`,wp(`calm`));var Ep=[{name:`차례로 세우기`,task:`문제에 맞게 막대를 세로로 세워 차례로 놓아요.`,scene:`order`},{name:`두 막대 견주기`,task:`이 막대가 다른 막대보다 더 긴지, 더 짧은지, 같은지 골라요.`,scene:`pair`},{name:`회색 칸 채우기`,task:`회색 칸에 막대를 이어 놓아 빈틈없이 딱 맞게 채워 봐요. 딱 맞으면 새 회색 칸이 나와요.`,scene:`fill`},{name:`길이 재기`,task:`막대 옆에 클립을 이어 달아 막대가 클립 몇 개만큼인지 재어 봐요.`,scene:`measure`}];function Dp(e,t,n,r,i){let a=i?Ep[i-1]:void 0,o=vd(e,t,ed.height);if(o.back.addEventListener(`click`,n),a&&i)return e.querySelector(`.where`).textContent=`${t.no}호 · ${i}주차 연구실 · ${a.name}`,e.querySelector(`.task`).textContent=a.task,a.scene===`order`?jp(o,e):a.scene===`pair`?Fp(o):a.scene===`fill`?Op(o):Rp(o,e);let s=Dd(ed,()=>l(),[1,2,3,4,5,6,7,8,9,10].map(e=>({parts:[e]}))),c;try{c=_d(o.host,ed,{select:s.select,drop:s.drop,key:s.key},Cd)}catch(e){console.error(e),r(`이 브라우저에서는 놀이판을 열 수 없어요.`);return}function l(){let e=s.placements();c.render(s.pieces,s.selected),o.update({lengths:od(e),placed:e.length,note:s.note,selected:s.selected})}return o.rotate.addEventListener(`click`,()=>s.rotateSelected()),o.tray.addEventListener(`click`,()=>s.traySelected()),o.reset.addEventListener(`click`,()=>s.reset()),l(),()=>{}}function Op(e){let t=e.host.closest(`main`);e.host.dataset.board=t.dataset.board=`fill`;let n=zd(e.host,Tp,e=>m(e),()=>h()),r=bp(e.host,`fill`,Tp),i=()=>Array.from({length:10},(e,t)=>({id:t+1,parts:[t+1],name:`길이 ${t+1} ${nd(t+1).name} 막대`})),a=0,o=[],s=i(),c=``,l=!1,u=0,d=()=>o.reduce((e,t)=>e+t.parts[0],0),f=()=>{a=4+Math.floor(Math.random()*6);let e=1+Math.floor(Math.random()*(20-a-9+1));clearTimeout(u),o=[],s=i(),l=!1,n.load(a,e)},p=()=>{n.render(o.map(e=>e.parts),s),e.update({lengths:[],placed:o.length,note:c,selected:o.length?0:null})};function m(e){let t=s.find(t=>t.id===e);if(l||!t)return;if(d()>=a){c=`회색 칸이 다 찼어요. 맨 끝 막대를 눌러 빼 봐요.`,p();return}o=[...o,t],s=s.filter(t=>t.id!==e);let r=d();if(c=``,r>a){let e=()=>{o=o.slice(0,-1),s=[...s,t].sort((e,t)=>e.id-t.id),l=!1,c=`막대가 회색 칸 밖으로 나와서 상자로 돌아갔어요. 더 짧은 막대를 놓아 봐요.`,p()};if(Tp()){e();return}l=!0,c=`막대가 회색 칸 밖으로 나왔어요.`,p(),n.shake(),u=window.setTimeout(e,800)}else r===a&&(l=!0,c=`딱 맞아요!`,n.shine(()=>{f(),c=`새 회색 칸이 나왔어요. 이번에도 딱 맞게 채워 봐요.`,p()})),p()}function h(){if(l||!o.length)return;let e=o[o.length-1];o=o.slice(0,-1),s=[...s,e].sort((e,t)=>e.id-t.id),c=``,p()}return e.tray.addEventListener(`click`,h),e.reset.addEventListener(`click`,()=>{n.stop(),f(),c=``,p()}),f(),p(),()=>{n.dispose(),clearTimeout(u),r?.dispose()}}var kp=5,Ap=(e,t)=>{for(let n=0;;n++){let r=[...e].sort(()=>Math.random()-.5);if(e.length<2||n>40||r.some((e,n)=>e!==t[n]))return r}};function jp(e,t){let n=e.host.closest(`main`),r=t.querySelector(`.task`);e.host.dataset.board=n.dataset.board=`order`;let i=!0,a=!0,o=[],s=null,c=``,l=0,u=!1,d=Ud(e.host,Tp,{pick:e=>_(e),swap:(e,t)=>v(e,t),cancel:()=>{s=null,g()},done:()=>y()}),f=bp(e.host,`order`,Tp),p=()=>i?`짧은 것부터 차례로 세워요.`:`긴 것부터 차례로 세워요.`,m=()=>[...o].sort((e,t)=>i?e-t:t-e),h=()=>{let e=[1,2,3,4,5,6,7,8,9,10],t=Array.from({length:kp},()=>e.splice(Math.floor(Math.random()*e.length),1)[0]);i=a,a=!a,o=t,o=Ap(t,m()),s=null,u=!1,r.textContent=p(),d.load(kp,p(),i)},g=(t=[],n=[])=>{d.render(o,s,t,n),e.update({lengths:[],placed:null,note:c,selected:s})};function _(e){u||(s===null?(s=e,c=``,g()):s===e?(s=null,g()):v(s,e))}function v(e,t){u||e===t||([o[e],o[t]]=[o[t],o[e]],s=null,c=``,g([[e,t],[t,e]]))}function y(){if(u)return;s=null;let e=m(),t=o.findIndex((t,n)=>t!==e[n]);if(t<0){u=!0,c=`정답이에요! ${i?`짧은 것부터`:`긴 것부터`} 차례로 섰어요.`,l=window.setTimeout(()=>{h(),c=`새 문제예요.`,g()},Tp()?700:1800),g(),d.cheer();return}let n=o.map((e,t)=>t).filter(e=>e>=t),r=()=>{o=[...o.slice(0,t),...Ap(o.slice(t),e.slice(t))],u=!1,c=`순서가 바뀐 곳이 있어요. 틀린 자리부터 다시 섞었어요. 자리를 바꿔 봐요.`,g([],n)};Tp()?r():(u=!0,c=`순서가 바뀐 곳이 있어요.`,g(),d.wobble(n),l=window.setTimeout(r,800))}return e.reset.addEventListener(`click`,()=>{clearTimeout(l),h(),c=``,g()}),h(),g(),()=>{clearTimeout(l),f?.dispose()}}var Mp=[`left`,`right`,`shift`,`up`,`raised`],Np={left:`왼쪽 끝이 맞춰져 있어요. 오른쪽 끝을 견줘 봐요.`,right:`오른쪽 끝이 맞춰져 있어요. 왼쪽 끝을 견줘 봐요.`,shift:`끝이 어긋나 있어요. 한쪽 끝을 맞춘다고 생각하고 견줘 봐요.`,up:`바닥이 맞춰져 있어요. 꼭대기를 견줘 봐요.`,raised:`받침 위에 올라간 막대가 있어요. 바닥을 맞춘다고 생각하고 견줘 봐요.`},Pp=(e,t)=>e+Math.floor(Math.random()*(t-e+1));function Fp(e){let t=e.host.closest(`main`);e.host.dataset.board=t.dataset.board=`pair`,e.host.innerHTML=`<div class="rl-pair"><div class="rods-pair" role="img"></div>
    <div class="rl-answers" role="group" aria-label="답 고르기">${Rf.map((e,t)=>`<button class="rl-answer" type="button" data-answer="${t}" aria-label="이 막대가 ${e}">${e}</button>`).join(``)}</div></div>`;let n=e.host.querySelector(`.rods-pair`),r=[...e.host.querySelectorAll(`.rl-answer`)],i=bp(e.host,`pair`,Tp),a=[1,1],o=0,s=`left`,c=``,l=0,u=!1,d=[],f=1,p=1,m=!1,h=()=>{u=!1,s=Mp[Math.floor(Math.random()*Mp.length)];let e=Pp(4,8),t=Math.random()<.25?e:Pp(2,e-1),r=e-t+Pp(1,2);f=s===`shift`||s===`raised`?e+2:e,d=[{length:e,at:0},{length:t,at:s===`shift`||s===`raised`?r:0}],s===`right`&&(d=d.map(e=>({...e,at:f-e.length}))),Math.random()<.5&&(d=[d[1],d[0]]),a=[d[0].length,d[1].length],o=Math.random()<.5?0:1;let i=e=>e===o?`이 막대`:`다른 막대`;m=s===`up`||s===`raised`,p=Math.max(...d.map(e=>e.at+e.length)),n.classList.toggle(`up`,m),n.dataset.layout=s,n.innerHTML=d.map((e,t)=>{let n=m?`<svg class="rl-pair-svg" viewBox="-.5 -.2 2 ${p+.5}" aria-hidden="true">${e.at?`<rect class="rl-block" x="-.3" y="${p-e.at}" width="1.6" height="${e.at}" rx=".15"/>`:``}<rect class="rs-step" x="0" y="${p-e.at-e.length+.03}" width="1" height="${e.length-.06}" rx=".14" fill="${ud(e.length,!0)}"/><line class="rl-floor" x1="-.5" x2="1.5" y1="${p+.02}" y2="${p+.02}"/></svg>`:`<svg class="rl-pair-svg" viewBox="-.2 -.15 ${f+.4} 1.3" aria-hidden="true"><rect class="rs-step" x="${e.at+.03}" y="0" width="${e.length-.06}" height="1" rx=".14" fill="${ud(e.length)}"/></svg>`;return`<div class="rods-pair-row${t===o?` focus`:``}" data-length="${e.length}"><span>${i(t)}</span>${n}</div>`}).join(``),n.setAttribute(`aria-label`,`이 막대: 길이 ${a[o]}, 다른 막대: 길이 ${a[1-o]}`)},g=()=>e.update({lengths:[],placed:0,note:c,selected:null}),_=()=>{let e=Math.min(...a),t=Math.max(...a),r=s===`right`?f-e:m?p-e:e;n.querySelectorAll(`.rl-pair-svg`).forEach((n,i)=>{let{length:a,at:o}=d[i],c=n.querySelector(`.rs-step`);o&&s===`shift`&&(c.style.transform=`translate(${-o}px, 0px)`),o&&s===`raised`&&(c.style.transform=`translate(0px, ${o}px)`,n.querySelector(`.rl-block`).style.opacity=`0`);let l=[m?`<line class="rl-guide rl-reveal" x1="-.45" x2="1.45" y1="${r}" y2="${r}"/>`:`<line class="rl-guide rl-reveal" x1="${r}" x2="${r}" y1="-.1" y2="1.1"/>`];if(a===t&&t>e){let n=s===`right`?f-t:m?p-t:e;l.push(m?`<rect class="rl-diff rl-reveal" x="0" y="${n}" width="1" height="${t-e}" rx=".14"/>`:`<rect class="rl-diff rl-reveal" x="${n}" y="0" width="${t-e}" height="1" rx=".14"/>`)}let u=document.createElementNS(`http://www.w3.org/2000/svg`,`g`);u.innerHTML=l.join(``),n.append(u)})};return r.forEach((e,t)=>e.addEventListener(`click`,()=>{if(u)return;let n=a[o],r=a[1-o];(n>r?0:n<r?1:2)===t?(u=!0,c=`맞아요! 이 막대가 ${Rf[t]}.`,g(),_(),l=window.setTimeout(()=>{h(),c=`새 막대예요.`,g()},Tp()?700:1600)):(c=`다시 봐요. ${Np[s]}`,g(),e.classList.remove(`rl-nope`),e.offsetWidth,Ad(e,`rl-nope`,Tp))})),e.reset.addEventListener(`click`,()=>{clearTimeout(l),h(),c=``,g()}),h(),g(),()=>{clearTimeout(l),i?.dispose()}}var Ip=[`h`,`v`,`d`],Lp={clip:{task:Ep[3].task,short:`아직 막대 끝까지 닿지 않았어요. 클립을 더 달아 봐요.`,over:`클립이 막대보다 길어요. 클립을 빼 봐요.`},white:{task:`막대 옆에 흰 막대를 이어 놓아 막대가 흰 막대 몇 개만큼인지 재어 봐요.`,short:`아직 막대 끝까지 닿지 않았어요. 흰 막대를 더 놓아 봐요.`,over:`흰 막대가 막대보다 길어요. 흰 막대를 빼 봐요.`}};function Rp(e,t){let n=e.host.closest(`main`),r=t.querySelector(`.task`);e.host.dataset.board=n.dataset.board=`measure`;let i=Pf(e.host,Tp,()=>g(1),()=>g(-1),_),a=bp(e.host,`measure`,Tp),o=0,s=0,c=``,l=0,u=!1,d=null,f=`clip`,p=[],m=()=>{f=$f(p,Math.random),p=[...p.slice(-1),f],r.textContent=Lp[f].task;let e=o;do o=2+Math.floor(Math.random()*9);while(o===e);let t=Ip.filter(e=>e!==d);d=t[Math.floor(Math.random()*t.length)];let n=d===`h`?0:d===`v`?-90:(Math.random()<.5?-1:1)*Pp(30,45);s=0,u=!1,i.load(o,d,n,f)},h=()=>{i.render(s,u),e.update({lengths:[],placed:s,note:c,selected:null})};function g(e){u||s+e<0||s+e>12||(s+=e,c=``,h())}function _(){u||(s===o?(u=!0,c=`딱 맞아요! ${nd(o).name} 막대는 ${Nf[f].name} ${o}개만큼이에요.`,l=window.setTimeout(()=>{m(),c=`새 막대예요.`,h()},Tp()?900:2e3),h(),i.mark(s)):(c=s<o?Lp[f].short:Lp[f].over,h(),i.mark(s)))}return e.reset.addEventListener(`click`,()=>{clearTimeout(l),m(),c=``,h()}),m(),h(),()=>{clearTimeout(l),a?.dispose()}}var zp=1.4,Bp=(e,t,n)=>{let r=Array.from({length:e-1},(e,r)=>`<line class="rod-line" x1="${t+r+1}" y1="${n}" x2="${t+r+1}" y2="${n+1}"/>`).join(``);return`<rect class="rod" x="${t}" y="${n}" width="${e}" height="1" rx=".12" style="--fill:${ud(e)}"/>${r}`},Vp=(e,t)=>`<circle class="seam" cx="${e}" cy="${t+.5}" r=".2"/>`,Hp=(e,t,n)=>`<svg class="rods-figure" viewBox="-0.1 -0.1 ${e+.2} ${t+.2}" aria-hidden="true">${n}</svg>`;function Up(e,t=Math.max(...e.map(e=>e.start+Wf(e)))){let n=e.map((e,t)=>{let n=t*zp;if(!e.glue)return Bp(e.length,e.start,n);let[r,i]=e.glue;return Bp(r,e.start,n)+Bp(i,e.start+r,n)+Vp(e.start+r,n)}).join(``);return Hp(t,(e.length-1)*zp+1,n)}function Wp(e,t,n=e+1){let r=t===`gap`?1.35:t===`overlap`?.7:1,i=t===`shift`?.6:0,a=t===`gap`?Math.ceil(e/r):t===`overlap`?Math.ceil((e-1)/r)+1:e,o=Array.from({length:a},(e,t)=>`<rect class="rod" x="${i+t*r}" y="${zp}" width="1" height="1" rx=".12" style="--fill:${ud(1)}"/>`).join(``);return Hp(n,2.4,Bp(e,0,0)+o)}var Gp=e=>Hp(e,1,Array.from({length:e},(e,t)=>`<rect class="rod" x="${t}" y="0" width="1" height="1" rx=".12" style="--fill:${ud(1)}"/>${t?Vp(t,0):``}`).join(``)),Kp=[{kind:`stairs`,label:`계단 만들기`},{kind:`compare`,label:`길이 비교`},{kind:`longer`,label:`더 긴 막대`},{kind:`pair`,label:`두 막대 견주기`},{kind:`riddle`,label:`수수께끼 친구`},{kind:`culprit`,label:`사이렌 범인 찾기`},{kind:`make`,label:`길이 만들기`},{kind:`tile`,label:`클립 낚시`},{kind:`lay`,label:`바르게 재기`},{kind:`count`,label:`붙은 막대 세기`}],qp=6,Jp=`<svg viewBox="0 0 64 48" aria-hidden="true"><path class="dino-body" d="M6 40c0-12 8-20 20-20h10c4-8 10-12 17-11 6 1 9 6 8 12-1 5-5 8-10 8h-2v11c0 2-2 4-4 4h-3v-7h-14v7h-4c-2 0-3-1-3-3v-4c-5 2-10 4-15 3z"/><circle class="dino-head" cx="51" cy="14" r="9"/><circle class="dino-eye" cx="54" cy="13" r="1.6"/></svg>`;function Yp(e,t,n){let r=u(e,t,Kp,n,{scene:`${t.name} 판`,stage:`<div class="pento-host"></div><div class="rods-show" role="img"></div><div class="rods-dino" hidden>${Jp}<p>꽝!</p></div>`,goal:``,answer:`
          <p class="cubes" role="status"></p>
          <div class="tools rods-tools">
            <button class="act rotate" type="button">${s(`turnRight`)}돌리기</button>
            <button class="act tray" type="button">상자로</button>
            <button class="act unglue" type="button">떼기</button>
            <button class="act reset" type="button">${s(`reset`)}처음부터</button>
          </div>
          <div class="choices" role="group" aria-label="답 고르기">
            ${Array.from({length:qp},(e,t)=>`<button class="choice" type="button" data-choice="${t}"></button>`).join(``)}
          </div>`}),{find:i,all:a,main:o,back:c,next:l,check:d,picks:f,weeks:p}=r,m=document.createElement(`p`);m.className=`rods-count`,m.setAttribute(`role`,`status`),i(`.stage`).append(m);let h={week:-1,total:0,cleared:0},g=(e,t,r={added:0,cleared:0})=>{let i=p.findIndex((t,n)=>e>=t.first&&(n===p.length-1||e<p[n+1].first)),a=p[i].first,o=i===p.length-1?n.length:p[i+1].first,s=o-a+r.added,c=Array.from({length:o-a},(e,t)=>a+t).filter(e=>t.has(e)).length+(t.has(e)?r.added:r.cleared),l=`${p[i].week}주차 별 ${s}개 중 ${c}개 얻었어요`;if(m.setAttribute(`aria-label`,l),h.week===i&&h.total===s&&h.cleared===c)return;let u=h.week===i&&!Tp(),d=e=>u&&e<c&&e>=h.cleared;m.innerHTML=`<span class="rods-count-text">${l}</span>`+Array.from({length:s},(e,t)=>{let n=t<c,r=d(t)?` await`:``,i=u&&t>=h.total?` grow`:``;return`<span class="rods-star${n?` filled`:``}${r}${i}" aria-hidden="true"></span>`}).join(``),Array.from({length:s},(e,t)=>t).filter(d).forEach((e,t)=>_(e,t*160)),h={week:i,total:s,cleared:c}},_=(e,t)=>{let n=()=>m.querySelectorAll(`.rods-star`)[e],r=()=>{let e=n();e&&(e.classList.remove(`await`),e.classList.add(`pop`),v(e))},a=n()?.getBoundingClientRect(),o=i(`.stage`).getBoundingClientRect();if(!a||!a.width||typeof document.body.animate!=`function`){r();return}m.dataset.flights=String(Number(m.dataset.flights??0)+1);let s=document.createElement(`div`);s.className=`rods-star-fly`,s.setAttribute(`aria-hidden`,`true`),s.innerHTML=`<span class="rods-star filled"></span>`;let c=o.left+o.width/2,l=o.top+o.height*.45;s.style.left=`${c}px`,s.style.top=`${l}px`,document.body.append(s);let u=a.left+a.width/2-c,d=a.top+a.height/2-l,f=a.width/96;s.animate([{transform:`scale(0) rotate(-40deg)`,opacity:0,offset:0},{transform:`scale(1.15) rotate(8deg)`,opacity:1,offset:.28},{transform:`scale(1) rotate(0deg)`,opacity:1,offset:.45},{transform:`translate(${u}px, ${d}px) scale(${f}) rotate(360deg)`,opacity:1,offset:1}],{duration:1e3,delay:t,easing:`cubic-bezier(.45, 0, .3, 1)`,fill:`both`}).finished.then(r,r).finally(()=>s.remove())},v=e=>{let t=e.getBoundingClientRect(),n=t.left+t.width/2,r=t.top+t.height/2,i=document.createElement(`span`);i.className=`rods-star-ring`,i.setAttribute(`aria-hidden`,`true`),i.style.left=`${n}px`,i.style.top=`${r}px`,document.body.append(i),window.setTimeout(()=>i.remove(),500);for(let e=0;e<6;e++){let t=document.createElement(`span`);t.className=`rods-star-spark`,t.setAttribute(`aria-hidden`,`true`),t.style.left=`${n}px`,t.style.top=`${r}px`,document.body.append(t);let i=e/6*Math.PI*2,a=26+e%2*8;t.animate([{transform:`translate(0, 0) scale(1)`,opacity:1},{transform:`translate(${Math.cos(i)*a}px, ${Math.sin(i)*a}px) scale(.3)`,opacity:0}],{duration:450,easing:`ease-out`,fill:`forwards`}).finished.finally(()=>t.remove())}};o.classList.add(`pento`,`rods`,`rods-play`);let y=i(`.pento-host`),b=i(`.rods-show`),x=i(`.cubes`),S=i(`.rods-dino`),C=i(`.task`),w=i(`.rods-tools`),T=i(`.choices`),E=a(`.choices button`),D=i(`.tray`),O=i(`.rotate`),k=i(`.reset`),A=i(`.unglue`),j=e=>`${nd(e).name} 막대`,M=null;function N(e){b.innerHTML=``,b.removeAttribute(`aria-label`);let t=Kf(e);if(E.forEach((e,n)=>{e.hidden=n>=t,e.innerHTML=``,e.removeAttribute(`aria-label`)}),e.kind===`pair`){let t=Math.max(...e.rods.map(e=>e.start+Wf(e)));b.innerHTML=`<div class="rods-pair">${e.rods.map((n,r)=>`<div class="rods-pair-row${r===e.focus?` focus`:``}" data-length="${Wf(n)}"><span>${r===e.focus?`이 막대`:`다른 막대`}</span>${Up([n],t)}</div>`).join(``)}</div>`;let n=e=>e.glue?`붙은 막대(${e.glue.map(j).join(`+`)})`:j(e.length);b.setAttribute(`aria-label`,`이 막대: ${n(e.rods[e.focus])}, 다른 막대: ${n(e.rods[1-e.focus])}`),Rf.forEach((e,t)=>{E[t].textContent=e,E[t].setAttribute(`aria-label`,`이 막대가 ${e}`)})}else if(e.kind===`compare`){let t=e.rods,n=Math.max(...t.map(e=>e.start+(e.glue?e.glue[0]+e.glue[1]:e.length)));b.innerHTML=Up(t),b.setAttribute(`aria-label`,`막대 ${t.length}개, 위부터 ${t.map(e=>e.glue?`붙은 막대`:j(e.length)).join(`, `)}`),t.forEach((e,t)=>{E[t].innerHTML=`${Up([e],n)}<span>${t+1}번 막대</span>`,E[t].setAttribute(`aria-label`,`${t+1}번 막대, ${e.glue?`붙은 막대(${e.glue.map(j).join(`+`)})`:j(e.length)}`)})}else if(e.kind===`longer`){let t=e.base,n=e.options,r=Math.max(t,...n);b.innerHTML=Up([{length:t,start:0}],r),b.setAttribute(`aria-label`,`기준 ${j(t)}`),n.forEach((e,t)=>{E[t].innerHTML=`${Up([{length:e,start:0}],r)}<span>${t+1}번 막대</span>`,E[t].setAttribute(`aria-label`,`${t+1}번 막대, ${j(e)}`)})}else if(e.kind===`lay`){let t=e.length;b.innerHTML=Up([{length:t,start:0}]),b.setAttribute(`aria-label`,`잴 막대 ${j(t)}`),e.lays.forEach((e,n)=>{E[n].innerHTML=`${Wp(t,e)}<span>${n+1}번</span>`,E[n].setAttribute(`aria-label`,`${n+1}번 그림`)})}else e.kind===`count`&&(b.innerHTML=Gp(e.units),b.setAttribute(`aria-label`,`쿵쿵이가 붙인 흰 막대 덩어리`),e.choices.forEach((e,t)=>{E[t].textContent=`${e}개`}));let n=e.kind===`stairs`||e.kind===`make`?!!e.glue:e.kind===`count`||(e.kind===`compare`||e.kind===`pair`)&&e.rods.some(e=>e.glue);S.hidden=!n,n&&(S.classList.remove(`bump`),S.offsetWidth,S.classList.add(`bump`))}return{host:y,back:c,next:l,check:d,picks:f,weeks:p,tray:D,rotate:O,reset:k,unglue:A,choices:E.map((e,t)=>({button:e,value:t})),update({index:e,note:t,solved:i,done:a,placed:o,picked:s,selected:c,glued:l,problem:u=n[e],bonus:d}){let f=u,p=Jf(f);(r.update({index:e,note:t,solved:i,busy:!1,done:a})||f!==M)&&(N(f),M=f),C.textContent!==f.text&&(C.textContent=f.text),g(e,a,d),y.hidden=x.hidden=w.hidden=!p,b.hidden=p,T.hidden=Kf(f)===0,T.setAttribute(`aria-label`,qf(f)?`답 모두 고르기`:`답 고르기`),x.textContent=f.kind===`make`?`세운 막대 ${o}개`:f.kind===`stairs`?`계단 ${f.lengths.length}칸 · 놓은 막대 ${o}개`:f.kind===`tile`?`이은 클립 ${o}개`:``,E.forEach((e,t)=>e.setAttribute(`aria-pressed`,String(s.includes(t)))),[D,O].forEach(e=>e.setAttribute(`aria-disabled`,String(c===null||i))),A.setAttribute(`aria-disabled`,String(!l||i)),k.setAttribute(`aria-disabled`,String(i))}}}var Xp=12,Zp=9;function Qp(e){let t=0,n=0,r=[],i=[];return{levels:e.map(e=>{let a=e.length,o=e[0]<=e[a-1],s=a>2&&e.every((t,n)=>n===0||n===a-1||Math.sign(t-e[n-1])!==Math.sign(e[n+1]-t)),c=a>1&&e[1]<e[0]?-1:1,l=a>1&&e[a-1]<e[a-2]?-1:1,u=n+c-e[0],d=u+e[a-1]+l,f=e.map((e,n)=>({length:e,cx:t+1.5+n,top:0-(u+e)})),p={x0:t,n:a,up:o,zigzag:s,entry:n,base:u,goalHeight:d,columns:f,goal:{x:t+a+2,y:0-d}};return i.push(r.length),r.push({x:t+.5,y:0-n},...f.map(e=>({x:e.cx,y:e.top})),p.goal),t+=a+2,n=d,p}),path:r,start:i}}function $p(e,t,n,r){e.innerHTML=`<div class="rs-sky" role="img"><svg class="rs-svg" viewBox="0 -9 ${Xp} ${Zp}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><g class="rs-world"><g class="rs-land"></g><g class="rs-steps"></g><g class="rs-slot"><rect class="rs-slot-mark" rx=".12"/></g></g></svg></div>
    <div class="rs-tray" role="group" aria-label="막대 상자"></div>`;let i=e.querySelector(`.rs-sky`),a=e.querySelector(`.rs-svg`),o=a.querySelector(`.rs-world`),s=a.querySelector(`.rs-land`),c=a.querySelector(`.rs-steps`),l=a.querySelector(`.rs-slot`),u=e.querySelector(`.rs-tray`),d=Kd(o,t),f=Qp([[1]]),p=-1,m=[],h=!1,g=Md(u,i,n,()=>a);c.addEventListener(`click`,e=>{let t=e.target.closest(`.rs-take`);t&&r(Number(t.dataset.slot))});let _=(e,t,n)=>{let r=rp(t,n);return f.start[e]+r+ +(r===t.length)};return{load(e,n,r){f=Qp(e),s.innerHTML=f.levels.map((e,t)=>{let n=(e,t,n)=>`<rect class="rs-hill" x="${e}" y="${-n}" width="${t}" height="${n+40}" rx=".25"/><rect class="rs-ground" x="${e}" y="${-n-.15}" width="${t}" height=".3" rx=".1"/>`;return`<g class="rs-level"><rect class="rb-water" x="${e.x0+1}" y="${-e.base-.1}" width="${e.n}" height="40"/>
          ${t===0?n(-6,7,e.entry):``}${n(e.x0+e.n+1,2,e.goalHeight)}
          <rect class="rs-goal-zone" x="${e.x0+e.n+1.1}" y="${-e.goalHeight-.14}" width="1.8" height=".14" rx=".07"/>
          <g transform="translate(${e.goal.x+.3} ${e.goal.y})"><line class="rs-flag-pole" x1="0" x2="0" y1="0" y2="-2.2"/><path class="rs-flag" d="M0 -2.2 L1.1 -1.85 L0 -1.5 Z"/></g>
          ${e.zigzag?e.columns.map(e=>`<rect class="rs-stone" x="${e.cx-.42}" y="${e.top-.12}" width=".84" height=".24" rx=".12"/>`).join(``):``}</g>`}).join(``);let i=_(n,e[n],r);(n===0||p!==n-1)&&d.place(f.path[i],i),p=n,m=r,h=!1,g.rise(t)},bump(e,n){let r=f.levels[e].columns[n];d.bump({x:r.cx,y:r.top}),Ad(c.querySelector(`.rs-take[data-slot="${n}"]`),`rs-wobble`,t)},render({flights:e,current:n,placed:r,tray:a,fixed:s}){let u=e[n],p=_(n,u,r),v=p===f.start[n]+u.length+1,y=v&&!h&&!t(),b=(e,t,n,r,i=null)=>{let a=-(t+n.reduce((e,t)=>e+t,0)),o=i===null?`"`:` rs-wave" style="--i:${i}"`,s=n.map((t,n)=>{let r=`<rect class="rs-step${o} x="${e-.46}" y="${a}" width=".92" height="${t}" rx=".12" fill="${ud(t,!0)}"/>${n?`<circle class="seam" cx="${e}" cy="${a}" r=".2"/>`:``}`;return a+=t,r}).join(``);return r===null?s:`<g class="rs-take" data-slot="${r}">${s}</g>`},x=new Map([...c.querySelectorAll(`.rs-take`)].map(e=>[Number(e.dataset.slot),e]));c.innerHTML=f.levels.slice(0,n+1).map((e,t)=>e.columns.map((i,a)=>t<n?b(i.cx,e.base,[i.length],null):r[a]?b(i.cx,e.base,r[a],s[a]?null:a,y?a:null):``).join(``)).join(``),r.forEach((e,n)=>{e&&!m[n]?Ad(c.querySelector(`.rs-take[data-slot="${n}"]`),`rs-drop`,t):!e&&m[n]&&jd(x.get(n),c,t)}),m=r,h=v;let S=f.levels[n],C=r.findIndex(e=>!e);if(l.style.display=C<0?`none`:``,C>=0){let e=l.querySelector(`rect`);e.setAttribute(`x`,String(S.columns[C].cx-.44)),e.setAttribute(`y`,String(-S.base-.5)),e.setAttribute(`width`,`.88`),e.setAttribute(`height`,`.5`)}d.stepTo(f.path,p);let w=f.path[p];o.style.transform=`translate(${Math.min(0,Xp*.32-w.x)}px, ${-9*.3-w.y}px)`,i.dataset.arrived=String(v),i.setAttribute(`aria-label`,v?`길이 이어졌어요. 주인공이 목표 지역에 도착했어요.`:`막대 ${u.length}개로 목표 지역까지 길을 만들어요. ${rp(u,r)}칸을 건너왔어요.`),g.render(a)},hero:d}}var em=new X;function tm(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;em.copy(t),em[r]=0,em.normalize();let l=.5*o/(o+s),u=1-em.angleTo(e)/c;return Math.sign(em[n])===1?u*l:s/(o+s)+l+l*(1-u)}var nm=class e extends yi{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new X,c=new X,l=new X(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new X,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=tm(m,c,`z`,`y`,i,n),f[a+1]=1-tm(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-tm(m,c,`z`,`y`,i,n),f[a+1]=1-tm(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-tm(m,c,`x`,`z`,i,e),f[a+1]=tm(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-tm(m,c,`x`,`z`,i,e),f[a+1]=1-tm(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-tm(m,c,`x`,`y`,i,e),f[a+1]=1-tm(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=tm(m,c,`x`,`y`,i,e),f[a+1]=1-tm(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},rm=4,im=1.6,am=18,om=500,sm=18,cm=700,lm=300,um=600,dm=450,fm=320,pm=-.4;function mm(e,t){let n=pp(e,`rb-3d`,t);if(!n)return null;let r=n,{canvas:i,renderer:a,scene:o,sun:s,draw:c,tween:l,stop:u}=r,d=new $o(am,1,.5,400);r.camera=d,s.position.set(-6,14,10),s.target.position.set(0,0,0),Object.assign(s.shadow.camera,{left:-16,right:16,top:16,bottom:-8,near:1,far:60});let f=new jn,p=new jn,m=new jn;o.add(f,p,m);let h=(e,t={})=>new so({color:e,roughness:.7,...t}),g=(e,t,n,r,i=0)=>{let a=new Z(e,t);return a.position.set(n,r,i),a.castShadow=a.receiveShadow=!0,a},_=e=>r.empty(e);m.add(g(new bi(.3,.25,6,12),h(`#3F6FB8`),0,.43)),m.add(g(new Ja(.34,20,14),h(`#FBEAD2`),0,1.02)),[-.11,.11].forEach(e=>m.add(g(new Ja(.05,8,6),h(`#2B2A4C`),e,1.05,.31)));let v=1,y=1,b=1,x=0,S=[],C=0,w={pos:new X,look:new X},T={pos:new X,look:new X},E=()=>{d.position.lerpVectors(w.pos,T.pos,x),d.lookAt(new X().lerpVectors(w.look,T.look,x))},D=()=>{y=Math.max(1,e.clientWidth),b=Math.max(1,e.clientHeight),a.setSize(y,b,!1),d.aspect=y/b,d.updateProjectionMatrix();let t=v+8+.6,n=v/2,r=Math.tan(jt.degToRad(am/2)),i=Math.max(7,t/2/d.aspect)/r;w.pos.set(n,4,i),w.look.set(n,4,0);let o=jt.degToRad(sm),s=o/2;T.look.copy(w.look),T.pos.set(n+i*Math.sin(o)*Math.cos(s),4+i*Math.sin(s),i*Math.cos(o)*Math.cos(s)),E()},O=new ResizeObserver(()=>{D(),c()});O.observe(e),r.onDispose(()=>O.disconnect());let k=(e,t)=>m.position.set(e,t,0),A=(e,t)=>{let n=x;return i.dataset.camera=e?`reward`:`front`,l(t,t=>{x=n+(e-n)*fp(t),E()})},j=(e,t=0,n=0)=>{p.rotation.z=e,p.position.set(n,t,0)},M=()=>{p.updateMatrixWorld(),i.dataset.rodLeftY=new X(-.5,0,0).applyMatrix4(p.matrixWorld).y.toFixed(2),i.dataset.waterY=String(pm)},N=async e=>{if(t())return;let n=new jn,r=h(`#ffffff`,{transparent:!0}),i=[-.6,-.25,.1,.45,.8].map(e=>new X(e,1.1+Math.abs(e)*-.4,e*7%1*.4));i.forEach(()=>n.add(new Z(new Ja(.09,8,6),r))),n.position.set(e,pm,0),o.add(n),await l(dm,e=>{n.children.forEach((t,n)=>t.position.set(i[n].x*e,i[n].y*Math.sin(Math.PI*e),i[n].z)),r.opacity=1-e}),_(n),n.removeFromParent(),c()},P=new jn,F=new jn;P.add(g(new yi(.9,.58,.62),h(`#a0672f`),0,.29)),P.add(g(new yi(.94,.1,.66),h(`#f2c230`,{metalness:.3,roughness:.4}),0,.4)),F.add(g(new yi(.94,.22,.66),h(`#8d5a3b`),0,.11,.33)),F.add(g(new yi(.16,.14,.06),h(`#f2c230`,{metalness:.3,roughness:.4}),0,.02,.67)),F.position.set(0,.58,-.33),P.add(F);let I=new jn,L=new jn,ee=h(`#222831`),te=h(`#1f3b73`,{metalness:.2,roughness:.45}),ne=g(new Ja(.26,16,12),ee,0,0);ne.scale.set(1.35,1,1),I.add(ne);let R=g(new Ja(.17,12,10),h(`#f7f5f0`),.06,-.06,.12);R.scale.set(1.3,1,.8),I.add(R),I.add(g(new Ja(.16,14,10),ee,.34,.18));let z=g(new Ci(.045,.2,8),h(`#3a3a3a`),.55,.16);z.rotation.z=-Math.PI/2,I.add(z),I.add(g(new Ja(.03,8,6),h(`#ffffff`),.42,.23,.12));let B=g(new yi(.5,.05,.16),te,-.5,.1);B.rotation.z=.35,I.add(B),[-.2,.2].forEach(e=>L.add(g(new yi(.4,.04,.3),te,-.04,.1,e))),I.add(L);let V=()=>new X(v+2.3,0,.25),H=()=>V().add(new X(0,.95,0)),re=(e,t,n,r)=>l(n,n=>{I.position.lerpVectors(e,t,n).y+=Math.sin(Math.PI*n)*r,L.rotation.x=Math.sin(n*Math.PI*10)*.7}),U=async()=>{if(t())return;let e=new jn,n=h(`#f2c230`,{transparent:!0,emissive:`#f2c230`,emissiveIntensity:.6}),r=Array.from({length:7},(e,t)=>new X(Math.cos(t*.9)*.6,1+t%3*.3,Math.sin(t*.9)*.3));r.forEach(()=>e.add(new Z(new Wa(.08),n))),e.position.copy(V()).add(new X(0,.6,0)),o.add(e),await l(600,t=>{e.children.forEach((e,n)=>{e.position.copy(r[n]).multiplyScalar(fp(t)),e.rotation.y=t*6}),n.opacity=1-t*t}),_(e),e.removeFromParent(),c()};return{setReward(e,t){P.removeFromParent(),I.removeFromParent(),F.rotation.x=0,e&&(P.position.copy(V()),o.add(P)),e&&t&&(I.position.copy(H()),I.rotation.y=0,L.rotation.x=0,o.add(I)),c()},async steal(e){if(t())P.removeFromParent(),I.removeFromParent(),c(),e();else{if(!I.parent){let e=V().add(new X(4,7,0));if(I.position.copy(e),o.add(I),!await re(e,H(),500,.4))return}P.removeFromParent(),P.position.set(-.05,-.95,0),I.add(P),await re(H(),V().add(new X(6,6,0)),700,.3)&&(I.remove(P),I.removeFromParent(),c(),e())}},async openChest(e){if(I.parent){if(!t()&&!await re(I.position.clone(),V().add(new X(6,6,0)),500,.3))return;I.removeFromParent()}await l(400,e=>{F.rotation.x=-1.9*fp(e)})&&(U(),e())},load(e){u(),v=e,_(f);let t=e=>{f.add(g(new yi(rm,2.7,im),h(`#b98a5e`),e+rm/2,-1.65)),f.add(g(new yi(rm,.3,im),h(`#8cc37a`),e+rm/2,-.15))};t(-4),t(v);let n=g(new yi(v+8,2.6,im*.9),h(`#8fc4ec`,{transparent:!0,opacity:.75,roughness:.2}),v/2,-1.7);n.castShadow=!1,f.add(n);let r=new jn;r.add(g(new Si(.04,.04,2.2,8),h(`#2b2a4c`),0,1.1));let a=new ta([new Y(0,2.2),new Y(1.1,1.85),new Y(0,1.5)]);r.add(g(new Ka(a),h(`#e8594f`,{side:2}),0,0)),r.position.set(v+rm-1,0,0),f.add(r),k(-2,0),i.dataset.hero=`start`,x=0,i.dataset.camera=`front`,i.dataset.result=`none`,j(0),C=0,delete i.dataset.rodLeftY,D(),c()},render(e){_(p),S=[];let t=0,n=new jn;e.forEach((i,a)=>{let o=a===e.length-1?n:p;i.forEach(e=>{let n=g(new nm(.92,e-.04,.92,2,.1),r.rodMaterial(e,!0,{transparent:!0}),-.5,t+e/2);o.add(n),S.push(n),t+=e})}),p.add(n);let i=e.length>C;C=e.length,c(),i&&l(260,e=>{n.position.y=(1-fp(e))*.7})},async topple(e,n){if(u(),i.dataset.result=e,await l(cm,e=>j(-Math.PI/2*e*e))&&(e!==`short`||await l(lm,e=>j(-Math.PI/2-.17*e,-2*e)))){if(e===`long`){let e=Math.min(v*.7,Math.max(1.2,v-.3)),t=Math.asin(Math.min(.95,1.4/e)),n={x:v-e*Math.cos(t),y:-e*Math.sin(t)};if(!await l(um,e=>{let r=e*e;j(-Math.PI/2+t*r,n.y*r,n.x*r)}))return;N(n.x+.3)}if(M(),e===`exact`){if(!t()&&!await A(1,om))return;let e=[[-2,0],[v/2,.96],[v+1.5,0]];for(let t=1;t<e.length;t++){let[n,r]=e[t-1],[i,a]=e[t];if(!await l(fm*1.5,e=>k(n+(i-n)*e,r+(a-r)*e+Math.sin(Math.PI*e)*.7)))return}i.dataset.hero=`across`}n()}},standUp(){u(),j(0),i.dataset.result=`none`,delete i.dataset.rodLeftY,S.forEach(e=>{e.material.opacity=1}),x?A(0,400):c()},async clear(e){await l(300,e=>S.forEach(t=>{t.material.opacity=1-e}))&&(_(p),S=[],C=0,c(),e())},dispose(){[P,I].forEach(_),r.dispose()}}}var hm=4,gm=700;function _m(e,t,n,r){e.innerHTML=`<div class="rs-sky rb-sky" role="img"><svg class="rs-svg" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><g class="rb-land"></g><g class="rb-tower"></g></svg></div>
    <div class="rs-tray" role="group" aria-label="막대 상자"></div>`;let i=e.querySelector(`.rs-sky`),a=e.querySelector(`.rs-svg`),o=a.querySelector(`.rb-land`),s=a.querySelector(`.rb-tower`),c=Md(e.querySelector(`.rs-tray`),i,n,()=>a),l=Kd(a,t),u=mm(i,t);u&&i.classList.add(`rb-3d-on`);let d=1,f=null,p=!1,m=!1,h=null,g=0;s.addEventListener(`click`,e=>{!p&&e.target.closest(`.rb-top`)&&r()});let _=()=>{p=m=!1,f?.cancel(),f=null,h?.cancel(),h=null,s.style.transform=``,s.classList.remove(`short`,`long`),u?.standUp()};return{load(e){d=e,_(),a.setAttribute(`viewBox`,`-4.3 -11 ${d+8+.6} 14`),o.innerHTML=`<rect class="rb-water" x="-4" y=".4" width="${d+8}" height="3"/>
        <rect class="rs-hill" x="-4" y="0" width="${hm}" height="3" rx=".15"/><rect class="rs-hill" x="${d}" y="0" width="${hm}" height="3" rx=".15"/>
        <rect class="rs-ground" x="-4" y="-.15" width="${hm}" height=".3" rx=".1"/><rect class="rs-ground" x="${d}" y="-.15" width="${hm}" height=".3" rx=".1"/>
        <g transform="translate(${d+hm-1} 0)"><line class="rs-flag-pole" x1="0" x2="0" y1="0" y2="-2.2"/><path class="rs-flag" d="M0 -2.2 L1.1 -1.85 L0 -1.5 Z"/></g>`,l.place({x:-2,y:0},0),g=0,c.rise(t),u?.load(d)},render(e,n){!p&&!m&&_();let r=0,a=e.map((t,n)=>{let i=t.reduce((e,t)=>e+t,0);r-=i;let a=r,o=t.map((e,t)=>{let n=`<rect class="rs-step" x="-.96" y="${a}" width=".92" height="${e}" rx=".12" fill="${ud(e,!0)}"/>${t?`<circle class="seam" cx="-.5" cy="${a}" r=".2"/>`:``}`;return a+=e,n}).join(``);return`<g class="${n===e.length-1?`rb-top rs-take`:``}">${o}</g>`}),o=s.querySelector(`.rb-top`);s.innerHTML=a.join(``),e.length>g?Ad(s.querySelector(`.rb-top`),`rs-drop`,t):e.length<g&&jd(o,s,t),g=e.length;let l=-r;i.dataset.height=String(l),i.setAttribute(`aria-label`,`강 폭만큼 다리를 만들어요. 탑 높이 ${e.length?`막대 ${e.length}개`:`없음`}.`),c.render(n),u?.render(e)},topple(e,n){f?.cancel(),p=m=!0,s.classList.toggle(`short`,e===`short`),s.classList.toggle(`long`,e===`long`);let r=`rotate(90deg)`,i=`translate(0px, 2px) rotate(100deg)`,a=e===`short`?i:r,o=()=>{p=!1,s.style.transform=a,e===`exact`&&l.stepTo([{x:-2,y:0},{x:d/2,y:-1},{x:d+1.5,y:0}],2),n()};if(u){u.topple(e,o);return}if(t()||typeof s.animate!=`function`){f=null,o();return}let c=[{transform:`rotate(0deg)`},{transform:r,easing:`ease-in`},...e===`short`?[{transform:i}]:[]],h=f=s.animate(c,{duration:gm+(e===`short`?300:0),easing:`ease-in`,fill:`forwards`});h.finished.then(()=>{f===h&&(o(),h.cancel(),f=null)},()=>{})},clear(e){let n=()=>{h=null,s.innerHTML=``,g=0,e()};if(u){u.clear(n);return}if(t()||typeof s.animate!=`function`){n();return}let r=h=s.animate([{opacity:1},{opacity:0}],{duration:300,easing:`ease-in`,fill:`forwards`});r.finished.then(()=>{h===r&&(n(),r.cancel())},()=>{})},setReward(e,t){i.dataset.chest=e?`waiting`:`none`,i.dataset.magpie=e&&t?`perched`:`none`,o.querySelector(`.rb-reward`)?.remove(),e&&o.insertAdjacentHTML(`beforeend`,`<g class="rb-reward" transform="translate(${d+1.85} 0)"><g class="rb-chest"><rect class="rb-box" y="-.58" width=".9" height=".58" rx=".08"/><rect class="rb-lid" y="-.8" width=".9" height=".22" rx=".08"/></g>
        ${t?`<g class="rb-magpie"><ellipse class="rb-bird" cx=".45" cy="-1.1" rx=".36" ry=".24"/><circle class="rb-bird" cx=".85" cy="-1.28" r=".16"/><ellipse class="rb-belly" cx=".5" cy="-1.04" rx=".2" ry=".12"/></g>`:``}</g>`),u?.setReward(e,t)},steal(e){let t=()=>{o.querySelector(`.rb-reward`)?.remove(),i.dataset.chest=`stolen`,i.dataset.magpie=`gone`,e()};i.dataset.magpie=`flying`,u?u.steal(t):t()},openChest(e){let t=()=>{o.querySelector(`.rb-magpie`)?.remove(),o.querySelector(`.rb-lid`)?.setAttribute(`transform`,`translate(.1 -.35) rotate(-35)`),i.dataset.chest=`open`,i.dataset.magpie=`none`,e()};u?u.openChest(t):t()},standUp:_,dispose(){u?.dispose()},hero:l}}function vm(e,t,n,r){e.innerHTML=`<div class="rs-sky rd-sky cu-sky" role="group" aria-label="틀리게 말한 범인 찾기"><svg class="rs-svg" preserveAspectRatio="xMidYMid meet">
      <g class="rd-floor"></g><g class="cu-siren" aria-hidden="true"><rect class="cu-base" x="-1.1" y=".55" width="2.2" height=".5" rx=".15"/>
        <path class="cu-red" d="M-1 .55 a1 1 0 0 1 1 -1 v1 z"/><path class="cu-blue" d="M0 -.45 a1 1 0 0 1 1 1 h-1 z"/></g>
      <g class="cu-friends"></g><g class="rd-measure"></g></svg></div>`;let i=e.querySelector(`.rs-sky`),a=e.querySelector(`.rs-svg`),o=a.querySelector(`.rd-floor`),s=a.querySelector(`.cu-siren`),c=a.querySelector(`.cu-friends`),l=a.querySelector(`.rd-measure`),u=Qd(i,a),d=u.layer,f=null,p=new Map,m=0,h=qd,g=e=>2+(h-qd)/2+e*h;function _(e){let t=i.clientWidth||600,n=i.clientHeight||400,r=()=>g(e.friends.length-1)+2.6+(h-qd)/2,o=h;h=qd;let s=Math.min(t/(r()+.6),n/18),c={need:2,wide:r(),high:14,badge:1,bodyTop:e=>e};for(let i=0;i<4;i++){h=Math.max(qd,52/s);let i=r(),o=46/s,l=e=>Math.max(e,o),u=Math.max(.95,o),d=Math.max(1.8,o),f=Math.max(...e.friends.map(e=>l(e)+Math.max(.75+d,.2+m/s)))+1.9,p=.25+u+.45;c={need:o,wide:i,high:f,badge:u,bodyTop:l},a.setAttribute(`viewBox`,`-.6 ${-f} ${i+.6} ${f+p}`);let g=Math.min(t/(i+.6),n/(f+p));if(Math.abs(g-s)<.2)break;s=g}return d.style.setProperty(`--s`,String(h)),h!==o&&(p=new Map),c}let v=e=>g(e)+1.15,y=(e,t)=>e.checking!==null&&e.says[e.checking].about===t?v(e.checking):g(t),b=(e,t,n)=>{let r=e.says[t],i=e.friends[r.about],a=r.longer?`길어`:`짧아`,o=e.found&&t===e.culprit?`들켰다~ 헤헤`:e.claim===t?`나는 맞게 말했어!`:``,s=o?`<b class="lf-say ${e.claim===t?`lf-long`:`lf-short`}">${o}</b>`:$d(`<img class="cu-mini" src="${cd(i,!0)}" alt="" style="--k:${(.7+i*.13).toFixed(2)}">`,r.longer),c=o?`${Zd(e.friends[t])}: ${o}`:`${Zd(e.friends[t])}의 말: ${nf(Zd(i))} 나보다 ${a}. 눌러서 키를 대 봐요`;return{x:g(t),y:-n.bodyTop(e.friends[t])-.2,html:`<div class="cu-bubble rd-bubble${o?` rd-replied`:``}" data-say="${t}" role="button" tabindex="0" aria-label="${c}">${s}</div>`}},x=(e,t,n)=>({x:g(t),y:.25,html:`<button class="cu-accuse" type="button" data-accuse="${t}" style="--w:${Math.max(2.9,n.need).toFixed(2)};--h:${n.badge.toFixed(2)}" aria-label="${Zd(e.friends[t])} 친구가 범인이야!"${e.found?` aria-disabled="true"`:``}>범인이야!</button>`}),S=e=>{let t=e?.closest(`[data-accuse], [data-say]`);return t?(t.dataset.accuse===void 0?n(Number(t.dataset.say)):r(Number(t.dataset.accuse)),!0):!1};i.addEventListener(`click`,e=>{S(e.target)}),i.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&!(e.target instanceof HTMLButtonElement)&&S(e.target)&&e.preventDefault()});let C={load(e){p=new Map,f=null,s.classList.remove(`cu-flash`,`cu-off`),e&&(s.getBoundingClientRect(),s.classList.add(`cu-flash`)),i.dataset.siren=`on`},render(e){let n=_(e);o.innerHTML=`<rect class="lf-stage" x="-.6" y="0" width="${n.wide+.6}" height="${.25+n.badge+.45}"/>`,s.setAttribute(`transform`,`translate(${n.wide/2-.3} ${-n.high+.7})`),e.found&&s.classList.add(`cu-off`),i.dataset.siren=e.found?`off`:`on`,c.innerHTML=e.friends.map((t,r)=>{let i=e.checking===r&&!If(e.friends,r,e.says[r])?`<g class="cu-sweat"><path class="cu-drop" d="M.62 ${-t+.1} q.17 .28 0 .38 q-.17 -.1 0 -.38z"/><path class="cu-drop" d="M-.66 ${-t+.3} q.14 .23 0 .31 q-.14 -.08 0 -.31z"/></g>`:``,a=e.found&&r===e.culprit?`<ellipse class="cu-blush" cx="-.27" cy="${-t+.88}" rx=".13" ry=".08"/><ellipse class="cu-blush" cx=".27" cy="${-t+.88}" rx=".13" ry=".08"/>`:``;return`<g class="lf-at" transform="translate(${y(e,r)} 0)"><g class="cu-friend" data-friend="${r}" data-length="${t}">
          <rect class="lf-hit" data-say="${r}" x="${-Math.max(1.4,n.need)/2}" y="${-n.bodyTop(t)}" width="${Math.max(1.4,n.need)}" height="${n.bodyTop(t)}" fill="transparent"/>${tf(t)}${i}${a}</g></g>`}).join(``);let r=document.activeElement instanceof HTMLElement&&i.contains(document.activeElement)?document.activeElement.dataset:null,a=r?.accuse===void 0?r?.say===void 0?``:`.rd-talk [data-say="${r.say}"]`:`[data-accuse="${r.accuse}"]`,d=u([...e.friends.map((t,r)=>b(e,r,n)),...e.friends.map((t,r)=>x(e,r,n))]);if(a&&i.querySelector(a)?.focus(),e.checking!==null){let n=g(e.checking),r=e.friends[e.checking],i=e.friends[e.says[e.checking].about],a=!t()&&f?.checking!==e.checking;l.innerHTML=`<g class="lf-tops${a?` lf-later`:``}"><line class="lf-top" x1="${n-1.1}" x2="${n+2.3}" y1="${-r}" y2="${-r}"/><line class="lf-top lf-top-base" x1="${n-1.1}" x2="${n+2.3}" y1="${-i}" y2="${-i}"/></g>`}else l.innerHTML=``;t()||e.friends.forEach((t,n)=>{let r=p.get(n),i=y(e,n);if(r===void 0||Math.abs(r-i)<.01)return;let a=r-i;c.querySelector(`.cu-friend[data-friend="${n}"]`)?.animate?.([{transform:`translate(${a}px, 0px)`},{transform:`translate(${a/2}px, -.5px)`},{transform:`none`}],{duration:360,easing:`ease-in-out`})}),p=new Map(e.friends.map((t,n)=>[n,y(e,n)])),i.dataset.checking=e.checking===null?``:String(e.checking),i.dataset.claim=e.claim===null?``:String(e.claim),i.dataset.found=String(e.found),f=e,d>m+1&&(m=d,C.render(e))}},w=0;return new ResizeObserver(()=>{w||=requestAnimationFrame(()=>{w=0,m=0,f&&C.render(f)})}).observe(i),C}function ym(e,t){switch(t){case`none`:return`답을 골라요.`;case`pick`:return e.kind===`lay`?`흰 막대 사이에 틈이나 겹친 곳이 없는지 봐요.`:e.kind===`count`?`별 자국 사이 흰 칸을 하나씩 세어 봐요.`:`막대 끝을 맞춰 보면 알 수 있어요.`;case`empty`:return e.kind===`stairs`?`막대를 끌어 다음 계단 자리에 세워요.`:e.kind===`tile`?`클립 달기를 눌러 낚싯줄을 만들어요.`:`막대를 끌어 회색 줄에 놓아요.`;case`over`:return e.kind===`tile`?`흰 막대가 막대 밖으로 나왔어요.`:`회색 줄 밖으로 나온 막대가 있어요.`;case`short`:return e.kind===`tile`?`아직 덮지 않은 칸이 있어요.`:`아직 회색 줄이 남았어요.`;case`limit`:return`막대 ${e.kind===`make`?e.limit:``}개로 만들어요.`;case`glued`:return`붙은 막대를 떼어서 놓아요.`;case`missing`:return`아직 놓지 않은 막대가 있어요.`;case`align`:return`막대를 세워 바닥에 붙이고, 둘째 칸부터 빈틈없이 나란히 세워요.`;case`order`:return e.kind===`stairs`&&e.order===`zigzag`?`자리마다 디딤돌 높이에 맞는 막대를 세워요.`:e.kind===`stairs`&&e.order===`down`?`긴 막대부터 왼쪽에 세워요.`:`짧은 막대부터 왼쪽에 세워요.`}}var bm=`삐뽀삐뽀! 틀리게 말한 친구가 있어요. 범인을 찾아요!`;function xm(e,t,n,r,i,a,o){let s=Yp(e,t,n),c=r,l=[],u=!1,d=Dd(ed,()=>U(),[]),f=n[r],p=()=>f,m=e=>e.kind===`stairs`?`stairs`:e.kind===`make`?`bridge`:e.kind===`tile`?`fish`:e.kind===`riddle`?`riddle`:e.kind===`culprit`?`culprit`:`rows`,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=null,E=null,D=0,O=null,k=n.flatMap((e,t)=>e.kind===`stairs`?[t]:[]),A={up:`섬 사이에 막대를 세워 계단을 놓아요. 건너편 섬 높이를 봐요.`,down:`이번 섬은 더 낮아요. 건너편 섬 높이를 보고 어떤 막대부터 세울지 생각해요.`,zigzag:`섬 높이가 오르락내리락해요. 자리마다 디딤돌 높이에 맞는 막대를 세워요.`},j=new Map,M=n.flatMap((e,t)=>e.kind===`riddle`?[t]:[]),N=[],P=e=>{let t=ep(Math.max(0,M.indexOf(e)),Math.random,N),r=n[e];N=t.candidates;let i={kind:`riddle`,text:r.text,...t};return up([i]).length?r:i},F=[],I=e=>{let t=tp(Math.random,F),r=n[e];F=t.friends;let i={kind:`culprit`,text:r.text,...t};return up([i]).length?r:i},L=[],ee=[],te=e=>{let t=k.indexOf(e);if(t===0||!L.length){let e=[`down`,`zigzag`,[`up`,`down`,`zigzag`][Math.floor(Math.random()*3)]];e.sort(()=>Math.random()-.5),L=[`up`,...e]}let r=L[t]??`up`,i=Qf(r,Math.random,ee);ee=i.lengths;let a=i.sequence??[...i.lengths].sort((e,t)=>r===`down`?t-e:e-t),o=t===2?{glue:[a[1],a[2]]}:{},s={kind:`stairs`,text:t===2?`쿵쿵이가 계단 막대 두 개를 꽝! 붙였어요. 떼어서 써요. ${A[r]}`:A[r],order:r,lengths:i.lengths,placed:[],...i.sequence?{sequence:i.sequence}:{},...o};return up([s]).length?n[e]:s},ne=n.map(e=>e.kind).lastIndexOf(`make`),R={added:0,wins:0,problem:null},z=()=>{let e=f.kind===`make`?f.target:0;for(let t=0;t<50;t++){let t=5+Math.floor(Math.random()*4),n={kind:`make`,text:`까치를 따라가요! 강 폭과 같은 막대가 없어요. 다른 막대를 이어 세워 다리를 만들어요.`,target:t,without:[t]};if(t!==e&&!up([n]).length)return n}return n[ne]},B=0,V=s.host.closest(`main`),H=e=>{S?.dispose(),S=null,_?.dispose(),s.host.replaceChildren(),h=g=_=v=x=w=null,y=e,s.host.dataset.board=V.dataset.board=e,e===`stairs`?g=$p(s.host,Tp,ie,oe):e===`bridge`?_=_m(s.host,Tp,le,ue):e===`fish`?v=kf(s.host,Tp,ye,be):e===`riddle`?(x=of(s.host,Tp,e=>me(e)),S=bp(s.host,`riddle`,Tp)):e===`culprit`?(w=vm(s.host,Tp,e=>_e(e),e=>ve(e)),S=bp(s.host,`culprit`,Tp)):h=_d(s.host,ed,{select:e=>{u?U():d.select(e)},drop:(e,t)=>{u?U():d.drop(e,t)},key:(e,t)=>{u||d.key(e,t)}},Cd)};try{H(m(p()))}catch(e){console.error(e),o(`이 브라우저에서는 놀이판을 열 수 없어요.`);return}let re=e=>e.length>1?`쿵쿵이가 붙인 막대(${e.map(e=>nd(e).name).join(`+`)})`:`길이 ${e[0]} ${nd(e[0]).name} 막대`;function U(){if(C&&x&&f.kind===`riddle`){x.render({clues:f.clues,candidates:f.candidates,checking:C.checking,step:C.step,asked:C.asked,verdicts:C.verdicts,found:C.found}),s.update({index:c,note:C.note,solved:u,done:i,placed:0,picked:l,selected:null,glued:!1,problem:f});return}if(T&&w&&f.kind===`culprit`){w.render({friends:f.friends,says:f.says,checking:T.checking,claim:T.claim,found:T.found,culprit:f.culprit}),s.update({index:c,note:T.note,solved:u,done:i,placed:0,picked:l,selected:null,glued:!1,problem:f});return}if(b&&v){v.render(b.clips,b.busy||u),s.update({index:c,note:b.note,solved:u,done:i,placed:b.clips,picked:l,selected:null,glued:!1,problem:f});return}if(E&&_){_.render(E.stack.map(e=>e.parts),E.tray),s.update({index:c,note:E.note,solved:u,done:i,placed:E.stack.length,picked:l,selected:null,glued:E.tray.some(e=>e.parts.length>1),problem:f,bonus:c===ne?{added:R.added,cleared:R.wins}:void 0});return}if(O&&g){let e={...O,placed:O.slots.map(e=>e?.parts??null)};g.render(e);let t=O.tray.some(e=>e.parts.length>1);s.update({index:c,note:O.note,solved:u,done:i,placed:O.slots.filter(Boolean).length,picked:l,selected:null,glued:t,problem:f});return}h.render(d.pieces,d.selected);let e=d.pieces.find(e=>e.id===d.selected);s.update({index:c,note:d.note,solved:u,done:i,placed:d.placements().length,picked:l,selected:d.selected,glued:(e?.parts.length??0)>1,problem:f})}function ie(e){if(u||!O||O.busy)return;let t=O.tray.find(t=>t.id===e),n=O.slots.findIndex(e=>!e);if(!t||n<0)return;if(t.parts.length>1){se(t);return}O.slots[n]=t,O.tray=O.tray.filter(t=>t.id!==e),O.note=``;let r=O.slots.map(e=>e?.parts??null),i=rp(O.want,r);i===O.want.length?Ce():i>n?U():Tp()?(ae(i),U()):(O.busy=!0,U(),g?.bump(O.current,n),D=window.setTimeout(()=>{O&&(O.busy=!1,ae(i),U())},800))}function ae(e){if(!O)return;let{slots:t,fixed:n}=O,r=t.filter((t,r)=>r>=e&&!!t&&!n[r]);O.slots=t.map((t,r)=>r>=e&&!n[r]?null:t),O.tray=[...O.tray,...r]}function oe(e){if(u||!O||O.busy)return;let t=O.slots[e];t&&!O.fixed[e]&&(O.slots[e]=null,O.tray=[...O.tray,t],O.note=``,U())}function W(e){clearTimeout(B),n[e].kind!==`stairs`||e===c&&j.has(e)||j.set(e,te(e)),n[e].kind!==`riddle`||e===c&&j.has(e)||j.set(e,P(e)),n[e].kind!==`culprit`||e===c&&j.has(e)||j.set(e,I(e)),c=e,l=[],u=!1,e!==ne&&(R={added:0,wins:0,problem:null});let t=e===ne&&R.problem?R.problem:j.get(e)??n[e];f=t.kind===`pair`?{...t,...Bf(t.mode,Math.random)}:t,clearTimeout(D);let r=p();if(m(r)!==y&&H(m(r)),E=b=C=T=null,r.kind===`culprit`)T={checking:null,claim:null,found:!1,note:bm,busy:!1},O=null,w.load(!Tp()),U();else if(r.kind===`riddle`)C={checking:null,step:0,asked:null,verdicts:[],found:null,note:``,busy:!1},O=null,x.load(),U();else if(r.kind===`tile`)b={clips:0,note:``,busy:!1},O=null,v.load(r.length),U();else if(r.kind===`make`){let t=Yf(r);E={stack:[],tray:t.map((e,t)=>({id:t+1,parts:e,name:re(e)})),note:``,next:t.length+1,busy:!1},O=null,_.load(r.target),_.setReward(e===ne,e===ne&&R.added>0),U()}else if(r.kind===`stairs`){let e=Xf(r),t=r.placed,n=Yf(r).filter(e=>e.length>1||!t.includes(e[0])),i=e=>e.reduce((e,t)=>e+t,0)*7%11,a=[e],o=e.map(e=>t.includes(e));O={want:e,flights:a,current:0,fixed:o,note:``,next:n.length+1,busy:!1,slots:e.map((e,t)=>o[t]?{id:-(t+1),parts:[e],name:re([e])}:null),tray:[...n].sort((e,t)=>i(e)-i(t)).map((e,t)=>({id:t+1,parts:e,name:re(e)}))},g.load(a,0,O.slots.map(e=>e?.parts??null)),U()}else O=null,h.setShadow(null),d=Dd(ed,()=>U(),Yf(r).map(e=>({parts:e,at:null}))),U()}function se(e){if(!O)return;let[t,...n]=e.parts,r={id:e.id,parts:[t],name:re([t])},i={id:O.next++,parts:n,name:re(n)};O.tray=O.tray.flatMap(t=>t.id===e.id?[r,i]:[t]),O.note=`막대를 떼었어요.`,U()}function ce(){if(!O)return;let e=O.tray.find(e=>e.parts.length>1);e?se(e):(O.note=`붙은 막대가 없어요.`,U())}function le(e){if(u||!E||E.busy)return;let t=E.tray.find(t=>t.id===e);t&&(E.stack=[...E.stack,t],E.tray=E.tray.filter(t=>t.id!==e),E.note=``,U())}function ue(){if(u||!E||E.busy||!E.stack.length)return;let e=E.stack[E.stack.length-1];E.stack=E.stack.slice(0,-1),E.tray=[...E.tray,e],E.note=``,U()}function de(){if(!E)return;let e=E.tray.find(e=>e.parts.length>1);if(!e){E.note=`붙은 막대가 없어요.`,U();return}let[t,...n]=e.parts;E.tray=E.tray.flatMap(r=>r.id===e.id?[{id:e.id,parts:[t],name:re([t])},{id:E.next++,parts:n,name:re(n)}]:[r]),E.note=`막대를 떼었어요.`,U()}function fe(e){if(!E||E.busy)return;let t=0,n=op(e,E.stack.map((e,n)=>{let r=e.parts.reduce((e,t)=>e+t,0),i={id:n+1,cells:rd(r),x:t,y:0,parts:e.parts};return t+=r,i}),[]);if(!n.solved&&(n.reason===`empty`||n.reason===`limit`)){E.note=n.reason===`empty`?`막대를 눌러 왼쪽 섬 끝에 세워요.`:ym(e,n.reason),U();return}let r=n.solved?`exact`:n.reason===`over`?`long`:`short`;E.busy=!0,E.note=``,U(),_.topple(r,()=>{if(!E)return;if(r===`exact`&&c!==ne){E.busy=!1,u=!0,i.add(c),E.note=`정답이에요! 다리가 딱 맞아요.`,U();return}if(r===`exact`){pe();return}let e=r===`short`?`다리가 짧아서 물에 빠졌어요.`:`다리가 너무 길어요.`,t=()=>_?.clear(()=>{E&&(E.tray=[...E.tray,...E.stack].sort((e,t)=>e.id-t.id),E.stack=[],E.busy=!1,_?.standUp(),E.note=`${e} 막대가 상자로 돌아왔어요. ${r===`short`?`더 길게`:`더 짧게`} 다시 쌓아 봐요.`,U())});Tp()?t():(E.note=e,U(),D=window.setTimeout(t,1300))})}function pe(){if(!E||!_)return;R.wins++,E.note=`정답이에요! 다리가 딱 맞아요.`,U();let e=new URLSearchParams(location.search).get(`rodsThief`);R.added<2&&(e===`always`||e!==`never`&&Math.random()<.35)?_.steal(()=>{E&&(R.added++,E.note=`까치가 보물 상자를 물고 날아갔어요! 한 번 더 다리를 놓아 따라가요.`,U(),D=window.setTimeout(()=>{R.problem=z(),W(ne)},Tp()?600:1800))}):_.openChest(()=>{E&&(E.busy=!1,u=!0,i.add(c),E.note=`정답이에요! 보물 상자를 열었어요!`,U())})}function me(e){if(!C||C.busy||C.found!==null||f.kind!==`riddle`)return;let t=f,n=t.candidates[e],r=t.clues.findIndex(e=>!Ff(n,e)),a=t.clues.map((e,t)=>r<0||t<r?`yes`:t===r?`no`:null),o=()=>{let e=t.clues[r].giver;return`${nf(Xd[n-1])} ${Xd[e-1]}보다 ${n>e?`길어요`:`짧아요`}. 다른 친구를 찾아봐요.`},s=()=>{C&&(Object.assign(C,{checking:null,found:e,asked:e,verdicts:a,busy:!1,note:`찾았어요! ${rf(n,t.clues)}`}),u=!0,i.add(c),U())},l=()=>{C&&(Object.assign(C,{checking:null,asked:e,verdicts:a,busy:!1,note:o()}),U())};if(Tp()){r<0?s():l();return}Object.assign(C,{busy:!0,asked:e,verdicts:t.clues.map(()=>null),note:``});let d=n=>{C&&(Object.assign(C,{checking:e,step:n}),U(),D=window.setTimeout(()=>{if(!C)return;C.verdicts=a.map((e,t)=>t<=n?e:null),U();let e=n===t.clues.length-1;D=window.setTimeout(()=>{C&&(a[n]===`no`?(l(),C.verdicts=a):e?s():d(n+1))},a[n]===`no`?1e3:650)},450))};d(0)}let he=(e,t)=>{let n=e.friends[e.says[t].about],r=e.friends[t];return`${nf(Xd[n-1])} ${Xd[r-1]}보다 ${n>r?`길어요`:`짧아요`}.`},ge=()=>{T&&!Tp()&&(T.busy=!0,D=window.setTimeout(()=>{T&&!T.found&&(Object.assign(T,{checking:null,claim:null,busy:!1}),U())},2160))};function _e(e){if(!T||T.busy||T.found||f.kind!==`culprit`)return;let t=If(f.friends,e,f.says[e]);Object.assign(T,{checking:e,claim:null,note:`${t?`맞아요.`:`어? 말과 달라요!`} ${he(f,e)}`}),U(),ge()}function ve(e){!T||T.busy||T.found||f.kind!==`culprit`||(e===f.culprit?(Object.assign(T,{checking:e,claim:null,found:!0,note:`범인을 찾았어요! ${he(f,e)}`}),u=!0,i.add(c),U()):(Object.assign(T,{checking:e,claim:e,note:`"나는 맞게 말했어!" 다른 친구를 찾아봐요.`}),U(),ge()))}function ye(){u||!b||b.busy||b.clips>=12||(b.clips++,b.note=``,U())}function be(){!u&&b&&!b.busy&&b.clips&&(b.clips--,b.note=``,U())}function xe(e){if(!b||b.busy)return;let t=op(e,Array.from({length:b.clips},(e,t)=>({id:t+1,cells:rd(1),x:t,y:0,parts:[1]})),l);if(!t.solved&&t.reason===`empty`){b.note=ym(e,t.reason),U();return}let n=t.solved?`exact`:t.reason===`over`?`long`:`short`;b.busy=!0,b.note=``,U(),v.play(n,()=>{b&&(b.busy=!1,n===`exact`?(u=!0,i.add(c),b.note=`정답이에요! 물고기까지 클립 ${e.length}개만큼이에요.`,U()):(b.busy=!0,b.note=n===`short`?`낚싯줄이 짧아 물고기에 닿지 않았어요. 클립을 더 달아 봐요.`:`낚싯줄이 너무 길어 물고기를 지나쳤어요. 클립을 빼 봐요.`,U(),D=window.setTimeout(()=>v?.retract(()=>{b&&(b.busy=!1,U())}),Tp()?600:1300)))})}let Se=e=>{e!==c&&e<n.length&&W(e)};function Ce(){if(u||O?.busy)return;if(E){fe(p());return}if(b){xe(p());return}let e=p(),t=op(e,O?ip(O.slots.map(e=>e?.parts??null)):d.placements(),l),n=e=>{O?O.note=e:d.setNote(e)};if(t.solved){u=!0,i.add(c),n(`정답이에요!`);let e=k[k.indexOf(c)+1];O&&e!==void 0&&(B=window.setTimeout(()=>W(e),Tp()?500:1800))}else n(e.kind===`stairs`&&t.reason===`order`?e.order===`zigzag`?`섬 높이가 오르락내리락해요. 자리마다 높이에 맞는 막대를 세워요.`:e.order===`down`?`건너편 섬이 더 낮아요. 긴 막대부터 세워 내려가요.`:`건너편 섬이 더 높아요. 짧은 막대부터 세워 올라가요.`:ym(e,t.reason));U()}function we(e){u||(l=p().kind===`longer`?l.includes(e)?l.filter(t=>t!==e):[...l,e]:[e],b?b.note=``:d.setNote(``),U())}return s.back.addEventListener(`click`,a),s.picks.forEach((e,t)=>e.addEventListener(`click`,()=>Se(t))),s.weeks.forEach(({button:e,first:t})=>e.addEventListener(`click`,()=>Se(t))),s.next.addEventListener(`click`,()=>Se(c+1)),s.check.addEventListener(`click`,Ce),s.rotate.addEventListener(`click`,()=>{!u&&y===`rows`&&d.rotateSelected()}),s.tray.addEventListener(`click`,()=>{!u&&y===`rows`&&d.traySelected()}),s.unglue.addEventListener(`click`,()=>{u||O?.busy||(O?ce():E?de():d.unglueSelected())}),s.reset.addEventListener(`click`,()=>{u||W(c)}),s.choices.forEach(({button:e,value:t})=>e.addEventListener(`click`,()=>we(t))),W(r),()=>{clearTimeout(B),clearTimeout(D),_?.dispose(),S?.dispose()}}var Sm=.6,Cm=.15,wm=.5,Tm=e=>Math.min(1,Math.max(0,e));function Em(e){return typeof e==`number`&&Number.isFinite(e)?Tm(e):wm}function Dm(e,t){return Tm(e+Cm*(t-Sm))}function Om(e,t,n){let r=e.map(e=>e.score),i=Math.min(...r),a=Math.max(...r)-i||1,o=r.map(e=>Math.exp(8*t*(e-i)/a)),s=n()*o.reduce((e,t)=>e+t,0);for(let t=0;t<e.length;t++)if((s-=o[t])<0)return e[t].move;return e.at(-1).move}var km=e=>e.charCodeAt(e.length-1)-44032,Am=e=>{let t=km(e);return t>=0&&t<=11171&&t%28!=0},jm=(e,t,n)=>Am(e)?t:n,Mm=()=>new URLSearchParams(location.search).has(`demo`);function Nm(e,t,n){if(!Mm())return()=>{};let r=document.createElement(`aside`);r.className=`demo-panel`,r.setAttribute(`aria-label`,`시연 버튼`),r.innerHTML=`<button type="button" class="demo-toggle" aria-expanded="true">시연 · ${t}</button><div class="demo-body"></div>`;let i=r.querySelector(`.demo-body`),a=r.querySelector(`.demo-toggle`),o=new Map,s=[];for(let e of n){let t=e.group??``;if(!o.has(t)){let e=document.createElement(`div`);e.className=`demo-row`,t&&(e.innerHTML=`<span>${t}</span>`),o.set(t,e),i.append(e)}let n=document.createElement(`button`);n.type=`button`,n.textContent=e.label,n.addEventListener(`click`,()=>{(!e.enabled||e.enabled())&&e.run(),c()}),o.get(t).append(n),s.push([e,n])}let c=()=>s.forEach(([e,t])=>{t.disabled=!!e.enabled&&!e.enabled()});a.addEventListener(`click`,()=>{let e=i.hidden;i.hidden=!e,a.setAttribute(`aria-expanded`,String(e))}),r.hidden=!new URLSearchParams(location.search).has(`demo`);let l=e=>{e.key===`F2`&&(e.preventDefault(),r.hidden=!r.hidden,r.hidden||c())};window.addEventListener(`keydown`,l),e.append(r),c();let u=window.setInterval(()=>{r.hidden||c()},300);return()=>{clearInterval(u),window.removeEventListener(`keydown`,l),r.remove()}}function Pm(e,t,n,r){let i=Math.min(3,Math.max(0,t-1)),a=document.createElement(`div`);a.className=`reward-piece`,a.setAttribute(`role`,`img`);let o=`${n?`${n} `:``}${t}주차 퍼즐 조각을 얻었어요`;a.setAttribute(`aria-label`,o),a.innerHTML=`<div class="rp-board">${[0,1,2,3].map(e=>`<div class="rp-slot q${e}" data-slot="${e}">${e===i?``:e+1}</div>`).join(``)}</div>
    <div class="rp-fly q${i}" aria-hidden="true"></div><p class="rp-text">${o}!</p>`,e.append(a);let s=a.querySelector(`.rp-fly`),c=a.querySelector(`.rp-slot[data-slot="${i}"]`),l=()=>{c.classList.add(`got`),s.remove(),a.dataset.done=`true`};return r?(l(),a):(requestAnimationFrame(()=>{let e=s.getBoundingClientRect(),t=c.getBoundingClientRect();s.style.setProperty(`--dx`,`${t.left+t.width/2-(e.left+e.width/2)}px`),s.style.setProperty(`--dy`,`${t.top+t.height/2-(e.top+e.height/2)}px`),s.style.setProperty(`--to`,String(t.width/Math.max(1,e.width))),s.classList.add(`go`),s.addEventListener(`animationend`,l,{once:!0})}),a)}var Fm=8,Im=4,Lm=48,Rm=260;function zm(e){let t=0;return e.map((e,n)=>{let r=[...e].sort((e,t)=>e-t),i=n%2==1,a=r.map((e,n)=>({n:e,x:i?Lm-(n+1)*Fm:n*Fm,y:t-e*Im,w:Fm,h:e*Im})),o=a.map(e=>({x:e.x+Fm/2,y:e.y})),s=Math.min(...a.map(e=>e.y));return t=s,{bars:a,steps:o,stand:o[o.length-1],top:s}})}function Bm(e,t,n,r=120){let i=zm(t),a=i[i.length-1].top-30,o=document.createElement(`div`);o.className=`rr-climb`,o.setAttribute(`role`,`img`);let s=`<g transform="translate(${Lm/2} ${a+10})"><g class="rr-castle"><ellipse rx="26" ry="8" cy="12" fill="#fff"/><rect x="-10" y="-8" width="20" height="18" rx="2" fill="#f2c46b"/><rect x="-14" y="-14" width="7" height="12" fill="#e2774c"/><rect x="7" y="-14" width="7" height="12" fill="#e2774c"/><path d="M0 -8v-14l9 4-9 4" fill="#e8594f"/></g></g>`,c=i.flatMap((e,t)=>e.bars.map(e=>`<rect class="rr-step" data-flight="${t}" x="${e.x}" y="${e.y}" width="${e.w-1}" height="${e.h}" rx="1.5" style="--fill:${ud(e.n,e.h>e.w)}"/>`)).join(``),l=`<rect class="rr-wall" x="-4" y="${a}" width="56" height="${-a}" rx="4"/>`;o.innerHTML=`<svg viewBox="-8 ${-r+10} 64 ${r}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><g class="rr-world">${l}${s}${c}<line x1="-8" x2="56" y1="0" y2="0" class="rr-ground"/><g class="rr-kid"><circle r="4" cy="-4" fill="#5b8ee6"/><circle r="2.6" cy="-10.5" fill="#fbead2"/></g></g></svg>`,e.append(o);let u=o.querySelector(`.rr-world`),d=o.querySelector(`.rr-kid`),f={x:-4,y:0},p={x:Lm/2,y:a+4},m=0,h=e=>`translate(${e.x}px, ${e.y}px)`,g=e=>`translate(0px, ${Math.max(0,-e.y-r*.35)}px)`,_=e=>e===0?f:e>=i.length?p:i[e-1].stand;function v(e){o.querySelectorAll(`.rr-step`).forEach(t=>t.classList.toggle(`done`,Number(t.dataset.flight)<e));let t=_(e);if(!(n||o.dataset.calm===`true`||typeof d.animate!=`function`)&&e>m){let n=[_(m),...i.slice(m,e).flatMap(e=>e.steps),...e>=i.length?[p]:[]],r=Rm*(n.length-1);d.animate(n.map(e=>({transform:h(e)})),{duration:r,easing:`linear`}),u.animate([{transform:g(_(m))},{transform:g(t)}],{duration:r,easing:`ease-in-out`})}d.style.transform=h(t),u.style.transform=g(t),m=e,o.dataset.cleared=String(e),o.classList.toggle(`arrive`,e>=i.length),o.setAttribute(`aria-label`,e>=i.length?`구름 성에 도착했어요`:`계단 ${e}단 / ${i.length}단`)}return v(0),n&&(o.dataset.calm=`true`),{element:o,set:v}}var Vm=45e3,Hm=[{id:`glue-stairs`,week:1,label:`박치기`,text:`쿵쿵이가 막대 두 개를 붙였어요! 떼어서 계단에 놓아요.`,lesson:`붙은 막대는 두 막대를 이은 길이예요.`},{id:`swap`,week:1,label:`뒤섞기`,text:`계단 두 칸이 뒤바뀌었어요!`,lesson:`짧은 것부터 차례로 놓으면 계단이 돼요.`},{id:`push`,week:1,label:`끝 밀기`,text:`막대 하나가 밀려났어요! 왼쪽 끝을 맞춰요.`,lesson:`길이를 견줄 때는 끝을 맞춰요.`},{id:`glue-pick`,week:2,label:`박치기`,text:`짧은 막대 두 개가 붙었어요! 붙은 길이로 견줘요.`,lesson:`짧은 막대도 이으면 길어져요.`},{id:`shift`,week:2,label:`끝 밀기`,text:`막대 끝이 모두 어긋났어요! 길이를 봐요.`,lesson:`튀어나온 끝이 아니라 전체 길이를 봐요.`},{id:`cover`,week:2,label:`가리기`,text:`3초 뒤에 그림이 가려져요! 잘 봐 둬요.`,lesson:`길이를 기억하면 가려져도 고를 수 있어요.`},{id:`glue-make`,week:3,label:`박치기`,text:`막대 두 개가 붙었어요! 붙은 채로 써도, 떼어 써도 돼요.`,lesson:`붙은 막대는 두 길이의 합이에요.`},{id:`widen`,week:3,label:`강 넓히기`,text:`강이 넓어졌어요! 더 긴 다리를 만들어요.`,lesson:`막대를 더 이으면 더 긴 길이가 돼요.`},{id:`hide`,week:3,label:`막대 숨기기`,text:`막대 하나가 사라졌어요! 다른 막대로 만들어요.`,lesson:`같은 길이도 여러 방법으로 만들 수 있어요.`},{id:`glue-white`,week:4,label:`박치기`,text:`흰 막대가 붙어 버렸어요! 별 자국을 세어 봐요.`,lesson:`별 자국 사이 칸을 세면 몇 개인지 알 수 있어요.`},{id:`gap`,week:4,label:`틈 벌리기`,text:`흰 막대 사이가 벌어졌어요! 빈틈없이 다시 깔아요.`,lesson:`잴 때는 빈틈도 겹침도 없어야 해요.`},{id:`unit`,week:4,label:`단위 바꾸기`,text:`흰 막대가 없어요! 빨간 막대로 재요.`,lesson:`큰 막대로 재면 개수가 적어져요.`}],Um=e=>Hm.find(t=>t.id===e),Wm=(e,t)=>Math.min(e-1,Math.floor(t()*e)),Gm=(e,t)=>{let n=[...e];for(let e=n.length-1;e>0;e--){let r=Wm(e+1,t);[n[e],n[r]]=[n[r],n[e]]}return n},Km=(e,t,n)=>Gm(e,n).slice(0,t),qm=(e,t)=>Array.from({length:t-e+1},(t,n)=>e+n),Jm=e=>e.flatMap((t,n)=>e.slice(n+1).map(e=>[t,e])),Ym=e=>{let t=[e-1,e,e+1],n=e%3;return[...t.slice(n),...t.slice(0,n)]};function Xm(e){let t=qm(1,4+Wm(2,e));return{kind:`stairs`,order:`up`,lengths:t,placed:Km(t,2,e),text:`다음 계단은 한 칸 더 긴 막대! 1칸부터 세워서 바닥에 붙이고 나란히 놓아 올라가요.`}}function Zm(e,t){if(e===`compare`){let n=t()<.5?`longest`:`shortest`;return{kind:e,want:n,rods:Km(qm(1,7),4,t).map(e=>({length:e,start:0})),text:n===`longest`?`가장 긴 막대를 골라요.`:`가장 짧은 막대를 골라요.`}}let n=4+Wm(3,t),r=1+n+Wm(9-n,t),i=1+Wm(n-1,t);return{kind:e,base:n,options:Gm([r,i,...Km(qm(1,9).filter(e=>e!==n&&e!==r&&e!==i),3,t)],t).map(e=>({length:e,start:0})),text:`맨 위 기준 막대보다 긴 막대를 모두 골라요.`}}function Qm(e){let t=6+Wm(3,e),n=1+Wm(t-1,e),r=t-n;return n===r&&(n--,r++),{kind:`make`,target:t,box:[n,r,...Km(qm(1,9).filter(e=>e!==t&&e!==n&&e!==r),3,e)].sort((e,t)=>e-t),text:`강 너비(회색 줄)만큼 막대를 이어 다리를 놓아요.`}}function $m(e,t){if(e===`tile`)return{kind:e,length:5+Wm(4,t),unit:1,laid:[0,1,2],glued:0,text:`흰 막대를 빈틈없이 깔아 막대 길이를 재어요.`};let n=4+Wm(4,t);return{kind:e,unit:1,units:n,choices:Ym(n),text:`쿵쿵이가 붙인 흰 막대예요. 흰 막대 몇 개일까요?`}}function eh(e,t){return e===1?Array.from({length:5},()=>Xm(t)):e===2?Gm([`compare`,`longer`,`compare`,`longer`,`compare`],t).map(e=>Zm(e,t)):e===3?Array.from({length:5},()=>Qm(t)):Gm([`tile`,`count`,`tile`,`count`,`tile`],t).map(e=>$m(e,t))}var th=e=>[...e.lengths].sort((t,n)=>e.order===`up`?t-n:n-t);function nh(e){switch(e.kind){case`stairs`:return{kind:`stairs`,text:e.text,order:e.order,lengths:e.lengths,placed:e.placed,...e.glue?{glue:e.glue}:{}};case`compare`:return{kind:`compare`,text:e.text,want:e.want,rods:e.rods};case`longer`:return{kind:`longer`,text:e.text,base:e.base,options:e.options.map(Wf)};case`make`:return{kind:`make`,text:e.text,target:e.target,without:qm(1,10).filter(t=>!e.box.includes(t)),...e.glue?{glue:e.glue}:{}};case`tile`:return{kind:`make`,text:e.text,target:e.length};case`count`:return{kind:`count`,text:e.text,units:e.units,choices:e.choices}}}function rh(e,t,n){let r=op(nh(e),t,n);return e.kind!==`tile`||!e.choices||!r.solved?r:n.length?e.choices[n[0]]===e.length/e.unit?r:{solved:!1,reason:`pick`}:{solved:!1,reason:`none`}}function ih(e){let t=e=>Number.isInteger(e)&&e>=1&&e<=10;switch(e.kind){case`stairs`:return e.lengths.every(t)&&e.lengths.length<=ap;case`compare`:{let n=e.rods.map(Wf);return n.length>=2&&n.every(t)&&new Set(n).size===n.length}case`longer`:{let n=e.options.map(Wf),r=n.filter(t=>t>e.base).length;return n.every(t)&&r>0&&r<n.length}case`make`:return t(e.target)&&!!dp(nh(e));case`tile`:return t(e.length)&&e.length%e.unit===0&&e.laid.every(t=>t+e.unit<=e.length)&&(!e.choices||e.choices.includes(e.length/e.unit));case`count`:return Number.isInteger(e.units)&&t(e.units*e.unit)&&e.choices.includes(e.units)}}var ah=[2,0,3,1,4],oh=(e,t,n)=>{let r=Wf(e[t]),i=Wf(e[n]),a={length:r+i,start:0,glue:[r,i]};return e.flatMap((e,r)=>r===t?[a]:r===n?[]:[e])};function sh(e,t){let n={room:e,card:t?.card??null,cover:!1};if(!t)return n;let[r,i]=t.target.split(`,`).map(Number);switch(t.card){case`glue-stairs`:e.kind===`stairs`&&(n.room={...e,glue:[r,i]});break;case`swap`:case`push`:if(e.kind===`stairs`){let a=th(e),o=e=>a.indexOf(e),s=e=>{let t=np(o(e),e);return{x:t.x,y:Math.max(0,t.y-2)}};n.room={...e,at:t.card===`swap`?{[r]:np(o(i),r),[i]:np(o(r),i)}:{[r]:s(r)}}}break;case`glue-pick`:e.kind===`compare`?n.room={...e,rods:oh(e.rods,r,i)}:e.kind===`longer`&&(n.room={...e,options:oh(e.options,r,i)});break;case`shift`:e.kind===`compare`?n.room={...e,rods:e.rods.map((e,t)=>({...e,start:ah[t%ah.length]}))}:e.kind===`longer`&&(n.room={...e,options:e.options.map((e,t)=>({...e,start:ah[t%ah.length]}))});break;case`cover`:n.cover=!0;break;case`glue-make`:e.kind===`make`&&(n.room={...e,glue:[r,i]});break;case`widen`:e.kind===`make`&&(n.room={...e,target:e.target+r});break;case`hide`:e.kind===`make`&&(n.room={...e,box:e.box.filter(e=>e!==r)});break;case`glue-white`:e.kind===`tile`?n.room={...e,glued:r}:e.kind===`count`&&(n.room={...e,units:e.units+r,choices:Ym(e.units+r)});break;case`gap`:e.kind===`tile`&&(n.room={...e,laid:e.laid.map((e,t)=>e+t)});break;case`unit`:e.kind===`tile`?n.room={...e,unit:2,laid:[],glued:0,choices:Ym(e.length/2),text:`빨간 막대를 빈틈없이 깔고, 빨간 막대 몇 개인지 골라요.`}:e.kind===`count`&&(n.room={...e,unit:2,units:e.units/2,choices:Ym(e.units/2),text:`쿵쿵이가 붙인 빨간 막대예요. 빨간 막대 몇 개일까요?`})}return n}function ch(e,t){let n=e=>Jm(e).map(e=>e.join(`,`));switch(t){case`glue-stairs`:return e.kind===`stairs`?n(e.lengths.filter(t=>!e.placed.includes(t))):[];case`swap`:return e.kind===`stairs`?n(e.placed):[];case`push`:return e.kind===`stairs`?e.placed.map(String):[];case`glue-pick`:{if(e.kind!==`compare`&&e.kind!==`longer`)return[];let t=e.kind===`compare`?e.rods:e.options;return Jm(t.map((e,t)=>t)).sort(([e,n],[r,i])=>Wf(t[e])+Wf(t[n])-Wf(t[r])-Wf(t[i])).map(e=>e.join(`,`))}case`shift`:case`cover`:return e.kind===`compare`||e.kind===`longer`?[``]:[];case`glue-make`:return e.kind===`make`?n(e.box):[];case`widen`:return e.kind===`make`?[`1`,`2`].filter(t=>!e.box.includes(e.target+Number(t))):[];case`hide`:return e.kind===`make`?e.box.map(String):[];case`glue-white`:return e.kind===`tile`||e.kind===`count`?[`2`,`3`]:[];case`gap`:return e.kind===`tile`?[``]:[];case`unit`:return e.kind===`tile`||e.kind===`count`?[``]:[]}}function lh(e,t){if(Um(t).week!==e.week)return[];let n=e.rounds[e.room];return ch(n,t).filter(e=>ih(sh(n,{card:t,target:e}).room)).slice(0,3)}function uh(e,t,n){if(n===``)return`방 전체`;let r=n.split(`,`).map(Number);return t===`glue-pick`?`${r.map(e=>`${e+1}번`).join(`·`)} 막대`:t===`widen`?`${r[0]}칸 넓게`:t===`glue-white`?e.rounds[e.room].kind===`count`?`흰 막대 ${r[0]}개 더`:`흰 막대 ${r[0]}개`:`${r.map(e=>nd(e).name).join(`·`)} 막대`}function dh(e){if(e.kind===`stairs`){let t=th(e),n=e.glue??[],r=e.placed.map(n=>({parts:[n],at:e.at?.[n]??np(t.indexOf(n),n)})),i=e.lengths.filter(t=>!e.placed.includes(t)&&!n.includes(t)).map(e=>({parts:[e]}));return{specs:[...r,...i,...n.length?[{parts:n}]:[]],shadow:null}}if(e.kind===`make`){let t=e.glue??[];return{specs:[...t.length?[{parts:t}]:[],...e.box.filter(e=>!t.includes(e)).map(e=>({parts:[e]}))],shadow:e.target}}if(e.kind===`tile`){let t=10/e.unit,n=e.laid.map(t=>({parts:[e.unit],at:{x:t,y:0}})),r=e.glued?[{parts:Array.from({length:e.glued},()=>e.unit)}]:[];return{specs:[...n,...r,...Array.from({length:t-n.length-e.glued},()=>({parts:[e.unit]}))],shadow:e.length}}return null}var fh=(e,t)=>Gm(Hm.filter(t=>t.week===e).flatMap(e=>[e.id,e.id]),t),ph=(e,t,n,r)=>{let i=[...e],a=[...t];for(;i.length<3;)a.length||(a=fh(n,r)),i.push(a.shift());return{hand:i,deck:a}};function mh(e,t){let n=eh(e,t),{hand:r,deck:i}=ph([],fh(e,t),e,t);return{week:e,rounds:n,room:0,turn:`saboteur`,hearts:{player:5,saboteur:5},hand:r,deck:i,trap:null,winner:null,lastCard:null,missed:[]}}function hh(e,t,n,r){if(e.winner||e.turn!==`saboteur`||!e.hand.includes(t)||!lh(e,t).includes(n))return e;let i=[...e.hand];return i.splice(i.indexOf(t),1),{...e,...ph(i,e.deck,e.week,r),trap:{card:t,target:n},lastCard:t,turn:`player`}}function gh(e){for(let t of e.hand){let n=lh(e,t);if(n.length)return{card:t,target:n[0]}}return null}var _h=e=>e.winner||e.turn!==`saboteur`?e:{...e,trap:null,turn:`player`};function vh(e,t){if(e.winner||e.turn!==`player`)return e;let n={...e.hearts};t?n.saboteur--:n.player--;let r=n.saboteur<=0||t&&e.room===e.rounds.length-1?`player`:n.player<=0?`saboteur`:null;return{...e,hearts:n,winner:r,trap:null,turn:`saboteur`,room:t&&!r?e.room+1:e.room,missed:!t&&e.trap?[...e.missed,e.trap.card]:e.missed}}function yh(e,t,n){let r=e.hand.flatMap(t=>lh(e,t).map(n=>({move:{card:t,target:n},score:(e.missed.includes(t)?2:0)-(t===e.lastCard)})));return r.length?Om(r,t,n):null}function bh(e,t){return{ms:Math.min(44e3,Math.round(2e4*(1.3-e))),success:t()>=.35*(1-e)}}var xh=3e3,Sh=e=>`${nd(e).name} 막대`,Ch=e=>e.map(e=>`<span class="rr-swatch" style="--fill:${nd(e).color}"></span>`).join(``),wh=(e,t)=>e===1?Gp(t):`<svg class="rods-figure" viewBox="-0.1 -0.1 ${t*e+.2} 1.2" aria-hidden="true">${Array.from({length:t},(t,n)=>`<rect class="rod" x="${n*e}" y="0" width="${e}" height="1" rx=".12" style="--fill:${ud(e)}"/>${n?`<circle class="seam" cx="${n*e}" cy=".5" r=".2"/>`:``}`).join(``)}</svg>`;function Th(e,t){return e.kind===`tile`&&t===`pick`?`깐 막대를 하나씩 세어 봐요.`:ym(nh(e),t)}function Eh(e,t,n){let r=t.room,i=new AbortController,{signal:a}=i,o=dh(r),c=!1,l=[],u=0,d;e.innerHTML=`
    <div class="rr" data-kind="${r.kind}" data-card="${t.card??``}">
      <p class="rr-task">${r.text}</p>
      <div class="rr-stage">
        ${o?`<div class="rr-board"></div>`:`<div class="rr-figure" role="img"></div>`}
        <div class="rods-dino" hidden>${Jp}<p>꽝!</p></div>
        <div class="rr-cover" hidden>그림이 가려졌어요</div>
      </div>
      <div class="rr-row">
        ${o?`<div class="rr-tools"><button type="button" data-tool="unglue">떼기</button><button type="button" data-tool="tray">상자로</button><button type="button" data-tool="reset">${s(`reset`)}처음부터</button></div>`:``}
        <div class="rr-choices" role="group" aria-label="${r.kind===`longer`?`답 모두 고르기`:`답 고르기`}"></div>
        <button class="rr-check" type="button">확인</button>
      </div>
      <p class="rr-note" role="status"></p>
    </div>`;let f=t=>e.querySelector(t),p=f(`.rr`),m=f(`.rr-stage`),h=f(`.rr-choices`),g=f(`.rr-note`),_=f(`.rods-dino`),v=e=>{p.inert=!e},y=(e,t=``)=>{c||(c=!0,e?n.onSolved():n.onMistake(t))};t.card&&(_.hidden=!1,n.calm||_.classList.add(`bump`));let b,x;if(o){let e=r.kind===`stairs`,t=e?ad:ed,n=()=>{x?.render(b.pieces,b.selected),g.textContent=b.note};b=Dd(t,n,o.specs,e),x=_d(f(`.rr-board`),t,{select:e=>{c?n():b.select(e)},drop:(e,t)=>{c?n():b.drop(e,t)},key:(e,t)=>{c||b.key(e,t)}},e?wd:Cd),x.setShadow(o.shadow?Vf(o.shadow):null),p.querySelector(`.rr-tools`).addEventListener(`click`,r=>{let i=r.target.closest(`[data-tool]`)?.dataset.tool;!c&&i&&(i===`unglue`?b.unglueSelected():i===`tray`?b.traySelected():(b=Dd(t,n,o.specs,e),n()))},{signal:a}),n()}else{let e=f(`.rr-figure`),n=e=>e.map(e=>`<span class="rr-num">${e.label}</span>${e.svg}`).join(``);if(r.kind===`compare`||r.kind===`longer`){let t=r.kind===`compare`?r.rods:r.options,i=Math.max(...t.map(e=>e.start+(e.glue?e.glue[0]+e.glue[1]:e.length)),r.kind===`longer`?r.base:0);e.innerHTML=n([...r.kind===`longer`?[{label:`기준`,svg:Up([{length:r.base,start:0}],i)}]:[],...t.map((e,t)=>({label:`${t+1}`,svg:Up([e],i)}))]),e.setAttribute(`aria-label`,`${r.kind===`longer`?`기준 ${Sh(r.base)}, `:``}${t.map((e,t)=>`${t+1}번 ${e.glue?`붙은 막대(${e.glue.map(Sh).join(`+`)})`:Sh(e.length)}`).join(`, `)}`)}else r.kind===`count`&&(e.innerHTML=`<span class="rr-num"></span>${wh(r.unit,r.units)}`,e.setAttribute(`aria-label`,`쿵쿵이가 붙인 ${r.unit===1?`흰`:`빨간`} 막대 덩어리`));t.cover&&(u=window.setTimeout(()=>{f(`.rr-cover`).hidden=!1},xh))}let S=r.kind===`compare`||r.kind===`longer`?(r.kind===`compare`?r.rods:r.options).map((e,t)=>({label:`${t+1}번 막대`,html:`${Ch(e.glue??[e.length])}<span>${t+1}번</span>`})):r.kind===`count`||r.kind===`tile`&&r.choices?r.choices.map(e=>({label:`${e}개`,html:`<span>${e}개</span>`})):[];h.hidden=!S.length,S.forEach((e,t)=>{let n=document.createElement(`button`);n.type=`button`,n.className=`rr-choice`,n.dataset.choice=String(t),n.innerHTML=e.html,n.setAttribute(`aria-label`,e.label),n.setAttribute(`aria-pressed`,`false`),n.addEventListener(`click`,()=>{c||(l=r.kind===`longer`?l.includes(t)?l.filter(e=>e!==t):[...l,t]:[t],h.querySelectorAll(`button`).forEach((e,t)=>e.setAttribute(`aria-pressed`,String(l.includes(t)))))},{signal:a}),h.append(n)}),f(`.rr-check`).addEventListener(`click`,()=>{if(c)return;let e=rh(r,b?.placements()??[],l);if(e.solved)y(!0);else{let t=Th(r,e.reason);g.textContent=t,y(!1,t)}},{signal:a});let C=0,w=()=>{d&&d.replaceChildren(m.cloneNode(!0))},T=new MutationObserver(()=>{C||=requestAnimationFrame(()=>{C=0,w()})});return T.observe(m,{subtree:!0,attributes:!0,childList:!0}),{setEnabled:v,board:x,pieces:b?()=>b.pieces:void 0,mirror(e){d=e,e.inert=!0,w()},dispose(){i.abort(),clearTimeout(u),T.disconnect(),cancelAnimationFrame(C),e.innerHTML=``}}}var Dh=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z"/></svg>`,Oh=1500,kh=1200,Ah={player:`플레이어`,saboteur:`방해꾼`},jh=e=>`${e}${jm(e,`이`,`가`)}`,Mh=(e,t)=>e===`glue-pick`||e===`widen`||e===`glue-white`||!t?``:t.split(`,`).map(e=>`<span class="rr-swatch" style="--fill:${nd(Number(e)).color}"></span>`).join(``);function Nh(e,t,n){let r=()=>{},{week:i,random:a,calm:o,solo:c}=t,l=t.left;function u(){r();let t=mh(i,a),d=c?l===`player`?`saboteur`:`player`:null,f=new AbortController,{signal:p}=f,m=e=>c?`${Ah[e]} · ${e===d?c.name:`나`}`:Ah[e];e.innerHTML=`
      <main class="kit-play tsp rods rods-turn" data-left="${l}" data-calm="${o}" data-mode="${c?`solo`:`split`}" data-ai="${d??``}">
        <header class="tsp-top">
          <button class="tsp-exit" type="button" aria-label="대전 나가기">${s(`prev`)}</button>
          <p class="tsp-title">길이막대 대결 · ${i}주차</p>
          <p class="tsp-room"></p>
        </header>
        <div class="tsp-halves">
          <section class="tsp-side tsp-player" aria-label="플레이어">
            <div class="tsp-head"><h2>${m(`player`)}</h2><span class="tsp-hearts" role="img"></span></div>
            <div class="tsp-time" aria-hidden="true"><span></span></div>
            <p class="tsp-note" role="status"></p>
            <div class="tsp-host"></div>
          </section>
          <section class="tsp-side tsp-saboteur" aria-label="방해꾼">
            <div class="tsp-head"><h2>${m(`saboteur`)}</h2><span class="tsp-hearts" role="img"></span></div>
            <div class="tsp-time" aria-hidden="true"><span></span></div>
            <p class="tsp-note" role="status"></p>
            <div class="tsp-view" aria-hidden="true"></div>
            <div class="tsp-cards" role="group" aria-label="방해 카드"></div>
            <div class="tsp-targets" role="group" aria-label="노릴 곳" hidden></div>
          </section>
        </div>
        <p class="tsp-banner" role="status" hidden></p>
        <div class="tsp-end" hidden><h2></h2><p></p><div class="tsp-end-actions">
          <button type="button" data-end="swap">역할 바꿔 다시</button><button type="button" data-end="again">다시 하기</button><button type="button" data-end="exit">나가기</button>
        </div></div>
      </main>`;let h=t=>e.querySelector(t),g=h(`main`),_={player:h(`.tsp-player`),saboteur:h(`.tsp-saboteur`)},v=h(`.tsp-host`),y=h(`.tsp-view`),b=h(`.tsp-cards`),x=h(`.tsp-targets`),S=h(`.tsp-room`),C=h(`.tsp-banner`),w=i===1?Bm(h(`.tsp-halves`),t.rounds.map(e=>e.kind===`stairs`?e.lengths:[]),o):null;w&&h(`.tsp-halves`).insertBefore(w.element,_.saboteur);let T={player:h(`.tsp-player .tsp-note`),saboteur:h(`.tsp-saboteur .tsp-note`)},E={player:h(`.tsp-player .tsp-time span`),saboteur:h(`.tsp-saboteur .tsp-time span`)},D,O=0,k=0,A=0,j,M=new Set,N=(e,t)=>{let n=window.setTimeout(()=>{M.delete(n),t()},e);M.add(n)},P=e=>{let n=_[e].querySelector(`.tsp-hearts`),r=t.hearts[e];n.innerHTML=Array.from({length:5},(e,t)=>`<i data-on="${t<r}">${Dh}</i>`).join(``),n.setAttribute(`aria-label`,`하트 ${r}개`)},F=()=>{P(`player`),P(`saboteur`),S.textContent=`방 ${t.room+1} / ${t.rounds.length}`,g.dataset.room=String(t.room),g.dataset.turn=t.turn,w?.set(t.winner===`player`?t.rounds.length:t.room)},I=e=>{for(let t of[`player`,`saboteur`])_[t].inert=t!==e||t===d,_[t].dataset.active=String(t===e)},L=e=>{C.textContent=e,C.hidden=!1,clearTimeout(A),A=window.setTimeout(()=>{C.hidden=!0},Oh)},ee=(e,t)=>{let n=++k;O=performance.now()+Vm,E[e===`player`?`saboteur`:`player`].style.transform=`scaleX(0)`;let r=()=>{if(n!==k)return;let i=Math.max(0,O-performance.now());E[e].style.transform=`scaleX(${i/Vm})`,i?N(250,r):(k++,t())};r()},te=(e,n)=>(D?.dispose(),D=Eh(v,sh(t.rounds[t.room],e?t.trap:null),{calm:o,...n}),D.mirror(y),D);function ne(){if(F(),I(`saboteur`),L(`방해꾼 차례!`),te(!1,{onSolved(){},onMistake(){}}).setEnabled(!1),x.hidden=!0,x.replaceChildren(),b.replaceChildren(),d===`saboteur`){T.saboteur.textContent=`고르는 중…`;let e=++k;N((3e3+a()*3e3)*c.speed,()=>{if(e!==k)return;let n=yh(t,c.skill,a)??gh(t);n?z(n.card,n.target):(t=_h(t),T.saboteur.textContent=`카드를 넘겼어요.`,B())});return}let e=t.hand.map(e=>lh(t,e).length>0);b.replaceChildren(...t.hand.map((t,n)=>{let r=Um(t),i=document.createElement(`button`);return i.type=`button`,i.className=`tsp-card`,i.dataset.card=t,i.innerHTML=`<b>${r.label}</b><small>${e[n]?r.text.split(`!`)[0]:`이 방에는 못 써요`}</small>`,i.setAttribute(`aria-label`,e[n]?r.label:`${r.label}, 이 방에는 못 써요`),i.setAttribute(`aria-pressed`,`false`),i.disabled=!e[n],i.addEventListener(`click`,()=>R(t,i),{signal:p}),i})),e.some(Boolean)?(T.saboteur.textContent=`방해 카드를 골라요.`,ee(`saboteur`,()=>{let e=gh(t);e?z(e.card,e.target):(t=_h(t),B())})):(T.saboteur.textContent=`낼 카드가 없어요. 이번에는 넘겨요.`,t=_h(t),N(o?0:Oh,B))}function R(e,n){if(t.turn!==`saboteur`||t.winner)return;let r=lh(t,e);r.length===1&&r[0]===``?z(e,``):(b.querySelectorAll(`button`).forEach(e=>e.setAttribute(`aria-pressed`,String(e===n))),x.replaceChildren(...r.map(n=>{let r=document.createElement(`button`),i=uh(t,e,n);return r.type=`button`,r.className=`tsp-target`,r.dataset.target=n,r.innerHTML=`${Mh(e,n)}<span>${i}</span>`,r.setAttribute(`aria-label`,`${i}에 ${Um(e).label}`),r.addEventListener(`click`,()=>z(e,n),{signal:p}),r})),x.hidden=!1,T.saboteur.textContent=`${Um(e).label}: 어디를 노릴까요?`,x.querySelector(`button`)?.focus())}function z(e,n){let r=hh(t,e,n,a);r!==t&&(t=r,k++,g.dataset.card=e,T.saboteur.textContent=`${Um(e).label}! ${n?uh(t,e,n):``}`.trim(),B())}function B(){F(),I(`player`),L(`플레이어 차례!`),b.querySelectorAll(`button`).forEach(e=>{e.disabled=!0}),x.hidden=!0,T.player.textContent=t.trap?`쿵쿵이: ${Um(t.trap.card).text}`:`함정이 없어요. 방을 깨요!`;let e=t.trap,n={onSolved(){t.turn===`player`&&(k++,t=vh(t,!0),g.dataset.cleared=String(Number(g.dataset.cleared??0)+1),T.player.textContent=`${d===`player`?`${jh(c.name)} `:``}방을 깼어요! ${e?Um(e.card).lesson:``}`.trim(),T.saboteur.textContent=`방을 뚫렸어요! 하트 하나를 잃었어요.`,H())},onMistake:e=>V(`${e} 하트 하나를 잃고 차례가 끝나요.`)};if(d===`player`){te(!0,{onSolved(){},onMistake(){}}).setEnabled(!1),T.saboteur.textContent=`${jh(c.name)} 방을 풀고 있어요.`;let e=bh(c.skill,a),t=++k;N(e.ms*c.speed,()=>{t===k&&(e.success?n.onSolved():V(`${jh(c.name)} 틀렸어요! 하트 하나를 잃었어요.`))})}else te(!0,j=n).setEnabled(!0),ee(`player`,()=>V(`시간이 다 됐어요! 하트 하나를 잃고 차례가 끝나요.`))}function V(e){t.turn===`player`&&(k++,j=void 0,t=vh(t,!1),T.player.textContent=e,T.saboteur.textContent=`방어 성공! 같은 방이 다시 나와요.`,H())}function H(){j=void 0,P(`player`),P(`saboteur`),I(null),w?.set(t.winner===`player`?t.rounds.length:t.room),N(o?0:kh,()=>{t.winner?re(t.winner):ne()})}function re(e){D?.dispose(),D=void 0,F(),I(null),C.hidden=!0;let n=h(`.tsp-end`);n.hidden=!1,g.dataset.winner=e;let r=!c||e===l;n.querySelector(`h2`).textContent=c?r?`이겼어요!`:`${jh(c.name)} 이겼어요`:e===`player`?`방을 다 깼어요! 플레이어가 이겼어요`:`플레이어 하트가 다 떨어졌어요! 방해꾼이 이겼어요`,n.querySelector(`p`).textContent=e===`player`?`방을 다 깼어요. 플레이어 하트 ${t.hearts.player}개가 남았어요.`:`방 ${t.room+1}에서 멈췄어요. 방해꾼 하트 ${t.hearts.saboteur}개가 남았어요.`,n.querySelector(`.reward-piece`)?.remove(),r&&n.querySelector(`.tsp-end-actions`).before(Pm(n,i,c?``:e===`player`?`플레이어가`:`방해꾼이`,o)),c?.onEnd?.(r),n.querySelector(`[data-end="swap"]`).focus()}h(`.tsp-end`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-end]`)?.dataset.end;t===`swap`?(l=l===`player`?`saboteur`:`player`,u()):t===`again`?u():t===`exit`&&n()},{signal:p}),h(`.tsp-exit`).addEventListener(`click`,n,{signal:p});let U=()=>t.rounds.length-1,ie=e=>{t={...t,hand:[e,...t.hand.filter(t=>t!==e)].slice(0,3)},z(e,lh(t,e)[0])},ae=Nm(e,`길이막대 ${i}주차 대결`,[...Hm.filter(e=>e.week===i).map(e=>({group:`방해꾼`,label:e.label,run:()=>ie(e.id),enabled:()=>t.turn===`saboteur`&&!t.winner&&d!==`saboteur`&&lh(t,e.id).length>0})),{group:`플레이어`,label:`방 깨기`,run:()=>j?.onSolved(),enabled:()=>!!j&&t.turn===`player`&&!t.winner},{group:`플레이어`,label:`실수하기`,run:()=>j?.onMistake(`앗, 틀렸어요!`),enabled:()=>!!j&&t.turn===`player`&&!t.winner},{group:`바로 가기`,label:`마지막 방으로`,run:()=>{k++,j=void 0,t={...t,room:U(),turn:`saboteur`,trap:null},ne()},enabled:()=>!t.winner&&t.room<U()},{group:`바로 가기`,label:`보상 보기(플레이어 승리)`,run:()=>{k++,t=vh({...t,room:U(),turn:`player`,trap:null,hearts:{...t.hearts,saboteur:1}},!0),T.player.textContent=`방을 깼어요!`,H()},enabled:()=>!t.winner},{group:`바로 가기`,label:`방해꾼 승리`,run:()=>{t={...t,turn:`player`,hearts:{...t.hearts,player:1}},V(`하트가 다 떨어졌어요!`)},enabled:()=>!t.winner}]);r=()=>{ae(),f.abort(),k++,clearTimeout(A),M.forEach(e=>clearTimeout(e)),M.clear(),D?.dispose(),D=void 0},ne()}return u(),()=>{r()}}var Ph=e=>{let t=e.reduce((e,t)=>e+t[0],0)/e.length,n=e.reduce((e,t)=>e+t[1],0)/e.length;return e.map(([e,r])=>[e-t,r-n])},Fh=e=>Ph([[0,0],[e,0],[0,e]]),Ih=[{id:`large-a`,name:`큰 삼각형 1`,shape:Fh(2),color:`#e56b52`},{id:`large-b`,name:`큰 삼각형 2`,shape:Fh(2),color:`#e6a82d`},{id:`medium`,name:`중간 삼각형`,shape:Fh(Math.SQRT2),color:`#369b86`},{id:`small-a`,name:`작은 삼각형 1`,shape:Fh(1),color:`#e48bad`},{id:`small-b`,name:`작은 삼각형 2`,shape:Fh(1),color:`#8c79bc`},{id:`square`,name:`정사각형`,shape:Ph([[0,0],[1,0],[1,1],[0,1]]),color:`#4b91c4`},{id:`parallelogram`,name:`평행사변형`,shape:Ph([[0,0],[1,0],[2,1],[1,1]]),color:`#c2935e`}],Lh={id:`fake`,name:`가짜 조각`,shape:Ph([[0,0],[1.3,0],[.65,1.3*Math.sqrt(3)/2]]),color:`#d98a5f`},Rh=new Map,zh=e=>e.forEach(e=>Rh.set(e.id,e));function Bh(e){if(e===Lh.id)return Lh;let t=Ih.find(t=>t.id===e)??Rh.get(e);if(t)return t;let n=Ih.find(t=>t.id===e.split(`#`)[0]);return n&&{...n,id:e}}function $(e,t){let n=Bh(e);if(!n)throw Error(`알 수 없는 칠교 조각: ${e}`);let r=t.rotation*Math.PI/180,i=Math.cos(r),a=Math.sin(r);return n.shape.map(([e,n])=>{let r=t.flipped?-e:e;return[t.x+r*i-n*a,t.y+r*a+n*i]})}var Vh=e=>({...e,rotation:(360-e.rotation)%360,flipped:!e.flipped});function Hh(e,t,n=1e-6){return e.length===t.length&&e.every(([e,r])=>t.some(([t,i])=>Math.hypot(e-t,r-i)<=n))}function Uh(e,t,n,r,i=.35){if(![t.x,t.y,t.rotation,i].every(Number.isFinite)||i<0)return-1;let a=$(e,{...t,x:0,y:0}),o=-1,s=i;return n.slots.forEach((e,n)=>{if(r.has(n))return;let i=Math.hypot(t.x-e.pose.x,t.y-e.pose.y);i<=s&&Hh(a,$(e.pieceId,{...e.pose,x:0,y:0}))&&(o=n,s=i)}),o}var Wh=e=>e.reduce((t,[n,r],i)=>{let[a,o]=e[(i+1)%e.length];return t+n*o-a*r},0)/2,Gh=e=>Math.abs(e.reduce((t,[n,r],i)=>{let[a,o]=e[(i+1)%e.length];return t+n*o-a*r},0))/2;function Kh(e,t){let n=Math.sign(t.reduce((e,[n,r],i)=>{let[a,o]=t[(i+1)%t.length];return e+n*o-a*r},0)),r=[...e];return t.forEach(([e,i],a)=>{let[o,s]=t[(a+1)%t.length],c=([t,r])=>n*((o-e)*(r-i)-(s-i)*(t-e))>=-1e-9,l=r;r=[],l.forEach((t,n)=>{let a=l[(n+1)%l.length],u=()=>{let n=(o-e)*(a[1]-t[1])-(s-i)*(a[0]-t[0]),r=((o-e)*(i-t[1])-(s-i)*(e-t[0]))/n;return[t[0]+(a[0]-t[0])*r,t[1]+(a[1]-t[1])*r]};c(a)?(c(t)||r.push(u()),r.push(a)):c(t)&&r.push(u())})}),r.length>2?Gh(r):0}function qh(e){let t=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1])<1e-6,n=e.map(e=>Wh(e)<0?[...e].reverse():e),r=n.flat(),i=n.flatMap(e=>e.flatMap((n,i)=>{let a=e[(i+1)%e.length],o=Math.hypot(a[0]-n[0],a[1]-n[1]),s=[n,...r.map(e=>({c:e,t:((e[0]-n[0])*(a[0]-n[0])+(e[1]-n[1])*(a[1]-n[1]))/o**2})).filter(({c:e,t})=>t>1e-6&&t<1-1e-6&&Math.abs((a[0]-n[0])*(e[1]-n[1])-(a[1]-n[1])*(e[0]-n[0]))/o<1e-6).sort((e,t)=>e.t-t.t).map(({c:e})=>e),a].filter((e,n,r)=>!n||!t(e,r[n-1]));return s.slice(1).map((e,t)=>[s[t],e])})),a=i.filter(([e,n])=>!i.some(([r,i])=>t(e,i)&&t(n,r)));if(!a.length)return[];let o=[a[0][0]],s=a[0][1];for(let e=0;!t(s,o[0])&&e<a.length;e++){o.push(s);let e=a.find(([e])=>t(e,s));if(!e)break;s=e[1]}return o}function Jh(e,t,n,r,i=.6){if(![t.x,t.y,t.rotation].every(Number.isFinite))return null;let a=n.slots.map(e=>$(e.pieceId,e.pose)),o=$(e,t),s=Gh(o),c=[...a.flat(),...r.flat()],l=null,u=i;for(let[e,n]of o)for(let[i,d]of c){let c=i-e,f=d-n,p=Math.hypot(c,f);if(p>u)continue;let m=o.map(([e,t])=>[e+c,t+f]);Math.abs(a.reduce((e,t)=>e+Kh(m,t),0)-s)>1e-4||r.some(e=>Kh(m,e)>1e-4)||(l={...t,x:t.x+c,y:t.y+f},u=p)}return l}function Yh(e,t){let n=e=>e.map((t,n)=>[t,e[(n+1)%e.length]]),r=0;for(let[i,a]of n(e))for(let[e,o]of n(t)){let t=a[0]-i[0],n=a[1]-i[1],s=Math.hypot(t,n),c=e=>Math.abs(t*(e[1]-i[1])-n*(e[0]-i[0]))/s;if(c(e)>1e-6||c(o)>1e-6)continue;let l=e=>((e[0]-i[0])*t+(e[1]-i[1])*n)/s;r+=Math.max(0,Math.min(s,Math.max(l(e),l(o)))-Math.max(0,Math.min(l(e),l(o))))}return r}function Xh(e,t,n){let r=n.flatMap(([,e])=>e),i=(Math.min(...r.map(e=>e[0]))+Math.max(...r.map(e=>e[0])))/2,a=(Math.min(...r.map(e=>e[1]))+Math.max(...r.map(e=>e[1])))/2;return{id:e,name:t,slots:n.map(([t,n])=>{let r=n.reduce((e,t)=>e+t[0],0)/n.length,o=n.reduce((e,t)=>e+t[1],0)/n.length;for(let e of[!1,!0])for(let s=0;s<360;s+=45){let c={x:r,y:o,rotation:s,flipped:e};if(Hh($(t,c),n))return{pieceId:t,pose:{...c,x:r-i,y:o-a}}}throw Error(`${e}: ${t}의 모양이 표준 칠교 조각과 달라요.`)})}}var Zh=Xh(`turtle`,`거북이`,[[`large-a`,[[-2,0],[0,0],[0,-2]]],[`large-b`,[[0,0],[2,0],[0,-2]]],[`medium`,[[1,-1],[2,-2],[3,-1]]],[`small-a`,[[-1,0],[-1,1],[-2,1]]],[`small-b`,[[1,0],[1,1],[2,1]]],[`square`,[[2,-1],[3,-1],[3,0],[2,0]]],[`parallelogram`,[[-4,-1],[-3,-1],[-2,0],[-3,0]]]]),Qh=Xh(`rabbit`,`토끼`,[[`large-a`,[[0,0],[2,0],[0,2]]],[`large-b`,[[0,0],[0,2],[-2,2]]],[`medium`,[[0,-1],[0,-3],[1,-2]]],[`small-a`,[[-2,2],[-1,2],[-2,3]]],[`small-b`,[[0,2],[1,2],[1,1]]],[`square`,[[0,-1],[1,-1],[1,0],[0,0]]],[`parallelogram`,[[1,-1],[2,-2],[2,-3],[1,-2]]]]),$h=Xh(`crab-right`,`오른쪽으로 가는 게`,[[`large-a`,[[-1,0],[-3,0],[-1,-2]]],[`large-b`,[[1,0],[3,0],[3,-2]]],[`medium`,[[-1,0],[1,0],[0,1]]],[`small-a`,[[-1,0],[-2,1],[-1,1]]],[`small-b`,[[1,1],[2,1],[2,2]]],[`square`,[[-.5,-1],[.5,-1],[.5,0],[-.5,0]]],[`parallelogram`,[[0,1],[1,1],[2,0],[1,0]]]]),eg={id:`crab-left`,name:`왼쪽으로 가는 게`,slots:$h.slots.map(({pieceId:e,pose:t})=>({pieceId:e,pose:{...t,x:-t.x,rotation:-t.rotation,flipped:!t.flipped}}))},tg=Math.SQRT1_2,ng=Xh(`dolphin`,`돌고래`,[[`large-a`,[[-2,0],[0,0],[0,-2]]],[`large-b`,[[0,0],[2,-2],[0,-2]]],[`medium`,[[2,-2],[3,-1],[1,-1]]],[`small-a`,[[0,-2],[1,-3],[1,-2]]],[`small-b`,[[-2,0],[-2,1],[-3,1]]],[`square`,[[-2,0],[-2-tg,-tg],[-2-2*tg,0],[-2-tg,tg]]],[`parallelogram`,[[0,0],[1,0],[2,-1],[1,-1]]]]),rg=[[`large-a`,[[0,0],[0,2],[2,2]]],[`large-b`,[[0,2],[2,2],[2,4]]],[`medium`,[[0,0],[-1,1],[0,2]]],[`small-a`,[[-.5,-1],[-1.5,-1],[-.5,0]]],[`small-b`,[[.5,-1],[1.5,0],[.5,0]]],[`square`,[[-.5,-1],[.5,-1],[.5,0],[-.5,0]]],[`parallelogram`,[[2,2],[3,2],[4,1],[3,1]]]],ig=Xh(`monkey`,`원숭이`,rg),ag=[[`large-a`,[[-3,2],[-1,0],[-1,2]]],[`large-b`,[[2,0],[4,2],[2,2]]],[`medium`,[[-1,0],[1,0],[0,1]]],[`small-a`,[[-1,0],[-1,1],[0,1]]],[`small-b`,[[1,1],[2,0],[2,1]]],[`square`,[[0,1],[1,1],[1,2],[0,2]]],[`parallelogram`,[[1,0],[2,0],[1,1],[0,1]]]],og=Xh(`bridge`,`다리`,ag),sg=[[`large-a`,[[-tg,-2*tg],[-3*tg,0],[tg,0]]],[`large-b`,[[0,-4*tg],[-2*tg,-2*tg],[2*tg,-2*tg]]],[`medium`,[[0,-4*tg-1],[-1,-4*tg],[1,-4*tg]]],[`small-a`,[[-tg,-2*tg],[tg,-2*tg],[0,-tg]]],[`small-b`,[[tg,-2*tg],[0,-tg],[2*tg,-tg]]],[`square`,[[-.5,0],[.5,0],[.5,1],[-.5,1]]],[`parallelogram`,[[0,-tg],[2*tg,-tg],[3*tg,0],[tg,0]]]],cg=Xh(`tree`,`나무`,sg),lg=e=>e.map(([e,t])=>[e,t.map(([e,t])=>[-e,t])]),ug={bridge:og,tree:cg,fish:Xh(`fish`,`물고기`,[[`large-a`,[[0,0],[2,0],[0,2]]],[`large-b`,[[2,0],[2,2],[0,2]]],[`medium`,[[2,0],[3,1],[2,2]]],[`small-a`,[[0,1],[-1,0],[-1,1]]],[`small-b`,[[0,1],[-1,1],[-1,2]]],[`square`,[[0,2],[1,2],[1,3],[0,3]]],[`parallelogram`,[[1,0],[2,0],[1,-1],[0,-1]]]]),boat:Xh(`boat`,`배`,[[`large-a`,[[0,0],[0,2],[2,2]]],[`large-b`,[[0,0],[0,2],[-2,2]]],[`medium`,[[0,2],[1,3],[2,2]]],[`small-a`,[[-2,2],[-1,2],[-1,3]]],[`small-b`,[[-1,2],[0,3],[-1,3]]],[`square`,[[0,-1],[1,-1],[1,0],[0,0]]],[`parallelogram`,[[-1,2],[0,2],[1,3],[0,3]]]]),bird:Xh(`bird`,`새`,[[`large-a`,[[0,0],[2,0],[2,2]]],[`large-b`,[[0,0],[2,2],[0,2]]],[`medium`,[[0,0],[0,2],[-1,1]]],[`small-a`,[[3,-1],[4,-1],[3,0]]],[`small-b`,[[1,2],[2,2],[1,3]]],[`square`,[[2,-1],[3,-1],[3,0],[2,0]]],[`parallelogram`,[[1,0],[2,0],[1,-1],[0,-1]]]]),"tree-learn":Xh(`tree-learn`,`나무`,lg(sg)),"monkey-learn":Xh(`monkey-learn`,`원숭이`,lg(rg)),"bridge-learn":Xh(`bridge-learn`,`다리`,lg(ag)),turtle:Zh,rabbit:Qh,"crab-left":eg,"crab-right":$h,monkey:ig,dolphin:ng},dg=e=>`parts`in e,fg={5:0,6:90,7:135},pg=e=>Ih.findIndex(t=>t.id===e),mg=e=>[45,90,135,180,225,270,315].some(t=>Hh($(Ih[e].id,{x:0,y:0,rotation:0,flipped:!1}),$(Ih[e].id,{x:0,y:0,rotation:t,flipped:!1}))),hg=()=>Ih.flatMap((e,t)=>mg(t)?[t]:[]);function gg(e,t){let n=t.reduce((e,t)=>e+t[0],0)/t.length,r=t.reduce((e,t)=>e+t[1],0)/t.length;for(let i of[!1,!0])for(let a=0;a<360;a+=45){let o={x:n,y:r,rotation:a,flipped:i};if(Hh($(e,o),t,1e-6))return o}throw Error(`${e} 조각으로 만들 수 없는 모양이에요.`)}function _g(e,t=!1){let n=e.map(e=>dg(e)?e.parts.map(e=>({pieceId:e.pieceId,pose:gg(e.pieceId,e.points)})):[{pieceId:e.pieceId,pose:{x:0,y:0,rotation:e.rotation,flipped:!1}}]),r=n.map(e=>{let t=e.flatMap(e=>$(e.pieceId,e.pose)),n=t.map(e=>e[0]),r=t.map(e=>e[1]);return{x0:Math.min(...n),x1:Math.max(...n),cy:(Math.min(...r)+Math.max(...r))/2}});if(!t&&!e.some(dg))return{id:`lock`,name:`모양 자물쇠`,slots:n.map((t,n)=>({...t[0],pose:{...t[0].pose,x:(n-(e.length-1)/2)*3.2}}))};let i=1.2,a=-(r.reduce((e,t)=>e+t.x1-t.x0,0)+i*(e.length-1))/2,o=0,s=[],c=[];return n.forEach((e,t)=>{let{x0:n,x1:l,cy:u}=r[t],d=a-n;c.push(e.map(()=>o++)),e.forEach(e=>s.push({pieceId:e.pieceId,pose:{...e.pose,x:e.pose.x+d,y:e.pose.y-u}})),a+=l-n+i}),{id:`lock`,name:`모양 자물쇠`,slots:s,groups:c}}var vg=[`small-a`],yg=(e,t)=>[...new Set([...vg,...e.slice(0,t).flatMap(e=>e.kind===`lock`?e.reveals:[])])],bg={5:1,6:2,7:3},xg={5:0,6:90,7:45};function Sg(e,t,n=Math.random){let r=[...e],i=Math.min(r.length,1+Math.floor(n()*bg[t]));return Array.from({length:i},()=>{let[e]=r.splice(Math.min(r.length-1,Math.floor(n()*r.length)),1);return{pieceId:e,rotation:xg[t]?Math.floor(n()*(360/xg[t]))*xg[t]:0}})}var Cg=[`rabbit`,`turtle`,`fish`,`boat`,`bird`],wg=(e,t)=>{let n=[...e];for(let e=n.length-1;e>0;e--){let r=Math.min(e,Math.floor(t()*(e+1)));[n[e],n[r]]=[n[r],n[e]]}return n};function Tg(e,t=Math.random){let n=[...e],r=t=>e.flatMap((e,n)=>e.kind===t?[[n,e]]:[]),i=r(`eaten`),a=wg(i.map(([,e])=>e.target),t);i.forEach(([e,r],i)=>{let o=a[i],s=ug[o].name,c=wg(ug[o].slots.map((e,t)=>t),t).slice(0,r.order.length),l=i?`친구가 ${s}도 먹었어요. 먹은 조각을 모두 골라요.`:`배고픈 친구가 ${s}${jm(s,`을`,`를`)} 먹었어요! 무엇을 먹었는지 골라요.`;n[e]={...r,target:o,order:c,text:l}});let o=r(`crooked`),s=wg(Cg,t);o.forEach(([e,r],i)=>{let a=s[i%s.length],o=wg(ug[a].slots.flatMap((e,t)=>hg().includes(pg(e.pieceId))?[]:[t]),t),c=e=>e.map((e,t)=>({slot:o[t],turn:e.turn}));n[e]={...r,target:a,crooked:{5:c(r.crooked[5]),6:c(r.crooked[6]),7:c(r.crooked[7])}}});let c=r(`moving`),l=c.filter(([,e])=>e.motion!==`card`),u=wg(l,t);return c.forEach(([e,t])=>{let r=l.findIndex(([t])=>t===e),i=r<0?t:u[r][1];n[e]={...i,hint:t.hint}}),n}function Eg(e,t,n=!1){if(e.kind!==`turnSame`)return n?{solved:!0}:{solved:!1,reason:`gap`};if(!t.length)return{solved:!1,reason:`none`};let r=hg();return t.some(e=>!r.includes(e))?{solved:!1,reason:`extra`}:new Set(t).size===r.length?{solved:!0}:{solved:!1,reason:`missing`}}var Dg=Ih.map(e=>e.id),Og=[`fish`,`turtle`,`rabbit`,`monkey-learn`],kg=[`rabbit`,`turtle`,`fish`,`boat`,`bird`],Ag=[`boat`,`bird`,`tree-learn`,`bridge-learn`],jg=(e,t)=>e[Math.min(e.length-1,Math.floor(t()*e.length))],Mg=[`large-a`,`medium`,`square`,`parallelogram`,`small-a`],Ng=e=>Mg.find(t=>Ih.some(t=>t.id===e.split(`#`)[0])&&Fg(t)===Fg(e.split(`#`)[0]))??e,Pg=(e,t,n)=>{let r=Array.from({length:e},(e,t)=>t),i=[];for(;i.length<t&&r.length;)i.push(r.splice(Math.min(r.length-1,Math.floor(n()*r.length)),1)[0]);return i.sort((e,t)=>e-t)},Fg=e=>Ih.findIndex(t=>Hh(t.shape,Ih.find(t=>t.id===e).shape)),Ig=(e,t,n)=>{let{pieceId:r,pose:i}=ug[e].slots[t];return Hh($(r,{...i,rotation:(i.rotation+n)%360}),$(r,i),1e-4)};function Lg(e,t=Math.random){return Array.from({length:5},()=>{if(e===1){let e=Pg(Dg.length,2+Math.floor(t()*2),t).map(e=>({pieceId:Dg[e],rotation:0})),n=e.map(e=>e.pieceId),r=Dg.filter(e=>!n.some(t=>Fg(t)===Fg(e))),i=[...n,jg(r,t)].sort();return{kind:`place`,text:`구멍에 맞는 조각을 골라 넣어 상자를 열어요. 맞지 않는 조각도 하나 섞여 있어요.`,target:_g(e,!0),fixed:[],tray:i}}if(e===2){let e=jg(Og,t),n=ug[e].slots,r=n.map(e=>$(e.pieceId,e.pose)),i=e=>n.map((e,t)=>t).filter(t=>t!==e&&Yh(r[e],r[t])>.3),a=jg(n.map((e,t)=>t).filter(e=>i(e).length),t),o=[a,jg(i(a),t)].sort((e,t)=>e-t);return{kind:`pick`,text:`친구가 조각 두 개를 먹었어요. 무엇을 먹었는지 버튼에서 골라요.`,target:e,eaten:o,buttons:[...Mg],answers:o.map(e=>({buttons:[n[e].pieceId],slots:[e]}))}}if(e===3){let e=jg(kg,t);return{kind:`turn`,text:`삐뚤어진 조각을 바로잡아 그림자에 맞춰요.`,target:e,crooked:Pg(ug[e].slots.length,2,t).map(n=>({slot:n,turn:jg([45,90,135,180,225,270,315].filter(t=>!Ig(e,n,t)),t)}))}}let n=jg(Ag,t),r=ug[n].slots,i=Pg(r.length,1,t);return{kind:`place`,text:`그림자를 보고 남은 조각으로 그림을 완성해요.`,target:ug[n],fixed:i,tray:r.filter((e,t)=>!i.includes(t)).map(e=>e.pieceId)}})}var Rg={medium:[`small-a`,`small-b`],square:[`small-a`,`small-b`],parallelogram:[`small-a`,`small-b`],"large-a":[`medium`,`small-a`,`small-b`],"large-b":[`medium`,`small-a`,`small-b`]},zg=e=>(e.groups??e.slots.map((e,t)=>[t])).map(t=>({parts:t.map(t=>({pieceId:e.slots[t].pieceId,points:$(e.slots[t].pieceId,e.slots[t].pose)}))})),Bg=(e,t)=>(e.groups?.[t]??[t]).length===1?e.slots[(e.groups?.[t]??[t])[0]]:null,Vg=(e,t)=>Math.abs(e-t)<1e-6;function Hg(e,t,n){let r=Bg(e,t),i=Bg(e,n);if(!r||!i||t===n)return null;let a=$(r.pieceId,r.pose),o=e=>e.map((t,n)=>[t,e[(n+1)%e.length]]),s=([e,t])=>Math.hypot(t[0]-e[0],t[1]-e[1]),c=[];for(let e=0;e<360;e+=45){let t=$(i.pieceId,{x:0,y:0,rotation:e,flipped:!1});for(let e of o(a))for(let n of o(t)){let r=s(e),i=s(n);if(i>r+1e-6)continue;let o=(e[1][0]-e[0][0])/r,l=(e[1][1]-e[0][1])/r,u=(n[1][0]-n[0][0])/i,d=(n[1][1]-n[0][1])/i;if(Vg(o,-u)&&Vg(l,-d))for(let[o,s]of[[e[1][0]-n[0][0],e[1][1]-n[0][1]],[e[0][0]-n[1][0],e[0][1]-n[1][1]]]){let e=t.map(([e,t])=>[e+o,t+s]);Kh(a,e)<1e-6&&c.push({points:e,full:Vg(r,i)})}}}let l=c.find(e=>e.full)??c[0];return l?[{pieceId:r.pieceId,points:a},{pieceId:i.pieceId,points:l.points}]:null}function Ug(e,t,n){let r=Hg(e,t,n);return r?_g(zg(e).flatMap((e,i)=>i===n?[]:i===t?[{parts:r}]:[e]),!0):null}var Wg={"small-a":{into:`medium`,extra:[`small-b`]},"small-b":{into:`medium`,extra:[`small-a`]},medium:{into:`large-a`,extra:[`small-a`,`small-b`]}};function Gg(e,t){let n=Bg(e,t),r=n&&Wg[n.pieceId];if(!n||!r)return null;let i=qg([$(r.into,{x:0,y:0,rotation:n.pose.rotation,flipped:!1})],[n.pieceId,...r.extra]);return i&&_g(zg(e).map((e,n)=>n===t?{parts:i}:e),!0)}function Kg(e,t){let n=e.groups??e.slots.map((e,t)=>[t]),r=n.findIndex(n=>n.length===1&&e.slots[n[0]].pieceId===t);if(r<0||!Rg[t])return null;let i=qg([$(t,e.slots[n[r][0]].pose)],Rg[t]);return i&&_g(zg(e).map((e,t)=>t===r?{parts:i}:e),!0)}function qg(e,t){let n=e=>Math.abs(e.reduce((t,[n,r],i)=>{let[a,o]=e[(i+1)%e.length];return t+n*o-a*r},0))/2,r=e.reduce((e,t)=>e+n(t),0),i=[...t].sort((e,t)=>n($(t,Jg))-n($(e,Jg)));if(Math.abs(i.reduce((e,t)=>e+n($(t,Jg)),0)-r)>1e-6)return null;let a=[],o=t=>{if(t===i.length)return!0;let r=[...e.flat(),...a.flatMap(e=>e.points)];for(let s=0;s<360;s+=45){let c=$(i[t],{...Jg,rotation:s}),l=n(c);for(let[n,s]of c)for(let[u,d]of r){let r=c.map(([e,t])=>[e+u-n,t+d-s]);if(!(Math.abs(e.reduce((e,t)=>e+Kh(r,t),0)-l)>1e-6)&&!a.some(e=>Kh(r,e.points)>1e-6)){if(a.push({pieceId:i[t],points:r}),o(t+1))return!0;a.pop()}}}return!1};return o(0)?a:null}var Jg={x:0,y:0,rotation:0,flipped:!1},Yg=45e3,Xg=[{id:`hide`,week:1,label:`조각 숨기기`,kinds:[`place`],text:`조각 하나가 숨었어요!`,lesson:`숨은 조각도 모양을 떠올리면 찾을 수 있어요.`},{id:`split`,week:1,label:`조각 쪼개기`,kinds:[`place`,`pick`],lockOnly:!0,text:`조각이 쪼개졌어요! 작은 조각을 붙여 채워 봐요.`,lesson:`큰 조각은 작은 조각 여러 개를 붙여 만들 수 있어요.`},{id:`merge`,week:1,label:`구멍 합치기`,kinds:[`place`],lockOnly:!0,text:`구멍 두 개가 하나로 붙었어요! 조각을 모아 채워요.`,lesson:`조각 여러 개를 모으면 큰 모양이 돼요.`},{id:`bigger`,week:1,label:`크기 속임`,kinds:[`place`],lockOnly:!0,text:`구멍 하나가 커졌어요! 작은 조각을 모아 채워요.`,lesson:`같은 모양이라도 크기가 달라요. 작은 조각을 모으면 큰 조각이 돼요.`},{id:`take`,week:2,label:`조각 빼기`,kinds:[`place`],text:`놓여 있던 조각 하나가 빠졌어요! 빈 곳을 채워요.`,lesson:`빈 곳 모양을 보면 어떤 조각이 들어갈지 알 수 있어요.`},{id:`glue`,week:2,label:`조각 합치기`,kinds:[`pick`],text:`정답 조각 두 개가 하나로 붙었어요! 붙은 조각을 찾아요.`,lesson:`붙은 조각은 두 조각을 모은 모양이에요.`},{id:`cover`,week:2,label:`판 가리기`,kinds:[`pick`],text:`그림이 3초 뒤에 가려져요! 빈 곳을 잘 봐 둬요.`,lesson:`빈 곳 모양을 기억하면 가려져도 맞힐 수 있어요.`},{id:`tilt`,week:3,label:`삐뚤게 돌리기`,kinds:[`place`,`turn`],text:`조각 하나가 삐뚤어졌어요! 방향을 맞춰요.`,lesson:`조각을 돌리면 방향이 바뀌어도 모양은 그대로예요.`},{id:`tilt2`,week:3,label:`두 개 삐뚤게`,kinds:[`turn`],text:`조각 두 개가 삐뚤어졌어요!`,lesson:`하나씩 돌려 그림자와 맞춰 보면 돼요.`},{id:`dark`,week:3,label:`불 깜빡`,kinds:[`turn`],text:`손전등이 잠깐 꺼져요!`,lesson:`그림자가 안 보여도 조각 모양을 기억하면 맞출 수 있어요.`},{id:`rotate`,week:4,label:`그림자 돌리기`,kinds:[`place`],text:`그림자가 돌아갔어요! 돌아간 그림자에 맞춰 만들어요.`,lesson:`그림자가 돌아가도 같은 조각으로 만들 수 있어요.`},{id:`fake`,week:4,label:`가짜 조각`,kinds:[`place`],text:`쟁반에 가짜 조각이 섞였어요! 칠교 조각만 골라 써요.`,lesson:`칠교 일곱 조각의 모양을 알면 가짜를 골라낼 수 있어요.`}],Zg={1:[`split`,`merge`,`bigger`],2:[`split`,`glue`,`cover`],4:[`rotate`,`fake`,`take`]},Qg=e=>Xg.find(t=>t.id===e),$g=(e,t)=>Math.min(e-1,Math.floor(t()*e)),e_=(e,t)=>{let n=[...e];for(let e=n.length-1;e>0;e--){let r=$g(e+1,t);[n[e],n[r]]=[n[r],n[e]]}return n},t_=e=>e.kind===`place`&&e.target.id===`lock`,n_=(e,t,n)=>(Zg[t]?.includes(e.id)??e.week<=t)&&e.kinds.includes(n.kind)&&(!e.lockOnly||n.kind!==`place`||t_(n)),r_=(e,t,n)=>e_(Xg.filter(n=>n_(n,e,t)).flatMap(e=>[e.id,e.id]),n),i_=(e,t,n,r,i)=>{let a=[...e],o=[...t];for(;a.length<3;)o.length||(o=r_(n,r,i)),a.push(o.shift());return{hand:a,deck:o}};function a_(e,t){let n=Lg(e,t),{hand:r,deck:i}=i_([],r_(e,n[0],t),e,n[0],t);return{week:e,rounds:n,room:0,turn:`saboteur`,hearts:{player:5,saboteur:5},hand:r,deck:i,trap:null,winner:null,lastCard:null,missed:[]}}var o_=e=>e.flatMap((t,n)=>e.slice(n+1).map(e=>`${t},${e}`)).slice(0,3),s_=e=>Ih.findIndex(t=>Hh(t.shape,Ih.find(t=>t.id===e).shape));function c_(e,t){let n=e.rounds[e.room];if(!n_(Qg(t),e.week,n))return[];if(n.kind===`place`){let e=new Set([...n.tray,...n.fixed.map(e=>n.target.slots[e].pieceId)]);if(t===`hide`||t===`tilt`)return[...n.tray];if(t===`split`)return n.tray.filter(t=>Rg[t]?.every(t=>!e.has(t))&&n.target.slots.some(e=>e.pieceId===t));if(t===`take`)return n.fixed.map(String);let r=n.target.groups?.length??0,i=Array.from({length:r},(e,t)=>t);return t===`merge`&&t_(n)?o_(i).filter(e=>{let[t,r]=e.split(`,`).map(Number);return!!Ug(n.target,t,r)}):t===`bigger`&&t_(n)?i.filter(t=>{let r=n.target.groups[t],i=r.length===1?Wg[n.target.slots[r[0]].pieceId]:void 0;return!!i&&i.extra.every(t=>!e.has(t))&&!!Gg(n.target,t)}).map(String):(t===`rotate`||t===`fake`)&&!t_(n)?[``]:[]}if(n.kind===`pick`){let e=n.answers.filter(e=>e.buttons.length===1&&e.slots.length===1);if(t===`split`)return e.map(e=>e.buttons[0]).filter(e=>Rg[e]);if(t===`glue`){let t=ug[n.target].slots,r=e=>$(t[e].pieceId,t[e].pose);return e.flatMap((t,n)=>e.slice(n+1).filter(e=>Yh(r(t.slots[0]),r(e.slots[0]))>.3).map(e=>`${t.buttons[0]},${e.buttons[0]}`))}return t===`cover`?[``]:[]}let r=ug[n.target].slots.map((e,t)=>t).filter(e=>!n.crooked.some(t=>t.slot===e));return t===`tilt`?r.map(String):t===`tilt2`?o_(r):t===`dark`?[``]:[]}function l_(e,t,n,r){if(e.winner||e.turn!==`saboteur`||!e.hand.includes(t)||!c_(e,t).includes(n))return e;let i=[...e.hand];i.splice(i.indexOf(t),1);let a=i_(i,e.deck,e.week,e.rounds[e.room],r);return{...e,...a,trap:{card:t,target:n},lastCard:t,turn:`player`}}function u_(e){for(let t of e.hand){let n=c_(e,t);if(n.length)return{card:t,target:n[0]}}return null}var d_=e=>e.winner||e.turn!==`saboteur`?e:{...e,trap:null,turn:`player`};function f_(e,t,n){if(e.winner||e.turn!==`player`)return e;let r={...e.hearts};t?r.saboteur--:r.player--;let i=r.saboteur<=0||t&&e.room===e.rounds.length-1?`player`:r.player<=0?`saboteur`:null;return{...e,hearts:r,winner:i,trap:null,turn:`saboteur`,room:t&&!i?e.room+1:e.room,missed:!t&&n?[...e.missed,n]:e.missed}}var p_=e=>({...e,slots:e.slots.map(e=>({...e,pose:{...e.pose,x:-e.pose.y,y:e.pose.x,rotation:(e.pose.rotation+90)%360}}))});function m_(e,t){if(t.card===`split`){let n=Rg[t.target].map(e=>`${e}#split`);return{...e,answers:e.answers.map(e=>e.buttons.includes(t.target)?{...e,buttons:n}:e)}}let[n,r]=t.target.split(`,`),i=ug[e.target].slots,a=e=>i.find(t=>t.pieceId===e),o=qh([$(n,a(n).pose),$(r,a(r).pose)]),s=o.reduce((e,t)=>e+t[0],0)/o.length,c=o.reduce((e,t)=>e+t[1],0)/o.length,l={id:`glue`,name:`붙은 조각`,shape:o.map(([e,t])=>[e-s,t-c]),color:Bh(n).color};zh([l]);let u=e.answers.filter(e=>e.buttons.includes(n)||e.buttons.includes(r)).flatMap(e=>e.slots);return{...e,extras:[l],buttons:[...e.buttons,l.id],answers:[...e.answers.filter(e=>!e.buttons.includes(n)&&!e.buttons.includes(r)),{buttons:[l.id],slots:u}]}}function h_(e,t){let n={round:e,hidden:[],spun:[],dark:!1,cover:!1};if(!t)return n;let r=t.target.split(`,`).filter(Boolean).map(Number);if(e.kind===`pick`)t.card===`cover`?n.cover=!0:(t.card===`split`||t.card===`glue`)&&(n.round=m_(e,t));else if(e.kind===`place`){if(t.card===`hide`)n.hidden=[t.target];else if(t.card===`tilt`)n.spun=[t.target];else if(t.card===`split`)n.round={...e,target:t_(e)&&Kg(e.target,t.target)||e.target,tray:[...e.tray.filter(e=>e!==t.target),...Rg[t.target]]};else if(t.card===`merge`)n.round={...e,target:Ug(e.target,r[0],r[1])??e.target};else if(t.card===`bigger`){let t=Wg[e.target.slots[e.target.groups[r[0]][0]].pieceId];n.round={...e,target:Gg(e.target,r[0])??e.target,tray:[...e.tray,...t.extra]}}else t.card===`rotate`?n.round={...e,target:p_(e.target)}:t.card===`fake`?n.round={...e,tray:[...e.tray,Lh.id]}:t.card===`take`&&(n.round={...e,fixed:e.fixed.filter(e=>!r.includes(e)),tray:[...e.tray,...r.map(t=>e.target.slots[t].pieceId)]})}else t.card===`dark`?n.dark=!0:(t.card===`tilt`||t.card===`tilt2`)&&(n.round={...e,crooked:[...e.crooked,...r.map(e=>({slot:e,turn:45}))]});return n}var g_=(e,t,n)=>{let r=e.map(e=>e.score),i=Math.min(...r),a=Math.max(...r)-i||1,o=r.map(e=>Math.exp(8*t*(e-i)/a)),s=n()*o.reduce((e,t)=>e+t,0);for(let t=0;t<e.length;t++)if((s-=o[t])<0)return e[t].move;return e[e.length-1].move};function __(e,t,n){let r=new Set(e.missed.map(s_)),i=e.hand.flatMap(t=>c_(e,t).map(n=>({move:{card:t,target:n},score:(Qg(t).week===e.week?2:0)-(t===e.lastCard)+(Ih.some(e=>e.id===n)&&r.has(s_(n))?1:0)})));return i.length?g_(i,t,n):null}var v_={1:25e3,2:18e3,3:2e4,4:35e3};function y_(e,t,n){return{ms:Math.min(44e3,Math.round((v_[e]??25e3)*(1.3-t))),success:n()>=.35*(1-t)}}var b_=[`파랑`,`노랑`,`빨강`,`초록`,`보라`,`주황`],x_=[`토끼`,`곰`,`여우`,`다람쥐`,`고양이`,`펭귄`,`사자`,`코끼리`],S_=(e,t)=>e[Math.min(e.length-1,Math.floor(t()*e.length))],C_=e=>`${S_(b_,e)} ${S_(x_,e)}`,w_=`tangram-turn-skill`,T_=()=>Em(Number(localStorage.getItem(w_)??NaN)),E_=(e,t)=>localStorage.setItem(w_,String(Dm(e,+!!t)));function D_(e,t,n,r=1){let i=new Set,a=e=>new Promise(t=>{let n=window.setTimeout(()=>{i.delete(n),t()},e*r);i.add(n)});return{name:C_(n),async nextCard(e){return await a(3e3+n()*3e3),__(e,t,n)??u_(e)},async playRoom(){let r=y_(e,t,n);return await a(r.ms),{success:r.success}},sendCard(){},sendResult(){},onLeft(){},dispose(){i.forEach(e=>clearTimeout(e)),i.clear()}}}var O_=`rods-turn-skill`;function k_(e,t,n){let i=Tp(),a=()=>{},o=`solo`,c=t.only??1,l=`player`,u=`player`,d=e=>{a(),a=e};function f(){d(()=>{});let a=r.filter(e=>!t.only||e===t.only),p=(e,t,n,r)=>`<div class="pick" role="group" aria-label="${e}">${n.map(([e,n])=>`<button type="button" data-${t}="${e}" aria-pressed="${e===r}">${n}</button>`).join(``)}</div>`;e.innerHTML=`
      <main class="shelf kits versus-menu tangram-duel-menu rods-duel-menu">
        <button class="versus-back" type="button" aria-label="교구 목록">${s(`prev`)}</button>
        <h1>길이막대 대결</h1>
        <p class="lead">방해꾼 쿵쿵이가 함정 카드를 놓으면 플레이어가 막대 방을 풀어요. 하트 5개를 먼저 지키는 쪽이 이겨요!</p>
        ${p(`방식`,`mode`,[[`solo`,`혼자서 플레이`],[`split`,`같이 플레이`]],o)}
        ${p(`주차`,`week`,a.map(e=>[String(e),`${e}주차`]),String(c))}
        <div class="duel-solo">${p(`내 역할`,`role`,[[`player`,`플레이어`],[`saboteur`,`방해꾼`]],l)}</div>
        <div class="duel-split">${p(`왼쪽 화면`,`left`,[[`player`,`플레이어`],[`saboteur`,`방해꾼`]],u)}</div>
        <button class="go" type="button">시작</button>
      </main>`;let m=e.querySelector(`main`),h=()=>{m.querySelector(`.duel-solo`).hidden=o!==`solo`,m.querySelector(`.duel-split`).hidden=o!==`split`};h(),m.querySelector(`.versus-back`).addEventListener(`click`,n),m.addEventListener(`click`,e=>{let t=e.target.closest(`[data-mode], [data-week], [data-role], [data-left]`);if(!t)return;let{mode:n,week:r,role:i,left:a}=t.dataset;n?o=n:r?c=Number(r):i?l=i:a&&(u=a);let s=n?`mode`:r?`week`:i?`role`:`left`;m.querySelectorAll(`[data-${s}]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e===t))),h()}),m.querySelector(`.go`).addEventListener(`click`,()=>{if(o===`split`){d(Nh(e,{week:c,left:u,random:t.random,calm:i},f));return}let n=Em(Number(localStorage.getItem(O_)??NaN));d(Nh(e,{week:c,left:l,random:t.random,calm:i,solo:{name:C_(t.random),skill:n,speed:t.aiSpeed??1,onEnd:e=>localStorage.setItem(O_,String(Dm(n,+!!e)))}},f))})}return f(),()=>a()}var A_=[1,2,3,4,5],j_=[{kind:`stairs`,text:`섬 사이에 막대를 세워 계단을 놓아요. 건너편 섬 높이를 봐요.`,order:`up`,lengths:A_,placed:[]},{kind:`stairs`,text:`이번 섬은 더 낮아요. 계단 한 칸이 비었어요. 맞는 막대를 찾아 채워요.`,order:`down`,lengths:A_,placed:[1,2,4,5]},{kind:`stairs`,text:`쿵쿵이가 계단 막대 두 개를 꽝! 붙였어요. 떼어서 섬 높이에 맞게 놓아요.`,order:`up`,lengths:A_,placed:[1,4,5],glue:[2,3]},{kind:`stairs`,text:`건너편 섬 높이를 봐요. 어떤 막대부터 세워야 할까요?`,order:`down`,lengths:[2,4,5,7,9],placed:[]},{kind:`riddle`,text:`커튼 뒤 친구는 누구일까요? 친구들의 말을 듣고 찾아요.`,clues:[{giver:4,longer:!0}],candidates:[2,6,3],answer:6},{kind:`riddle`,text:`커튼 뒤 친구는 누구일까요? "나보다 짧아"를 잘 들어요.`,clues:[{giver:5,longer:!1}],candidates:[7,3,8,6],answer:3},{kind:`riddle`,text:`두 친구의 말을 모두 맞춰요. 누구보다 길고, 누구보다 짧을까요?`,clues:[{giver:3,longer:!0},{giver:7,longer:!1}],candidates:[5,2,8,9],answer:5},{kind:`culprit`,text:`말풍선을 누르면 키를 대 봐요. 틀리게 말한 친구 아래 "범인이야!"를 눌러요.`,friends:[4,5,3,7],says:[{about:2,longer:!1},{about:0,longer:!0},{about:3,longer:!0},{about:1,longer:!1}],culprit:1},{kind:`make`,text:`섬과 섬 사이에 다리를 놓아요. 막대를 섬 끝에 세워 쌓고, 확인을 누르면 쓰러져 다리가 돼요.`,target:6},{kind:`make`,text:`막대 2개만 이어 세워서 강 폭과 딱 맞는 다리를 만들어요.`,target:7,limit:2},{kind:`make`,text:`쿵쿵이가 막대를 붙여 놓았어요. 붙은 막대도 써 보고, 떼어서 써도 돼요.`,target:7,glue:[4,2],without:[7]},{kind:`make`,text:`강 폭과 같은 막대가 없어요! 다른 막대를 이어 세워 다리를 만들어요.`,target:6,without:[6]},{kind:`tile`,text:`물고기까지 클립 몇 개쯤일까요? 클립을 이어 줄을 만들고 확인을 눌러 던져요.`,length:4},{kind:`tile`,text:`더 깊은 곳의 물고기예요. 몇 개쯤일지 짐작해서 줄을 만들어 낚아 봐요.`,length:7},{kind:`lay`,text:`흰 막대로 바르게 잰 그림을 골라요.`,length:5,lays:[`overlap`,`ok`,`gap`]},{kind:`count`,text:`쿵쿵이가 흰 막대를 붙여 버렸어요! 흰 막대 몇 개일까요?`,units:5,choices:[4,5,6]}],M_=`http://www.w3.org/2000/svg`,N_=e=>document.createElementNS(M_,e),P_=e=>e.map(e=>e.join(`,`)).join(` `),F_={id:`free`,name:`만들기 판`,slots:[]};function I_(e,t,n,r,i,a,o){if(!t.length)throw Error(`칠교 단계가 필요해요.`);let c=document.createElement(`section`);c.className=`tangram-panel`,c.hidden=!0,c.setAttribute(`aria-label`,`칠교 모양 만들기`),c.innerHTML=`
    <header class="tangram-heading"><div><small></small><h2></h2></div><span class="tangram-count" aria-live="polite"></span></header>
    <div class="tangram-board"></div>
    <p class="tangram-selection" aria-live="polite">조각을 골라 그림자에 옮겨 보세요.</p>
    <div class="tangram-actions">
      <button type="button" data-action="flip">↔ 뒤집기</button>
      <button type="button" data-action="hint" aria-pressed="false">조각 힌트</button>
      <button type="button" data-action="reset">처음부터</button>
      <button type="button" data-action="next" hidden>다음 친구 만들기 →</button>
      <button type="button" data-action="start" hidden>이야기 시작 →</button>
    </div>
    <p class="tangram-help">조각을 끌어서 이동 · ↻ 손잡이를 누르거나 끌어서 회전<span>키보드: 방향키 이동 · R 회전 · F 뒤집기 · Enter 놓기</span></p>`,e.append(c),i?.title?(c.querySelector(`h2`).textContent=i.title,c.querySelector(`small`).textContent=i.intro??`내가 만든 친구가 이야기의 주인공이 돼요`):c.querySelector(`.tangram-heading > div`).remove(),i?.continueLabel&&(c.querySelector(`[data-action="start"]`).textContent=`${i.continueLabel} →`),i?.nextLabel&&(c.querySelector(`[data-action="next"]`).textContent=`${i.nextLabel} →`);let l=c.querySelector(`.tangram-board`),u=c.querySelector(`.tangram-count`),d=c.querySelector(`.tangram-selection`),f=e=>c.querySelector(`[data-action="${e}"]`),p=N_(`svg`);p.setAttribute(`aria-label`,`칠교 조각과 목표 그림자`);let m=N_(`rect`);m.setAttribute(`class`,`tangram-tray`);let h=N_(`text`),g=N_(`text`);h.textContent=`칠교 조각`,h.setAttribute(`class`,`tangram-board-label`),g.setAttribute(`class`,`tangram-board-label`),g.dataset.role=`target`;let _=N_(`g`),v=N_(`g`),y=N_(`g`),b,x,S=N_(`g`),C=N_(`line`),w=N_(`circle`);S.setAttribute(`class`,`tangram-axis`),S.setAttribute(`aria-hidden`,`true`),S.append(C,w),p.append(m,h,g,_,v,y,S),l.append(p);let T=document.createElement(`button`);T.type=`button`,T.className=`tangram-rotate-handle`,T.innerHTML=s(`turnRight`),T.setAttribute(`aria-label`,`선택한 조각 회전`),T.title=`누르면 45도 회전 · 끌어서 돌리기`,T.hidden=!0,l.append(T);let E=new AbortController,{signal:D}=E,O;a&&(c.setAttribute(`role`,`dialog`),c.setAttribute(`aria-modal`,`true`),O=document.createElement(`button`),O.type=`button`,O.className=`tangram-close`,O.textContent=`이야기로 돌아가기`,O.addEventListener(`click`,a,{signal:D}),c.querySelector(`header`).append(O));let k=new Map,A=new Map,j=new Map,M=new Set,N=new Set,P=0,F={},I=0,L,ee=!1,te=!1,ne=[...new Set(t.flatMap(e=>e.tray??[]))].filter(e=>!Ih.some(t=>t.id===e)),R=[...Ih,...ne.map(e=>Bh(e))],z=new Map,B=!1,V=1,H=0,re=0,U={x:-9,y:-4,width:17,height:8},ie,ae,oe=()=>t[I],W=()=>{let e=oe().target;return typeof e==`string`?e===F_.id?F_:ug[e]:e},se=new Set,ce=new Set,le=()=>!W().slots.length,ue=()=>t[I].learn?t[I].text:le()?`조각을 끌어 마음대로 모양을 만들어 보세요.`:`조각을 골라 그림자에 옮겨 보세요.`,de=()=>ee&&I===t.length-1,fe=()=>!!oe().learn,pe=()=>!W().groups&&(fe()||!!oe().whole)&&!oe().noTray&&W().slots.length>0,me=()=>W().groups??(pe()?[W().slots.map((e,t)=>t)]:W().slots.map((e,t)=>[t])),he=()=>!!W().groups||pe(),ge=e=>$(e,A.get(e)),_e=e=>j.has(e)&&!ce.has(e)&&he()&&!ee,ve=e=>{j.delete(e),Se()},ye=e=>{let t=me()[e].reduce((e,t)=>e+Gh($(W().slots[t].pieceId,W().slots[t].pose)),0),n=[...j].filter(([,t])=>t===e).reduce((e,[t])=>e+Gh(ge(t)),0);return Math.abs(t-n)<1e-4},be=(e,t)=>Kh(e,$(t.pieceId,t.pose))>1e-4,xe=()=>he()?me().flatMap((e,t)=>ye(t)?[t]:[]):[...j.values()],Se=()=>n({stage:I+1,solved:de(),assemblies:{...F},text:ee?de()?i?.completion??`친구들이 모두 준비됐어요! 이제 내가 만든 친구들과 이야기를 시작해요.`:`친구 한 명이 준비됐어요! 다음 친구도 만들어 볼까요?`:t[I].text}),Ce=([e,t])=>[e*V+H,t*V+re],we=(e,t)=>[(e-H)/V,(t-re)/V],G=e=>{let t=p.getScreenCTM();if(!t)return[0,0];let n=new DOMPoint(e.clientX,e.clientY).matrixTransform(t.inverse());return we(n.x,n.y)};function Te(){let e=!!L&&!j.has(L)&&!c.hidden;if(T.hidden=!e,S.style.display=e?``:`none`,!e)return;let t=p.getScreenCTM();if(!t)return;let n=A.get(L),[r,i]=Ce([n.x,n.y]),a=$(L,n).map(Ce),o=Math.max(.001,Math.hypot(t.a,t.b)),s=24/o,u=U.x+s,d=U.x+U.width-s,f=U.y+s,m=U.y+U.height-s,_=e=>({x:Math.min(...e.map(e=>e[0])),y:Math.min(...e.map(e=>e[1])),right:Math.max(...e.map(e=>e[0])),bottom:Math.max(...e.map(e=>e[1]))}),v=_(a),y=s+8/o,b=R.map(e=>_($(e.id,A.get(e.id)).map(Ce)));[h,g,...p.querySelectorAll(`.tangram-shape-badge`)].filter(e=>e.style.display!==`none`).forEach(e=>{let t=e.getBBox();b.push({x:t.x,y:t.y,right:t.x+t.width,bottom:t.y+t.height})});let x=[[r,v.y-y],[v.right+y,i],[r,v.bottom+y],[v.x-y,i],[v.right+y,v.y-y],[v.right+y,v.bottom+y],[v.x-y,v.bottom+y],[v.x-y,v.y-y]].map(([e,t])=>{e=Math.max(u,Math.min(d,e)),t=Math.max(f,Math.min(m,t));let n=b.reduce((n,r)=>n+Math.max(0,Math.min(e+s,r.right)-Math.max(e-s,r.x))*Math.max(0,Math.min(t+s,r.bottom)-Math.max(t-s,r.y)),0);return{x:e,y:t,overlap:n}}).reduce((e,t)=>t.overlap<e.overlap?t:e),E=x.x,D=x.y;C.setAttribute(`x1`,String(r)),C.setAttribute(`y1`,String(i)),C.setAttribute(`x2`,String(E)),C.setAttribute(`y2`,String(D)),w.setAttribute(`cx`,String(r)),w.setAttribute(`cy`,String(i)),w.setAttribute(`r`,String(4/o));let O=new DOMPoint(E,D).matrixTransform(t),k=l.getBoundingClientRect();T.style.left=`${O.x-k.left}px`,T.style.top=`${O.y-k.top}px`}function K(){k.forEach((e,t)=>{let n=A.get(t);e.setAttribute(`points`,P_($(t,n).map(Ce))),Object.assign(e.dataset,{x:String(n.x),y:String(n.y),rotation:String(n.rotation),flipped:String(n.flipped)}),e.dataset.selected=String(t===L),e.dataset.placed=String(j.has(t)),e.setAttribute(`aria-pressed`,String(t===L));let r=j.has(t)&&!_e(t);e.setAttribute(`aria-disabled`,String(r)),e.setAttribute(`tabindex`,r?`-1`:`0`),e.style.display=se.has(t)?``:`none`}),c.dataset.stage=String(I+1),c.dataset.solved=String(de()),u.textContent=le()?`자유 놀이`:oe().whole?`놓은 조각 ${j.size}개`:fe()?W().groups?`구멍 ${xe().length} / ${me().length}`:`${j.size} / ${W().slots.length}조각`:`${t.length>1?`${I+1} / ${t.length}단계 · `:``}${j.size} / ${W().slots.length}조각`,f(`hint`).hidden=le(),f(`flip`).hidden=fe(),f(`flip`).disabled=!L||j.has(L),c.querySelector(`.tangram-help span`).textContent=fe()?`키보드: 방향키 이동 · R 회전 · Enter 놓기`:`키보드: 방향키 이동 · R 회전 · F 뒤집기 · Enter 놓기`,f(`next`).hidden=!ee||I===t.length-1,f(`start`).hidden=!de()||!r,f(`hint`).setAttribute(`aria-pressed`,String(te)),v.querySelectorAll(`polygon`).forEach((e,t)=>{e.style.opacity=te||oe().hint&&t<3?`1`:`0`}),Te()}function Ee(e){j.has(e)&&!_e(e)||!se.has(e)||(L=e,d.textContent=`${R.find(t=>t.id===e).name} 선택 · ↻ 손잡이로 돌려 보세요.`,K())}function q(e){let t=A.get(e),n=$(e,t),r=[...M].filter(t=>t!==e&&se.has(t)).map(e=>$(e,A.get(e))),i;for(let[e,t]of n)for(let[a,o]of r.flat()){let s=a-e,c=o-t,l=Math.hypot(s,c);if(l>.8)continue;let u=n.map(([e,t])=>[e+s,t+c]);if(r.some(e=>Kh(u,e)>1e-4))continue;let d=r.reduce((e,t)=>e+Yh(u,t),0);(!i||d>i.contact+1e-6||Math.abs(d-i.contact)<=1e-6&&l<i.d)&&(i={dx:s,dy:c,contact:d,d:l})}i&&(i.contact>1e-6||i.d<=.45)&&(t.x+=i.dx,t.y+=i.dy)}function De(e){if(le()){M.add(e),oe().snap&&q(e),K(),x?.(e);return}if(he()){Oe(e);return}let t=Uh(e,A.get(e),W(),new Set(j.values()));if(t<0){let t=A.get(e),n=new Set(j.values());fe()&&W().slots.some((e,r)=>!n.has(r)&&Math.hypot(e.pose.x-t.x,e.pose.y-t.y)<1.1)&&(M.delete(e),ze(e),L=void 0,k.get(e).dataset.bounce=String(Date.now()),d.textContent=`모양이 달라요. 다른 조각을 넣어 봐요.`,o?.(e)),K()}else{if(A.set(e,{...W().slots[t].pose}),j.set(e,t),L=void 0,ee=j.size===W().slots.length,ee){let e=Array(W().slots.length);j.forEach((t,n)=>{e[t]=n}),F[W().id]=e}d.textContent=ee?`${W().name} 완성!`:`잘 맞았어요! ${W().slots.length-j.size}조각 남았어요.`,K(),Se()}}function Oe(e){let t=A.get(e),n=e===Lh.id?null:Jh(e,t,W(),[...j.keys()].map(ge),oe().whole?1:void 0);if(!n){!oe().whole&&W().slots.some(e=>Math.hypot(e.pose.x-t.x,e.pose.y-t.y)<1.1)&&(M.delete(e),ze(e),L=void 0,k.get(e).dataset.bounce=String(Date.now()),d.textContent=`그 자리에는 안 들어가요. 다른 조각이나 방향으로 해 봐요.`,o?.(e)),K();return}let r=$(e,n),i=W().slots,a=me().findIndex(e=>e.some(e=>be(r,i[e])));A.set(e,n),j.set(e,a),L=void 0,ee=me().every((e,t)=>ye(t)),d.textContent=ee?`${W().name} 완성!`:ye(a)?`구멍 하나를 다 채웠어요!`:`잘 들어갔어요! 남은 곳도 채워요.`,K(),Se()}function ke(e){if(!L||j.has(L))return;let t=A.get(L);M.add(L),e===`rotate`?t.rotation=(t.rotation+45)%360:Object.assign(t,Vh(t)),Ae(L),K(),De(L)}function Ae(e){let t=A.get(e),n=$(e,{...t,x:0,y:0}),[r,i]=we(U.x+.1,U.y+.1),[a,o]=we(U.x+U.width-.1,U.y+U.height-.1);t.x=Math.max(r-Math.min(...n.map(e=>e[0])),Math.min(a-Math.max(...n.map(e=>e[0])),t.x)),t.y=Math.max(i-Math.min(...n.map(e=>e[1])),Math.min(o-Math.max(...n.map(e=>e[1])),t.y))}R.forEach(e=>{let t=N_(`polygon`);k.set(e.id,t),y.append(t),t.dataset.piece=e.id,t.setAttribute(`class`,`tangram-piece`),t.setAttribute(`fill`,e.color),t.setAttribute(`role`,`button`),t.setAttribute(`aria-label`,e.name),t.addEventListener(`focus`,()=>Ee(e.id),{signal:D}),t.addEventListener(`pointerdown`,n=>{if(n.button!==0||j.has(e.id)&&!_e(e.id)||N.has(e.id)||ie||ae)return;j.has(e.id)&&ve(e.id),n.preventDefault(),Ee(e.id),y.append(t),t.focus();let[r,i]=G(n),a=A.get(e.id);ie={pointer:n.pointerId,id:e.id,dx:a.x-r,dy:a.y-i},t.setPointerCapture(n.pointerId)},{signal:D})}),p.addEventListener(`pointermove`,e=>{if(!ie||e.pointerId!==ie.pointer)return;let[t,n]=G(e),r=A.get(ie.id);r.x=t+ie.dx,r.y=n+ie.dy,M.add(ie.id),Ae(ie.id),K()},{signal:D});let je=e=>{if(!ie||e.pointerId!==ie.pointer)return;let t=ie.id;ie=void 0;let n=k.get(t);n.hasPointerCapture(e.pointerId)&&n.releasePointerCapture(e.pointerId),e.type===`pointerup`&&De(t)};p.addEventListener(`pointerup`,je,{signal:D}),p.addEventListener(`pointercancel`,je,{signal:D}),p.addEventListener(`lostpointercapture`,()=>{ie=void 0},{signal:D}),T.addEventListener(`pointerdown`,e=>{if(e.button!==0||!L||j.has(L)||ie||ae)return;e.preventDefault(),e.stopPropagation();let t={...A.get(L)},[n,r]=G(e);ae={pointer:e.pointerId,id:L,start:t,angle:Math.atan2(r-t.y,n-t.x),x:e.clientX,y:e.clientY,moved:!1},T.setPointerCapture(e.pointerId)},{signal:D}),T.addEventListener(`pointermove`,e=>{if(!ae||ae.pointer!==e.pointerId)return;let t=ae;if(t.moved||=Math.hypot(e.clientX-t.x,e.clientY-t.y)>8,!t.moved)return;let[n,r]=G(e),i=Math.atan2(r-t.start.y,n-t.start.x),a=Math.atan2(Math.sin(i-t.angle),Math.cos(i-t.angle))*180/Math.PI;A.set(t.id,{...t.start,rotation:(t.start.rotation+Math.round(a/45)*45+360)%360}),M.add(t.id),Ae(t.id),K()},{signal:D});let Me=e=>{if(!ae||ae.pointer!==e.pointerId)return;let t=ae;ae=void 0,T.hasPointerCapture(e.pointerId)&&T.releasePointerCapture(e.pointerId),e.type===`pointerup`?t.moved?De(t.id):ke(`rotate`):(A.set(t.id,t.start),K())};T.addEventListener(`pointerup`,Me,{signal:D}),T.addEventListener(`pointercancel`,Me,{signal:D}),T.addEventListener(`lostpointercapture`,Me,{signal:D}),T.addEventListener(`click`,e=>{e.detail===0&&ke(`rotate`)},{signal:D}),c.addEventListener(`keydown`,e=>{if(a&&e.key===`Escape`)e.preventDefault(),e.stopPropagation(),a();else if(a&&e.key===`Tab`){let t=Array.from(c.querySelectorAll(`button:not([disabled]):not([hidden]), [tabindex="0"]`)).filter(e=>e.getClientRects().length),n=t[0],r=t.at(-1);e.shiftKey&&document.activeElement===n?(e.preventDefault(),r?.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n?.focus())}else if(!(e.altKey||e.ctrlKey||e.metaKey)&&[`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`r`,`R`,`f`,`F`,`Enter`,` `].includes(e.key)&&(e.stopPropagation(),!(e.target instanceof HTMLButtonElement)&&(e.preventDefault(),L))){if(j.has(L)){if(!_e(L))return;ve(L)}if(e.key.toLowerCase()===`r`)ke(`rotate`);else if(e.key.toLowerCase()===`f`)fe()||ke(`flip`);else if(e.key===`Enter`||e.key===` `)De(L);else{let t=A.get(L),n=e.shiftKey?.5:.15;e.key===`ArrowLeft`&&(t.x-=n),e.key===`ArrowRight`&&(t.x+=n),e.key===`ArrowUp`&&(t.y-=n),e.key===`ArrowDown`&&(t.y+=n),M.add(L),Ae(L),K()}}},{signal:D}),f(`flip`).addEventListener(`click`,()=>ke(`flip`),{signal:D}),f(`hint`).addEventListener(`click`,()=>{te=!te,K()},{signal:D}),f(`reset`).addEventListener(`click`,()=>{Be(),Se()},{signal:D}),f(`next`).addEventListener(`click`,()=>{!ee||I+1>=t.length||(I++,Be(),Se())},{signal:D}),f(`start`).addEventListener(`click`,()=>{de()&&r?.()},{signal:D});let Ne=``;function Pe(){Ne=`${l.clientWidth}x${l.clientHeight}`,B=l.clientWidth<560,U=B?{x:-5,y:-7,width:10,height:14}:{x:-9,y:-4,width:17,height:8},p.setAttribute(`viewBox`,`${U.x} ${U.y} ${U.width} ${U.height}`);let e=W().slots.flatMap(e=>$(e.pieceId,e.pose)),t=e.length?e.map(e=>e[0]):[0],n=e.length?e.map(e=>e[1]):[0],r=Math.min(...t),i=Math.max(...t),a=Math.min(...n),o=Math.max(...n),s=!!oe().noTray;m.style.display=h.style.display=s?`none`:``,V=s?Math.min(1.5,(B?8.4:13)/(i-r),(B?11:6.4)/(o-a)):Math.min(1,6.4/(i-r),5.4/(o-a)),H=(B||s?0:3.8)-(r+i)/2*V,re=(s?.3:B?3.6:.35)-(a+o)/2*V,Fe=B?[[-3.1,-4.8],[0,-4.8],[3.1,-4.8],[-3.2,-2.6],[-1.1,-2.6],[1,-2.6],[3.2,-2.6]]:[[-7,-2],[-4.3,-2],[-7,.35],[-4.3,.35],[-7,2.5],[-5,2.5],[-2.9,2.5]];let u=B?[-4.8,-6.8,9.6,5.7]:[-8.8,-3.8,7.5,7.6];Ie=we(u[0]+u[2]/2,u[1]+u[3]/2),R.forEach(e=>{j.has(e.id)||M.has(e.id)?Ae(e.id):ze(e.id)}),[`x`,`y`,`width`,`height`].forEach((e,t)=>m.setAttribute(e,String(u[t]))),m.setAttribute(`rx`,`.3`),h.setAttribute(`x`,B?`-4.2`:`-8.2`),h.setAttribute(`y`,B?`-6.1`:`-3.1`),g.textContent=W().name,g.setAttribute(`x`,B||s?`0`:`3.8`),g.setAttribute(`y`,s?String(U.y+.6):B?`.25`:`-3.1`),g.setAttribute(`text-anchor`,`middle`);let d=W().slots,f=d.map(e=>P_($(e.pieceId,e.pose).map(Ce))),y=W().groups?me().map(e=>P_(qh(e.map(e=>$(d[e].pieceId,d[e].pose))).map(Ce))):f,x=_.querySelectorAll(`.tangram-target[data-slot]`),S=v.querySelectorAll(`.tangram-outline`);_.dataset.stage===String(I)&&x.length===d.length&&S.length===y.length?(x.forEach((e,t)=>e.setAttribute(`points`,f[t])),S.forEach((e,t)=>e.setAttribute(`points`,y[t]))):(_.replaceChildren(),v.replaceChildren(),_.dataset.stage=String(I),d.forEach((e,t)=>{let n=N_(`polygon`);n.setAttribute(`points`,f[t]),n.setAttribute(`class`,`tangram-target`),n.dataset.slot=String(t),Object.assign(n.dataset,{pieceId:e.pieceId,x:String(e.pose.x),y:String(e.pose.y),rotation:String(e.pose.rotation),flipped:String(e.pose.flipped)}),_.append(n)}),y.forEach(e=>{let t=N_(`polygon`);t.setAttribute(`points`,e),t.setAttribute(`class`,`tangram-outline`),v.append(t)}));let C=oe().whole?d.map(e=>$(e.pieceId,e.pose)):[],w=[],T=new Set(C.map((e,t)=>t));for(;T.size;){let e=[[...T][0]];for(let t=0;t<e.length;t++)C.forEach((n,r)=>{!e.includes(r)&&Yh(C[e[t]],n)>1e-6&&e.push(r)});if(e.forEach(e=>T.delete(e)),w.push(qh(e.map(e=>C[e]))),Math.abs(Gh(w.at(-1))-e.reduce((e,t)=>e+Gh(C[t]),0))>1e-4){w.length=0;break}}let E=w.length>0;_.querySelectorAll(`.tangram-merged`).forEach(e=>e.remove()),w.forEach(e=>{let t=N_(`polygon`);t.setAttribute(`class`,`tangram-target tangram-merged`),t.setAttribute(`aria-hidden`,`true`),t.setAttribute(`points`,P_(e.map(Ce))),_.append(t)}),c.toggleAttribute(`data-merged`,E),c.toggleAttribute(`data-combo`,!!W().groups),K(),b?.()}let Fe=[],Ie=[0,0],Le=new Map,Re;function ze(e){let t=Re?.(e,Ie);if(t){A.set(e,{...t});return}let n=Ih.findIndex(t=>t.id===e);if(n<0){let t=new Set(oe().tray??[]);if(z.has(e)||z.set(e,Ih.findIndex((e,n)=>!t.has(e.id)&&![...z.values()].includes(n))),n=z.get(e),n<0){let t=[...z.entries()].filter(([,e])=>e<0).findIndex(([t])=>t===e);A.set(e,{x:Ie[0]+(t%2?.9:-.9),y:Ie[1]+Math.floor(t/2)*1.2-.6,rotation:(Le.get(e)??0)%360,flipped:!1});return}}if(!Fe[n])return;let[r,i]=we(...Fe[n]);A.set(e,{x:r,y:i,rotation:((fe()?oe().spin??0:0)+(Le.get(e)??0))%360,flipped:!1})}function Be(){delete F[W().id],ie=void 0,ae=void 0,L=void 0,ee=!1,te=!1,A.clear(),j.clear(),M.clear(),se.clear(),ce.clear(),z.clear();let e=W().slots,t=oe();(t.learn?t.tray??[]:t.whole&&t.tray?t.tray:Ih.map(e=>e.id)).forEach(e=>se.add(e)),t.fixed?.forEach(t=>{let n=e[t].pieceId;se.add(n),ce.add(n),A.set(n,{...e[t].pose}),j.set(n,he()?me().findIndex(e=>e.includes(t)):t)}),ee=!!e.length&&!he()&&j.size===e.length,d.textContent=ue(),Pe()}Be();let Ve=new ResizeObserver(()=>{!c.hidden&&`${l.clientWidth}x${l.clientHeight}`!==Ne&&Pe()});Ve.observe(l);let He=N_(`g`);return He.setAttribute(`class`,`tangram-overlay`),p.append(He),{element:c,overlay:He,layers:{silhouette:_,movable:y},slotPoint:e=>Ce([W().slots[e].pose.x,W().slots[e].pose.y]),slotCount:()=>W().slots.length,say(e){d.textContent=e||ue()},filled:()=>xe(),holeCount:()=>me().length,holeShape:e=>qh(me()[e].map(e=>$(W().slots[e].pieceId,W().slots[e].pose))).map(Ce),flashHint(e){te=!0,K(),setTimeout(()=>{D.aborted||(te=!1,K())},e)},placedIds:()=>[...j.keys()].filter(e=>!ce.has(e)),trayIds:()=>[...se].filter(e=>!j.has(e)),hideFor(e,t){!j.has(e)&&se.has(e)&&(se.delete(e),L===e&&(L=void 0),K(),setTimeout(()=>{D.aborted||(se.add(e),K())},t))},drop(e){j.has(e)||(se.delete(e),L===e&&(L=void 0),K())},add(e){se.has(e)||(se.add(e),M.delete(e),ze(e),k.get(e).dataset.bounce=String(Date.now()),K())},unplace(e){j.has(e)&&!ce.has(e)&&(j.delete(e),M.delete(e),ze(e),ee=!1,k.get(e).dataset.bounce=String(Date.now()),K(),Se())},spin(e,t){if(j.has(e))return;Le.set(e,((Le.get(e)??0)+t)%360);let n=A.get(e);n.rotation=(n.rotation+t)%360,Ae(e),K()},slotShape:e=>$(W().slots[e].pieceId,W().slots[e].pose).map(Ce),onLayout(e){b=e,e()},boardPoint:e=>Ce(e),trayPoint:()=>[Number(m.getAttribute(`x`))+Number(m.getAttribute(`width`))/2,Number(m.getAttribute(`y`))+Number(m.getAttribute(`height`))/2],suck(e,t,n){let r=W().slots[e].pieceId,i=k.get(r),a=A.get(r),[o,s]=Ce([a.x,a.y]),c=n*n,l=Math.atan2(t[1]-s,t[0]-o)*180/Math.PI,u=Math.sin(n*Math.PI),d=Math.max(0,1-c),f=d*(1+u*.6),p=d*(1-u*.35);i.setAttribute(`transform`,`translate(${o+(t[0]-o)*c} ${s+(t[1]-s)*c}) rotate(${l}) scale(${f} ${p}) rotate(${-l+n*300}) translate(${-o} ${-s})`)},act(e){if(!L||j.has(L))return!1;if(e===`rotate`||e===`flip`)return ke(e),!0;let t=A.get(L),n=.5;return t.x+=e===`left`?-.5:e===`right`?n:0,t.y+=e===`up`?-.5:e===`down`?n:0,M.add(L),Ae(L),K(),le()?x?.(L):De(L),!0},selectedName:()=>L?R.find(e=>e.id===L).name:void 0,onMove(e){x=e},laid:()=>[...M].filter(e=>se.has(e)).map(e=>({pieceId:e,pose:{...A.get(e)}})),async arrange(e,t=!0){ie=void 0,ae=void 0,L=void 0,M.clear();let n=new Map(Ih.map(e=>[e.id,{...A.get(e.id)}]));Ih.forEach(t=>{let n=e.find(e=>e.pieceId===t.id);n?(A.set(t.id,{...n.pose}),M.add(t.id)):ze(t.id)});let r=Ih.map(e=>e.id).filter(e=>{let t=n.get(e),r=A.get(e);return Math.hypot(t.x-r.x,t.y-r.y)>1e-6||t.rotation!==r.rotation||t.flipped!==r.flipped});if(t||!r.length){K();return}let i=new Map(r.map(e=>[e,{...A.get(e)}])),a=++P,o=[...r.filter(e=>!M.has(e)),...r.filter(e=>M.has(e))];o.forEach(e=>N.add(e)),await new Promise(e=>{let t=performance.now(),r=520+140*(o.length-1),s=()=>{if(a!==P||D.aborted){e();return}let c=performance.now()-t;o.forEach((e,t)=>{let r=Math.min(1,Math.max(0,(c-t*140)/520)),a=r<.5?2*r*r:1-(-2*r+2)**2/2,o=n.get(e),s=i.get(e),l=(s.rotation-o.rotation+540)%360-180;A.set(e,{x:o.x+(s.x-o.x)*a,y:o.y+(s.y-o.y)*a-Math.sin(r*Math.PI)*.9,rotation:(o.rotation+l*a+360)%360,flipped:r<.5?o.flipped:s.flipped})}),K(),c<r?requestAnimationFrame(s):e()};requestAnimationFrame(s)}),a===P&&(i.forEach((e,t)=>A.set(t,e)),o.forEach(e=>N.delete(e)),K())},setHome(e){Re=e,Ih.forEach(e=>{!M.has(e.id)&&!j.has(e.id)&&ze(e.id)}),K()},trayMiddle:()=>Ie,workArea:()=>{let[e,t]=B?we(U.x+.3,-.9):we(-.9,U.y+.3),[n,r]=we(U.x+U.width-.3,U.y+U.height-.3);return[e,t,n,r]},async reveal(e,t=!1){let n=W().slots;if(!e.length||!n.length)return;let r=[n.reduce((e,t)=>e+t.pose.x,0)/n.length,Math.min(...n.map(e=>e.pose.y))-1.4],i=e.map((e,n)=>{se.add(e),M.delete(e),ze(e),N.add(e);let i={...A.get(e)},a=k.get(e);a.dataset.revealed=`true`;let o=t=>{let n=Math.min(1,t/.35),o=Math.max(0,(t-.35)/.65),s=1-(1-o)**2,c=r[0]+(i.x-r[0])*s,l=r[1]-2.2*Math.sin(n*Math.PI/2),u=o?l+(i.y-l)*s-Math.sin(o*Math.PI)*1.2:l;A.set(e,{...i,x:c,y:u,rotation:(i.rotation+Math.round((1-t)*8)*45)%360});let[d,f]=Ce([c,u]),p=.35+.65*n;a.setAttribute(`transform`,`translate(${d} ${f}) scale(${p}) translate(${-d} ${-f})`)},s=()=>{A.set(e,i),a.removeAttribute(`transform`),N.delete(e)};return t?(s(),Promise.resolve()):new Promise(e=>{let t=performance.now()+n*220,r=()=>{let n=Math.min(1,Math.max(0,(performance.now()-t)/900));o(n),K(),n<1&&!D.aborted?requestAnimationFrame(r):(s(),K(),e())};o(0),requestAnimationFrame(r)})});K(),await Promise.all(i),K()},restore(e){k.get(W().slots[e].pieceId).removeAttribute(`transform`)},setVisible(e){let t=c.hidden===e;c.hidden=!e,e&&t&&(Pe(),Se(),O?.focus()),e||(ie=void 0,ae=void 0,T.hidden=!0)},dispose(){Ve.disconnect(),E.abort(),c.remove()}}}var L_=(e,t)=>{let n=Object.assign(document.createElement(`canvas`),{width:256,height:256}),r=n.getContext(`2d`);r.fillStyle=e,r.fillRect(0,0,256,256);for(let e=0;e<46;e++){let n=e*37%256,i=2+e%5;r.strokeStyle=t,r.globalAlpha=.08+e%4*.05,r.lineWidth=1+e%3,r.beginPath();for(let t=0;t<=256;t+=8)r.lineTo(t,n+Math.sin(t/40+e)*i);r.stroke()}let i=new hi(n);return i.wrapS=i.wrapT=d,i.colorSpace=ze,i};function R_(e,t){let n=e.overlay.ownerSVGElement,r=n.parentElement,i=document.createElement(`canvas`);i.className=`tangram-woodframe`,i.setAttribute(`aria-hidden`,`true`),r.append(i);let a;try{a=new Lu({canvas:i,antialias:!0,alpha:!0}),a.setPixelRatio(Math.min(devicePixelRatio,2)),a.setClearColor(0,0),a.outputColorSpace=ze}catch(e){console.error(e)}let o=new Vn,s=new $o(30,1,.1,200);o.add(new Vo(`#fffaf0`,`#c9b79a`,1.6));let c=new is(`#ffffff`,1.6);c.position.set(-5,7,9),o.add(c);let l=new jn;o.add(l),s.position.set(0,0,20),s.lookAt(0,0,0);let u=L_(`#d8b483`,`#8a5a2b`),d=L_(`#ead2a8`,`#b48550`),f=()=>{l.traverse(e=>{e instanceof Z&&(e.geometry.dispose(),e.material.dispose())}),l.clear()};function p(){f();let o=r.getBoundingClientRect(),c=n.getScreenCTM();if(!c||!o.width)return;let p=o.width,h=o.height,g=40*Math.tan(jt.degToRad(s.fov/2))/h;s.aspect=p/h,s.updateProjectionMatrix(),a?.setSize(p,h,!1);let _=t().map(t=>{let[n,r]=e.boardPoint(t),i=new DOMPoint(n,r).matrixTransform(c);return new Y((i.x-o.left-p/2)*g,(h/2-(i.y-o.top))*g)}),v=_.map(e=>e.x),y=_.map(e=>e.y),b=Math.min(...v),x=Math.max(...v),S=Math.min(...y),C=Math.max(...y),w=x-b,T=w*.02,E=w*.13,D=(b+x)/2,O=(S+C)/2,k=w/2+T,A=k+E,j=E*.55,M=new ta;M.moveTo(-A+j,-A),M.lineTo(A-j,-A),M.quadraticCurveTo(A,-A,A,-A+j),M.lineTo(A,A-j),M.quadraticCurveTo(A,A,A-j,A),M.lineTo(-A+j,A),M.quadraticCurveTo(-A,A,-A,A-j),M.lineTo(-A,-A+j),M.quadraticCurveTo(-A,-A,-A+j,-A),M.holes.push(new ea([new Y(-k,-k),new Y(-k,k),new Y(k,k),new Y(k,-k)]));let N=E*.7,P=new Z(new za(M,{depth:N,bevelEnabled:!0,bevelThickness:E*.18,bevelSize:E*.18,bevelSegments:4}),new so({map:u,roughness:.75}));P.position.set(D,O,-N*.6),u.repeat.set(1/(A*2),1/(A*2));let F=new Z(new Ga(k*2,k*2),new so({map:d,roughness:.85}));F.position.set(D,O,-N*.6),l.add(F,P);let I=new nr().setFromObject(l),L=[I.min,I.max];i.dataset.framed=String(L.every(e=>{let t=e.clone().project(s);return Math.abs(t.x)<=1&&Math.abs(t.y)<=1})),m()}let m=()=>a?.render(o,s);return e.onLayout(p),{canvas:i,dispose(){f(),u.dispose(),d.dispose(),a?.dispose(),a?.forceContextLoss(),i.remove()}}}var z_=(...e)=>e,B_={points:z_([0,0],[4,0],[4,4],[0,4])},V_=[{cut:0,line:[[4,0],[0,4]],text:`선을 따라 반으로 잘라 세모 두 개를 만들어요.`,into:[{points:z_([0,0],[4,0],[0,4])},{points:z_([4,0],[4,4],[0,4])}]},{cut:0,line:[[0,0],[2,2]],text:`위 세모를 반으로 잘라요.`,into:[{points:z_([0,0],[4,0],[2,2]),id:`large-a`},{points:z_([0,0],[2,2],[0,4]),id:`large-b`}]},{cut:1,line:[[4,2],[2,4]],text:`아래 세모의 뾰족한 끝을 잘라요.`,into:[{points:z_([4,2],[4,4],[2,4]),id:`medium`},{points:z_([4,0],[4,2],[2,4],[0,4])}]},{cut:3,line:[[2,2],[3,3]],text:`네모를 반으로 잘라요.`,into:[{points:z_([4,0],[4,2],[3,3],[2,2])},{points:z_([2,2],[3,3],[2,4],[0,4])}]},{cut:3,line:[[3,1],[4,2]],text:`네모 하나에서 작은 세모를 잘라 내요.`,into:[{points:z_([4,0],[4,2],[3,1]),id:`small-a`},{points:z_([3,1],[4,2],[3,3],[2,2]),id:`square`}]},{cut:4,line:[[1,3],[3,3]],text:`남은 네모도 잘라요.`,into:[{points:z_([2,2],[3,3],[1,3]),id:`small-b`},{points:z_([1,3],[3,3],[2,4],[0,4]),id:`parallelogram`}]}];function H_(e){let t=[B_];return V_.slice(0,e).forEach(({cut:e,into:n})=>{t=[...t.slice(0,e),n[0],...t.slice(e+1),n[1]]}),t}function U_(e,t){if(!t)return e.map(e=>[e[0],e[1]]);let n=e.reduce((e,t)=>e+t[0],0)/e.length,r=e.reduce((e,t)=>e+t[1],0)/e.length,i=Math.cos(t),a=Math.sin(t);return e.map(([e,t])=>[n+(e-n)*i-(t-r)*a,r+(e-n)*a+(t-r)*i])}function W_(e){let t=e.map((t,n)=>{let r=e[(n+1)%e.length];return{a:t,b:r,len:Math.hypot(r[0]-t[0],r[1]-t[1])}}),n=Math.max(...t.map(e=>e.len));return t.filter(e=>e.len>n-1e-6).map(({a:t,b:n})=>{let r=-Math.atan2(n[1]-t[1],n[0]-t[0]),i=U_(e,r),a=e.indexOf(t);return i.reduce((e,t)=>e+t[1],0)/i.length>i[a][1]&&(r+=Math.PI),Math.atan2(Math.sin(r),Math.cos(r))}).reduce((e,t)=>Math.abs(t)<Math.abs(e)-1e-9?t:e)}var G_=e=>Math.abs(e.reduce((t,[n,r],i)=>{let[a,o]=e[(i+1)%e.length];return t+n*o-a*r},0))/2;function K_(e,t,n=9,r=.3){let i=e.map(e=>t===`size`?W_(e):0),a=e.map((e,t)=>U_(e,i[t])).map((e,t)=>({points:e,index:t})).sort((e,t)=>G_(t.points)-G_(e.points)||e.index-t.index),o=[...new Set(a.map(e=>e.points.length))].sort((e,t)=>e-t),s=t===`size`?[a]:o.map(e=>a.filter(t=>t.points.length===e));t===`size`&&(n=1/0);let c=e.map(()=>[0,0]),l=e=>{let t=e.map(e=>e[0]),n=e.map(e=>e[1]);return{x0:Math.min(...t),x1:Math.max(...t),y0:Math.min(...n),y1:Math.max(...n)}},u=0,d=0;for(let e of s){let t=[],i=0,a=()=>{if(!t.length)return;let e=Math.max(...t.map(e=>{let t=l(e.points);return t.y1-t.y0})),n=0;for(let i of t){let t=l(i.points);c[i.index]=[n-t.x0,u+e-t.y1],n+=t.x1-t.x0+r}d=Math.max(d,n-r),u+=e+r,t=[],i=0};for(let o of e){let e=l(o.points),s=e.x1-e.x0;t.length&&i+s>n&&a(),t.push(o),i+=s+r}a()}return{turn:i,move:c,width:d,height:Math.max(0,u-r),groups:s.map(e=>({corners:e[0]?.points.length??0,count:e.length}))}}var q_={"large-a":`#f2a48a`,"large-b":`#f5cc72`,medium:`#86cfae`,"small-a":`#f3b2c6`,"small-b":`#b8a6e6`,square:`#86bfe8`,parallelogram:`#d8b088`},J_=-5.5,Y_=9,X_=.32,Z_=120,Q_=e=>new co({color:e,roughness:.85,metalness:0,sheen:.4,sheenRoughness:.8,sheenColor:new Rn(`#ffffff`)});function $_(e,t,n){let r=document.createElement(`section`);r.className=`tangram-theater`,r.setAttribute(`aria-label`,`${t.name} 그림자 극장`),n.answer&&(r.dataset.answer=`true`);let i=document.createElement(`canvas`);i.setAttribute(`aria-hidden`,`true`);let a=document.createElement(`div`);a.className=`theater-keys`,a.setAttribute(`role`,`group`),a.setAttribute(`aria-label`,`조각 돌리기`),a.hidden=!!n.reveal;let o=document.createElement(`p`);o.className=`theater-note`,o.setAttribute(`aria-hidden`,`true`),r.append(i,o,a),e.append(r);let s;try{s=new Lu({canvas:i,antialias:!0,alpha:!0}),s.setPixelRatio(Math.min(devicePixelRatio,2)),s.setClearColor(0,0),s.shadowMap.enabled=!0,s.shadowMap.type=2,s.outputColorSpace=ze,s.toneMapping=4}catch(e){console.error(e)}let c=t.slots.map(e=>$(e.pieceId,e.pose)),l=c.flat(),u=Math.max(...l.map(e=>e[1])),d=(Math.min(...l.map(e=>e[0]))+Math.max(...l.map(e=>e[0])))/2,f=([e,t])=>new Y(e-d,u-t),p=t.slots.flatMap((e,t)=>{let n=f([e.pose.x,e.pose.y]);return Array.from({length:8},(e,r)=>c[t].map(e=>f(e).sub(n).rotateAround(new Y,r*Math.PI/4).add(n))).flat()}),m=Math.min(...p.map(e=>e.y)),h=Math.max(...p.map(e=>e.y)),g=Math.max(...p.map(e=>Math.abs(e.x))),_=14.5/(Y_-X_/2-.06),v=Math.max(.45-m,.5+(h-m)/2*_-(m+h)/2),y=e=>f(e).add(new Y(0,v)),b=v+h+.4,x=v+(m+h)/2,S=Math.max(30,2*(g*_+1.5)),C=Math.max(14,x+(h-m)/2*_+1.5),w=new Vn,T=new $o(34,1,.1,100);w.add(new Vo(`#ffffff`,`#d9e3e0`,n.reveal?.9:.32));let E=Math.max(...p.map(e=>Math.hypot(e.x,e.y+v-x)))*_,D=new ts(`#fff4dc`,n.reveal?0:Z_,40,Math.min(1.3,Math.max(.55,Math.atan(E/14.5)*1.6)),.6,1.4);D.position.set(0,x,Y_),D.target.position.set(0,x,J_),D.castShadow=!0,D.shadow.mapSize.set(2048,2048),D.shadow.bias=-5e-4,D.shadow.radius=3,w.add(D,D.target);let O=new is(`#ffffff`,.5);O.position.set(-4,6,6),w.add(O);let k=new Z(new Ga(S,20),new so({color:`#e6efec`,roughness:1}));k.rotation.x=-Math.PI/2,k.receiveShadow=!0,w.add(k);let A=new Z(new Ga(S,C),new so({color:`#f8faf9`,roughness:1}));A.position.set(0,C/2,J_),A.receiveShadow=!0,w.add(A);let j=new jn,M=new Z(new Si(.22,.22,1.1,24),Q_(`#7fa7d9`)),N=new Z(new Si(.38,.24,.45,24),Q_(`#f5cc72`));M.rotation.x=N.rotation.x=Math.PI/2,N.position.z=-.75,j.add(M,N),j.position.set(0,x,9.9),w.add(j);let P=new Z(new yi(Math.max(4,Math.max(...l.map(e=>e[0]))-Math.min(...l.map(e=>e[0]))+1.6),.3,1.1),Q_(`#e3ece9`));P.position.set(0,.15,0),P.castShadow=P.receiveShadow=!0,w.add(P);let F=new Z(new Ga(P.geometry.parameters.width-.3,b),new co({color:`#ffffff`,transparent:!0,opacity:.14,roughness:.1}));F.position.set(0,b/2+.3,-.2),w.add(F);let I=14.5/9,L=e=>{let t=y(e);return new Y(t.x*I,x+(t.y-x)*I)},ee=n.answer?new qr({color:`#56605d`,transparent:!0,opacity:.82,depthWrite:!1}):new qr({color:`#9fbab2`,transparent:!0,opacity:.45,depthWrite:!1});c.forEach(e=>{let t=new Z(new Ka(new ta(e.map(L))),ee);t.position.z=-5.49,t.visible=!n.free,w.add(t)});let te=new qr({color:`#b5523f`,transparent:!0,opacity:.75,depthWrite:!1}),ne=new Map((n.crooked??[]).map(e=>[e.slot,e.turn])),R=t.slots.map((e,t)=>{let r=y([e.pose.x,e.pose.y]),i=c[t].map(e=>y(e).sub(r)),o=new za(new ta(i),{depth:X_,bevelEnabled:!0,bevelThickness:.06,bevelSize:.05,bevelSegments:4});o.translate(0,0,-.32/2);let s=Q_(q_[e.pieceId]??`#cccccc`),l=new Z(o,s);l.castShadow=!n.answer,l.position.set(r.x,r.y,0);let u=ne.get(t)??0;l.rotation.z=-u*Math.PI/180,w.add(l);let d=Ih.find(t=>t.id===e.pieceId),f=document.createElement(`button`);f.type=`button`,f.className=`tangram-chip`,f.setAttribute(`aria-label`,`${d.name} 돌리기`),f.dataset.piece=e.pieceId,f.innerHTML=`<svg viewBox="-1.4 -1.4 2.8 2.8" aria-hidden="true"><polygon data-piece="${d.id}" points="${d.shape.map(e=>e.join(`,`)).join(` `)}" fill="${d.color}"/></svg>`,a.append(f);let p=new Z(new Fr,te);return p.position.z=-5.48,w.add(p),{slot:t,mesh:l,material:s,key:f,turn:u,from:u,placed:!0,error:p,outline:i}}),z=0,B=0,V=n.reveal&&!n.calm?0:1,H=e=>{let{pieceId:n,pose:r}=t.slots[e.slot];return Hh($(n,{...r,rotation:(r.rotation+e.turn)%360}),$(n,r))},re=e=>{if(e.error.visible=!e.placed&&!n.free&&!n.answer,e.placed)return;let{pieceId:r,pose:i}=t.slots[e.slot];e.error.geometry.dispose(),e.error.geometry=new Ka(new ta($(r,{...i,rotation:(i.rotation+e.turn)%360}).map(L)))};R.forEach(e=>{e.placed=H(e),re(e)});let U=!1,ie=e=>new X(e.x*_,x+(e.y-x)*_,J_),ae=[...R.map(e=>e.mesh.position.clone()),...p.map(e=>ie(e.clone().add(new Y(0,v)))),j.position.clone()],oe=()=>R.every(e=>e.outline.every(t=>{let n=ie(t.clone().rotateAround(new Y,e.mesh.rotation.z).add(new Y(e.mesh.position.x,e.mesh.position.y))),r=n.clone().project(T);return Math.abs(n.x)<=S/2-.2&&n.y>=.2&&n.y<=C-.2&&Math.abs(r.x)<=1&&Math.abs(r.y)<=1})),W=ae.reduce((e,t)=>e.add(t),new X).divideScalar(ae.length),se=e=>ae.every(t=>{let n=t.clone().project(T);return Math.abs(n.x)<=e&&Math.abs(n.y)<=e}),ce=()=>{let e=-.62*V,t=new X(Math.sin(e),.16+.14*V,Math.cos(e)).normalize();for(let e=6;e<80&&(T.position.copy(W).addScaledVector(t,e),T.lookAt(W),T.updateMatrixWorld(),!se(.9));e+=.5);},le=()=>{let e=Math.max(1,i.clientWidth),t=Math.max(1,i.clientHeight);s?.setSize(e,t,!1),T.aspect=e/t,T.updateProjectionMatrix()},ue=e=>{z=0,ce(),r.dataset.framed=String(se(1)),r.dataset.shadowFramed=String(oe()),R.forEach(t=>{let r=!t.placed&&(n.help===`always`||n.help===`tap`&&e<(t.mesh.userData.flash??0));t.material.emissive.set(r?`#d6453d`:`#000000`),t.material.emissiveIntensity=r?.45:0}),s?.render(w,T),e<B&&(z=requestAnimationFrame(ue))},de=(e=120)=>{B=Math.max(B,performance.now()+e),z||=requestAnimationFrame(ue)},fe=new ResizeObserver(()=>{le(),de()});fe.observe(i);let pe=()=>R.forEach(e=>{e.key.dataset.placed=String(e.placed)});function me(e){if(U)return;e.mesh.userData.flash=performance.now()+700,e.turn=(e.turn+45)%360;let t=e.mesh.rotation.z,i=t-Math.PI/4,a=-e.turn*Math.PI/180,o=performance.now(),s=()=>{let r=n.calm?1:Math.min(1,(performance.now()-o)/180);e.mesh.rotation.z=t+(i-t)*r,r<1?requestAnimationFrame(s):e.mesh.rotation.z=a,de()};s(),e.placed=H(e),re(e),pe(),de(800),n.onTurn?.(e.placed,R.filter(e=>!e.placed).length),!n.free&&R.every(e=>e.placed)&&(U=!0,r.dataset.solved=`true`,n.onSolved?.())}R.forEach(e=>e.key.addEventListener(`click`,()=>me(e)));let he=new Ss;return i.addEventListener(`pointerdown`,e=>{let t=i.getBoundingClientRect();he.setFromCamera(new Y((e.clientX-t.left)/t.width*2-1,-(e.clientY-t.top)/t.height*2+1),T);let n=he.intersectObjects(R.map(e=>e.mesh))[0],r=n&&R.find(e=>e.mesh===n.object);r&&me(r)}),pe(),le(),de(),r.dataset.solved=String(R.every(e=>e.placed)),{element:r,say(e){o.textContent=e},left:()=>R.filter(e=>!e.placed).length,angles:()=>R.map(e=>e.turn),tilt(e=Math.random){let t=R.filter(e=>e.placed);return t.length?(me(t[Math.min(t.length-1,Math.floor(e()*t.length))]),!0):!1},async reveal(){let e=performance.now(),t=n.calm?0:1600;await new Promise(n=>{let r=()=>{let i=t?Math.min(1,(performance.now()-e)/t):1;V=i<.5?2*i*i:1-(-2*i+2)**2/2,D.intensity=Z_*Math.min(1,i*1.6),de(),i<1?requestAnimationFrame(r):n()};r()}),r.dataset.lit=`true`,n.free&&(a.hidden=!1)},dispose(){cancelAnimationFrame(z),fe.disconnect(),w.traverse(e=>{e instanceof Z&&(e.geometry.dispose(),e.material.dispose())}),s?.dispose(),s?.forceContextLoss(),r.remove()}}}var ev=(...e)=>e,tv=[{id:`tri-1`,name:`삼각형`,kind:`triangle`,points:ev([0,0],[1,0],[0,1])},{id:`tri-2`,name:`삼각형`,kind:`triangle`,points:ev([0,1],[2,1],[1,0])},{id:`tri-3`,name:`삼각형`,kind:`triangle`,points:ev([0,0],[2,0],[0,2])},{id:`tri-4`,name:`삼각형`,kind:`triangle`,points:ev([0,2],[4,2],[2,0])},{id:`tri-5`,name:`삼각형`,kind:`triangle`,points:ev([0,0],[4,0],[0,4])},{id:`square-1`,name:`정사각형`,kind:`quad`,points:ev([0,0],[1,0],[1,1],[0,1])},{id:`square-2`,name:`정사각형`,kind:`quad`,points:ev([1,0],[2,1],[1,2],[0,1])},{id:`square-3`,name:`정사각형`,kind:`quad`,points:ev([0,0],[2,0],[2,2],[0,2])},{id:`square-4`,name:`정사각형`,kind:`quad`,points:ev([2,0],[4,2],[2,4],[0,2])},{id:`rect-1`,name:`직사각형`,kind:`quad`,points:ev([0,0],[2,0],[2,1],[0,1])},{id:`rect-2`,name:`직사각형`,kind:`quad`,points:ev([0,0],[3,0],[3,1],[0,1])},{id:`rect-3`,name:`직사각형`,kind:`quad`,points:ev([0,0],[4,0],[4,1],[0,1])},{id:`rect-4`,name:`직사각형`,kind:`quad`,points:ev([1,0],[3,2],[2,3],[0,1])},{id:`rect-5`,name:`직사각형`,kind:`quad`,points:ev([0,0],[4,0],[4,2],[0,2])},{id:`para-1`,name:`평행사변형`,kind:`quad`,points:ev([0,0],[1,0],[2,1],[1,1])},{id:`para-2`,name:`평행사변형`,kind:`quad`,points:ev([0,0],[2,0],[3,1],[1,1])},{id:`para-3`,name:`평행사변형`,kind:`quad`,points:ev([0,0],[3,0],[4,1],[1,1])},{id:`para-4`,name:`평행사변형`,kind:`quad`,points:ev([0,0],[2,0],[4,2],[2,2])},{id:`trap-1`,name:`사다리꼴`,kind:`quad`,points:ev([0,0],[2,0],[2,1],[1,1])},{id:`trap-2`,name:`사다리꼴`,kind:`quad`,points:ev([0,1],[3,1],[2,0],[1,0])},{id:`trap-3`,name:`사다리꼴`,kind:`quad`,points:ev([0,0],[3,0],[3,1],[1,1])},{id:`trap-4`,name:`사다리꼴`,kind:`quad`,points:ev([0,1],[4,1],[3,0],[1,0])},{id:`trap-5`,name:`사다리꼴`,kind:`quad`,points:ev([0,0],[4,0],[4,2],[2,2])},{id:`penta-1`,name:`오각형`,kind:`pentagon`,points:ev([0,1],[1,0],[2,1],[2,2],[0,2])},{id:`penta-3`,name:`오각형`,kind:`pentagon`,points:ev([0,0],[2,0],[2,1],[1,2],[0,1])},{id:`penta-4`,name:`오각형`,kind:`pentagon`,points:ev([0,0],[2,0],[2,1],[1,2],[0,2])},{id:`penta-5`,name:`오각형`,kind:`pentagon`,points:ev([1,0],[2,1],[2,3],[0,3],[0,1])},{id:`penta-6`,name:`오각형`,kind:`pentagon`,points:ev([0,0],[3,0],[3,1],[2,2],[0,2])}],nv=[[.5,.2],[.8,.5],[.5,.8],[.2,.5]],rv=(e,[t,n])=>{let r=!1;return e.forEach(([i,a],o)=>{let[s,c]=e[(o+1)%e.length];a>n!=c>n&&t<i+(n-a)*(s-i)/(c-a)&&(r=!r)}),r};function iv(e){let t=e.map(e=>e[0]),n=e.map(e=>e[1]),r=[];for(let i=Math.floor(Math.min(...t));i<Math.max(...t);i++)for(let t=Math.floor(Math.min(...n));t<Math.max(...n);t++)nv.forEach(([n,a],o)=>{rv(e,[i+n,t+a])&&r.push(`${i},${t},${o}`)});return r}var av=[{ids:[`small-a`,`small-b`]},{ids:[`medium`]},{ids:[`large-a`,`large-b`]},{ids:[`square`]},{ids:[`parallelogram`]}],ov=e=>Math.round(e*1e6)/1e6,sv=av.map(e=>{let t=new Set,n=[];for(let r of[!1,!0])for(let i=0;i<360;i+=45){let a=$(e.ids[0],{x:0,y:0,rotation:i,flipped:r}),o=Math.min(...a.map(e=>e[0])),s=Math.min(...a.map(e=>e[1])),c=a.map(([e,t])=>[ov(e-o),ov(t-s)]);if(!c.every(([e,t])=>Number.isInteger(e)&&Number.isInteger(t)))continue;let l=c.map(e=>e.join(`,`)).sort().join(` `);t.has(l)||(t.add(l),n.push(c))}return n}),cv=av.map(e=>Math.abs(Wh($(e.ids[0],{x:0,y:0,rotation:0,flipped:!1}))));function lv(e,t){let n=new Set(iv(e)),r=e.map(e=>e[0]),i=e.map(e=>e[1]),a=sv.map(e=>e.flatMap(e=>{let t=[];for(let a=Math.min(...r);a<=Math.max(...r);a++)for(let r=Math.min(...i);r<=Math.max(...i);r++){let i=e.map(([e,t])=>[e+a,t+r]),o=iv(i);o.every(e=>n.has(e))&&t.push({points:i,cells:o})}return t})),o=[...t],s=new Set,c=[],l=[...n].sort(),u=()=>{let e=l.find(e=>!s.has(e));if(!e)return o.every(e=>e===0);for(let t=0;t<av.length;t++)if(o[t]){for(let n of a[t])if(n.cells.includes(e)&&!n.cells.some(e=>s.has(e))){if(n.cells.forEach(e=>s.add(e)),o[t]--,c.push({kind:t,points:n.points}),u())return!0;n.cells.forEach(e=>s.delete(e)),o[t]++,c.pop()}}return!1};return u()?c:null}function uv(e){let t=Math.abs(Wh(e.points)),n=[],r=(Math.min(...e.points.map(e=>e[0]))+Math.max(...e.points.map(e=>e[0])))/2,i=(Math.min(...e.points.map(e=>e[1]))+Math.max(...e.points.map(e=>e[1])))/2,a=av.map(e=>e.ids.length),o=av.map(()=>0),s=c=>{if(c===av.length){if(Math.abs(o.reduce((e,t,n)=>e+t*cv[n],0)-t)>1e-6||o.every(e=>!e))return;let a=lv(e.points,o);if(!a)return;let s=av.map(()=>0);n.push({pieces:a.map(({kind:e,points:t})=>{let n=av[e].ids[s[e]++];return{pieceId:n,pose:gg(n,t.map(([e,t])=>[e-r,t-i]))}})})}else{for(let e=0;e<=a[c];e++)o[c]=e,s(c+1);o[c]=0}};return s(0),n.sort((e,t)=>e.pieces.length-t.pieces.length)}var dv=new Map;function fv(e){return dv.has(e)||dv.set(e,tv.filter(t=>t.kind===e).map(e=>({target:e,ways:uv(e)})).filter(e=>e.ways.length)),dv.get(e)}var pv=[[`large-a`,ev([0,0],[4,0],[2,2])],[`large-b`,ev([0,0],[2,2],[0,4])],[`small-a`,ev([4,0],[4,2],[3,1])],[`square`,ev([3,1],[4,2],[3,3],[2,2])],[`small-b`,ev([2,2],[3,3],[1,3])],[`medium`,ev([4,2],[4,4],[2,4])],[`parallelogram`,ev([1,3],[3,3],[2,4],[0,4])]],mv=ev([0,0],[4,0],[4,4],[0,4]).map(([e,t])=>[(e-2)*Math.SQRT1_2,(t-2)*Math.SQRT1_2]),hv=pv.map(([e,t])=>({pieceId:e,pose:gg(e,t.map(([e,t])=>[(e-2)*Math.SQRT1_2,(t-2)*Math.SQRT1_2]))})),gv={3:`삼각형`,4:`사각형`,5:`오각형`,6:`육각형`,7:`칠각형`,8:`팔각형`},_v=(e,t)=>e[0]*t[1]-e[1]*t[0],vv=(e,t)=>[e[0]-t[0],e[1]-t[1]],yv=e=>Math.hypot(e[0],e[1]);function bv(e){return e.filter((t,n)=>{let r=e[(n-1+e.length)%e.length],i=e[(n+1)%e.length];return Math.abs(_v(vv(t,r),vv(i,t)))>1e-6})}function xv(e){let t=e.map((t,n)=>vv(e[(n+1)%4],t)),n=(e,t)=>Math.abs(_v(e,t))<1e-6,r=t.every((e,n)=>Math.abs(e[0]*t[(n+1)%4][0]+e[1]*t[(n+1)%4][1])<1e-6),i=t.every(e=>Math.abs(yv(e)-yv(t[0]))<1e-6);if(r)return i?`정사각형`:`직사각형`;let a=Number(n(t[0],t[2]))+Number(n(t[1],t[3]));return a===2?i?`마름모`:`평행사변형`:a===1?`사다리꼴`:`사각형`}function Sv(e,t){return Kh(e,t)<1e-4&&Yh(e,t)>1e-6}function Cv(e,t){let n=[t];for(let t=0;t<n.length;t++)e.forEach((r,i)=>{!n.includes(i)&&Sv(e[n[t]],r)&&n.push(i)});return n}function wv(e){if(!e.length||e.some((t,n)=>e.slice(n+1).some(e=>Kh(t,e)>1e-4)))return null;let t=qh(e),n=e.reduce((e,t)=>e+Math.abs(Wh(t)),0);if(t.length<3||Math.abs(Math.abs(Wh(t))-n)>1e-4)return null;let r=bv(t),i=r.length;return{name:i===4?xv(r):gv[i]??`${i}각형`,corners:i,pieces:e.length}}var Tv=(e,t,n)=>({id:e,name:t,slots:n.map(([e,t])=>({pieceId:e,pose:gg(e,t)}))}),Ev=e=>ug[e],Dv=e=>e.map(([e,t])=>[e,t.map(([e,t])=>[-e,t])]),Ov=Math.SQRT1_2,kv=Math.SQRT2,Av=[[`small-a`,[[0,1],[1,1],[1,0]]],[`small-b`,[[1,1],[2,1],[1,0]]]],jv=[[`medium`,[[0,1],[2,1],[1,0]]],[`square`,[[.5,1],[1.5,1],[1.5,2],[.5,2]]]],Mv=[[`medium`,[[0,0],[0,2],[1,1]]],[`small-a`,[[0,0],[0,1],[-1,0]]],[`small-b`,[[0,1],[0,2],[-1,2]]]],Nv=[[`square`,[[0,-Ov],[Ov,0],[0,Ov],[-Ov,0]]],[`small-a`,[[-Ov,0],[0,-Ov],[-kv,-Ov]]],[`small-b`,[[Ov,0],[0,-Ov],[kv,-Ov]]],[`large-a`,[[0,Ov],[-kv,Ov+kv],[kv,Ov+kv]]],[`large-b`,[[-kv,Ov+kv],[kv,Ov+kv],[0,Ov+2*kv]]],[`medium`,[[-kv,Ov+kv],[0,Ov+2*kv],[-kv,Ov+2*kv]]],[`parallelogram`,[[kv,Ov+kv],[2*kv,Ov+kv],[Ov+kv,2*kv],[Ov,2*kv]]]],Pv=[[`large-a`,[[0,2],[2,2],[2,0]]],[`large-b`,[[2,0],[2,2],[4,2]]],[`square`,[[0,2],[1,2],[1,3],[0,3]]],[`small-a`,[[1,2],[2,2],[1,3]]],[`medium`,[[1,3],[3,3],[2,2]]],[`parallelogram`,[[2,2],[3,2],[4,3],[3,3]]],[`small-b`,[[3,2],[4,2],[4,3]]]],Fv=[[`large-a`,[[0,1],[2,1],[2,3]]],[`large-b`,[[0,1],[0,3],[2,3]]],[`square`,[[1,0],[2,0],[2,1],[1,1]]],[`small-a`,[[2,0],[2,1],[3,1]]],[`parallelogram`,[[-1,0],[0,0],[1,1],[0,1]]],[`medium`,[[0,1],[0,3],[-1,2]]],[`small-b`,[[1,3],[2,3],[1,4]]]],Iv=[[`medium`,[[0,1],[2,1],[1,0]]],[`large-a`,[[0,1],[2,1],[0,3]]],[`large-b`,[[2,1],[2,3],[0,3]]],[`small-a`,[[0,2],[0,3],[-1,3]]],[`small-b`,[[2,2],[2,3],[3,3]]],[`square`,[[.5,3],[1.5,3],[1.5,4],[.5,4]]]],Lv={3:[Tv(`lab-mountain`,`산`,Av),Tv(`lab-small-tree`,`작은 나무`,jv),Tv(`lab-house`,`집`,[...Av,[`square`,[[.5,1],[1.5,1],[1.5,2],[.5,2]]]]),Tv(`lab-small-fish`,`작은 물고기`,Mv),Tv(`lab-sailboat`,`돛단배`,[[`large-a`,[[1,0],[3,0],[1,-2]]],[`small-a`,[[0,0],[1,0],[1,1]]],[`square`,[[1,0],[2,0],[2,1],[1,1]]],[`small-b`,[[2,0],[3,0],[2,1]]]]),Tv(`lab-rocket`,`로켓`,Iv),Tv(`lab-cat`,`고양이`,Nv),Tv(`lab-big-house`,`큰 집`,Pv),Tv(`lab-duck`,`오리`,Fv),Ev(`fish`),Ev(`rabbit`),Ev(`boat`),Ev(`bird`),Ev(`turtle`),Ev(`dolphin`)],4:[Tv(`lab-mushroom`,`버섯`,[[`medium`,[[-1,0],[1,0],[0,1]]],[`small-a`,[[-1,0],[-1,1],[0,1]]],[`parallelogram`,[[1,0],[2,0],[1,1],[0,1]]],[`small-b`,[[1,1],[2,0],[2,1]]],[`square`,[[0,1],[1,1],[1,2],[0,2]]]]),Tv(`lab-rocket`,`로켓`,Iv),Tv(`lab-cat-left`,`고양이`,Dv(Nv)),Tv(`lab-big-house-flip`,`큰 집`,Dv(Pv)),Tv(`lab-duck-left`,`오리`,Dv(Fv)),Ev(`tree`),Ev(`bridge`),Ev(`monkey`)]},Rv;function zv(){return Rv||(Rv=[[`triangle`,`tri`,`세모`],[`quad`,`quad`,`네모`]].flatMap(([e,t,n])=>fv(e).map(({target:e,ways:r})=>{let i=Gh(e.points),a=r[0].pieces.length<=2?0:r[0].pieces.length<=4?1:2,o=`${i<=1?`작은 `:i>=4?`큰 `:``}${n}`;return{id:`shape-${e.id}`,name:o,kind:t,tier:a,slots:r[0].pieces,ways:r.map(e=>e.pieces)}})),Rv)}var Bv={"small-a":`small`,"small-b":`small`,"large-a":`large`,"large-b":`large`},Vv=e=>e.map(e=>Bv[e]??e).sort().join(`+`),Hv=(e,t)=>e.ways.find(e=>Vv(e.map(e=>e.pieceId))!==Vv(t)),Uv=(e,t)=>Hh($(e,{...t,x:0,y:0}),$(e,{x:0,y:0,rotation:0,flipped:!1})),Wv=(e,t)=>!Array.from({length:8},(e,t)=>t*45).some(n=>Hh($(e,{...t,x:0,y:0}),$(e,{x:0,y:0,rotation:n,flipped:!1}))),Gv;function Kv(){if(Gv)return Gv;let e=Lv[4].filter(e=>e.slots.length>=5);return Gv=[1,2].flatMap(t=>e.flatMap(e=>{let n=e.slots.map((e,t)=>({i:t,slot:e})).filter(({slot:e})=>!Uv(e.pieceId,e.pose)).sort((e,t)=>Number(Wv(t.slot.pieceId,t.slot.pose))-Number(Wv(e.slot.pieceId,e.slot.pose))||Gh($(t.slot.pieceId,t.slot.pose))-Gh($(e.slot.pieceId,e.slot.pose)));if(n.length<t)return[];let r=n.slice(0,t).map(e=>e.i);return[{...e,id:`${e.id}-gap${t}`,gaps:t,fixed:e.slots.map((e,t)=>t).filter(e=>!r.includes(e)),tray:r.map(t=>e.slots[t].pieceId)}]})),Gv}function qv(e,t,n,r=`${t.no}호 · ${n}`,i){e.innerHTML=`
    <main class="tangram-kit">
      <header class="tangram-kit-head">
        <button class="btn back" type="button">${s(`prev`)}교구 목록</button>
        <div><h1></h1><p class="where"></p></div>
        <p class="tangram-kit-status" role="status"></p>
      </header>
      <div class="tangram-kit-host"></div>
    </main>`;let a=t=>e.querySelector(t);a(`h1`).textContent=i??(n===`연구실`?`${t.name} 연구실`:t.name),a(`.where`).textContent=r;let o=a(`.tangram-kit-status`);return{host:a(`.tangram-kit-host`),back:a(`.back`),say(e){o.textContent=e}}}var Jv=[`조각 만들기`,`도형 배우기`,`그림자로 바뀌어요`,`돌리고 뒤집기`],Yv=(e,t=``)=>e===3?(t.replace(/ ?삼각형$/,``)+` 세모`).trim():e===4?`네모`:`모양`;function Xv(e){let t=e.slots.map(e=>$(e.pieceId,e.pose)),n=t.flat(),r=n.map(e=>e[0]),i=n.map(e=>e[1]),a=Math.max(Math.max(...r)-Math.min(...r),Math.max(...i)-Math.min(...i))+.4,o=(Math.min(...r)+Math.max(...r))/2,s=(Math.min(...i)+Math.max(...i))/2,c=t.map(e=>`<polygon points="${e.map(e=>e.join(`,`)).join(` `)}" fill="#4a4f57" stroke="#4a4f57" stroke-width=".05" stroke-linejoin="round"/>`).join(``),l=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${o-a/2} ${s-a/2} ${a} ${a}">${c}</svg>`;return`<img alt="" src="data:image/svg+xml,${encodeURIComponent(l)}">`}function Zv(e,t){let n=`http://www.w3.org/2000/svg`,r=document.createElementNS(n,`polygon`);r.setAttribute(`class`,`tangram-shape-outline`),r.setAttribute(`aria-hidden`,`true`);let i=document.createElementNS(n,`g`);i.setAttribute(`class`,`tangram-shape-badge`),i.setAttribute(`aria-hidden`,`true`);let a=document.createElementNS(n,`rect`),o=document.createElementNS(n,`text`);i.append(a,o),e.overlay.append(r,i);let s=()=>{r.style.display=i.style.display=`none`};s(),e.element.addEventListener(`pointerdown`,s,!0),e.element.addEventListener(`keydown`,s,!0);let c=(t,n)=>{let s=qh(t).map(t=>e.boardPoint(t));r.setAttribute(`points`,s.map(e=>e.join(`,`)).join(` `));let c=s.map(e=>e[0]),l=s.map(e=>e[1]),u=(Math.min(...c)+Math.max(...c))/2,d=Math.min(...l),f=d-.9>-3.6?d-.55:Math.max(...l)+.75;o.textContent=n,o.setAttribute(`x`,String(u)),o.setAttribute(`y`,String(f)),o.setAttribute(`text-anchor`,`middle`),r.style.display=i.style.display=``;let p=o.getBBox();Object.entries({x:p.x-.25,y:p.y-.1,width:p.width+.5,height:p.height+.2,rx:(p.height+.2)/2}).forEach(([e,t])=>a.setAttribute(e,String(t)))};return e.onMove(n=>{let r=e.laid(),i=r.map(e=>$(e.pieceId,e.pose)),a=Cv(i,r.findIndex(e=>e.pieceId===n)).map(e=>i[e]),o=wv(a);if(!o){s(),t(`모양을 만드는 중`,`조각이 겹치거나 가운데가 비어 있어요. 변끼리 꼭 맞게 붙여 봐요.`);return}let l=Yv(o.corners);t(l,o.pieces>1?`조각 ${o.pieces}개를 붙여 만든 ${l}${jm(l,`이에요`,`예요`)}.`:`이 조각은 ${l}${jm(l,`이에요`,`예요`)}.`),c(a,l)}),{hide:s}}function Qv(e,t,n,r=4){let i=qv(e,t,`연구실`,`${t.name} 연구실 · ${r}주차`,Jv[r-1]),a=Tp();i.back.addEventListener(`click`,n);let o=document.createElement(`div`);o.className=`tangram-lab-tools`,o.setAttribute(`role`,`group`),o.setAttribute(`aria-label`,Jv[r-1]),i.host.before(o);let c=(e,t=e,n=``)=>{let r=document.createElement(`button`);return r.type=`button`,r.className=n,r.innerHTML=t,r.setAttribute(`aria-label`,e),o.append(r),r},l,u,d=0,f=[],p=()=>{d++,l?.dispose(),l=void 0,u?.dispose(),u=void 0};if(r===1){let e=(e,t=``)=>{let n=document.createElementNS(`http://www.w3.org/2000/svg`,e);return t&&n.setAttribute(`class`,t),n},t=e=>Yv(e.length),n=e=>[e.reduce((e,t)=>e+t[0],0)/e.length,e.reduce((e,t)=>e+t[1],0)/e.length],r=e=>e.map(e=>e.join(`,`)).join(` `),l=document.createElement(`ol`);l.className=`tangram-lab-stepbar`,l.setAttribute(`aria-label`,`조각 만들기 단계`),l.innerHTML=[[`자르기`,s(`scissors`)],[`나누기`,`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10h18l-2 10H5zM7 10l3-6M17 10l-3-6M8 14v3M12 14v3M16 14v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>`],[`붙이기`,`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20V8l9 12zM21 4v12l-9-12z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`]].map(([e,t],n)=>`<li><span class="num" aria-hidden="true">${n+1}</span>${t}<span class="label">${e}</span></li>`).join(``),o.append(l);let u=document.createElement(`div`);u.className=`tangram-join-goal`,u.hidden=!0,u.setAttribute(`role`,`img`),u.setAttribute(`aria-label`,`세모 두 개를 붙이면 네모`),u.innerHTML=`<svg viewBox="0 0 64 24" aria-hidden="true"><polygon points="2,22 18,22 2,6"/><polygon points="22,6 22,22 38,6"/><path d="M41 14h6M45 11l3 3-3 3" fill="none" stroke="currentColor" stroke-width="1.6"/><polygon points="50,6 62,6 62,22 50,22"/></svg><b class="tangram-lab-check" aria-hidden="true">✓</b>`,o.append(u);let p=c(`다시 하기`,`${s(`reset`)}다시 하기`,`tangram-lab-action`);p.hidden=!0;let m=c(`처음부터`,s(`reset`),`tangram-lab-reset`),h=[-1.3,-1.3,6.6,6.6],g=[...h],_=e=>{g=[...e],v.setAttribute(`viewBox`,g.join(` `))},v=e(`svg`,`tangram-cut`);v.setAttribute(`viewBox`,h.join(` `)),v.setAttribute(`role`,`group`),v.setAttribute(`aria-label`,`색종이`);let y=e(`g`),b=e(`g`),x=e(`line`,`cut-line`),S=e(`line`,`cut-hit`),C=e(`g`,`cut-scissors`),w=[e(`g`),e(`g`)];w.forEach((t,n)=>{let r=e(`polygon`,`blade`);r.setAttribute(`points`,`0,0 .78,-.035 .78,.035 .05,.08`);let i=e(`polygon`,`ring`);i.setAttribute(`points`,Array.from({length:10},(e,t)=>{let r=t/10*Math.PI*2;return`${-.42+Math.cos(r)*.17},${(n?.2:-.2)+Math.sin(r)*.15}`}).join(` `));let a=e(`polygon`,`blade`);a.setAttribute(`points`,`0,-.04 -.3,${n?.12:-.16} -.3,${n?.16:-.12} 0,.04`),t.append(a,i,r),C.append(t)});let T=e(`polygon`,`hit`);T.setAttribute(`points`,Array.from({length:12},(e,t)=>{let n=t/12*Math.PI*2;return`${.1+Math.cos(n)*.6},${Math.sin(n)*.38}`}).join(` `));let E=e(`polygon`,`pin`);E.setAttribute(`points`,Array.from({length:8},(e,t)=>{let n=t/8*Math.PI*2;return`${Math.cos(n)*.05},${Math.sin(n)*.05}`}).join(` `)),C.prepend(T),C.append(E),C.setAttribute(`role`,`button`),C.setAttribute(`tabindex`,`0`),C.setAttribute(`aria-label`,`가위로 자르기`),a||x.classList.add(`pulse`),v.append(y,b,x,S,C),i.host.append(v);let D=1,O=0,k=!1,A=!1,j=new Set,M=new Map,N=0,P=-1,F=new Map,I=e=>e.map(e=>e.join(`,`)).join(` `),L=e=>F.get(I(e))??[0,0],ee=new Map,te=e=>ee.get(I(e))??0,ne=e=>U_(e,te(e)),R=new Map,z=e=>e.length===3?`tri`:`quad`,B=new Set,V=new Set,H=(e,[t,r])=>{let i=te(e),[a,o]=n(e);return[a+(t-a)*Math.cos(i)-(r-o)*Math.sin(i),o+(t-a)*Math.sin(i)+(r-o)*Math.cos(i)]},re=(e,t)=>{let[r,i]=n(e),[a,o]=L(e);return[(r-2)*.05*t+a,(i-2)*.05*t+o]},U=()=>!v.clientHeight||v.clientWidth/v.clientHeight>=1,ie=e=>U()?{x:e===`tri`?6:10,y:.6,w:3.6,h:3.6}:{x:e===`tri`?-1.15:2.2,y:5.6,w:2.95,h:3.2},ae=()=>U()?[-1.3,-1.3,15.2,6.6]:[-1.3,-1.3,6.6,10.4],oe=(e,t,r)=>{let i=e[t].points,a=R.get(I(i));if(a){let r=e.filter(e=>R.get(I(e.points))===a).indexOf(e[t]),o=ie(a),s=[o.x+o.w*(.2+r%3*.3),o.y+o.h*(.25+Math.floor(r/3)*.3)],[c,l]=n(i);return i.map(([e,t])=>[s[0]+(e-c)*.4,s[1]+(t-l)*.4])}let[o,s]=re(i,r);return ne(i).map(([e,t])=>[e+o,t+s])},W=(e,t)=>{let n=M.get(I(e[t].points));return n==null?[t]:e.flatMap((e,t)=>M.get(I(e.points))===n?[t]:[])},se=e=>O===V_.length&&e.id?Ih.find(t=>t.id===e.id).color:`#f4b860`,ce=[`tri`,`quad`].map(t=>{let n=e(`g`,`cut-basket`);return n.dataset.kind=t,n.setAttribute(`role`,`button`),n.setAttribute(`tabindex`,`0`),n.setAttribute(`aria-label`,t===`tri`?`세모 바구니`:`네모 바구니`),n});y.append(...ce);let le=()=>{ce.forEach(e=>{let t=e.dataset.kind,{x:n,y:r,w:i,h:a}=ie(t),o=`${n},${r+a*.3} ${n+i},${r+a*.3} ${n+i*.88},${r+a} ${n+i*.12},${r+a}`,s=[.5,.65,.8].map(e=>`<line class="weave" x1="${n+i*(.04+e*.1)}" y1="${r+a*e}" x2="${n+i*(.96-e*.1)}" y2="${r+a*e}"/>`).join(``),c=n+i/2,l=r+a*.7,u=.45,d=t===`tri`?`${c-u},${l+u} ${c+u},${l+u} ${c-u},${l-u}`:`${c-u},${l-u} ${c+u},${l-u} ${c+u},${l+u} ${c-u},${l+u}`;e.innerHTML=`<rect class="hitbox" x="${n}" y="${r}" width="${i}" height="${a}"/><polygon class="body" points="${o}"/>${s}<rect class="rim" x="${n-.1}" y="${r+a*.26}" width="${i+.2}" height="${a*.09}" rx=".06"/><polygon class="mark" points="${d}"/>`}),y.style.display=D===2?``:`none`},ue=()=>l.querySelectorAll(`li`).forEach((e,t)=>{t+1===D?e.setAttribute(`aria-current`,`step`):e.removeAttribute(`aria-current`),e.toggleAttribute(`data-done`,t+1<D||D===3&&!p.hidden)}),de=(i=O)=>{let o=H_(O),s=D===1?V_[O]:void 0,c=o.map((e,t)=>oe(o,t,i)),l=new Map;o.forEach((e,t)=>{let n=M.get(I(e.points));n!=null&&l.set(n,[...l.get(n)??[],t])});let u=[];if(b.replaceChildren(...o.map((d,f)=>{let p=I(d.points),m=e(`polygon`,`cut-piece`),h=M.get(p),g=h==null?[]:l.get(h);if(m.setAttribute(`points`,r(c[f])),m.setAttribute(`fill`,se(g.length>1?o[g[0]]:d)),m.setAttribute(`role`,`button`),m.setAttribute(`tabindex`,R.has(p)?`-1`:`0`),m.setAttribute(`aria-label`,`${t(d.points)} 조각${R.has(p)?`(${R.get(p)===`tri`?`세모`:`네모`} 바구니)`:g.length>1?`(붙은 덩이)`:``}`),m.dataset.index=String(f),g.length>1&&(m.dataset.grouped=String(h)),R.has(p)&&(m.dataset.binned=R.get(p)),B.has(p)&&!a&&(m.dataset.bounce=`true`),V.has(p)&&!a&&(m.dataset.pop=`true`),m.setAttribute(`aria-pressed`,String(j.has(f))),s&&A&&s.cut===f){m.dataset.preview=`true`;let[t,a]=re(d.points,i),[o,c]=s.line.map(e=>H(d.points,e)),l=Math.hypot(c[0]-o[0],c[1]-o[1]),f=[-(c[1]-o[1])/l,(c[0]-o[0])/l];s.into.forEach(i=>{let s=i.points.map(e=>H(d.points,e)),[c,l]=n(s),p=Math.sign((c-o[0])*f[0]+(l-o[1])*f[1])*.12,m=e(`polygon`,`cut-half`);m.setAttribute(`aria-hidden`,`true`),m.setAttribute(`fill`,se(d)),m.setAttribute(`points`,r(s.map(([e,n])=>[e+t+f[0]*p,n+a+f[1]*p]))),u.push(m)})}return m}),...u,...[...l].filter(([,e])=>e.length>1).map(([t,n])=>{let i=e(`polygon`,`cut-group-edge`);return i.dataset.group=String(t),i.setAttribute(`aria-hidden`,`true`),i.setAttribute(`points`,r(qh(n.map(e=>c[e])))),t===P&&!a&&(i.dataset.glow=`true`),i})),s){let[e,t]=re(o[s.cut].points,i),[n,r]=s.line.map(e=>H(o[s.cut].points,e));if([x,S].forEach(i=>{i.setAttribute(`x1`,String(n[0]+e)),i.setAttribute(`y1`,String(n[1]+t)),i.setAttribute(`x2`,String(r[0]+e)),i.setAttribute(`y2`,String(r[1]+t))}),!k){let i=Math.atan2(r[1]-n[1],r[0]-n[0])*180/Math.PI;C.setAttribute(`transform`,`translate(${n[0]+e} ${n[1]+t}) rotate(${i})`),w[0].setAttribute(`transform`,`rotate(-14)`),w[1].setAttribute(`transform`,`rotate(14)`)}}x.style.display=S.style.display=C.style.display=s?``:`none`,le(),ue(),v.dataset.step=String(O),v.dataset.phase=String(D)},fe=(e,t,n)=>new Promise(r=>{let i=performance.now(),a=()=>{let o=e?Math.min(1,(performance.now()-i)/e):1;n(o),o<1&&t===d?requestAnimationFrame(a):r()};a()}),pe=e=>e*e*(3-2*e),me=(e,t)=>{let n=d;setTimeout(()=>{n===d&&t()},a?200:e)},he=()=>{D=2,j.clear(),A=!1,_(ae()),de(),i.say(`세모는 세모 바구니에, 네모는 네모 바구니에 넣어요.`)},ge=async()=>{D=3,j.clear(),R.clear(),B.clear(),V.clear(),u.hidden=!1,u.removeAttribute(`data-done`);let e=H_(O).map(e=>e.points),t=K_(e,`shape`,7,.6),n=d,r=v.clientWidth&&v.clientHeight?v.clientWidth/v.clientHeight:1,o=Math.max(h[3],t.height+1.4,(t.width+1.4)/r),s=Math.max(t.width+1.4,o*r),c=e=>{let[t,n]=re(e,O),[r,i]=L(e);return[t-r,n-i]},l=e.map(L),f=e.map((e,n)=>{let[r,i]=c(e);return[t.move[n][0]-r,t.move[n][1]-i]}),p=[...g],m=[(t.width-s)/2,(t.height-o)/2,s,o],y=e.map(te);await fe(a?0:600,n,t=>{let n=pe(t);e.forEach((e,t)=>{F.set(I(e),[l[t][0]+(f[t][0]-l[t][0])*n,l[t][1]+(f[t][1]-l[t][1])*n]),ee.set(I(e),y[t]*(1-n))}),_(p.map((e,t)=>e+(m[t]-e)*n)),de()}),n===d&&(de(),i.say(`세모 두 개를 붙여 네모를 만들어 봐요.`))},_e=async()=>{let e=V_[O];if(D!==1||!e||k)return;k=!0,A=!1;let t=d,[r,o]=[Number(x.getAttribute(`x1`)),Number(x.getAttribute(`y1`))],[s,c]=[Number(x.getAttribute(`x2`)),Number(x.getAttribute(`y2`))],l=Math.atan2(c-o,s-r)*180/Math.PI;if(x.classList.add(`cutting`),C.dataset.cutting=`true`,await fe(a?0:1100,t,e=>{let t=r+(s-r)*e,n=o+(c-o)*e,i=22*Math.abs(Math.sin(e*Math.PI*4));x.setAttribute(`x2`,String(t)),x.setAttribute(`y2`,String(n)),C.setAttribute(`transform`,`translate(${t} ${n}) rotate(${l})`),w[0].setAttribute(`transform`,`rotate(${-i/2})`),w[1].setAttribute(`transform`,`rotate(${i/2})`)}),x.classList.remove(`cutting`),t!==d){k=!1,delete C.dataset.cutting;return}O++;let u=H_(O-1)[e.cut].points,f=L(u),p=te(u);e.into.forEach(e=>{let t=n(e.points),[r,i]=H(u,t);F.set(I(e.points),[f[0]+r-t[0],f[1]+i-t[1]]),p&&ee.set(I(e.points),p)}),await fe(a?0:450,t,e=>de(O-1+pe(e))),k=!1,delete C.dataset.cutting,t===d&&(de(),V_[O]?i.say(V_[O].text):(i.say(`칠교 조각 일곱 개를 다 만들었어요.`),me(900,he)))},ve=(e,n,r)=>{let a=H_(O),o=I(a[e].points);B.clear(),V.clear(),j.clear(),z(a[e].points)===n?(R.set(o,n),B.add(o),i.say(`${n===`tri`?`세모`:`네모`} 바구니에 쏙!`)):(r&&F.set(o,r),V.add(o),i.say(`이 조각은 ${t(a[e].points)}예요. 다른 바구니에 넣어 봐요.`)),de(),R.size===a.length&&me(900,()=>void ge())},ye=([e,t])=>[`tri`,`quad`].find(n=>{let r=ie(n);return e>=r.x&&e<=r.x+r.w&&t>=r.y&&t<=r.y+r.h}),be=e=>{let t=H_(O),n=W(t,e),r=t.map((e,n)=>oe(t,n,O)),a=t.map((e,t)=>t).filter(e=>!n.includes(e)),o;for(let[e,t]of n.flatMap(e=>r[e]))for(let[i,s]of a.flatMap(e=>r[e])){let c=[i-e,s-t],l=Math.hypot(c[0],c[1]);if(l>.6)continue;let u=n.map(e=>r[e].map(([e,t])=>[e+c[0],t+c[1]]));if(u.some(e=>a.some(t=>Kh(e,r[t])>1e-4)))continue;let d=u.reduce((e,t)=>e+a.reduce((e,n)=>e+Yh(t,r[n]),0),0);d>1e-6&&(!o||d>o.contact+1e-6||Math.abs(d-o.contact)<=1e-6&&l<o.dist)&&(o={d:c,contact:d,dist:l})}if(!o){de();return}let s=o.d;n.forEach(e=>{let[n,r]=L(t[e].points);F.set(I(t[e].points),[n+s[0],r+s[1]])});let c=t.map((e,n)=>oe(t,n,O)),l=a.filter(e=>n.some(t=>Yh(c[t],c[e])>1e-6)).flatMap(e=>W(t,e)),d=[...new Set([...n,...l])],f=wv(d.map(e=>c[e]));if(!f){de();return}N++,P=N,d.forEach(e=>M.set(I(t[e].points),N));let m=Yv(f.corners),h=d.every(e=>t[e].points.length===3);f.corners===4&&h?(u.dataset.done=`true`,p.hidden=!1,de(),i.say(`세모 두 개로 네모를 만들었어요! 참 잘했어요.`)):(de(),i.say(`조각 ${d.length}개를 붙여 ${m}${jm(m,`이`,`가`)} 됐어요.`))},xe=e=>{let t=e?.closest?.(`.cut-piece`)?.getAttribute(`data-index`);if(t==null||k)return;let n=Number(t),r=H_(O);if(D===1)V_[O]?.cut===n&&(A=!A,de());else if(D===2&&!R.has(I(r[n].points))){let e=!j.has(n);j.clear(),e&&j.add(n),de()}},Se,Ce=!1,we=e=>{let t=v.getScreenCTM().inverse(),n=new DOMPoint(e.clientX,e.clientY).matrixTransform(t);return[n.x,n.y]},G=(e,[t,r])=>{let[i,a]=n(e),[o,s,c,l]=g;return[Math.min(o+c-.3,Math.max(o+.3,i+t))-i,Math.min(s+l-.3,Math.max(s+.3,a+r))-a]};b.addEventListener(`pointerdown`,e=>{let t=e.target.closest(`.cut-piece`);if(!t||k||e.button!==0||t.dataset.binned)return;let n=Number(t.dataset.index),r=H_(O),i=W(r,n).map(e=>{let t=r[e].points,n=L(t),i=re(t,O);return{key:I(t),base:n,node:b.querySelector(`.cut-piece[data-index="${e}"]`),points:t,spread:[i[0]-n[0],i[1]-n[1]]}});Se={pointer:e.pointerId,index:n,from:we(e),held:i,dragged:!1},t.setPointerCapture(e.pointerId)}),b.addEventListener(`pointermove`,e=>{if(!Se||e.pointerId!==Se.pointer)return;let[t,n]=we(e),i=t-Se.from[0],a=n-Se.from[1];if(!Se.dragged&&Math.hypot(i,a)<.08)return;Se.dragged=!0;let o=Se.held.find(e=>e.node.dataset.index===String(Se.index)),[s,c]=G(o.points,[o.base[0]+i,o.base[1]+a]),l=[s-o.base[0],c-o.base[1]],u=[];for(let e of Se.held){e.node.dataset.dragging=`true`;let t=e.base[0]+l[0],n=e.base[1]+l[1],i=ne(e.points).map(([r,i])=>[r+e.spread[0]+t,i+e.spread[1]+n]);F.set(e.key,[t,n]),u.push(i),e.node.setAttribute(`points`,r(i))}let d=o.node.dataset.grouped;(d==null?null:b.querySelector(`.cut-group-edge[data-group="${d}"]`))?.setAttribute(`points`,r(qh(u)))});let Te=e=>{if(!Se||e.pointerId!==Se.pointer)return;let t=Se;if(Ce=t.dragged,Se=void 0,!t.dragged||e.type!==`pointerup`)return;let n=D===2?ye(we(e)):void 0;n?ve(t.index,n,t.held[0].base):D===3?be(t.index):de()};b.addEventListener(`pointerup`,Te),b.addEventListener(`pointercancel`,Te),b.addEventListener(`click`,e=>{Ce?Ce=!1:xe(e.target)}),b.addEventListener(`keydown`,e=>{if(e.key===`Enter`||e.key===` `){e.preventDefault(),xe(e.target);return}let t={ArrowLeft:[-.25,0],ArrowRight:[.25,0],ArrowUp:[0,-.25],ArrowDown:[0,.25]},n=e.target.closest(`.cut-piece`)?.dataset.index;if(!t[e.key]||n==null||k||D===2)return;e.preventDefault();let r=H_(O),i=W(r,Number(n)),a=r[Number(n)].points,[o,s]=L(a),[c,l]=G(a,[o+t[e.key][0],s+t[e.key][1]]),u=[c-o,l-s];for(let e of i){let[t,n]=L(r[e].points);F.set(I(r[e].points),[t+u[0],n+u[1]])}D===3?be(Number(n)):de(),b.querySelector(`[data-index="${n}"]`)?.focus()}),C.addEventListener(`click`,()=>void _e()),S.addEventListener(`click`,()=>void _e()),C.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),_e())}),ce.forEach(e=>{let t=()=>{let t=[...j][0];D===2&&t!=null?ve(t,e.dataset.kind):D===2&&i.say(`먼저 조각을 골라요.`)};e.addEventListener(`click`,t),e.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t())})});let K=()=>{d++,k=!1,A=!1,D=1,O=0,j.clear(),M.clear(),F.clear(),ee.clear(),R.clear(),B.clear(),V.clear(),P=-1,p.hidden=!0,u.hidden=!0,_(h),delete C.dataset.cutting,x.classList.remove(`cutting`),de(),i.say(V_[0].text)};m.addEventListener(`click`,K),p.addEventListener(`click`,K),f.push(()=>v.remove()),de(),i.say(V_[0].text)}else{let e=r===2?zv():r===3?Lv[3]:Kv(),t=e=>r===2?e.tier:r===4?e.gaps-1:e.slots.length<=3?0:e.slots.length<=5?1:2,n=e=>{if(r!==2)return e;let[t,n]=wg([e.filter(e=>e.kind===`tri`),e.filter(e=>e.kind===`quad`)],Math.random);return Array.from({length:Math.max(t.length,n.length)*2},(e,r)=>(r%2?n:t)[Math.floor(r/2)]).filter(Boolean)},o=[],s=()=>{o=[0,1,2].flatMap(r=>n(wg(e.filter(e=>t(e)===r),Math.random)))},m=()=>(o.length||s(),o.shift()),h=e[0],g=!1,_,v=()=>{if(a||!l)return;let e=l;e.element.classList.add(`tangram-lab-glow`),setTimeout(()=>e.element.classList.remove(`tangram-lab-glow`),1200)},y=()=>{},b=(e,t)=>{p(),h=e,g=!1,_=t;let n=r===4?e:void 0,a={target:t?{...e,slots:t}:e,text:``,whole:!0,fixed:n?.fixed,tray:n?.tray},o=I_(i.host,[a],e=>{e.solved&&!g&&(g=!0,v(),y())},void 0,{stages:[{target:e.id,text:``}]});l=o,o.element.dataset.lab=String(r),o.element.dataset.target=e.id,o.element.dataset.retry=String(!!t),o.setVisible(!0),o.element.querySelector(`[data-action="reset"]`).addEventListener(`click`,()=>{s(),b(m())}),x(o),i.say(r===2?t?`같은 ${e.name}${jm(e.name,`을`,`를`)} 다른 방법으로 만들어 봐요.`:`${e.name}${jm(e.name,`을`,`를`)} 만들어요. 회색 자리에 조각을 채워 봐요.`:r===3?`${e.name} 그림자를 만들어요. 회색 자리에 조각을 채워 봐요.`:`${e.name}에 빈 곳이 있어요. 조각을 돌리고 뒤집어 빈 곳에 맞춰 봐요.`)},x=e=>{},S=e=>{let t=l;setTimeout(()=>{t&&t===l&&g&&!u&&e()},1200)};if(r===3){let e=c(`손전등으로 비춰 보기`,`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10h8v4H3zM11 8.5l4-2v11l-4-2zM18 8l3-2M18.5 12H22M18 16l3 2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>비춰 보기`,`tangram-lab-action tangram-lab-torch`),t=[[`rotate`,`돌리기`,`↻ 돌리기`],[`flip`,`뒤집기`,`↔ 뒤집기`]].map(([e,t,n])=>{let r=c(t,n,`tangram-lab-pick`);return r.addEventListener(`click`,()=>{l?.act(e)||i.say(`먼저 움직일 조각을 눌러 골라요.`)}),r}),n=c(`다시 만들기`,`다시 만들기`,`tangram-lab-action`);n.hidden=!0;let r=c(`다른 모양`,`다른 모양`,`tangram-lab-pick`),o=r=>{l?.setVisible(r),e.hidden=!r,t.forEach(e=>{e.hidden=!r}),n.hidden=r};x=e=>{o(!0),Zv(e,(e,t)=>i.say(t)),e.onLayout(()=>{e.element.querySelectorAll(`.build-mark`).forEach(e=>e.remove());let t=e.workArea(),[n,r]=e.boardPoint([t[0],t[1]]),[i,a]=e.boardPoint([t[2],t[3]]),o=a-.5,s=[[`build-board`,{x:n,y:r,width:i-n,height:o-r,rx:.25}],[`build-stand`,{x:n+.2,y:o,width:i-n-.4,height:.45,rx:.15}]].map(([e,t])=>{let n=document.createElementNS(`http://www.w3.org/2000/svg`,`rect`);return n.setAttribute(`class`,`build-mark ${e}`),Object.entries(t).forEach(([e,t])=>n.setAttribute(e,String(t))),n});e.layers.silhouette.prepend(...s)})};let s=()=>{let e=new Set(l.placedIds());return l.laid().filter(t=>e.has(t.pieceId))},f=async()=>{let r=l,o=s(),c=h,f=g;if(!o.length){i.say(`먼저 조각을 회색 그림 위에 놓아 모양을 만들어요.`);return}d++,u?.dispose();let p=d,m=e=>new Promise(t=>setTimeout(t,a?0:e));e.hidden=!0,t.forEach(e=>{e.hidden=!0});let _=$_(i.host,{id:`lab`,name:`내가 만든 모양`,slots:o},{reveal:!0,free:!0,calm:a});u=_;let v=document.createElement(`figure`);v.className=`tangram-lab-goal`,v.innerHTML=`${Xv(c)}<figcaption></figcaption>`,v.querySelector(`figcaption`).textContent=`만들 그림자: ${c.name}`,_.element.append(v),n.textContent=f?`다음 모양`:`다시 만들기`,n.setAttribute(`aria-label`,n.textContent);let y=e=>{_.say(e),i.say(e)};_.element.classList.add(`tangram-theater-enter`),r.element.classList.add(`tangram-leaving`),await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),_.element.classList.add(`shown`),await m(700),p===d&&(r.setVisible(!1),r.element.classList.remove(`tangram-leaving`),_.element.classList.remove(`tangram-theater-enter`,`shown`),n.hidden=!1,y(`손전등을 켜요. 빛이 조각을 비춰요.`),await m(400),p===d&&(await _.reveal(),p===d&&(y(f?`${c.name} 그림자가 생겼어요! 만들 그림자와 견줘 봐요.`:`벽에 내가 만든 그림자가 생겼어요. 만들 그림자 ${c.name}${jm(c.name,`과`,`와`)} 견줘 봐요.`),n.focus())))};e.addEventListener(`click`,()=>void f()),y=()=>{i.say(`${h.name} 그림자를 다 채웠어요! 손전등을 켜요.`),S(()=>void f())},n.addEventListener(`click`,()=>{g?b(m()):(d++,u?.dispose(),u=void 0,l?.element.classList.remove(`tangram-leaving`),o(!0),i.say(`조각을 옮겨 모양을 바꾸고 다시 비춰 봐요.`))}),r.addEventListener(`click`,()=>C())}else if(r===4)[[`rotate`,`돌리기`,`↻ 돌리기`],[`flip`,`뒤집기`,`↔ 뒤집기`],[`left`,`왼쪽으로 옮기기`,`←`],[`right`,`오른쪽으로 옮기기`,`→`],[`up`,`위로 옮기기`,`↑`],[`down`,`아래로 옮기기`,`↓`]].forEach(([e,t,n])=>c(t,n,e===`rotate`||e===`flip`?`tangram-lab-action`:`tangram-lab-pick`).addEventListener(`click`,()=>{l?.act(e)||i.say(`먼저 움직일 조각을 눌러 골라요.`)})),c(`다른 모양`,`다른 모양`,`tangram-lab-pick`).addEventListener(`click`,()=>C()),y=()=>{i.say(`${h.name}${jm(h.name,`을`,`를`)} 다 만들었어요! 다음 모양이 나와요.`),S(()=>b(m()))};else{c(`다른 모양`,`다른 모양`,`tangram-lab-pick`).addEventListener(`click`,()=>C());let e=new Map(hv.map(e=>[e.pieceId,e.pose])),t,n=``;f.push(()=>t?.dispose()),x=n=>{t?.dispose(),n.setHome((t,[n,r])=>{let i=e.get(t);return{...i,x:i.x+n,y:i.y+r}}),t=R_(n,()=>{let[e,t]=n.trayMiddle();return mv.map(([n,r])=>[n+e,r+t])})},y=()=>{let e=h,t=l.placedIds(),r=`조각 ${t.length}개로 만든 ${e.name}${jm(e.name,`이에요`,`예요`)}!`;if(!_){n=Vv(t);let a=Hv(e,t);i.say(a?`${r} 다른 방법으로도 만들 수 있어요.`:r),S(()=>a?b(e,a):b(m()));return}let a=_;Vv(t)===n?(i.say(`아까와 같은 조각이에요. 다른 조각으로 만들어 봐요.`),S(()=>b(e,a))):(i.say(`${r} 다른 방법으로도 만들었어요!`),S(()=>b(m())))}}function C(){let n=o.findIndex(e=>t(e)===t(h));if(n>=0){let e=o.splice(n,1)[0],r=n;for(;r<o.length&&t(o[r])===t(h);)r++;o.splice(r,0,h),b(e);return}let r=e.filter(e=>t(e)===t(h)&&e!==h);b(r.length?r[Math.floor(Math.random()*r.length)]:m())}s(),b(m())}return()=>{p(),o.remove(),f.forEach(e=>e())}}var $v=`#9fd8b4`,ey=`#eef7ec`,ty=`#f4b9a8`,ny=`#1d2230`;function ry(e){let t=document.createElement(`canvas`),n;try{n=new Lu({canvas:t,antialias:!0,alpha:!0})}catch(e){return console.error(e),null}n.setPixelRatio(Math.min(devicePixelRatio,2)),n.setSize(e,e,!1),n.outputColorSpace=ze,n.toneMapping=4,n.toneMappingExposure=1.05;let r=new Vn,i=new $o(30,1,.1,50);i.position.set(0,1.25,6.2),i.lookAt(0,.95,0),r.add(new Vo(`#ffffff`,`#cfd8cc`,1.6));let a=new is(`#fff6ea`,1.9);a.position.set(-2.5,4,4),r.add(a);let o=new is(`#e6f0ff`,.6);o.position.set(3,2,-3),r.add(o);let s=e=>new co({color:e,roughness:.82,metalness:0,sheen:.35,sheenRoughness:.8,sheenColor:new Rn(`#ffffff`)}),c=s($v),l=s(ey),u=s(ty),d=new co({color:ny,roughness:.18,clearcoat:1,clearcoatRoughness:.1}),f=new so({color:`#4a1f2a`,roughness:.7}),p=s(`#ef8f98`),m=new jn;r.add(m);let h=new jn;m.add(h);let g=new Z(new Ua(new Zi([[0,0],[.62,.04],[.9,.32],[.98,.75],[.92,1.2],[.78,1.6],[.52,1.9],[.2,2.02],[0,2.04]].map(([e,t])=>new Y(e,t))).getPoints(40),48),c);h.add(g);let _=new Z(new Ja(.62,32,24),l);_.scale.set(1,1.05,.45),_.position.set(0,.72,.62),h.add(_),[-1,1].forEach(e=>{let t=new Z(new Ja(.24,24,16),c);t.scale.set(1,1.25,.9),t.position.set(e*.42,1.98,0),t.rotation.z=-e*.35,h.add(t)});let v=[-1,1].map(e=>{let t=new Z(new Ja(.075,20,14),d);return t.position.set(e*.27,1.42,.82),h.add(t),t}),y=[-1,1].map(e=>{let t=new Z(new Ja(.11,16,12),u);return t.scale.set(1,.6,.3),t.position.set(e*.5,1.22,.74),h.add(t),t}),b=[-1,1].map(e=>{let t=new Z(new Ja(.3,24,16),c);return t.position.set(e*.78,1.12,.35),t.scale.setScalar(.01),h.add(t),t}),x=new Z(new Ja(.1,24,16),f);x.scale.set(1.3,.25,.4),x.position.set(0,1.18,.93),h.add(x);let S=new Z(new Ja(.1,20,14),p);S.scale.set(1.4,.55,.5),S.visible=!1,h.add(S);let C=[-1,1].map(e=>{let t=new Z(new bi(.14,.3,8,16),c);return t.position.set(e*.93,.95,.12),t.rotation.z=e*.55,h.add(t),t}),w=[-1,1].map(e=>{let t=new Z(new Ja(.24,24,16),c);return t.scale.set(1.15,.6,1.3),t.position.set(e*.36,.08,.22),m.add(t),t}),T=(()=>{let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,4,32,32,32);return n.addColorStop(0,`rgba(40,50,40,.35)`),n.addColorStop(1,`rgba(40,50,40,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new hi(e)})(),E=new Z(new Ga(2.2,1.2),new qr({map:T,transparent:!0,depthWrite:!1}));E.rotation.x=-Math.PI/2,E.position.y=.005,r.add(E),m.rotation.y=-.35;let D=s(`#cfeee0`),O=Array.from({length:6},()=>{let e=new Z(new bi(.05,.22,6,10),D);return e.rotation.z=Math.PI/2,e.visible=!1,m.add(e),e});return{canvas:t,draw({step:e,mouth:t,lean:a,hop:o,puff:s,wind:c,squint:l}){O.forEach((e,t)=>{if(e.visible=c>0,!c)return;let n=(c*1.6+t/O.length)%1,r=(t%3-1)*.35;e.position.set(-.1-(1-n)*1.9,1.18+r*(1-n),.86+(1-n)*.9),e.scale.setScalar(.4+(1-n)*.8)});let u=Math.sin(e*Math.PI*2);w[0].position.y=.08+Math.max(0,u)*.14,w[1].position.y=.08+Math.max(0,-u)*.14,C.forEach((e,t)=>{let n=t?1:-1;e.rotation.x=u*.4*n*-1,e.rotation.z=n*(.55+l*.9)}),w.forEach((e,t)=>{e.position.x=(t?1:-1)*(.36+l*.1)});let d=1-Math.abs(u)*.04+o*.06,f=(1+s*.3)/Math.sqrt(d);h.scale.set(f,d*(1+s*.08),f),b.forEach(e=>e.scale.setScalar(Math.max(.01,s))),y.forEach(e=>{e.scale.set(1+s*.6,.6+s*.35,.3),e.position.z=.74+s*.08}),v.forEach(e=>{e.scale.set(1+l*.5,1-l*.82,1),e.position.y=1.42+l*.04}),m.position.y=o*.7,m.rotation.z=a,E.scale.setScalar(1-o*.35);let p=t<.05?s:0;x.scale.set(1.3+t*1.6-p*.5,Math.max(.12,.25+t*2.7-p*.13),.4),x.position.y=1.18-t*.1,S.visible=t>.3,S.position.set(0,x.position.y-t*.17,.97),n.render(r,i)},dispose(){r.traverse(e=>{e instanceof Z&&(e.geometry.dispose(),e.material.dispose())}),T.dispose(),n.dispose(),n.forceContextLoss(),t.remove()}}}var iy=`http://www.w3.org/2000/svg`,ay=(e,t)=>{let n=document.createElementNS(iy,e);return Object.entries(t).forEach(([e,t])=>n.setAttribute(e,String(t))),n},oy=e=>new Promise(t=>setTimeout(t,e));function sy(e,t,n){return n||e<=0?(t(1),Promise.resolve()):new Promise(n=>{let r=performance.now(),i=a=>{let o=Math.min(1,(a-r)/e);t(o),o<1?requestAnimationFrame(i):n()};requestAnimationFrame(i)})}var cy=e=>e<.5?2*e*e:1-(-2*e+2)**2/2,ly=150;function uy(e,t){let n=e.ownerSVGElement,r=n.parentElement,i=document.createElement(`div`);i.className=`tangram-eater`,i.hidden=!0;let a=document.createElement(`p`);a.className=`tangram-eater-bubble`,a.setAttribute(`role`,`status`),a.hidden=!0;let o=ry(ly);o&&(o.canvas.setAttribute(`aria-hidden`,`true`),i.append(o.canvas)),i.append(a),r.append(i);let s=[0,0],c={step:0,mouth:0,lean:0,hop:0,puff:0,wind:0,squint:0},l=0,u=()=>l?.6+.4*Math.min(l,3)/3:0,d=()=>{l?i.dataset.full=`true`:delete i.dataset.full},f=([e,t])=>{s=[e,t];let a=n.getScreenCTM(),o=r.getBoundingClientRect();if(!a)return;let c=new DOMPoint(e,t).matrixTransform(a);i.style.left=`${c.x-o.left}px`,i.style.top=`${c.y-o.top}px`},p=e=>{c={...c,...e},o?.draw(c)},m=(e,n)=>{let r=s;return sy(n,t=>{f([r[0]+(e[0]-r[0])*cy(t),r[1]+(e[1]-r[1])*cy(t)]),p({step:t*n/300,lean:Math.sin(t*Math.PI*n/150)*.05})},t).then(()=>p({step:0,lean:0}))};return{async enter(e,t){i.hidden=!1,f(e),p({}),await m(t,1100)},walk:e=>m(e,650),mouth(){let e=n.getScreenCTM(),t=(o?.canvas??i).getBoundingClientRect();if(!e)return s;let r=new DOMPoint(t.left+t.width*.4,t.top+t.height*.43).matrixTransform(e.inverse());return[r.x,r.y]},async inhale(e){i.dataset.inhale=`true`;let n=u();await sy(250,e=>p({mouth:e,lean:e*.12,squint:e,wind:e*.25+.001}),t),await sy(900,t=>{p({mouth:1,squint:1,lean:.12+Math.sin(t*Math.PI*10)*.02,puff:n,wind:.25+t*.9}),e(t)},t),e(1),p({wind:0}),delete i.dataset.inhale,l++,d();let r=u();await sy(220,e=>p({mouth:1-e,squint:1-e,lean:.12*(1-e),puff:r*(1+.25*e)}),t),await sy(380,e=>p({mouth:0,squint:0,lean:0,puff:r*(1+.25*Math.cos(e*Math.PI*2.5)*(1-e))}),t),p({mouth:0,squint:0,lean:0,puff:r})},async say(e){a.textContent=e,a.hidden=!1,await sy(650,e=>p({hop:Math.sin(e*Math.PI),mouth:Math.sin(e*Math.PI)*(l?.12:.6)}),t),p({hop:0,mouth:0}),await oy(t?0:900)},async spit(e){let n=c.puff;l=Math.max(0,l-1);let r=u();await sy(160,e=>p({puff:n*(1+.2*e),squint:e*.6}),t),await sy(160,e=>p({mouth:e*.7,puff:n*1.2+(r-n*1.2)*e,squint:.6}),t),await sy(450,t=>{e(1-t),p({mouth:.7*(1-t),squint:.6*(1-t),lean:-.1*Math.sin(t*Math.PI),puff:r})},t),e(0),p({mouth:0,lean:0,squint:0,puff:r}),d()},async shake(){await sy(500,e=>p({lean:Math.sin(e*Math.PI*4)*.14*(1-e)}),t),p({lean:0})},hide(){i.hidden=!0,a.hidden=!0,l=0,d(),p({puff:0})},showAt(e){i.hidden=!1,f(e),p({})},dispose(){o?.dispose(),i.remove()}}}async function dy(e,t,n,r,i){let a=(e,n,i=0)=>t.forEach(t=>t.setAttribute(`transform`,`translate(${e} ${n}) rotate(${i} ${r[0]} ${r[1]})`));if(!(e===`card`||i)){if(e===`float`){let e=ay(`rect`,{x:r[0]-4,y:r[1]+1.4,width:8,height:.5,rx:.25,fill:`#7ab8d9`,class:`tangram-water`});n.append(e),await sy(2400,e=>a(Math.sin(e*Math.PI)*1.6,Math.sin(e*Math.PI*6)*.12,Math.sin(e*Math.PI*6)*4),i),e.remove()}else if(e===`fly`)await sy(2200,e=>a(Math.sin(e*Math.PI)*1.4,-Math.sin(e*Math.PI)*1.6,Math.sin(e*Math.PI*4)*6),i);else{let e=Array.from({length:6},(e,t)=>{let n=t/6*Math.PI*2;return ay(`circle`,{cx:r[0]+Math.cos(n)*1.8,cy:r[1]+Math.sin(n)*1.8,r:.18,fill:`#f7d23e`,class:`tangram-star`})});n.append(...e),await sy(2400,t=>e.forEach((e,n)=>e.setAttribute(`r`,String(.08+.2*Math.max(0,Math.sin(t*Math.PI*4-n))))),i),e.forEach(e=>e.remove())}a(0,0)}}var fy=(()=>{let e=new si(new Uint8Array([110,190,255]),3,1,ee);return e.minFilter=e.magFilter=m,e.needsUpdate=!0,e})(),py=e=>new lo({color:e,gradientMap:fy}),my=`#1f2547`,hy=(e,t=.05)=>{let n=new Z(e.geometry,new qr({color:my,side:1}));return n.scale.setScalar(1+t),e.add(n),e},gy=()=>{let e=Object.assign(document.createElement(`canvas`),{width:128,height:128}),t=e.getContext(`2d`),n=t.createRadialGradient(64,64,4,64,64,64);return n.addColorStop(0,`rgba(120,225,255,.85)`),n.addColorStop(.45,`rgba(90,170,255,.35)`),n.addColorStop(1,`rgba(90,140,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),new hi(e)},_y=(e,t,n,r)=>{let i=new ta,a=-e/2+r,o=-t/2+r;return i.moveTo(a,-t/2),i.lineTo(e/2-r,-t/2),i.quadraticCurveTo(e/2,-t/2,e/2,o),i.lineTo(e/2,t/2-r),i.quadraticCurveTo(e/2,t/2,e/2-r,t/2),i.lineTo(a,t/2),i.quadraticCurveTo(-e/2,t/2,-e/2,t/2-r),i.lineTo(-e/2,o),i.quadraticCurveTo(-e/2,-t/2,a,-t/2),new za(i,{depth:n-r,bevelEnabled:!0,bevelThickness:r/2,bevelSize:r/2,bevelSegments:4}).translate(0,0,-(n-r)/2)};function vy(e,t){let n=e.overlay.ownerSVGElement,r=n.parentElement,i=document.createElement(`canvas`);i.className=`tangram-lockbox`,i.setAttribute(`aria-hidden`,`true`),r.append(i);let a;try{a=new Lu({canvas:i,antialias:!0,alpha:!0}),a.setPixelRatio(Math.min(devicePixelRatio,2)),a.setClearColor(0,0),a.outputColorSpace=ze,a.toneMapping=4}catch(e){console.error(e)}let o=new Vn,s=new $o(30,1,.1,200);o.add(new Vo(`#ffffff`,`#c9d4ff`,1.3));let c=new is(`#ffffff`,2);c.position.set(-4,8,6),o.add(c);let l=new jn;o.add(l),s.position.set(0,0,20),s.lookAt(0,0,0);let u=.01,d=1,f=1,p=(e,t)=>new Y((e-d/2)*u,(f/2-t)*u),m,h,g=[],_=!1,v=new Y,y=0,b,x={x:.38,y:-.42},S=e=>{y=e,m?.rotation.set(x.x*e,x.y*e,0),b?.rotation.set(-x.x*e,-x.y*e,0),i.dataset.view=e>=1?`angled`:e<=0?`front`:`turning`},C=()=>{l.traverse(e=>{e instanceof Z&&(e.geometry.dispose(),e.material.dispose())}),l.clear()};function w(){C();let t=r.getBoundingClientRect(),o=n.getScreenCTM();if(!o||!t.width)return;d=t.width,f=t.height,u=40*Math.tan(jt.degToRad(s.fov/2))/f,s.aspect=d/f,s.updateProjectionMatrix(),a?.setSize(d,f,!1);let c=Array.from({length:e.holeCount()},(n,r)=>e.holeShape(r).map(([e,n])=>{let r=new DOMPoint(e,n).matrixTransform(o);return p(r.x-t.left,r.y-t.top)}));if(!c.length)return;let _=c.flat(),x=Math.min(..._.map(e=>e.x)),w=Math.max(..._.map(e=>e.x)),E=Math.min(..._.map(e=>e.y)),D=Math.max(..._.map(e=>e.y));v=new Y((x+w)/2,(E+D)/2);let O=D-E+1.1,k=w-x+3.2,A=O+1.4,j=k*.55;m=new jn,m.position.set(v.x,v.y+.15,-j*.6-.5),m.scale.setScalar(.94);let M=new Z(new Ga(k*3,k*3),new qr({map:gy(),transparent:!0,depthWrite:!1}));M.position.set(0,0,-j*1.4),m.add(M),b=M;let N=A*.62,P=.38,F=py(`#6f7fe8`),I=new jn;I.position.y=-A*.2,m.add(I);let L=(e,t,n,r,i)=>{let a=hy(new Z(e,t),.035);return a.position.set(n,r,i),I.add(a),a};L(_y(k,.34,j,.15),F,0,-N/2+.17,0),L(_y(k,N,P,.16),F,0,0,j/2-P/2),L(_y(k,N,P,.16),F,0,0,-j/2+P/2),L(_y(P,N,j,.16),F,k/2-P/2,0,0),L(_y(P,N,j,.16),F,-k/2+P/2,0,0);let ee=new Z(new yi(k-P*2-.02,N-.4,j-P*2-.02),new lo({color:`#3a3f8f`,gradientMap:fy,side:1}));ee.position.y=.12,I.add(ee);let te=py(`#eef4ff`);for(let e=0;e<14;e++){let t=new Z(new Ha(.22+e%3*.06,0),te);t.position.set((e*37%10/10-.5)*(k-P*2-.5),-N/2+.5+e%2*.12,(e*53%10/10-.5)*(j-P*2-.5)),t.rotation.set(e,e*2,e*3),I.add(t)}let ne=hy(new Z(new Si(.32,.32,.16,24),py(`#4b5bc9`)),.06);ne.rotation.z=Math.PI/2,ne.position.set(k/2+.06,N*.12,0),I.add(ne);let R=new jn;h=R,R.position.set(0,I.position.y+N/2,-j/2),m.add(R);let z=A*.36,B=hy(new Z(_y(k+.12,z,j+.12,.55),py(`#9fdcf7`)),.03);B.position.set(0,z/2,j/2),R.add(B);let V=hy(new Z(new Ya(k*.16,.13,12,28,Math.PI),py(`#c9cdd8`)),.08);V.position.set(0,z+.02,j/2),V.rotation.y=0,R.add(V),[-1,1].forEach(e=>{let t=hy(new Z(new yi(.34,.16,.4),py(`#8d93a5`)),.08);t.position.set(e*k*.16,z+.04,j/2),R.add(t)});let H=new Z(new za(new ta(Array.from({length:10},(e,t)=>{let n=t/10*Math.PI*2+Math.PI/2,r=t%2?.22:.5;return new Y(Math.cos(n)*r,Math.sin(n)*r)})),{depth:.08,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:2}),py(`#2b3170`));H.position.set(0,z*.52,j+.14),R.add(H),l.add(m),g=c.map(e=>{let t=e.map(e=>e.x),n=e.map(e=>e.y),r=(Math.min(...t)+Math.max(...t))/2,i=(Math.min(...n)+Math.max(...n))/2,a=Math.max(...t)-Math.min(...t)+1,o=Math.max(...n)-Math.min(...n)+1,s=new jn;s.position.set(r,i,.6);let c=new ta([new Y(-a/2,-o/2),new Y(a/2,-o/2),new Y(a/2,o/2),new Y(-a/2,o/2)]);c.holes.push(new ea(e.map(e=>new Y(e.x-r,e.y-i))));let u=hy(new Z(new za(c,{depth:.35,bevelEnabled:!0,bevelThickness:.12,bevelSize:.12,bevelSegments:4}),py(`#f5c84c`)),.03);u.position.z=-.35,s.add(u);let d=hy(new Z(new Ya(Math.min(a*.3,.9),.14,12,24,Math.PI),py(`#c9cdd8`)),.08);return d.position.y=o/2-.05,s.add(d),l.add(s),{group:s,loop:d,open:!1}});let re=y;S(1),m.updateMatrixWorld(!0),M.removeFromParent();let U=new nr().setFromObject(l);m.add(M),S(re);let ie=[0,1].flatMap(e=>[0,1].flatMap(t=>[0,1].map(n=>new X(e?U.max.x:U.min.x,t?U.max.y:U.min.y,n?U.max.z:U.min.z))));i.dataset.framed=String(ie.every(e=>{let t=e.project(s);return Math.abs(t.x)<=1&&Math.abs(t.y)<=1})),T()}let T=()=>a?.render(o,s),E=(e,n)=>new Promise(r=>{if(t||!e){n(1),T(),r();return}let i=performance.now(),a=()=>{let t=Math.min(1,(performance.now()-i)/e);n(t),T(),t<1?requestAnimationFrame(a):r()};requestAnimationFrame(a)});return e.onLayout(w),{canvas:i,update(e){g.forEach((t,n)=>{if(t.open||!e.includes(n))return;t.open=!0,i.dataset.unlocked=String(g.filter(e=>e.open).length);let r=t.loop.position.y;E(260,e=>{t.loop.position.y=r+.5*Math.sin(Math.min(1,e*1.3)*Math.PI/2)})})},async open(){if(_||!m||!h)return;_=!0,[e.layers.silhouette,...e.layers.movable.querySelectorAll(`[data-placed="true"]`)].forEach(e=>e.setAttribute(`visibility`,`hidden`));let t=g.map(e=>e.group.position.clone());await E(450,e=>g.forEach((n,r)=>{n.group.position.y=t[r].y-e*e*6,n.group.rotation.z=e*(r%2?.6:-.6)})),g.forEach(e=>{e.group.visible=!1}),await E(550,e=>S(1+Math.sin(e*Math.PI)*.12*(1-e)+(1-(1-e)**3)-1)),S(1);let n=h;await E(700,e=>{n.rotation.x=-1.9*(1-(1-e)**3)}),i.dataset.open=`true`},dispose(){C(),a?.dispose(),a?.forceContextLoss(),i.remove()}}}var yy=1e-4,by=12,xy=e=>e.slots.map(e=>$(e.pieceId,e.pose)),Sy=e=>e.map((t,n)=>[t,e[(n+1)%e.length]]),Cy=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n];function wy(e,t,n){let r=n[0]-t[0],i=n[1]-t[1],a=r*r+i*i;if(a<yy*yy)return Math.hypot(e[0]-t[0],e[1]-t[1])<yy;let o=Math.max(0,Math.min(1,((e[0]-t[0])*r+(e[1]-t[1])*i)/a));return Math.hypot(e[0]-(t[0]+r*o),e[1]-(t[1]+i*o))<yy}var Ty=(e,t)=>Sy(t).some(([t,n])=>wy(e,t,n)),Ey=(e,t)=>t.filter(t=>Ty(e,t)).length>=2,Dy=(e,t)=>Array.from({length:by},(n,r)=>Cy(e,t,(r+.5)/by));function Oy(e){let t=[];for(let n of xy(e).flat())t.some(e=>Math.hypot(n[0]-e[0],n[1]-e[1])<yy)||t.push(n);return t}function ky(e,t,n){if(Math.hypot(t[0]-n[0],t[1]-n[1])<yy)return!1;let r=xy(e);return Dy(t,n).every(e=>Ey(e,r))}function Ay(e,t){let n=xy(e);return n.flatMap((e,r)=>Sy(e).every(([e,r])=>Dy(e,r).every(e=>!Ey(e,n)||t.some(t=>wy(e,t.a,t.b))))?[r]:[])}function jy(e){let t=Oy(e),n=[],r=new Set;for(let i of xy(e))for(let[a,o]of Sy(i)){let i=Math.hypot(o[0]-a[0],o[1]-a[1]),s=t.map((e,t)=>({i:t,t:((e[0]-a[0])*(o[0]-a[0])+(e[1]-a[1])*(o[1]-a[1]))/i/i,off:Math.abs((e[0]-a[0])*(o[1]-a[1])-(e[1]-a[1])*(o[0]-a[0]))/i})).filter(({t:e,off:t})=>e>-1e-4&&e<1.0001&&t<yy).sort((e,t)=>e.t-t.t);s.slice(1).forEach(({i},a)=>{let o=s[a].i,c=[o,i].sort((e,t)=>e-t).join(`,`);!r.has(c)&&ky(e,t[o],t[i])&&(r.add(c),n.push([o,i]))})}return n}var My=`http://www.w3.org/2000/svg`,Ny=(e,t={})=>{let n=document.createElementNS(My,e);for(let[e,r]of Object.entries(t))n.setAttribute(e,r);return n},Py=e=>e.map(e=>e.join(`,`)).join(` `);function Fy(e,t,n){let r=t.slots.map(e=>$(e.pieceId,e.pose)),i=Oy(t),a=r.flat(),o=Math.min(...a.map(e=>e[0]))-1,s=Math.min(...a.map(e=>e[1]))-1,c=Math.max(...a.map(e=>e[0]))-o+1,l=Math.max(...a.map(e=>e[1]))-s+1,u=document.createElement(`div`);u.className=`tangram-blueprint`;let d=Ny(`svg`,{viewBox:`${o} ${s} ${c} ${l}`,role:`group`,"aria-label":`${t.name} 청사진`});d.append(Ny(`rect`,{x:String(o),y:String(s),width:String(c),height:String(l),class:`bp-paper`}));let f=Ny(`g`,{class:`bp-grid`});for(let e=Math.ceil(o);e<o+c;e++)f.append(Ny(`line`,{x1:String(e),y1:String(s),x2:String(e),y2:String(s+l)}));for(let e=Math.ceil(s);e<s+l;e++)f.append(Ny(`line`,{x1:String(o),y1:String(e),x2:String(o+c),y2:String(e)}));let p=Ny(`g`),m=Ny(`g`,{class:`bp-lines`}),h=Ny(`g`);d.append(f,p,Ny(`polygon`,{points:Py(qh(r)),class:`bp-outline`}),m,h),u.append(d),e.append(u);let g=[],_=new Set,v=-1,y=!1,b=0,x=(e,t,n)=>{let r=Ny(`line`,{x1:String(e[0]),y1:String(e[1]),x2:String(t[0]),y2:String(t[1]),class:n});return m.append(r),r},S=(e,i=[])=>{let a=[...new Set([...i,...Ay(t,g)])].filter(e=>!_.has(e));for(let i of a){_.add(i);let a=Ih.find(e=>e.id===t.slots[i].pieceId),o=Ny(`polygon`,{points:Py(r[i]),fill:a.color,class:e||n.calm?`bp-piece`:`bp-piece rising`,"data-slot":String(i)});p.append(o)}u.dataset.risen=String(_.size),!e&&a.length&&n.onRise(r.length-_.size),!y&&_.size===r.length&&(y=!0,u.dataset.done=`true`,e||n.onDone())},C=(e,r)=>{let a=i[e],o=i[r];if(ky(t,a,o)){g.push({a,b:o}),x(a,o,`bp-line`),S(!1);return}let s=x(a,o,`bp-line bp-bad`);clearTimeout(b),b=window.setTimeout(()=>s.remove(),600),n.onMiss()},w=e=>{if(y)return;if(v<0){v=e,E();return}if(v===e){v=-1,E();return}let t=v;v=-1,E(),C(t,e)},T=i.map(([e,t],n)=>{let r=Ny(`g`,{class:`bp-dot`,role:`button`,tabindex:`0`,"aria-label":`점 ${n+1}`,"data-dot":String(n)});return r.append(Ny(`circle`,{cx:String(e),cy:String(t),r:`.3`,class:`bp-hit`}),Ny(`circle`,{cx:String(e),cy:String(t),r:`.16`,class:`bp-mark`})),r.addEventListener(`click`,()=>w(n)),r.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),w(n))}),h.append(r),r}),E=()=>T.forEach((e,t)=>e.setAttribute(`aria-pressed`,String(t===v))),D=Ny(`line`,{class:`bp-rubber`});D.style.display=`none`,m.append(D);let O=e=>{let t=new DOMPoint(e.clientX,e.clientY).matrixTransform(d.getScreenCTM().inverse());return[t.x,t.y]},k=e=>{let t=Math.hypot(d.getScreenCTM().a,d.getScreenCTM().b),n=Math.max(22/t,.45),[r,a]=O(e),o=-1,s=n;return i.forEach(([e,t],n)=>{let i=Math.hypot(e-r,t-a);i<=s&&(o=n,s=i)}),o},A,j=!1,M=e=>T.forEach((t,n)=>t.toggleAttribute(`data-near`,n===e)),N=()=>{A=void 0,D.style.display=`none`,M(-1)};return d.addEventListener(`pointerdown`,e=>{j=!1;let t=e.target.closest(`.bp-dot`);!t||y||e.button>0||(A={pointer:e.pointerId,from:Number(t.dataset.dot),x:e.clientX,y:e.clientY,dragging:!1})}),d.addEventListener(`pointermove`,e=>{if(!A||e.pointerId!==A.pointer||!A.dragging&&Math.hypot(e.clientX-A.x,e.clientY-A.y)<6)return;if(!A.dragging){A.dragging=!0,v=A.from,E();try{d.setPointerCapture(e.pointerId)}catch{}}e.preventDefault();let[t,n]=O(e),[r,a]=i[A.from],o=k(e),[s,c]=o>=0&&o!==A.from?i[o]:[t,n];Object.entries({x1:r,y1:a,x2:s,y2:c}).forEach(([e,t])=>D.setAttribute(e,String(t))),D.style.display=``,M(o===A.from?-1:o)}),d.addEventListener(`pointerup`,e=>{if(!A||e.pointerId!==A.pointer)return;let{from:t,dragging:n}=A,r=k(e);N(),n&&(j=!0,v=-1,E(),r>=0&&r!==t&&!y&&C(t,r))}),d.addEventListener(`pointercancel`,()=>{A?.dragging&&(v=-1,E()),N()}),d.addEventListener(`click`,e=>{j&&(j=!1,e.stopPropagation())},!0),E(),S(!0,n.given),{element:u,solveAll(){if(!y){for(let[e,n]of jy(t))g.push({a:i[e],b:i[n]}),x(i[e],i[n],`bp-line`);S(!1)}},risen:()=>_.size,dispose(){clearTimeout(b),u.remove()}}}var Iy=[{kind:`lock`,label:`모양 자물쇠`},{kind:`eaten`,label:`배고픈 친구`},{kind:`crooked`,label:`삐뚤어진 그림자`},{kind:`turnSame`,label:`돌려도 같은 조각`},{kind:`moving`,label:`만들면 움직여요`},{kind:`blueprint`,label:`청사진 나누기`}],Ly=e=>`<svg viewBox="-1.4 -1.4 2.8 2.8" aria-hidden="true"><polygon data-piece="${Ih[e].id}" points="${Ih[e].shape.map(e=>e.join(`,`)).join(` `)}" fill="${Ih[e].color}"/></svg>`,Ry=e=>`<svg viewBox="-1.4 -1.4 2.8 2.8" aria-hidden="true"><polygon class="tangram-ghost" points="${Ih[e].shape.map(e=>e.join(`,`)).join(` `)}"/><g class="tangram-turn"><polygon data-piece="${Ih[e].id}" points="${Ih[e].shape.map(e=>e.join(`,`)).join(` `)}" fill="${Ih[e].color}"/></g></svg>`,zy=e=>{let t=e.slots.map(e=>$(e.pieceId,e.pose)),n=t.flat(),r=Math.min(...n.map(e=>e[0])),i=Math.max(...n.map(e=>e[0])),a=Math.min(...n.map(e=>e[1])),o=Math.max(...n.map(e=>e[1]));return`<svg viewBox="${r-.3} ${a-.3} ${i-r+.6} ${o-a+.6}" aria-hidden="true">${t.map(e=>`<polygon points="${e.map(e=>e.join(`,`)).join(` `)}"/>`).join(``)}</svg>`};function By(e,t,n){let r=u(e,t,Iy,n,{scene:`${t.name} 판`,stage:`<div class="tangram-pick" role="group" aria-label="칠교 조각"></div><div class="tangram-host"></div>`,goal:`
          <div class="tangram-collect" hidden><p>모은 조각</p><div class="tangram-got-row" role="img"></div></div>
          <figure class="tangram-card" hidden><div class="tangram-card-art"></div><figcaption></figcaption></figure>`,answer:`<div class="tangram-guess" role="group" aria-label="먹힌 조각 고르기" hidden>${Ih.map((e,t)=>`<button class="tangram-chip" type="button" aria-label="${e.name}" data-n="${t}">${Ly(t)}</button>`).join(``)}</div>
          <button class="tangram-spin" type="button" hidden>${s(`turnRight`)}돌려 보기</button>`}),{find:i,all:a,main:o,back:c,next:l,check:d,picks:f,weeks:p}=r;o.classList.add(`tangram-play`),i(`.side .title`).remove(),i(`.side .groups`).remove();let m=i(`.tangram-pick`),h=i(`.tangram-host`),g=i(`.tangram-collect`),_=i(`.tangram-got-row`),v=i(`.tangram-card`),y=i(`.tangram-card-art`),b=v.querySelector(`figcaption`),x=i(`.tangram-spin`),S=0;x.addEventListener(`click`,()=>{S+=45,m.style.setProperty(`--turn`,`${S}deg`)});let C=i(`.tangram-guess`),w=a(`.tangram-guess button`),T=l.innerHTML;return{back:c,next:l,check:d,picks:f,weeks:p,board:m,host:h,guesses:w,setNext(e){l.innerHTML=e?`${e}${s(`next`)}`:T},setCard(e,t){v.hidden=!e.length,v.dataset.count=String(e.length),y.innerHTML=e.map(zy).join(``),b.textContent=t},shake(e){m.querySelectorAll(`[data-n]`).forEach(t=>{delete t.dataset.wrong,t.offsetWidth,e.includes(Number(t.dataset.n))&&(t.dataset.wrong=`true`)})},setGuess(e,t){C.hidden=!e,w.forEach(e=>e.setAttribute(`aria-disabled`,String(t.has(Number(e.dataset.n)))))},update({index:e,note:t,solved:i,done:a,picked:o,collected:s}){let c=n[e],l=c.kind===`turnSame`;r.update({index:e,note:t,solved:i,busy:!1,done:a})&&(m.hidden=!l,h.hidden=l,m.innerHTML=l?Ih.map((e,t)=>`<button class="tangram-chip" type="button" aria-pressed="false" aria-label="${e.name}" data-n="${t}">${Ry(t)}</button>`).join(``):``,x.hidden=!l,S=0,m.style.setProperty(`--turn`,`0deg`)),l||(d.hidden=!0),m.querySelectorAll(`[data-n]`).forEach(e=>e.setAttribute(`aria-pressed`,String(o.includes(Number(e.dataset.n))))),g.hidden=c.kind!==`lock`,_.setAttribute(`aria-label`,`모은 조각 ${s.size}개`),_.innerHTML=Ih.map((e,t)=>`<span class="tangram-got" data-got="${s.has(e.id)}">${Ly(t)}</span>`).join(``)}}}function Vy(e){switch(e){case`none`:return`조각을 골라요.`;case`extra`:return`돌리면 달라 보이는 조각도 골랐어요. 돌려 보며 살펴봐요.`;case`missing`:return`아직 맞는 조각이 더 있어요.`;case`gap`:return`아직 빈 곳이 있어요.`}}function Hy(e,t,n=[],r){let i=e.text,a=fg[t];if(e.kind===`lock`)return{target:_g(r??e.holes[t]),text:i,learn:!0,tray:n,spin:0};let o=ug[e.target].slots.map((e,t)=>t);return e.kind===`eaten`?{target:e.target,text:i,learn:!0,fixed:o,noTray:!0}:{target:e.target,text:i,learn:!0,tray:ug[e.target].slots.map(e=>e.pieceId),spin:a}}function Uy(e,t,n,r,o,s){let c=By(e,t,n),l=Tp(),u=r,d=[],f=!1,p=``,m=0,h=!0,g=!1,_=!1,v=[],y=new Set,b=new Set,x=new Set,S,C=0,w,T,E,D,O,k=()=>n[u],A=n.reduce((e,t,n)=>t.kind===`lock`?n:e,-1),j=!1,M=!1,N=document.createElement(`button`);N.type=`button`,N.className=c.next.className,N.textContent=`1주 끝내기`,N.hidden=!0,c.next.after(N);let P=()=>k().kind===`lock`&&u===A&&!S&&f&&!j&&!M,F=()=>{c.update({index:u,note:p,solved:f,done:o,picked:d,collected:x}),c.setGuess(g,b),w?.say(p),D?.say(p),k().kind===`lock`&&f&&C<8&&!j&&!M&&(c.next.hidden=!1,c.check.hidden=!0),k().kind===`lock`&&(j||M)&&(c.next.hidden=!0),N.hidden=!P()},I=(e=`정답이에요!`)=>{f=!0,o.add(u),p=e},L=e=>e===m;async function ee(e){let t=k();if(t.kind===`lock`){let n=S?[]:t.reveals;n.forEach(e=>x.add(e)),C++,I(n.length?`상자가 열렸어요! 조각 ${n.length}개가 나왔어요.`:`상자가 열렸어요!`),F();let r=u===A&&!S;r?(j=!0,c.setNext(`더 풀기`),F()):C<8?c.setNext(`다음 상자`):(p=`상자를 ${C}개 모두 열었어요! 1주 끝.`,F()),E&&L(e)&&await E.open(),w&&L(e)&&await w.reveal(n,l),r&&L(e)&&await ne(e)}else{if(t.kind===`eaten`?(g=!1,I(`다 찾았어요! 친구가 모두 돌려줬어요.`)):t.kind===`crooked`?I(`그림자에 꼭 맞아요!`):t.kind===`moving`?I(t.motion===`card`?`그림자 카드와 똑같아요!`:`완성!`):t.kind===`blueprint`&&I(`선을 다 그었어요! ${ug[t.target].name} 조각이 모두 올라왔어요.`),u===n.length-1){let e=n.flatMap(e=>e.kind===`moving`||e.kind===`blueprint`?[ug[e.target]]:[]);p=`칠교 한 달을 모두 마쳤어요! ${e.map(e=>e.name).join(`, `)}를 만들었어요.`,c.setCard(e,`이번 달에 만든 그림자`)}if(F(),w&&(t.kind===`eaten`&&T&&await T.say(`고마워!`),t.kind===`moving`&&L(e))){let[e,n]=w.slotPoint(0);await dy(t.motion,[w.layers.silhouette,w.layers.movable],w.overlay,[e,n],l)}}}let te=(e,t)=>new Promise(n=>{if(l){t(1),n();return}let r=performance.now(),i=()=>{let a=Math.min(1,(performance.now()-r)/e);t(a),a<1?requestAnimationFrame(i):n()};i()});async function ne(e){if(!w)return;let t=document.createElementNS(`http://www.w3.org/2000/svg`,`g`),[n,r]=w.slotPoint(0);t.setAttribute(`class`,`tangram-gem`),t.innerHTML=`<polygon points="0,-.55 .45,-.15 0,.6 -.45,-.15" fill="#5cc8f2" stroke="#ffffff" stroke-width=".06"/><polygon points="0,-.55 .45,-.15 0,-.05 -.45,-.15" fill="#a8e6ff"/>`,w.overlay.append(t);let i=(e,n,r)=>t.setAttribute(`transform`,`translate(${e} ${n}) scale(${r})`);if(p=`반짝! 상자에서 보석이 나왔어요!`,F(),await te(700,e=>i(n,r-1.2*Math.sin(e*Math.PI/2),.2+1.1*e)),!L(e)||(await new Promise(e=>setTimeout(e,l?0:700)),!L(e)))return;T=uy(w.overlay,l),p=`어? 누가 오고 있어요!`,F();let a=[n+3.2,r-1.2];if(await T.enter([n+9,r-1.2],a),!L(e))return;let o=T.mouth();await T.inhale(e=>i(n+(o[0]-n)*e,r-1.2+(o[1]-r+1.2)*e,1.3*(1-e)+.05)),L(e)&&(t.remove(),await T.say(`반짝반짝 보석은 내 거야! 2주에 만나!`),L(e)&&(await T.walk([n+10,r-1.2]),L(e)&&(T.hide(),j=!1,p=`배고픈 친구가 보석을 가져갔어요! 2주에 친구를 다시 만나요.`,F())))}async function R(e,t){if(!w)return;let n=t.order.slice(0,t.eaten[6]);v=n,T=uy(w.overlay,l);let r=w.slotPoint(n[n.length-1]),i=Array.from({length:w.slotCount()},(e,t)=>w.slotShape(t)).flat(),a=[Math.max(...i.map(e=>e[0]))+1.4,(Math.min(...i.map(e=>e[1]))+Math.max(...i.map(e=>e[1])))/2+1];if(!t.show[6])n.forEach(e=>w?.suck(e,r,1)),T.showAt(a),p=`친구가 몰래 먹었어요. 무엇을 먹었는지 골라요.`;else{if(p=`배고파요~ 누가 오고 있어요!`,F(),await T.enter([a[0]+5,a[1]],a),!L(e))return;let t=T.mouth();if(await T.inhale(e=>n.forEach(n=>w?.suck(n,t,e))),!L(e))return;p=`냠냠! 무엇을 먹었는지 조각을 골라요.`}g=!0,F(),await T.say(`내가 뭘 먹었게?`)}async function z(e){let t=k();if(!g||_||f||!w||!T||t.kind!==`eaten`)return;let n=Ih[e].shape,r=ug[t.target].slots,i=v.find(e=>!y.has(e)&&Hh(n,Ih.find(t=>t.id===r[e].pieceId).shape));if(i===void 0||b.has(e)){p=`그 조각은 아니에요. 빈 곳 모양을 잘 봐요.`,F(),await T.shake();return}_=!0,y.add(i),b.add(e),p=`맞아요!`,F();let a=m,o=T.mouth();await T.spit(e=>w?.suck(i,o,e)),L(a)&&(w.restore(i),_=!1,y.size===v.length?ee(a):(p=`맞아요! 또 무엇을 먹었을까요?`,F()))}function B(e,t){u=e,d=[],f=!1,p=``,m++,h=n[e].kind!==`eaten`,S=t,g=!1,_=!1,v=[],y.clear(),b.clear(),c.setNext(``),j=!1,M=!1,n[e].kind===`lock`&&!t&&(x.clear(),yg(n,e).forEach(e=>x.add(e)),C=n.slice(0,e).filter(e=>e.kind===`lock`).length),T?.dispose(),T=void 0,E?.dispose(),E=void 0,w?.dispose(),w=void 0,D?.dispose(),D=void 0,O?.dispose(),O=void 0;let r=k(),i=m;if(c.setCard(r.kind===`moving`&&r.motion===`card`?[ug[r.target]]:[],`그림자 카드`),F(),r.kind===`turnSame`)return;if(r.kind===`blueprint`){O=Fy(c.host,ug[r.target],{given:r.order.slice(0,r.given[6]),calm:l,onRise:e=>{p=e?`조각이 올라왔어요! 남은 조각 ${e}개`:``,F()},onMiss:()=>{p=`거기는 조각 사이 선이 아니에요. 다른 점을 이어 봐요.`,F()},onDone:()=>{!f&&L(i)&&ee(i)}}),p=`점 하나를 누르고, 이을 점을 눌러요.`,F();return}if(r.kind===`crooked`){D=$_(c.host,ug[r.target],{crooked:r.crooked[6],answer:!0,help:`tap`,calm:l,onTurn:(e,t)=>{t&&(p=`${e?`맞았어요!`:`아직 어긋나 있어요.`} 남은 조각 ${t}개`,F())},onSolved:()=>{!f&&L(i)&&ee(i)}}),p=`삐뚤어진 조각 ${D.left()}개`,F();return}let a=Hy(r,6,[...x],S);w=I_(c.host,[a],e=>{w&&(E?.update(w.filled()),e.solved&&!f&&h&&L(i)&&ee(i))},void 0,{stages:[{target:typeof a.target==`string`?a.target:`lock`,text:a.text}]},void 0,()=>{p=`모양이 달라요. 다른 조각을 넣어 봐요.`,F()}),w.element.dataset.kind=r.kind,w.setVisible(!0),F(),r.kind===`moving`&&r.hint[6]&&w.element.querySelector(`[data-action="hint"]`).click(),r.kind===`eaten`&&R(i,r),r.kind===`lock`&&(E=vy(w,l))}let V=e=>{e!==u&&e<n.length&&B(e)};function H(){if(f)return;let e=Eg(k(),d);e.solved?I(`맞아요! 네모는 4분의 1바퀴, 평행사변형은 반 바퀴 돌리면 똑같아요.`):p=Vy(e.reason),F(),e.solved||c.shake(d.filter(e=>!hg().includes(e)))}function re(e){f||(d=d.includes(e)?d.filter(t=>t!==e):[...d,e],p=``,F())}c.back.addEventListener(`click`,s),c.picks.forEach((e,t)=>e.addEventListener(`click`,()=>V(t))),c.weeks.forEach(({button:e,first:t})=>e.addEventListener(`click`,()=>V(t))),c.next.addEventListener(`click`,()=>{if(k().kind===`lock`&&f&&C<8){if(!S&&n[u+1]?.kind===`lock`){B(u+1);return}B(u,Sg([...x],6)),p=`새 상자가 왔어요! ${C+1}번째 상자예요.`,F()}else V(u+1)}),N.addEventListener(`click`,()=>{M=!0,p=`1주를 마쳤어요! 다음 주에는 보석을 가져간 배고픈 친구를 만나요.`,F()}),c.check.addEventListener(`click`,H),c.guesses.forEach((e,t)=>e.addEventListener(`click`,()=>void z(t))),c.board.addEventListener(`click`,e=>{let t=e.target.closest(`[data-n]`);t&&re(Number(t.dataset.n))}),B(r);let U=()=>{let e=k();f||(e.kind===`turnSame`?(d=hg(),H()):(e.kind===`eaten`&&v.forEach(e=>w?.restore(e)),e.kind===`blueprint`&&O?O.solveAll():ee(m)))},ie=()=>a(i(u,n.length)+1,n.length)-1,ae=Nm(e,`칠교 학습하기`,[{label:`정답 처리`,run:U,enabled:()=>!f},...A>=0&&i(u,n.length)===1?[{group:`1주`,label:`기본 마지막 상자(4번) 열기`,run:()=>{V(A),U()},enabled:()=>!(u===A&&f)},{group:`1주`,label:`더 풀기(추가 상자)`,run:()=>c.next.click(),enabled:P},{group:`1주`,label:`1주 끝내기`,run:()=>N.click(),enabled:P}]:[],{label:`다음 문제`,run:()=>V(u+1),enabled:()=>u<ie()},{label:`이 주차 마지막 문제로`,run:()=>V(ie()),enabled:()=>u<ie()}]);return()=>{ae(),m++,T?.dispose(),E?.dispose(),w?.dispose(),D?.dispose(),O?.dispose()}}var Wy=1e3;function Gy(){let e=[],t=[];return{push(n){let r=t.shift();r?r(n):e.push(n)},take:()=>new Promise(n=>{e.length?n(e.shift()):t.push(n)})}}function Ky(e,t,n,r=15e3){return new Promise(i=>{let a=`${location.protocol===`https:`?`wss`:`ws`}://${location.host}/versus`,o,s=``,c=!1,l=0,u=null,d=``,f=Gy(),p=Gy(),m=[],h=[],g=e=>{o.readyState===WebSocket.OPEN&&o.send(JSON.stringify(e))},_=()=>{s||c||(c=!0,clearTimeout(v),o.close(),i(null))},v=window.setTimeout(_,r),y=()=>{c||(c=!0,s=``,o.close(),h.forEach(e=>e()))};function b(e){let t=u;if(u=e,t&&t.turn!==e.turn&&(n===`player`&&e.turn===`player`&&f.push(e.trap?{card:e.trap.card,target:e.trap.target}:null),n===`saboteur`&&e.turn===`saboteur`)){let n=e.hearts.saboteur<t.hearts.saboteur;p.push(e.missed.length>t.missed.length?{success:n,missed:e.missed.at(-1)}:{success:n})}m.forEach(t=>t(e))}let x={get name(){return d},nextCard:()=>f.take(),playRoom:()=>p.take(),sendCard(e){g({type:`card`,card:e?.card??null,target:e?.target??``})},sendResult(e,t){g(t===void 0?{type:`result`,success:e}:{type:`result`,success:e,missed:t})},onLeft(e){h.push(e)},onState(e){m.push(e)},dispose(){c||(c=!0,clearTimeout(v),s&&g({type:`leave`}),o.close())}};function S(e){o=new WebSocket(a),o.onopen=()=>{l=0,o.send(JSON.stringify(e))},o.onmessage=e=>{let t=JSON.parse(e.data);if(t.type===`matched`){let e=!s;s=t.token,d=t.rival,e?(clearTimeout(v),u=t.state,i({rival:x,state:t.state})):b(t.state)}else t.type===`state`?b(t.state):t.type===`left`?y():t.type===`error`&&(s?y():_())},o.onclose=()=>{c||(s?(l||=Date.now(),Date.now()-l>=1e4?y():setTimeout(()=>{c||S({type:`rejoin`,token:s})},Wy)):_())}}S({type:`join`,game:`tangram-turn`,school:e,week:t,role:n})})}var qy=(()=>{let e=new si(new Uint8Array([120,200,255]),3,1,ee);return e.minFilter=e.magFilter=m,e.needsUpdate=!0,e})(),Jy=e=>new lo({color:e,gradientMap:qy}),Yy=`#2a2440`,Xy=(e,t=.06)=>{let n=new Z(e.geometry,new qr({color:Yy,side:1}));return n.scale.setScalar(1+t),e.add(n),e};function Zy(e){let t=new jn,n=e===`hero`?`#f4a35b`:`#8e6bd1`,r=e===`hero`?`#ffe2b8`:`#d9c8f5`,i=(e,n,r,i)=>(e.position.set(n,r,i),t.add(e),e);return i(Xy(new Z(new Ja(.8,32,24),Jy(n))),0,.8,0).scale.set(1,.92,.9),i(new Z(new Ja(.5,24,18),Jy(r)),0,.62,.42).scale.set(1,.9,.5),[-1,1].forEach(t=>{if(i(new Z(new Ja(.12,16,12),Jy(`#1d1a2a`)),t*.26,1.02,.66),i(new Z(new Ja(.04,8,8),new qr({color:`#ffffff`})),t*.23,1.07,.77),i(new Z(new Ja(.09,12,10),new qr({color:`#f58fa0`})),t*.45,.86,.58).scale.set(1,.6,.4),i(Xy(new Z(new Ja(.22,16,12),Jy(n))),t*.38,.12,.2).scale.set(1,.55,1.2),e===`hero`){let e=i(Xy(new Z(new bi(.15,.62,6,14),Jy(n))),t*.32,1.72,-.05);e.rotation.z=-t*.22;let r=new Z(new bi(.07,.44,4,10),Jy(`#f7b6c2`));r.position.set(0,.02,.1),e.add(r)}else{let e=i(Xy(new Z(new Ci(.12,.34,14),Jy(`#f2d36b`))),t*.3,1.62,.05);e.rotation.z=-t*.35;let n=i(Xy(new Z(new Ci(.2,.5,3),Jy(`#6d4fb5`))),t*.86,.95,-.2);n.rotation.z=t*1.9}}),t}function Qy(e,t,n,r){let i=document.createElement(`canvas`);i.className=`dg-arena-canvas`,i.setAttribute(`aria-hidden`,`true`),Object.assign(i.dataset,{foe:t,view:n,hits:`0`,casts:`0`,cheers:`0`}),e.prepend(i);let a;try{a=new Lu({canvas:i,antialias:!0,alpha:!1}),a.setPixelRatio(Math.min(devicePixelRatio,2)),a.outputColorSpace=ze}catch(e){console.error(e)}let o=new Vn;o.background=new Rn(t===`imp`?`#f6d8c4`:`#cfe6f3`),o.fog=new Bn(o.background,12,26),o.add(new Vo(`#fffaf0`,`#7fae6a`,1.5));let s=new is(`#fff3dc`,1.6);s.position.set(-4,8,4),o.add(s);let c=new Z(new xi(18,48),Jy(`#9fcf72`));c.rotation.x=-Math.PI/2,o.add(c);let l=new Z(new xi(2.4,40),Jy(`#f3d58e`));l.rotation.x=-Math.PI/2,l.position.set(0,.01,-6),o.add(l);let u=new Z(new xi(2.2,40),Jy(`#eccf8c`));u.rotation.x=-Math.PI/2,u.position.set(0,.01,1.5),o.add(u),[[-6,-11,1.2],[-3,-13,1.6],[3.5,-12,1.4],[7,-10,1.1],[-8.5,-7,1],[8.5,-6,.9]].forEach(([e,t,n])=>{let r=new Z(new Si(.16*n,.2*n,1*n,8),Jy(`#8a5a3c`));r.position.set(e,.5*n,t);let i=Xy(new Z(new Ci(1.1*n,2.6*n,7),Jy(e<0?`#5f9e57`:`#d98a4a`)),.03);i.position.set(e,2.1*n,t),o.add(r,i)});let d=Zy(t);d.position.set(0,0,-6),o.add(d);let f=new Z(new xi(.9,24),new qr({color:`#000000`,transparent:!0,opacity:.18}));f.rotation.x=-Math.PI/2,f.position.set(0,.02,-6),o.add(f);let p=new $o(42,1,.1,60);n===`shoulder`?(p.position.set(1.4,2.1,4.2),p.lookAt(-.2,1.3,-6)):(p.position.set(0,5.6,4.4),p.lookAt(0,.9,-6));let m=d.children.filter(e=>e instanceof Z).map(e=>e.material).filter(e=>`emissive`in e),h=-1e9,g=-1e9,_=-1e9,v=0,y=new Z(new Ja(.28,18,14),new qr({color:t===`imp`?`#b98cff`:`#ffb347`}));y.visible=!1,o.add(y);let b=e=>{v=0;let t=e/1e3,n=(e-h)/500,i=(e-g)/700,s=(e-_)/600;if(d.position.y=r?0:Math.sin(t*2.2)*.05+(s>=0&&s<1?Math.sin(s*Math.PI)*.7:0),d.rotation.z=n>=0&&n<1?Math.sin(n*Math.PI*5)*.18*(1-n):0,d.rotation.x=i>=0&&i<.4?-.25*Math.sin(i/.4*Math.PI):0,m.forEach(e=>e.emissive.set(n>=0&&n<.6?`#ff3b3b`:`#000000`)),y.visible=i>=.2&&i<1,y.visible){let e=(i-.2)/.8;y.position.lerpVectors(new X(0,1.1,-5.2),p.position.clone().add(new X(0,-.6,-.8)),e),y.scale.setScalar(.6+e*1.6)}a?.render(o,p),r||(v=requestAnimationFrame(b))},x=()=>{v||=requestAnimationFrame(b)},S=()=>{let e=Math.max(1,i.clientWidth),t=Math.max(1,i.clientHeight);a?.setSize(e,t,!1),p.aspect=e/t,p.setViewOffset(e,t,0,.32999999999999996*t,e,t),p.updateProjectionMatrix();let n=new X(0,1,-6).project(p);i.dataset.foeY=((1-n.y)/2).toFixed(2),x()},C=new ResizeObserver(S);C.observe(i),S();let w=e=>{i.dataset[e]=String(Number(i.dataset[e])+1)};return{canvas:i,hit(){h=performance.now(),w(`hits`),x(),r&&setTimeout(()=>x(),600)},cast(){g=performance.now(),w(`casts`),x()},cheer(){_=performance.now(),w(`cheers`),x()},dispose(){cancelAnimationFrame(v),C.disconnect(),o.traverse(e=>{e instanceof Z&&(e.geometry.dispose(),e.material.dispose())}),a?.dispose(),a?.forceContextLoss(),i.remove()}}}var $y=[`large-a`,`large-b`,`medium`,`square`,`parallelogram`,`small-a`,`small-b`],eb=[0,2,4,5,6,7];function tb(e){let t=e.winner===`player`?e.rounds.length:e.room;return $y.slice(0,eb[Math.min(t,eb.length-1)])}function nb(e){let t=tb(e),n=H_(V_.length).map(e=>{let n=!!e.id&&t.includes(e.id),r=e.points.map(e=>e.join(`,`)).join(` `);return n?`<polygon points="${r}" fill="${Ih.find(t=>t.id===e.id).color}" data-got="true"/>`:`<polygon points="${r}" class="collect-empty"/>`}).join(``);return`<svg class="tangram-collect" viewBox="-.15 -.15 4.3 4.3" role="img" aria-label="모은 칠교 조각 ${t.length}개 / 7개" data-count="${t.length}">${n}</svg>`}var rb=3e3,ib=3e3,ab=3e3,ob=(e,t)=>{let n=Math.max(1.4,...e.map(e=>Math.max(Math.abs(e[0]),Math.abs(e[1]))+.1));return`<svg viewBox="${-n} ${-n} ${2*n} ${2*n}" aria-hidden="true"><polygon points="${e.map(e=>e.join(`,`)).join(` `)}" fill="${t}"/></svg>`},sb=e=>e.map(e=>e.join(`,`)).join(` `);function cb(e,t,n,r){let i=n.round,a=new AbortController,{signal:o}=a,s=!1,c,l=0;e.innerHTML=``,t.innerHTML=``,t.hidden=i.kind!==`pick`;let u=()=>{s||(s=!0,r.onSolved())},d=e=>{s||(s=!0,r.onMistake(e))},f=n=>{e.inert=!n,t.inert=!n};if(f(!0),i.kind===`turn`){let t=ug[i.target],o=$_(e,t,{crooked:i.crooked,help:`none`,calm:r.calm,onTurn:()=>h(),onSolved:u});if(n.dark){let e=document.createElement(`div`);e.className=`room-dark`,e.setAttribute(`aria-hidden`,`true`),o.element.append(e),l=window.setTimeout(()=>e.remove(),rb)}let s=t.slots.flatMap(e=>$(e.pieceId,e.pose)),d=s.map(e=>e[0]),p=s.map(e=>e[1]),m=`${Math.min(...d)-.6} ${Math.min(...p)-.6} ${Math.max(...d)-Math.min(...d)+1.2} ${Math.max(...p)-Math.min(...p)+1.2}`;function h(){if(!c)return;let e=o.angles();c.innerHTML=`<svg class="room-mirror room-top-view" viewBox="${m}">${t.slots.map(e=>`<polygon class="room-ghost" points="${sb($(e.pieceId,e.pose))}"/>`).join(``)}${t.slots.map((t,n)=>`<polygon fill="${Ih.find(e=>e.id===t.pieceId).color}" data-turned="${e[n]%360!=0}" points="${sb($(t.pieceId,{...t.pose,rotation:(t.pose.rotation+e[n])%360}))}"/>`).join(``)}</svg>`}return{setEnabled:f,mirror(e){c=e,h()},dispose(){clearTimeout(l),a.abort(),o.dispose()}}}let p=i.kind===`pick`;p&&zh(i.extras??[]);let m=I_(e,[p?{target:i.target,text:``,learn:!0,fixed:ug[i.target].slots.map((e,t)=>t),noTray:!0}:{target:i.target,text:``,learn:!0,fixed:i.fixed,tray:i.tray,spin:0}],e=>{!p&&e.solved&&u()},void 0,{stages:[{target:`room`,text:``}]},void 0,e=>d(e));if(m.element.dataset.room=i.kind,m.setVisible(!0),i.kind===`place`){n.hidden.forEach(e=>m.hideFor(e,Yg+5e3)),n.spun.forEach(e=>m.spin(e,90));let t=i.target.id===`lock`;if(t)for(let e of i.target.slots)i.tray.includes(e.pieceId)&&e.pose.rotation%360&&m.spin(e.pieceId,e.pose.rotation);if(!t){let t=document.createElement(`button`);t.type=`button`,t.className=`room-hint`,t.textContent=`힌트 한 번`,t.addEventListener(`click`,()=>{t.disabled=!0,m.flashHint(ib)},{signal:o}),e.append(t)}}else{i.eaten.forEach(e=>m.suck(e,m.slotPoint(e),1)),n.cover&&(l=window.setTimeout(()=>{let e=document.createElement(`div`);e.className=`room-cover`,e.textContent=`그림이 가려졌어요`,m.element.append(e)},ab)),t.hidden=!1;let e=i.answers.map(e=>({slots:e.slots,buttons:[...e.buttons]}));for(let n of i.buttons){let r=Bh(n),i=document.createElement(`button`);i.type=`button`,i.className=`tangram-chip`,i.dataset.piece=n,i.innerHTML=ob(r.shape,r.color),i.setAttribute(`aria-label`,r.name.replace(/ \d$/,``)),i.addEventListener(`click`,()=>{if(s)return;let t=e=>e.buttons.findIndex(e=>Ng(e)===n),r=e.find(e=>t(e)>=0);r?(r.buttons.splice(t(r),1),e.some(e=>t(e)>=0)||(i.setAttribute(`aria-pressed`,`true`),i.disabled=!0),r.buttons.length||r.slots.forEach(e=>m.restore(e)),e.every(e=>!e.buttons.length)&&u()):d(n)},{signal:o}),t.append(i)}}let h=m.element.querySelector(`svg`),g=()=>{if(!c)return;let e=h.cloneNode(!0);e.removeAttribute(`aria-label`),e.setAttribute(`class`,`room-mirror room-tilt-view`),c.replaceChildren(e)},_=0,v=new MutationObserver(()=>{_||=requestAnimationFrame(()=>{_=0,g()})});return v.observe(h,{subtree:!0,attributes:!0,childList:!0}),{setEnabled:f,mirror(e){c=e,g()},dispose:()=>{a.abort(),clearTimeout(l),v.disconnect(),cancelAnimationFrame(_),m.dispose(),t.innerHTML=``}}}var lb=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z"/></svg>`,ub=e=>`<svg viewBox="-1.4 -1.4 2.8 2.8" aria-hidden="true"><polygon points="${Ih[e].shape.map(e=>e.join(`,`)).join(` `)}" fill="${Ih[e].color}"/></svg>`,db=1500,fb=1200,pb={player:`플레이어`,saboteur:`방해꾼`},mb=e=>`${e}${jm(e,`이`,`가`)}`,hb=e=>Ih.findIndex(t=>t.id===e),gb=(e,t)=>{if(t===``)return`방 전체`;let n=t.split(`,`);return n.every(e=>hb(e)>=0)?n.map(e=>Ih[hb(e)].name).join(`·`):`${n.map(e=>`${Number(e)+1}번`).join(`·`)} ${e===`merge`||e===`bigger`?`구멍`:`자리`}`},_b=e=>{let t=e.rounds[e.room];return t.kind===`pick`?`먹힌 조각을 찾았어요`:t.kind===`turn`?`그림자를 맞췄어요`:t.target.id===`lock`?`자물쇠를 열었어요`:`그림을 완성했어요`};function vb(e,t,n){let{week:r,role:i,rival:a,random:o,calm:c}=t,l=i===`player`?`saboteur`:`player`,u=new AbortController,{signal:d}=u,f=new Set,p=t.initial??a_(r,o),m=!0,h,g=0;a.onState?.(e=>{m&&(p=e)}),e.innerHTML=`
    <main class="kit-play tangram-turn-solo" data-role="${i}" data-calm="${c}">
      <div class="ts-arena"></div>
      <header class="ts-top">
        <button class="ts-exit" type="button" aria-label="대전 나가기">${s(`prev`)}</button>
        <div class="ts-who ts-me"><b>나 · ${pb[i]}</b><span class="ts-hearts" role="img"></span></div>
        <p class="ts-room"></p>
        <div class="ts-who ts-rival"><b>${a.name} · ${pb[l]}</b><span class="ts-hearts" role="img"></span></div>
      </header>
      <div class="ts-time" aria-hidden="true"><span></span></div>
      <div class="ts-sky"><p class="ts-bubble" hidden></p></div>
      <div class="ts-stage">
        <div class="ts-host"></div>
        <div class="ts-view" aria-hidden="true"></div>
      </div>
      <div class="ts-picks" role="group" aria-label="먹힌 조각 고르기" hidden></div>
      <div class="ts-cards" role="group" aria-label="방해 카드" hidden></div>
      <div class="ts-targets" role="group" aria-label="노릴 곳" hidden></div>
      <p class="ts-log" role="status" aria-live="polite"></p>
      <div class="ts-ghost" aria-hidden="true" inert><div class="ts-ghost-host"></div><div></div></div>
      <div class="ts-banner" aria-hidden="true" hidden></div>
      <div class="ts-end" role="dialog" aria-modal="true" aria-labelledby="ts-end-title" hidden><h2 id="ts-end-title"></h2><p></p><div class="ts-end-actions">
        ${t.onAgain?`<button type="button" data-end="again">다시 하기</button>`:``}<button type="button" data-end="exit">나가기</button>
      </div></div>
    </main>`;let _=t=>e.querySelector(t),v=_(`main`),y=_(`.ts-host`),b=_(`.ts-view`),x=_(`.ts-picks`),S=_(`.ts-cards`),C=_(`.ts-targets`),w=_(`.ts-log`),T=_(`.ts-bubble`),E=_(`.ts-banner`),D=_(`.ts-time span`),O=_(`.ts-ghost-host`),k=_(`.ts-ghost > div:last-child`),A=Qy(_(`.ts-arena`),i===`player`?`imp`:`hero`,i===`player`?`shoulder`:`overlook`,c),j=(e,t)=>{let n=window.setTimeout(()=>{f.delete(n),t()},e);return f.add(n),n},M=e=>new Promise(t=>j(e,t)),N=e=>{w.textContent=e},P=(e,t)=>{e.innerHTML=Array.from({length:5},(e,n)=>`<i data-on="${n<t}">${lb}</i>`).join(``),e.setAttribute(`aria-label`,`하트 ${t}개`)},F=()=>{P(_(`.ts-me .ts-hearts`),p.hearts[i]),P(_(`.ts-rival .ts-hearts`),p.hearts[l]),_(`.ts-room`).innerHTML=`<span>방 ${p.room+1} / ${p.rounds.length}</span>${r===1?nb(p):``}`,Object.assign(v.dataset,{turn:p.turn,mine:String(p.turn===i),hearts:String(p.hearts[i]),rivalHearts:String(p.hearts[l])})},I=window.setInterval(()=>{D.style.transform=`scaleX(${g?Math.max(0,g-Date.now())/Yg:0})`},200),L=e=>{g=e?Date.now()+Yg:0},ee=async()=>{F();let e=p.turn===i;E.textContent=e?`내 차례!`:`기다려요`,E.dataset.mine=String(e),E.hidden=!1,await M(db),E.hidden=!0},te=e=>{T.textContent=e,T.hidden=!e},ne=()=>{h?.dispose(),h=void 0,b.replaceChildren()},R=()=>{ne(),h=cb(O,k,h_(p.rounds[p.room],p.trap),{calm:c,onSolved(){},onMistake(){}}),h.setEnabled(!1),h.mirror(b)},z,B,V=()=>new Promise(e=>{let t=t=>{B=void 0,clearTimeout(n),S.hidden=C.hidden=!0,S.replaceChildren(),C.replaceChildren(),e(t)},n=j(Yg,()=>t(u_(p))),r=(e,n)=>{S.querySelectorAll(`button`).forEach(e=>e.setAttribute(`aria-pressed`,String(e===n)));let r=c_(p,e);r.length===1&&r[0]===``?t({card:e,target:``}):(C.replaceChildren(...r.map(n=>{let r=document.createElement(`button`),i=hb(n),a=gb(e,n);return r.type=`button`,r.className=`ts-target`,r.dataset.target=n,r.innerHTML=`${i>=0?ub(i):``}<span>${a}</span>`,r.setAttribute(`aria-label`,`${a}에 ${Qg(e).label}`),r.addEventListener(`click`,()=>t({card:e,target:n}),{signal:d}),r})),C.hidden=!1,N(`${Qg(e).label}: 어디에 걸까요?`),C.querySelector(`button`)?.focus())};S.replaceChildren(...p.hand.map(e=>{let t=Qg(e),n=document.createElement(`button`);return n.type=`button`,n.className=`ts-card`,n.dataset.card=e,n.setAttribute(`aria-pressed`,`false`),n.innerHTML=`<b>${t.label}</b><small>${t.week}주차</small>`,n.setAttribute(`aria-label`,`${t.label}, ${t.week}주차에 배운 것`),n.disabled=!c_(p,e).length,n.addEventListener(`click`,()=>r(e,n),{signal:d}),n})),B=t,S.hidden=!1,N(`카드를 하나 골라 다음 방에 함정을 걸어요.`),u_(p)||(N(`이번 방에 낼 수 있는 카드가 없어요.`),j(db,()=>t(null)))});async function H(){R(),L(!0);let e=await V();if(!m)return;L(!1),p=e?l_(p,e.card,e.target,o):d_(p),a.sendCard(e);let t=e?Qg(e.card).label:``;N(e?`${t}${jm(t,`을`,`를`)} ${gb(e.card,e.target)}에 걸었어요! ${Qg(e.card).text}`:`카드를 넘겼어요.`)}async function re(){R(),te(`푸는 중…`),L(!0),N(`${mb(a.name)} 방을 풀고 있어요.`);let e=await a.playRoom(p);if(!m)return;te(``),L(!1);let t=_b(p);p=f_(p,e.success,e.missed),e.success?(A.cheer(),N(`${mb(a.name)} ${t}! 내 하트 하나가 줄었어요.`)):(A.hit(),N(e.missed?`${mb(a.name)} 맞지 않는 조각을 골랐어요! ${a.name} 하트가 하나 줄었어요.`:`${mb(a.name)} 시간이 모자랐어요! ${a.name} 하트가 하나 줄었어요.`))}let U=()=>{ne(),h=cb(y,x,h_(p.rounds[p.room],null),{calm:c,onSolved(){},onMistake(){}}),h.setEnabled(!1)};async function ie(){U(),te(`고르는 중…`),L(!0),N(`${mb(a.name)} 함정을 고르고 있어요.`);let e=await a.nextCard(p);if(!m)return;te(``),L(!1);let t=e?l_(p,e.card,e.target,o):p;p=t.turn===`player`?t:d_(p),p.trap?(A.cast(),N(`${mb(a.name)} ${Qg(p.trap.card).label} 카드를 냈어요! ${Qg(p.trap.card).text}`)):N(`${mb(a.name)} 카드를 넘겼어요. 함정이 없어요!`)}async function ae(){L(!0);let e=await new Promise(e=>{let t=j(Yg,()=>e({success:!1})),n=n=>{z=void 0,clearTimeout(t),h?.setEnabled(!1),e(n)};z=n,ne(),h=cb(y,x,h_(p.rounds[p.room],p.trap),{calm:c,onSolved:()=>n({success:!0}),onMistake:e=>n({success:!1,missed:e})}),h.setEnabled(!0)});if(!m)return;L(!1),h?.setEnabled(!1);let t=p.trap?Qg(p.trap.card).lesson:``,n=_b(p);p=f_(p,e.success,e.missed),a.sendResult(e.success,e.missed),e.success?(A.hit(),N(`${n}! ${a.name} 하트가 하나 줄었어요. ${t}`.trim())):(A.cheer(),N(e.missed?`앗, 맞지 않는 조각이에요. 하트 하나를 잃었어요. 다음에 이 방을 다시 해요.`:`시간이 다 됐어요. 하트 하나를 잃었어요. 다음에 이 방을 다시 해요.`)),F(),await M(fb)}let oe=(e,t)=>{m=!1,L(!1),te(``),ne(),S.hidden=C.hidden=!0,E.hidden=!0;let n=_(`.ts-end`);n.hidden=!1,n.querySelector(`h2`).textContent=e,n.querySelector(`p`).textContent=t,n.querySelector(`button`).focus()};async function W(){for(;m&&!p.winner;){if(await ee(),!m||(p.turn===`saboteur`?await(i===`saboteur`?H():ie()):await(i===`player`?ae():re()),!m))return;F()}m&&p.winner&&(v.dataset.winner=p.winner,await M(fb),m&&se())}function se(){if(!m||!p.winner)return;let e=p.winner===i;v.dataset.winner=p.winner;let n=r===1?p.winner===`player`?` 칠교 일곱 조각을 다 모아 정사각형을 완성했어요!`:` 모은 칠교 조각은 ${tb(p).length}개예요.`:``;if(oe(e?`이겼어요!`:`${mb(a.name)} 이겼어요`,`내 하트 ${p.hearts[i]}개, ${a.name} 하트 ${p.hearts[l]}개가 남았어요.${n}`),e){let e=_(`.ts-end`);e.querySelector(`.ts-end-actions`).before(Pm(e,r,``,c))}t.onEnd?.(e)}a.onLeft(()=>{m&&(v.dataset.left=`true`,oe(`상대가 나갔어요`,`다음에 다시 겨뤄요.`))}),_(`.ts-end`).addEventListener(`click`,e=>{let r=e.target.closest(`[data-end]`)?.dataset.end;r===`again`?t.onAgain?.():r===`exit`&&n()},{signal:d}),_(`.ts-exit`).addEventListener(`click`,()=>n(),{signal:d});let ce=()=>m&&!p.winner&&p.turn===i&&v.dataset.mine===`true`,le=e=>{p={...p,winner:e,hearts:{...p.hearts,[e===`player`?`saboteur`:`player`]:0}},L(!1),se()},ue=Nm(e,`${r}주차 대결 · ${pb[i]}`,[...i===`player`?[{group:`내 차례`,label:`방 깨기`,run:()=>z?.({success:!0}),enabled:()=>ce()&&!!z},{group:`내 차례`,label:`실수하기`,run:()=>z?.({success:!1,missed:``}),enabled:()=>ce()&&!!z}]:Xg.filter(e=>p.rounds.some((t,n)=>c_({...p,room:n},e.id).length>0)).map(e=>({group:`내 카드`,label:e.label,enabled:()=>ce()&&!!B&&c_(p,e.id).length>0,run:()=>{p={...p,hand:[e.id,...p.hand.filter(t=>t!==e.id)].slice(0,3)},B?.({card:e.id,target:c_(p,e.id)[0]})}})),{group:`바로 가기`,label:`보상 보기(내가 이김)`,run:()=>le(i),enabled:()=>m&&!p.winner},{group:`바로 가기`,label:`진 화면`,run:()=>le(l),enabled:()=>m&&!p.winner}]);return F(),W(),()=>{ue(),m=!1,u.abort(),clearInterval(I),f.forEach(e=>clearTimeout(e)),f.clear(),ne(),A.dispose(),a.dispose()}}var yb=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z"/></svg>`,bb=1500;function xb(e,t,n){let r=n.split(`,`).map(e=>Ih.find(t=>t.id===e)?.name);return n&&r.every(Boolean)?r.join(`·`):`${n.split(`,`).map(e=>`${Number(e)+1}번`).join(`·`)} ${t===`merge`||t===`bigger`?`구멍`:`자리`}`}function Sb(e,t,n){let r=()=>{},{week:i,random:a,calm:o}=t,c=t.left;function l(){r();let t=a_(i,a),u=new AbortController,{signal:d}=u;e.innerHTML=`
      <main class="kit-play tsp" data-left="${c}" data-calm="${o}">
        <header class="tsp-top">
          <button class="tsp-exit" type="button" aria-label="대전 나가기">${s(`prev`)}</button>
          <p class="tsp-title">칠교 던전 · ${i}주차</p>
          <p class="tsp-room"></p>
        </header>
        <div class="tsp-halves">
          <section class="tsp-side tsp-player" aria-label="플레이어">
            <div class="tsp-arena"></div>
            <div class="tsp-head"><h2>플레이어</h2><span class="tsp-hearts" role="img"></span></div>
            <div class="tsp-sky"></div>
            <div class="tsp-time" aria-hidden="true"><span></span></div>
            <p class="tsp-task"></p>
            <div class="tsp-host"></div>
            <div class="tsp-picks" role="group" aria-label="먹힌 조각 고르기" hidden></div>
            <p class="tsp-note" role="status"></p>
          </section>
          <section class="tsp-side tsp-saboteur" aria-label="방해꾼">
            <div class="tsp-arena"></div>
            <div class="tsp-head"><h2>방해꾼</h2><span class="tsp-hearts" role="img"></span></div>
            <div class="tsp-sky"></div>
            <div class="tsp-time" aria-hidden="true"><span></span></div>
            <div class="tsp-view" aria-hidden="true"></div>
            <div class="tsp-cards" role="group" aria-label="방해 카드"></div>
            <div class="tsp-targets" role="group" aria-label="노릴 곳" hidden></div>
            <p class="tsp-note" role="status"></p>
          </section>
        </div>
        <p class="tsp-banner" role="status" hidden></p>
        <div class="tsp-end" hidden><h2></h2><p></p><div class="tsp-end-actions">
          <button type="button" data-end="swap">역할 바꿔 다시</button><button type="button" data-end="again">다시 하기</button><button type="button" data-end="exit">나가기</button>
        </div></div>
      </main>`;let f=t=>e.querySelector(t),p=f(`main`),m={player:f(`.tsp-player`),saboteur:f(`.tsp-saboteur`)},h=f(`.tsp-host`),g=f(`.tsp-picks`),_=f(`.tsp-view`),v=f(`.tsp-cards`),y=f(`.tsp-targets`),b=f(`.tsp-room`),x=f(`.tsp-task`),S=f(`.tsp-banner`),C={player:f(`.tsp-player .tsp-note`),saboteur:f(`.tsp-saboteur .tsp-note`)},w={player:f(`.tsp-player .tsp-time span`),saboteur:f(`.tsp-saboteur .tsp-time span`)},T=Qy(f(`.tsp-player .tsp-arena`),`imp`,`shoulder`,o),E=Qy(f(`.tsp-saboteur .tsp-arena`),`hero`,`overlook`,o),D,O=0,k=0,A=0,j,M=new Set,N=(e,t)=>{let n=window.setTimeout(()=>{M.delete(n),t()},e);M.add(n)},P=e=>{let n=m[e].querySelector(`.tsp-hearts`),r=t.hearts[e];n.innerHTML=Array.from({length:5},(e,t)=>`<i data-on="${t<r}">${yb}</i>`).join(``),n.setAttribute(`aria-label`,`하트 ${r}개`)},F=()=>{P(`player`),P(`saboteur`);let e=t.rounds[t.room];b.innerHTML=`<span>방 ${t.room+1} / ${t.rounds.length}</span>${i===1?nb(t):``}`,x.textContent=e.text,p.dataset.room=String(t.room),p.dataset.turn=t.turn},I=e=>{for(let t of[`player`,`saboteur`])m[t].inert=t!==e,m[t].dataset.active=String(t===e)},L=e=>{S.textContent=e,S.hidden=!1,clearTimeout(A),A=window.setTimeout(()=>{S.hidden=!0},bb)},ee=(e,t)=>{let n=++k;O=performance.now()+Yg,w[e===`player`?`saboteur`:`player`].style.transform=`scaleX(0)`;let r=()=>{if(n!==k)return;let i=Math.max(0,O-performance.now());w[e].style.transform=`scaleX(${i/Yg})`,i?N(250,r):(k++,t())};return r(),n},te=(e,n)=>(D?.dispose(),D=cb(h,g,h_(t.rounds[t.room],e?t.trap:null),{calm:o,...n}),D.mirror(_),D);function ne(){F(),I(`saboteur`),L(`방해꾼 차례!`),te(!1,{onSolved(){},onMistake(){}}).setEnabled(!1),y.hidden=!0,y.replaceChildren();let e=t.hand.map(e=>c_(t,e).length>0);v.replaceChildren(...t.hand.map((t,n)=>{let r=Qg(t),i=document.createElement(`button`);return i.type=`button`,i.className=`tsp-card`,i.dataset.card=t,i.innerHTML=`<b>${r.label}</b><small>${r.week}주차</small>`,i.setAttribute(`aria-label`,`${r.label}, ${r.week}주차에 배운 것`),i.setAttribute(`aria-pressed`,`false`),i.disabled=!e[n],i.addEventListener(`click`,()=>R(t,i),{signal:d}),i})),e.some(Boolean)?(C.saboteur.textContent=`방해 카드를 골라요.`,ee(`saboteur`,()=>{let e=u_(t);e?z(e.card,e.target):(t=d_(t),B())})):(C.saboteur.textContent=`낼 카드가 없어요. 이번에는 넘겨요.`,t=d_(t),N(o?0:bb,B))}function R(e,n){if(t.turn!==`saboteur`||t.winner)return;let r=c_(t,e);r.length===1&&r[0]===``?z(e,``):(v.querySelectorAll(`button`).forEach(e=>e.setAttribute(`aria-pressed`,String(e===n))),y.replaceChildren(...r.map(n=>{let r=document.createElement(`button`),i=xb(t,e,n);return r.type=`button`,r.className=`tsp-target`,r.textContent=i,r.dataset.target=n,r.setAttribute(`aria-label`,`${i} 노리기`),r.addEventListener(`click`,()=>z(e,n),{signal:d}),r})),y.hidden=!1,C.saboteur.textContent=`${Qg(e).label}: 어디를 노릴까요?`,y.querySelector(`button`)?.focus())}function z(e,n){let r=l_(t,e,n,a);r!==t&&(t=r,k++,T.cast(),p.dataset.card=e,C.saboteur.textContent=`${Qg(e).label}!`,B())}function B(){F(),I(`player`),L(`플레이어 차례!`),v.querySelectorAll(`button`).forEach(e=>{e.disabled=!0}),y.hidden=!0,C.player.textContent=t.trap?`방해꾼: ${Qg(t.trap.card).text}`:`함정이 없어요. 방을 깨요!`;let e=t.trap;te(!0,j={onSolved(){t.turn===`player`&&(k++,t=f_(t,!0),T.hit(),E.cheer(),p.dataset.cleared=String(Number(p.dataset.cleared??0)+1),C.player.textContent=e?`방을 깼어요! ${Qg(e.card).lesson}`:`방을 깼어요!`,C.saboteur.textContent=`방을 뚫렸어요! 하트 하나를 잃었어요.`,H())},onMistake:e=>V(e,`그 조각은 아니에요! 하트 하나를 잃고 차례가 끝나요.`)}).setEnabled(!0),ee(`player`,()=>V(``,`시간이 다 됐어요! 하트 하나를 잃고 차례가 끝나요.`))}function V(e,n){t.turn===`player`&&(k++,t=f_(t,!1,e||void 0),E.hit(),T.cheer(),C.player.textContent=n,C.saboteur.textContent=`방어 성공! 같은 방이 다시 나와요.`,H())}function H(){P(`player`),P(`saboteur`),I(null),N(o?0:1200,()=>{t.winner?re(t.winner):ne()})}function re(e){D?.dispose(),D=void 0,F(),I(null),S.hidden=!0;let n=f(`.tsp-end`);n.hidden=!1,p.dataset.winner=e,n.querySelector(`h2`).textContent=e===`player`?`던전 클리어! 플레이어가 이겼어요`:`플레이어 하트가 다 떨어졌어요! 방해꾼이 이겼어요`;let r=i===1?e===`player`?` 칠교 일곱 조각을 다 모아 정사각형을 완성했어요!`:` 모은 칠교 조각은 ${tb(t).length}개예요.`:``;n.querySelector(`p`).textContent=(e===`player`?`방을 다 깼어요. 플레이어 하트 ${t.hearts.player}개가 남았어요.`:`방 ${t.room+1}에서 멈췄어요. 방해꾼 하트 ${t.hearts.saboteur}개가 남았어요.`)+r,n.querySelector(`.reward-piece`)?.remove(),n.querySelector(`.tsp-end-actions`).before(Pm(n,i,e===`player`?`플레이어가`:`방해꾼이`,o)),n.querySelector(`[data-end="swap"]`).focus()}f(`.tsp-end`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-end]`)?.dataset.end;t===`swap`?(c=c===`player`?`saboteur`:`player`,l()):t===`again`?l():t===`exit`&&n()},{signal:d}),f(`.tsp-exit`).addEventListener(`click`,n,{signal:d});let U=()=>t.rounds.length-1,ie=e=>{t={...t,hand:[e,...t.hand.filter(t=>t!==e)].slice(0,3)},z(e,c_(t,e)[0])},ae=Xg.filter(e=>c_(t,e.id).length>0||t.rounds.some((n,r)=>c_({...t,room:r},e.id).length>0)),oe=Nm(e,`${i}주차 대결`,[...ae.map(e=>({group:`방해꾼`,label:e.label,run:()=>ie(e.id),enabled:()=>t.turn===`saboteur`&&!t.winner&&c_(t,e.id).length>0})),{group:`플레이어`,label:`방 깨기`,run:()=>j?.onSolved(),enabled:()=>t.turn===`player`&&!t.winner},{group:`플레이어`,label:`실수하기`,run:()=>j?.onMistake(``),enabled:()=>t.turn===`player`&&!t.winner},{group:`바로 가기`,label:`마지막 방으로`,run:()=>{k++,t={...t,room:U(),turn:`saboteur`,trap:null},ne()},enabled:()=>!t.winner&&t.room<U()},{group:`바로 가기`,label:`보상 보기(플레이어 승리)`,run:()=>{k++,t=f_({...t,room:U(),turn:`player`,trap:null,hearts:{...t.hearts,saboteur:1}},!0),T.hit(),E.cheer(),C.player.textContent=`방을 깼어요!`,H()},enabled:()=>!t.winner},{group:`바로 가기`,label:`방해꾼 승리`,run:()=>{t={...t,turn:`player`,hearts:{...t.hearts,player:1}},V(``,`그 조각은 아니에요! 하트 하나를 잃고 차례가 끝나요.`)},enabled:()=>!t.winner}]);r=()=>{oe(),u.abort(),k++,clearTimeout(A),M.forEach(e=>clearTimeout(e)),M.clear(),D?.dispose(),D=void 0,T.dispose(),E.dispose()},ne()}return l(),()=>{r()}}var Cb=`tangram-turn-school`,wb=15e3;function Tb(e,t,n){let i=Tp(),a=()=>{},o=`solo`,c=t.only??1,l=`player`,u=`player`,d=e=>{a(),a=e};function f(){d(()=>{});let i=r.filter(e=>!t.only||e===t.only),a=(e,t,n,r)=>`<div class="pick" role="group" aria-label="${e}">${n.map(([e,n])=>`<button type="button" data-${t}="${e}" aria-pressed="${e===r}">${n}</button>`).join(``)}</div>`;e.innerHTML=`
      <main class="shelf kits versus-menu tangram-duel-menu">
        <button class="versus-back" type="button" aria-label="교구 목록">${s(`prev`)}</button>
        <h1>칠교 던전 대결</h1>
        <p class="lead">방해꾼이 함정을 놓으면 플레이어가 방을 풀어요. 하트 5개를 먼저 지키는 쪽이 이겨요!</p>
        ${a(`방식`,`mode`,[[`solo`,`혼자서 플레이`],[`split`,`같이 플레이`]],o)}
        ${a(`주차`,`week`,i.map(e=>[String(e),`${e}주차`]),String(c))}
        <div class="duel-solo">${a(`내 역할`,`role`,[[`player`,`플레이어`],[`saboteur`,`방해꾼`]],l)}
          <label class="school">원 코드(친구와 하려면) <input type="text" maxlength="20" autocomplete="off" spellcheck="false" pattern="[0-9A-Za-z가-힣\\-]{1,20}"></label></div>
        <div class="duel-split">${a(`왼쪽 화면`,`left`,[[`player`,`플레이어`],[`saboteur`,`방해꾼`]],u)}</div>
        <button class="go" type="button">시작</button>
      </main>`;let f=e.querySelector(`main`),h=f.querySelector(`.school input`);h.value=localStorage.getItem(Cb)??``;let g=()=>{f.querySelector(`.duel-solo`).hidden=o!==`solo`,f.querySelector(`.duel-split`).hidden=o!==`split`};g(),f.querySelector(`.versus-back`).addEventListener(`click`,n),f.addEventListener(`click`,e=>{let t=e.target.closest(`[data-mode], [data-week], [data-role], [data-left]`);if(!t)return;let{mode:n,week:r,role:i,left:a}=t.dataset;n?o=n:r?c=Number(r):i?l=i:a&&(u=a);let s=n?`mode`:r?`week`:i?`role`:`left`;f.querySelectorAll(`[data-${s}]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e===t))),g()}),f.querySelector(`.go`).addEventListener(`click`,()=>{if(o===`split`){p();return}let e=h.value.trim();e&&!h.checkValidity()?h.focus():(localStorage.setItem(Cb,e),m(e))})}function p(){d(Sb(e,{week:c,left:u,random:t.random,calm:i},f))}async function m(n){let r=!1;d(()=>{r=!0}),e.innerHTML=`<main class="shelf kits versus-menu versus-notice tangram-duel-wait"><h1 aria-live="polite">${n?`같이 할 친구를 찾고 있어요`:`상대를 불러오고 있어요`}</h1><button class="go" type="button">그만하기</button></main>`,e.querySelector(`.go`).addEventListener(`click`,()=>{r=!0,f()});let a=n?await Ky(n,c,l,wb):null;if(r){a?.rival.dispose();return}let o=T_(),s=a?.rival??D_(c,o,t.random,t.aiSpeed??1);d(vb(e,{week:c,role:l,rival:s,random:t.random,calm:i,initial:a?.state,onAgain:()=>void m(n),onEnd:e=>{a||E_(o,e)}},f))}return f(),()=>a()}var Eb=e=>({5:e,6:e,7:e}),Db=[0,1,2,5,6,3,4],Ob={5:!0,6:!1,7:!1},kb=[{kind:`lock`,text:`뚜껑 구멍과 같은 모양 조각을 넣어 상자를 열어요.`,holes:Eb([{pieceId:`small-a`,rotation:0}]),reveals:[`small-b`]},{kind:`lock`,text:`작은 세모 두 개를 붙여 구멍을 채워요.`,reveals:[`medium`,`square`],holes:Eb([{parts:[{pieceId:`small-a`,points:[[0,0],[1,0],[1,1]]},{pieceId:`small-b`,points:[[1,0],[2,0],[1,1]]}]}])},{kind:`lock`,text:`조각 세 개로 큰 세모 구멍을 채워요.`,reveals:[`large-a`,`large-b`,`parallelogram`],holes:Eb([{parts:[{pieceId:`medium`,points:[[0,0],[2,0],[1,1]]},{pieceId:`small-a`,points:[[0,0],[1,1],[0,1]]},{pieceId:`small-b`,points:[[0,1],[1,1],[0,2]]}]}])},{kind:`lock`,text:`구멍이 두 개예요. 여러 조각을 맞춰 큰 네모와 평행사변형을 채워요.`,reveals:[],holes:Eb([{parts:[{pieceId:`large-a`,points:[[0,0],[2,0],[0,2]]},{pieceId:`large-b`,points:[[2,0],[2,2],[0,2]]}]},{pieceId:`parallelogram`,rotation:0}])},{kind:`eaten`,text:`배고픈 친구가 물고기를 먹었어요! 무엇을 먹었는지 골라요.`,target:`fish`,order:[5,3,6],eaten:{5:1,6:2,7:2},show:Eb(!0)},{kind:`eaten`,text:`거북이도 먹었어요. 빈 곳을 보고 먹은 조각을 골라요.`,target:`turtle`,order:[2,4,5],eaten:{5:1,6:2,7:3},show:Eb(!0)},{kind:`eaten`,text:`친구가 토끼를 먹었어요. 어디가 비었을까요?`,target:`rabbit`,order:[6,3,2],eaten:{5:2,6:2,7:3},show:{5:!0,6:!1,7:!1}},{kind:`eaten`,text:`원숭이도 먹었어요. 먹은 조각을 모두 골라요.`,target:`monkey-learn`,order:[5,4,6],eaten:{5:2,6:3,7:3},show:{5:!0,6:!1,7:!1}},{kind:`crooked`,text:`조각을 눌러 돌려 봐요. 그림자에 꼭 맞을 때까지!`,target:`rabbit`,crooked:Eb([{slot:3,turn:90}])},{kind:`crooked`,text:`삐뚤어진 조각을 찾아 돌려요.`,target:`turtle`,crooked:{5:[{slot:2,turn:180}],6:[{slot:2,turn:90}],7:[{slot:2,turn:45}]}},{kind:`crooked`,text:`삐뚤어진 조각이 여러 개예요. 모두 바로잡아요.`,target:`fish`,crooked:{5:[{slot:0,turn:180},{slot:4,turn:180}],6:[{slot:0,turn:90},{slot:4,turn:90}],7:[{slot:0,turn:45},{slot:3,turn:45},{slot:4,turn:45}]}},{kind:`turnSame`,text:`돌려도 그림자가 똑같아 보이는 조각을 모두 골라요.`},{kind:`blueprint`,text:`청사진의 점과 점을 이어 물고기 조각 사이에 선을 그어요. 다 둘러싸인 조각이 올라와요.`,target:`fish`,order:Db,given:{5:3,6:2,7:0}},{kind:`moving`,text:`배를 완성하면 물에 떠요.`,target:`boat`,motion:`float`,hint:Ob},{kind:`moving`,text:`새를 완성하면 날아가요.`,target:`bird`,motion:`fly`,hint:Ob},{kind:`moving`,text:`그림자 카드와 같은 다리를 만들어요.`,target:`bridge-learn`,motion:`card`,hint:Ob}],Ab=document.querySelector(`#app`),jb=new Set,Mb=new Set,Nb;function Pb(){Nb?.(),Nb=void 0,Ab.innerHTML=`<main class="shelf kits"><h1>플라토 교구 테스트</h1></main>`;for(let e of t.filter(e=>e.no===3||e.no===5)){let t=document.createElement(`section`),n=document.createElement(`h2`);n.textContent=e.name,t.append(n);for(let n of r){let r=document.createElement(`button`);r.className=`btn big`,r.textContent=n+`주차`,r.onclick=()=>Fb(e,n,`lab`),t.append(r)}Ab.querySelector(`main`).append(t)}}function Fb(e,t,r){Nb?.(),Nb=void 0;let i=e.no===3;l(r===`learn`?t:0);let o=e=>{Ab.textContent=e},s;if(r===`versus`)s=(i?k_:Tb)(Ab,{only:t,random:Math.random},Pb);else if(r===`lab`)s=i?Dp(Ab,e,Pb,o,t):Qv(Ab,e,Pb,t);else{let n=a(t,i?j_.length:kb.length);s=i?xm(Ab,e,j_,n,jb,Pb,o):Uy(Ab,e,Tg(kb),n,Mb,Pb)}let c=Ab.querySelector(`main`),u=c&&r!==`versus`&&s?$u(c):void 0,d=n(Ab,{kit:e,week:t,active:r,versus:!0,select:n=>Fb(e,t,n)});Nb=()=>{d.remove(),u?.(),s?.()}}Pb();