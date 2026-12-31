import random,pathlib
P=pathlib.Path(__file__).parent
random.seed(7)
emb=''.join(f'<i style="left:{random.uniform(0,1080):.0f}px;width:{(s:=random.uniform(3,9)):.1f}px;height:{s:.1f}px;animation-duration:{random.uniform(4,8):.2f}s;animation-delay:-{random.uniform(0,8):.2f}s;opacity:{random.uniform(.4,1):.2f}"></i>' for _ in range(46))
scenes=[('gratin.jpg',0.0,3.6,'جوعان؟ 🤤','قراتان بالفرماج','يخرج من الفور سخون 🧀'),
        ('fish.jpg',3.6,3.6,'','حوت مشوي على الروز','بنّة تاع الدار 🐟'),
        ('liver.jpg',7.2,3.4,'','قلية كبدة + لحم + سكالوب','مع فريت 🔥')]
def sc(img,t0,d,hook,h,sub):
    hk=f'<div class="hook" style="animation-delay:{t0+.15}s">{hook}</div>' if hook else ''
    return f'''<section class="sc" style="animation-duration:{d}s;animation-delay:{t0}s">
<div class="bg" style="background-image:url({img})"></div>{hk}
<div class="frame" style="animation-delay:{t0}s"><img src="{img}" style="animation-duration:{d+.3}s;animation-delay:{t0}s"></div>
<div class="cap"><h2 style="animation-delay:{t0+.35}s;font-size:{80 if len(h)<20 else 64}px">{h}</h2><p style="animation-delay:{t0+.6}s">{sub}</p></div></section>'''
html=f'''<!doctype html><html dir="rtl"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@500;700;800;900&family=Playfair+Display:ital,wght@1,700&display=swap" rel="stylesheet"><style>
*{{margin:0;box-sizing:border-box}}body{{width:1080px;height:1920px;overflow:hidden;background:#0a0304;font-family:Tajawal,sans-serif;color:#fff;position:relative}}
.glow{{position:absolute;inset:0;background:radial-gradient(700px 600px at 50% 0%,rgba(200,20,30,.35),transparent 70%),radial-gradient(800px 700px at 50% 100%,rgba(150,10,20,.35),transparent 70%)}}
.sc{{position:absolute;inset:0;animation-name:show;animation-fill-mode:both;animation-timing-function:linear}}
@keyframes show{{0%{{opacity:0;transform:scale(1.08)}}8%{{opacity:1;transform:scale(1)}}92%{{opacity:1;transform:scale(1)}}100%{{opacity:0;transform:scale(.97)}}}}
.bg{{position:absolute;inset:-80px;background-size:cover;background-position:center;filter:blur(46px) brightness(.32) saturate(1.3)}}
.frame{{position:absolute;left:60px;right:60px;top:430px;height:1000px;border-radius:44px;overflow:hidden;border:3px solid rgba(255,70,70,.55);box-shadow:0 0 0 10px rgba(180,20,30,.15),0 40px 120px rgba(0,0,0,.7),0 0 120px rgba(220,30,40,.35);animation:pop .7s cubic-bezier(.2,.9,.2,1) both}}
.frame img{{width:100%;height:100%;object-fit:cover;animation-name:kb;animation-timing-function:linear;animation-fill-mode:both}}
@keyframes kb{{from{{transform:scale(1.04) translateY(10px)}}to{{transform:scale(1.2) translateY(-20px)}}}}
@keyframes pop{{from{{transform:translateY(120px) scale(.9);opacity:0}}to{{transform:none;opacity:1}}}}
@keyframes up{{from{{transform:translateY(40px);opacity:0}}to{{transform:none;opacity:1}}}}
.hook{{position:absolute;top:250px;width:100%;text-align:center;font-size:84px;font-weight:900;animation:up .5s ease-out both;text-shadow:0 6px 30px rgba(0,0,0,.6)}}
.cap{{position:absolute;top:1480px;width:100%;text-align:center}}
.cap h2{{font-size:80px;font-weight:900;line-height:1.15;animation:up .5s ease-out both;text-shadow:0 6px 30px rgba(0,0,0,.7)}}
.cap p{{margin-top:18px;display:inline-block;font-size:44px;font-weight:800;background:linear-gradient(90deg,#b3121c,#e3262f);padding:12px 34px;border-radius:999px;animation:up .5s ease-out both;box-shadow:0 12px 40px rgba(200,20,30,.45)}}
.badge{{position:absolute;top:70px;left:50%;margin-left:-70px;width:140px;height:140px;border-radius:50%;overflow:hidden;border:3px solid rgba(255,80,80,.7);box-shadow:0 0 40px rgba(220,30,40,.6);z-index:5;animation:badge 14s linear both}}
@keyframes badge{{0%{{opacity:0}}3%{{opacity:1}}74%{{opacity:1}}77%{{opacity:0}}100%{{opacity:0}}}}
.badge img{{width:100%;height:100%;object-fit:cover}}
.emb{{position:absolute;inset:0;z-index:6;pointer-events:none}}
.emb i{{position:absolute;bottom:-20px;border-radius:50%;background:radial-gradient(circle,#ffd27a,#ff5a1f 45%,rgba(255,40,20,0) 70%);animation-name:rise;animation-timing-function:linear;animation-iteration-count:infinite}}
@keyframes rise{{from{{transform:translate(0,0)}}50%{{transform:translate(30px,-1000px)}}to{{transform:translate(-20px,-2000px)}}}}
.flash{{position:absolute;inset:0;background:#fff;z-index:9;animation:flash 14s linear both}}
@keyframes flash{{0%{{opacity:.0}}25.4%{{opacity:0}}25.8%{{opacity:.75}}27.5%{{opacity:0}}51.1%{{opacity:0}}51.5%{{opacity:.75}}53.2%{{opacity:0}}75.4%{{opacity:0}}75.8%{{opacity:.85}}78%{{opacity:0}}100%{{opacity:0}}}}
.end{{position:absolute;inset:0;animation:endin .6s ease-out 10.6s both;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}}
@keyframes endin{{from{{opacity:0}}to{{opacity:1}}}}
.end .lg{{width:820px;height:820px;border-radius:50%;overflow:hidden;position:relative;animation:lgin 1s cubic-bezier(.2,.9,.2,1) 10.6s both, pulse 2s ease-in-out 11.6s infinite;box-shadow:0 0 160px rgba(230,30,40,.55)}}
.end .lg img{{width:100%;height:100%}}
.end .lg:after{{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.45) 50%,transparent 65%);transform:translateX(-120%);animation:shine 1.2s ease-in-out 11.5s both}}
@keyframes lgin{{from{{transform:scale(.6);opacity:0;filter:brightness(2)}}to{{transform:none;opacity:1;filter:none}}}}
@keyframes pulse{{0%,100%{{box-shadow:0 0 120px rgba(230,30,40,.45)}}50%{{box-shadow:0 0 220px rgba(230,30,40,.8)}}}}
@keyframes shine{{to{{transform:translateX(120%)}}}}
.end .l1{{margin-top:60px;font-size:50px;font-weight:800;animation:up .5s ease-out 11.4s both}}
.end .l2{{margin-top:22px;font-size:46px;font-weight:800;color:#ff6b6b;animation:up .5s ease-out 11.8s both}}
.end .ph{{margin-top:34px;font-size:52px;font-weight:900;direction:ltr;background:linear-gradient(90deg,#b3121c,#e3262f);padding:16px 44px;border-radius:999px;animation:up .5s ease-out 12.2s both;box-shadow:0 14px 50px rgba(200,20,30,.5)}}
</style></head><body><div class="glow"></div>
{''.join(sc(*s) for s in scenes)}
<div class="end"><div class="lg"><img src="logo.jpg"></div>
<div class="l1">📍 وسط مدينة تمنراست · قدام محطة أوتول</div>
<div class="l2">🛵 التوصيل متوفر طول النهار</div>
<div class="ph">0664 79 54 50 · 0555 15 47 01</div></div>
<div class="badge"><img src="logo.jpg"></div><div class="emb">{emb}</div><div class="flash"></div></body></html>'''
(P/'ad.html').write_text(html,encoding='utf8')
