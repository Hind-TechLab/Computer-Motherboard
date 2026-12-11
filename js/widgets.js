/* Hind-TechLab · board stage, component deep dives, simulations, data-flow, sizes */
'use strict';

(function () {
  var MB = window.MB, L = MB.L, $ = MB.$, $$ = MB.$$;
  var NS = 'http://www.w3.org/2000/svg';

  /* =================================================================
     BOARD STAGE — photo + SVG hotspot layer
     ================================================================= */
  function areaPath(a) {
    if (Array.isArray(a)) return 'M' + a[0] + ' ' + a[1] + 'h' + a[2] + 'v' + a[3] + 'h' + (-a[2]) + 'z';
    var cx = a.c[0], cy = a.c[1], r = a.r;
    return 'M' + (cx - r) + ' ' + cy + 'a' + r + ' ' + r + ' 0 1 0 ' + (2 * r) + ' 0a' + r + ' ' + r + ' 0 1 0 ' + (-2 * r) + ' 0z';
  }
  function areaCenter(a) { return Array.isArray(a) ? [a[0] + a[2] / 2, a[1] + a[3] / 2] : a.c; }

  MB.boardStage = function (host, opts) {
    opts = opts || {};
    var ids = opts.ids || MB.COMPONENTS.map(function (c) { return c.id; });
    var B = MB.BOARD;
    var svg = '<svg class="hs' + (opts.nohover ? ' nohover' : '') + '" viewBox="0 0 ' + B.w + ' ' + B.h + '" preserveAspectRatio="none" aria-hidden="' + (opts.interactive ? 'false' : 'true') + '">' +
      '<defs><filter id="hsGlow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>' +
      '<path class="shade" fill-rule="evenodd" d="M0 0H' + B.w + 'V' + B.h + 'H0z"/>';
    ids.forEach(function (id) {
      var c = MB.byId(id);
      svg += '<g class="comp" data-id="' + id + '">';
      c.areas.forEach(function (a) {
        svg += '<path class="area" data-id="' + id + '" d="' + areaPath(a) + '"' + (opts.interactive ? ' tabindex="-1"' : '') + '><title>' + MB.esc(c.name.en) + '</title></path>';
      });
      if (opts.labels !== false) {
        var p = areaCenter(c.areas[0]);
        svg += '<circle class="pin-ring" cx="' + p[0] + '" cy="' + p[1] + '" r="6"/><circle class="pin" cx="' + p[0] + '" cy="' + p[1] + '" r="4"/>';
        var tw = Math.max(36, c.short.length * 7 + 14), tx = Math.min(B.w - tw - 2, Math.max(2, p[0] - tw / 2)), ty = Math.max(2, p[1] - 30);
        svg += '<g class="tag"><rect x="' + tx + '" y="' + ty + '" width="' + tw + '" height="18" rx="5"/><text x="' + (tx + tw / 2) + '" y="' + (ty + 13) + '" text-anchor="middle">' + MB.esc(c.short) + '</text></g>';
      }
      svg += '</g>';
    });
    svg += '</svg>';
    host.innerHTML = '<div class="bs-frame"><img src="' + B.src + '" alt="' + MB.esc(opts.alt || 'ASRock B560M-HDV Micro-ATX motherboard') + '" draggable="false">' + svg +
      (opts.scan !== false ? '<div class="scanline"></div>' : '') + '</div>' +
      (opts.corners !== false ? '<i class="corner tl"></i><i class="corner tr"></i><i class="corner bl"></i><i class="corner br"></i>' : '');
    var s = host.querySelector('svg.hs'), shade = s.querySelector('.shade');
    var api = {
      svg: s,
      select: function (list) {
        list = (list || []).filter(Boolean);
        $$('.area', s).forEach(function (p) { p.classList.toggle('sel', list.indexOf(p.dataset.id) > -1); });
        $$('.tag', s).forEach(function (t) { t.classList.toggle('show', list.indexOf(t.parentNode.dataset.id) > -1); });
        var d = 'M0 0H' + B.w + 'V' + B.h + 'H0z';
        list.forEach(function (id) { MB.byId(id).areas.forEach(function (a) { d += areaPath(a); }); });
        shade.setAttribute('d', d);
        s.classList.toggle('focus', list.length > 0);
      },
      xray: function (on) { s.classList.toggle('xray', !!on); },
      mark: function (id, cls) { $$('.area[data-id="' + id + '"]', s).forEach(function (p) { p.classList.add(cls); }); },
      clearMarks: function () { $$('.area', s).forEach(function (p) { p.classList.remove('good', 'miss', 'sel'); }); $$('.miss-x', s).forEach(function (m) { m.remove(); }); },
      cross: function (x, y) {
        var g = document.createElementNS(NS, 'path'); g.setAttribute('class', 'miss-x');
        g.setAttribute('d', 'M' + (x - 8) + ' ' + (y - 8) + 'l16 16M' + (x + 8) + ' ' + (y - 8) + 'l-16 16'); s.appendChild(g);
        setTimeout(function () { g.remove(); }, 900);
      },
      toBoard: function (ev) {
        var r = s.getBoundingClientRect();
        return [(ev.clientX - r.left) / r.width * B.w, (ev.clientY - r.top) / r.height * B.h];
      }
    };
    if (opts.onPick) {
      s.addEventListener('click', function (e) {
        var a = e.target.closest('.area');
        opts.onPick(a ? a.dataset.id : null, e);
      });
    }
    if (opts.onHover) {
      s.addEventListener('pointerover', function (e) { var a = e.target.closest('.area'); if (a) opts.onHover(a.dataset.id); });
      s.addEventListener('pointerout', function (e) { var a = e.target.closest('.area'); if (a) opts.onHover(null); });
    }
    return api;
  };

  /* =================================================================
     DEEP DIVE SCENES
     ================================================================= */
  var EXTRA = {
    usb3: { locate: ['usb3', 'usb2'], title: { en: 'USB Headers', ar: 'رؤوس USB الداخلية' } },
    pcie16: { locate: ['pcie16', 'pciex1'], title: { en: 'PCIe Lanes', ar: 'مسارات PCIe' } },
    io: { title: { en: 'I/O Ports', ar: 'منافذ الإدخال/الإخراج' } },
    fan: { locate: ['fan'] }
  };

  MB.buildDive = function (sec, n) {
    var c = MB.byId(sec.dataset.comp), ex = EXTRA[c.id] || {};
    var title = ex.title || c.name;
    sec.dataset.tEn = title.en; sec.dataset.tAr = title.ar;
    var imgs = c.images.map(function (src) {
      return '<figure class="media-frame zoomable"><img src="assets/img/' + src + '" alt="' + MB.esc(c.name.en) + ' — photo" loading="lazy"></figure>';
    }).join('');
    sec.innerHTML =
      '<div class="dive-grid">' +
        '<div>' +
          '<div class="dive-head"><span class="dive-num">' + String(n).padStart(2, '0') + '</span><div>' +
            '<p class="eyebrow">' + L({ en: 'Anatomy of a motherboard', ar: 'تشريح اللوحة الأم' }) + ' · ' + L(MB.CATEGORIES[c.cat]) + '</p>' +
            '<h2 class="h2 small">' + L(title) + '</h2></div></div>' +
          '<div class="dive-quote reveal" style="--d:0"><p>' + L(c.deck) + '</p></div>' +
          '<details class="tech-note reveal" style="--d:1"><summary>' + L({ en: 'Engineer’s note', ar: 'ملاحظة هندسية' }) + '</summary><div class="tn-body"><p>' + L(c.tech) + '</p>' +
            (c.id === 'usb3' ? '<p>' + L(MB.byId('usb2').tech) + '</p>' : '') +
            (c.id === 'pcie16' ? '<p>' + L(MB.byId('pciex1').tech) + '</p>' : '') + '</div></details>' +
          '<div class="locator reveal" style="--d:2"><div class="board-stage loc"></div><div><p>' +
            L({ en: 'Location on the board', ar: 'الموقع على اللوحة' }) + ' · <span class="ip-spec" style="margin:0">' + L(c.spec) + '</span></p>' +
            '<button class="chip-btn" data-explore="' + c.id + '">' + L({ en: 'Open in explorer →', ar: 'افتح في المستكشف ←' }) + '</button></div></div>' +
        '</div>' +
        '<div class="dive-side">' +
          '<div class="dive-media' + (c.images.length < 2 ? ' single' : '') + ' reveal" style="--d:1">' + imgs + '</div>' +
          '<div class="widget reveal" style="--d:2" data-w="' + sec.dataset.widget + '"></div>' +
        '</div>' +
      '</div>';
    var loc = MB.boardStage(sec.querySelector('.loc'), { ids: ex.locate || [c.id], labels: false, scan: false, corners: false });
    loc.select(ex.locate || [c.id]);
    var w = sec.querySelector('.widget');
    (WIDGETS[sec.dataset.widget] || function () {})(w, sec);
  };

  /* =================================================================
     WIDGETS
     ================================================================= */
  var WIDGETS = {};

  /* ---------- CPU socket: LGA vs PGA ---------- */
  WIDGETS.socket = function (w) {
    w.innerHTML = '<h4>' + L({ en: 'LGA vs PGA — where are the pins?', ar: 'LGA مقابل PGA — أين توجد الأرجل؟' }) + '</h4>' +
      '<div class="w-row"><button class="chip-btn on" data-t="lga">LGA · Intel</button><button class="chip-btn" data-t="pga">PGA · AMD AM4</button>' +
      '<button class="btn btn-ghost" data-act="install" style="margin-inline-start:auto;padding:.4em 1em">' + L({ en: 'Install CPU', ar: 'ركّب المعالج' }) + '</button></div>' +
      '<svg class="socket-svg" viewBox="0 0 400 190"></svg><p class="w-out"></p>';
    var svg = w.querySelector('svg'), out = w.querySelector('.w-out'), type = 'lga';
    var TXT = {
      lga: { en: 'LGA: springy contact pins live in the socket; the CPU has flat gold pads. Bent pins = damaged motherboard.', ar: 'LGA: أطراف التلامس النابضية موجودة في المقبس، والمعالج يحمل أسطحًا ذهبية مسطّحة. انحناء الأطراف يعني تلف اللوحة الأم.' },
      pga: { en: 'PGA: the pins are on the CPU and drop into holes in the socket; a ZIF lever locks them. Bent pins = damaged CPU.', ar: 'PGA: الأرجل موجودة على المعالج وتدخل في ثقوب المقبس، ويقفلها ذراع ZIF. انحناء الأرجل يعني تلف المعالج.' }
    };
    function draw() {
      var s = '<rect x="60" y="130" width="280" height="40" rx="4" fill="#1a2238" stroke="#4a5a7a"/>' +
        '<text x="200" y="185" text-anchor="middle" fill="#8ea8cf" font-size="11" font-family="JetBrains Mono">SOCKET</text>' +
        '<g class="cpu-pkg"><rect x="90" y="40" width="220" height="40" rx="4" fill="#2a3550" stroke="#19e3ff" stroke-width="1.5"/>' +
        '<rect x="140" y="28" width="120" height="14" rx="3" fill="#9aa7bd"/>' +
        '<text x="200" y="66" text-anchor="middle" fill="#fff" font-size="13" font-family="Orbitron" font-weight="700">CPU</text>';
      for (var i = 0; i < 18; i++) {
        var x = 102 + i * 11.5;
        s += type === 'lga' ? '<rect x="' + (x - 3) + '" y="80" width="6" height="3" fill="#ffd27a"/>' : '<line class="contact" x1="' + x + '" y1="80" x2="' + x + '" y2="100"/>';
      }
      s += '</g>';
      for (var j = 0; j < 18; j++) {
        var x2 = 102 + j * 11.5;
        s += type === 'lga' ? '<line class="contact" x1="' + (x2 - 3) + '" y1="132" x2="' + (x2 + 2) + '" y2="122"/>' : '<rect x="' + (x2 - 3) + '" y="130" width="6" height="12" fill="#05080f"/>';
      }
      svg.innerHTML = s; out.innerHTML = L(TXT[type]);
    }
    w.addEventListener('click', function (e) {
      var b = e.target.closest('[data-t]');
      if (b) { type = b.dataset.t; $$('[data-t]', w).forEach(function (x) { x.classList.toggle('on', x === b); }); svg.classList.remove('down'); draw(); }
      if (e.target.closest('[data-act=install]')) svg.classList.toggle('down');
    });
    draw();
  };

  /* ---------- pin-grid helper ---------- */
  var WIRES = {
    y: '#f5c518', k: '#222', o: '#ff8a1f', r: '#e23b3b', b: '#2f6bff', p: '#a45cff', g: '#1fbf5a', gr: '#9aa0a6', w: '#f2f2f2', n: 'transparent'
  };
  function pinGrid(cols, pins, cls) {
    return '<div class="pins-grid" style="grid-template-columns:repeat(' + cols + ',auto)">' + pins.map(function (p, i) {
      if (!p) return '<button class="void" disabled aria-hidden="true"></button>';
      return '<button class="' + (cls || '') + '" data-i="' + i + '" style="--wire:' + WIRES[p.c] + '" aria-label="Pin ' + p.n + ' ' + p.s + '"><span>' + p.n + '</span></button>';
    }).join('') + '</div>';
  }

  /* ---------- EPS 8-pin ---------- */
  WIDGETS.eps = function (w) {
    var pins = [5, 6, 7, 8, 1, 2, 3, 4].map(function (n) { return n >= 5 ? { n: n, s: '+12 V', c: 'y' } : { n: n, s: 'GND', c: 'k' }; });
    w.innerHTML = '<h4>' + L({ en: 'EPS12V 8-pin pinout — tap a pin', ar: 'توزيع أطراف EPS12V ذي الثمانية أطراف — اضغط على طرف' }) + '</h4>' +
      '<div class="eps-wrap" style="display:flex;justify-content:center;gap:0;transition:gap .5s">' +
        '<div class="half">' + pinGrid(2, [pins[0], pins[1], pins[4], pins[5]], 'sq') + '</div><div class="half">' + pinGrid(2, [pins[2], pins[3], pins[6], pins[7]], 'sq') + '</div></div>' +
      '<div class="wire-key"><span><i style="background:' + WIRES.y + '"></i>+12 V</span><span><i style="background:#555"></i>GND</span></div>' +
      '<div class="w-row" style="justify-content:center;margin-top:10px"><button class="chip-btn" data-act="split">' + L({ en: 'Split 4 + 4', ar: 'افصل 4 + 4' }) + '</button></div>' +
      '<p class="w-out">' + L({ en: 'The 4+4 design lets one cable fit either a 4-pin ATX12V or an 8-pin EPS header.', ar: 'تصميم 4+4 يتيح لكابل واحد أن يناسب رأس ATX12V بأربعة أطراف أو رأس EPS بثمانية أطراف.' }) + '</p>';
    var out = w.querySelector('.w-out'), wrap = w.querySelector('.eps-wrap');
    var all = [pins[0], pins[1], pins[4], pins[5], pins[2], pins[3], pins[6], pins[7]];
    $$('.pins-grid button', w).forEach(function (b, k) {
      b.addEventListener('click', function () {
        $$('.pins-grid button', w).forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on');
        var p = all[k];
        out.innerHTML = '<span class="readout">PIN ' + p.n + ' · ' + p.s + '</span> — ' + (p.c === 'y'
          ? L({ en: 'yellow wire, +12 V supply to the CPU VRM.', ar: 'سلك أصفر، تغذية ‎+12 V لدائرة VRM الخاصة بالمعالج.' })
          : L({ en: 'black wire, ground return path.', ar: 'سلك أسود، مسار العودة الأرضي.' }));
      });
    });
    w.querySelector('[data-act=split]').addEventListener('click', function (e) {
      var on = wrap.style.gap === '28px'; wrap.style.gap = on ? '0' : '28px'; e.currentTarget.classList.toggle('on', !on);
    });
  };

  /* ---------- ATX 24-pin ---------- */
  WIDGETS.atx24 = function (w) {
    var P = {
      1: ['+3.3 V', 'o'], 2: ['+3.3 V', 'o'], 3: ['GND', 'k'], 4: ['+5 V', 'r'], 5: ['GND', 'k'], 6: ['+5 V', 'r'], 7: ['GND', 'k'], 8: ['PWR_OK', 'gr'],
      9: ['+5 VSB', 'p'], 10: ['+12 V', 'y'], 11: ['+12 V', 'y'], 12: ['+3.3 V', 'o'], 13: ['+3.3 V', 'o'], 14: ['−12 V', 'b'], 15: ['GND', 'k'], 16: ['PS_ON#', 'g'],
      17: ['GND', 'k'], 18: ['GND', 'k'], 19: ['GND', 'k'], 20: ['NC', 'w'], 21: ['+5 V', 'r'], 22: ['+5 V', 'r'], 23: ['+5 V', 'r'], 24: ['GND', 'k']
    };
    var order = []; for (var i = 13; i <= 24; i++) order.push(i); for (var j = 1; j <= 12; j++) order.push(j);
    var pins = order.map(function (n) { return { n: n, s: P[n][0], c: P[n][1] }; });
    var DESC = {
      '+3.3 V': { en: 'orange · +3.3 V rail (chipset, memory, PCIe logic).', ar: 'برتقالي · خط ‎+3.3 V (الشريحة والذاكرة ومنطق PCIe).' },
      '+5 V': { en: 'red · +5 V rail (USB, legacy logic).', ar: 'أحمر · خط ‎+5 V (USB والمنطق القديم).' },
      '+12 V': { en: 'yellow · +12 V rail (PCIe slots, fans, VRMs).', ar: 'أصفر · خط ‎+12 V (فتحات PCIe والمراوح وVRM).' },
      '−12 V': { en: 'blue · −12 V (legacy serial ports).', ar: 'أزرق · ‎−12 V (المنافذ التسلسلية القديمة).' },
      'GND': { en: 'black · ground return.', ar: 'أسود · العودة الأرضية.' },
      'PS_ON#': { en: 'green · pulled to ground by the board to switch the PSU on.', ar: 'أخضر · توصله اللوحة بالأرضي لتشغيل المزوّد.' },
      'PWR_OK': { en: 'grey · PSU signals that all rails are stable (after ~100–500 ms).', ar: 'رمادي · يُعلم المزوّد بأن جميع الجهود مستقرة (بعد نحو 100–500 ms).' },
      '+5 VSB': { en: 'purple · always-on standby power (wake-on-LAN, power button).', ar: 'بنفسجي · طاقة استعداد دائمة (الإيقاظ عبر الشبكة وزر التشغيل).' },
      'NC': { en: 'white / empty · no connection (formerly −5 V).', ar: 'أبيض / فارغ · غير متصل (كان سابقًا ‎−5 V).' }
    };
    w.innerHTML = '<h4>' + L({ en: 'ATX 24-pin pinout — tap a pin or power on', ar: 'توزيع أطراف ATX ذي الـ 24 طرفًا — اضغط على طرف أو شغّل' }) + '</h4>' +
      pinGrid(12, pins, 'sq') +
      '<div class="wire-key">' + [['o', '+3.3 V'], ['r', '+5 V'], ['y', '+12 V'], ['b', '−12 V'], ['p', '+5 VSB'], ['g', 'PS_ON#'], ['gr', 'PWR_OK'], ['k', 'GND']].map(function (k) {
        return '<span><i style="background:' + (k[0] === 'k' ? '#555' : WIRES[k[0]]) + '"></i>' + k[1] + '</span>'; }).join('') + '</div>' +
      '<div class="w-row" style="justify-content:center;margin-top:10px"><button class="btn btn-primary" data-act="on" style="padding:.45em 1.1em">⏻ ' + L({ en: 'Simulate power-on', ar: 'محاكاة التشغيل' }) + '</button></div>' +
      '<p class="w-out"></p>';
    var out = w.querySelector('.w-out'), btns = $$('.pins-grid button', w);
    btns.forEach(function (b, k) {
      b.addEventListener('click', function () {
        btns.forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on');
        var p = pins[k]; out.innerHTML = '<span class="readout">PIN ' + p.n + ' · ' + p.s + '</span> — ' + L(DESC[p.s]);
      });
    });
    var timers = [];
    w.querySelector('[data-act=on]').addEventListener('click', function () {
      timers.forEach(clearTimeout); timers = [];
      btns.forEach(function (b) { b.classList.remove('live', 'on'); });
      function light(sig) { btns.forEach(function (b, k) { if (pins[k].s === sig) b.classList.add('live'); }); }
      light('+5 VSB'); out.innerHTML = L({ en: '① +5 VSB is always present while the PSU is plugged in.', ar: '① جهد ‎+5 VSB موجود دائمًا طالما المزوّد موصول بالكهرباء.' });
      timers.push(setTimeout(function () { light('PS_ON#'); out.innerHTML = L({ en: '② Power button pressed → board pulls PS_ON# to ground.', ar: '② الضغط على زر التشغيل ← توصل اللوحة PS_ON#‏ بالأرضي.' }); }, 1100));
      timers.push(setTimeout(function () { ['+3.3 V', '+5 V', '+12 V', '−12 V'].forEach(light); out.innerHTML = L({ en: '③ Main rails ramp up: +3.3 V, +5 V, +12 V.', ar: '③ ترتفع الجهود الرئيسية: ‎+3.3 V و‎+5 V و‎+12 V.' }); }, 2200));
      timers.push(setTimeout(function () { light('PWR_OK'); out.innerHTML = L({ en: '④ PWR_OK goes high — the board releases the CPU from reset. Boot begins!', ar: '④ ترتفع إشارة PWR_OK — تُخرج اللوحة المعالج من حالة إعادة الضبط ويبدأ الإقلاع!' }); }, 3300));
    });
  };

  /* ---------- VRM multi-phase buck ---------- */
  WIDGETS.vrm = function (w) {
    w.innerHTML = '<h4>' + L({ en: 'Multi-phase VRM simulator', ar: 'محاكي VRM متعدد الأطوار' }) + '</h4>' +
      '<div class="port-chips" style="margin-bottom:10px;direction:ltr"><span><b>12 V</b> in</span><span>→ MOSFETs</span><span>→ Chokes</span><span>→ Capacitors</span><span>→ <b>1.20 V</b> Vcore</span></div>' +
      '<label>' + L({ en: 'Number of phases', ar: 'عدد الأطوار' }) + ': <span class="readout" data-o="n">4</span></label>' +
      '<input type="range" min="2" max="8" value="4" data-in="n">' +
      '<div class="vrm-phases"></div>' +
      '<svg viewBox="0 0 400 80" class="ripple"><line x1="0" y1="40" x2="400" y2="40" stroke="rgba(255,255,255,.12)" stroke-dasharray="4 4"/><polyline fill="none" stroke="#19e3ff" stroke-width="2"/></svg>' +
      '<div class="bars" style="margin-top:8px">' +
        '<div class="bar"><span>' + L({ en: 'Per phase', ar: 'لكل طور' }) + '</span><div class="track"><div class="fill" data-b="i"></div></div><span class="val" data-o="i"></span></div>' +
        '<div class="bar"><span>' + L({ en: 'Ripple', ar: 'التموّج' }) + '</span><div class="track"><div class="fill" data-b="r"></div></div><span class="val" data-o="r"></span></div>' +
      '</div>' +
      '<p class="w-out">' + L({ en: 'Example: a 120 A CPU load shared by the phases, each switching at 300 kHz, interleaved.', ar: 'مثال: حمل معالج قدره 120 A تتقاسمه الأطوار، يعمل كل منها بتردد 300 kHz بالتناوب.' }) + '</p>';
    var n = 4, k = 0, ph = w.querySelector('.vrm-phases'), poly = w.querySelector('polyline');
    function render() {
      ph.innerHTML = ''; for (var i = 0; i < n; i++) ph.innerHTML += '<div class="vrm-phase"><b>Φ' + (i + 1) + '</b></div>';
      w.querySelector('[data-o=n]').textContent = n;
      var I = 120 / n, rip = 40 / n;
      w.querySelector('[data-o=i]').textContent = I.toFixed(0) + ' A';
      w.querySelector('[data-o=r]').textContent = '±' + rip.toFixed(0) + ' mV · ' + (n * 300 / 1000).toFixed(1) + ' MHz';
      w.querySelector('[data-b=i]').style.width = (I / 60 * 100) + '%';
      w.querySelector('[data-b=r]').style.width = (rip / 20 * 100) + '%';
      var pts = [], cycles = n * 3, amp = rip * 1.2;
      for (var x = 0; x <= 400; x += 2) { var t = (x / 400 * cycles) % 1; pts.push(x + ',' + (40 - amp * (t < .5 ? (t * 4 - 1) : (3 - t * 4)))); }
      poly.setAttribute('points', pts.join(' '));
    }
    w.querySelector('[data-in=n]').addEventListener('input', function (e) { n = +e.target.value; render(); });
    render();
    setInterval(function () {
      if (!w.closest('.scene.active')) return;
      var c = ph.children; if (!c.length) return;
      var el = c[k % c.length]; el.classList.remove('fire'); void el.offsetWidth; el.classList.add('fire'); k++;
    }, 160);
  };

  /* ---------- Fan headers: 3-pin DC vs 4-pin PWM ---------- */
  WIDGETS.fan = function (w) {
    w.innerHTML = '<h4>' + L({ en: 'Fan control lab', ar: 'مختبر التحكم بالمراوح' }) + '</h4>' +
      '<div class="w-row"><button class="chip-btn" data-m="dc">3-pin DC</button><button class="chip-btn on" data-m="pwm">4-pin PWM</button></div>' +
      '<div class="fan-wrap"><svg class="fan-rotor" viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="#0b1530" stroke="#3d8bff" stroke-width="2"/>' +
        '<g class="blades">' + [0, 72, 144, 216, 288].map(function (a) { return '<path d="M60 60 C70 30, 95 28, 98 44 C88 52, 72 56, 60 60z" fill="#19e3ff" opacity=".75" transform="rotate(' + a + ' 60 60)"/>'; }).join('') +
        '</g><circle cx="60" cy="60" r="12" fill="#12306b" stroke="#19e3ff"/></svg>' +
        '<div><div class="pins-line" style="display:flex;gap:6px;direction:ltr;flex-wrap:wrap;font:600 11px var(--f-mono)"></div>' +
        '<label style="display:block;margin-top:8px"><span data-o="lbl"></span>: <span class="readout" data-o="v"></span></label>' +
        '<input type="range" min="20" max="100" value="60" data-in="v">' +
        '<div><span class="readout" data-o="rpm"></span> <small style="color:var(--muted)">RPM</small> · <small style="color:var(--muted)">Tach</small> <span class="readout" data-o="tach" style="font-size:.9em"></span></div></div></div>' +
      '<svg viewBox="0 0 400 60" class="wave"><polyline fill="none" stroke="#19e3ff" stroke-width="2"/></svg>' +
      '<p class="w-out"></p>';
    var mode = 'pwm', val = 60, angle = 0, rpm = 0, blades = w.querySelector('.blades'), poly = w.querySelector('.wave polyline');
    var PINS = {
      dc: [['1', 'GND', '#555'], ['2', '+12 V (variable)', WIRES.y], ['3', 'Tach', WIRES.g]],
      pwm: [['1', 'GND', '#555'], ['2', '+12 V', WIRES.y], ['3', 'Tach', WIRES.g], ['4', 'PWM', WIRES.b]]
    };
    function render() {
      w.querySelector('.pins-line').innerHTML = PINS[mode].map(function (p) { return '<span style="padding:3px 8px;border-radius:6px;border:1px solid ' + p[2] + '">' + p[0] + ' · ' + p[1] + '</span>'; }).join('');
      w.querySelector('[data-o=lbl]').innerHTML = mode === 'pwm' ? L({ en: 'PWM duty cycle', ar: 'نسبة التشغيل PWM' }) : L({ en: 'Supply voltage', ar: 'جهد التغذية' });
      var volts = (5 + (val - 20) / 80 * 7);
      w.querySelector('[data-o=v]').textContent = mode === 'pwm' ? val + ' %' : volts.toFixed(1) + ' V';
      rpm = Math.round(mode === 'pwm' ? 1800 * val / 100 : 1800 * (volts - 3) / 9);
      w.querySelector('[data-o=rpm]').textContent = rpm;
      w.querySelector('[data-o=tach]').textContent = (rpm / 30).toFixed(0) + ' Hz';
      var pts = [];
      if (mode === 'pwm') {
        var per = 50, d = val / 100;
        for (var x = 0; x < 400; x += per) { pts.push(x + ',50', x + ',10', (x + per * d) + ',10', (x + per * d) + ',50', (x + per) + ',50'); }
      } else { var y = 50 - (volts / 12) * 40; pts.push('0,' + y, '400,' + y); }
      poly.setAttribute('points', pts.join(' '));
      w.querySelector('.w-out').innerHTML = mode === 'pwm'
        ? L({ en: 'Constant 12 V; a 25 kHz PWM signal on pin 4 switches the fan’s motor driver on/off. Wider pulses = faster fan.', ar: 'جهد ثابت 12 V، وإشارة PWM بتردد 25 kHz على الطرف 4 تشغّل دائرة محرّك المروحة وتطفئها. النبضات الأعرض = سرعة أعلى.' })
        : L({ en: 'No control pin: the header changes the supply voltage (≈5–12 V) to change the speed.', ar: 'لا يوجد طرف تحكّم: يغيّر الرأس جهد التغذية (نحو 5–12 V) لتغيير السرعة.' });
    }
    w.addEventListener('click', function (e) { var b = e.target.closest('[data-m]'); if (!b) return; mode = b.dataset.m; $$('[data-m]', w).forEach(function (x) { x.classList.toggle('on', x === b); }); render(); });
    w.querySelector('[data-in=v]').addEventListener('input', function (e) { val = +e.target.value; render(); });
    render();
    var last = performance.now();
    (function spin(now) {
      var dt = (now - last) / 1000; last = now;
      if (w.closest('.scene.active') && !MB.reduced) { angle = (angle + rpm / 60 * 360 * dt * 0.12) % 360; blades.setAttribute('transform', 'rotate(' + angle + ' 60 60)'); }
      requestAnimationFrame(spin);
    })(last);
  };

  /* ---------- USB headers ---------- */
  WIDGETS.usb = function (w) {
    var u2 = [], u3 = [], i;
    var U2 = ['VCC', 'VCC', 'D−', 'D−', 'D+', 'D+', 'GND', 'GND', null, 'NC'];
    for (i = 0; i < 10; i++) u2.push(U2[i] ? { n: i + 1, s: U2[i], c: U2[i] === 'VCC' ? 'r' : U2[i] === 'GND' ? 'k' : U2[i] === 'NC' ? 'w' : 'g' } : null);
    for (i = 0; i < 20; i++) u3.push(i === 19 ? null : { n: i + 1, s: 'USB3', c: i === 0 || i === 18 ? 'r' : (i % 3 === 0 ? 'k' : 'b') });
    w.innerHTML = '<h4>' + L({ en: 'Internal USB headers compared', ar: 'مقارنة رؤوس USB الداخلية' }) + '</h4>' +
      '<div class="usb-cmp">' +
        '<div style="text-align:center"><b>USB 2.0</b>' + pinGrid(5, [u2[0], u2[2], u2[4], u2[6], u2[8], u2[1], u2[3], u2[5], u2[7], u2[9]]) + '<small style="color:var(--muted)">9-pin · 2×5</small></div>' +
        '<div style="text-align:center"><b>USB 3.0</b>' + pinGrid(10, u3) + '<small style="color:var(--muted)">19-pin · 2×10</small></div>' +
      '</div>' +
      '<div class="bars" style="margin-top:14px">' +
        '<div class="bar"><span>USB 2.0</span><div class="track"><div class="fill" data-to="9.6"></div></div><span class="val">480 Mb/s</span></div>' +
        '<div class="bar"><span>USB 3.0</span><div class="track"><div class="fill" data-to="100"></div></div><span class="val">5 Gb/s</span></div>' +
      '</div><p class="w-out">' + L({ en: 'Tap a USB 2.0 pin to see its signal. The missing pin is the polarity key — the cable only fits one way.', ar: 'اضغط على طرف في رأس USB 2.0 لترى إشارته. الطرف المفقود هو مفتاح القطبية — يدخل الكابل باتجاه واحد فقط.' }) + '</p>';
    var out = w.querySelector('.w-out');
    $$('.pins-grid', w)[0].addEventListener('click', function (e) {
      var b = e.target.closest('button[data-i]'); if (!b) return;
      var order = [0, 2, 4, 6, 8, 1, 3, 5, 7, 9], p = u2[order[+b.dataset.i]];
      $$('.pins-grid button', w).forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on');
      out.innerHTML = '<span class="readout">PIN ' + p.n + ' · ' + p.s + '</span> — ' + L({
        VCC: { en: '+5 V supply for one port', ar: 'تغذية ‎+5 V لمنفذ واحد' }, GND: { en: 'ground', ar: 'أرضي' },
        'D−': { en: 'data minus (differential pair)', ar: 'خط البيانات السالب (زوج تفاضلي)' }, 'D+': { en: 'data plus (differential pair)', ar: 'خط البيانات الموجب (زوج تفاضلي)' },
        NC: { en: 'not connected', ar: 'غير متصل' }
      }[p.s]);
    });
  };

  /* ---------- DIMM channels ---------- */
  WIDGETS.dimm = function (w) {
    w.innerHTML = '<h4>' + L({ en: 'Install memory — find dual channel', ar: 'ركّب الذاكرة — فعّل القناة المزدوجة' }) + '</h4>' +
      '<div class="dimm-board"><div class="cpu-block">CPU<br>IMC</div><div><div class="dimm-slots">' +
        ['A1', 'A2', 'B1', 'B2'].map(function (s) { return '<button class="dimm-slot ch' + s[0] + '" data-s="' + s + '" aria-label="Slot ' + s + '"><i class="stick"></i><small>' + s + '</small></button>'; }).join('') +
      '</div></div></div>' +
      '<div style="margin-top:30px"><span class="readout" data-o="mode"></span></div><p class="w-out"></p>';
    var full = {};
    function render() {
      var a = (full.A1 ? 1 : 0) + (full.A2 ? 1 : 0), b = (full.B1 ? 1 : 0) + (full.B2 ? 1 : 0), n = a + b, mode, msg;
      if (!n) { mode = '— · 0-bit'; msg = { en: 'No RAM installed: the board will not pass POST (beep / debug LED).', ar: 'لا توجد ذاكرة: لن تجتاز اللوحة الفحص الذاتي POST (صفير / مصباح تشخيص).' }; }
      else if (a && b && a === b) { mode = 'DUAL CHANNEL · 128-bit'; msg = { en: 'Both channels populated equally — bandwidth doubled. With two sticks, use A2 + B2 (check the manual).', ar: 'القناتان مملوءتان بالتساوي — تضاعف النطاق الترددي. مع وحدتين استخدم A2 + B2 (راجع دليل اللوحة).' }; }
      else if (a && b) { mode = 'FLEX · 128-bit + 64-bit'; msg = { en: 'Uneven channels: part of the memory runs dual-channel, the rest single.', ar: 'قنوات غير متساوية: جزء من الذاكرة يعمل بقناة مزدوجة والباقي بقناة واحدة.' }; }
      else { mode = 'SINGLE CHANNEL · 64-bit'; msg = { en: n === 2 ? 'Two sticks in the same channel — still single channel! Move one to the other colour.' : 'One channel only. Add a matching module to the other channel.', ar: n === 2 ? 'وحدتان في القناة نفسها — ما زالت قناة واحدة! انقل إحداهما إلى اللون الآخر.' : 'قناة واحدة فقط. أضف وحدة مماثلة إلى القناة الأخرى.' }; }
      w.querySelector('[data-o=mode]').textContent = mode; w.querySelector('.w-out').innerHTML = L(msg);
    }
    $$('.dimm-slot', w).forEach(function (s) { s.addEventListener('click', function () { full[s.dataset.s] = !full[s.dataset.s]; s.classList.toggle('full', full[s.dataset.s]); render(); }); });
    render();
  };

  /* ---------- SATA vs IDE vs NVMe ---------- */
  WIDGETS.sata = function (w) {
    var rows = [['IDE / PATA (ATA-133)', 133], ['SATA I', 150], ['SATA II', 300], ['SATA III', 600], ['NVMe PCIe 3.0 x4', 3500], ['NVMe PCIe 4.0 x4', 7000]];
    w.innerHTML = '<h4>' + L({ en: 'Interface speed race (MB/s)', ar: 'سباق سرعات الواجهات (MB/s)' }) + '</h4><div class="bars">' +
      rows.map(function (r) { return '<div class="bar"><span style="font-size:.86em">' + r[0] + '</span><div class="track"><div class="fill" data-to="' + (r[1] / 70) + '"></div></div><span class="val">' + r[1] + '</span></div>'; }).join('') +
      '</div><div class="w-row" style="margin-top:12px"><button class="chip-btn" data-act="race">↻ ' + L({ en: 'Run again', ar: 'أعد التشغيل' }) + '</button></div>' +
      '<p class="w-out">' + L({ en: 'SATA: thin 7-pin cable, one drive per port. IDE: wide 40-pin ribbon (80-wire), two drives per cable (master/slave). The photo on the right shows both.', ar: 'SATA: كابل رفيع بسبعة أطراف، وقرص واحد لكل منفذ. IDE: كابل شريطي عريض بـ 40 طرفًا (80 سلكًا) وقرصان لكل كابل (رئيسي/تابع). تُظهر الصورة المجاورة النوعين.' }) + '</p>';
    w.querySelector('[data-act=race]').addEventListener('click', function () { MB.animateBars(w, true); });
  };

  /* ---------- PCIe lane explorer ---------- */
  WIDGETS.pcie = function (w) {
    var lanes = 16, gen = 4;
    var PHYS = { 1: 25, 2: 39, 4: 39, 8: 56, 16: 89 }; /* physical slot length (mm) */
    w.innerHTML = '<h4>' + L({ en: 'PCIe (Peripheral Component Interconnect Express) lane explorer', ar: 'مستكشف مسارات PCIe (ربط المكوّنات الطرفية السريع)' }) + '</h4>' +
      '<div class="w-row">' + MB.PCIE.map(function (p) { return '<button class="chip-btn' + (p.lanes === 16 ? ' on' : '') + '" data-l="' + p.lanes + '">x' + p.lanes + '</button>'; }).join('') +
      '<span style="margin-inline-start:auto;font-size:.85em;color:var(--muted)">' + L({ en: 'Gen', ar: 'الجيل' }) + '</span>' +
      [3, 4, 5].map(function (g) { return '<button class="chip-btn' + (g === 4 ? ' on' : '') + '" data-g="' + g + '">' + g + '.0</button>'; }).join('') + '</div>' +
      '<div class="pcie-slot"><div class="slot-body"></div><div class="lanes">' + Array.apply(null, Array(16)).map(function (_, i) { return '<i class="lane" style="--i:' + i + '"></i>'; }).join('') + '</div></div>' +
      '<div class="pcie-ruler"><span>0</span><span>25 mm</span><span>50 mm</span><span>89 mm</span></div>' +
      '<div style="margin-top:10px"><span class="readout" data-o="bw"></span> <small style="color:var(--muted)">' + L({ en: 'per direction', ar: 'لكل اتجاه' }) + '</small></div>' +
      '<p class="w-out"></p>';
    function render() {
      var len = PHYS[lanes] / 89 * 100;
      w.querySelector('.slot-body').style.width = len + '%';
      w.querySelector('.lanes').style.right = (100 - len) + '%';
      $$('.lane', w).forEach(function (l, i) { l.style.display = i < Math.max(lanes, lanes === 2 ? 4 : lanes) ? '' : 'none'; l.classList.toggle('on', i < lanes); });
      w.querySelector('[data-o=bw]').textContent = '≈ ' + (lanes * MB.PCIE_GEN[gen]).toFixed(lanes * MB.PCIE_GEN[gen] < 10 ? 1 : 0) + ' GB/s';
      var p = MB.PCIE.filter(function (x) { return x.lanes === lanes; })[0];
      w.querySelector('.w-out').innerHTML = '<b>PCIe x' + lanes + '</b> — ' + L(p.use) + (lanes === 2 ? ' ' + L({ en: '(x2 usually appears electrically inside a longer physical slot.)', ar: '(تظهر x2 عادةً كهربائيًا داخل فتحة فيزيائية أطول.)' }) : '');
    }
    w.addEventListener('click', function (e) {
      var b = e.target.closest('[data-l]'), g = e.target.closest('[data-g]');
      if (b) { lanes = +b.dataset.l; $$('[data-l]', w).forEach(function (x) { x.classList.toggle('on', x === b); }); render(); }
      if (g) { gen = +g.dataset.g; $$('[data-g]', w).forEach(function (x) { x.classList.toggle('on', x === g); }); render(); }
    });
    render();
  };

  /* ---------- I/O ports ---------- */
  WIDGETS.io = function (w) {
    var ports = [
      [{ en: 'USB ports', ar: 'منافذ USB' }, { en: 'keyboard, mouse, storage, phones', ar: 'لوحة المفاتيح والفأرة ووحدات التخزين والهواتف' }],
      [{ en: 'Ethernet port', ar: 'منفذ Ethernet' }, { en: 'RJ-45 wired network (LAN)', ar: 'شبكة سلكية RJ-45 ‏(LAN)' }],
      [{ en: 'Audio jacks', ar: 'مقابس الصوت' }, { en: 'green out · pink mic · blue in', ar: 'أخضر خرج · وردي ميكروفون · أزرق دخل' }],
      [{ en: 'Display ports', ar: 'منافذ العرض' }, { en: 'HDMI · DisplayPort · VGA / DVI', ar: 'HDMI · DisplayPort · VGA / DVI' }],
      [{ en: 'PS/2', ar: 'PS/2' }, { en: 'legacy keyboard / mouse', ar: 'لوحة مفاتيح / فأرة قديمة' }],
      [{ en: 'FireWire / S/PDIF', ar: 'FireWire / S/PDIF' }, { en: 'legacy IEEE 1394 · digital audio out', ar: 'IEEE 1394 القديم · خرج صوت رقمي' }]
    ];
    w.innerHTML = '<h4>' + L({ en: 'The I/O port usually features', ar: 'تتضمن لوحة المنافذ عادةً' }) + '</h4>' +
      '<div class="port-chips">' + ports.map(function (p, i) { return '<span class="reveal" style="--d:' + i + '"><b>' + L(p[0]) + '</b> · ' + L(p[1]) + '</span>'; }).join('') + '</div>' +
      '<p class="w-out">' + L({ en: 'Tip: a board’s HDMI/VGA outputs need a CPU with integrated graphics. With a graphics card, plug the monitor into the card.', ar: 'نصيحة: مخارج HDMI/VGA في اللوحة تحتاج معالجًا برسوميات مدمجة. عند وجود بطاقة رسوميات صِل الشاشة بالبطاقة.' }) + '</p>';
  };

  MB.animateBars = function (root, restart) {
    $$('.fill[data-to]', root).forEach(function (f) {
      if (restart) { f.style.transition = 'none'; f.style.width = '0'; void f.offsetWidth; f.style.transition = ''; }
      requestAnimationFrame(function () { f.style.width = Math.min(100, +f.dataset.to) + '%'; });
    });
  };

  /* =================================================================
     DATA-FLOW DEMO
     ================================================================= */
  MB.initFlow = function () {
    var svg = $('#flowSvg'), N = MB.FLOW_NODES, html = '';
    function ctr(id) { var n = N[id]; return [n.x + n.w / 2, n.y + n.h / 2]; }
    html += '<defs><filter id="flowGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
    MB.FLOW_LINKS.forEach(function (l, i) {
      var a = ctr(l[0]), b = ctr(l[1]), d = l[4] || ('M' + a + 'L' + b);
      html += '<path class="link ' + l[3] + '" id="lk' + i + '" d="' + d + '"/>';
      if (l[2]) html += '<text class="busl" x="' + l[5] + '" y="' + l[6] + '" text-anchor="middle">' + l[2] + '</text>';
    });
    Object.keys(N).forEach(function (id) {
      var n = N[id];
      html += '<g class="node ' + n.kind + (n.kind === 'power' ? ' power' : '') + '" data-n="' + id + '"><rect x="' + n.x + '" y="' + n.y + '" width="' + n.w + '" height="' + n.h + '" rx="12"/>' +
        '<text class="en" x="' + (n.x + n.w / 2) + '" y="' + (n.y + n.h / 2 + 5) + '" text-anchor="middle">' + MB.esc(n.label.en) + '</text>' +
        '<text class="ar" x="' + (n.x + n.w / 2) + '" y="' + (n.y + n.h / 2 + 5) + '" text-anchor="middle">' + MB.esc(n.label.ar) + '</text></g>';
    });
    html += '<g id="packets"></g>';
    svg.innerHTML = html;

    var scen = $('#flowScen'), stepsEl = $('#flowSteps'), cur = MB.FLOW_SCENARIOS[0], si = -1, playing = false, token = 0;
    scen.innerHTML = MB.FLOW_SCENARIOS.map(function (s, i) { return '<button class="chip-btn' + (i ? '' : ' on') + '" role="tab" data-s="' + s.id + '">' + L(s.name) + '</button>'; }).join('');
    function linkFor(a, b) {
      for (var i = 0; i < MB.FLOW_LINKS.length; i++) {
        var l = MB.FLOW_LINKS[i];
        if (l[0] === a && l[1] === b) return { el: $('#lk' + i), rev: false };
        if (l[0] === b && l[1] === a) return { el: $('#lk' + i), rev: true };
      }
    }
    function renderSteps() {
      stepsEl.innerHTML = cur.steps.map(function (s, i) { return '<li data-i="' + i + '" class="' + (i < si ? 'past' : i === si ? 'on' : '') + '">' + L(s.text) + '</li>'; }).join('');
    }
    function clearHot() { $$('.hot', svg).forEach(function (e) { e.classList.remove('hot'); }); $('#packets').innerHTML = ''; }
    function travel(link, kind, myToken, done) {
      var el = link.el, L0 = el.getTotalLength(), t0 = performance.now(), dur = MB.reduced ? 1 : Math.max(450, L0 * 2.2);
      el.classList.add('hot');
      var pk = document.createElementNS(NS, 'circle'); pk.setAttribute('r', kind === 'power' ? 7 : 6); pk.setAttribute('class', 'packet');
      if (kind === 'power') pk.style.fill = '#ffd58a';
      $('#packets').appendChild(pk);
      (function f(now) {
        if (myToken !== token) { pk.remove(); return; }
        var p = Math.min(1, (now - t0) / dur), q = el.getPointAtLength((link.rev ? 1 - p : p) * L0);
        pk.setAttribute('cx', q.x); pk.setAttribute('cy', q.y);
        if (p < 1) requestAnimationFrame(f); else { setTimeout(function () { pk.remove(); }, 200); done(); }
      })(t0);
    }
    function runStep(i, cb) {
      si = i; renderSteps(); clearHot();
      var st = cur.steps[i], myToken = ++token, k = 0;
      var item = stepsEl.children[i]; if (item && item.scrollIntoView) item.scrollIntoView({ block: 'nearest' });
      (function hop() {
        var a = st.path[k], b = st.path[k + 1];
        var g = svg.querySelector('[data-n="' + a + '"]'); g && g.classList.add('hot');
        if (b === undefined) { cb && cb(myToken); return; }
        var lk = linkFor(a, b); if (!lk) { k++; hop(); return; }
        travel(lk, st.kind, myToken, function () { k++; hop(); });
      })();
    }
    function play() {
      if (playing) { playing = false; token++; setPlayLabel(); return; }
      playing = true; setPlayLabel();
      var start = (si >= cur.steps.length - 1) ? 0 : si + 1;
      (function go(i) {
        if (!playing) return;
        if (i >= cur.steps.length) { playing = false; setPlayLabel(); return; }
        runStep(i, function (tk) { setTimeout(function () { if (tk === token) go(i + 1); }, 900); });
      })(start);
    }
    function setPlayLabel() { $('#flowPlay').innerHTML = playing ? L({ en: '❚❚ Pause', ar: '❚❚ إيقاف مؤقت' }) : L({ en: '▶ Play', ar: '▶ تشغيل' }); }
    function select(id) {
      playing = false; token++; setPlayLabel();
      cur = MB.FLOW_SCENARIOS.filter(function (s) { return s.id === id; })[0]; si = -1; clearHot(); renderSteps();
      $$('[data-s]', scen).forEach(function (b) { b.classList.toggle('on', b.dataset.s === id); });
    }
    scen.addEventListener('click', function (e) { var b = e.target.closest('[data-s]'); if (b) select(b.dataset.s); });
    $('#flowPlay').addEventListener('click', play);
    $('#flowStep').addEventListener('click', function () { playing = false; setPlayLabel(); runStep((si + 1) % cur.steps.length); });
    stepsEl.addEventListener('click', function (e) { var li = e.target.closest('li'); if (li) { playing = false; setPlayLabel(); runStep(+li.dataset.i); } });
    renderSteps();
    MB.flowEnter = function () { if (si < 0 && !playing) play(); };
    MB.flowLeave = function () { playing = false; token++; setPlayLabel(); };
  };

  /* =================================================================
     FORM FACTORS + CASES
     ================================================================= */
  MB.initSizes = function () {
    var svg = $('#ffSvg'), S = 1, html = '<defs><filter id="ffGlow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g class="grid">';
    for (var g = 0; g <= 350; g += 50) html += '<line x1="' + (g + 10) + '" y1="10" x2="' + (g + 10) + '" y2="350"/><line x1="10" y1="' + (g + 10) + '" x2="350" y2="' + (g + 10) + '"/>';
    html += '</g>';
    MB.FORM_FACTORS.slice().reverse().forEach(function (f) {
      html += '<rect class="ffr" data-f="' + f.id + '" x="10" y="10" width="' + f.w * S + '" height="' + f.h * S + '" rx="4"/>';
      html += '<text data-f="' + f.id + '" x="' + (10 + f.w * S - 6) + '" y="' + (10 + f.h * S - 7) + '" text-anchor="end">' + f.name + '</text>';
    });
    svg.innerHTML = html;
    var tabs = $('#ffTabs'), card = $('#ffCard');
    tabs.innerHTML = MB.FORM_FACTORS.map(function (f) { return '<button class="chip-btn" data-f="' + f.id + '">' + f.name + '</button>'; }).join('');
    function pick(id) {
      var f = MB.FORM_FACTORS.filter(function (x) { return x.id === id; })[0];
      $$('[data-f]', tabs).forEach(function (b) { b.classList.toggle('on', b.dataset.f === id); });
      $$('[data-f]', svg).forEach(function (r) { r.classList.toggle('on', r.dataset.f === id); });
      var inch = (f.w / 25.4).toFixed(1) + '″ × ' + (f.h / 25.4).toFixed(1) + '″';
      card.innerHTML = '<h3>' + f.name + '</h3><dl>' +
        '<dt>' + L({ en: 'Size', ar: 'المقاس' }) + '</dt><dd dir="ltr" style="text-align:start">' + f.w + ' × ' + f.h + ' mm · ' + inch + '</dd>' +
        '<dt>' + L({ en: 'Board area', ar: 'المساحة' }) + '</dt><dd dir="ltr" style="text-align:start">' + Math.round(f.w * f.h / 100) + ' cm² (' + Math.round(f.w * f.h / (305 * 244) * 100) + '% ATX)</dd>' +
        '<dt>' + L({ en: 'RAM slots', ar: 'فتحات الذاكرة' }) + '</dt><dd>' + L(f.ram) + '</dd>' +
        '<dt>' + L({ en: 'Expansion slots', ar: 'فتحات التوسعة' }) + '</dt><dd>' + L(f.slots) + '</dd>' +
        '<dt>' + L({ en: 'Typical use', ar: 'الاستخدام المعتاد' }) + '</dt><dd>' + L(f.use) + '</dd></dl>';
      MB.ffPick = id;
    }
    tabs.addEventListener('click', function (e) { var b = e.target.closest('[data-f]'); if (b) pick(b.dataset.f); });
    svg.addEventListener('click', function (e) { var r = e.target.closest('[data-f]'); if (r) pick(r.dataset.f); });
    pick('atx');
    var t = '<thead><tr><th>' + L({ en: 'Factors', ar: 'العوامل' }) + '</th>' + MB.FORM_FACTORS.map(function (f) { return '<th>' + f.name + '</th>'; }).join('') + '</tr></thead><tbody>';
    t += '<tr><th>' + L({ en: 'Size', ar: 'المقاس' }) + '</th>' + MB.FORM_FACTORS.map(function (f) { return '<td dir="ltr" style="text-align:start">' + f.w + ' × ' + f.h + ' mm</td>'; }).join('') + '</tr>';
    t += '<tr><th>' + L({ en: 'Max RAM slots', ar: 'أقصى عدد لفتحات الذاكرة' }) + '</th>' + MB.FORM_FACTORS.map(function (f) { return '<td>' + L(f.ram) + '</td>'; }).join('') + '</tr>';
    t += '<tr><th>' + L({ en: 'PCIe / expansion slots', ar: 'فتحات PCIe / التوسعة' }) + '</th>' + MB.FORM_FACTORS.map(function (f) { return '<td>' + L(f.slots) + '</td>'; }).join('') + '</tr>';
    t += '<tr><th>' + L({ en: 'Typical use', ar: 'الاستخدام المعتاد' }) + '</th>' + MB.FORM_FACTORS.map(function (f) { return '<td>' + L(f.use) + '</td>'; }).join('') + '</tr></tbody>';
    $('#ffTable').innerHTML = t;

    /* cases */
    var ctabs = $('#caseBoardTabs'), row = $('#caseRow'), H = { sff: 70, mini: 100, mid: 130, full: 165 };
    ctabs.innerHTML = MB.FORM_FACTORS.map(function (f) { return '<button class="chip-btn" data-b="' + f.id + '">' + f.name + '</button>'; }).join('');
    row.innerHTML = MB.CASES.map(function (c) {
      return '<div class="case-card" data-c="' + c.id + '"><div class="tower" style="width:' + (H[c.id] * .5) + 'px;height:' + H[c.id] + 'px"></div><b>' + L(c.name) + '</b><small>' + c.boards.map(function (b) { return MB.FORM_FACTORS.filter(function (f) { return f.id === b; })[0].name; }).join(' · ') + '</small></div>';
    }).join('');
    var rowsDef = [
      [{ en: 'Mobo size', ar: 'حجم اللوحة' }, function (c) { return c.boards.map(function (b) { return MB.FORM_FACTORS.filter(function (f) { return f.id === b; })[0].name; }).join('<br>'); }],
      [{ en: 'Graphics cards', ar: 'بطاقات الرسوميات' }, 'gpu'], [{ en: 'Case fans*', ar: 'مراوح الصندوق*' }, 'fans'], [{ en: 'Expansion slots', ar: 'فتحات التوسعة' }, 'slots'],
      [{ en: '2.5″ drive bays', ar: 'حاضنات أقراص 2.5″' }, 'b25'], [{ en: '3.5″ drive bays', ar: 'حاضنات أقراص 3.5″' }, 'b35'], [{ en: '5.25″ drive bays', ar: 'حاضنات أقراص 5.25″' }, 'b525']
    ];
    function caseTable(sel) {
      var h = '<thead><tr><th></th>' + MB.CASES.map(function (c) { return '<th data-c="' + c.id + '">' + L(c.name) + '</th>'; }).join('') + '</tr></thead><tbody>';
      rowsDef.forEach(function (r) {
        h += '<tr><th>' + L(r[0]) + '</th>' + MB.CASES.map(function (c) {
          var fit = sel && c.boards.indexOf(sel) > -1;
          return '<td class="' + (sel ? (fit ? 'hl' : 'no') : '') + '" dir="ltr" style="text-align:start">' + (typeof r[1] === 'function' ? r[1](c) : c[r[1]]) + '</td>';
        }).join('') + '</tr>';
      });
      $('#caseTable').innerHTML = h + '</tbody>';
    }
    function pickBoard(id) {
      $$('[data-b]', ctabs).forEach(function (b) { b.classList.toggle('on', b.dataset.b === id); });
      $$('.case-card', row).forEach(function (cd) {
        var c = MB.CASES.filter(function (x) { return x.id === cd.dataset.c; })[0], fit = c.boards.indexOf(id) > -1;
        cd.classList.toggle('fit', fit); cd.classList.toggle('nofit', !fit);
      });
      caseTable(id);
    }
    ctabs.addEventListener('click', function (e) { var b = e.target.closest('[data-b]'); if (b) pickBoard(b.dataset.b); });
    caseTable(null);
  };
})();
