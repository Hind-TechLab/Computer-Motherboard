/* Hind-TechLab · component illustrations & simulations (all original SVG, drawn in code)
 * MB.W.<name>(body) renders one topic widget into a .w-body element.
 */
'use strict';

(function () {
  var MB = window.MB, L = MB.L, esc = MB.esc;
  var W = MB.W = {};

  /* ---------- helpers ---------- */
  function tx(x, y, o, a) {
    a = a || '';
    var cm = a.match(/class="([^"]*)"/), extra = cm ? ' ' + cm[1] : '';
    if (cm) a = a.replace(cm[0], '');
    if (typeof o === 'string') return '<text x="' + x + '" y="' + y + '"' + (extra ? ' class="' + extra.trim() + '"' : '') + ' ' + a + '>' + esc(o) + '</text>';
    return '<text class="en' + extra + '" x="' + x + '" y="' + y + '" ' + a + '>' + o.en + '</text><text class="ar' + extra + '" x="' + x + '" y="' + y + '" ' + a + '>' + o.ar + '</text>';
  }
  function alive(el) { var s = el.closest('.scene'); return !!s && s.classList.contains('active') && !document.hidden; }
  function every(el, ms, fn) { return setInterval(function () { if (alive(el)) fn(); }, ms); }
  function chips(items, cur, attr) {
    return items.map(function (it) { return '<button class="chip-btn' + (it.v === cur ? ' on' : '') + '" data-' + attr + '="' + it.v + '">' + L(it.l) + '</button>'; }).join('');
  }
  function onChips(root, attr, fn) {
    MB.$$('[data-' + attr + ']', root).forEach(function (b) {
      b.addEventListener('click', function () {
        MB.$$('[data-' + attr + ']', root).forEach(function (x) { x.classList.toggle('on', x === b); });
        fn(b.getAttribute('data-' + attr));
      });
    });
  }
  function svg(vb, inner, cls) { return '<svg class="w-svg' + (cls ? ' ' + cls : '') + '" viewBox="' + vb + '" role="img">' + inner + '</svg>'; }
  function pinButtons(list, cols, colorOf, labelOf) {
    return '<div class="pin-grid" style="grid-template-columns:repeat(' + cols + ',1fr)">' + list.map(function (p) {
      if (!p) return '<span></span>';
      return '<button class="pin" data-pin="' + p.n + '" style="background:' + colorOf(p) + '">' + labelOf(p) + '</button>';
    }).join('') + '</div>';
  }
  MB.wtx = tx;

  /* =====================================================================
   * 1 · CPU SOCKET — LGA / PGA top view with installation stepper
   * ===================================================================== */
  W.socket = function (b) {
    var mode = 'lga', step = 0;
    var STEPS = {
      lga: [
        { en: 'Lift the retention lever', ar: 'ارفع ذراع التثبيت' },
        { en: 'Open the load plate', ar: 'افتح لوح التحميل' },
        { en: 'Align the triangle (pin 1) marks', ar: 'طابِق علامتَي المثلث (الطرف 1)' },
        { en: 'Lower the CPU straight down — no force', ar: 'أنزل المعالج عموديًا — دون ضغط' },
        { en: 'Close the load plate', ar: 'أغلق لوح التحميل' },
        { en: 'Lock the lever under its hook', ar: 'ثبّت الذراع تحت خطّافه' }
      ],
      pga: [
        { en: 'Raise the ZIF lever to 90°', ar: 'ارفع ذراع ZIF إلى 90°' },
        { en: 'Align the triangle (pin 1) marks', ar: 'طابِق علامتَي المثلث (الطرف 1)' },
        { en: 'Let the pins drop into the holes — zero force', ar: 'اترك الأرجل تنزل في الثقوب — دون أي قوة' },
        { en: 'Lower the lever to lock the CPU', ar: 'أنزل الذراع لتثبيت المعالج' }
      ]
    };
    var CAP = {
      lga: { en: '<b>LGA</b> — the springy contacts are in the socket; the CPU has flat gold pads. A load plate presses it down evenly.', ar: '<b>LGA</b> — نقاط التلامس النابضية في المقبس، والمعالج يحمل أسطحًا ذهبية مسطّحة. يضغطه لوح التحميل بالتساوي.' },
      pga: { en: '<b>PGA</b> — the pins are on the CPU and drop into the holes of a ZIF (zero insertion force) socket.', ar: '<b>PGA</b> — الأرجل على المعالج وتنزل في ثقوب مقبس ZIF (قوة إدخال صفرية).' }
    };
    function field() {
      var s = '', pga = mode === 'pga';
      for (var x = 112; x <= 348; x += 9.5) for (var y = 72; y <= 328; y += 9.5) {
        if (!pga && x > 188 && x < 272 && y > 160 && y < 240) continue;
        s += pga ? '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="2.4" fill="#2a2f3a"/>' : '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="2" fill="url(#g-gold)"/>';
      }
      return s;
    }
    function draw() {
      var pga = mode === 'pga';
      var s = '<defs><filter id="sockSh"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-opacity=".5"/></filter></defs>';
      s += '<rect x="40" y="16" width="440" height="372" rx="14" fill="#0b2a56" opacity=".5"/>';
      s += '<rect x="80" y="40" width="300" height="320" rx="10" fill="' + (pga ? '#e9e6dc' : '#1b2130') + '" stroke="' + (pga ? '#b9b3a3' : '#3a4560') + '" stroke-width="3" filter="url(#sockSh)"/>';
      s += field();
      if (!pga) s += '<rect x="188" y="160" width="84" height="80" rx="4" fill="#0d1220"/>';
      s += '<path class="mk" d="M88 352l18 0-18-18z" fill="#ffc24a"/>';
      /* CPU */
      s += '<g id="sCpu" style="transition:transform .8s cubic-bezier(.2,.8,.2,1),opacity .6s;transform-box:view-box">' +
        '<rect x="104" y="64" width="252" height="272" rx="6" fill="#1d5a3b" stroke="#2f7d55" stroke-width="2"/>' +
        '<rect x="134" y="94" width="192" height="212" rx="12" fill="url(#g-metal)" stroke="#8d99ad"/>' +
        '<text x="230" y="196" text-anchor="middle" font-size="26" font-weight="800" fill="#4b5568" font-family="Orbitron,sans-serif">CPU</text>' +
        '<text x="230" y="222" text-anchor="middle" font-size="12" fill="#5b6578">' + (pga ? 'PGA' : 'LGA') + '</text>' +
        '<path class="mk" d="M112 328l16 0-16-16z" fill="#ffc24a"/></g>';
      /* load plate */
      if (!pga) s += '<g id="sPlate" style="transition:transform .8s cubic-bezier(.2,.8,.2,1);transform-origin:230px 52px;transform-box:view-box">' +
        '<path d="M92 52h276v296H92zM126 88v224h208V88z" fill-rule="evenodd" fill="url(#g-metal-h)" stroke="#97a3b8" stroke-width="2" opacity=".96"/>' +
        '<rect x="200" y="338" width="60" height="16" rx="4" fill="url(#g-metal)"/></g>';
      /* lever */
      s += '<g id="sLever" style="transition:transform .8s cubic-bezier(.2,.8,.2,1);transform-origin:404px ' + (pga ? '352' : '56') + 'px;transform-box:view-box">' +
        '<rect x="398" y="56" width="12" height="296" rx="6" fill="url(#g-metal)" stroke="#8d99ad"/>' +
        (pga ? '<rect x="392" y="52" width="24" height="18" rx="6" fill="url(#g-metal)"/>' : '<rect x="392" y="340" width="24" height="18" rx="6" fill="url(#g-metal)"/>') + '</g>';
      if (!pga) s += '<path d="M388 360h30v14h-30z" fill="#59647a"/>';
      s += tx(230, 384, { en: 'Top view · not to scale', ar: 'منظر علوي · ليس بالمقياس' }, 'text-anchor="middle" font-size="12" fill="#8fa6cf"');
      return svg('30 8 460 386', s);
    }
    b.innerHTML = '<div class="w-ctrl" style="margin:0 0 .4em">' + chips([{ v: 'lga', l: 'LGA' }, { v: 'pga', l: 'PGA' }], mode, 'sm') +
      '<span style="flex:1"></span><button class="btn btn-primary" data-act="next">' + L({ en: 'Next step ›', ar: 'الخطوة التالية ‹' }) + '</button><button class="chip-btn" data-act="reset">↺</button></div>' +
      '<div class="w-split"><div class="sock-art"></div><ol class="steps-mini"></ol></div><p class="w-cap"></p>';
    var art = MB.$('.sock-art', b), list = MB.$('.steps-mini', b), cap = MB.$('.w-cap', b);
    function render() {
      art.innerHTML = draw();
      list.innerHTML = STEPS[mode].map(function (t, i) { return '<li class="' + (i < step ? 'done' : i === step ? 'on' : '') + '">' + (i + 1) + '. ' + L(t) + '</li>'; }).join('');
      cap.innerHTML = L(CAP[mode]);
      requestAnimationFrame(update);
    }
    function update() {
      var lga = mode === 'lga', st = step;
      var leverOpen = lga ? (st >= 1 && st < 6) : (st >= 1 && st < 4);
      var plateOpen = lga && st >= 2 && st < 5;
      var cpu = lga ? (st < 3 ? 'off' : st === 3 ? 'align' : 'in') : (st < 2 ? 'off' : st === 2 ? 'align' : 'in');
      var lv = MB.$('#sLever', art), pl = MB.$('#sPlate', art), c = MB.$('#sCpu', art);
      lv.style.transform = leverOpen ? (lga ? 'rotate(-26deg)' : 'rotate(26deg) translateX(30px)') : 'none';
      if (pl) pl.style.transform = plateOpen ? 'scaleY(-.22)' : 'none';
      c.style.opacity = cpu === 'off' ? 0 : 1;
      c.style.transform = cpu === 'off' ? 'translateY(-60px)' : cpu === 'align' ? 'translateY(-26px)' : 'none';
      MB.$$('.mk', art).forEach(function (m) { m.classList.toggle('blink', cpu === 'align'); });
      MB.$$('li', list).forEach(function (li, i) { li.className = i < st ? 'done' : i === st ? 'on' : ''; });
    }
    onChips(b, 'sm', function (v) { mode = v; step = 0; render(); });
    MB.$('[data-act="next"]', b).addEventListener('click', function () {
      if (step >= STEPS[mode].length) { step = 0; } else step++;
      update();
      if (step === STEPS[mode].length) MB.toast({ en: 'CPU installed ✓', ar: 'تم تركيب المعالج ✓' });
    });
    MB.$('[data-act="reset"]', b).addEventListener('click', function () { step = 0; update(); });
    render();
  };

  /* =====================================================================
   * 2 · VRM — synchronous buck converter + interleaved phases
   * ===================================================================== */
  W.vrm = function (b) {
    var N = 4, V = 1.2, on = true;
    function coil(x0, y, n, r) { var d = 'M' + x0 + ' ' + y; for (var i = 0; i < n; i++) d += 'a' + r + ' ' + r + ' 0 0 1 ' + (2 * r) + ' 0'; return d; }
    var sch = '' +
      '<g fill="none" stroke="#4a6fa8" stroke-width="3" stroke-linejoin="round">' +
      '<path d="M40 70H120M190 70H260M368 70H540V100"/><path d="M260 70V112M260 152V200H540V160M450 70V118M450 132V200"/></g>' +
      '<path id="pOn" class="vflow" d="M40 70H120M190 70H260M260 70H540" />' +
      '<path id="pOff" class="vflow" d="M260 200V152M260 112V70H540" />' +
      '<path d="' + coil(272, 70, 4, 12) + '" fill="none" stroke="#ffb43c" stroke-width="4"/>' +
      '<g id="q1"><rect x="120" y="50" width="70" height="40" rx="6" class="fet"/><text x="155" y="76" text-anchor="middle" class="t">Q1 HS</text></g>' +
      '<g id="q2"><rect x="225" y="112" width="70" height="40" rx="6" class="fet"/><text x="260" y="138" text-anchor="middle" class="t">Q2 LS</text></g>' +
      '<path d="M432 118h36M432 132h36" stroke="#7cf0ff" stroke-width="4"/>' +
      '<rect x="505" y="100" width="70" height="60" rx="8" fill="#0f2a5c" stroke="#19e3ff" stroke-width="2"/><text x="540" y="136" text-anchor="middle" class="t">CPU</text>' +
      '<path d="M250 206h20M254 212h12M258 218h4M440 206h20M444 212h12M448 218h4" stroke="#8fa6cf" stroke-width="2"/>' +
      '<rect x="40" y="118" width="130" height="48" rx="8" fill="#13244a" stroke="#b48cff" stroke-width="2"/>' + tx(105, 147, { en: 'PWM controller', ar: 'متحكّم PWM' }, 'text-anchor="middle" class="t s"') +
      '<path d="M155 118V90M170 142H225" stroke="#b48cff" stroke-width="2" stroke-dasharray="5 4" fill="none"/>' +
      '<path d="M540 160V178H105V166" stroke="#b48cff" stroke-width="1.5" stroke-dasharray="3 4" fill="none"/><text x="330" y="174" text-anchor="middle" class="t s" fill="#b48cff">VID</text>' +
      '<text x="40" y="54" class="t">+12 V</text><text x="320" y="54" text-anchor="middle" class="t">L</text><text x="482" y="130" class="t">C</text>' +
      '<text x="420" y="54" text-anchor="middle" class="t vo">Vcore</text>' + tx(260, 240, { en: 'SW node', ar: 'عقدة التبديل' }, 'text-anchor="middle" class="t s"');
    b.innerHTML = '<style>.vflow{fill:none;stroke:#19e3ff;stroke-width:5;stroke-dasharray:10 14;opacity:0;transition:opacity .2s;animation:dash .6s linear infinite}.vflow.on{opacity:1}' +
      '.fet{fill:#1a2438;stroke:#4a6fa8;stroke-width:2;transition:.2s}.on>.fet{fill:#0d4a6a;stroke:#19e3ff}.w-svg .t{fill:#e6efff;font-size:15px;font-weight:700}.w-svg .t.s{font-size:12px;font-weight:600;fill:#a9bde0}</style>' +
      svg('20 20 570 230', sch, 'vrm-sch') +
      '<svg class="w-svg vrm-wave" viewBox="0 0 600 200" role="img"></svg>' +
      '<div class="w-ctrl"><label>' + L({ en: 'Phases', ar: 'الأطوار' }) + ' <input type="range" min="1" max="8" value="4" data-k="n"> <span class="w-out" data-o="n"></span></label>' +
      '<label>Vcore <input type="range" min="0.8" max="1.5" step="0.05" value="1.2" data-k="v"> <span class="w-out" data-o="v"></span></label></div>' +
      '<p class="w-cap"></p>';
    var wave = MB.$('.vrm-wave', b), cap = MB.$('.w-cap', b);
    function drawWave() {
      var D = V / 12, P = 120, x0 = 70, h = Math.min(24, 150 / N), s = '';
      for (var k = 0; k < N; k++) {
        var y = 12 + k * (h + 4), off = P * k / N, d = 'M' + x0 + ' ' + (y + h);
        for (var c = -1; c < 5; c++) {
          var a = x0 + off + c * P, w = Math.max(3, D * P), a1 = Math.max(x0, a), a2 = Math.min(x0 + 4 * P, a + w);
          if (a2 <= x0 || a1 >= x0 + 4 * P || a2 <= a1) continue;
          d += 'H' + a1.toFixed(1) + 'V' + y + 'H' + a2.toFixed(1) + 'V' + (y + h);
        }
        d += 'H' + (x0 + 4 * P);
        s += '<text x="' + (x0 - 12) + '" y="' + (y + h - 4) + '" text-anchor="end" font-size="12" fill="#8fa6cf" font-family="JetBrains Mono">Φ' + (k + 1) + '</text><path d="' + d + '" fill="none" stroke="' + (k ? '#2f7bff' : '#19e3ff') + '" stroke-width="2"/>';
      }
      var yb = 12 + N * (h + 4) + 8, rip = 14 / N;
      var rd = 'M' + x0 + ' ' + (yb + 14);
      for (var i = 0; i <= 4 * N; i++) { var xx = x0 + i * P / N; rd += 'L' + (xx + P / N / 2).toFixed(1) + ' ' + (yb + 14 - rip) + 'L' + (xx + P / N).toFixed(1) + ' ' + (yb + 14 + rip); }
      s += '<text x="' + (x0 - 12) + '" y="' + (yb + 18) + '" text-anchor="end" font-size="12" fill="#7cf0ff" font-family="JetBrains Mono">Vout</text><path d="' + rd + '" fill="none" stroke="#7cf0ff" stroke-width="2" clip-path="url(#vclip)"/>';
      s += '<clipPath id="vclip"><rect x="' + x0 + '" y="0" width="' + (4 * P) + '" height="200"/></clipPath>';
      wave.setAttribute('viewBox', '0 0 600 ' + (yb + 36));
      wave.innerHTML = s;
      MB.$('[data-o="n"]', b).textContent = N;
      MB.$('[data-o="v"]', b).textContent = V.toFixed(2) + ' V';
      var per = (120 / N).toFixed(0);
      cap.innerHTML = L({
        en: 'Duty cycle D = Vout ÷ Vin = ' + V.toFixed(2) + ' ÷ 12 ≈ <b>' + (D * 100).toFixed(1) + ' %</b>. Phases switch in turn, so ripple shrinks as phases are added. Example: a 120 A load ÷ ' + N + ' phases ≈ <b>' + per + ' A per phase</b>. (Animation slowed — real VRMs switch at hundreds of kHz.)',
        ar: 'نسبة التشغيل D = Vout ÷ Vin = ' + V.toFixed(2) + ' ÷ 12 ≈ <b>' + (D * 100).toFixed(1) + ' %</b>. تعمل الأطوار بالتناوب، لذا يقل التموّج كلما زادت الأطوار. مثال: حمل 120 A ÷ ' + N + ' أطوار ≈ <b>' + per + ' A لكل طور</b>. (الحركة مبطّأة — تعمل VRM الحقيقية بمئات الكيلوهرتز.)'
      });
    }
    MB.$$('input', b).forEach(function (r) { r.addEventListener('input', function () { if (r.dataset.k === 'n') N = +r.value; else V = +r.value; drawWave(); }); });
    drawWave();
    var tick = 0;
    every(b, 450, function () {
      tick = (tick + 1) % 3; on = tick === 0;
      MB.$('#pOn', b).classList.toggle('on', on); MB.$('#pOff', b).classList.toggle('on', !on);
      MB.$('#q1', b).classList.toggle('on', on); MB.$('#q2', b).classList.toggle('on', !on);
    });
  };

  /* =====================================================================
   * 3 · POWER — ATX 24-pin, EPS 12V, power-on timing
   * ===================================================================== */
  var RAIL = {
    '+3.3V': { c: '#ff9b3d', en: '+3.3 V supply rail (orange wire)', ar: 'خط تغذية ‎+3.3 V (سلك برتقالي)' },
    '+5V': { c: '#ff5d5d', en: '+5 V supply rail (red wire)', ar: 'خط تغذية ‎+5 V (سلك أحمر)' },
    '+12V': { c: '#ffd84a', en: '+12 V supply rail (yellow wire)', ar: 'خط تغذية ‎+12 V (سلك أصفر)' },
    '−12V': { c: '#4aa3ff', en: '−12 V (blue wire) — legacy, very low current', ar: '‎−12 V (سلك أزرق) — قديم وتياره منخفض جدًا' },
    'GND': { c: '#4a5568', en: 'Ground — the return path for current (black wire)', ar: 'الأرضي — مسار عودة التيار (سلك أسود)' },
    'PS_ON#': { c: '#3cf0a0', en: 'PS_ON# (green wire): the board pulls it to ground to switch the PSU on', ar: 'PS_ON#‏ (سلك أخضر): توصله اللوحة بالأرضي لتشغيل المزوّد' },
    'PWR_OK': { c: '#b8c2d6', en: 'PWR_OK (grey wire): high when all outputs are stable', ar: 'PWR_OK (سلك رمادي): يرتفع عند استقرار جميع المخارج' },
    '+5VSB': { c: '#b48cff', en: '+5 V standby (purple wire): on whenever the PSU is plugged in', ar: '‎+5 V استعداد (سلك بنفسجي): موجود طالما المزوّد موصول' },
    'NC': { c: '#e8eef8', en: 'Not connected (pin 20; −5 V on very old supplies)', ar: 'غير موصول (الطرف 20؛ كان ‎−5 V في المزوّدات القديمة جدًا)' }
  };
  var ATX24 = ['+3.3V', '+3.3V', 'GND', '+5V', 'GND', '+5V', 'GND', 'PWR_OK', '+5VSB', '+12V', '+12V', '+3.3V', '+3.3V', '−12V', 'GND', 'PS_ON#', 'GND', 'GND', 'GND', 'NC', '+5V', '+5V', '+5V', 'GND'];
  W.power = function (b) {
    var view = 'atx';
    b.innerHTML = '<div class="w-ctrl" style="margin:0 0 .6em">' + chips([{ v: 'atx', l: { en: 'ATX 24-pin', ar: 'ATX ذو 24 طرفًا' } }, { v: 'eps', l: 'EPS 12V 8-pin' }, { v: 'seq', l: { en: 'Power-on timing', ar: 'توقيت التشغيل' } }], view, 'pv') + '</div><div class="pw-body" style="flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center"></div>';
    var body = MB.$('.pw-body', b);
    function pinsView(list, cols, title) {
      var arr = list.map(function (r, i) { return { n: i + 1, r: r }; });
      var html = '<p class="hint" style="margin:0 0 .5em">' + L(title) + '</p>' +
        pinButtons(arr, cols, function (p) { return RAIL[p.r].c; }, function (p) { return p.n + '<br>' + p.r.replace('PS_ON#', 'PS_ON').replace('PWR_OK', 'PWR_OK'); }) +
        '<p class="pin-info">' + L({ en: 'Select a pin to see its signal.', ar: 'اختر طرفًا لمعرفة إشارته.' }) + '</p><div class="legend-row">' +
        Object.keys(RAIL).filter(function (k) { return list.indexOf(k) > -1; }).map(function (k) { return '<span><i style="background:' + RAIL[k].c + '"></i>' + k + '</span>'; }).join('') + '</div>';
      body.innerHTML = html;
      MB.$$('.pin', body).forEach(function (p) {
        p.style.height = '4.6em'; p.style.fontSize = '.66em';
        p.addEventListener('click', function () {
          MB.$$('.pin', body).forEach(function (x) { x.classList.toggle('on', x === p); });
          var r = list[p.dataset.pin - 1];
          MB.$('.pin-info', body).innerHTML = '<b>' + L({ en: 'Pin ', ar: 'الطرف ' }) + p.dataset.pin + ' · ' + r + '</b> — ' + L(RAIL[r]);
        });
      });
    }
    function seqView() {
      var X = [120, 590], rows = [
        { k: '+5VSB', y: 40, d: 'M120 60V30H590' },
        { k: 'PS_ON#', y: 100, d: 'M120 90H200V120H590' },
        { k: '+12 / 5 / 3.3 V', y: 160, d: 'M120 180H250L300 150H590' },
        { k: 'PWR_OK', y: 220, d: 'M120 240H400V210H590' },
        { k: 'RESET#', y: 280, d: 'M120 300H460V270H590' }
      ];
      var s = '<g font-family="JetBrains Mono" font-size="13" fill="#a9bde0">';
      rows.forEach(function (r) { s += '<text x="110" y="' + (r.y + 6) + '" text-anchor="end">' + r.k + '</text><path d="' + r.d + '" fill="none" stroke="' + (r.k === 'PS_ON#' ? '#3cf0a0' : r.k === 'PWR_OK' ? '#b8c2d6' : r.k === '+5VSB' ? '#b48cff' : r.k === 'RESET#' ? '#19e3ff' : '#ffd84a') + '" stroke-width="3"/>'; });
      s += '</g><path d="M300 324H400" stroke="#ffb43c" stroke-width="2" marker-start="url(#arr)" marker-end="url(#arr)"/><text x="350" y="344" text-anchor="middle" font-size="12" fill="#ffb43c" font-family="JetBrains Mono">100–500 ms</text>' +
        '<defs><marker id="arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#ffb43c"/></marker></defs>' +
        '<line id="cur" x1="120" y1="14" x2="120" y2="310" stroke="#19e3ff" stroke-width="2" stroke-dasharray="4 4"/>';
      var ST = [
        { x: 130, t: { en: 'PSU plugged in: only +5 VSB is present (standby).', ar: 'المزوّد موصول: توجد ‎+5 VSB فقط (استعداد).' } },
        { x: 200, t: { en: 'Power button → the board pulls PS_ON# low.', ar: 'زر التشغيل ← تخفض اللوحة PS_ON#‏.' } },
        { x: 300, t: { en: 'The main rails ramp up to their voltages.', ar: 'ترتفع الخطوط الرئيسية إلى جهودها.' } },
        { x: 400, t: { en: 'PWR_OK goes high 100–500 ms after the rails are good.', ar: 'ترتفع PWR_OK بعد 100–500 ms من استقرار الخطوط.' } },
        { x: 460, t: { en: 'The board releases RESET# — the CPU starts.', ar: 'تحرّر اللوحة RESET#‏ — يبدأ المعالج العمل.' } }
      ];
      body.innerHTML = svg('0 0 620 350', s) + '<ol class="steps-mini">' + ST.map(function (x, i) { return '<li>' + (i + 1) + '. ' + L(x.t) + '</li>'; }).join('') + '</ol><div class="w-ctrl"><button class="btn btn-primary" data-act="play">' + L({ en: '▶ Press the power button', ar: '▶ اضغط زر التشغيل' }) + '</button></div>';
      var cur = MB.$('#cur', body), lis = MB.$$('.steps-mini li', body), raf;
      function set(x) { cur.setAttribute('x1', x); cur.setAttribute('x2', x); lis.forEach(function (li, i) { li.className = x >= ST[i].x ? (i === lis.length - 1 || x < ST[i + 1].x ? 'on' : 'done') : ''; }); }
      set(130);
      MB.$('[data-act="play"]', body).addEventListener('click', function () {
        cancelAnimationFrame(raf); var t0 = performance.now();
        (function fr(now) { var p = Math.min(1, (now - t0) / 4200); set(130 + p * 450); if (p < 1) raf = requestAnimationFrame(fr); })(t0);
      });
    }
    function show() {
      if (view === 'atx') pinsView(ATX24, 12, { en: 'Pin numbers as defined in the ATX specification (pins 1–12 and 13–24).', ar: 'أرقام الأطراف كما في مواصفة ATX (الأطراف 1–12 و13–24).' });
      else if (view === 'eps') pinsView(['GND', 'GND', 'GND', 'GND', '+12V', '+12V', '+12V', '+12V'], 4, { en: 'EPS 12V: four +12 V and four ground pins — all dedicated to the CPU VRM.', ar: 'EPS 12V: أربعة أطراف ‎+12 V وأربعة أرضي — كلها مخصّصة لـ VRM المعالج.' });
      else seqView();
    }
    onChips(b, 'pv', function (v) { view = v; show(); });
    show();
  };

  /* =====================================================================
   * 4 · CHIPSET — legacy northbridge/southbridge vs modern PCH
   * ===================================================================== */
  function blk(x, y, w, h, label, kind) {
    var col = { core: ['#123d8a', '#19e3ff'], hub: ['#0f3a52', '#3cf0a0'], dev: ['#13244a', '#4a6fa8'], mem: ['#2a1d4f', '#b48cff'] }[kind || 'dev'];
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + col[0] + '" stroke="' + col[1] + '" stroke-width="2"/>' + tx(x + w / 2, y + h / 2 + 5, label, 'text-anchor="middle" font-size="14" font-weight="700" fill="#eaf2ff"');
  }
  function link(d, label, lx, ly) {
    return '<path d="' + d + '" fill="none" stroke="#2f7bff" stroke-width="3"/><path d="' + d + '" fill="none" stroke="#19e3ff" stroke-width="3" stroke-dasharray="6 18" style="animation:dash 1s linear infinite"/>' +
      (label ? '<text x="' + lx + '" y="' + ly + '" font-size="12" font-family="JetBrains Mono" fill="#7cf0ff" text-anchor="middle">' + label + '</text>' : '');
  }
  W.chipset = function (b) {
    var mode = 'modern';
    var CAP = {
      legacy: { en: 'Before about 2008–2011: the <b>Northbridge</b> handled the fast parts (RAM, graphics) and talked to the CPU over the front-side bus; the <b>Southbridge</b> handled slower I/O.', ar: 'قبل نحو 2008–2011: كان <b>الجسر الشمالي</b> يتولّى الأجزاء السريعة (الذاكرة والرسوميات) ويتصل بالمعالج عبر ناقل FSB، و<b>الجسر الجنوبي</b> يتولّى الإدخال والإخراج الأبطأ.' },
      modern: { en: 'Today the memory controller and main PCIe lanes are <b>inside the CPU</b>. A single chip — the <b>PCH</b> — handles the rest and shares one CPU link, so everything behind it shares that bandwidth.', ar: 'اليوم أصبحت وحدة تحكّم الذاكرة ومسارات PCIe الرئيسية <b>داخل المعالج</b>. وتتولّى شريحة واحدة — <b>PCH</b> — الباقي عبر وصلة واحدة بالمعالج، فتتقاسم كل الأجهزة خلفها نطاقها الترددي.' }
    };
    function draw() {
      var s = '';
      if (mode === 'legacy') {
        s += link('M300 80V130', 'FSB', 330, 110) + link('M380 160H440', '', 0, 0) + link('M220 160H160', 'AGP / PCIe', 190, 150) + link('M300 190V260', 'Hub link', 345, 230);
        s += link('M230 320V345H90V355M260 320V345H185V355M300 320V355M340 320V345H390V355M370 320V345H510V355', '', 0, 0);
        s += blk(220, 20, 160, 60, { en: 'CPU', ar: 'المعالج' }, 'core') + blk(220, 130, 160, 60, { en: 'Northbridge', ar: 'الجسر الشمالي' }, 'hub') +
          blk(440, 130, 130, 60, 'RAM', 'mem') + blk(30, 130, 130, 60, 'GPU', 'dev') + blk(220, 260, 160, 60, { en: 'Southbridge', ar: 'الجسر الجنوبي' }, 'hub');
        s += blk(40, 355, 100, 40, 'IDE / SATA') + blk(250, 355, 100, 40, 'USB') + blk(460, 355, 100, 40, 'PCI · BIOS');
        s += blk(150, 355, 70, 40, { en: 'Audio', ar: 'الصوت' }) + blk(360, 355, 60, 40, 'LAN');
      } else {
        s += link('M400 70H450', 'DDR5', 425, 60) + link('M200 50H120', 'PCIe x16', 160, 40) + link('M200 102H120', 'PCIe x4', 160, 94) + link('M300 130V230', 'DMI / PCIe', 345, 190);
        s += link('M230 290V325H60V340M250 290V325H160V340M270 290V340M330 290V325H360V340M350 290V325H455V340M370 290V325H545V340', '', 0, 0);
        s += '<rect x="200" y="10" width="200" height="120" rx="10" fill="#123d8a" stroke="#19e3ff" stroke-width="2"/>' +
          tx(300, 40, { en: 'CPU', ar: 'المعالج' }, 'text-anchor="middle" font-size="17" font-weight="800" fill="#fff"') +
          '<g font-size="11.5" fill="#bfe9ff" text-anchor="middle">' + tx(300, 66, { en: 'cores · iGPU', ar: 'الأنوية · رسوميات مدمجة' }, '') + tx(300, 86, { en: 'memory controller', ar: 'متحكّم الذاكرة' }, '') + tx(300, 106, { en: 'PCIe root lanes', ar: 'مسارات PCIe الرئيسية' }, '') + '</g>';
        s += blk(450, 40, 120, 60, 'RAM', 'mem') + blk(10, 25, 110, 50, 'GPU') + blk(10, 82, 110, 44, 'M.2 NVMe') + blk(220, 230, 160, 60, { en: 'Chipset (PCH)', ar: 'الشريحة PCH' }, 'hub');
        s += blk(15, 340, 90, 44, 'SATA') + blk(115, 340, 90, 44, 'USB') + blk(215, 340, 90, 44, 'LAN') + blk(315, 340, 90, 44, { en: 'Audio', ar: 'الصوت' }) + blk(415, 340, 80, 44, 'PCIe') + blk(505, 340, 80, 44, 'SPI');
      }
      return svg('0 0 600 400', s);
    }
    b.innerHTML = '<div class="w-ctrl" style="margin:0 0 .5em">' + chips([{ v: 'legacy', l: { en: 'Legacy: North + South bridge', ar: 'قديمًا: جسر شمالي + جنوبي' } }, { v: 'modern', l: { en: 'Modern: CPU + PCH', ar: 'حديثًا: معالج + PCH' } }], mode, 'cm') + '</div><div class="cs-art" style="flex:1;min-height:0;display:flex"></div><p class="w-cap"></p>';
    function show() { MB.$('.cs-art', b).innerHTML = draw(); MB.$('.w-cap', b).innerHTML = L(CAP[mode]); }
    onChips(b, 'cm', function (v) { mode = v; show(); });
    show();
  };

  /* =====================================================================
   * 5 · MEMORY — DIMM illustration (DDR4 / DDR5) + channel simulator
   * ===================================================================== */
  W.dimm = function (b) {
    var gen = 'ddr5', slots = { A1: false, A2: true, B1: false, B2: true };
    var G = {
      ddr4: { notch: 0.53, v: '1.2 V', mt: 3200, label: 'DDR4-3200' },
      ddr5: { notch: 0.47, v: '1.1 V', mt: 5600, label: 'DDR5-5600' }
    };
    function module() {
      var g = G[gen], x0 = 20, w = 560, nx = x0 + w * g.notch, s = '';
      s += '<rect x="' + x0 + '" y="20" width="' + w + '" height="132" rx="4" fill="#0f3d2a" stroke="#1f6b48" stroke-width="2"/>';
      s += '<path d="M' + x0 + ' 70h-6v30h6M' + (x0 + w) + ' 70h6v30h-6" fill="#0f3d2a"/>';
      for (var i = 0; i < 8; i++) { var cx = x0 + 22 + i * 66 + (i > 3 ? 14 : 0); s += '<rect x="' + cx + '" y="44" width="50" height="56" rx="3" fill="#121722" stroke="#2c3446"/><circle cx="' + (cx + 7) + '" cy="51" r="2" fill="#3a4356"/>'; }
      if (gen === 'ddr5') s += '<rect x="' + (x0 + w / 2 - 20) + '" y="108" width="40" height="22" rx="2" fill="#1a1f2b" stroke="#19e3ff"/><text x="' + (x0 + w / 2) + '" y="123" text-anchor="middle" font-size="10" fill="#7cf0ff" font-weight="700">PMIC</text>';
      for (var p = x0 + 10; p < x0 + w - 10; p += 4.4) { if (Math.abs(p - nx) < 7) continue; s += '<rect x="' + p.toFixed(1) + '" y="134" width="2.6" height="16" fill="url(#g-gold)"/>'; }
      s += '<path d="M' + (nx - 5) + ' 152v-14a5 5 0 0 1 10 0v14" fill="#071634"/>';
      s += '<path d="M' + nx + ' 160v26" stroke="#ffb43c" stroke-width="2" stroke-dasharray="3 3"/>' + tx(nx, 202, { en: 'key notch', ar: 'حزّ المفتاح' }, 'text-anchor="middle" font-size="13" fill="#ffb43c" font-weight="700"');
      s += '<text x="' + (x0 + 8) + '" y="36" font-size="13" fill="#8fe0b8" font-family="JetBrains Mono">' + g.label + ' · 288-pin · ' + g.v + '</text>';
      if (gen === 'ddr5') s += tx(x0 + w - 8, 36, { en: '2 × 32-bit sub-channels', ar: 'قناتان فرعيتان × 32 بت' }, 'text-anchor="end" font-size="12" fill="#7cf0ff" font-family="JetBrains Mono"');
      return svg('0 10 600 200', s);
    }
    b.innerHTML = '<div class="w-ctrl" style="margin:0 0 .3em">' + chips([{ v: 'ddr4', l: 'DDR4' }, { v: 'ddr5', l: 'DDR5' }], gen, 'dg') + '</div><div class="dm-art" style="flex:1;min-height:0;display:flex"></div>' +
      '<p class="hint" style="margin:.4em 0 .3em">' + L({ en: 'Click the slots to insert or remove modules:', ar: 'انقر الفتحات لتركيب الوحدات أو نزعها:' }) + '</p>' +
      '<div class="dm-slots" style="display:grid;grid-template-columns:repeat(4,1fr);gap:.4em;direction:ltr"></div><p class="w-cap"></p>';
    var cap = MB.$('.w-cap', b), slotsEl = MB.$('.dm-slots', b);
    function result() {
      var a = (slots.A1 ? 1 : 0) + (slots.A2 ? 1 : 0), bb = (slots.B1 ? 1 : 0) + (slots.B2 ? 1 : 0), n = a + bb, g = G[gen];
      var per = g.mt * 8 / 1000, ch = a && bb ? 2 : n ? 1 : 0, msg;
      if (!n) msg = { en: 'No memory installed — the PC will not pass POST.', ar: 'لا توجد ذاكرة — لن يجتاز الحاسوب فحص POST.' };
      else if (ch === 1) msg = { en: '<b>Single channel</b>: only one 64-bit channel is used.', ar: '<b>قناة واحدة</b>: تُستخدم قناة واحدة بعرض 64 بت فقط.' };
      else if (a !== bb) msg = { en: '<b>Partly dual-channel</b>: unequal channels — only the matched part runs dual-channel (depends on the platform).', ar: '<b>قناة مزدوجة جزئيًا</b>: القناتان غير متساويتين — يعمل الجزء المتطابق فقط بقناة مزدوجة (حسب المنصّة).' };
      else if (n === 2 && slots.A2 && slots.B2) msg = { en: '<b>Dual channel ✓</b> — A2 + B2 is the layout most board manuals recommend.', ar: '<b>قناة مزدوجة ✓</b> — A2 + B2 هو الترتيب الذي توصي به معظم أدلة اللوحات.' };
      else if (n === 2) msg = { en: '<b>Dual channel</b> — works, but most manuals recommend A2 + B2 for two modules.', ar: '<b>قناة مزدوجة</b> — يعمل، لكن معظم الأدلة توصي بـ A2 + B2 عند وحدتين.' };
      else msg = { en: '<b>Dual channel</b>, two modules per channel — more capacity; top speeds can be harder to reach.', ar: '<b>قناة مزدوجة</b> بوحدتين في كل قناة — سعة أكبر، وقد يصعب بلوغ أعلى السرعات.' };
      var bw = n ? '<br><span class="w-out">' + g.label + ': ' + g.mt + ' MT/s × 8 B × ' + ch + ' = ' + (per * ch).toFixed(1) + ' GB/s</span> ' + L({ en: '(theoretical peak)', ar: '(الذروة النظرية)' }) : '';
      cap.innerHTML = L(msg) + bw;
    }
    function drawSlots() {
      slotsEl.innerHTML = ['A1', 'A2', 'B1', 'B2'].map(function (k) {
        var on = slots[k], blue = k.charAt(1) === '2';
        return '<button data-slot="' + k + '" style="height:3.4em;border-radius:.4em;border:2px solid ' + (on ? '#19e3ff' : 'rgba(80,150,255,.3)') + ';background:' + (on ? 'linear-gradient(180deg,#0f3d2a,#14532d)' : (blue ? '#16264a' : '#121722')) + ';font:700 .8em JetBrains Mono,monospace;color:' + (on ? '#3cf0a0' : '#8fa6cf') + '">' + k + (on ? ' ▮' : '') + '</button>';
      }).join('');
      MB.$$('[data-slot]', slotsEl).forEach(function (x) { x.addEventListener('click', function () { slots[x.dataset.slot] = !slots[x.dataset.slot]; drawSlots(); }); });
      result();
    }
    function show() { MB.$('.dm-art', b).innerHTML = module(); drawSlots(); }
    onChips(b, 'dg', function (v) { gen = v; show(); });
    show();
  };

  /* =====================================================================
   * 6 · PCIe — slot sizes to scale + lane / generation calculator
   * ===================================================================== */
  W.pcie = function (b) {
    var lanes = 16, gen = 4;
    var SL = [{ n: 1, mm: 25, pins: 36 }, { n: 4, mm: 39, pins: 64 }, { n: 8, mm: 56, pins: 98 }, { n: 16, mm: 89, pins: 164 }];
    function draw() {
      var s = '', k = 4.5;
      SL.forEach(function (sl, i) {
        var y = 18 + i * 38, x = 62, w = sl.mm * k, on = sl.n === lanes;
        s += '<g data-l="' + sl.n + '" style="cursor:pointer"><rect x="0" y="' + (y - 6) + '" width="600" height="34" fill="transparent"/>' +
          '<text x="58" y="' + (y + 16) + '" text-anchor="end" font-size="15" font-weight="800" fill="' + (on ? '#19e3ff' : '#a9bde0') + '" font-family="JetBrains Mono">x' + sl.n + '</text>' +
          '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="22" rx="3" fill="' + (on ? '#1d3f7a' : '#151c2c') + '" stroke="' + (on ? '#19e3ff' : '#3a4560') + '" stroke-width="2"/>' +
          '<rect x="' + (x + 11.65 * k) + '" y="' + (y - 2) + '" width="7" height="26" fill="#071634"/>' +
          '<line x1="' + (x + 4) + '" y1="' + (y + 11) + '" x2="' + (x + w - 4) + '" y2="' + (y + 11) + '" stroke="' + (on ? '#7cf0ff' : '#2c3446') + '" stroke-width="3" stroke-dasharray="2 2"/>' +
          '<text x="' + (x + w + 12) + '" y="' + (y + 16) + '" font-size="12" fill="#8fa6cf" font-family="JetBrains Mono">' + sl.mm + ' mm · ' + sl.pins + ' pins</text></g>';
      });
      var yL = 190, h = 150, gap = h / lanes;
      s += blk(20, yL, 110, h, { en: 'CPU', ar: 'المعالج' }, 'core') + blk(470, yL, 110, h, { en: 'Card', ar: 'البطاقة' }, 'dev');
      for (var i = 0; i < lanes; i++) {
        var y = yL + gap * (i + .5);
        s += '<line x1="130" y1="' + y + '" x2="470" y2="' + y + '" stroke="#2f7bff" stroke-width="' + Math.max(1.5, Math.min(4, gap / 3)) + '"/>' +
          '<line x1="130" y1="' + y + '" x2="470" y2="' + y + '" stroke="#19e3ff" stroke-width="' + Math.max(1.5, Math.min(4, gap / 3)) + '" stroke-dasharray="8 40" style="animation:dash ' + (1.6 / (gen - 2)).toFixed(2) + 's linear infinite;animation-delay:-' + (i * .13).toFixed(2) + 's"/>';
      }
      s += '<text x="300" y="' + (yL - 8) + '" text-anchor="middle" font-size="13" fill="#7cf0ff" font-family="JetBrains Mono">' + lanes + (lanes > 1 ? ' lanes' : ' lane') + ' · Gen ' + gen + ' · ' + MB.PCIE_GT[gen] + ' GT/s</text>';
      return svg('0 0 600 350', s);
    }
    b.innerHTML = '<div class="pc-art" style="flex:1;min-height:0;display:flex"></div><div class="w-ctrl">' +
      chips([{ v: '3', l: 'Gen 3' }, { v: '4', l: 'Gen 4' }, { v: '5', l: 'Gen 5' }], '4', 'pg') + '</div><p class="w-cap"></p>';
    function show() {
      MB.$('.pc-art', b).innerHTML = draw();
      MB.$$('[data-l]', b).forEach(function (g) { g.addEventListener('click', function () { lanes = +g.dataset.l; show(); }); });
      var bw = MB.PCIE_GEN[gen] * lanes, use = MB.PCIE.filter(function (p) { return p.lanes === lanes; })[0];
      MB.$('.w-cap', b).innerHTML = '<span class="w-out">x' + lanes + ' × ' + MB.PCIE_GEN[gen] + ' GB/s = ' + bw.toFixed(2) + ' GB/s</span> ' +
        L({ en: 'per direction (128b/130b encoding). Typical use: ', ar: 'في كل اتجاه (ترميز 128b/130b). الاستخدام المعتاد: ' }) + L(use.use) + '. ' +
        L({ en: 'Click a slot to change the width.', ar: 'انقر فتحة لتغيير العرض.' });
    }
    onChips(b, 'pg', function (v) { gen = +v; show(); });
    show();
  };

  /* =====================================================================
   * 7 · M.2 — module length / key + NVMe vs SATA
   * ===================================================================== */
  W.m2 = function (b) {
    var len = 80, proto = 'nvme';
    function draw() {
      var k = 4.6, x0 = 70, y0 = 40, w = 22 * k, s = '';
      s += '<rect x="20" y="20" width="580" height="150" rx="10" fill="#0b2a56" opacity=".45"/>';
      s += '<rect x="' + (x0 - 22) + '" y="' + (y0 - 6) + '" width="26" height="' + (w + 12) + '" rx="3" fill="#1b2130" stroke="#3a4560"/>';
      [42, 60, 80, 110].forEach(function (L2) { var cx = x0 + L2 * k; s += '<circle cx="' + cx + '" cy="' + (y0 + w / 2) + '" r="7" fill="' + (L2 === len ? '#c9a24a' : '#1b2130') + '" stroke="#3a4560"/>' + '<text x="' + cx + '" y="' + (y0 + w + 34) + '" text-anchor="middle" font-size="12" font-family="JetBrains Mono" fill="' + (L2 === len ? '#19e3ff' : '#6c7fa6') + '">22' + L2 + '</text>'; });
      var L2 = len * k;
      s += '<g style="filter:drop-shadow(0 6px 8px rgba(0,0,0,.5))"><path d="M' + x0 + ' ' + y0 + 'h' + (L2 - 6) + 'a8 8 0 0 0 0 0v' + (w / 2 - 6) + 'a6 6 0 0 0 0 12v' + (w / 2 - 6) + 'h' + (-(L2 - 6)) + 'z" fill="#14532d" stroke="#2f7d55" stroke-width="2"/>';
      var mk = proto === 'nvme' ? [0.78] : [0.2, 0.78];
      mk.forEach(function (f) { s += '<rect x="' + (x0 - 2) + '" y="' + (y0 + w * f - 4) + '" width="12" height="8" fill="#071634"/>'; });
      for (var i = 0; i < 30; i++) { var yy = y0 + 3 + i * (w - 6) / 30; if (mk.some(function (f) { return Math.abs(yy - (y0 + w * f)) < 6; })) continue; s += '<rect x="' + x0 + '" y="' + yy.toFixed(1) + '" width="9" height="1.8" fill="url(#g-gold)"/>'; }
      s += '<rect x="' + (x0 + 22) + '" y="' + (y0 + 20) + '" width="54" height="54" rx="3" fill="#121722" stroke="#2c3446"/><text x="' + (x0 + 49) + '" y="' + (y0 + 52) + '" text-anchor="middle" font-size="10" fill="#8fa6cf">CTRL</text>';
      var nand = Math.max(1, Math.floor((L2 - 110) / 92));
      for (var n = 0; n < nand; n++) s += '<rect x="' + (x0 + 92 + n * 92) + '" y="' + (y0 + 14) + '" width="78" height="66" rx="3" fill="#121722" stroke="#2c3446"/><text x="' + (x0 + 131 + n * 92) + '" y="' + (y0 + 52) + '" text-anchor="middle" font-size="10" fill="#8fa6cf">NAND</text>';
      s += '</g>' + '<text x="' + x0 + '" y="' + (y0 - 14) + '" font-size="13" font-family="JetBrains Mono" fill="#a9ffd0">' + (proto === 'nvme' ? 'M key · PCIe ×4 · NVMe' : 'B+M key · SATA') + '</text>';
      return svg('10 10 600 190', s);
    }
    var BARS = [['SATA III', 0.6], ['PCIe 3.0 x4', 3.94], ['PCIe 4.0 x4', 7.88], ['PCIe 5.0 x4', 15.75]];
    b.innerHTML = '<div class="w-ctrl" style="margin:0 0 .3em">' + chips([{ v: '42', l: '2242' }, { v: '60', l: '2260' }, { v: '80', l: '2280' }, { v: '110', l: '22110' }], '80', 'ml') + '<span style="width:1em"></span>' +
      chips([{ v: 'nvme', l: 'NVMe' }, { v: 'sata', l: 'M.2 SATA' }], proto, 'mp') + '</div><div class="m2-art" style="flex:1;min-height:0;display:flex"></div>' +
      '<div class="bar-race">' + BARS.map(function (x) { return '<div class="row"><span>' + x[0] + '</span><div class="track"><div class="fill" data-v="' + x[1] + '"></div></div><span class="val">' + x[1] + ' GB/s</span></div>'; }).join('') + '</div><p class="w-cap"></p>';
    function show() {
      MB.$('.m2-art', b).innerHTML = draw();
      MB.$$('.fill', b).forEach(function (f, i) { f.style.width = (f.dataset.v / 15.75 * 100) + '%'; f.style.opacity = (proto === 'sata' ? i === 0 : i > 0) ? 1 : .3; });
      MB.$('.w-cap', b).innerHTML = L({ en: 'Size code <b>22' + len + '</b> = 22 mm wide × ' + len + ' mm long; the screw goes in the matching standoff. Bars show the theoretical link maximum per direction.', ar: 'رمز المقاس <b>22' + len + '</b> = عرض 22 مم × طول ' + len + ' مم، ويُركّب البرغي في نقطة التثبيت المطابقة. تُظهر الأشرطة الحد الأقصى النظري للوصلة في كل اتجاه.' });
    }
    onChips(b, 'ml', function (v) { len = +v; show(); });
    onChips(b, 'mp', function (v) { proto = v; show(); });
    show();
  };

  /* =====================================================================
   * 8 · SATA — data & power connectors + speed race
   * ===================================================================== */
  W.sata = function (b) {
    var DATA = [['GND', { en: 'Ground', ar: 'أرضي' }], ['A+', { en: 'Transmit pair + (host → drive)', ar: 'زوج الإرسال + (المضيف ← القرص)' }], ['A−', { en: 'Transmit pair −', ar: 'زوج الإرسال −' }], ['GND', { en: 'Ground — separates the pairs', ar: 'أرضي — يفصل بين الزوجين' }], ['B−', { en: 'Receive pair − (drive → host)', ar: 'زوج الاستقبال − (القرص ← المضيف)' }], ['B+', { en: 'Receive pair +', ar: 'زوج الاستقبال +' }], ['GND', { en: 'Ground', ar: 'أرضي' }]];
    var PWR = ['3.3V', '3.3V', '3.3V', 'GND', 'GND', 'GND', '5V', '5V', '5V', 'GND', 'SSU', 'GND', '12V', '12V', '12V'];
    var PC = { '3.3V': '#ff9b3d', '5V': '#ff5d5d', '12V': '#ffd84a', 'GND': '#4a5568', 'SSU': '#b48cff' };
    var s = '';
    s += tx(150, 22, { en: 'Data · 7 pins', ar: 'البيانات · 7 أطراف' }, 'text-anchor="middle" font-size="15" font-weight="800" fill="#e6efff"');
    s += '<path d="M40 40h220v60H70v-20H40z" fill="#1b2130" stroke="#4a6fa8" stroke-width="2"/>';
    DATA.forEach(function (d, i) { s += '<g class="sp" data-t="d' + i + '" style="cursor:pointer"><rect x="' + (78 + i * 25) + '" y="54" width="18" height="30" rx="2" fill="' + (d[0] === 'GND' ? '#5a6478' : '#c9a24a') + '"/><text x="' + (87 + i * 25) + '" y="118" text-anchor="middle" font-size="11" fill="#a9bde0" font-family="JetBrains Mono">' + (i + 1) + '</text></g>'; });
    s += tx(450, 22, { en: 'Power · 15 pins', ar: 'الطاقة · 15 طرفًا' }, 'text-anchor="middle" font-size="15" font-weight="800" fill="#e6efff"');
    s += '<path d="M300 40h290v60H330v-20h-30z" fill="#1b2130" stroke="#4a6fa8" stroke-width="2"/>';
    PWR.forEach(function (p, i) { s += '<g class="sp" data-t="p' + i + '" style="cursor:pointer"><rect x="' + (338 + i * 16.6) + '" y="54" width="11" height="30" rx="2" fill="' + PC[p] + '"/></g>'; });
    s += '<text x="345" y="118" font-size="11" fill="#a9bde0" font-family="JetBrains Mono">1</text><text x="580" y="118" text-anchor="end" font-size="11" fill="#a9bde0" font-family="JetBrains Mono">15</text>';
    var BARS = [['SATA I', 150], ['SATA II', 300], ['SATA III', 600], ['NVMe Gen4 x4', 7877]];
    b.innerHTML = svg('20 0 590 130', s) + '<p class="pin-info">' + L({ en: 'Select a pin on either connector.', ar: 'اختر طرفًا من أي موصل.' }) + '</p>' +
      '<div class="legend-row"><span><i style="background:#ff9b3d"></i>3.3 V</span><span><i style="background:#ff5d5d"></i>5 V</span><span><i style="background:#ffd84a"></i>12 V</span><span><i style="background:#4a5568"></i>GND</span><span><i style="background:#b48cff"></i>' + L({ en: 'Staggered spin-up / activity', ar: 'تشغيل متدرّج / نشاط' }) + '</span></div>' +
      '<div class="bar-race" style="margin-top:.8em">' + BARS.map(function (x) { return '<div class="row"><span>' + x[0] + '</span><div class="track"><div class="fill" data-v="' + x[1] + '"></div></div><span class="val">' + x[1] + ' MB/s</span></div>'; }).join('') + '</div>' +
      '<div class="w-ctrl"><button class="btn btn-ghost" data-act="race">' + L({ en: '▶ Run the speed race', ar: '▶ شغّل سباق السرعة' }) + '</button></div>' +
      '<p class="w-cap">' + L({ en: 'SATA line rate 1.5 / 3 / 6 Gb/s with 8b/10b encoding → 150 / 300 / 600 MB/s. An NVMe drive skips SATA and uses PCIe lanes directly.', ar: 'معدّل خط SATA ‏1.5 / 3 / 6 Gb/s بترميز 8b/10b ← 150 / 300 / 600 MB/s. أما قرص NVMe فيتجاوز SATA ويستخدم مسارات PCIe مباشرة.' }) + '</p>';
    MB.$$('.sp', b).forEach(function (g) {
      g.addEventListener('click', function () {
        MB.$$('.sp rect', b).forEach(function (r) { r.style.stroke = ''; });
        g.querySelector('rect').style.stroke = '#fff'; g.querySelector('rect').style.strokeWidth = 2;
        var t = g.dataset.t, i = +t.slice(1), html;
        if (t[0] === 'd') html = '<b>' + L({ en: 'Data pin ', ar: 'طرف البيانات ' }) + (i + 1) + ' · ' + DATA[i][0] + '</b> — ' + L(DATA[i][1]);
        else { var p = PWR[i]; html = '<b>' + L({ en: 'Power pin ', ar: 'طرف الطاقة ' }) + (i + 1) + ' · ' + p + '</b> — ' + (p === 'SSU' ? L({ en: 'Staggered spin-up / activity signal (pin 11)', ar: 'إشارة التشغيل المتدرّج / النشاط (الطرف 11)' }) : p === 'GND' ? L({ en: 'Ground', ar: 'أرضي' }) : L({ en: 'Supply — three pins share the current', ar: 'تغذية — تتقاسم ثلاثة أطراف التيار' })); }
        MB.$('.pin-info', b).innerHTML = html;
      });
    });
    function race() { var f = MB.$$('.fill', b); f.forEach(function (x) { x.style.transition = 'none'; x.style.width = '0'; }); requestAnimationFrame(function () { requestAnimationFrame(function () { f.forEach(function (x) { x.style.transition = ''; x.style.width = Math.max(1.2, x.dataset.v / 7877 * 100) + '%'; }); }); }); }
    MB.$('[data-act="race"]', b).addEventListener('click', race);
    race();
  };

  /* =====================================================================
   * 9 · FIRMWARE — POST with debug LEDs, BIOS vs UEFI, chips
   * ===================================================================== */
  W.firmware = function (b) {
    var view = 'post';
    var POST = [
      { led: 0, t: { en: 'CPU leaves reset and fetches its first instructions from the SPI flash', ar: 'يخرج المعالج من إعادة الضبط ويجلب أول التعليمات من ذاكرة SPI' } },
      { led: 0, t: { en: 'CPU and chipset are initialised', ar: 'تهيئة المعالج والشريحة' } },
      { led: 1, t: { en: 'Memory is detected and trained', ar: 'اكتشاف الذاكرة ومعايرتها' } },
      { led: 2, t: { en: 'PCIe devices are enumerated — graphics starts', ar: 'حصر أجهزة PCIe — تبدأ الرسوميات العمل' } },
      { led: 3, t: { en: 'USB and storage are detected; settings are read', ar: 'اكتشاف USB ووحدات التخزين وقراءة الإعدادات' } },
      { led: 3, t: { en: 'Hand-off to the boot loader on the selected drive', ar: 'تسليم التحكم لمُحمِّل الإقلاع على القرص المختار' } }
    ];
    var LEDS = ['CPU', 'DRAM', 'VGA', 'BOOT'];
    function chipsView() {
      var pins = ['CS#', 'DO', 'WP#', 'GND', 'DI', 'CLK', 'HOLD#', 'VCC'], s = '';
      s += '<rect x="60" y="60" width="160" height="110" rx="6" fill="#121722" stroke="#3a4560" stroke-width="2"/><circle cx="78" cy="78" r="5" fill="#2c3446"/>' +
        '<text x="140" y="112" text-anchor="middle" font-size="16" font-weight="800" fill="#a9bde0" font-family="JetBrains Mono">SPI FLASH</text><text x="140" y="134" text-anchor="middle" font-size="12" fill="#6c7fa6">SOIC-8</text>';
      for (var i = 0; i < 4; i++) {
        s += '<rect x="' + (78 + i * 38) + '" y="170" width="12" height="20" fill="url(#g-metal)"/><text x="' + (84 + i * 38) + '" y="208" text-anchor="middle" font-size="11" fill="#7cf0ff" font-family="JetBrains Mono">' + (i + 1) + ' ' + pins[i] + '</text>';
        s += '<rect x="' + (78 + (3 - i) * 38) + '" y="40" width="12" height="20" fill="url(#g-metal)"/><text x="' + (84 + (3 - i) * 38) + '" y="32" text-anchor="middle" font-size="11" fill="#7cf0ff" font-family="JetBrains Mono">' + (i + 5) + ' ' + pins[i + 4] + '</text>';
      }
      s += '<circle cx="440" cy="114" r="74" fill="url(#g-coin)" stroke="#8a95a8" stroke-width="2"/><circle cx="440" cy="114" r="60" fill="none" stroke="#8a95a8"/>' +
        '<text x="440" y="110" text-anchor="middle" font-size="20" font-weight="800" fill="#4a5568">CR2032</text><text x="440" y="134" text-anchor="middle" font-size="14" fill="#4a5568">3 V +</text>' +
        '<text x="440" y="212" text-anchor="middle" font-size="12" fill="#8fa6cf" font-family="JetBrains Mono">20 mm × 3.2 mm</text>';
      return svg('20 10 580 210', s) + '<p class="w-cap">' + L({ en: 'The <b>SPI flash</b> stores the UEFI firmware (often 16–32 MB on current boards). The <b>CR2032</b> keeps the real-time clock running — and on many boards the settings memory — while the PC is unplugged.', ar: 'تخزّن <b>ذاكرة SPI</b> البرنامج الثابت UEFI (غالبًا 16–32 MB في اللوحات الحالية). وتُبقي بطارية <b>CR2032</b> ساعة الوقت الحقيقي — وذاكرة الإعدادات في كثير من اللوحات — تعمل عند فصل الحاسوب.' }) + '</p>';
    }
    function tableView() {
      var R = [
        [{ en: 'Disk partitioning', ar: 'تقسيم القرص' }, 'MBR · ≤ 2 TiB', 'GPT · > 2 TiB'],
        [{ en: 'Partitions', ar: 'الأقسام' }, { en: '4 primary', ar: '4 أساسية' }, { en: '128 (Windows default)', ar: '128 (افتراضي Windows)' }],
        [{ en: 'CPU mode at start', ar: 'نمط المعالج عند البدء' }, { en: '16-bit real mode', ar: 'النمط الحقيقي 16 بت' }, { en: '32 / 64-bit', ar: '32 / 64 بت' }],
        [{ en: 'Setup interface', ar: 'واجهة الإعداد' }, { en: 'Text, keyboard only', ar: 'نصية، لوحة مفاتيح فقط' }, { en: 'Graphical, mouse support', ar: 'رسومية، تدعم الفأرة' }],
        [{ en: 'Secure Boot', ar: 'الإقلاع الآمن' }, { en: 'No', ar: 'لا' }, { en: 'Yes', ar: 'نعم' }],
        [{ en: 'Boot loader', ar: 'مُحمِّل الإقلاع' }, { en: 'First disk sector', ar: 'أول قطاع في القرص' }, { en: '.efi file on the EFI partition', ar: 'ملف ‎.efi على قسم EFI' }]
      ];
      return '<table class="mini-table" style="font-size:.82em"><tr><th></th><th>Legacy BIOS</th><th>UEFI</th></tr>' + R.map(function (r) { return '<tr><td>' + L(r[0]) + '</td><td>' + L(r[1]) + '</td><td style="color:#7cf0ff">' + L(r[2]) + '</td></tr>'; }).join('') + '</table>';
    }
    function postView() {
      var leds = '<div class="leds" style="display:flex;gap:1.2em;justify-content:center;margin:.4em 0 .6em;direction:ltr">' + LEDS.map(function (l) { return '<div style="text-align:center;font:700 .7em JetBrains Mono,monospace;color:#8fa6cf"><i data-led="' + l + '" style="display:block;width:2.2em;height:2.2em;margin:0 auto .3em;border-radius:50%;background:#2a2f3a;border:2px solid #3a4560;transition:.3s"></i>' + l + '</div>'; }).join('') + '</div>';
      return leds + '<ol class="steps-mini">' + POST.map(function (p, i) { return '<li>' + (i + 1) + '. ' + L(p.t) + '</li>'; }).join('') + '</ol>' +
        '<div class="w-ctrl"><button class="btn btn-primary" data-act="post">' + L({ en: '▶ Run POST', ar: '▶ شغّل POST' }) + '</button><button class="btn btn-ghost" data-act="fail">' + L({ en: 'Simulate: no RAM', ar: 'محاكاة: بلا ذاكرة' }) + '</button></div>' +
        '<p class="w-cap">' + L({ en: 'Many boards show POST progress with debug LEDs: if one stays lit, that stage failed.', ar: 'تُظهر كثير من اللوحات تقدّم POST بمصابيح تشخيص: إذا بقي أحدها مضاءً فقد فشلت تلك المرحلة.' }) + '</p>';
    }
    b.innerHTML = '<div class="w-ctrl" style="margin:0 0 .5em">' + chips([{ v: 'post', l: 'POST' }, { v: 'cmp', l: 'BIOS vs UEFI' }, { v: 'chips', l: { en: 'The chips', ar: 'الشرائح' } }], view, 'fv') + '</div><div class="fw-body" style="flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center"></div>';
    var body = MB.$('.fw-body', b), timer;
    function run(fail) {
      clearInterval(timer); var i = 0, lis = MB.$$('.steps-mini li', body), leds = MB.$$('[data-led]', body);
      lis.forEach(function (l) { l.className = ''; });
      function led(k, col) { leds.forEach(function (x, j) { x.style.background = j === k ? col : '#2a2f3a'; x.style.boxShadow = j === k ? '0 0 16px ' + col : 'none'; }); }
      timer = setInterval(function () {
        if (i >= POST.length) { clearInterval(timer); led(-1); MB.toast({ en: 'POST complete — booting ✓', ar: 'اكتمل POST — جارٍ الإقلاع ✓' }); return; }
        if (fail && i === 2) { clearInterval(timer); lis[i].className = 'on'; lis[i].style.borderColor = '#ff5d73'; led(1, '#ff5d73'); MB.toast({ en: 'DRAM LED stays on — check the memory', ar: 'مصباح DRAM يبقى مضاءً — افحص الذاكرة' }); return; }
        lis.forEach(function (l, j) { l.className = j < i ? 'done' : j === i ? 'on' : ''; l.style.borderColor = ''; });
        led(POST[i].led, '#ffc24a'); i++;
      }, 800);
    }
    function show() {
      clearInterval(timer);
      body.innerHTML = view === 'post' ? postView() : view === 'cmp' ? tableView() : chipsView();
      if (view === 'post') { MB.$('[data-act="post"]', body).addEventListener('click', function () { run(false); }); MB.$('[data-act="fail"]', body).addEventListener('click', function () { run(true); }); }
    }
    onChips(b, 'fv', function (v) { view = v; show(); });
    show();
  };

  /* =====================================================================
   * 10 · FANS — 4-wire PWM lab
   * ===================================================================== */
  W.fan = function (b) {
    var duty = 60, MAX = 2000;
    var blades = '';
    for (var i = 0; i < 7; i++) blades += '<path d="M0 -14C18 -22 40 -40 44 -66C26 -70 6 -52 0 -14z" fill="url(#g-sink)" stroke="#5a6b88" transform="rotate(' + (i * 360 / 7) + ')"/>';
    var s = '<rect x="20" y="20" width="200" height="200" rx="22" fill="#121722" stroke="#2c3446" stroke-width="3"/>' +
      [[38, 38], [202, 38], [38, 202], [202, 202]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="7" fill="#05070c"/>'; }).join('') +
      '<circle cx="120" cy="120" r="90" fill="#0a0e18"/><g transform="translate(120 120)"><g class="rotor">' + blades + '<circle r="20" fill="#1b2130" stroke="#3a4560" stroke-width="2"/></g></g>' +
      '<g transform="translate(270 60)"><rect width="150" height="44" rx="4" fill="#f2f4f8"/>' +
      [0, 1, 2, 3].map(function (k) { return '<rect x="' + (12 + k * 34) + '" y="12" width="20" height="20" fill="url(#g-gold)"/>'; }).join('') + '</g>' +
      '<g font-size="12" font-family="JetBrains Mono" text-anchor="middle">' +
      [['GND', '#8fa6cf'], ['+12V', '#ffd84a'], ['TACH', '#3cf0a0'], ['PWM', '#19e3ff']].map(function (p, k) { return '<text x="' + (292 + k * 34) + '" y="124" fill="' + p[1] + '">' + (k + 1) + '</text><text x="' + (292 + k * 34) + '" y="140" fill="' + p[1] + '">' + p[0] + '</text>'; }).join('') + '</g>' +
      '<path id="pwmW" fill="none" stroke="#19e3ff" stroke-width="2.5"/><path id="tachW" fill="none" stroke="#3cf0a0" stroke-width="2.5"/>' +
      '<text x="262" y="156" font-size="12" fill="#19e3ff" font-family="JetBrains Mono">PWM 25 kHz</text><text x="262" y="214" font-size="12" fill="#3cf0a0" font-family="JetBrains Mono">TACH</text>' +
      '<text x="590" y="156" text-anchor="end" font-size="11" fill="#6c7fa6" font-family="JetBrains Mono">T = 40 µs</text>';
    b.innerHTML = svg('10 10 590 250', s) + '<div class="w-ctrl"><label>' + L({ en: 'PWM duty', ar: 'نسبة PWM' }) + ' <input type="range" min="0" max="100" value="60" style="width:14em"> <span class="w-out" data-o="d"></span></label></div><p class="w-cap"></p>';
    var rotor = MB.$('.rotor', b);
    function upd() {
      var rpm = Math.round(MAX * duty / 100), hz = rpm / 60 * 2;
      var d = 'M262 194', P = 82, x;
      for (x = 0; x < 4; x++) { var a = 262 + 12 + x * P, w = P * duty / 100; d += 'H' + a + (duty > 0 ? 'V164H' + (a + w) + 'V194' : ''); }
      d += 'H596'; MB.$('#pwmW', b).setAttribute('d', d);
      var t = 'M262 252', n = Math.max(0, Math.round(duty / 12)), q = n ? 320 / n : 0;
      for (x = 0; x < n; x++) { var bx = 274 + x * q; t += 'H' + bx.toFixed(1) + 'V222H' + (bx + q / 2).toFixed(1) + 'V252'; }
      t += 'H596'; MB.$('#tachW', b).setAttribute('d', t);
      rotor.style.animation = duty ? 'spin ' + (60 / Math.max(rpm, 60) * 18).toFixed(2) + 's linear infinite' : 'none';
      MB.$('[data-o="d"]', b).textContent = duty + ' %';
      MB.$('.w-cap', b).innerHTML = L({
        en: 'Example fan rated 2000 RPM: ' + duty + ' % → about <b>' + rpm + ' RPM</b>. The tach wire gives 2 pulses per revolution → <span class="w-out">' + hz.toFixed(1) + ' Hz</span>. (Rotation slowed for viewing; many fans also have a minimum speed.)',
        ar: 'مروحة مثال بسرعة قصوى 2000 RPM: ‏' + duty + ' % ← نحو <b>' + rpm + ' RPM</b>. يعطي سلك Tach نبضتين لكل دورة ← <span class="w-out">' + hz.toFixed(1) + ' Hz</span>. (الدوران مبطّأ للعرض، ولكثير من المراوح حد أدنى للسرعة.)'
      });
    }
    MB.$('input', b).addEventListener('input', function (e) { duty = +e.target.value; upd(); });
    MB.$('style', b) || b.insertAdjacentHTML('afterbegin', '<style>.rotor{transform-box:fill-box;transform-origin:center}@keyframes spin{to{transform:rotate(360deg)}}</style>');
    upd();
  };

  /* =====================================================================
   * 11 · HEADERS — F_PANEL, USB 2.0, USB 3 pin maps
   * ===================================================================== */
  W.headers = function (b) {
    var view = 'fp';
    var FP = {
      1: ['HDD LED+', '#3cf0a0', { en: 'Drive-activity LED anode (+)', ar: 'مصعد مصباح نشاط القرص (+)' }], 3: ['HDD LED−', '#3cf0a0', { en: 'Drive-activity LED cathode (−)', ar: 'مهبط مصباح نشاط القرص (−)' }],
      5: ['RST GND', '#ffb43c', { en: 'Reset switch — ground side', ar: 'زر إعادة التشغيل — جهة الأرضي' }], 7: ['RESET', '#ffb43c', { en: 'Reset switch — signal side', ar: 'زر إعادة التشغيل — جهة الإشارة' }],
      9: ['+5V', '#ff5d5d', { en: '+5 V (reserved)', ar: '‎+5 V (محجوز)' }],
      2: ['PWR LED+', '#19e3ff', { en: 'Power LED anode (+)', ar: 'مصعد مصباح التشغيل (+)' }], 4: ['PWR LED−', '#19e3ff', { en: 'Power LED cathode (−)', ar: 'مهبط مصباح التشغيل (−)' }],
      6: ['PWR SW', '#b48cff', { en: 'Power switch — signal side', ar: 'زر التشغيل — جهة الإشارة' }], 8: ['PWR GND', '#b48cff', { en: 'Power switch — ground side', ar: 'زر التشغيل — جهة الأرضي' }],
      10: ['KEY', null, { en: 'No pin — key position', ar: 'بلا طرف — موضع المفتاح' }]
    };
    var U2 = {
      1: ['+5V', '#ff5d5d', { en: 'Port 1 power', ar: 'تغذية المنفذ 1' }], 3: ['D−', '#e8eef8', { en: 'Port 1 data −', ar: 'بيانات المنفذ 1 −' }], 5: ['D+', '#3cf0a0', { en: 'Port 1 data +', ar: 'بيانات المنفذ 1 +' }], 7: ['GND', '#4a5568', { en: 'Port 1 ground', ar: 'أرضي المنفذ 1' }], 9: ['KEY', null, { en: 'No pin — key position', ar: 'بلا طرف — موضع المفتاح' }],
      2: ['+5V', '#ff5d5d', { en: 'Port 2 power', ar: 'تغذية المنفذ 2' }], 4: ['D−', '#e8eef8', { en: 'Port 2 data −', ar: 'بيانات المنفذ 2 −' }], 6: ['D+', '#3cf0a0', { en: 'Port 2 data +', ar: 'بيانات المنفذ 2 +' }], 8: ['GND', '#4a5568', { en: 'Port 2 ground', ar: 'أرضي المنفذ 2' }], 10: ['NC', '#8fa6cf', { en: 'Not connected', ar: 'غير موصول' }]
    };
    var CAP = {
      fp: { en: 'Odd pins on one row, even on the other. LEDs are polarised (+/−); the two switches are not, so their wires can go either way round.', ar: 'الأطراف الفردية في صف والزوجية في الآخر. المصابيح لها قطبية (+/−)، أما الزرّان فلا، لذا يمكن توصيل سلكيهما بأي اتجاه.' },
      u2: { en: 'One 9-pin header = two front USB 2.0 ports (480 Mb/s). Pin 9 is missing so the plug fits only one way.', ar: 'رأس واحد بتسعة أطراف = منفذا USB 2.0 أماميان (480 Mb/s). الطرف 9 مفقود ليدخل القابس باتجاه واحد فقط.' },
      u3: { en: 'The 19-pin header carries two front USB 5 Gb/s ports: SuperSpeed transmit/receive pairs plus the USB 2.0 pairs, power and ground. A shroud notch prevents reversed insertion — push straight in; the pins bend easily.', ar: 'يحمل رأس 19 طرفًا منفذَي USB بسرعة 5 Gb/s أماميين: أزواج إرسال/استقبال SuperSpeed مع أزواج USB 2.0 والتغذية والأرضي. يمنع حزّ الإطار التركيب المعكوس — ادفعه باستقامة، فالأطراف تنحني بسهولة.' }
    };
    b.innerHTML = '<div class="w-ctrl" style="margin:0 0 .6em">' + chips([{ v: 'fp', l: 'F_PANEL' }, { v: 'u2', l: 'USB 2.0' }, { v: 'u3', l: 'USB 3 (19-pin)' }], view, 'hv') + '</div><div class="hd-body" style="flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center"></div>';
    var body = MB.$('.hd-body', b);
    function grid(M) {
      var order = [1, 3, 5, 7, 9, 2, 4, 6, 8, 10];
      return '<div class="pin-grid" style="grid-template-columns:repeat(5,1fr);max-width:34em;width:100%;margin:0 auto;gap:.5em">' + order.map(function (n) {
        var p = M[n];
        if (!p[1]) return '<div style="height:4.6em;font-size:1.15em;border:2px dashed rgba(80,150,255,.35);border-radius:.4em;display:grid;place-items:center;font:700 .62em JetBrains Mono;color:#6c7fa6">' + n + '<br>' + p[0] + '</div>';
        return '<button class="pin" data-pin="' + n + '" style="height:4.6em;background:' + p[1] + ';font-size:.72em">' + n + '<br>' + p[0] + '</button>';
      }).join('') + '</div>';
    }
    function show() {
      if (view === 'u3') {
        var s = '<rect x="40" y="30" width="520" height="110" rx="6" fill="#1d4fa0" stroke="#4a7fd8" stroke-width="3"/><rect x="270" y="20" width="60" height="14" fill="#071634"/>';
        for (var i = 0; i < 10; i++) { s += '<rect x="' + (70 + i * 48) + '" y="52" width="14" height="14" fill="url(#g-gold)"/>'; if (i < 9 || true) { if (i === 9) s += '<rect x="' + (70 + i * 48) + '" y="104" width="14" height="14" fill="none" stroke="#7cf0ff" stroke-dasharray="3 2"/>'; else s += '<rect x="' + (70 + i * 48) + '" y="104" width="14" height="14" fill="url(#g-gold)"/>'; } }
        s += tx(300, 172, { en: '10 + 9 pins · one position keyed', ar: '10 + 9 أطراف · موضع واحد للمفتاح' }, 'text-anchor="middle" font-size="15" fill="#a9bde0"');
        body.innerHTML = svg('20 10 560 180', s);
      } else {
        var M = view === 'fp' ? FP : U2;
        body.innerHTML = grid(M) + '<p class="pin-info" style="text-align:center">' + L({ en: 'Select a pin.', ar: 'اختر طرفًا.' }) + '</p>';
        MB.$$('.pin', body).forEach(function (p) {
          p.addEventListener('click', function () {
            MB.$$('.pin', body).forEach(function (x) { x.classList.toggle('on', x === p); });
            var d = M[p.dataset.pin]; MB.$('.pin-info', body).innerHTML = '<b>' + L({ en: 'Pin ', ar: 'الطرف ' }) + p.dataset.pin + ' · ' + d[0] + '</b> — ' + L(d[2]);
          });
        });
      }
      body.insertAdjacentHTML('beforeend', '<p class="w-cap">' + L(CAP[view]) + '</p>');
    }
    onChips(b, 'hv', function (v) { view = v; show(); });
    show();
  };

  /* =====================================================================
   * 12 · REAR I/O — clickable panel
   * ===================================================================== */
  W.io = function (b) {
    var P = {
      usb2: { en: '<b>USB 2.0</b> (black) — 480 Mb/s. Ideal for keyboard, mouse and printer.', ar: '<b>USB 2.0</b> (أسود) — 480 Mb/s. مناسب للوحة المفاتيح والفأرة والطابعة.' },
      usb3: { en: '<b>USB 5 Gb/s</b> (often blue) — USB 3.2 Gen 1, for flash drives and external disks.', ar: '<b>USB بسرعة 5 Gb/s</b> (غالبًا أزرق) — USB 3.2 Gen 1، لذاكرات الفلاش والأقراص الخارجية.' },
      usbc: { en: '<b>USB Type-C</b> — reversible connector. Its speed depends on the controller behind it (e.g. 10 or 20 Gb/s).', ar: '<b>USB Type-C</b> — موصل قابل للقلب. تعتمد سرعته على المتحكّم خلفه (مثل 10 أو 20 Gb/s).' },
      lan: { en: '<b>Ethernet RJ-45</b> — wired network, typically 1 or 2.5 Gb/s. The LEDs show link and activity.', ar: '<b>شبكة RJ-45</b> — شبكة سلكية، عادةً 1 أو 2.5 Gb/s. تُظهر المصابيح حالة الاتصال والنشاط.' },
      hdmi: { en: '<b>HDMI</b> — video from the CPU’s integrated graphics. Works only if the CPU has an iGPU.', ar: '<b>HDMI</b> — صورة من الرسوميات المدمجة في المعالج. يعمل فقط إذا كان للمعالج رسوميات مدمجة.' },
      dp: { en: '<b>DisplayPort</b> — video output from the integrated graphics; supports high resolutions and refresh rates.', ar: '<b>DisplayPort</b> — مخرج صورة من الرسوميات المدمجة، يدعم دقّات ومعدّلات تحديث عالية.' },
      wifi: { en: '<b>Wi-Fi antenna connectors</b> — for the onboard wireless module.', ar: '<b>موصلات هوائي Wi-Fi</b> — لوحدة الشبكة اللاسلكية المدمجة.' },
      green: { en: '<b>Lime green</b> — line out: front speakers or headphones (PC 99 colour code).', ar: '<b>أخضر فاتح</b> — خرج الصوت: السماعات الأمامية أو سماعات الرأس (ترميز ألوان PC 99).' },
      pink: { en: '<b>Pink</b> — microphone input.', ar: '<b>وردي</b> — دخل الميكروفون.' },
      blue: { en: '<b>Light blue</b> — line in (from another audio device).', ar: '<b>أزرق فاتح</b> — دخل الخط (من جهاز صوتي آخر).' },
      orange: { en: '<b>Orange</b> — centre speaker / subwoofer.', ar: '<b>برتقالي</b> — السماعة الوسطى / مضخّم الجهير.' },
      black: { en: '<b>Black</b> — rear surround speakers.', ar: '<b>أسود</b> — السماعات المحيطية الخلفية.' },
      grey: { en: '<b>Grey</b> — side surround speakers.', ar: '<b>رمادي</b> — السماعات المحيطية الجانبية.' }
    };
    function usbA(x, y, c, id) { return '<g class="iop" data-p="' + id + '"><rect x="' + x + '" y="' + y + '" width="46" height="20" rx="2" fill="#c7cdd8" stroke="#7d8698"/><rect x="' + (x + 4) + '" y="' + (y + 4) + '" width="38" height="8" fill="' + c + '"/></g>'; }
    var s = '<rect x="10" y="10" width="620" height="220" rx="8" fill="url(#g-metal-h)" stroke="#8d99ad" stroke-width="2"/>';
    s += '<g class="iop" data-p="wifi"><circle cx="50" cy="60" r="14" fill="#d4af37" stroke="#8a6d1a" stroke-width="2"/><circle cx="50" cy="60" r="5" fill="#4a3a10"/><circle cx="50" cy="110" r="14" fill="#d4af37" stroke="#8a6d1a" stroke-width="2"/><circle cx="50" cy="110" r="5" fill="#4a3a10"/></g>';
    s += usbA(90, 40, '#1b1d22', 'usb2') + usbA(90, 70, '#1b1d22', 'usb2');
    s += '<g class="iop" data-p="hdmi"><path d="M160 44h70v14l-8 8h-54l-8-8z" fill="#1b1d22" stroke="#7d8698" stroke-width="2"/></g>';
    s += '<g class="iop" data-p="dp"><path d="M160 84h70v22h-62l-8-8z" fill="#1b1d22" stroke="#7d8698" stroke-width="2"/></g>';
    s += usbA(250, 40, '#2f7bff', 'usb3') + usbA(250, 70, '#2f7bff', 'usb3') + usbA(250, 110, '#2f7bff', 'usb3') + usbA(250, 140, '#2f7bff', 'usb3');
    s += '<g class="iop" data-p="usbc"><rect x="160" y="130" width="40" height="16" rx="8" fill="#1b1d22" stroke="#7d8698" stroke-width="2"/><rect x="168" y="136" width="24" height="4" rx="2" fill="#7d8698"/></g>';
    s += '<g class="iop" data-p="lan"><rect x="320" y="40" width="64" height="58" rx="3" fill="#c7cdd8" stroke="#7d8698"/><path d="M330 52h44v30h-12v8h-20v-8h-12z" fill="#1b1d22"/><rect x="324" y="44" width="10" height="6" fill="#3cf0a0" class="blink"/><rect x="370" y="44" width="10" height="6" fill="#ffc24a"/></g>';
    s += usbA(330, 120, '#2f7bff', 'usb3') + usbA(330, 150, '#2f7bff', 'usb3');
    [['blue', '#7ec8ff', 440, 60], ['green', '#9be15d', 490, 60], ['pink', '#ff8fc0', 540, 60], ['orange', '#ffad42', 440, 120], ['black', '#1b1d22', 490, 120], ['grey', '#9aa3b2', 540, 120]].forEach(function (j) {
      s += '<g class="iop" data-p="' + j[0] + '"><circle cx="' + j[2] + '" cy="' + j[3] + '" r="19" fill="' + j[1] + '" stroke="#5a6478" stroke-width="2"/><circle cx="' + j[2] + '" cy="' + j[3] + '" r="7" fill="#0a0e18"/></g>';
    });
    s += tx(320, 212, { en: 'Rear I/O panel · select any connector', ar: 'لوحة المنافذ الخلفية · اختر أي موصل' }, 'text-anchor="middle" font-size="13" fill="#4a5568" font-weight="700"');
    b.innerHTML = '<style>.iop{cursor:pointer;transition:filter .2s}.iop:hover,.iop.on{filter:drop-shadow(0 0 6px #19e3ff) drop-shadow(0 0 2px #19e3ff)}</style>' + svg('0 0 640 240', s) +
      '<p class="pin-info" style="font-size:.9em;min-height:4.2em">' + L({ en: 'Select a connector on the panel.', ar: 'اختر موصلًا من اللوحة.' }) + '</p>' +
      '<p class="w-cap">' + L({ en: 'Tip: plug the monitor into the <b>graphics card</b>, not these HDMI/DP ports, when a GPU is installed.', ar: 'نصيحة: عند تركيب بطاقة رسوميات، صِل الشاشة <b>بالبطاقة</b> لا بمنافذ HDMI/DP هذه.' }) + '</p>';
    MB.$$('.iop', b).forEach(function (g) {
      g.addEventListener('click', function () {
        MB.$$('.iop', b).forEach(function (x) { x.classList.toggle('on', x.dataset.p === g.dataset.p); });
        MB.$('.pin-info', b).innerHTML = L(P[g.dataset.p]);
      });
    });
  };

  /* =====================================================================
   * Non-topic scenes
   * ===================================================================== */
  MB.initLayers = function () {
    var host = MB.$('#layers'), info = MB.$('#layerInfo'), Ls = MB.LAYERS, exploded = false, sel = -1;
    var cx = 250, hw = 200, hd = 78, k = 0.9;
    function shade(hex, f) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; return 'rgb(' + Math.round(r * f) + ',' + Math.round(g * f) + ',' + Math.round(b * f) + ')'; }
    var defs = '<defs><pattern id="pTr" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><path d="M0 6h14v10h12M0 20h8" stroke="rgba(255,235,200,.55)" stroke-width="2" fill="none"/></pattern>' +
      '<pattern id="pWv" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 5h10M5 0v10" stroke="rgba(255,255,255,.12)" stroke-width="1.5"/></pattern></defs>';
    var g = '';
    for (var i = Ls.length - 1; i >= 0; i--) {
      var l = Ls[i], t = Math.max(5, l.t * k);
      var top = 'M' + (cx - hw) + ' 0L' + cx + ' ' + (-hd) + 'L' + (cx + hw) + ' 0L' + cx + ' ' + hd + 'Z';
      var left = 'M' + (cx - hw) + ' 0L' + cx + ' ' + hd + 'V' + (hd + t) + 'L' + (cx - hw) + ' ' + t + 'Z';
      var right = 'M' + cx + ' ' + hd + 'L' + (cx + hw) + ' 0V' + t + 'L' + cx + ' ' + (hd + t) + 'Z';
      var over = /Copper L1|Copper L4/.test(l.name.en) ? '<path d="' + top + '" fill="url(#pTr)"/>' : /Prepreg|Core/.test(l.name.en) ? '<path d="' + top + '" fill="url(#pWv)"/>' : /Silkscreen/.test(l.name.en) ? '' : '';
      var silk = /Silkscreen/.test(l.name.en);
      g += '<g class="ly" data-i="' + i + '" style="transition:transform .7s cubic-bezier(.2,.8,.2,1);cursor:pointer">' +
        (silk ? '<path d="' + top + '" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.5)" stroke-dasharray="4 4"/><g fill="#e8eef8" font-family="JetBrains Mono" font-size="26" font-weight="700" transform="matrix(.5,-.195,.5,.195,' + (cx - hw) + ',0)"><text x="40" y="70">CPU_FAN</text><text x="230" y="150">PCIE1</text><text x="40" y="330">R22  C14</text><text x="250" y="360">U7</text><rect x="200" y="200" width="120" height="120" fill="none" stroke="#e8eef8" stroke-width="3"/></g>' :
          '<path d="' + left + '" fill="' + shade(l.c, .62) + '"/><path d="' + right + '" fill="' + shade(l.c, .45) + '"/><path d="' + top + '" fill="' + l.c + '" opacity=".95"/>' + over) +
        '<path class="ly-hl" d="' + top + '" fill="none" stroke="#19e3ff" stroke-width="3" opacity="0"/>' +
        '<g class="ly-lbl" style="transition:opacity .4s;opacity:0"><path d="M' + (cx + hw + 6) + ' ' + (t / 2) + 'H' + (cx + hw + 40) + '" stroke="#4a6fa8"/><text x="' + (cx + hw + 48) + '" y="' + (t / 2 + 6) + '" font-size="17" font-weight="600" fill="#d9e5fb">' + '<tspan class="en">' + l.name.en + '</tspan></text>' +
        '<text class="ar" x="' + (cx + hw + 48) + '" y="' + (t / 2 + 6) + '" font-size="18" font-weight="700" fill="#d9e5fb" direction="rtl" text-anchor="end">' + l.name.ar + '</text></g></g>';
    }
    host.innerHTML = '<svg class="w-svg" viewBox="20 -110 740 620" role="img" aria-label="PCB layer stack-up">' + defs + g + '</svg>';
    var groups = MB.$$('.ly', host).sort(function (a, b) { return a.dataset.i - b.dataset.i; });
    function place() {
      var y = 60;
      groups.forEach(function (gr, i) {
        var t = Math.max(5, Ls[i].t * k);
        gr.style.transform = exploded ? 'translate(0px,' + (40 + i * 42) + 'px)' : 'translate(140px,' + (y + 70) + 'px)';
        y += t;
        MB.$('.ly-lbl', gr).style.opacity = exploded ? 1 : 0;
        MB.$('.ly-hl', gr).setAttribute('opacity', i === sel ? 1 : 0);
      });
    }
    function pick(i) {
      sel = i; exploded = true; MB.$('#layersBtn').classList.add('on'); place();
      info.innerHTML = '<b style="color:#fff">' + L(Ls[i].name) + '</b> — ' + L(Ls[i].d);
    }
    groups.forEach(function (gr) { gr.addEventListener('click', function () { pick(+gr.dataset.i); }); });
    MB.$('#layersBtn').addEventListener('click', function () {
      exploded = !exploded; if (!exploded) sel = -1; this.classList.toggle('on', exploded); place();
      info.innerHTML = exploded ? L({ en: 'A typical 4-copper-layer stack (desktop boards commonly use 6–8). Select a layer.', ar: 'ترتيب نموذجي بأربع طبقات نحاسية (تستخدم اللوحات المكتبية عادةً 6–8). اختر طبقة.' }) : L({ en: 'Press “Explode layers” to look inside the board.', ar: 'اضغط «افصل الطبقات» للنظر داخل اللوحة.' });
    });
    place();
    info.innerHTML = L({ en: 'Press “Explode layers” to look inside the board.', ar: 'اضغط «افصل الطبقات» للنظر داخل اللوحة.' });
  };

  /* ---------- data-flow diagram ---------- */
  MB.initFlow = function () {
    var svgEl = MB.$('#flowSvg'), N = MB.FLOW_NODES, cur = 0, stepI = -1, playing = null;
    var col = { power: ['#3a2a10', '#ffb43c'], core: ['#123d8a', '#19e3ff'], hub: ['#0f3a52', '#3cf0a0'], mem: ['#2a1d4f', '#b48cff'], stor: ['#13244a', '#4a8fff'], io: ['#13244a', '#4a6fa8'], exp: ['#13244a', '#4a8fff'], sys: ['#2a1d4f', '#b48cff'], ext: ['#1b2130', '#8fa6cf'] };
    var s = '';
    MB.FLOW_LINKS.forEach(function (l, i) { s += '<path class="link ' + l[3] + '" id="fl' + i + '" d="' + l[4] + '"/>' + (l[2] && l[5] ? '<text class="lbl" x="' + l[5] + '" y="' + l[6] + '" text-anchor="middle">' + l[2] + '</text>' : ''); });
    Object.keys(N).forEach(function (k) {
      var n = N[k], c = col[n.kind];
      s += '<g class="node" data-n="' + k + '"><rect x="' + n.x + '" y="' + n.y + '" width="' + n.w + '" height="' + n.h + '" rx="10" fill="' + c[0] + '" stroke="' + c[1] + '"/>' + tx(n.x + n.w / 2, n.y + n.h / 2 + 6, n.label, 'text-anchor="middle"') + '</g>';
    });
    s += '<circle class="packet" r="9" fill="#19e3ff" opacity="0"/>';
    svgEl.innerHTML = s;
    var pk = MB.$('.packet', svgEl);
    MB.$('#flowScen').innerHTML = MB.FLOW_SCENARIOS.map(function (sc, i) { return '<button class="tab' + (i ? '' : ' on') + '" data-sc="' + i + '">' + L(sc.name) + '</button>'; }).join('');
    function linkFor(a, z) {
      for (var i = 0; i < MB.FLOW_LINKS.length; i++) { var l = MB.FLOW_LINKS[i]; if (l[0] === a && l[1] === z) return { i: i, rev: false }; if (l[0] === z && l[1] === a) return { i: i, rev: true }; }
      return null;
    }
    function steps() { return MB.FLOW_SCENARIOS[cur].steps; }
    function renderSteps() {
      MB.$('#flowSteps').innerHTML = steps().map(function (st, i) { return '<li class="' + (i < stepI ? 'done' : i === stepI ? 'on' : '') + '" data-st="' + i + '">' + L(st.text) + '</li>'; }).join('');
      MB.$$('#flowSteps li').forEach(function (li) { li.addEventListener('click', function () { stop(); go(+li.dataset.st); }); });
    }
    var anim;
    function go(i) {
      stepI = i; renderSteps();
      MB.$$('.link', svgEl).forEach(function (x) { x.classList.remove('on'); });
      MB.$$('.node', svgEl).forEach(function (x) { x.classList.remove('on'); });
      if (i < 0) { pk.setAttribute('opacity', 0); return; }
      var st = steps()[i], segs = [];
      st.path.forEach(function (n, k) { MB.$('.node[data-n="' + n + '"]', svgEl).classList.add('on'); if (k) { var l = linkFor(st.path[k - 1], n); if (l) { MB.$('#fl' + l.i, svgEl).classList.add('on'); segs.push(l); } } });
      pk.setAttribute('fill', st.kind === 'power' ? '#ffb43c' : st.kind === 'sig' ? '#b48cff' : '#19e3ff');
      cancelAnimationFrame(anim);
      if (!segs.length || MB.reduced) { pk.setAttribute('opacity', 0); return; }
      var t0 = performance.now(), dur = 1300;
      (function fr(now) {
        var p = Math.max(0, (now - t0) / dur), k = Math.floor(p);
        if (k >= segs.length) { pk.setAttribute('opacity', 0); return; }
        var seg = segs[k], path = MB.$('#fl' + seg.i, svgEl), Ln = path.getTotalLength(), f = p - k;
        var pt = path.getPointAtLength((seg.rev ? 1 - f : f) * Ln);
        pk.setAttribute('cx', pt.x); pk.setAttribute('cy', pt.y); pk.setAttribute('opacity', 1);
        anim = requestAnimationFrame(fr);
      })(t0);
    }
    function stop() { clearInterval(playing); playing = null; }
    MB.$$('#flowScen .tab').forEach(function (t) { t.addEventListener('click', function () { stop(); MB.$$('#flowScen .tab').forEach(function (x) { x.classList.toggle('on', x === t); }); cur = +t.dataset.sc; go(-1); }); });
    MB.$('#flowPlay').addEventListener('click', function () {
      stop(); go(0);
      playing = setInterval(function () { if (stepI + 1 >= steps().length) { stop(); return; } go(stepI + 1); }, 2600);
    });
    MB.$('#flowStep').addEventListener('click', function () { stop(); go(stepI + 1 >= steps().length ? 0 : stepI + 1); });
    go(-1);
  };

  /* ---------- form factors ---------- */
  MB.initSizes = function () {
    var FF = MB.FORM_FACTORS, cur = 'atx', svgEl = MB.$('#ffSvg');
    var s = '<g stroke="rgba(80,150,255,.12)" stroke-width=".6">';
    for (var g = 0; g <= 350; g += 50) s += '<line x1="' + (15 + g) + '" y1="15" x2="' + (15 + g) + '" y2="345"/><line x1="15" y1="' + (15 + g) + '" x2="345" y2="' + (15 + g) + '"/>';
    s += '</g>';
    FF.slice().sort(function (a, b) { return b.w * b.h - a.w * a.h; }).forEach(function (f) {
      s += '<g class="ff" data-f="' + f.id + '"><rect class="b" x="15" y="15" width="' + f.w + '" height="' + f.h + '" rx="3"/><text x="' + (15 + f.w - 6) + '" y="' + (15 + f.h - 6) + '" text-anchor="end">' + f.name + '</text></g>';
    });
    s += '<rect x="15" y="15" width="14" height="60" fill="#19e3ff" opacity=".6"/><text x="33" y="28" font-size="8" fill="#7cf0ff">I/O</text>';
    svgEl.innerHTML = s;
    MB.$('#ffTabs').innerHTML = FF.map(function (f) { return '<button class="tab' + (f.id === cur ? ' on' : '') + '" data-ff="' + f.id + '">' + f.name + '</button>'; }).join('');
    function show() {
      var f = FF.filter(function (x) { return x.id === cur; })[0];
      MB.$$('.ff', svgEl).forEach(function (g) { g.classList.toggle('on', g.dataset.f === cur); if (g.dataset.f === cur) g.parentNode.appendChild(g); });
      MB.$$('#ffTabs .tab').forEach(function (t) { t.classList.toggle('on', t.dataset.ff === cur); });
      MB.$('#ffCard').innerHTML = '<h3>' + f.name + '</h3><span class="dims">' + f.w + ' × ' + f.h + ' mm</span>' +
        '<dl><dt>' + L({ en: 'Memory slots', ar: 'فتحات الذاكرة' }) + '</dt><dd>' + L(f.ram) + '</dd><dt>' + L({ en: 'Expansion slots', ar: 'فتحات التوسعة' }) + '</dt><dd>' + L(f.slots) + '</dd><dt>' + L({ en: 'Typical use', ar: 'الاستخدام المعتاد' }) + '</dt><dd>' + L(f.use) + '</dd>' +
        '<dt>' + L({ en: 'Area vs ATX', ar: 'المساحة مقارنة بـ ATX' }) + '</dt><dd><span class="w-out">' + Math.round(f.w * f.h / (305 * 244) * 100) + ' %</span></dd></dl>';
    }
    MB.$$('#ffTabs .tab').forEach(function (t) { t.addEventListener('click', function () { cur = t.dataset.ff; show(); }); });
    show();
  };

  /* ---------- cases ---------- */
  MB.initCases = function () {
    var cur = 'atx', H = { sff: 110, mini: 170, mid: 220, full: 270 }, Wd = { sff: 70, mini: 90, mid: 105, full: 120 };
    function tower(c) {
      var h = H[c.id], w = Wd[c.id];
      return '<svg viewBox="0 0 ' + (w + 20) + ' ' + (h + 20) + '" style="width:' + ((w + 20) / 17).toFixed(2) + 'em;height:' + ((h + 20) / 17).toFixed(2) + 'em"><rect x="10" y="10" width="' + w + '" height="' + h + '" rx="8" fill="#121a2c" stroke="#4a6fa8" stroke-width="2"/>' +
        '<rect x="' + (10 + w * .12) + '" y="' + (10 + h * .08) + '" width="' + (w * .5) + '" height="' + (h * .55) + '" rx="3" fill="#0b2a56" stroke="#2f7bff"/>' +
        '<circle cx="' + (10 + w * .82) + '" cy="' + (22) + '" r="4" fill="#19e3ff"/>' +
        [0, 1, 2].map(function (k) { return '<circle cx="' + (10 + w * .82) + '" cy="' + (10 + h * (.3 + k * .22)) + '" r="' + Math.min(10, w * .1) + '" fill="none" stroke="#3a4560" stroke-width="2"/>'; }).join('') +
        '<rect x="' + (10 + w * .2) + '" y="' + (10 + h + 0) + '" width="' + (w * .6) + '" height="6" fill="#3a4560"/></svg>';
    }
    MB.$('#caseBoardTabs').innerHTML = MB.FORM_FACTORS.map(function (f) { return '<button class="tab' + (f.id === cur ? ' on' : '') + '" data-cb="' + f.id + '">' + f.name + '</button>'; }).join('');
    function show() {
      MB.$('#caseRow').innerHTML = MB.CASES.map(function (c) {
        var ok = c.boards.indexOf(cur) > -1;
        return '<div class="case-item ' + (ok ? 'yes' : 'no') + '">' + tower(c) + '<b>' + L(c.name) + '</b><span class="fit">' + (ok ? '✓ ' + L({ en: 'fits', ar: 'يناسب' }) : '✕ ' + L({ en: 'too small', ar: 'صغير جدًا' })) + '</span></div>';
      }).join('');
      MB.$('#caseTable').innerHTML = '<tr><th>' + L({ en: 'Case', ar: 'الصندوق' }) + '</th><th>' + L({ en: 'Boards', ar: 'اللوحات' }) + '</th><th>' + L({ en: 'Exp. slots', ar: 'فتحات التوسعة' }) + '</th><th>' + L({ en: 'Fans', ar: 'المراوح' }) + '</th><th>3.5″</th></tr>' +
        MB.CASES.map(function (c) {
          return '<tr class="' + (c.boards.indexOf(cur) > -1 ? 'on' : '') + '"><td>' + L(c.name) + '</td><td style="direction:ltr;text-align:start">' + c.boards.map(function (id) { return MB.FORM_FACTORS.filter(function (f) { return f.id === id; })[0].name; }).join(', ') + '</td><td class="num">' + c.slots + '</td><td class="num">' + c.fans + '</td><td class="num">' + c.b35 + '</td></tr>';
        }).join('');
      MB.$$('#caseBoardTabs .tab').forEach(function (t) { t.classList.toggle('on', t.dataset.cb === cur); });
    }
    MB.$$('#caseBoardTabs .tab').forEach(function (t) { t.addEventListener('click', function () { cur = t.dataset.cb; show(); }); });
    show();
  };
})();
