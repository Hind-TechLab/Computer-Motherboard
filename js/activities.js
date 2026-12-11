/* Hind-TechLab · matching activity, identification challenge, quiz, recap */
'use strict';

(function () {
  var MB = window.MB, L = MB.L, $ = MB.$, $$ = MB.$$;
  MB.scores = { match: null, find: null, quiz: null };

  /* =================================================================
     MATCHING — drag & drop (pointer events) + tap-to-pair fallback
     ================================================================= */
  MB.initMatch = function () {
    var termsEl = $('#matchTerms'), defsEl = $('#matchDefs'), picked = null, score = 0, done = 0, tries = 0;
    $('#matchTotal').textContent = MB.MATCH.length;
    function build() {
      score = 0; done = 0; tries = 0; picked = null; $('#matchScore').textContent = 0;
      var idx = MB.MATCH.map(function (_, i) { return i; });
      termsEl.innerHTML = MB.shuffle(idx).map(function (i) { return '<button class="m-term" data-k="' + i + '">' + L(MB.MATCH[i].term) + '</button>'; }).join('');
      defsEl.innerHTML = MB.shuffle(idx).map(function (i) { return '<div class="m-def" data-k="' + i + '" role="button" tabindex="0"><span>' + L(MB.MATCH[i].def) + '</span><span class="slot"></span></div>'; }).join('');
    }
    function attempt(term, def) {
      if (!term || !def || def.classList.contains('ok')) return;
      tries++;
      if (term.dataset.k === def.dataset.k) {
        def.classList.add('ok'); def.querySelector('.slot').innerHTML = '✓ ' + L(MB.MATCH[+term.dataset.k].term);
        term.classList.add('used'); term.classList.remove('picked'); done++; score++;
        $('#matchScore').textContent = score;
        if (done === MB.MATCH.length) {
          var acc = Math.round(MB.MATCH.length / tries * 100);
          MB.scores.match = { s: MB.MATCH.length, t: MB.MATCH.length, acc: acc };
          MB.toast({ en: 'All matched! Accuracy ' + acc + '%', ar: 'اكتملت المطابقة! الدقة ' + acc + '%' });
          MB.updateFinal && MB.updateFinal();
        }
      } else {
        def.classList.remove('no'); void def.offsetWidth; def.classList.add('no');
        term.classList.remove('picked');
      }
      picked = null;
    }
    termsEl.addEventListener('click', function (e) {
      var t = e.target.closest('.m-term'); if (!t || MB._dragMoved) return;
      $$('.m-term', termsEl).forEach(function (x) { x.classList.toggle('picked', x === t && x !== picked); });
      picked = (picked === t) ? null : t;
    });
    function defActivate(d) { if (picked) attempt(picked, d); else MB.toast({ en: 'First choose a component on the left', ar: 'اختر مكوّنًا أولًا' }); }
    defsEl.addEventListener('click', function (e) { var d = e.target.closest('.m-def'); if (d) defActivate(d); });
    defsEl.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('m-def')) { e.preventDefault(); defActivate(e.target); } });

    /* pointer drag */
    var drag = null;
    termsEl.addEventListener('pointerdown', function (e) {
      var t = e.target.closest('.m-term'); if (!t || t.classList.contains('used')) return;
      drag = { t: t, x: e.clientX, y: e.clientY, ghost: null }; MB._dragMoved = false;
    });
    window.addEventListener('pointermove', function (e) {
      if (!drag) return;
      if (!drag.ghost && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 8) {
        MB._dragMoved = true;
        drag.ghost = document.createElement('div'); drag.ghost.className = 'drag-ghost'; drag.ghost.innerHTML = drag.t.innerHTML;
        document.body.appendChild(drag.ghost); drag.t.classList.add('dragging');
      }
      if (drag.ghost) {
        drag.ghost.style.left = e.clientX + 'px'; drag.ghost.style.top = e.clientY + 'px';
        var over = document.elementFromPoint(e.clientX, e.clientY);
        $$('.m-def', defsEl).forEach(function (d) { d.classList.toggle('over', !!over && d.contains(over)); });
      }
    });
    window.addEventListener('pointerup', function (e) {
      if (!drag) return;
      if (drag.ghost) {
        var over = document.elementFromPoint(e.clientX, e.clientY), d = over && over.closest && over.closest('.m-def');
        drag.ghost.remove(); drag.t.classList.remove('dragging');
        $$('.m-def', defsEl).forEach(function (x) { x.classList.remove('over'); });
        if (d) attempt(drag.t, d);
        setTimeout(function () { MB._dragMoved = false; }, 30);
      }
      drag = null;
    });
    $('#matchReset').addEventListener('click', build);
    build();
  };

  /* =================================================================
     IDENTIFICATION CHALLENGE
     ================================================================= */
  MB.initFind = function () {
    var ROUNDS = 10, TIME = 15000;
    var stage = MB.boardStage($('#findBoard'), { interactive: true, labels: false, nohover: true, onPick: onPick, alt: 'Motherboard — find the requested component' });
    var order = [], r = -1, score = 0, t0 = 0, timer = null, live = false, raf;
    var msg = $('#findMsg'), target = $('#findTarget'), bar = $('#findTimer');
    target.innerHTML = '<small>' + L({ en: 'Ready?', ar: 'مستعد؟' }) + '</small><strong>' + L({ en: 'Find the parts', ar: 'حدّد الأجزاء' }) + '</strong>';
    function start() {
      order = MB.shuffle(MB.FIND_POOL).slice(0, ROUNDS); r = -1; score = 0;
      $('#findScore').textContent = 0; $('#findStart').hidden = true; next();
    }
    function next() {
      stage.clearMarks(); stage.select([]); r++;
      if (r >= ROUNDS) return finish();
      $('#findRound').textContent = r + 1;
      var c = MB.byId(order[r]);
      target.innerHTML = '<small>' + L({ en: 'Find', ar: 'حدّد' }) + ' · ' + (r + 1) + '/' + ROUNDS + '</small><strong>' + L(c.name) + '</strong>';
      msg.textContent = ''; msg.className = 'find-msg';
      live = true; t0 = performance.now(); tick();
      clearTimeout(timer); timer = setTimeout(function () { resolve(false, true); }, TIME);
    }
    function tick() {
      cancelAnimationFrame(raf);
      (function f(now) {
        if (!live) return;
        var p = Math.max(0, 1 - (now - t0) / TIME); bar.style.transform = 'scaleX(' + p + ')';
        raf = requestAnimationFrame(f);
      })(performance.now());
    }
    function onPick(id, ev) {
      if (!live) return;
      if (id === order[r]) resolve(true);
      else {
        var p = stage.toBoard(ev); stage.cross(p[0], p[1]);
        if (id) { stage.mark(id, 'miss'); setTimeout(function () { $$('.area.miss', stage.svg).forEach(function (a) { a.classList.remove('miss'); }); }, 700); }
        msg.innerHTML = id ? L({ en: 'That is the ', ar: 'هذا هو ' }) + L(MB.byId(id).name) + L({ en: ' — try again!', ar: ' — حاول مجددًا!' }) : L({ en: 'Nothing there — try again!', ar: 'لا يوجد شيء هنا — حاول مجددًا!' });
        msg.className = 'find-msg bad';
        t0 -= 1500; /* time penalty */
      }
    }
    function resolve(ok, timeout) {
      live = false; clearTimeout(timer); cancelAnimationFrame(raf);
      var id = order[r];
      if (ok) {
        var pts = Math.max(20, Math.round(100 - (performance.now() - t0) / TIME * 80));
        score += pts; $('#findScore').textContent = score;
        stage.mark(id, 'good'); msg.innerHTML = '✓ +' + pts + ' — ' + L(MB.byId(id).fn); msg.className = 'find-msg good';
      } else {
        stage.select([id]); msg.innerHTML = (timeout ? L({ en: 'Time’s up! ', ar: 'انتهى الوقت! ' }) : '') + L({ en: 'Here it is.', ar: 'إنه هنا.' }); msg.className = 'find-msg bad';
      }
      setTimeout(next, ok ? 1300 : 2000);
    }
    function finish() {
      live = false; bar.style.transform = 'scaleX(0)';
      var best = Math.max(score, MB.store.get('findBest', 0)); MB.store.set('findBest', best);
      MB.scores.find = { s: score, t: ROUNDS * 100 };
      target.innerHTML = '<small>' + L({ en: 'Challenge complete', ar: 'اكتمل التحدي' }) + '</small><strong>' + score + ' / ' + ROUNDS * 100 + '</strong>';
      msg.innerHTML = L({ en: 'Best score on this device: ', ar: 'أفضل نتيجة على هذا الجهاز: ' }) + best; msg.className = 'find-msg good';
      var b = $('#findStart'); b.hidden = false; b.innerHTML = L({ en: '↻ Play again', ar: '↻ العب مجددًا' });
      MB.updateFinal && MB.updateFinal();
    }
    $('#findStart').addEventListener('click', start);
    MB.findLeave = function () { if (live) { live = false; clearTimeout(timer); cancelAnimationFrame(raf); $('#findStart').hidden = false; $('#findStart').innerHTML = L({ en: '▶ Restart challenge', ar: '▶ أعد بدء التحدي' }); target.innerHTML = '<small>' + L({ en: 'Paused', ar: 'متوقف' }) + '</small><strong>' + L({ en: 'Find the parts', ar: 'حدّد الأجزاء' }) + '</strong>'; } };
  };

  /* =================================================================
     QUIZ
     ================================================================= */
  MB.initQuiz = function () {
    var root = $('#quiz'), qs, i, score, answers;
    function start() { qs = MB.shuffle(MB.QUIZ).slice(0, 10); i = 0; score = 0; answers = []; render(); }
    function render() {
      var q = qs[i], opts = MB.shuffle(q.o.map(function (o, k) { return { o: o, k: k }; }));
      root.innerHTML =
        '<div class="q-top"><div><p class="eyebrow">10 · ' + L({ en: 'Knowledge quiz', ar: 'اختبار المعرفة' }) + '</p></div>' +
          '<div class="scorebox">' + L({ en: 'Question', ar: 'السؤال' }) + ' <b>' + (i + 1) + '</b>/' + qs.length + ' · ' + L({ en: 'Score', ar: 'النتيجة' }) + ' <b>' + score + '</b></div></div>' +
        '<div class="q-progress"><i style="width:' + (i / qs.length * 100) + '%"></i></div>' +
        '<h2 class="q-text">' + L(q.q) + '</h2>' +
        '<div class="q-opts">' + opts.map(function (x, n) { return '<button class="q-opt" data-k="' + x.k + '"><i>' + 'ABCD'[n] + '</i><span>' + L(x.o) + '</span></button>'; }).join('') + '</div>' +
        '<div class="q-fb"></div><div class="q-actions"></div>';
      $$('.q-opt', root).forEach(function (b) { b.addEventListener('click', function () { answer(+b.dataset.k, b); }); });
      var first = root.querySelector('.q-opt'); if (first && root.closest('.scene.active')) first.focus({ preventScroll: true });
    }
    function answer(k, btn) {
      var q = qs[i], ok = k === q.a;
      $$('.q-opt', root).forEach(function (b) { b.disabled = true; if (+b.dataset.k === q.a) b.classList.add('right'); });
      if (!ok) btn.classList.add('wrong');
      if (ok) score++;
      answers.push({ q: q, k: k, ok: ok });
      root.querySelector('.q-fb').innerHTML = '<div class="q-feedback ' + (ok ? 'good' : 'bad') + '"><b>' + (ok ? L({ en: '✓ Correct!', ar: '✓ إجابة صحيحة!' }) : L({ en: '✗ Not quite.', ar: '✗ ليست صحيحة.' })) + '</b>' + L(q.x) + '</div>';
      root.querySelector('.scorebox').innerHTML = L({ en: 'Question', ar: 'السؤال' }) + ' <b>' + (i + 1) + '</b>/' + qs.length + ' · ' + L({ en: 'Score', ar: 'النتيجة' }) + ' <b>' + score + '</b>';
      var last = i === qs.length - 1;
      root.querySelector('.q-actions').innerHTML = '<button class="btn btn-primary">' + (last ? L({ en: 'See results', ar: 'اعرض النتيجة' }) : L({ en: 'Next question', ar: 'السؤال التالي' })) + ' <svg viewBox="0 0 24 24" class="dir-arrow"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>';
      var nb = root.querySelector('.q-actions button'); nb.focus({ preventScroll: true });
      nb.addEventListener('click', function () { i++; if (i < qs.length) render(); else result(); });
      root.querySelector('.q-progress i').style.width = ((i + 1) / qs.length * 100) + '%';
    }
    function result() {
      var pct = Math.round(score / qs.length * 100), C = 2 * Math.PI * 80;
      var best = Math.max(pct, MB.store.get('quizBest', 0)); MB.store.set('quizBest', best);
      MB.scores.quiz = { s: score, t: qs.length, pct: pct };
      var grade = pct >= 90 ? { en: 'Outstanding — motherboard expert!', ar: 'ممتاز — خبير في اللوحات الأم!' } : pct >= 70 ? { en: 'Great work — solid understanding.', ar: 'عمل رائع — فهم جيد.' } : pct >= 50 ? { en: 'Good start — review the highlighted topics.', ar: 'بداية جيدة — راجع المواضيع المحدّدة.' } : { en: 'Keep exploring — revisit the explorer and try again.', ar: 'تابع الاستكشاف — عُد إلى المستكشف وحاول مجددًا.' };
      root.innerHTML = '<div class="q-result">' +
        '<p class="eyebrow">' + L({ en: 'Quiz complete', ar: 'اكتمل الاختبار' }) + '</p>' +
        '<svg class="ring" viewBox="0 0 190 190"><defs><linearGradient id="ringG"><stop offset="0" stop-color="#1f6bff"/><stop offset="1" stop-color="#19e3ff"/></linearGradient></defs>' +
          '<circle class="bgc" cx="95" cy="95" r="80"/><circle class="fgc" cx="95" cy="95" r="80" stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '"/>' +
          '<text x="95" y="108" text-anchor="middle">' + pct + '%</text></svg>' +
        '<h2 class="h2 small">' + score + ' / ' + qs.length + ' · ' + L(grade) + '</h2>' +
        '<p class="hint">' + L({ en: 'Best on this device: ', ar: 'الأفضل على هذا الجهاز: ' }) + best + '%</p>' +
        '<div class="q-review">' + answers.map(function (a, n) {
          return '<div class="' + (a.ok ? 'r-ok' : 'r-no') + '">' + (a.ok ? '✓' : '✗') + ' <b>' + (n + 1) + '.</b> ' + L(a.q.q) + (a.ok ? '' : ' — <span style="color:var(--ok)">' + L(a.q.o[a.q.a]) + '</span>') + '</div>';
        }).join('') + '</div>' +
        '<div class="hero-cta center"><button class="btn btn-primary" data-act="retry">↻ ' + L({ en: 'Retake quiz', ar: 'أعد الاختبار' }) + '</button><button class="btn btn-ghost" data-go="next">' + L({ en: 'Finish', ar: 'إنهاء' }) + '</button></div></div>';
      requestAnimationFrame(function () { requestAnimationFrame(function () { root.querySelector('.fgc').style.strokeDashoffset = C * (1 - pct / 100); }); });
      root.querySelector('[data-act=retry]').addEventListener('click', start);
      MB.updateFinal && MB.updateFinal();
    }
    start();
  };

  /* =================================================================
     FINALE RECAP
     ================================================================= */
  MB.initFinale = function () {
    var items = ['cpu', 'cpupwr', 'atx24', 'vrm', 'fan', 'dimm', 'usb3', 'sata', 'pcie16', 'io'];
    $('#recap').innerHTML = items.map(function (id) { var c = MB.byId(id); return '<button data-explore="' + id + '"><b>' + L(c.name) + '</b><small>' + L(c.fn) + '</small></button>'; }).join('');
    MB.updateFinal = function () {
      var s = MB.scores, h = '';
      if (s.match) h += '<div>' + L({ en: 'Matching', ar: 'المطابقة' }) + ' · <b>' + s.match.acc + '%</b></div>';
      if (s.find) h += '<div>' + L({ en: 'Identification', ar: 'التعرّف' }) + ' · <b>' + s.find.s + '</b></div>';
      if (s.quiz) h += '<div>' + L({ en: 'Quiz', ar: 'الاختبار' }) + ' · <b>' + s.quiz.pct + '%</b></div>';
      $('#finalScores').innerHTML = h || '<div style="color:var(--muted)">' + L({ en: 'Complete the activities to see your scores here.', ar: 'أكمل الأنشطة لترى نتائجك هنا.' }) + '</div>';
    };
    MB.updateFinal();
  };
})();
