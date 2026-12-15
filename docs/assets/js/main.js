/* ЖК H2O — site scripts (no dependencies) */
(function () {
  'use strict';
  var CFG = window.H2O || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.dataLayer = window.dataLayer || [];

  /* ---------- analytics (only on the production domain) ---------- */
  if (CFG.gtm && CFG.gtmHost && location.hostname.slice(-CFG.gtmHost.length) === CFG.gtmHost) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    var g = document.createElement('script');
    g.async = true; g.src = 'https://www.googletagmanager.com/gtm.js?id=' + CFG.gtm;
    document.head.appendChild(g);
  }
  function track(event, data) { var o = { event: event }; for (var k in data) o[k] = data[k]; window.dataLayer.push(o); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-track="phone"]');
    if (a) track('phone_click', { location: location.pathname });
  });

  /* ---------- UTM persistence ---------- */
  var UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  try {
    var qs = new URLSearchParams(location.search);
    UTM.forEach(function (k) { if (qs.get(k)) sessionStorage.setItem(k, qs.get(k)); });
  } catch (e) { /* storage unavailable */ }
  function utm(k) { try { return sessionStorage.getItem(k) || ''; } catch (e) { return ''; } }

  /* ---------- header ---------- */
  var header = $('[data-header]');
  var lastY = window.scrollY;
  var actionbar = $('[data-actionbar]');
  function onScroll() {
    var y = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', y > 12);
      var menuOpen = document.body.classList.contains('menu-open');
      header.classList.toggle('is-hidden', !menuOpen && y > 500 && y > lastY + 4);
      if (y < lastY - 4) header.classList.remove('is-hidden');
    }
    if (actionbar) actionbar.classList.toggle('is-visible', y > 420);
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  var burger = $('[data-burger]');
  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    header.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
    if (open) header.classList.remove('is-hidden');
  }
  if (burger) {
    burger.addEventListener('click', function () { setMenu(!document.body.classList.contains('menu-open')); });
    $$('[data-mmenu] a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  }

  /* ---------- reveal on scroll ---------- */
  var revealEls = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- focus trap helper ---------- */
  function trap(container, e) {
    if (e.key !== 'Tab') return;
    var f = $$('a[href], button:not([disabled]), input:not([type=hidden]):not(.hp), textarea, select, iframe', container).filter(function (x) { return x.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
    else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
  }

  /* ---------- lead modal ---------- */
  var modal = $('[data-modal]');
  var modalForm = modal && $('form', modal);
  var modalReturn = null;
  var modalFormHTML = modalForm ? modalForm.innerHTML : '';
  function openModal(trigger) {
    if (!modal) return;
    modalReturn = trigger || document.activeElement;
    if (modalForm.dataset.done) { modalForm.innerHTML = modalFormHTML; delete modalForm.dataset.done; bindPhones(modalForm); }
    var ctx = trigger && trigger.getAttribute('data-context');
    var title = trigger && trigger.getAttribute('data-title');
    $('[data-modal-title]', modal).textContent = title || 'Дізнатися ціну та наявність';
    var ctxEl = $('[data-modal-context]', modal);
    var showCtx = ctx && /Планування|Будинок/.test(ctx);
    ctxEl.hidden = !showCtx;
    ctxEl.textContent = showCtx ? ctx : '';
    modalForm.setAttribute('data-context', ctx || 'Сайт: заявка');
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    setTimeout(function () { var i = $('input[name=name]', modal); if (i) i.focus(); }, 60);
    track('lead_form_open', { context: ctx || '' });
  }
  function closeModal() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    if (modalReturn && modalReturn.focus) modalReturn.focus();
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-lead]');
    if (t) { e.preventDefault(); setMenu && document.body.classList.contains('menu-open') && setMenu(false); openModal(t); }
  });
  if (modal) {
    $$('[data-close]', modal).forEach(function (b) { b.addEventListener('click', closeModal); });
    modal.addEventListener('keydown', function (e) { trap(modal, e); });
  }

  /* ---------- phone mask ---------- */
  function digits(v) { return (v || '').replace(/\D/g, ''); }
  function normalize(v) {
    var d = digits(v);
    if (d.indexOf('380') === 0) d = d.slice(3);
    else if (d.indexOf('38') === 0 && d.length > 10) d = d.slice(2);
    else if (d.indexOf('80') === 0 && d.length >= 11) d = d.slice(1);
    if (d && d[0] !== '0') d = '0' + d;
    return d.slice(0, 10);
  }
  function format(local) {
    if (!local) return '';
    var s = '+38 (' + local.slice(0, 3);
    if (local.length >= 3) s += ') ' + local.slice(3, 6);
    if (local.length > 6) s += '-' + local.slice(6, 8);
    if (local.length > 8) s += '-' + local.slice(8, 10);
    return s;
  }
  function bindPhones(root) {
    $$('[data-phone]', root).forEach(function (inp) {
      if (inp.dataset.bound) return;
      inp.dataset.bound = '1';
      inp.addEventListener('input', function () {
        var local = normalize(inp.value);
        inp.value = format(local);
        if (local.length === 10) inp.closest('.field').classList.remove('is-invalid');
      });
      inp.addEventListener('focus', function () {
        if (inp.value) return;
        inp.value = '+38 (0';
        setTimeout(function () { try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch (e) {} }, 0);
      });
      inp.addEventListener('blur', function () { if (normalize(inp.value).length <= 1) inp.value = ''; });
    });
  }
  bindPhones(document);

  /* ---------- lead forms ---------- */
  function setInvalid(input, bad) { input.closest('.field').classList.toggle('is-invalid', bad); input.setAttribute('aria-invalid', bad ? 'true' : 'false'); }
  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form.matches('[data-lead-form]')) return;
    e.preventDefault();
    var name = form.elements.name, tel = form.elements.tel, msg = form.elements.message;
    var local = normalize(tel.value);
    var okName = name.value.trim().length >= 2, okTel = local.length === 10;
    setInvalid(name, !okName); setInvalid(tel, !okTel);
    if (!okName) { name.focus(); return; }
    if (!okTel) { tel.focus(); return; }
    if (form.elements.website && form.elements.website.value) return; // bot
    var status = $('.form__status', form);
    status.hidden = true;
    var btn = $('button[type=submit]', form);
    btn.classList.add('is-loading'); btn.disabled = true;
    var ctx = form.getAttribute('data-context') || 'Сайт: заявка';
    var message = [ctx, msg && msg.value.trim() ? 'Питання: ' + msg.value.trim() : '', 'Сторінка: ' + location.href].filter(Boolean).join('\n');
    var payload = { name: name.value.trim(), email: '', message: message, tel: '+38' + local };
    UTM.forEach(function (k) { payload[k] = utm(k); });
    var ctrl = 'AbortController' in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
    fetch(CFG.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'XMLHttpRequest', 'X-Lang': 'ua' },
      body: JSON.stringify(payload),
      signal: ctrl ? ctrl.signal : undefined,
    })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (d) {
        if (!d || Number(d.result) !== 1) throw new Error('Rejected');
        track('lead_submit', { context: ctx });
        form.dataset.done = '1';
        form.innerHTML = '<div class="form-success" role="status"><span class="form-success__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg></span><h3 class="form__title">Дякуємо, заявку отримано!</h3><p class="form__sub">Найближчим часом менеджер відділу продажу зв’яжеться з вами.</p></div>';
      })
      .catch(function () {
        status.innerHTML = 'Не вдалося надіслати заявку. Будь ласка, зателефонуйте нам: <a href="' + CFG.phoneHref + '">' + CFG.phone + '</a> — або спробуйте ще раз.';
        status.hidden = false;
        btn.classList.remove('is-loading'); btn.disabled = false;
      })
      .then(function () { clearTimeout(timer); });
  });
  document.addEventListener('input', function (e) {
    if (e.target.name === 'name' && e.target.value.trim().length >= 2) setInvalid(e.target, false);
  });

  /* ---------- lightbox ---------- */
  var lb = $('[data-lightbox]');
  var lbList = [], lbIndex = 0, lbReturn = null;
  function lbShow(i) {
    lbIndex = (i + lbList.length) % lbList.length;
    var img = $('[data-lb-img]', lb);
    img.src = lbList[lbIndex].src;
    img.alt = lbList[lbIndex].alt || '';
    $$('[data-lb-thumbs] button', lb).forEach(function (b, k) { b.setAttribute('aria-current', String(k === lbIndex)); if (k === lbIndex) b.scrollIntoView({ block: 'nearest', inline: 'center' }); });
    var multi = lbList.length > 1;
    $('[data-lb-prev]', lb).hidden = !multi; $('[data-lb-next]', lb).hidden = !multi;
    $('[data-lb-title]', lb).textContent = (lb.dataset.title || '') + (multi ? '  ·  ' + (lbIndex + 1) + ' / ' + lbList.length : '');
    var n = lbList[(lbIndex + 1) % lbList.length]; if (n) { var pre = new Image(); pre.src = n.src; }
  }
  function lbOpen(list, i, title) {
    lbList = list; lbReturn = document.activeElement; lb.dataset.title = title || '';
    var th = $('[data-lb-thumbs]', lb);
    th.innerHTML = list.length > 1 ? list.map(function (x, k) { return '<button type="button" aria-label="Фото ' + (k + 1) + '"><img src="' + (x.thumb || x.src) + '" alt="" loading="lazy"></button>'; }).join('') : '';
    $$('button', th).forEach(function (b, k) { b.addEventListener('click', function () { lbShow(k); }); });
    lb.classList.add('is-open'); document.body.style.overflow = 'hidden';
    lbShow(i || 0);
    $('[data-lb-close]', lb).focus();
  }
  function lbClose() { lb.classList.remove('is-open'); document.body.style.overflow = ''; $('[data-lb-img]', lb).removeAttribute('src'); if (lbReturn) lbReturn.focus(); }
  if (lb) {
    $('[data-lb-close]', lb).addEventListener('click', lbClose);
    $('[data-lb-prev]', lb).addEventListener('click', function () { lbShow(lbIndex - 1); });
    $('[data-lb-next]', lb).addEventListener('click', function () { lbShow(lbIndex + 1); });
    lb.addEventListener('click', function (e) { if (e.target.classList.contains('lightbox__stage')) lbClose(); });
    var tx = null;
    lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) { if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) lbShow(lbIndex + (dx < 0 ? 1 : -1)); tx = null; });
    lb.addEventListener('keydown', function (e) { trap(lb, e); });
  }
  // gallery grids
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-gallery]');
    if (a && lb) {
      e.preventDefault();
      var group = $$('[data-gallery="' + a.getAttribute('data-gallery') + '"]');
      lbOpen(group.map(function (x) { var im = $('img', x); return { src: x.getAttribute('href'), thumb: im && im.currentSrc, alt: im && im.alt }; }), group.indexOf(a), 'Галерея ЖК H2O');
    }
    var s = e.target.closest && e.target.closest('[data-lightbox-single]');
    if (s && lb) { e.preventDefault(); lbOpen([{ src: s.getAttribute('href') }], 0, s.getAttribute('data-title')); }
    var m = e.target.closest && e.target.closest('[data-month]');
    if (m && lb) {
      var data = JSON.parse($('#months-data').textContent)[+m.getAttribute('data-month')];
      lbOpen(data.p.map(function (p) { return { src: p[0], thumb: p[1], alt: 'Хід будівництва: ' + data.t }; }), 0, 'Хід будівництва · ' + data.t);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (lb && lb.classList.contains('is-open')) lbClose();
      else if (modal && modal.classList.contains('is-open')) closeModal();
      else if (document.body.classList.contains('menu-open')) setMenu(false);
      else closeFilters();
    }
    if (lb && lb.classList.contains('is-open')) {
      if (e.key === 'ArrowRight') lbShow(lbIndex + 1);
      if (e.key === 'ArrowLeft') lbShow(lbIndex - 1);
    }
  });

  /* ---------- facades (YouTube, 3D, maps): load iframe on demand ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-facade-src]');
    if (!b) return;
    var box = b.closest('[data-facade]');
    var f = document.createElement('iframe');
    f.src = b.getAttribute('data-facade-src');
    f.title = b.getAttribute('data-facade-title') || '';
    f.allow = 'autoplay; fullscreen; accelerometer; gyroscope; encrypted-media; picture-in-picture; xr-spatial-tracking';
    f.setAttribute('allowfullscreen', '');
    f.loading = 'lazy';
    box.appendChild(f);
    b.remove();
  });
  $$('[data-tour]').forEach(function (t) {
    t.addEventListener('click', function () {
      var tabs = $$('[data-tour]', t.parentNode);
      tabs.forEach(function (x) { x.setAttribute('aria-selected', String(x === t)); });
      var stage = t.closest('.stack').querySelector('[data-tour-stage]');
      var url = t.getAttribute('data-tour');
      var ifr = $('iframe', stage);
      if (ifr) ifr.src = url;
      else { var btn = $('[data-facade-src]', stage); if (btn) btn.setAttribute('data-facade-src', url); }
    });
  });

  /* ---------- plan view (furnished toggle, zoom) ---------- */
  var planView = $('[data-plan-view]');
  if (planView) {
    $$('[data-plan-src]').forEach(function (b) {
      b.addEventListener('click', function () {
        $$('[data-plan-src]').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
        var img = $('img', planView);
        img.removeAttribute('srcset'); img.src = b.getAttribute('data-plan-src');
      });
    });
    var z = $('[data-zoom-plan]');
    if (z) z.addEventListener('click', function () { var img = $('img', planView); lbOpen([{ src: img.currentSrc || img.src, alt: img.alt }], 0, img.alt); });
  }

  /* ---------- news filter ---------- */
  var nf = $('[data-news-filter]');
  if (nf) nf.addEventListener('change', function () {
    var v = $('input:checked', nf).value;
    $$('[data-news] [data-cat]').forEach(function (c) { c.hidden = v && c.getAttribute('data-cat') !== v; });
  });

  /* ---------- catalog filters ---------- */
  var cat = $('[data-catalog]');
  var filters = $('[data-filters]');
  var scrim = $('[data-scrim]');
  function openFilters() { if (!filters) return; filters.classList.add('is-open'); scrim.classList.add('is-open'); document.body.style.overflow = 'hidden'; }
  function closeFilters() { if (!filters || !filters.classList.contains('is-open')) return; filters.classList.remove('is-open'); scrim.classList.remove('is-open'); document.body.style.overflow = ''; }
  if (cat) {
    var cards = $$('[data-plan]', cat);
    var grid = $('[data-plans]', cat);
    var params = new URLSearchParams(location.search);
    // initial state from URL
    ['rooms', 'house'].forEach(function (k) {
      (params.get(k) || '').split(',').filter(Boolean).forEach(function (v) { var i = $('input[name=' + k + '][value="' + v + '"]', filters); if (i) i.checked = true; });
    });
    ['amin', 'amax', 'fmin', 'fmax'].forEach(function (k) { var i = $('input[name=' + k + ']', filters); if (i && params.get(k)) i.value = params.get(k); });
    ['duplex', 'outdoor'].forEach(function (k) { if (params.get(k) === '1') $('input[name=' + k + ']', filters).checked = true; });
    var sortSel = $('[data-sort]', cat);
    if (params.get('sort')) sortSel.value = params.get('sort');

    function vals(name) { return $$('input[name=' + name + ']:checked', filters).map(function (i) { return i.value; }); }
    function num(name) { var v = parseFloat(($('input[name=' + name + ']', filters).value || '').replace(',', '.')); return isNaN(v) ? null : v; }
    function plural(n) { var a = n % 10, b = n % 100; return a === 1 && b !== 11 ? 'планування' : a >= 2 && a <= 4 && (b < 12 || b > 14) ? 'планування' : 'планувань'; }
    function apply(push) {
      var rooms = vals('rooms'), house = vals('house');
      var amin = num('amin'), amax = num('amax'), fmin = num('fmin'), fmax = num('fmax');
      var duplex = $('input[name=duplex]', filters).checked, outdoor = $('input[name=outdoor]', filters).checked;
      var shown = 0;
      cards.forEach(function (c) {
        var d = c.dataset;
        var ok = (!rooms.length || rooms.indexOf(d.rooms) > -1) && (!house.length || house.indexOf(d.house) > -1)
          && (amin === null || +d.area >= amin) && (amax === null || +d.area <= amax)
          && (fmin === null || +d.fmax >= fmin) && (fmax === null || +d.fmin <= fmax)
          && (!duplex || d.duplex === '1') && (!outdoor || d.outdoor === '1');
        c.hidden = !ok; if (ok) shown++;
      });
      var s = sortSel.value;
      var sorted = cards.slice().sort(function (a, b) {
        var A = a.dataset, B = b.dataset;
        if (s === 'area-desc') return B.area - A.area;
        if (s === 'price-asc') return (+A.price || 9e15) / A.area - (+B.price || 9e15) / B.area;
        if (s === 'house') return A.house - B.house || A.area - B.area;
        return A.area - B.area;
      });
      sorted.forEach(function (c) { grid.appendChild(c); });
      $('[data-count]', cat).textContent = shown;
      $('[data-count-word]', cat).textContent = plural(shown);
      var cb = $('[data-count-btn]'); if (cb) cb.textContent = shown;
      $('[data-empty]', cat).hidden = shown > 0;
      grid.hidden = shown === 0;
      if (push) {
        var p = new URLSearchParams();
        if (rooms.length) p.set('rooms', rooms.join(','));
        if (house.length) p.set('house', house.join(','));
        [['amin', amin], ['amax', amax], ['fmin', fmin], ['fmax', fmax]].forEach(function (x) { if (x[1] !== null) p.set(x[0], x[1]); });
        if (duplex) p.set('duplex', '1');
        if (outdoor) p.set('outdoor', '1');
        if (s !== 'area-asc') p.set('sort', s);
        var q = p.toString();
        history.replaceState(null, '', location.pathname + (q ? '?' + q : '') + location.hash);
      }
    }
    filters.addEventListener('change', function () { apply(true); });
    filters.addEventListener('input', function (e) { if (e.target.type === 'number') { clearTimeout(filters._t); filters._t = setTimeout(function () { apply(true); }, 250); } });
    sortSel.addEventListener('change', function () { apply(true); });
    $$('[data-reset]').forEach(function (b) {
      b.addEventListener('click', function () {
        $$('input', filters).forEach(function (i) { if (i.type === 'checkbox') i.checked = false; else i.value = ''; });
        apply(true);
      });
    });
    var openBtn = $('[data-filters-open]'); if (openBtn) openBtn.addEventListener('click', openFilters);
    var closeBtn = $('[data-filters-close]'); if (closeBtn) closeBtn.addEventListener('click', closeFilters);
    if (scrim) scrim.addEventListener('click', closeFilters);
    apply(false);
  }

  /* ---------- floor explorer ---------- */
  var fx = $('[data-floorx]');
  if (fx) {
    var FD = JSON.parse($('#floors-data').textContent);
    var base = location.pathname.replace(/[^/]*$/, '');
    var houseBox = $('[data-fx-house]', fx), blockBox = $('[data-fx-block]', fx), floorBox = $('[data-fx-floors]', fx);
    var plan = $('[data-fx-plan]', fx), img = $('[data-fx-img]', fx);
    var startHouse = (new URLSearchParams(location.search).get('house') || '').split(',')[0];
    if (startHouse) { var hi = $('input[value="' + startHouse + '"]', houseBox); if (hi) hi.checked = true; }
    function chip(name, value, label, checked) { return '<label class="chip"><input type="radio" name="' + name + '" value="' + value + '"' + (checked ? ' checked' : '') + '><span>' + label + '</span></label>'; }
    function renderBlocks() {
      var h = +$('input:checked', houseBox).value;
      var blocks = FD.filter(function (f) { return f.h === h; }).map(function (f) { return f.b; }).filter(function (b, i, a) { return a.indexOf(b) === i; });
      blockBox.innerHTML = blocks.map(function (b, i) { return chip('fx-block', b, 'Секція ' + b, i === 0); }).join('');
      renderFloors();
    }
    function renderFloors() {
      var h = +$('input:checked', houseBox).value, b = $('input:checked', blockBox).value;
      var list = FD.filter(function (f) { return f.h === h && f.b === b; });
      floorBox.innerHTML = list.map(function (f, i) { return chip('fx-floor', f.id, f.l, i === Math.min(2, list.length - 1)); }).join('');
      renderPlan();
    }
    function renderPlan() {
      var id = $('input:checked', floorBox).value;
      var f = FD.filter(function (x) { return x.id === id; })[0];
      if (!f) return;
      $$('.fmark', plan).forEach(function (m) { m.remove(); });
      img.alt = 'План поверху ' + f.l + ', Будинок ' + f.h + ', секція ' + f.b;
      img.onload = function () {
        plan.insertAdjacentHTML('beforeend', f.m.map(function (m) {
          return '<a class="fmark" href="' + base + m[0] + '/" style="top:' + m[1] + '%;left:' + m[2] + '%" aria-label="Квартира ' + m[3] + ', ' + m[4] + ' м²">' + m[3] + '<small>' + m[4] + ' м²</small></a>';
        }).join(''));
      };
      img.src = f.img;
      $('[data-fx-caption]', fx).textContent = 'Будинок ' + f.h + ' · секція ' + f.b + ' · поверх ' + f.l;
      $('[data-fx-status]', fx).textContent = f.m.length + ' квартир на поверсі';
    }
    houseBox.addEventListener('change', renderBlocks);
    blockBox.addEventListener('change', renderFloors);
    floorBox.addEventListener('change', renderPlan);
    // lazy init when near viewport
    var started = false;
    function start() { if (!started) { started = true; renderBlocks(); } }
    if ('IntersectionObserver' in window) { var fio = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { start(); fio.disconnect(); } }, { rootMargin: '400px' }); fio.observe(fx); } else start();
    if (location.hash === '#floors') start();
  }
})();
