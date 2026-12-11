/* Hind-TechLab · shared helpers + visual effects (circuit background, boot screen) */
'use strict';

(function () {
  var MB = window.MB;

  /* ---------------- helpers ---------------- */
  MB.reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  MB.lang = function () { return document.documentElement.lang === 'ar' ? 'ar' : 'en'; };
  MB.esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  /* bilingual markup: both languages rendered, CSS shows the active one */
  MB.L = function (o, tag) {
    tag = tag || 'span';
    if (o == null) return '';
    if (typeof o === 'string') return MB.esc(o);
    return '<' + tag + ' class="en">' + (o.en || '') + '</' + tag + '><' + tag + ' class="ar">' + MB.bidi(o.ar || o.en || '') + '</' + tag + '>';
  };
  /* isolate Latin/number runs inside Arabic text so punctuation & parentheses stay in order */
  var LATIN = /[+\u2212\u2013]?[A-Za-z0-9](?:[A-Za-z0-9.\/+\u2212\-\u2013\u00d7#_%]| (?=[+\u2212]?[A-Za-z0-9])| [\u2013\u2212\u00d7\u2192=\u00f7\u2248/] (?=[+\u2212]?[A-Za-z0-9]))*/g;
  MB.bidi = function (html) {
    if (!/[\u0600-\u06FF]/.test(html)) return html;
    return String(html).split(/(<[^>]+>)/).map(function (part) {
      return part.charAt(0) === '<' ? part : part.replace(/\u200e/g, '').replace(LATIN, function (m) {
        var tail = (m.match(/[.]+$/) || [''])[0];
        return '<bdi>' + m.slice(0, m.length - tail.length) + '</bdi>' + tail;
      });
    }).join('');
  };
  MB.T = function (o) { return typeof o === 'string' ? o : (o[MB.lang()] || o.en); };
  MB.$ = function (s, r) { return (r || document).querySelector(s); };
  MB.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  MB.shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  MB.toast = function (o) {
    var t = MB.$('#toast'); t.innerHTML = MB.L(o); t.classList.add('show');
    clearTimeout(MB._tt); MB._tt = setTimeout(function () { t.classList.remove('show'); }, 2200);
  };
  MB.store = {
    get: function (k, d) { try { var v = localStorage.getItem('htl-mb-' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('htl-mb-' + k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  };

  /* ---------------- PCB trace generator ---------------- */
  function makeTraces(w, h, step, count, rnd) {
    var traces = [];
    var dirs = [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
    for (var n = 0; n < count; n++) {
      var x = Math.round(rnd() * w / step) * step, y = Math.round(rnd() * h / step) * step;
      var d = Math.floor(rnd() * 4);
      var pts = [[x, y]], len = 4 + Math.floor(rnd() * 9);
      for (var i = 0; i < len; i++) {
        var seg = (1 + Math.floor(rnd() * 4)) * step;
        var dd = dirs[d];
        var k = (d >= 4) ? 0.7071 : 1;
        x += dd[0] * seg * k; y += dd[1] * seg * k;
        pts.push([x, y]);
        /* PCB style: alternate orthogonal ↔ 45° */
        if (d < 4) { d = rnd() < .5 ? d : (4 + Math.floor(rnd() * 4)); }
        else { d = Math.floor(rnd() * 4); }
      }
      var L = 0, segs = [];
      for (var j = 1; j < pts.length; j++) { var l = Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]); segs.push(l); L += l; }
      traces.push({ pts: pts, segs: segs, len: L });
    }
    return traces;
  }
  function pointAt(t, dist) {
    var s = 0;
    for (var i = 0; i < t.segs.length; i++) {
      if (s + t.segs[i] >= dist) {
        var f = (dist - s) / t.segs[i], a = t.pts[i], b = t.pts[i + 1];
        return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
      }
      s += t.segs[i];
    }
    return t.pts[t.pts.length - 1];
  }
  function seeded(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

  /* ---------------- ambient background ---------------- */
  MB.initBackground = function () {
    var c = MB.$('#bg'); if (!c) return;
    var ctx = c.getContext('2d'), dpr = Math.min(window.devicePixelRatio || 1, 2);
    var traces = [], pulses = [], layer = document.createElement('canvas'), W, H, raf;
    function build() {
      W = c.clientWidth; H = c.clientHeight;
      c.width = W * dpr; c.height = H * dpr; layer.width = c.width; layer.height = c.height;
      var count = Math.round(W * H / 22000);
      traces = makeTraces(W, H, 28, count, seeded(7));
      var lc = layer.getContext('2d'); lc.setTransform(dpr, 0, 0, dpr, 0, 0); lc.clearRect(0, 0, W, H);
      lc.lineWidth = 1.2; lc.lineCap = 'round'; lc.lineJoin = 'round';
      traces.forEach(function (t) {
        lc.strokeStyle = 'rgba(60,140,255,0.16)';
        lc.beginPath(); lc.moveTo(t.pts[0][0], t.pts[0][1]);
        t.pts.slice(1).forEach(function (p) { lc.lineTo(p[0], p[1]); }); lc.stroke();
        [t.pts[0], t.pts[t.pts.length - 1]].forEach(function (p) {
          lc.fillStyle = 'rgba(25,227,255,0.22)'; lc.beginPath(); lc.arc(p[0], p[1], 2.6, 0, 7); lc.fill();
          lc.strokeStyle = 'rgba(25,227,255,0.18)'; lc.beginPath(); lc.arc(p[0], p[1], 5, 0, 7); lc.stroke();
        });
      });
      pulses = [];
      for (var i = 0; i < Math.min(40, traces.length); i++) pulses.push(newPulse());
    }
    function newPulse() { var t = traces[Math.floor(Math.random() * traces.length)]; return { t: t, d: 0, v: 40 + Math.random() * 90 }; }
    var last = performance.now();
    function frame(now) {
      var dt = Math.min(.05, (now - last) / 1000); last = now;
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, c.width, c.height); ctx.drawImage(layer, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'lighter';
      pulses.forEach(function (p, i) {
        p.d += p.v * dt;
        if (p.d > p.t.len) { pulses[i] = newPulse(); return; }
        for (var k = 0; k < 6; k++) {
          var q = pointAt(p.t, Math.max(0, p.d - k * 5));
          ctx.fillStyle = 'rgba(25,227,255,' + (0.55 - k * 0.09) + ')';
          ctx.beginPath(); ctx.arc(q[0], q[1], 2.2 - k * .25, 0, 7); ctx.fill();
        }
      });
      ctx.globalCompositeOperation = 'source-over';
      raf = requestAnimationFrame(frame);
    }
    build();
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(build, 200); });
    if (MB.reduced) { ctx.drawImage(layer, 0, 0); return; }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) cancelAnimationFrame(raf); else { last = performance.now(); raf = requestAnimationFrame(frame); }
    });
    raf = requestAnimationFrame(frame);
  };

  /* ---------------- boot / opening sequence ---------------- */
  MB.initBoot = function (onDone) {
    var boot = MB.$('#boot'), c = MB.$('#bootTraces'), ctx = c.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2), W, H, traces = [], t0 = performance.now(), raf, done = false;
    function build() {
      W = c.clientWidth; H = c.clientHeight; c.width = W * dpr; c.height = H * dpr;
      traces = [];
      var cx = W / 2, cy = H * .36, n = 26, rnd = seeded(3);
      for (var i = 0; i < n; i++) {
        var side = i % 4, x, y;
        if (side === 0) { x = rnd() * W; y = -10; } else if (side === 1) { x = W + 10; y = rnd() * H; }
        else if (side === 2) { x = rnd() * W; y = H + 10; } else { x = -10; y = rnd() * H; }
        var ex = cx + (rnd() - .5) * 150, ey = cy + (rnd() - .5) * 150;
        /* manhattan + 45° approach */
        var mx = (side % 2 === 0) ? x : ex - Math.sign(ex - x) * Math.abs(ey - y) * .5;
        var my = (side % 2 === 0) ? ey - Math.sign(ey - y) * Math.abs(ex - x) * .5 : y;
        var pts = [[x, y], [mx, my], [ex, ey]];
        var segs = [], L = 0;
        for (var j = 1; j < pts.length; j++) { var l = Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]); segs.push(l); L += l; }
        traces.push({ pts: pts, segs: segs, len: L, delay: rnd() * .8 });
      }
    }
    function frame(now) {
      var t = (now - t0) / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 1.6; ctx.lineCap = 'round';
      traces.forEach(function (tr) {
        var p = Math.max(0, Math.min(1, (t - tr.delay) / 1.6));
        var dist = tr.len * (1 - Math.pow(1 - p, 3));
        ctx.strokeStyle = 'rgba(40,130,255,0.45)';
        ctx.beginPath(); ctx.moveTo(tr.pts[0][0], tr.pts[0][1]);
        var s = 0;
        for (var i = 0; i < tr.segs.length; i++) {
          if (s + tr.segs[i] <= dist) { ctx.lineTo(tr.pts[i + 1][0], tr.pts[i + 1][1]); s += tr.segs[i]; }
          else { var q = pointAt(tr, dist); ctx.lineTo(q[0], q[1]); break; }
        }
        ctx.stroke();
        var head = pointAt(tr, dist);
        ctx.fillStyle = 'rgba(25,227,255,.9)'; ctx.beginPath(); ctx.arc(head[0], head[1], p < 1 ? 3 : 2, 0, 7); ctx.fill();
        if (p >= 1) {
          var pd = ((t * 160 + tr.delay * 300) % tr.len);
          var pp = pointAt(tr, pd);
          ctx.fillStyle = 'rgba(180,245,255,.9)'; ctx.beginPath(); ctx.arc(pp[0], pp[1], 2.4, 0, 7); ctx.fill();
        }
      });
      if (!done) raf = requestAnimationFrame(frame);
    }
    build(); window.addEventListener('resize', build);
    raf = requestAnimationFrame(frame);

    var lines = [
      'HT-UEFI · Hind-TechLab Education Platform',
      'PSU ......... PWR_OK received                [ OK ]',
      'VRM ......... Vcore stable                   [ OK ]',
      'DRAM ........ dual channel trained           [ OK ]',
      'PCIe ........ x16 GPU · x4 NVMe linked       [ OK ]',
      'SATA ........ 6 Gb/s links ready             [ OK ]',
      'Boot device . MOTHERBOARD.LESSON'
    ];
    var log = MB.$('#bootLog'), bar = MB.$('#bootBar'), btn = MB.$('#bootStart'), i = 0;
    function next() {
      if (i >= lines.length) { btn.disabled = false; btn.focus({ preventScroll: true }); return; }
      var l = MB.esc(lines[i]).replace('[ OK ]', '<span class="ok">[ OK ]</span>');
      log.innerHTML += (i ? '\n' : '') + l;
      i++; bar.style.width = (i / lines.length * 100) + '%';
      setTimeout(next, MB.reduced ? 30 : 260 + Math.random() * 160);
    }
    setTimeout(next, MB.reduced ? 0 : 1400);

    function finish() {
      if (done) return; done = true;
      boot.classList.add('gone');
      try { sessionStorage.setItem('htl-booted', '1'); } catch (e) { /* ignore */ }
      setTimeout(function () { cancelAnimationFrame(raf); boot.remove(); }, 950);
      onDone && onDone();
    }
    btn.addEventListener('click', finish);
    MB.$('#bootSkip').addEventListener('click', finish);
    boot.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !btn.disabled) { e.preventDefault(); finish(); } });
    MB.bootFinish = finish;
    MB.bootActive = function () { return !done; };
    var skip = false; try { skip = sessionStorage.getItem('htl-booted') === '1'; } catch (e) { /* ignore */ }
    if (skip) { boot.style.transition = 'none'; finish(); }
  };
})();
