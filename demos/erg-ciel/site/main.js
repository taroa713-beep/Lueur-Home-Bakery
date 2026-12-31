(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const EMAIL = 'bonjour@erg-et-ciel.demo';

/* ---------- i18n ---------- */
const T = {
 nav_about:["L'agence","The agency","الوكالة"], nav_exp:["Expériences","Experiences","التجارب"], nav_circ:["Circuits","Tours","الرحلات"],
 nav_gal:["Galerie","Gallery","المعرض"], nav_contact:["Contact","Contact","اتصل بنا"], nav_book:["Réserver","Book","احجز"],
 hero_kicker:["Agence de voyages · Sahara","Travel agency · Sahara","وكالة سياحة · الصحراء"],
 hero_cta:["Voir les circuits","See the tours","شاهد الرحلات"],
 f_where:["Circuit","Tour","الرحلة"], f_when:["Mois de départ","Departure month","شهر الانطلاق"], f_who:["Voyageurs","Travellers","المسافرون"],
 about_badge:["Circuits signature","Signature tours","رحلات مميزة"], about_season:["Octobre à avril","October to April","من أكتوبر إلى أفريل"], about_group:["2 à 12 voyageurs","2 to 12 travellers","من 2 إلى 12 مسافراً"], ct_addr_v:["Sahara algérien","Algerian Sahara","الصحراء الجزائرية"], about_k:["L'agence","The agency","الوكالة"],
 about_h:["Le désert, raconté par ceux qui y sont nés.","The desert, told by those born in it.","الصحراء، يحكيها من وُلدوا فيها."],
 about_p1:["Erg & Ciel imagine des voyages lents dans le Sahara : peu de voyageurs, des guides nés dans le désert et des nuits loin de toute lumière.","Erg & Ciel designs slow journeys across the Sahara: small groups, guides born in the desert and nights far from any light.","إرغ وسماء تصمّم رحلات هادئة في الصحراء: مجموعات صغيرة، أدلاء وُلدوا في الصحراء، وليالٍ بعيدة عن كل ضوء."],
 about_p2:["En 4x4, à dos de dromadaire ou à pied : dunes dorées, montagnes volcaniques, canyons et ciels étoilés.","By 4x4, by camel or on foot: golden dunes, volcanic peaks, canyons and starry skies.","بسيارات 4×4، على ظهر الجمل أو مشياً: كثبان ذهبية، جبال بركانية، أودية وسماء مرصّعة بالنجوم."],
 about_lic:["Saison","Season","الموسم"], about_from:["Groupes","Groups","المجموعات"],
 exp_k:["Quatre façons de voyager","Four ways to travel","أربع طرق للسفر"], exp_h:["Choisissez votre rythme.","Choose your pace.","اختر إيقاعك."],
 circ_k:["Nos circuits","Our tours","رحلاتنا"], circ_h:["Six routes, six déserts.","Six routes, six deserts.","ست طرق، ست صحارى."],
 tab_all:["Tous","All","الكل"], tab_meh:["Méharée","Camel trek","بالجمال"], tab_4x4:["4x4","4x4","4×4"], tab_vtt:["Randonnée","Hiking","المشي"],
 st1:["Circuits","Tours","رحلات"], st2:["Façons de voyager","Ways to travel","طرق للسفر"], st3:["Voyageurs au plus par groupe","Travellers per group at most","مسافراً كحد أقصى في المجموعة"], st4:["Langues parlées par nos guides","Languages spoken by our guides","لغات يتحدثها أدلاؤنا"],
 gal_k:["Galerie","Gallery","المعرض"], gal_h:["Instants capturés.","Captured moments.","لحظات خالدة."], gal_hint:["Faites glisser →","Drag →","اسحب ←"],
 sky_k:["Sous le Tropique du Cancer","Under the Tropic of Cancer","تحت مدار السرطان"],
 sky_q:["« Ici, la nuit ne tombe pas. Elle s'allume. »","“Here, night does not fall. It lights up.”","«هنا، الليل لا يسقط. بل يُضيء.»"],
 ct_k:["Contact","Contact","اتصل بنا"], ct_h:["Préparons votre voyage.","Let's plan your trip.","لنحضّر رحلتك."],
 ct_p:["Dites-nous vos dates et votre envie : nous vous répondons avec un programme sur mesure.","Tell us your dates and what you dream of: we reply with a tailor-made programme.","أخبرونا بتواريخكم وبما تحلمون به: نردّ عليكم ببرنامج على المقاس."],
 ct_tel:["WhatsApp","WhatsApp","واتساب"], ct_addr:["Départs","Departures","الانطلاق"],
 fm_name:["Nom","Name","الاسم"], fm_country:["Pays","Country","البلد"], fm_msg:["Message","Message","الرسالة"], fm_send:["Envoyer la demande","Send request","أرسل الطلب"],
 fm_note:["Démo : aucune demande n'est envoyée.","Demo: no request is sent.","نموذج: لا يُرسل أي طلب."],
 foot_p:["Agence fictive, conçue comme démo par Kyora Digital.","A fictional agency, designed as a demo by Kyora Digital.","وكالة خيالية، صُمّمت كنموذج من Kyora Digital."], foot_by:["Site par","Site by","تصميم"],
 d_price:["Tarif sur demande, selon le nombre de voyageurs et la saison.","Price on request, depending on group size and season.","السعر عند الطلب، حسب عدد المسافرين والموسم."],
 d_ask:["Demander ce circuit","Ask about this tour","اطلب هذه الرحلة"], d_call:["Écrire sur WhatsApp","Message on WhatsApp","راسلنا على واتساب"],
 d_note:["","Day-by-day programme in French.","البرنامج اليومي بالفرنسية."],
 days:["jours","days","أيام"], day:["Jour","Day","اليوم"], details:["Détails","Details","التفاصيل"], any:["Peu importe","Any","أي رحلة"], flexible:["Flexible","Flexible","مرن"]
};
const HERO = [
 {img:'dunes', vid:'4149', t:["Le Grand Erg","The Great Erg","العرق الكبير"], s:["Des dunes à perte de vue, sculptées chaque nuit par le vent.","Dunes as far as the eye can see, reshaped by the wind every night.","كثبان على مدّ البصر، تنحتها الرياح كل ليلة."]},
 {img:'caravan', vid:'7320', t:["La caravane","The caravan","القافلة"], s:["Marcher au pas des dromadaires, comme les nomades depuis des siècles.","Walk at the camels' pace, as nomads have for centuries.","امشِ على إيقاع الجمال، كما فعل الرحّل منذ قرون."]},
 {img:'mountains', vid:'47724', t:["Les montagnes","The mountains","الجبال"], s:["Pitons volcaniques et silence absolu au cœur du Sahara.","Volcanic peaks and absolute silence in the heart of the Sahara.","قمم بركانية وصمت مطلق في قلب الصحراء."]},
 {img:'stars', vid:'46119', t:["Nuit étoilée","Starry night","ليلة النجوم"], s:["Loin de toute lumière, la Voie lactée se lève sur le bivouac.","Far from any light, the Milky Way rises over the camp.","بعيداً عن كل ضوء، يطلع درب التبانة فوق المخيم."]}
];
const EXP = [
 {img:'caravan2', n:'01', t:["Méharée","Camel trek","بالجمال"], s:["La caravane avec nos chameliers, au pas du désert.","The caravan with our cameleers, at the desert's pace.","القافلة مع جمّالينا، على إيقاع الصحراء."], f:'meharee'},
 {img:'camp', n:'02', t:["4x4 & bivouac","4x4 & camping","4×4 ومخيم"], s:["Les grandes distances, et un nouveau campement chaque soir.","The great distances, and a new camp every night.","المسافات الكبرى، ومخيم جديد كل ليلة."], f:'4x4'},
 {img:'sunmount', n:'03', t:["Randonnée","Hiking","المشي"], s:["Des marches de quelques heures sur les plus beaux sites.","Walks of a few hours across the finest sites.","جولات لبضع ساعات في أجمل المواقع."], f:'trek'},
 {img:'uerg', n:'04', t:["Nuits étoilées","Starry nights","ليالي النجوم"], s:["Bivouacs loin de toute lumière, pour lire le ciel.","Camps far from any light, to read the sky.","مخيمات بعيدة عن كل ضوء، لقراءة السماء."], f:'all'}
];
const GAL = ['udune','dunes','caravan2','urum','stars','shepherd','feet','camel','udunes','herd'];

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
  d.innerHTML = RM ? `<img src="img/${h.img}.webp" alt="">` : `<video src="vid/${h.vid}.mp4" poster="img/${h.img}.webp" muted loop playsinline preload="${i ? 'metadata' : 'auto'}" ${i ? '' : 'autoplay'}></video>`;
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
  const v = s[cur].querySelector('video'); if (v) { v.currentTime = 0; v.play().catch(() => {}); }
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
  if (EMAIL.endsWith('.demo')) { alert(lang === 'fr' ? 'Démo : aucune demande n\'est envoyée.' : lang === 'en' ? 'Demo: no request is sent.' : 'نموذج: لا يُرسل أي طلب.'); return; }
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
    const hs = $('.hero-slide.is-on img, .hero-slide.is-on video'); if (hs && scrollY < vh) hs.parentElement.style.transform = `translate3d(0,${scrollY * .3}px,0)`;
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
