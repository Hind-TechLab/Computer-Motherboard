/* Hind-TechLab · printable student handout, generated from the same lesson data as the presentation */
'use strict';

(function () {
  var MB = window.MB, L = MB.L, $ = MB.$, $$ = MB.$$, root = document.documentElement;
  document.body.insertAdjacentHTML('afterbegin', MB.SVG_DEFS);

  var LBL = {
    title: { en: 'Computer Motherboard', ar: 'اللوحة الأم للحاسوب' },
    sub: { en: 'Student handout · a summary of every component', ar: 'ملخّص الطالب · خلاصة كل مكوّن' },
    name: { en: 'Name', ar: 'الاسم' }, cls: { en: 'Class', ar: 'الصف' }, date: { en: 'Date', ar: 'التاريخ' },
    map: { en: 'Board map — the numbers match the sections of this handout', ar: 'خريطة اللوحة — الأرقام تطابق أقسام هذا الملخّص' },
    glance: { en: 'At a glance', ar: 'نظرة سريعة' },
    what: { en: 'What it does', ar: 'وظيفته' },
    easy: { en: 'Think of it like this', ar: 'تخيّلها هكذا' },
    key: { en: 'Key points', ar: 'النقاط الأساسية' },
    how: { en: 'How it works', ar: 'كيف يعمل' },
    terms: { en: 'Words to know', ar: 'مصطلحات' },
    tips: { en: 'In the workshop', ar: 'في الورشة' },
    where: { en: 'On the board', ar: 'على اللوحة' },
    notes: { en: 'My notes', ar: 'ملاحظاتي' },
    foot: { en: 'Hind-TechLab · Computer Motherboard · student handout', ar: 'Hind-TechLab · اللوحة الأم للحاسوب · ملخّص الطالب' }
  };
  function nn(i) { return String(i + 1).padStart(2, '0'); }
  function center(a) { return Array.isArray(a) ? [a[0] + a[2] / 2, a[1] + a[3] / 2] : a.c; }
  var BRAND = '<svg class="brand-chip" viewBox="0 0 48 48" aria-hidden="true"><path d="M14 6v6M24 6v6M34 6v6M14 36v6M24 36v6M34 36v6M6 14h6M6 24h6M6 34h6M36 14h6M36 24h6M36 34h6"/><rect x="11" y="11" width="26" height="26" rx="4"/><text x="24" y="28.5" text-anchor="middle">HT</text></svg>';

  /* ---------- cover page ---------- */
  var h = '<section class="page cover">' +
    '<header class="cover-head">' + BRAND + '<div><p class="brand">Hind-<b>TechLab</b></p><h1>' + L(LBL.title) + '</h1><p class="sub">' + L(LBL.sub) + '</p></div></header>' +
    '<div class="fields">' + ['name', 'cls', 'date'].map(function (k) { return '<label>' + L(LBL[k]) + '<i></i></label>'; }).join('') + '</div>' +
    '<figure class="map"><div class="map-board"></div><figcaption>' + L(LBL.map) + '</figcaption></figure>' +
    '<h2 class="glance-h">' + L(LBL.glance) + '</h2><ol class="glance">' +
    MB.TOPICS.map(function (t, i) { return '<li><span class="num">' + nn(i) + '</span><b>' + L(t.name) + '</b><span>' + L(t.fn) + '</span></li>'; }).join('') +
    '</ol></section>';

  /* ---------- one section per component ---------- */
  MB.TOPICS.forEach(function (t, i) {
    h += '<article class="comp" data-topic="' + t.id + '">' +
      '<header class="comp-head"><span class="num">' + nn(i) + '</span><div class="comp-title"><p class="cat">' + L(MB.CATEGORIES[t.cat]) + '</p><h2>' + L(t.name) + '</h2>' +
        '<p class="fn">' + L(t.fn) + '</p><div class="chips">' + t.spec.map(function (s) { return '<span>' + MB.esc(s) + '</span>'; }).join('') + '</div></div>' +
        '<figure class="loc"><div class="loc-board"></div><figcaption>' + L(LBL.where) + '</figcaption></figure></header>' +
      '<div class="easy"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/></svg><p><b>' + L(LBL.easy) + ':</b> ' + L(t.easy) + '</p></div>' +
      '<div class="cols">' +
        '<section><h3>' + L(LBL.key) + '</h3><ul class="keys">' + t.key.map(function (k) { return '<li>' + L(k) + '</li>'; }).join('') + '</ul></section>' +
        '<section><h3>' + L(LBL.how) + '</h3><ol class="steps">' + t.how.map(function (k) { return '<li>' + L(k) + '</li>'; }).join('') + '</ol></section>' +
      '</div>' +
      '<div class="cols">' +
        '<section><h3>' + L(LBL.terms) + '</h3><dl class="terms">' + t.terms.map(function (d) { return '<div><dt>' + MB.esc(d.t) + '</dt><dd>' + L(d) + '</dd></div>'; }).join('') + '</dl></section>' +
        '<section><h3>' + L(LBL.tips) + '</h3><ul class="tips">' + t.tips.map(function (d) { return '<li class="' + (d.w ? 'warn' : 'ok') + '">' + L(d) + '</li>'; }).join('') + '</ul></section>' +
      '</div>' +
      '<div class="notes"><h3>' + L(LBL.notes) + '</h3><div class="lines"></div></div>' +
      '<footer class="comp-foot">' + L(LBL.foot) + '<span dir="ltr">' + nn(i) + ' / ' + MB.TOPICS.length + '</span></footer>' +
    '</article>';
  });
  $('#sheet').innerHTML = h;

  /* boards: numbered map on the cover, highlighted part in each section */
  var map = MB.mountBoard($('.map-board'), { tags: false, label: 'Motherboard map with numbered components' });
  map.svg.querySelector('.marks').innerHTML = MB.TOPICS.map(function (t, i) {
    var c = center(MB.part(t.parts[0]).areas[0]);
    return '<g class="pin-no"><circle cx="' + c[0] + '" cy="' + c[1] + '" r="30"/><text x="' + c[0] + '" y="' + (c[1] + 11) + '" text-anchor="middle">' + (i + 1) + '</text></g>';
  }).join('');
  $$('.comp').forEach(function (el) {
    var t = MB.topic(el.dataset.topic);
    MB.mountBoard($('.loc-board', el), { tags: false, label: 'Location of ' + t.name.en }).select(t.parts);
  });

  /* language */
  function setLang(l) {
    root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr';
    MB.store.set('lang', l);
    document.title = l === 'ar' ? 'ملخّص الطالب · اللوحة الأم للحاسوب · Hind-TechLab' : 'Student Handout · Computer Motherboard · Hind-TechLab';
    $$('.tb-lang button').forEach(function (b) { b.classList.toggle('on', b.dataset.lang === l); b.setAttribute('aria-pressed', b.dataset.lang === l); });
  }
  $$('.tb-lang button').forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang); }); });
  $('#btnPrint').addEventListener('click', function () { window.print(); });
  var q = (location.search.match(/[?&]lang=(en|ar)/) || [])[1];
  setLang(q || MB.store.get('lang', 'en'));
})();
