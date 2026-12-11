/* Hind-TechLab · presentation controller: 16:9 stage scaling, navigation, language, explorer, topic slides */
'use strict';

(function () {
  var MB = window.MB, L = MB.L, $ = MB.$, $$ = MB.$$;
  var root = document.documentElement, stage = $('#stage'), scenes = [], idx = 0, inited = {};

  document.body.insertAdjacentHTML('afterbegin', MB.SVG_DEFS);

  /* ---------------- language ---------------- */
  function setLang(l) {
    root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr';
    MB.store.set('lang', l);
    document.title = l === 'ar' ? 'اللوحة الأم للحاسوب · Hind-TechLab' : 'Computer Motherboard · Hind-TechLab';
    updateHud();
  }
  MB.setLang = setLang;

  /* ---------------- stage scaling (fit) vs flow ---------------- */
  function layout() {
    var w = window.innerWidth, h = window.innerHeight;
    var flow = (w < 820 && h > w) || w < 520;
    root.classList.toggle('flow', flow);
    if (flow) { stage.style.transform = ''; return; }
    var s = Math.min(w / 1920, h / 1080);
    stage.style.transform = 'translate(' + ((w - 1920 * s) / 2).toFixed(1) + 'px,' + ((h - 1080 * s) / 2).toFixed(1) + 'px) scale(' + s.toFixed(5) + ')';
  }
  window.addEventListener('resize', layout);
  layout();

  /* ---------------- topic slides from data ---------------- */
  var VT = {
    socket: { en: 'Interactive · install the CPU', ar: 'تفاعلي · ركّب المعالج' },
    vrm: { en: 'Simulation · buck converter & phases', ar: 'محاكاة · المحوّل الخافض والأطوار' },
    power: { en: 'Interactive · pinouts & power-on timing', ar: 'تفاعلي · توزيع الأطراف وتوقيت التشغيل' },
    chipset: { en: 'Diagram · how the architecture changed', ar: 'مخطط · كيف تغيّرت البنية' },
    dimm: { en: 'Simulation · memory channels', ar: 'محاكاة · قنوات الذاكرة' },
    pcie: { en: 'Interactive · slots to scale & lane bandwidth', ar: 'تفاعلي · الفتحات بالمقياس ونطاق المسارات' },
    m2: { en: 'Interactive · sizes, keys & speed', ar: 'تفاعلي · المقاسات والمفاتيح والسرعة' },
    sata: { en: 'Interactive · connectors & speed race', ar: 'تفاعلي · الموصلات وسباق السرعة' },
    firmware: { en: 'Simulation · POST, BIOS vs UEFI', ar: 'محاكاة · POST وBIOS مقابل UEFI' },
    fan: { en: 'Simulation · 4-wire PWM fan lab', ar: 'محاكاة · مختبر مروحة PWM رباعية الأسلاك' },
    headers: { en: 'Interactive · header pin maps', ar: 'تفاعلي · خرائط أطراف رؤوس التوصيل' },
    io: { en: 'Interactive · rear I/O panel', ar: 'تفاعلي · لوحة المنافذ الخلفية' }
  };
  $$('.scene.topic').forEach(function (sc, n) {
    var t = MB.topic(sc.dataset.topic);
    sc.dataset.tEn = t.name.en; sc.dataset.tAr = t.name.ar;
    sc.innerHTML = '<div class="topic-grid">' +
      '<div class="card topic-visual"><div class="card-head"><h3>' + L(VT[t.widget]) + '</h3></div><div class="w-body" data-w="' + t.widget + '"></div></div>' +
      '<div class="topic-copy"><p class="eyebrow">' + L({ en: 'Component', ar: 'المكوّن' }) + ' ' + String(n + 1).padStart(2, '0') + '/12 · ' + L(MB.CATEGORIES[t.cat]) + '</p>' +
      '<h2 class="h2">' + L(t.name) + '</h2><p class="topic-fn">' + L(t.fn) + '</p>' +
      '<div class="tabs topic-tabs" role="tablist">' + [{ en: 'Key points', ar: 'النقاط الأساسية' }, { en: 'How it works', ar: 'كيف يعمل' }, { en: 'Words to know', ar: 'مصطلحات' }, { en: 'In the workshop', ar: 'في الورشة' }].map(function (x, i) { return '<button class="tab' + (i ? '' : ' on') + '" data-pane="' + i + '" role="tab">' + L(x) + '</button>'; }).join('') + '</div>' +
      '<div class="topic-pane on"><ul class="keylist">' + t.key.map(function (k) { return '<li>' + L(k) + '</li>'; }).join('') + '</ul>' +
        '<div class="easy"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/></svg><div><b>' + L({ en: 'Think of it like this', ar: 'تخيّلها هكذا' }) + '</b><p>' + L(t.easy) + '</p></div></div></div>' +
      '<div class="topic-pane"><ol class="steps">' + t.how.map(function (h) { return '<li>' + L(h) + '</li>'; }).join('') + '</ol></div>' +
      '<div class="topic-pane"><dl class="terms">' + t.terms.map(function (d) { return '<div><dt>' + MB.esc(d.t) + '</dt><dd>' + L(d) + '</dd></div>'; }).join('') + '</dl></div>' +
      '<div class="topic-pane"><ul class="tips">' + t.tips.map(function (d) { return '<li class="' + (d.w ? 'warn' : 'ok') + '">' + L(d) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="topic-foot"><div class="spec-chips">' + t.spec.map(function (s) { return '<span>' + MB.esc(s) + '</span>'; }).join('') + '</div>' +
      '<button class="locator" data-loc="' + t.parts[0] + '" aria-label="Show on the board"><div class="loc-board"></div><span class="locator-cap">' + L({ en: 'Find on board ›', ar: 'على اللوحة ‹' }) + '</span></button></div></div></div>';
    $$('.topic-tabs .tab', sc).forEach(function (tab) {
      tab.addEventListener('click', function () {
        $$('.topic-tabs .tab', sc).forEach(function (x) { x.classList.toggle('on', x === tab); });
        $$('.topic-pane', sc).forEach(function (p, i) { p.classList.toggle('on', i === +tab.dataset.pane); });
      });
    });
    $('.locator', sc).addEventListener('click', function () { openExplorer(t.parts[0]); });
  });

  scenes = $$('#deck .scene');
  var total = scenes.length;

  /* ---------------- HUD ---------------- */
  var nodes = $('#traceNodes');
  nodes.innerHTML = scenes.map(function (s, i) { return '<button data-i="' + i + '" aria-label="' + (i + 1) + '"></button>'; }).join('');
  $$('button', nodes).forEach(function (b) { b.addEventListener('click', function () { go(+b.dataset.i); }); });
  function title(i) { var s = scenes[i]; return MB.lang() === 'ar' ? s.dataset.tAr : s.dataset.tEn; }
  function updateHud() {
    if (!scenes.length) return;
    $('#hudTitle').textContent = title(idx);
    $('#counter').textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(total).padStart(2, '0');
    $('#traceFill').style.width = (idx / (total - 1) * 100) + '%';
    $('#trace').setAttribute('aria-valuenow', idx + 1); $('#trace').setAttribute('aria-valuemax', total);
    $$('button', nodes).forEach(function (b, i) { b.className = i === idx ? 'on' : i < idx ? 'done' : ''; b.setAttribute('data-label', (i + 1) + ' · ' + title(i)); });
    $('#btnPrev').disabled = idx === 0; $('#btnNext').disabled = idx === total - 1;
    $('#mapGrid').innerHTML = scenes.map(function (s, i) { return '<button data-map="' + i + '" class="' + (i === idx ? 'on' : '') + '"><b>' + String(i + 1).padStart(2, '0') + '</b>' + MB.esc(title(i)) + '</button>'; }).join('');
  }

  /* ---------------- navigation ---------------- */
  function go(i, opts) {
    i = Math.max(0, Math.min(total - 1, i));
    if (i !== idx && scenes[idx].querySelector('#findBoard') && MB.findLeave) MB.findLeave();
    scenes.forEach(function (s, k) { s.classList.toggle('active', k === i); s.classList.toggle('prev', k < i); s.setAttribute('aria-hidden', k === i ? 'false' : 'true'); });
    idx = i;
    initScene(scenes[i]);
    updateHud();
    if (root.classList.contains('flow')) window.scrollTo(0, 0);
    if (!(opts && opts.noHash)) history.replaceState(null, '', '#' + (i + 1));
  }
  MB.go = go;
  function next() { go(idx + 1); }
  function prev() { go(idx - 1); }
  $('#btnNext').addEventListener('click', next);
  $('#btnPrev').addEventListener('click', prev);
  document.addEventListener('click', function (e) {
    var g = e.target.closest('[data-go]'); if (!g) return;
    var v = g.dataset.go;
    if (v === 'next') next(); else if (v === 'explorer') openExplorer(); else go(+v - 1);
  });

  /* ---------------- lazy scene initialisation ---------------- */
  var explorer = null, zoneBoard = null;
  function initScene(s) {
    var key = scenes.indexOf(s);
    if (inited[key]) return; inited[key] = true;
    var w = $('.w-body', s);
    if (w && MB.W[w.dataset.w]) MB.W[w.dataset.w](w);
    var loc = $('.loc-board', s);
    if (loc) { var lb = MB.mountBoard(loc, { tags: false, label: 'Location on the motherboard' }); lb.select(MB.topic(s.dataset.topic).parts); }
    if ($('#heroBoard', s)) $('#heroBoard').innerHTML = MB.boardSVG({ cls: 'live', tags: false, label: 'Illustrated motherboard' });
    if ($('#layers', s)) MB.initLayers();
    if ($('#zoneBoard', s)) initZones();
    if ($('#explorerBoard', s)) initExplorer();
    if ($('#flowSvg', s)) MB.initFlow();
    if ($('#ffSvg', s)) MB.initSizes();
    if ($('#caseRow', s)) MB.initCases();
    if ($('#orderList', s)) MB.initOrder();
    if ($('#matchTerms', s)) MB.initMatch();
    if ($('#findBoard', s)) MB.initFind();
    if ($('#quiz', s)) MB.initQuiz();
  }

  /* ---------------- zones ---------------- */
  function initZones() {
    zoneBoard = MB.mountBoard($('#zoneBoard'), { interactive: true, label: 'Motherboard zones', onPick: function (id) { var z = MB.ZONES.filter(function (z) { return z.parts.indexOf(id) > -1; })[0]; if (z) pickZone(z.id); } });
    zoneBoard.svg.classList.add('pick');
    $('#zoneList').innerHTML = MB.ZONES.map(function (z) { return '<li><button data-z="' + z.id + '">' + L(z.name) + '</button></li>'; }).join('');
    $$('#zoneList button').forEach(function (b) { b.addEventListener('click', function () { pickZone(b.dataset.z); }); });
    pickZone(MB.ZONES[0].id);
  }
  function pickZone(id) {
    var z = MB.ZONES.filter(function (x) { return x.id === id; })[0];
    $$('#zoneList button').forEach(function (b) { b.classList.toggle('on', b.dataset.z === id); });
    zoneBoard.select(z.parts);
    $$('.tag', zoneBoard.svg).forEach(function (t) { t.classList.toggle('show', z.parts.indexOf(t.dataset.id) > -1); });
    $('#zoneNote').innerHTML = L(z.text);
  }

  /* ---------------- explorer ---------------- */
  var exSel = null, exCat = 'all', tour = null;
  function initExplorer() {
    explorer = MB.mountBoard($('#explorerBoard'), {
      interactive: true, live: true, label: 'Interactive motherboard — select a component',
      onPick: function (id) { if (id) { stopTour(); selectPart(id); } }
    });
    explorer.svg.classList.add('pick');
    $('#xrayBtn').addEventListener('click', function () { var on = this.getAttribute('aria-pressed') !== 'true'; this.setAttribute('aria-pressed', on); explorer.xray(on); });
    $('#liveBtn').addEventListener('click', function () { var on = this.getAttribute('aria-pressed') !== 'true'; this.setAttribute('aria-pressed', on); explorer.svg.classList.toggle('live', on); });
    $('#tourBtn').addEventListener('click', function () { if (tour) stopTour(); else startTour(); });
    renderPanel();
    if (exSel) selectPart(exSel);
  }
  function visibleParts() { return MB.PARTS.filter(function (p) { return exCat === 'all' || p.cat === exCat; }); }
  function renderPanel() {
    var p = exSel && MB.part(exSel), cats = Object.keys(MB.CATEGORIES);
    var h = '<div class="cat-filter">' + '<button class="chip-btn' + (exCat === 'all' ? ' on' : '') + '" data-cat="all">' + L({ en: 'All', ar: 'الكل' }) + '</button>' +
      cats.map(function (c) { return '<button class="chip-btn' + (exCat === c ? ' on' : '') + '" data-cat="' + c + '">' + L(MB.CATEGORIES[c]) + '</button>'; }).join('') + '</div>';
    h += '<div class="part-list">' + MB.PARTS.map(function (x) { return '<button data-part="' + x.id + '" class="' + (x.id === exSel ? 'on' : '') + (exCat !== 'all' && x.cat !== exCat ? ' dim' : '') + '" title="' + MB.esc(x.name.en) + '">' + MB.esc(x.short) + '</button>'; }).join('') + '</div>';
    if (p) {
      var t = MB.topic(p.topic);
      h += '<span class="info-cat">' + L(MB.CATEGORIES[p.cat]) + '</span><h2 class="info-name">' + L(p.name) + '</h2><span class="info-spec">' + MB.esc(p.spec) + '</span>' +
        '<p class="info-text">' + L(p.info) + '</p><p class="info-fn">' + L(t.fn) + '</p>' +
        '<div class="info-nav"><button class="chip-btn" data-step="-1">‹ ' + L({ en: 'Previous', ar: 'السابق' }) + '</button><button class="chip-btn" data-step="1">' + L({ en: 'Next', ar: 'التالي' }) + ' ›</button>' +
        '<span style="flex:1"></span><button class="btn btn-primary" data-lesson="' + p.topic + '">' + L({ en: 'Open the lesson', ar: 'افتح الدرس' }) + ' <svg viewBox="0 0 24 24" class="dir-arrow"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div>';
    } else {
      h += '<span class="info-cat">' + L({ en: 'Explorer', ar: 'المستكشف' }) + '</span><h2 class="info-name">' + L({ en: 'Select any component', ar: 'اختر أي مكوّن' }) + '</h2>' +
        '<p class="info-text">' + L({ en: 'Click a part on the board — or use the buttons above. Turn on X-ray to see every label, or start the guided tour.', ar: 'انقر قطعة على اللوحة — أو استخدم الأزرار أعلاه. فعّل «إظهار الأسماء» لرؤية كل التسميات، أو ابدأ الجولة الموجّهة.' }) + '</p>' +
        '<p class="info-fn">' + L({ en: 'Keyboard: Tab moves between parts, Enter selects. X toggles labels.', ar: 'لوحة المفاتيح: Tab للتنقّل بين القطع وEnter للاختيار. X لإظهار الأسماء.' }) + '</p>';
    }
    var panel = $('#infoPanel'); panel.innerHTML = h;
    $$('[data-cat]', panel).forEach(function (b) { b.addEventListener('click', function () { stopTour(); exCat = b.dataset.cat; exSel = null; renderPanel(); explorer.select(exCat === 'all' ? [] : visibleParts().map(function (x) { return x.id; })); }); });
    $$('[data-part]', panel).forEach(function (b) { b.addEventListener('click', function () { stopTour(); selectPart(b.dataset.part); }); });
    $$('[data-step]', panel).forEach(function (b) { b.addEventListener('click', function () { stopTour(); step(+b.dataset.step); }); });
    var les = $('[data-lesson]', panel); if (les) les.addEventListener('click', function () { stopTour(); openLesson(les.dataset.lesson); });
  }
  function selectPart(id) {
    exSel = id;
    var p = MB.part(id); if (exCat !== 'all' && p.cat !== exCat) exCat = 'all';
    if (explorer) { explorer.select([id]); renderPanel(); }
  }
  function step(d) { var v = visibleParts(), i = v.map(function (x) { return x.id; }).indexOf(exSel); selectPart(v[(i + d + v.length) % v.length].id); }
  function startTour() { exCat = 'all'; $('#tourBtn').classList.add('on'); var order = MB.PARTS.map(function (p) { return p.id; }), k = exSel ? order.indexOf(exSel) : -1; function adv() { k = (k + 1) % order.length; selectPart(order[k]); } adv(); tour = setInterval(function () { if (scenes[idx].id !== 'explorer') return stopTour(); adv(); }, 4200); }
  function stopTour() { if (tour) { clearInterval(tour); tour = null; $('#tourBtn').classList.remove('on'); } }
  function openExplorer(id) {
    var i = scenes.indexOf($('#explorer'));
    go(i);
    if (id) selectPart(id);
  }
  function openLesson(topicId) { var s = $('.scene.topic[data-topic="' + topicId + '"]'); go(scenes.indexOf(s)); }
  MB.openExplorer = openExplorer;

  /* ---------------- map overlay ---------------- */
  var map = $('#mapOverlay');
  function toggleMap(on) { map.hidden = on === undefined ? !map.hidden : !on; if (!map.hidden) { var b = $('#mapGrid .on'); b && b.focus({ preventScroll: true }); } }
  $('#btnMap').addEventListener('click', function () { toggleMap(); });
  map.addEventListener('click', function (e) { if (e.target === map || e.target.closest('[data-close]')) toggleMap(false); var m = e.target.closest('[data-map]'); if (m) { go(+m.dataset.map); toggleMap(false); } });

  /* ---------------- fullscreen ---------------- */
  function isFs() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function toggleFs() {
    var d = document, el = d.documentElement;
    if (!isFs()) {
      var rq = el.requestFullscreen || el.webkitRequestFullscreen;
      if (!rq) { MB.toast({ en: 'Full screen is not supported on this device', ar: 'ملء الشاشة غير مدعوم على هذا الجهاز' }); return; }
      var p = rq.call(el); if (p && p.catch) p.catch(function () { MB.toast({ en: 'Full screen was blocked by the browser', ar: 'منع المتصفح وضع ملء الشاشة' }); });
    } else (d.exitFullscreen || d.webkitExitFullscreen).call(d);
  }
  MB.toggleFs = toggleFs;
  $('#btnFs').addEventListener('click', toggleFs);
  function fsIcon() { $('#btnFs').innerHTML = isFs() ? '<svg viewBox="0 0 24 24"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>'; setTimeout(layout, 60); }
  document.addEventListener('fullscreenchange', fsIcon); document.addEventListener('webkitfullscreenchange', fsIcon);

  $('#btnLang').addEventListener('click', function () { setLang(MB.lang() === 'ar' ? 'en' : 'ar'); });
  $$('[data-setlang]').forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.setlang); }); });

  /* ---------------- keyboard ---------------- */
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    if (MB.bootActive && MB.bootActive()) { if (e.key === 'f' || e.key === 'F') toggleFs(); return; }
    var rtl = root.dir === 'rtl', k = e.key;
    if (k === 'Escape') { if (!map.hidden) toggleMap(false); return; }
    if (!map.hidden) return;
    if (k === 'ArrowRight') { e.preventDefault(); rtl ? prev() : next(); }
    else if (k === 'ArrowLeft') { e.preventDefault(); rtl ? next() : prev(); }
    else if (k === 'PageDown') { e.preventDefault(); next(); }
    else if (k === 'PageUp') { e.preventDefault(); prev(); }
    else if (k === ' ' && !(tag === 'button' || e.target.getAttribute('role') === 'button' || e.target.closest('.hit'))) { e.preventDefault(); e.shiftKey ? prev() : next(); }
    else if (k === 'Home') { e.preventDefault(); go(0); }
    else if (k === 'End') { e.preventDefault(); go(total - 1); }
    else if (k === 'f' || k === 'F') toggleFs();
    else if (k === 'l' || k === 'L') setLang(MB.lang() === 'ar' ? 'en' : 'ar');
    else if (k === 'm' || k === 'M') toggleMap();
    else if ((k === 'x' || k === 'X') && scenes[idx].id === 'explorer') $('#xrayBtn').click();
    else if (/^[1-4]$/.test(k) && $('#quiz', scenes[idx]) && MB.quizKey) MB.quizKey(+k);
  });

  /* ---------------- swipe (touch) ---------------- */
  var tx0 = null, ty0;
  $('#deck').addEventListener('touchstart', function (e) {
    if (e.touches.length !== 1 || e.target.closest('input, .order-item, .term, .board-host, svg.w-svg')) { tx0 = null; return; }
    tx0 = e.touches[0].clientX; ty0 = e.touches[0].clientY;
  }, { passive: true });
  $('#deck').addEventListener('touchend', function (e) {
    if (tx0 === null) return;
    var dx = e.changedTouches[0].clientX - tx0, dy = e.changedTouches[0].clientY - ty0; tx0 = null;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) { var fwd = dx < 0; if (root.dir === 'rtl') fwd = !fwd; fwd ? next() : prev(); }
  }, { passive: true });

  window.addEventListener('hashchange', function () { var n = parseInt(location.hash.slice(1), 10); if (!isNaN(n) && n - 1 !== idx) go(n - 1, { noHash: true }); });

  /* ---------------- start ---------------- */
  setLang(MB.store.get('lang', 'en'));
  MB.initFinale();
  var start = parseInt((location.hash || '').slice(1), 10);
  go(isNaN(start) ? 0 : start - 1, { noHash: isNaN(start) });
  MB.initBackground();
  MB.initBoot(function () { var b = $('#btnNext'); b && b.focus({ preventScroll: true }); });
})();
