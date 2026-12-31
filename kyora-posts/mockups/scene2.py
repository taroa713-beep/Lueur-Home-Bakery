import sys
M='/tmp/claude-0/s/514369609556/scratchpad/mock'
BRAND='<div class="brand"><img src="file:///tmp/claude-0/s/514369609556/scratchpad/mock/logo_round.png" alt=""></div>'
HEAD='''<!doctype html><html dir="rtl"><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@500;700;800;900&family=El+Messiri:wght@600;700&display=swap" rel="stylesheet"><style>
:root{--navy:#2a1038;--navy-2:#1a0a24;--blue:#5a2d6e;--sky:#c9a0e0;--ink:#fff6f5;--mut:#e3cfe6;--blush:#fbeff0}
*{margin:0;box-sizing:border-box}body{width:1080px;height:1350px;overflow:hidden;font-family:Tajawal,sans-serif;position:relative}
.brand{position:absolute;top:44px;right:60px;z-index:9}.brand img{width:132px;height:132px;display:block;border-radius:50%;box-shadow:0 14px 40px rgba(26,10,36,.35)}
.mk{width:52px;height:52px;border-radius:15px;background:linear-gradient(135deg,var(--blue),var(--sky));display:grid;place-items:center;color:#fff;font-weight:900;font-size:28px;box-shadow:0 10px 30px rgba(56,182,255,.35)}
.nm{font-size:24px;letter-spacing:.32em;font-weight:800}
.cap{position:absolute;right:70px;left:70px;bottom:64px;z-index:9}
.cap h1{font:700 64px/1.15 'El Messiri',Tajawal,sans-serif}.cap h1 b{color:var(--sky)}
.cap p{font-size:27px;font-weight:500;margin-top:12px}
.chips{display:flex;gap:12px;margin-top:20px}.chips span{font-size:22px;font-weight:700;padding:9px 20px;border-radius:99px}
.scr{background-size:cover;background-position:top center}
</style>'''
def A(site,d,t,m,title,sub):
    return HEAD+f'''<style>
body{{background:radial-gradient(60% 45% at 50% 42%,#5a2d6e 0%,transparent 70%),radial-gradient(40% 30% at 80% 75%,rgba(201,160,224,.2),transparent 70%),linear-gradient(160deg,var(--navy) 0%,var(--navy-2) 55%,#0e0514 100%);color:var(--ink)}}
.stage{{position:absolute;inset:0;perspective:2200px}}
.lap{{position:absolute;left:150px;top:230px;width:800px;transform:rotate(-8deg)}}
.lid{{background:#0b0d12;border-radius:26px 26px 8px 8px;padding:18px 18px 26px;box-shadow:0 0 0 2px #2a2f38 inset,0 60px 100px -20px rgba(0,0,0,.7)}}
.lid .scr{{height:482px;border-radius:8px;background-image:url({d})}}
.base{{height:30px;margin:0 -46px;background:linear-gradient(#e9edf2,#b9c0c9);border-radius:0 0 30px 30px;box-shadow:0 40px 60px -10px rgba(0,0,0,.6);position:relative}}
.base:before{{content:"";position:absolute;left:50%;top:0;width:140px;height:9px;margin-left:-70px;background:#9aa4b1;border-radius:0 0 10px 10px}}
.tab{{position:absolute;right:70px;top:610px;width:350px;height:490px;border-radius:30px;background:#0b0d12;padding:14px;transform:rotate(9deg);box-shadow:0 0 0 2px #39404b inset,0 50px 90px -10px rgba(0,0,0,.75)}}
.tab .scr{{height:100%;border-radius:18px;background-image:url({t})}}
.ph{{position:absolute;left:80px;top:640px;width:196px;height:420px;border-radius:38px;background:#0b0d12;padding:10px;transform:rotate(-12deg);box-shadow:0 0 0 2px #c9ced6 inset,0 0 0 5px #0b0d12,0 50px 90px -10px rgba(0,0,0,.75)}}
.ph .scr{{height:100%;border-radius:29px;background-image:url({m})}}
.ph:after{{content:"";position:absolute;top:18px;left:50%;width:62px;height:18px;margin-left:-31px;border-radius:12px;background:#000}}
.cap p{{color:var(--mut)}}.chips span{{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14)}}
</style></head><body>{BRAND}<div class="stage"><div class="lap"><div class="lid"><div class="scr"></div></div><div class="base"></div></div><div class="tab"><div class="scr"></div></div><div class="ph"><div class="scr"></div></div></div>
<div class="cap"><h1>{title}</h1><p>{sub}</p><div class="chips"><span>عربي · Français · English</span><span>ديسكتوب وتيليفون</span></div></div></body></html>'''
def B(d,panels,title,sub):
    pos=[('left:20px;top:200px;transform:rotateY(22deg) rotate(-2deg)'),('right:20px;top:200px;transform:rotateY(-22deg) rotate(2deg)'),('left:-10px;top:470px;transform:rotateY(26deg)'),('right:-10px;top:470px;transform:rotateY(-26deg)')]
    ps=''.join(f'<div class="pn scr" style="{p};background-image:url({u})"></div>' for p,u in zip(pos,panels))
    return HEAD+f'''<style>
body{{background:radial-gradient(70% 50% at 50% 45%,#fffafa 0%,#fbeff0 60%,#efd9e2 100%);color:var(--navy)}}
.stage{{position:absolute;inset:0;perspective:1600px}}
.pn{{position:absolute;width:430px;height:269px;border-radius:12px;box-shadow:0 30px 60px -18px rgba(42,16,56,.4);outline:1px solid rgba(42,16,56,.08)}}
.lap{{position:absolute;left:245px;top:420px;width:590px;z-index:5}}
.lid{{background:#d7dce3;border-radius:20px 20px 6px 6px;padding:12px 12px 18px;box-shadow:0 0 0 1px #b9c0c9 inset,0 50px 80px -20px rgba(42,16,56,.4)}}
.lid .scr{{height:356px;border-radius:6px;background-image:url({d})}}
.base{{height:250px;margin:0 -30px;background:linear-gradient(#eef1f5,#cfd5dd);clip-path:polygon(4% 0,96% 0,100% 100%,0 100%);border-radius:0 0 18px 18px;position:relative;box-shadow:0 30px 40px rgba(0,0,0,.2)}}
.keys{{position:absolute;left:9%;right:9%;top:18px;height:140px;background:repeating-linear-gradient(90deg,#2a2e35 0 34px,transparent 34px 38px),#cfd5dd;-webkit-mask:repeating-linear-gradient(#000 0 24px,transparent 24px 28px);border-radius:6px}}
.pad{{position:absolute;left:36%;right:36%;top:172px;height:66px;border-radius:8px;background:#dfe4ea;box-shadow:inset 0 0 0 1px #c3cad3}}
.cap{{text-align:center}}.cap h1 b{{color:#8a52a8}}.cap p{{color:#6b4a73}}.chips{{justify-content:center}}.chips span{{background:#fff;border:1px solid rgba(90,45,110,.15);color:var(--blue)}}
.cap{{bottom:56px}}
</style></head><body>{BRAND}<div class="stage">{ps}<div class="lap"><div class="lid"><div class="scr"></div></div><div class="base"><div class="keys"></div><div class="pad"></div></div></div></div>
<div class="cap"><h1>{title}</h1><p>{sub}</p><div class="chips"><span>عربي · Français · English</span><span>تصميم Kyora Digital</span></div></div></body></html>'''
