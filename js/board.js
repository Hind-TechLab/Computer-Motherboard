/* Hind-TechLab · original SVG ATX motherboard illustration (viewBox 1220 × 976 ≈ 4 units / mm)
 * Everything is drawn in code — no bitmap images.
 */
'use strict';

(function () {
  var MB = window.MB;
  MB.BOARD = { w: 1220, h: 976 };

  /* ---------- shared gradients / filters (inserted once into the document) ---------- */
  MB.SVG_DEFS =
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' +
    '<linearGradient id="g-pcb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#16233f"/><stop offset=".55" stop-color="#0c162b"/><stop offset="1" stop-color="#070d1c"/></linearGradient>' +
    '<pattern id="p-weave" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 8L8 0" stroke="#1b2b4c" stroke-width=".6" opacity=".5"/></pattern>' +
    '<linearGradient id="g-metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1f5fb"/><stop offset=".45" stop-color="#a9b5c6"/><stop offset=".55" stop-color="#8592a6"/><stop offset="1" stop-color="#cfd8e4"/></linearGradient>' +
    '<linearGradient id="g-metal-h" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e6edf6"/><stop offset=".5" stop-color="#8f9bb0"/><stop offset="1" stop-color="#d3dbe6"/></linearGradient>' +
    '<linearGradient id="g-sink" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b4a66"/><stop offset=".5" stop-color="#1f2a40"/><stop offset="1" stop-color="#2c3955"/></linearGradient>' +
    '<linearGradient id="g-sink-top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5c6f93"/><stop offset="1" stop-color="#2a3753"/></linearGradient>' +
    '<linearGradient id="g-slot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d3445"/><stop offset="1" stop-color="#11151f"/></linearGradient>' +
    '<linearGradient id="g-slot-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d6fd6"/><stop offset="1" stop-color="#1c3f8c"/></linearGradient>' +
    '<linearGradient id="g-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe7a1"/><stop offset=".5" stop-color="#d6a73c"/><stop offset="1" stop-color="#9c7420"/></linearGradient>' +
    '<linearGradient id="g-chip" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a3142"/><stop offset="1" stop-color="#0f131c"/></linearGradient>' +
    '<radialGradient id="g-cap" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#b9c3d1"/><stop offset="1" stop-color="#5d6779"/></radialGradient>' +
    '<radialGradient id="g-cap-gold" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="#fff2c4"/><stop offset=".4" stop-color="#d9a93f"/><stop offset="1" stop-color="#7d5a14"/></radialGradient>' +
    '<radialGradient id="g-coin" cx=".38" cy=".35" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#c3ccd8"/><stop offset="1" stop-color="#6e788a"/></radialGradient>' +
    '<linearGradient id="g-white" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f8fb"/><stop offset="1" stop-color="#c9d0db"/></linearGradient>' +
    '<linearGradient id="g-shroud" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1a2338"/><stop offset=".6" stop-color="#2b3a5c"/><stop offset="1" stop-color="#1a2338"/></linearGradient>' +
    '<filter id="f-shadow" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="5" dy="9" stdDeviation="5" flood-color="#000" flood-opacity=".55"/></filter>' +
    '<filter id="f-sel" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="0" stdDeviation="7" flood-color="#19e3ff" flood-opacity="1"/><feDropShadow dx="0" dy="0" stdDeviation="2" flood-color="#ffffff" flood-opacity=".8"/></filter>' +
    '<filter id="f-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
    '</defs></svg>';

  /* ---------- primitives ---------- */
  function r(x, y, w, h, fill, a) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (a || '') + '/>'; }
  /* raised block: dark "side" offset down-right + lit top face */
  function box(x, y, w, h, d, top, side, rx, extra) {
    rx = rx || 3;
    return '<rect x="' + (x + d * .45) + '" y="' + (y + d) + '" width="' + w + '" height="' + h + '" rx="' + rx + '" fill="' + (side || '#05080f') + '"/>' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" fill="' + top + '"' + (extra || '') + '/>';
  }
  function txt(x, y, s, size, fill, anchor, extra) {
    return '<text x="' + x + '" y="' + y + '" font-size="' + (size || 11) + '" fill="' + (fill || '#8fa3c7') + '" text-anchor="' + (anchor || 'start') + '" font-family="JetBrains Mono, monospace"' + (extra || '') + '>' + s + '</text>';
  }
  function pins(x, y, cols, rows, pitch, size, fill, skip) {
    var s = '';
    for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++) {
      if (skip && skip(i, j)) continue;
      s += '<rect x="' + (x + i * pitch) + '" y="' + (y + j * pitch) + '" width="' + size + '" height="' + size + '" rx="1" fill="' + fill + '"/>';
    }
    return s;
  }
  function header(x, y, cols, rows, housing, skip, pinFill) {
    var p = 10;
    return box(x, y, cols * p + 6, rows * p + 6, 3, housing || '#1b2233', '#04060c', 2) + pins(x + 4, y + 4, cols, rows, p, 5, pinFill || 'url(#g-gold)', skip);
  }
  function cap(cx, cy, rr, gold) {
    return '<circle cx="' + (cx + 2) + '" cy="' + (cy + 3) + '" r="' + rr + '" fill="#03050a" opacity=".7"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + rr + '" fill="url(#' + (gold ? 'g-cap-gold' : 'g-cap') + ')"/>' +
      '<path d="M' + (cx - rr * .55) + ' ' + cy + 'h' + rr * 1.1 + '" stroke="' + (gold ? '#6b4c10' : '#6d7789') + '" stroke-width="1.2"/>';
  }
  function choke(x, y, s) {
    return box(x, y, s, s, 4, '#4a5266', '#0b0e15', 3) + r(x + 3, y + 3, s - 6, s - 6, '#363d4e', ' rx="2"') + txt(x + s / 2, y + s / 2 + 3, 'R22', 7.5, '#aab4c8', 'middle');
  }
  function chip(x, y, w, h, label, sub) {
    var s = '', i, n = Math.floor(w / 7);
    for (i = 0; i < n; i++) { s += r(x + 4 + i * 7, y - 4, 3, 4, '#aeb7c6') + r(x + 4 + i * 7, y + h, 3, 4, '#aeb7c6'); }
    n = Math.floor(h / 7);
    for (i = 0; i < n; i++) { s += r(x - 4, y + 4 + i * 7, 4, 3, '#aeb7c6') + r(x + w, y + 4 + i * 7, 4, 3, '#aeb7c6'); }
    return s + box(x, y, w, h, 3, 'url(#g-chip)', '#03050a', 2) + '<circle cx="' + (x + 6) + '" cy="' + (y + 6) + '" r="2" fill="#4b5468"/>' +
      (label ? txt(x + w / 2, y + h / 2 + (sub ? -2 : 4), label, Math.min(12, w / 5), '#9fb0cc', 'middle') : '') +
      (sub ? txt(x + w / 2, y + h / 2 + 12, sub, 8, '#64728d', 'middle') : '');
  }
  function hole(cx, cy) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="15" fill="none" stroke="url(#g-gold)" stroke-width="6"/><circle cx="' + cx + '" cy="' + cy + '" r="9" fill="#02040a"/>';
  }
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

  /* ---------- board layers ---------- */
  function base() {
    var s = '<rect x="6" y="10" width="1220" height="976" rx="16" fill="#000" opacity=".6" filter="url(#f-shadow)"/>' +
      '<rect width="1220" height="976" rx="16" fill="url(#g-pcb)"/><rect width="1220" height="976" rx="16" fill="url(#p-weave)"/>' +
      '<rect x="2" y="2" width="1216" height="972" rx="15" fill="none" stroke="#2c4370" stroke-width="2"/>';
    /* decorative armour stripes */
    s += '<path d="M640 500 L860 280 L900 280 L680 500Z M690 500 L910 280 L930 280 L710 500Z" fill="#1d2e52" opacity=".55"/>';
    s += '<path d="M24 620 H200 V960" fill="none" stroke="#c9a54b" stroke-width="2" stroke-dasharray="10 6" opacity=".55"/>';
    return s;
  }
  function traces(live) {
    var s = '', lines = [], i;
    for (i = 0; i < 9; i++) lines.push('M620 ' + (236 + i * 18) + 'H646l20 -10H700');            /* CPU → DIMM */
    for (i = 0; i < 10; i++) lines.push('M' + (372 + i * 10) + ' 498V560l-14 14V596');          /* CPU → PCIe x16 */
    for (i = 0; i < 6; i++) lines.push('M' + (540 + i * 10) + ' 498V520l16 16H760l40 40V660');   /* CPU → PCH (DMI) */
    for (i = 0; i < 7; i++) lines.push('M1068 ' + (690 + i * 16) + 'H1090l14 -6H1110');         /* PCH → SATA */
    for (i = 0; i < 5; i++) lines.push('M852 ' + (740 + i * 12) + 'H760l-20 20H640');            /* PCH → slots */
    for (i = 0; i < 6; i++) lines.push('M98 ' + (300 + i * 22) + 'H110');                        /* I/O */
    for (i = 0; i < 5; i++) lines.push('M960 ' + (840 + i * 0) + 'V' + (860 + i * 12) + 'H1000');
    for (i = 0; i < 6; i++) lines.push('M' + (1000 + i * 12) + ' 838V900H' + (1020 + i * 12) + 'V918');
    s += '<g class="traces" fill="none" stroke="#28467e" stroke-width="2.2" stroke-linecap="round" opacity=".85">' + lines.map(function (d) { return '<path d="' + d + '"/>'; }).join('') + '</g>';
    if (live) s += '<g class="pulses" fill="none" stroke="#19e3ff" stroke-width="2.6" stroke-linecap="round">' + lines.map(function (d, k) { return '<path d="' + d + '" style="animation-delay:' + (-(k * 0.37) % 3).toFixed(2) + 's"/>'; }).join('') + '</g>';
    return s;
  }
  function smd() {
    var s = '', R = rng(11), zones = [[240, 500, 400, 90], [660, 620, 200, 300], [880, 40, 240, 200], [880, 420, 240, 220], [200, 860, 300, 60], [120, 540, 100, 80], [940, 860, 120, 50], [210, 640, 130, 30]];
    zones.forEach(function (z) {
      for (var k = 0; k < z[2] * z[3] / 900; k++) {
        var x = z[0] + R() * z[2], y = z[1] + R() * z[3], v = R() > .5;
        s += r(x.toFixed(1), y.toFixed(1), v ? 4 : 8, v ? 8 : 4, R() > .7 ? '#b89a58' : '#2b3244');
      }
    });
    return '<g class="smd">' + s + '</g>';
  }
  function silk() {
    return '<g class="silk">' +
      txt(600, 900, 'HT-ATX · HIND-TECHLAB', 16, '#6f86b3', 'middle', ' letter-spacing="3" font-weight="700"') +
      txt(600, 920, 'REV 1.0 · EDUCATIONAL BOARD', 9, '#4f6390', 'middle', ' letter-spacing="2"') +
      txt(706, 32, 'DDR5_A1  A2  B1  B2', 9, '#6f86b3') + txt(1126, 240, 'ATX_PWR', 9, '#6f86b3') + txt(1114, 664, 'SATA3', 9, '#6f86b3') +
      txt(236, 586, 'PCIE1', 9, '#6f86b3') + txt(236, 676, 'PCIE2', 9, '#6f86b3') + txt(236, 756, 'PCIE3', 9, '#6f86b3') +
      txt(1074, 914, 'F_PANEL', 9, '#6f86b3') + txt(506, 914, 'USB_E12  USB_E34', 9, '#6f86b3') + txt(30, 916, 'HD_AUDIO', 9, '#6f86b3') +
      txt(642, 18, 'CPU_FAN', 9, '#6f86b3') + txt(930, 14, 'SYS_FAN1', 9, '#6f86b3') + txt(888, 916, 'SYS_FAN2', 9, '#6f86b3') +
      txt(134, 10, 'ATX12V', 9, '#6f86b3') + txt(1138, 552, 'USB3_12', 9, '#6f86b3') + txt(984, 852, 'BIOS', 9, '#6f86b3') + txt(368, 668, 'M2_2', 9, '#6f86b3') +
      '</g>';
  }

  /* ---------- parts ---------- */
  var DRAW = {};
  DRAW.io = function () {
    var s = '<rect x="96" y="24" width="18" height="586" fill="url(#g-shroud)"/>';
    function usb(x, y, blue) { return box(x, y, 64, 26, 4, 'url(#g-metal-h)', '#3a4254', 2) + r(x + 8, y + 7, 48, 12, '#0c0f16', ' rx="1"') + r(x + 12, y + 10, 40, 5, blue ? '#2f6bff' : '#e8ecf2'); }
    s += usb(-14, 40, true) + usb(-14, 74, true);
    s += box(-14, 120, 64, 30, 4, 'url(#g-metal-h)', '#3a4254', 2) + '<path d="M-6 127h46l-6 12h-34z" fill="#0c0f16"/>' + txt(18, 162, 'DP', 9, '#8fa3c7', 'middle');
    s += box(-14, 168, 64, 30, 4, 'url(#g-metal-h)', '#3a4254', 2) + '<path d="M-6 175h46v10l-5 5h-36l-5-5z" fill="#0c0f16"/>' + txt(18, 210, 'HDMI', 9, '#8fa3c7', 'middle');
    s += box(-14, 226, 70, 62, 4, 'url(#g-metal-h)', '#3a4254', 2) + r(-4, 236, 50, 40, '#0c0f16', ' rx="2"') + '<path d="M8 276v-10h26v10" fill="#c9cfd9"/>' +
      '<rect x="-4" y="236" width="9" height="5" fill="#2ff5c1"/><rect x="37" y="236" width="9" height="5" fill="#ffb547"/>' + txt(21, 300, 'LAN', 9, '#8fa3c7', 'middle');
    s += usb(-14, 312, true) + usb(-14, 346, false);
    s += box(-14, 390, 64, 24, 4, 'url(#g-metal-h)', '#3a4254', 2) + r(-2, 397, 40, 10, '#0c0f16', ' rx="5"') + txt(18, 428, 'USB-C', 9, '#8fa3c7', 'middle');
    s += box(-14, 444, 70, 150, 4, '#20283a', '#05080f', 3);
    ['#7fd3ff', '#2fd16b', '#ff7fb3', '#ff9a3c', '#1d2430', '#9aa4b5'].forEach(function (c, i) {
      var cx = 4 + (i % 2) * 32, cy = 470 + Math.floor(i / 2) * 44;
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="15" fill="' + c + '"/><circle cx="' + cx + '" cy="' + cy + '" r="6" fill="#06080d"/>';
    });
    return s;
  };
  DRAW.eps = function () {
    return box(140, 20, 88, 46, 5, '#1d2232', '#04060c', 4) + pins(148, 27, 4, 2, 20, 14, '#0a0d14') +
      pins(151, 30, 4, 2, 20, 8, 'url(#g-gold)') + r(152, 62, 60, 4, '#2a3146');
  };
  DRAW.vrm = function () {
    var s = '', i;
    for (i = 0; i < 11; i++) s += choke(262 + i * 34, 126, 28);
    for (i = 0; i < 9; i++) s += choke(224, 176 + i * 36, 28);
    for (i = 0; i < 10; i++) s += cap(272 + i * 36, 172, 8);
    /* top heatsink with fins */
    s += box(250, 22, 388, 96, 10, 'url(#g-sink)', '#070b14', 8);
    for (i = 0; i < 30; i++) s += r(262 + i * 12.6, 30, 6, 80, 'url(#g-sink-top)', ' rx="2"');
    s += '<path d="M250 30 L638 30" stroke="#7d93bb" stroke-width="2" opacity=".6"/>';
    /* left heatsink */
    s += box(118, 150, 96, 372, 10, 'url(#g-sink)', '#070b14', 8);
    for (i = 0; i < 28; i++) s += r(126, 160 + i * 12.8, 80, 6, 'url(#g-sink-top)', ' rx="2"');
    s += txt(166, 540, 'VRM', 10, '#7d93bb', 'middle', ' font-weight="700"');
    return s;
  };
  DRAW.cpu = function () {
    var s = '';
    s += box(300, 190, 300, 300, 8, 'url(#g-metal)', '#2a3140', 10);
    s += r(324, 214, 252, 252, '#1a1f2b', ' rx="6"');
    s += r(340, 232, 220, 216, '#0f1219', ' rx="4"');
    /* LGA land field */
    var p = '', R = rng(5);
    for (var y = 0; y < 26; y++) for (var x = 0; x < 26; x++) {
      if (x > 9 && x < 16 && y > 9 && y < 16) continue;
      p += r(346 + x * 8.1, 238 + y * 7.9, 3, 3, R() > .03 ? '#c9a24a' : '#7a5a1a');
    }
    s += '<g opacity=".9">' + p + '</g>';
    /* load plate frame & lever */
    s += '<path d="M318 208h264v264h-264z M336 226v228h228v-228z" fill="url(#g-metal)" fill-rule="evenodd" opacity=".95"/>';
    s += '<circle cx="330" cy="200" r="7" fill="url(#g-cap)"/><circle cx="570" cy="480" r="7" fill="url(#g-cap)"/>';
    s += box(608, 200, 10, 280, 4, 'url(#g-metal-h)', '#2a3140', 4) + '<path d="M613 480 q0 14 -14 14 h-20" fill="none" stroke="#c6cfdb" stroke-width="5" stroke-linecap="round"/>';
    s += '<path d="M330 216 l12 0 l-12 12z" fill="#ffd27a"/>';
    s += txt(450, 512, 'LGA SOCKET', 10, '#6f86b3', 'middle', ' letter-spacing="2"');
    return s;
  };
  DRAW.dimm = function () {
    var s = '', xs = [702, 742, 796, 836], cols = ['url(#g-slot)', 'url(#g-slot-b)', 'url(#g-slot)', 'url(#g-slot-b)'];
    xs.forEach(function (x, i) {
      s += box(x, 50, 26, 560, 6, cols[i], '#04060c', 3);
      s += r(x + 9, 64, 8, 532, '#05070c', ' rx="2"');
      s += r(x + 9, 300, 8, 8, cols[i]);
      s += box(x - 2, 38, 30, 16, 3, '#c9d2df', '#3a4254', 2) + box(x - 2, 606, 30, 16, 3, '#c9d2df', '#3a4254', 2);
    });
    s += txt(728, 640, 'A1 A2', 9, '#6f86b3', 'middle') + txt(822, 640, 'B1 B2', 9, '#6f86b3', 'middle');
    return s;
  };
  DRAW.atx24 = function () {
    return box(1140, 256, 60, 280, 6, 'url(#g-white)', '#7d8698', 4) + pins(1148, 264, 2, 12, 22.5, 18, '#1d2232') + pins(1152, 268, 2, 12, 22.5, 10, '#0a0d14') + r(1134, 380, 6, 40, '#c9d0db');
  };
  DRAW.usb3 = function () {
    return box(1146, 562, 54, 88, 4, 'url(#g-slot-b)', '#0b1a3d', 3) + pins(1156, 570, 2, 10, 7.6, 4, 'url(#g-gold)', function (i, j) { return i === 1 && j === 9; }) + r(1196, 590, 6, 30, '#1c3f8c');
  };
  DRAW.sata = function () {
    var s = '';
    [0, 1].forEach(function (k) {
      var y = 680 + k * 96;
      s += box(1120, y, 86, 84, 6, '#1d2232', '#04060c', 4);
      s += '<path d="M1132 ' + (y + 10) + 'h64v24h-48v-8h-16z" fill="#05070c"/><path d="M1132 ' + (y + 46) + 'h64v24h-48v-8h-16z" fill="#05070c"/>';
      s += r(1150, y + 18, 40, 4, 'url(#g-gold)') + r(1150, y + 54, 40, 4, 'url(#g-gold)');
    });
    return s;
  };
  DRAW.chipset = function () {
    var s = box(860, 660, 200, 170, 10, 'url(#g-sink)', '#070b14', 10);
    for (var i = 0; i < 9; i++) s += '<path d="M' + (870 + i * 20) + ' 820 L' + (920 + i * 20) + ' 670" stroke="#5c6f93" stroke-width="5" stroke-linecap="round" opacity=".6"/>';
    s += '<rect x="905" y="705" width="110" height="80" rx="10" fill="#0d1528" stroke="#19e3ff" stroke-width="2" opacity=".95"/>';
    s += txt(960, 752, 'HT', 30, '#e6f6ff', 'middle', ' font-family="Orbitron, sans-serif" font-weight="900"');
    s += txt(960, 772, 'PCH', 9, '#19e3ff', 'middle', ' letter-spacing="3"');
    return s;
  };
  function slot(x, y, len, key, armour, latch) {
    var s = box(x, y, len, 30, 5, armour ? 'url(#g-metal-h)' : 'url(#g-slot)', '#04060c', 3);
    s += r(x + 6, y + 9, key - 8, 12, '#05070c', ' rx="2"') + r(x + key + 4, y + 9, len - key - 10, 12, '#05070c', ' rx="2"');
    for (var i = x + 9; i < x + len - 8; i += 6) { if (i > x + key - 4 && i < x + key + 6) continue; s += r(i, y + 11, 2, 8, '#b48a2e'); }
    if (latch) s += box(x + len, y + 4, 16, 22, 3, '#c9d2df', '#3a4254', 2);
    return s;
  }
  DRAW.pcie16 = function () { return slot(230, 600, 356, 50, true, true); };
  DRAW.pciex1 = function () { return slot(230, 690, 100, 50, false, false); };
  DRAW.pcie4 = function () { return slot(230, 770, 356, 50, false, true) + txt(420, 815, 'x4 electrical', 8, '#6f86b3', 'middle'); };
  DRAW.m2a = function () {
    var s = box(266, 518, 22, 54, 4, '#1d2232', '#04060c', 2);
    s += box(286, 516, 352, 58, 8, 'url(#g-sink)', '#070b14', 6);
    for (var i = 0; i < 14; i++) s += r(300 + i * 24, 526, 12, 38, 'url(#g-sink-top)', ' rx="3"');
    s += '<circle cx="626" cy="545" r="7" fill="url(#g-cap)"/>';
    return s;
  };
  DRAW.m2b = function () {
    var s = box(372, 682, 22, 40, 4, '#1d2232', '#04060c', 2) + r(378, 690, 10, 24, '#05070c');
    [[476, '2242'], [548, '2260'], [628, '2280']].forEach(function (h) { s += '<circle cx="' + (h[0] + 80) + '" cy="702" r="6" fill="none" stroke="url(#g-gold)" stroke-width="3"/>' + txt(h[0] + 80, 724, h[1], 7, '#6f86b3', 'middle'); });
    s += '<path d="M396 702H700" stroke="#2c3d63" stroke-width="1.5" stroke-dasharray="4 4"/>';
    return s;
  };
  DRAW.cmos = function () { return '<circle cx="774" cy="864" r="42" fill="#05080f"/><circle cx="770" cy="858" r="42" fill="url(#g-coin)"/><circle cx="770" cy="858" r="34" fill="none" stroke="#8a95a8" stroke-width="1.5"/>' + txt(770, 856, 'CR2032', 10, '#4a5568', 'middle', ' font-weight="700"') + txt(770, 870, '3V +', 9, '#4a5568', 'middle'); };
  DRAW.bios = function () { return chip(994, 866, 44, 30, 'SPI', '') ; };
  DRAW.fan = function () {
    return header(652, 26, 4, 1, '#f2f4f8', null, 'url(#g-gold)') + header(938, 22, 4, 1, '#f2f4f8') + header(894, 928, 4, 1, '#f2f4f8');
  };
  DRAW.fpanel = function () { return header(1080, 924, 5, 2, '#1d2232', function (i, j) { return i === 4 && j === 1; }); };
  DRAW.usb2 = function () { var sk = function (i, j) { return i === 4 && j === 1; }; return header(514, 924, 5, 2, '#1d2232', sk) + header(600, 924, 5, 2, '#1d2232', sk); };
  DRAW.audio = function () {
    var s = chip(54, 760, 56, 56, 'HDA', 'CODEC');
    [[150, 670], [150, 712], [150, 754], [150, 796], [150, 838], [60, 690], [100, 690], [60, 860], [100, 860]].forEach(function (c) { s += cap(c[0], c[1], 13, true); });
    s += header(32, 924, 5, 2, '#1d2232', function (i, j) { return i === 3 && j === 1; });
    return s;
  };
  function decor() {
    var s = chip(960, 860, 22, 22, '', '') + chip(130, 560, 34, 34, 'LAN', '') + chip(880, 300, 60, 60, 'SIO', '') + chip(940, 440, 40, 40, 'USB', '');
    [[650, 180], [1080, 40], [190, 610], [1088, 606]].forEach(function (h) { s += hole(h[0], h[1]); });
    for (var i = 0; i < 6; i++) s += cap(660 + (i % 2) * 22, 250 + Math.floor(i / 2) * 60, 9);
    for (i = 0; i < 5; i++) s += cap(1105, 280 + i * 50, 8);
    s += cap(910, 560, 9) + cap(930, 590, 9) + cap(1000, 600, 8) + cap(240, 860, 9) + cap(270, 860, 9) + cap(1060, 560, 8);
    return s;
  }

  var ORDER = ['io', 'audio', 'vrm', 'eps', 'cpu', 'dimm', 'atx24', 'usb3', 'sata', 'chipset', 'm2b', 'pcie16', 'pciex1', 'pcie4', 'm2a', 'cmos', 'bios', 'fan', 'fpanel', 'usb2'];

  function areaPath(a) {
    if (Array.isArray(a)) return 'M' + a[0] + ' ' + a[1] + 'h' + a[2] + 'v' + a[3] + 'h' + (-a[2]) + 'z';
    return 'M' + (a.c[0] - a.r) + ' ' + a.c[1] + 'a' + a.r + ' ' + a.r + ' 0 1 0 ' + (2 * a.r) + ' 0a' + a.r + ' ' + a.r + ' 0 1 0 ' + (-2 * a.r) + ' 0z';
  }
  MB.areaPath = areaPath;
  function center(a) { return Array.isArray(a) ? [a[0] + a[2] / 2, a[1] + a[3] / 2] : a.c; }

  /* ---------- public: build a board ---------- */
  MB.boardSVG = function (opts) {
    opts = opts || {};
    var s = '<svg class="mobo' + (opts.cls ? ' ' + opts.cls : '') + '" viewBox="-30 -10 1270 1006" role="' + (opts.interactive ? 'group' : 'img') + '" aria-label="' + MB.esc(opts.label || 'Illustrated ATX motherboard') + '">';
    s += base() + traces(opts.live) + smd() + silk() + decor();
    ORDER.forEach(function (id) {
      var p = MB.part(id);
      s += '<g class="part" data-id="' + id + '">' + DRAW[id]();
      p.areas.forEach(function (a) {
        s += '<path class="hit" data-id="' + id + '" d="' + areaPath(a) + '"' + (opts.interactive ? ' tabindex="0" role="button" aria-label="' + MB.esc(p.name.en) + '"' : '') + '/>';
      });
      s += '</g>';
    });
    if (opts.tags !== false) {
      s += '<g class="tags">';
      ORDER.forEach(function (id) {
        var p = MB.part(id), c = center(p.areas[0]), w = p.short.length * 10 + 22, x = Math.max(-20, Math.min(1220 - w, c[0] - w / 2)), y = c[1] - 16;
        s += '<g class="tag" data-id="' + id + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="30" rx="8"/><text x="' + (x + w / 2) + '" y="' + (y + 21) + '" text-anchor="middle">' + p.short + '</text></g>';
      });
      s += '</g>';
    }
    s += '<g class="marks"></g></svg>';
    return s;
  };

  /* mount a board and return a small controller */
  MB.mountBoard = function (host, opts) {
    opts = opts || {};
    host.innerHTML = MB.boardSVG(opts);
    var svg = host.querySelector('svg.mobo');
    var api = {
      svg: svg,
      select: function (ids) {
        ids = ids || [];
        MB.$$('.part', svg).forEach(function (g) { g.classList.toggle('sel', ids.indexOf(g.dataset.id) > -1); });
        svg.classList.toggle('focus', ids.length > 0);
      },
      xray: function (on) { svg.classList.toggle('xray', !!on); },
      mark: function (id, cls) { var g = svg.querySelector('.part[data-id="' + id + '"]'); g && g.classList.add(cls); },
      clear: function () { MB.$$('.part', svg).forEach(function (g) { g.classList.remove('good', 'miss', 'sel'); }); svg.classList.remove('focus'); svg.querySelector('.marks').innerHTML = ''; },
      cross: function (ev) {
        var pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
        var q = pt.matrixTransform(svg.getScreenCTM().inverse());
        var m = svg.querySelector('.marks');
        m.insertAdjacentHTML('beforeend', '<path class="miss-x" d="M' + (q.x - 16) + ' ' + (q.y - 16) + 'l32 32M' + (q.x + 16) + ' ' + (q.y - 16) + 'l-32 32"/>');
        var el = m.lastChild; setTimeout(function () { el && el.remove(); }, 900);
      }
    };
    if (opts.onPick) {
      svg.addEventListener('click', function (e) { var h = e.target.closest('.hit'); opts.onPick(h ? h.dataset.id : null, e); });
      svg.addEventListener('keydown', function (e) { var h = e.target.closest && e.target.closest('.hit'); if (h && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); opts.onPick(h.dataset.id, e); } });
    }
    if (opts.onHover) {
      svg.addEventListener('pointerover', function (e) { var h = e.target.closest('.hit'); opts.onHover(h ? h.dataset.id : null); });
    }
    return api;
  };
})();
