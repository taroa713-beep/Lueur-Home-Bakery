const {chromium}=require('playwright');const S=process.argv[2];
const font=`<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap" rel="stylesheet">`;
const base=`*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;font-family:Tajawal,sans-serif;direction:rtl;color:#fff}`;
const cap=(t)=>`${font}<style>${base}body{background:transparent}.w{position:absolute;top:70px;left:0;right:0;text-align:center}.e{font-size:30px;letter-spacing:.35em;font-weight:500;opacity:.75;direction:ltr;margin-bottom:22px}.t{font-size:74px;font-weight:800;line-height:1.25;text-shadow:0 6px 30px rgba(0,0,0,.35)}.t b{color:#5cc8ff;font-weight:800}</style><div class="w"><div class="e">KYORA DIGITAL</div><div class="t">${t}</div></div>`;
const pages={
 bg:`${font}<style>${base}body{background:radial-gradient(900px 700px at 80% 15%,rgba(56,182,255,.35),transparent 60%),radial-gradient(800px 800px at 10% 95%,rgba(56,182,255,.22),transparent 60%),linear-gradient(165deg,#041a33,#0b3f78 55%,#062a52)}.ph{position:absolute;left:${(1080-671)/2-16}px;top:396px;width:${671+32}px;height:${1452+32}px;border-radius:78px;background:#0d0f14;box-shadow:0 0 0 3px #2b3240,0 40px 90px rgba(0,0,0,.55)}</style><div class="ph"></div>`,
 c1:cap('عيادتك تاخذ مواعيد<br><b>وأنت راقد</b> 👀'),
 c2:cap('المريض يدخل لموقعك…'),
 c3:cap('يعمّر معلوماتو<br>في <b>ثواني</b>'),
 c4:cap('والطلب يوصلك ديركت<br>في <b>الواتساب</b> ✅'),
 end:`${font}<style>${base}body{background:radial-gradient(900px 700px at 80% 15%,rgba(56,182,255,.35),transparent 60%),linear-gradient(165deg,#041a33,#0b3f78 55%,#062a52);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:46px}.e{font-size:44px;letter-spacing:.4em;font-weight:700;direction:ltr}.l{width:120px;height:3px;background:#5cc8ff}.t{font-size:82px;font-weight:800;line-height:1.3}.btn{background:#fff;color:#0b3f78;font-size:62px;font-weight:800;padding:30px 80px;border-radius:999px;box-shadow:0 20px 60px rgba(0,0,0,.35)}.s{font-size:40px;opacity:.85}</style><div class="e">KYORA DIGITAL</div><div class="l"></div><div class="t">حاب موقع كيما هذا<br>لعيادتك ولا مشروعك؟</div><div class="btn">راسلنا 📩</div><div class="s">نخدمو مع كل الولايات</div>`};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [k,h] of Object.entries(pages)){await p.setContent(`<!doctype html><html><head><meta charset="utf8"></head><body>${h}</body></html>`,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);await p.screenshot({path:`${S}/${k}.png`,omitBackground:k.startsWith('c')});}
await b.close();})();
