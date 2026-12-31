const {chromium}=require('playwright');const M=process.argv[2];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:2});
for(const n of ['e_A','y_A','e_B','y_B']){await p.goto(`file://${M}/${n}.html`);await p.waitForTimeout(1500);await p.screenshot({path:`${M}/${n}.jpg`,quality:92});}
await b.close();})();
