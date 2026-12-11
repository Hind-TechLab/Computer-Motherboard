/* Hind-TechLab · activities: boot-order, matching, identification challenge, quiz, summary */
'use strict';

(function () {
  var MB = window.MB, L = MB.L, $ = MB.$, $$ = MB.$$;
  MB.scores = { order: null, match: null, find: null, quiz: null };

  /* shared pointer-drag helper: ghost follows the pointer, callback on drop */
  function dragGhost(src, html, onMove, onDrop) {
    var g = null, sx, sy, moved = false;
    src.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      sx = e.clientX; sy = e.clientY; moved = false;
      function mv(ev) {
        if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 8) return;
        if (!moved) { moved = true; g = document.createElement('div'); g.className = 'drag-ghost'; g.innerHTML = html(); document.body.appendChild(g); }
        g.style.left = (ev.clientX + 10) + 'px'; g.style.top = (ev.clientY + 10) + 'px';
        onMove && onMove(ev);
      }
      function up(ev) {
        window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up);
        if (moved) { g.remove(); src._dragged = true; setTimeout(function () { src._dragged = false; }, 50); onDrop(ev); }
      }
      window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
    });
  }

  /* =================================================================
     BOOT ORDER — drag (or arrow buttons) to sort
     ================================================================= */
  MB.initOrder = function () {
    var list = $('#orderList'), msg = $('#orderMsg'), order, tries = 0;
    function build() {
      do { order = MB.shuffle(MB.BOOT_ORDER.map(function (_, i) { return i; })); } while (order.every(function (v, i) { return v === i; }));
      tries = 0; msg.textContent = ''; render();
    }
    function render() {
      list.innerHTML = order.map(function (k, pos) {
        return '<li class="order-item" data-k="' + k + '"><span class="txt">' + L(MB.BOOT_ORDER[k]) + '</span><span class="mv">' +
          '<button data-mv="-1" aria-label="Move up"' + (pos ? '' : ' disabled') + '>▲</button><button data-mv="1" aria-label="Move down"' + (pos < order.length - 1 ? '' : ' disabled') + '>▼</button></span></li>';
      }).join('');
      $$('.order-item', list).forEach(function (li, pos) {
        $$('[data-mv]', li).forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); move(pos, pos + +b.dataset.mv); }); });
        pointerSort(li);
      });
    }
    function move(a, z) { if (z < 0 || z >= order.length) return; var v = order.splice(a, 1)[0]; order.splice(z, 0, v); render(); var b = $$('.order-item', list)[z]; b && b.querySelector('button:not([disabled])') && b.querySelector('button:not([disabled])').focus({ preventScroll: true }); }
    function pointerSort(li) {
      li.addEventListener('pointerdown', function (e) {
        if (e.target.closest('button')) return;
        var items = $$('.order-item', list), from = items.indexOf(li), startY = e.clientY, scale = li.getBoundingClientRect().height / li.offsetHeight || 1;
        li.classList.add('dragging'); li.setPointerCapture(e.pointerId);
        function mv(ev) {
          var dy = (ev.clientY - startY) / scale; li.style.transform = 'translateY(' + dy + 'px)';
        }
        function up(ev) {
          li.removeEventListener('pointermove', mv); li.removeEventListener('pointerup', up); li.removeEventListener('pointercancel', up);
          li.classList.remove('dragging'); li.style.transform = '';
          var y = ev.clientY, to = from;
          items.forEach(function (it, i) { var r = it.getBoundingClientRect(); if (y > r.top + r.height / 2) to = i >= from ? i : i + 1; });
          if (y < items[0].getBoundingClientRect().top) to = 0;
          to = Math.max(0, Math.min(order.length - 1, to));
          if (to !== from) move(from, to);
        }
        li.addEventListener('pointermove', mv); li.addEventListener('pointerup', up); li.addEventListener('pointercancel', up);
      });
    }
    $('#orderCheck').addEventListener('click', function () {
      tries++;
      var right = 0;
      $$('.order-item', list).forEach(function (li, pos) { var ok = +li.dataset.k === pos; li.classList.toggle('ok', ok); li.classList.toggle('bad', !ok); if (ok) right++; });
      if (right === order.length) {
        msg.innerHTML = '<span style="color:var(--good)">' + L({ en: '✓ Perfect — the computer boots! (attempts: ', ar: '✓ ممتاز — أقلع الحاسوب! (المحاولات: ' }) + tries + ')</span>';
        MB.scores.order = { s: order.length, t: order.length, tries: tries }; MB.updateFinal();
      } else msg.innerHTML = '<span style="color:var(--warn)">' + right + ' / ' + order.length + L({ en: ' in the right place — keep going.', ar: ' في المكان الصحيح — تابع.' }) + '</span>';
    });
    $('#orderShuffle').addEventListener('click', build);
    build();
  };

  /* =================================================================
     MATCHING — drag & drop + tap-to-pair
     ================================================================= */
  MB.initMatch = function () {
    var termsEl = $('#matchTerms'), defsEl = $('#matchDefs'), picked = null, score = 0, tries = 0;
    $('#matchTotal').textContent = MB.MATCH.length;
    function build() {
      score = 0; tries = 0; picked = null; $('#matchScore').textContent = 0;
      var idx = MB.MATCH.map(function (_, i) { return i; });
      termsEl.innerHTML = MB.shuffle(idx).map(function (i) { return '<button class="term" data-k="' + i + '">' + L(MB.MATCH[i].term) + '</button>'; }).join('');
      defsEl.innerHTML = MB.shuffle(idx).map(function (i) { return '<div class="def" data-k="' + i + '" role="button" tabindex="0"><span>' + L(MB.MATCH[i].def) + '</span></div>'; }).join('');
      $$('.term', termsEl).forEach(function (t) {
        t.addEventListener('click', function () { if (t._dragged) return; picked = picked === t ? null : t; $$('.term', termsEl).forEach(function (x) { x.classList.toggle('sel', x === picked); }); });
        dragGhost(t, function () { return t.innerHTML; }, function (ev) {
          var o = document.elementFromPoint(ev.clientX, ev.clientY), d = o && o.closest('.def');
          $$('.def', defsEl).forEach(function (x) { x.classList.toggle('hover', x === d); });
        }, function (ev) {
          $$('.def', defsEl).forEach(function (x) { x.classList.remove('hover'); });
          var o = document.elementFromPoint(ev.clientX, ev.clientY), d = o && o.closest('.def');
          if (d) attempt(t, d);
        });
      });
      $$('.def', defsEl).forEach(function (d) {
        function act() { if (picked) attempt(picked, d); else MB.toast({ en: 'First choose a part on the left', ar: 'اختر قطعة أولًا' }); }
        d.addEventListener('click', act);
        d.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
      });
    }
    function attempt(t, d) {
      if (d.classList.contains('ok') || t.classList.contains('used')) return;
      tries++;
      if (t.dataset.k === d.dataset.k) {
        d.classList.add('ok'); d.insertAdjacentHTML('beforeend', '<span class="got">✓ ' + L(MB.MATCH[+t.dataset.k].term) + '</span>');
        t.classList.add('used'); t.classList.remove('sel'); score++; $('#matchScore').textContent = score;
        if (score === MB.MATCH.length) {
          var acc = Math.round(score / tries * 100);
          MB.scores.match = { s: score, t: score, acc: acc }; MB.updateFinal();
          MB.toast({ en: 'All matched! Accuracy ' + acc + ' %', ar: 'اكتملت المطابقة! الدقة ' + acc + ' %' });
        }
      } else { d.classList.remove('bad'); void d.offsetWidth; d.classList.add('bad'); t.classList.remove('sel'); }
      picked = null;
    }
    $('#matchReset').addEventListener('click', build);
    build();
  };

  /* =================================================================
     IDENTIFICATION CHALLENGE on the SVG board
     ================================================================= */
  MB.initFind = function () {
    var ROUNDS = 10, TIME = 15000;
    var board = MB.mountBoard($('#findBoard'), { interactive: true, tags: true, label: 'Motherboard — find the requested component', onPick: onPick });
    board.svg.classList.add('pick');
    var order = [], r = -1, score = 0, t0 = 0, timer, live = false, raf;
    var msg = $('#findMsg'), target = $('#findTarget'), bar = $('#findTimer');
    function idle(title) { target.innerHTML = '<span class="lbl">' + L({ en: 'Ready?', ar: 'مستعد؟' }) + '</span><span class="nm">' + L(title || { en: 'Find the parts', ar: 'حدّد القطع' }) + '</span>'; }
    idle();
    function start() {
      order = MB.shuffle(MB.FIND_POOL).slice(0, ROUNDS); r = -1; score = 0;
      $('#findScore').textContent = 0; $('#findStart').hidden = true; next();
    }
    function next() {
      board.clear(); r++;
      if (r >= ROUNDS) return finish();
      $('#findRound').textContent = r + 1;
      target.innerHTML = '<span class="lbl">' + L({ en: 'Find', ar: 'حدّد' }) + ' · ' + (r + 1) + '/' + ROUNDS + '</span><span class="nm">' + L(MB.part(order[r]).name) + '</span>';
      msg.textContent = ''; msg.className = 'find-msg';
      live = true; t0 = performance.now(); tick();
      clearTimeout(timer); timer = setTimeout(function () { resolve(false, true); }, TIME);
    }
    function tick() {
      cancelAnimationFrame(raf);
      (function f(now) { if (!live) return; bar.style.transform = 'scaleX(' + Math.max(0, 1 - (now - t0) / TIME) + ')'; raf = requestAnimationFrame(f); })(performance.now());
    }
    function onPick(id, ev) {
      if (!live) return;
      if (id === order[r]) return resolve(true);
      if (ev && ev.clientX) board.cross(ev);
      if (id) { board.mark(id, 'miss'); setTimeout(function () { $$('.part.miss', board.svg).forEach(function (g) { g.classList.remove('miss'); }); }, 700); }
      msg.innerHTML = id ? L({ en: 'That is: ', ar: 'هذا: ' }) + L(MB.part(id).name) + L({ en: ' — try again!', ar: ' — حاول مجددًا!' }) : L({ en: 'Nothing there — try again!', ar: 'لا شيء هنا — حاول مجددًا!' });
      msg.className = 'find-msg bad';
      t0 -= 1500;
    }
    function resolve(ok, timeout) {
      live = false; clearTimeout(timer); cancelAnimationFrame(raf);
      var id = order[r];
      if (ok) {
        var pts = Math.max(20, Math.round(100 - (performance.now() - t0) / TIME * 80));
        score += pts; $('#findScore').textContent = score; board.mark(id, 'good');
        msg.innerHTML = '✓ +' + pts + ' — ' + L(MB.part(id).info); msg.className = 'find-msg good';
      } else {
        board.select([id]);
        msg.innerHTML = (timeout ? L({ en: 'Time’s up! ', ar: 'انتهى الوقت! ' }) : '') + L({ en: 'Here it is.', ar: 'إنها هنا.' }); msg.className = 'find-msg bad';
      }
      timer = setTimeout(next, ok ? 1600 : 2200);
    }
    function finish() {
      live = false; bar.style.transform = 'scaleX(0)';
      var best = Math.max(score, MB.store.get('findBest', 0)); MB.store.set('findBest', best);
      MB.scores.find = { s: score, t: ROUNDS * 100 };
      target.innerHTML = '<span class="lbl">' + L({ en: 'Challenge complete', ar: 'اكتمل التحدي' }) + '</span><span class="nm" style="direction:ltr">' + score + ' / ' + ROUNDS * 100 + '</span>';
      msg.innerHTML = L({ en: 'Best score on this device: ', ar: 'أفضل نتيجة على هذا الجهاز: ' }) + best; msg.className = 'find-msg good';
      var b = $('#findStart'); b.hidden = false; b.innerHTML = L({ en: '↻ Play again', ar: '↻ العب مجددًا' });
      MB.updateFinal();
    }
    $('#findStart').addEventListener('click', start);
    MB.findLeave = function () {
      if (!live && !(r >= 0 && r < ROUNDS)) return;
      live = false; clearTimeout(timer); cancelAnimationFrame(raf); board.clear(); r = -1;
      var b = $('#findStart'); b.hidden = false; b.innerHTML = L({ en: '▶ Restart challenge', ar: '▶ أعد بدء التحدي' });
      idle({ en: 'Paused', ar: 'متوقف' }); msg.textContent = '';
    };
  };

  /* =================================================================
     QUIZ — 10 random questions from the bank, shuffled options
     ================================================================= */
  MB.initQuiz = function () {
    var root = $('#quiz'), qs, i, score, answers;
    function start() { qs = MB.shuffle(MB.QUIZ).slice(0, 10); i = 0; score = 0; answers = []; render(); }
    function meter() { return '<div class="q-meter">' + qs.map(function (_, n) { var a = answers[n]; return '<i class="' + (a ? (a.ok ? 'ok' : 'bad') : n === i ? 'cur' : '') + '"></i>'; }).join('') + '</div>'; }
    function render() {
      var q = qs[i], opts = MB.shuffle(q.o.map(function (o, k) { return { o: o, k: k }; }));
      root.innerHTML = '<div class="q-side"><p class="eyebrow">09 · ' + L({ en: 'Knowledge quiz', ar: 'اختبار المعرفة' }) + '</p>' + meter() +
        '<span class="q-num">' + L({ en: 'Question ', ar: 'السؤال ' }) + (i + 1) + ' / ' + qs.length + ' · ' + L({ en: 'Score ', ar: 'النتيجة ' }) + score + '</span>' +
        '<h2 class="q-text">' + L(q.q) + '</h2><div class="q-feedback"></div><div class="q-next"></div></div>' +
        '<div class="q-opts">' + opts.map(function (x, n) { return '<button class="q-opt" data-k="' + x.k + '"><b>' + (n + 1) + '</b><span>' + L(x.o) + '</span></button>'; }).join('') + '</div>';
      $$('.q-opt', root).forEach(function (b) { b.addEventListener('click', function () { answer(+b.dataset.k, b); }); });
    }
    function answer(k, btn) {
      var q = qs[i], ok = k === q.a;
      if (answers[i]) return;
      $$('.q-opt', root).forEach(function (b) { b.disabled = true; if (+b.dataset.k === q.a) b.classList.add('ok'); });
      if (!ok) btn.classList.add('bad'); else score++;
      answers[i] = { q: q, ok: ok };
      var fb = $('.q-feedback', root);
      fb.className = 'q-feedback show ' + (ok ? 'good' : 'bad');
      fb.innerHTML = '<strong>' + (ok ? L({ en: '✓ Correct!', ar: '✓ إجابة صحيحة!' }) : L({ en: '✗ Not quite.', ar: '✗ ليست صحيحة.' })) + '</strong>' + L(q.x);
      $('.q-meter', root).outerHTML = meter();
      $('.q-num', root).innerHTML = L({ en: 'Question ', ar: 'السؤال ' }) + (i + 1) + ' / ' + qs.length + ' · ' + L({ en: 'Score ', ar: 'النتيجة ' }) + score;
      var last = i === qs.length - 1;
      $('.q-next', root).innerHTML = '<button class="btn btn-primary">' + (last ? L({ en: 'See results', ar: 'اعرض النتيجة' }) : L({ en: 'Next question', ar: 'السؤال التالي' })) + ' <svg viewBox="0 0 24 24" class="dir-arrow"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>';
      var nb = $('.q-next button', root); nb.focus({ preventScroll: true });
      nb.addEventListener('click', function () { i++; if (i < qs.length) render(); else result(); });
    }
    function result() {
      var pct = Math.round(score / qs.length * 100), C = 2 * Math.PI * 80;
      var best = Math.max(pct, MB.store.get('quizBest', 0)); MB.store.set('quizBest', best);
      MB.scores.quiz = { s: score, t: qs.length, pct: pct };
      var grade = pct >= 90 ? { en: 'Outstanding — motherboard expert!', ar: 'ممتاز — خبير في اللوحات الأم!' } : pct >= 70 ? { en: 'Great work — solid understanding.', ar: 'عمل رائع — فهم جيد.' } : pct >= 50 ? { en: 'Good start — review the topics marked in red.', ar: 'بداية جيدة — راجع المواضيع المعلّمة بالأحمر.' } : { en: 'Keep exploring — revisit the topic slides and try again.', ar: 'تابع الاستكشاف — راجع شرائح المواضيع وحاول مجددًا.' };
      root.innerHTML = '<div class="q-result"><svg class="q-ring" viewBox="0 0 190 190"><circle class="bgc" cx="95" cy="95" r="80"/><circle class="fg" cx="95" cy="95" r="80" stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '" transform="rotate(-90 95 95)"/><text x="95" y="106" text-anchor="middle">' + pct + '%</text></svg>' +
        '<div><p class="eyebrow">' + L({ en: 'Quiz complete', ar: 'اكتمل الاختبار' }) + '</p><h2 class="h2" style="font-size:1.4em"><span style="direction:ltr;display:inline-block">' + score + ' / ' + qs.length + '</span> · ' + L(grade) + '</h2>' +
        '<p class="hint">' + L({ en: 'Best on this device: ', ar: 'الأفضل على هذا الجهاز: ' }) + best + '%</p>' +
        '<ul class="q-review">' + answers.map(function (a, n) { return '<li class="' + (a.ok ? '' : 'bad') + '">' + (a.ok ? '✓ ' : '✗ ') + L(a.q.q) + (a.ok ? '' : ' → <b style="color:var(--good)">' + L(a.q.o[a.q.a]) + '</b>') + '</li>'; }).join('') + '</ul>' +
        '<div class="cta"><button class="btn btn-primary" data-act="retry">↻ ' + L({ en: 'Retake quiz', ar: 'أعد الاختبار' }) + '</button><button class="btn btn-ghost" data-go="next">' + L({ en: 'Finish', ar: 'إنهاء' }) + '</button></div></div></div>';
      requestAnimationFrame(function () { requestAnimationFrame(function () { $('.q-ring .fg', root).style.strokeDashoffset = C * (1 - pct / 100); }); });
      $('[data-act=retry]', root).addEventListener('click', start);
      MB.updateFinal();
    }
    MB.quizKey = function (n) { var b = $$('.q-opt', root)[n - 1]; if (b && !b.disabled) b.click(); };
    start();
  };

  /* =================================================================
     SUMMARY & REFERENCES
     ================================================================= */
  MB.initFinale = function () {
    var R = [
      { t: { en: 'Power', ar: 'الطاقة' }, d: { en: 'ATX 24-pin feeds the board; EPS 12V feeds the VRM, which makes Vcore.', ar: 'موصل 24 يغذّي اللوحة، وEPS 12V يغذّي VRM الذي ينتج جهد النواة.' } },
      { t: { en: 'Processing', ar: 'المعالجة' }, d: { en: 'The socket must match the CPU; RAM sits next to it in two channels.', ar: 'يجب أن يطابق المقبس المعالج، والذاكرة بجواره في قناتين.' } },
      { t: { en: 'Expansion', ar: 'التوسعة' }, d: { en: 'PCIe lanes carry GPUs and NVMe SSDs; more lanes and newer generations = more bandwidth.', ar: 'تنقل مسارات PCIe بطاقات الرسوميات وأقراص NVMe؛ مسارات أكثر وأجيال أحدث = نطاق أكبر.' } },
      { t: { en: 'Hub & firmware', ar: 'المحور والبرنامج الثابت' }, d: { en: 'The PCH links slower I/O to the CPU; UEFI in SPI flash runs POST and starts the OS.', ar: 'تربط PCH الإدخال والإخراج الأبطأ بالمعالج، وUEFI في ذاكرة SPI ينفّذ POST ويشغّل النظام.' } }
    ];
    $('#recap').innerHTML = R.map(function (r) { return '<div><b>' + L(r.t) + '</b>' + L(r.d) + '</div>'; }).join('');
    $('#refs').innerHTML = MB.REFS.map(function (r) { return '<div class="ref"><div class="org">' + MB.esc(r.org) + '</div><div class="doc">' + MB.esc(r.doc) + '</div><div class="use">' + L(r.use) + '</div></div>'; }).join('');
    MB.updateFinal = function () {
      var s = MB.scores, h = '';
      function card(v, lab) { return '<div><b>' + v + '</b><span>' + L(lab) + '</span></div>'; }
      if (s.order) h += card('✓ ' + s.order.tries, { en: 'Boot order · attempts', ar: 'ترتيب الإقلاع · المحاولات' });
      if (s.match) h += card(s.match.acc + '%', { en: 'Matching accuracy', ar: 'دقة المطابقة' });
      if (s.find) h += card(s.find.s, { en: 'Identification score', ar: 'نتيجة التعرّف' });
      if (s.quiz) h += card(s.quiz.pct + '%', { en: 'Quiz', ar: 'الاختبار' });
      $('#finalScores').innerHTML = h || '<p class="hint">' + L({ en: 'Complete the activities to see your scores here.', ar: 'أكمل الأنشطة لترى نتائجك هنا.' }) + '</p>';
    };
    MB.updateFinal();
  };
})();
