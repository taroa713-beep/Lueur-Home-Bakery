(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const EMAIL = 'hoggarsoleil@hotmail.com';

/* ---------- i18n ---------- */
const T = {
 nav_about:["L'agence","The agency","الوكالة"], nav_exp:["Expériences","Experiences","التجارب"], nav_circ:["Circuits","Tours","الرحلات"],
 nav_gal:["Galerie","Gallery","المعرض"], nav_contact:["Contact","Contact","اتصل بنا"], nav_book:["Réserver","Book","احجز"],
 hero_kicker:["Agence de voyages · Tamanrasset · depuis 1986","Travel agency · Tamanrasset · since 1986","وكالة سياحة · تمنراست · منذ 1986"],
 hero_cta:["Voir les circuits","See the tours","شاهد الرحلات"],
 f_where:["Circuit","Tour","الرحلة"], f_when:["Mois de départ","Departure month","شهر الانطلاق"], f_who:["Voyageurs","Travellers","المسافرون"],
 about_badge:["Notre première caravane","Our first caravan","أول قافلة لنا"], about_k:["L'agence","The agency","الوكالة"],
 about_h:["Le désert, raconté par ceux qui y sont nés.","The desert, told by those born in it.","الصحراء، يحكيها من وُلدوا فيها."],
 about_p1:["Depuis 1986, Hoggar Soleil organise des circuits à travers le Hoggar, le Tassili n'Ahaggar et le Tassili n'Ajjer, au départ de Tamanrasset ou de Djanet.","Since 1986, Hoggar Soleil has run tours across the Hoggar, the Tassili n'Ahaggar and the Tassili n'Ajjer, from Tamanrasset or Djanet.","منذ 1986، تنظّم هقار سولاي رحلات عبر الهقار وطاسيلي الهقار وطاسيلي ناجر، انطلاقاً من تمنراست أو جانت."],
 about_p2:["En 4x4, à dos de chameau, à pied ou en VTT : dunes de sable, montagnes volcaniques, aiguilles de roche et gravures rupestres. Hiver comme été.","By 4x4, by camel, on foot or by mountain bike: sand dunes, volcanic peaks, rock needles and ancient engravings. Winter and summer.","بسيارات 4×4، على ظهر الجمل، مشياً أو بالدراجة: كثبان رملية، جبال بركانية، إبر صخرية ونقوش قديمة. شتاءً وصيفاً."],
 about_lic:["Licence","Licence","الرخصة"], about_from:["Départs","Departures","الانطلاق"],
 exp_k:["Quatre façons de voyager","Four ways to travel","أربع طرق للسفر"], exp_h:["Choisissez votre rythme.","Choose your pace.","اختر إيقاعك."],
 circ_k:["Nos circuits","Our tours","رحلاتنا"], circ_h:["Huit routes, huit déserts.","Eight routes, eight deserts.","ثماني طرق، ثماني صحارى."],
 tab_all:["Tous","All","الكل"], tab_meh:["Méharée","Camel trek","بالجمال"], tab_4x4:["4x4","4x4","4×4"], tab_vtt:["VTT","Bike","دراجة"],
 st1:["Année de création","Year founded","سنة التأسيس"], st2:["Circuits","Tours","رحلات"], st3:["Façons de voyager","Ways to travel","طرق للسفر"], st4:["Jours, notre plus longue méharée","Days, our longest camel trek","يوماً، أطول رحلة بالجمال"],
 gal_k:["Galerie","Gallery","المعرض"], gal_h:["Instants capturés.","Captured moments.","لحظات خالدة."], gal_hint:["Faites glisser →","Drag →","اسحب ←"],
 sky_k:["Sous le Tropique du Cancer","Under the Tropic of Cancer","تحت مدار السرطان"],
 sky_q:["« Vous repartirez comblés, avec une seule idée en tête : revenir. »","“You will leave fulfilled, with only one idea in mind: to come back.”","«سترحلون وقلوبكم ممتلئة، وفكرة واحدة في بالكم: العودة.»"],
 ct_k:["Contact","Contact","اتصل بنا"], ct_h:["Préparons votre voyage.","Let's plan your trip.","لنحضّر رحلتك."],
 ct_p:["Le visa pour le Grand Sud passe par une agence agréée. Écrivez-nous deux à quatre semaines avant votre départ : nous nous occupons de l'invitation.","Visas for the Algerian deep south go through a licensed agency. Write to us two to four weeks before you leave: we handle the invitation.","تأشيرة الجنوب الكبير تمرّ عبر وكالة معتمدة. راسلونا قبل السفر بأسبوعين إلى أربعة أسابيع: نتكفّل بالدعوة."],
 ct_tel:["Téléphone / Fax","Phone / Fax","الهاتف / الفاكس"], ct_addr:["Adresse","Address","العنوان"],
 fm_name:["Nom","Name","الاسم"], fm_country:["Pays","Country","البلد"], fm_msg:["Message","Message","الرسالة"], fm_send:["Envoyer la demande","Send request","أرسل الطلب"],
 fm_note:["Votre demande s'ouvre dans votre messagerie, prête à envoyer.","Your request opens in your email app, ready to send.","يفتح طلبك في تطبيق البريد، جاهزاً للإرسال."],
 foot_p:["Le plaisir du voyage. Agence agréée, licence N° 028/91.","The pleasure of travel. Licensed agency, N° 028/91.","متعة السفر. وكالة معتمدة، رخصة رقم 028/91."], foot_by:["Site par","Site by","تصميم"],
 d_price:["Tarif sur demande, selon le nombre de voyageurs et la saison.","Price on request, depending on group size and season.","السعر عند الطلب، حسب عدد المسافرين والموسم."],
 d_ask:["Demander ce circuit","Ask about this tour","اطلب هذه الرحلة"], d_call:["Appeler l'agence","Call the agency","اتصل بالوكالة"],
 d_note:["","Day-by-day programme in French, as written by the agency.","البرنامج اليومي بالفرنسية، كما كتبته الوكالة."],
 days:["jours","days","أيام"], day:["Jour","Day","اليوم"], details:["Détails","Details","التفاصيل"], any:["Peu importe","Any","أي رحلة"], flexible:["Flexible","Flexible","مرن"]
};
const HERO = [
 {img:'assekrem', t:["L'Assekrem","Assekrem","الأسكرام"], s:["Le plus beau lever de soleil du Sahara, au cœur de l'Atakor.","The finest sunrise in the Sahara, in the heart of the Atakor.","أجمل شروق في الصحراء، في قلب الأتاكور."]},
 {img:'rockart', t:["Le Tassili","The Tassili","الطاسيلي"], s:["Des rochers sculptés par le vent, posés sur une mer de sable doré.","Rocks carved by the wind, resting on a sea of golden sand.","صخور نحتتها الرياح فوق بحر من الرمال الذهبية."]},
 {img:'essendilene', t:["Essendilene","Essendilene","إسنديلين"], s:["Un labyrinthe de pierre entre canyon, guelta et erg.","A stone labyrinth of canyon, guelta and erg.","متاهة صخرية بين الوادي والقلتة والعرق."]},
 {img:'tassili', t:["Le Hoggar","The Hoggar","الهقار"], s:["Montagnes volcaniques et silence absolu, depuis Tamanrasset.","Volcanic peaks and absolute silence, from Tamanrasset.","جبال بركانية وصمت مطلق، انطلاقاً من تمنراست."]}
];
const EXP = [
 {img:'meharee15', n:'01', t:["Méharée","Camel trek","بالجمال"], s:["La caravane avec nos chameliers touareg, au pas du désert.","The caravan with our Tuareg cameleers, at the desert's pace.","القافلة مع جمّالينا التوارق، على إيقاع الصحراء."], f:'meharee'},
 {img:'tefedest', n:'02', t:["4x4","4x4","4×4"], s:["Les grandes distances du Tassili, bivouac chaque soir.","The great distances of the Tassili, a new camp every night.","المسافات الكبرى في الطاسيلي، ومبيت في الخلاء كل ليلة."], f:'4x4'},
 {img:'assekrem', n:'03', t:["Trekking","Trekking","المشي"], s:["Des balades de 30 minutes à 3 heures sur les plus beaux sites.","Walks from 30 minutes to 3 hours across the finest sites.","جولات من نصف ساعة إلى ثلاث ساعات في أجمل المواقع."], f:'all'},
 {img:'vtt', n:'04', t:["VTT","Mountain bike","الدراجة"], s:["Neuf jours de pistes à travers les montagnes du Hoggar.","Nine days of tracks through the Hoggar mountains.","تسعة أيام من المسالك عبر جبال الهقار."], f:'vtt'}
];
const GAL = ['rockart2','assekrem','rockart','essendilene','meharee15','tassili','tefedest','vtt','tadrart','mehajbat'];

let lang = localStorage.getItem('hs-lang') || 'fr';
const L = () => ({fr:0,en:1,ar:2})[lang];
const tr = k => (T[k] || [k])[L()] || T[k][0];

function applyLang(){
  const html = document.documentElement;
  html.lang = lang; html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $$('[data-t]').forEach(el => { const v = tr(el.dataset.t); if (v) el.textContent = v; });
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  buildSelects(); buildExp(); buildCards(); setHeroText(cur, false);
  localStorage.setItem('hs-lang', lang);
}
$$('.lang button').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; applyLang(); }));

/* ---------- loader ---------- */
window.addEventListener('load', () => {
  setTimeout(() => { document.body.classList.remove('is-loading'); document.body.classList.add('is-ready'); startHero(); }, RM ? 0 : 1900);
});

/* ---------- nav ---------- */
const nav = $('#nav');
addEventListener('scroll', () => nav.classList.toggle('is-solid', scrollY > 40), {passive:true});
$('#burger').addEventListener('click', e => {
  const open = document.body.classList.toggle('menu-open');
  e.currentTarget.setAttribute('aria-expanded', open);
});
$$('#navLinks a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('menu-open')));

/* ---------- hero ---------- */
const slidesEl = $('#heroSlides'), orbit = $('#orbit');
HERO.forEach((h, i) => {
  const d = document.createElement('div'); d.className = 'hero-slide' + (i ? '' : ' is-on');
  d.innerHTML = `<img src="img/${h.img}.webp" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>`;
  slidesEl.appendChild(d);
  const b = document.createElement('button'); b.className = 'orb' + (i ? '' : ' is-on'); b.type = 'button';
  b.style.setProperty('--i', i);
  b.innerHTML = `<img src="img/${h.img}-s.webp" alt="">`;
  b.addEventListener('click', () => go(i, true));
  orbit.appendChild(b);
});
let cur = 0, timer = null, playing = !RM;
const DUR = 7000;
function setHeroText(i, anim = true){
  const h = HERO[i], title = $('#heroTitle');
  const words = h.t[L()].split(' ');
  title.innerHTML = words.map(w => `<span class="w"><span>${[...w].map((c, k) => `<i style="--d:${k}">${c}</i>`).join('')}</span></span>`).join(' ');
  $('#heroSub').textContent = h.s[L()];
  if (anim) { title.classList.remove('in'); void title.offsetWidth; } title.classList.add('in');
  $('#heroNum').textContent = String(i + 1).padStart(2, '0');
  $$('.orb').forEach((o, k) => { o.classList.toggle('is-on', k === i); o.setAttribute('aria-label', HERO[k].t[L()]); });
}
function go(i, user){
  const s = $$('.hero-slide');
  s[cur].classList.remove('is-on'); s[cur].classList.add('is-off');
  setTimeout((p => () => s[p].classList.remove('is-off'))(cur), 1600);
  cur = (i + HERO.length) % HERO.length;
  s[cur].classList.add('is-on');
  setHeroText(cur);
  if (user) restart();
}
function restart(){
  clearTimeout(timer);
  const p = $('#heroProg'); p.style.transition = 'none'; p.style.transform = 'scaleX(0)';
  if (!playing) return;
  void p.offsetWidth; p.style.transition = `transform ${DUR}ms linear`; p.style.transform = 'scaleX(1)';
  timer = setTimeout(() => go(cur + 1), DUR);
}
function startHero(){ setHeroText(0); restart(); }
$('#playBtn').addEventListener('click', e => {
  playing = !playing; e.currentTarget.classList.toggle('paused', !playing);
  e.currentTarget.setAttribute('aria-label', playing ? 'Pause' : 'Play'); restart();
});
if (!playing) $('#playBtn').classList.add('paused');

/* ---------- selects ---------- */
function buildSelects(){
  const opts = `<option value="">${tr('any')}</option>` + CIRCUITS.map(c => `<option value="${c.id}">${c.t[lang]} · ${c.days} ${tr('days')}</option>`).join('');
  ['#fCircuit','#ctCircuit'].forEach(s => { const el = $(s), v = el.value; el.innerHTML = opts; el.value = v; });
  const fm = $('#fMonth'), v = fm.value, now = new Date();
  let m = `<option value="">${tr('flexible')}</option>`;
  for (let k = 0; k < 12; k++){ const d = new Date(now.getFullYear(), now.getMonth() + k, 1);
    m += `<option>${d.toLocaleDateString(lang === 'ar' ? 'ar-DZ' : lang, {month:'long', year:'numeric'})}</option>`; }
  fm.innerHTML = m; fm.value = v;
}
$('#finder').addEventListener('submit', e => {
  e.preventDefault();
  $('#ctCircuit').value = $('#fCircuit').value;
  $('[name=people]').value = parseInt($('#fPeople').value) || 6;
  const mo = $('#fMonth').value; if (mo) $('[name=msg]').value = (lang === 'fr' ? 'Départ souhaité : ' : lang === 'en' ? 'Preferred departure: ' : 'موعد الانطلاق: ') + mo;
  $('#contact').scrollIntoView({behavior: RM ? 'auto' : 'smooth'});
});

/* ---------- experiences ---------- */
function buildExp(){
  $('#expGrid').innerHTML = EXP.map(x => `
   <button class="exp-card reveal" data-f="${x.f}" type="button">
     <img src="img/${x.img}-s.webp" alt="" loading="lazy">
     <span class="exp-n">${x.n}</span>
     <span class="exp-txt"><b>${x.t[L()]}</b><small>${x.s[L()]}</small></span>
   </button>`).join('');
  $$('.exp-card').forEach(c => {
    c.addEventListener('click', () => { filter(c.dataset.f); $('#circuits').scrollIntoView({behavior: RM ? 'auto' : 'smooth'}); });
    if (!RM && matchMedia('(hover:hover)').matches) {
      c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect();
        c.style.setProperty('--rx', ((e.clientY - r.top) / r.height - .5) * -8 + 'deg');
        c.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 10 + 'deg'); });
      c.addEventListener('pointerleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
    }
  });
  observe();
}

/* ---------- circuits ---------- */
let curF = 'all';
function buildCards(){
  $('#cards').innerHTML = CIRCUITS.map(c => `
   <article class="card reveal" data-type="${c.type.join(' ')}">
     <div class="card-img"><img src="img/${c.img}-s.webp" alt="${c.t[lang]}" loading="lazy"></div>
     <span class="card-dur">${c.days} ${tr('days')}</span>
     <div class="card-body">
       <small>${c.region}</small>
       <h3>${c.t[lang]}</h3>
       <p>${c.s[lang]}</p>
       <button class="card-btn" type="button" data-id="${c.id}">${tr('details')} <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
     </div>
   </article>`).join('');
  $$('.card-btn').forEach(b => b.addEventListener('click', () => openDrawer(+b.dataset.id)));
  filter(curF, true); observe();
}
function filter(f, quiet){
  curF = f;
  $$('#tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.f === f));
  $$('.card').forEach((c, i) => {
    const show = f === 'all' || c.dataset.type.includes(f);
    c.classList.toggle('is-hidden', !show);
    if (show && !quiet && !RM) c.animate([{opacity:0, transform:'translateY(24px) scale(.97)'}, {opacity:1, transform:'none'}], {duration:600, delay:i * 50, easing:'cubic-bezier(.2,.8,.2,1)', fill:'backwards'});
  });
}
$$('#tabs button').forEach(b => b.addEventListener('click', () => filter(b.dataset.f)));

/* ---------- drawer ---------- */
const drawer = $('#drawer'); let lastFocus;
function openDrawer(id){
  const c = CIRCUITS.find(x => x.id === id), days = DAYS[id - 1];
  $('#dImg').src = `img/${c.img}.webp`; $('#dImg').alt = c.t[lang];
  $('#dTag').textContent = c.region; $('#dTitle').textContent = c.t[lang];
  $('#dMeta').textContent = c.s[lang];
  $('#dDur').textContent = `${c.days} ${tr('days')}`;
  $('#dNote').textContent = tr('d_note');
  $('#dDays').innerHTML = days.map((d, i) => `<li><b>${tr('day')} ${i + 1}</b><p lang="fr" dir="ltr">${d}</p></li>`).join('');
  $('#dAsk').onclick = () => { $('#ctCircuit').value = id; closeDrawer(); };
  lastFocus = document.activeElement;
  drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  $('.drawer-panel').scrollTop = 0; $('.drawer-x').focus();
}
function closeDrawer(){
  drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = ''; lastFocus && lastFocus.focus();
}
$$('[data-close]').forEach(b => b.addEventListener('click', closeDrawer));
addEventListener('keydown', e => {
  if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer();
  if (!drawer.classList.contains('is-open') && document.activeElement.closest && !document.activeElement.closest('input,select,textarea')) {
    if (e.key === 'ArrowRight' && scrollY < innerHeight) go(cur + 1, true);
    if (e.key === 'ArrowLeft' && scrollY < innerHeight) go(cur - 1, true);
  }
});

/* ---------- gallery rail ---------- */
const rail = $('#rail');
rail.innerHTML = GAL.map((g, i) => `<figure class="shot s${i % 3}"><img src="img/${g}${i % 3 === 1 ? '' : '-s'}.webp" alt="" loading="lazy" draggable="false"></figure>`).join('');
let down = false, sx = 0, sl = 0, moved = false;
rail.addEventListener('pointerdown', e => { down = true; moved = false; sx = e.clientX; sl = rail.scrollLeft; rail.classList.add('grab'); });
addEventListener('pointerup', () => { down = false; rail.classList.remove('grab'); });
rail.addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 3) moved = true; rail.scrollLeft = sl - dx; });

/* ---------- forms ---------- */
$('#ctForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target), c = CIRCUITS.find(x => x.id == f.get('circuit'));
  const body = `Nom: ${f.get('name')}\nPays: ${f.get('country') || '-'}\nCircuit: ${c ? c.t.fr : '-'}\nVoyageurs: ${f.get('people')}\n\n${f.get('msg') || ''}`;
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Demande de circuit' + (c ? ' · ' + c.t.fr : ''))}&body=${encodeURIComponent(body)}`;
});

/* ---------- reveal + count ---------- */
let io;
function observe(){
  if (!('IntersectionObserver' in window) || RM) { $$('.reveal').forEach(el => el.classList.add('is-in')); return; }
  io = io || new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('is-in'); io.unobserve(en.target);
    const n = en.target.querySelector('[data-count]') || (en.target.dataset.count ? en.target : null);
    if (n) count(n);
  }), {threshold:.15, rootMargin:'0px 0px -8% 0px'});
  $$('.reveal:not(.is-in)').forEach((el, i) => { el.style.setProperty('--rd', (i % 4) * 90 + 'ms'); io.observe(el); });
}
function count(el){
  const to = +el.dataset.count, from = to > 1000 ? to - 60 : 0, t0 = performance.now();
  const step = t => { const p = Math.min(1, (t - t0) / 1600), e = 1 - Math.pow(1 - p, 4);
    el.textContent = Math.round(from + (to - from) * e); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

/* ---------- parallax & drift ---------- */
if (!RM) {
  const par = $$('[data-parallax]'), ghost = $$('[data-drift]'), word = $('.foot-word');
  let ticking = false;
  const upd = () => {
    const vh = innerHeight;
    par.forEach(el => { const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      el.style.transform = `translate3d(0,${((r.top + r.height / 2) - vh / 2) * -el.dataset.parallax}px,0) scale(1.15)`; });
    ghost.forEach(el => { const r = el.parentElement.getBoundingClientRect(); el.style.transform = `translate3d(${(r.top - vh) * .25}px,0,0)`; });
    const hs = $('.hero-slide.is-on img'); if (hs && scrollY < vh) hs.parentElement.style.transform = `translate3d(0,${scrollY * .3}px,0)`;
    if (word) { const r = word.getBoundingClientRect(); word.style.backgroundPosition = `${50 + (r.top / vh) * 20}% 50%`; }
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(upd); ticking = true; } }, {passive:true});
  upd();
}

/* ---------- stars ---------- */
const cv = $('#stars'), cx = cv.getContext('2d'); let stars = [], skyOn = false;
function sizeSky(){
  const r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
  cv.width = r.width * dpr; cv.height = r.height * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  stars = Array.from({length: Math.round(r.width * r.height / 2600)}, () => ({x: Math.random() * r.width, y: Math.random() * r.height, r: Math.random() * 1.3 + .2, p: Math.random() * 6.28, s: Math.random() * .02 + .005}));
}
function drawSky(){
  const w = cv.width, h = cv.height; cx.clearRect(0, 0, w, h);
  stars.forEach(s => { s.p += s.s; cx.globalAlpha = RM ? .8 : .35 + Math.sin(s.p) * .35 + .3;
    cx.beginPath(); cx.arc(s.x, s.y, s.r, 0, 6.283); cx.fillStyle = '#fff6e5'; cx.fill(); });
  if (skyOn && !RM) requestAnimationFrame(drawSky);
}
sizeSky(); drawSky(); addEventListener('resize', () => { sizeSky(); drawSky(); });
new IntersectionObserver(([e]) => { const was = skyOn; skyOn = e.isIntersecting; if (skyOn && !was) drawSky(); }).observe(cv);

$('#yr').textContent = new Date().getFullYear();
applyLang();
})();
