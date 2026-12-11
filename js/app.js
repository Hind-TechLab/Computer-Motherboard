/* Hind-TechLab · presentation controller */
'use strict';

(function () {
  var MB = window.MB, L = MB.L, $ = MB.$, $$ = MB.$$;
  var deck = $('#deck'), scenes, cur = -1;

  var CHAPTERS = {
    intro: { en: 'Introduction', ar: 'المقدمة' },
    explore: { en: 'Explore', ar: 'الاستكشاف' },
    components: { en: 'Components', ar: 'المكوّنات' },
    flow: { en: 'Communication', ar: 'التواصل' },
    sizes: { en: 'Sizes', ar: 'الأحجام' },
    practice: { en: 'Practice', ar: 'التدريب' },
    end: { en: 'Finish', ar: 'الختام' }
  };

  /* ---------------- language ---------------- */
  function setLang(l, silent) {
    var h = document.documentElement;
    h.lang = l; h.dir = l === 'ar' ? 'rtl' : 'ltr';
    MB.store.set('lang', l);
    $$('[data-setlang]').forEach(function (b) { b.classList.toggle('on', b.dataset.setlang === l); });
    document.title = l === 'ar' ? 'اللوحة الأم للحاسوب · Hind-TechLab' : 'Computer Motherboard · Hind-TechLab';
    updateHud();
    if (!silent) MB.toast({ en: 'English', ar: 'العربية' });
  }
  MB.setLang = setLang;

  /* ---------------- navigation ---------------- */
  function titleOf(s) { return { en: s.dataset.tEn, ar: s.dataset.tAr }; }
  function go(i, opts) {
    opts = opts || {};
    i = Math.max(0, Math.min(scenes.length - 1, i));
    if (i === cur) return;
    var prev = scenes[cur], next = scenes[i], back = i < cur;
    if (prev) {
      prev.classList.remove('active');
      leave(prev);
    }
    next.classList.toggle('from-left', back);
    next.scrollTop = 0;
    void next.offsetWidth;
    next.classList.add('active');
    cur = i;
    deck.classList.remove('sweep'); void deck.offsetWidth; if (!MB.reduced) deck.classList.add('sweep');
    enter(next);
    updateHud();
    if (!opts.noHash) history.replaceState(null, '', '#' + (i + 1));
  }
  function step(d) { go(cur + d); }
  MB.go = go;

  function enter(s) {
    MB.animateBars(s, true);
    if (s.querySelector('#flowSvg') && MB.flowEnter) setTimeout(MB.flowEnter, 500);
    $$('[data-count]', s).forEach(countUp);
  }
  function leave(s) {
    if (s.querySelector('#flowSvg') && MB.flowLeave) MB.flowLeave();
    if (s.querySelector('#findBoard') && MB.findLeave) MB.findLeave();
    stopTour();
  }
  function countUp(el) {
    var to = +el.dataset.count, t0 = performance.now();
    (function f(now) { var p = Math.min(1, (now - t0) / 1200); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); })(t0);
  }

  function updateHud() {
    if (!scenes || cur < 0) return;
    var s = scenes[cur], t = titleOf(s), ch = CHAPTERS[s.dataset.chapter];
    $('#hudTitle').innerHTML = L(ch) + ' <span style="opacity:.5">/</span> ' + L(t);
    $('#counter').textContent = String(cur + 1).padStart(2, '0') + ' / ' + String(scenes.length).padStart(2, '0');
    $('#traceFill').style.width = (cur / (scenes.length - 1) * 100) + '%';
    $$('#traceNodes button').forEach(function (b, i) {
      b.classList.toggle('on', i === cur); b.classList.toggle('done', i < cur);
      b.dataset.label = MB.T(titleOf(scenes[i]));
    });
    var tr = $('#trace'); tr.setAttribute('aria-valuenow', cur + 1); tr.setAttribute('aria-valuemax', scenes.length);
    tr.setAttribute('aria-valuetext', MB.T(t));
    $('#btnPrev').disabled = cur === 0; $('#btnNext').disabled = cur === scenes.length - 1;
    $$('#mapGrid button').forEach(function (b) { b.classList.toggle('on', +b.dataset.i === cur); });
  }

  function buildNav() {
    $('#traceNodes').innerHTML = scenes.map(function (s, i) { return '<button data-i="' + i + '" aria-label="Slide ' + (i + 1) + '"></button>'; }).join('');
    $('#traceNodes').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) go(+b.dataset.i); });
    var html = '', last = '';
    scenes.forEach(function (s, i) {
      if (s.dataset.chapter !== last) { last = s.dataset.chapter; html += '<div class="ch">' + L(CHAPTERS[last]) + '</div>'; }
      html += '<button data-i="' + i + '"><i>' + String(i + 1).padStart(2, '0') + '</i>' + L(titleOf(s)) + '</button>';
    });
    $('#mapGrid').innerHTML = html;
    $('#mapGrid').addEventListener('click', function (e) { var b = e.target.closest('button[data-i]'); if (b) { go(+b.dataset.i); closeOverlay($('#mapOverlay')); } });
  }

  /* ---------------- overlays ---------------- */
  var lastFocus = null;
  function openOverlay(o) { lastFocus = document.activeElement; o.hidden = false; var f = o.querySelector('[data-close]'); f && f.focus(); }
  function closeOverlay(o) { o.hidden = true; lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true }); }
  function openLightbox(src, alt) { $('#lbImg').src = src; $('#lbImg').alt = alt || ''; openOverlay($('#lightbox')); }
  MB.openLightbox = openLightbox;

  /* ---------------- fullscreen ---------------- */
  function toggleFs() {
    var d = document, el = d.documentElement;
    if (!(d.fullscreenElement || d.webkitFullscreenElement)) {
      (el.requestFullscreen || el.webkitRequestFullscreen || function () { MB.toast({ en: 'Full screen not supported on this device', ar: 'ملء الشاشة غير مدعوم على هذا الجهاز' }); }).call(el);
    } else { (d.exitFullscreen || d.webkitExitFullscreen).call(d); }
  }

  /* ---------------- explorer ---------------- */
  var explorer, selId = null, tourTimer = null, catFilter = null;
  function initExplorer() {
    explorer = MB.boardStage($('#explorerBoard'), { interactive: true, onPick: function (id) { if (id) { stopTour(); select(id); } }, onHover: hoverList, alt: 'Interactive ASRock B560M-HDV Micro-ATX motherboard' });
    var cats = {}; MB.COMPONENTS.forEach(function (c) { cats[c.cat] = 1; });
    $('#legend').innerHTML = Object.keys(cats).map(function (k) { return '<button data-cat="' + k + '">' + L(MB.CATEGORIES[k]) + '</button>'; }).join('');
    $('#compList').innerHTML = MB.COMPONENTS.map(function (c) {
      return '<button role="option" data-id="' + c.id + '" data-cat="' + c.cat + '"><span>' + L(c.name) + '</span><small>' + c.short + '</small></button>';
    }).join('');
    $('#compList').addEventListener('click', function (e) { var b = e.target.closest('[data-id]'); if (b) { stopTour(); select(b.dataset.id); } });
    $('#compList').addEventListener('pointerover', function (e) { var b = e.target.closest('[data-id]'); $$('.area', explorer.svg).forEach(function (a) { a.classList.toggle('hover', !!b && a.dataset.id === b.dataset.id); }); });
    $('#compList').addEventListener('pointerleave', function () { $$('.area.hover', explorer.svg).forEach(function (a) { a.classList.remove('hover'); }); });
    $('#legend').addEventListener('click', function (e) {
      var b = e.target.closest('[data-cat]'); if (!b) return;
      catFilter = catFilter === b.dataset.cat ? null : b.dataset.cat;
      $$('#legend button').forEach(function (x) { x.classList.toggle('on', x.dataset.cat === catFilter); });
      $$('#compList button').forEach(function (x) { x.classList.toggle('dim', !!catFilter && x.dataset.cat !== catFilter); });
      if (catFilter) { explorer.select(MB.COMPONENTS.filter(function (c) { return c.cat === catFilter; }).map(function (c) { return c.id; })); selId = null; renderInfo(null, catFilter); }
      else { explorer.select(selId ? [selId] : []); renderInfo(selId); }
    });
    $('#xrayBtn').addEventListener('click', function () { var on = this.getAttribute('aria-pressed') !== 'true'; this.setAttribute('aria-pressed', on); explorer.xray(on); });
    $('#tourBtn').addEventListener('click', function () { tourTimer ? stopTour() : startTour(); });
    renderInfo(null);
  }
  function hoverList(id) { $$('#compList button').forEach(function (b) { b.classList.toggle('hover', b.dataset.id === id); }); }
  function select(id) {
    selId = id; catFilter = null; $$('#legend button').forEach(function (x) { x.classList.remove('on'); }); $$('#compList button').forEach(function (x) { x.classList.remove('dim'); });
    explorer.select([id]);
    $$('#compList button').forEach(function (b) { b.classList.toggle('on', b.dataset.id === id); b.setAttribute('aria-selected', b.dataset.id === id); });
    var lb = $('#compList [data-id="' + id + '"]'); if (lb && lb.scrollIntoView) lb.scrollIntoView({ block: 'nearest' });
    renderInfo(id);
  }
  MB.exploreSelect = function (id) { var i = scenes.indexOf($('#explorer')); go(i); setTimeout(function () { select(id); }, 350); };
  function renderInfo(id, cat) {
    var p = $('#infoPanel');
    if (cat) {
      var list = MB.COMPONENTS.filter(function (c) { return c.cat === cat; });
      p.innerHTML = '<div class="anim-in"><div class="ip-cat">' + L(MB.CATEGORIES[cat]) + '</div><h3 class="ip-name">' + list.length + ' ' + L({ en: 'components', ar: 'مكوّنات' }) + '</h3>' +
        list.map(function (c) { return '<div class="ip-sec"><h5>' + L(c.name) + '</h5><p>' + L(c.fn) + '</p></div>'; }).join('') + '</div>';
      return;
    }
    if (!id) {
      p.innerHTML = '<div class="ip-empty"><div><svg viewBox="0 0 64 64"><circle cx="28" cy="28" r="18"/><path d="M41 41l15 15M28 18v20M18 28h20"/></svg>' +
        '<p>' + L({ en: 'Select any glowing area on the board, or pick a component from the list.', ar: 'اختر أي منطقة على اللوحة، أو اختر مكوّنًا من القائمة.' }) + '</p>' +
        '<p class="hint">' + L({ en: 'Tip: turn on X-ray to reveal every hotspot.', ar: 'نصيحة: فعّل الأشعة السينية لإظهار جميع المناطق.' }) + '</p></div></div>';
      return;
    }
    var c = MB.byId(id), idx = MB.COMPONENTS.indexOf(c);
    var dive = $$('.scene.dive').filter(function (s) { return s.dataset.comp === id || (id === 'usb2' && s.dataset.comp === 'usb3') || (id === 'pciex1' && s.dataset.comp === 'pcie16'); })[0];
    p.innerHTML = '<div class="anim-in">' +
      '<div class="ip-cat">' + L(MB.CATEGORIES[c.cat]) + ' · ' + String(idx + 1).padStart(2, '0') + '/' + MB.COMPONENTS.length + '</div>' +
      '<h3 class="ip-name">' + L(c.name) + '</h3><span class="ip-spec">' + L(c.spec) + '</span>' +
      '<div class="ip-sec"><h5>' + L({ en: 'Function', ar: 'الوظيفة' }) + '</h5><p>' + L(c.fn) + '</p></div>' +
      '<div class="ip-sec"><h5>' + L({ en: 'Technical explanation', ar: 'الشرح التقني' }) + '</h5><p>' + L(c.tech) + '</p></div>' +
      (c.images.length ? '<div class="ip-thumbs">' + c.images.slice(0, 2).map(function (s) { return '<img src="assets/img/' + s + '" alt="' + MB.esc(c.name.en) + '" loading="lazy">'; }).join('') + '</div>' : '') +
      (dive ? '<button class="btn btn-ghost ip-more" data-dive="' + scenes.indexOf(dive) + '" style="margin-top:12px;padding:.5em 1.1em">' + L({ en: 'Deep dive →', ar: 'تعمّق أكثر ←' }) + '</button>' : '') +
      '</div>';
  }
  function startTour() {
    var ids = MB.COMPONENTS.map(function (c) { return c.id; }), k = 0;
    $('#tourBtn').innerHTML = L({ en: '■ Stop tour', ar: '■ أوقف الجولة' }); $('#tourBtn').classList.add('on');
    select(ids[0]);
    tourTimer = setInterval(function () { k++; if (k >= ids.length) { stopTour(); return; } select(ids[k]); }, 4200);
  }
  function stopTour() {
    if (!tourTimer) return; clearInterval(tourTimer); tourTimer = null;
    $('#tourBtn').innerHTML = L({ en: '▶ Guided tour', ar: '▶ جولة موجّهة' }); $('#tourBtn').classList.remove('on');
  }

  /* ---------------- anatomy mini board ---------------- */
  function initAnatomy() {
    var st = MB.boardStage($('#anatomyBoard'), { labels: true, scan: true });
    var NOTES = {
      bios: { en: 'The BIOS/UEFI firmware lives in a small SPI flash chip. It is not labelled on this board — on the classic diagram (previous slide) it is the “FWH in PLCC” chip.', ar: 'يُخزَّن البرنامج الثابت BIOS/UEFI في شريحة ذاكرة SPI صغيرة. لم تُسمَّ على هذه اللوحة — وفي المخطط الكلاسيكي (الشريحة السابقة) هي الشريحة “FWH in PLCC”.' },
      'pcie16,pciex1': { en: 'Modern boards use PCIe. AGP was the older dedicated graphics slot (visible on the classic diagram), replaced by PCIe x16.', ar: 'تستخدم اللوحات الحديثة PCIe. أمّا AGP فكانت فتحة الرسوميات القديمة (تظهر في المخطط الكلاسيكي) وحلّت محلّها PCIe x16.' }
    };
    $('#anatomyList').addEventListener('click', function (e) {
      var b = e.target.closest('[data-anat]'); if (!b) return;
      $$('#anatomyList button').forEach(function (x) { x.classList.toggle('on', x === b); });
      var key = b.dataset.anat, ids = key.split(',').filter(function (id) { return MB.byId(id); });
      st.select(ids);
      $('#anatomyNote').innerHTML = NOTES[key] ? L(NOTES[key]) : ids.map(function (id) { return '<b>' + L(MB.byId(id).name) + '</b> — ' + L(MB.byId(id).fn); }).join('<br>');
    });
    $('#anatomyList button').click();
  }

  /* ---------------- inspection lens ---------------- */
  function initLens() {
    var f = $('#lensFrame'), img = $('#lensImg'), lens = $('#lens'), z = 2.5;
    $('#lensZoom').addEventListener('input', function (e) { z = +e.target.value; });
    function move(e) {
      var r = f.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height) { f.classList.remove('on'); return; }
      f.classList.add('on');
      lens.style.left = x + 'px'; lens.style.top = y + 'px';
      lens.style.backgroundImage = 'url(' + img.currentSrc + ')';
      lens.style.backgroundSize = (r.width * z) + 'px ' + (r.height * z) + 'px';
      var lw = lens.offsetWidth / 2;
      lens.style.backgroundPosition = (-(x * z - lw)) + 'px ' + (-(y * z - lw)) + 'px';
    }
    f.addEventListener('pointermove', move);
    f.addEventListener('pointerdown', move);
    f.addEventListener('pointerleave', function () { f.classList.remove('on'); });
    f.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') f.classList.remove('on'); });
  }

  /* ---------------- input ---------------- */
  function inField(e) { var t = e.target; return t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable); }
  function bindKeys() {
    document.addEventListener('keydown', function (e) {
      if (MB.bootActive && MB.bootActive()) {
        if (e.key === 'Enter' && !$('#bootStart').disabled) { e.preventDefault(); MB.bootFinish(); }
        else if (e.key === 'Escape') MB.bootFinish();
        else if (e.key === 'f' || e.key === 'F') toggleFs();
        return;
      }
      var open = $$('.overlay').filter(function (o) { return !o.hidden; })[0];
      if (open) { if (e.key === 'Escape') closeOverlay(open); return; }
      if (inField(e) || e.ctrlKey || e.metaKey || e.altKey) return;
      var rtl = document.documentElement.dir === 'rtl';
      switch (e.key) {
        case 'ArrowRight': e.preventDefault(); step(rtl ? -1 : 1); break;
        case 'ArrowLeft': e.preventDefault(); step(rtl ? 1 : -1); break;
        case 'PageDown': e.preventDefault(); step(1); break;
        case 'PageUp': e.preventDefault(); step(-1); break;
        case ' ':
          if (e.target.closest && e.target.closest('button,[role=button],summary,a')) return;
          e.preventDefault(); step(e.shiftKey ? -1 : 1); break;
        case 'Home': e.preventDefault(); go(0); break;
        case 'End': e.preventDefault(); go(scenes.length - 1); break;
        case 'f': case 'F': toggleFs(); break;
        case 'l': case 'L': setLang(MB.lang() === 'ar' ? 'en' : 'ar'); break;
        case 'm': case 'M': openOverlay($('#mapOverlay')); break;
        case 'x': case 'X': if (scenes[cur].id === 'explorer') $('#xrayBtn').click(); break;
        default:
          if (/^[1-9]$/.test(e.key) && scenes[cur].querySelector('.q-opt:not(:disabled)')) {
            var o = $$('.q-opt', scenes[cur])[+e.key - 1]; o && o.click();
          }
      }
    });
    /* swipe */
    var sx = 0, sy = 0, st = 0;
    deck.addEventListener('touchstart', function (e) { var t = e.touches[0]; sx = t.clientX; sy = t.clientY; st = Date.now(); }, { passive: true });
    deck.addEventListener('touchend', function (e) {
      var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (Date.now() - st > 600 || Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * .6) return;
      if (e.target.closest('.lens-frame,.board-stage,input,.m-term,.pins-grid,#flowSvg,#ffSvg,.table-wrap')) return;
      var rtl = document.documentElement.dir === 'rtl';
      step((dx < 0) !== rtl ? 1 : -1);
    }, { passive: true });
  }

  function bindClicks() {
    document.addEventListener('click', function (e) {
      var g = e.target.closest('[data-go]');
      if (g) {
        var v = g.dataset.go;
        if (v === 'next') step(1); else if (v === 'prev') step(-1);
        else if (/^\d+$/.test(v)) go(+v - 1); else { var t = document.getElementById(v); if (t) go(scenes.indexOf(t)); }
        return;
      }
      var ex = e.target.closest('[data-explore]'); if (ex) { MB.exploreSelect(ex.dataset.explore); return; }
      var dv = e.target.closest('[data-dive]'); if (dv) { go(+dv.dataset.dive); return; }
      var z = e.target.closest('.zoomable img, .ip-thumbs img, .dive-media img');
      if (z) { openLightbox(z.currentSrc || z.src, z.alt); return; }
      var zf = e.target.closest('.zoomable'); if (zf && zf.querySelector('img')) { var im = zf.querySelector('img'); openLightbox(im.currentSrc || im.src, im.alt); return; }
      var lb = e.target.closest('[data-lb]'); if (lb) { openLightbox(lb.dataset.lb, ''); return; }
      var c = e.target.closest('[data-close]'); if (c) { closeOverlay(c.closest('.overlay')); return; }
      if (e.target.classList.contains('overlay')) closeOverlay(e.target);
      var sl = e.target.closest('[data-setlang]'); if (sl) setLang(sl.dataset.setlang);
    });
    $('#btnPrev').addEventListener('click', function () { step(-1); });
    $('#btnNext').addEventListener('click', function () { step(1); });
    $('#btnLang').addEventListener('click', function () { setLang(MB.lang() === 'ar' ? 'en' : 'ar'); });
    $('#btnMap').addEventListener('click', function () { openOverlay($('#mapOverlay')); });
    $('#btnFs').addEventListener('click', toggleFs);
    window.addEventListener('hashchange', function () { var n = parseInt(location.hash.slice(1), 10); if (n) go(n - 1, { noHash: true }); });
  }

  /* ---------------- boot ---------------- */
  function init() {
    var saved = MB.store.get('lang', null) || ((navigator.language || '').slice(0, 2) === 'ar' ? 'ar' : 'en');
    setLang(saved, true);
    $$('.scene.dive').forEach(function (s, k) { MB.buildDive(s, k + 1); });
    scenes = $$('.scene');
    buildNav();
    initExplorer(); initAnatomy(); initLens();
    MB.initFlow(); MB.initSizes(); MB.initMatch(); MB.initFind(); MB.initQuiz(); MB.initFinale();
    bindKeys(); bindClicks();
    MB.initBackground();
    var n = parseInt(location.hash.slice(1), 10);
    go(n ? n - 1 : 0, { noHash: !n });
    MB.initBoot(function () {
      var s = scenes[cur]; s.classList.remove('active'); void s.offsetWidth; s.classList.add('active'); enter(s);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
