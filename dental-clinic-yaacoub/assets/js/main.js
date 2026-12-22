/* Cabinet Dentaire — Dr. Yaacoub · site behaviour (no dependencies) */
(function () {
  'use strict';
  var I18N = window.SITE_I18N || {};
  var CFG = window.SITE_CFG || {};
  var LANGS = ['ar', 'fr', 'en'];
  var html = document.documentElement;
  var page = html.getAttribute('data-page');
  var lang = 'ar';

  html.classList.add('js');

  function t(key) {
    var e = I18N[key];
    return e ? (e[lang] || e.ar) : '';
  }
  function strip(s) { var d = document.createElement('div'); d.innerHTML = s; return d.textContent; }
  function wa(text) { return 'https://wa.me/' + CFG.whatsappNumber + '?text=' + encodeURIComponent(text); }

  /* ---------------- i18n ---------------- */
  function applyLang(next, persist) {
    lang = LANGS.indexOf(next) > -1 ? next : 'ar';
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-t]').forEach(function (el) {
      var v = t(el.getAttribute('data-t'));
      if (v) el.innerHTML = v;
    });
    document.querySelectorAll('[data-t-attr]').forEach(function (el) {
      el.getAttribute('data-t-attr').split('|').forEach(function (pair) {
        var p = pair.split(':');
        var v = t(p[1]);
        if (v) el.setAttribute(p[0], strip(v));
      });
    });
    // the alternate-language line under the hero headline
    document.querySelectorAll('.hero-alt').forEach(function (el) { el.lang = lang === 'ar' ? 'fr' : 'ar'; });

    // SEO metadata
    var title = t('meta.' + page + '.title'), desc = t('meta.' + page + '.desc');
    if (title) document.title = strip(title);
    var md = document.querySelector('meta[name="description"]');
    if (md && desc) md.setAttribute('content', strip(desc));
    var ogl = document.querySelector('meta[property="og:locale"]');
    if (ogl) ogl.setAttribute('content', { ar: 'ar_DZ', fr: 'fr_DZ', en: 'en_US' }[lang]);

    // WhatsApp links with a pre-filled message in the active language
    document.querySelectorAll('[data-wa]').forEach(function (a) { a.href = wa(t('wa.default')); });
    document.querySelectorAll('[data-wa-svc]').forEach(function (a) {
      a.href = wa(t('wa.service') + strip(t(a.getAttribute('data-wa-svc') + '.name')));
    });

    document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang-btn') === lang));
    });

    if (persist) {
      try { localStorage.setItem('site-lang', lang); } catch (e) {}
      var url = new URL(location.href);
      if (lang === 'ar') url.searchParams.delete('lang'); else url.searchParams.set('lang', lang);
      history.replaceState(null, '', url);
    }
    // keep ?lang on internal links so shared URLs open in the right language
    document.querySelectorAll('a[href$=".html"], a[href*=".html#"]').forEach(function (a) {
      var href = a.getAttribute('href').replace(/[?&]lang=\w+/, '');
      if (/^https?:/.test(href)) return;
      if (lang !== 'ar') href = href.replace(/(\.html)/, '$1?lang=' + lang);
      a.setAttribute('href', href);
    });
    html.classList.remove('i18n-pending');
  }

  var initial = 'ar';
  try { initial = new URLSearchParams(location.search).get('lang') || localStorage.getItem('site-lang') || 'ar'; } catch (e) {}
  applyLang(initial, false);
  document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
    b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang-btn'), true); });
  });

  /* ---------------- Header & floating button ---------------- */
  var header = document.querySelector('[data-header]');
  var waFloat = document.querySelector('.wa-float');
  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 10);
    if (waFloat) waFloat.classList.toggle('is-visible', y > 500);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- Mobile menu ---------------- */
  var menu = document.querySelector('[data-menu]');
  var openBtn = document.querySelector('[data-menu-open]');
  var closeBtn = document.querySelector('[data-menu-close]');
  function openMenu() {
    menu.hidden = false;
    requestAnimationFrame(function () { menu.classList.add('is-open'); });
    document.body.classList.add('menu-open');
    openBtn.setAttribute('aria-expanded', 'true');
    setTimeout(function () { closeBtn.focus(); }, 60);
  }
  function closeMenu() {
    menu.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    openBtn.setAttribute('aria-expanded', 'false');
    setTimeout(function () { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 450);
    openBtn.focus();
  }
  if (menu && openBtn && closeBtn) {
    openBtn.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', closeMenu);
    document.addEventListener('keydown', function (e) {
      if (!menu.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeMenu();
      if (e.key === 'Tab') { // keep focus inside the menu
        var f = menu.querySelectorAll('a, button');
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    menu.querySelectorAll('.mobile-nav a').forEach(function (a) { a.addEventListener('click', function () { document.body.classList.remove('menu-open'); }); });
  }

  /* ---------------- Reveal on scroll ---------------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) {
      var sib = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.setProperty('--d', Math.min(sib, 6) * 0.08 + 's');
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }
  window.addEventListener('load', function () { html.classList.add('loaded'); });

  /* ---------------- Image fallback (keeps the layout elegant if an image is missing) ---------------- */
  function markBroken(img) {
    var holder = img.closest('figure, .g-btn');
    if (holder) holder.classList.add('img-fallback');
  }
  document.querySelectorAll('img').forEach(function (img) {
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) markBroken(img);
    img.addEventListener('error', function () { markBroken(img); });
    img.addEventListener('load', function () { var h = img.closest('figure, .g-btn'); if (h) h.classList.remove('img-fallback'); });
  });

  /* ---------------- Home: services preview ---------------- */
  var preview = document.querySelector('[data-preview-img]');
  if (preview) {
    var timer;
    document.querySelectorAll('[data-preview]').forEach(function (a) {
      function show() {
        var src = a.getAttribute('data-preview');
        document.querySelectorAll('[data-preview]').forEach(function (x) { x.classList.toggle('is-active', x === a); });
        if (!src || preview.getAttribute('src') === src) return;
        clearTimeout(timer);
        preview.classList.add('is-swapping');
        timer = setTimeout(function () {
          preview.src = src;
          preview.onload = function () { preview.classList.remove('is-swapping'); };
          setTimeout(function () { preview.classList.remove('is-swapping'); }, 600);
        }, 220);
      }
      a.addEventListener('mouseenter', show);
      a.addEventListener('focus', show);
    });
  }

  /* ---------------- Gallery: filters + lightbox ---------------- */
  var filterBtns = document.querySelectorAll('[data-filter]');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) { var on = b === btn; b.classList.toggle('is-active', on); b.setAttribute('aria-pressed', String(on)); });
      document.querySelectorAll('.g-item').forEach(function (it) {
        it.classList.toggle('is-hidden', f !== 'all' && it.getAttribute('data-cat') !== f);
      });
    });
  });

  var lb = document.querySelector('[data-lightbox-root]');
  if (lb) {
    var lbImg = lb.querySelector('[data-lb-img]');
    var lbCap = lb.querySelector('[data-lb-caption]');
    var lbCount = lb.querySelector('[data-lb-count]');
    var current = 0, items = [], lastFocus = null;

    function visibleItems() {
      return Array.prototype.filter.call(document.querySelectorAll('[data-lightbox]'), function (b) {
        return !b.closest('.g-item').classList.contains('is-hidden');
      });
    }
    function show(i) {
      current = (i + items.length) % items.length;
      var b = items[current];
      lbImg.style.opacity = 0;
      lbImg.onload = function () { lbImg.style.opacity = 1; };
      lbImg.src = b.getAttribute('data-lightbox');
      var cap = strip(t(b.getAttribute('data-caption-key')));
      lbImg.alt = cap; lbCap.textContent = cap;
      lbCount.textContent = (current + 1) + ' / ' + items.length;
    }
    function open(btn) {
      items = visibleItems();
      lastFocus = btn;
      lb.hidden = false;
      requestAnimationFrame(function () { lb.classList.add('is-open'); });
      document.body.classList.add('menu-open');
      show(items.indexOf(btn));
      setTimeout(function () { lb.querySelector('[data-lb-close]').focus(); }, 60);
    }
    function close() {
      lb.classList.remove('is-open');
      document.body.classList.remove('menu-open');
      setTimeout(function () { lb.hidden = true; }, 300);
      if (lastFocus) lastFocus.focus();
    }
    document.querySelectorAll('[data-lightbox]').forEach(function (b) {
      b.addEventListener('click', function () { open(b); });
    });
    lb.querySelector('[data-lb-close]').addEventListener('click', close);
    lb.querySelector('[data-lb-prev]').addEventListener('click', function () { show(current - 1); });
    lb.querySelector('[data-lb-next]').addEventListener('click', function () { show(current + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      var rtl = html.dir === 'rtl';
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') show(current + (rtl ? -1 : 1));
      if (e.key === 'ArrowLeft') show(current + (rtl ? 1 : -1));
      if (e.key === 'Tab') {
        var f = lb.querySelectorAll('button');
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    var sx = null; // swipe
    lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 50) show(current + ((dx < 0) !== (html.dir === 'rtl') ? 1 : -1));
    });
  }

  /* ---------------- Contact form → WhatsApp ---------------- */
  var form = document.querySelector('[data-contact-form]');
  if (form) {
    var status = form.querySelector('[data-form-status]');
    function setErr(input, key) {
      var field = input.closest('.field');
      var msg = document.getElementById(input.id + '-err');
      field.classList.toggle('has-error', !!key);
      input.setAttribute('aria-invalid', key ? 'true' : 'false');
      if (key) input.setAttribute('aria-describedby', input.id + '-err'); else input.removeAttribute('aria-describedby');
      msg.textContent = key ? strip(t(key)) : '';
    }
    function validate() {
      var ok = true, first = null;
      var name = form.elements.name, phone = form.elements.phone, email = form.elements.email, message = form.elements.message;
      [[name, !name.value.trim() && 'form.err.required'],
       [phone, !phone.value.trim() ? 'form.err.required' : (!/^[+\d][\d\s().-]{7,}$/.test(phone.value.trim()) && 'form.err.phone')],
       [email, email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) && 'form.err.email'],
       [message, !message.value.trim() && 'form.err.required']
      ].forEach(function (r) {
        setErr(r[0], r[1] || null);
        if (r[1]) { ok = false; first = first || r[0]; }
      });
      if (first) first.focus();
      return ok;
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate()) return;
      var el = form.elements;
      var lines = [strip(t('form.wa.intro')), '',
        strip(t('form.name')) + ': ' + el.name.value.trim(),
        strip(t('form.phone')) + ': ' + el.phone.value.trim()];
      if (el.email.value.trim()) lines.push(strip(t('form.email')) + ': ' + el.email.value.trim());
      lines.push('', el.message.value.trim());
      status.textContent = strip(t('form.ok'));
      window.open(wa(lines.join('\n')), '_blank', 'noopener');
    });
    form.querySelectorAll('input, textarea').forEach(function (i) {
      i.addEventListener('input', function () { if (i.closest('.field').classList.contains('has-error')) setErr(i, null); });
    });
  }


  /* ---------------- V2: quick booking bar, booking form, carousel ---------------- */
  function serviceText(v) {
    if (!v) return '';
    return strip(v === 'other' ? t('v2.bar.other') : t(v + '.name'));
  }
  var quick = document.querySelector('[data-quick-book]');
  if (quick) {
    quick.addEventListener('submit', function (e) {
      e.preventDefault();
      var sv = serviceText(quick.elements.service.value);
      window.open(wa(sv ? t('wa.service') + sv : t('wa.default')), '_blank', 'noopener');
    });
  }
  var book = document.querySelector('[data-book-form]');
  if (book) {
    var bstat = book.querySelector('[data-book-status]');
    book.addEventListener('submit', function (e) {
      e.preventDefault();
      var el = book.elements, bad = null;
      [el.name, el.phone].forEach(function (i) {
        var invalid = !i.value.trim() || (i === el.phone && !/^[+\d][\d\s().-]{7,}$/.test(i.value.trim()));
        i.classList.toggle('is-invalid', invalid);
        i.setAttribute('aria-invalid', String(invalid));
        if (invalid && !bad) bad = i;
      });
      if (bad) { bstat.textContent = strip(t(bad === el.phone && el.phone.value.trim() ? 'form.err.phone' : 'form.err.required')); bad.focus(); return; }
      var lines = [strip(t('form.wa.intro')), '',
        strip(t('form.name')) + ': ' + el.name.value.trim(),
        strip(t('form.phone')) + ': ' + el.phone.value.trim()];
      var sv = serviceText(el.service.value);
      if (sv) lines.push(strip(t('v2.service')) + ': ' + sv);
      bstat.textContent = strip(t('form.ok'));
      window.open(wa(lines.join('\n')), '_blank', 'noopener');
    });
  }
  var car = document.querySelector('[data-carousel]');
  if (car) {
    function step(dir) {
      var item = car.querySelector('.car-item');
      var w = item ? item.getBoundingClientRect().width + 20 : 300;
      var rtl = html.dir === 'rtl';
      car.scrollBy({ left: dir * w * (rtl ? -1 : 1), behavior: 'smooth' });
    }
    var prevB = document.querySelector('[data-car-prev]'), nextB = document.querySelector('[data-car-next]');
    if (prevB) prevB.addEventListener('click', function () { step(-1); });
    if (nextB) nextB.addEventListener('click', function () { step(1); });
  }


  /* ---------------- Hero background slideshow (cinematic transitions) ---------------- */
  var slides = document.querySelectorAll('[data-hero-slides] .hero-slide');
  var dots = document.querySelectorAll('[data-hero-dots] button');
  var sweep = document.querySelector('[data-hero-sweep]');
  if (slides.length > 1) {
    var cur = 0, fxi = 0, timer2 = null, SLIDE_MS = 6500;
    var FX = ['fx-iris', 'fx-wipe', 'fx-curtain', 'fx-zoom'];
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var dotWrap = document.querySelector('[data-hero-dots]');
    if (dotWrap) dotWrap.style.setProperty('--slide-ms', SLIDE_MS + 'ms');
    function clean(el) { el.classList.remove('is-prev'); FX.forEach(function (f) { el.classList.remove(f); }); }
    function go(n) {
      n = (n + slides.length) % slides.length;
      if (n === cur) return;
      var prev = slides[cur];
      slides.forEach(function (s, i) { if (i !== cur && i !== n) { clean(s); s.classList.remove('is-active'); } });
      clean(prev); prev.classList.remove('is-active');
      void prev.offsetWidth;
      prev.classList.add('is-prev');
      var next = slides[n];
      clean(next);
      void next.offsetWidth;
      next.classList.add('is-active', FX[fxi % FX.length]);
      fxi++;
      if (sweep) { sweep.classList.remove('is-on'); void sweep.offsetWidth; sweep.classList.add('is-on'); }
      setTimeout(function () { if (!prev.classList.contains('is-active')) clean(prev); }, 1700);
      cur = n;
      dots.forEach(function (d, i) { d.setAttribute('aria-current', String(i === cur)); });
    }
    function labelDots() { dots.forEach(function (d, i) { d.setAttribute('aria-label', strip(t('v2.slide')) + ' ' + (i + 1)); }); }
    labelDots();
    document.querySelectorAll('[data-lang-btn]').forEach(function (b) { b.addEventListener('click', labelDots); });
    function start() { if (!still && !timer2) { timer2 = setInterval(function () { go(cur + 1); }, SLIDE_MS); if (dotWrap) dotWrap.classList.remove('is-paused'); } }
    function stop() { clearInterval(timer2); timer2 = null; if (dotWrap) dotWrap.classList.add('is-paused'); }
    dots.forEach(function (d, i) { d.addEventListener('click', function () { if (i === cur) return; stop(); go(i); start(); }); });
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
    if (still && dotWrap) dotWrap.classList.add('is-paused');
    start();
  }

  /* ---------------- Fanned 3D service cards ---------------- */
  var fan = document.querySelector('[data-fan]');
  if (fan) {
    var fcards = Array.prototype.slice.call(fan.querySelectorAll('[data-fan-card]'));
    var fcur = 0, fN = fcards.length, fcount = fan.querySelector('[data-fan-cur]');
    function fanLayout() {
      var rtl = document.documentElement.dir === 'rtl' ? -1 : 1;
      var narrow = window.innerWidth < 700;
      var stepX = narrow ? 48 : 64, rot = narrow ? 7 : 9;
      fcards.forEach(function (c, i) {
        var d = i - fcur;
        if (d > fN / 2) d -= fN; if (d < -fN / 2) d += fN;
        var a = Math.abs(d);
        var x = d * stepX * rtl, y = a * a * 3.2, r = d * rot * rtl, sc = 1 - a * .09;
        c.style.transform = 'translate3d(' + x + '%,' + y + '%,0) rotate(' + r + 'deg) scale(' + sc + ')';
        c.style.zIndex = String(20 - a);
        c.style.opacity = a > (narrow ? 1 : 2) ? '0' : '1';
        c.style.pointerEvents = a > (narrow ? 1 : 2) ? 'none' : '';
        c.classList.toggle('is-center', d === 0);
        c.setAttribute('tabindex', d === 0 ? '0' : '-1');
        c.setAttribute('aria-hidden', d === 0 ? 'false' : 'true');
      });
      if (fcount) fcount.textContent = String(fcur + 1);
    }
    function fanGo(n) { fcur = (n + fN) % fN; fanLayout(); }
    fcards.forEach(function (c, i) {
      c.addEventListener('click', function (e) { if (i !== fcur) { e.preventDefault(); fanGo(i); } });
    });
    fan.querySelector('[data-fan-prev]').addEventListener('click', function () { fanGo(fcur - 1); });
    fan.querySelector('[data-fan-next]').addEventListener('click', function () { fanGo(fcur + 1); });
    var stage = fan.querySelector('[data-fan-stage]'), fx0 = null;
    stage.addEventListener('pointerdown', function (e) { fx0 = e.clientX; });
    stage.addEventListener('pointerup', function (e) {
      if (fx0 === null) return; var dx = e.clientX - fx0; fx0 = null;
      if (Math.abs(dx) > 40) { var rtl = document.documentElement.dir === 'rtl'; fanGo(fcur + ((dx < 0) !== rtl ? 1 : -1)); }
    });
    fan.addEventListener('keydown', function (e) {
      var rtl = document.documentElement.dir === 'rtl';
      if (e.key === 'ArrowRight') fanGo(fcur + (rtl ? -1 : 1));
      if (e.key === 'ArrowLeft') fanGo(fcur + (rtl ? 1 : -1));
    });
    window.addEventListener('resize', fanLayout);
    document.querySelectorAll('[data-lang-btn]').forEach(function (b) { b.addEventListener('click', function () { setTimeout(fanLayout, 0); }); });
    fanGo(Math.floor(fN / 2));
  }

  /* ---------------- Google Maps embed (if configured) ---------------- */
  var map = document.querySelector('[data-map-embed]');
  if (map && map.getAttribute('data-src')) {
    var ifr = document.createElement('iframe');
    ifr.src = map.getAttribute('data-src');
    ifr.loading = 'lazy';
    ifr.referrerPolicy = 'no-referrer-when-downgrade';
    ifr.title = strip(t('con.map.title'));
    map.innerHTML = '';
    map.appendChild(ifr);
  }
})();
