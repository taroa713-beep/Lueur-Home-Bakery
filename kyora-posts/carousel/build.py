import sys,pathlib
C=pathlib.Path(sys.argv[1])
head="""<!doctype html><html dir="rtl"><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800;900&display=swap" rel="stylesheet"><style>
*{margin:0;box-sizing:border-box}body{width:1080px;height:1350px;overflow:hidden;font-family:Tajawal,sans-serif;color:#062a52;
background:radial-gradient(700px 500px at 85% 6%,rgba(56,182,255,.22),transparent 60%),radial-gradient(600px 500px at 8% 95%,rgba(11,74,139,.14),transparent 60%),linear-gradient(180deg,#fbfdff,#e8f1fb);position:relative}
.dark{color:#fff;background:radial-gradient(800px 600px at 85% 10%,rgba(56,182,255,.35),transparent 60%),linear-gradient(165deg,#041a33,#0b3f78 55%,#062a52)}
.brand{position:absolute;top:56px;right:70px;display:flex;gap:12px;align-items:center;direction:ltr}
.mk{width:40px;height:40px;border-radius:12px;background:linear-gradient(135deg,#0b4a8b,#38b6ff);display:grid;place-items:center;color:#fff;font-weight:900;font-size:22px}
.nm{font-size:22px;letter-spacing:.3em;font-weight:800}
.num{position:absolute;top:60px;left:70px;font-size:22px;font-weight:700;opacity:.5;direction:ltr}
.tag{display:inline-block;font-size:24px;font-weight:700;color:#0b4a8b;background:#dcecfb;padding:8px 22px;border-radius:999px}
.dark .tag{background:rgba(255,255,255,.12);color:#9fdcff}
h1{font-size:72px;font-weight:900;line-height:1.15}h1 b{color:#38b6ff}
h2{font-size:58px;font-weight:900;line-height:1.15}
p.s{font-size:30px;line-height:1.5;color:#3d5573;font-weight:500}.dark p.s{color:#c9dcef}
.top{position:absolute;top:150px;right:70px;left:70px}
.laptop{position:absolute;width:900px;left:90px}
.laptop .scr{background:#0d0f14;border-radius:26px 26px 0 0;padding:16px 16px 20px}
.laptop img{display:block;width:100%;border-radius:8px}
.laptop .base{height:26px;margin:0 -50px;background:linear-gradient(#d6dce4,#9aa4b1);border-radius:0 0 30px 30px;box-shadow:0 40px 60px rgba(6,42,82,.25)}
.phone{position:absolute;width:330px;height:700px;border-radius:52px;background:#0d0f14;padding:13px;box-shadow:0 40px 80px rgba(6,42,82,.35)}
.phone img{width:100%;height:100%;object-fit:cover;object-position:top;border-radius:40px;display:block}
.strip{position:absolute;width:520px;height:820px;border-radius:30px;overflow:hidden;box-shadow:0 30px 70px rgba(6,42,82,.25);border:8px solid #fff}
.strip img{width:100%;display:block}
.chips{display:flex;flex-wrap:wrap;gap:14px;margin-top:26px}.chips span{font-size:25px;font-weight:700;background:#fff;border:1px solid rgba(11,74,139,.12);padding:12px 22px;border-radius:999px;box-shadow:0 8px 20px rgba(6,42,82,.06)}
.swipe{position:absolute;bottom:60px;left:70px;font-size:26px;font-weight:700;opacity:.75}
.cta{display:inline-block;background:#fff;color:#0b3f78;font-size:52px;font-weight:800;padding:28px 80px;border-radius:999px;box-shadow:0 20px 60px rgba(0,0,0,.3)}
</style></head><body class="{cls}"><div class="brand"><div class="mk">K</div><div class="nm">KYORA DIGITAL</div></div><div class="num">{n}/6</div>"""
slides={
1:("dark","""<div class="top" style="top:240px"><span class="tag">من أعمالنا</span><h1 style="margin-top:30px;font-size:96px">مواقع<br><b>صممناها</b><br>بإيدينا ✨</h1><p class="s" style="margin-top:30px;max-width:470px">تصميم أنيق، يخدم مليح على التيليفون، والطلبات توصلك ديراكت للواتساب.</p></div>
<div class="phone" style="left:30px;top:720px;width:290px;height:620px;transform:rotate(-6deg)"><img src="bakery_mobile.jpg"></div>
<div class="phone" style="left:235px;top:770px;width:290px;height:620px;transform:rotate(5deg)"><img src="dental_mobile.jpg"></div>
<div class="swipe" style="left:auto;right:70px">اسحب ←</div>"""),
2:("","""<div class="top"><span class="tag">01 · عيادة طب الأسنان</span><h2 style="margin-top:22px">موقع عيادة<br>هادي وراقي</h2>
<div class="chips"><span>3 لغات</span><span>حجز بالواتساب</span><span>معرض العيادة</span></div></div>
<div class="laptop" style="top:640px"><div class="scr"><img src="dental_desktop.jpg"></div><div class="base"></div></div><div class="swipe">اسحب ←</div>"""),
3:("","""<div class="top"><span class="tag">01 · عيادة طب الأسنان</span><h2 style="margin-top:22px">يخدم مليح<br>على التيليفون</h2><p class="s" style="margin-top:20px;max-width:420px">المريض يشوف الخدمات ويحجز موعدو في ثواني.</p></div>
<div class="phone" style="right:90px;top:520px"><img src="dental_mobile.jpg"></div>
<div class="strip" style="left:70px;top:470px;width:420px;height:800px"><img src="dental_full.jpg"></div><div class="swipe" style="bottom:30px">اسحب ←</div>"""),
4:("","""<div class="top"><span class="tag">02 · مخبزة منزلية</span><h2 style="margin-top:22px">Lueur Home Bakery<br>حلويات تبان بنينة</h2>
<div class="chips"><span>قائمة الحلويات</span><span>طريقة الطلب</span><span>المناسبات</span></div></div>
<div class="laptop" style="top:640px"><div class="scr"><img src="bakery_desktop.jpg"></div><div class="base"></div></div><div class="swipe">اسحب ←</div>"""),
5:("","""<div class="top"><span class="tag">02 · مخبزة منزلية</span><h2 style="margin-top:22px">الزبونة تختار<br>وتطلب من دارها</h2><p class="s" style="margin-top:20px;max-width:420px">صور الحلويات، المناسبات وطريقة الطلب في بلاصة وحدة.</p></div>
<div class="phone" style="right:90px;top:520px"><img src="bakery_mobile.jpg"></div>
<div class="strip" style="left:70px;top:470px;width:420px;height:800px"><img src="bakery_full.jpg"></div><div class="swipe" style="bottom:30px">اسحب ←</div>"""),
6:("dark","""<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:44px">
<span class="tag">مشروعك هو الجاي؟</span><h1 style="font-size:88px">حاب موقع<br><b>كيما هذا</b>؟</h1><p class="s">عيادة، مطعم، صالون ولا أي مشروع</p><div class="cta">راسلنا 📩</div><p class="s" style="font-size:28px"><span dir="ltr">@kyora_digital</span> · نخدمو مع كل الولايات 🇩🇿</p></div>"""),
}
for n,(cls,body) in slides.items():
    (C/f"s{n}.html").write_text(head.replace("{cls}",cls).replace("{n}",str(n))+body+"</body></html>",encoding="utf8")
