const {chromium}=require('playwright');const M=process.argv[2];
(async()=>{const b=await chromium.launch();
const shot=async(url,vp,name,y)=>{const p=await b.newPage({viewport:vp,deviceScaleFactor:2});const e=[];p.on('pageerror',x=>e.push(x.message));await p.goto(url);await p.waitForTimeout(3000);
 if(y!==undefined){await p.evaluate(y=>{document.documentElement.style.scrollBehavior='auto';window.scrollTo(0,y*(document.documentElement.scrollHeight-innerHeight))},y);await p.waitForTimeout(1600);}
 await p.screenshot({path:`${M}/${name}.jpg`,quality:90});if(e.length)console.log(name,e);await p.close();};
const D='file:///home/user/Lueur-Home-Bakery/dental-clinic-demo/';
const K='file:///tmp/claude-0/s/514369609556/scratchpad/bakery/Main.dc.html';
const W={width:1440,height:900};
await shot(D+'index.html',W,'d_d');await shot(D+'index.html',{width:820,height:1180},'d_t');await shot(D+'index.html',{width:390,height:844},'d_m');
await shot(D+'services.html',W,'d_1');await shot(D+'about.html',W,'d_2');await shot(D+'gallery.html',W,'d_3');await shot(D+'contact.html',W,'d_4');
await shot(K,W,'k_d');await shot(K,{width:820,height:1180},'k_t');await shot(K,{width:390,height:844},'k_m');
for(const [i,y] of [[1,.18],[2,.38],[3,.6],[4,.85]]) await shot(K,W,'k_'+i,y);
await b.close();})();
