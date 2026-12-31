const {chromium}=require('playwright');
const OUT=process.argv[2];
(async()=>{
const b=await chromium.launch();
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
const T0=Date.now(); const marks={}; const K=3; const W=ms=>Math.round(ms*K);
const p=await c.newPage();
await p.addInitScript(()=>{window.__waUrl=null;window.open=(u)=>{window.__waUrl=u;return null;};});
await p.goto('http://localhost:8768/index.html',{waitUntil:'networkidle'});
// preload: scroll everything so lazy images + reveals load
const H=await p.evaluate(()=>document.body.scrollHeight);
for(let y=0;y<H;y+=400){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(120);}
await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(1500);
await p.addStyleTag({content:`.tapdot{position:fixed;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:rgba(255,255,255,.55);border:2px solid rgba(11,74,139,.55);box-shadow:0 4px 18px rgba(0,0,0,.25);z-index:99999;pointer-events:none;transform:scale(.4);opacity:0;transition:transform .18s ease,opacity .18s ease}.tapdot.on{transform:scale(1);opacity:1}.tapdot.press{transform:scale(.75)}`});
const smooth=async(to,ms)=>{const s=await p.evaluate(()=>scrollY),d=to-s,t0=Date.now();const e=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;for(;;){const k=Math.min(1,(Date.now()-t0)/ms);await p.evaluate(y=>scrollTo(0,y),s+d*e(k));if(k>=1)break;await new Promise(r=>setTimeout(r,15));}};
async function tap(sel){
  const bb=await (await p.$(sel)).boundingBox();
  const x=bb.x+bb.width/2,y=bb.y+bb.height/2;
  await p.evaluate(([x,y])=>{const d=document.createElement('div');d.className='tapdot';d.style.left=x+'px';d.style.top=y+'px';document.body.appendChild(d);requestAnimationFrame(()=>d.classList.add('on'));setTimeout(()=>d.classList.add('press'),220*window.K);setTimeout(()=>{d.classList.remove('on','press');setTimeout(()=>d.remove(),250*window.K)},520*window.K);},[x,y]);
  await p.waitForTimeout(W(260));
}
const fs=require('fs');fs.mkdirSync(OUT,{recursive:true});const cdp=await c.newCDPSession(p);const frames=[];
await cdp.send('Animation.enable');await cdp.send('Animation.setPlaybackRate',{playbackRate:1/K});let capOn=true;const capLoop=(async()=>{while(capOn){const ts=Date.now()/1000;try{const sy=(await cdp.send('Runtime.evaluate',{expression:'scrollY',returnByValue:true})).result.value;const r=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:90,optimizeForSpeed:true,clip:{x:0,y:sy,width:390,height:844,scale:2}});frames.push([ts,r.data]);}catch(e){}}})();
await p.waitForTimeout(300);
await p.evaluate(K=>{window.K=K},K);
marks.start=(Date.now()-T0)/1000;
await p.waitForTimeout(W(2600));                 // hero
const formY=await p.evaluate(()=>{const f=document.querySelector('[data-book-form]').closest('section');return f.getBoundingClientRect().top+scrollY-40;});
marks.scroll=(Date.now()-T0)/1000;
await smooth(formY,W(3200)); await p.waitForTimeout(W(500));
marks.form=(Date.now()-T0)/1000;
await tap('#b-name'); await p.focus('#b-name'); await p.type('#b-name','سارة بن علي',{delay:W(110)});
await p.waitForTimeout(W(250));
await tap('#b-phone'); await p.focus('#b-phone'); await p.type('#b-phone','0555 12 34 56',{delay:W(85)});
await p.waitForTimeout(W(250));
await tap('#b-service'); await p.waitForTimeout(W(250));
await p.evaluate(()=>{const s=document.querySelector('#b-service');s.value='svc4';s.dispatchEvent(new Event('change',{bubbles:true}));s.style.transition='box-shadow .3s';s.style.boxShadow='0 0 0 3px rgba(56,182,255,.6)';setTimeout(()=>s.style.boxShadow='',700*window.K);});
await p.waitForTimeout(W(800));
await p.evaluate(()=>document.activeElement&&document.activeElement.blur());
await tap('[data-book-form] button[type=submit]'); await p.click('[data-book-form] button[type=submit]');
await p.waitForTimeout(W(900));
marks.chat=(Date.now()-T0)/1000;
const url=await p.evaluate(()=>window.__waUrl);
const msg=decodeURIComponent((url||'').split('text=')[1]||'');
await p.evaluate(([msg,K])=>{
  const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  const w=document.createElement('div');
  w.innerHTML=`<style>
  #chat{position:fixed;inset:0;z-index:100000;background:#efe7de;font-family:Tajawal,system-ui,sans-serif;transform:translateY(100%);transition:transform .45s cubic-bezier(.2,.8,.2,1);display:flex;flex-direction:column;direction:rtl}
  #chat.on{transform:none}
  #chat .hd{background:#0B4A8B;color:#fff;padding:18px 16px 14px;display:flex;align-items:center;gap:12px}
  #chat .av{width:42px;height:42px;border-radius:50%;background:#fff;color:#0B4A8B;display:grid;place-items:center;font-size:22px}
  #chat .nm{font-weight:700;font-size:17px}#chat .st{font-size:12px;opacity:.8}
  #chat .body{flex:1;padding:20px 14px;display:flex;flex-direction:column;gap:10px}
  #chat .day{align-self:center;background:#fff;border-radius:8px;padding:4px 10px;font-size:12px;color:#667}
  #chat .b{align-self:flex-start;max-width:82%;background:#d9fdd3;border-radius:12px 0 12px 12px;padding:10px 12px 6px;font-size:15.5px;line-height:1.6;white-space:pre-wrap;color:#111;box-shadow:0 1px 1px rgba(0,0,0,.1);opacity:0;transform:translateY(12px) scale(.96);transition:all .35s ease}
  #chat .b.on{opacity:1;transform:none}
  #chat .tm{font-size:11px;color:#667;text-align:left;margin-top:2px}
  #chat .tm i{color:#34B7F1;font-style:normal}
  #chat .r{align-self:flex-end;background:#fff;border-radius:0 12px 12px 12px}
  #chat .bar{display:flex;gap:8px;padding:10px;background:#f0f0f0}#chat .in{flex:1;background:#fff;border-radius:22px;padding:11px 14px;color:#999;font-size:15px}#chat .snd{width:44px;height:44px;border-radius:50%;background:#0B4A8B;color:#fff;display:grid;place-items:center}
  </style><div id="chat"><div class="hd"><div class="av" style="font-weight:700">ع</div><div><div class="nm">عيادة طب الأسنان</div><div class="st">متصل الآن</div></div></div>
  <div class="body"><div class="day">اليوم</div><div class="b" id="m1">${esc(msg).replace(/(\d[\d ]*\d)/g,'<span dir="ltr" style="unicode-bidi:isolate">$1</span>')}<div class="tm">10:42 <i>✓✓</i></div></div>
  <div class="b r" id="m2">مرحبا سارة 🌸 موعدك يوم الأحد على الساعة 10:00. نتسناوك!<div class="tm">10:43</div></div></div>
  <div class="bar"><div class="in">اكتب رسالة</div><div class="snd">➤</div></div></div>`;
  document.body.appendChild(w);
  requestAnimationFrame(()=>requestAnimationFrame(()=>document.getElementById('chat').classList.add('on')));
  setTimeout(()=>document.getElementById('m1').classList.add('on'),700*window.K);
  setTimeout(()=>document.getElementById('m2').classList.add('on'),2300*K);
},[msg,K]);
await p.waitForTimeout(W(4300));
marks.end=(Date.now()-T0)/1000;
capOn=false;await capLoop;const t0=frames[0][0];const idx=[];frames.forEach(([ts,d],i)=>{const n=String(i).padStart(5,'0');fs.writeFileSync(`${OUT}/f${n}.jpg`,Buffer.from(d,'base64'));idx.push([(ts-t0)/K,`f${n}.jpg`]);});fs.writeFileSync(`${OUT}/idx.json`,JSON.stringify(idx));
console.log(JSON.stringify({marks,msg,n:frames.length}));
await c.close(); await b.close();
})();
