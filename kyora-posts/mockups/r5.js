const {chromium}=require('playwright');const M=process.argv[2];const O='/home/user/Lueur-Home-Bakery/kyora-posts/mockups/';
const N={cover:'00_couverture',e_A:'erg-ciel_appareils',e_B:'erg-ciel_pages',y_A:'dar-yasmine_appareils',y_B:'dar-yasmine_pages',d_A:'dentiste_appareils',d_B:'dentiste_pages',k_A:'lueur-bakery_appareils',k_B:'lueur-bakery_pages',h_A:'hoggar-soleil_appareils',h_B:'hoggar-soleil_pages',p_A:'prestige_appareils',p_B:'prestige_pages'};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:2});
for(const [k,v] of Object.entries(N)){await p.goto(`file://${M}/${k}.html`);await p.waitForTimeout(1200);await p.screenshot({path:O+v+'.jpg',quality:92});}
await b.close();})();
