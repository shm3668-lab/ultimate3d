(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=e(i);fetch(i.href,a)}})();class hm{constructor(){this.prefix="ultimate3d:"}get(t,e){try{const n=localStorage.getItem(this.prefix+t);return n===null?e:JSON.parse(n)}catch{return e}}set(t,e){try{localStorage.setItem(this.prefix+t,JSON.stringify(e))}catch{}}}const De=new hm,um={hey:{dur:.3,pitch:[1.3,1.6,1.15],f:[[540,330],[1850,2250],[2550,2900]],glide:.75,breath:.05,rough:.05,cut:!1,peak:.3},ya:{dur:.26,pitch:[1.35,1.65,1.2],f:[[310,800],[2200,1250],[2800,2500]],glide:.3,breath:0,rough:.05,cut:!1,peak:.3},up:{dur:.15,pitch:[1.55,1.7,1.5],f:[[660,380],[1200,820],[2500,2300]],glide:1,breath:0,rough:.04,cut:!0,peak:.34},effort:{dur:.17,pitch:[1.05,1.15,.8],f:[[560,480],[1100,1e3],[2400,2300]],glide:1,breath:.03,rough:.22,cut:!1,peak:.2},pain:{dur:.14,pitch:[1.45,1.5,.95],f:[[400,320],[1400,1150],[2500,2300]],glide:.8,breath:0,rough:.14,cut:!0,peak:.26}},Hn=s=>s<0?0:s>1?1:s,qt=(s,t)=>s+Math.random()*(t-s),dm={cheer:.45,groan:.45,applause:.45,whistle:.35,catch:.05,throw:.08,block:.08,thud:.35,call:.25};class fm{constructor(){this.ctx=null,this.failed=!1,this.master=null,this.crowd=null,this.field=null,this.wet=null,this.amb=null,this.excite=null,this.white=null,this.pink=null,this.clapsDense=null,this.clapsSparse=null,this.ambIntensity=.3,this.ambLevel=1,this.ambApplied="",this.nextPocket=0,this.last={};const t=De.get("volume",.7);if(this.volume=typeof t=="number"&&isFinite(t)?Hn(t):.7,this.muted=De.get("muted",!1)===!0,typeof window>"u")return;const e=()=>{var n;this.unlock(),(this.failed||((n=this.ctx)==null?void 0:n.state)==="running")&&(window.removeEventListener("keydown",e,!0),window.removeEventListener("pointerdown",e,!0),window.removeEventListener("touchstart",e,!0))};window.addEventListener("keydown",e,!0),window.addEventListener("pointerdown",e,!0),window.addEventListener("touchstart",e,!0),document.addEventListener("visibilitychange",()=>{const n=this.ctx;if(n)try{document.hidden?n.suspend():n.resume()}catch{}})}unlock(){if(!this.failed)try{this.ctx||this.build();const t=this.ctx;t&&t.state==="suspended"&&t.resume()}catch{this.failed=!0,this.ctx=null}}get ready(){return this.ctx!==null&&this.ctx.state==="running"}getVolume(){return this.volume}setVolume(t){this.volume=Hn(isFinite(t)?t:.7),De.set("volume",this.volume),this.applyVolume()}isMuted(){return this.muted}setMuted(t){this.muted=t,De.set("muted",t),this.applyVolume()}setAmbience(t,e=.3,n=1){this.ambIntensity=Hn(e),this.ambLevel=Hn(n);const i=this.ctx;if(!i||!this.amb||!this.excite||!this.crowd||i.state!=="running")return;const a=this.ambIntensity,r=`${t?1:0}|${a.toFixed(2)}|${this.ambLevel.toFixed(2)}`,o=i.currentTime;r!==this.ambApplied&&(this.ambApplied=r,this.amb.gain.setTargetAtTime(t?.34+.5*a:0,o,t?.6:.2),this.excite.gain.setTargetAtTime(a*a*.9,o,.7),this.crowd.gain.setTargetAtTime(this.ambLevel,o,.3)),t&&o>this.nextPocket&&(this.nextPocket=o+qt(2.5,8)/(.6+a),this.pocket(o,a))}whistle(t="start"){const e=this.gate("whistle");if(e<0)return;const n=t==="goal"?[[0,.2],[.32,.75]]:t==="end"?[[0,.32],[.5,.32],[1,1.15]]:t==="foul"?[[0,.16],[.26,.2]]:[[0,.42]];for(const[i,a]of n)this.blast(e+.02+i,a)}cheer(t=1){const e=this.gate("cheer"),n=this.crowd;if(e<0||!n)return;const i=Hn(t),a=.3+1.3*i,r=1.3+3*i,o=.22+.5*i;if([[!0,520,.7,1],[!0,880,.8,.9],[!1,1450,.8,.5],[!1,2500,.7,.22+.2*i]].forEach(([c,h,f,d],u)=>{this.band(n,e+qt(0,.06),{pink:c,freq:h*qt(.94,1.06),q:f,riseMul:1.2,endMul:.9,attack:qt(.1,.3),hold:a,decay:r*qt(.85,1.15),peak:o*d,pan:(u%2===0?-1:1)*qt(.2,.7),rate:qt(.8,1.25)})}),i>.4&&this.band(n,e,{type:"highpass",freq:4200,q:.5,attack:.25,hold:a,decay:r*.7,peak:.05*i,rate:1.1}),this.voices(n,e,{n:Math.round(5+5*i),lo:210,hi:500,glide:1.16,f1:[700,780],f2:[1150,1300],attack:.16,hold:a*.8,decay:r*.6,peak:.035+.075*i}),i>.55){this.claps(n,e+.5,i*.75);const c=2+Math.floor(Math.random()*3);for(let h=0;h<c;h++)this.fanWhistle(n,e+qt(.3,2.2))}}groan(t=.7){const e=this.gate("groan"),n=this.crowd;if(e<0||!n)return;const i=Hn(t),a=.9+.9*i;this.voices(n,e,{n:Math.round(6+4*i),lo:135,hi:310,glide:.68,f1:[600,430],f2:[1e3,760],attack:.1,hold:.16,decay:a,peak:.07+.11*i}),this.band(n,e,{pink:!0,freq:440,q:.9,riseMul:1.05,endMul:.66,attack:.12,hold:.15,decay:a,peak:.24+.3*i,pan:-.4,rate:.85}),this.band(n,e+.03,{pink:!0,freq:780,q:.9,riseMul:1.05,endMul:.62,attack:.14,hold:.12,decay:a*.9,peak:.16+.22*i,pan:.4,rate:1.1}),this.band(n,e,{freq:1500,q:.8,endMul:.6,attack:.1,hold:.05,decay:a*.5,peak:.04+.05*i,rate:.9})}applause(t=.5){const e=this.gate("applause"),n=this.crowd;e<0||!n||this.claps(n,e,Hn(t))}catchDisc(t=0){const e=this.gate("catch"),n=this.field;e<0||!n||(this.band(n,e,{freq:1900,q:.9,attack:.002,hold:.008,decay:.07,peak:.5,pan:t}),this.band(n,e,{freq:760,q:5,attack:.002,hold:.004,decay:.09,peak:.35,pan:t}),this.thump(n,e,190,95,.07,.3,t))}throwDisc(t=.6,e=0){const n=this.gate("throw"),i=this.field;if(n<0||!i)return;const a=Hn(t);this.band(i,n,{freq:2600,q:1.2,attack:.001,hold:.003,decay:.03,peak:.12+.12*a,pan:e}),this.band(i,n,{freq:520+300*a,q:1.4,riseMul:2.3+a,endMul:.7,attack:.05+.03*a,hold:.02,decay:.16+.14*a,peak:.14+.3*a,pan:e,rate:1.2})}block(t=0){const e=this.gate("block"),n=this.field;e<0||!n||(this.band(n,e,{freq:1400,q:.8,attack:.001,hold:.01,decay:.09,peak:.75,pan:t}),this.band(n,e,{freq:640,q:9,attack:.002,hold:.01,decay:.2,peak:.6,pan:t}),this.band(n,e,{freq:1180,q:12,attack:.002,hold:.005,decay:.14,peak:.3,pan:t}),this.thump(n,e,150,70,.1,.5,t))}thud(t=0){const e=this.gate("thud"),n=this.field;e<0||!n||(this.thump(n,e,95,42,.2,.7,t),this.band(n,e,{pink:!0,type:"lowpass",freq:420,q:.6,attack:.004,hold:.02,decay:.16,peak:.5,pan:t}),this.band(n,e+.05,{freq:2200,q:.6,endMul:.6,attack:.04,hold:.05,decay:.3,peak:.06,pan:t}))}call(t,e=.5,n=0){const i=this.gate("call"),a=this.ctx,r=this.field,o=um[t];if(i<0||!a||!r||!o)return;const l=Hn(e),c=110+80*l,h=.94+.14*(l*7.31%1),f=o.dur*qt(.9,1.15),d=i+o.breath+f,u=a.createGain(),m=o.peak*qt(.85,1.1),p=u.gain;p.setValueAtTime(0,i),o.breath>0&&p.linearRampToValueAtTime(m*.35,i+o.breath),p.linearRampToValueAtTime(m,i+o.breath+.025),o.cut?(p.setValueAtTime(m*.9,d-.012),p.linearRampToValueAtTime(0,d)):(p.setValueAtTime(m,i+o.breath+f*.45),p.setTargetAtTime(0,i+o.breath+f*.45,f*.16)),u.connect(this.panTo(r,n));const v=d+(o.cut?.02:.25),g=a.createGain(),M=[2.6,1.6,.7],y=[6,8,9];o.f.forEach(([C,S],x)=>{const R=a.createBiquadFilter();R.type="bandpass",R.Q.value=y[x],R.frequency.setValueAtTime(C*h,i),R.frequency.setValueAtTime(C*h,i+o.breath),R.frequency.linearRampToValueAtTime(S*h,i+o.breath+f*o.glide);const F=a.createGain();F.gain.value=M[x],g.connect(R),R.connect(F),F.connect(u)});const _=a.createOscillator();_.type="sawtooth";const L=20,E=new Float32Array(L);for(let C=0;C<L;C++){const S=C/(L-1),x=S<.3?o.pitch[0]+(o.pitch[1]-o.pitch[0])*(S/.3):o.pitch[1]+(o.pitch[2]-o.pitch[1])*((S-.3)/.7);E[C]=c*x*qt(.985,1.015)}_.frequency.setValueCurveAtTime(E,i+o.breath,f);const T=a.createBiquadFilter();if(T.type="lowpass",T.frequency.value=3200,_.connect(T),T.connect(g),_.start(i+o.breath),_.stop(v),this.white&&(o.breath>0||o.rough>0)){const C=this.source(this.white,1);if(C){const S=a.createBiquadFilter();S.type="highpass",S.frequency.value=700;const x=a.createGain();x.gain.setValueAtTime(o.breath>0?.5:o.rough,i),x.gain.setTargetAtTime(o.rough,i+o.breath,.01),C.connect(S),S.connect(x),x.connect(g),C.start(i,Math.random()*4),C.stop(v)}}t==="up"&&this.band(this.panTo(r,n),d+.045,{freq:900,q:.8,attack:.001,hold:.004,decay:.03,peak:.07})}applyVolume(){const t=this.ctx;!t||!this.master||this.master.gain.setTargetAtTime(this.muted?0:this.volume*this.volume,t.currentTime,.03)}gate(t){const e=this.ctx;if(!e||e.state!=="running"||this.muted||this.volume<=0)return-1;const n=e.currentTime,i=this.last[t];return i!==void 0&&n-i<(dm[t]??.1)?-1:(this.last[t]=n,n)}build(){const t=window,e=t.AudioContext??t.webkitAudioContext;if(!e){this.failed=!0;return}const n=new e;this.ctx=n;const i=n.createGain();i.gain.value=this.muted?0:this.volume*this.volume;const a=n.createDynamicsCompressor();a.threshold.value=-16,a.knee.value=12,a.ratio.value=4,a.attack.value=.008,a.release.value=.3,i.connect(a),a.connect(n.destination),this.master=i,this.white=this.makeNoise(n,!1),this.pink=this.makeNoise(n,!0);const r=n.createGain();r.gain.value=this.ambLevel,r.connect(i);const o=n.createGain();o.connect(i),this.crowd=r,this.field=o;const l=n.createConvolver();l.buffer=this.makeImpulse(n);const c=n.createGain();c.gain.value=.9,l.connect(c),c.connect(i);const h=n.createGain();h.gain.value=.3,r.connect(h),h.connect(l);const f=n.createGain();f.gain.value=.14,o.connect(f),f.connect(l),this.wet=l,this.buildAmbience(n,r),this.ambApplied=""}makeNoise(t,e){const n=Math.floor(t.sampleRate*5),i=t.createBuffer(2,n,t.sampleRate);for(let a=0;a<2;a++){const r=i.getChannelData(a);if(!e){for(let m=0;m<n;m++)r[m]=Math.random()*2-1;continue}let o=0,l=0,c=0,h=0,f=0,d=0,u=0;for(let m=0;m<n;m++){const p=Math.random()*2-1;o=.99886*o+p*.0555179,l=.99332*l+p*.0750759,c=.969*c+p*.153852,h=.8665*h+p*.3104856,f=.55*f+p*.5329522,d=-.7616*d-p*.016898,r[m]=(o+l+c+h+f+d+u+p*.5362)*.11,u=p*.115926}}return i}makeImpulse(t){const e=t.sampleRate,n=Math.floor(e*2.2),i=Math.floor(e*.018),a=t.createBuffer(2,n,e);for(let r=0;r<2;r++){const o=a.getChannelData(r);let l=0;for(let c=i;c<n;c++){const h=(c-i)/e,f=.85-.6*Math.min(1,h/1.2);l+=f*(Math.random()*2-1-l),o[c]=l*Math.exp(-h*3.4)*.5}}return a}makeClaps(t,e,n){const i=t.sampleRate,a=Math.floor(i*4),r=t.createBuffer(2,a,i),o=r.getChannelData(0),l=r.getChannelData(1);for(let c=0;c<e;c++){const h=Math.floor(Math.random()*a),f=qt(.003,.008)*i,d=Math.floor(f*5),u=qt(.25,1)*n,m=Math.random(),p=Math.cos(m*Math.PI*.5)*u,v=Math.sin(m*Math.PI*.5)*u,g=qt(.35,1);let M=0;for(let y=0;y<d;y++){M+=g*(Math.random()*2-1-M);const _=M*Math.exp(-y/f),L=(h+y)%a;o[L]+=_*p,l[L]+=_*v}}return r}source(t,e){const n=this.ctx;if(!n)return null;const i=n.createBufferSource();return i.buffer=t,i.loop=!0,i.playbackRate.value=e,i}panTo(t,e){const n=this.ctx;if(!n||e===0||typeof n.createStereoPanner!="function")return t;const i=n.createStereoPanner();return i.pan.value=Math.max(-1,Math.min(1,e)),i.connect(t),i}envelope(t,e,n,i,a,r){return t.setValueAtTime(0,e),t.linearRampToValueAtTime(r,e+n),t.setValueAtTime(r,e+n+i),t.setTargetAtTime(0,e+n+i,a/5),e+n+i+a+.05}band(t,e,n){const i=this.ctx,a=n.pink?this.pink:this.white;if(!i||!a)return;const r=this.source(a,n.rate??1);if(!r)return;const o=i.createBiquadFilter();o.type=n.type??"bandpass",o.Q.value=n.q??.8;const l=e+n.attack,c=n.riseMul??1;o.frequency.setValueAtTime(n.freq,e),c!==1&&o.frequency.exponentialRampToValueAtTime(n.freq*c,l),n.endMul!==void 0&&o.frequency.exponentialRampToValueAtTime(Math.max(40,n.freq*n.endMul),l+n.hold+n.decay);const h=i.createGain(),f=this.envelope(h.gain,e,n.attack,n.hold,n.decay,n.peak);r.connect(o),o.connect(h),h.connect(this.panTo(t,n.pan??0)),r.start(e,Math.random()*(a.duration-.1)),r.stop(f)}thump(t,e,n,i,a,r,o){const l=this.ctx;if(!l)return;const c=l.createOscillator();c.type="sine",c.frequency.setValueAtTime(n,e),c.frequency.exponentialRampToValueAtTime(i,e+a);const h=l.createGain(),f=this.envelope(h.gain,e,.003,.01,a,r);c.connect(h),h.connect(this.panTo(t,o)),c.start(e),c.stop(f)}voices(t,e,n){const i=this.ctx;if(!i)return;const a=n.attack+n.hold+n.decay,r=i.createGain();r.gain.value=1/Math.sqrt(n.n);const o=i.createGain(),l=this.envelope(o.gain,e,n.attack,n.hold,n.decay,n.peak);for(const[c,h,f]of[[n.f1,4,1],[n.f2,5,.7]]){const d=i.createBiquadFilter();d.type="bandpass",d.Q.value=h,d.frequency.setValueAtTime(c[0],e),d.frequency.linearRampToValueAtTime(c[1],e+a*.8);const u=i.createGain();u.gain.value=f*3,r.connect(d),d.connect(u),u.connect(o)}o.connect(t);for(let c=0;c<n.n;c++){const h=i.createOscillator();h.type="sawtooth";const f=qt(n.lo,n.hi),d=e+qt(0,.12);h.frequency.setValueAtTime(f*qt(.94,1),d),h.frequency.linearRampToValueAtTime(f,d+n.attack),h.frequency.exponentialRampToValueAtTime(f*n.glide*qt(.9,1.1),e+a*qt(.75,1));const u=i.createGain();u.gain.value=qt(.5,1),h.connect(u),u.connect(this.panTo(r,0)),h.start(d),h.stop(l)}}claps(t,e,n){const i=this.ctx;if(!i)return;const a=n>.4;a&&!this.clapsDense&&(this.clapsDense=this.makeClaps(i,2600,.16)),!a&&!this.clapsSparse&&(this.clapsSparse=this.makeClaps(i,150,.5));const r=a?this.clapsDense:this.clapsSparse;if(!r)return;const o=.4+1.6*n,l=1.1+1.8*n,c=a?.25+.5*n:.3+.6*n;for(const[h,f,d,u]of[[1,1500,.6,1],[.86,2400,.7,.7]]){const m=this.source(r,h);if(!m)return;const p=i.createBiquadFilter();p.type="bandpass",p.frequency.value=f,p.Q.value=d;const v=i.createGain(),g=this.envelope(v.gain,e,.3,o,l,c*u);m.connect(p),p.connect(v),v.connect(t),m.start(e,Math.random()*(r.duration-.1)),m.stop(g)}}fanWhistle(t,e){const n=this.ctx;if(!n)return;const i=n.createOscillator();i.type="sine";const a=qt(1500,2100),r=qt(.18,.4);i.frequency.setValueAtTime(a,e),i.frequency.exponentialRampToValueAtTime(a*qt(1.25,1.6),e+r);const o=n.createGain(),l=this.envelope(o.gain,e,.03,r*.6,r*.5,qt(.012,.03));i.connect(o),o.connect(this.panTo(t,qt(-.9,.9))),i.start(e),i.stop(l)}pocket(t,e){const n=this.amb;if(!n)return;const i=Math.random();i<.6?this.band(n,t,{pink:!0,freq:qt(600,1300),q:1,riseMul:1.1,endMul:.9,attack:qt(.3,.6),hold:qt(.2,.6),decay:qt(.8,1.6),peak:.1+.12*e,pan:qt(-.9,.9),rate:qt(.8,1.2)}):i<.85?this.claps(this.panTo(n,qt(-.8,.8)),t,.12+.1*e):this.fanWhistle(n,t)}blast(t,e){const n=this.ctx,i=this.field;if(!n||!i)return;const a=2950*qt(.99,1.01),r=t+e,o=n.createGain();if(o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(.2,t+.014),o.gain.setValueAtTime(.2,r),o.gain.linearRampToValueAtTime(0,r+.06),o.connect(i),this.wet){const u=n.createGain();u.gain.value=.45,o.connect(u),u.connect(this.wet)}const l=n.createGain();l.gain.value=.68,l.connect(o);const c=n.createOscillator();c.type="triangle",c.frequency.setValueAtTime(qt(28,31),t),c.frequency.linearRampToValueAtTime(qt(35,39),t+.12);const h=n.createGain();h.gain.value=.32,c.connect(h),h.connect(l.gain);const f=n.createGain();f.gain.value=75,c.connect(f);const d=[["sine",1,.75],["square",1.062,.13]];for(const[u,m,p]of d){const v=n.createOscillator();v.type=u,v.frequency.setValueAtTime(a*m*.9,t),v.frequency.linearRampToValueAtTime(a*m,t+.035),v.frequency.setValueAtTime(a*m,r-.02),v.frequency.linearRampToValueAtTime(a*m*.93,r+.06),f.connect(v.frequency);const g=n.createBiquadFilter();g.type="lowpass",g.frequency.value=7e3;const M=n.createGain();M.gain.value=p,v.connect(g),g.connect(M),M.connect(l),v.start(t),v.stop(r+.08)}if(c.start(t),c.stop(r+.08),this.white){const u=this.source(this.white,1);if(u){const m=n.createBiquadFilter();m.type="bandpass",m.frequency.value=a,m.Q.value=1.6;const p=n.createGain();p.gain.value=.5,u.connect(m),m.connect(p),p.connect(l),u.start(t,Math.random()*4),u.stop(r+.08)}}}buildAmbience(t,e){const n=t.createGain();n.gain.value=0,n.connect(e);const i=t.createGain();i.gain.value=0,i.connect(n),this.amb=n,this.excite=i;const a=(r,o,l,c,h,f,d,u)=>{const m=o?this.pink:this.white;if(!m)return;const p=this.source(m,u);if(!p)return;const v=t.createBiquadFilter();v.type=l,v.frequency.value=c,v.Q.value=h;const g=t.createGain();g.gain.value=f,p.connect(v),v.connect(g),g.connect(this.panTo(r,d));for(const _ of[.26,.18]){const L=t.createOscillator();L.type="sine",L.frequency.value=qt(.05,.33);const E=t.createGain();E.gain.value=f*_,L.connect(E),E.connect(g.gain),L.start()}const M=t.createOscillator();M.frequency.value=qt(.03,.12);const y=t.createGain();y.gain.value=c*.12,M.connect(y),y.connect(v.frequency),M.start(),p.start(0,Math.random()*(m.duration-.1))};a(n,!0,"lowpass",250,.7,.5,0,.7),a(n,!0,"bandpass",470,.7,.55,-.55,.9),a(n,!0,"bandpass",760,.8,.46,.55,1.12),a(n,!1,"bandpass",1250,.9,.13,-.3,.85),a(n,!1,"bandpass",2100,.8,.05,.35,1),a(i,!0,"bandpass",900,.6,.5,.2,1.2),a(i,!1,"bandpass",1550,.7,.26,-.6,.95),a(i,!1,"bandpass",2700,.8,.12,.6,1.1)}}const Yt=new fm,Xr=["기본","대각선 띠","래글런","대각선 분할","밑단 그라데이션","셰브런","가슴 띠","등고선","옆 조각","어깨띠"],En=1382172,Fi=[{id:"ocean",label:"오션 블루",jersey:3111935,second:862822,trim:16777215,shorts:991047,pattern:0},{id:"forest",label:"포레스트",jersey:2062925,second:15909424,trim:16777215,shorts:En,pattern:1},{id:"royal",label:"로열 래글런",jersey:5980072,second:16106776,trim:16777215,shorts:En,pattern:2},{id:"crimson",label:"크림슨 스플릿",jersey:13115439,second:1711138,trim:16777215,shorts:En,pattern:3},{id:"sunset",label:"선셋",jersey:15884846,second:16234291,trim:16777215,shorts:En,pattern:4},{id:"night",label:"나이트 셰브런",jersey:1844019,second:3528447,trim:16777215,shorts:En,pattern:5},{id:"teal",label:"틸 밴드",jersey:1287075,second:1054239,trim:16777215,shorts:En,pattern:6},{id:"carbon",label:"카본 등고선",jersey:2764598,second:7332762,trim:13172542,shorts:En,pattern:7},{id:"tiger",label:"타이거",jersey:16747050,second:1711138,trim:16777215,shorts:En,pattern:8},{id:"sash",label:"마룬 새시",jersey:8003389,second:15784352,trim:16777215,shorts:3804958,pattern:9},{id:"sky",label:"스카이",jersey:7258623,second:1789852,trim:993877,shorts:1789852,pattern:4},{id:"lime",label:"라임 볼트",jersey:12051250,second:1711138,trim:1711138,shorts:En,pattern:1},{id:"pink",label:"핑크 조각",jersey:15746954,second:2760525,trim:16777215,shorts:En,pattern:8},{id:"gold",label:"골드 래글런",jersey:15906852,second:2056144,trim:1056831,shorts:1056831,pattern:2}],yo=Fi[0],pm=Fi[8];function io(s){const t=/^([a-z]+)(?:\.(\d+))?(-light)?$/.exec(s??""),e=Fi.find(i=>i.id===(t==null?void 0:t[1]));if(!t||!e)return{base:yo.id,pattern:null,light:!1};const n=t[2]===void 0?null:Number(t[2]);return{base:e.id,pattern:n!==null&&n<Xr.length&&n!==e.pattern?n:null,light:t[3]!==void 0}}function Zc(s){return s.base+(s.pattern===null?"":`.${s.pattern}`)+(s.light?"-light":"")}function sn(s){const t=io(s),e=Fi.find(i=>i.id===t.base)??yo,n=t.pattern===null?e:{...e,id:Zc({...t,light:!1}),pattern:t.pattern};return t.light?Df(n):n}function Df(s){const t=(s.jersey>>16)*.3+(s.jersey>>8&255)*.59+(s.jersey&255)*.11<150;return{...s,id:s.id+"-light",label:s.label+" (밝은)",jersey:16053751,second:s.jersey,trim:t?s.jersey:s.second}}const Uh=s=>[s>>16,s>>8&255,s&255];function Co(s,t){const e=Uh(s),n=Uh(t);return Math.hypot(e[0]-n[0],e[1]-n[1],e[2]-n[2])}function mm(s){let t=7;for(let e=0;e<s.length;e++)t=Math.imul(t,31)+s.charCodeAt(e)|0;return Fi[Math.abs(t)%Fi.length]}function so(s,t){if(Co(s.jersey,t.jersey)>150)return t;const e=io(t.id),n=e.light?sn(Zc({...e,light:!1})):Df(t);return Co(s.jersey,n.jersey)>150?n:Fi.find(i=>Co(s.jersey,i.jersey)>200)??t}const gm="modulepreload",vm=function(s,t){return new URL(s,t).href},Nh={},kf=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){let r=function(h){return Promise.all(h.map(f=>Promise.resolve(f).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));i=r(e.map(h=>{if(h=vm(h,n),h in Nh)return;Nh[h]=!0;const f=h.endsWith(".css"),d=f?'[rel="stylesheet"]':"";if(!!n)for(let p=o.length-1;p>=0;p--){const v=o[p];if(v.href===h&&(!f||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${d}`))return;const m=document.createElement("link");if(m.rel=f?"stylesheet":gm,f||(m.as="script"),m.crossOrigin="",m.href=h,c&&m.setAttribute("nonce",c),document.head.appendChild(m),f)return new Promise((p,v)=>{m.addEventListener("load",p),m.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${h}`)))})}))}function a(r){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=r,window.dispatchEvent(o),!o.defaultPrevented)throw r}return i.then(r=>{for(const o of r||[])o.status==="rejected"&&a(o.reason);return t().catch(a)})};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jc="170",_m=0,Fh=1,xm=2,Uf=1,Nf=2,Qn=3,Oi=0,Ye=1,Ne=2,ki=0,Js=1,Oh=2,Bh=3,zh=4,ym=5,ts=100,Mm=101,Sm=102,bm=103,wm=104,Tm=200,Em=201,Am=202,Rm=203,Xl=204,ql=205,Cm=206,Pm=207,Lm=208,Im=209,Dm=210,km=211,Um=212,Nm=213,Fm=214,Yl=0,jl=1,Kl=2,na=3,Zl=4,Jl=5,Ql=6,tc=7,Qc=0,Om=1,Bm=2,Ui=0,zm=1,Hm=2,Vm=3,th=4,Gm=5,Wm=6,$m=7,Hh="attached",Xm="detached",Ff=300,ia=301,sa=302,ao=303,ec=304,Mo=306,ls=1e3,as=1001,nc=1002,rn=1003,qm=1004,Qa=1005,Sn=1006,Po=1007,rs=1008,li=1009,Of=1010,Bf=1011,Ha=1012,eh=1013,cs=1014,bn=1015,Xa=1016,nh=1017,ih=1018,aa=1020,zf=35902,Hf=1021,Vf=1022,fn=1023,Gf=1024,Wf=1025,Qs=1026,ra=1027,sh=1028,ah=1029,$f=1030,rh=1031,oh=1033,qr=33776,Yr=33777,jr=33778,Kr=33779,ic=35840,sc=35841,ac=35842,rc=35843,oc=36196,lc=37492,cc=37496,hc=37808,uc=37809,dc=37810,fc=37811,pc=37812,mc=37813,gc=37814,vc=37815,_c=37816,xc=37817,yc=37818,Mc=37819,Sc=37820,bc=37821,Zr=36492,wc=36494,Tc=36495,Xf=36283,Ec=36284,Ac=36285,Rc=36286,Ym=2200,jm=2201,Km=2202,ro=2300,Cc=2301,Lo=2302,$s=2400,Xs=2401,oo=2402,lh=2500,Zm=2501,yb=0,Mb=1,Sb=2,Jm=3200,Qm=3201,ch=0,t0=1,Ai="",ke="srgb",ha="srgb-linear",So="linear",ue="srgb",ps=7680,Vh=519,e0=512,n0=513,i0=514,qf=515,s0=516,a0=517,r0=518,o0=519,Pc=35044,Gh="300 es",si=2e3,lo=2001;class ds{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let a=0,r=i.length;a<r;a++)i[a].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Wh=1234567;const Ua=Math.PI/180,oa=180/Math.PI;function wn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[s&255]+Be[s>>8&255]+Be[s>>16&255]+Be[s>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Ve(s,t,e){return Math.max(t,Math.min(e,s))}function hh(s,t){return(s%t+t)%t}function l0(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function c0(s,t,e){return s!==t?(e-s)/(t-s):0}function Na(s,t,e){return(1-e)*s+e*t}function h0(s,t,e,n){return Na(s,t,1-Math.exp(-e*n))}function u0(s,t=1){return t-Math.abs(hh(s,t*2)-t)}function d0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function f0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function p0(s,t){return s+Math.floor(Math.random()*(t-s+1))}function m0(s,t){return s+Math.random()*(t-s)}function g0(s){return s*(.5-Math.random())}function v0(s){s!==void 0&&(Wh=s);let t=Wh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _0(s){return s*Ua}function x0(s){return s*oa}function y0(s){return(s&s-1)===0&&s!==0}function M0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function S0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function b0(s,t,e,n,i){const a=Math.cos,r=Math.sin,o=a(e/2),l=r(e/2),c=a((t+n)/2),h=r((t+n)/2),f=a((t-n)/2),d=r((t-n)/2),u=a((n-t)/2),m=r((n-t)/2);switch(i){case"XYX":s.set(o*h,l*f,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*f,o*c);break;case"ZXZ":s.set(l*f,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*m,l*u,o*c);break;case"YXY":s.set(l*u,o*h,l*m,o*c);break;case"ZYZ":s.set(l*m,l*u,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Mn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function le(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Le={DEG2RAD:Ua,RAD2DEG:oa,generateUUID:wn,clamp:Ve,euclideanModulo:hh,mapLinear:l0,inverseLerp:c0,lerp:Na,damp:h0,pingpong:u0,smoothstep:d0,smootherstep:f0,randInt:p0,randFloat:m0,randFloatSpread:g0,seededRandom:v0,degToRad:_0,radToDeg:x0,isPowerOfTwo:y0,ceilPowerOfTwo:M0,floorPowerOfTwo:S0,setQuaternionFromProperEuler:b0,normalize:le,denormalize:Mn};class kt{constructor(t=0,e=0){kt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*i+t.x,this.y=a*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ht{constructor(t,e,n,i,a,r,o,l,c){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c)}set(t,e,n,i,a,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],p=i[0],v=i[3],g=i[6],M=i[1],y=i[4],_=i[7],L=i[2],E=i[5],T=i[8];return a[0]=r*p+o*M+l*L,a[3]=r*v+o*y+l*E,a[6]=r*g+o*_+l*T,a[1]=c*p+h*M+f*L,a[4]=c*v+h*y+f*E,a[7]=c*g+h*_+f*T,a[2]=d*p+u*M+m*L,a[5]=d*v+u*y+m*E,a[8]=d*g+u*_+m*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-n*a*h+n*o*l+i*a*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*r-o*c,d=o*l-h*a,u=c*a-r*l,m=e*f+n*d+i*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/m;return t[0]=f*p,t[1]=(i*c-h*n)*p,t[2]=(o*n-i*r)*p,t[3]=d*p,t[4]=(h*e-i*l)*p,t[5]=(i*a-o*e)*p,t[6]=u*p,t[7]=(n*l-c*e)*p,t[8]=(r*e-n*a)*p,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-i*c,i*l,-i*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Io.makeScale(t,e)),this}rotate(t){return this.premultiply(Io.makeRotation(-t)),this}translate(t,e){return this.premultiply(Io.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Io=new Ht;function Yf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Va(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function w0(){const s=Va("canvas");return s.style.display="block",s}const $h={};function Da(s){s in $h||($h[s]=!0,console.warn(s))}function T0(s,t,e){return new Promise(function(n,i){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function E0(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function A0(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Jt={enabled:!0,workingColorSpace:ha,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(s.r=ta(s.r),s.g=ta(s.g),s.b=ta(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?So:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ai(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ta(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Xh=[.64,.33,.3,.6,.15,.06],qh=[.2126,.7152,.0722],Yh=[.3127,.329],jh=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kh=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[ha]:{primaries:Xh,whitePoint:Yh,transfer:So,toXYZ:jh,fromXYZ:Kh,luminanceCoefficients:qh,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:Xh,whitePoint:Yh,transfer:ue,toXYZ:jh,fromXYZ:Kh,luminanceCoefficients:qh,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}});let ms;class R0{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ms===void 0&&(ms=Va("canvas")),ms.width=t.width,ms.height=t.height;const n=ms.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ms}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Va("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let r=0;r<a.length;r++)a[r]=ai(a[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let C0=0;class jf{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=wn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?a.push(Do(i[r].image)):a.push(Do(i[r]))}else a=Do(i);n.url=a}return e||(t.images[this.uuid]=n),n}}function Do(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?R0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let P0=0;class Fe extends ds{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=as,i=as,a=Sn,r=rs,o=fn,l=li,c=Fe.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=wn(),this.name="",this.source=new jf(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ff)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ls:t.x=t.x-Math.floor(t.x);break;case as:t.x=t.x<0?0:1;break;case nc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ls:t.y=t.y-Math.floor(t.y);break;case as:t.y=t.y<0?0:1;break;case nc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=Ff;Fe.DEFAULT_ANISOTROPY=1;class ee{constructor(t=0,e=0,n=0,i=1){ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a;const l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],m=l[9],p=l[2],v=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-p)<.01&&Math.abs(m-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+p)<.1&&Math.abs(m+v)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,_=(u+1)/2,L=(g+1)/2,E=(h+d)/4,T=(f+p)/4,C=(m+v)/4;return y>_&&y>L?y<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(y),i=E/n,a=T/n):_>L?_<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(_),n=E/i,a=C/i):L<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(L),n=T/a,i=C/a),this.set(n,i,a,e),this}let M=Math.sqrt((v-m)*(v-m)+(f-p)*(f-p)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(v-m)/M,this.y=(f-p)/M,this.z=(d-h)/M,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class L0 extends ds{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new Fe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new jf(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hs extends L0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Kf extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=rn,this.minFilter=rn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class I0 extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=rn,this.minFilter=rn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zt{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,r,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3];const d=a[r+0],u=a[r+1],m=a[r+2],p=a[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=u,t[e+2]=m,t[e+3]=p;return}if(f!==p||l!==d||c!==u||h!==m){let v=1-o;const g=l*d+c*u+h*m+f*p,M=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){const L=Math.sqrt(y),E=Math.atan2(L,g*M);v=Math.sin(v*E)/L,o=Math.sin(o*E)/L}const _=o*M;if(l=l*v+d*_,c=c*v+u*_,h=h*v+m*_,f=f*v+p*_,v===1-o){const L=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=L,c*=L,h*=L,f*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,a,r){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=a[r],d=a[r+1],u=a[r+2],m=a[r+3];return t[e]=o*m+h*f+l*u-c*d,t[e+1]=l*m+h*d+c*f-o*u,t[e+2]=c*m+h*u+o*d-l*f,t[e+3]=h*m-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(a/2),d=l(n/2),u=l(i/2),m=l(a/2);switch(r){case"XYZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"YZX":this._x=d*h*f+c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f-d*u*m;break;case"XZY":this._x=d*h*f-c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(a-c)*u,this._z=(r-i)*u}else if(n>o&&n>f){const u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(i+r)/u,this._z=(a+c)/u}else if(o>f){const u=2*Math.sqrt(1+o-n-f);this._w=(a-c)/u,this._x=(i+r)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+f-n-o);this._w=(r-i)/u,this._x=(a+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*o+i*c-a*l,this._y=i*h+r*l+a*o-n*c,this._z=a*h+r*c+n*l-i*o,this._w=r*h-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,a=this._z,r=this._w;let o=r*t._w+n*t._x+i*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=i,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const u=1-e;return this._w=u*r+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=r*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=a*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,n=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*i-o*n),h=2*(o*e-a*i),f=2*(a*n-r*e);return this.x=e+l*c+r*f-o*h,this.y=n+l*h+o*c-a*f,this.z=i+l*f+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=i*l-a*o,this.y=a*r-n*l,this.z=n*o-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ko.copy(this).projectOnVector(t),this.sub(ko)}reflect(t){return this.sub(ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ko=new A,Zh=new Zt;class hi{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,vn):vn.fromBufferAttribute(a,r),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tr.copy(n.boundingBox)),tr.applyMatrix4(t.matrixWorld),this.union(tr)}const i=t.children;for(let a=0,r=i.length;a<r;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ga),er.subVectors(this.max,ga),gs.subVectors(t.a,ga),vs.subVectors(t.b,ga),_s.subVectors(t.c,ga),mi.subVectors(vs,gs),gi.subVectors(_s,vs),Hi.subVectors(gs,_s);let e=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Hi.z,Hi.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Hi.z,0,-Hi.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Hi.y,Hi.x,0];return!Uo(e,gs,vs,_s,er)||(e=[1,0,0,0,1,0,0,0,1],!Uo(e,gs,vs,_s,er))?!1:(nr.crossVectors(mi,gi),e=[nr.x,nr.y,nr.z],Uo(e,gs,vs,_s,er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Vn=[new A,new A,new A,new A,new A,new A,new A,new A],vn=new A,tr=new hi,gs=new A,vs=new A,_s=new A,mi=new A,gi=new A,Hi=new A,ga=new A,er=new A,nr=new A,Vi=new A;function Uo(s,t,e,n,i){for(let a=0,r=s.length-3;a<=r;a+=3){Vi.fromArray(s,a);const o=i.x*Math.abs(Vi.x)+i.y*Math.abs(Vi.y)+i.z*Math.abs(Vi.z),l=t.dot(Vi),c=e.dot(Vi),h=n.dot(Vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const D0=new hi,va=new A,No=new A;class ui{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):D0.setFromPoints(t).getCenter(n);let i=0;for(let a=0,r=t.length;a<r;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;va.subVectors(t,this.center);const e=va.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(va,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(No.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(va.copy(t.center).add(No)),this.expandByPoint(va.copy(t.center).sub(No))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Gn=new A,Fo=new A,ir=new A,vi=new A,Oo=new A,sr=new A,Bo=new A;class bo{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Fo.copy(t).add(e).multiplyScalar(.5),ir.copy(e).sub(t).normalize(),vi.copy(this.origin).sub(Fo);const a=t.distanceTo(e)*.5,r=-this.direction.dot(ir),o=vi.dot(this.direction),l=-vi.dot(ir),c=vi.lengthSq(),h=Math.abs(1-r*r);let f,d,u,m;if(h>0)if(f=r*l-o,d=r*o-l,m=a*h,f>=0)if(d>=-m)if(d<=m){const p=1/h;f*=p,d*=p,u=f*(f+r*d+2*o)+d*(r*f+d+2*l)+c}else d=a,f=Math.max(0,-(r*d+o)),u=-f*f+d*(d+2*l)+c;else d=-a,f=Math.max(0,-(r*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-r*a+o)),d=f>0?-a:Math.min(Math.max(-a,-l),a),u=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-a,-l),a),u=d*(d+2*l)+c):(f=Math.max(0,-(r*a+o)),d=f>0?a:Math.min(Math.max(-a,-l),a),u=-f*f+d*(d+2*l)+c);else d=r>0?-a:a,f=Math.max(0,-(r*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Fo).addScaledVector(ir,d),u}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);const n=Gn.dot(this.direction),i=Gn.dot(Gn)-n*n,a=t.radius*t.radius;if(i>a)return null;const r=Math.sqrt(a-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(a=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(a=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||a>i||((a>n||isNaN(n))&&(n=a),(r<i||isNaN(i))&&(i=r),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,i,a){Oo.subVectors(e,t),sr.subVectors(n,t),Bo.crossVectors(Oo,sr);let r=this.direction.dot(Bo),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;vi.subVectors(this.origin,t);const l=o*this.direction.dot(sr.crossVectors(vi,sr));if(l<0)return null;const c=o*this.direction.dot(Oo.cross(vi));if(c<0||l+c>r)return null;const h=-o*vi.dot(Bo);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class It{constructor(t,e,n,i,a,r,o,l,c,h,f,d,u,m,p,v){It.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,r,o,l,c,h,f,d,u,m,p,v)}set(t,e,n,i,a,r,o,l,c,h,f,d,u,m,p,v){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=a,g[5]=r,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=d,g[3]=u,g[7]=m,g[11]=p,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new It().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/xs.setFromMatrixColumn(t,0).length(),a=1/xs.setFromMatrixColumn(t,1).length(),r=1/xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){const d=r*h,u=r*f,m=o*h,p=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+m*c,e[5]=d-p*c,e[9]=-o*l,e[2]=p-d*c,e[6]=m+u*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,u=l*f,m=c*h,p=c*f;e[0]=d+p*o,e[4]=m*o-u,e[8]=r*c,e[1]=r*f,e[5]=r*h,e[9]=-o,e[2]=u*o-m,e[6]=p+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,u=l*f,m=c*h,p=c*f;e[0]=d-p*o,e[4]=-r*f,e[8]=m+u*o,e[1]=u+m*o,e[5]=r*h,e[9]=p-d*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,u=r*f,m=o*h,p=o*f;e[0]=l*h,e[4]=m*c-u,e[8]=d*c+p,e[1]=l*f,e[5]=p*c+d,e[9]=u*c-m,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,u=r*c,m=o*l,p=o*c;e[0]=l*h,e[4]=p-d*f,e[8]=m*f+u,e[1]=f,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+m,e[10]=d-p*f}else if(t.order==="XZY"){const d=r*l,u=r*c,m=o*l,p=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+p,e[5]=r*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=o*h,e[10]=p*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(k0,t,U0)}lookAt(t,e,n){const i=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),_i.crossVectors(n,Qe),_i.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),_i.crossVectors(n,Qe)),_i.normalize(),ar.crossVectors(Qe,_i),i[0]=_i.x,i[4]=ar.x,i[8]=Qe.x,i[1]=_i.y,i[5]=ar.y,i[9]=Qe.y,i[2]=_i.z,i[6]=ar.z,i[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],p=n[6],v=n[10],g=n[14],M=n[3],y=n[7],_=n[11],L=n[15],E=i[0],T=i[4],C=i[8],S=i[12],x=i[1],R=i[5],F=i[9],I=i[13],k=i[2],H=i[6],z=i[10],Q=i[14],G=i[3],rt=i[7],pt=i[11],Z=i[15];return a[0]=r*E+o*x+l*k+c*G,a[4]=r*T+o*R+l*H+c*rt,a[8]=r*C+o*F+l*z+c*pt,a[12]=r*S+o*I+l*Q+c*Z,a[1]=h*E+f*x+d*k+u*G,a[5]=h*T+f*R+d*H+u*rt,a[9]=h*C+f*F+d*z+u*pt,a[13]=h*S+f*I+d*Q+u*Z,a[2]=m*E+p*x+v*k+g*G,a[6]=m*T+p*R+v*H+g*rt,a[10]=m*C+p*F+v*z+g*pt,a[14]=m*S+p*I+v*Q+g*Z,a[3]=M*E+y*x+_*k+L*G,a[7]=M*T+y*R+_*H+L*rt,a[11]=M*C+y*F+_*z+L*pt,a[15]=M*S+y*I+_*Q+L*Z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],p=t[7],v=t[11],g=t[15];return m*(+a*l*f-i*c*f-a*o*d+n*c*d+i*o*u-n*l*u)+p*(+e*l*u-e*c*d+a*r*d-i*r*u+i*c*h-a*l*h)+v*(+e*c*f-e*o*u-a*r*f+n*r*u+a*o*h-n*c*h)+g*(-i*o*h-e*l*f+e*o*d+i*r*f-n*r*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],p=t[13],v=t[14],g=t[15],M=f*v*c-p*d*c+p*l*u-o*v*u-f*l*g+o*d*g,y=m*d*c-h*v*c-m*l*u+r*v*u+h*l*g-r*d*g,_=h*p*c-m*f*c+m*o*u-r*p*u-h*o*g+r*f*g,L=m*f*l-h*p*l-m*o*d+r*p*d+h*o*v-r*f*v,E=e*M+n*y+i*_+a*L;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=M*T,t[1]=(p*d*a-f*v*a-p*i*u+n*v*u+f*i*g-n*d*g)*T,t[2]=(o*v*a-p*l*a+p*i*c-n*v*c-o*i*g+n*l*g)*T,t[3]=(f*l*a-o*d*a-f*i*c+n*d*c+o*i*u-n*l*u)*T,t[4]=y*T,t[5]=(h*v*a-m*d*a+m*i*u-e*v*u-h*i*g+e*d*g)*T,t[6]=(m*l*a-r*v*a-m*i*c+e*v*c+r*i*g-e*l*g)*T,t[7]=(r*d*a-h*l*a+h*i*c-e*d*c-r*i*u+e*l*u)*T,t[8]=_*T,t[9]=(m*f*a-h*p*a-m*n*u+e*p*u+h*n*g-e*f*g)*T,t[10]=(r*p*a-m*o*a+m*n*c-e*p*c-r*n*g+e*o*g)*T,t[11]=(h*o*a-r*f*a-h*n*c+e*f*c+r*n*u-e*o*u)*T,t[12]=L*T,t[13]=(h*p*i-m*f*i+m*n*d-e*p*d-h*n*v+e*f*v)*T,t[14]=(m*o*i-r*p*i-m*n*l+e*p*l+r*n*v-e*o*v)*T,t[15]=(r*f*i-h*o*i+h*n*l-e*f*l-r*n*d+e*o*d)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),a=1-n,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*r,0,c*l-i*o,h*l+i*r,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,r){return this.set(1,n,a,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,f=o+o,d=a*c,u=a*h,m=a*f,p=r*h,v=r*f,g=o*f,M=l*c,y=l*h,_=l*f,L=n.x,E=n.y,T=n.z;return i[0]=(1-(p+g))*L,i[1]=(u+_)*L,i[2]=(m-y)*L,i[3]=0,i[4]=(u-_)*E,i[5]=(1-(d+g))*E,i[6]=(v+M)*E,i[7]=0,i[8]=(m+y)*T,i[9]=(v-M)*T,i[10]=(1-(d+p))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let a=xs.set(i[0],i[1],i[2]).length();const r=xs.set(i[4],i[5],i[6]).length(),o=xs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),t.x=i[12],t.y=i[13],t.z=i[14],_n.copy(this);const c=1/a,h=1/r,f=1/o;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=f,_n.elements[9]*=f,_n.elements[10]*=f,e.setFromRotationMatrix(_n),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,i,a,r,o=si){const l=this.elements,c=2*a/(e-t),h=2*a/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let u,m;if(o===si)u=-(r+a)/(r-a),m=-2*r*a/(r-a);else if(o===lo)u=-r/(r-a),m=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,a,r,o=si){const l=this.elements,c=1/(e-t),h=1/(n-i),f=1/(r-a),d=(e+t)*c,u=(n+i)*h;let m,p;if(o===si)m=(r+a)*f,p=-2*f;else if(o===lo)m=a*f,p=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=p,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const xs=new A,_n=new It,k0=new A(0,0,0),U0=new A(1,1,1),_i=new A,ar=new A,Qe=new A,Jh=new It,Qh=new Zt;class pn{constructor(t=0,e=0,n=0,i=pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,a=i[0],r=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],d=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ve(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ve(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qh.setFromEuler(this),this.setFromQuaternion(Qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pn.DEFAULT_ORDER="XYZ";class Zf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let N0=0;const tu=new A,ys=new Zt,Wn=new It,rr=new A,_a=new A,F0=new A,O0=new Zt,eu=new A(1,0,0),nu=new A(0,1,0),iu=new A(0,0,1),su={type:"added"},B0={type:"removed"},Ms={type:"childadded",child:null},zo={type:"childremoved",child:null};class ve extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ve.DEFAULT_UP.clone();const t=new A,e=new pn,n=new Zt,i=new A(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new It},normalMatrix:{value:new Ht}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(eu,t)}rotateY(t){return this.rotateOnAxis(nu,t)}rotateZ(t){return this.rotateOnAxis(iu,t)}translateOnAxis(t,e){return tu.copy(t).applyQuaternion(this.quaternion),this.position.add(tu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(eu,t)}translateY(t){return this.translateOnAxis(nu,t)}translateZ(t){return this.translateOnAxis(iu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?rr.copy(t):rr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(_a,rr,this.up):Wn.lookAt(rr,_a,this.up),this.quaternion.setFromRotationMatrix(Wn),i&&(Wn.extractRotation(i.matrixWorld),ys.setFromRotationMatrix(Wn),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(su),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(B0),zo.child=t,this.dispatchEvent(zo),zo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(su),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,t,F0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,O0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let a=0,r=i.length;a<r;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];a(t.shapes,f)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));i.material=o}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),f=r(t.shapes),d=r(t.skeletons),u=r(t.animations),m=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=i,n;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ve.DEFAULT_UP=new A(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xn=new A,$n=new A,Ho=new A,Xn=new A,Ss=new A,bs=new A,au=new A,Vo=new A,Go=new A,Wo=new A,$o=new ee,Xo=new ee,qo=new ee;class dn{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),xn.subVectors(t,e),i.cross(xn);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,e,n,i,a){xn.subVectors(i,e),$n.subVectors(n,e),Ho.subVectors(t,e);const r=xn.dot(xn),o=xn.dot($n),l=xn.dot(Ho),c=$n.dot($n),h=$n.dot(Ho),f=r*c-o*o;if(f===0)return a.set(0,0,0),null;const d=1/f,u=(c*l-o*h)*d,m=(r*h-o*l)*d;return a.set(1-u-m,m,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,n,i,a,r,o,l){return this.getBarycoord(t,e,n,i,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Xn.x),l.addScaledVector(r,Xn.y),l.addScaledVector(o,Xn.z),l)}static getInterpolatedAttribute(t,e,n,i,a,r){return $o.setScalar(0),Xo.setScalar(0),qo.setScalar(0),$o.fromBufferAttribute(t,e),Xo.fromBufferAttribute(t,n),qo.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector($o,a.x),r.addScaledVector(Xo,a.y),r.addScaledVector(qo,a.z),r}static isFrontFacing(t,e,n,i){return xn.subVectors(n,e),$n.subVectors(t,e),xn.cross($n).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),xn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,a){return dn.getInterpolation(t,this.a,this.b,this.c,e,n,i,a)}containsPoint(t){return dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,a=this.c;let r,o;Ss.subVectors(i,n),bs.subVectors(a,n),Vo.subVectors(t,n);const l=Ss.dot(Vo),c=bs.dot(Vo);if(l<=0&&c<=0)return e.copy(n);Go.subVectors(t,i);const h=Ss.dot(Go),f=bs.dot(Go);if(h>=0&&f<=h)return e.copy(i);const d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Ss,r);Wo.subVectors(t,a);const u=Ss.dot(Wo),m=bs.dot(Wo);if(m>=0&&u<=m)return e.copy(a);const p=u*c-l*m;if(p<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(bs,o);const v=h*m-u*f;if(v<=0&&f-h>=0&&u-m>=0)return au.subVectors(a,i),o=(f-h)/(f-h+(u-m)),e.copy(i).addScaledVector(au,o);const g=1/(v+p+d);return r=p*g,o=d*g,e.copy(n).addScaledVector(Ss,r).addScaledVector(bs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},or={h:0,s:0,l:0};function Yo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class xt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Jt.workingColorSpace){if(t=hh(t,1),e=Ve(e,0,1),n=Ve(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=Yo(r,a,t+1/3),this.g=Yo(r,a,t),this.b=Yo(r,a,t-1/3)}return Jt.toWorkingColorSpace(this,i),this}setStyle(t,e=ke){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=i[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){const n=Jf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=ta(t.r),this.g=ta(t.g),this.b=ta(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return Jt.fromWorkingColorSpace(ze.copy(this),t),Math.round(Ve(ze.r*255,0,255))*65536+Math.round(Ve(ze.g*255,0,255))*256+Math.round(Ve(ze.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(ze.copy(this),e);const n=ze.r,i=ze.g,a=ze.b,r=Math.max(n,i,a),o=Math.min(n,i,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const f=r-o;switch(c=h<=.5?f/(r+o):f/(2-r-o),r){case n:l=(i-a)/f+(i<a?6:0);break;case i:l=(a-n)/f+2;break;case a:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=ke){Jt.fromWorkingColorSpace(ze.copy(this),t);const e=ze.r,n=ze.g,i=ze.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(or);const n=Na(xi.h,or.h,e),i=Na(xi.s,or.s,e),a=Na(xi.l,or.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ze=new xt;xt.NAMES=Jf;let z0=0;class di extends ds{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=wn(),this.name="",this.blending=Js,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xl,this.blendDst=ql,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Js&&(n.blending=this.blending),this.side!==Oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xl&&(n.blendSrc=this.blendSrc),this.blendDst!==ql&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==na&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=i(t.textures),r=i(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ue extends di{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new A,lr=new kt;class Ge{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pc,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lr.fromBufferAttribute(this,e),lr.applyMatrix3(t),this.setXY(e,lr.x,lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mn(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mn(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mn(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),i=le(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),i=le(i,this.array),a=le(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pc&&(t.usage=this.usage),t}}class Qf extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class tp extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class pe extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}}let H0=0;const hn=new It,jo=new ve,ws=new A,tn=new hi,xa=new hi,Re=new A;class Te extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yf(t)?tp:Qf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Ht().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return jo.lookAt(t),jo.updateMatrix(),this.applyMatrix4(jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,a=t.length;i<a;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new pe(n,3))}else{for(let n=0,i=e.count;n<i;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const a=e[n];tn.setFromBufferAttribute(a),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(tn.min,xa.min),tn.expandByPoint(Re),Re.addVectors(tn.max,xa.max),tn.expandByPoint(Re)):(tn.expandByPoint(xa.min),tn.expandByPoint(xa.max))}tn.getCenter(n);let i=0;for(let a=0,r=t.count;a<r;a++)Re.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(Re));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Re.fromBufferAttribute(o,c),l&&(ws.fromBufferAttribute(t,c),Re.add(ws)),i=Math.max(i,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new A,l[C]=new A;const c=new A,h=new A,f=new A,d=new kt,u=new kt,m=new kt,p=new A,v=new A;function g(C,S,x){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,x),d.fromBufferAttribute(a,C),u.fromBufferAttribute(a,S),m.fromBufferAttribute(a,x),h.sub(c),f.sub(c),u.sub(d),m.sub(d);const R=1/(u.x*m.y-m.x*u.y);isFinite(R)&&(p.copy(h).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(R),v.copy(f).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(R),o[C].add(p),o[S].add(p),o[x].add(p),l[C].add(v),l[S].add(v),l[x].add(v))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,S=M.length;C<S;++C){const x=M[C],R=x.start,F=x.count;for(let I=R,k=R+F;I<k;I+=3)g(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const y=new A,_=new A,L=new A,E=new A;function T(C){L.fromBufferAttribute(i,C),E.copy(L);const S=o[C];y.copy(S),y.sub(L.multiplyScalar(L.dot(S))).normalize(),_.crossVectors(E,S);const R=_.dot(l[C])<0?-1:1;r.setXYZW(C,y.x,y.y,y.z,R)}for(let C=0,S=M.length;C<S;++C){const x=M[C],R=x.start,F=x.count;for(let I=R,k=R+F;I<k;I+=3)T(t.getX(I+0)),T(t.getX(I+1)),T(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);const i=new A,a=new A,r=new A,o=new A,l=new A,c=new A,h=new A,f=new A;if(t)for(let d=0,u=t.count;d<u;d+=3){const m=t.getX(d+0),p=t.getX(d+1),v=t.getX(d+2);i.fromBufferAttribute(e,m),a.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),h.subVectors(r,a),f.subVectors(i,a),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,a),f.subVectors(i,a),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h);let u=0,m=0;for(let p=0,v=l.length;p<v;p++){o.isInterleavedBufferAttribute?u=l[p]*o.data.stride+o.offset:u=l[p]*h;for(let g=0;g<h;g++)d[m++]=c[u++]}return new Ge(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Te,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,f=c.length;h<f;h++){const d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){const u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],f=a[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ru=new It,Gi=new bo,cr=new ui,ou=new A,hr=new A,ur=new A,dr=new A,Ko=new A,fr=new A,lu=new A,pr=new A;class Ot extends ve{constructor(t=new Te,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(a&&o){fr.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],f=a[l];h!==0&&(Ko.fromBufferAttribute(f,t),r?fr.addScaledVector(Ko,h):fr.addScaledVector(Ko.sub(e),h))}e.add(fr)}return e}raycast(t,e){const n=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(a),Gi.copy(t.ray).recast(t.near),!(cr.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(cr,ou)===null||Gi.origin.distanceToSquared(ou)>(t.far-t.near)**2))&&(ru.copy(a).invert(),Gi.copy(t.ray).applyMatrix4(ru),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gi)))}_computeIntersections(t,e,n){let i;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,f=a.attributes.normal,d=a.groups,u=a.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,p=d.length;m<p;m++){const v=d[m],g=r[v.materialIndex],M=Math.max(v.start,u.start),y=Math.min(o.count,Math.min(v.start+v.count,u.start+u.count));for(let _=M,L=y;_<L;_+=3){const E=o.getX(_),T=o.getX(_+1),C=o.getX(_+2);i=mr(this,g,t,n,c,h,f,E,T,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=v.materialIndex,e.push(i))}}else{const m=Math.max(0,u.start),p=Math.min(o.count,u.start+u.count);for(let v=m,g=p;v<g;v+=3){const M=o.getX(v),y=o.getX(v+1),_=o.getX(v+2);i=mr(this,r,t,n,c,h,f,M,y,_),i&&(i.faceIndex=Math.floor(v/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,p=d.length;m<p;m++){const v=d[m],g=r[v.materialIndex],M=Math.max(v.start,u.start),y=Math.min(l.count,Math.min(v.start+v.count,u.start+u.count));for(let _=M,L=y;_<L;_+=3){const E=_,T=_+1,C=_+2;i=mr(this,g,t,n,c,h,f,E,T,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=v.materialIndex,e.push(i))}}else{const m=Math.max(0,u.start),p=Math.min(l.count,u.start+u.count);for(let v=m,g=p;v<g;v+=3){const M=v,y=v+1,_=v+2;i=mr(this,r,t,n,c,h,f,M,y,_),i&&(i.faceIndex=Math.floor(v/3),e.push(i))}}}}function V0(s,t,e,n,i,a,r,o){let l;if(t.side===Ye?l=n.intersectTriangle(r,a,i,!0,o):l=n.intersectTriangle(i,a,r,t.side===Oi,o),l===null)return null;pr.copy(o),pr.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(pr);return c<e.near||c>e.far?null:{distance:c,point:pr.clone(),object:s}}function mr(s,t,e,n,i,a,r,o,l,c){s.getVertexPosition(o,hr),s.getVertexPosition(l,ur),s.getVertexPosition(c,dr);const h=V0(s,t,e,n,hr,ur,dr,lu);if(h){const f=new A;dn.getBarycoord(lu,hr,ur,dr,f),i&&(h.uv=dn.getInterpolatedAttribute(i,o,l,c,f,new kt)),a&&(h.uv1=dn.getInterpolatedAttribute(a,o,l,c,f,new kt)),r&&(h.normal=dn.getInterpolatedAttribute(r,o,l,c,f,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new A,materialIndex:0};dn.getNormal(hr,ur,dr,d.normal),h.face=d,h.barycoord=f}return h}class on extends Te{constructor(t=1,e=1,n=1,i=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:r};const o=this;i=Math.floor(i),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],f=[];let d=0,u=0;m("z","y","x",-1,-1,n,e,t,r,a,0),m("z","y","x",1,-1,n,e,-t,r,a,1),m("x","z","y",1,1,t,n,e,i,r,2),m("x","z","y",1,-1,t,n,-e,i,r,3),m("x","y","z",1,-1,t,e,n,i,a,4),m("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(f,2));function m(p,v,g,M,y,_,L,E,T,C,S){const x=_/T,R=L/C,F=_/2,I=L/2,k=E/2,H=T+1,z=C+1;let Q=0,G=0;const rt=new A;for(let pt=0;pt<z;pt++){const Z=pt*R-I;for(let ut=0;ut<H;ut++){const Ct=ut*x-F;rt[p]=Ct*M,rt[v]=Z*y,rt[g]=k,c.push(rt.x,rt.y,rt.z),rt[p]=0,rt[v]=0,rt[g]=E>0?1:-1,h.push(rt.x,rt.y,rt.z),f.push(ut/T),f.push(1-pt/C),Q+=1}}for(let pt=0;pt<C;pt++)for(let Z=0;Z<T;Z++){const ut=d+Z+H*pt,Ct=d+Z+H*(pt+1),X=d+(Z+1)+H*(pt+1),Y=d+(Z+1)+H*pt;l.push(ut,Ct,Y),l.push(Ct,X,Y),G+=6}o.addGroup(u,G,S),u+=G,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function la(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Xe(s){const t={};for(let e=0;e<s.length;e++){const n=la(s[e]);for(const i in n)t[i]=n[i]}return t}function G0(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ep(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const W0={clone:la,merge:Xe};var $0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,X0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bi extends di{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$0,this.fragmentShader=X0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=la(t.uniforms),this.uniformsGroups=G0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class np extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const yi=new A,cu=new kt,hu=new kt;class qe extends np{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=oa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oa*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,cu,hu),e.subVectors(hu,cu)}setViewOffset(t,e,n,i,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ua*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,a=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ts=-90,Es=1;class q0 extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new qe(Ts,Es,t,e);i.layers=this.layers,this.add(i);const a=new qe(Ts,Es,t,e);a.layers=this.layers,this.add(a);const r=new qe(Ts,Es,t,e);r.layers=this.layers,this.add(r);const o=new qe(Ts,Es,t,e);o.layers=this.layers,this.add(o);const l=new qe(Ts,Es,t,e);l.layers=this.layers,this.add(l);const c=new qe(Ts,Es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===si)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const p=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,a),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=p,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class ip extends Fe{constructor(t,e,n,i,a,r,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ia,super(t,e,n,i,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Y0 extends hs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ip(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new on(5,5,5),a=new Bi({name:"CubemapFromEquirect",uniforms:la(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:ki});a.uniforms.tEquirect.value=e;const r=new Ot(i,a),o=e.minFilter;return e.minFilter===rs&&(e.minFilter=Sn),new q0(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(a)}}const Zo=new A,j0=new A,K0=new Ht;class Ji{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Zo.subVectors(n,e).cross(j0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Zo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||K0.getNormalMatrix(t),i=this.coplanarPoint(Zo).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wi=new ui,gr=new A;class uh{constructor(t=new Ji,e=new Ji,n=new Ji,i=new Ji,a=new Ji,r=new Ji){this.planes=[t,e,n,i,a,r]}set(t,e,n,i,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=si){const n=this.planes,i=t.elements,a=i[0],r=i[1],o=i[2],l=i[3],c=i[4],h=i[5],f=i[6],d=i[7],u=i[8],m=i[9],p=i[10],v=i[11],g=i[12],M=i[13],y=i[14],_=i[15];if(n[0].setComponents(l-a,d-c,v-u,_-g).normalize(),n[1].setComponents(l+a,d+c,v+u,_+g).normalize(),n[2].setComponents(l+r,d+h,v+m,_+M).normalize(),n[3].setComponents(l-r,d-h,v-m,_-M).normalize(),n[4].setComponents(l-o,d-f,v-p,_-y).normalize(),e===si)n[5].setComponents(l+o,d+f,v+p,_+y).normalize();else if(e===lo)n[5].setComponents(o,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(t){return Wi.center.set(0,0,0),Wi.radius=.7071067811865476,Wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(gr.x=i.normal.x>0?t.max.x:t.min.x,gr.y=i.normal.y>0?t.max.y:t.min.y,gr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(gr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function sp(){let s=null,t=!1,e=null,n=null;function i(a,r){e(a,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function Z0(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,f=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const h=l.array,f=l.updateRanges;if(s.bindBuffer(c,o),f.length===0)s.bufferSubData(c,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){const m=f[d],p=f[u];p.start<=m.start+m.count+1?m.count=Math.max(m.count,p.start+p.count-m.start):(++d,f[d]=p)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){const p=f[u];s.bufferSubData(c,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:a,update:r}}class ca extends Te{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const a=t/2,r=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,f=t/o,d=e/l,u=[],m=[],p=[],v=[];for(let g=0;g<h;g++){const M=g*d-r;for(let y=0;y<c;y++){const _=y*f-a;m.push(_,-M,0),p.push(0,0,1),v.push(y/o),v.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){const y=M+c*g,_=M+c*(g+1),L=M+1+c*(g+1),E=M+1+c*g;u.push(y,_,E),u.push(_,L,E)}this.setIndex(u),this.setAttribute("position",new pe(m,3)),this.setAttribute("normal",new pe(p,3)),this.setAttribute("uv",new pe(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ca(t.width,t.height,t.widthSegments,t.heightSegments)}}var J0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Q0=`#ifdef USE_ALPHAHASH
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
#endif`,tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sg=`#ifdef USE_AOMAP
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
#endif`,ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rg=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ug=`#ifdef USE_IRIDESCENCE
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
#endif`,dg=`#ifdef USE_BUMPMAP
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Mg=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Sg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,bg=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ng=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bg=`#ifdef USE_GRADIENTMAP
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
}`,zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gg=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Wg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,$g=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Kg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Zg=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ev=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ov=`#if defined( USE_POINTS_UV )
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
#endif`,lv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fv=`#ifdef USE_MORPHTARGETS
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
#endif`,pv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,gv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,vv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yv=`#ifdef USE_NORMALMAP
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
#endif`,Mv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ev=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Av=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Iv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,kv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Uv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Nv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Fv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ov=`#ifdef USE_SKINNING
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
#endif`,Bv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zv=`#ifdef USE_SKINNING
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
#endif`,Hv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$v=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Xv=`#ifdef USE_TRANSMISSION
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
#endif`,qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jv=`uniform sampler2D t2D;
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
}`,Qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i_=`#include <common>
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
}`,s_=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,a_=`#define DISTANCE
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
}`,r_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c_=`uniform float scale;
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
}`,h_=`uniform vec3 diffuse;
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
}`,u_=`#include <common>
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
}`,d_=`uniform vec3 diffuse;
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
}`,f_=`#define LAMBERT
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
}`,p_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,m_=`#define MATCAP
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
}`,g_=`#define MATCAP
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
}`,v_=`#define NORMAL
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
}`,__=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,x_=`#define PHONG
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
}`,y_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,M_=`#define STANDARD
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
}`,S_=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,b_=`#define TOON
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
}`,w_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,T_=`uniform float size;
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
}`,E_=`uniform vec3 diffuse;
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
}`,A_=`#include <common>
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
}`,R_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,C_=`uniform float rotation;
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
}`,P_=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:J0,alphahash_pars_fragment:Q0,alphamap_fragment:tg,alphamap_pars_fragment:eg,alphatest_fragment:ng,alphatest_pars_fragment:ig,aomap_fragment:sg,aomap_pars_fragment:ag,batching_pars_vertex:rg,batching_vertex:og,begin_vertex:lg,beginnormal_vertex:cg,bsdfs:hg,iridescence_fragment:ug,bumpmap_pars_fragment:dg,clipping_planes_fragment:fg,clipping_planes_pars_fragment:pg,clipping_planes_pars_vertex:mg,clipping_planes_vertex:gg,color_fragment:vg,color_pars_fragment:_g,color_pars_vertex:xg,color_vertex:yg,common:Mg,cube_uv_reflection_fragment:Sg,defaultnormal_vertex:bg,displacementmap_pars_vertex:wg,displacementmap_vertex:Tg,emissivemap_fragment:Eg,emissivemap_pars_fragment:Ag,colorspace_fragment:Rg,colorspace_pars_fragment:Cg,envmap_fragment:Pg,envmap_common_pars_fragment:Lg,envmap_pars_fragment:Ig,envmap_pars_vertex:Dg,envmap_physical_pars_fragment:Wg,envmap_vertex:kg,fog_vertex:Ug,fog_pars_vertex:Ng,fog_fragment:Fg,fog_pars_fragment:Og,gradientmap_pars_fragment:Bg,lightmap_pars_fragment:zg,lights_lambert_fragment:Hg,lights_lambert_pars_fragment:Vg,lights_pars_begin:Gg,lights_toon_fragment:$g,lights_toon_pars_fragment:Xg,lights_phong_fragment:qg,lights_phong_pars_fragment:Yg,lights_physical_fragment:jg,lights_physical_pars_fragment:Kg,lights_fragment_begin:Zg,lights_fragment_maps:Jg,lights_fragment_end:Qg,logdepthbuf_fragment:tv,logdepthbuf_pars_fragment:ev,logdepthbuf_pars_vertex:nv,logdepthbuf_vertex:iv,map_fragment:sv,map_pars_fragment:av,map_particle_fragment:rv,map_particle_pars_fragment:ov,metalnessmap_fragment:lv,metalnessmap_pars_fragment:cv,morphinstance_vertex:hv,morphcolor_vertex:uv,morphnormal_vertex:dv,morphtarget_pars_vertex:fv,morphtarget_vertex:pv,normal_fragment_begin:mv,normal_fragment_maps:gv,normal_pars_fragment:vv,normal_pars_vertex:_v,normal_vertex:xv,normalmap_pars_fragment:yv,clearcoat_normal_fragment_begin:Mv,clearcoat_normal_fragment_maps:Sv,clearcoat_pars_fragment:bv,iridescence_pars_fragment:wv,opaque_fragment:Tv,packing:Ev,premultiplied_alpha_fragment:Av,project_vertex:Rv,dithering_fragment:Cv,dithering_pars_fragment:Pv,roughnessmap_fragment:Lv,roughnessmap_pars_fragment:Iv,shadowmap_pars_fragment:Dv,shadowmap_pars_vertex:kv,shadowmap_vertex:Uv,shadowmask_pars_fragment:Nv,skinbase_vertex:Fv,skinning_pars_vertex:Ov,skinning_vertex:Bv,skinnormal_vertex:zv,specularmap_fragment:Hv,specularmap_pars_fragment:Vv,tonemapping_fragment:Gv,tonemapping_pars_fragment:Wv,transmission_fragment:$v,transmission_pars_fragment:Xv,uv_pars_fragment:qv,uv_pars_vertex:Yv,uv_vertex:jv,worldpos_vertex:Kv,background_vert:Zv,background_frag:Jv,backgroundCube_vert:Qv,backgroundCube_frag:t_,cube_vert:e_,cube_frag:n_,depth_vert:i_,depth_frag:s_,distanceRGBA_vert:a_,distanceRGBA_frag:r_,equirect_vert:o_,equirect_frag:l_,linedashed_vert:c_,linedashed_frag:h_,meshbasic_vert:u_,meshbasic_frag:d_,meshlambert_vert:f_,meshlambert_frag:p_,meshmatcap_vert:m_,meshmatcap_frag:g_,meshnormal_vert:v_,meshnormal_frag:__,meshphong_vert:x_,meshphong_frag:y_,meshphysical_vert:M_,meshphysical_frag:S_,meshtoon_vert:b_,meshtoon_frag:w_,points_vert:T_,points_frag:E_,shadow_vert:A_,shadow_frag:R_,sprite_vert:C_,sprite_frag:P_},ht={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Nn={basic:{uniforms:Xe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Xe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new xt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Xe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Xe([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Xe([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new xt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Xe([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Xe([ht.points,ht.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Xe([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Xe([ht.common,ht.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Xe([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Xe([ht.sprite,ht.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Xe([ht.common,ht.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Xe([ht.lights,ht.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Nn.physical={uniforms:Xe([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};const vr={r:0,b:0,g:0},$i=new pn,L_=new It;function I_(s,t,e,n,i,a,r){const o=new xt(0);let l=a===!0?0:1,c,h,f=null,d=0,u=null;function m(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function p(M){let y=!1;const _=m(M);_===null?g(o,l):_&&_.isColor&&(g(_,1),y=!0);const L=s.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(M,y){const _=m(y);_&&(_.isCubeTexture||_.mapping===Mo)?(h===void 0&&(h=new Ot(new on(1,1,1),new Bi({name:"BackgroundCubeMaterial",uniforms:la(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),$i.copy(y.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(L_.makeRotationFromEuler($i)),h.material.toneMapped=Jt.getTransfer(_.colorSpace)!==ue,(f!==_||d!==_.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,f=_,d=_.version,u=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ot(new ca(2,2),new Bi({name:"BackgroundMaterial",uniforms:la(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(_.colorSpace)!==ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||d!==_.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,f=_,d=_.version,u=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function g(M,y){M.getRGB(vr,ep(s)),n.buffers.color.setClear(vr.r,vr.g,vr.b,y,r)}return{getClearColor:function(){return o},setClearColor:function(M,y=1){o.set(M),l=y,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,g(o,l)},render:p,addToRenderList:v}}function D_(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let a=i,r=!1;function o(x,R,F,I,k){let H=!1;const z=f(I,F,R);a!==z&&(a=z,c(a.object)),H=u(x,I,F,k),H&&m(x,I,F,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(H||r)&&(r=!1,_(x,R,F,I),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function c(x){return s.bindVertexArray(x)}function h(x){return s.deleteVertexArray(x)}function f(x,R,F){const I=F.wireframe===!0;let k=n[x.id];k===void 0&&(k={},n[x.id]=k);let H=k[R.id];H===void 0&&(H={},k[R.id]=H);let z=H[I];return z===void 0&&(z=d(l()),H[I]=z),z}function d(x){const R=[],F=[],I=[];for(let k=0;k<e;k++)R[k]=0,F[k]=0,I[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:I,object:x,attributes:{},index:null}}function u(x,R,F,I){const k=a.attributes,H=R.attributes;let z=0;const Q=F.getAttributes();for(const G in Q)if(Q[G].location>=0){const pt=k[G];let Z=H[G];if(Z===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(Z=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(Z=x.instanceColor)),pt===void 0||pt.attribute!==Z||Z&&pt.data!==Z.data)return!0;z++}return a.attributesNum!==z||a.index!==I}function m(x,R,F,I){const k={},H=R.attributes;let z=0;const Q=F.getAttributes();for(const G in Q)if(Q[G].location>=0){let pt=H[G];pt===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(pt=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(pt=x.instanceColor));const Z={};Z.attribute=pt,pt&&pt.data&&(Z.data=pt.data),k[G]=Z,z++}a.attributes=k,a.attributesNum=z,a.index=I}function p(){const x=a.newAttributes;for(let R=0,F=x.length;R<F;R++)x[R]=0}function v(x){g(x,0)}function g(x,R){const F=a.newAttributes,I=a.enabledAttributes,k=a.attributeDivisors;F[x]=1,I[x]===0&&(s.enableVertexAttribArray(x),I[x]=1),k[x]!==R&&(s.vertexAttribDivisor(x,R),k[x]=R)}function M(){const x=a.newAttributes,R=a.enabledAttributes;for(let F=0,I=R.length;F<I;F++)R[F]!==x[F]&&(s.disableVertexAttribArray(F),R[F]=0)}function y(x,R,F,I,k,H,z){z===!0?s.vertexAttribIPointer(x,R,F,k,H):s.vertexAttribPointer(x,R,F,I,k,H)}function _(x,R,F,I){p();const k=I.attributes,H=F.getAttributes(),z=R.defaultAttributeValues;for(const Q in H){const G=H[Q];if(G.location>=0){let rt=k[Q];if(rt===void 0&&(Q==="instanceMatrix"&&x.instanceMatrix&&(rt=x.instanceMatrix),Q==="instanceColor"&&x.instanceColor&&(rt=x.instanceColor)),rt!==void 0){const pt=rt.normalized,Z=rt.itemSize,ut=t.get(rt);if(ut===void 0)continue;const Ct=ut.buffer,X=ut.type,Y=ut.bytesPerElement,ot=X===s.INT||X===s.UNSIGNED_INT||rt.gpuType===eh;if(rt.isInterleavedBufferAttribute){const nt=rt.data,Mt=nt.stride,Tt=rt.offset;if(nt.isInstancedInterleavedBuffer){for(let Dt=0;Dt<G.locationSize;Dt++)g(G.location+Dt,nt.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Dt=0;Dt<G.locationSize;Dt++)v(G.location+Dt);s.bindBuffer(s.ARRAY_BUFFER,Ct);for(let Dt=0;Dt<G.locationSize;Dt++)y(G.location+Dt,Z/G.locationSize,X,pt,Mt*Y,(Tt+Z/G.locationSize*Dt)*Y,ot)}else{if(rt.isInstancedBufferAttribute){for(let nt=0;nt<G.locationSize;nt++)g(G.location+nt,rt.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let nt=0;nt<G.locationSize;nt++)v(G.location+nt);s.bindBuffer(s.ARRAY_BUFFER,Ct);for(let nt=0;nt<G.locationSize;nt++)y(G.location+nt,Z/G.locationSize,X,pt,Z*Y,Z/G.locationSize*nt*Y,ot)}}else if(z!==void 0){const pt=z[Q];if(pt!==void 0)switch(pt.length){case 2:s.vertexAttrib2fv(G.location,pt);break;case 3:s.vertexAttrib3fv(G.location,pt);break;case 4:s.vertexAttrib4fv(G.location,pt);break;default:s.vertexAttrib1fv(G.location,pt)}}}}M()}function L(){C();for(const x in n){const R=n[x];for(const F in R){const I=R[F];for(const k in I)h(I[k].object),delete I[k];delete R[F]}delete n[x]}}function E(x){if(n[x.id]===void 0)return;const R=n[x.id];for(const F in R){const I=R[F];for(const k in I)h(I[k].object),delete I[k];delete R[F]}delete n[x.id]}function T(x){for(const R in n){const F=n[R];if(F[x.id]===void 0)continue;const I=F[x.id];for(const k in I)h(I[k].object),delete I[k];delete F[x.id]}}function C(){S(),r=!0,a!==i&&(a=i,c(a.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:p,enableAttribute:v,disableUnusedAttributes:M}}function k_(s,t,e){let n;function i(c){n=c}function a(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,f){f!==0&&(s.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let u=0;for(let m=0;m<f;m++)u+=h[m];e.update(u,n,1)}function l(c,h,f,d){if(f===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<c.length;m++)r(c[m],h[m],d[m]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let m=0;for(let p=0;p<f;p++)m+=h[p]*d[p];e.update(m,n,1)}}this.setMode=i,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function U_(s,t,e,n){let i;function a(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){return!(T!==fn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const C=T===Xa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==li&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==bn&&!C)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_TEXTURE_SIZE),v=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:p,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:L,maxSamples:E}}function N_(s){const t=this;let e=null,n=0,i=!1,a=!1;const r=new Ji,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const u=f.length!==0||d||n!==0||i;return i=d,n=f.length,u},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){const m=f.clippingPlanes,p=f.clipIntersection,v=f.clipShadows,g=s.get(f);if(!i||m===null||m.length===0||a&&!v)a?h(null):c();else{const M=a?0:n,y=M*4;let _=g.clippingState||null;l.value=_,_=h(m,d,y,u);for(let L=0;L!==y;++L)_[L]=e[L];g.clippingState=_,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,m){const p=f!==null?f.length:0;let v=null;if(p!==0){if(v=l.value,m!==!0||v===null){const g=u+p*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(v===null||v.length<g)&&(v=new Float32Array(g));for(let y=0,_=u;y!==p;++y,_+=4)r.copy(f[y]).applyMatrix4(M,o),r.normal.toArray(v,_),v[_+3]=r.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,v}}function F_(s){let t=new WeakMap;function e(r,o){return o===ao?r.mapping=ia:o===ec&&(r.mapping=sa),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===ao||o===ec)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Y0(l.height);return c.fromEquirectangularTexture(s,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const o=r.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}class ap extends np{constructor(t=-1,e=1,n=1,i=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const qs=4,uu=[.125,.215,.35,.446,.526,.582],es=20,Jo=new ap,du=new xt;let Qo=null,tl=0,el=0,nl=!1;const Qi=(1+Math.sqrt(5))/2,As=1/Qi,fu=[new A(-Qi,As,0),new A(Qi,As,0),new A(-As,0,Qi),new A(As,0,Qi),new A(0,Qi,-As),new A(0,Qi,As),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class Lc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Qo=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,i,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qo,tl,el),this._renderer.xr.enabled=nl,t.scissorTest=!1,_r(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ia||t.mapping===sa?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qo=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Xa,format:fn,colorSpace:ha,depthBuffer:!1},i=pu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pu(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=O_(a)),this._blurMaterial=B_(a,t,e)}return i}_compileMaterial(t){const e=new Ot(this._lodPlanes[0],t);this._renderer.compile(e,Jo)}_sceneToCubeUV(t,e,n,i){const o=new qe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(du),h.toneMapping=Ui,h.autoClear=!1;const u=new Ue({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),m=new Ot(new on,u);let p=!1;const v=t.background;v?v.isColor&&(u.color.copy(v),t.background=null,p=!0):(u.color.copy(du),p=!0);for(let g=0;g<6;g++){const M=g%3;M===0?(o.up.set(0,l[g],0),o.lookAt(c[g],0,0)):M===1?(o.up.set(0,0,l[g]),o.lookAt(0,c[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,c[g]));const y=this._cubeSize;_r(i,M*y,g>2?y:0,y,y),h.setRenderTarget(i),p&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ia||t.mapping===sa;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mu());const a=i?this._cubemapMaterial:this._equirectMaterial,r=new Ot(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;_r(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Jo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let a=1;a<i;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=fu[(i-a-1)%fu.length];this._blur(t,a-1,a,r,o)}e.autoClear=n}_blur(t,e,n,i,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",a),this._halfBlur(r,t,n,n,i,"longitudinal",a)}_halfBlur(t,e,n,i,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Ot(this._lodPlanes[i],c),d=c.uniforms,u=this._sizeLods[n]-1,m=isFinite(a)?Math.PI/(2*u):2*Math.PI/(2*es-1),p=a/m,v=isFinite(a)?1+Math.floor(h*p):es;v>es&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${es}`);const g=[];let M=0;for(let T=0;T<es;++T){const C=T/p,S=Math.exp(-C*C/2);g.push(S),T===0?M+=S:T<v&&(M+=2*S)}for(let T=0;T<g.length;T++)g[T]=g[T]/M;d.envMap.value=t.texture,d.samples.value=v,d.weights.value=g,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;const _=this._sizeLods[i],L=3*_*(i>y-qs?i-y+qs:0),E=4*(this._cubeSize-_);_r(e,L,E,3*_,2*_),l.setRenderTarget(e),l.render(f,Jo)}}function O_(s){const t=[],e=[],n=[];let i=s;const a=s-qs+1+uu.length;for(let r=0;r<a;r++){const o=Math.pow(2,i);e.push(o);let l=1/o;r>s-qs?l=uu[r-s+qs-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,m=6,p=3,v=2,g=1,M=new Float32Array(p*m*u),y=new Float32Array(v*m*u),_=new Float32Array(g*m*u);for(let E=0;E<u;E++){const T=E%3*2/3-1,C=E>2?0:-1,S=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];M.set(S,p*m*E),y.set(d,v*m*E);const x=[E,E,E,E,E,E];_.set(x,g*m*E)}const L=new Te;L.setAttribute("position",new Ge(M,p)),L.setAttribute("uv",new Ge(y,v)),L.setAttribute("faceIndex",new Ge(_,g)),t.push(L),i>qs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function pu(s,t,e){const n=new hs(s,t,e);return n.texture.mapping=Mo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _r(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function B_(s,t,e){const n=new Float32Array(es),i=new A(0,1,0);return new Bi({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function mu(){return new Bi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function gu(){return new Bi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function dh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function z_(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ao||l===ec,h=l===ia||l===sa;if(c||h){let f=t.get(o);const d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Lc(s)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{const u=o.image;return c&&u&&u.height>0||h&&u&&i(u)?(e===null&&(e=new Lc(s)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",a),f.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function H_(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Da("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function V_(s,t,e,n){const i={},a=new WeakMap;function r(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);for(const m in d.morphAttributes){const p=d.morphAttributes[m];for(let v=0,g=p.length;v<g;v++)t.remove(p[v])}d.removeEventListener("dispose",r),delete i[d.id];const u=a.get(d);u&&(t.remove(u),a.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function l(f){const d=f.attributes;for(const m in d)t.update(d[m],s.ARRAY_BUFFER);const u=f.morphAttributes;for(const m in u){const p=u[m];for(let v=0,g=p.length;v<g;v++)t.update(p[v],s.ARRAY_BUFFER)}}function c(f){const d=[],u=f.index,m=f.attributes.position;let p=0;if(u!==null){const M=u.array;p=u.version;for(let y=0,_=M.length;y<_;y+=3){const L=M[y+0],E=M[y+1],T=M[y+2];d.push(L,E,E,T,T,L)}}else if(m!==void 0){const M=m.array;p=m.version;for(let y=0,_=M.length/3-1;y<_;y+=3){const L=y+0,E=y+1,T=y+2;d.push(L,E,E,T,T,L)}}else return;const v=new(Yf(d)?tp:Qf)(d,1);v.version=p;const g=a.get(f);g&&t.remove(g),a.set(f,v)}function h(f){const d=a.get(f);if(d){const u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return a.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function G_(s,t,e){let n;function i(d){n=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,u){s.drawElements(n,u,a,d*r),e.update(u,n,1)}function c(d,u,m){m!==0&&(s.drawElementsInstanced(n,u,a,d*r,m),e.update(u,n,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,a,d,0,m);let v=0;for(let g=0;g<m;g++)v+=u[g];e.update(v,n,1)}function f(d,u,m,p){if(m===0)return;const v=t.get("WEBGL_multi_draw");if(v===null)for(let g=0;g<d.length;g++)c(d[g]/r,u[g],p[g]);else{v.multiDrawElementsInstancedWEBGL(n,u,0,a,d,0,p,0,m);let g=0;for(let M=0;M<m;M++)g+=u[M]*p[M];e.update(g,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function W_(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function $_(s,t,e){const n=new WeakMap,i=new ee;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==f){let S=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let y=0;u===!0&&(y=1),m===!0&&(y=2),p===!0&&(y=3);let _=o.attributes.position.count*y,L=1;_>t.maxTextureSize&&(L=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const E=new Float32Array(_*L*4*f),T=new Kf(E,_,L,f);T.type=bn,T.needsUpdate=!0;const C=y*4;for(let x=0;x<f;x++){const R=v[x],F=g[x],I=M[x],k=_*L*4*x;for(let H=0;H<R.count;H++){const z=H*C;u===!0&&(i.fromBufferAttribute(R,H),E[k+z+0]=i.x,E[k+z+1]=i.y,E[k+z+2]=i.z,E[k+z+3]=0),m===!0&&(i.fromBufferAttribute(F,H),E[k+z+4]=i.x,E[k+z+5]=i.y,E[k+z+6]=i.z,E[k+z+7]=0),p===!0&&(i.fromBufferAttribute(I,H),E[k+z+8]=i.x,E[k+z+9]=i.y,E[k+z+10]=i.z,E[k+z+11]=I.itemSize===4?i.w:1)}}d={count:f,texture:T,size:new kt(_,L)},n.set(o,d),o.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let u=0;for(let p=0;p<c.length;p++)u+=c[p];const m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:a}}function X_(s,t,e,n){let i=new WeakMap;function a(l){const c=n.render.frame,h=l.geometry,f=t.get(l,h);if(i.get(f)!==c&&(t.update(f),i.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return f}function r(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:r}}class rp extends Fe{constructor(t,e,n,i,a,r,o,l,c,h=Qs){if(h!==Qs&&h!==ra)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Qs&&(n=cs),n===void 0&&h===ra&&(n=aa),super(null,i,a,r,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:rn,this.minFilter=l!==void 0?l:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const op=new Fe,vu=new rp(1,1),lp=new Kf,cp=new I0,hp=new ip,_u=[],xu=[],yu=new Float32Array(16),Mu=new Float32Array(9),Su=new Float32Array(4);function ua(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let a=_u[i];if(a===void 0&&(a=new Float32Array(i),_u[i]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function Ee(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ae(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function wo(s,t){let e=xu[t];e===void 0&&(e=new Int32Array(t),xu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function q_(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Y_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2fv(this.addr,t),Ae(e,t)}}function j_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;s.uniform3fv(this.addr,t),Ae(e,t)}}function K_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4fv(this.addr,t),Ae(e,t)}}function Z_(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,n))return;Su.set(n),s.uniformMatrix2fv(this.addr,!1,Su),Ae(e,n)}}function J_(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,n))return;Mu.set(n),s.uniformMatrix3fv(this.addr,!1,Mu),Ae(e,n)}}function Q_(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Ee(e,n))return;yu.set(n),s.uniformMatrix4fv(this.addr,!1,yu),Ae(e,n)}}function tx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function ex(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2iv(this.addr,t),Ae(e,t)}}function nx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;s.uniform3iv(this.addr,t),Ae(e,t)}}function ix(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4iv(this.addr,t),Ae(e,t)}}function sx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ax(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;s.uniform2uiv(this.addr,t),Ae(e,t)}}function rx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;s.uniform3uiv(this.addr,t),Ae(e,t)}}function ox(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;s.uniform4uiv(this.addr,t),Ae(e,t)}}function lx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let a;this.type===s.SAMPLER_2D_SHADOW?(vu.compareFunction=qf,a=vu):a=op,e.setTexture2D(t||a,i)}function cx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||cp,i)}function hx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||hp,i)}function ux(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||lp,i)}function dx(s){switch(s){case 5126:return q_;case 35664:return Y_;case 35665:return j_;case 35666:return K_;case 35674:return Z_;case 35675:return J_;case 35676:return Q_;case 5124:case 35670:return tx;case 35667:case 35671:return ex;case 35668:case 35672:return nx;case 35669:case 35673:return ix;case 5125:return sx;case 36294:return ax;case 36295:return rx;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return ux}}function fx(s,t){s.uniform1fv(this.addr,t)}function px(s,t){const e=ua(t,this.size,2);s.uniform2fv(this.addr,e)}function mx(s,t){const e=ua(t,this.size,3);s.uniform3fv(this.addr,e)}function gx(s,t){const e=ua(t,this.size,4);s.uniform4fv(this.addr,e)}function vx(s,t){const e=ua(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function _x(s,t){const e=ua(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function xx(s,t){const e=ua(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function yx(s,t){s.uniform1iv(this.addr,t)}function Mx(s,t){s.uniform2iv(this.addr,t)}function Sx(s,t){s.uniform3iv(this.addr,t)}function bx(s,t){s.uniform4iv(this.addr,t)}function wx(s,t){s.uniform1uiv(this.addr,t)}function Tx(s,t){s.uniform2uiv(this.addr,t)}function Ex(s,t){s.uniform3uiv(this.addr,t)}function Ax(s,t){s.uniform4uiv(this.addr,t)}function Rx(s,t,e){const n=this.cache,i=t.length,a=wo(e,i);Ee(n,a)||(s.uniform1iv(this.addr,a),Ae(n,a));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||op,a[r])}function Cx(s,t,e){const n=this.cache,i=t.length,a=wo(e,i);Ee(n,a)||(s.uniform1iv(this.addr,a),Ae(n,a));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||cp,a[r])}function Px(s,t,e){const n=this.cache,i=t.length,a=wo(e,i);Ee(n,a)||(s.uniform1iv(this.addr,a),Ae(n,a));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||hp,a[r])}function Lx(s,t,e){const n=this.cache,i=t.length,a=wo(e,i);Ee(n,a)||(s.uniform1iv(this.addr,a),Ae(n,a));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||lp,a[r])}function Ix(s){switch(s){case 5126:return fx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return vx;case 35675:return _x;case 35676:return xx;case 5124:case 35670:return yx;case 35667:case 35671:return Mx;case 35668:case 35672:return Sx;case 35669:case 35673:return bx;case 5125:return wx;case 36294:return Tx;case 36295:return Ex;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return Lx}}class Dx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dx(e.type)}}class kx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ix(e.type)}}class Ux{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let a=0,r=i.length;a!==r;++a){const o=i[a];o.setValue(t,e[o.id],n)}}}const il=/(\w+)(\])?(\[|\.)?/g;function bu(s,t){s.seq.push(t),s.map[t.id]=t}function Nx(s,t,e){const n=s.name,i=n.length;for(il.lastIndex=0;;){const a=il.exec(n),r=il.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===i){bu(e,c===void 0?new Dx(o,s,t):new kx(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new Ux(o),bu(e,f)),e=f}}}class Jr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const a=t.getActiveUniform(e,i),r=t.getUniformLocation(e,a.name);Nx(a,r,this)}}setValue(t,e,n,i){const a=this.map[e];a!==void 0&&a.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,a=t.length;i!==a;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function wu(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Fx=37297;let Ox=0;function Bx(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=i;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const Tu=new Ht;function zx(s){Jt._getMatrix(Tu,Jt.workingColorSpace,s);const t=`mat3( ${Tu.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(s)){case So:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Eu(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const a=/ERROR: 0:(\d+)/.exec(i);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+i+`

`+Bx(s.getShaderSource(t),r)}else return i}function Hx(s,t){const e=zx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Vx(s,t){let e;switch(t){case zm:e="Linear";break;case Hm:e="Reinhard";break;case Vm:e="Cineon";break;case th:e="ACESFilmic";break;case Wm:e="AgX";break;case $m:e="Neutral";break;case Gm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const xr=new A;function Gx(){Jt.getLuminanceCoefficients(xr);const s=xr.x.toFixed(4),t=xr.y.toFixed(4),e=xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function $x(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xx(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const a=s.getActiveAttrib(t,i),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function ka(s){return s!==""}function Au(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ru(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ic(s){return s.replace(qx,jx)}const Yx=new Map;function jx(s,t){let e=Wt[t];if(e===void 0){const n=Yx.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ic(e)}const Kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cu(s){return s.replace(Kx,Zx)}function Zx(s,t,e,n){let i="";for(let a=parseInt(t);a<parseInt(e);a++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function Pu(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Jx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Uf?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Nf?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Qn&&(t="SHADOWMAP_TYPE_VSM"),t}function Qx(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ia:case sa:t="ENVMAP_TYPE_CUBE";break;case Mo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ty(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case sa:t="ENVMAP_MODE_REFRACTION";break}return t}function ey(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Qc:t="ENVMAP_BLENDING_MULTIPLY";break;case Om:t="ENVMAP_BLENDING_MIX";break;case Bm:t="ENVMAP_BLENDING_ADD";break}return t}function ny(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function iy(s,t,e,n){const i=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Jx(e),c=Qx(e),h=ty(e),f=ey(e),d=ny(e),u=Wx(e),m=$x(a),p=i.createProgram();let v,g,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ka).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ka).join(`
`),g.length>0&&(g+=`
`)):(v=[Pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),g=[Pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Ui?Vx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Hx("linearToOutputTexel",e.outputColorSpace),Gx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ka).join(`
`)),r=Ic(r),r=Au(r,e),r=Ru(r,e),o=Ic(o),o=Au(o,e),o=Ru(o,e),r=Cu(r),o=Cu(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const y=M+v+r,_=M+g+o,L=wu(i,i.VERTEX_SHADER,y),E=wu(i,i.FRAGMENT_SHADER,_);i.attachShader(p,L),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function T(R){if(s.debug.checkShaderErrors){const F=i.getProgramInfoLog(p).trim(),I=i.getShaderInfoLog(L).trim(),k=i.getShaderInfoLog(E).trim();let H=!0,z=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,L,E);else{const Q=Eu(i,L,"vertex"),G=Eu(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+Q+`
`+G)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(I===""||k==="")&&(z=!1);z&&(R.diagnostics={runnable:H,programLog:F,vertexShader:{log:I,prefix:v},fragmentShader:{log:k,prefix:g}})}i.deleteShader(L),i.deleteShader(E),C=new Jr(i,p),S=Xx(i,p)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(p,Fx)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ox++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=L,this.fragmentShader=E,this}let sy=0;class ay{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ry(t),e.set(t,n)),n}}class ry{constructor(t){this.id=sy++,this.code=t,this.usedTimes=0}}function oy(s,t,e,n,i,a,r){const o=new Zf,l=new ay,c=new Set,h=[],f=i.logarithmicDepthBuffer,d=i.vertexTextures;let u=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(S){return c.add(S),S===0?"uv":`uv${S}`}function v(S,x,R,F,I){const k=F.fog,H=I.geometry,z=S.isMeshStandardMaterial?F.environment:null,Q=(S.isMeshStandardMaterial?e:t).get(S.envMap||z),G=Q&&Q.mapping===Mo?Q.image.height:null,rt=m[S.type];S.precision!==null&&(u=i.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));const pt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Z=pt!==void 0?pt.length:0;let ut=0;H.morphAttributes.position!==void 0&&(ut=1),H.morphAttributes.normal!==void 0&&(ut=2),H.morphAttributes.color!==void 0&&(ut=3);let Ct,X,Y,ot;if(rt){const oe=Nn[rt];Ct=oe.vertexShader,X=oe.fragmentShader}else Ct=S.vertexShader,X=S.fragmentShader,l.update(S),Y=l.getVertexShaderID(S),ot=l.getFragmentShaderID(S);const nt=s.getRenderTarget(),Mt=s.state.buffers.depth.getReversed(),Tt=I.isInstancedMesh===!0,Dt=I.isBatchedMesh===!0,he=!!S.map,Nt=!!S.matcap,Qt=!!Q,U=!!S.aoMap,We=!!S.lightMap,Xt=!!S.bumpMap,$t=!!S.normalMap,Pt=!!S.displacementMap,re=!!S.emissiveMap,Et=!!S.metalnessMap,P=!!S.roughnessMap,b=S.anisotropy>0,V=S.clearcoat>0,K=S.dispersion>0,tt=S.iridescence>0,D=S.sheen>0,st=S.transmission>0,at=b&&!!S.anisotropyMap,ct=V&&!!S.clearcoatMap,Vt=V&&!!S.clearcoatNormalMap,et=V&&!!S.clearcoatRoughnessMap,_t=tt&&!!S.iridescenceMap,Lt=tt&&!!S.iridescenceThicknessMap,Ut=D&&!!S.sheenColorMap,yt=D&&!!S.sheenRoughnessMap,Kt=!!S.specularMap,Gt=!!S.specularColorMap,de=!!S.specularIntensityMap,N=st&&!!S.transmissionMap,ft=st&&!!S.thicknessMap,q=!!S.gradientMap,J=!!S.alphaMap,vt=S.alphaTest>0,mt=!!S.alphaHash,Bt=!!S.extensions;let _e=Ui;S.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(_e=s.toneMapping);const Oe={shaderID:rt,shaderType:S.type,shaderName:S.name,vertexShader:Ct,fragmentShader:X,defines:S.defines,customVertexShaderID:Y,customFragmentShaderID:ot,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:Dt,batchingColor:Dt&&I._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&I.instanceColor!==null,instancingMorph:Tt&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:nt===null?s.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ha,alphaToCoverage:!!S.alphaToCoverage,map:he,matcap:Nt,envMap:Qt,envMapMode:Qt&&Q.mapping,envMapCubeUVHeight:G,aoMap:U,lightMap:We,bumpMap:Xt,normalMap:$t,displacementMap:d&&Pt,emissiveMap:re,normalMapObjectSpace:$t&&S.normalMapType===t0,normalMapTangentSpace:$t&&S.normalMapType===ch,metalnessMap:Et,roughnessMap:P,anisotropy:b,anisotropyMap:at,clearcoat:V,clearcoatMap:ct,clearcoatNormalMap:Vt,clearcoatRoughnessMap:et,dispersion:K,iridescence:tt,iridescenceMap:_t,iridescenceThicknessMap:Lt,sheen:D,sheenColorMap:Ut,sheenRoughnessMap:yt,specularMap:Kt,specularColorMap:Gt,specularIntensityMap:de,transmission:st,transmissionMap:N,thicknessMap:ft,gradientMap:q,opaque:S.transparent===!1&&S.blending===Js&&S.alphaToCoverage===!1,alphaMap:J,alphaTest:vt,alphaHash:mt,combine:S.combine,mapUv:he&&p(S.map.channel),aoMapUv:U&&p(S.aoMap.channel),lightMapUv:We&&p(S.lightMap.channel),bumpMapUv:Xt&&p(S.bumpMap.channel),normalMapUv:$t&&p(S.normalMap.channel),displacementMapUv:Pt&&p(S.displacementMap.channel),emissiveMapUv:re&&p(S.emissiveMap.channel),metalnessMapUv:Et&&p(S.metalnessMap.channel),roughnessMapUv:P&&p(S.roughnessMap.channel),anisotropyMapUv:at&&p(S.anisotropyMap.channel),clearcoatMapUv:ct&&p(S.clearcoatMap.channel),clearcoatNormalMapUv:Vt&&p(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&p(S.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&p(S.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&p(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&p(S.sheenColorMap.channel),sheenRoughnessMapUv:yt&&p(S.sheenRoughnessMap.channel),specularMapUv:Kt&&p(S.specularMap.channel),specularColorMapUv:Gt&&p(S.specularColorMap.channel),specularIntensityMapUv:de&&p(S.specularIntensityMap.channel),transmissionMapUv:N&&p(S.transmissionMap.channel),thicknessMapUv:ft&&p(S.thicknessMap.channel),alphaMapUv:J&&p(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&($t||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!H.attributes.uv&&(he||J),fog:!!k,useFog:S.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Mt,skinning:I.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ut,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:_e,decodeVideoTexture:he&&S.map.isVideoTexture===!0&&Jt.getTransfer(S.map.colorSpace)===ue,decodeVideoTextureEmissive:re&&S.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(S.emissiveMap.colorSpace)===ue,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ne,flipSided:S.side===Ye,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Bt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&S.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function g(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)x.push(R),x.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(M(x,S),y(x,S),x.push(s.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function M(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function y(S,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){const x=m[S.type];let R;if(x){const F=Nn[x];R=W0.clone(F.uniforms)}else R=S.uniforms;return R}function L(S,x){let R;for(let F=0,I=h.length;F<I;F++){const k=h[F];if(k.cacheKey===x){R=k,++R.usedTimes;break}}return R===void 0&&(R=new iy(s,x,S,a),h.push(R)),R}function E(S){if(--S.usedTimes===0){const x=h.indexOf(S);h[x]=h[h.length-1],h.pop(),S.destroy()}}function T(S){l.remove(S)}function C(){l.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:_,acquireProgram:L,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:C}}function ly(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function n(r){s.delete(r)}function i(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:a}}function cy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Lu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Iu(){const s=[];let t=0;const e=[],n=[],i=[];function a(){t=0,e.length=0,n.length=0,i.length=0}function r(f,d,u,m,p,v){let g=s[t];return g===void 0?(g={id:f.id,object:f,geometry:d,material:u,groupOrder:m,renderOrder:f.renderOrder,z:p,group:v},s[t]=g):(g.id=f.id,g.object=f,g.geometry=d,g.material=u,g.groupOrder=m,g.renderOrder=f.renderOrder,g.z=p,g.group=v),t++,g}function o(f,d,u,m,p,v){const g=r(f,d,u,m,p,v);u.transmission>0?n.push(g):u.transparent===!0?i.push(g):e.push(g)}function l(f,d,u,m,p,v){const g=r(f,d,u,m,p,v);u.transmission>0?n.unshift(g):u.transparent===!0?i.unshift(g):e.unshift(g)}function c(f,d){e.length>1&&e.sort(f||cy),n.length>1&&n.sort(d||Lu),i.length>1&&i.sort(d||Lu)}function h(){for(let f=t,d=s.length;f<d;f++){const u=s[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:a,push:o,unshift:l,finish:h,sort:c}}function hy(){let s=new WeakMap;function t(n,i){const a=s.get(n);let r;return a===void 0?(r=new Iu,s.set(n,[r])):i>=a.length?(r=new Iu,a.push(r)):r=a[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function uy(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new xt};break;case"SpotLight":e={position:new A,direction:new A,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new A,halfWidth:new A,halfHeight:new A};break}return s[t.id]=e,e}}}function dy(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let fy=0;function py(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function my(s){const t=new uy,e=dy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);const i=new A,a=new It,r=new It;function o(c){let h=0,f=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let u=0,m=0,p=0,v=0,g=0,M=0,y=0,_=0,L=0,E=0,T=0;c.sort(py);for(let S=0,x=c.length;S<x;S++){const R=c[S],F=R.color,I=R.intensity,k=R.distance,H=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=F.r*I,f+=F.g*I,d+=F.b*I;else if(R.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(R.sh.coefficients[z],I);T++}else if(R.isDirectionalLight){const z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Q=R.shadow,G=e.get(R);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.directionalShadow[u]=G,n.directionalShadowMap[u]=H,n.directionalShadowMatrix[u]=R.shadow.matrix,M++}n.directional[u]=z,u++}else if(R.isSpotLight){const z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(F).multiplyScalar(I),z.distance=k,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,n.spot[p]=z;const Q=R.shadow;if(R.map&&(n.spotLightMap[L]=R.map,L++,Q.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[p]=Q.matrix,R.castShadow){const G=e.get(R);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.spotShadow[p]=G,n.spotShadowMap[p]=H,_++}p++}else if(R.isRectAreaLight){const z=t.get(R);z.color.copy(F).multiplyScalar(I),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),n.rectArea[v]=z,v++}else if(R.isPointLight){const z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){const Q=R.shadow,G=e.get(R);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=R.shadow.matrix,y++}n.point[m]=z,m++}else if(R.isHemisphereLight){const z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(I),z.groundColor.copy(R.groundColor).multiplyScalar(I),n.hemi[g]=z,g++}}v>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==u||C.pointLength!==m||C.spotLength!==p||C.rectAreaLength!==v||C.hemiLength!==g||C.numDirectionalShadows!==M||C.numPointShadows!==y||C.numSpotShadows!==_||C.numSpotMaps!==L||C.numLightProbes!==T)&&(n.directional.length=u,n.spot.length=p,n.rectArea.length=v,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+L-E,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,C.directionalLength=u,C.pointLength=m,C.spotLength=p,C.rectAreaLength=v,C.hemiLength=g,C.numDirectionalShadows=M,C.numPointShadows=y,C.numSpotShadows=_,C.numSpotMaps=L,C.numLightProbes=T,n.version=fy++)}function l(c,h){let f=0,d=0,u=0,m=0,p=0;const v=h.matrixWorldInverse;for(let g=0,M=c.length;g<M;g++){const y=c[g];if(y.isDirectionalLight){const _=n.directional[f];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(v),f++}else if(y.isSpotLight){const _=n.spot[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(v),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(v),u++}else if(y.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(v),r.identity(),a.copy(y.matrixWorld),a.premultiply(v),r.extractRotation(a),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),m++}else if(y.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(v),d++}else if(y.isHemisphereLight){const _=n.hemi[p];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(v),p++}}}return{setup:o,setupView:l,state:n}}function Du(s){const t=new my(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function a(h){e.push(h)}function r(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function gy(s){let t=new WeakMap;function e(i,a=0){const r=t.get(i);let o;return r===void 0?(o=new Du(s),t.set(i,[o])):a>=r.length?(o=new Du(s),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class vy extends di{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Jm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class _y extends di{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function My(s,t,e){let n=new uh;const i=new kt,a=new kt,r=new ee,o=new vy({depthPacking:Qm}),l=new _y,c={},h=e.maxTextureSize,f={[Oi]:Ye,[Ye]:Oi,[Ne]:Ne},d=new Bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:xy,fragmentShader:yy}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const m=new Te;m.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const p=new Ot(m,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uf;let g=this.type;this.render=function(E,T,C){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;const S=s.getRenderTarget(),x=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),F=s.state;F.setBlending(ki),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const I=g!==Qn&&this.type===Qn,k=g===Qn&&this.type!==Qn;for(let H=0,z=E.length;H<z;H++){const Q=E[H],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const rt=G.getFrameExtents();if(i.multiply(rt),a.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(a.x=Math.floor(h/rt.x),i.x=a.x*rt.x,G.mapSize.x=a.x),i.y>h&&(a.y=Math.floor(h/rt.y),i.y=a.y*rt.y,G.mapSize.y=a.y)),G.map===null||I===!0||k===!0){const Z=this.type!==Qn?{minFilter:rn,magFilter:rn}:{};G.map!==null&&G.map.dispose(),G.map=new hs(i.x,i.y,Z),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const pt=G.getViewportCount();for(let Z=0;Z<pt;Z++){const ut=G.getViewport(Z);r.set(a.x*ut.x,a.y*ut.y,a.x*ut.z,a.y*ut.w),F.viewport(r),G.updateMatrices(Q,Z),n=G.getFrustum(),_(T,C,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===Qn&&M(G,C),G.needsUpdate=!1}g=this.type,v.needsUpdate=!1,s.setRenderTarget(S,x,R)};function M(E,T){const C=t.update(p);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new hs(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(T,null,C,d,p,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(T,null,C,u,p,null)}function y(E,T,C,S){let x=null;const R=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)x=R;else if(x=C.isPointLight===!0?l:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const F=x.uuid,I=T.uuid;let k=c[F];k===void 0&&(k={},c[F]=k);let H=k[I];H===void 0&&(H=x.clone(),k[I]=H,T.addEventListener("dispose",L)),x=H}if(x.visible=T.visible,x.wireframe=T.wireframe,S===Qn?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:f[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const F=s.properties.get(x);F.light=C}return x}function _(E,T,C,S,x){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===Qn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);const I=t.update(E),k=E.material;if(Array.isArray(k)){const H=I.groups;for(let z=0,Q=H.length;z<Q;z++){const G=H[z],rt=k[G.materialIndex];if(rt&&rt.visible){const pt=y(E,rt,S,x);E.onBeforeShadow(s,E,T,C,I,pt,G),s.renderBufferDirect(C,null,I,pt,E,G),E.onAfterShadow(s,E,T,C,I,pt,G)}}}else if(k.visible){const H=y(E,k,S,x);E.onBeforeShadow(s,E,T,C,I,H,null),s.renderBufferDirect(C,null,I,H,E,null),E.onAfterShadow(s,E,T,C,I,H,null)}}const F=E.children;for(let I=0,k=F.length;I<k;I++)_(F[I],T,C,S,x)}function L(E){E.target.removeEventListener("dispose",L);for(const C in c){const S=c[C],x=E.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const Sy={[Yl]:jl,[Kl]:Ql,[Zl]:tc,[na]:Jl,[jl]:Yl,[Ql]:Kl,[tc]:Zl,[Jl]:na};function by(s,t){function e(){let N=!1;const ft=new ee;let q=null;const J=new ee(0,0,0,0);return{setMask:function(vt){q!==vt&&!N&&(s.colorMask(vt,vt,vt,vt),q=vt)},setLocked:function(vt){N=vt},setClear:function(vt,mt,Bt,_e,Oe){Oe===!0&&(vt*=_e,mt*=_e,Bt*=_e),ft.set(vt,mt,Bt,_e),J.equals(ft)===!1&&(s.clearColor(vt,mt,Bt,_e),J.copy(ft))},reset:function(){N=!1,q=null,J.set(-1,0,0,0)}}}function n(){let N=!1,ft=!1,q=null,J=null,vt=null;return{setReversed:function(mt){if(ft!==mt){const Bt=t.get("EXT_clip_control");ft?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);const _e=vt;vt=null,this.setClear(_e)}ft=mt},getReversed:function(){return ft},setTest:function(mt){mt?nt(s.DEPTH_TEST):Mt(s.DEPTH_TEST)},setMask:function(mt){q!==mt&&!N&&(s.depthMask(mt),q=mt)},setFunc:function(mt){if(ft&&(mt=Sy[mt]),J!==mt){switch(mt){case Yl:s.depthFunc(s.NEVER);break;case jl:s.depthFunc(s.ALWAYS);break;case Kl:s.depthFunc(s.LESS);break;case na:s.depthFunc(s.LEQUAL);break;case Zl:s.depthFunc(s.EQUAL);break;case Jl:s.depthFunc(s.GEQUAL);break;case Ql:s.depthFunc(s.GREATER);break;case tc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}J=mt}},setLocked:function(mt){N=mt},setClear:function(mt){vt!==mt&&(ft&&(mt=1-mt),s.clearDepth(mt),vt=mt)},reset:function(){N=!1,q=null,J=null,vt=null,ft=!1}}}function i(){let N=!1,ft=null,q=null,J=null,vt=null,mt=null,Bt=null,_e=null,Oe=null;return{setTest:function(oe){N||(oe?nt(s.STENCIL_TEST):Mt(s.STENCIL_TEST))},setMask:function(oe){ft!==oe&&!N&&(s.stencilMask(oe),ft=oe)},setFunc:function(oe,mn,Bn){(q!==oe||J!==mn||vt!==Bn)&&(s.stencilFunc(oe,mn,Bn),q=oe,J=mn,vt=Bn)},setOp:function(oe,mn,Bn){(mt!==oe||Bt!==mn||_e!==Bn)&&(s.stencilOp(oe,mn,Bn),mt=oe,Bt=mn,_e=Bn)},setLocked:function(oe){N=oe},setClear:function(oe){Oe!==oe&&(s.clearStencil(oe),Oe=oe)},reset:function(){N=!1,ft=null,q=null,J=null,vt=null,mt=null,Bt=null,_e=null,Oe=null}}}const a=new e,r=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},f={},d=new WeakMap,u=[],m=null,p=!1,v=null,g=null,M=null,y=null,_=null,L=null,E=null,T=new xt(0,0,0),C=0,S=!1,x=null,R=null,F=null,I=null,k=null;const H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,Q=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=Q>=2);let rt=null,pt={};const Z=s.getParameter(s.SCISSOR_BOX),ut=s.getParameter(s.VIEWPORT),Ct=new ee().fromArray(Z),X=new ee().fromArray(ut);function Y(N,ft,q,J){const vt=new Uint8Array(4),mt=s.createTexture();s.bindTexture(N,mt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Bt=0;Bt<q;Bt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(ft,0,s.RGBA,1,1,J,0,s.RGBA,s.UNSIGNED_BYTE,vt):s.texImage2D(ft+Bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,vt);return mt}const ot={};ot[s.TEXTURE_2D]=Y(s.TEXTURE_2D,s.TEXTURE_2D,1),ot[s.TEXTURE_CUBE_MAP]=Y(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[s.TEXTURE_2D_ARRAY]=Y(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ot[s.TEXTURE_3D]=Y(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),nt(s.DEPTH_TEST),r.setFunc(na),Xt(!1),$t(Fh),nt(s.CULL_FACE),U(ki);function nt(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function Mt(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function Tt(N,ft){return f[N]!==ft?(s.bindFramebuffer(N,ft),f[N]=ft,N===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=ft),N===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=ft),!0):!1}function Dt(N,ft){let q=u,J=!1;if(N){q=d.get(ft),q===void 0&&(q=[],d.set(ft,q));const vt=N.textures;if(q.length!==vt.length||q[0]!==s.COLOR_ATTACHMENT0){for(let mt=0,Bt=vt.length;mt<Bt;mt++)q[mt]=s.COLOR_ATTACHMENT0+mt;q.length=vt.length,J=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,J=!0);J&&s.drawBuffers(q)}function he(N){return m!==N?(s.useProgram(N),m=N,!0):!1}const Nt={[ts]:s.FUNC_ADD,[Mm]:s.FUNC_SUBTRACT,[Sm]:s.FUNC_REVERSE_SUBTRACT};Nt[bm]=s.MIN,Nt[wm]=s.MAX;const Qt={[Tm]:s.ZERO,[Em]:s.ONE,[Am]:s.SRC_COLOR,[Xl]:s.SRC_ALPHA,[Dm]:s.SRC_ALPHA_SATURATE,[Lm]:s.DST_COLOR,[Cm]:s.DST_ALPHA,[Rm]:s.ONE_MINUS_SRC_COLOR,[ql]:s.ONE_MINUS_SRC_ALPHA,[Im]:s.ONE_MINUS_DST_COLOR,[Pm]:s.ONE_MINUS_DST_ALPHA,[km]:s.CONSTANT_COLOR,[Um]:s.ONE_MINUS_CONSTANT_COLOR,[Nm]:s.CONSTANT_ALPHA,[Fm]:s.ONE_MINUS_CONSTANT_ALPHA};function U(N,ft,q,J,vt,mt,Bt,_e,Oe,oe){if(N===ki){p===!0&&(Mt(s.BLEND),p=!1);return}if(p===!1&&(nt(s.BLEND),p=!0),N!==ym){if(N!==v||oe!==S){if((g!==ts||_!==ts)&&(s.blendEquation(s.FUNC_ADD),g=ts,_=ts),oe)switch(N){case Js:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oh:s.blendFunc(s.ONE,s.ONE);break;case Bh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case zh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Js:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Oh:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Bh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case zh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,y=null,L=null,E=null,T.set(0,0,0),C=0,v=N,S=oe}return}vt=vt||ft,mt=mt||q,Bt=Bt||J,(ft!==g||vt!==_)&&(s.blendEquationSeparate(Nt[ft],Nt[vt]),g=ft,_=vt),(q!==M||J!==y||mt!==L||Bt!==E)&&(s.blendFuncSeparate(Qt[q],Qt[J],Qt[mt],Qt[Bt]),M=q,y=J,L=mt,E=Bt),(_e.equals(T)===!1||Oe!==C)&&(s.blendColor(_e.r,_e.g,_e.b,Oe),T.copy(_e),C=Oe),v=N,S=!1}function We(N,ft){N.side===Ne?Mt(s.CULL_FACE):nt(s.CULL_FACE);let q=N.side===Ye;ft&&(q=!q),Xt(q),N.blending===Js&&N.transparent===!1?U(ki):U(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),a.setMask(N.colorWrite);const J=N.stencilWrite;o.setTest(J),J&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),re(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?nt(s.SAMPLE_ALPHA_TO_COVERAGE):Mt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(N){x!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),x=N)}function $t(N){N!==_m?(nt(s.CULL_FACE),N!==R&&(N===Fh?s.cullFace(s.BACK):N===xm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Mt(s.CULL_FACE),R=N}function Pt(N){N!==F&&(z&&s.lineWidth(N),F=N)}function re(N,ft,q){N?(nt(s.POLYGON_OFFSET_FILL),(I!==ft||k!==q)&&(s.polygonOffset(ft,q),I=ft,k=q)):Mt(s.POLYGON_OFFSET_FILL)}function Et(N){N?nt(s.SCISSOR_TEST):Mt(s.SCISSOR_TEST)}function P(N){N===void 0&&(N=s.TEXTURE0+H-1),rt!==N&&(s.activeTexture(N),rt=N)}function b(N,ft,q){q===void 0&&(rt===null?q=s.TEXTURE0+H-1:q=rt);let J=pt[q];J===void 0&&(J={type:void 0,texture:void 0},pt[q]=J),(J.type!==N||J.texture!==ft)&&(rt!==q&&(s.activeTexture(q),rt=q),s.bindTexture(N,ft||ot[N]),J.type=N,J.texture=ft)}function V(){const N=pt[rt];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function K(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function D(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Vt(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Lt(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ut(N){Ct.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Ct.copy(N))}function yt(N){X.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),X.copy(N))}function Kt(N,ft){let q=c.get(ft);q===void 0&&(q=new WeakMap,c.set(ft,q));let J=q.get(N);J===void 0&&(J=s.getUniformBlockIndex(ft,N.name),q.set(N,J))}function Gt(N,ft){const J=c.get(ft).get(N);l.get(ft)!==J&&(s.uniformBlockBinding(ft,J,N.__bindingPointIndex),l.set(ft,J))}function de(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},rt=null,pt={},f={},d=new WeakMap,u=[],m=null,p=!1,v=null,g=null,M=null,y=null,_=null,L=null,E=null,T=new xt(0,0,0),C=0,S=!1,x=null,R=null,F=null,I=null,k=null,Ct.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:nt,disable:Mt,bindFramebuffer:Tt,drawBuffers:Dt,useProgram:he,setBlending:U,setMaterial:We,setFlipSided:Xt,setCullFace:$t,setLineWidth:Pt,setPolygonOffset:re,setScissorTest:Et,activeTexture:P,bindTexture:b,unbindTexture:V,compressedTexImage2D:K,compressedTexImage3D:tt,texImage2D:_t,texImage3D:Lt,updateUBOMapping:Kt,uniformBlockBinding:Gt,texStorage2D:Vt,texStorage3D:et,texSubImage2D:D,texSubImage3D:st,compressedTexSubImage2D:at,compressedTexSubImage3D:ct,scissor:Ut,viewport:yt,reset:de}}function ku(s,t,e,n){const i=wy(n);switch(e){case Hf:return s*t;case Gf:return s*t;case Wf:return s*t*2;case sh:return s*t/i.components*i.byteLength;case ah:return s*t/i.components*i.byteLength;case $f:return s*t*2/i.components*i.byteLength;case rh:return s*t*2/i.components*i.byteLength;case Vf:return s*t*3/i.components*i.byteLength;case fn:return s*t*4/i.components*i.byteLength;case oh:return s*t*4/i.components*i.byteLength;case qr:case Yr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case jr:case Kr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case sc:case rc:return Math.max(s,16)*Math.max(t,8)/4;case ic:case ac:return Math.max(s,8)*Math.max(t,8)/2;case oc:case lc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case cc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case dc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case fc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case pc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case mc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case gc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case vc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case _c:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case xc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case yc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case bc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Zr:case wc:case Tc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Xf:case Ec:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ac:case Rc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wy(s){switch(s){case li:case Of:return{byteLength:1,components:1};case Ha:case Bf:case Xa:return{byteLength:2,components:1};case nh:case ih:return{byteLength:2,components:4};case cs:case eh:case bn:return{byteLength:4,components:1};case zf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Ty(s,t,e,n,i,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap;let f;const d=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,b){return u?new OffscreenCanvas(P,b):Va("canvas")}function p(P,b,V){let K=1;const tt=Et(P);if((tt.width>V||tt.height>V)&&(K=V/Math.max(tt.width,tt.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const D=Math.floor(K*tt.width),st=Math.floor(K*tt.height);f===void 0&&(f=m(D,st));const at=b?m(D,st):f;return at.width=D,at.height=st,at.getContext("2d").drawImage(P,0,0,D,st),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+D+"x"+st+")."),at}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function v(P){return P.generateMipmaps}function g(P){s.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(P,b,V,K,tt=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let D=b;if(b===s.RED&&(V===s.FLOAT&&(D=s.R32F),V===s.HALF_FLOAT&&(D=s.R16F),V===s.UNSIGNED_BYTE&&(D=s.R8)),b===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(D=s.R8UI),V===s.UNSIGNED_SHORT&&(D=s.R16UI),V===s.UNSIGNED_INT&&(D=s.R32UI),V===s.BYTE&&(D=s.R8I),V===s.SHORT&&(D=s.R16I),V===s.INT&&(D=s.R32I)),b===s.RG&&(V===s.FLOAT&&(D=s.RG32F),V===s.HALF_FLOAT&&(D=s.RG16F),V===s.UNSIGNED_BYTE&&(D=s.RG8)),b===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(D=s.RG8UI),V===s.UNSIGNED_SHORT&&(D=s.RG16UI),V===s.UNSIGNED_INT&&(D=s.RG32UI),V===s.BYTE&&(D=s.RG8I),V===s.SHORT&&(D=s.RG16I),V===s.INT&&(D=s.RG32I)),b===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(D=s.RGB8UI),V===s.UNSIGNED_SHORT&&(D=s.RGB16UI),V===s.UNSIGNED_INT&&(D=s.RGB32UI),V===s.BYTE&&(D=s.RGB8I),V===s.SHORT&&(D=s.RGB16I),V===s.INT&&(D=s.RGB32I)),b===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(D=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(D=s.RGBA16UI),V===s.UNSIGNED_INT&&(D=s.RGBA32UI),V===s.BYTE&&(D=s.RGBA8I),V===s.SHORT&&(D=s.RGBA16I),V===s.INT&&(D=s.RGBA32I)),b===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&(D=s.RGB9_E5),b===s.RGBA){const st=tt?So:Jt.getTransfer(K);V===s.FLOAT&&(D=s.RGBA32F),V===s.HALF_FLOAT&&(D=s.RGBA16F),V===s.UNSIGNED_BYTE&&(D=st===ue?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(D=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(D=s.RGB5_A1)}return(D===s.R16F||D===s.R32F||D===s.RG16F||D===s.RG32F||D===s.RGBA16F||D===s.RGBA32F)&&t.get("EXT_color_buffer_float"),D}function _(P,b){let V;return P?b===null||b===cs||b===aa?V=s.DEPTH24_STENCIL8:b===bn?V=s.DEPTH32F_STENCIL8:b===Ha&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===cs||b===aa?V=s.DEPTH_COMPONENT24:b===bn?V=s.DEPTH_COMPONENT32F:b===Ha&&(V=s.DEPTH_COMPONENT16),V}function L(P,b){return v(P)===!0||P.isFramebufferTexture&&P.minFilter!==rn&&P.minFilter!==Sn?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function E(P){const b=P.target;b.removeEventListener("dispose",E),C(b),b.isVideoTexture&&h.delete(b)}function T(P){const b=P.target;b.removeEventListener("dispose",T),x(b)}function C(P){const b=n.get(P);if(b.__webglInit===void 0)return;const V=P.source,K=d.get(V);if(K){const tt=K[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&S(P),Object.keys(K).length===0&&d.delete(V)}n.remove(P)}function S(P){const b=n.get(P);s.deleteTexture(b.__webglTexture);const V=P.source,K=d.get(V);delete K[b.__cacheKey],r.memory.textures--}function x(P){const b=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let tt=0;tt<b.__webglFramebuffer[K].length;tt++)s.deleteFramebuffer(b.__webglFramebuffer[K][tt]);else s.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)s.deleteFramebuffer(b.__webglFramebuffer[K]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=P.textures;for(let K=0,tt=V.length;K<tt;K++){const D=n.get(V[K]);D.__webglTexture&&(s.deleteTexture(D.__webglTexture),r.memory.textures--),n.remove(V[K])}n.remove(P)}let R=0;function F(){R=0}function I(){const P=R;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),R+=1,P}function k(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function H(P,b){const V=n.get(P);if(P.isVideoTexture&&Pt(P),P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){const K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(V,P,b);return}}e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+b)}function z(P,b){const V=n.get(P);if(P.version>0&&V.__version!==P.version){X(V,P,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+b)}function Q(P,b){const V=n.get(P);if(P.version>0&&V.__version!==P.version){X(V,P,b);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+b)}function G(P,b){const V=n.get(P);if(P.version>0&&V.__version!==P.version){Y(V,P,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+b)}const rt={[ls]:s.REPEAT,[as]:s.CLAMP_TO_EDGE,[nc]:s.MIRRORED_REPEAT},pt={[rn]:s.NEAREST,[qm]:s.NEAREST_MIPMAP_NEAREST,[Qa]:s.NEAREST_MIPMAP_LINEAR,[Sn]:s.LINEAR,[Po]:s.LINEAR_MIPMAP_NEAREST,[rs]:s.LINEAR_MIPMAP_LINEAR},Z={[e0]:s.NEVER,[o0]:s.ALWAYS,[n0]:s.LESS,[qf]:s.LEQUAL,[i0]:s.EQUAL,[r0]:s.GEQUAL,[s0]:s.GREATER,[a0]:s.NOTEQUAL};function ut(P,b){if(b.type===bn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Sn||b.magFilter===Po||b.magFilter===Qa||b.magFilter===rs||b.minFilter===Sn||b.minFilter===Po||b.minFilter===Qa||b.minFilter===rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,rt[b.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,rt[b.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,rt[b.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,pt[b.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,pt[b.minFilter]),b.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Z[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===rn||b.minFilter!==Qa&&b.minFilter!==rs||b.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ct(P,b){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",E));const K=b.source;let tt=d.get(K);tt===void 0&&(tt={},d.set(K,tt));const D=k(b);if(D!==P.__cacheKey){tt[D]===void 0&&(tt[D]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,V=!0),tt[D].usedTimes++;const st=tt[P.__cacheKey];st!==void 0&&(tt[P.__cacheKey].usedTimes--,st.usedTimes===0&&S(b)),P.__cacheKey=D,P.__webglTexture=tt[D].texture}return V}function X(P,b,V){let K=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=s.TEXTURE_3D);const tt=Ct(P,b),D=b.source;e.bindTexture(K,P.__webglTexture,s.TEXTURE0+V);const st=n.get(D);if(D.version!==st.__version||tt===!0){e.activeTexture(s.TEXTURE0+V);const at=Jt.getPrimaries(Jt.workingColorSpace),ct=b.colorSpace===Ai?null:Jt.getPrimaries(b.colorSpace),Vt=b.colorSpace===Ai||at===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let et=p(b.image,!1,i.maxTextureSize);et=re(b,et);const _t=a.convert(b.format,b.colorSpace),Lt=a.convert(b.type);let Ut=y(b.internalFormat,_t,Lt,b.colorSpace,b.isVideoTexture);ut(K,b);let yt;const Kt=b.mipmaps,Gt=b.isVideoTexture!==!0,de=st.__version===void 0||tt===!0,N=D.dataReady,ft=L(b,et);if(b.isDepthTexture)Ut=_(b.format===ra,b.type),de&&(Gt?e.texStorage2D(s.TEXTURE_2D,1,Ut,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,Ut,et.width,et.height,0,_t,Lt,null));else if(b.isDataTexture)if(Kt.length>0){Gt&&de&&e.texStorage2D(s.TEXTURE_2D,ft,Ut,Kt[0].width,Kt[0].height);for(let q=0,J=Kt.length;q<J;q++)yt=Kt[q],Gt?N&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,yt.width,yt.height,_t,Lt,yt.data):e.texImage2D(s.TEXTURE_2D,q,Ut,yt.width,yt.height,0,_t,Lt,yt.data);b.generateMipmaps=!1}else Gt?(de&&e.texStorage2D(s.TEXTURE_2D,ft,Ut,et.width,et.height),N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,et.width,et.height,_t,Lt,et.data)):e.texImage2D(s.TEXTURE_2D,0,Ut,et.width,et.height,0,_t,Lt,et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Gt&&de&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ft,Ut,Kt[0].width,Kt[0].height,et.depth);for(let q=0,J=Kt.length;q<J;q++)if(yt=Kt[q],b.format!==fn)if(_t!==null)if(Gt){if(N)if(b.layerUpdates.size>0){const vt=ku(yt.width,yt.height,b.format,b.type);for(const mt of b.layerUpdates){const Bt=yt.data.subarray(mt*vt/yt.data.BYTES_PER_ELEMENT,(mt+1)*vt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,mt,yt.width,yt.height,1,_t,Bt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,yt.width,yt.height,et.depth,_t,yt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,q,Ut,yt.width,yt.height,et.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?N&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,yt.width,yt.height,et.depth,_t,Lt,yt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,q,Ut,yt.width,yt.height,et.depth,0,_t,Lt,yt.data)}else{Gt&&de&&e.texStorage2D(s.TEXTURE_2D,ft,Ut,Kt[0].width,Kt[0].height);for(let q=0,J=Kt.length;q<J;q++)yt=Kt[q],b.format!==fn?_t!==null?Gt?N&&e.compressedTexSubImage2D(s.TEXTURE_2D,q,0,0,yt.width,yt.height,_t,yt.data):e.compressedTexImage2D(s.TEXTURE_2D,q,Ut,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?N&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,yt.width,yt.height,_t,Lt,yt.data):e.texImage2D(s.TEXTURE_2D,q,Ut,yt.width,yt.height,0,_t,Lt,yt.data)}else if(b.isDataArrayTexture)if(Gt){if(de&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ft,Ut,et.width,et.height,et.depth),N)if(b.layerUpdates.size>0){const q=ku(et.width,et.height,b.format,b.type);for(const J of b.layerUpdates){const vt=et.data.subarray(J*q/et.data.BYTES_PER_ELEMENT,(J+1)*q/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,J,et.width,et.height,1,_t,Lt,vt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,_t,Lt,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ut,et.width,et.height,et.depth,0,_t,Lt,et.data);else if(b.isData3DTexture)Gt?(de&&e.texStorage3D(s.TEXTURE_3D,ft,Ut,et.width,et.height,et.depth),N&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,_t,Lt,et.data)):e.texImage3D(s.TEXTURE_3D,0,Ut,et.width,et.height,et.depth,0,_t,Lt,et.data);else if(b.isFramebufferTexture){if(de)if(Gt)e.texStorage2D(s.TEXTURE_2D,ft,Ut,et.width,et.height);else{let q=et.width,J=et.height;for(let vt=0;vt<ft;vt++)e.texImage2D(s.TEXTURE_2D,vt,Ut,q,J,0,_t,Lt,null),q>>=1,J>>=1}}else if(Kt.length>0){if(Gt&&de){const q=Et(Kt[0]);e.texStorage2D(s.TEXTURE_2D,ft,Ut,q.width,q.height)}for(let q=0,J=Kt.length;q<J;q++)yt=Kt[q],Gt?N&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,_t,Lt,yt):e.texImage2D(s.TEXTURE_2D,q,Ut,_t,Lt,yt);b.generateMipmaps=!1}else if(Gt){if(de){const q=Et(et);e.texStorage2D(s.TEXTURE_2D,ft,Ut,q.width,q.height)}N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t,Lt,et)}else e.texImage2D(s.TEXTURE_2D,0,Ut,_t,Lt,et);v(b)&&g(K),st.__version=D.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Y(P,b,V){if(b.image.length!==6)return;const K=Ct(P,b),tt=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+V);const D=n.get(tt);if(tt.version!==D.__version||K===!0){e.activeTexture(s.TEXTURE0+V);const st=Jt.getPrimaries(Jt.workingColorSpace),at=b.colorSpace===Ai?null:Jt.getPrimaries(b.colorSpace),ct=b.colorSpace===Ai||st===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);const Vt=b.isCompressedTexture||b.image[0].isCompressedTexture,et=b.image[0]&&b.image[0].isDataTexture,_t=[];for(let J=0;J<6;J++)!Vt&&!et?_t[J]=p(b.image[J],!0,i.maxCubemapSize):_t[J]=et?b.image[J].image:b.image[J],_t[J]=re(b,_t[J]);const Lt=_t[0],Ut=a.convert(b.format,b.colorSpace),yt=a.convert(b.type),Kt=y(b.internalFormat,Ut,yt,b.colorSpace),Gt=b.isVideoTexture!==!0,de=D.__version===void 0||K===!0,N=tt.dataReady;let ft=L(b,Lt);ut(s.TEXTURE_CUBE_MAP,b);let q;if(Vt){Gt&&de&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ft,Kt,Lt.width,Lt.height);for(let J=0;J<6;J++){q=_t[J].mipmaps;for(let vt=0;vt<q.length;vt++){const mt=q[vt];b.format!==fn?Ut!==null?Gt?N&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,vt,0,0,mt.width,mt.height,Ut,mt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,vt,Kt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,vt,0,0,mt.width,mt.height,Ut,yt,mt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,vt,Kt,mt.width,mt.height,0,Ut,yt,mt.data)}}}else{if(q=b.mipmaps,Gt&&de){q.length>0&&ft++;const J=Et(_t[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ft,Kt,J.width,J.height)}for(let J=0;J<6;J++)if(et){Gt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,_t[J].width,_t[J].height,Ut,yt,_t[J].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Kt,_t[J].width,_t[J].height,0,Ut,yt,_t[J].data);for(let vt=0;vt<q.length;vt++){const Bt=q[vt].image[J].image;Gt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,vt+1,0,0,Bt.width,Bt.height,Ut,yt,Bt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,vt+1,Kt,Bt.width,Bt.height,0,Ut,yt,Bt.data)}}else{Gt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ut,yt,_t[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Kt,Ut,yt,_t[J]);for(let vt=0;vt<q.length;vt++){const mt=q[vt];Gt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,vt+1,0,0,Ut,yt,mt.image[J]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+J,vt+1,Kt,Ut,yt,mt.image[J])}}}v(b)&&g(s.TEXTURE_CUBE_MAP),D.__version=tt.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ot(P,b,V,K,tt,D){const st=a.convert(V.format,V.colorSpace),at=a.convert(V.type),ct=y(V.internalFormat,st,at,V.colorSpace),Vt=n.get(b),et=n.get(V);if(et.__renderTarget=b,!Vt.__hasExternalTextures){const _t=Math.max(1,b.width>>D),Lt=Math.max(1,b.height>>D);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,D,ct,_t,Lt,b.depth,0,st,at,null):e.texImage2D(tt,D,ct,_t,Lt,0,st,at,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),$t(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,tt,et.__webglTexture,0,Xt(b)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,tt,et.__webglTexture,D),e.bindFramebuffer(s.FRAMEBUFFER,null)}function nt(P,b,V){if(s.bindRenderbuffer(s.RENDERBUFFER,P),b.depthBuffer){const K=b.depthTexture,tt=K&&K.isDepthTexture?K.type:null,D=_(b.stencilBuffer,tt),st=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=Xt(b);$t(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,D,b.width,b.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,at,D,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,D,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,P)}else{const K=b.textures;for(let tt=0;tt<K.length;tt++){const D=K[tt],st=a.convert(D.format,D.colorSpace),at=a.convert(D.type),ct=y(D.internalFormat,st,at,D.colorSpace),Vt=Xt(b);V&&$t(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Vt,ct,b.width,b.height):$t(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Vt,ct,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,ct,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Mt(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),H(b.depthTexture,0);const tt=K.__webglTexture,D=Xt(b);if(b.depthTexture.format===Qs)$t(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0,D):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0);else if(b.depthTexture.format===ra)$t(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0,D):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Tt(P){const b=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const K=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){const tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",tt)};K.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=K}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Mt(b.__webglFramebuffer,P)}else if(V){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=s.createRenderbuffer(),nt(b.__webglDepthbuffer[K],P,!1);else{const tt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,D=b.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,D),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,D)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),nt(b.__webglDepthbuffer,P,!1);else{const K=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Dt(P,b,V){const K=n.get(P);b!==void 0&&ot(K.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Tt(P)}function he(P){const b=P.texture,V=n.get(P),K=n.get(b);P.addEventListener("dispose",T);const tt=P.textures,D=P.isWebGLCubeRenderTarget===!0,st=tt.length>1;if(st||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=b.version,r.memory.textures++),D){V.__webglFramebuffer=[];for(let at=0;at<6;at++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[at]=[];for(let ct=0;ct<b.mipmaps.length;ct++)V.__webglFramebuffer[at][ct]=s.createFramebuffer()}else V.__webglFramebuffer[at]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let at=0;at<b.mipmaps.length;at++)V.__webglFramebuffer[at]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(st)for(let at=0,ct=tt.length;at<ct;at++){const Vt=n.get(tt[at]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=s.createTexture(),r.memory.textures++)}if(P.samples>0&&$t(P)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let at=0;at<tt.length;at++){const ct=tt[at];V.__webglColorRenderbuffer[at]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[at]);const Vt=a.convert(ct.format,ct.colorSpace),et=a.convert(ct.type),_t=y(ct.internalFormat,Vt,et,ct.colorSpace,P.isXRRenderTarget===!0),Lt=Xt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt,_t,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,V.__webglColorRenderbuffer[at])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),nt(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(D){e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),ut(s.TEXTURE_CUBE_MAP,b);for(let at=0;at<6;at++)if(b.mipmaps&&b.mipmaps.length>0)for(let ct=0;ct<b.mipmaps.length;ct++)ot(V.__webglFramebuffer[at][ct],P,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,ct);else ot(V.__webglFramebuffer[at],P,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);v(b)&&g(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st){for(let at=0,ct=tt.length;at<ct;at++){const Vt=tt[at],et=n.get(Vt);e.bindTexture(s.TEXTURE_2D,et.__webglTexture),ut(s.TEXTURE_2D,Vt),ot(V.__webglFramebuffer,P,Vt,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,0),v(Vt)&&g(s.TEXTURE_2D)}e.unbindTexture()}else{let at=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(at=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(at,K.__webglTexture),ut(at,b),b.mipmaps&&b.mipmaps.length>0)for(let ct=0;ct<b.mipmaps.length;ct++)ot(V.__webglFramebuffer[ct],P,b,s.COLOR_ATTACHMENT0,at,ct);else ot(V.__webglFramebuffer,P,b,s.COLOR_ATTACHMENT0,at,0);v(b)&&g(at),e.unbindTexture()}P.depthBuffer&&Tt(P)}function Nt(P){const b=P.textures;for(let V=0,K=b.length;V<K;V++){const tt=b[V];if(v(tt)){const D=M(P),st=n.get(tt).__webglTexture;e.bindTexture(D,st),g(D),e.unbindTexture()}}}const Qt=[],U=[];function We(P){if(P.samples>0){if($t(P)===!1){const b=P.textures,V=P.width,K=P.height;let tt=s.COLOR_BUFFER_BIT;const D=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=n.get(P),at=b.length>1;if(at)for(let ct=0;ct<b.length;ct++)e.bindFramebuffer(s.FRAMEBUFFER,st.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,st.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let ct=0;ct<b.length;ct++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),at){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,st.__webglColorRenderbuffer[ct]);const Vt=n.get(b[ct]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Vt,0)}s.blitFramebuffer(0,0,V,K,0,0,V,K,tt,s.NEAREST),l===!0&&(Qt.length=0,U.length=0,Qt.push(s.COLOR_ATTACHMENT0+ct),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Qt.push(D),U.push(D),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,U)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Qt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),at)for(let ct=0;ct<b.length;ct++){e.bindFramebuffer(s.FRAMEBUFFER,st.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,st.__webglColorRenderbuffer[ct]);const Vt=n.get(b[ct]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,st.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,Vt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const b=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Xt(P){return Math.min(i.maxSamples,P.samples)}function $t(P){const b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Pt(P){const b=r.render.frame;h.get(P)!==b&&(h.set(P,b),P.update())}function re(P,b){const V=P.colorSpace,K=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==ha&&V!==Ai&&(Jt.getTransfer(V)===ue?(K!==fn||tt!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function Et(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=F,this.setTexture2D=H,this.setTexture2DArray=z,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=Dt,this.setupRenderTarget=he,this.updateRenderTargetMipmap=Nt,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=$t}function Ey(s,t){function e(n,i=Ai){let a;const r=Jt.getTransfer(i);if(n===li)return s.UNSIGNED_BYTE;if(n===nh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ih)return s.UNSIGNED_SHORT_5_5_5_1;if(n===zf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Of)return s.BYTE;if(n===Bf)return s.SHORT;if(n===Ha)return s.UNSIGNED_SHORT;if(n===eh)return s.INT;if(n===cs)return s.UNSIGNED_INT;if(n===bn)return s.FLOAT;if(n===Xa)return s.HALF_FLOAT;if(n===Hf)return s.ALPHA;if(n===Vf)return s.RGB;if(n===fn)return s.RGBA;if(n===Gf)return s.LUMINANCE;if(n===Wf)return s.LUMINANCE_ALPHA;if(n===Qs)return s.DEPTH_COMPONENT;if(n===ra)return s.DEPTH_STENCIL;if(n===sh)return s.RED;if(n===ah)return s.RED_INTEGER;if(n===$f)return s.RG;if(n===rh)return s.RG_INTEGER;if(n===oh)return s.RGBA_INTEGER;if(n===qr||n===Yr||n===jr||n===Kr)if(r===ue)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===qr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Kr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===qr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Kr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===sc||n===ac||n===rc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===ic)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ac)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oc||n===lc||n===cc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===oc||n===lc)return r===ue?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===cc)return r===ue?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===vc||n===_c||n===xc||n===yc||n===Mc||n===Sc||n===bc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===hc)return r===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uc)return r===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return r===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return r===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return r===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return r===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gc)return r===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vc)return r===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return r===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xc)return r===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yc)return r===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mc)return r===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sc)return r===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bc)return r===ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zr||n===wc||n===Tc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Zr)return r===ue?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xf||n===Ec||n===Ac||n===Rc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Zr)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Ec)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ac)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===aa?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class Ay extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ae extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ry={type:"move"};class sl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const p of t.hand.values()){const v=e.getJointPose(p,n),g=this._getHandJoint(c,p);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&a!==null&&(i=a),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ry)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Cy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Py=`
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

}`;class Ly{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Fe,a=t.properties.get(i);a.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Bi({vertexShader:Cy,fragmentShader:Py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ot(new ca(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Iy extends ds{constructor(t,e){super();const n=this;let i=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,m=null;const p=new Ly,v=e.getContextAttributes();let g=null,M=null;const y=[],_=[],L=new kt;let E=null;const T=new qe;T.viewport=new ee;const C=new qe;C.viewport=new ee;const S=[T,C],x=new Ay;let R=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Y=y[X];return Y===void 0&&(Y=new sl,y[X]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(X){let Y=y[X];return Y===void 0&&(Y=new sl,y[X]=Y),Y.getGripSpace()},this.getHand=function(X){let Y=y[X];return Y===void 0&&(Y=new sl,y[X]=Y),Y.getHandSpace()};function I(X){const Y=_.indexOf(X.inputSource);if(Y===-1)return;const ot=y[Y];ot!==void 0&&(ot.update(X.inputSource,X.frame,c||r),ot.dispatchEvent({type:X.type,data:X.inputSource}))}function k(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",H);for(let X=0;X<y.length;X++){const Y=_[X];Y!==null&&(_[X]=null,y[X].disconnect(Y))}R=null,F=null,p.reset(),t.setRenderTarget(g),u=null,d=null,f=null,i=null,M=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",k),i.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(L),i.renderState.layers===void 0){const Y={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(i,e,Y),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new hs(u.framebufferWidth,u.framebufferHeight,{format:fn,type:li,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let Y=null,ot=null,nt=null;v.depth&&(nt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=v.stencil?ra:Qs,ot=v.stencil?aa:cs);const Mt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:a};f=new XRWebGLBinding(i,e),d=f.createProjectionLayer(Mt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new hs(d.textureWidth,d.textureHeight,{format:fn,type:li,depthTexture:new rp(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(o),Ct.setContext(i),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function H(X){for(let Y=0;Y<X.removed.length;Y++){const ot=X.removed[Y],nt=_.indexOf(ot);nt>=0&&(_[nt]=null,y[nt].disconnect(ot))}for(let Y=0;Y<X.added.length;Y++){const ot=X.added[Y];let nt=_.indexOf(ot);if(nt===-1){for(let Tt=0;Tt<y.length;Tt++)if(Tt>=_.length){_.push(ot),nt=Tt;break}else if(_[Tt]===null){_[Tt]=ot,nt=Tt;break}if(nt===-1)break}const Mt=y[nt];Mt&&Mt.connect(ot)}}const z=new A,Q=new A;function G(X,Y,ot){z.setFromMatrixPosition(Y.matrixWorld),Q.setFromMatrixPosition(ot.matrixWorld);const nt=z.distanceTo(Q),Mt=Y.projectionMatrix.elements,Tt=ot.projectionMatrix.elements,Dt=Mt[14]/(Mt[10]-1),he=Mt[14]/(Mt[10]+1),Nt=(Mt[9]+1)/Mt[5],Qt=(Mt[9]-1)/Mt[5],U=(Mt[8]-1)/Mt[0],We=(Tt[8]+1)/Tt[0],Xt=Dt*U,$t=Dt*We,Pt=nt/(-U+We),re=Pt*-U;if(Y.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(re),X.translateZ(Pt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Mt[10]===-1)X.projectionMatrix.copy(Y.projectionMatrix),X.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const Et=Dt+Pt,P=he+Pt,b=Xt-re,V=$t+(nt-re),K=Nt*he/P*Et,tt=Qt*he/P*Et;X.projectionMatrix.makePerspective(b,V,K,tt,Et,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function rt(X,Y){Y===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Y.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let Y=X.near,ot=X.far;p.texture!==null&&(p.depthNear>0&&(Y=p.depthNear),p.depthFar>0&&(ot=p.depthFar)),x.near=C.near=T.near=Y,x.far=C.far=T.far=ot,(R!==x.near||F!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,F=x.far),T.layers.mask=X.layers.mask|2,C.layers.mask=X.layers.mask|4,x.layers.mask=T.layers.mask|C.layers.mask;const nt=X.parent,Mt=x.cameras;rt(x,nt);for(let Tt=0;Tt<Mt.length;Tt++)rt(Mt[Tt],nt);Mt.length===2?G(x,T,C):x.projectionMatrix.copy(T.projectionMatrix),pt(X,x,nt)};function pt(X,Y,ot){ot===null?X.matrix.copy(Y.matrixWorld):(X.matrix.copy(ot.matrixWorld),X.matrix.invert(),X.matrix.multiply(Y.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Y.projectionMatrix),X.projectionMatrixInverse.copy(Y.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=oa*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(x)};let Z=null;function ut(X,Y){if(h=Y.getViewerPose(c||r),m=Y,h!==null){const ot=h.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let nt=!1;ot.length!==x.cameras.length&&(x.cameras.length=0,nt=!0);for(let Tt=0;Tt<ot.length;Tt++){const Dt=ot[Tt];let he=null;if(u!==null)he=u.getViewport(Dt);else{const Qt=f.getViewSubImage(d,Dt);he=Qt.viewport,Tt===0&&(t.setRenderTargetTextures(M,Qt.colorTexture,d.ignoreDepthValues?void 0:Qt.depthStencilTexture),t.setRenderTarget(M))}let Nt=S[Tt];Nt===void 0&&(Nt=new qe,Nt.layers.enable(Tt),Nt.viewport=new ee,S[Tt]=Nt),Nt.matrix.fromArray(Dt.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(Dt.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(he.x,he.y,he.width,he.height),Tt===0&&(x.matrix.copy(Nt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),nt===!0&&x.cameras.push(Nt)}const Mt=i.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")){const Tt=f.getDepthInformation(ot[0]);Tt&&Tt.isValid&&Tt.texture&&p.init(t,Tt,i.renderState)}}for(let ot=0;ot<y.length;ot++){const nt=_[ot],Mt=y[ot];nt!==null&&Mt!==void 0&&Mt.update(nt,Y,c||r)}Z&&Z(X,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),m=null}const Ct=new sp;Ct.setAnimationLoop(ut),this.setAnimationLoop=function(X){Z=X},this.dispose=function(){}}}const Xi=new pn,Dy=new It;function ky(s,t){function e(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function n(v,g){g.color.getRGB(v.fogColor.value,ep(s)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function i(v,g,M,y,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?a(v,g):g.isMeshToonMaterial?(a(v,g),f(v,g)):g.isMeshPhongMaterial?(a(v,g),h(v,g)):g.isMeshStandardMaterial?(a(v,g),d(v,g),g.isMeshPhysicalMaterial&&u(v,g,_)):g.isMeshMatcapMaterial?(a(v,g),m(v,g)):g.isMeshDepthMaterial?a(v,g):g.isMeshDistanceMaterial?(a(v,g),p(v,g)):g.isMeshNormalMaterial?a(v,g):g.isLineBasicMaterial?(r(v,g),g.isLineDashedMaterial&&o(v,g)):g.isPointsMaterial?l(v,g,M,y):g.isSpriteMaterial?c(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,e(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,e(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===Ye&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,e(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===Ye&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,e(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,e(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);const M=t.get(g),y=M.envMap,_=M.envMapRotation;y&&(v.envMap.value=y,Xi.copy(_),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),v.envMapRotation.value.setFromMatrix4(Dy.makeRotationFromEuler(Xi)),v.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,v.aoMapTransform))}function r(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,e(g.map,v.mapTransform))}function o(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function l(v,g,M,y){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*M,v.scale.value=y*.5,g.map&&(v.map.value=g.map,e(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function c(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,e(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function h(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function f(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function d(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function u(v,g,M){v.ior.value=g.ior,g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ye&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=M.texture,v.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,g){g.matcap&&(v.matcap.value=g.matcap)}function p(v,g){const M=t.get(g).light;v.referencePosition.value.setFromMatrixPosition(M.matrixWorld),v.nearDistance.value=M.shadow.camera.near,v.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Uy(s,t,e,n){let i={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const _=y.program;n.uniformBlockBinding(M,_)}function c(M,y){let _=i[M.id];_===void 0&&(m(M),_=h(M),i[M.id]=_,M.addEventListener("dispose",v));const L=y.program;n.updateUBOMapping(M,L);const E=t.render.frame;a[M.id]!==E&&(d(M),a[M.id]=E)}function h(M){const y=f();M.__bindingPointIndex=y;const _=s.createBuffer(),L=M.__size,E=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,L,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function f(){for(let M=0;M<o;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const y=i[M.id],_=M.uniforms,L=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let E=0,T=_.length;E<T;E++){const C=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,x=C.length;S<x;S++){const R=C[S];if(u(R,E,S,L)===!0){const F=R.__offset,I=Array.isArray(R.value)?R.value:[R.value];let k=0;for(let H=0;H<I.length;H++){const z=I[H],Q=p(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,F+k,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,k),k+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(M,y,_,L){const E=M.value,T=y+"_"+_;if(L[T]===void 0)return typeof E=="number"||typeof E=="boolean"?L[T]=E:L[T]=E.clone(),!0;{const C=L[T];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return L[T]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function m(M){const y=M.uniforms;let _=0;const L=16;for(let T=0,C=y.length;T<C;T++){const S=Array.isArray(y[T])?y[T]:[y[T]];for(let x=0,R=S.length;x<R;x++){const F=S[x],I=Array.isArray(F.value)?F.value:[F.value];for(let k=0,H=I.length;k<H;k++){const z=I[k],Q=p(z),G=_%L,rt=G%Q.boundary,pt=G+rt;_+=rt,pt!==0&&L-pt<Q.storage&&(_+=L-pt),F.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=Q.storage}}}const E=_%L;return E>0&&(_+=L-E),M.__size=_,M.__cache={},this}function p(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function v(M){const y=M.target;y.removeEventListener("dispose",v);const _=r.indexOf(y.__bindingPointIndex);r.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete a[y.id]}function g(){for(const M in i)s.deleteBuffer(i[M]);r=[],i={},a={}}return{bind:l,update:c,dispose:g}}class up{constructor(t={}){const{canvas:e=w0(),context:n=null,depth:i=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;const m=new Uint32Array(4),p=new Int32Array(4);let v=null,g=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ke,this.toneMapping=Ui,this.toneMappingExposure=1;const _=this;let L=!1,E=0,T=0,C=null,S=-1,x=null;const R=new ee,F=new ee;let I=null;const k=new xt(0);let H=0,z=e.width,Q=e.height,G=1,rt=null,pt=null;const Z=new ee(0,0,z,Q),ut=new ee(0,0,z,Q);let Ct=!1;const X=new uh;let Y=!1,ot=!1;const nt=new It,Mt=new It,Tt=new A,Dt=new ee,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Nt=!1;function Qt(){return C===null?G:1}let U=n;function We(w,O){return e.getContext(w,O)}try{const w={alpha:!0,depth:i,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Jc}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),U===null){const O="webgl2";if(U=We(O,w),U===null)throw We(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Xt,$t,Pt,re,Et,P,b,V,K,tt,D,st,at,ct,Vt,et,_t,Lt,Ut,yt,Kt,Gt,de,N;function ft(){Xt=new H_(U),Xt.init(),Gt=new Ey(U,Xt),$t=new U_(U,Xt,t,Gt),Pt=new by(U,Xt),$t.reverseDepthBuffer&&d&&Pt.buffers.depth.setReversed(!0),re=new W_(U),Et=new ly,P=new Ty(U,Xt,Pt,Et,$t,Gt,re),b=new F_(_),V=new z_(_),K=new Z0(U),de=new D_(U,K),tt=new V_(U,K,re,de),D=new X_(U,tt,K,re),Ut=new $_(U,$t,P),et=new N_(Et),st=new oy(_,b,V,Xt,$t,de,et),at=new ky(_,Et),ct=new hy,Vt=new gy(Xt),Lt=new I_(_,b,V,Pt,D,u,l),_t=new My(_,D,$t),N=new Uy(U,re,$t,Pt),yt=new k_(U,Xt,re),Kt=new G_(U,Xt,re),re.programs=st.programs,_.capabilities=$t,_.extensions=Xt,_.properties=Et,_.renderLists=ct,_.shadowMap=_t,_.state=Pt,_.info=re}ft();const q=new Iy(_,U);this.xr=q,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const w=Xt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Xt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(z,Q,!1))},this.getSize=function(w){return w.set(z,Q)},this.setSize=function(w,O,W=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=w,Q=O,e.width=Math.floor(w*G),e.height=Math.floor(O*G),W===!0&&(e.style.width=w+"px",e.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(z*G,Q*G).floor()},this.setDrawingBufferSize=function(w,O,W){z=w,Q=O,G=W,e.width=Math.floor(w*W),e.height=Math.floor(O*W),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(Z)},this.setViewport=function(w,O,W,$){w.isVector4?Z.set(w.x,w.y,w.z,w.w):Z.set(w,O,W,$),Pt.viewport(R.copy(Z).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(ut)},this.setScissor=function(w,O,W,$){w.isVector4?ut.set(w.x,w.y,w.z,w.w):ut.set(w,O,W,$),Pt.scissor(F.copy(ut).multiplyScalar(G).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(w){Pt.setScissorTest(Ct=w)},this.setOpaqueSort=function(w){rt=w},this.setTransparentSort=function(w){pt=w},this.getClearColor=function(w){return w.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(w=!0,O=!0,W=!0){let $=0;if(w){let B=!1;if(C!==null){const it=C.texture.format;B=it===oh||it===rh||it===ah}if(B){const it=C.texture.type,gt=it===li||it===cs||it===Ha||it===aa||it===nh||it===ih,St=Lt.getClearColor(),bt=Lt.getClearAlpha(),Ft=St.r,zt=St.g,wt=St.b;gt?(m[0]=Ft,m[1]=zt,m[2]=wt,m[3]=bt,U.clearBufferuiv(U.COLOR,0,m)):(p[0]=Ft,p[1]=zt,p[2]=wt,p[3]=bt,U.clearBufferiv(U.COLOR,0,p))}else $|=U.COLOR_BUFFER_BIT}O&&($|=U.DEPTH_BUFFER_BIT),W&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),ct.dispose(),Vt.dispose(),Et.dispose(),b.dispose(),V.dispose(),D.dispose(),de.dispose(),N.dispose(),st.dispose(),q.dispose(),q.removeEventListener("sessionstart",Ah),q.removeEventListener("sessionend",Rh),zi.stop()};function J(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const w=re.autoReset,O=_t.enabled,W=_t.autoUpdate,$=_t.needsUpdate,B=_t.type;ft(),re.autoReset=w,_t.enabled=O,_t.autoUpdate=W,_t.needsUpdate=$,_t.type=B}function mt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Bt(w){const O=w.target;O.removeEventListener("dispose",Bt),_e(O)}function _e(w){Oe(w),Et.remove(w)}function Oe(w){const O=Et.get(w).programs;O!==void 0&&(O.forEach(function(W){st.releaseProgram(W)}),w.isShaderMaterial&&st.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,W,$,B,it){O===null&&(O=he);const gt=B.isMesh&&B.matrixWorld.determinant()<0,St=om(w,O,W,$,B);Pt.setMaterial($,gt);let bt=W.index,Ft=1;if($.wireframe===!0){if(bt=tt.getWireframeAttribute(W),bt===void 0)return;Ft=2}const zt=W.drawRange,wt=W.attributes.position;let te=zt.start*Ft,fe=(zt.start+zt.count)*Ft;it!==null&&(te=Math.max(te,it.start*Ft),fe=Math.min(fe,(it.start+it.count)*Ft)),bt!==null?(te=Math.max(te,0),fe=Math.min(fe,bt.count)):wt!=null&&(te=Math.max(te,0),fe=Math.min(fe,wt.count));const me=fe-te;if(me<0||me===1/0)return;de.setup(B,$,St,W,bt);let je,ie=yt;if(bt!==null&&(je=K.get(bt),ie=Kt,ie.setIndex(je)),B.isMesh)$.wireframe===!0?(Pt.setLineWidth($.wireframeLinewidth*Qt()),ie.setMode(U.LINES)):ie.setMode(U.TRIANGLES);else if(B.isLine){let At=$.linewidth;At===void 0&&(At=1),Pt.setLineWidth(At*Qt()),B.isLineSegments?ie.setMode(U.LINES):B.isLineLoop?ie.setMode(U.LINE_LOOP):ie.setMode(U.LINE_STRIP)}else B.isPoints?ie.setMode(U.POINTS):B.isSprite&&ie.setMode(U.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ie.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))ie.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const At=B._multiDrawStarts,zn=B._multiDrawCounts,se=B._multiDrawCount,gn=bt?K.get(bt).bytesPerElement:1,fs=Et.get($).currentProgram.getUniforms();for(let Je=0;Je<se;Je++)fs.setValue(U,"_gl_DrawID",Je),ie.render(At[Je]/gn,zn[Je])}else if(B.isInstancedMesh)ie.renderInstances(te,me,B.count);else if(W.isInstancedBufferGeometry){const At=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,zn=Math.min(W.instanceCount,At);ie.renderInstances(te,me,zn)}else ie.render(te,me)};function oe(w,O,W){w.transparent===!0&&w.side===Ne&&w.forceSinglePass===!1?(w.side=Ye,w.needsUpdate=!0,Ja(w,O,W),w.side=Oi,w.needsUpdate=!0,Ja(w,O,W),w.side=Ne):Ja(w,O,W)}this.compile=function(w,O,W=null){W===null&&(W=w),g=Vt.get(W),g.init(O),y.push(g),W.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(g.pushLight(B),B.castShadow&&g.pushShadow(B))}),w!==W&&w.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(g.pushLight(B),B.castShadow&&g.pushShadow(B))}),g.setupLights();const $=new Set;return w.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const it=B.material;if(it)if(Array.isArray(it))for(let gt=0;gt<it.length;gt++){const St=it[gt];oe(St,W,B),$.add(St)}else oe(it,W,B),$.add(it)}),y.pop(),g=null,$},this.compileAsync=function(w,O,W=null){const $=this.compile(w,O,W);return new Promise(B=>{function it(){if($.forEach(function(gt){Et.get(gt).currentProgram.isReady()&&$.delete(gt)}),$.size===0){B(w);return}setTimeout(it,10)}Xt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let mn=null;function Bn(w){mn&&mn(w)}function Ah(){zi.stop()}function Rh(){zi.start()}const zi=new sp;zi.setAnimationLoop(Bn),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(w){mn=w,q.setAnimationLoop(w),w===null?zi.stop():zi.start()},q.addEventListener("sessionstart",Ah),q.addEventListener("sessionend",Rh),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(O),O=q.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,O,C),g=Vt.get(w,y.length),g.init(O),y.push(g),Mt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),X.setFromProjectionMatrix(Mt),ot=this.localClippingEnabled,Y=et.init(this.clippingPlanes,ot),v=ct.get(w,M.length),v.init(),M.push(v),q.enabled===!0&&q.isPresenting===!0){const it=_.xr.getDepthSensingMesh();it!==null&&Ro(it,O,-1/0,_.sortObjects)}Ro(w,O,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(rt,pt),Nt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Nt&&Lt.addToRenderList(v,w),this.info.render.frame++,Y===!0&&et.beginShadows();const W=g.state.shadowsArray;_t.render(W,w,O),Y===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=v.opaque,B=v.transmissive;if(g.setupLights(),O.isArrayCamera){const it=O.cameras;if(B.length>0)for(let gt=0,St=it.length;gt<St;gt++){const bt=it[gt];Ph($,B,w,bt)}Nt&&Lt.render(w);for(let gt=0,St=it.length;gt<St;gt++){const bt=it[gt];Ch(v,w,bt,bt.viewport)}}else B.length>0&&Ph($,B,w,O),Nt&&Lt.render(w),Ch(v,w,O);C!==null&&(P.updateMultisampleRenderTarget(C),P.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(_,w,O),de.resetDefaultState(),S=-1,x=null,y.pop(),y.length>0?(g=y[y.length-1],Y===!0&&et.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,M.pop(),M.length>0?v=M[M.length-1]:v=null};function Ro(w,O,W,$){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)g.pushLight(w),w.castShadow&&g.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||X.intersectsSprite(w)){$&&Dt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Mt);const gt=D.update(w),St=w.material;St.visible&&v.push(w,gt,St,W,Dt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||X.intersectsObject(w))){const gt=D.update(w),St=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Dt.copy(w.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Dt.copy(gt.boundingSphere.center)),Dt.applyMatrix4(w.matrixWorld).applyMatrix4(Mt)),Array.isArray(St)){const bt=gt.groups;for(let Ft=0,zt=bt.length;Ft<zt;Ft++){const wt=bt[Ft],te=St[wt.materialIndex];te&&te.visible&&v.push(w,gt,te,W,Dt.z,wt)}}else St.visible&&v.push(w,gt,St,W,Dt.z,null)}}const it=w.children;for(let gt=0,St=it.length;gt<St;gt++)Ro(it[gt],O,W,$)}function Ch(w,O,W,$){const B=w.opaque,it=w.transmissive,gt=w.transparent;g.setupLightsView(W),Y===!0&&et.setGlobalState(_.clippingPlanes,W),$&&Pt.viewport(R.copy($)),B.length>0&&Za(B,O,W),it.length>0&&Za(it,O,W),gt.length>0&&Za(gt,O,W),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Ph(w,O,W,$){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[$.id]===void 0&&(g.state.transmissionRenderTarget[$.id]=new hs(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?Xa:li,minFilter:rs,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const it=g.state.transmissionRenderTarget[$.id],gt=$.viewport||R;it.setSize(gt.z,gt.w);const St=_.getRenderTarget();_.setRenderTarget(it),_.getClearColor(k),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),Nt&&Lt.render(W);const bt=_.toneMapping;_.toneMapping=Ui;const Ft=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),g.setupLightsView($),Y===!0&&et.setGlobalState(_.clippingPlanes,$),Za(w,W,$),P.updateMultisampleRenderTarget(it),P.updateRenderTargetMipmap(it),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let wt=0,te=O.length;wt<te;wt++){const fe=O[wt],me=fe.object,je=fe.geometry,ie=fe.material,At=fe.group;if(ie.side===Ne&&me.layers.test($.layers)){const zn=ie.side;ie.side=Ye,ie.needsUpdate=!0,Lh(me,W,$,je,ie,At),ie.side=zn,ie.needsUpdate=!0,zt=!0}}zt===!0&&(P.updateMultisampleRenderTarget(it),P.updateRenderTargetMipmap(it))}_.setRenderTarget(St),_.setClearColor(k,H),Ft!==void 0&&($.viewport=Ft),_.toneMapping=bt}function Za(w,O,W){const $=O.isScene===!0?O.overrideMaterial:null;for(let B=0,it=w.length;B<it;B++){const gt=w[B],St=gt.object,bt=gt.geometry,Ft=$===null?gt.material:$,zt=gt.group;St.layers.test(W.layers)&&Lh(St,O,W,bt,Ft,zt)}}function Lh(w,O,W,$,B,it){w.onBeforeRender(_,O,W,$,B,it),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(_,O,W,$,w,it),B.transparent===!0&&B.side===Ne&&B.forceSinglePass===!1?(B.side=Ye,B.needsUpdate=!0,_.renderBufferDirect(W,O,$,B,w,it),B.side=Oi,B.needsUpdate=!0,_.renderBufferDirect(W,O,$,B,w,it),B.side=Ne):_.renderBufferDirect(W,O,$,B,w,it),w.onAfterRender(_,O,W,$,B,it)}function Ja(w,O,W){O.isScene!==!0&&(O=he);const $=Et.get(w),B=g.state.lights,it=g.state.shadowsArray,gt=B.state.version,St=st.getParameters(w,B.state,it,O,W),bt=st.getProgramCacheKey(St);let Ft=$.programs;$.environment=w.isMeshStandardMaterial?O.environment:null,$.fog=O.fog,$.envMap=(w.isMeshStandardMaterial?V:b).get(w.envMap||$.environment),$.envMapRotation=$.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Ft===void 0&&(w.addEventListener("dispose",Bt),Ft=new Map,$.programs=Ft);let zt=Ft.get(bt);if(zt!==void 0){if($.currentProgram===zt&&$.lightsStateVersion===gt)return Dh(w,St),zt}else St.uniforms=st.getUniforms(w),w.onBeforeCompile(St,_),zt=st.acquireProgram(St,bt),Ft.set(bt,zt),$.uniforms=St.uniforms;const wt=$.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(wt.clippingPlanes=et.uniform),Dh(w,St),$.needsLights=cm(w),$.lightsStateVersion=gt,$.needsLights&&(wt.ambientLightColor.value=B.state.ambient,wt.lightProbe.value=B.state.probe,wt.directionalLights.value=B.state.directional,wt.directionalLightShadows.value=B.state.directionalShadow,wt.spotLights.value=B.state.spot,wt.spotLightShadows.value=B.state.spotShadow,wt.rectAreaLights.value=B.state.rectArea,wt.ltc_1.value=B.state.rectAreaLTC1,wt.ltc_2.value=B.state.rectAreaLTC2,wt.pointLights.value=B.state.point,wt.pointLightShadows.value=B.state.pointShadow,wt.hemisphereLights.value=B.state.hemi,wt.directionalShadowMap.value=B.state.directionalShadowMap,wt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,wt.spotShadowMap.value=B.state.spotShadowMap,wt.spotLightMatrix.value=B.state.spotLightMatrix,wt.spotLightMap.value=B.state.spotLightMap,wt.pointShadowMap.value=B.state.pointShadowMap,wt.pointShadowMatrix.value=B.state.pointShadowMatrix),$.currentProgram=zt,$.uniformsList=null,zt}function Ih(w){if(w.uniformsList===null){const O=w.currentProgram.getUniforms();w.uniformsList=Jr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Dh(w,O){const W=Et.get(w);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function om(w,O,W,$,B){O.isScene!==!0&&(O=he),P.resetTextureUnits();const it=O.fog,gt=$.isMeshStandardMaterial?O.environment:null,St=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ha,bt=($.isMeshStandardMaterial?V:b).get($.envMap||gt),Ft=$.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,zt=!!W.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),wt=!!W.morphAttributes.position,te=!!W.morphAttributes.normal,fe=!!W.morphAttributes.color;let me=Ui;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(me=_.toneMapping);const je=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ie=je!==void 0?je.length:0,At=Et.get($),zn=g.state.lights;if(Y===!0&&(ot===!0||w!==x)){const cn=w===x&&$.id===S;et.setState($,w,cn)}let se=!1;$.version===At.__version?(At.needsLights&&At.lightsStateVersion!==zn.state.version||At.outputColorSpace!==St||B.isBatchedMesh&&At.batching===!1||!B.isBatchedMesh&&At.batching===!0||B.isBatchedMesh&&At.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&At.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&At.instancing===!1||!B.isInstancedMesh&&At.instancing===!0||B.isSkinnedMesh&&At.skinning===!1||!B.isSkinnedMesh&&At.skinning===!0||B.isInstancedMesh&&At.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&At.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&At.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&At.instancingMorph===!1&&B.morphTexture!==null||At.envMap!==bt||$.fog===!0&&At.fog!==it||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==et.numPlanes||At.numIntersection!==et.numIntersection)||At.vertexAlphas!==Ft||At.vertexTangents!==zt||At.morphTargets!==wt||At.morphNormals!==te||At.morphColors!==fe||At.toneMapping!==me||At.morphTargetsCount!==ie)&&(se=!0):(se=!0,At.__version=$.version);let gn=At.currentProgram;se===!0&&(gn=Ja($,O,B));let fs=!1,Je=!1,pa=!1;const ge=gn.getUniforms(),Tn=At.uniforms;if(Pt.useProgram(gn.program)&&(fs=!0,Je=!0,pa=!0),$.id!==S&&(S=$.id,Je=!0),fs||x!==w){Pt.buffers.depth.getReversed()?(nt.copy(w.projectionMatrix),E0(nt),A0(nt),ge.setValue(U,"projectionMatrix",nt)):ge.setValue(U,"projectionMatrix",w.projectionMatrix),ge.setValue(U,"viewMatrix",w.matrixWorldInverse);const fi=ge.map.cameraPosition;fi!==void 0&&fi.setValue(U,Tt.setFromMatrixPosition(w.matrixWorld)),$t.logarithmicDepthBuffer&&ge.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ge.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),x!==w&&(x=w,Je=!0,pa=!0)}if(B.isSkinnedMesh){ge.setOptional(U,B,"bindMatrix"),ge.setOptional(U,B,"bindMatrixInverse");const cn=B.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),ge.setValue(U,"boneTexture",cn.boneTexture,P))}B.isBatchedMesh&&(ge.setOptional(U,B,"batchingTexture"),ge.setValue(U,"batchingTexture",B._matricesTexture,P),ge.setOptional(U,B,"batchingIdTexture"),ge.setValue(U,"batchingIdTexture",B._indirectTexture,P),ge.setOptional(U,B,"batchingColorTexture"),B._colorsTexture!==null&&ge.setValue(U,"batchingColorTexture",B._colorsTexture,P));const ma=W.morphAttributes;if((ma.position!==void 0||ma.normal!==void 0||ma.color!==void 0)&&Ut.update(B,W,gn),(Je||At.receiveShadow!==B.receiveShadow)&&(At.receiveShadow=B.receiveShadow,ge.setValue(U,"receiveShadow",B.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Tn.envMap.value=bt,Tn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&O.environment!==null&&(Tn.envMapIntensity.value=O.environmentIntensity),Je&&(ge.setValue(U,"toneMappingExposure",_.toneMappingExposure),At.needsLights&&lm(Tn,pa),it&&$.fog===!0&&at.refreshFogUniforms(Tn,it),at.refreshMaterialUniforms(Tn,$,G,Q,g.state.transmissionRenderTarget[w.id]),Jr.upload(U,Ih(At),Tn,P)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Jr.upload(U,Ih(At),Tn,P),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ge.setValue(U,"center",B.center),ge.setValue(U,"modelViewMatrix",B.modelViewMatrix),ge.setValue(U,"normalMatrix",B.normalMatrix),ge.setValue(U,"modelMatrix",B.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const cn=$.uniformsGroups;for(let fi=0,pi=cn.length;fi<pi;fi++){const kh=cn[fi];N.update(kh,gn),N.bind(kh,gn)}}return gn}function lm(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function cm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,O,W){Et.get(w.texture).__webglTexture=O,Et.get(w.depthTexture).__webglTexture=W;const $=Et.get(w);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=W===void 0,$.__autoAllocateDepthBuffer||Xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,O){const W=Et.get(w);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,W=0){C=w,E=O,T=W;let $=!0,B=null,it=!1,gt=!1;if(w){const bt=Et.get(w);if(bt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(U.FRAMEBUFFER,null),$=!1;else if(bt.__webglFramebuffer===void 0)P.setupRenderTarget(w);else if(bt.__hasExternalTextures)P.rebindTextures(w,Et.get(w.texture).__webglTexture,Et.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const wt=w.depthTexture;if(bt.__boundDepthTexture!==wt){if(wt!==null&&Et.has(wt)&&(w.width!==wt.image.width||w.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(w)}}const Ft=w.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(gt=!0);const zt=Et.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(zt[O])?B=zt[O][W]:B=zt[O],it=!0):w.samples>0&&P.useMultisampledRTT(w)===!1?B=Et.get(w).__webglMultisampledFramebuffer:Array.isArray(zt)?B=zt[W]:B=zt,R.copy(w.viewport),F.copy(w.scissor),I=w.scissorTest}else R.copy(Z).multiplyScalar(G).floor(),F.copy(ut).multiplyScalar(G).floor(),I=Ct;if(Pt.bindFramebuffer(U.FRAMEBUFFER,B)&&$&&Pt.drawBuffers(w,B),Pt.viewport(R),Pt.scissor(F),Pt.setScissorTest(I),it){const bt=Et.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,bt.__webglTexture,W)}else if(gt){const bt=Et.get(w.texture),Ft=O||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,bt.__webglTexture,W||0,Ft)}S=-1},this.readRenderTargetPixels=function(w,O,W,$,B,it,gt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Et.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&gt!==void 0&&(St=St[gt]),St){Pt.bindFramebuffer(U.FRAMEBUFFER,St);try{const bt=w.texture,Ft=bt.format,zt=bt.type;if(!$t.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-$&&W>=0&&W<=w.height-B&&U.readPixels(O,W,$,B,Gt.convert(Ft),Gt.convert(zt),it)}finally{const bt=C!==null?Et.get(C).__webglFramebuffer:null;Pt.bindFramebuffer(U.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(w,O,W,$,B,it,gt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Et.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&gt!==void 0&&(St=St[gt]),St){const bt=w.texture,Ft=bt.format,zt=bt.type;if(!$t.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=w.width-$&&W>=0&&W<=w.height-B){Pt.bindFramebuffer(U.FRAMEBUFFER,St);const wt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,wt),U.bufferData(U.PIXEL_PACK_BUFFER,it.byteLength,U.STREAM_READ),U.readPixels(O,W,$,B,Gt.convert(Ft),Gt.convert(zt),0);const te=C!==null?Et.get(C).__webglFramebuffer:null;Pt.bindFramebuffer(U.FRAMEBUFFER,te);const fe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await T0(U,fe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,wt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,it),U.deleteBuffer(wt),U.deleteSync(fe),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,O=null,W=0){w.isTexture!==!0&&(Da("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,w=arguments[1]);const $=Math.pow(2,-W),B=Math.floor(w.image.width*$),it=Math.floor(w.image.height*$),gt=O!==null?O.x:0,St=O!==null?O.y:0;P.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,gt,St,B,it),Pt.unbindTexture()},this.copyTextureToTexture=function(w,O,W=null,$=null,B=0){w.isTexture!==!0&&(Da("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,w=arguments[1],O=arguments[2],B=arguments[3]||0,W=null);let it,gt,St,bt,Ft,zt,wt,te,fe;const me=w.isCompressedTexture?w.mipmaps[B]:w.image;W!==null?(it=W.max.x-W.min.x,gt=W.max.y-W.min.y,St=W.isBox3?W.max.z-W.min.z:1,bt=W.min.x,Ft=W.min.y,zt=W.isBox3?W.min.z:0):(it=me.width,gt=me.height,St=me.depth||1,bt=0,Ft=0,zt=0),$!==null?(wt=$.x,te=$.y,fe=$.z):(wt=0,te=0,fe=0);const je=Gt.convert(O.format),ie=Gt.convert(O.type);let At;O.isData3DTexture?(P.setTexture3D(O,0),At=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(P.setTexture2DArray(O,0),At=U.TEXTURE_2D_ARRAY):(P.setTexture2D(O,0),At=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);const zn=U.getParameter(U.UNPACK_ROW_LENGTH),se=U.getParameter(U.UNPACK_IMAGE_HEIGHT),gn=U.getParameter(U.UNPACK_SKIP_PIXELS),fs=U.getParameter(U.UNPACK_SKIP_ROWS),Je=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,me.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,me.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,bt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ft),U.pixelStorei(U.UNPACK_SKIP_IMAGES,zt);const pa=w.isDataArrayTexture||w.isData3DTexture,ge=O.isDataArrayTexture||O.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const Tn=Et.get(w),ma=Et.get(O),cn=Et.get(Tn.__renderTarget),fi=Et.get(ma.__renderTarget);Pt.bindFramebuffer(U.READ_FRAMEBUFFER,cn.__webglFramebuffer),Pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,fi.__webglFramebuffer);for(let pi=0;pi<St;pi++)pa&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Et.get(w).__webglTexture,B,zt+pi),w.isDepthTexture?(ge&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Et.get(O).__webglTexture,B,fe+pi),U.blitFramebuffer(bt,Ft,it,gt,wt,te,it,gt,U.DEPTH_BUFFER_BIT,U.NEAREST)):ge?U.copyTexSubImage3D(At,B,wt,te,fe+pi,bt,Ft,it,gt):U.copyTexSubImage2D(At,B,wt,te,fe+pi,bt,Ft,it,gt);Pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ge?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(At,B,wt,te,fe,it,gt,St,je,ie,me.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(At,B,wt,te,fe,it,gt,St,je,me.data):U.texSubImage3D(At,B,wt,te,fe,it,gt,St,je,ie,me):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,B,wt,te,it,gt,je,ie,me.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,B,wt,te,me.width,me.height,je,me.data):U.texSubImage2D(U.TEXTURE_2D,B,wt,te,it,gt,je,ie,me);U.pixelStorei(U.UNPACK_ROW_LENGTH,zn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,se),U.pixelStorei(U.UNPACK_SKIP_PIXELS,gn),U.pixelStorei(U.UNPACK_SKIP_ROWS,fs),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Je),B===0&&O.generateMipmaps&&U.generateMipmap(At),Pt.unbindTexture()},this.copyTextureToTexture3D=function(w,O,W=null,$=null,B=0){return w.isTexture!==!0&&(Da("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,$=arguments[1]||null,w=arguments[2],O=arguments[3],B=arguments[4]||0),Da('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,O,W,$,B)},this.initRenderTarget=function(w){Et.get(w).__webglFramebuffer===void 0&&P.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?P.setTextureCube(w,0):w.isData3DTexture?P.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?P.setTexture2DArray(w,0):P.setTexture2D(w,0),Pt.unbindTexture()},this.resetState=function(){E=0,T=0,C=null,Pt.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}class fh{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new xt(t),this.near=e,this.far=n}clone(){return new fh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class dp extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ny{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Pc,this.updateRanges=[],this.version=0,this.uuid=wn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,a=this.stride;i<a;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const $e=new A;class co{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Mn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Mn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Mn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Mn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Mn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),i=le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),i=le(i,this.array),a=le(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return new Ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new co(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Dc extends di{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Rs;const ya=new A,Cs=new A,Ps=new A,Ls=new kt,Ma=new kt,fp=new It,yr=new A,Sa=new A,Mr=new A,Uu=new kt,al=new kt,Nu=new kt;class Fu extends ve{constructor(t=new Dc){if(super(),this.isSprite=!0,this.type="Sprite",Rs===void 0){Rs=new Te;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ny(e,5);Rs.setIndex([0,1,2,0,2,3]),Rs.setAttribute("position",new co(n,3,0,!1)),Rs.setAttribute("uv",new co(n,2,3,!1))}this.geometry=Rs,this.material=t,this.center=new kt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cs.setFromMatrixScale(this.matrixWorld),fp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ps.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cs.multiplyScalar(-Ps.z);const n=this.material.rotation;let i,a;n!==0&&(a=Math.cos(n),i=Math.sin(n));const r=this.center;Sr(yr.set(-.5,-.5,0),Ps,r,Cs,i,a),Sr(Sa.set(.5,-.5,0),Ps,r,Cs,i,a),Sr(Mr.set(.5,.5,0),Ps,r,Cs,i,a),Uu.set(0,0),al.set(1,0),Nu.set(1,1);let o=t.ray.intersectTriangle(yr,Sa,Mr,!1,ya);if(o===null&&(Sr(Sa.set(-.5,.5,0),Ps,r,Cs,i,a),al.set(0,1),o=t.ray.intersectTriangle(yr,Mr,Sa,!1,ya),o===null))return;const l=t.ray.origin.distanceTo(ya);l<t.near||l>t.far||e.push({distance:l,point:ya.clone(),uv:dn.getInterpolation(ya,yr,Sa,Mr,Uu,al,Nu,new kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Sr(s,t,e,n,i,a){Ls.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Ma.x=a*Ls.x-i*Ls.y,Ma.y=i*Ls.x+a*Ls.y):Ma.copy(Ls),s.copy(t),s.x+=Ma.x,s.y+=Ma.y,s.applyMatrix4(fp)}const Ou=new A,Bu=new ee,zu=new ee,Fy=new A,Hu=new It,br=new A,rl=new ui,Vu=new It,ol=new bo;class bb extends Ot{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hh,this.bindMatrix=new It,this.bindMatrixInverse=new It,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new hi),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,br),this.boundingBox.expandByPoint(br)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ui),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,br),this.boundingSphere.expandByPoint(br)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rl.copy(this.boundingSphere),rl.applyMatrix4(i),t.ray.intersectsSphere(rl)!==!1&&(Vu.copy(i).invert(),ol.copy(t.ray).applyMatrix4(Vu),!(this.boundingBox!==null&&ol.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ol)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new ee,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const a=1/t.manhattanLength();a!==1/0?t.multiplyScalar(a):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Hh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Bu.fromBufferAttribute(i.attributes.skinIndex,t),zu.fromBufferAttribute(i.attributes.skinWeight,t),Ou.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let a=0;a<4;a++){const r=zu.getComponent(a);if(r!==0){const o=Bu.getComponent(a);Hu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Fy.copy(Ou).applyMatrix4(Hu),r)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Oy extends ve{constructor(){super(),this.isBone=!0,this.type="Bone"}}class pp extends Fe{constructor(t=null,e=1,n=1,i,a,r,o,l,c=rn,h=rn,f,d){super(null,r,o,l,c,h,i,a,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Gu=new It,By=new It;class mp{constructor(t=[],e=[]){this.uuid=wn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new It)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new It;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let a=0,r=t.length;a<r;a++){const o=t[a]?t[a].matrixWorld:By;Gu.multiplyMatrices(o,e[a]),Gu.toArray(n,a*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new mp(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new pp(e,t,t,fn,bn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const a=t.bones[n];let r=e[a];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),r=new Oy),this.bones.push(r),this.boneInverses.push(new It().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,a=e.length;i<a;i++){const r=e[i];t.bones.push(r.uuid);const o=n[i];t.boneInverses.push(o.toArray())}return t}}class Wu extends Ge{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Is=new It,$u=new It,wr=[],Xu=new hi,zy=new It,ba=new Ot,wa=new ui;class qu extends Ot{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,zy)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),Xu.copy(t.boundingBox).applyMatrix4(Is),this.boundingBox.union(Xu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),wa.copy(t.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(wa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,a=n.length+1,r=t*a+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wa.copy(this.boundingSphere),wa.applyMatrix4(n),t.ray.intersectsSphere(wa)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,Is),$u.multiplyMatrices(n,Is),ba.matrixWorld=$u,ba.raycast(t,wr);for(let r=0,o=wr.length;r<o;r++){const l=wr[r];l.instanceId=a,l.object=this,e.push(l)}wr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Wu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new pp(new Float32Array(i*this.count),i,this.count,sh,bn));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=i*t;a[l]=o,a.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ho extends di{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const uo=new A,fo=new A,Yu=new It,Ta=new bo,Tr=new ui,ll=new A,ju=new A;class Ga extends ve{constructor(t=new Te,e=new ho){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,a=e.count;i<a;i++)uo.fromBufferAttribute(e,i-1),fo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=uo.distanceTo(fo);t.setAttribute("lineDistance",new pe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(i),Tr.radius+=a,t.ray.intersectsSphere(Tr)===!1)return;Yu.copy(i).invert(),Ta.copy(t.ray).applyMatrix4(Yu);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const u=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let p=u,v=m-1;p<v;p+=c){const g=h.getX(p),M=h.getX(p+1),y=Er(this,t,Ta,l,g,M);y&&e.push(y)}if(this.isLineLoop){const p=h.getX(m-1),v=h.getX(u),g=Er(this,t,Ta,l,p,v);g&&e.push(g)}}else{const u=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let p=u,v=m-1;p<v;p+=c){const g=Er(this,t,Ta,l,p,p+1);g&&e.push(g)}if(this.isLineLoop){const p=Er(this,t,Ta,l,m-1,u);p&&e.push(p)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Er(s,t,e,n,i,a){const r=s.geometry.attributes.position;if(uo.fromBufferAttribute(r,i),fo.fromBufferAttribute(r,a),e.distanceSqToSegment(uo,fo,ll,ju)>n)return;ll.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(ll);if(!(l<t.near||l>t.far))return{distance:l,point:ju.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Ku=new A,Zu=new A;class wb extends Ga{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,a=e.count;i<a;i+=2)Ku.fromBufferAttribute(e,i),Zu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ku.distanceTo(Zu);t.setAttribute("lineDistance",new pe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Tb extends Ga{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Hy extends di{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ju=new It,kc=new bo,Ar=new ui,Rr=new A;class Eb extends ve{constructor(t=new Te,e=new Hy){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(i),Ar.radius+=a,t.ray.intersectsSphere(Ar)===!1)return;Ju.copy(i).invert(),kc.copy(t.ray).applyMatrix4(Ju);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),u=Math.min(c.count,r.start+r.count);for(let m=d,p=u;m<p;m++){const v=c.getX(m);Rr.fromBufferAttribute(f,v),Qu(Rr,v,l,i,t,e,this)}}else{const d=Math.max(0,r.start),u=Math.min(f.count,r.start+r.count);for(let m=d,p=u;m<p;m++)Rr.fromBufferAttribute(f,m),Qu(Rr,m,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=i.length;a<r;a++){const o=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Qu(s,t,e,n,i,a,r){const o=kc.distanceSqToPoint(s);if(o<e){const l=new A;kc.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class ci extends Fe{constructor(t,e,n,i,a,r,o,l,c){super(t,e,n,i,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class To extends Te{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const a=[],r=[],o=[],l=[],c=new A,h=new kt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){const u=n+f/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)a.push(f,f+1,0);this.setIndex(a),this.setAttribute("position",new pe(r,3)),this.setAttribute("normal",new pe(o,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new To(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ln extends Te{constructor(t=1,e=1,n=1,i=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),a=Math.floor(a);const h=[],f=[],d=[],u=[];let m=0;const p=[],v=n/2;let g=0;M(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new pe(f,3)),this.setAttribute("normal",new pe(d,3)),this.setAttribute("uv",new pe(u,2));function M(){const _=new A,L=new A;let E=0;const T=(e-t)/n;for(let C=0;C<=a;C++){const S=[],x=C/a,R=x*(e-t)+t;for(let F=0;F<=i;F++){const I=F/i,k=I*l+o,H=Math.sin(k),z=Math.cos(k);L.x=R*H,L.y=-x*n+v,L.z=R*z,f.push(L.x,L.y,L.z),_.set(H,T,z).normalize(),d.push(_.x,_.y,_.z),u.push(I,1-x),S.push(m++)}p.push(S)}for(let C=0;C<i;C++)for(let S=0;S<a;S++){const x=p[S][C],R=p[S+1][C],F=p[S+1][C+1],I=p[S][C+1];(t>0||S!==0)&&(h.push(x,R,I),E+=3),(e>0||S!==a-1)&&(h.push(R,F,I),E+=3)}c.addGroup(g,E,0),g+=E}function y(_){const L=m,E=new kt,T=new A;let C=0;const S=_===!0?t:e,x=_===!0?1:-1;for(let F=1;F<=i;F++)f.push(0,v*x,0),d.push(0,x,0),u.push(.5,.5),m++;const R=m;for(let F=0;F<=i;F++){const k=F/i*l+o,H=Math.cos(k),z=Math.sin(k);T.x=S*z,T.y=v*x,T.z=S*H,f.push(T.x,T.y,T.z),d.push(0,x,0),E.x=H*.5+.5,E.y=z*.5*x+.5,u.push(E.x,E.y),m++}for(let F=0;F<i;F++){const I=L+F,k=R+F;_===!0?h.push(k,k+1,I):h.push(k+1,k,I),C+=3}c.addGroup(g,C,_===!0?1:2),g+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ln(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ph extends ln{constructor(t=1,e=1,n=32,i=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,i,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new ph(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fn extends Te{constructor(t=.5,e=1,n=32,i=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let f=t;const d=(e-t)/i,u=new A,m=new kt;for(let p=0;p<=i;p++){for(let v=0;v<=n;v++){const g=a+v/n*r;u.x=f*Math.cos(g),u.y=f*Math.sin(g),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}f+=d}for(let p=0;p<i;p++){const v=p*(n+1);for(let g=0;g<n;g++){const M=g+v,y=M,_=M+n+1,L=M+n+2,E=M+1;o.push(y,_,E),o.push(_,L,E)}}this.setIndex(o),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fn(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ni extends Te{constructor(t=1,e=32,n=16,i=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const h=[],f=new A,d=new A,u=[],m=[],p=[],v=[];for(let g=0;g<=n;g++){const M=[],y=g/n;let _=0;g===0&&r===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let L=0;L<=e;L++){const E=L/e;f.x=-t*Math.cos(i+E*a)*Math.sin(r+y*o),f.y=t*Math.cos(r+y*o),f.z=t*Math.sin(i+E*a)*Math.sin(r+y*o),m.push(f.x,f.y,f.z),d.copy(f).normalize(),p.push(d.x,d.y,d.z),v.push(E+_,1-y),M.push(c++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){const y=h[g][M+1],_=h[g][M],L=h[g+1][M],E=h[g+1][M+1];(g!==0||r>0)&&u.push(y,_,E),(g!==n-1||l<Math.PI)&&u.push(_,L,E)}this.setIndex(u),this.setAttribute("position",new pe(m,3)),this.setAttribute("normal",new pe(p,3)),this.setAttribute("uv",new pe(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ni(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class mh extends di{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ch,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ab extends mh{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new kt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ve(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Me extends di{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ch,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=Qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function Cr(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Vy(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Gy(s){function t(i,a){return s[i]-s[a]}const e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function td(s,t,e){const n=s.length,i=new s.constructor(n);for(let a=0,r=0;r!==n;++a){const o=e[a]*t;for(let l=0;l!==t;++l)i[r++]=s[o+l]}return i}function gp(s,t,e,n){let i=1,a=s[0];for(;a!==void 0&&a[n]===void 0;)a=s[i++];if(a===void 0)return;let r=a[n];if(r!==void 0)if(Array.isArray(r))do r=a[n],r!==void 0&&(t.push(a.time),e.push.apply(e,r)),a=s[i++];while(a!==void 0);else if(r.toArray!==void 0)do r=a[n],r!==void 0&&(t.push(a.time),r.toArray(e,e.length)),a=s[i++];while(a!==void 0);else do r=a[n],r!==void 0&&(t.push(a.time),e.push(r)),a=s[i++];while(a!==void 0)}class Eo{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],a=e[n-1];t:{e:{let r;n:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<a)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=i,i=e[++n],t<i)break e}r=e.length;break n}if(!(t>=a)){const o=e[1];t<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=a,a=e[--n-1],t>=a)break e}r=n,n=0;break n}break t}for(;n<r;){const o=n+r>>>1;t<e[o]?r=o:n=o+1}if(i=e[n],a=e[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,i)}return this.interpolate_(n,a,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,a=t*i;for(let r=0;r!==i;++r)e[r]=n[a+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Wy extends Eo{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$s,endingEnd:$s}}intervalChanged_(t,e,n){const i=this.parameterPositions;let a=t-2,r=t+1,o=i[a],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Xs:a=t,o=2*e-n;break;case oo:a=i.length-2,o=e+i[a]-i[a+1];break;default:a=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xs:r=t,l=2*n-e;break;case oo:r=1,l=n+i[1]-i[0];break;default:r=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(t,e,n,i){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-e)/(i-e),p=m*m,v=p*m,g=-d*v+2*d*p-d*m,M=(1+d)*v+(-1.5-2*d)*p+(-.5+d)*m+1,y=(-1-u)*v+(1.5+u)*p+.5*m,_=u*v-u*p;for(let L=0;L!==o;++L)a[L]=g*r[h+L]+M*r[c+L]+y*r[l+L]+_*r[f+L];return a}}class vp extends Eo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),f=1-h;for(let d=0;d!==o;++d)a[d]=r[c+d]*f+r[l+d]*h;return a}}class $y extends Eo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class On{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cr(e,this.TimeBufferType),this.values=Cr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Cr(t.times,Array),values:Cr(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $y(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vp(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wy(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ro:e=this.InterpolantFactoryMethodDiscrete;break;case Cc:e=this.InterpolantFactoryMethodLinear;break;case Lo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ro;case this.InterpolantFactoryMethodLinear:return Cc;case this.InterpolantFactoryMethodSmooth:return Lo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let a=0,r=i-1;for(;a!==i&&n[a]<t;)++a;for(;r!==-1&&n[r]>e;)--r;if(++r,a!==0||r!==i){a>=r&&(r=Math.max(r,1),a=r-1);const o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(i!==void 0&&Vy(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Lo,a=t.length-1;let r=1;for(let o=1;o<a;++o){let l=!1;const c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{const f=o*n,d=f-n,u=f+n;for(let m=0;m!==n;++m){const p=e[f+m];if(p!==e[d+m]||p!==e[u+m]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];const f=o*n,d=r*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++r}}if(a>0){t[r]=t[a];for(let o=a*n,l=r*n,c=0;c!==n;++c)e[l+c]=e[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Cc;class da extends On{constructor(t,e,n){super(t,e,n)}}da.prototype.ValueTypeName="bool";da.prototype.ValueBufferType=Array;da.prototype.DefaultInterpolation=ro;da.prototype.InterpolantFactoryMethodLinear=void 0;da.prototype.InterpolantFactoryMethodSmooth=void 0;class _p extends On{}_p.prototype.ValueTypeName="color";class po extends On{}po.prototype.ValueTypeName="number";class Xy extends Eo{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e);let c=t*o;for(let h=c+o;c!==h;c+=4)Zt.slerpFlat(a,0,r,c-o,r,c,l);return a}}class qa extends On{InterpolantFactoryMethodLinear(t){return new Xy(this.times,this.values,this.getValueSize(),t)}}qa.prototype.ValueTypeName="quaternion";qa.prototype.InterpolantFactoryMethodSmooth=void 0;class fa extends On{constructor(t,e,n){super(t,e,n)}}fa.prototype.ValueTypeName="string";fa.prototype.ValueBufferType=Array;fa.prototype.DefaultInterpolation=ro;fa.prototype.InterpolantFactoryMethodLinear=void 0;fa.prototype.InterpolantFactoryMethodSmooth=void 0;class Wa extends On{}Wa.prototype.ValueTypeName="vector";class Uc{constructor(t="",e=-1,n=[],i=lh){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=wn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let r=0,o=n.length;r!==o;++r)e.push(Yy(n[r]).scale(i));const a=new this(t.name,t.duration,e,t.blendMode);return a.uuid=t.uuid,a}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let a=0,r=n.length;a!==r;++a)e.push(On.toJSON(n[a]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const a=e.length,r=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);const h=Gy(l);l=td(l,1,h),c=td(c,1,h),!i&&l[0]===0&&(l.push(a),c.push(c[0])),r.push(new po(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,r)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){const c=t[o],h=c.name.match(a);if(h&&h.length>1){const f=h[1];let d=i[f];d||(i[f]=d=[]),d.push(c)}}const r=[];for(const o in i)r.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return r}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,d,u,m,p){if(u.length!==0){const v=[],g=[];gp(u,v,g,m),v.length!==0&&p.push(new f(d,v,g))}},i=[],a=t.name||"default",r=t.fps||30,o=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let f=0;f<c.length;f++){const d=c[f].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const u={};let m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let p=0;p<d[m].morphTargets.length;p++)u[d[m].morphTargets[p]]=-1;for(const p in u){const v=[],g=[];for(let M=0;M!==d[m].morphTargets.length;++M){const y=d[m];v.push(y.time),g.push(y.morphTarget===p?1:0)}i.push(new po(".morphTargetInfluence["+p+"]",v,g))}l=u.length*r}else{const u=".bones["+e[f].name+"]";n(Wa,u+".position",d,"pos",i),n(qa,u+".quaternion",d,"rot",i),n(Wa,u+".scale",d,"scl",i)}}return i.length===0?null:new this(a,l,i,o)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const a=this.tracks[n];e=Math.max(e,a.times[a.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function qy(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return po;case"vector":case"vector2":case"vector3":case"vector4":return Wa;case"color":return _p;case"quaternion":return qa;case"bool":case"boolean":return da;case"string":return fa}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Yy(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=qy(s.type);if(s.times===void 0){const e=[],n=[];gp(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}const Pi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class jy{constructor(t,e,n){const i=this;let a=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,a===!1&&i.onStart!==void 0&&i.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,o),r===o&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){const f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){const u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null}}}const Ky=new jy;class Ya{constructor(t){this.manager=t!==void 0?t:Ky,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,a){n.load(t,i,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ya.DEFAULT_MATERIAL_NAME="__DEFAULT";const qn={};class Zy extends Error{constructor(t,e){super(t),this.response=e}}class Rb extends Ya{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=Pi.get(t);if(a!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(a),this.manager.itemEnd(t)},0),a;if(qn[t]!==void 0){qn[t].push({onLoad:e,onProgress:n,onError:i});return}qn[t]=[],qn[t].push({onLoad:e,onProgress:n,onError:i});const r=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=qn[t],f=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),u=d?parseInt(d):0,m=u!==0;let p=0;const v=new ReadableStream({start(g){M();function M(){f.read().then(({done:y,value:_})=>{if(y)g.close();else{p+=_.byteLength;const L=new ProgressEvent("progress",{lengthComputable:m,loaded:p,total:u});for(let E=0,T=h.length;E<T;E++){const C=h[E];C.onProgress&&C.onProgress(L)}g.enqueue(_),M()}},y=>{g.error(y)})}}});return new Response(v)}else throw new Zy(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{const f=/charset="?([^;"\s]*)"?/i.exec(o),d=f&&f[1]?f[1].toLowerCase():void 0,u=new TextDecoder(d);return c.arrayBuffer().then(m=>u.decode(m))}}}).then(c=>{Pi.add(t,c);const h=qn[t];delete qn[t];for(let f=0,d=h.length;f<d;f++){const u=h[f];u.onLoad&&u.onLoad(c)}}).catch(c=>{const h=qn[t];if(h===void 0)throw this.manager.itemError(t),c;delete qn[t];for(let f=0,d=h.length;f<d;f++){const u=h[f];u.onError&&u.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Jy extends Ya{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,r=Pi.get(t);if(r!==void 0)return a.manager.itemStart(t),setTimeout(function(){e&&e(r),a.manager.itemEnd(t)},0),r;const o=Va("img");function l(){h(),Pi.add(t,this),e&&e(this),a.manager.itemEnd(t)}function c(f){h(),i&&i(f),a.manager.itemError(t),a.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(t),o.src=t,o}}class Qy extends Ya{constructor(t){super(t)}load(t,e,n,i){const a=new Fe,r=new Jy(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){a.image=o,a.needsUpdate=!0,e!==void 0&&e(a)},n,i),a}}class Ao extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class xp extends Ao{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const cl=new It,ed=new A,nd=new A;class gh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uh,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ed.setFromMatrixPosition(t.matrixWorld),e.position.copy(ed),nd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nd),e.updateMatrixWorld(),cl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class t1 extends gh{constructor(){super(new qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=oa*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,a=t.distance||e.far;(n!==e.fov||i!==e.aspect||a!==e.far)&&(e.fov=n,e.aspect=i,e.far=a,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Cb extends Ao{constructor(t,e,n=0,i=Math.PI/3,a=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.distance=n,this.angle=i,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new t1}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const id=new It,Ea=new A,hl=new A;class e1 extends gh{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new kt(4,2),this._viewportCount=6,this._viewports=[new ee(2,1,1,1),new ee(0,1,1,1),new ee(3,1,1,1),new ee(1,1,1,1),new ee(3,0,1,1),new ee(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,a=t.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),Ea.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ea),hl.copy(n.position),hl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(hl),n.updateMatrixWorld(),i.makeTranslation(-Ea.x,-Ea.y,-Ea.z),id.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(id)}}class Pb extends Ao{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new e1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class n1 extends gh{constructor(){super(new ap(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Nc extends Ao{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new n1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Lb{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Ib extends Ya{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,r=Pi.get(t);if(r!==void 0){if(a.manager.itemStart(t),r.then){r.then(c=>{e&&e(c),a.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(r),a.manager.itemEnd(t)},0),r}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(c){return Pi.add(t,c),e&&e(c),a.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Pi.remove(t),a.manager.itemError(t),a.manager.itemEnd(t)});Pi.add(t,l),a.manager.itemStart(t)}}class i1{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,a,r;switch(e){case"quaternion":i=this._slerp,a=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,a=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,a=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=a,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,a=t*i+i;let r=this.cumulativeWeight;if(r===0){for(let o=0;o!==i;++o)n[a+o]=n[o];r=e}else{r+=e;const o=e/r;this._mixBufferRegion(n,a,0,o,i)}this.cumulativeWeight=r}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,a=this.cumulativeWeight,r=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,a<1){const l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-a,e)}r>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let a=n,r=i;a!==r;++a)e[a]=e[i+a%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,a){if(i>=.5)for(let r=0;r!==a;++r)t[e+r]=t[n+r]}_slerp(t,e,n,i){Zt.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,a){const r=this._workIndex*a;Zt.multiplyQuaternionsFlat(t,r,t,e,t,n),Zt.slerpFlat(t,e,t,e,t,r,i)}_lerp(t,e,n,i,a){const r=1-i;for(let o=0;o!==a;++o){const l=e+o;t[l]=t[l]*r+t[n+o]*i}}_lerpAdditive(t,e,n,i,a){for(let r=0;r!==a;++r){const o=e+r;t[o]=t[o]+t[n+r]*i}}}const vh="\\[\\]\\.:\\/",s1=new RegExp("["+vh+"]","g"),_h="[^"+vh+"]",a1="[^"+vh.replace("\\.","")+"]",r1=/((?:WC+[\/:])*)/.source.replace("WC",_h),o1=/(WCOD+)?/.source.replace("WCOD",a1),l1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_h),c1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_h),h1=new RegExp("^"+r1+o1+l1+c1+"$"),u1=["material","materials","bones","map"];class d1{constructor(t,e,n){const i=n||ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=n.length;i!==a;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ce{constructor(t,e,n){this.path=e,this.parsedPath=n||ce.parseTrackName(e),this.node=ce.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ce.Composite(t,e,n):new ce(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(s1,"")}static parseTrackName(t){const e=h1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const a=n.nodeName.substring(i+1);u1.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(a){for(let r=0;r<a.length;r++){const o=a[r];if(o.name===e||o.uuid===e)return o;const l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,a=n.length;i!==a;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let a=e.propertyIndex;if(t||(t=ce.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const r=t[i];if(r===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ce.Composite=d1;ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ce.prototype.GetterByBindingType=[ce.prototype._getValue_direct,ce.prototype._getValue_array,ce.prototype._getValue_arrayElement,ce.prototype._getValue_toArray];ce.prototype.SetterByBindingTypeAndVersioning=[[ce.prototype._setValue_direct,ce.prototype._setValue_direct_setNeedsUpdate,ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_array,ce.prototype._setValue_array_setNeedsUpdate,ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_arrayElement,ce.prototype._setValue_arrayElement_setNeedsUpdate,ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_fromArray,ce.prototype._setValue_fromArray_setNeedsUpdate,ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class f1{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const a=e.tracks,r=a.length,o=new Array(r),l={endingStart:$s,endingEnd:$s};for(let c=0;c!==r;++c){const h=a[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=jm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const i=this._clip.duration,a=t._clip.duration,r=a/i,o=i/a;t.warp(1,r,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,a=i.time,r=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=a,l[1]=a+n,c[0]=t/r,c[1]=e/r,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}const a=this._startTime;if(a!==null){const l=(t-a)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);const r=this._updateTime(e),o=this._updateWeight(t);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Zm:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(r),c[h].accumulateAdditive(o);break;case lh:default:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(r),c[h].accumulate(i,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,a=this._loopCount;const r=n===Km;if(t===0)return a===-1?i:r&&(a&1)===1?e-i:i;if(n===Ym){a===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(a===-1&&(t>=0?(a=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),i>=e||i<0){const o=Math.floor(i/e);i-=e*o,a+=Math.abs(o);const l=this.repetitions-a;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){const c=t<0;this._setEndings(c,!c,r)}else this._setEndings(!1,!1,r);this._loopCount=a,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(r&&(a&1)===1)return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=Xs,i.endingEnd=Xs):(t?i.endingStart=this.zeroSlopeAtStart?Xs:$s:i.endingStart=oo,e?i.endingEnd=this.zeroSlopeAtEnd?Xs:$s:i.endingEnd=oo)}_scheduleFading(t,e,n){const i=this._mixer,a=i.time;let r=this._weightInterpolant;r===null&&(r=i._lendControlInterpolant(),this._weightInterpolant=r);const o=r.parameterPositions,l=r.sampleValues;return o[0]=a,l[0]=e,o[1]=a+t,l[1]=n,this}}const p1=new Float32Array(1);class m1 extends ds{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,a=i.length,r=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let f=0;f!==a;++f){const d=i[f],u=d.name;let m=h[u];if(m!==void 0)++m.referenceCount,r[f]=m;else{if(m=r[f],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,u));continue}const p=e&&e._propertyBindings[f].binding.parsedPath;m=new i1(ce.create(n,u,p),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,u),r[f]=m}o[f].resultBuffer=m.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,i=t._clip.uuid,a=this._actionsByClip[i];this._bindAction(t,a&&a.knownActions[0]),this._addInactiveAction(t,i,n)}const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const a=e[n];a.useCount++===0&&(this._lendBinding(a),a.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const a=e[n];--a.useCount===0&&(a.restoreOriginalState(),this._takeBackBinding(a))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,a=this._actionsByClip;let r=a[e];if(r===void 0)r={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,a[e]=r;else{const o=r.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=i.length,i.push(t),r.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const a=t._clip.uuid,r=this._actionsByClip,o=r[a],l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;const f=o.actionByRoot,d=(t._localRoot||this._root).uuid;delete f[d],l.length===0&&delete r[a],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const a=e[n];--a.referenceCount===0&&this._removeInactiveBinding(a)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,a=e[i];t._cacheIndex=i,e[i]=t,a._cacheIndex=n,e[n]=a}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,a=e[i];t._cacheIndex=i,e[i]=t,a._cacheIndex=n,e[n]=a}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,a=this._bindings;let r=i[e];r===void 0&&(r={},i[e]=r),r[n]=t,t._cacheIndex=a.length,a.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,a=n.path,r=this._bindingsByRootAndName,o=r[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete o[a],Object.keys(o).length===0&&delete r[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,a=e[i];t._cacheIndex=i,e[i]=t,a._cacheIndex=n,e[n]=a}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,a=e[i];t._cacheIndex=i,e[i]=t,a._cacheIndex=n,e[n]=a}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new vp(new Float32Array(2),new Float32Array(2),1,p1),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,a=e[i];t.__cacheIndex=i,e[i]=t,a.__cacheIndex=n,e[n]=a}clipAction(t,e,n){const i=e||this._root,a=i.uuid;let r=typeof t=="string"?Uc.findByName(i,t):t;const o=r!==null?r.uuid:t,l=this._actionsByClip[o];let c=null;if(n===void 0&&(r!==null?n=r.blendMode:n=lh),l!==void 0){const f=l.actionByRoot[a];if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],r===null&&(r=c._clip)}if(r===null)return null;const h=new f1(this,r,e,n);return this._bindAction(h,c),this._addInactiveAction(h,o,a),h}existingAction(t,e){const n=e||this._root,i=n.uuid,a=typeof t=="string"?Uc.findByName(n,t):t,r=a?a.uuid:t,o=this._actionsByClip[r];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,a=Math.sign(t),r=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,a,r);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(r);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,a=i[n];if(a!==void 0){const r=a.knownActions;for(let o=0,l=r.length;o!==l;++o){const c=r[o];this._deactivateAction(c);const h=c._cacheIndex,f=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=h,e[h]=f,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const r in n){const o=n[r].actionByRoot,l=o[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,a=i[e];if(a!==void 0)for(const r in a){const o=a[r];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jc);function yp(s){const t=new Map,e=new Map,n=s.clone();return Mp(s,n,function(i,a){t.set(a,i),e.set(i,a)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const a=i,r=t.get(i),o=r.skeleton.bones;a.skeleton=r.skeleton.clone(),a.bindMatrix.copy(r.bindMatrix),a.skeleton.bones=o.map(function(l){return e.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),n}function Mp(s,t,e){e(s,t);for(let n=0;n<s.children.length;n++)Mp(s.children[n],t.children[n],e)}let Ys=null;function g1(s){Ys=s}function v1(){return Ys!==null}const Qr=[["pelvis","DEF-hips"],["spine_01","DEF-spine.001"],["spine_02","DEF-spine.002"],["spine_03","DEF-spine.003"],["neck_01","DEF-neck"],["Head","DEF-head"]];for(const[s,t]of[["l","L"],["r","R"]]){Qr.push([`clavicle_${s}`,`DEF-shoulder.${t}`],[`upperarm_${s}`,`DEF-upper_arm.${t}`],[`lowerarm_${s}`,`DEF-forearm.${t}`],[`hand_${s}`,`DEF-hand.${t}`],[`thigh_${s}`,`DEF-thigh.${t}`],[`calf_${s}`,`DEF-shin.${t}`],[`foot_${s}`,`DEF-foot.${t}`],[`ball_${s}`,`DEF-toe.${t}`]);for(const e of["index","middle","ring","pinky"])for(const n of[1,2,3])Qr.push([`${e}_0${n}_${s}`,`DEF-f_${e}.0${n}.${t}`]);for(const e of[1,2,3])Qr.push([`thumb_0${e}_${s}`,`DEF-thumb.0${e}.${t}`])}const _1={pelvis:"spine_01",spine_03:"neck_01",hand_l:"middle_01_l",hand_r:"middle_01_r"},sd=s=>s.replace(/\./g,""),ei=new It,ad=new It,ul=new Zt,x1=new Zt,An=new A,Ds=new A;function Pr(s,t,e){return ei.extractRotation(s.matrixWorld),e.setFromRotationMatrix(ei).premultiply(t)}const Mi=.087,y1=.112,dl=.108,rd=1.72,od=-.008;class M1{constructor(t,e,n,i){if(this.links=[],this.hipsRestDriver=new A,this.hipsRestTarget=new A,this.hipsParentInv=new It,this.legRatio=1,this.bodyInvQ=new Zt,this.feet=[],this.lift=0,this.number={value:0},this.bulk={value:0},this.belly={value:0},this.bodyMats=[],this.hairMat=null,this.hairMats=[],this.hairPieces=[],this.shoeMat=null,this.teamColor=new xt,this.sockColor=new xt(15922423),this.gear={uArm:{value:new kt},uGlove:{value:new kt},uWrist:{value:new kt},uUnder:{value:new xt(1381914)},uGloveCol:{value:new xt(1381914)},uBand:{value:new xt(16777215)},uSockTop:{value:.4},uTights:{value:0},uHem:{value:.56},uFace:{value:new ee},uNoseW:{value:0},uBeard:{value:0},uHair:{value:new xt(2760988)},uDelt:{value:.85},uBuild:{value:.95},uSecond:{value:new xt(862822)},uPattern:{value:0}},this.kitJersey=new xt,this.kitTrim=new xt(16777215),this.kitShorts=new xt,this.cap=null,this.band=null,this.hatMat=new Me({color:1513500,side:Ne}),!Ys)throw new Error("선수 모델이 아직 없습니다");this.body=e;const a=yp(Ys.body);this.model=a,a.rotation.y=Math.PI/2,a.scale.setScalar(i/1.81),e.add(a),e.updateWorldMatrix(!0,!0);const r=(f,d)=>{const u=sd(d);let m=null;return f.traverse(p=>{!m&&sd(p.name)===u&&(m=p)}),m},o=new Map,l=new Zt;for(const[f,d]of Qr){const u=r(a,f),m=r(t,d);!u||!m||(o.set(u,this.links.length),this.links.push({target:u,driver:m,parent:-1,parentRest:new Zt,driverRestInv:Pr(m,l,new Zt).invert(),rest:Pr(u,l,new Zt),now:new Zt}))}if(this.links.length<20)throw new Error("뼈대가 맞지 않습니다");for(const f of this.links){const d=f.target.parent;f.parent=d&&o.has(d)?o.get(d):-1,d&&Pr(d,l,f.parentRest);const u=_1[f.target.name];let m=null;u?m=r(a,u):m=f.target.children.find(v=>o.has(v))??null;const p=m?this.links[o.get(m)]:null;if(p){f.target.getWorldPosition(An),p.target.getWorldPosition(Ds).sub(An).normalize();const v=Ds.clone();f.driver.getWorldPosition(An),p.driver.getWorldPosition(Ds).sub(An).normalize(),f.rest.premultiply(ul.setFromUnitVectors(v,Ds))}}const c=this.links[0];this.hips=c,c.driver.getWorldPosition(this.hipsRestDriver),c.target.getWorldPosition(this.hipsRestTarget),this.legRatio=this.hipsRestTarget.y/Math.max(this.hipsRestDriver.y,.01),c.target.parent&&this.hipsParentInv.copy(c.target.parent.matrixWorld).invert();for(const f of["foot_l","foot_r","ball_l","ball_r"]){const d=r(a,f);d&&this.feet.push({bone:d,rest:d.getWorldPosition(An).y})}const h=r(a,"hand_r");if(!h)throw new Error("손 뼈가 없습니다");this.hand=h,this.dress(a,n)}setKit(t){this.kitJersey.setHex(t.jersey),this.kitTrim.setHex(t.trim),this.kitShorts.setHex(t.shorts),this.gear.uSecond.value.setHex(t.second),this.gear.uPattern.value=t.pattern,this.teamColor.setHex(t.jersey)}setBody(t,e){var F,I,k;const n=Ys,i=S1(t);let a=Math.floor(i()*qi.length);if(e&&e.length===qi.length){let H=(a/qi.length+i()/qi.length)*e.reduce((z,Q)=>z+Q,0);a=qi.length-1;for(let z=0;z<qi.length;z++)if((H-=e[z])<0){a=z;break}}const r=qi[a],o=[[26,-.017,-.07,.88,.22,.7],[22,-.012,-.03,.92,.2,.76],[22,-.007,0,.95,.24,.82],[10,-.002,0,1,.55,1],[12,.002,.13,.96,.1,.86],[8,.007,.2,1.01,.1,.94]];let l=i()*100,c=o[0];for(const H of o)if(c=H,(l-=H[0])<0)break;const h=i()-.5,f=i()-.5,d=c[4]+(i()-.5)*.1,u=c[2];this.bulk.value=c[1]+h*.004,this.belly.value=c[2]+f*.05,this.gear.uBuild.value=c[3]+h*.03,this.gear.uDelt.value=c[5]+f*.06;for(const H of this.bodyMats){const z=H;z.map=n.skins[r.skin%n.skins.length],z.color.setRGB(r.tint[0],r.tint[1],r.tint[2]),z.normalScale&&z.normalScale.setScalar(Le.clamp(d,.06,.6))}const m=r.hair;(F=this.hairMat)==null||F.color.setHex(m[Math.floor(i()*m.length)]);const p=(H,z)=>{let Q=i()*z.reduce((G,rt)=>G+rt,0);for(let G=0;G<H.length;G++)if((Q-=z[G])<0)return H[G];return H[H.length-1]},v=this.gear,g=p([0,1,2,-1],[40,50,5,5]),M=p([0,1,2,3],[60,20,10,10]),y=M===1||M===2,_=y?0:g;this.hairPieces.forEach((H,z)=>H.visible=z===_),this.cap&&(this.cap.visible=y,this.cap.rotation.y=M===2?Math.PI:0),this.band&&(this.band.visible=M===3&&g!==-1);const L=p([0,1,2,3],[34,30,26,10]);L===0?this.hatMat.color.copy(this.teamColor).multiplyScalar(.8):this.hatMat.color.setHex(L===1?1513500:L===2?15527665:11740715),i()<.07&&((I=this.hairMat)==null||I.color.setHex(p([14271098,13225170,11026476],[3,2,1])));const E=p([0,1,2],[55,25,20]);E===0?v.uUnder.value.setHex(1381914):E===1?v.uUnder.value.setHex(15330286):v.uUnder.value.copy(this.teamColor).multiplyScalar(.45);const T=p([0,1,2,3],[84,8,4,4]);v.uArm.value.set(T===1||T===2?1:0,T===1||T===3?1:0);const C=p([0,1,2,3],[88,6,3,3]);v.uGlove.value.set(C===1||C===2?1:0,C===1||C===3?1:0),v.uGloveCol.value.setHex(p([1381914,15330286,2838451,11740715],[60,20,10,10]));const S=p([0,1,2,3],[70,11,11,8]);v.uWrist.value.set(S===1||S===3?1:0,S===2||S===3?1:0),v.uBand.value.setHex(p([16777215,1381914,15910173,14168623],[45,30,13,12])),v.uSockTop.value=p([.19,.29,.4],[28,40,32]);const x=p([0,1,2],[50,28,22]);x===0?this.sockColor.setHex(15922423):x===1?this.sockColor.setHex(1513500):this.sockColor.copy(this.teamColor),v.uTights.value=p([0,1,2],[80,8,12]),v.uHem.value=.525+i()*.07;const R=()=>i()+i()-1;if(v.uFace.value.set(R(),R(),R(),u>0?Math.min(1,R()*.6+u):R()*.8),v.uNoseW.value=R(),v.uBeard.value=p([0,1],[93,7]),this.hairMat){v.uHair.value.copy(this.hairMat.color);for(const H of this.hairMats)H==null||H.color.copy(this.hairMat.color)}(k=this.shoeMat)==null||k.color.setHex(p([1645088,15921906,14168623,2056144,15262239,15760666,2601834,15026331,7040888],[26,22,9,9,9,8,6,4,7]))}setNumber(t){this.number.value=Math.max(0,Math.min(99,Math.round(t)))}update(t=!0){const e=this.bodyInvQ;ei.extractRotation(this.body.matrixWorld),e.setFromRotationMatrix(ei).invert();for(const n of this.links){Pr(n.driver,e,ul).multiply(n.driverRestInv),n.now.copy(ul).multiply(n.rest);const i=n.parent>=0?this.links[n.parent].now:n.parentRest;n.target.quaternion.copy(x1.copy(i).invert()).multiply(n.now)}if(ad.copy(this.body.matrixWorld).invert(),this.hips.driver.getWorldPosition(An).applyMatrix4(ad),Ds.set(this.hipsRestTarget.x+(An.x-this.hipsRestDriver.x)*this.legRatio,An.y*this.legRatio,this.hipsRestTarget.z+(An.z-this.hipsRestDriver.z)*this.legRatio),this.hips.target.position.copy(Ds.applyMatrix4(this.hipsParentInv)),!t||this.feet.length===0)this.lift=0;else{this.model.updateWorldMatrix(!0,!0);let n=1/0;for(const i of this.feet)n=Math.min(n,i.bone.getWorldPosition(An).y-i.rest);this.lift=Le.clamp(this.lift-n,0,.4)}this.model.position.y=this.lift}handWorld(t){return this.model.updateWorldMatrix(!0,!0),this.hand.getWorldPosition(t)}dress(t,e){const n=Ys,i=e.variant,a=new xt(ld[i*3%ld.length]),r=n.hairTex[i%n.hairTex.length];this.teamColor.setHex(e.color);const o=new Me({map:r,color:a,side:Ne,alphaTest:.35});this.hairMat=o,t.traverse(c=>{const h=c;if(!h.isSkinnedMesh)return;h.castShadow=!0,h.frustumCulled=!1;const f=(Array.isArray(h.material)?h.material[0]:h.material).name;f.includes("Eyes")?h.material=new Me({map:n.eye}):f.includes("Hair")?h.material=o:(h.material=E1(n.skins[(i*2+(i>>1))%n.skins.length],n.normal,{jersey:this.kitJersey.setHex(e.color),trim:this.kitTrim,shorts:this.kitShorts.setHex(e.color).multiplyScalar(.3),socks:this.sockColor,gear:this.gear,shoes:new xt(i%3===0?15921906:1645088),number:this.number,bulk:this.bulk,belly:this.belly}),this.bodyMats.push(h.material))});const l=this.links.find(c=>c.target.name==="Head");for(let c=0;l&&c<n.hairs.length;c++){const h=n.hairs[c].clone(!0);h.traverse(u=>{const m=u;if(!m.isMesh)return;const v=(Array.isArray(m.material)?m.material[0]:m.material).name.includes("Hair_2")?1:0;this.hairMats[v]||(this.hairMats[v]=new Me({map:n.hairTex[v%n.hairTex.length],color:a,side:Ne,alphaTest:.35})),m.material=this.hairMats[v],m.castShadow=!0}),h.updateWorldMatrix(!0,!0);const f=new hi().setFromObject(h).max.y;f<1.8&&(h.position.y+=1.826-f);const d=new ae;d.add(h),t.updateWorldMatrix(!0,!0),ei.copy(l.target.matrixWorld).invert().multiply(t.matrixWorld),d.applyMatrix4(ei),d.visible=c===(i*5+1)%n.hairs.length,this.hairPieces.push(d),l.target.add(d)}if(l){const c=new ae,h=new Ot(new Ni(Mi,20,10,0,Math.PI*2,0,Math.PI*.56),this.hatMat);h.scale.set(1,y1/Mi,dl/Mi);const f=new Ot(new ln(Mi*.86,Mi*.86,.008,18,1,!1,-Math.PI/2,Math.PI),this.hatMat);f.scale.set(1,1,1.05),f.position.set(0,.004,dl*.8),f.rotation.x=.2,c.rotation.x=-.1,h.castShadow=f.castShadow=!0,c.add(h,f);const d=new ae;d.position.set(0,rd,od),d.add(c);const u=new Ot(new ln(Mi*.99,Mi,.03,18,1,!0),this.hatMat);u.scale.set(1,1,dl/Mi),u.position.set(0,rd+.012,od),u.rotation.x=-.18;for(const m of[d,u]){const p=new ae;p.add(m),t.updateWorldMatrix(!0,!0),ei.copy(l.target.matrixWorld).invert().multiply(t.matrixWorld),p.applyMatrix4(ei),l.target.add(p)}c.visible=u.visible=!1,this.cap=c,this.band=u}if(this.feet.length===4){const c=new xt(i%3===0?15921906:1645088),h=n.normal?new mh({color:c,roughness:.55,metalness:0,vertexColors:!0}):new Me({color:c,vertexColors:!0});this.shoeMat=h,t.updateWorldMatrix(!0,!0);for(const f of[0,1]){const d=this.feet[f].bone,u=this.feet[f+2].bone,m=d.getWorldPosition(new A),p=u.getWorldPosition(new A),v=new A(p.x-m.x,0,p.z-m.z),g=v.length();if(g<.02)continue;v.divideScalar(g);const M=new A(-v.z,0,v.x),y=new It().makeBasis(v,new A(0,1,0),M),_=(L,E,T,C,S)=>{const x=new Ni(1,14,10),R=x.attributes.position,F=new Float32Array(R.count*3),I=S*.45;for(let H=0;H<R.count;H++){const z=(E+T)/2+R.getX(H)*((T-E)/2),Q=Math.max(.003,I+R.getY(H)*(S-I));R.setXYZ(H,z,Q,R.getZ(H)*C);const G=Q<.016?.2:Q<.034?1.9:1;F.set([G,G,G],H*3)}x.setAttribute("color",new Ge(F,3)),x.computeVertexNormals(),x.applyMatrix4(y),x.translate(m.x,0,m.z),x.applyMatrix4(ei.copy(L.matrixWorld).invert());const k=new Ot(x,h);k.castShadow=!0,L.add(k)};_(d,-.085,g+.012,.056,Math.max(m.y+.035,.11)),_(u,g-.045,g+.105,.054,.062)}}}}const ld=[2760988,4863268,1512730,7031342,3420207,9071173],ks=[1512730,2169367,2760988],fl=[166,120,88],Us=s=>Math.pow(s/255,2.2);function Si(s,t,e,n){return{skin:0,tint:[Us(s)/Us(fl[0]),Us(t)/Us(fl[1]),Us(e)/Us(fl[2])],hair:n}}const qi=[Si(230,186,164,[9071173,11569746,7031342,4863268,8010530]),Si(224,176,148,[4863268,2760988,7031342,1512730]),Si(216,166,132,ks),Si(196,146,110,ks),Si(176,128,92,ks),Si(144,100,70,ks),Si(108,74,54,ks),Si(74,52,42,ks)];function S1(s){let t=s>>>0||1;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}let Ns=null;function b1(){if(Ns)return Ns;const s=document.createElement("canvas");s.width=640,s.height=96;const t=s.getContext("2d");if(t){t.fillStyle="#000",t.fillRect(0,0,640,96),t.fillStyle="#fff",t.font='900 104px "Arial Narrow", "Roboto Condensed", Arial, sans-serif',t.textAlign="center",t.textBaseline="alphabetic";for(let e=0;e<10;e++){const n=t.measureText(String(e)),i=Math.min(1,55/n.width);t.save(),t.translate(e*64+32,86),t.scale(i,1.05),t.fillText(String(e),0,0),t.restore()}}return Ns=new ci(s),Ns.generateMipmaps=!1,Ns.minFilter=Sn,Ns}const w1=`
uniform float uBulk, uBelly, uHem, uNoseW, uBuild, uDelt;
uniform vec4 uFace;
// 얼굴 (잰 값: 턱 끝 y 1.57, 입 1.61, 코끝 1.65·z 0.115, 눈 1.69, 귀 반폭 0.09). 눈(y 1.67 위)은 따로 된 메시라 움직이지 않는다.
vec3 faceShape(vec3 p) {
  vec3 o = p;
  float front = smoothstep(-0.02, 0.04, p.z);
  float sx = p.x < 0.0 ? -1.0 : 1.0;
  float ax = abs(p.x);
  // 턱 너비: 입 높이 아래의 옆면을 넓히거나 좁힌다
  float jawW = smoothstep(1.668, 1.625, p.y) * smoothstep(1.56, 1.585, p.y) * front;
  o.x *= 1.0 + uFace.x * 0.13 * jawW;
  // 턱 길이: 앞쪽 아래를 내리거나 올린다 (목은 그대로)
  float chinW = smoothstep(1.64, 1.585, p.y) * smoothstep(0.03, 0.075, p.z);
  o.y -= uFace.y * 0.011 * chinW;
  o.z += uFace.y * 0.004 * chinW;
  // 코: 높이와 너비
  vec2 nd = vec2(p.x / 0.024, (p.y - 1.652) / 0.028);
  float noseW = exp(-dot(nd, nd)) * smoothstep(0.07, 0.1, p.z);
  o.z += uFace.z * 0.009 * noseW;
  o.x *= 1.0 + uNoseW * 0.3 * noseW;
  // 볼살
  vec2 cd = vec2((ax - 0.055) / 0.03, (p.y - 1.628) / 0.03);
  float cheekW = exp(-dot(cd, cd)) * front;
  o.x += sx * uFace.w * 0.007 * cheekW;
  o.z += uFace.w * 0.003 * cheekW;
  return o;
}
// 옷이 통 모양으로 뜨는 정도 (1 = 헐렁한 통, 0 = 몸 그대로)
const float FIT = 0.7;
vec3 kitShape0(vec3 p, inout vec3 n) {
  float ax = abs(p.x);
  float sx = p.x < 0.0 ? -1.0 : 1.0;
  float y = p.y;
  vec3 o = p;
  if (ax > 0.21 && y > 1.3) {
    // 어깨 근육: 팔 축(y 1.435, z -0.07) 쪽으로 줄인다. 팔꿈치 쪽으로 갈수록 그대로.
    float dk = mix(uDelt, 1.0, smoothstep(0.4, 0.56, ax));
    p.y = 1.435 + (p.y - 1.435) * dk;
    p.z = -0.07 + (p.z + 0.07) * dk;
    o = p;
    o += n * uBulk * 0.7 * (1.0 - smoothstep(0.6, 0.7, ax));
    // 어깨가 좁은 몸은 팔 전체가 그만큼 안쪽에 달린다
    float inX = sx * 0.208 * (1.0 - uBuild);
    if (ax >= 0.43) o.x -= inX;
    if (ax < 0.43) {
      float rad = (0.058 + uBulk) * mix(uDelt, 1.0, 0.3);
      vec2 q = vec2(y - 1.435, p.z + 0.07) / rad;
      float r = length(q);
      float k = smoothstep(0.22, 0.3, ax);
      if (r < 1.0 && r > 0.001) {
        vec2 t = q / r * rad * mix(r, 1.0, k * FIT);
        o.y = 1.435 + t.x;
        o.z = -0.07 + t.y;
        n = normalize(mix(n, vec3(0.0, q.x, q.y) / r, 0.35 * k));
      }
      o += n * 0.003;
      o.x -= inX;
    }
    return o;
  }
  if (y >= 1.56) return faceShape(p);
  if (y >= 0.95) {
    float fat = 1.0 + uBelly * smoothstep(1.46, 1.2, y);
    // 통은 가슴에서 허리로 가며 좁아진다 (몸보다 3cm쯤만 넉넉하게). 가슴 너비 그대로 밑단까지 내리면 상자를 입은 것처럼 덩치가 커 보인다.
    float w = smoothstep(1.34, 1.12, y);
    float hem = smoothstep(1.1, 0.95, y);
    // 어깨·가슴 너비: 몸 자체를 좌우로 줄인다 (통은 밖으로만 밀기 때문에 통만 좁혀서는 어깨가 그대로 남는다)
    float narrow = mix(1.0, uBuild, smoothstep(1.1, 1.32, y) * max(smoothstep(1.56, 1.49, y), smoothstep(0.08, 0.16, ax)));
    p.x *= narrow;
    o.x = p.x;
    // 축구 유니폼처럼 몸에 붙는 상의 (사용자: 헐렁하게 하면 이상하다). 통은 몸에 거의 닿고, 살집이 있으면 그만큼만 늘어난다.
    float a = (mix(0.2 * uBuild, 0.15 * mix(uBuild, 1.0, 0.4), w) + 0.006 * hem) * fat;
    float b = (mix(0.136, 0.106, w) + 0.004 * hem) * fat * (1.0 + 0.3 * max(uBelly, 0.0) * step(-0.02, p.z));
    float zc = mix(0.02, 0.0, w);
    vec2 q = vec2(p.x / a, (p.z + zc) / b);
    float r = length(q);
    float k = smoothstep(1.5, 1.32, y);
    if (r < 1.0 && r > 0.001) {
      float s = mix(r, 1.0, k * FIT) / r;
      o.x = q.x * s * a;
      o.z = q.y * s * b - zc;
      n = normalize(mix(n, normalize(vec3(q.x / a, 0.0, q.y / b)), 0.4 * k));
    }
    return o + n * 0.003;
  }
  if (y >= uHem) {
    float k = smoothstep(0.95, 0.8, y);
    float rad = 0.088 + uBulk + 0.014 * smoothstep(0.8, uHem + 0.02, y);
    vec2 q = vec2(ax - 0.098, p.z + 0.032) / rad;
    float r = length(q);
    if (r < 1.0 && r > 0.001) {
      float s = mix(r, 1.0, k) / r;
      o.x = sx * max(0.0, 0.098 + q.x * s * rad);
      o.z = q.y * s * rad - 0.032;
      n = normalize(mix(n, vec3(sx * q.x, 0.0, q.y) / r, 0.6 * k));
    }
    return o + n * 0.005;
  }
  if (y >= 0.115) return o + n * uBulk * 0.8;
  return o + n * 0.006;
}
// 받은 몸은 어깨가 떡 벌어진 어른 체형이다. 가슴 위쪽을 7% 좁히고 팔을 그만큼 안으로 당긴다 (잰 값: 어깨 관절 반폭 0.21 → 0.195).
vec3 kitShape(vec3 p, inout vec3 n) {
  vec3 o = kitShape0(p, n);
  float nar = smoothstep(1.12, 1.36, p.y) * (1.0 - smoothstep(1.53, 1.6, p.y));
  if (abs(p.x) > 0.21 && p.y > 1.3) o.x -= (p.x < 0.0 ? -1.0 : 1.0) * 0.0147 * nar;
  else o.x *= 1.0 - 0.07 * nar;
  return o;
}
`,T1=`
uniform vec3 uJersey, uTrim, uShorts, uSocks, uShoes, uUnder, uGloveCol, uBand, uSecond;
uniform float uPattern;
uniform vec2 uArm, uGlove, uWrist;
uniform float uSockTop, uTights, uHem, uBeard;
uniform vec3 uHair;
// 수염: 턱선·콧수염·염소수염 자리를 머리카락 색으로 덮는다 (알파 = 짙은 정도)
vec4 beardColor(vec3 p) {
  if (uBeard < 0.5) return vec4(0.0);
  float ax = abs(p.x);
  float front = smoothstep(-0.035, 0.015, p.z);
  float lower = smoothstep(1.613, 1.604, p.y);
  float side = smoothstep(0.038, 0.052, ax);
  float jaw = front * smoothstep(1.672, 1.635, p.y) * max(lower, side) * smoothstep(1.553, 1.562, p.y);
  float mid = smoothstep(0.04, 0.028, ax);
  float must = mid * smoothstep(1.622, 1.628, p.y) * smoothstep(1.646, 1.639, p.y) * smoothstep(0.078, 0.088, p.z);
  float goat = mid * lower * smoothstep(0.05, 0.068, p.z) * smoothstep(1.556, 1.565, p.y);
  float a = uBeard < 1.5 ? max(jaw, must) * 0.3
          : uBeard < 2.5 ? max(jaw, must) * 0.85
          : uBeard < 3.5 ? max(goat, must) * 0.85
          : must * 0.85;
  return vec4(uHair * 0.9, a);
}
uniform sampler2D uDigits;
uniform float uNumber;
varying vec3 vBind;
// 숫자 그림에서 d번 숫자의 한 칸을 읽는다. uv가 칸 밖이면 0.
float digitMask(vec2 uv, float d) {
  float inside = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
  return texture2D(uDigits, vec2((d + clamp(uv.x, 0.03, 0.97)) / 10.0, clamp(uv.y, 0.0, 1.0))).r * inside;
}
// c: 번호 한가운데에서 잰 위치 (m, 보는 사람 기준 오른쪽 +x, 위 +y). h: 글자 높이
float numberMask(vec2 c, float h) {
  float w = h * 0.6;
  float tens = floor(uNumber / 10.0 + 0.001);
  float ones = uNumber - tens * 10.0;
  float y = c.y / h + 0.5;
  float one = digitMask(vec2(c.x / w + 0.5, y), ones);
  float two = digitMask(vec2(c.x / w + 1.0, y), tens) + digitMask(vec2(c.x / w, y), ones);
  return tens < 0.5 ? one : two;
}
// 상의 무늬 (data/kits.ts의 PATTERNS 순서). 실제 얼티미트 저지에서 흔한 구성들이다.
vec3 shirtColor(vec3 p) {
  float ax = abs(p.x);
  float y = p.y;
  vec3 c = uJersey;
  if (uPattern < 0.5) {
    // 기본: 옆구리 판(조금 어두운 팀 색)
    if (y < 1.36 && abs(p.z + 0.01) < 0.05 && ax > 0.12) c = uJersey * 0.72;
  } else if (uPattern < 1.5) {
    // 대각선 띠: 아랫배를 가로지르는 굵고 가는 띠 세 줄
    float d = y - 1.14 - p.x * 0.5;
    if (d < 0.025 && d > -0.03) c = uSecond;
    else if (d < -0.045 && d > -0.065) c = uTrim;
    else if (d < -0.08) c = mix(uJersey, uSecond, 0.55);
  } else if (uPattern < 2.5) {
    // 래글런: 목에서 겨드랑이로 내려가는 선 바깥(어깨·소매)이 다른 색
    if (y > 1.36 + (0.19 - ax) * 0.9) c = uSecond;
  } else if (uPattern < 3.5) {
    // 대각선 분할: 위아래 두 색, 경계에 가는 줄
    float d = y - 1.25 - p.x * 0.7;
    c = d > 0.0 ? uJersey : uSecond;
    if (abs(d) < 0.008) c = uTrim;
  } else if (uPattern < 4.5) {
    // 밑단 그라데이션: 아래로 갈수록 무늬 색으로 (가는 가로 줄이 섞이며 넘어간다)
    float t = smoothstep(1.3, 1.0, y);
    float lines = step(fract(y * 55.0), t * 0.9);
    c = mix(uJersey, uSecond, max(t * t, lines * step(0.08, t)));
  } else if (uPattern < 5.5) {
    // 셰브런: 가슴의 V자 줄 두 개
    float v = y - 1.36 + ax * 0.55;
    if (abs(v) < 0.022) c = uSecond;
    else if (abs(v + 0.045) < 0.009) c = uTrim;
  } else if (uPattern < 6.5) {
    // 가슴 띠: 굵은 가로 띠와 위아래 가는 줄
    if (y > 1.2 && y < 1.3) c = uSecond;
    if (abs(y - 1.31) < 0.006 || abs(y - 1.19) < 0.006) c = uTrim;
  } else if (uPattern < 7.5) {
    // 등고선: 바탕과 비슷한 색의 구불구불한 선
    float t = sin(y * 95.0 + sin(p.x * 24.0 + y * 9.0) * 2.4 + sin(p.z * 29.0) * 1.6);
    c = mix(uJersey, uSecond, smoothstep(0.9, 0.97, t) * 0.5);
  } else if (uPattern < 8.5) {
    // 옆 조각: 양옆에서 들어오는 톱니 모양 조각
    float edge = 0.105 + abs(fract(y * 7.0 + 0.2) - 0.5) * 0.17;
    if (ax > edge && y < 1.42) c = uSecond;
  } else {
    // 어깨띠: 어깨에서 반대쪽 허리로 내려가는 띠
    float d = abs(y - 1.23 - p.x * 1.15);
    if (d < 0.05) c = uSecond;
    else if (d < 0.058) c = uTrim;
  }
  return c;
}
vec4 kitColor(vec3 p) {
  float ax = abs(p.x);
  float y = p.y;
  float z = p.z;
  if (ax > 0.21 && y > 1.3) {
    // 팔: 반소매 + 소매 끝 줄, 그 아래는 맨살
    if (ax < 0.40) return vec4(uPattern > 1.5 && uPattern < 2.5 ? uSecond : uJersey, 1.0);
    if (ax < 0.43) return vec4(uTrim, 1.0);
    // 그 아래: 장갑(손), 긴 속소매(토시), 손목 밴드. 왼팔이 +x.
    bool left = p.x > 0.0;
    if (ax > 0.695) return (left ? uGlove.x : uGlove.y) > 0.5 ? vec4(uGloveCol, 1.0) : vec4(0.0);
    if ((left ? uArm.x : uArm.y) > 0.5) return vec4(uUnder, 1.0);
    if (ax > 0.65 && (left ? uWrist.x : uWrist.y) > 0.5) return vec4(uBand, 1.0);
    return vec4(0.0);
  }
  if (y >= 1.56) return beardColor(p); // 머리·목 (수염만)
  if (y >= 0.95) {
    // 허리 아래(엉덩이 위쪽)는 반바지다. 상의 색으로 두면 상의 밑으로 엉덩이 굴곡이 비쳐 보인다.
    if (y < 1.02) return vec4(uShorts, 1.0);
    // 상의: 둥근 목선(앞이 조금 더 파인다), 옆구리 줄
    // 목선: 목 둘레를 도는 둥근 깃 + 앞은 얕은 V. (전에는 높이로만 잘라서 어깨 위에 흰 조각이 생겼다.)
    float d = y > 1.47 ? length(vec2(p.x, (z + 0.04) * 0.95)) : 1.0; // 목 둘레는 어깨 높이 위에서만 (아래까지 재면 등이 뚫린다)
    float vee = z > 0.0 ? y - (1.47 + ax * 0.95) : -1.0;
    if (d < 0.088 || vee > 0.0) return vec4(0.0);
    if (d < 0.104 || vee > -0.02) return vec4(uTrim, 1.0);
    // 옆구리 판(조금 어두운 팀 색)과 그 앞뒤의 가는 줄, 어깨에서 소매로 내려가는 줄
    vec3 base = shirtColor(p);
    if (uPattern < 0.5 && y < 1.36 && ax > 0.12 && abs(abs(z + 0.01) - 0.055) < 0.006) return vec4(uTrim, 1.0);
    // 왼쪽 가슴의 방패 모양 팀 표시 (입은 사람 기준 오른쪽 가슴 = -x)
    if (z > 0.0) {
      vec2 c = vec2(p.x + 0.075, y - 1.4);
      float sh = max(abs(c.x) - 0.024 + max(0.0, -c.y) * 0.75, abs(c.y) - 0.03);
      if (sh < 0.0) return vec4(sh > -0.005 ? uTrim : (c.y > 0.004 || abs(c.x) < 0.005 ? uJersey * 0.45 : uTrim), 1.0);
    }
    // 등번호(등에 크게)와 가슴 번호(작게). 등은 뒤에서 보므로 좌우를 뒤집는다.
    float num = z < 0.0 ? numberMask(vec2(-p.x, y - 1.31), 0.2) : numberMask(vec2(p.x - 0.075, y - 1.4), 0.075);
    return vec4(mix(base, uTrim, num), 1.0);
  }
  if (y >= uHem) {
    // 반바지 (밑단·옆줄)
    if (y < uHem + 0.025 || (ax > 0.165 && abs(z) < 0.04)) return vec4(uTrim, 1.0);
    return vec4(uShorts, 1.0);
  }
  if (y >= uSockTop) {
    // 무릎·정강이: 맨살이거나 타이츠 (1 = 반바지 밑으로 조금, 2 = 양말까지)
    if (uTights > 1.5 || (uTights > 0.5 && y > uHem - 0.1)) return vec4(uUnder, 1.0);
    return vec4(0.0);
  }
  if (y >= 0.115) return vec4(y > uSockTop - 0.045 ? uJersey : uSocks, 1.0); // 양말 (윗단은 팀 색)
  return vec4(uShoes, 1.0);
}
// 옷과 살이 만나는 곳의 그늘: 소매 끝·반바지 밑단·깃 바로 아래의 살, 양말 윗단 위는 옷에 가려 어둡다 (1 = 그대로).
float kitShade(vec3 p) {
  float ax = abs(p.x);
  if (ax > 0.21 && p.y > 1.3) return mix(0.62, 1.0, smoothstep(0.43, 0.475, ax));
  if (p.y >= 1.56) return 1.0;
  if (p.y >= 0.95) return p.y > 1.47 ? mix(0.7, 1.0, smoothstep(0.0, 0.03, 0.104 - length(vec2(p.x, (p.z + 0.04) * 0.95)))) : 1.0;
  if (p.y < uHem) return mix(0.6, 1.0, smoothstep(uHem, uHem - 0.05, p.y));
  return 1.0;
}
// 천의 주름: 헐렁한 옷은 밑단으로 갈수록 세로로 주름이 잡힌다. 주름 골은 어둡고 마루는 밝다 (1 = 그대로).
float kitFold(vec3 p) {
  float around = atan(p.x, p.z + 0.02);
  if (abs(p.x) > 0.21 && p.y > 1.3) return 1.0 + 0.05 * sin(p.x * 60.0 + sin(p.y * 40.0) * 1.5);
  if (p.y >= 0.95) {
    float hang = smoothstep(1.36, 1.0, p.y);
    return 1.0 + hang * (0.03 * sin(around * 9.0 + p.y * 5.0) + 0.02 * sin(around * 23.0 - p.y * 11.0));
  }
  if (p.y >= 0.56) return 1.0 + 0.06 * sin(atan(abs(p.x) - 0.098, p.z + 0.032) * 7.0 + p.y * 9.0);
  // 양말의 세로 골
  if (p.y >= 0.115 && p.y < uSockTop) return 1.0 + 0.05 * sin(atan(abs(p.x) - 0.114, p.z + 0.05) * 22.0);
  return 1.0;
}
`;function E1(s,t,e){const n=t?new mh({map:s,normalMap:t,roughness:.62,metalness:0}):new Me({map:s});return n.onBeforeCompile=i=>{Object.assign(i.uniforms,{uJersey:{value:e.jersey},uTrim:{value:e.trim},uShorts:{value:e.shorts},uSocks:{value:e.socks},...e.gear,uShoes:{value:e.shoes},uDigits:{value:b1()},uNumber:e.number,uBulk:e.bulk,uBelly:e.belly}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBind;
`+w1).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal = normalize(objectNormal);
vec3 kitPos = kitShape(position, objectNormal);`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBind = position;
transformed = kitPos;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+T1).replace("#include <map_fragment>",`#include <map_fragment>
vec4 kc = kitColor(vBind);
diffuseColor.rgb = mix(diffuseColor.rgb * kitShade(vBind), kc.rgb * kitFold(vBind), kc.a);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.92, kc.a);`),t&&(i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = normalize(mix(normal, nonPerturbedNormal, kc.a));`))},n.customProgramCacheKey=()=>t?"character-kit-pbr":"character-kit",n}const A1=["Frisbee_Throw","jog_strafe_left","jog_strafe_right","jog_backward"],xh=new Map,pl=new Map;function R1(s){xh.set(s.name,s)}function C1(s,t){const e=xh.get(s);if(!e)return 1;const n=(e.frames-1)*3;return Math.hypot(e.hip[n]-e.hip[0],e.hip[n+2]-e.hip[2])*t/((e.frames-1)/e.fps)}const Dn={Hips:"DEF-hips",Spine:"DEF-spine.001",Spine1:"DEF-spine.002",Spine2:"DEF-spine.003",Neck:"DEF-neck",Head:"DEF-head"};for(const[s,t]of[["Left","L"],["Right","R"]])Dn[`${s}Shoulder`]=`DEF-shoulder.${t}`,Dn[`${s}Arm`]=`DEF-upper_arm.${t}`,Dn[`${s}ForeArm`]=`DEF-forearm.${t}`,Dn[`${s}Hand`]=`DEF-hand.${t}`,Dn[`${s}UpLeg`]=`DEF-thigh.${t}`,Dn[`${s}Leg`]=`DEF-shin.${t}`,Dn[`${s}Foot`]=`DEF-foot.${t}`,Dn[`${s}ToeBase`]=`DEF-toe.${t}`;const P1={Hips:"Spine",Spine:"Spine1",Spine1:"Spine2",Spine2:"Neck",Neck:"Head",LeftShoulder:"LeftArm",LeftArm:"LeftForeArm",LeftForeArm:"LeftHand",RightShoulder:"RightArm",RightArm:"RightForeArm",RightForeArm:"RightHand",LeftUpLeg:"LeftLeg",LeftLeg:"LeftFoot",LeftFoot:"LeftToeBase",RightUpLeg:"RightLeg",RightLeg:"RightFoot",RightFoot:"RightToeBase"},cd=s=>s.replace(/\./g,"");function hd(s,t,e=!1){if(pl.has(s))return pl.get(s)??null;const n=xh.get(s);let i=null;if(n)try{i=L1(n,t,e)}catch(a){console.warn(`동작을 옮기지 못했습니다 (${s})`,a)}return pl.set(s,i),i}function L1(s,t,e){t.updateMatrixWorld(!0);const n=new Map;t.traverse(I=>n.set(cd(I.name),I));const i=I=>{const k=n.get(cd(Dn[I]));if(!k)throw new Error(`뼈 없음: ${Dn[I]}`);return k},a=I=>I.getWorldPosition(new A),r=a(i("LeftUpLeg")).sub(a(i("RightUpLeg")));r.y=0,r.normalize();const o=new A(0,1,0),l=new A().crossVectors(r,o),c=new Zt().setFromRotationMatrix(new It().makeBasis(r,o,l)),h=c.clone().invert(),f=s.bones.length,d=new Map,u=s.bones.map((I,k)=>{const H=i(I);return d.set(H,k),H}),m=u.map((I,k)=>{const H=I.getWorldQuaternion(new Zt),z=P1[s.bones[k]];if(z){const Q=a(i(z)).sub(a(I)).normalize(),G=new A(s.dirs[k*3],s.dirs[k*3+1],s.dirs[k*3+2]).applyQuaternion(c).normalize();H.premultiply(new Zt().setFromUnitVectors(Q,G))}return H}),p=u.map(I=>I.parent?I.parent.getWorldQuaternion(new Zt):new Zt),v=u.map(I=>I.parent&&d.has(I.parent)?d.get(I.parent):-1),g=u[0],M=a(g),y=g.parent?g.parent.matrixWorld.clone().invert():new It,_=new Float32Array(s.frames),L=u.map(()=>new Float32Array(s.frames*4)),E=new Float32Array(s.frames*3),T=u.map(()=>new Zt),C=new Zt,S=new Zt,x=new A,R=u.map(()=>new Zt);for(let I=0;I<s.frames;I++){_[I]=I/s.fps;for(let k=0;k<f;k++){const H=(I*f+k)*4;C.set(s.rot[H],s.rot[H+1],s.rot[H+2],s.rot[H+3]).normalize(),T[k].copy(c).multiply(C).multiply(h).multiply(m[k])}for(let k=0;k<f;k++)S.copy(v[k]>=0?T[v[k]]:p[k]).invert(),C.copy(S).multiply(T[k]),I>0&&C.dot(R[k])<0&&C.set(-C.x,-C.y,-C.z,-C.w),R[k].copy(C),C.toArray(L[k],I*4);if(x.set(s.hip[I*3],s.hip[I*3+1],s.hip[I*3+2]),e){const k=I/(s.frames-1);x.x-=(s.hip[(s.frames-1)*3]-s.hip[0])*k,x.z-=(s.hip[(s.frames-1)*3+2]-s.hip[2])*k}x.x-=s.hip[0],x.z-=s.hip[2],x.multiplyScalar(M.y).applyQuaternion(c),x.x+=M.x,x.z+=M.z,x.applyMatrix4(y).toArray(E,I*3)}const F=u.map((I,k)=>new qa(`${I.name}.quaternion`,_,L[k]));return F.push(new Wa(`${g.name}.position`,_,E)),new Uc(s.name,(s.frames-1)/s.fps,F)}const Fc=["Idle_Loop","Walk_Loop","Jog_Fwd_Loop","Sprint_Loop","Jump_Loop","Crouch_Idle_Loop","Crouch_Fwd_Loop","Dance_Loop"],Yn={start:.3,wind:1.1,follow:1.6};let ns=null;function I1(s,t){const e=new Map;for(const n of t)Fc.includes(n.name)&&e.set(n.name,n);return e.size!==Fc.length?!1:(ns={scene:s,clips:e},!0)}function Oc(){return ns!==null}const ud=s=>s.getClip().duration,j=(s,t,e)=>new A(s,t,e).normalize(),dd=[j(.35,-.85,.25),j(.95,.15,-.25)],xe=(s,t,e,n,i,a)=>[j(s,t,e),j(n,i,a)],fd=xe(-.2,-.8,-.5,.3,-.6,-.6),pd=xe(-.5,-.6,-.6,-.6,-.3,-.7),md=xe(.5,-.6,-.4,.7,-.1,-.3),Fs=xe(.1,-.9,-.4,.3,-.8,-.3),gd=xe(.7,.35,-.3,.8,.5,-.1),vd=xe(-.1,-.9,-.4,.2,-.7,-.6),D1={backhand:{arm:[xe(.35,-.45,-.55,-.35,.05,-1),xe(.55,-.1,.8,.5,.1,.85)],off:[fd,pd],twist:[.9,-.7],lean:[.12,.16],side:[0,0],leg:"back",step:1},huck:{arm:[xe(.1,-.4,-.75,-.65,0,-.75),xe(.5,.15,.85,.35,.45,.8)],off:[fd,pd],twist:[1.15,-.9],lean:[.16,.08],side:[0,0],leg:"back",step:1.15},forehand:{arm:[xe(-.15,-.7,.6,-.55,-.1,.8),xe(.5,-.6,.45,.95,-.05,.2)],off:[md,Fs],twist:[-.5,.55],lean:[.08,.12],side:[.2,.22],leg:"fore",step:1},hammer:{arm:[xe(-.2,.6,.75,-.45,.88,.15),xe(.75,.05,-.05,.7,-.65,-.3)],off:[gd,vd],twist:[-.4,.45],lean:[-.2,.42],side:[-.14,-.05],leg:"over",step:1},thumber:{arm:[xe(-.25,.55,.8,-.5,.85,.3),xe(.75,.1,.2,.8,-.55,0)],off:[gd,vd],twist:[-.45,.4],lean:[-.18,.4],side:[.14,.06],leg:"over",step:1},scoober:{arm:[xe(.25,.1,-.7,-.45,.35,-.6),xe(.65,.12,-.35,.92,.3,-.05)],off:[Fs,Fs],twist:[.35,-.1],lean:[.02,.1],side:[-.12,-.05],leg:"back",step:.5},blade:{arm:[xe(-.35,.25,.88,-.5,.75,.45),xe(.65,.25,.5,.9,-.3,.2)],off:[md,Fs],twist:[-.6,.5],lean:[-.05,.3],side:[.22,.1],leg:"fore",step:.9},push:{arm:[xe(.2,-.9,.2,.9,.3,0),xe(.6,-.6,.15,1,0,0)],off:[Fs,Fs],twist:[0,0],lean:[.05,.12],side:[0,0],leg:"back",step:0}},Rn=s=>s*s*(3-2*s);function _d(s,t){if(t!==0)for(const e of s)e.y-=t*.45,e.normalize()}const k1=s=>s==="forehand"?1:-1,U1=.42,N1=.7,jn=.95,xd=[j(.78,-.62,0),j(.05,-1,0)],yd=[j(-.3,-.95,0),j(-.45,-.9,0)],Lr=[j(.22,-.97,0),j(-.18,-.98,0)],F1=[j(.35,-.93,.05),j(-.7,-.7,.05)],O1=[j(-.75,-.65,-.05),j(-.8,-.6,-.05)],ml=[j(-1,-.1,.08),j(-1,.02,.08)],gl=[j(-1,-.1,-.08),j(-1,.02,-.08)],B1=[j(-1,-.02,.08),j(-.72,.7,.08)],z1=[j(-1,-.02,-.08),j(-.72,.7,-.08)],Md=[j(0,-1,0),j(0,-1,0)],H1=[j(.82,.55,.14),j(-.5,-.86,0)],V1=[j(.82,.55,-.14),j(-.5,-.86,0)],G1=[j(.75,.6,.25),j(.9,.4,.05)],W1=[j(.75,.6,-.25),j(.9,.4,-.05)],$1=[j(.8,-.45,.35),j(.55,.75,-.3)],X1=[j(.8,-.45,-.35),j(.55,.75,.3)],Sd=[new A,new A],bd=[new A,new A],wd=[j(.82,-.55,.14),j(-.42,-.9,0)],Td=[j(.82,-.55,-.14),j(-.42,-.9,0)];function Ir(s,t,e,n,i){const a=Math.cos(n),r=Math.sin(n);for(let o=0;o<2;o++){const l=s[o].x+(t[o].x-s[o].x)*e,c=s[o].y+(t[o].y-s[o].y)*e,h=s[o].z+(t[o].z-s[o].z)*e;i[o].set(l*a+c*r,-l*r+c*a,h).normalize()}}const q1=[j(.88,-.45,.12),j(-.28,-.96,0)],Y1=[j(-.32,-.95,-.06),j(-.98,-.12,-.06)],j1=[j(.8,-.6,.1),j(.12,-.99,.02)],K1=[j(-.15,-.99,.1),j(-.8,-.6,.02)],Z1=[j(.8,-.6,-.1),j(.12,-.99,-.02)],J1=[j(-.15,-.99,-.1),j(-.8,-.6,-.02)],Q1=[j(.2,-.72,.66),j(.05,-.95,.3)],tM=[j(0,-.86,.5),j(0,-.9,.44)],eM=[j(.2,-.72,-.66),j(.05,-.95,-.3)],nM=[j(0,-.86,-.5),j(0,-.9,-.44)],Ed=[j(.3,-.8,.52),j(-.15,-.93,.34)],iM=[j(.3,-.95,.1),j(-.4,-.9,.1)],Ad=[j(.3,-.8,-.52),j(-.15,-.93,-.34)],sM=[j(.3,-.95,-.1),j(-.4,-.9,-.1)],Rd=[j(.04,-1,0),j(-.06,-1,0)],vl={back:[j(.78,-.6,-.2),j(.38,-.92,0)],fore:[j(.25,-.62,.74),j(.05,-.93,.36)],over:[j(.42,-.9,.08),j(-.05,-1,0)]},aM={back:[j(.5,-.86,-.02),j(-.72,-.69,0)],fore:[j(.45,-.88,-.1),j(-.7,-.7,0)],over:[j(-.12,-.99,-.04),j(-.28,-.96,0)]},rM={back:.19,fore:.18,over:.05},oM={back:.07,fore:.04,over:.08},lM={back:j(.62,-.42,-.66),fore:j(.6,-.42,.68),over:j(.9,-.42,.1)},cM={back:j(.78,-.42,-.46),fore:j(.88,-.42,.2),over:j(.9,-.42,-.1)},Aa=[new A,new A],Cn=[new A,new A],Pn=[new A,new A],hM=.19,Cd=[j(-.25,-.85,.45),j(.05,-.95,.3)],Pd=[j(-.25,-.85,-.45),j(.05,-.95,-.3)],Os=[new A,new A],Bs=[new A,new A];function Dr(s,t,e,n,i,a){const r=t,o=e+a,l=n-i*hM,c=Math.hypot(r,o,l);s[1].set(r,o,l).normalize();const h=Le.clamp(1-c/.62,0,.8);s[0].copy(s[1]),s[0].y-=h*.9,s[0].z+=i*h*.5,s[0].x-=h*.3,s[0].normalize(),s[1].y+=h*.5,s[1].z-=i*h*.35,s[1].normalize()}const uM=[1,1.25,.9],Ld=.137,dM={back:[.72,.78,.82,.82,.45],fore:[.14,.18,.88,.9,.6],thumb:[.3,.3,.35,.35,.8]},fM=s=>s===null||s==="backhand"||s==="huck"||s==="push"?"back":s==="thumber"?"thumb":"fore",pM={hammer:-.95,blade:-1.25,scoober:.95,thumber:.95},Id=.72,_l=.06,xl=.3,mM=.5,Ra=new A,Ca=new A,yl=new A,He=new Zt,yn=new Zt,Ce=new Zt,Yi=new Zt,Dd=new Zt,kd=new pn,zs=[0,0,0,0,0],gM=new A,vM=new A,Ud=new It,Nd=new It;class _M{constructor(t,e){if(this.root=new ae,this.body=new ae,this.actions=new Map,this.lastJumpY=0,this.rise=0,this.brakeStep=0,this.breath=Math.random()*6.28,this.gaze=Math.random()*100,this.stance=0,this.shift=0,this.stanceKind="back",this.tLean=0,this.tSide=0,this.tRise=0,this.dropMul=1,this.fingersR=[],this.fingersL=[],this.gripR=xl,this.gripL=xl,this.fingerGrip=[.3,.3,.3,.3,.3],this.handFrame=null,this.discHeld=!1,this.discPos=new A,this.discN=new A(0,1,0),this.gripC=new A,this.gripD=new A,this.gripKind="back",this.twist=0,this.dive=0,this.bankLean=0,this.skin=null,this.spine=[],this.clavR=null,this.clavL=null,this.toeR=null,this.toeL=null,this.cheerT=0,this.mxThrow=null,this.mxW=0,this.mxPace=new Map,this.mxBack=!1,this.wantClip=new Map,this.clipW=new Map,!ns)throw new Error("마네킹 모델이 아직 없습니다");const n=yp(ns.scene);n.rotation.y=Math.PI/2,n.scale.setScalar(.95+e*7%5*.02),this.body.add(n),this.root.add(this.body);const i={jersey:new xt(t),trim:new xt(16777215),shorts:new xt(t).multiplyScalar(.32),socks:new xt(15922423),shoes:new xt(e%3===0?16119285:1513501),skin:new xt(Hd[e%Hd.length]),hair:new xt(Vd[e*3%Vd.length]),hairLine:[1.71,1.69,1.725,1.67][e%4]},a=EM(i);if(n.traverse(d=>{const u=d;u.isSkinnedMesh&&(u.castShadow=!0,u.frustumCulled=!1,u.material=a)}),v1())try{this.skin=new M1(n,this.body,{color:t,variant:e},1.74*n.scale.x),n.traverse(d=>{d.isSkinnedMesh&&(d.visible=!1)})}catch(d){console.warn("선수 모델을 입히지 못했습니다 → 마네킹으로 그립니다",d),this.skin=null}const r=d=>{const u=d.replace(/\./g,"");let m=null;if(n.traverse(p=>{!m&&p.name.replace(/\./g,"")===u&&(m=p)}),!m)throw new Error(`뼈대 없음: ${d}`);return m},o=d=>({upper:r(`DEF-upper_arm.${d}`),fore:r(`DEF-forearm.${d}`),hand:r(`DEF-hand.${d}`),u:new A(0,-1,0),f:new A(0,-1,0),w:0});this.armR=o("R"),this.armL=o("L");const l=d=>({thigh:r(`DEF-thigh.${d}`),shin:r(`DEF-shin.${d}`),foot:r(`DEF-foot.${d}`),t:new A(0,-1,0),s:new A(0,-1,0),w:0});this.legR=l("R"),this.legL=l("L"),this.head=r("DEF-head");try{this.spine=[r("DEF-spine.001"),r("DEF-spine.002"),r("DEF-spine.003")],this.clavR=r("DEF-shoulder.R"),this.clavL=r("DEF-shoulder.L"),this.toeR=r("DEF-toe.R"),this.toeL=r("DEF-toe.L")}catch{this.spine=[]}n.updateWorldMatrix(!0,!0);const c=d=>d.getWorldPosition(new A),h=d=>{const u=[];try{const m=c(r(`DEF-f_middle.02.${d}`)).sub(c(r(`DEF-f_middle.01.${d}`))).normalize(),p=c(r(`DEF-f_index.01.${d}`)).sub(c(r(`DEF-f_pinky.01.${d}`))).normalize(),v=new A().crossVectors(m,p).normalize();v.y>0&&v.negate();const g=new A().crossVectors(m,v).normalize();if(d==="R"){const y=r("DEF-hand.R").getWorldQuaternion(new Zt).invert(),_=m.clone(),L=p.clone().addScaledVector(_,-p.dot(_)).normalize(),E=new A().crossVectors(_,L),T=E.dot(v)>=0?1:-1;this.handFrame={d:_.applyQuaternion(y),a:L.applyQuaternion(y),n:E.multiplyScalar(T).applyQuaternion(y),sign:T}}for(const[M,y]of[["f_index",1],["f_middle",1],["f_ring",1],["f_pinky",1],["thumb",1]]){const _={bones:[],rest:[],axis:[],gain:y};let L=g,E=null;if(M==="thumb"){const T=c(r(`DEF-thumb.02.${d}`)).sub(c(r(`DEF-thumb.01.${d}`))).normalize();L=new A().crossVectors(T,v).normalize();const C=new A().crossVectors(m,T).dot(v)>=0?1:-1;E=m.clone().multiplyScalar(C)}for(const T of[1,2,3]){const C=r(`DEF-${M}.0${T}.${d}`);_.bones.push(C),_.rest.push(C.quaternion.clone());const S=C.getWorldQuaternion(new Zt).invert();_.axis.push(L.clone().applyQuaternion(S).normalize()),E&&T===1&&(_.adduct=E.clone().applyQuaternion(S).normalize())}u.push(_)}}catch{return[]}return u};this.fingersR=h("R"),this.fingersL=h("L"),this.mixer=new m1(n);for(const d of Fc){const u=ns.clips.get(d);if(!u)continue;const m=this.mixer.clipAction(u);m.play(),m.setEffectiveWeight(d==="Idle_Loop"?1:0),this.actions.set(d,m)}this.mixer.update(e*.37%2);const f=hd("Frisbee_Throw",ns.scene);if(f){const d=this.mixer.clipAction(f);d.play(),d.timeScale=0,d.setEffectiveWeight(0),this.actions.set("Frisbee_Throw",d),this.mxThrow=d}for(const d of["jog_strafe_left","jog_strafe_right","jog_backward"]){const u=hd(d,ns.scene,!0);if(!u)continue;const m=this.mixer.clipAction(u);m.play(),m.setEffectiveWeight(0),this.actions.set(d,m),this.mxPace.set(d,C1(d,jn))}}setNumber(t){var e;(e=this.skin)==null||e.setNumber(t)}setKit(t){var e;(e=this.skin)==null||e.setKit(t)}setBody(t,e){var n;(n=this.skin)==null||n.setBody(t,e)}handWorld(t){return this.skin?this.skin.handWorld(t):(this.root.updateWorldMatrix(!0,!0),this.armR.hand.getWorldPosition(t))}bend(t,e,n,i){Math.abs(e)+Math.abs(n)+Math.abs(i)<1e-4||(t.updateWorldMatrix(!0,!1),this.root.getWorldQuaternion(Ce),He.setFromEuler(kd.set(e,n,i,"XYZ")),yn.copy(Ce).multiply(He).multiply(Yi.copy(Ce).invert()),t.getWorldQuaternion(He).premultiply(yn),t.parent?t.parent.getWorldQuaternion(Ce).invert():Ce.identity(),t.quaternion.copy(Ce.multiply(He)),t.updateMatrix(),t.updateWorldMatrix(!1,!0))}want(t,e,n){if(e<=0)return;this.wantClip.set(t,(this.wantClip.get(t)??0)+e);const i=this.actions.get(t);i&&(i.timeScale=n)}blendClips(t){const e=1-Math.exp(-t/.07);let n=0;for(const[i]of this.actions){const a=this.clipW.get(i)??(i==="Idle_Loop"?1:0),r=a+((this.wantClip.get(i)??0)-a)*e;this.clipW.set(i,r),n+=r}for(const[i,a]of this.actions){const r=(this.clipW.get(i)??0)/(n>1e-4?n:1);a.enabled=!0,a.setEffectiveWeight(r)}this.wantClip.clear()}update(t,e){var tt;const n=t.speed,i=Le.clamp;let a,r=1,o=0;t.cheer===1&&t.jumpY<=.02&&n<.5?a="Dance_Loop":t.dive>0?(a="Idle_Loop",o=t.getUp>.65?.55:0):t.jumpY>.02?a="Idle_Loop":(n<.3?t.holding&&Math.abs(t.turn)>.4?(a="Walk_Loop",r=i(Math.abs(t.turn)/1.4,.7,1.9)):a="Idle_Loop":(t.sprinting||n>5.2||t.burst>.05)&&!t.braking?(a="Sprint_Loop",r=i(n/7.5,.72,1.2)*(1+.35*t.burst)):n>2.4?(a="Jog_Fwd_Loop",r=i(n/4.3,.7,1.35)):(a="Walk_Loop",r=i(n/1.5,.6,1.7)),t.marking&&n<4&&(o=U1),t.holding||(o=Math.max(o,t.plant*N1)));const l=t.chargeId??t.throwId,c=this.mxThrow!==null&&l==="backhand"&&t.throwRel===0&&t.dive<=0&&t.jumpY<=.02;if(this.mxThrow){const D=this.mxThrow;if(c)if(this.mxBack=!0,t.chargeId){const at=Yn.start+(Yn.wind-Yn.start)*(.45+.55*t.chargePower);D.time+=(at-D.time)*(1-Math.exp(-9*e))}else D.time=Math.max(D.time,Yn.wind)+(Yn.follow-Yn.wind)/.35*e,D.time>Yn.follow&&(D.time=Yn.follow);else this.mxBack&&n<.8&&!t.holding&&t.dive<=0&&t.jumpY<=.02&&D.time<ud(D)-.02?D.time=Math.min(D.time+e*1.25,ud(D)):this.mxBack=!1;const st=c||this.mxBack?1:0;this.mxW+=(st-this.mxW)*(1-Math.exp(-e/(st?.06:.14))),this.mxW<.01&&!st&&(D.time=Yn.start)}const h=1-this.mxW;this.want("Frisbee_Throw",this.mxW,0);let f=1;if(this.mxPace.size===3&&n>.6&&t.dive<=0&&t.jumpY<=.02&&!t.holding){const D=t.moveFwd/n,st=t.moveSide/n,at=Math.min(1,st*st),ct=D<0?Math.min(1,D*D):0;f=Math.max(0,1-at-ct);const Vt=st>0?"jog_strafe_right":"jog_strafe_left";this.want(Vt,at*(1-o)*h,i(n/this.mxPace.get(Vt),.55,1.7)),this.want("jog_backward",ct*(1-o)*h,i(n/this.mxPace.get("jog_backward"),.55,1.7))}this.want(a,(1-o)*h*f,r),this.want(n<.6?"Crouch_Idle_Loop":"Crouch_Fwd_Loop",o*h,i(n/1.4,.8,2.4)),this.blendClips(e),this.mixer.update(e);let d=null,u=null,m=0,p=0,v=0,g=!1,M=0,y=0,_=0,L=0,E=0,T=1;t.marking&&n<4&&(d=Sp,u=xM,m=p=1),t.holding&&(d=dd,m=1,u=null,p=0);const C=t.jumpY>.02,S=C||t.dive>0?0:t.brake,x=C||t.dive>0||t.holding?0:Math.abs(t.cut)*(1-S*.5);if(E-=.2*S*.85+.14*x*.6*(1-S),C&&!t.holding&&(d=Bc,u=yM,m=p=1),t.reach>.02&&!t.holding){const D=1-Math.min(1,Math.abs(t.reachY+.25)/.5);t.reachHand>=0&&Dr(Os,t.reachX,t.reachY,t.reachZ,1,t.reachHand===0?.1*D:0),t.reachHand<=0&&Dr(Bs,t.reachX,t.reachY,t.reachZ,-1,t.reachHand===0?-.1*D:0),d=t.reachHand>=0?Os:Cd,u=t.reachHand<=0?Bs:Pd,m=Math.max(m,t.reach),p=Math.max(p,t.reach),g=t.reach>.6;const st=Math.max(t.reachX,.25);v=-Le.clamp(Math.atan2(t.reachZ,st),-.9,.9)*.6*t.reach,t.reachHand!==0&&(L=Le.clamp(t.reachZ,-1,1)*.2*t.reach),_=Le.clamp((t.reachX-.55)/.6,0,1)*.24*t.reach*(1-t.reachUp),C||(E+=.05*t.reachUp*t.reach)}if(t.cheer===2){this.cheerT+=e;const D=.5-.5*Math.cos(this.cheerT*9);Ml[0].copy(Fd[0]).lerp(Od[0],D).normalize(),Ml[1].copy(Fd[1]).lerp(Od[1],D).normalize(),d=Ml,u=Bd,m=p=1}else t.cheer===3?(d=Bc,u=Bd,m=p=1):t.cheer===1&&t.jumpY<=.02&&(d=u=null,m=p=0);let R=0;t.blocking&&(R=t.reach>.02?t.reachZ>=0?1:-1:0,R!==0?(Dr(R>0?Os:Bs,t.reachX,t.reachY,t.reachZ,R,0),d=R>0?Os:Cd,u=R<0?Bs:Pd,L=R*.3,v=-R*.3,_=.1,g=!0):(d=bp,u=MM),m=p=1,C||(E-=R!==0?.19:.13));const F=t.dive>0&&t.diveFlip>0&&t.diveFlip<1;if(F){const D=Rn(Le.clamp((t.diveFlip-.12)/.2,0,1));Ir(G1,$1,D,t.divePitch,Sd),Ir(W1,X1,D,t.divePitch,bd),d=Sd,u=bd,m=p=1,g=!0}else if(t.dive>0&&t.getUp>.02)d=wp,u=wM,m=p=t.getUp<.62&&t.diveFlip<1?1:0;else if(t.dive>0&&Math.abs(t.diveRoll)>.08&&Math.abs(t.diveRoll)<Math.PI*2-.08)d=u=null,m=p=0;else if(t.dive>0){if(t.reach>.02&&!t.holding&&t.diveAir>0){const D=t.reachZ>=0;Dr(D?Os:Bs,t.reachX,t.reachY,t.reachZ,D?1:-1,0),d=D?Os:bM,u=D?zc:Bs}else d=SM,u=zc;m=p=1}const I=t.chargeId??t.throwId;if(I&&c)d=u=null,m=p=0,_=Math.max(t.throwBank,0)*.2-Math.max(-t.throwBank,0)*.1,g=t.chargeId===null;else if(I){const D=D1[I],st=t.chargeId!==null,at=.4+.6*t.chargePower,ct=st?0:Rn(Math.min(1,t.throwT*1.7)),Vt=st?0:Rn(Le.clamp((t.throwT-.1)/.8,0,1)),et=st?at:1;st?Sl(dd,D.arm[0],at,Pa):Sl(D.arm[0],D.arm[1],Vt,Pa),Sl(D.off[0],D.off[1],Vt,zd),_d(Pa,t.throwBank*(st?1:1-2*Vt)),t.throwRel!==0&&D.leg!=="over"&&_d(Pa,t.throwRel>0?-1.5:1.1),d=Pa,u=zd,m=1,p=et,v=Le.lerp(D.twist[0],D.twist[1],ct)*et,_=Le.lerp(D.lean[0],D.lean[1],ct)*et,L=Le.lerp(D.side[0],D.side[1],ct)*et;const _t=Math.max(t.throwBank,0),Lt=Math.max(-t.throwBank,0);_+=(_t*.2-Lt*.1)*et,T*=1+.2*_t-.12*Lt,t.throwRel>0?(_-=.14*et,E=.05*et,T=.35):t.throwRel<0&&(_+=.2*et,T=1.35),g=!st,D.step>0&&(M=et,T*=D.step,this.stanceKind=D.leg,st||(y=Math.sin(t.throwT*Math.PI*.5)))}const k=1-Math.exp(-(g?40:14)*e);this.twist+=(v-this.twist)*k,this.dive+=(t.dive-this.dive)*(1-Math.exp(-(t.dive>this.dive?40:12)*e));const H=1-Math.exp(-(M>this.stance?12:6)*e);this.stance+=(M-this.stance)*H,this.shift+=(y-this.shift)*(1-Math.exp(-(y>this.shift?30:5)*e));const z=this.stanceKind;this.tLean+=(_-this.tLean)*k,this.tSide+=(L-this.tSide)*k,this.tRise+=(E-this.tRise)*k,this.dropMul+=(T-this.dropMul)*H;const Q=this.tLean,G=jn+(t.diveHip-jn)*this.dive,rt=t.throwBank>0?t.throwBank*.16:t.throwBank*.04,pt=t.chargeId||t.throwId?rt*k1(t.chargeId??t.throwId):0;this.bankLean+=(pt-this.bankLean)*k;const Z=this.spine.length===3,ut=Z?.4:1,Ct=Z?.2:0,X=1-this.dive,Y=(this.bankLean+this.tSide)*X,ot=-Q*X,nt=this.twist*.7,Mt=Y*ut,Tt=ot*ut,Dt=t.lean*X+Tt-this.dive*t.divePitch;this.body.position.x=jn*Math.sin(Dt)*this.dive+oM[z]*this.shift*this.stance+jn*Math.sin(Tt),this.body.position.z=-jn*Math.sin(Mt),this.body.position.y=t.jumpY+G-jn*(1-this.dive)-jn*Math.cos(Dt)*this.dive-rM[z]*this.stance*this.dropMul+this.tRise+jn*(2-Math.cos(Mt)-Math.cos(Tt)),this.body.rotation.set(Mt+t.sideLean*X+t.diveRoll*this.dive,nt*ut,Dt),this.root.updateWorldMatrix(!0,!1),this.body.updateWorldMatrix(!1,!0);const he=F?Rn(Math.min(1,t.diveFlip/.1))*(1-Rn(Le.clamp((t.diveFlip-.75)/.25,0,1)))*1.25:0;for(const D of this.spine)this.bend(D,Y*Ct,nt*Ct,ot*Ct-he*.33);if(Z&&t.dive<=0){this.breath+=e*2*Math.PI*(.25+.6*t.effort);const D=(.012+.035*t.effort)*(1-Math.min(1,n/5)*.7),st=Math.sin(this.breath);this.bend(this.spine[2],0,0,st*D),this.clavR&&this.clavL&&(this.bend(this.clavR,-(.5+.5*st)*D*1.6,0,0),this.bend(this.clavL,(.5+.5*st)*D*1.6,0,0))}if(this.clavR&&d&&m>.02&&this.bend(this.clavR,-Math.max(0,d[0].y+.15)*.4*m,0,0),this.clavL&&u&&p>.02&&this.bend(this.clavL,Math.max(0,u[0].y+.15)*.4*p,0,0),this.driveArm(this.armR,d,m,k),this.driveArm(this.armL,u,p,k),e>0){const D=t.jumpY>this.lastJumpY+1e-4?1:0;this.rise+=(D-this.rise)*(1-Math.exp(-14*e)),this.lastJumpY=t.jumpY}let Nt=null,Qt=null,U=0;if(C&&t.dive<=0){if(U=1,t.jumpRun){const D=t.jumpLead>0;Ln(Lr,D?xd:yd,this.rise,Cn),Ln(Lr,D?yd:xd,this.rise,Pn)}else Ln(Lr,Rd,this.rise,Cn),Ln(Lr,Rd,this.rise,Pn);Nt=Cn,Qt=Pn}else if(t.dive>0){if(U=1,t.diveAir>0){const D=Rn(Math.min(1,t.diveT/.3));Ln(F1,ml,D,Cn),Ln(O1,gl,D,Pn)}else if(F){const D=Rn(Le.clamp(t.diveFlip/.3,0,1));Ir(Md,H1,D,t.divePitch,Cn),Ir(Md,V1,D,t.divePitch,Pn)}else if(t.diveFlip>=1){const D=Rn(Le.clamp((t.getUp-.65)/.35,0,1));Cn[0].copy(wd[0]),Cn[1].copy(wd[1]),Pn[0].copy(Td[0]),Pn[1].copy(Td[1]),U=1-D}else if(t.getUp<=.02)Ln(ml,B1,t.diveKick,Cn),Ln(gl,z1,t.diveKick*.8,Pn);else{const D=Rn(Le.clamp((t.getUp-.3)/.35,0,1)),st=Rn(Le.clamp((t.getUp-.65)/.35,0,1));Ln(ml,q1,D,Cn),Ln(gl,Y1,D,Pn),U=1-st}Nt=Cn,Qt=Pn}else if(t.blocking&&!C&&t.dive<=0)U=1,Nt=R>0?Q1:R<0?tM:Ed,Qt=R<0?eM:R>0?nM:Ad;else if((S>.04||x>.04)&&this.stance<=.02)if(this.brakeStep+=e*i(n/1.5,1.2,4.2),S>=x*1.6){const D=Math.floor(this.brakeStep)%2===0;Nt=D?j1:K1,Qt=D?J1:Z1,U=Math.min(.85,S)}else{const D=t.cut>0;Nt=D?iM:Ed,Qt=D?Ad:sM,U=Math.min(.6,x)}else if(this.stance>.02&&t.dive<=0){U=Math.min(1,this.stance*1.4);const D=z==="back"?Math.max(this.bankLean/.04,0):0;D>.02?(Aa[0].copy(vl.back[0]),Aa[1].copy(vl.back[1]),Aa[0].z+=.3*Math.min(D,1),Aa[0].normalize(),Nt=Aa):Nt=vl[z],Qt=aM[z]}const We=1-Math.exp(-(C||t.dive>0?22:12)*e);if(this.driveLeg(this.legR,Nt,U,We),this.driveLeg(this.legL,Qt,U,We),this.stance>.02&&!C&&t.dive<=0&&this.toeR&&this.toeL){const D=Math.min(1,this.stance*1.4);this.aim(this.legR.foot,this.toeR,lM[z],D),this.aim(this.legL.foot,this.toeL,cM[z],D)}const Xt=n>2.4?mM:xl;let $t=Xt,Pt=Xt;if((t.marking||t.blocking||t.dive>0||C)&&($t=Pt=_l),t.reach>.02&&!t.holding){const D=Math.hypot(t.reachX,t.reachY,t.reachZ)<.5?Id:_l;t.reachHand>=0&&($t=D),t.reachHand<=0&&(Pt=D)}t.throwId&&($t=t.throwT<.25?Id:_l);const re=1-Math.exp(-20*e);this.gripR+=($t-this.gripR)*re,this.gripL+=(Pt-this.gripL)*re,this.discHeld=!1;const Et=this.fingerGrip;if(t.holding&&this.handFrame&&t.dive<=0){const D=t.chargeId??t.throwId,st=fM(D);this.gripKind=st;const at=dM[st];for(let ct=0;ct<5;ct++)Et[ct]+=(at[ct]-Et[ct])*re;this.gripHand(t,D,st),this.discHeld=!0}else{for(let D=0;D<4;D++)Et[D]=this.gripR;Et[4]=this.gripR*.45}this.curl(this.fingersR,Et),zs[0]=zs[1]=zs[2]=zs[3]=this.gripL,zs[4]=this.gripL*.45,this.curl(this.fingersL,zs),this.gaze+=e;const P=.06*Math.sin(this.gaze*.9)+.035*Math.sin(this.gaze*2.3+1.7),b=.025*Math.sin(this.gaze*1.3+.6),V=(t.holding||t.throwId?this.twist*.7:t.lookYaw)+P,K=F?-.5:(t.holding||t.throwId?this.stance*.12:t.lookPitch)+b;(Math.abs(V)>.01||Math.abs(K)>.01)&&this.turnHead(V,K),(tt=this.skin)==null||tt.update(t.dive<=0||t.getUp>.3),this.discHeld&&(this.skin?this.skin.handWorld(this.discPos):this.armR.hand.getWorldPosition(this.discPos),this.gripKind==="back"?this.discPos.addScaledVector(this.gripD,.085).addScaledVector(this.gripC,Ld-.02):this.discPos.addScaledVector(this.gripC,Ld+.105).addScaledVector(this.discN,this.gripKind==="thumb"?-.025:.025))}discPose(t,e){return this.discHeld?(t.copy(this.discPos),e.copy(this.discN),!0):!1}gripHand(t,e,n){const i=this.handFrame;if(!i)return;const a=this.armR.hand,r=this.armR.fore,o=e==="forehand"?-1:1;let l=-t.throwBank*o*.45;e&&t.chargeId&&(l+=(pM[e]??0)*(.4+.6*t.chargePower));const c=this.discN.set(0,Math.cos(l),Math.sin(l)).transformDirection(this.root.matrixWorld);a.getWorldPosition(Ra),r.getWorldPosition(Ca);const h=yl.copy(Ra).sub(Ca);h.addScaledVector(c,-h.dot(c)),h.lengthSq()<1e-4&&h.set(1,0,0).transformDirection(this.root.matrixWorld).addScaledVector(c,-h.dot(c)),h.normalize();const f=Ca.crossVectors(c,h),d=this.gripC;n==="back"?d.copy(h).multiplyScalar(.45).addScaledVector(f,.9):d.copy(h).multiplyScalar(.95).addScaledVector(f,-.3),d.normalize();const u=this.gripD,m=gM,p=vM;n==="back"?(p.copy(d),m.copy(c),u.crossVectors(m,p).multiplyScalar(i.sign)):(p.copy(c),n==="thumb"&&p.negate(),u.copy(d),m.crossVectors(p,u).multiplyScalar(i.sign)),Ud.makeBasis(u,m,p),Nd.makeBasis(i.d,i.a,i.n).transpose(),He.setFromRotationMatrix(Ud.multiply(Nd)),a.parent?a.parent.getWorldQuaternion(Ce).invert():Ce.identity(),a.quaternion.copy(Ce.multiply(He));const v=Ra.copy(a.position).normalize(),g=a.quaternion,M=g.x*v.x+g.y*v.y+g.z*v.z;yn.set(v.x*M,v.y*M,v.z*M,g.w),yn.lengthSq()>1e-8&&(yn.normalize(),Yi.copy(Dd).slerp(yn,.8),r.quaternion.multiply(Yi),a.quaternion.premultiply(Yi.invert()),r.updateMatrix()),a.updateMatrix(),r.updateWorldMatrix(!1,!0)}curl(t,e){for(let n=0;n<t.length;n++){const i=t[n];for(let a=0;a<i.bones.length;a++)He.setFromAxisAngle(i.axis[a],e[n]*i.gain*uM[a]),i.bones[a].quaternion.copy(i.rest[a]),a===0&&i.adduct&&i.bones[a].quaternion.multiply(yn.setFromAxisAngle(i.adduct,e[n]*1.1)),i.bones[a].quaternion.multiply(He);i.bones[0].updateWorldMatrix(!1,!0)}}driveLeg(t,e,n,i){e&&(t.t.lerp(e[0],i).normalize(),t.s.lerp(e[1],i).normalize()),t.w+=(n-t.w)*i,!(t.w<.01)&&(this.aim(t.thigh,t.shin,t.t,t.w),this.aim(t.shin,t.foot,t.s,t.w))}turnHead(t,e){const n=this.head;n.updateWorldMatrix(!0,!1),this.root.getWorldQuaternion(Ce),He.setFromEuler(kd.set(0,-t,e,"YZX")),yn.copy(Ce).multiply(He).multiply(Yi.copy(Ce).invert()),n.getWorldQuaternion(He).premultiply(yn),n.parent?n.parent.getWorldQuaternion(Ce).invert():Ce.identity(),n.quaternion.copy(Ce.multiply(He)),n.updateMatrix(),n.updateWorldMatrix(!1,!0)}driveArm(t,e,n,i){e&&(t.u.lerp(e[0],i).normalize(),t.f.lerp(e[1],i).normalize()),t.w+=(n-t.w)*i,!(t.w<.01)&&(this.aim(t.upper,t.fore,t.u,t.w),this.aim(t.fore,t.hand,t.f,t.w))}aim(t,e,n,i){t.updateWorldMatrix(!0,!1),e.updateWorldMatrix(!1,!1),Ra.setFromMatrixPosition(t.matrixWorld),Ca.setFromMatrixPosition(e.matrixWorld).sub(Ra).normalize(),yl.copy(n).transformDirection(this.root.matrixWorld),He.setFromUnitVectors(Ca,yl),i<.999&&(Yi.copy(He),He.copy(Dd).slerp(Yi,i)),t.getWorldQuaternion(yn).premultiply(He),t.parent?t.parent.getWorldQuaternion(Ce).invert():Ce.identity(),t.quaternion.copy(Ce.multiply(yn)),t.updateMatrix(),t.updateWorldMatrix(!1,!0)}}const ja=s=>[new A(s[0].x,s[0].y,-s[0].z),new A(s[1].x,s[1].y,-s[1].z)],Sp=[j(.2,-.62,.76),j(.45,-.3,.84)],xM=ja(Sp),Bc=[j(.12,1,.16),j(.1,1,.02)],yM=ja(Bc),Fd=[j(.35,-.25,.75),j(.35,.9,.1)],Od=[j(.3,.75,.45),j(.15,1,.05)],Ml=[j(0,0,0),j(0,0,0)],Bd=[j(.1,-.8,-.5),j(.7,.35,-.2)],bp=[j(.3,.02,.95),j(.45,.4,.8)],MM=ja(bp),SM=[j(1,.2,.15),j(1,.15,.05)],zc=[j(.35,-.55,-.6),j(.8,-.15,.25)],bM=ja(zc),wp=[j(.15,-.9,.4),j(.25,-.95,-.1)],wM=ja(wp),Pa=[new A,new A],zd=[new A,new A];function Ln(s,t,e,n){n[0].copy(s[0]).lerp(t[0],e).normalize(),n[1].copy(s[1]).lerp(t[1],e).normalize()}function Sl(s,t,e,n){n[0].copy(s[0]).lerp(t[0],e).normalize(),n[1].copy(s[1]).lerp(t[1],e).normalize()}const Hd=[15911332,15251599,14262899,16176568,13208926],Vd=[1446157,2759698,789520,4861723,1907234],TM=`
uniform vec3 uJersey, uTrim, uShorts, uSocks, uShoes, uSkin, uHair;
uniform float uHairLine;
varying vec3 vBind;
vec3 kitColor(vec3 p) {
  float ax = abs(p.x);
  float y = p.y;
  float z = p.z;
  if (ax > 0.19 && y > 1.2) {
    // 팔: 반소매 + 소매 끝 줄, 그 아래는 맨살
    if (ax < 0.36) return uJersey;
    if (ax < 0.395) return uTrim;
    return uSkin;
  }
  if (y >= 1.555) {
    // 머리: 정수리와 뒤통수는 머리카락, 앞은 얼굴
    if (y - 0.62 * z > uHairLine) return uHair;
    if (z > 0.05) {
      vec2 eye = vec2(ax - 0.038, y - 1.688);
      if (abs(eye.x) < 0.013 && abs(eye.y) < 0.009) return vec3(0.07, 0.055, 0.05);
      if (abs(ax - 0.038) < 0.02 && abs(y - 1.712) < 0.004) return uHair; // 눈썹
      if (ax < 0.024 && abs(y - 1.612 - ax * ax * 6.0) < 0.0045) return uSkin * 0.55; // 입
    }
    return uSkin;
  }
  if (y >= 1.5) return uSkin; // 목
  if (y >= 0.97) {
    // 상의: 브이넥 옷깃, 옆구리 줄, 가슴 띠
    float neck = 1.47 - (z > 0.0 ? max(0.0, 0.07 - ax) * 0.9 : 0.0); // 앞은 브이넥으로 파인다
    if (y > neck) return uSkin;
    if (y > neck - 0.024) return uTrim;
    if (ax > 0.14 && y < 1.3) return uTrim;
    if (abs(y - 1.24) < 0.03) return uTrim;
    return uJersey;
  }
  if (y >= 0.62) return y < 0.65 || (ax > 0.155 && abs(z) < 0.05) ? uTrim : uShorts; // 반바지 (밑단·옆줄)
  if (y >= 0.36) return uSkin; // 무릎·정강이 위
  if (y >= 0.1) return y > 0.31 ? uJersey : uSocks; // 양말 (윗단은 팀 색)
  return uShoes;
}
`;function EM(s){const t=new Me({color:16777215});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,{uJersey:{value:s.jersey},uTrim:{value:s.trim},uShorts:{value:s.shorts},uSocks:{value:s.socks},uShoes:{value:s.shoes},uSkin:{value:s.skin},uHair:{value:s.hair},uHairLine:{value:s.hairLine}}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBind = position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+TM).replace("#include <color_fragment>","diffuseColor.rgb = kitColor(vBind);")},t.customProgramCacheKey=()=>"player-kit",t}const kr=(s,t)=>new ln(t,t*.8,s,6).translate(0,-s/2,0),In={torso:new on(.24,.52,.4).translate(0,.3,0),hips:new on(.23,.2,.36).translate(0,.02,0),head:new Ni(.125,10,8),hair:new Ni(.132,10,6,0,Math.PI*2,0,Math.PI*.55),thigh:kr(.45,.085),shin:kr(.43,.065),foot:new on(.25,.07,.1).translate(.06,-.45,0),upperArm:kr(.3,.055),foreArm:kr(.28,.045),hand:new Ni(.05,6,5)},Gd=[15845797,14724222,13011548].map(s=>new Me({color:s})),Wd=[1840144,3811868,855314].map(s=>new Me({color:s})),AM=new Me({color:15921906}),$d=new Map;function RM(s){let t=$d.get(s);if(!t){const e=new xt(s).multiplyScalar(.35);t=[new Me({color:s}),new Me({color:e})],$d.set(s,t)}return t}const CM=["hammer","thumber","scoober","blade"],Ie=(s,t,e)=>s+(t-s)*e,PM=.1;class LM{constructor(t,e){this.root=new ae,this.body=new ae,this.torso=new ae,this.legL=new ae,this.legR=new ae,this.kneeL=new ae,this.kneeR=new ae,this.armL=new ae,this.armR=new ae,this.elbowL=new ae,this.elbowR=new ae,this.handR=new ve,this.phase=Math.random()*6,this.s={twist:0,aLz:0,aLx:0,aRz:0,aRx:0,eL:.2,eR:.2,crouch:0,spread:0,dive:0,pivot:0,step:0},this.pivotPhase=0;const[n,i]=RM(t),a=Gd[e%Gd.length],r=Wd[e*7%Wd.length],o=(d,u,m,p=!1)=>{const v=new Ot(d,u);return v.castShadow=p,m.add(v),v};this.root.add(this.body);const l=new ae;l.position.y=.93,this.body.add(l),o(In.hips,i,l);const c=(d,u,m)=>{d.position.set(0,0,m),l.add(d),o(In.thigh,i,d,!0),u.position.y=-.45,d.add(u),o(In.shin,a,u),o(In.foot,AM,u)};c(this.legL,this.kneeL,-.11),c(this.legR,this.kneeR,.11),this.torso.position.y=.95,this.body.add(this.torso),o(In.torso,n,this.torso,!0);const h=o(In.head,a,this.torso,!0);h.position.y=.72,o(In.hair,r,this.torso).position.y=.73;const f=(d,u,m)=>{d.position.set(0,.52,m),this.torso.add(d),o(In.upperArm,n,d),u.position.y=-.3,d.add(u),o(In.foreArm,a,u),o(In.hand,a,u).position.y=-.3};f(this.armL,this.elbowL,-.25),f(this.armR,this.elbowR,.25),this.handR.position.y=-.32,this.elbowR.add(this.handR)}handWorld(t){return this.root.updateWorldMatrix(!0,!0),this.handR.getWorldPosition(t)}update(t,e){const n=t.braking?3.4:t.sprinting?1.5:2;this.phase+=t.speed*e*n;const i=t.speed<.3?0:Math.min(1,.35+t.speed*.085),a=Math.sin(this.phase),r=Math.cos(this.phase);let o=a*i,l=-a*i,c=-(.12+Math.max(0,r)*i*1.35),h=-(.12+Math.max(0,-r)*i*1.35),f=0,d=0,u=-a*i*.9,m=a*i*.9,p=.08,v=-.08,g=.2+i*1.1,M=.2+i*1.1,y=a*i*.12,_=!1;t.braking&&(p=.6,v=-.6,f=.08),t.marking&&t.speed<4&&(p=1.25,v=-1.25,u=m=.25,g=M=.25,f=.12,d=.28,t.speed<.6&&(o=l=.3,c=h=-.6)),t.holding&&(m=.75,v=.3,M=.95,u=.35,g=.8,y=0);const L=t.holding&&t.speed<.3&&t.jumpY<=.02,E=L?Math.min(1,Math.abs(t.turn)/1.6):0,T=this.s;if(T.pivot+=((L?1:0)-T.pivot)*(1-Math.exp(-10*e)),T.step+=(E-T.step)*(1-Math.exp(-(E>T.step?18:6)*e)),L){this.pivotPhase+=Math.abs(t.turn)*e*3.2;const I=Math.max(0,Math.sin(this.pivotPhase))*T.step;o=.1,c=-.32-.12*T.step,l=.12+I*.5,h=-.25-I*.85,f=.07+.05*T.step}if(t.jumpY>.02&&(o=.55,l=-.25,c=-1,h=-.55,u=m=2.95,g=M=.08),t.reach>.02){const I=Ie(1.25,2.95,t.reachUp);u=Ie(u,I,t.reach),m=Ie(m,I,t.reach),p=Ie(p,-.12,t.reach),v=Ie(v,.12,t.reach),g=Ie(g,.25,t.reach),M=Ie(M,.25,t.reach)}if(t.blocking&&(m=2.5,u=2.1,v=-.55,p=.55,g=M=.1),t.dive>0&&(u=m=2.95,p=.15,v=-.15,g=M=.05,o=-.25,l=-.1,c=h=-.15,f=0),t.chargeId){const I=.4+.6*t.chargePower,k=t.chargeId;k==="backhand"||k==="huck"?(y=(k==="huck"?1.2:.9)*I,m=.9,v=1*I,M=.5):k==="forehand"?(y=-.5*I,m=-.2,v=-1.1*I,M=.9):k==="push"?(y=0,m=1,v=.1,M=1.5):(y=-.3*I,m=k==="scoober"?2:2.7,v=-.3,M=1.2*I),u=.5,p=.4,g=.6,f=.05}else if(t.throwId){const I=t.throwT,k=t.throwId;_=!0,k==="backhand"||k==="huck"?(y=Ie(.9,-.7,I),m=1.15,v=Ie(1,-1,I),M=.1):k==="forehand"?(y=Ie(-.5,.55,I),m=Ie(-.2,1,I),v=Ie(-1.1,-.15,I),M=Ie(.9,.1,I)):k==="push"?(m=1.25,v=0,M=Ie(1.5,.05,I)):CM.includes(k)&&(y=Ie(-.3,.35,I),m=Ie(2.7,.8,I),v=-.2,M=Ie(1.2,.1,I))}const C=1-Math.exp(-16*e),S=_?1-Math.exp(-45*e):C,x=this.s;x.twist+=(y-x.twist)*S,x.aRz+=(m-x.aRz)*S,x.aRx+=(v-x.aRx)*S,x.eR+=(M-x.eR)*S,x.aLz+=(u-x.aLz)*C,x.aLx+=(p-x.aLx)*C,x.eL+=(g-x.eL)*C,x.crouch+=(f-x.crouch)*C,x.spread+=(d-x.spread)*C,x.dive+=(t.dive-x.dive)*(1-Math.exp(-(t.dive>x.dive?22:7)*e));const R=x.pivot*(.3+.22*x.step);this.legL.rotation.set(x.spread,0,o),this.legR.rotation.set(-x.spread-R,0,l),this.kneeL.rotation.z=c,this.kneeR.rotation.z=h,this.armL.rotation.set(x.aLx,0,x.aLz),this.armR.rotation.set(x.aRx,0,x.aRz),this.elbowL.rotation.z=x.eL,this.elbowR.rotation.z=x.eR,this.torso.rotation.y=x.twist;const F=i>0?Math.abs(r)*(t.sprinting?.06:.03):0;this.body.position.y=F+t.jumpY-x.crouch-x.dive*.62,this.body.position.z=x.pivot*PM,this.body.rotation.z=t.lean*(1-x.dive)-x.dive*1.4}}const IM={player:"models/mannequin.glb"},Tp="playerModel",Ep=()=>De.get(Tp,"glb")==="simple"?"simple":"glb",DM=s=>De.set(Tp,s),kM=["hair_buzzed.gltf","hair_parted.gltf","hair_long.gltf","hair_buns.gltf"],Ap=new Map;async function UM(){const s=Object.entries(IM).filter(([n])=>n!=="player"||Ep()==="glb");if(s.length===0)return;const{GLTFLoader:t}=await kf(async()=>{const{GLTFLoader:n}=await import("./GLTFLoader-KFCTsFRr.js");return{GLTFLoader:n}},[],import.meta.url),e=new t;if(await Promise.all(s.map(async([n,i])=>{try{const a=await e.loadAsync(i);n==="player"?I1(a.scene,a.animations)||console.warn("선수 모델에 필요한 동작이 없습니다 → 기본 모델 사용"):Ap.set(n,a.scene)}catch(a){console.warn(`모델 로딩 실패(${i}) → 임시 모델 사용`,a)}})),Oc()&&await Promise.all(A1.map(async n=>{try{const i=await fetch(`models/motions/${n}.json`);i.ok&&R1(await i.json())}catch{}})),Oc())try{const n="models/character/",i=new Qy,a=async p=>{const v=await i.loadAsync(n+p);return v.flipY=!1,v.colorSpace=ke,v},r=async p=>(await e.loadAsync(n+p)).scene,o=De.get("quality","medium")!=="low",l=async()=>{if(!o)return null;const p=await i.loadAsync(n+"skin_normal.png");return p.flipY=!1,p},[c,h,f,d,u,m]=await Promise.all([r("body_male.gltf"),Promise.all([a("skin_light.png"),a("skin_dark.png")]),Promise.all([a("hair_1.png"),a("hair_2.png")]),a("eye.png"),Promise.all(kM.map(r)),l()]);g1({body:c,skins:h,hairTex:f,eye:d,hairs:u,normal:m})}catch(n){console.warn("선수 모델(character) 로딩 실패 → 마네킹으로 그립니다",n)}}function Rp(s,t){if(Oc())try{return new _M(s,t)}catch(e){console.warn("GLB 선수 모델을 만들지 못했습니다 → 기본 모델 사용",e)}return new LM(s,t)}function Cp(){const s=Ap.get("disc");if(s)return s.clone(!0);const t=new ae,e=new Ot(new ln(.25,.27,.05,20),new Me({color:16777215}));e.castShadow=!0,t.add(e);const n=new Ot(new on(.3,.012,.07),new Me({color:16734780}));return n.position.y=.03,t.add(n),t}let bl=null;function Pp(s){if(!bl){const e=document.createElement("canvas");e.width=e.height=64;const n=e.getContext("2d");if(n){const i=n.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,"rgba(0,0,0,1)"),i.addColorStop(.45,"rgba(0,0,0,0.6)"),i.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=i,n.fillRect(0,0,64,64)}bl=new ci(e)}const t=new Ot(new To(s*1.5,20),new Ue({map:bl,color:0,transparent:!0,opacity:.5,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.position.y=.03,t}const Rt={length:100,width:37,endzone:18,halfLength:50,halfWidth:18.5,goalLineX:32},to=1/60,lt={walkSpeed:4.5,sprintSpeed:7.5,speedScale:.8,accel:9.5,accelFade:.68,decel:10.5,cutAccel:9.5,grip:11.5,tiredAccel:.7,agile:1.8,burstTime:.55,burstBoost:.6,burstStamina:2.5,turnRate:12,faceVelAbove:1.3,strafe:.72,backpedal:.6,bodyRadius:.26,runJumpBonus:.12,runJumpBrake:.1,catchRadius:1.05,catchRadiusUser:1.25,layoutReach:1.45,layoutTime:.6,catchMinY:.2,grabRadius:.9,standReach:2.15,pickupRadius:1.2,aimTurnSlow:1.5,aimTurnFast:11,aimTurnDelay:.15,aimTurnRamp:.25,handHeight:1.15,brakeDecelWalk:12,brakeDecelSprint:9,outMargin:6},ti={drainSpeed:6,sprintSecondsMin:16,sprintSecondsMax:42,recoverIdle:8,recoverWalk:3.5,tiredBelow:30,recoverOnPull:45,jumpCost:4},jt={blockWindow:.4,blockCooldown:1.1,blockReach:1.7,markIntercept:.02,markTouch:.06,standIntercept:.07,standTouch:.24,bodyRadius:.5,bodyIntercept:.3,bodyTouch:.88,laneWidth:.9,reaction:.55,followSpeed:6.6,contestSpeed:6.5,markReact:.32,markShuffle:4.1,divePush:.4,diveMinSpeed:3,diveMaxSpeed:6.8,diveUp:.6,diveImpact:.5,slideDecel:8,getUpTime:1.05,rollSide:2,flipSpeed:1.9,flipTime:.62,rollDecel:4.5,diveReach:2,diveCooldown:2.2,diveStamina:8},ni={chargeTime:1.1,minPower:.1,assistCone:.85,longFrom:16,shortUpTo:26,assistOpenWeight:.06,assistSticky:.1},Fa={time:90,countdown:5},en={stallLimit:10,markDistance:3.5,scorePause:3,userPullTimeout:12,defaultTargetScore:15,clockMinutes:100,defaultMatchMinutes:6,spiritStart:10};function dt(s,t,e){return s<t?t:s>e?e:s}function we(s,t,e){return s+(t-s)*e}function an(s,t){const e=t-s;return Math.atan2(Math.sin(e),Math.cos(e))}function Xd(s,t,e){return s+dt(an(s,t),-e,e)}const ri={cutStyle:"balanced",tempo:"normal",defense:"balanced",force:"none"},NM={under:.82,balanced:.6,deep:.35},FM={slow:1.45,normal:1,fast:.68},OM={slow:.9,normal:.75,fast:.5},Hc={tight:.6,balanced:1.5,deep:3.2},BM={tight:.85,balanced:1,deep:1.2},qd=.85,Yd=.55,Ur=[{id:"balanced",label:"균형",desc:"어느 쪽에도 치우치지 않는 기본 전술",t:ri},{id:"possession",label:"점유",desc:"짧은 패스로 천천히 전진하고, 수비는 뒤를 지킨다",t:{cutStyle:"under",tempo:"slow",defense:"deep",force:"forehand"}},{id:"long",label:"롱 패스",desc:"깊은 컷을 자주 뛰어 헉 한 방을 노린다",t:{cutStyle:"deep",tempo:"normal",defense:"balanced",force:"none"}},{id:"press",label:"압박",desc:"빠르게 뛰고 바짝 붙어 막는다. 뒤 공간은 내준다",t:{cutStyle:"balanced",tempo:"fast",defense:"tight",force:"backhand"}}],wl=(s,t)=>s.cutStyle===t.cutStyle&&s.tempo===t.tempo&&s.defense===t.defense&&s.force===t.force,jd={attack:"team",defense:"team"},zM=11,HM={team:{short:0,deep:0},under:{short:-.7,deep:1.6},deep:{short:1.6,deep:-.7},support:{short:.9,deep:2.4}},VM=[["team","팀 전술","팀 전술의 공격 전개를 그대로 따릅니다."],["under","받으러 오기","디스크 쪽으로 짧게 받으러 오는 컷을 주로 뜁니다. 깊은 컷은 다른 선수에게 맡깁니다."],["deep","깊이 침투","엔드존 쪽으로 깊이 뛰는 컷을 주로 뜁니다. 빠르고 점프가 좋은 선수에게 어울립니다."],["support","뒤에서 받치기","컷을 아끼고 자리를 지키며 리셋 패스를 받아 줍니다. 던지기가 좋은 선수에게 어울립니다."]],GM=[["team","팀 전술","팀 전술의 수비 간격을 그대로 따릅니다."],["tight","밀착 마크","맡은 상대에게 바짝 붙습니다. 짧은 패스를 끊지만 뒤로 뛰는 컷에 약합니다."],["deep","뒤 지키기","엔드존 쪽으로 물러서서 긴 패스를 막습니다. 짧은 패스는 내줍니다."]],Tl=2.3;function Kd(s,t,e,n){var d;const i=t===0?1:0,a=s.attackDir[i],r=s.disc,o=s.tactics[t],l=s.defenseSkill[t],c=1-Math.exp(-e/(jt.reaction*BM[o.defense]/l)),h=Math.min(1.08,.5+.5*l),f=Hc[o.defense];for(const u of s.teams[t]){const m=s.teams[i][u.index];if(u.track.x+=(m.pos.x-u.track.x)*c,u.track.z+=(m.pos.z-u.track.z)*c,u===n)continue;if(r.holder!==m&&(u.markAng=null),r.holder===m){const C=u.pos.x-m.pos.x,S=u.pos.z-m.pos.z;if(Math.hypot(C,S)>4){u.moveToward(m.pos.x+a*Tl,m.pos.z,7,e,.25);continue}const x=a>0?0:Math.PI;let R=m.braking?x:m.facing;if(o.force!=="none"){const I=x+(o.force==="forehand"?-qd:qd);R=I+dt(an(I,R),-Yd,Yd)}const F=jt.markReact/(l*(.8+.4*(u.info.stats.defense/100)));u.markAng===null&&(u.markAng=Math.atan2(S,C)),u.markAng+=an(u.markAng,R)*(1-Math.exp(-e/F)),u.moveToward(m.pos.x+Math.cos(u.markAng)*Tl,m.pos.z+Math.sin(u.markAng)*Tl,jt.markShuffle,e,.05,!1),u.faceToward(m.pos.x,m.pos.z,20,e);continue}if(r.state==="flying"&&!s.isPull&&s.target===m&&r.stateTime>.25){u.moveToward(s.catchPoint.x,s.catchPoint.z,jt.contestSpeed*h,e,.2);continue}const p=r.pos.x-u.track.x,v=r.pos.z-u.track.z,g=Math.max(Math.hypot(p,v),.01),M=.9+dt((g-18)*.1,0,2.2),y=s.phaseTime*2.3+u.index*1.7+t*.9,_=((d=u.info.orders)==null?void 0:d.defense)??"team",L=_==="team"?f:Hc[_],E=dt(u.track.x+a*L+p/g*M+Math.sin(y)*.35,-49,Rt.halfLength-1),T=dt(u.track.z+v/g*M+Math.cos(y*.8)*.45,-18.5+1,Rt.halfWidth-1);u.moveToward(E,T,jt.followSpeed*h,e,.15),u.speed<1.5&&u.faceToward(r.pos.x,r.pos.z,6,e)}}const Zd=9.81,Jd=.5*1.23*.057/.175,WM=.15,$M=1.4,Qd=.07,XM=2.72,tf=-.07,Oa=Math.PI/180;function Vc(s,t={roll:0,nose:0}){return t.roll=s.bankDeg*Oa,t.nose=(s.launchAngleDeg+s.noseDeg)*Oa,t}function Gc(s,t,e,n,i){const a=Math.hypot(t.x,t.z),r=Math.hypot(a,t.y);if(a>1e-4){const o=t.x/a,l=t.z/a,c=l,h=-o,f=Math.atan2(t.y,a),d=e.rollToDeg!==void 0,u=dt(i.nose-f,-.15,.45),m=(WM+$M*u)*e.liftMul,p=(d?Qd:Qd+XM*(u-tf)*(u-tf))*e.dragMul,v=Jd*m*r*r,g=Jd*p*r*r,M=Math.sin(f),y=d?Math.max(0,Math.cos(i.roll)):Math.cos(i.roll),_=Math.sin(i.roll);if(t.x+=(v*(-M*o*y+c*_)-g*t.x/r)*n,t.y+=(v*Math.cos(f)*y-g*t.y/r-Zd)*n,t.z+=(v*(-M*l*y+h*_)-g*t.z/r)*n,e.rollToDeg!==void 0){const L=e.rollRate*Oa*n;i.roll+=dt(e.rollToDeg*Oa-i.roll,-L,L)}else{const L=dt((e.fadeSpeed-a)/e.fadeSpeed,-.2,1);i.roll+=e.spinSign*e.rollRate*Oa*L*n}}else t.y-=Zd*n;s.addScaledVector(t,n)}function Lp(s,t,e,n=new A){const i=we(s.minSpeed,s.maxSpeed,dt(e,0,1)),a=Le.degToRad(s.launchAngleDeg),r=Math.cos(a)*i;return n.set(Math.cos(t)*r,Math.sin(a)*i,Math.sin(t)*r)}function Ka(s,t,e,n,i=1/30,a=9){const r=t.clone();r.y=s.releaseHeight;const o=Lp(s,e,n),l=Vc(s),c=[r.clone()];for(let h=0;h<a;h+=i){if(Gc(r,o,s,i,l),r.y<=0){r.y=0,c.push(r.clone());break}c.push(r.clone())}return c}function mo(s,t,e){const n=e.x-t.x,i=e.z-t.z,a=Math.hypot(n,i),r=new A(0,t.y,0);let o={power:.3,angle:0,err:1/0};for(let l=0;l<=1.001;l+=.05){const c=Ka(s,r,0,l);let h=c[c.length-1];for(let d=1;d<c.length;d++)if(c[d].y<c[d-1].y&&c[d].y<=1.3){h=c[d];break}const f=Math.abs(Math.hypot(h.x,h.z)-a);f<o.err&&(o={power:l,angle:Math.atan2(h.z,h.x),err:f})}return{facing:Math.atan2(i,n)-o.angle,power:o.power}}const Nr=new Map,Ba=20,qM=1.5;function YM(s){const t=`${s.id}|${s.minSpeed}|${s.maxSpeed}|${s.launchAngleDeg}|${s.releaseHeight}|${s.bankDeg}|${s.noseDeg}|${s.spinSign}`;let e=Nr.get(t);if(e)return e;Nr.size>60&&Nr.clear(),e=[];const n=1/30,i=new A;for(let a=0;a<=Ba;a++){const r=Ka(s,i,0,a/Ba,n),o={r:[],ang:[],t:[],range:0};for(let c=3;c<r.length;c++){const h=r[c];h.y<.6||h.y>1.7||(o.r.push(Math.hypot(h.x,h.z)),o.ang.push(Math.atan2(h.z,h.x)),o.t.push(c*n))}const l=r[r.length-1];o.range=Math.hypot(l.x,l.z),e.push(o)}return Nr.set(t,e),e}function jM(s,t,e,n,i,a,r={facing:0,power:0,time:0},o=-1){const l=YM(s),c=o>=0?Math.round(o*Ba):-1,h=Rt.length/2-1,f=Rt.width/2-1;r.facing=Math.atan2(n-t.z,e-t.x),r.power=.3,r.time=0;let d=1/0;for(let u=0;u<=Ba;u++){const m=l[u];for(let p=0;p<m.r.length;p++){const v=m.t[p],g=Math.min(v,.8)*.85,M=dt(e+i*g,-h,h)-t.x,y=dt(n+a*g,-f,f)-t.z,_=Math.abs(m.r[p]-Math.hypot(M,y))*3+v*.6+(u===c?0:qM);_<d&&(d=_,r.facing=Math.atan2(y,M)-m.ang[p],r.power=u/Ba,r.time=v)}}return r}const kn={noseDeg:0,bankDeg:0,rollRate:28,fadeSpeed:13,liftMul:1,dragMul:1,releaseHeight:1.15,errorMul:1},os={backhand:{...kn,id:"backhand",label:"패스 (백핸드)",minSpeed:9,maxSpeed:22,launchAngleDeg:7,spinSign:1},forehand:{...kn,id:"forehand",label:"패스 (포핸드)",minSpeed:9,maxSpeed:21,launchAngleDeg:6,spinSign:-1,rollRate:32,fadeSpeed:13.5},huck:{...kn,id:"huck",label:"롱 패스 (헉)",minSpeed:12,maxSpeed:30,launchAngleDeg:10,noseDeg:-1,spinSign:1,rollRate:22,errorMul:1.35},hammer:{...kn,id:"hammer",label:"넘기는 패스 (해머)",minSpeed:12,maxSpeed:21,launchAngleDeg:36,spinSign:-1,bankDeg:120,rollToDeg:180,rollRate:40,liftMul:.3,dragMul:1.3,releaseHeight:2,errorMul:1.3},scoober:{...kn,id:"scoober",label:"스쿠버",minSpeed:8,maxSpeed:15,launchAngleDeg:22,spinSign:1,bankDeg:-125,rollToDeg:-180,rollRate:60,liftMul:.3,dragMul:1.3,releaseHeight:1.7,errorMul:1.2},thumber:{...kn,id:"thumber",label:"썸버",minSpeed:12,maxSpeed:20,launchAngleDeg:34,spinSign:1,bankDeg:-120,rollToDeg:-180,rollRate:40,liftMul:.3,dragMul:1.3,releaseHeight:2,errorMul:1.4},blade:{...kn,id:"blade",label:"블레이드",minSpeed:14,maxSpeed:26,launchAngleDeg:26,spinSign:-1,bankDeg:75,rollToDeg:90,rollRate:8,liftMul:.1,dragMul:1,releaseHeight:1.6,errorMul:1.5},push:{...kn,id:"push",label:"푸시 패스",minSpeed:5,maxSpeed:11,launchAngleDeg:8,noseDeg:4,spinSign:1,rollRate:20,fadeSpeed:8,dragMul:1.5,errorMul:.8}},Ip={backhand:{...kn,id:"backhand",label:"풀 (백핸드)",minSpeed:20,maxSpeed:33,launchAngleDeg:14,noseDeg:-2,spinSign:1,rollRate:18},forehand:{...kn,id:"forehand",label:"풀 (포핸드)",minSpeed:20,maxSpeed:31,launchAngleDeg:13,noseDeg:-2,spinSign:-1,rollRate:22}};function $a(s,t){return{...s,maxSpeed:s.maxSpeed*t}}const KM={io:!1,oi:!1,high:!1,low:!1},ZM=["backhand","forehand","huck","push"],Dp=25,JM=22;function QM(s,t){if(!ZM.includes(s.id))return s;const e={...s},n=[];return t.io?(e.bankDeg=-e.spinSign*JM,n.push("인사이드-아웃(안하이저)")):t.oi&&(e.bankDeg=e.spinSign*Dp,e.launchAngleDeg+=2,n.push("아웃사이드-인(하이저)")),t.high?(e.releaseHeight=1.95,e.maxSpeed*=.85,e.errorMul*=1.4,n.push("하이 릴리스")):t.low&&(e.releaseHeight=.4,e.launchAngleDeg+=2,e.maxSpeed*=.9,e.errorMul*=1.2,n.push("로우 릴리스")),n.length&&(e.label=`${e.label} · ${n.join(" · ")}`),e}function tS(s){return s.rollToDeg!==void 0?0:Math.max(-1,Math.min(1,s.bankDeg*s.spinSign/Dp))}const eS={backhand:"가까운 동료에게 낮고 빠르게",forehand:"낮고 빠르게 · 끝에서 오른쪽으로 휩니다",huck:"멀리 있는 동료에게 높고 길게",hammer:"수비 머리 위로 넘깁니다",scoober:"바로 앞 수비 어깨 너머로 짧게 넘깁니다",thumber:"머리 위로 넘겨 오른쪽으로 떨어집니다",blade:"세워서 던져 빠르게 뚝 떨어집니다",push:"바로 옆 동료에게 살짝 건넵니다"},Fr=(s,t)=>s+Math.random()*(t-s),bi=s=>dt(s,-48,Rt.halfLength-2),wi=s=>dt(s,-18.5+1.5,Rt.halfWidth-1.5),El=1.3,Al=2,nS=.45,iS=.22,sS=5,Rl=[8,11,14,18],aS=[14,20,27,34],Cl=[8,12,17,24,32],rS=[5.5,7.5],Pl={x:0,z:0},Ll={x:0,z:0},Il=s=>(Ll.x=s.pos.x,Ll.z=s.pos.z,Ll);class ef{constructor(){this.cutCooldown=1,this.dumpCooldown=3,this.think=0,this.lookAng=0,this.lookTime=0,this.lookSent=!0,this.flowSent=!1,this.time=Math.random()*10}update(t,e,n,i,a){this.time+=n;const r=t.disc,o=t.attackDir[e],l=t.teams[e],c=r.holder&&r.holder.team===e?r.holder:null;let h=r.pos.x,f=r.pos.z,d=null;c?(h=c.pos.x,f=c.pos.z):t.target&&t.target.team===e&&(d=t.target,r.state==="flying"&&(h=t.catchPoint.x,f=t.catchPoint.z)),d&&d!==i&&(d.cut.state="stack",r.state==="flying"?d.moveToward(t.catchPoint.x,t.catchPoint.z,7.6,n,.15):d.moveToward(r.pos.x,r.pos.z,7,n,.5));const u=Math.min(h*o+14,36),m=Math.min(4.5,(47-u)/3),p=u>=30;let v=0,g=0;const M=[],y=[];for(const T of l){if(T===c||T===d)continue;const C=T.role==="handler"?v++:g++;if(T===i)continue;let S,x;T.role==="handler"?(S=bi(h-o*(C===2?7:3)),x=wi(C===0?f+9:C===1?f-9:f)):t.formation[e]==="horizontal"?(S=bi(Math.min(h*o+13,44)*o),x=wi(-13.5+9*C)):(S=bi((u+m*C)*o),x=wi(f*.3));const R=T.cut;if(R.state==="fake")R.fakeTime-=n,T.moveToward(R.fx,R.fz,6.8,n,.3),R.fakeTime<=0&&(R.state="cut");else if(R.state==="cut")R.timer-=n,T.moveToward(R.x,R.z,7.3,n,.6)&&R.timer>El&&(R.timer=El),R.timer<=0&&(R.state="clear");else if(R.state==="clear")T.moveToward(S,x,5.5,n,1.2)&&(R.state="stack");else{const F=this.time*(T.role==="handler"?.8:1.4)+T.index*2.1,I=T.role==="handler"?2.2:.9;T.moveToward(bi(S+Math.sin(F)*I*.5),wi(x+Math.cos(F*.8)*I),3.2,n,.25),T.role==="handler"?y.push(T):M.push(T)}}const _=t.tactics[e],L=o>0?0:Math.PI,E=l.filter(T=>T.cut.state==="cut"||T.cut.state==="fake").length;if(c){this.flowSent=!1;const T=t.isHuman(c),C=p||_.cutStyle==="under"?Rl:_.cutStyle==="deep"?aS:Cl;if(T&&(Math.abs(an(this.lookAng,c.facing))>nS?(this.lookAng=c.facing,this.lookTime=0,this.lookSent=!1):(this.lookTime+=n,!this.lookSent&&this.lookTime>iS&&!c.braking&&(this.lookSent=!0,E<Al+1&&this.sendCut(t,e,c,Il(c),c.facing,.4,Cl,M,y,i)&&(this.cutCooldown=Math.max(this.cutCooldown,.9))))),this.cutCooldown-=n,this.cutCooldown<=0&&E<Al&&M.length>0){this.cutCooldown=Fr(1,1.7)*FM[_.tempo];const S=T?c.facing+an(c.facing,L)*.35:L;this.sendCut(t,e,c,Il(c),S,T?.85:1.1,C,M,[],i)}if(this.dumpCooldown-=n,(this.dumpCooldown<=0||t.stall>=sS&&this.dumpCooldown<1.5)&&y.length>0&&E<Al+1){this.dumpCooldown=Fr(2.5,4);let S=0;for(const F of t.teams[e===0?1:0])F.distanceTo(h,f)<3.2&&(S=Math.sign(F.pos.z-f)||1);const x=S!==0?-S:Math.random()<.5?-1:1,R=L+Math.PI+x*o*-.95;this.sendCut(t,e,c,Il(c),R,.5,rS,[],y,i)}}else d&&r.state==="flying"&&!t.isPull&&!this.flowSent&&r.stateTime>.15&&(this.flowSent=!0,Pl.x=t.catchPoint.x,Pl.z=t.catchPoint.z,this.sendCut(t,e,d,Pl,L,.8,p?Rl:Cl,M,[],i),this.cutCooldown=Math.max(this.cutCooldown,.8));c&&a&&!c.braking&&t.phase==="play"&&this.decideThrow(t,e,c,n)}spaceScore(t,e,n,i,a,r){const o=t.teams[e===0?1:0];let l=9,c=0;const h=i-n.x,f=a-n.z,d=Math.max(Math.hypot(h,f),.01);for(const p of o){const v=p.pos.x+p.vel.x*.5,g=p.pos.z+p.vel.z*.5;l=Math.min(l,Math.hypot(v-i,g-a));const M=((v-n.x)*h+(g-n.z)*f)/(d*d);if(M>.2&&M<.95){const y=Math.hypot(n.x+h*M-v,n.z+f*M-g);y<2.2&&(c+=2.2-y)}}let u=7;for(const p of t.teams[e]){if(p===r)continue;const v=p.cut.state==="cut"||p.cut.state==="fake",g=v?p.cut.x:p.pos.x,M=v?p.cut.z:p.pos.z,y=Math.hypot(g-i,M-a);y>.5&&(u=Math.min(u,y))}const m=Math.min(Rt.halfWidth-Math.abs(a),4);return Math.min(l,8)+u*.5+m*.4-c*1.6}sendCut(t,e,n,i,a,r,o,l,c,h){if(l.length+c.length===0)return!1;const f=t.attackDir[e];let d=0,u=0,m=-1/0,p=0;for(let E=-1;E<=1;E+=.5){const T=a+E*r,C=Math.cos(T),S=Math.sin(T);for(const x of o){const R=i.x+C*x,F=i.z+S*x;if(Math.abs(F)>Rt.halfWidth-2||Math.abs(R)>Rt.halfLength-2)continue;const I=(R-i.x)*f;let k=this.spaceScore(t,e,i,R,F,null)+I*.06+Math.random()*.9;R*f>Rt.goalLineX&&(k+=2.5),k>m&&(m=k,d=R,u=F,p=x)}}if(m===-1/0)return!1;let v=null,g=1/0;const M=(E,T)=>{var x;if(E===h||E===n||E.cut.state!=="stack")return;const C=HM[((x=E.info.orders)==null?void 0:x.attack)??"team"],S=E.distanceTo(d,u)/6+T+(p>=zM?C.deep:C.short);S<g&&(g=S,v=E)};for(const E of l)M(E,p<7?1.2:0);for(const E of c)M(E,p>10?2:0);const y=v;if(!y||g>5)return!1;const _=y.distanceTo(d,u),L=_>6&&Math.random()<OM[t.tactics[e].tempo];return this.startCut(y,d,u,_/5+El+.6,L),!0}startCut(t,e,n,i,a){const r=t.cut;if(r.x=e,r.z=n,r.timer=i,!a){r.state="cut";return}const o=e-t.pos.x,l=n-t.pos.z,c=Math.max(Math.hypot(o,l),.01),h=Fr(2.5,4);r.fx=bi(t.pos.x-o/c*h),r.fz=wi(t.pos.z-l/c*h),r.fakeTime=Fr(.35,.55),r.state="fake"}command(t,e,n,i){const a=t.attackDir[e];let r=null,o=1/0;for(const l of t.teams[e]){if(l===n)continue;const c=n.distanceTo(l.pos.x,l.pos.z),f=Math.abs(an(n.facing,Math.atan2(l.pos.z-n.pos.z,l.pos.x-n.pos.x)))*12+c*.15+(l.role==="handler"&&i==="deep"?6:0);f<o&&(o=f,r=l)}if(!r)return null;if(i==="under"){const l=r.pos.x-n.pos.x,c=r.pos.z-n.pos.z,h=Math.max(Math.hypot(l,c),.01),f=Math.min(8,h*.6);this.startCut(r,bi(n.pos.x+l/h*f),wi(n.pos.z+c/h*f),3.5,!1)}else this.startCut(r,bi(Math.min(r.pos.x*a+26,46)*a),wi(r.pos.z),4.5,!1);return r}decideThrow(t,e,n,i){const a=t.disc;if(this.think-=i,a.stateTime<1||this.think>0)return;this.think=.25;const r=t.attackDir[e],o=t.teams[e===0?1:0],l=n.pos.x,c=n.pos.z;let h=null,f=3.2;for(const T of o){const C=T.distanceTo(l,c);C<f&&(f=C,h=T)}const d=h?Math.atan2(h.pos.z-c,h.pos.x-l):0,u=(T,C)=>h!==null&&Math.abs(an(T,d))<C,m=Math.max(.8,2.2-t.stall*.15);let p=null,v=null;for(const T of t.teams[e]){if(T===n||T.cut.state==="fake")continue;const C=n.distanceTo(T.pos.x,T.pos.z);if(C<4||C>45)continue;const S=C/15+.3,x=bi(T.pos.x+T.vel.x*S*.8),R=wi(T.pos.z+T.vel.z*S*.8);if(u(Math.atan2(R-c,x-l),.4)||t.stall<8&&t.laneBlocked(e,l,c,x,R))continue;let F=1/0;for(const z of o)z!==h&&(F=Math.min(F,Math.hypot(z.pos.x+z.vel.x*S*.7-x,z.pos.z+z.vel.z*S*.7-R)));const I=(x-l)*r;let k=Math.min(F,6)+I*.12-C*.03;x*r>Rt.goalLineX&&(k+=3),I<-1&&(k-=1.5);const H={r:T,x,z:R,s:k};(!v||k>v.s)&&(v=H),F>m&&(!p||k>p.s)&&(p=H)}if(!p&&(t.stall>=7||a.stateTime>8)&&(p=v),!p)return;const g=new A(p.x,0,p.z),M=n.handPos();let y=Math.random()<.5?"backhand":"forehand";const _=n.distanceTo(p.x,p.z)>30;let L=$a(_?os.huck:os[y],n.throwMul),E=mo(L,M,g);u(E.facing,.35)&&(y=y==="backhand"?"forehand":"backhand",L=$a(os[y],n.throwMul),E=mo(L,M,g)),n.facing=E.facing,t.throwDisc(L,n.facing,E.power,p.r)}}function ye(s){return Math.round((s.speed+s.jump+s.catch+s.accuracy+s.distance+s.defense+s.stamina)/7)}const Ke=(s,t,e,n,i,a,r,o,l)=>({name:s,number:t,stats:{speed:e,jump:n,catch:i,accuracy:a,distance:r,defense:o,stamina:l}}),Li=[[Ke("김하늘",7,72,65,78,88,84,68,74),Ke("이도윤",10,70,62,75,84,90,64,70),Ke("박서준",4,76,70,80,80,76,75,80),Ke("최민재",11,90,78,82,66,64,72,78),Ke("정우진",23,84,91,86,62,60,74,72),Ke("강지호",17,87,74,79,68,70,86,88),Ke("윤태양",9,81,83,90,70,66,70,76)],[Ke("한강민",8,73,66,77,86,86,66,72),Ke("오세찬",5,71,64,74,82,88,68,70),Ke("서은호",14,77,72,79,79,74,77,82),Ke("문가람",19,89,76,80,64,66,73,80),Ke("배준영",21,83,90,85,63,62,72,71),Ke("임도현",3,86,75,78,67,68,85,86),Ke("신유찬",13,80,84,88,69,65,71,75)]],nf=new A,sf=new A,oS=new A(0,1,0),lS=.137/.26,cS=.82,af=22,rf=.14,hS={roll:0,nose:0};class uS{constructor(){this.pos=new A,this.vel=new A,this.state="ground",this.holder=null,this.thrower=null,this.throwType=os.backhand,this.stateTime=0,this.spot=new A,this.spotTime=0,this.landSpot=new A,this.landTime=0,this.flight={roll:0,nose:0},this.root=new ae,this.tilt=new ae,this.lastDraw=new A,this.heading=0,this.drawPos=new A,this.blend=new A,this.blendT=1,this.blendTime=rf,this.drawKey="",this.lastSync=0,this.trailN=0,this.ticks=[],this.knocked=!1,this.model=Cp(),this.blob=Pp(.3),this.tilt.rotation.order="YZX",this.tilt.add(this.model);const t=new Ot(new ln(.27,.29,.05,20),new Ue({color:16777215,transparent:!0,opacity:.38,depthTest:!1,depthWrite:!1}));t.renderOrder=20,this.ghost=t,this.tilt.add(t);const e=new Te;e.setAttribute("position",new Ge(new Float32Array(af*3),3)),this.trail=new Ga(e,new ho({color:16777215,transparent:!0,opacity:.5,depthWrite:!1})),this.trail.frustumCulled=!1,this.trail.visible=!1;const n=new Te;n.setAttribute("position",new Ge(new Float32Array(6),3)),this.drop=new Ga(n,new ho({color:16777215,transparent:!0,opacity:.55,depthWrite:!1})),this.drop.frustumCulled=!1,this.drop.visible=!1;const i=new Ue({color:16777215,transparent:!0,opacity:.6,depthWrite:!1});this.pole=new Ot(new ln(.022,.022,1,6),i);const a=new ln(.11,.11,.025,12);for(let r=0;r<8;r++){const o=new Ot(a,i);o.visible=!1,this.ticks.push(o)}this.under=new Ot(new Fn(.2,.27,24),new Ue({color:16777215,transparent:!0,opacity:.85,depthWrite:!1})),this.under.rotation.x=-Math.PI/2,this.pole.visible=this.under.visible=!1,this.root.add(this.tilt,this.blob,this.trail,this.drop,this.pole,this.under,...this.ticks)}place(t,e){this.state="ground",this.holder=null,this.knocked=!1,this.stateTime=0,this.vel.set(0,0,0),this.pos.set(t,.03,e)}knockDown(){this.knocked=!0;const t=Math.random()<.5?-1:1,e=Math.max(Math.hypot(this.vel.x,this.vel.z),.01),n=this.vel.z/e*t,i=-this.vel.x/e*t;this.vel.x=this.vel.x*.2+n*2.2,this.vel.z=this.vel.z*.2+i*2.2,this.vel.y=2.6}giveTo(t){this.knocked=!1,this.state="held",this.holder=t,this.stateTime=0,this.vel.set(0,0,0),t.handPos(this.pos)}throw(t,e,n){this.holder&&(this.thrower=this.holder,this.knocked=!1,this.holder.handPos(this.pos),this.pos.y=t.releaseHeight,this.holder=null,this.throwType=t,Lp(t,e,n,this.vel),Vc(t,this.flight),this.state="flying",this.stateTime=0,this.forecast())}forecast(){const t=.03333333333333333,e=this.spot.copy(this.pos),n=this.landSpot.copy(this.vel),i=Vc(this.throwType,hS);let a=!1,r=0,o=e.y;const l=nf;for(;r<8&&(Gc(e,n,this.throwType,t,i),r+=t,!a&&e.y<o&&e.y<=1.4&&(a=!0,l.copy(e),this.spotTime=r),o=e.y,!(e.y<=.03)););this.landSpot.copy(e).setY(0),this.landTime=r,a?this.spot.copy(l):(this.spot.copy(this.landSpot),this.spotTime=r)}get runSpot(){return this.stateTime<this.spotTime+.1?this.spot:this.landSpot}get runSpotIn(){return(this.stateTime<this.spotTime+.1?this.spotTime:this.landTime)-this.stateTime}update(t){this.stateTime+=t,this.state==="held"&&this.holder?this.holder.handPos(this.pos):this.state==="flying"&&(this.knocked?(this.vel.y-=9.81*t,this.vel.x*=1-1.2*t,this.vel.z*=1-1.2*t,this.pos.addScaledVector(this.vel,t),this.flight.roll+=9*t,this.flight.nose+=5*t):Gc(this.pos,this.vel,this.throwType,t,this.flight),this.model.rotation.y+=this.throwType.spinSign*25*t,this.pos.y<=.03&&this.land())}spin(t){this.model.rotation.y+=25*t}land(){this.state="ground",this.stateTime=0,this.vel.set(0,0,0),this.pos.y=.03,this.pos.x=dt(this.pos.x,-55,Rt.halfLength+5),this.pos.z=dt(this.pos.z,-18.5-5,Rt.halfWidth+5)}sync(){const t=performance.now(),e=Math.min(.05,Math.max(0,(t-this.lastSync)/1e3));this.lastSync=t;const n=this.tilt,i=nf,a=this.state==="held"&&this.holder!==null;let r=!1;a&&this.holder?(r=this.holder.visualDisc(i,sf),r||this.holder.visualHand(i)):i.copy(this.pos),this.ghost.visible=this.state==="flying";const o=a?lS:cS,l=n.scale.x+(o-n.scale.x)*(1-Math.exp(-14*e));n.scale.setScalar(e>0?l:n.scale.x);const c=this.state+(this.holder?this.holder.team*7+this.holder.index:-1);c!==this.drawKey&&(this.drawKey=c,this.blend.copy(this.drawPos).sub(i),this.blendT=this.blend.lengthSq()>9?1:0,this.blendTime=Math.max(rf,this.blend.length()/7),this.state==="flying"&&(this.trailN=0)),this.blendT<1&&(this.blendT=Math.min(1,this.blendT+e/this.blendTime));const h=(1-this.blendT)*(1-this.blendT);if(this.drawPos.copy(i).addScaledVector(this.blend,h),n.position.copy(this.drawPos),a&&this.holder){const m=this.holder;r?n.quaternion.setFromUnitVectors(oS,sf):n.rotation.set(-m.throwBank*m.throwSide*.45,-m.facing,0)}else if(this.state==="flying"){const m=this.pos.x-this.lastDraw.x,p=this.pos.z-this.lastDraw.z;m*m+p*p>1e-5&&(this.heading=Math.atan2(p,m)),n.rotation.set(-this.flight.roll,-this.heading,this.flight.nose)}else n.rotation.set(0,0,0);this.lastDraw.copy(this.pos);const f=this.state==="flying";if(this.trail.visible=f&&this.trailN>1,f&&e>0){const m=this.trail.geometry.getAttribute("position");this.trailN===af&&(m.array.copyWithin(0,3),this.trailN--),m.setXYZ(this.trailN++,this.drawPos.x,this.drawPos.y,this.drawPos.z),m.needsUpdate=!0,this.trail.geometry.setDrawRange(0,this.trailN)}if(this.drop.visible=f&&this.drawPos.y>.4,this.drop.visible){const m=this.drop.geometry.getAttribute("position");m.setXYZ(0,this.drawPos.x,this.drawPos.y,this.drawPos.z),m.setXYZ(1,this.drawPos.x,.04,this.drawPos.z),m.needsUpdate=!0}const d=this.drop.visible;if(this.pole.visible=this.under.visible=d,d){const m=this.drawPos.y;this.pole.position.set(this.drawPos.x,m/2,this.drawPos.z),this.pole.scale.y=m,this.under.position.set(this.drawPos.x,.05,this.drawPos.z)}for(let m=0;m<this.ticks.length;m++){const p=this.ticks[m];p.visible=d&&m+1<this.drawPos.y-.15,p.visible&&p.position.set(this.drawPos.x,m+1,this.drawPos.z)}this.blob.position.set(this.pos.x,.035,this.pos.z);const u=dt(1.6-this.pos.y/8,.7,1.6);this.blob.scale.setScalar(u)}}const Or=[5,4,1.2,1,.8,.8,1,.6],oi=[{id:"KOR",label:"대한민국",colors:["#ffffff","#cd2e3a","#0047a0"],tones:[.6,4,6,1.6,.2,0,0,0],height:0,familyFirst:!0,spaced:!1,family:["김","이","박","최","정","강","조","윤","장","임","한","오","서","신","권","황","안","송","류","홍"],given:["하람","도현","시우","건우","지안","서진","유준","은찬","태윤","민성","재원","현서","이든","주원","로운","다온","시온","예준","선우","가온","지훈","승민","채운","한결"],schools:["한빛고","새벽고","청운고","바람고"]},{id:"JPN",label:"일본",colors:["#ffffff","#bc002d"],tones:[.8,4.5,5.5,1.2,.1,0,0,0],height:-2,familyFirst:!0,spaced:!0,family:["사토","스즈키","다카하시","다나카","와타나베","이토","야마모토","나카무라","고바야시","가토"],given:["하루토","소타","유토","렌","리쿠","가이토","히나타","유마","다이키","쇼타","켄타","류세이"],schools:["아오바 고교","미나토 고교","사쿠라 학원"]},{id:"USA",label:"미국",colors:["#b22234","#ffffff","#3c3b6e"],tones:Or,height:3,familyFirst:!1,spaced:!0,family:["밀러","존슨","데이비스","윌슨","앤더슨","토머스","잭슨","해리스","클라크","루이스","가르시아","워커"],given:["제이크","타일러","메이슨","이선","놀런","케일럽","오언","루크","조던","마커스","콜","딜런"],schools:["레이크뷰 하이","웨스트필드 하이","시더 릿지 하이"]},{id:"CAN",label:"캐나다",colors:["#ff0000","#ffffff"],tones:Or,height:3,familyFirst:!1,spaced:!0,family:["트램블레이","맥도널드","캠벨","스튜어트","로이","가뇽","리","싱","윌슨","머피"],given:["리엄","노아","벤","에번","코너","네이선","잭","오스틴","라이언","카터"],schools:["메이플 리지 세컨더리","노스쇼어 세컨더리"]},{id:"GBR",label:"영국",colors:["#012169","#ffffff","#c8102e"],tones:Or,height:3,familyFirst:!1,spaced:!0,family:["스미스","존스","테일러","브라운","에번스","휴스","그린","우드","칸","파텔"],given:["해리","올리버","조지","찰리","잭","앨피","프레디","아치","루이","캘럼"],schools:["킹스브리지 스쿨","애시포드 아카데미"]},{id:"GER",label:"독일",colors:["#000000","#dd0000","#ffce00"],tones:[6,4,1,.8,.5,.4,.5,.3],height:5,familyFirst:!1,spaced:!0,family:["뮐러","슈미트","슈나이더","피셔","베버","마이어","바그너","베커","호프만","코흐"],given:["루카스","레온","핀","요나스","팀","막스","파울","얀","모리츠","닐스"],schools:["린덴호프 김나지움","라인탈 김나지움"]},{id:"FRA",label:"프랑스",colors:["#0055a4","#ffffff","#ef4135"],tones:[4,4,1.5,1.5,1,1,1.5,.8],height:2,familyFirst:!1,spaced:!0,family:["마르탱","베르나르","뒤부아","로베르","리샤르","프티","모로","시몽","로랑","디알로"],given:["뤼카","위고","레오","쥘","가브리엘","아르튀르","루이","나탕","엔조","마티스"],schools:["리세 보주르","리세 생클레르"]},{id:"AUS",label:"호주",colors:["#00008b","#ffffff","#ff0000"],tones:Or,height:4,familyFirst:!1,spaced:!0,family:["윌리엄스","켈리","마틴","화이트","톰슨","응우옌","라이언","킹","캠벨","에드워즈"],given:["잭슨","쿠퍼","라클런","라일리","미첼","헤이든","블레이크","잭","조시","톰"],schools:["쿠링가이 하이","베이사이드 칼리지"]},{id:"COL",label:"콜롬비아",colors:["#fcd116","#003893","#ce1126"],tones:[.4,1,2.5,4,3,1,.6,.2],height:-2,familyFirst:!1,spaced:!0,family:["로드리게스","고메스","마르티네스","로페스","에레라","카스트로","모레노","오르티스","바르가스","리오스"],given:["산티아고","마테오","후안","카밀로","안드레스","다비드","세바스티안","펠리페","니콜라스","사무엘"],schools:["콜레히오 엘 보스케","콜레히오 산 마르코"]},{id:"UGA",label:"우간다",colors:["#000000","#fcdc04","#d90000"],tones:[0,0,0,0,.2,1.5,5,4.5],height:-1,familyFirst:!1,spaced:!0,family:["오켈로","무키사","세루가","카토","오티에노","나물리","루봉가","왕가","오피오","키잇자"],given:["이삭","브라이언","데니스","조엘","모세","이반","새뮤얼","티머시","패트릭","에마뉘엘"],schools:["캄팔라 힐 스쿨","나일 밸리 스쿨"]},{id:"IND",label:"인도",colors:["#ff9933","#ffffff","#138808"],tones:[0,0,.6,3,5,2.2,.8,0],height:-4,familyFirst:!1,spaced:!0,family:["샤르마","파텔","싱","쿠마르","레디","나이르","메타","굽타","라오","조시"],given:["아르준","로한","비크람","아디트야","카란","라훌","시드","니킬","아난드","데브"],schools:["첸나이 마리나 스쿨","벵갈루루 인터 스쿨"]},{id:"PHI",label:"필리핀",colors:["#0038a8","#ce1126","#fcd116"],tones:[0,.4,2,5,3.2,.6,0,0],height:-6,familyFirst:!1,spaced:!0,family:["산토스","레예스","크루스","바우티스타","가르시아","멘도사","토레스","라모스","아키노","빌라누에바"],given:["미겔","호세","가브리엘","파올로","마르코","후안","카를로","앙헬로","루이스","디에고"],schools:["마닐라 베이 하이","세부 사우스 하이"]}],kp=new Map(oi.map(s=>[s.id,s]));function Ii(s){return kp.get(s)??oi[0]}const dS=s=>typeof s=="string"&&kp.has(s);function Wc(s,t=Math.random){const e=n=>n[Math.floor(t()*n.length)];for(let n=0;n<12;n++){const i=e(s.family),a=e(s.given),r=s.familyFirst?i+(s.spaced?" ":"")+a:a+" "+i;if(r.length<=8)return r}return e(s.given).slice(0,8)}function fS(s){const t=oi.filter(n=>n.id!==s||oi.length===1),e=t[Math.floor(Math.random()*t.length)];return{name:e.schools[Math.floor(Math.random()*e.schools.length)],nation:e}}const Dl=9.8,kl=.95,ji=.17,pS=.09,mS=.14,gS=.22;function Up(s,t=0){let e=s^1540483477;const n=()=>(e=Math.imul(e^e>>>15,739982445)+695872825|0,((e^e>>>13)>>>0)/4294967296);return 1+((n()+n())/2-.5)*.2+t/174}function of(s){return Math.round(174*Up(yh(s),Ii(s.nation).height))}function Np(){return{speed:0,sprinting:!1,braking:!1,lean:0,sideLean:0,plant:0,effort:0,burst:0,diveFlip:0,brake:0,cut:0,holding:!1,turn:0,chargeId:null,chargePower:0,throwId:null,throwT:0,throwBank:0,throwRel:0,reach:0,reachX:0,reachY:0,reachZ:0,reachHand:0,reachLow:0,lookYaw:0,lookPitch:0,jumpRun:!1,jumpLead:1,jumpPrep:0,reachUp:0,jumpY:0,marking:!1,blocking:!1,cheer:0,moveFwd:0,moveSide:0,dive:0,diveAir:0,diveHip:.95,divePitch:0,getUp:0,diveRoll:0,diveKick:0,diveT:9}}function yh(s){let t=s.number*7919+17;for(let e=0;e<s.name.length;e++)t=Math.imul(t,31)+s.name.charCodeAt(e)|0;return t}class vS{constructor(t,e,n,i){this.team=t,this.index=e,this.info=i,this.pos=new A,this.facing=0,this.vel=new A,this.braking=!1,this.brakeDecel=0,this.stamina=100,this.jumpY=0,this.jumpV=0,this.blockTime=0,this.cheer=0,this.diveTime=0,this.downTime=0,this.diveHip=.95,this.diveVy=0,this.diveT=0,this.sliding=!1,this.rollDir=0,this.rollT=0,this.rollDur=.5,this.diveSide=0,this.diveLandT=9,this.stagF=0,this.stagR=0,this.stagVF=0,this.stagVR=0,this.heat=0,this.burstT=0,this.flipT=0,this.flipDur=0,this.flipped=!1,this.agileT=0,this.actionCooldown=0,this.cut={state:"stack",timer:0,x:0,z:0,fakeTime:0,fx:0,fz:0},this.track=new A,this.markAng=null,this.prevVX=0,this.prevVZ=0,this.accX=0,this.accZ=0,this.sideLean=0,this.plant=0,this.landT=0,this.reachHand=0,this.jumpPrep=0,this.jumpRun=!1,this.jumpLead=1,this.charge=null,this.throwAnim=null,this.root=new ae,this.lean=0,this.lastFacing=0,this.shownInfo=null,this.pose=Np(),this.shoved=0,this.role=e<3?"handler":"cutter",this.rig=Rp(n,t*7+e),this.blob=Pp(.5),this.root.add(this.rig.root,this.blob)}get throwBank(){var t,e;return((t=this.charge)==null?void 0:t.bank)??((e=this.throwAnim)==null?void 0:e.bank)??0}get throwSide(){var e,n;return(((e=this.charge)==null?void 0:e.id)??((n=this.throwAnim)==null?void 0:n.id))==="forehand"?-1:1}setKit(t){var e,n;(n=(e=this.rig).setKit)==null||n.call(e,t),this.shownInfo=null}teleport(t,e,n){this.pos.set(t,0,e),this.facing=n,this.vel.set(0,0,0),this.braking=!1,this.jumpY=0,this.jumpV=0,this.blockTime=0,this.cheer=0,this.diveTime=0,this.downTime=0,this.sliding=!1,this.cut.state="stack",this.jumpPrep=0,this.track.set(t,0,e),this.markAng=null,this.prevVX=this.prevVZ=this.accX=this.accZ=0}setBlobShadow(t){this.blob.scale.setScalar(t?1:.72),this.blob.material.opacity=t?.55:.38}move(t,e,n,i,a=!0){if(this.airborne){this.integrate(i);return}if(this.diveTime>0||this.downTime>0)return;const r=Math.hypot(t,e);this.burstT>0&&(this.burstT=r<.01?0:Math.max(0,this.burstT-i)),this.agileT>0&&(this.agileT-=i);let o=n*this.speedMul*lt.speedScale;if(o>lt.walkSpeed){const p=dt(this.stamina/ti.tiredBelow,0,1);o=lt.walkSpeed+(o-lt.walkSpeed)*we(.5,1,p)}const l=lt.sprintSpeed*this.speedMul*lt.speedScale,c=dt(this.stamina/ti.tiredBelow,0,1);if(!a&&r>=.01){const p=(t*Math.cos(this.facing)+e*Math.sin(this.facing))/r,v=l*(p>=0?we(lt.strafe,1,p):we(lt.strafe,lt.backpedal,-p));o=Math.min(o,v)}const h=r<.01?0:t*o,f=r<.01?0:e*o,d=h-this.vel.x,u=f-this.vel.z,m=Math.hypot(d,u);if(m>1e-6){const p=this.speed,v=p>.4?this.vel.x/p:d/m,g=p>.4?this.vel.z/p:u/m,M=this.burstT>0?1+lt.burstBoost*(this.burstT/lt.burstTime):1,y=this.agileT>0?lt.agile:1,_=lt.accel*(1-lt.accelFade*Math.min(1,p/l))*we(lt.tiredAccel,1,c)*M*y;let L=dt((d*v+u*g)/i,-10.5*y,_),E=dt((-d*g+u*v)/i,-9.5*y,lt.cutAccel*y);const T=Math.hypot(L,E);T>lt.grip*y&&(L*=lt.grip*y/T,E*=lt.grip*y/T),this.vel.x+=(v*L-g*E)*i,this.vel.z+=(g*L+v*E)*i}if(this.integrate(i),a&&r>=.01){const v=this.speed>lt.faceVelAbove&&this.agileT<=0?Math.atan2(this.vel.z,this.vel.x):Math.atan2(e,t);this.facing=Xd(this.facing,v,lt.turnRate*(this.agileT>0?1.5:1)*i)}}bump(t,e,n,i){if(i>1.6&&this.shoved++,this.pos.x+=t*n,this.pos.z+=e*n,this.vel.x+=t*i,this.vel.z+=e*i,i>.4){const a=Math.cos(this.facing),r=Math.sin(this.facing),o=Math.min(i,4)*.55;this.stagVF-=(t*a+e*r)*o,this.stagVR+=(-t*r+e*a)*o}}integrate(t){this.pos.x=dt(this.pos.x+this.vel.x*t,-50-lt.outMargin,Rt.halfLength+lt.outMargin),this.pos.z=dt(this.pos.z+this.vel.z*t,-18.5-lt.outMargin,Rt.halfWidth+lt.outMargin)}get speed(){return Math.hypot(this.vel.x,this.vel.z)}moveToward(t,e,n,i,a=.3,r=!0){const o=t-this.pos.x,l=e-this.pos.z,c=Math.hypot(o,l);if(c<=a)return this.airborne||this.stop(),!0;const h=Math.sqrt(2*lt.decel*Math.max(c-a,0))+.6,f=Math.min(1,c/(n*i),h/(n*lt.speedScale));return this.move(o/c*f,l/c*f,n,i,r),!1}faceToward(t,e,n,i){this.facing=Xd(this.facing,Math.atan2(e-this.pos.z,t-this.pos.x),n*i)}stop(){this.vel.set(0,0,0)}startBrake(){const t=this.speed;if(t<.3){this.vel.set(0,0,0),this.braking=!1;return}this.braking=!0;const e=t>(lt.walkSpeed+lt.sprintSpeed)/2*lt.speedScale;this.brakeDecel=e?lt.brakeDecelSprint:lt.brakeDecelWalk}brake(t){const e=this.speed,n=e-this.brakeDecel*t;if(n<=0){this.vel.set(0,0,0),this.braking=!1;return}this.vel.multiplyScalar(n/e),this.integrate(t)}get airborne(){return this.jumpY>0||this.jumpV>0}get jumpHeight(){return we(.45,.95,this.stat01(this.info.stats.jump))}get reachTop(){return lt.standReach+this.jumpY}jump(){this.airborne||this.braking||this.jumpPrep>0||(this.jumpRun=this.speed>2.5,this.jumpPrep=this.jumpRun?pS:mS,this.jumpLead=-this.jumpLead,this.stamina=Math.max(0,this.stamina-ti.jumpCost))}get jumping(){return this.jumpPrep>0||this.airborne}get diving(){return this.diveTime>0}get down(){return this.downTime>0}tryBlock(){this.actionCooldown>0||this.diveTime>0||this.downTime>0||(this.blockTime=jt.blockWindow,this.actionCooldown=jt.blockCooldown)}get diveElapsed(){return this.diveT}burst(){this.burstT>0||this.airborne||this.diveTime>0||this.downTime>0||this.stamina<8||(this.burstT=lt.burstTime,this.stamina=Math.max(0,this.stamina-lt.burstStamina))}dive(t,e){if(this.actionCooldown>0||this.airborne||this.downTime>0)return;let n=Math.hypot(t,e);n<.2&&(t=Math.cos(this.facing),e=Math.sin(this.facing),n=1);const i=t/n,a=e/n,r=Math.max(0,this.vel.x*i+this.vel.z*a);this.diveSide=-this.vel.x*a+this.vel.z*i,this.rollDir=0,this.rollT=0,this.flipT=0,this.flipDur=0,this.flipped=!1,this.diveLandT=9;const o=dt(r+jt.divePush,jt.diveMinSpeed,jt.diveMaxSpeed);this.vel.set(i*o,0,a*o),this.facing=Math.atan2(e,t),this.diveHip=kl,this.diveVy=jt.diveUp,this.diveT=0,this.diveTime=1,this.actionCooldown=jt.diveCooldown,this.stamina=Math.max(0,this.stamina-jt.diveStamina)}stat01(t){return dt((t-40)/60,0,1)}get speedMul(){return we(.9,1.1,this.stat01(this.info.stats.speed))}get throwMul(){return we(.9,1.08,this.stat01(this.info.stats.distance))}get throwError(){return(100-this.info.stats.accuracy)*.0015}tick(t){const e=this.speed;if(e>ti.drainSpeed*lt.speedScale){const n=we(ti.sprintSecondsMin,ti.sprintSecondsMax,this.info.stats.stamina/100);this.stamina-=100/n*t}else this.stamina+=(e<1?ti.recoverIdle:ti.recoverWalk)*t;if(this.stamina=dt(this.stamina,0,100),this.actionCooldown-=t,this.blockTime-=t,this.downTime>0&&(this.diveLandT+=t),this.downTime>0&&this.sliding){const n=this.flipDur>0&&!this.flipped;n&&(this.flipT+=t,this.flipT>=this.flipDur&&(this.flipped=!0,this.sliding=!1,this.downTime=jt.getUpTime*.35,this.vel.multiplyScalar(.4)));const i=n||this.rollDir!==0&&this.rollT<this.rollDur;this.rollDir!==0&&this.rollT<this.rollDur&&(this.rollT+=t);const a=this.speed;a>.05?(this.vel.multiplyScalar(Math.max(0,a-(i?jt.rollDecel:jt.slideDecel)*t)/a),this.integrate(t)):!i&&this.sliding&&(this.vel.set(0,0,0),this.sliding=!1)}else this.downTime>0&&(this.downTime-=t);if(this.diveTime>0&&(this.integrate(t),this.diveT+=t,this.diveVy-=Dl*t,this.diveHip+=this.diveVy*t,this.diveHip<=ji)){this.diveHip=ji,this.diveTime=0,this.vel.multiplyScalar(jt.diveImpact),this.sliding=!0,this.diveLandT=0;const n=this.speed;Math.abs(this.diveSide)>jt.rollSide?(this.rollDir=Math.abs(this.diveSide)>.4?Math.sign(this.diveSide):-1,this.rollDur=dt(2*Math.PI*.2/Math.max(n,1.8),.42,.7),this.rollT=0):n>jt.flipSpeed&&(this.flipDur=jt.flipTime,this.flipT=0),this.downTime=jt.getUpTime}if(this.jumpPrep>0&&(this.jumpPrep-=t,this.jumpPrep<=0)){this.jumpPrep=0;const n=this.jumpRun?Math.min(1,this.speed/(lt.sprintSpeed*lt.speedScale)):0;this.jumpV=Math.sqrt(2*Dl*this.jumpHeight*(1+lt.runJumpBonus*n)),this.vel.multiplyScalar(1-lt.runJumpBrake*n)}this.airborne&&(this.jumpY+=this.jumpV*t,this.jumpV-=Dl*t,this.jumpY<=0&&(this.jumpY=0,this.jumpV=0,this.landT=gS))}handPos(t=new A){const e=Math.cos(this.facing),n=Math.sin(this.facing);return t.set(this.pos.x+e*.55,lt.handHeight,this.pos.z+n*.55)}visualHand(t){return this.rig.handWorld(t)}visualDisc(t,e){return this.rig.discPose?this.rig.discPose(t,e):!1}onThrow(t){var i,a;const e=((i=this.charge)==null?void 0:i.bank)??0,n=((a=this.charge)==null?void 0:a.rel)??0;this.charge=null,this.throwAnim={id:t,t:0,bank:e,rel:n}}netFlags(){return(this.braking?1:0)|(this.blockTime>0?2:0)|(this.diveTime>0?4:0)|(this.downTime>0?8:0)}applyNet(t,e,n,i){this.stamina=t,this.braking=(e&1)!==0,this.blockTime=e&2?.1:0,e&4&&this.diveTime<=0&&(this.diveT=0),this.diveTime=e&4?.1:0,this.downTime=e&8?jt.getUpTime:0,this.sliding=(e&8)!==0,e&4?(this.diveT+=1/30,this.diveHip=.6):e&8&&(this.diveHip=ji),n===null?this.charge=null:this.charge?(this.charge.id=n,this.charge.power=i):this.charge={id:n,power:i}}distanceTo(t,e){return Math.hypot(t-this.pos.x,e-this.pos.z)}sync(t,e,n){var H,z,Q,G,rt,pt,Z,ut,Ct,X;if(this.root.position.copy(this.pos),this.rig.root.rotation.y=-this.facing,this.info!==this.shownInfo){this.shownInfo=this.info,(z=(H=this.rig).setNumber)==null||z.call(H,this.info.number);const Y=yh(this.info),ot=Ii(this.info.nation);(G=(Q=this.rig).setBody)==null||G.call(Q,Y,ot.tones),this.rig.root.scale.setScalar(Up(Y,ot.height))}const i=this.speed,a=i>(lt.walkSpeed+lt.sprintSpeed)/2*lt.speedScale;if(t>0){const Y=1-Math.exp(-12*t);this.accX+=((this.vel.x-this.prevVX)/t-this.accX)*Y,this.accZ+=((this.vel.z-this.prevVZ)/t-this.accZ)*Y,this.prevVX=this.vel.x,this.prevVZ=this.vel.z}const r=Math.cos(this.facing),o=Math.sin(this.facing),l=this.accX*r+this.accZ*o,c=-this.accX*o+this.accZ*r;let h=i>.3?a?-.2:-.03-.024*Math.min(i,7):0;this.pose.burst=this.burstT/lt.burstTime,h-=.22*this.pose.burst,h+=dt(-l*.04,-.2,.42),this.braking&&(h=Math.max(h,.1+.4*Math.min(1,i/lt.sprintSpeed))),this.lean+=(h-this.lean)*(1-Math.exp(-14*t));const f=dt(c*.04,-.32,.32);this.sideLean+=(f-this.sideLean)*(1-Math.exp(-12*t));const d=Math.hypot(Math.min(l,0),c),u=this.airborne||this.diveTime>0?0:dt((d-3.5)/5,0,1);this.landT>0&&(this.landT-=t);const m=Math.max(u,this.landT>0?1:0);this.plant+=(m-this.plant)*(1-Math.exp(-(m>this.plant?18:7)*t));const p=this.pose;p.turn=t>0?an(this.lastFacing,this.facing)/t:0,this.lastFacing=this.facing,p.speed=i,p.moveFwd=this.vel.x*Math.cos(this.facing)+this.vel.z*Math.sin(this.facing),p.moveSide=-this.vel.x*Math.sin(this.facing)+this.vel.z*Math.cos(this.facing),p.sprinting=a,p.braking=this.braking,this.stagVF+=(-81*this.stagF-2*.5*9*this.stagVF)*t,this.stagVR+=(-81*this.stagR-2*.5*9*this.stagVR)*t,this.stagF=dt(this.stagF+this.stagVF*t,-.4,.4),this.stagR=dt(this.stagR+this.stagVR*t,-.4,.4);const v=Math.hypot(this.stagF,this.stagR);v*3>this.plant&&(this.plant=Math.min(1,v*3)),p.lean=this.lean+this.stagF,p.sideLean=this.sideLean+this.stagR,this.heat=dt(this.heat+(a?t/6:-t/20),0,1),p.effort=Math.max(this.heat,1-this.stamina/100),p.plant=this.plant;const g=!this.airborne&&this.diveTime<=0&&this.downTime<=0,M=g&&i>2.5?dt((-l-6)/3.5,0,1):0,y=g&&i>3?dt((Math.abs(c)-6)/3.5,0,1)*Math.sign(c):0;p.brake+=(M-p.brake)*(1-Math.exp(-(M>p.brake?20:16)*t)),p.cut+=(y-p.cut)*(1-Math.exp(-(Math.abs(y)>Math.abs(p.cut)?20:16)*t)),p.holding=e.holder===this,p.chargeId=((rt=this.charge)==null?void 0:rt.id)??null,p.chargePower=((pt=this.charge)==null?void 0:pt.power)??0,p.jumpY=this.jumpY,p.marking=n,p.blocking=this.blockTime>0,p.cheer=this.cheer,p.dive=this.diveTime>0||this.downTime>0?1:0,p.diveAir=this.diveTime>0?1:0;const _=Y=>Y*Y*(3-2*Y);if(this.diveTime>0)p.divePitch=1.5*_(dt(this.diveT/.2,0,1)),p.diveHip=this.diveHip,p.getUp=0,p.diveRoll=0,p.diveKick=0,p.diveFlip=0,p.diveT=this.diveT;else if(this.downTime>0){const Y=this.sliding?0:dt(1-this.downTime/jt.getUpTime,0,1);p.getUp=Y;const ot=_(dt(Y/.3,0,1)),nt=_(dt((Y-.3)/.35,0,1)),Mt=_(dt((Y-.65)/.35,0,1));if(p.divePitch=1.5-.3*ot-.5*nt-.7*Mt,p.diveHip=ji+.05*ot+.24*nt+(kl-ji-.29)*Mt,p.diveRoll=this.rollDir*2*Math.PI*_(dt(this.rollT/this.rollDur,0,1))*(this.rollDir!==0?1:0),p.diveHip+=.05*Math.sin(p.diveRoll)**2,p.diveKick=this.diveLandT<.12?this.diveLandT/.12:Math.max(0,1-(this.diveLandT-.12)/.3),p.diveT=9,p.diveFlip=this.flipped?1:0,this.flipDur>0&&!this.flipped){const Tt=dt(this.flipT/this.flipDur,0,1);p.diveFlip=Math.min(Tt,.999),p.getUp=0,p.diveKick=0,p.divePitch=1.5+(2*Math.PI+.7-1.5)*Tt;const Dt=(he,Nt,Qt,U)=>Qt+(U-Qt)*_(dt((Tt-he)/(Nt-he),0,1));p.diveHip=Tt<.12?Dt(0,.12,ji,.56):Tt<.22?Dt(.12,.22,.56,.6):Tt<.36?Dt(.22,.36,.6,.34):Tt<.6?Dt(.36,.6,.34,.2):Dt(.6,1,.2,ji+.29)}}else p.divePitch=0,p.diveHip=kl,p.getUp=0,p.diveRoll=0,p.diveKick=0,p.diveT=9;this.throwAnim&&(this.throwAnim.t+=t/.35,this.throwAnim.t>=1&&(this.throwAnim=null)),p.throwId=((Z=this.throwAnim)==null?void 0:Z.id)??null,p.throwT=((ut=this.throwAnim)==null?void 0:ut.t)??0,p.throwBank=this.throwBank,p.throwRel=((Ct=this.charge)==null?void 0:Ct.rel)??((X=this.throwAnim)==null?void 0:X.rel)??0,p.reach=0,p.reachLow=0;let L=0,E=0;const T=1.42,C=e.pos.x-this.pos.x,S=e.pos.z-this.pos.z,x=this.diveTime>0||this.downTime>0,R=C*r+S*o-(x?.5:0),F=-C*o+S*r,I=e.pos.y-(x?p.diveHip+.05:this.jumpY+T);if(e.holder!==this&&e.state!=="ground"&&this.diveTime<=0&&this.downTime<=0){const Y=Math.hypot(R,F);Y<30&&Y>.3&&(L=dt(Math.atan2(F,R),-1.25,1.25),E=dt(Math.atan2(I+.25,Y),-.5,.7))}if(e.state==="flying"&&!e.knocked&&e.thrower!==this){const Y=Math.hypot(R,F,I);if(Y<3){p.reach=dt((3-Y)/1.2,0,1),p.reachUp=dt((e.pos.y-this.jumpY-1)/1.3,0,1),p.reachX=R,p.reachY=I,p.reachZ=F;const ot=Math.abs(F)>(this.reachHand===0?.6:.4),nt=I>(this.reachHand===0?.85:.7)&&Math.abs(F)>.2;this.reachHand=ot||nt?F>=0?1:-1:0,p.reachLow=dt((1-(e.pos.y-this.jumpY))/.6,0,1)*p.reach}else this.reachHand=0}else this.reachHand=0;p.reachHand=this.reachHand;const k=1-Math.exp(-10*t);p.lookYaw+=(L-p.lookYaw)*k,p.lookPitch+=(E-p.lookPitch)*k,p.jumpRun=this.jumpRun,p.jumpLead=this.jumpLead,p.jumpPrep=this.jumpPrep>0?1:0,p.reachLow>p.plant&&(p.plant=p.reachLow),this.jumpPrep>0&&(p.plant=1),p.reachLow>0&&(p.lean-=.45*p.reachLow),this.rig.update(p,t)}}const be={left:["ArrowLeft"],right:["ArrowRight"],up:["ArrowUp"],down:["ArrowDown"],sprint:["KeyE"],jump:["Space"],switch:["KeyS"],backhand:["KeyS"],forehand:["KeyD"],huck:["KeyA"],hammer:["KeyW"],mod:["ShiftLeft","ShiftRight"],io:["KeyQ"],oi:["KeyE"],high:["Space"],low:["KeyX","KeyC","KeyV"],reset:["KeyR","Enter"],help:["KeyH","F1"],pause:["Escape"]},Ze={hammer:0,forehand:1,backhand:2,huck:3,switch:4,sprintAlt:5,mod:6,sprint:7,reset:9,high:12,low:13,io:14,oi:15},Ul=.2;class _S{constructor(){this.keys=new Set,this.taps=new Set,this.prev={jump:!1,switch:!1,reset:!1,help:!1,call:!1,run:!1,block:!1,dive:!1,pause:!1},window.addEventListener("keydown",t=>{(t.code.startsWith("Arrow")||t.code==="Space"||t.code==="F1")&&t.preventDefault(),this.keys.add(t.code),this.taps.add(t.code)}),window.addEventListener("keyup",t=>this.keys.delete(t.code)),window.addEventListener("blur",()=>{this.keys.clear(),this.taps.clear()})}down(t){return t.some(e=>this.keys.has(e)||this.taps.has(e))}poll(){let t=(this.down(be.right)?1:0)-(this.down(be.left)?1:0),e=(this.down(be.down)?1:0)-(this.down(be.up)?1:0);const n=Math.hypot(t,e);n>1&&(t/=n,e/=n);const i={sprint:this.down(be.sprint),backhand:this.down(be.backhand),forehand:this.down(be.forehand),huck:this.down(be.huck),hammer:this.down(be.hammer),mod:this.down(be.mod),io:this.down(be.io),oi:this.down(be.oi),high:this.down(be.high),low:this.down(be.low),jump:this.down(be.jump),switch:this.down(be.switch),reset:this.down(be.reset),help:this.down(be.help)};let a=!1;const r=this.firstGamepad();if(r){const c=r.axes[0]??0,h=r.axes[1]??0,f=Math.hypot(c,h);if(f>Ul){const u=Math.min(1,(f-Ul)/(1-Ul));t=c/f*u,e=h/f*u,a=!0}const d=u=>{var m;return((m=r.buttons[u])==null?void 0:m.pressed)??!1};i.sprint||(i.sprint=d(Ze.sprint)||d(Ze.sprintAlt)),i.backhand||(i.backhand=d(Ze.backhand)),i.forehand||(i.forehand=d(Ze.forehand)),i.huck||(i.huck=d(Ze.huck)),i.hammer||(i.hammer=d(Ze.hammer)),i.mod||(i.mod=d(Ze.mod)),i.io||(i.io=d(Ze.io)),i.oi||(i.oi=d(Ze.oi)),i.high||(i.high=d(Ze.high)),i.low||(i.low=d(Ze.low)),i.jump||(i.jump=d(Ze.hammer)),i.switch||(i.switch=d(Ze.switch)),i.reset||(i.reset=d(Ze.reset))}const o=(c,h)=>{const f=h&&!this.prev[c];return this.prev[c]=h,f},l={moveX:t,moveZ:e,sprint:i.sprint,backhand:i.backhand,forehand:i.forehand,huck:i.huck,hammer:i.hammer,mod:i.mod,io:i.io,oi:i.oi,high:i.high,low:i.low,jumpPressed:o("jump",i.jump),callPressed:o("call",i.io),runPressed:o("run",i.oi),blockPressed:o("block",i.forehand),divePressed:o("dive",i.huck),switchPressed:o("switch",i.switch),resetPressed:o("reset",i.reset),helpPressed:o("help",i.help),pausePressed:o("pause",this.down(be.pause)),analog:a,gamepadConnected:r!==null};return this.taps.clear(),l}firstGamepad(){if(!navigator.getGamepads)return null;for(const t of navigator.getGamepads())if(t&&t.connected)return t;return null}}const Hs=[{id:"backhand",keys:"S",note:"가장 기본이 되는 패스입니다. 끝에서 왼쪽으로 휩니다."},{id:"forehand",keys:"D",note:"손목 스냅으로 던집니다. 끝에서 오른쪽으로 휩니다."},{id:"huck",keys:"A",note:"멀리 있는 동료에게 던지는 장거리 패스입니다. 길게 누르세요.",far:!0},{id:"hammer",keys:"W",note:"머리 위로 던져 수비를 넘깁니다."},{id:"scoober",keys:"Shift + S",note:"Shift를 누른 채 던지면 특수 기술이 나갑니다."},{id:"backhand",keys:"S를 누른 채 Q",note:"인사이드-아웃: 반대쪽으로 먼저 휘어 나갑니다. 궤적선을 보세요.",io:!0}];class xS{constructor(t){this.g=t,this.onDone=()=>{},this.stepIndex=-1,this.count=0,this.timer=0,this.finished=!1,this.returnIn=0,this.returnTo=null,this.lastType=null,this.stall=0,this.spots=[],this.pivotAngles=[],this.partnerHome=new A,this.catchPoint=new A;const[e,n]=t.teams;this.user=e[3],this.partner=e[0],this.rival=n[0],this.rival2=n[1],t.controlled=this.user;for(const i of[...e,...n]){const a=i===this.user||i===this.partner||i===this.rival||i===this.rival2;i.root.visible=a,a||i.teleport(0,300,0)}this.marker=new Ot(new Fn(.9,1.25,28),new Ue({color:6287615,transparent:!0,opacity:.9,depthWrite:!1})),this.marker.rotation.x=-Math.PI/2,this.marker.position.y=.05,this.marker.visible=!1,t.scene.add(this.marker),this.steps=this.buildSteps(),this.next()}dispose(){this.g.scene.remove(this.marker),this.g.hud.setStall(0,!1)}buildSteps(){const{user:t,partner:e,rival:n,rival2:i}=this,a=this.g.disc,r=l=>{l.teleport(0,300,0),l.root.visible=!1},o=(l,c,h,f)=>{l.teleport(c,h,f),l.root.visible=!0};return[{title:"1. 이동",text:()=>"방향키로 움직여 하늘색 원으로 가세요. E를 누르고 있으면 달립니다.",goal:3,init:()=>{o(t,-6,0,0),o(e,14,0,Math.PI),r(n),r(i),a.giveTo(e),this.spots=[new A(2,0,-8),new A(-10,0,7),new A(8,0,9)]},update:(l,c)=>{this.moveUser(l,c);const h=this.spots[this.count];this.marker.visible=!0,this.marker.position.set(h.x,.05,h.z),t.distanceTo(h.x,h.z)<1.3&&this.advance()}},{title:"2. 캐치",text:()=>"동료가 던지는 디스크 쪽으로 가까이 가면 자동으로 잡습니다. 달려오다 잡으면 관성으로 몇 걸음 더 나갑니다.",goal:3,init:()=>{o(t,-6,0,0),o(e,10,0,Math.PI),a.giveTo(e),this.timer=0},update:(l,c)=>{this.moveUser(l,c),a.holder===e&&(e.faceToward(t.pos.x,t.pos.z,6,l),this.timer+=l,this.timer>1.6&&(this.timer=0,this.aiThrow(e,t.pos,"backhand")));const h=this.discStep(l,[t]);h==="caught"?(this.giveBack(e,1),this.advance()):h==="ground"&&this.giveBack(e,.6)}},{title:"3. 점프",text:()=>"높이 오는 디스크는 Space로 점프해서 잡습니다. 점프 능력치가 높을수록 높이 뜁니다. Space를 눌러 보세요.",goal:2,init:()=>{a.giveTo(e)},update:(l,c)=>{this.moveUser(l,c)}},{title:"4. 피벗",text:()=>"디스크를 들면 달릴 수 없습니다. 방향키로 몸을 돌려 하늘색 원을 조준하세요. 수비(마커)가 따라오니, 빠르게 반대로 돌면 틈이 생깁니다.",goal:3,init:()=>{o(t,0,0,0),r(e),o(n,2.3,0,Math.PI),a.giveTo(t),this.pivotAngles=[Math.PI/2,-Math.PI/2,Math.PI],this.timer=0},update:(l,c)=>{this.holdUser(l,c),this.markUser(l);const h=this.pivotAngles[this.count];this.marker.visible=!0,this.marker.position.set(t.pos.x+Math.cos(h)*7,.05,t.pos.z+Math.sin(h)*7),Math.abs(an(t.facing,h))<.2?(this.timer+=l,this.timer>.3&&(this.timer=0,this.advance())):this.timer=0}},{title:"5. 던지기 기술",text:()=>{const l=Hs[Math.min(this.count,Hs.length-1)];return`${os[l.id].label}${l.io?" (인사이드-아웃)":""} — ${l.keys} 를 길게 눌렀다 떼서 동료에게 패스하세요. ${l.note}`},goal:Hs.length,init:()=>{r(n),o(t,-8,0,0),this.placePartner(),a.giveTo(t)},update:(l,c)=>{a.holder===t?this.holdUser(l,c):this.moveUser(l,c),this.marker.visible=!1,a.state==="flying"&&a.thrower===t?(e.moveToward(this.catchPoint.x,this.catchPoint.z,7.2,l,.15),a.pos.y>lt.standReach-.1&&e.distanceTo(a.pos.x,a.pos.z)<1.8&&e.jump()):a.holder!==e&&e.moveToward(this.partnerHome.x,this.partnerHome.z,6,l,.4)&&e.faceToward(t.pos.x,t.pos.z,6,l);const h=this.discStep(l,[e,t]);if(h==="caught"&&a.holder===e){const f=Hs[this.count],d=this.lastType,u=d!==null&&d.id===f.id&&(!f.io||d.bankDeg!==0);this.giveBack(t,.9),u?(this.g.hud.showBanner("패스 성공!","good"),this.advance()):this.g.hud.showBanner("다른 기술이에요 — 안내된 키를 눌러 보세요","small")}else h==="ground"&&this.giveBack(t,.6)}},{title:"6. 수비 — 마크",text:()=>"디스크를 든 상대에게 3.5m 안으로 붙으면 스톨 카운트가 올라갑니다. 10이 되면 공격권을 빼앗습니다. 붙어서 5까지 세어 보세요. (부딪히면 파울)",goal:5,init:()=>{r(e),o(n,0,0,0),o(i,15,0,Math.PI),o(t,-9,5,0),a.giveTo(n),this.stall=0},update:(l,c)=>{this.moveUser(l,c),n.faceToward(i.pos.x,i.pos.z,4,l),t.distanceTo(n.pos.x,n.pos.z)<3.5&&(t.faceToward(n.pos.x,n.pos.z,25,l),this.stall+=l);const f=Math.floor(this.stall);this.g.hud.setStall(f,!1),f>this.count&&this.advance()}},{title:"7. 수비 — 블록",text:()=>"상대와 받는 선수 사이에 서서, 상대가 던지는 순간 D를 눌러 블록하세요. A는 몸을 날리는 다이빙 블록, Space는 점프입니다.",goal:2,init:()=>{this.g.hud.setStall(0,!1),o(n,0,0,0),o(i,15,0,Math.PI),o(t,2.4,0,Math.PI),a.giveTo(n),this.timer=0},update:(l,c)=>{if(this.moveUser(l,c),t.distanceTo(n.pos.x,n.pos.z)<3.5&&t.faceToward(n.pos.x,n.pos.z,25,l),a.holder===n&&(n.faceToward(i.pos.x,i.pos.z,6,l),this.timer+=l,n.charge=this.timer>1.8?{id:"backhand",power:(this.timer-1.8)/.7}:null,this.timer>2.5&&(this.timer=0,this.aiThrow(n,i.pos,"backhand"))),a.state==="flying"&&!a.knocked){const f=t.distanceTo(a.pos.x,a.pos.z),d=a.pos.y;(t.blockTime>0||t.diving)&&f<(t.diving?2:1.7)&&d>.3&&d<t.reachTop+.2&&(a.knockDown(),this.g.hud.showBanner("블록!","good"),this.advance())}const h=this.discStep(l,[i]);(h==="caught"||h==="ground")&&this.giveBack(n,.9)}}]}next(){if(this.stepIndex++,this.count=0,this.timer=0,this.returnIn=0,this.returnTo=null,this.marker.visible=!1,this.stepIndex>=this.steps.length){this.finished=!0,this.timer=0,this.g.hud.setStall(0,!1),this.g.hud.showBanner("튜토리얼 완료!","good");return}this.steps[this.stepIndex].init()}advance(){this.count++;const t=this.steps[this.stepIndex];this.count>=t.goal?this.next():this.stepIndex===4&&this.placePartner()}placePartner(){const t=Hs[Math.min(this.count,Hs.length-1)];this.partnerHome.set(t.far?26:6,0,(this.count%2===0?-1:1)*3),this.partner.teleport(this.partnerHome.x,this.partnerHome.z,Math.PI),this.partner.root.visible=!0}onPresses(t){if(this.finished)return;if(t.resetPressed){this.next();return}const e=this.g.disc.holder===this.user;if(t.jumpPressed&&!e){const n=!this.user.airborne;this.user.jump(),this.stepIndex===2&&n&&this.advance()}e||(t.blockPressed&&this.user.tryBlock(),t.divePressed&&this.user.dive(t.moveX,t.moveZ))}update(t,e){if(this.finished){this.timer+=t,this.timer>2&&this.timer<100&&(this.timer=100,this.onDone(!0));return}this.g.controlled=this.user,this.g.syncThrowState(e),this.returnTo&&(this.returnIn-=t,this.returnIn<=0&&(this.g.disc.giveTo(this.returnTo),this.returnTo.stop(),this.returnTo.braking=!1,this.returnTo=null)),this.steps[this.stepIndex].update(t,e)}updateHud(){const t=this.g.hud;if(this.finished){t.setTutorial("튜토리얼 완료","이제 실전 경기를 해 보세요!",""),t.setStatus("");return}const e=this.steps[this.stepIndex];t.setTutorial(e.title,e.text(),`${this.count} / ${e.goal}`),t.setStatus("Enter 이 단계 건너뛰기 · Esc 메뉴 · H 조작법")}onUserThrow(t,e,n){this.lastType=t;const i=1/30,a=Ka(t,this.user.handPos(),e,n,i);this.catchPoint.copy(a[a.length-1]);for(let r=3;r<a.length;r++){const o=a[r];if(!(o.y<.4||o.y>2.2)&&(this.catchPoint.copy(o),this.partner.distanceTo(o.x,o.z)/(7.2*lt.speedScale)+.3<=r*i-.05))break}this.g.disc.throw(t,e,n),this.user.onThrow(t.id)}moveUser(t,e){const n=this.user;if(this.g.disc.holder===n){this.holdUser(t,e);return}n.charge=null,n.move(e.moveX,e.moveZ,e.sprint?lt.sprintSpeed:lt.walkSpeed,t)}holdUser(t,e){const n=this.user;n.braking&&n.brake(t),this.g.userThrowStep(t,e)}markUser(t){const e=this.user,n=this.rival,i=Math.atan2(n.pos.z-e.pos.z,n.pos.x-e.pos.x),a=Math.max(-2.6*t,Math.min(2.6*t,an(i,e.facing))),r=i+a;n.moveToward(e.pos.x+Math.cos(r)*2.3,e.pos.z+Math.sin(r)*2.3,6.5,t,.08),n.faceToward(e.pos.x,e.pos.z,20,t)}aiThrow(t,e,n){const i=os[n],a=mo(i,t.handPos(),e);t.facing=a.facing,t.charge=null,this.g.disc.throw(i,a.facing,a.power),t.onThrow(n)}giveBack(t,e){this.returnTo=t,this.returnIn=e}discStep(t,e){const n=this.g.disc,i=n.holder;i&&i!==this.user&&i.braking&&i.brake(t);const a=n.state==="flying";if(n.update(t),a&&n.state==="ground")return"ground";if(n.state!=="flying"||n.knocked)return null;const r=n.pos.y;for(const o of e)if(o!==n.thrower&&!(r<lt.catchMinY||r>o.reachTop)&&o.distanceTo(n.pos.x,n.pos.z)<lt.catchRadius)return n.giveTo(o),o.startBrake(),"caught";return null}}const Br=3,yS=2,Nl=.1,Ti=["backhand","forehand","huck","hammer","scoober","thumber","blade","push"],lf=["pullSetup","play","score","gameOver"],cf=["held","flying","ground"],Fl=10,Fp=["sprint","backhand","forehand","huck","hammer","mod","io","oi","high","low"],Mh=["jumpPressed","callPressed","runPressed","blockPressed","divePressed","switchPressed"];function hf(){return{moveX:0,moveZ:0,sprint:!1,backhand:!1,forehand:!1,huck:!1,hammer:!1,mod:!1,io:!1,oi:!1,high:!1,low:!1,jumpPressed:!1,callPressed:!1,runPressed:!1,blockPressed:!1,divePressed:!1,switchPressed:!1,resetPressed:!1,helpPressed:!1,pausePressed:!1,analog:!1,gamepadConnected:!1}}function MS(s){let t=0,e=0;return Fp.forEach((n,i)=>{s[n]&&(t|=1<<i)}),Mh.forEach((n,i)=>{s[n]&&(e|=1<<i)}),[Math.round(s.moveX*100)/100,Math.round(s.moveZ*100)/100,t,e]}function SS(s,t){if(!Array.isArray(s)||s.length<4)return;const e=c=>typeof c=="number"&&Number.isFinite(c)?c:0;let n=Math.max(-1,Math.min(1,e(s[0]))),i=Math.max(-1,Math.min(1,e(s[1])));const a=Math.hypot(n,i);a>1&&(n/=a,i/=a),t.moveX=n,t.moveZ=i;const r=e(s[2])|0,o=e(s[3])|0,l=t;Fp.forEach((c,h)=>l[c]=(r&1<<h)!==0),Mh.forEach((c,h)=>{o&1<<h&&(l[c]=!0)})}function bS(s){const t=s;for(const e of Mh)t[e]=!1}const wS=["speed","jump","catch","accuracy","distance","defense","stamina"],uf={cutStyle:["under","balanced","deep"],tempo:["slow","normal","fast"],defense:["tight","balanced","deep"],force:["none","forehand","backhand"]};function La(s){if(!s||typeof s!="object")return null;const t=s;if(!Array.isArray(t.lineup)||t.lineup.length!==7)return null;const e=[];for(const r of t.lineup){if(!r||typeof r!="object")return null;const o=r,l=o.stats??{},c={};for(const m of wS){const p=Number(l[m]);if(!Number.isFinite(p))return null;c[m]=Math.max(40,Math.min(99,Math.round(p)))}const h=Math.max(0,Math.min(99,Math.round(Number(o.number))||0)),f=o.orders??{},d=["under","deep","support"].includes(String(f.attack))?String(f.attack):"team",u=["tight","deep"].includes(String(f.defense))?String(f.defense):"team";e.push({name:String(o.name??"선수").slice(0,8),number:h,stats:c,orders:{attack:d,defense:u},nation:dS(o.nation)?o.nation:void 0})}const n=t.tactics??{},i={...ri};Object.keys(uf).forEach(r=>{uf[r].includes(String(n[r]))&&(i[r]=String(n[r]))});const a=Number(t.rp);return{name:String(t.name??"상대").trim().slice(0,12)||"상대",lineup:e,formation:t.formation==="horizontal"?"horizontal":"vertical",tactics:i,rp:Number.isFinite(a)?Math.max(0,Math.min(5e3,Math.round(a))):1e3,kit:sn(String(t.kit??"")).id}}const zr=()=>({passes:0,completed:0,blocks:0,turnovers:0,possession:0}),TS=.3,Ol=1/30,Kn=s=>s===0?1:0;class ES{constructor(t,e,n){this.teams=t,this.disc=e,this.targetScore=n,this.score=[0,0],this.attackDir=[1,-1],this.offense=0,this.phase="pullSetup",this.phaseTime=0,this.stall=0,this.isPull=!1,this.pullTeam=1,this.target=null,this.catchPoint=new A,this.winner=null,this.stats=[zr(),zr()],this.pstats=[],this.lastGoal=null,this.clock=0,this.timeLimit=0,this.lastPoint=!1,this.formation=["vertical","vertical"],this.tactics=[ri,ri],this.spirit=[en.spiritStart,en.spiritStart],this.foulCooldown=0,this.humans=[null,null],this.autoMoved=[!1,!1],this.defenseSkill=[1,1],this.humanTeams=[!0,!1],this.onEvent=()=>{},this.onThrow=()=>{},this.onContact=()=>{},this.attempted=new Set,this.players=[...t[0],...t[1]]}line(t){var n;const e=this.players.indexOf(t);return(n=this.pstats)[e]??(n[e]={goals:0,assists:0,blocks:0,completed:0})}mvp(){let t=null,e=0;for(const n of this.players){const i=this.line(n),a=i.goals*3+i.assists*3+i.blocks*2+i.completed*.2;a>e&&(e=a,t={player:n,line:i})}return t}start(){this.score=[0,0],this.spirit=[en.spiritStart,en.spiritStart],this.attackDir=[1,-1],this.winner=null,this.clock=0,this.lastPoint=!1,this.stats=[zr(),zr()],this.pstats=[],this.lastGoal=null,this.setupPull(1)}inBounds(t,e){return Math.abs(t)<=Rt.halfLength&&Math.abs(e)<=Rt.halfWidth}inAttackEndzone(t,e,n){return this.inBounds(e,n)&&e*this.attackDir[t]>Rt.goalLineX}isHuman(t){return this.humans[t.team]===t}nearest(t,e,n){let i=this.teams[t][0],a=1/0;for(const r of this.teams[t]){const o=r.distanceTo(e,n);o<a&&(a=o,i=r)}return i}get stallCount(){return this.phase==="play"&&this.disc.state==="held"?Math.floor(this.stall):0}setupPull(t){this.phase="pullSetup",this.phaseTime=0,this.pullTeam=t,this.offense=Kn(t),this.stall=0,this.isPull=!1;for(const n of[0,1]){const i=this.attackDir[n];this.teams[n].forEach((a,r)=>{a.teleport(-i*(Rt.goalLineX+1),(r-3)*5,i>0?0:Math.PI),a.stamina=Math.min(100,a.stamina+ti.recoverOnPull)})}const e=this.teams[t][3];this.disc.giveTo(e),this.target=null}autoPull(){const t=this.disc.holder;if(!t)return;const e=this.attackDir[this.pullTeam],n=new A(e*(16+Math.random()*10),0,(Math.random()-.5)*18),i=$a(Ip.backhand,t.throwMul),a=mo(i,t.handPos(),n);t.facing=a.facing,this.throwDisc(i,t.facing,a.power)}throwDisc(t,e,n,i){const a=this.disc.holder;if(!a)return;e+=(Math.random()*2-1)*a.throwError*t.errorMul;const r=Ka(t,a.handPos(),e,n,Ol);this.disc.throw(t,e,n),a.onThrow(t.id),this.onThrow(a,t.id),this.attempted.clear(),this.stall=0,this.phase==="play"&&this.stats[a.team].passes++,this.phase==="pullSetup"&&(this.phase="play",this.phaseTime=0,this.isPull=!0);let o=r.length-1;for(let u=1;u<r.length;u++)if(r[u].y<r[u-1].y&&r[u].y<=1.4){o=u;break}const l=r[o];let c=i??null;if(!c){const u=this.isPull?this.teams[this.offense]:this.teams[a.team];let m=1/0;for(const p of u){if(p===a)continue;const v=Math.hypot(p.pos.x+p.vel.x*.5-l.x,p.pos.z+p.vel.z*.5-l.z);v<m&&(m=v,c=p)}}if(this.target=c,!c)return;let h=l,f=o,d=!1;for(let u=3;u<r.length;u++){const m=r[u];if(!(m.y<.4||m.y>2.2)&&(h=m,f=u,c.distanceTo(m.x,m.z)/(7.3*lt.speedScale)+TS<=u*Ol-.05)){d=!0;break}}!d&&h.y<.4&&(h=l,f=o),this.catchPoint.copy(h),this.disc.spot.copy(h),this.disc.spotTime=f*Ol}update(t){this.phaseTime+=t;const e=this.disc;if(this.phase==="pullSetup"){e.update(t);const a=this.humanTeams[this.pullTeam]?en.userPullTimeout:2;this.phaseTime>a&&this.autoPull();return}if(this.phase==="play"&&!this.isPull&&(this.stats[this.offense].possession+=t),this.phase==="play"&&this.timeLimit>0&&!this.lastPoint&&(this.clock+=t,this.clock>=this.timeLimit&&(this.clock=this.timeLimit,this.lastPoint=!0,this.onEvent(this.score[0]===this.score[1]?"시간 종료 — 다음 득점이 승부를 가릅니다":"시간 종료 — 마지막 포인트!",null,!1))),this.phase==="score"){e.update(t),this.phaseTime>en.scorePause&&this.afterScore();return}if(this.phase!=="play")return;const n=e.holder;n!=null&&n.braking&&n.brake(t),this.checkFouls(t),this.collideBodies();const i=e.state==="flying";if(e.update(t),i&&e.state==="ground")this.onLanded();else if(e.state==="flying")e.knocked||this.checkAttempts();else if(e.state==="held"&&n)!n.braking&&this.inAttackEndzone(n.team,n.pos.x,n.pos.z)&&(n.pos.x=this.attackDir[n.team]*Rt.goalLineX),this.updateStall(n,t);else if(e.state==="ground"&&e.stateTime>.4){for(const a of this.teams[this.offense])if(a.distanceTo(e.pos.x,e.pos.z)<lt.pickupRadius){e.giveTo(a),a.startBrake(),this.target=a,this.stall=0;break}}}collideBodies(){const t=this.players,e=lt.bodyRadius*2,n=this.disc.holder;for(let i=0;i<t.length;i++)for(let a=i+1;a<t.length;a++){const r=t[i],o=t[a];let l=o.pos.x-r.pos.x,c=o.pos.z-r.pos.z;const h=l*l+c*c;if(h>=e*e||Math.abs(r.jumpY-o.jumpY)>.6)continue;const f=Math.sqrt(h);f<1e-4?(l=1,c=0):(l/=f,c/=f);const d=r===n&&!r.braking,u=o===n&&!o.braking,m=d?0:u?1:.5,p=1-m,v=e-f,g=(o.vel.x-r.vel.x)*l+(o.vel.z-r.vel.z)*c,M=g<0?-g:0;r.bump(-l,-c,v*m,M*m),o.bump(l,c,v*p,M*p)}}updateStall(t,e){this.teams[Kn(t.team)].some(i=>i.distanceTo(t.pos.x,t.pos.z)<en.markDistance)&&(this.stall+=e),this.stall>=en.stallLimit&&this.turnover("스톨 아웃!",t.pos.x,t.pos.z)}checkFouls(t){this.foulCooldown-=t;const e=this.humans[Kn(this.offense)];if(!e||this.foulCooldown>0||this.autoMoved[e.team])return;const n=this.disc,i=n.holder,a=(r,o,l)=>{const c=r.pos.x-e.pos.x,h=r.pos.z-e.pos.z,f=Math.hypot(c,h),d=e.speed;return f>l||d<o?!1:(e.vel.x*c+e.vel.z*h)/(d*Math.max(f,.01))>.6};if(i&&i.team!==e.team&&a(i,2,.8))this.stall=0,this.callFoul(e,i,"파울! 접촉 — 스톨 카운트 초기화");else if(n.state==="flying"&&!this.isPull&&!n.knocked&&this.target&&this.target.team!==e.team&&a(this.target,4.5,.6)){const r=this.target;this.callFoul(e,r,"리시빙 파울! — 패스 성공으로 인정"),n.giveTo(r),r.stop(),this.stall=0}}callFoul(t,e,n){this.spirit[t.team]=Math.max(0,this.spirit[t.team]-1),this.foulCooldown=3;const i=t.pos.x-e.pos.x,a=t.pos.z-e.pos.z,r=Math.max(Math.hypot(i,a),.01);t.pos.x=e.pos.x+i/r*1.6,t.pos.z=e.pos.z+a/r*1.6,t.stop(),this.onEvent(n,e.team,!1)}checkAttempts(){const t=this.disc,e=t.pos.y;if(e<lt.catchMinY)return;const n=t.thrower;if(!n)return;const i=[];for(const a of this.players){if(a===n||this.attempted.has(a))continue;const r=this.isPull?a.team===this.offense:a.team===n.team;if(this.isPull&&!r)continue;const o=!r&&(a.blockTime>0||a.diving);if(a.down)continue;const l=r?a.diving?lt.layoutReach:this.isHuman(a)?lt.catchRadiusUser:lt.catchRadius:a.diving?jt.diveReach:a.blockTime>0?jt.blockReach:this.isHuman(a)?1.1:.9,c=a.distanceTo(t.pos.x,t.pos.z);if((r||!this.isHuman(a))&&c<(this.isHuman(a)?2.3:1.8)&&e>lt.standReach-.1&&e<lt.standReach+a.jumpHeight&&t.vel.y<2&&a.jump(),!(e>a.reachTop||e<a.jumpY+.1)&&!(!r&&!o&&t.stateTime<.4&&(e<.7||e>1.75))&&!(a.diving&&e>1.7)){if(r&&!this.isPull&&!a.diving&&!a.airborne&&c>=l&&e<1.25&&t.vel.y<-.5){const h=(e-lt.catchMinY)/-t.vel.y;if(h<lt.layoutTime&&h>.2){let f=!1,d=0,u=0,m=!1;for(let p=.05;p<h*.95;p+=.05){const v=t.pos.x+t.vel.x*p,g=t.pos.z+t.vel.z*p;if(Math.hypot(v-a.pos.x-a.vel.x*p,g-a.pos.z-a.vel.z*p)<l){f=!0;break}if(m||p<.2)continue;const M=v-a.pos.x,y=g-a.pos.z,_=Math.hypot(M,y),L=Math.max((a.vel.x*M+a.vel.z*y)/Math.max(_,.1),0),E=dt(L+jt.divePush,jt.diveMinSpeed,jt.diveMaxSpeed)*p+lt.layoutReach*.85;_<E&&_>lt.layoutReach*.5&&(m=!0,d=M,u=y)}!f&&m&&a.dive(d,u)}}if(!(r&&a.diving&&c>=l-(lt.layoutReach-lt.catchRadius)*(1-dt(a.diveElapsed/.2,0,1)))&&!(c>=l)){if(c>lt.grabRadius){const h=t.vel.x-a.vel.x,f=t.vel.z-a.vel.z;if(h*(a.pos.x-t.pos.x)+f*(a.pos.z-t.pos.z)>0){const u=(c-lt.grabRadius)/Math.max(Math.hypot(h,f),.5),m=e+t.vel.y*u;if(m>Math.max(lt.catchMinY,a.jumpY+.15)&&m<a.reachTop){a.faceToward(t.pos.x,t.pos.z,25,to);continue}}}i.push({p:a,d:c})}}}i.sort((a,r)=>a.d-r.d);for(const{p:a,d:r}of i){if(this.attempted.add(a),this.isPull?!0:a.team===n.team){const p=this.teams[Kn(a.team)].some(y=>y.distanceTo(a.pos.x,a.pos.z)<1.6),v=(a.info.stats.catch-70)*.004,g=this.isHuman(a),M=this.isPull||g&&!p?1:dt((p?g?.94:.88:.98)+v,.5,.995);Math.random()<M?this.caught(a):(this.onContact("drop",a,t.pos.x,t.pos.y,t.pos.z),t.knockDown(),this.onEvent("드롭!",Kn(a.team),!1));return}const l=this.isHuman(a),c=Math.random()-(a.info.stats.defense-70)*.006,h=a.blockTime>0||a.diving,f=!h&&!l&&t.stateTime<.4,d=!f&&r<jt.bodyRadius,u=h?.35:f?jt.markIntercept:d?jt.bodyIntercept:jt.standIntercept,m=h?.95:f?jt.markTouch:d?jt.bodyTouch:l?.42:jt.standTouch;if(c<u){this.caught(a);return}if(c<m){this.onContact("block",a,t.pos.x,t.pos.y,t.pos.z),t.knockDown(),this.stats[a.team].blocks++,this.line(a).blocks++,this.onEvent("블록!",a.team,!1);return}}}caught(t){const e=this.disc,n=e.thrower,i=this.isPull;if(this.onContact("catch",t,e.pos.x,e.pos.y,e.pos.z),!this.inBounds(t.pos.x,t.pos.z)){n&&(this.offense=i?Kn(n.team):n.team),i?(this.isPull=!1,this.placeForOffense(t.pos.x,t.pos.z)):this.turnover("아웃! 턴오버",t.pos.x,t.pos.z);return}e.giveTo(t),t.startBrake(),this.target=t,this.stall=0,this.isPull=!1;const a=!i&&n!==null&&t.team===n.team;a&&n&&(this.stats[t.team].completed++,this.line(n).completed++),!i&&t.team!==this.offense&&(this.stats[t.team].blocks++,this.line(t).blocks++,this.stats[Kn(t.team)].turnovers++,this.offense=t.team,this.onEvent("인터셉트!",t.team,!1)),this.inAttackEndzone(t.team,t.pos.x,t.pos.z)&&(this.line(t).goals++,a&&n&&n!==t&&this.line(n).assists++,this.lastGoal={scorer:t,assist:a&&n&&n!==t?n:null,goals:this.line(t).goals},this.scored(t.team,t))}onLanded(){const t=this.disc,{x:e,z:n}=t.pos,i=!this.inBounds(e,n);if(this.isPull){if(this.isPull=!1,i){const r=-this.attackDir[this.offense]*(Rt.goalLineX-18);this.placeForOffense(r,0),this.onEvent("풀 아웃 — 브릭 마크에서 시작",null,!1)}else this.placeForOffense(e,n);return}t.thrower&&(this.offense=t.thrower.team);const a=t.knocked?null:i?"아웃! 턴오버":"턴오버";this.turnover(a,e,n)}placeForOffense(t,e){const n=Rt.goalLineX;this.disc.place(dt(t,-n,n),dt(e,-18.5+.5,Rt.halfWidth-.5)),this.target=this.nearest(this.offense,this.disc.pos.x,this.disc.pos.z),this.catchPoint.copy(this.disc.pos),this.stall=0}turnover(t,e,n){const i=this.disc.holder;i&&(i.braking=!1,i.stop()),this.stats[this.offense].turnovers++,this.offense=Kn(this.offense),this.placeForOffense(e,n),t&&this.onEvent(t,this.offense,!1)}scored(t,e){this.score[t]++,this.phase="score",this.phaseTime=0,this.pullTeam=t,this.onEvent(`득점! ${e.info.name}`,t,!0)}laneBlocked(t,e,n,i,a){const r=i-e,o=a-n,l=r*r+o*o;if(l<1)return!1;for(const c of this.teams[Kn(t)]){if(c.down||c.distanceTo(e,n)<3.2)continue;const h=c.pos.x+c.vel.x*.3,f=c.pos.z+c.vel.z*.3,d=((h-e)*r+(f-n)*o)/l;if(!(d<.12||d>.93)&&Math.hypot(e+r*d-h,n+o*d-f)<jt.laneWidth)return!0}return!1}get endsAfterScore(){return Math.max(this.score[0],this.score[1])>=this.targetScore||this.lastPoint&&this.score[0]!==this.score[1]}afterScore(){const t=this.score[0]>=this.score[1]?0:1;if(this.endsAfterScore){this.phase="gameOver",this.winner=t;return}this.attackDir=[this.attackDir[1],this.attackDir[0]],this.setupPull(this.pullTeam)}}const Vs=s=>s.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),df=s=>"#"+s.toString(16).padStart(6,"0"),AS=s=>Math.round(s.reduce((t,e)=>t+ye(e.stats),0)/Math.max(1,s.length)),ff=232,pf=98;class RS{constructor(){this.scoreBlue=this.el("hud-score-blue"),this.scoreOrange=this.el("hud-score-orange"),this.scoreInfo=this.el("hud-score-info"),this.powerHint=this.el("hud-power-hint"),this.clock=this.el("hud-clock"),this.lastClock="",this.teamBlue=this.el("hud-team-blue"),this.teamOrange=this.el("hud-team-orange"),this.fps=this.el("hud-fps"),this.gamepad=this.el("hud-gamepad"),this.status=this.el("hud-status"),this.stall=this.el("hud-stall"),this.stallNum=this.el("hud-stall-num"),this.banner=this.el("hud-banner"),this.power=this.el("hud-power"),this.powerLabel=this.el("hud-power-label"),this.powerFill=this.el("hud-power-fill"),this.rootEl=this.el("hud"),this.tutTitle=this.el("hud-tut-title"),this.tutText=this.el("hud-tut-text"),this.tutProgress=this.el("hud-tut-progress"),this.lastTut="",this.help=this.el("hud-help"),this.replayBadge=this.el("hud-replay"),this.tagMe=this.el("hud-tag-me"),this.tagMeName=this.tagMe.querySelector(".name"),this.tagMeFill=this.tagMe.querySelector(".fill"),this.tagHolder=this.el("hud-tag-holder"),this.tagHolderName=this.tagHolder.querySelector(".name"),this.cardOvr=this.el("hud-card-ovr"),this.cardName=this.el("hud-card-name"),this.cardRole=this.el("hud-card-role"),this.cardStamina=this.el("hud-card-stamina"),this.cardStats=this.el("hud-card-stats"),this.radar=this.el("hud-radar"),this.radarCtx=this.radar.getContext("2d"),this.tagMeInfo=null,this.tagHolderInfo=null,this.cardInfo=null,this.lastStatus="",this.lastScore="",this.lastStall=-1,this.bannerTime=0,this.intro=this.el("hud-intro"),this.goal=this.el("hud-goal")}el(t){const e=document.getElementById(t);if(!e)throw new Error(`HUD 요소 없음: ${t}`);return e}setMode(t){this.rootEl.className=`mode-${t}`,this.banner.hidden=!0,this.setStatus(""),this.setStall(0,!1),this.setPower("",null)}setTutorial(t,e,n){const i=t+e+n;i!==this.lastTut&&(this.lastTut=i,this.tutTitle.textContent=t,this.tutText.textContent=e,this.tutProgress.textContent=n)}setScale(t){this.rootEl.style.setProperty("--hud-scale",String(t))}setIntro(t){if(this.intro.hidden=t===null,this.rootEl.classList.toggle("intro",t!==null),!t){this.intro.innerHTML="";return}const e=n=>{var i,a;return`
      <div class="in-team" style="--a:${df(((i=t.kits)==null?void 0:i[n].jersey)??(n?16747050:3111935))};--b:${df(((a=t.kits)==null?void 0:a[n].second)??1054239)}">
        <i></i><b>${Vs(t.names[n])}</b><span>팀 종합 ${AS(t.lineups[n])}</span>
      </div>`};this.intro.innerHTML=`
      <div class="in-match"><small>${Vs(t.title)}</small><div>${e(0)}<em>VS</em>${e(1)}</div></div>
      <div class="in-lineup"><h3>${Vs(t.names[0])} <small>선발 7명</small></h3><ol>${t.lineups[0].map((n,i)=>`<li><b>${n.number}</b>${Vs(n.name)}<small>${i<3?"핸들러":"커터"} ${ye(n.stats)}</small></li>`).join("")}</ol></div>
      <p>S 또는 Space로 건너뛰기</p>`}introStep(t){this.intro.className=`step${t}`}setGoal(t){this.goal.hidden=t===null,t&&(this.goal.className=t.team===0?"blue":"orange",this.goal.innerHTML=`
      <b class="g-num">${t.scorer.number}</b>
      <div><small>득점${t.goals>1?` · 이번 경기 ${t.goals}번째`:""}</small><strong>${Vs(t.scorer.name)}</strong>${t.assist?`<span>도움 ${t.assist.number} ${Vs(t.assist.name)}</span>`:""}</div>`)}setTeams(t,e,n){var i,a;this.teamBlue.textContent=t,this.teamOrange.textContent=e,(i=this.teamBlue.parentElement)==null||i.classList.toggle("me",n===0),(a=this.teamOrange.parentElement)==null||a.classList.toggle("me",n===1)}setScore(t,e,n,i,a){const r=`${t}:${e}:${n}:${i}:${a}`;if(r===this.lastScore)return;this.lastScore=r,this.scoreBlue.textContent=String(t),this.scoreOrange.textContent=String(e);const o=Math.max(t,e)===n-1;this.scoreInfo.classList.toggle("mp",o),this.scoreInfo.textContent=`${o?"매치 포인트 · ":""}${n}점 선취 · 공격 ${i===0?"▲":i>0?"▶":"◀"} · 스피릿 ${a}`}setClock(t,e){let n="";if(t!==null){const a=Math.floor(t);n=String(Math.floor(a/60)).padStart(2,"0")+":"+String(a%60).padStart(2,"0")}const i=n+(e?"!":"");i!==this.lastClock&&(this.lastClock=i,this.clock.hidden=t===null,this.clock.textContent=e?"마지막 포인트":n,this.clock.classList.toggle("last",e))}setStall(t,e){const n=t*2+(e?1:0);n!==this.lastStall&&(this.lastStall=n,this.stall.hidden=t<=0,this.stallNum.textContent=String(t),this.stall.classList.toggle("danger",e&&t>=7))}setReplay(t){this.replayBadge.hidden=!t}showBanner(t,e){this.banner.textContent=t,this.banner.className=e,this.banner.hidden=!1,this.bannerTime=e==="small"?1.2:2}tick(t){this.bannerTime<=0||(this.bannerTime-=t,this.bannerTime<=0&&(this.banner.hidden=!0))}setHelp(t){this.help.hidden=!t}toggleHelp(){return this.help.hidden=!this.help.hidden,!this.help.hidden}staminaColor(t){return t>50?"#4fd27a":t>25?"#ffd166":"#ff5a3c"}setMyTag(t,e,n,i){this.tagMe.hidden=!1,this.tagMe.style.transform=`translate(${Math.round(t)}px, ${Math.round(e)}px) translate(-50%, -100%)`,this.tagMeInfo!==n&&(this.tagMeInfo=n,this.tagMeName.textContent=`${n.number} ${n.name}`),this.tagMeFill.style.width=`${Math.round(i)}%`,this.tagMeFill.style.background=this.staminaColor(i)}setHolderTag(t,e,n,i){this.tagHolder.hidden=n===null,n&&(this.tagHolder.style.transform=`translate(${Math.round(t)}px, ${Math.round(e)}px) translate(-50%, -100%)`,this.tagHolderInfo!==n&&(this.tagHolderInfo=n,this.tagHolderName.textContent=`${n.number} ${n.name}`,this.tagHolder.classList.toggle("enemy",!i)))}setCard(t,e,n){if(this.cardInfo!==t){this.cardInfo=t;const i=t.stats;this.cardOvr.textContent=String(ye(i)),this.cardName.textContent=`${t.number} ${t.name}`,this.cardRole.textContent=e==="handler"?"핸들러":"커터",this.cardStats.textContent=`스피드 ${i.speed} · 점프 ${i.jump} · 캐치 ${i.catch}
정확도 ${i.accuracy} · 거리 ${i.distance} · 수비 ${i.defense}`}this.cardStamina.style.width=`${Math.round(n)}%`,this.cardStamina.style.background=this.staminaColor(n)}drawRadar(t,e,n=0){var p;const i=this.radarCtx;if(!i)return;const a=n===0?ff:pf,r=n===0?pf:ff;(this.radar.width!==a||this.radar.height!==r)&&(this.radar.width=a,this.radar.height=r),(p=this.radar.parentElement)==null||p.classList.toggle("radar-tall",n!==0);const o=this.radar.width,l=this.radar.height,c=6,h=((n===0?o:l)-c*2)/Rt.length,f=((n===0?l:o)-c*2)/Rt.width,d=(v,g)=>n===0?c+(v+Rt.halfLength)*h:c+(g*n+Rt.halfWidth)*f,u=(v,g)=>n===0?c+(g+Rt.halfWidth)*f:c+(Rt.halfLength-v*n)*h,m=(v,g)=>{const M=d(v,-18.5),y=d(g,Rt.halfWidth),_=u(v,-18.5),L=u(g,Rt.halfWidth);return[Math.min(M,y),Math.min(_,L),Math.abs(y-M),Math.abs(L-_)]};i.clearRect(0,0,o,l),i.fillStyle="rgba(10, 22, 34, 0.72)",i.fillRect(0,0,o,l),i.fillStyle="rgba(63, 147, 71, 0.85)",i.fillRect(...m(-50,Rt.halfLength)),i.fillStyle="rgba(255, 255, 255, 0.14)",i.fillRect(...m(-50,-32)),i.fillRect(...m(Rt.goalLineX,Rt.halfLength)),i.strokeStyle="rgba(255, 255, 255, 0.7)",i.lineWidth=1,i.strokeRect(...m(-50,Rt.halfLength));for(const v of t.players)i.fillStyle=v.team===0?"#5aa0ff":"#ff9a45",i.beginPath(),i.arc(d(v.pos.x,v.pos.z),u(v.pos.x,v.pos.z),3,0,Math.PI*2),i.fill();i.strokeStyle="#ffe14a",i.lineWidth=2,i.beginPath(),i.arc(d(e.pos.x,e.pos.z),u(e.pos.x,e.pos.z),5,0,Math.PI*2),i.stroke(),i.fillStyle="#ffffff",i.beginPath(),i.arc(d(t.disc.pos.x,t.disc.pos.z),u(t.disc.pos.x,t.disc.pos.z),2.2,0,Math.PI*2),i.fill()}setFps(t,e=null){this.fps.textContent=e===null?`${Math.round(t)} FPS`:`${Math.round(t)} FPS · 지연 ${Math.round(e)}ms`}setGamepad(t){this.gamepad.hidden=!t}setStatus(t){t!==this.lastStatus&&(this.lastStatus=t,this.status.textContent=t)}setPower(t,e,n=""){this.power.hidden=e===null,e!==null&&(this.powerLabel.textContent=t,this.powerHint.textContent=n,this.powerFill.style.width=`${Math.round(e*100)}%`)}}const un=class un{constructor(){this.camera=new qe(38,16/9,1,700),this.focusX=0,this.focusZ=0,this.fov=38,this.look=new A,this.dir=0,this.rush=0,this.shake=0,this.shakeT=0,this.apply()}kick(t){this.shake=Math.max(this.shake,dt(t,0,1)*.35)}get x(){return this.focusX}update(t,e,n,i=0,a=!1,r=0,o=0){if(this.rush+=(dt(o,0,1)-this.rush)*(a?1:1-Math.exp(-(o>this.rush?2.6:1.6)*n)),this.shake*=Math.exp(-7*n),this.shakeT+=n*38,r!==this.dir&&(this.dir=r,a=!0),r!==0){this.updateBehind(t,e,n,i,a);return}const l=dt(t,-40,40),c=dt(e,-18,18),h=a?1:1-Math.exp(-4.5*n);this.focusX+=(l-this.focusX)*h,this.focusZ+=(c-this.focusZ)*h;const f=dt(38+(i-12)*.22,38,47)+3*this.rush;this.fov+=(f-this.fov)*(a?1:1-Math.exp(-2*n)),this.apply()}updateBehind(t,e,n,i,a){const r=this.dir,o=a?1:1-Math.exp(-4.5*n);this.focusX+=(dt(t,-50,50)-this.focusX)*o,this.focusZ+=(dt(e,-18,18)-this.focusZ)*o;const l=this.rush,c=dt(46+(i-12)*.2,46,54)+6*l;this.fov+=(c-this.fov)*(a?1:1-Math.exp(-2*n)),this.setFov(this.fov),this.camera.position.set(this.focusX-r*(un.BEHIND_BACK-6*l)+Math.sin(this.shakeT*1.3)*this.shake*.5,un.BEHIND_HEIGHT-1.6*l+Math.sin(this.shakeT)*this.shake,this.focusZ*.55+Math.cos(this.shakeT*.9)*this.shake),this.camera.lookAt(this.focusX+r*un.BEHIND_AHEAD,0,this.focusZ*.8)}apply(){this.setFov(this.fov);const t=this.rush;this.camera.position.set(this.focusX+Math.cos(this.shakeT*.9)*this.shake*1.6,un.HEIGHT-3*t+Math.sin(this.shakeT)*this.shake*1.6,un.DISTANCE-7*t+this.focusZ*.25),this.camera.lookAt(this.focusX,1,this.focusZ*.35)}setFov(t){Math.abs(this.camera.fov-t)<.01||(this.camera.fov=t,this.camera.updateProjectionMatrix())}updateIntro(t,e,n,i){const a=e*e*(3-2*e);if(t==="stadium"){const r=-.5+a*1.5;this.setFov(50),this.camera.position.set(Math.sin(r)*46,15-7*a,Math.cos(r)*22),this.camera.lookAt(-Math.sin(r)*18,3+2*a,-Math.cos(r)*12)}else{const r=(2.4-4.8*e)*i;this.setFov(40),this.camera.position.set(n+i*6.6,1.5,r),this.camera.lookAt(n,.75,r*.45)}this.focusX=n}updateReplay(t,e,n,i,a){const r=e>=0?1:-1;this.setFov(34),this.camera.position.set(r*47,7.5,dt(n*.4+15,11,19));const o=a?1:1-Math.exp(-8*i);this.look.x+=(t.x-this.look.x)*o,this.look.y+=(Math.max(t.y,1)-this.look.y)*o,this.look.z+=(t.z-this.look.z)*o,this.camera.lookAt(this.look),this.focusX=dt(e,-40,40)}};un.HEIGHT=30,un.DISTANCE=50,un.BEHIND_BACK=27,un.BEHIND_HEIGHT=12.5,un.BEHIND_AHEAD=13;let $c=un;const Pe=20;function Sh(s){let t=s;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Op(s,t,e,n,i){for(let a=0;a<n;a++){const r=i()*t,o=i()*e,l=2+i()*5,c=i()<.5;s.strokeStyle=c?`rgba(190, 235, 130, ${.05+i()*.1})`:`rgba(8, 40, 14, ${.05+i()*.12})`,s.lineWidth=1,s.beginPath(),s.moveTo(r,o),s.lineTo(r+(i()-.5)*2,o-l),s.stroke()}}function CS(){const s=document.createElement("canvas");s.width=Rt.length*Pe,s.height=Rt.width*Pe;const t=s.getContext("2d");if(!t)return null;const e=s.width,n=s.height,i=Sh(7),a=20,r=e/a;for(let u=0;u<a;u++)t.fillStyle=u%2===0?"#3d9447":"#34843e",t.fillRect(u*r,0,r+1,n);const o=6,l=n/o;for(let u=0;u<o;u+=2)t.fillStyle="rgba(255, 255, 255, 0.045)",t.fillRect(0,u*l,e,l);const c=Rt.endzone*Pe,h=[[0,"rgba(47, 123, 255, 0.3)","HOME"],[e-c,"rgba(255, 138, 42, 0.3)","AWAY"]];for(const[u,m,p]of h)t.fillStyle=m,t.fillRect(u,0,c,n),t.save(),t.translate(u+c/2,n/2),t.rotate(u===0?-Math.PI/2:Math.PI/2),t.font=`900 italic ${Math.round(c*.52)}px 'Arial Black', Arial, sans-serif`,t.textAlign="center",t.textBaseline="middle",t.fillStyle="rgba(255, 255, 255, 0.2)",t.fillText(p,0,0),t.restore();t.strokeStyle="rgba(255, 255, 255, 0.16)",t.lineWidth=6,t.beginPath(),t.ellipse(e/2,n/2,6*Pe,6*Pe,0,0,Math.PI*2),t.stroke(),t.beginPath(),t.ellipse(e/2,n/2,3.2*Pe,3.2*Pe,0,0,Math.PI*2),t.stroke();const f=(u,m,p,v,g)=>{const M=t.createRadialGradient(u,m,0,u,m,Math.max(p,v));M.addColorStop(0,`rgba(150, 150, 80, ${g})`),M.addColorStop(1,"rgba(150, 150, 80, 0)"),t.save(),t.translate(u,m),t.scale(p/Math.max(p,v),v/Math.max(p,v)),t.translate(-u,-m),t.fillStyle=M,t.fillRect(u-p*2,m-v*2,p*4,v*4),t.restore()};f(e/2,n/2,22*Pe,5*Pe,.16),f(c+3*Pe,n/2,5*Pe,9*Pe,.14),f(e-c-3*Pe,n/2,5*Pe,9*Pe,.14);for(let u=0;u<26;u++)f(i()*e,i()*n,(1+i()*3)*Pe,(1+i()*2)*Pe,.05+i()*.06);for(let u=0;u<40;u++){const m=i()*e,p=i()*n,v=(2+i()*6)*Pe,g=t.createRadialGradient(m,p,0,m,p,v);g.addColorStop(0,"rgba(10, 60, 22, 0.13)"),g.addColorStop(1,"rgba(10, 60, 22, 0)"),t.fillStyle=g,t.fillRect(m-v,p-v,v*2,v*2)}Op(t,e,n,6e4,i);const d=new ci(s);return d.colorSpace=ke,d.anisotropy=8,d}function PS(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d");if(!e)return null;e.fillStyle="rgb(128, 128, 128)",e.fillRect(0,0,256,256);const n=Sh(77);e.lineCap="round";for(let a=0;a<5200;a++){const r=n()*256,o=n()*256,l=3+n()*7,c=(n()-.5)*3.5,h=n();e.strokeStyle=h<.45?`rgba(175, 205, 120, ${.25+n()*.3})`:h<.93?`rgba(70, 88, 62, ${.25+n()*.35})`:`rgba(190, 175, 110, ${.3+n()*.2})`,e.lineWidth=.7+n()*.9;for(const f of[-256,0,256])for(const d of[-256,0,256])e.beginPath(),e.moveTo(r+f,o+d),e.lineTo(r+f+c,o+d-l),e.stroke()}const i=new ci(t);return i.wrapS=i.wrapT=ls,i.anisotropy=8,i}function LS(s,t,e){const n=PS();!n||!s.map||(s.onBeforeCompile=i=>{i.uniforms.uBlades={value:n},i.uniforms.uBladeRep={value:new kt(t,e)},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uBlades;
uniform vec2 uBladeRep;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb *= texture2D(uBlades, vMapUv * uBladeRep).rgb * 2.0;`)},s.customProgramCacheKey=()=>"grass-blades")}function IS(){const s=document.createElement("canvas");s.width=s.height=256;const t=s.getContext("2d");if(!t)return null;t.fillStyle="#2a6a32",t.fillRect(0,0,256,256);const e=Sh(21);for(let i=0;i<14;i++){const a=e()*256,r=e()*256,o=20+e()*50,l=t.createRadialGradient(a,r,0,a,r,o);l.addColorStop(0,e()<.5?"rgba(70, 130, 60, 0.25)":"rgba(12, 50, 20, 0.25)"),l.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=l,t.fillRect(0,0,256,256)}Op(t,256,256,2600,e);const n=new ci(s);return n.colorSpace=ke,n.wrapS=n.wrapT=ls,n.repeat.set(15,9),n.anisotropy=4,n}function DS(){const s=new ae,t=(a,r,o,l,c=null)=>{const h=new Me(c?{map:c}:{color:o});c&&LS(h,a/1.6/Math.max(c.repeat.x,1),r/1.6/Math.max(c.repeat.y,1));const f=new Ot(new ca(a,r),h);return f.rotation.x=-Math.PI/2,f.position.y=l,f.receiveShadow=!0,f};s.add(t(180,110,2911027,-.03,IS())),s.add(t(Rt.length+6,Rt.width+6,3111481,-.015)),s.add(t(Rt.length,Rt.width,3836996,0,CS()));const e=new Ue({color:16054258}),n=.22,i=(a,r,o,l)=>{const c=new Ot(new ca(a,r),e);c.rotation.x=-Math.PI/2,c.position.set(o,.02,l),s.add(c)};i(Rt.length+n,n,0,-18.5),i(Rt.length+n,n,0,Rt.halfWidth),i(n,Rt.width,-50,0),i(n,Rt.width,Rt.halfLength,0),i(n,Rt.width,-32,0),i(n,Rt.width,Rt.goalLineX,0);for(const a of[-1,1]){const r=a*(Rt.goalLineX-18);i(1,n,r,0),i(n,1,r,0)}return s}const Ri=new A(-18,40,22);function kS(){const e=document.createElement("canvas");e.width=1024,e.height=512;const n=e.getContext("2d");if(!n)return e;const i=n.createLinearGradient(0,0,0,512/2);i.addColorStop(0,"#2a6fc4"),i.addColorStop(.5,"#4f97dc"),i.addColorStop(.85,"#8fc3ec"),i.addColorStop(1,"#c2def3"),n.fillStyle=i,n.fillRect(0,0,1024,512/2);const a=n.createLinearGradient(0,512/2,0,512);a.addColorStop(0,"#4c7a44"),a.addColorStop(.2,"#3f6f3a"),a.addColorStop(1,"#335f30"),n.fillStyle=a,n.fillRect(0,512/2,1024,512/2);const r=Math.atan2(Ri.z,Ri.x),o=Math.atan2(Ri.y,Math.hypot(Ri.x,Ri.z)),l=(r/(Math.PI*2)+.5)*1024,c=(.5-o/Math.PI)*512;for(const d of[-1024,0,1024]){const u=n.createRadialGradient(l+d,c,0,l+d,c,46);u.addColorStop(0,"rgba(255,250,225,0.95)"),u.addColorStop(.12,"rgba(255,246,215,0.5)"),u.addColorStop(1,"rgba(255,244,210,0)"),n.fillStyle=u,n.fillRect(0,0,1024,512/2)}let h=7;const f=()=>(h=h*16807%2147483647,h/2147483647);for(let d=0;d<13;d++){const u=f()*1024,m=512*(.31+f()*.14),p=18+f()*30,v=6+Math.floor(f()*6);for(let g=0;g<v;g++){const M=u+(f()-.5)*p*3.4,y=m+(f()-.5)*p*.5,_=p*(.5+f()*.6);for(const L of[-1024,0,1024]){const E=n.createRadialGradient(M+L,y,0,M+L,y,_);E.addColorStop(0,"rgba(255,255,255,0.42)"),E.addColorStop(.6,"rgba(250,252,255,0.16)"),E.addColorStop(1,"rgba(250,252,255,0)"),n.fillStyle=E,n.save(),n.translate(M+L,y),n.scale(1,.55),n.translate(-(M+L),-y),n.fillRect(M+L-_,y-_,_*2,_*2),n.restore()}}}n.fillStyle="#5f8a6e",n.beginPath(),n.moveTo(0,512/2+2);for(let d=0;d<=1024;d+=4){const u=d/1024*Math.PI*2,m=7+Math.sin(u*9)*2.2+Math.sin(u*23+1)*1.6+Math.sin(u*57+2)*1.1;n.lineTo(d,512/2-m)}return n.lineTo(1024,512/2+2),n.fill(),e}class US{constructor(t){this.scene=t,this.env=null,this.skyTex=new ci(kS()),this.skyTex.colorSpace=ke,this.skyTex.mapping=ao,this.skyTex.wrapS=ls;const e=new Ni(520,48,24),n=e.attributes.uv;for(let a=0;a<n.count;a++)n.setX(a,1-n.getX(a));this.dome=new Ot(e,new Ue({map:this.skyTex,side:Ye,fog:!1,depthWrite:!1,toneMapped:!1})),this.dome.renderOrder=-10,this.dome.frustumCulled=!1,t.add(this.dome),t.background=new xt(9422058),t.fog=new fh(13625079,110,330),this.hemi=new xp(14479359,3828538,1.25),t.add(this.hemi),this.sun=new Nc(16773590,2),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.03,this.sun.shadow.mapSize.set(2048,2048);const i=this.sun.shadow.camera;i.left=-35,i.right=35,i.top=30,i.bottom=-30,i.near=1,i.far=120,t.add(this.sun,this.sun.target)}setShadows(t,e=!1){var i;this.sun.castShadow=t;const n=e?4096:2048;this.sun.shadow.mapSize.x!==n&&(this.sun.shadow.mapSize.set(n,n),(i=this.sun.shadow.map)==null||i.dispose(),this.sun.shadow.map=null)}setEnvironment(t){var n;if((n=this.env)==null||n.dispose(),this.env=null,!t){this.scene.environment=null,this.hemi.intensity=1.25;return}const e=new Lc(t);this.env=e.fromEquirectangular(this.skyTex),e.dispose(),this.scene.environment=this.env.texture,this.scene.environmentIntensity=.55,this.hemi.intensity=.95}follow(t,e){this.sun.target.position.set(t,0,0),this.sun.position.set(t+Ri.x,Ri.y,Ri.z),e&&this.dome.position.set(e.x,0,e.z)}}const mf=[15265525,3111935,16747050,16765286,5231226,14241615,9211811,3357258],Bp=63,zp=31,Hr=16,Gs=1.5,Vr=.8,Gr=1.6,ea=120,NS=2.8;function ii(s,t,e){const n=s*Math.PI*2,i=Math.cos(n),a=Math.sin(n),r=2/NS;return e.set(Math.sign(i)*Math.abs(i)**r*(Bp+t),0,Math.sign(a)*Math.abs(a)**r*(zp+t))}function Zn(s,t,e,n,i,a=()=>!0){const r=new A,o=new A,l=new A,c=new A;for(let h=0;h<ea;h++){const f=h/ea,d=(h+1)/ea;ii(f,t,r),ii(d,t,o),ii(f,n,l),ii(d,n,c),a((r.z+o.z)/2)&&s.push(r.x,e,r.z,l.x,i,l.z,o.x,e,o.z,o.x,e,o.z,l.x,i,l.z,c.x,i,c.z)}}function Ia(s,t){const e=new Te;return e.setAttribute("position",new pe(s,3)),e.computeVertexNormals(),new Ot(e,t)}function FS(){const s=[],t=[],e=[],n=(a,r,o,l,c)=>{const h=new on(a,r,o).toNonIndexed(),f=h.getAttribute("position"),d=h.getAttribute("normal");for(let u=0;u<f.count;u++)d.getY(u)<-.5||d.getZ(u)<-.5||(s.push(f.getX(u),f.getY(u)+l,f.getZ(u)),t.push(d.getX(u),d.getY(u),d.getZ(u)),e.push(c));h.dispose()};n(.5,.66,.34,-.12,0),n(.24,.28,.26,.36,1);const i=new Te;return i.setAttribute("position",new pe(s,3)),i.setAttribute("normal",new pe(t,3)),i.setAttribute("aHead",new pe(e,1)),i}function gf(s){const t=document.createElement("canvas");t.width=2048,t.height=64;const e=t.getContext("2d");if(e){const i=t.width/s.length;s.forEach(([a,r,o],l)=>{e.fillStyle=r,e.fillRect(l*i,0,i,64),e.fillStyle=o,e.font='italic 900 40px "Pretendard", "Noto Sans KR", "Malgun Gothic", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(a,(l+.5)*i,34,i-30)})}const n=new ci(t);return n.wrapS=ls,n.colorSpace=ke,n.anisotropy=4,n}function OS(){const s=new ae,t=new ae;t.visible=!1,s.add(t),s.userData.nearStand=t;const e=new Me({color:9147809,side:Ne}),n=new Me({color:2831424,side:Ne}),i=new Me({color:7297613}),a=Z=>Z>0,r=Z=>Z<=0,o=[];Zn(o,-7,.01,0,.01);const l=Ia(o,i);l.receiveShadow=!0,s.add(l);const c=[];Zn(c,0,0,0,Gr);for(let Z=0;Z<Hr;Z++){const ut=Gr+Z*Vr;Zn(c,Z*Gs,ut,(Z+1)*Gs,ut),Zn(c,(Z+1)*Gs,ut,(Z+1)*Gs,ut+Vr)}s.add(Ia(c,e));const h=Hr*Gs,f=Gr+Hr*Vr,d=[];Zn(d,h,f,h+.4,f+2.6),Zn(d,h+.4,f+2.6,h+1.4,f+2.6),Zn(d,h+1.4,f+2.6,h+1.4,0),s.add(Ia(d,n));const u=new Me({color:14673388,side:Ne}),m=f+7;for(const[Z,ut]of[[r,s],[a,t]]){const Ct=[];Zn(Ct,h-15,m+1.8,h+2,m,Z),Zn(Ct,h-15,m+1.8,h-15,m+1.2,Z);const X=Ia(Ct,u);X.castShadow=!1,ut.add(X);const Y=[],ot=new A;for(let Mt=0;Mt<40;Mt++)ii((Mt+.5)/40,h+.9,ot),Z(ot.z)&&Y.push(new It().makeTranslation(ot.x,(f+2.6+m)/2,ot.z));const nt=new qu(new on(.5,m-f-2.6,.5),n,Y.length);Y.forEach((Mt,Tt)=>nt.setMatrixAt(Tt,Mt)),ut.add(nt)}const p=[],v=[],g=new A,M=new A,y=new It,_=new Zt,L=new A(0,1,0),E=new A,T=720;for(let Z=0;Z<Hr;Z++){const ut=(Z+.55)*Gs,Ct=Gr+Z*Vr;let X=0;ii(0,ut,g);for(let Y=1;Y<=T;Y++){ii(Y/T,ut,M);const ot=g.distanceTo(M);X+=ot;const nt=Y/T*24%1<.06;for(;X>=.95;){if(X-=.95,nt||Math.random()<.14)continue;const Mt=Math.atan2(-M.x,-M.z);E.set(1,.85+Math.random()*.3,1),y.compose(new A(M.x,Ct+.45*E.y,M.z),_.setFromAxisAngle(L,Mt),E),p.push(y.clone()),v.push(mf[Math.floor(Math.random()*mf.length)])}g.copy(M)}}const C={uTime:{value:0},uCheer:{value:0}},S=new Me({color:16777215});S.onBeforeCompile=Z=>{Object.assign(Z.uniforms,C),Z.vertexShader=Z.vertexShader.replace("#include <common>",`#include <common>
attribute float aHead;
uniform float uTime;
uniform float uCheer;
float seatRand(float k) { return fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233)) + k) * 43758.5453); }`).replace("#include <color_vertex>",`#include <color_vertex>
if (aHead > 0.5) vColor.rgb = mix(vec3(0.72, 0.47, 0.33), vec3(0.2, 0.11, 0.07), pow(seatRand(1.0), 2.0));`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float ph = seatRand(0.0) * 6.2832;
        float up = smoothstep(0.0, 0.25, uCheer * 1.25 - seatRand(2.0));
        transformed.x += sin(uTime * (0.8 + seatRand(3.0)) + ph) * 0.05 * (transformed.y + 0.45);
        transformed.y *= 1.0 + 0.25 * up;
        transformed.y += up * abs(sin(uTime * (5.0 + 2.0 * seatRand(4.0)) + ph)) * 0.45;`)};const x=new qu(FS(),S,p.length),R=new xt;p.forEach((Z,ut)=>{x.setMatrixAt(ut,Z),x.setColorAt(ut,R.setHex(v[ut]))}),x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0),s.add(x);const F=gf([["ULTIMATE 3D","#0b1420","#c8ff3e"],["SPIRIT OF THE GAME","#1f5fd0","#ffffff"],["플라잉 디스크","#f4f5f7","#0b1420"],["FAIR PLAY","#ff8a2a","#0b1420"],["LAYOUT!","#0b1420","#35d6ff"],["학교 리그","#1d8f55","#ffffff"]]),I=gf([0,1,2,3,4,5].map(Z=>Z%2?["득점!","#0b1420","#c8ff3e"]:["GOAL!","#c8ff3e","#0b1420"])),k=new Ue({map:F,side:Ne}),H=new A,z=new A,Q={far:{pos:[],uv:[]},near:{pos:[],uv:[]}};let G=0;for(let Z=0;Z<ea;Z++){ii(Z/ea,-1.2,H),ii((Z+1)/ea,-1.2,z);const ut=G/32;G+=H.distanceTo(z);const Ct=G/32,X=(H.z+z.z)/2>0?Q.near:Q.far;X.pos.push(H.x,0,H.z,z.x,0,z.z,H.x,1,H.z,z.x,0,z.z,z.x,1,z.z,H.x,1,H.z),X.uv.push(ut,0,Ct,0,ut,1,Ct,0,Ct,1,ut,1)}for(const[Z,ut]of[[Q.far,s],[Q.near,t]]){const Ct=Ia(Z.pos,k);Ct.geometry.setAttribute("uv",new pe(Z.uv,2)),ut.add(Ct)}const rt=(Z,ut,Ct)=>{C.uTime.value=(C.uTime.value+Z)%1e3,C.uCheer.value+=(ut-C.uCheer.value)*(1-Math.exp(-(ut>C.uCheer.value?5:1.2)*Z));const X=Ct?I:F;k.map!==X&&(k.map=X),X.offset.x=(X.offset.x+Z*(Ct?.12:.025))%1};s.userData.update=rt;const pt=new Ue({color:16776160});for(const Z of[-1,1])for(const ut of[-1,1]){const Ct=ut>0?t:s,X=Z*(Bp+h-4),Y=ut*(zp+h+2),ot=new Ot(new ln(.4,.6,40,8),n);ot.position.set(X,20,Y);const nt=new Ot(new on(7,3.5,.6),pt);nt.position.set(X,41,Y),nt.rotation.y=Math.atan2(-X,-Y),Ct.add(ot,nt)}for(const Z of[-1,1]){const ut=new Ot(new on(9,.45,.8),n);ut.position.set(Z*16,.22,Rt.halfWidth+5),s.add(ut);for(const Ct of[Rt.goalLineX,Rt.halfLength])for(const X of[-1,1]){const Y=new Ot(new ph(.22,.5,8),new Me({color:16742938}));Y.position.set(Z*Ct,.25,X*Rt.halfWidth),s.add(Y)}}return s}const Bl=["backhand","forehand","huck","hammer"],BS={backhand:["backhand","scoober"],forehand:["forehand","thumber"],huck:["huck","blade"],hammer:["hammer","push"]};class vf{constructor(t,e,n){this.team=t,this.match=e,this.ai=n,this.charging=null,this.power=0,this.lastThrow="backhand",this.mods={...KM},this.passAssist=!0,this.aimHold=0,this.throwLock=!1,this.stale={oi:!1,high:!1},this.prevHolder=null,this.assistLast=null,this.assistSolved={facing:0,power:0,time:0},this.assistType=null,this.assistResult={target:null,facing:0,power:0,time:0,blocked:!1},this.controlled=e.teams[t][3]}reset(){this.charging=null,this.power=0,this.throwLock=!1,this.controlled=this.match.teams[this.team][3]}handlePresses(t){const e=this.match;if(e.phase!=="play")return;const n=this.controlled,i=e.disc.holder===n;if(t.switchPressed&&this.switchPlayer(),t.jumpPressed&&!i&&n.jump(),t.runPressed&&!i&&Math.hypot(t.moveX,t.moveZ)>.2&&n.burst(),e.offense!==this.team)t.blockPressed&&n.tryBlock(),t.divePressed&&n.dive(t.moveX,t.moveZ);else if(t.divePressed&&!i){const a=e.disc;let r=t.moveX,o=t.moveZ;if(a.state==="flying"&&!a.knocked){const l=a.pos.x+a.vel.x*.35-n.pos.x,c=a.pos.z+a.vel.z*.35-n.pos.z;Math.hypot(l,c)<7&&(r=l,o=c)}n.dive(r,o)}i&&!this.charging&&!n.braking&&(t.callPressed||t.runPressed)&&this.ai.command(e,this.team,n,t.callPressed?"under":"deep")}updateControl(){const t=this.match,e=t.disc;let n=this.controlled;e.holder&&e.holder.team===this.team?n=e.holder:t.offense===this.team&&t.target&&t.target.team===this.team&&e.state!=="held"&&(n=t.target),n!==this.controlled&&(this.controlled.charge=null,this.controlled=n,this.charging=null),t.humans[this.team]=this.controlled}syncThrowState(t){const e=this.match.disc;e.holder!==this.prevHolder&&(this.prevHolder=e.holder,e.holder===this.controlled&&(this.throwLock=!0,this.charging=null,this.stale.oi=t.oi,this.stale.high=t.high)),t.oi||(this.stale.oi=!1),t.high||(this.stale.high=!1),this.mods.io=t.io,this.mods.oi=t.oi&&!this.stale.oi,this.mods.high=t.high&&!this.stale.high,this.mods.low=t.low}switchPlayer(){const t=this.match;if(t.phase!=="play"||t.offense===this.team)return;const e=t.disc,n=e.state==="flying"&&!t.isPull,i=n?t.catchPoint.x:e.pos.x,a=n?t.catchPoint.z:e.pos.z,r=[...t.teams[this.team]].sort((o,l)=>o.distanceTo(i,a)-l.distanceTo(i,a));this.controlled=r[0]===this.controlled?r[1]:r[0]}moveStep(t,e){const n=this.match,i=n.disc,a=this.controlled;if(i.holder===a)return a;const r=n.offense===this.team&&a===n.target&&i.state!=="held"&&Math.hypot(e.moveX,e.moveZ)<.2,o=n.offense!==this.team&&(e.hammer||Math.hypot(e.moveX,e.moveZ)<.2&&!a.diving&&!a.down);if(r||o)return null;const l=i.holder,c=!!l&&l.team!==this.team&&!a.diving&&a.distanceTo(l.pos.x,l.pos.z)<3.5;return a.agileT=.1,a.move(e.moveX,e.moveZ,e.sprint?lt.sprintSpeed:lt.walkSpeed,t,!c),c&&l&&a.faceToward(l.pos.x,l.pos.z,25,t),a}throwStep(t,e,n){const i=this.controlled,a=this.match;if(i.charge=null,!i.braking){if(Math.hypot(e.moveX,e.moveZ)>.35){this.aimHold+=t;const r=dt((this.aimHold-lt.aimTurnDelay)/lt.aimTurnRamp,0,1),o=e.analog?7:we(lt.aimTurnSlow,lt.aimTurnFast,r);i.faceToward(i.pos.x+e.moveX,i.pos.z+e.moveZ,o,t)}else this.aimHold=0;if(this.throwLock){Bl.some(r=>e[r])||(this.throwLock=!1);return}if(!(a.phase==="pullSetup"&&a.phaseTime<.5)){if(this.charging)if(Bl.some(r=>{var o;return r!==((o=this.charging)==null?void 0:o.button)&&e[r]})){this.charging=null,this.power=0,this.throwLock=!0;return}else if(e[this.charging.button])this.power=Math.min(1,this.power+t/ni.chargeTime);else{this.lastThrow=this.charging.id;const r=this.throwType(this.charging.id),o=Math.max(ni.minPower,this.power),l=this.assistAim(r,o);l?(i.facing=l.facing,n(r,l.facing,l.power,l.target)):n(r,i.facing,o),this.charging=null}else{const r=Bl.find(o=>e[o]);r&&(this.charging={button:r,id:BS[r][e.mod?1:0]},this.power=0)}this.charging&&(i.charge={id:this.charging.id,power:this.power,bank:tS(this.throwType(this.charging.id)),rel:this.mods.high?1:this.mods.low?-1:0})}}}assistAim(t,e){const n=this.controlled;if(!this.passAssist||this.match.phase!=="play")return null;const i=n.handPos(),a=this.charging!==null&&(this.charging.id==="huck"||this.charging.id==="blade"),r=t.rollToDeg!==void 0;let o=null,l=1/0;for(const d of this.match.teams[n.team]){if(d===n||!d.root.visible)continue;const u=d.pos.x+d.vel.x*.4-n.pos.x,m=d.pos.z+d.vel.z*.4-n.pos.z,p=Math.hypot(u,m);if(p<2.5)continue;const v=Math.abs(an(n.facing,Math.atan2(m,u)));if(v>ni.assistCone)continue;let g=v+(a?(p<ni.longFrom?.9:0)-p*.004:(p>ni.shortUpTo?.9:0)+p*.002),M=5;for(const y of this.match.teams[n.team===0?1:0])M=Math.min(M,y.distanceTo(d.pos.x,d.pos.z));g-=M*ni.assistOpenWeight,!r&&this.match.laneBlocked(n.team,n.pos.x,n.pos.z,d.pos.x+d.vel.x*.4,d.pos.z+d.vel.z*.4)&&(g+=.45),d===this.assistLast&&(g-=ni.assistSticky),g<l&&(l=g,o=d)}const c=o!==null&&o===this.assistLast&&t.id===this.assistType;if(this.assistLast=o,this.assistType=t.id,!o)return null;const h=jM(t,i,o.pos.x,o.pos.z,o.vel.x,o.vel.z,this.assistSolved,c?this.assistSolved.power:-1),f=this.assistResult;return f.target=o,f.facing=h.facing,f.power=h.power,f.time=h.time,f.blocked=!r&&this.match.laneBlocked(n.team,n.pos.x,n.pos.z,o.pos.x+o.vel.x*.4,o.pos.z+o.vel.z*.4),f}throwType(t){const e=this.controlled.throwMul;return this.match.phase==="pullSetup"?$a(Ip[t==="forehand"?"forehand":"backhand"],e):$a(QM(os[t],this.mods),e)}}const zl={low:{scale:.6,maxDpr:1,antialias:!1,shadows:!1},medium:{scale:1,maxDpr:1,antialias:!0,shadows:!0},high:{scale:1,maxDpr:2,antialias:!0,shadows:!0}},_f=1.05;class zS{constructor(t,e,n){this.container=t,this.camera=e,this.setQuality(n),window.addEventListener("resize",()=>this.resize())}get shadowsEnabled(){return zl[this.quality].shadows}setQuality(t){this.renderer&&(this.renderer.dispose(),this.renderer.domElement.remove()),this.quality=t;const e=zl[t];this.renderer=new up({antialias:e.antialias,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=e.shadows,this.renderer.shadowMap.type=Nf,t!=="low"&&(this.renderer.toneMapping=th,this.renderer.toneMappingExposure=_f),this.container.appendChild(this.renderer.domElement),this.resize()}resize(){const t=zl[this.quality],e=window.innerWidth,n=window.innerHeight,i=Math.min(window.devicePixelRatio||1,t.maxDpr)*t.scale;this.renderer.setPixelRatio(i),this.renderer.setSize(e,n),this.camera.aspect=e/n,this.camera.updateProjectionMatrix()}setExposure(t){this.renderer.toneMappingExposure=_f*t}render(t){this.renderer.render(t,this.camera)}}const eo=30,HS=4.5,VS=eo*HS,xf=4,yf=["held","flying","ground"],Eh=class Eh{constructor(){this.frames=[],this.skip=!1,this.saved=null}get length(){return this.frames.length}clear(){this.frames.length=0}record(t,e){if(this.skip=!this.skip,this.skip)return;const n=this.frames.length>=VS?this.frames.shift():new Float32Array(t.length*xf+5);let i=0;for(const a of t)n[i++]=a.pos.x,n[i++]=a.pos.z,n[i++]=a.facing,n[i++]=a.jumpY;n[i++]=e.pos.x,n[i++]=e.pos.y,n[i++]=e.pos.z,n[i++]=yf.indexOf(e.state),n[i++]=e.holder?t.indexOf(e.holder):-1,this.frames.push(n)}apply(t,e,n){const i=this.frames.length;if(i===0)return;const a=Math.min(Math.max(t,0),i-1),r=Math.floor(a),o=Math.min(r+1,i-1),l=a-r,c=this.frames[r],h=this.frames[o];let f=0;for(const u of e){const m=c[f]+(h[f]-c[f])*l,p=c[f+1]+(h[f+1]-c[f+1])*l;u.vel.set((h[f]-c[f])*eo,0,(h[f+1]-c[f+1])*eo),u.pos.set(m,0,p),u.facing=c[f+2]+an(c[f+2],h[f+2])*l,u.jumpY=c[f+3]+(h[f+3]-c[f+3])*l,u.braking=!1,f+=xf}n.pos.set(c[f]+(h[f]-c[f])*l,c[f+1]+(h[f+1]-c[f+1])*l,c[f+2]+(h[f+2]-c[f+2])*l);const d=l<.5?c:h;n.state=yf[d[f+3]]??"ground",n.holder=e[d[f+4]]??null}begin(t){this.saved={state:t.state,holder:t.holder}}end(t){this.saved&&(t.state=this.saved.state,t.holder=this.saved.holder,this.saved=null)}};Eh.RATE=eo;let js=Eh;const Ws=240,GS=[3111935,16747050],Mf=.6,Sf=2.8,WS=6,Wr=3.2,bf=3.8,wf={small:.85,normal:1,large:1.25};class $S{constructor(t){this.scene=new dp,this.hud=new RS,this.disc=new uS,this.pilots=[],this.mode="demo",this.paused=!1,this.onMatchEnd=()=>{},this.onTutorialEnd=()=>{},this.onPauseKey=()=>{},this.rig=new $c,this.input=new _S,this.offenseAI=[new ef,new ef],this.tutorial=null,this.matchEnded=!1,this.net=null,this.remote=hf(),this.tickN=0,this.snaps=[],this.viewT=0,this.snapAt=0,this.snapJitter=0,this.viewDelay=Nl,this.pending=[],this.pingTimer=0,this.ping=null,this.replay=new js,this.replayT=null,this.replayDone=!1,this.replayStart=!0,this.scoreSpot=new A,this.aimTarget=null,this.aimType=null,this.laneBlocked=!1,this.dust=null,this.dustNext=0,this.introT=null,this.tagPos=new A,this.lastTime=0,this.accumulator=0,this.fpsFrames=0,this.fpsTime=0,this.cameraView=De.get("cameraView","behind"),this.hudScale=De.get("hudScale","normal"),this.kits=[null,null],this.frame=d=>{requestAnimationFrame(this.frame),this.lastRaf=d,this.step(d,!0)},this.lastRaf=0,this.snd={phase:"",disc:"ground",knocked:!1,pull:!1,fromX:0,fromZ:0,fresh:!0,upAt:0,heyAt:0,painAt:0,cut:[],air:[],dive:[],blk:[],shoved:[]},this.sndPos=new A,this.pred=null,this.predOff={p:null,x:0,z:0},this.pendingSubs=[],this.cheerPick=0,this.cheerLeft=0,this.cheerSpent=0,this.cheerClock=0,this.goalShown=!1;const e=De.get("quality","medium");this.renderer=new zS(t,this.rig.camera,e),this.lighting=new US(this.scene);const n=OS();this.nearStand=n.userData.nearStand,this.stadiumUpdate=n.userData.update,this.scene.add(DS(),n,this.disc.root);const i=d=>Array.from({length:7},(u,m)=>new vS(d,m,GS[d],Li[d][m]));this.teams=[i(0),i(1)];for(const d of[...this.teams[0],...this.teams[1]])this.scene.add(d.root);this.match=new ES(this.teams,this.disc,en.defaultTargetScore),this.match.onEvent=(d,u,m)=>{var p;this.showEvent(d,u,m),((p=this.net)==null?void 0:p.role)==="host"&&this.net.send({t:"e",k:"banner",n:this.tickN,text:d,favor:u??-1,only:m})},this.match.onContact=(d,u,m,p,v)=>{if(this.mode==="demo")return;const g=this.contactFx;g.mesh.material.color.setHex(d==="catch"?u.team===this.me.team?10156031:16757611:16730682),g.mesh.position.set(m,Math.max(p,.4),v),g.big=d!=="catch",g.t=0,g.mesh.visible=!0,this.rig.kick(d==="catch"?.25:.8)},this.match.onThrow=(d,u)=>{var m;((m=this.net)==null?void 0:m.role)==="host"&&this.net.send({t:"e",k:"throw",n:this.tickN,p:this.match.players.indexOf(d),id:Ti.indexOf(u)})},this.pilotBy=[new vf(0,this.match,this.offenseAI[0]),new vf(1,this.match,this.offenseAI[1])],this.me=this.pilotBy[0],this.throwFn=(d,u,m,p)=>this.match.throwDisc(d,u,m,p),this.userRing=new Ot(new Fn(.62,.8,24),new Ue({color:16769354,transparent:!0,opacity:.9,depthWrite:!1})),this.userRing.rotation.x=-Math.PI/2,this.scene.add(this.userRing);const a=new Te;a.setAttribute("position",new Ge(new Float32Array(Ws*3),3)),this.aimLine=new Ga(a,new ho({color:16777215,transparent:!0,opacity:.85})),this.aimLine.frustumCulled=!1,this.aimMarker=new Ot(new Fn(.45,.7,20),new Ue({color:16777215,transparent:!0,opacity:.85,depthWrite:!1})),this.aimMarker.rotation.x=-Math.PI/2,this.scene.add(this.aimLine,this.aimMarker),this.targetRing=new Ot(new Fn(.75,.95,28),new Ue({color:16769354,transparent:!0,opacity:.9,depthWrite:!1})),this.targetRing.rotation.x=-Math.PI/2,this.targetRing.visible=!1,this.scene.add(this.targetRing);const r=new Ot(new Fn(.8,1,28),new Ue({color:16777215,transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1,side:Ne}));r.renderOrder=21,r.visible=!1,this.contactFx={mesh:r,t:1,big:!1},this.scene.add(r);const o=new Ue({color:16777215,transparent:!0,opacity:.9,depthWrite:!1});this.catchSpot=new ae;const l=new Ot(new Fn(.85,1.05,32),o),c=new Ot(new To(.22,16),o);this.catchTimer=new Ot(new Fn(1,1.12,32),o),this.catchSpot.add(l,c,this.catchTimer),this.catchSpot.rotation.x=-Math.PI/2,this.catchSpot.visible=!1,this.scene.add(this.catchSpot);const h=new Ue({color:16777215,transparent:!0,opacity:.75,depthWrite:!1});this.catchPole=new Ot(new ln(.035,.035,1,8),h),this.catchTop=new Ot(new ln(.24,.24,.04,20),h);const f=(d,u)=>{const m=document.createElement("canvas");m.width=256,m.height=96;const p=m.getContext("2d");return p&&(p.font='900 64px "Pretendard", "Noto Sans KR", sans-serif',p.textAlign="center",p.textBaseline="middle",p.lineWidth=10,p.strokeStyle="rgba(0,0,0,0.85)",p.strokeText(d,128,50),p.fillStyle=u,p.fillText(d,128,50)),new ci(m)};this.catchLabelTex={jump:f("점프","#ff7ad1"),low:f("낮게","#ffe14a")},this.catchLabel=new Fu(new Dc({map:this.catchLabelTex.jump,transparent:!0,depthTest:!1,depthWrite:!1})),this.catchLabel.scale.set(1.9,.72,1),this.catchLabel.renderOrder=22,this.catchPole.visible=this.catchTop.visible=this.catchLabel.visible=!1,this.scene.add(this.catchPole,this.catchTop,this.catchLabel),this.hud.setHelp(De.get("showHelp",!1)),this.hud.setScale(wf[this.hudScale]??1),this.applyQuality(e,!1),this.startDemo()}start(){this.lastTime=performance.now(),requestAnimationFrame(this.frame),this.startBackgroundTicker()}get controlled(){return this.me.controlled}set controlled(t){this.me.controlled=t}get online(){var t;return((t=this.net)==null?void 0:t.role)??null}showEvent(t,e,n){const i=this.me.team;this.soundEvent(t,e),!(n&&e!==i)&&(t.startsWith("득점!")||this.hud.showBanner(t,e===null?"neutral":e===i?"good":"bad"))}setCameraView(t){this.cameraView=t,De.set("cameraView",t)}setHudScale(t){this.hudScale=t,this.hud.setScale(wf[t]),De.set("hudScale",t)}get behindDir(){return this.cameraView==="behind"&&this.mode==="match"?this.match.attackDir[this.me.team]:0}get quality(){return this.renderer.quality}applyQuality(t,e=!0){e&&this.renderer.setQuality(t);const n=this.renderer.shadowsEnabled;this.lighting.setShadows(n,t==="high"),this.lighting.setEnvironment(t==="low"?null:this.renderer.renderer);for(const i of this.match.players)i.setBlobShadow(!n);De.set("quality",t)}setKits(t,e){[t,e].forEach((n,i)=>{this.kits[i]!==n&&(this.kits[i]=n,this.teams[i].forEach(a=>a.setKit(n)))})}resetState(t){var e;(e=this.tutorial)==null||e.dispose(),this.tutorial=null,this.mode=t,this.setKits(yo,pm),this.paused=!1,this.introT=null,this.renderer.setExposure(1),this.hud.setIntro(null),this.hud.setGoal(null),this.pendingSubs=[],this.matchEnded=!1,this.net=null,this.ping=null,this.snaps.length=0,this.snapAt=0,this.snapJitter=0,this.viewDelay=Nl,this.pending.length=0,this.tickN=0,this.remote=hf();for(const n of this.pilotBy)n.reset();this.me=this.pilotBy[0],this.pilots=[],this.match.humans=[null,null],this.match.humanTeams=[!0,!1],this.match.defenseSkill=[1,1],this.hud.setTeams("우리 팀","상대",0),this.replayT=null,this.replay.clear(),this.snd.phase="",this.snd.fresh=!0,this.hud.setReplay(!1),this.hud.setMode(t),this.throwFn=(n,i,a,r)=>this.match.throwDisc(n,i,a,r);for(const n of this.match.players)n.root.visible=!0,n.charge=null,n.stamina=100}startDemo(){this.resetState("demo"),this.teams[0].forEach((t,e)=>t.info=Li[0][e]),this.teams[1].forEach((t,e)=>t.info=Li[1][e]),this.match.formation=["vertical","vertical"],this.match.tactics=[ri,ri],this.match.targetScore=99,this.match.timeLimit=0,this.match.start()}startMatch(t){this.resetState("match"),this.teams[0].forEach((e,n)=>e.info=t.lineup[n]),this.teams[1].forEach((e,n)=>e.info=t.opponents[n]),this.match.formation=[t.formation,"vertical"],this.match.tactics=[t.tactics,ri],this.match.targetScore=t.targetScore,this.match.timeLimit=t.minutes*60,this.match.defenseSkill=[1,t.defenseSkill],t.names&&this.hud.setTeams(t.names[0],t.names[1],0),t.kits&&this.setKits(t.kits[0],t.kits[1]),this.pilots=[this.me],this.match.start(),this.rig.update(0,0,0,0,!0),this.introT=0,this.hud.setIntro({title:t.title??"빠른 경기",names:t.names??["우리 팀","상대"],kits:t.kits,lineups:[t.lineup,t.opponents]})}endIntro(){this.introT=null,this.renderer.setExposure(1),this.hud.setIntro(null),this.rig.update(0,0,0,0,!0,this.behindDir),this.accumulator=0}startOnline(t){this.resetState("match"),t.teams.forEach((n,i)=>{this.teams[i].forEach((a,r)=>a.info=n.lineup[r])});const e=sn(t.teams[0].kit);this.setKits(e,so(e,sn(t.teams[1].kit))),this.match.formation=[t.teams[0].formation,t.teams[1].formation],this.match.tactics=[t.teams[0].tactics,t.teams[1].tactics],this.match.targetScore=t.targetScore,this.match.timeLimit=t.minutes*60,this.match.humanTeams=[!0,!0],this.net={role:t.role,send:t.send},this.me=this.pilotBy[t.role==="host"?0:1],this.pilots=t.role==="host"?[...this.pilotBy]:[],this.hud.setTeams(t.teams[0].name,t.teams[1].name,this.me.team),this.match.start(),this.rig.update(0,0,0,0,!0)}onNet(t){const e=this.net;if(e){if(t.t==="ping")e.send({t:"pong",c:t.c});else if(t.t==="pong")this.ping=dt(performance.now()-t.c,0,9999);else if(e.role==="host")t.t==="i"&&SS(t.a,this.remote);else if(t.t==="s"){if(Array.isArray(t.p)&&t.p.length===this.match.players.length*Fl&&Array.isArray(t.d)&&Array.isArray(t.m)&&Array.isArray(t.g)){const i=this.snaps[this.snaps.length-1];if(i&&t.n<=i.n)return;const a=performance.now();if(this.snapAt>0){const r=(a-this.snapAt)/1e3;this.snapJitter=Math.max(r,this.snapJitter-.004)}this.snapAt=a,this.snaps.push(t),this.snaps.length>40&&this.snaps.shift()}}else if(t.t==="e")if(t.k==="banner"){const n=t.favor===0||t.favor===1?t.favor:null,i=String(t.text).slice(0,40),a=t.only===!0;this.pending.push({n:t.n,run:()=>this.showEvent(i,n,a)})}else{const n=this.match.players[t.p],i=Ti[t.id];n&&i&&this.pending.push({n:t.n,run:()=>n.onThrow(i)})}}}startTutorial(t){this.resetState("tutorial"),this.teams[0].forEach((n,i)=>n.info=t[i]),this.teams[1].forEach((n,i)=>n.info=Li[1][i]),this.match.phase="play";const e=new xS(this);this.tutorial=e,this.pilots=[this.me],this.throwFn=(n,i,a)=>e.onUserThrow(n,i,a),e.onDone=n=>this.onTutorialEnd(n)}startBackgroundTicker(){try{const t="setInterval(function(){postMessage(0)},16)",e=new Worker(URL.createObjectURL(new Blob([t],{type:"text/javascript"})));e.onmessage=()=>{const n=performance.now();this.net&&n-this.lastRaf>100&&this.step(n,!1)}}catch{}}step(t,e){var o,l;const n=Math.min(.1,(t-this.lastTime)/1e3);this.lastTime=t;const i=this.input.poll(),a=this.behindDir;if(a!==0){const c=i.moveX;i.moveX=-i.moveZ*a,i.moveZ=c*a}i.pausePressed&&this.mode!=="demo"&&this.onPauseKey(),i.helpPressed&&this.mode!=="demo"&&De.set("showHelp",this.hud.toggleHelp());const r=this.paused&&!this.net;if(this.net&&this.netStep(n),this.introT!==null){if(!r){this.introT+=n;for(const h of this.match.players)h.tick(n);(i.switchPressed||i.jumpPressed||i.blockPressed||i.divePressed||this.introT>Wr+bf)&&this.endIntro()}}else if(((o=this.net)==null?void 0:o.role)==="guest")this.guestStep(n,i);else if(!r)for(this.mode==="match"?this.handlePresses(this.me,i):this.mode==="tutorial"&&((l=this.tutorial)==null||l.onPresses(i)),this.accumulator+=n;this.accumulator>=to;)this.fixedUpdate(to,i),this.accumulator-=to;this.updateSound(r),e&&this.render(r?0:n,i)}voiceOf(t){const e=t.info.name+t.info.number;let n=7;for(let i=0;i<e.length;i++)n=(n*31+e.charCodeAt(i))%9973;return n/9973}panOf(t){const e=this.sndPos.set(t.pos.x,1,t.pos.z).project(this.rig.camera);return dt(e.x,-1,1)*.8}updateCalls(t,e){const n=this.match,i=this.disc,a=this.snd,r=performance.now(),o=n.phase==="play";if(e){const h=i.thrower,f=Math.hypot(i.landSpot.x-i.pos.x,i.landSpot.z-i.pos.z)>18||i.throwType.id==="huck";a.upAt=t&&h&&!n.isPull&&f?r+220+Math.random()*120:0}if(a.upAt>0&&r>=a.upAt){a.upAt=0;const h=i.thrower;if(t&&h&&i.state==="flying"){const f=n.teams[h.team===0?1:0],d=f[Math.floor(Math.random()*f.length)];Yt.call("up",this.voiceOf(d),this.panOf(d))}}const l=i.holder,c=o&&l!==null&&l===this.controlled&&l.team===this.me.team;for(let h=0;h<n.players.length;h++){const f=n.players[h],d=f.cut.state,u=f.jumpY>.08,m=f.diving,p=f.blockTime>0;t&&o&&(c&&f.team===this.me.team&&f!==l&&a.cut[h]==="stack"&&(d==="cut"||d==="fake")&&r-a.heyAt>1500&&Math.random()<.4&&(a.heyAt=r,Yt.call(Math.random()<.55?"hey":"ya",this.voiceOf(f),this.panOf(f))),(m&&a.dive[h]===!1||p&&a.blk[h]===!1||u&&a.air[h]===!1&&i.state==="flying")&&Yt.call("effort",this.voiceOf(f),this.panOf(f)),a.shoved[h]!==void 0&&f.shoved>a.shoved[h]&&r-a.painAt>1200&&(a.painAt=r,Yt.call("pain",this.voiceOf(f),this.panOf(f)))),a.cut[h]=d,a.air[h]=u,a.dive[h]=m,a.blk[h]=p,a.shoved[h]=f.shoved}}updateSound(t){if(this.introT!==null){Yt.setAmbience(!t,.6,1);return}const e=this.match,n=this.disc,i=this.snd,a=this.mode==="demo",r=this.me.team,o=e.phase,l=!t&&!i.fresh&&this.replayT===null;if(this.updateCalls(l&&!a,n.state==="flying"&&i.disc==="held"),l&&!a){if(n.state==="flying"&&i.disc==="held")Yt.throwDisc(dt((n.vel.length()-8)/24,.15,1)),i.pull=e.isPull,i.fromX=n.pos.x,i.fromZ=n.pos.z;else if(n.state==="held"&&i.disc==="flying"){Yt.catchDisc();const h=n.holder,f=n.thrower;if(h&&f&&h!==f&&h.team===f.team&&!i.pull&&o==="play"){const d=Math.hypot(h.pos.x-i.fromX,h.pos.z-i.fromZ),u=dt((d-10)/28,0,1);h.team===r?(d>10&&Yt.applause(.14+.6*u),d>26&&Yt.cheer(.2+.35*u)):d>24&&Yt.applause(.12+.2*u)}}n.knocked&&!i.knocked&&Yt.block()}if(i.disc=n.state,i.knocked=n.knocked,!t&&o!==i.phase){const h=i.phase==="";i.phase=o,this.mode!=="tutorial"&&(o==="pullSetup"?a||Yt.whistle("start"):o==="score"&&!h?(a||Yt.whistle("goal"),e.pullTeam===r?Yt.cheer(1):(Yt.groan(.85),Yt.applause(.25))):o==="gameOver"&&!h&&(a||Yt.whistle("end"),e.winner===r?Yt.cheer(1):(Yt.groan(.5),Yt.applause(.45))))}i.fresh=!1;let c=.25;if(o==="play"){const h=e.attackDir[e.offense];c=.24+.36*dt((n.pos.x*h+5)/37,0,1),n.state==="flying"&&!e.isPull&&n.spot.x*h>20&&n.vel.x*h>6&&(c+=.3),e.offense!==r&&(c*=.8)}else o==="score"?c=e.pullTeam===r?.85:.35:o==="gameOver"&&(c=.6);Yt.setAmbience(!t,c,a?.22:this.mode==="tutorial"?.5:1)}soundEvent(t,e){if(this.mode==="tutorial"||t.includes("득점"))return;const n=this.mode==="demo",i=e===this.me.team;t.includes("파울")?(n||Yt.whistle("foul"),i&&Yt.groan(.3)):t.includes("인터셉트")?i?Yt.cheer(.55):Yt.groan(.75):t.includes("블록")?i?Yt.cheer(.45):Yt.groan(.65):t.includes("드롭")?i?Yt.applause(.3):Yt.groan(.8):t.includes("스톨")?i?Yt.cheer(.35):Yt.groan(.55):t.includes("턴오버")?i?Yt.applause(.3):Yt.groan(.65):t.includes("시간 종료")&&(n||Yt.whistle("start"))}handlePresses(t,e){if(this.replayT!==null){(e.switchPressed||e.jumpPressed)&&this.endReplay();return}const n=this.match;if(n.phase==="score"&&n.pullTeam===t.team&&!this.replayDone){const i=e.switchPressed?1:e.blockPressed?2:e.divePressed?3:0;i&&this.cheerSpent<WS&&(this.cheerPick=i,this.cheerSpent+=Sf-Math.max(this.cheerLeft,0),this.cheerLeft=Sf);return}t.handlePresses(e)}netStep(t){var e;this.pingTimer+=t,this.pingTimer>=1&&(this.pingTimer=0,(e=this.net)==null||e.send({t:"ping",c:performance.now()}))}snapshot(){const t=this.match,e=this.disc,n=l=>Math.round(l*100)/100,i=l=>l?t.players.indexOf(l):-1,a=[];for(const l of t.players)a.push(n(l.pos.x),n(l.pos.z),n(l.facing),n(l.vel.x),n(l.vel.z),n(l.jumpY),Math.round(l.stamina),l.netFlags(),l.charge?Ti.indexOf(l.charge.id):-1,l.charge?n(l.charge.power):0);const r=this.pilotBy[1],o=(r.mods.io?1:0)|(r.mods.oi?2:0)|(r.mods.high?4:0)|(r.mods.low?8:0);return{t:"s",n:this.tickN,p:a,d:[n(e.pos.x),n(e.pos.y),n(e.pos.z),cf.indexOf(e.state),i(e.holder),i(e.thrower),e.knocked?1:0,n(e.runSpot.x),n(e.runSpot.z),n(e.runSpotIn),n(e.flight.roll),n(e.flight.nose)],m:[t.score[0],t.score[1],t.attackDir[0],t.offense,lf.indexOf(t.phase),n(t.phaseTime),n(t.stall),t.isPull?1:0,t.pullTeam,t.winner??-1,t.spirit[0],t.spirit[1],i(t.target),this.replayT!==null?1:0,t.targetScore,n(t.clock),t.timeLimit,t.lastPoint?1:0],g:[i(r.controlled),r.charging?Ti.indexOf(r.charging.id):-1,n(r.power),Ti.indexOf(r.lastThrow),o]}}guestStep(t,e){var h,f;(h=this.net)==null||h.send({t:"i",a:MS(e)});const n=this.snaps;if(n.length===0)return;const i=dt(this.snapJitter+.04,Nl,.35);this.viewDelay+=(i-this.viewDelay)*Math.min(1,t*(i>this.viewDelay?6:.5));const a=n[n.length-1].n/60-this.viewDelay;this.viewT+=t;const r=a-this.viewT;for(Math.abs(r)>.3?this.viewT=a:this.viewT+=r*.08;n.length>2&&n[1].n/60<=this.viewT;)n.shift();const o=n[0],l=n[1]??o,c=l===o?0:dt((this.viewT-o.n/60)/((l.n-o.n)/60),0,1);for(this.applySnap(o,l,c),this.predictMe(t,e),this.disc.state==="flying"&&this.disc.spin(t);this.pending.length>0&&this.pending[0].n/60<=this.viewT;)(f=this.pending.shift())==null||f.run()}predictMe(t,e){const n=this.match,i=this.me.controlled,a=n.players.indexOf(i),r=this.snaps[this.snaps.length-1],o=a*Fl,l=r.p[o+7],c=i.pos.x,h=i.pos.z,f=a>=0&&n.phase==="play"&&this.disc.holder!==i&&(l&12)===0&&this.replayT===null;if(!(f&&Math.hypot(e.moveX,e.moveZ)>=.2)){this.pred&&this.pred.p===i&&f&&(this.predOff.p=i,this.predOff.x=this.pred.x-c,this.predOff.z=this.pred.z-h),this.pred=null;const _=this.predOff;if(_.p===i&&f){const L=Math.exp(-t*9);_.x*=L,_.z*=L,i.pos.x+=_.x,i.pos.z+=_.z,Math.hypot(_.x,_.z)<.02&&(_.p=null)}else _.p=null;return}let u=this.pred;if(!u||u.p!==i){const _=this.predOff.p===i?this.predOff:null;u=this.pred={p:i,x:c+((_==null?void 0:_.x)??0),z:h+((_==null?void 0:_.z)??0),vx:i.vel.x,vz:i.vel.z,f:i.facing},this.predOff.p=null}i.pos.x=u.x,i.pos.z=u.z,i.vel.x=u.vx,i.vel.z=u.vz,i.facing=u.f;const m=this.disc.holder,p=!!m&&m.team!==this.me.team&&i.distanceTo(m.pos.x,m.pos.z)<3.5;i.agileT=.1,i.move(e.moveX,e.moveZ,e.sprint?lt.sprintSpeed:lt.walkSpeed,t,!p),p&&m&&i.faceToward(m.pos.x,m.pos.z,25,t);const v=(this.ping??0)/1e3+.035,g=r.p[o]+r.p[o+3]*v-i.pos.x,M=r.p[o+1]+r.p[o+4]*v-i.pos.z,y=Math.hypot(g,M);if(y>3)i.pos.x+=g,i.pos.z+=M,i.vel.x=r.p[o+3],i.vel.z=r.p[o+4];else if(y>.05){const _=Math.min(1,t*(y>1?6:2.5));i.pos.x+=g*_,i.pos.z+=M*_}u.x=i.pos.x,u.z=i.pos.z,u.vx=i.vel.x,u.vz=i.vel.z,u.f=i.facing}applySnap(t,e,n){const i=this.match,a=this.disc,r=i.players,o=n<.5?t:e,l=y=>r[y]??null;for(let y=0;y<r.length;y++){const _=y*Fl,L=t.p,E=e.p,T=Math.hypot(E[_]-L[_],E[_+1]-L[_+1])>4?1:n,C=r[y];C.pos.set(we(L[_],E[_],T),0,we(L[_+1],E[_+1],T)),C.facing=L[_+2]+an(L[_+2],E[_+2])*T,C.vel.set(we(L[_+3],E[_+3],T),0,we(L[_+4],E[_+4],T)),C.jumpY=we(L[_+5],E[_+5],T);const S=o.p;C.applyNet(S[_+6],S[_+7],Ti[S[_+8]]??null,S[_+9])}const c=t.d,h=e.d,f=Math.hypot(h[0]-c[0],h[2]-c[2])>5?1:n;a.pos.set(we(c[0],h[0],f),we(c[1],h[1],f),we(c[2],h[2],f)),a.state=cf[o.d[3]]??"ground",a.holder=l(o.d[4]),a.thrower=l(o.d[5]),a.knocked=o.d[6]===1,a.spot.set(o.d[7]??a.pos.x,0,o.d[8]??a.pos.z),a.landSpot.copy(a.spot),a.flight.roll=o.d[10]??0,a.flight.nose=o.d[11]??0,a.stateTime=0,a.spotTime=a.landTime=we(c[9]??0,h[9]??0,o===t?0:1);const d=o.m,u=i.phase==="score";i.score[0]=d[0],i.score[1]=d[1],i.attackDir[0]=d[2],i.attackDir[1]=-d[2],i.offense=d[3]===1?1:0,i.phase=lf[d[4]]??"play",i.phaseTime=d[5],i.stall=d[6],i.isPull=d[7]===1,i.pullTeam=d[8]===1?1:0,i.winner=d[9]===0||d[9]===1?d[9]:null,i.spirit[0]=d[10],i.spirit[1]=d[11],i.target=l(d[12]),i.targetScore=d[14],i.clock=d[15]??0,i.timeLimit=d[16]??0,i.lastPoint=d[17]===1,i.phase==="score"&&!u&&this.scoreSpot.copy(a.pos);const m=d[13]===1;m&&this.replayT===null?(this.replayT=0,this.replayStart=!0,this.hud.setReplay(!0)):!m&&this.replayT!==null&&(this.replayT=null,this.hud.setReplay(!1));const p=o.g,v=this.me,g=l(p[0]);g&&g.team===v.team&&(v.controlled=g);const M=Ti[p[1]];v.charging=M?{button:"backhand",id:M}:null,v.power=p[2],v.lastThrow=Ti[p[3]]??"backhand",v.mods.io=(p[4]&1)!==0,v.mods.oi=(p[4]&2)!==0,v.mods.high=(p[4]&4)!==0,v.mods.low=(p[4]&8)!==0,i.phase==="gameOver"&&!this.matchEnded&&this.finish()}finish(){this.matchEnded=!0,this.onMatchEnd(this.currentResult(this.match.winner===this.me.team))}currentResult(t){var l,c;const e=this.match,n=this.me.team,i=n===0?1:0,a=((l=this.net)==null?void 0:l.role)==="guest"?void 0:[e.stats[n],e.stats[i]],r=((c=this.net)==null?void 0:c.role)==="guest"?null:e.mvp(),o=r?{name:r.player.info.name,number:r.player.info.number,mine:r.player.team===n,goals:r.line.goals,assists:r.line.assists,blocks:r.line.blocks}:void 0;return{win:t,score:[e.score[n],e.score[i]],spirit:e.spirit[n],stats:a,mvp:o}}get canSub(){return this.mode==="match"&&!this.net}fieldState(){return this.teams[this.me.team].map(t=>({info:t.info,stamina:t.stamina}))}queueSub(t,e){this.pendingSubs=this.pendingSubs.filter(n=>n.slot!==t),this.pendingSubs.push({slot:t,info:e}),this.match.phase==="pullSetup"&&this.applySubs()}applySubs(){for(const t of this.pendingSubs){const e=this.teams[this.me.team][t.slot];!e||e.info===t.info||(e.info=t.info,e.stamina=100)}this.pendingSubs=[]}fixedUpdate(t,e){const n=this.net;(n==null?void 0:n.role)!=="guest"&&(n&&(this.handlePresses(this.pilotBy[1],this.remote),bS(this.remote)),this.simulate(t,e),n&&this.net===n&&(this.tickN++,this.tickN%yS===0&&n.send(this.snapshot())))}simulate(t,e){var a;const n=this.match;if(this.mode==="tutorial"){for(const r of n.players)r.tick(t);(a=this.tutorial)==null||a.update(t,e);return}if(n.phase==="gameOver"){this.mode==="demo"?n.start():this.matchEnded||this.finish();return}if(n.phase==="score"){this.updateScorePhase(t);return}n.phase==="pullSetup"&&n.phaseTime===0&&(this.applySubs(),this.cheerPick=0,this.cheerLeft=0,this.cheerSpent=0,this.cheerClock=0,this.replay.clear(),this.replayDone=!1);for(const r of n.players)r.tick(t);if(this.mode==="demo")this.updateDemo(t);else{const r=l=>l===this.me?e:this.remote,o=this.disc;for(const l of this.pilots)l.updateControl();for(const l of this.pilots){const c=r(l);l.syncThrowState(c),o.holder===l.controlled?l.throwStep(t,c,this.throwFn):l.controlled.charge=null}if(n.phase==="play"){const l=[null,null],c=[!1,!1];for(const d of this.pilots)c[d.team]=!0,l[d.team]=d.moveStep(t,r(d)),n.autoMoved[d.team]=l[d.team]===null;const h=n.offense,f=h===0?1:0;this.offenseAI[h].update(n,h,t,l[h],!c[h]),Kd(n,f,t,l[f])}n.update(t)}const i=n.phase;(i==="play"||i==="score")&&this.replay.record(n.players,this.disc),i==="score"&&this.scoreSpot.copy(this.disc.pos)}updateScorePhase(t){const e=this.match;if(this.replayT!==null){this.replayT+=t*js.RATE*Mf,this.replay.apply(this.replayT,e.players,this.disc),this.replayT>this.replay.length-1+.8*js.RATE*Mf&&this.endReplay();return}const n=this.disc.holder,i=this.cheerPick;this.cheerClock+=t;for(let a=0;a<e.players.length;a++){const r=e.players[a];if(n&&r.team===n.team){const o=r===n||r.distanceTo(n.pos.x,n.pos.z)<=2.4;if(o?r.stop():r.moveToward(n.pos.x,n.pos.z,5.5,t,2.2),r.cheer=r===n?i:i===1&&o?1:0,r.cheer===0&&Math.floor(this.cheerClock*2.5+a*.7)%3===0){const l=r.stamina;r.jump(),r.stamina=l}}else r.stop();r.tick(t)}if(this.cheerLeft>0){this.cheerLeft-=t;return}if(!this.replayDone&&this.mode==="match"&&e.phaseTime>2.2&&this.replay.length>js.RATE){for(const a of e.players)a.cheer=0;this.cheerPick=0,this.replay.begin(this.disc),this.replayT=0,this.replayStart=!0,this.replayDone=!0,this.hud.setReplay(!0);return}e.update(t)}endReplay(){const t=this.match;this.replay.apply(this.replay.length-1,t.players,this.disc),this.replay.end(this.disc);for(const e of t.players)e.stop();this.replayT=null,this.hud.setReplay(!1),t.phaseTime=en.scorePause-.7}updateDemo(t){var n;const e=this.match;if(e.phase==="pullSetup"&&e.phaseTime>2&&e.autoPull(),e.phase==="play"){const i=e.offense;this.offenseAI[i].update(e,i,t,null,!0),Kd(e,i===0?1:0,t,null)}((n=this.disc.holder)==null?void 0:n.team)===0&&(this.controlled=this.disc.holder),e.humans[0]=e.humans[1]=null,e.update(t)}syncThrowState(t){this.me.syncThrowState(t)}userThrowStep(t,e){this.me.throwStep(t,e,this.throwFn)}render(t,e){const{disc:n,controlled:i}=this,a=n.holder;for(const o of this.match.players){if(!o.root.visible)continue;const l=a!==null&&a.team!==o.team&&o.distanceTo(a.pos.x,a.pos.z)<3.2;o.sync(t,n,l)}if(n.sync(),this.userRing.visible=this.mode!=="demo",this.userRing.position.set(i.pos.x,.04,i.pos.z),this.introT!==null){const o=this.introT,l=this.teams[this.me.team][0].pos.x,c=o<Wr;if(this.rig.updateIntro(c?"stadium":"lineup",c?o/Wr:dt((o-Wr)/bf,0,1),l,this.match.attackDir[this.me.team]),this.hud.introStep(c?0:1),this.renderer.setExposure(c?1:1.55),!c){const h=this.match.attackDir[this.me.team];this.teams[this.me.team].forEach((f,d)=>f.root.position.set(l,f.root.position.y,(3-d)*1.25*h))}this.userRing.visible=!1}else if(this.replayT!==null)this.rig.updateReplay(n.pos,this.scoreSpot.x,this.scoreSpot.z,t,this.replayStart),this.replayStart=!1;else if(this.mode==="demo")this.rig.update(n.pos.x,n.pos.z,t,22);else{const o=Math.hypot(i.pos.x-n.pos.x,i.pos.z-n.pos.z),l=Math.max(dt((i.speed-3)/3.2,0,1),i.pose.burst),c=n.state==="flying"?dt((Math.hypot(n.vel.x,n.vel.z)-12)/14,0,1)*.8:0;this.rig.update((i.pos.x+n.pos.x)/2,(i.pos.z+n.pos.z)/2,t,o,!1,this.behindDir,Math.max(l,c)),this.updateDust(t)}this.nearStand.visible=this.introT!==null||this.behindDir!==0&&this.replayT===null,this.stadiumUpdate(t,this.crowdCheer(),this.match.phase==="score"&&this.mode!=="tutorial"),this.lighting.follow(this.rig.x,this.rig.camera.position),this.updateAim(),this.updateCatchSpot(t);const r=this.contactFx;r.mesh.visible&&(r.t+=t/(r.big?.5:.35),r.t>=1?r.mesh.visible=!1:(r.mesh.scale.setScalar((r.big?.5:.35)+r.t*(r.big?2.2:1.1)),r.mesh.material.opacity=.95*(1-r.t),r.mesh.quaternion.copy(this.rig.camera.quaternion))),this.mode!=="demo"&&(this.updateTags(),this.updateHud(t,e)),this.renderer.render(this.scene)}crowdCheer(){const t=this.match;if(this.introT!==null)return .45;if(this.mode==="tutorial")return 0;if(t.phase==="score")return t.pullTeam===this.me.team?1:.18;if(t.phase==="gameOver")return t.winner===this.me.team?1:.2;const e=this.disc,n=t.attackDir[t.offense];return e.state==="flying"&&!t.isPull&&e.spot.x*n>24&&e.vel.x*n>6?.4:.06}updateTags(){const t=this.controlled,e=this.disc.holder,n=a=>(this.tagPos.set(a.pos.x,2.2+a.jumpY,a.pos.z).project(this.rig.camera),{x:(this.tagPos.x*.5+.5)*window.innerWidth,y:(-this.tagPos.y*.5+.5)*window.innerHeight}),i=n(t);if(this.hud.setMyTag(i.x,i.y,t.info,t.stamina),e&&e!==t){const a=n(e);this.hud.setHolderTag(a.x,a.y,e.info,e.team===t.team)}else this.hud.setHolderTag(0,0,null,!1);this.hud.setCard(t.info,t.role,t.stamina),this.hud.drawRadar(this.match,t,this.behindDir)}updateDust(t){if(!this.dust){const i=document.createElement("canvas");i.width=i.height=32;const a=i.getContext("2d");if(a){const o=a.createRadialGradient(16,16,0,16,16,16);o.addColorStop(0,"rgba(255,255,255,0.9)"),o.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=o,a.fillRect(0,0,32,32)}const r=new ci(i);this.dust=[];for(let o=0;o<40;o++){const l=new Fu(new Dc({map:r,color:13621416,transparent:!0,opacity:0,depthWrite:!1}));l.visible=!1,this.scene.add(l),this.dust.push({s:l,t:1,vx:0,vy:0,vz:0,size:.3})}}const e=this.dust,n=(i,a,r,o,l)=>{const c=e[this.dustNext];this.dustNext=(this.dustNext+1)%e.length,c.t=0,c.size=l,c.s.position.set(i+(Math.random()-.5)*.3,.12,a+(Math.random()-.5)*.3),c.vx=r+(Math.random()-.5)*.8,c.vz=o+(Math.random()-.5)*.8,c.vy=.5+Math.random()*.6,c.s.visible=!0};for(const i of this.match.players){if(!i.root.visible)continue;const a=i.pose,r=i.speed;let o=0,l=.3;a.dive>0&&a.diveAir<=0&&r>.6?(o=26,l=.55):a.brake>.4||Math.abs(a.cut)>.4?(o=18*Math.max(a.brake,Math.abs(a.cut)),l=.4):a.burst>.15&&i.jumpY<=.02?(o=30*a.burst,l=.42,i===this.controlled&&a.burst>.93&&this.rig.kick(.22)):r>4.8&&i.jumpY<=.02&&a.dive<=0&&(o=6),o>0&&Math.random()<o*t&&n(i.pos.x,i.pos.z,i.vel.x*.25,i.vel.z*.25,l),a.diveKick>.6&&Math.random()<60*t&&(n(i.pos.x,i.pos.z,i.vel.x*.3,i.vel.z*.3,.7),i===this.controlled&&this.rig.kick(.5),this.mode!=="demo"&&Yt.thud())}for(const i of e)if(i.s.visible){if(i.t+=t/.45,i.t>=1){i.s.visible=!1;continue}i.s.position.x+=i.vx*t,i.s.position.y+=i.vy*t,i.s.position.z+=i.vz*t,i.s.scale.setScalar(i.size*(.6+i.t*1.6)),i.s.material.opacity=.5*(1-i.t)}}updateCatchSpot(t){var v;const e=this.disc,n=this.mode!=="demo"&&this.replayT===null&&e.state==="flying"&&!e.knocked,i=this.catchSpot.visible;if(this.catchSpot.visible=n,!n){this.catchPole.visible=this.catchTop.visible=this.catchLabel.visible=!1;return}const a=e.runSpot,r=this.catchSpot.position,o=a.x-r.x,l=a.z-r.z,c=Math.hypot(o,l);if(!i||e.stateTime<.08||c<.05)r.set(a.x,.06,a.z);else{const g=Math.min(1,14*t/c);r.set(r.x+o*g,.06,r.z+l*g)}const h=this.match,f=this.mode==="tutorial"||(h.isPull?h.offense:(v=e.thrower)==null?void 0:v.team)===this.me.team;this.catchTimer.material.color.setHex(f?7336703:16747082);const u=a.y,m=u>.3;this.catchPole.visible=this.catchTop.visible=m;const p=u>lt.standReach-.1?"jump":u<.9?"low":null;if(this.catchLabel.visible=m&&p!==null,m){const g=this.catchSpot.position;this.catchPole.position.set(g.x,u/2,g.z),this.catchPole.scale.y=u,this.catchTop.position.set(g.x,u,g.z),this.catchPole.material.color.setHex(p==="jump"?16743121:p==="low"?16769354:f?7336703:16747082),p&&(this.catchLabel.material.map=this.catchLabelTex[p],this.catchLabel.position.set(g.x,u+.75,g.z))}this.catchTimer.scale.setScalar(1+dt(e.runSpotIn,0,3)*1.3)}updateAim(){var v;const t=this.controlled,e=this.match.phase,n=this.mode!=="demo"&&this.disc.holder===t&&!t.braking&&(e==="play"||e==="pullSetup"),i=this.mode==="tutorial";if(this.aimLine.visible=n&&i,this.aimMarker.visible=n&&i,!n){this.aimTarget=null,this.targetRing.visible=!1;return}const a=this.me,r=a.throwType(((v=a.charging)==null?void 0:v.id)??a.lastThrow),o=a.assistAim(r,a.charging?Math.max(ni.minPower,a.power):null);if(this.targetRing.visible=o!==null,o&&(this.targetRing.position.set(o.target.pos.x,.05,o.target.pos.z),this.targetRing.material.color.setHex(o.blocked?16730682:16769354)),this.laneBlocked=o!==null&&o.blocked,!i)return;const l=o?o.power:a.charging?Math.max(ni.minPower,a.power):.45,c=Ka(r,t.handPos(),o?o.facing:t.facing,l);this.targetRing.visible=o!==null,o&&this.targetRing.position.set(o.target.pos.x,.05,o.target.pos.z);const h=this.aimLine.geometry.getAttribute("position"),f=o&&o.time>0?Math.round(o.time*30)+1:c.length,d=Math.max(1,Math.min(c.length,f)-1),u=o?o.target:null,p=u!==null&&u===this.aimTarget&&r.id===this.aimType?.3:1;for(let g=0;g<Ws;g++){const M=g/(Ws-1)*d,y=Math.min(Math.floor(M),d-1),_=M-y,L=c[y],E=c[y+1],T=L.x+(E.x-L.x)*_,C=L.y+(E.y-L.y)*_,S=L.z+(E.z-L.z)*_;h.setXYZ(g,h.getX(g)+(T-h.getX(g))*p,h.getY(g)+(C-h.getY(g))*p,h.getZ(g)+(S-h.getZ(g))*p)}this.aimTarget=u,this.aimType=r.id,h.needsUpdate=!0,this.aimLine.geometry.setDrawRange(0,Ws),this.aimMarker.position.set(h.getX(Ws-1),.05,h.getZ(Ws-1))}updateHud(t,e){var c,h,f,d;this.fpsFrames++,this.fpsTime+=t,this.fpsTime>=.5&&(this.hud.setFps(this.fpsFrames/this.fpsTime,this.net?this.ping:null),this.fpsFrames=0,this.fpsTime=0),this.hud.setGamepad(e.gamepadConnected),this.hud.tick(t);const n=this.me,i=n.team;if(n.charging?this.hud.setPower(n.throwType(n.charging.id).label,n.power,`${eS[n.charging.id]} · 다른 던지기 키를 누르면 취소`):this.hud.setPower("",null),this.mode==="tutorial"){(c=this.tutorial)==null||c.updateHud();return}const a=this.match,r=this.disc,o=this.controlled;if(a.phase==="score"&&a.pullTeam===i){const u=((h=this.net)==null?void 0:h.role)==="guest"?null:a.lastGoal,m=(u==null?void 0:u.scorer)??(this.goalShown?null:r.holder);m&&!this.goalShown&&(this.goalShown=!0,this.hud.setGoal({scorer:m.info,goals:(u==null?void 0:u.goals)??0,assist:((f=u==null?void 0:u.assist)==null?void 0:f.info)??null,team:i}))}else this.goalShown&&(this.goalShown=!1,this.hud.setGoal(null));this.hud.setScore(a.score[0],a.score[1],a.targetScore,this.behindDir!==0?0:a.attackDir[i],a.spirit[i]),this.hud.setClock(a.timeLimit>0?a.clock/a.timeLimit*en.clockMinutes*60:null,a.lastPoint),this.hud.setStall(a.stallCount,((d=r.holder)==null?void 0:d.team)===i);let l;this.replayT!==null?l="리플레이 — S 또는 Space로 건너뛰기":a.phase==="gameOver"?l=a.winner===i?"승리!":"패배…":a.phase==="score"?l=a.endsAfterScore?"경기 종료":a.pullTeam===i&&this.mode==="match"&&!this.replayDone?"세리머니: S 춤 · D 주먹 불끈 · A 디스크 번쩍":"진영을 바꿔 풀로 다시 시작합니다":a.phase==="pullSetup"?l=a.pullTeam===i?"방향키로 조준 · S 또는 D를 길게 눌러 풀(Pull)을 던지세요":"상대가 풀을 던집니다":r.holder===o?l=o.braking?"멈추는 중…":n.charging?"버튼을 떼면 노란 고리의 동료에게 던집니다":this.laneBlocked?"빨간 고리 = 수비가 길을 막고 있습니다 · W로 넘기거나 방향키로 다른 동료를 고르세요":"방향키로 받을 동료 고르기(노란 고리) · S 패스 · A 롱 패스 · W 넘기는 패스":a.offense===i?l=r.state==="flying"?"땅의 원으로 달려가세요 · 방향키를 놓으면 알아서 받으러 갑니다 · A 다이빙 캐치":"디스크를 주우세요":l="수비 — 방향키를 놓으면 알아서 따라붙습니다 · S 전환 · D 블록 · A 다이빙 · Space 점프",this.hud.setStatus(l)}}const Hp=1e3,XS=32,go=[{id:"bronze",label:"브론즈",min:0,color:"#c98a55"},{id:"silver",label:"실버",min:1050,color:"#c4ccd6"},{id:"gold",label:"골드",min:1150,color:"#ffcf5a"},{id:"platinum",label:"플래티넘",min:1300,color:"#5fe3c0"},{id:"diamond",label:"다이아",min:1450,color:"#6fb7ff"},{id:"champion",label:"챔피언",min:1650,color:"#ff6fae"}];function Ki(s){let t=go[0];for(const e of go)s>=e.min&&(t=e);return t}function qS(s){const t=go.find(e=>e.min>s);return t?t.min-s:null}function YS(s,t,e){const n=1/(1+Math.pow(10,(t-s)/400)),i=Math.round(XS*((e?1:0)-n));return e?Math.max(1,i):Math.min(-1,i)}const Xc="ABCDEFGHJKMNPQRSTUVWXYZ23456789",Vp=5;function jS(){let s="";for(let t=0;t<Vp;t++)s+=Xc[Math.floor(Math.random()*Xc.length)];return s}function KS(s){const t=s.toUpperCase().replace(/[^A-Z0-9]/g,"");return t.length===Vp&&[...t].every(e=>Xc.includes(e))?t:null}async function Tf(){return(await kf(()=>import("./PeerBackend-CvaRwPLS.js"),[],import.meta.url)).peerBackend}const Hl="게임 버전이 서로 다릅니다. 둘 다 새로 고친 뒤 다시 해 보세요.";function $r(s,t,e){const n=Number(s);return Number.isFinite(n)?Math.max(t,Math.min(e,Math.round(n))):null}class ZS{constructor(t){this.hooks=t,this.room=null,this.link=null,this.ready=null,this.clock=null,this.attempt=0}async host(t){this.cancel();const e=++this.attempt;this.hooks.onState({kind:"opening"});try{const i=await(await Tf()).open(jS(),a=>this.onGuest(a,t,e));if(e!==this.attempt){i.close();return}this.room=i,this.hooks.onState({kind:"hosting",code:i.code})}catch(n){e===this.attempt&&this.fail(n)}}onGuest(t,e,n){if(n!==this.attempt||this.link){t.close();return}this.link=t,t.onClose=()=>{this.link===t&&(this.link=null)},t.onMessage=i=>{if(i.t!=="hello")return;const a=La(i.team);if(i.v!==Br||!a){t.send({t:"no",why:Hl}),t.close(),this.link=null;return}const r=this.hooks.mySetup(),o=this.hooks.targetScore(),l=this.hooks.minutes();t.send({t:"room",v:Br,team:r,targetScore:o,minutes:l,ranked:e}),this.enterReady({role:"host",ranked:e,targetScore:o,minutes:l,mine:r,theirs:a},t,n)}}async join(t){this.cancel();const e=KS(t);if(!e){this.hooks.onState({kind:"idle",error:"방 코드는 글자·숫자 5자리입니다."});return}const n=++this.attempt;this.hooks.onState({kind:"joining",code:e});try{const a=await(await Tf()).join(e);if(n!==this.attempt){a.close();return}this.link=a,a.onClose=()=>{n===this.attempt&&this.fail(new Error("방장과의 연결이 끊어졌습니다."))},a.onMessage=r=>{if(r.t==="no")this.fail(new Error(String(r.why).slice(0,80)));else if(r.t==="room"){const o=La(r.team),l=$r(r.targetScore,1,21),c=$r(r.minutes,0,60);if(r.v!==Br||!o||l===null||c===null){this.fail(new Error(Hl));return}this.enterReady({role:"guest",ranked:r.ranked===!0,targetScore:l,minutes:c,mine:this.hooks.mySetup(),theirs:o},a,n)}},a.send({t:"hello",v:Br,team:this.hooks.mySetup()})}catch(i){n===this.attempt&&this.fail(i)}}enterReady(t,e,n){this.ready={...t,kind:"ready",myReady:!1,theirReady:!1,left:Fa.time,count:-1,ping:-1},e.onClose=()=>{n===this.attempt&&this.fail(new Error("상대가 방을 나갔습니다."))},e.onMessage=i=>this.onReadyMsg(i,e),e.send({t:"ping",c:performance.now()}),this.clock=setInterval(()=>this.tick(e),1e3),this.emit()}emit(){this.ready&&this.hooks.onState({...this.ready})}onReadyMsg(t,e){var i,a;const n=this.ready;if(n){if(t.t==="ping"){e.send({t:"pong",c:t.c});return}if(t.t==="pong"){const r=performance.now()-Number(t.c);Number.isFinite(r)&&(n.ping=Math.max(0,Math.round(r)))}else if(t.t==="setup"){const r=La(t.team);if(!r)return;n.theirs=r}else if(t.t==="ready")n.theirReady=t.on===!0,n.role==="host"&&this.checkCount();else if(t.t==="tick"&&n.role==="guest")n.left=$r(t.left,0,999)??n.left,n.count=$r(t.count,-1,99)??n.count;else if(t.t==="go"&&n.role==="guest"){const r=La((i=t.teams)==null?void 0:i[0]),o=La((a=t.teams)==null?void 0:a[1]);if(!r||!o){this.fail(new Error(Hl));return}this.begin([r,o],e);return}else return;this.emit()}}checkCount(){const t=this.ready;if(!t||t.role!=="host")return;const e=t.myReady&&t.theirReady||t.left<=0,n=t.count;if(e&&t.count<0?t.count=Fa.countdown:e||(t.count=-1),t.count===n)return;const i=this.link;i&&(this.clock&&clearInterval(this.clock),this.clock=setInterval(()=>this.tick(i),1e3),i.send({t:"tick",left:t.left,count:t.count}))}tick(t){const e=this.ready;if(e&&(t.send({t:"ping",c:performance.now()}),e.role==="host")){if(e.count>=0){if(e.count--,e.count<=0){t.send({t:"go",teams:[e.mine,e.theirs]}),this.begin([e.mine,e.theirs],t);return}}else e.left=Math.max(0,e.left-1),e.left<=0&&(e.count=Fa.countdown);t.send({t:"tick",left:e.left,count:e.count}),this.emit()}}setupChanged(){const t=this.ready;if(!t||!this.link||t.myReady)return;const e=this.hooks.mySetup();JSON.stringify(e)!==JSON.stringify(t.mine)&&(t.mine=e,this.link.send({t:"setup",team:e}),this.emit())}setReady(t){const e=this.ready;!e||!this.link||e.myReady===t||(e.myReady=t,this.link.send({t:"ready",on:t}),this.checkCount(),this.emit())}stopRoom(){var t;this.clock&&clearInterval(this.clock),this.clock=null,this.ready=null,(t=this.room)==null||t.close(),this.room=null}begin(t,e){const n=this.ready;n&&(this.attempt++,this.link=null,this.stopRoom(),this.hooks.onState({kind:"idle"}),this.hooks.onStart({role:n.role,teams:t,targetScore:n.targetScore,minutes:n.minutes,ranked:n.ranked,link:e}))}fail(t){var n;this.attempt++,(n=this.link)==null||n.close(),this.link=null,this.stopRoom();const e=t instanceof Error&&t.message?t.message:"연결하지 못했습니다.";this.hooks.onState({kind:"idle",error:e})}cancel(){var t;this.attempt++,(t=this.link)==null||t.close(),this.link=null,this.stopRoom(),this.hooks.onState({kind:"idle"})}}function Ef(s,t){s.history=[t,...s.history??[]].slice(0,8)}const za=14,Af=7,Vl=50,Gp=500,Wp="profile",$p=s=>Math.max(40,Math.min(99,Math.round(s)));function no(s,t,e=oi[0]){const n=()=>(Math.random()-.5)*12,i=s+8,a=s-7,r=t?{speed:a+n(),jump:a+n(),catch:s+n(),accuracy:i+n(),distance:i+n(),defense:a+n(),stamina:s+n()}:{speed:i+n(),jump:i+n(),catch:i+n(),accuracy:a+n(),distance:a+n(),defense:s+n(),stamina:s+n()};return Object.keys(r).forEach(o=>r[o]=$p(r[o])),{name:Wc(e),number:1+Math.floor(Math.random()*98),stats:r,nation:e.id}}function Jn(s){return s.accuracy+s.distance>s.speed+s.jump}function vo(s){return Math.round(40*Math.pow(1.09,ye(s.stats)-60)/5)*25}function qc(s){return Math.round(vo(s)*.5)}function Xp(){let s=1;const t=a=>({...a,stats:{...a.stats},id:s++}),e=Li[0].map(t),n=[no(68,!0),no(69,!1),no(67,!1)].map(t),i={version:1,teamName:"우리 학교",coins:1500,players:[...e,...n],lineup:e.map(a=>a.id),formation:"vertical",tactics:{...ri},wins:0,losses:0,tutorialDone:!1,market:[],nextId:s,difficulty:"normal",targetScore:7,matchMinutes:en.defaultMatchMinutes,daily:{last:"",streak:0},rank:{rp:Hp,wins:0,losses:0},history:[],kit:"ocean",titles:0,league:null};return wh(i),i}function JS(){var e;const s=De.get(Wp,null);if(s&&s.version===1&&Array.isArray(s.players)&&((e=s.lineup)==null?void 0:e.length)===7)return s.tactics={...ri,...s.tactics??{}},s.rank=s.rank??{rp:Hp,wins:0,losses:0},s.matchMinutes=s.matchMinutes??en.defaultMatchMinutes,s.daily=s.daily??{last:"",streak:0},s.history=s.history??[],s.kit=s.kit??"ocean",s.titles=s.titles??0,s.league=s.league??null,s;const t=Xp();return is(t),t}function is(s){De.set(Wp,s)}function QS(){const s=Xp();return is(s),s}function bh(s,t){return s.players.find(e=>e.id===t)}function Di(s){return s.lineup.map(t=>bh(s,t)).filter(t=>t!==void 0)}function Gl(s){return s.players.filter(t=>!s.lineup.includes(t.id))}function Ks(s){const t=Di(s);return Math.round(t.reduce((e,n)=>e+ye(n.stats),0)/Math.max(1,t.length))}function tb(s,t,e){const n=s.lineup.indexOf(t),i=s.lineup.indexOf(e);n>=0&&i>=0?[s.lineup[n],s.lineup[i]]=[s.lineup[i],s.lineup[n]]:n>=0?s.lineup[n]=e:i>=0&&(s.lineup[i]=t)}function eb(s){const t=r=>r.accuracy*1.2+r.distance+r.catch*.4+r.stamina*.3,e=r=>r.speed*1.2+r.jump+r.catch+r.defense*.6+r.stamina*.3,n=[...s.players],i=n.sort((r,o)=>t(o.stats)-t(r.stats)).splice(0,3),a=n.sort((r,o)=>e(o.stats)-e(r.stats)).splice(0,4);s.lineup=[...i,...a].map(r=>r.id)}function wh(s){s.market=[];for(let t=0;t<8;t++){const n=Math.random()<.15?82+Math.random()*7:60+Math.random()*18,i=Math.random()<.45?oi[0]:oi[1+Math.floor(Math.random()*(oi.length-1))];s.market.push({...no(n,Math.random()<.45,i),id:s.nextId++})}}function nb(s,t){const e=s.market.findIndex(a=>a.id===t);if(e<0)return"이미 팔린 선수입니다";const n=s.market[e],i=vo(n);return s.players.length>=za?`선수단이 가득 찼습니다 (최대 ${za}명). 먼저 방출하세요.`:s.coins<i?"코인이 부족합니다":(s.coins-=i,s.players.push(n),s.market.splice(e,1),null)}function ib(s,t){if(s.lineup.includes(t))return"선발 선수는 방출할 수 없습니다. 먼저 후보와 바꾸세요.";if(s.players.length<=Af)return`선수는 최소 ${Af}명이 필요합니다`;const e=bh(s,t);return e?(s.coins+=qc(e),s.players=s.players.filter(n=>n.id!==t),null):"선수를 찾을 수 없습니다"}function sb(s){const t=s==="easy"?-10:s==="hard"?8:0;return Yp(fS(),qp+t)}const qp=Math.round(Li[1].reduce((s,t)=>s+ye(t.stats),0)/Li[1].length);function Yp(s,t){const e=t-qp,n=new Set,i=Li[1].map(a=>{const r={...a.stats};Object.keys(r).forEach(l=>r[l]=$p(r[l]+e));let o=Wc(s.nation);for(let l=0;l<8&&n.has(o);l++)o=Wc(s.nation);return n.add(o),{name:o,number:a.number,stats:r,nation:s.nation.id}});return{name:s.name,nation:s.nation,players:i}}function Rf(s,t,e,n){const a=[{label:s?"승리 보상":"참가 보상",coins:Math.round((s?300:100)*(n==="easy"?.8:n==="hard"?1.3:1))},{label:`득점 ${t}점`,coins:t*20},{label:`스피릿 점수 ${e}`,coins:e*10}];return{lines:a,total:a.reduce((r,o)=>r+o.coins,0)}}const Yc=[100,150,200,250,300,400,700],jp=s=>`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`;function Kp(){return jp(new Date)}function Zp(s){const[t,e,n]=s.split("-").map(Number);return jp(new Date(t,e-1,n-1))}function Jp(s,t=Kp()){let e=s.daily.streak;const n=s.daily.last!==t;n&&(e=s.daily.last===Zp(t)?e+1:1);const i=(Math.max(1,e)-1)%Yc.length+1;return{claimable:n,day:i,coins:Yc[i-1]}}function ab(s,t=Kp()){const e=Jp(s,t);return e.claimable?(s.daily={last:t,streak:s.daily.last===Zp(t)?s.daily.streak+1:1},s.coins+=e.coins,e.coins):0}const nn=[{label:"5부 리그",ovr:66,skill:.75,prize:[800,500,200]},{label:"4부 리그",ovr:71,skill:.88,prize:[1200,800,300]},{label:"3부 리그",ovr:75,skill:1,prize:[1800,1200,450]},{label:"2부 리그",ovr:79,skill:1.12,prize:[2600,1700,650]},{label:"1부 리그",ovr:84,skill:1.25,prize:[4e3,2500,1e3]}],us=8,Ci=us-1,_o=2,jc=2;function Qp(s,t,e){const n=nn[t],i=oi.flatMap(o=>o.schools.map(l=>({name:l,nation:o.id}))),a={win:0,loss:0,gf:0,ga:0},r=[{name:"",nation:"KOR",ovr:e,...a}];for(;r.length<us;){const[o]=i.splice(Math.floor(Math.random()*i.length),1);r.push({...o,ovr:Math.round(n.ovr-4+8*(r.length-1)/(us-2)),...a})}return{season:s,div:t,round:0,teams:r,last:[]}}function Th(s){const t=us-1,e=[[0,(s+t-1)%t+1]],n=i=>((s+i)%t+t)%t+1;for(let i=1;i<us/2;i++)e.push([n(t-1+i),n(t-1-i)]);return e}function tm(s){return s.round<Ci?s.teams[Th(s.round)[0][1]]:null}function em(s){return s.teams.map((t,e)=>e).sort((t,e)=>{const n=s.teams[t],i=s.teams[e];return i.win-n.win||i.gf-i.ga-(n.gf-n.ga)||i.gf-n.gf||t-e})}const Kc=s=>em(s).indexOf(0)+1;function Cf(s,t,e,n,i){const a=s.teams[t],r=s.teams[e];a.gf+=n,a.ga+=i,r.gf+=i,r.ga+=n,n>i?(a.win++,r.loss++):(r.win++,a.loss++),s.last.push([t,e,n,i])}function rb(s,t,e,n){if(s.round>=Ci)return;const i=Th(s.round);s.last=[],Cf(s,0,i[0][1],t,e);for(const[a,r]of i.slice(1)){const o=Math.random()<.5+(s.teams[a].ovr-s.teams[r].ovr)*.04,l=Math.floor(Math.random()*n);Cf(s,a,r,o?n:l,o?l:n)}s.round++}function nm(s){if(s.round<Ci)return null;const t=Kc(s),e=nn[s.div].prize,n=t<=_o&&s.div<nn.length-1,i=t>us-jc&&s.div>0,a=n?1:i?-1:0;return{rank:t,move:a,coins:t===1?e[0]:t<=_o?e[1]:i?0:e[2],champion:t===1,nextDiv:s.div+a}}function ob(s){s.league||(s.league=Qp(1,0,Ks(s)))}function lb(s){const t=s.league&&tm(s.league);return!s.league||!t?null:{opp:Yp({name:t.name,nation:Ii(t.nation)},t.ovr),skill:nn[s.league.div].skill}}function cb(s,t,e){s.league&&rb(s.league,t[0],t[1],e)}function hb(s){const t=s.league&&nm(s.league);return!s.league||!t?null:(s.coins+=t.coins,t.champion&&s.titles++,s.league=Qp(s.league.season+1,t.nextDiv,Ks(s)),t)}const xo=20;function im(s){return Math.round(30*Math.pow(1.05,s-60)/5)*5}function ub(s,t,e){const n=bh(s,t);if(!n||!(e in n.stats))return"선수를 찾을 수 없습니다";if((n.trained??0)>=xo)return`이 선수는 훈련을 모두 마쳤습니다 (${xo}번)`;if(n.stats[e]>=99)return"이미 최고 능력치입니다";const i=im(n.stats[e]);return s.coins<i?"코인이 부족합니다":(s.coins-=i,n.stats[e]++,n.trained=(n.trained??0)+1,null)}const sm=320,am=400,db=.137/.26;let Un=null,Pf=!1;const ss=new dp,Wl=new qe(15,sm/am,.1,30),Lf=new Map,If=new Map;let Ei=null;const fb=[{handler:!0,disc:!0,yaw:.75,camY:1.15,lookY:1.12,dist:5.6,pose:s=>{s.holding=!0,s.chargeId="backhand",s.chargePower=.75}},{handler:!0,disc:!0,yaw:-.2,camY:1.1,lookY:1.1,dist:5.8,pose:s=>{s.holding=!0,s.chargeId="forehand",s.chargePower=.7}},{handler:!0,disc:!0,yaw:.35,camY:1.25,lookY:1.22,dist:5.2,pose:s=>{s.holding=!0,s.lookYaw=.5}},{handler:!0,disc:!0,yaw:.3,camY:1.2,lookY:1.3,dist:6.2,pose:s=>{s.holding=!0,s.chargeId="hammer",s.chargePower=.8}},{handler:!1,disc:!1,yaw:.55,camY:1,lookY:1.1,dist:5.8,pose:s=>{s.speed=6.2,s.moveFwd=1,s.sprinting=!0,s.lean=-.2,s.burst=.4}},{handler:!1,disc:!1,yaw:-.45,camY:1,lookY:1.38,dist:6.4,pose:s=>{s.reach=1,s.reachUp=1,s.reachX=.5,s.reachY=1.1,s.reachZ=.15,s.reachHand=1,s.lookPitch=.4}},{handler:!1,disc:!1,yaw:.25,camY:1.15,lookY:1.25,dist:5.6,pose:s=>{s.cheer=2}},{handler:!1,disc:!1,yaw:-.3,camY:1,lookY:1,dist:5.8,pose:s=>{s.marking=!0}}],pb={handler:!1,disc:!1,yaw:.3,camY:1.1,lookY:.92,dist:6.6,pose:()=>{}},mb={handler:!1,disc:!1,yaw:.3,camY:1.56,lookY:1.5,dist:2.1,pose:()=>{}};function gb(){if(Un)return!0;if(Pf)return!1;try{Un=new up({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),Un.setPixelRatio(1),Un.setSize(sm,am),Un.setClearColor(0,0),Un.toneMapping=th,Un.toneMappingExposure=1.05}catch{return Pf=!0,!1}ss.add(new xp(16777215,4871268,1.7));const s=new Nc(16777215,2.1);s.position.set(3,4,2);const t=new Nc(13624063,1.8);return t.position.set(-3,2.6,-1.5),ss.add(s,t),!0}function $l(s){let t=s^2654435769|0;return t=Math.imul(t^t>>>16,2246822507),t=Math.imul(t^t>>>13,3266489909),((t^t>>>16)>>>0)/4294967296}function vb(s,t=yo,e="action"){var o,l,c,h;const n=t.jersey,i=`${s.name}|${s.number}|${s.nation??""}|${t.id}|${e}`,a=If.get(i);if(a!==void 0)return a;if(!gb()||!Un)return"";let r="";try{let f=Lf.get(0);f||(f=Rp(n,0),Lf.set(0,f));const d=yh(s),u=s.stats,m=u.accuracy+u.distance>u.speed+u.jump,p=fb.filter(_=>_.handler===m),v=e==="stand"?pb:e==="head"?mb:p[Math.floor($l(d)*p.length)%p.length];ss.add(f.root),(o=f.setKit)==null||o.call(f,t),f.root.rotation.y=0,(l=f.setNumber)==null||l.call(f,s.number),(c=f.setBody)==null||c.call(f,d,Ii(s.nation).tones);const g=Np();v.pose(g);const M=14+Math.floor($l(d+7)*10);for(let _=0;_<M;_++)f.update(g,1/30);if(f.root.updateMatrixWorld(!0),v.disc){Ei||(Ei=Cp(),Ei.scale.setScalar(db));const _=new A,L=new A(0,1,0);(h=f.discPose)!=null&&h.call(f,_,L)?Ei.quaternion.setFromUnitVectors(new A(0,1,0),L.normalize()):f.handWorld(_),Ei.position.copy(_),ss.add(Ei)}const y=v.yaw+($l(d+3)-.5)*.3;Wl.position.set(Math.cos(y)*v.dist,v.camY,Math.sin(y)*v.dist),Wl.lookAt(.05,v.lookY,0),Un.render(ss,Wl),r=Un.domElement.toDataURL("image/png"),ss.remove(f.root),Ei&&ss.remove(Ei)}catch(f){console.warn("선수 사진을 그리지 못했습니다",f)}return If.set(i,r),r}const ne=s=>s.replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`);class Zs{constructor(t,e){this.profile=t,this.actions=e,this.screen="home",this.selected=null,this.notice="",this.opponentName="상대",this.result=null,this.versusState={kind:"idle"},this.ranked=!0,this.readyTab="kit",this.subSlot=null,this.marketTab="buy",this.marketFilter="all",this.marketSort="ovr";const n=document.getElementById("ui");if(!n)throw new Error("#ui 요소가 없습니다");this.root=n,this.root.addEventListener("click",i=>this.onClick(i)),this.root.addEventListener("change",i=>this.onChange(i)),this.root.addEventListener("input",i=>{const a=i.target;a.dataset.set==="volume"&&this.actions.setVolume(Number(a.value)/100)}),window.addEventListener("keydown",i=>{i.code==="Escape"&&(this.screen==="versus"&&this.versusState.kind!=="idle"||(this.screen==="league"||this.screen==="squad"||this.screen==="tactics"||this.screen==="versus"||this.screen==="market"||this.screen==="settings")&&this.show("home"))}),this.render()}get visible(){return this.screen!=="none"}show(t){this.screen==="versus"&&t!=="versus"&&this.versusState.kind!=="idle"&&this.actions.cancelRoom(),t==="versus"&&this.screen!=="versus"&&(this.versusState={kind:"idle"}),this.screen=t,this.selected=null,this.notice="",this.render()}hide(){this.show("none")}showResult(t,e,n,i=!1){this.result={r:t,reward:e,online:n,league:i},this.show("result")}setVersus(t){const e=this.versusState;if(this.versusState=t,this.screen==="versus"){if(t.kind==="ready"&&e.kind==="ready"){const n=i=>JSON.stringify({...i,left:0,count:i.count>=0,ping:0});if(n(e)===n(t)){this.patchReady(t);return}}else t.kind==="ready"&&(this.readyTab="kit",this.selected=null);this.render()}}onClick(t){const e=t.target.closest("[data-act]");if(!e)return;const n=e.dataset.act??"",i=Number(e.dataset.id),a=this.profile;this.notice="";const r=this.screen==="versus"&&this.versusState.kind==="ready"?this.versusState:null;if(!(r!=null&&r.myReady&&n!=="room-ready"&&n!=="cancel-room")){switch(n){case"room-ready":r&&this.actions.setReady(!r.myReady);return;case"rtab":this.readyTab=e.dataset.value,this.selected=null;break;case"kitpart":{const o=io(a.kit),l=e.dataset.value??"";e.dataset.key==="base"?o.base=l:e.dataset.key==="pattern"?o.pattern=Number(l):o.light=l==="1",a.kit=sn(Zc(o)).id,this.actions.save();break}case"go":if(this.screen==="result"&&(this.actions.quitToLobby(),e.dataset.to==="home"))return;this.show(e.dataset.to);return;case"league-start":ob(a),this.actions.save();break;case"league-match":this.actions.startLeagueMatch();return;case"season-end":{const o=hb(a);if(o){const l=o.move>0?`${nn[o.nextDiv].label}로 승격!`:o.move<0?`${nn[o.nextDiv].label}로 내려갑니다.`:`${nn[o.nextDiv].label}에 남습니다.`;this.notice=`${o.champion?"우승! ":""}${o.rank}위로 시즌을 마쳤습니다. ${l} 시즌 보상 ${o.coins.toLocaleString()} 코인`,this.actions.save()}break}case"train":{const o=ub(a,i,e.dataset.key);o?this.notice=o:this.actions.save();break}case"match":this.actions.startMatch();return;case"tutorial":this.actions.startTutorial();return;case"resume":this.actions.resume();return;case"host":this.actions.hostRoom(this.ranked);return;case"join":{const o=this.root.querySelector("[data-code]");this.actions.joinRoom((o==null?void 0:o.value)??"");return}case"cancel-room":this.actions.cancelRoom();return;case"ranked":this.ranked=e.dataset.value==="1";break;case"daily":{ab(a)>0&&this.actions.save();break}case"sub-out":this.subSlot=this.subSlot===i?null:i;break;case"sub-in":this.subSlot!==null&&(this.actions.substitute(this.subSlot,i),this.subSlot=null);break;case"quit":this.actions.quitToLobby();return;case"pick":{this.selected===null||this.selected===i?this.selected=this.selected===i?null:i:!a.lineup.includes(this.selected)&&!a.lineup.includes(i)?this.selected=i:(tb(a,this.selected,i),this.actions.save(),this.selected=null);break}case"mpick":this.selected=this.selected===i?null:i;break;case"mtab":this.marketTab=e.dataset.value==="sell"?"sell":"buy",this.selected=null;break;case"mfilter":this.marketFilter=e.dataset.value;break;case"msort":this.marketSort=e.dataset.value==="price"?"price":"ovr";break;case"auto":eb(a),this.selected=null,this.notice="능력치에 맞춰 선발을 짰습니다.",this.actions.save();break;case"order":{const o=a.players.find(l=>l.id===this.selected);o&&(o.orders={...jd,...o.orders,[e.dataset.key]:e.dataset.value},this.actions.save());break}case"set":if(this.applySetting(e.dataset.key??"",e.dataset.value??""),e.dataset.key==="playerModel")return;this.actions.save();break;case"formation":a.formation=e.dataset.value==="horizontal"?"horizontal":"vertical",this.actions.save();break;case"tactic":{const o=e.dataset.key;a.tactics={...a.tactics,[o]:e.dataset.value},this.actions.save();break}case"preset":{const o=Ur.find(l=>l.id===e.dataset.value);o&&(a.tactics={...o.t},this.actions.save());break}case"release":{const o=ib(a,i);o?this.notice=o:(this.selected=null,this.actions.save());break}case"buy":{const o=nb(a,i);this.notice=o??"영입 완료! 스쿼드에서 선발로 올릴 수 있습니다.",o||(this.selected=null,this.actions.save());break}case"refresh":a.coins<Vl?this.notice="코인이 부족합니다":(a.coins-=Vl,wh(a),this.actions.save());break;case"reset":if(e.dataset.confirm==="1"){this.actions.resetData(),this.show("home");return}e.dataset.confirm="1",e.textContent="정말 초기화할까요? 한 번 더 누르면 지워집니다";return}this.render(),r&&this.actions.roomSetup()}}onChange(t){const e=t.target,n=e.dataset.set;n&&this.applySetting(n,e.value)&&n!=="playerModel"&&(this.actions.save(),n!=="volume"&&this.render())}applySetting(t,e){const n=this.profile;switch(t){case"quality":this.actions.setQuality(e);break;case"cameraView":this.actions.setCameraView(e==="behind"?"behind":"side");break;case"playerModel":this.actions.setPlayerModel(e==="simple"?"simple":"glb");break;case"hudScale":this.actions.setHudScale(e);break;case"volume":this.actions.setVolume(Math.max(0,Math.min(1,Number(e)/100)));break;case"target":n.targetScore=Number(e);break;case"minutes":n.matchMinutes=Number(e);break;case"difficulty":n.difficulty=e;break;case"teamName":n.teamName=e.trim().slice(0,12)||"우리 학교";break;default:return!1}return!0}render(){if(this.root.className=`screen-${this.screen}`,this.root.hidden=this.screen==="none",this.screen==="none"){this.root.innerHTML="";return}const t=this.screen==="home"?this.home():this.screen==="league"?this.league():this.screen==="squad"?this.squad():this.screen==="tactics"?this.tactics():this.screen==="versus"?this.versus():this.screen==="market"?this.market():this.screen==="settings"?this.settings():this.screen==="result"?this.resultView():this.pause();this.root.innerHTML=t}topBar(){const t=this.profile;return`
      <header class="topbar">
        <div class="logo"><i class="disc"></i><span>ULTIMATE<b>3D</b></span></div>
        <nav class="tabs">
          ${[["home","홈"],["league","리그"],["squad","스쿼드"],["tactics","전술"],["versus","친구 대전"],["market","이적시장"],["settings","설정"]].map(([n,i])=>`<button class="${this.screen===n?"on":""}" data-act="go" data-to="${n}">${i}</button>`).join("")}
        </nav>
        <div class="wallet">
          <div class="club">
            <i class="crest">${ne(t.teamName.slice(0,1))}</i>
            <span><b>${ne(t.teamName)}</b><small>${t.wins}승 ${t.losses}패 · 팀 종합 ${Ks(t)}</small></span>
          </div>
          <span class="coins"><i></i>${t.coins.toLocaleString()}</span>
        </div>
      </header>`}tier(t){return t>=87?"elite":t>=80?"gold":t>=70?"silver":"bronze"}face(t,e="",n=sn(this.profile.kit),i="action"){const a=vb(t,n,i);return a?`<img class="face ${e}" src="${a}" alt="" draggable="false" />`:`<i class="face none ${e}">${t.number}</i>`}flag(t){const e=Ii(t.nation),n=100/e.colors.length,i=e.colors.map((a,r)=>`${a} ${r*n}% ${(r+1)*n}%`).join(", ");return`<span class="pc-flag" title="${e.label}"><i style="background:linear-gradient(90deg, ${i})"></i>${e.id}</span>`}card(t,e={}){const n=t.stats,i=ye(n),a=xb.map(r=>`<span><b>${n[Zi[r][0]]}</b>${Zi[r][2]}</span>`).join("");return`
      <div class="pcard tier-${this.tier(i)} ${e.big?"big":""}">
        <div class="pc-shine"></div>
        ${this.face(t,"pc-art")}
        <div class="pc-top">
          <b class="pc-ovr">${i}</b>
          <span class="pc-pos">${Jn(n)?"핸들러":"커터"}</span>
          ${this.flag(t)}
          <span class="pc-num">${t.number}</span>
        </div>
        <div class="pc-foot">
          <div class="pc-name">${ne(t.name)}</div>
          <div class="pc-stats">${a}</div>
        </div>
      </div>`}radar(t,e){const r=(u,m)=>{const p=(-90+u*60)*(Math.PI/180);return[130+Math.cos(p)*74*m,112+Math.sin(p)*74*m]},o=u=>.2+.8*Math.max(0,Math.min(1,(u-40)/59)),l=u=>Zi.map(([m],p)=>r(p,o(u[m])).map(v=>v.toFixed(1)).join(",")).join(" "),c=[.25,.5,.75,1].map(u=>`<polygon class="ring" points="${Zi.map((m,p)=>r(p,u).map(v=>v.toFixed(1)).join(",")).join(" ")}" />`).join(""),h=Zi.map((u,m)=>`<line class="ring" x1="130" y1="112" x2="${r(m,1)[0].toFixed(1)}" y2="${r(m,1)[1].toFixed(1)}" />`).join(""),f=Zi.map(([u,m],p)=>{const[v,g]=r(p,1.27),M=e?t[u]-e[u]:0,y=M>=3?"up":M<=-3?"down":"";return`<text x="${v.toFixed(1)}" y="${(g-3).toFixed(1)}" text-anchor="middle" class="rl">${m}</text>
              <text x="${v.toFixed(1)}" y="${(g+12).toFixed(1)}" text-anchor="middle" class="rv ${y}">${t[u]}</text>`}).join(""),d=Zi.map(([u],m)=>{const[p,v]=r(m,o(t[u]));return`<circle class="dot" cx="${p.toFixed(1)}" cy="${v.toFixed(1)}" r="2.6" />`}).join("");return`
      <svg class="radar" viewBox="0 0 260 226" role="img" aria-label="능력치 그래프">
        ${c}${h}
        ${e?`<polygon class="cmp" points="${l(e)}" />`:""}
        <polygon class="area" points="${l(t)}" />
        ${d}${f}
      </svg>`}average(t){if(t.length===0)return;const e=["speed","jump","catch","accuracy","distance","defense","stamina"],n={};for(const i of e)n[i]=Math.round(t.reduce((a,r)=>a+r.stats[i],0)/t.length);return n}key(t,e){return`<span class="keyhint"><kbd>${t}</kbd>${e}</span>`}home(){const t=this.profile,e=[...Di(t)].sort((i,a)=>ye(a.stats)-ye(i.stats))[0],n=(i,a,r,o,l="")=>`
      <button class="tile ${l}" ${i}>
        <small class="en">${a}</small><b>${r}</b><span>${o}</span>
      </button>`;return`
      ${this.topBar()}
      <main class="home">
        <section class="tiles">
          <button class="tile hero" data-act="match">
            <small class="en">QUICK MATCH</small>
            <b>빠른 경기</b>
            <span>AI 상대 · ${t.matchMinutes>0?`${t.matchMinutes}분 · `:""}${t.targetScore}점 선취 · ${_b[t.difficulty]}</span>
            <em>경기 시작 ▶</em>
          </button>
          <button class="tile" data-act="go" data-to="league">
            <small class="en">LEAGUE</small>
            <b>${t.league?nn[t.league.div].label:"리그"}</b>
            <span>${t.league?t.league.round<Ci?`시즌 ${t.league.season} · ${t.league.round+1}/${Ci}라운드 · 현재 ${Kc(t.league)}위`:"시즌이 끝났습니다 · 보상 받기":"8팀 시즌 · 승격과 강등"}</span>
          </button>
          <button class="tile" data-act="go" data-to="versus">
            <small class="en">VERSUS</small>
            <b>친구 대전</b>
            <span>방 코드로 1대1 · ${Ki(t.rank.rp).label} ${t.rank.rp} RP</span>
          </button>
          ${this.dailyTile()}
          ${n('data-act="tutorial"',"TUTORIAL","튜토리얼",t.tutorialDone?"다시 연습하기":`완료 보상 ${Gp} 코인`,t.tutorialDone?"":"new")}
          ${n('data-act="go" data-to="squad"',"SQUAD","스쿼드","선발 7명과 후보")}
          ${n('data-act="go" data-to="tactics"',"TACTICS","전술","대형 · 공격 · 수비")}
          ${n('data-act="go" data-to="market"',"TRANSFER","이적시장","선수 영입 · 방출")}
        </section>
        <aside class="feature">
          <div class="star">
            <small class="en">STAR PLAYER</small>
            ${e?this.card(e,{big:!0}):""}
          </div>
          <div class="clubbox">
            <small class="en">MY CLUB</small>
            <b class="cb-name">${ne(t.teamName)}</b>
            <div class="cb-nums">
              <span><b>${Ks(t)}</b>팀 종합</span>
              <span><b>${t.wins}</b>승</span>
              <span><b>${t.losses}</b>패</span>
              <span><b>${t.wins+t.losses>0?Math.round(t.wins/(t.wins+t.losses)*100)+"%":"-"}</b>승률</span>
            </div>
            <div class="cb-rank" style="--tier:${Ki(t.rank.rp).color}"><span class="tierbadge">${Ki(t.rank.rp).label}</span><b>${t.rank.rp} RP</b></div>
            <small class="en">RECENT</small>
            <div class="form5">${t.history.length?t.history.slice(0,5).map(i=>`<i class="${i.win?"w":"l"}" title="${ne(i.opp)}"><b>${i.win?"승":"패"}</b>${i.score[0]}:${i.score[1]}</i>`).join(""):'<span class="dim small">아직 치른 경기가 없습니다.</span>'}</div>
          </div>
        </aside>
      </main>
      <footer class="keys">
        ${this.key("방향키","이동 · 조준")}${this.key("S","백핸드")}${this.key("D","포핸드")}${this.key("A","헉")}${this.key("W","해머")}${this.key("E","달리기")}${this.key("Space","점프")}${this.key("H","경기 중 조작법")}
      </footer>`}dailyTile(){const t=Jp(this.profile),e=Yc.map((n,i)=>{const a=i+1;return`<i class="${a<t.day||a===t.day&&!t.claimable?"got":a===t.day?"today":""}"><u>${a}일</u>${n}</i>`}).join("");return`
      <button class="tile wide daily ${t.claimable?"new":""}" data-act="daily" ${t.claimable?"":"disabled"}>
        <small class="en">DAILY</small>
        <b>출석 보상</b>
        <span>${t.claimable?`${t.day}일차 · 눌러서 ${t.coins} 코인 받기`:"오늘 보상을 받았습니다 · 내일 또 오세요"}</span>
        <div class="days">${e}</div>
      </button>`}spots(){const t=[[50,80],[22,86],[78,86]],e=this.profile.formation==="horizontal"?[[14,46],[38,46],[62,46],[86,46]]:[[39,62],[61,51],[39,39],[61,27]];return[...t,...e]}squad(){const t=this.profile,e=Di(t),n=Gl(t),i=this.selected!==null?t.players.find(c=>c.id===this.selected):void 0,a=i!==void 0&&!t.lineup.includes(i.id),r=this.spots(),o=e.map((c,h)=>{const f=ye(c.stats),d=Jn(c.stats)!==h<3,u=c.orders&&(c.orders.attack!=="team"||c.orders.defense!=="team");return`
          <button class="token tier-${this.tier(f)} ${this.selected===c.id?"sel":""}" data-act="pick" data-id="${c.id}"
            style="left:${r[h][0]}%;top:${r[h][1]}%" ${d?`title="${h<3?"핸들러 자리에 커터형 선수":"커터 자리에 핸들러형 선수"}"`:""}>
            <span class="t-face">${this.face(c,"",void 0,"head")}</span>
            <span class="t-ovr">${f}</span>
            ${d?'<span class="t-warn">!</span>':""}
            ${u?'<span class="t-ord">전술</span>':""}
            <span class="t-name">${ne(c.name)}</span>
          </button>`}).join(""),l=n.map(c=>{const h=ye(c.stats);return`
          <button class="brow tier-${this.tier(h)} ${this.selected===c.id?"sel":""}" data-act="pick" data-id="${c.id}">
            <span class="b-face">${this.face(c,"",void 0,"head")}</span>
            <span class="t-ovr">${h}</span>
            <span class="name">${ne(c.name)}<small>${Jn(c.stats)?"핸들러형":"커터형"} · ${c.number}번</small></span>
          </button>`}).join("");return`
      ${this.topBar()}
      <main class="cols squad">
        <section class="panel pitchwrap">
          <h3><span><small class="en">STARTING 7</small>선발</span><em>팀 종합 ${Ks(t)}</em></h3>
          <div class="pitch"><i class="ez">공격 방향 ▲ 엔드존</i><i class="zone c">커터</i><i class="zone h">핸들러</i>${o}</div>
          <div class="pitchbar">
            <button data-act="auto">추천 선발</button>
            <span class="dim small">한 명을 고른 뒤 다른 선수를 누르면 자리가 바뀝니다.</span>
          </div>
        </section>
        <section class="panel benchwrap">
          <h3><span><small class="en">BENCH</small>후보</span><em>${t.players.length} / ${za}명</em></h3>
          <div class="benchlist">${l||'<p class="dim">후보 선수가 없습니다. 이적시장에서 영입하세요.</p>'}</div>
        </section>
        <section class="panel detail">
          ${i?this.playerDetail(i,a):'<h3><span><small class="en">PLAYER</small>선수 정보</span></h3><p class="dim">선수를 누르면 사진과 능력치 그래프, 개인 전술이 보입니다.<br /><br />핸들러 자리에는 던지기가 좋은 선수, 커터 자리에는 빠르고 잘 잡는 선수가 어울립니다. 어울리지 않는 자리에 선 선수에는 <b class="warn">!</b> 표시가 붙습니다.</p>'}
          ${this.notice?`<p class="notice">${ne(this.notice)}</p>`:""}
        </section>
      </main>`}training(t){const e=xo-(t.trained??0);return`
      <div class="orders train">
        <h4><small class="en">TRAINING</small>훈련 <em>남은 횟수 ${e} / ${xo}</em></h4>
        <div class="trows">${[["speed","스피드"],["jump","점프"],["catch","캐치"],["accuracy","정확도"],["distance","거리"],["defense","수비"],["stamina","스태미나"]].map(([i,a])=>{const r=t.stats[i],o=im(r),l=e<=0||r>=99||this.profile.coins<o;return`<button data-act="train" data-id="${t.id}" data-key="${i}" ${l?"disabled":""}><span>${a}</span><b>${r}${r<99?` → ${r+1}`:""}</b><em><i class="coin"></i>${r<99?o:"최고"}</em></button>`}).join("")}</div>
        <p class="dim small">누를 때마다 반드시 1 오릅니다. 실패하거나 내려가는 일은 없습니다.</p>
      </div>`}league(){const t=this.profile,e=t.league,n=[...nn].map((h,f)=>`<li class="${(e==null?void 0:e.div)===f?"on":""}"><b>${h.label}</b><span>상대 평균 종합 ${h.ovr}</span><em><i class="coin"></i>우승 ${h.prize[0].toLocaleString()}</em></li>`).reverse().join(""),i=`
      <section class="panel lgside">
        <h3><span><small class="en">DIVISIONS</small>리그 구성</span>${t.titles?`<em>우승 ${t.titles}회</em>`:""}</h3>
        <ul class="divs">${n}</ul>
        <p class="dim small">한 시즌은 ${Ci}경기입니다. ${_o}위 안에 들면 위로 올라가고, 아래 ${jc}팀은 내려갑니다. 순위는 승수, 득실 차, 득점 순으로 정합니다.</p>
        <p class="dim small">상대의 실력은 설정의 난이도가 아니라 부에 따라 정해집니다. 도중에 나간 경기는 기록되지 않고 처음부터 다시 할 수 있습니다.</p>
      </section>`;if(!e)return`
        ${this.topBar()}
        <main class="cols">
          <section class="panel lgmain">
            <h3><span><small class="en">LEAGUE</small>학교 리그</span></h3>
            <p>여러 나라의 학교 7팀과 한 번씩 맞붙는 시즌입니다. 5부에서 시작해 1부 우승까지 올라가 보세요.</p>
            <button class="primary" data-act="league-start">시즌 시작</button>
          </section>
          ${i}
        </main>`;const a=h=>ne(h===0?t.teamName:e.teams[h].name),r=tm(e),o=nm(e),l=em(e).map((h,f)=>{const d=e.teams[h],u=d.gf-d.ga,m=f<_o&&e.div<nn.length-1?"up":f>=us-jc&&e.div>0?"down":"";return`<tr class="${h===0?"me":""} ${m}"><td>${f+1}</td><th>${a(h)}</th><td>${h===0?Ks(t):d.ovr}</td><td>${d.win}</td><td>${d.loss}</td><td>${u>0?"+":""}${u}</td></tr>`}).join(""),c=(e.last.length?e.last.map(([h,f,d,u])=>`<li class="${h===0?"me":""}"><span>${a(h)}</span><b>${d} : ${u}</b><span>${a(f)}</span></li>`):Th(e.round).map(([h,f])=>`<li class="${h===0?"me":""}"><span>${a(h)}</span><b>VS</b><span>${a(f)}</span></li>`)).join("");return`
      ${this.topBar()}
      <main class="cols">
        <section class="panel lgmain">
          <h3><span><small class="en">SEASON ${e.season}</small>${nn[e.div].label}</span><em>${Math.min(e.round+1,Ci)} / ${Ci} 라운드</em></h3>
          ${this.notice?`<p class="notice">${ne(this.notice)}</p>`:""}
          ${o?`<div class="lgnext done"><div><small>시즌 종료</small><b>${o.rank}위${o.champion?" · 우승!":""}</b><span>${o.move>0?"승격":o.move<0?"강등":"잔류"} · 시즌 보상 ${o.coins.toLocaleString()} 코인</span></div><button class="primary" data-act="season-end">보상 받고 다음 시즌</button></div>`:r?`<div class="lgnext"><div><small>다음 상대</small><b>${ne(r.name)}</b><span>${Ii(r.nation).label} · 팀 종합 ${r.ovr} · ${r.win}승 ${r.loss}패</span></div><button class="primary" data-act="league-match">경기 시작</button></div>`:""}
          <table class="lgtable"><thead><tr><td>순위</td><th>팀</th><td>종합</td><td>승</td><td>패</td><td>득실</td></tr></thead><tbody>${l}</tbody></table>
        </section>
        <div class="lgcol">
          <section class="panel lgside">
            <h3><span><small class="en">RESULTS</small>${e.last.length?"지난 라운드":"이번 라운드"}</span></h3>
            <ul class="lgresults">${c}</ul>
          </section>
          ${i}
        </div>
      </main>`}playerDetail(t,e){const n={...jd,...t.orders},i=(a,r,o)=>{var l;return`
      <div class="seg">${o.map(([c,h])=>`<button class="${c===r?"on":""}" data-act="order" data-key="${a}" data-value="${c}">${h}</button>`).join("")}</div>
      <p class="dim small">${((l=o.find(([c])=>c===r))==null?void 0:l[2])??""}</p>`};return`
      <h3><span><small class="en">PLAYER</small>${ne(t.name)}</span><em>${Ii(t.nation).label} · ${Jn(t.stats)?"핸들러형":"커터형"} · ${t.number}번</em></h3>
      <div class="dtop">
        ${this.card(t,{big:!0})}
        <div class="dside">
          ${this.radar(t.stats)}
          <div class="dfacts">
            <span><b>${of(t)}</b>cm</span>
            <span><b>${t.stats.stamina}</b>스태미나</span>
            <span><b>${vo(t).toLocaleString()}</b>몸값</span>
          </div>
        </div>
      </div>
      ${this.training(t)}
      <div class="orders">
        <h4><small class="en">INSTRUCTIONS</small>개인 전술</h4>
        <h5>공격 때</h5>
        ${i("attack",n.attack,VM)}
        <h5>수비 때</h5>
        ${i("defense",n.defense,GM)}
        <p class="dim small">개인 전술은 이 선수를 AI가 움직일 때 적용됩니다. 내가 직접 조종하는 동안에는 적용되지 않습니다.</p>
      </div>
      ${e?`<button class="danger" data-act="release" data-id="${t.id}">방출 (+${qc(t)} 코인)</button>`:""}`}tacticBoard(){const e=this.profile.tactics,n=this.spots(),i=y=>y*2,a=y=>y*3,r=NM[e.cutStyle],o=Hc[e.defense]*5,l=n.map(([y,_],L)=>`<circle class="mate" cx="${i(y)}" cy="${a(_)}" r="${L===0?8:7}" />`).join(""),c=n.slice(1).map(([y,_])=>`<circle class="foe" cx="${i(y)+7}" cy="${a(_)-6-o}" r="6" />`).join(""),h=e.force==="forehand"?-.85:e.force==="backhand"?.85:0,f=i(n[0][0]),d=a(n[0][1]),u=`<circle class="foe mark" cx="${f+Math.sin(h)*24}" cy="${d-Math.cos(h)*24}" r="6.5" />`,m=e.force==="none"?"":`<text class="lbl" x="${f+(e.force==="forehand"?52:-52)}" y="${d-20}" text-anchor="middle">열린 쪽</text>`,p=n[4],v=`<path class="cut" style="opacity:${.25+r*.75}" d="M ${i(p[0])} ${a(p[1])} Q ${i(p[0])-46} ${a(p[1])+4} ${i(p[0])-58} ${a(p[1])+52}" marker-end="url(#arr)" />`,g=n[6],M=`<path class="cut" style="opacity:${.25+(1-r)*.75}" d="M ${i(g[0])} ${a(g[1])} Q ${i(g[0])+40} ${a(g[1])-8} ${i(g[0])+34} ${a(g[1])-58}" marker-end="url(#arr)" />`;return`
      <svg class="board" viewBox="0 0 200 300" role="img" aria-label="전술 그림">
        <defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" /></marker></defs>
        <rect class="grass" x="2" y="2" width="196" height="296" rx="4" />
        <rect class="endz" x="2" y="2" width="196" height="52" rx="4" />
        <line class="ln" x1="2" y1="54" x2="198" y2="54" />
        <text class="lbl" x="100" y="32" text-anchor="middle">엔드존</text>
        ${v}${M}${c}${u}${l}
        <circle class="discdot" cx="${f+9}" cy="${d-3}" r="3.5" />
        ${m}
      </svg>`}tactics(){const t=this.profile,e=t.tactics,n=(i,a,r,o)=>{const l=o.find(([c])=>c===e[i]);return`
        <div class="tgroup">
          <h4><small class="en">${a}</small>${r}</h4>
          <div class="seg">
            ${o.map(([c,h])=>`<button class="${c===e[i]?"on":""}" data-act="tactic" data-key="${i}" data-value="${c}">${h}</button>`).join("")}
          </div>
          <p class="dim small">${l?l[2]:""}</p>
        </div>`};return`
      ${this.topBar()}
      <main class="cols">
        <section class="panel tacticpanel">
          <h3><span><small class="en">PRESET</small>전술 프리셋</span></h3>
          <div class="presets">
            ${Ur.map(i=>`<button class="${wl(i.t,e)?"on":""}" data-act="preset" data-value="${i.id}"><b>${i.label}</b><small>${i.desc}</small></button>`).join("")}
          </div>
          <div class="tgroup">
            <h4><small class="en">FORMATION</small>공격 대형</h4>
            <div class="seg">
              <button class="${t.formation==="vertical"?"on":""}" data-act="formation" data-value="vertical">세로 스택</button>
              <button class="${t.formation==="horizontal"?"on":""}" data-act="formation" data-value="horizontal">가로 스택</button>
            </div>
            <p class="dim small">${t.formation==="vertical"?"커터가 가운데 한 줄로 서서 양옆 공간으로 번갈아 뛰어나옵니다.":"커터가 옆으로 나란히 서서 앞뒤 공간을 넓게 씁니다."}</p>
          </div>
          ${n("cutStyle","BUILD-UP","공격 전개",[["under","짧은 패스","커터가 디스크 쪽으로 받으러 오는 컷을 주로 뜁니다. 안전하지만 전진이 느립니다."],["balanced","균형","짧은 컷과 깊은 컷을 섞어 뜁니다."],["deep","롱 패스","커터가 엔드존 쪽으로 깊이 뛰는 컷을 자주 뜁니다. 헉(A)으로 한 번에 노립니다."]])}
          ${n("tempo","TEMPO","공격 템포",[["slow","느리게","컷을 드물게, 대신 페이크를 꼭 넣고 뜁니다. 받을 선수가 적지만 잘 열립니다."],["normal","보통","기본 빈도로 컷을 뜁니다."],["fast","빠르게","쉬지 않고 컷을 뜁니다. 패스할 곳은 많지만 페이크가 줄어 수비가 잘 따라붙습니다."]])}
          ${n("defense","DEFENSIVE LINE","수비 간격",[["tight","밀착","맡은 상대에게 바짝 붙습니다. 짧은 패스를 잘 끊지만 뒤로 뛰는 컷에 약합니다."],["balanced","균형","한두 걸음 떨어져 따라갑니다."],["deep","뒤 지키기","엔드존 쪽으로 물러서서 긴 패스를 막습니다. 짧은 패스는 내줍니다."]])}
          ${n("force","FORCE","포스 (마커 위치)",[["none","정면","마커가 던지는 사람의 정면을 따라다니며 막습니다."],["forehand","포핸드 포스","마커가 백핸드 쪽을 막고 서서 포핸드만 던지게 만듭니다."],["backhand","백핸드 포스","마커가 포핸드 쪽을 막고 서서 백핸드만 던지게 만듭니다."]])}
        </section>
        <section class="panel boardwrap">
          <h3><span><small class="en">BOARD</small>전술판</span></h3>
          ${this.tacticBoard()}
          <p class="legend"><i class="m"></i>우리 팀 <i class="f"></i>상대 수비 <i class="a"></i>컷 방향 (진할수록 자주)</p>
          <p class="dim small">수비 간격과 포스는 우리가 수비할 때 동료 AI에게 적용됩니다. 그림의 주황 점은 그 전술로 섰을 때의 수비 위치입니다.</p>
        </section>
      </main>`}kitPicker(){const t=io(this.profile.kit),e=sn(this.profile.kit),n=i=>"#"+i.toString(16).padStart(6,"0");return`
      <div class="kitpick">
        <h4>색</h4>
        <div class="kits">${Fi.map(i=>`<button class="${i.id===t.base?"on":""}" data-act="kitpart" data-key="base" data-value="${i.id}" title="${i.label}" aria-label="${i.label}" style="--a:${n(i.jersey)};--b:${n(i.second)};--c:${n(i.shorts)}"></button>`).join("")}</div>
        <h4>무늬</h4>
        <div class="pats">${Xr.map((i,a)=>`<button class="${a===e.pattern?"on":""}" data-act="kitpart" data-key="pattern" data-value="${a}">${i}</button>`).join("")}</div>
        <h4>바탕</h4>
        <div class="seg">
          <button class="${t.light?"":"on"}" data-act="kitpart" data-key="light" data-value="0">팀 색</button>
          <button class="${t.light?"on":""}" data-act="kitpart" data-key="light" data-value="1">흰색</button>
        </div>
      </div>`}static clockText(t){return t.count>=0?"곧 시작":`${Math.floor(t.left/60)}:${String(t.left%60).padStart(2,"0")}`}static signal(t){return`<i class="bars n${t<0?0:t<60?4:t<120?3:t<220?2:1}"><u></u><u></u><u></u><u></u></i>${t<0?"측정 중":`${t}ms`}`}patchReady(t){const e=(i,a)=>{const r=this.root.querySelector(i);r&&r.innerHTML!==a&&(r.innerHTML=a)};e("[data-clock]",Zs.clockText(t)),e("[data-signal]",Zs.signal(t.ping)),e("[data-count]",t.count>0?`<b>${t.count}</b>`:"");const n=this.root.querySelector(".rclock");n&&(n.style.setProperty("--p",String(t.left/Fa.time)),n.classList.toggle("hurry",t.left<=10||t.count>=0))}readySide(t,e,n,i){const a=[...t.lineup].sort((l,c)=>ye(c.stats)-ye(l.stats))[0],r=Math.round(t.lineup.reduce((l,c)=>l+ye(c.stats),0)/t.lineup.length),o=Ki(t.rp);return`
      <section class="panel rside ${i?"me":"opp"} ${n?"ok":""}">
        <h3><span><small class="en">${i?"YOU":"OPPONENT"}</small>${ne(t.name)}</span></h3>
        <div class="rstar">${this.face(a,"",e,"stand")}</div>
        <div class="rfacts">
          <span><b>${r}</b>팀 종합</span>
          <span><b>${t.rp}</b>RP</span>
          <span class="tierbadge" style="--tier:${o.color}">${o.label}</span>
        </div>
        <p class="dim small">${ne(e.label)} · ${Xr[e.pattern]}</p>
        <p class="rstate">${n?"준비 완료":"준비 중"}</p>
      </section>`}readyRoom(t){const e=this.profile,n=sn(t.mine.kit),i=sn(t.theirs.kit),a=t.role==="host"?n:so(i,n),r=t.role==="host"?so(n,i):i,o=a.id!==n.id?"상대와 색이 비슷해서 내 팀이 다른 유니폼을 입고 뜁니다.":r.id!==i.id?"색이 비슷해서 상대 팀이 다른 유니폼을 입고 뜁니다.":"";let l;if(this.readyTab==="kit")l=`${this.kitPicker()}${o?`<p class="notice">${o}</p>`:""}`;else if(this.readyTab==="lineup"){const h=(f,d)=>`
        <button class="brow tier-${this.tier(ye(f.stats))} ${this.selected===f.id?"sel":""}" data-act="pick" data-id="${f.id}">
          <span class="t-ovr">${ye(f.stats)}</span>
          <span class="name">${ne(f.name)}<small>${d} · ${Jn(f.stats)?"핸들러형":"커터형"}</small></span>
        </button>`;l=`
        <div class="rlineup">
          <div><h4>선발</h4>${Di(e).map((f,d)=>h(f,d<3?"핸들러 자리":"커터 자리")).join("")}</div>
          <div><h4>후보</h4>${Gl(e).map(f=>h(f,"후보")).join("")||'<p class="dim small">후보가 없습니다.</p>'}</div>
        </div>
        <p class="dim small">한 명을 고른 뒤 다른 선수를 누르면 자리가 바뀝니다.</p>`}else l=`
        <h4>공격 대형</h4>
        <div class="seg">
          <button class="${e.formation==="vertical"?"on":""}" data-act="formation" data-value="vertical">세로 스택</button>
          <button class="${e.formation==="horizontal"?"on":""}" data-act="formation" data-value="horizontal">가로 스택</button>
        </div>
        <h4>전술</h4>
        <div class="rpresets">${Ur.map(h=>`<button class="${wl(h.t,e.tactics)?"on":""}" data-act="preset" data-value="${h.id}"><b>${h.label}</b><small>${h.desc}</small></button>`).join("")}</div>
        <p class="dim small">${Ur.some(h=>wl(h.t,e.tactics))?"":"지금은 전술 화면에서 직접 맞춘 전술을 쓰고 있습니다. "}내 전술은 상대 화면에 보이지 않습니다.</p>`;const c=(h,f)=>`<button class="${this.readyTab===h?"on":""}" data-act="rtab" data-value="${h}">${f}</button>`;return`
      <header class="rtop">
        <div><small class="en">MATCH SETUP</small><b>${t.ranked?"랭크전":"친선전"} 준비</b><span class="dim small">${t.targetScore}점 선취 · ${t.minutes>0?`${t.minutes}분`:"시간 제한 없음"}</span></div>
        <div class="rclock ${t.left<=10||t.count>=0?"hurry":""}" style="--p:${t.left/Fa.time}"><span data-clock>${Zs.clockText(t)}</span></div>
        <div class="rsignal"><small>통신 상태</small><span data-signal>${Zs.signal(t.ping)}</span></div>
      </header>
      <main class="ready ${t.myReady?"locked":""}">
        ${this.readySide(t.mine,a,t.myReady,!0)}
        <section class="panel redit">
          <div class="seg rtabs">${c("kit","유니폼")}${c("lineup","선발")}${c("tactics","전술")}</div>
          <div class="rbody">${l}</div>
        </section>
        ${this.readySide(t.theirs,r,t.theirReady,!1)}
      </main>
      <footer class="rbar">
        <button data-act="cancel-room">나가기</button>
        <span class="dim small">${t.myReady?t.theirReady?"둘 다 준비됐습니다.":"상대를 기다리는 중입니다. 바꿀 것이 있으면 준비를 취소하세요.":"준비 시간이 끝나면 지금 설정 그대로 시작합니다."}</span>
        <button class="primary" data-act="room-ready">${t.myReady?"준비 취소":"준비 완료"}</button>
      </footer>
      <div class="rcount" data-count aria-live="polite">${t.count>0?`<b>${t.count}</b>`:""}</div>`}versus(){const t=this.profile,e=this.versusState;if(e.kind==="ready")return this.readyRoom(e);const n=Ki(t.rank.rp),i=qS(t.rank.rp);let a;return e.kind==="hosting"?a=`
        <div class="roomcode">
          <small class="en">ROOM CODE</small>
          <b>${ne(e.code)}</b>
          <p>친구에게 이 코드를 알려 주세요. 친구가 들어오면 경기 준비 화면으로 넘어갑니다.</p>
          <p class="dim small">${this.ranked?"랭크전":"친선전"} · ${t.targetScore}점 선취 · 나는 파랑 팀</p>
        </div>
        <button data-act="cancel-room">방 닫기</button>`:e.kind==="opening"?a='<p class="waiting">방을 여는 중…</p><button data-act="cancel-room">취소</button>':e.kind==="joining"?a=`<p class="waiting">${ne(e.code)} 방에 들어가는 중…</p><button data-act="cancel-room">취소</button>`:a=`
        <div class="vsrow">
          <div class="vsbox">
            <h4><small class="en">HOST</small>방 만들기</h4>
            <div class="seg">
              <button class="${this.ranked?"on":""}" data-act="ranked" data-value="1">랭크전</button>
              <button class="${this.ranked?"":"on"}" data-act="ranked" data-value="0">친선전</button>
            </div>
            <p class="dim small">${this.ranked?"이기면 랭크 점수가 오르고 지면 내려갑니다.":"랭크 점수가 바뀌지 않습니다."} 목표 점수는 내 설정(${t.targetScore}점)을 씁니다.</p>
            <button class="primary" data-act="host">방 만들기</button>
          </div>
          <div class="vsbox">
            <h4><small class="en">JOIN</small>코드로 참가</h4>
            <input data-code maxlength="5" placeholder="방 코드 5자리" autocomplete="off" spellcheck="false" aria-label="방 코드" />
            <p class="dim small">친구가 만든 방의 코드를 넣으세요. 랭크전 여부와 목표 점수는 방장이 정합니다.</p>
            <button class="primary" data-act="join">참가</button>
          </div>
        </div>
        ${e.error?`<p class="notice">${ne(e.error)}</p>`:""}`,`
      ${this.topBar()}
      <main class="cols">
        <section class="panel versuspanel">
          <h3><span><small class="en">VERSUS</small>친구 대전</span><em>1 대 1</em></h3>
          ${a}
        </section>
        <section class="panel rankpanel">
          <h3><span><small class="en">RANK</small>내 랭크</span></h3>
          <div class="rankcard" style="--tier:${n.color}">
            <span class="tierbadge">${n.label}</span>
            <b>${t.rank.rp}<small>RP</small></b>
            <span class="dim small">랭크전 ${t.rank.wins}승 ${t.rank.losses}패${i!==null?` · 다음 등급까지 ${i} RP`:" · 최고 등급"}</span>
          </div>
          <div class="ladder">${go.map(r=>`<i class="${r.id===n.id?"on":""}" style="--tier:${r.color}"><b>${r.label}</b>${r.min}+</i>`).join("")}</div>
          <p class="dim small">친구가 들어오면 유니폼·선발·전술을 고르고, 둘 다 준비 완료를 누르면 시작합니다. 이름표와 점수판은 방장이 파랑, 참가자가 주황입니다.</p>
          <p class="dim small">경기 계산은 방장의 PC에서 합니다. 방장이 창을 닫으면 경기가 끝납니다.</p>
          <p class="dim small">랭크 점수는 이 PC에 저장됩니다.</p>
        </section>
      </main>`}market(){const t=this.profile,e=this.marketTab==="sell",n=(e?Gl(t):t.market).filter(u=>this.marketFilter==="all"||Jn(u.stats)===(this.marketFilter==="handler")),i=u=>e?qc(u):vo(u);n.sort((u,m)=>this.marketSort==="price"?i(m)-i(u):ye(m.stats)-ye(u.stats));const a=t.players.length>=za,r=n.map(u=>{const m=i(u),p=e||t.coins>=m&&!a;return`
          <div class="item ${this.selected===u.id?"sel":""}">
            <button class="cardbtn" data-act="mpick" data-id="${u.id}" aria-label="${ne(u.name)} 자세히">${this.card(u)}</button>
            <button class="buy ${p?e?"danger":"primary":""}" data-act="${e?"release":"buy"}" data-id="${u.id}" ${p?"":"disabled"}>
              <i class="coin"></i>${m.toLocaleString()} ${e?"판매":"영입"}
            </button>
          </div>`}).join(""),o=this.selected!==null?n.find(u=>u.id===this.selected):void 0,l=Di(t),c=o?Jn(o.stats)?l.slice(0,3):l.slice(3):[],h=this.average(c),f=(u,m,p)=>`<div class="seg">${p.map(([v,g])=>`<button class="${v===m?"on":""}" data-act="${u}" data-value="${v}">${g}</button>`).join("")}</div>`,d=e?"팔 수 있는 후보 선수가 없습니다. 선발 선수는 먼저 후보와 바꾸세요.":"조건에 맞는 선수가 없습니다. 새로고침하거나 경기를 치르세요.";return`
      ${this.topBar()}
      <main class="cols market">
        <section class="panel mlist">
          <h3><span><small class="en">TRANSFER MARKET</small>이적시장</span><em>선수단 ${t.players.length} / ${za}명</em></h3>
          <div class="mbar">
            ${f("mtab",this.marketTab,[["buy","영입"],["sell","판매"]])}
            ${f("mfilter",this.marketFilter,[["all","전체"],["handler","핸들러"],["cutter","커터"]])}
            ${f("msort",this.marketSort,[["ovr","종합순"],["price","가격순"]])}
            ${e?"":`<button class="refresh" data-act="refresh"><i class="coin"></i>${Vl} 새 목록</button>`}
          </div>
          ${this.notice?`<p class="notice">${ne(this.notice)}</p>`:""}
          <div class="grid">${r||`<p class="dim">${d}</p>`}</div>
          <p class="dim small">${e?"판매가는 몸값의 절반입니다.":"경기를 치를 때마다 새 선수가 올라옵니다."} 코인은 경기와 출석으로만 얻습니다. 실제 돈은 쓰지 않습니다.</p>
        </section>
        <section class="panel detail">
          ${o?`<h3><span><small class="en">SCOUT REPORT</small>${ne(o.name)}</span><em>${Ii(o.nation).label} · ${Jn(o.stats)?"핸들러형":"커터형"} · ${of(o)}cm</em></h3>
                 ${this.radar(o.stats,h)}
                 <p class="legend"><i class="a"></i>이 선수 <i class="c"></i>우리 ${Jn(o.stats)?"핸들러":"커터"} 선발 평균</p>
                 <div class="dfacts">
                   <span><b>${ye(o.stats)}</b>종합</span>
                   <span><b>${h?ye(h):"-"}</b>우리 평균</span>
                   <span><b>${o.stats.stamina}</b>스태미나</span>
                 </div>`:'<h3><span><small class="en">SCOUT REPORT</small>선수 비교</span></h3><p class="dim">카드를 누르면 능력치 그래프가 나오고, 같은 포지션의 우리 선발 평균과 겹쳐서 비교할 수 있습니다.</p>'}
        </section>
      </main>`}settings(){const t=this.profile,e=(i,a,r,o,l)=>`
      <div class="srow">
        <div><b>${i}</b>${a?`<small>${a}</small>`:""}</div>
        <div class="seg">${l.map(([c,h])=>`<button class="${c===o?"on":""}" data-act="set" data-key="${r}" data-value="${c}">${h}</button>`).join("")}</div>
      </div>`,n=Math.round(this.actions.getVolume()*100);return`
      ${this.topBar()}
      <main class="cols settings">
        <section class="panel">
          <h3><span><small class="en">MATCH</small>경기</span></h3>
          ${e("난이도","상대의 능력치와 수비 반응이 달라집니다","difficulty",t.difficulty,[["easy","쉬움"],["normal","보통"],["hard","어려움"]])}
          ${e("목표 점수","정식 규칙은 15점 선취입니다","target",String(t.targetScore),[3,5,7,11,15].map(i=>[String(i),`${i}점`]))}
          ${e("경기 시간","시계는 100분까지 빨리 흐릅니다. 시간이 다 되면 하던 포인트까지 합니다","minutes",String(t.matchMinutes),[["4","4분"],["6","6분"],["8","8분"],["10","10분"],["0","제한 없음"]])}
          ${e("경기 시점","뒤 시점에서는 방향키 위쪽이 공격 방향입니다","cameraView",this.actions.getCameraView(),[["behind","뒤에서"],["side","옆에서 (중계)"]])}
        </section>
        <section class="panel">
          <h3><span><small class="en">DISPLAY &amp; SOUND</small>화면 · 소리</span></h3>
          ${e("그래픽 품질","느리면 낮음으로 (크롬북 권장)","quality",this.actions.getQuality(),[["low","낮음"],["medium","중간"],["high","높음"]])}
          ${e("선수 모델","바꾸면 화면을 새로 불러옵니다","playerModel",this.actions.getPlayerModel(),[["glb","사람 모델"],["simple","단순 모델"]])}
          ${e("경기 중 표시 크기","점수판·안내 글씨·미니맵의 크기","hudScale",this.actions.getHudScale(),[["small","작게"],["normal","보통"],["large","크게"]])}
          <div class="srow">
            <div><b>소리 크기</b><small>관중 소리와 효과음</small></div>
            <label class="vol"><input type="range" min="0" max="100" step="5" value="${n}" data-set="volume" aria-label="소리 크기" /></label>
          </div>
          <h3 class="gap"><span><small class="en">CLUB</small>팀</span></h3>
          <div class="srow">
            <div><b>팀 이름</b><small>12자까지</small></div>
            <input class="tname" data-set="teamName" maxlength="12" value="${ne(t.teamName)}" aria-label="팀 이름" />
          </div>
          <div class="srow kitrow">
            <div><b>유니폼</b><small>${sn(t.kit).label} · ${Xr[sn(t.kit).pattern]}. 상대와 색이 비슷하면 상대가 다른 유니폼을 입습니다</small></div>
            ${this.kitPicker()}
          </div>
          <div class="srow">
            <div><b>저장 데이터</b><small>코인·선수단·전적·랭크가 모두 지워집니다</small></div>
            <button class="danger" data-act="reset">초기화</button>
          </div>
        </section>
      </main>`}resultView(){if(!this.result)return"";const{r:t,reward:e,online:n,league:i}=this.result,a=i?this.profile.league:null,r=n!=null&&n.ranked?`<p class="rpline"><span class="tierbadge" style="--tier:${Ki(n.rp).color}">${Ki(n.rp).label}</span>
           <b>${n.rp} RP</b> <em class="${n.delta>=0?"up":"down"}">${n.delta>=0?"+":""}${n.delta}</em></p>`:n?'<p class="dim small">친선전 — 랭크 점수는 바뀌지 않습니다.</p>':"";let o="";if(t.stats){const[l,c]=t.stats,h=m=>m.passes>0?Math.round(m.completed/m.passes*100)+"%":"-",f=l.possession+c.possession,d=m=>f>0?Math.round(m/f*100)+"%":"-";o=`<div class="mstats">${[["점유율",d(l.possession),d(c.possession)],["패스 성공",`${l.completed}/${l.passes}`,`${c.completed}/${c.passes}`],["패스 성공률",h(l),h(c)],["블록 · 인터셉트",l.blocks,c.blocks],["턴오버",l.turnovers,c.turnovers]].map(([m,p,v])=>`<div><b>${p}</b><span>${m}</span><b>${v}</b></div>`).join("")}</div>`}return`
      <main class="center">
        <section class="panel result ${t.win?"win":"lose"}">
          <small class="en">FULL TIME</small>
          <h1>${t.win?"승리":"패배"}</h1>
          <div class="score"><span>${ne(this.profile.teamName)}</span><b>${t.score[0]}</b><i>:</i><b>${t.score[1]}</b><span>${ne(n?n.opponent:this.opponentName)}</span></div>
          ${n!=null&&n.note?`<p class="notice">${ne(n.note)}</p>`:""}
          ${r}
          ${a?`<p class="rpline"><b>${nn[a.div].label} ${a.round}라운드</b> <em class="up">현재 ${Kc(a)}위</em></p>`:""}
          ${o}
          ${t.mvp?`<div class="mvp"><small class="en">MVP</small><b>${t.mvp.number} ${ne(t.mvp.name)}</b><span>${t.mvp.mine?ne(this.profile.teamName):n?ne(n.opponent):"상대"} · ${t.mvp.goals}득점 ${t.mvp.assists}도움 ${t.mvp.blocks}블록</span></div>`:""}
          <table>
            ${e.lines.map(l=>`<tr><td>${ne(l.label)}</td><td><i class="coin"></i>${l.coins}</td></tr>`).join("")}
            <tr class="total"><td>합계</td><td><i class="coin"></i>${e.total}</td></tr>
          </table>
          <div class="btns">
            ${a?'<button class="primary" data-act="go" data-to="league">리그 순위 보기</button>':n?"":'<button class="primary" data-act="match">다시 하기</button>'}
            <button class="${n?"primary":""}" data-act="go" data-to="home">로비로</button>
          </div>
        </section>
      </main>`}subPanel(){const t=this.actions.subInfo();if(!t)return"";const e=(a,r,o,l,c="")=>`
      <button class="subrow ${c}" data-act="${r}" data-id="${o}">
        <b>${ye(a.stats)}</b><span>${a.number} ${ne(a.name)}</span>${l}
      </button>`,n=t.field.map((a,r)=>e(a.info,"sub-out",r,a.waiting?"<em>다음 포인트 투입</em>":`<i class="stam"><i style="width:${Math.round(a.stamina)}%"></i></i>`,this.subSlot===r?"on":"")).join(""),i=t.bench.length?t.bench.map(a=>e(a,"sub-in",a.id,"",this.subSlot===null?"off":"")).join(""):'<p class="dim small">후보 선수가 없습니다.</p>';return`
      <div class="subs">
        <h4>선수 교체 <small>${this.subSlot===null?"① 내보낼 선수를 고르세요":"② 들여보낼 후보를 고르세요"} · 포인트가 끝나면 들어갑니다</small></h4>
        <div class="subcols"><div><h5>경기장 (체력)</h5>${n}</div><div><h5>후보</h5>${i}</div></div>
      </div>`}pause(){return this.actions.isOnline()?`
      <main class="center">
        <section class="panel result">
          <small class="en">MENU</small>
          <h1>메뉴</h1>
          <div class="btns col">
            <button class="primary" data-act="resume">계속하기 (Esc)</button>
            <button class="danger" data-act="quit">기권하고 나가기</button>
          </div>
          <p class="dim small">친구 대전은 멈출 수 없습니다. 이 화면이 떠 있는 동안에도 경기는 계속됩니다.<br />랭크전에서 기권하면 패배로 기록됩니다.</p>
        </section>
      </main>`:`
      <main class="center">
        <section class="panel result">
          <small class="en">PAUSED</small>
          <h1>일시정지</h1>
          <div class="btns col">
            <button class="primary" data-act="resume">계속하기 (Esc)</button>
            <button data-act="quit">로비로 나가기</button>
          </div>
          <p class="dim small">경기 중 H 키를 누르면 조작법이 보입니다.</p>
          ${this.subPanel()}
        </section>
      </main>`}}const _b={easy:"쉬움",normal:"보통",hard:"어려움"},xb=[0,5,1,4,2,3],Zi=[["speed","스피드","속도"],["accuracy","정확도","정확"],["distance","거리","거리"],["defense","수비","수비"],["catch","캐치","캐치"],["jump","점프","점프"]],rm=document.getElementById("game");if(!rm)throw new Error("#game 요소가 없습니다");UM().then(()=>{const s=new $S(rm);let t=JS(),e=null,n=[],i=!1;const a=(u=!1)=>{const m=u?lb(t):null;if(u&&!m)return;i=m!==null,d.hide(),n=Di(t);const p=m?m.opp:sb(t.difficulty);d.opponentName=`${p.name} (${p.nation.label})`,s.startMatch({lineup:n,opponents:p.players,names:[t.teamName,p.name],kits:[sn(t.kit),so(sn(t.kit),mm(p.name))],title:m&&t.league?`${nn[t.league.div].label} ${t.league.round+1}라운드`:"빠른 경기",defenseSkill:m?m.skill:t.difficulty==="easy"?.75:t.difficulty==="hard"?1.25:1,targetScore:t.targetScore,minutes:t.matchMinutes,formation:t.formation,tactics:t.tactics})},r=()=>{if(!e)return;const{link:u}=e;e=null,u.onClose=()=>{},u.onMessage=()=>{},u.close()},o=(u,m)=>{if(!u.ranked)return 0;const p=YS(t.rank.rp,u.opponent.rp,m);return t.rank.rp=Math.max(0,t.rank.rp+p),m?t.rank.wins++:t.rank.losses++,p},l=(u,m,p)=>{u.finished=!0;const v=Rf(m.win,m.score[0],m.spirit,"normal");t.coins+=v.total;const g=o(u,m.win);Ef(t,{win:m.win,score:[m.score[0],m.score[1]],opp:u.opponent.name,kind:u.ranked?"ranked":"friendly"}),is(t),d.showResult(m,v,{opponent:u.opponent.name,ranked:u.ranked,delta:g,rp:t.rank.rp,note:p})},c=()=>{const u=e;if(!u||u.finished)return;const m=s.currentResult(!0);l(u,m,"상대가 경기를 나갔습니다."),r(),s.startDemo()},h=new ZS({mySetup:()=>({name:t.teamName,lineup:Di(t).map(u=>({name:u.name,number:u.number,stats:{...u.stats},orders:u.orders?{...u.orders}:void 0,nation:u.nation})),formation:t.formation,tactics:{...t.tactics},rp:t.rank.rp,kit:t.kit}),targetScore:()=>t.targetScore,minutes:()=>t.matchMinutes,onState:u=>d.setVersus(u),onStart:u=>{r();const m=u.link;e={link:m,ranked:u.ranked,opponent:u.teams[u.role==="host"?1:0],finished:!1},m.onMessage=p=>{p.t==="bye"?c():s.onNet(p)},m.onClose=c,d.hide(),s.startOnline({role:u.role,teams:u.teams,targetScore:u.targetScore,minutes:u.minutes,send:p=>m.send(p)})}}),f=()=>{const u=e;u&&!u.finished&&(o(u,!1),is(t)),r(),s.startDemo(),d.show("home")},d=new Zs(t,{startMatch:()=>a(),startLeagueMatch:()=>a(!0),startTutorial:()=>{d.hide(),s.startTutorial(Di(t))},save:()=>is(t),setQuality:u=>s.applyQuality(u),getQuality:()=>s.quality,setCameraView:u=>s.setCameraView(u),getCameraView:()=>s.cameraView,setPlayerModel:u=>{DM(u),location.reload()},setHudScale:u=>s.setHudScale(u),getHudScale:()=>s.hudScale,getVolume:()=>Yt.getVolume(),setVolume:u=>Yt.setVolume(u),getPlayerModel:Ep,resetData:()=>{t=QS(),d.profile=t},resume:()=>{s.paused=!1,d.hide()},quitToLobby:f,hostRoom:u=>void h.host(u),joinRoom:u=>void h.join(u),cancelRoom:()=>h.cancel(),roomSetup:()=>h.setupChanged(),setReady:u=>h.setReady(u),isOnline:()=>s.online!==null,subInfo:()=>{if(!s.canSub||n.length!==7)return null;const u=s.fieldState();return{field:n.map((m,p)=>({info:m,stamina:u[p].info===m?u[p].stamina:100,waiting:u[p].info!==m})),bench:t.players.filter(m=>!n.includes(m))}},substitute:(u,m)=>{const p=t.players.find(v=>v.id===m);!p||!s.canSub||n.includes(p)||!n[u]||(n[u]=p,s.queueSub(u,p))}});s.onMatchEnd=u=>{const m=e;if(m){l(m,u),setTimeout(()=>{e===m&&r()},1500);return}const p=Rf(u.win,u.score[0],u.spirit,i?"normal":t.difficulty);t.coins+=p.total,u.win?t.wins++:t.losses++,Ef(t,{win:u.win,score:[u.score[0],u.score[1]],opp:d.opponentName,kind:i?"league":"ai"}),i&&cb(t,u.score,t.targetScore),wh(t),is(t),d.showResult(u,p,void 0,i)},s.onTutorialEnd=u=>{u&&!t.tutorialDone&&(t.tutorialDone=!0,t.coins+=Gp,is(t)),f()},s.onPauseKey=()=>{s.online?d.visible?d.hide():d.show("pause"):s.paused?(s.paused=!1,d.hide()):d.visible||(s.paused=!0,d.show("pause"))},window.addEventListener("pagehide",()=>r()),s.start()});export{Oy as $,bb as A,Ge as B,xt as C,Nc as D,Ot as E,Rb as F,wb as G,Ga as H,qu as I,Tb as J,Eb as K,Ya as L,Ab as M,Qa as N,ve as O,Pb as P,Zt as Q,ls as R,ke as S,yb as T,ae as U,kt as V,qe as W,Le as X,ap as Y,mp as Z,Uc as _,Sb as a,ro as a0,Cc as a1,co as a2,Fe as a3,Wa as a4,po as a5,qa as a6,Jt as a7,Oi as a8,Eo as a9,hi as aa,ui as ab,Mb as b,Lb as c,ha as d,Cb as e,It as f,A as g,Wu as h,Qy as i,Ib as j,Ny as k,rs as l,Po as m,qm as n,Sn as o,rn as p,nc as q,as as r,Hy as s,di as t,ho as u,mh as v,Ne as w,Ue as x,ce as y,Te as z};
