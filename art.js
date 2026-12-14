/* 두뇌튼튼 낱말놀이 — 그림 (배경 6가지, 강아지·고양이 친구)
   그림 파일 없이 코드로 그려서 용량이 아주 작습니다. */
(function () {
'use strict';
var ART = {};

function R(seed) { var a = seed >>> 0; return function () { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }; }
function svg(inner, cls) {
  return '<svg class="' + (cls || 'scene') + '" viewBox="0 0 400 860" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + inner + '</svg>';
}
function grad(id, stops, x2, y2) {
  return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (x2 || 0) + '" y2="' + (y2 == null ? 1 : y2) + '">' +
    stops.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"/>'; }).join('') + '</linearGradient>';
}
function cloud(x, y, s, op) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="#fff" opacity="' + (op || 0.95) + '">' +
    '<ellipse cx="0" cy="10" rx="46" ry="16"/><circle cx="-18" cy="2" r="18"/><circle cx="8" cy="-6" r="24"/><circle cx="30" cy="4" r="16"/></g>';
}
function blossom(x, y, s, c1, c2, rot) {
  var p = '';
  for (var i = 0; i < 5; i++) p += '<ellipse cx="0" cy="-5" rx="3.7" ry="5.4" transform="rotate(' + (i * 72) + ')"/>';
  return '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + (rot || 0) + ') scale(' + s.toFixed(2) + ')" fill="' + c1 + '">' + p + '<circle r="2" fill="' + c2 + '"/></g>';
}
function clusterBlossoms(r, cx, cy, n, spread, scale) {
  var s = '', cols = ['#FFC2D4', '#FFB0C8', '#FFD3E0', '#FF9EBB', '#FFE1EA'];
  for (var i = 0; i < n; i++) {
    var a = r() * 6.283, d = Math.sqrt(r()) * spread;
    s += blossom(cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.8, scale * (0.7 + r() * 0.6), cols[Math.floor(r() * cols.length)], '#E8678A', r() * 70);
  }
  return s;
}
function puff(r, cx, cy, n, spread, rad, cols) { // 둥근 나뭇잎 덩어리
  var s = '';
  for (var i = 0; i < n; i++) {
    var a = r() * 6.283, d = Math.sqrt(r()) * spread;
    s += '<circle cx="' + (cx + Math.cos(a) * d).toFixed(1) + '" cy="' + (cy + Math.sin(a) * d * 0.75).toFixed(1) + '" r="' + (rad * (0.6 + r() * 0.6)).toFixed(1) + '" fill="' + cols[Math.floor(r() * cols.length)] + '"/>';
  }
  return s;
}
function hanok(x, y, s, wall, roof, snow) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
    '<rect x="-46" y="-6" width="92" height="40" fill="' + wall + '"/>' +
    '<rect x="-46" y="-6" width="92" height="40" fill="none" stroke="#8D5B3A" stroke-width="3"/>' +
    '<line x1="-16" y1="-6" x2="-16" y2="34" stroke="#8D5B3A" stroke-width="3"/><line x1="16" y1="-6" x2="16" y2="34" stroke="#8D5B3A" stroke-width="3"/>' +
    '<rect x="-10" y="4" width="20" height="30" fill="#E9D3B0" stroke="#8D5B3A" stroke-width="2"/>' +
    '<path d="M-10 14 H10 M-10 24 H10 M0 4 V34" stroke="#B08860" stroke-width="1.2"/>' +
    '<rect x="-40" y="4" width="18" height="16" fill="#F3E3C6" stroke="#8D5B3A" stroke-width="1.5"/><rect x="22" y="4" width="18" height="16" fill="#F3E3C6" stroke="#8D5B3A" stroke-width="1.5"/>' +
    '<path d="M-70 -14 Q-60 -8 -50 -10 L-36 -36 H36 L50 -10 Q60 -8 70 -14 Q62 0 46 -2 H-46 Q-62 0 -70 -14Z" fill="' + roof + '"/>' +
    '<path d="M-36 -36 H36" stroke="' + roof + '" stroke-width="6" stroke-linecap="round"/>' +
    (snow ? '<path d="M-64 -14 Q-56 -12 -50 -14 L-36 -38 Q0 -46 36 -38 L50 -14 Q56 -12 64 -14 Q52 -20 44 -18 L32 -32 Q0 -38 -32 -32 L-44 -18 Q-52 -20 -64 -14Z" fill="#fff"/>' : '') +
    '</g>';
}
function choga(x, y, s) { // 초가집
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
    '<rect x="-40" y="-4" width="80" height="36" fill="#F7EEDC" stroke="#9C7A54" stroke-width="2.5"/>' +
    '<rect x="-8" y="6" width="16" height="26" fill="#C9A37A" stroke="#8D5B3A" stroke-width="2"/>' +
    '<rect x="-32" y="4" width="14" height="12" fill="#F1DFC0" stroke="#8D5B3A" stroke-width="1.5"/><rect x="18" y="4" width="14" height="12" fill="#F1DFC0" stroke="#8D5B3A" stroke-width="1.5"/>' +
    '<path d="M-56 -2 Q-50 -40 0 -44 Q50 -40 56 -2 Q0 6 -56 -2Z" fill="#D9A84E"/>' +
    '<path d="M-48 -8 Q0 -2 48 -8 M-38 -24 Q0 -18 38 -24" stroke="#B9862F" stroke-width="2" fill="none"/>' +
    '</g>';
}
function jar(x, y, s) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse cx="0" cy="0" rx="14" ry="16" fill="#7B4B2A"/><ellipse cx="-4" cy="-5" rx="4" ry="7" fill="#9A6644"/><rect x="-8" y="-19" width="16" height="5" rx="2" fill="#6A3F22"/><ellipse cx="0" cy="-20" rx="10" ry="3" fill="#5A341C"/></g>';
}
function pine(x, y, s, snow) {
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-4" y="30" width="8" height="14" fill="#6B4A3A"/>' +
    '<path d="M0 -40 L22 -6 H12 L28 18 H14 L32 36 H-32 L-14 18 H-28 L-12 -6 H-22Z" fill="#2B7A45"/>' +
    (snow ? '<path d="M0 -40 L10 -24 L4 -22 L0 -26 L-5 -21 L-10 -24Z M-22 -6 L-12 -6 L-6 -2 L2 -6 L12 -6 L6 0 L-14 0Z M-28 18 L-14 18 L-6 22 L4 18 L14 18 L8 24 L-20 24Z" fill="#fff"/>' : '') + '</g>';
}

/* ---------- 1. 벚꽃길 (봄) ---------- */
function spring() {
  var r = R(11), s = '<defs>' + grad('sp1', [[0, '#FFD2E1'], [0.55, '#FFF0F4'], [1, '#FFF7E6']]) + '</defs>';
  s += '<rect width="400" height="860" fill="url(#sp1)"/>';
  s += '<circle cx="315" cy="190" r="70" fill="#FFF8DD" opacity=".85"/>';
  s += cloud(80, 250, 0.8, 0.7) + cloud(300, 300, 0.6, 0.6);
  s += '<path d="M0 600 C80 560 150 585 220 570 C290 555 340 575 400 560 V860 H0Z" fill="#E4F2D3"/>';
  // 먼 벚나무
  [[40, 590], [120, 575], [300, 565], [370, 575]].forEach(function (p) {
    s += '<rect x="' + (p[0] - 3) + '" y="' + (p[1] - 8) + '" width="6" height="22" fill="#9B7462"/>' + puff(r, p[0], p[1] - 22, 9, 18, 12, ['#FFC9DA', '#FFB7CD', '#FFD8E4']);
  });
  s += '<path d="M0 665 C90 630 170 655 250 640 C320 628 360 645 400 636 V860 H0Z" fill="#CBE6AF"/>';
  s += '<path d="M150 860 C185 790 198 730 204 668 L214 668 C224 730 250 795 300 860Z" fill="#F7E6CB"/>';
  s += '<path d="M0 760 C100 735 200 770 400 740 V860 H0Z" fill="#B7DC96" opacity=".7"/>';
  // 큰 가지 (왼쪽 위)
  s += '<g stroke="#7A5240" fill="none" stroke-linecap="round"><path d="M-20 70 C60 95 110 80 160 55 C200 35 240 40 285 28" stroke-width="11"/>' +
    '<path d="M80 88 C110 122 140 136 195 142" stroke-width="6"/><path d="M180 46 C200 72 225 86 252 92" stroke-width="4"/><path d="M30 80 C40 120 30 150 50 175" stroke-width="4"/></g>';
  [[20, 75, 14, 28], [75, 85, 14, 26], [130, 70, 13, 26], [185, 45, 14, 26], [250, 32, 13, 26], [120, 125, 10, 22], [190, 140, 12, 24], [245, 92, 9, 18], [45, 160, 9, 20]].forEach(function (c) {
    s += clusterBlossoms(r, c[0], c[1], c[2], c[3], 1.05);
  });
  // 오른쪽 아래 가지
  s += '<g stroke="#7A5240" fill="none" stroke-linecap="round"><path d="M420 770 C370 752 335 720 300 712" stroke-width="9"/><path d="M370 752 C360 790 330 800 310 808" stroke-width="5"/></g>';
  [[400, 765, 12, 24], [340, 728, 12, 24], [305, 712, 9, 18], [320, 805, 9, 18]].forEach(function (c) { s += clusterBlossoms(r, c[0], c[1], c[2], c[3], 1.05); });
  // 흩날리는 꽃잎 몇 장 (고정)
  for (var i = 0; i < 14; i++) { var px = (r() * 400).toFixed(0), py = (200 + r() * 500).toFixed(0); s += '<ellipse cx="' + px + '" cy="' + py + '" rx="3.5" ry="2.2" fill="#FFB7CD" transform="rotate(' + (r() * 180).toFixed(0) + ' ' + px + ' ' + py + ')" opacity=".8"/>'; }
  return svg(s);
}

/* ---------- 2. 여름 바다 ---------- */
function summer() {
  var r = R(22), s = '<defs>' + grad('su1', [[0, '#6EC6F5'], [0.55, '#BFE8FF'], [1, '#E3F6FF']]) + grad('su2', [[0, '#4FB3EE'], [1, '#1971C2']]) + grad('su3', [[0, '#FFE9B8'], [1, '#F6D58E']]) + '</defs>';
  s += '<rect width="400" height="860" fill="url(#su1)"/>';
  s += '<circle cx="315" cy="130" r="88" fill="#FFF3BF" opacity=".55"/><circle cx="315" cy="130" r="50" fill="#FFE066"/>';
  s += cloud(70, 170, 1, 0.95) + cloud(220, 260, 0.7, 0.9) + cloud(360, 330, 0.55, 0.85);
  s += '<g stroke="#4A5568" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M150 110 q9 -9 18 0 q9 -9 18 0"/><path d="M200 140 q7 -7 14 0 q7 -7 14 0"/><path d="M110 300 q6 -6 12 0 q6 -6 12 0"/></g>';
  s += '<path d="M0 500 Q40 470 90 480 Q120 486 140 500Z" fill="#4C9A5B"/>';
  s += '<rect y="498" width="400" height="300" fill="url(#su2)"/>';
  for (var i = 0; i < 9; i++) {
    var y = 520 + i * 26, x = (i % 2) * 40 - 20;
    s += '<path d="M' + x + ' ' + y + ' q15 -8 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0" stroke="#fff" stroke-width="2.4" fill="none" opacity="' + (0.25 + i * 0.05).toFixed(2) + '"/>';
  }
  // 돛단배
  s += '<g transform="translate(250 520)"><path d="M-26 0 H26 L18 12 H-18Z" fill="#8D5B3A"/><path d="M0 -4 V-52 L28 -6Z" fill="#fff"/><path d="M-3 -6 V-44 L-24 -6Z" fill="#FF8787"/></g>';
  // 모래사장
  s += '<path d="M0 742 C80 728 160 750 240 736 C310 724 360 738 400 730 V860 H0Z" fill="url(#su3)"/>';
  s += '<path d="M0 742 C80 728 160 750 240 736 C310 724 360 738 400 730" stroke="#fff" stroke-width="6" fill="none" opacity=".85"/>';
  // 파라솔
  s += '<g transform="translate(78 760)"><line x1="0" y1="-60" x2="6" y2="40" stroke="#6B4A3A" stroke-width="4"/>' +
    '<path d="M-58 -50 Q0 -110 58 -50Z" fill="#FF6B6B"/><path d="M-30 -50 Q-8 -98 0 -82 Q8 -98 30 -50Z" fill="#fff"/><path d="M-12 -50 Q0 -92 12 -50Z" fill="#FF6B6B"/></g>';
  // 불가사리, 조개
  s += '<path transform="translate(320 800) scale(1.2)" d="M0 -14 L4 -4 L14 -4 L6 3 L9 13 L0 7 L-9 13 L-6 3 L-14 -4 L-4 -4Z" fill="#FF922B"/>';
  s += '<path transform="translate(250 820)" d="M-10 0 Q0 -16 10 0Z" fill="#FFC9C9"/><path transform="translate(150 835)" d="M-8 0 Q0 -13 8 0Z" fill="#FFE3E3"/>';
  return svg(s);
}

/* ---------- 3. 단풍 산 (가을) ---------- */
function autumn() {
  var r = R(33), s = '<defs>' + grad('au1', [[0, '#FFD8A8'], [0.6, '#FFF1DC'], [1, '#FFF7EC']]) + '</defs>';
  s += '<rect width="400" height="860" fill="url(#au1)"/>';
  s += '<circle cx="90" cy="160" r="44" fill="#FFE8CC"/>';
  s += cloud(280, 200, 0.7, 0.75);
  s += '<g stroke="#5C3D2E" stroke-width="2" fill="none"><path d="M230 110 l20 0 M240 104 l0 12"/><path d="M300 140 l16 0 M308 135 l0 10"/></g>';
  s += '<path d="M0 560 L60 470 L110 520 L170 430 L240 520 L300 455 L360 515 L400 480 V860 H0Z" fill="#FFC078"/>';
  s += '<path d="M0 610 L70 540 L140 590 L210 520 L290 600 L350 550 L400 580 V860 H0Z" fill="#F08C4B"/>';
  s += '<path d="M0 670 C80 630 160 660 240 640 C320 620 360 650 400 640 V860 H0Z" fill="#D9643A"/>';
  s += '<path d="M0 740 C100 715 220 745 400 720 V860 H0Z" fill="#E9B872"/>';
  // 단풍나무
  [[45, 700, 34], [140, 690, 26], [300, 690, 30], [380, 705, 34]].forEach(function (p) {
    s += '<rect x="' + (p[0] - 5) + '" y="' + (p[1] - 4) + '" width="10" height="44" fill="#6B4A3A"/>' +
      puff(r, p[0], p[1] - p[2] * 0.9, 18, p[2], p[2] * 0.55, ['#F03E3E', '#FA5252', '#FD7E14', '#FAB005', '#E8590C']);
  });
  for (var i = 0; i < 22; i++) s += '<circle cx="' + (r() * 400).toFixed(0) + '" cy="' + (760 + r() * 90).toFixed(0) + '" r="' + (2 + r() * 3).toFixed(1) + '" fill="' + ['#F03E3E', '#FD7E14', '#FAB005'][i % 3] + '"/>';
  return svg(s);
}

/* ---------- 4. 눈 오는 마을 (겨울) ---------- */
function winter() {
  var r = R(44), s = '<defs>' + grad('wi1', [[0, '#BFDDF7'], [0.6, '#E7F2FC'], [1, '#F7FBFF']]) + '</defs>';
  s += '<rect width="400" height="860" fill="url(#wi1)"/>';
  s += '<path d="M0 520 L70 430 L120 480 L190 400 L260 480 L320 420 L400 500 V860 H0Z" fill="#DDEAF6"/>';
  s += '<path d="M70 430 L88 452 L76 450 L60 444Z M190 400 L210 424 L196 420 L176 418Z M320 420 L338 440 L324 438 L306 436Z" fill="#fff"/>';
  s += '<path d="M0 600 C90 570 170 600 260 580 C330 566 370 585 400 576 V860 H0Z" fill="#EEF5FC"/>';
  s += pine(40, 580, 1.1, true) + pine(360, 572, 1.2, true) + pine(320, 600, 0.8, true);
  s += hanok(160, 640, 1.05, '#FFF7EA', '#4A5059', true) + hanok(300, 666, 0.8, '#FFF7EA', '#555C66', true);
  s += '<path d="M0 690 C100 668 200 700 400 676 V860 H0Z" fill="#fff"/>';
  s += '<path d="M0 760 C120 740 260 770 400 748 V860 H0Z" fill="#E6EFF8"/>';
  // 눈사람
  s += '<g transform="translate(70 760)"><circle cx="0" cy="18" r="30" fill="#fff" stroke="#CFE0F0" stroke-width="2"/><circle cx="0" cy="-26" r="20" fill="#fff" stroke="#CFE0F0" stroke-width="2"/>' +
    '<rect x="-14" y="-56" width="28" height="14" fill="#343A40"/><rect x="-20" y="-44" width="40" height="5" fill="#343A40"/>' +
    '<circle cx="-7" cy="-29" r="2.5" fill="#222"/><circle cx="7" cy="-29" r="2.5" fill="#222"/><path d="M0 -24 L14 -20 L0 -19Z" fill="#FD7E14"/>' +
    '<path d="M-18 -10 Q0 -2 18 -10 L18 -4 Q0 4 -18 -4Z" fill="#E03131"/><path d="M10 -6 L16 14 L8 14Z" fill="#E03131"/></g>';
  for (var i = 0; i < 40; i++) s += '<circle cx="' + (r() * 400).toFixed(0) + '" cy="' + (r() * 700).toFixed(0) + '" r="' + (1.5 + r() * 2.5).toFixed(1) + '" fill="#fff" opacity=".9"/>';
  return svg(s);
}

/* ---------- 5. 유채꽃 들판 (시골 마을) ---------- */
function field() {
  var r = R(55), s = '<defs>' + grad('fi1', [[0, '#8FD0FF'], [0.6, '#DDF1FF'], [1, '#F2FAFF']]) + '</defs>';
  s += '<rect width="400" height="860" fill="url(#fi1)"/>';
  s += cloud(90, 150, 0.9) + cloud(300, 220, 0.7) + cloud(200, 90, 0.5, 0.8);
  s += '<path d="M0 520 C70 470 140 490 210 480 C280 470 340 490 400 470 V860 H0Z" fill="#B2F2BB"/>';
  s += '<path d="M0 580 C100 540 190 570 270 550 C330 536 370 550 400 545 V860 H0Z" fill="#8CE99A"/>';
  s += puff(r, 40, 520, 10, 22, 14, ['#51CF66', '#40C057', '#69DB7C']) + puff(r, 360, 500, 10, 24, 15, ['#51CF66', '#40C057', '#69DB7C']);
  s += choga(240, 585, 1) + '<g>' + jar(120, 610, 0.9) + jar(145, 614, 0.75) + jar(98, 616, 0.7) + '</g>';
  s += '<path d="M60 628 H175" stroke="#A8A29A" stroke-width="7" stroke-linecap="round"/>';
  s += '<path d="M0 650 C100 620 220 650 400 628 V860 H0Z" fill="#69DB7C"/>';
  s += '<path d="M0 690 C110 668 250 700 400 676 V860 H0Z" fill="#FFE066"/>';
  for (var i = 0; i < 160; i++) {
    var x = r() * 400, y = 690 + r() * 170;
    s += '<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + (2.5 + r() * 3).toFixed(1) + '" fill="' + (r() < 0.5 ? '#FCC419' : '#FFD43B') + '"/>';
  }
  for (i = 0; i < 26; i++) { var gx = r() * 400; s += '<path d="M' + gx.toFixed(0) + ' 860 q2 -30 0 -' + (50 + r() * 40).toFixed(0) + '" stroke="#37B24D" stroke-width="2" fill="none" opacity=".6"/>'; }
  // 나비
  s += '<g transform="translate(300 330)"><ellipse cx="-7" cy="0" rx="8" ry="6" fill="#FF8FAB"/><ellipse cx="7" cy="0" rx="8" ry="6" fill="#FF8FAB"/><rect x="-1.5" y="-6" width="3" height="12" rx="1.5" fill="#5C3D2E"/></g>';
  s += '<g transform="translate(110 400) scale(.8)"><ellipse cx="-7" cy="0" rx="8" ry="6" fill="#FFD43B"/><ellipse cx="7" cy="0" rx="8" ry="6" fill="#FFD43B"/><rect x="-1.5" y="-6" width="3" height="12" rx="1.5" fill="#5C3D2E"/></g>';
  return svg(s);
}

/* ---------- 6. 보름달 밤 ---------- */
function night() {
  var r = R(66), s = '<defs>' + grad('ni1', [[0, '#13203F'], [0.6, '#2A4374'], [1, '#3D5A8F']]) + '</defs>';
  s += '<rect width="400" height="860" fill="url(#ni1)"/>';
  for (var i = 0; i < 70; i++) s += '<circle class="tw" style="animation-delay:' + (r() * 3).toFixed(2) + 's" cx="' + (r() * 400).toFixed(0) + '" cy="' + (r() * 560).toFixed(0) + '" r="' + (0.8 + r() * 1.6).toFixed(1) + '" fill="#fff"/>';
  s += '<circle cx="300" cy="160" r="100" fill="#FFF3BF" opacity=".12"/><circle cx="300" cy="160" r="70" fill="#FFF3BF" opacity=".18"/>';
  s += '<circle cx="300" cy="160" r="52" fill="#FFF4C7"/><circle cx="285" cy="150" r="9" fill="#F3E3A0" opacity=".6"/><circle cx="315" cy="175" r="6" fill="#F3E3A0" opacity=".6"/>';
  s += '<path d="M0 560 L80 470 L140 520 L210 450 L290 530 L350 480 L400 520 V860 H0Z" fill="#22345E"/>';
  s += '<path d="M0 640 C100 600 200 630 300 610 C340 602 370 610 400 606 V860 H0Z" fill="#1B2A4C"/>';
  s += hanok(110, 660, 0.9, '#2A3555', '#111A33', false).replace(/#E9D3B0/g, '#FFD43B').replace(/#F3E3C6/g, '#FFE066');
  s += choga(290, 672, 0.85).replace(/#F7EEDC/, '#2E3A5C').replace(/#D9A84E/, '#3B3A40').replace(/#F1DFC0/g, '#FFD43B').replace(/#C9A37A/, '#5A4630');
  s += '<path d="M0 712 C120 690 260 720 400 700 V860 H0Z" fill="#16223F"/>';
  for (i = 0; i < 12; i++) s += '<circle class="ff" style="animation-delay:' + (r() * 3).toFixed(2) + 's" cx="' + (r() * 400).toFixed(0) + '" cy="' + (600 + r() * 220).toFixed(0) + '" r="2.4" fill="#FFF59D"/>';
  return svg(s);
}

ART.THEMES = [
  { id: 'spring', name: '벚꽃길', ic: '🌸', fx: 'petal', draw: spring },
  { id: 'summer', name: '여름 바다', ic: '🌊', fx: '', draw: summer },
  { id: 'autumn', name: '단풍 산', ic: '🍁', fx: 'leaf', draw: autumn },
  { id: 'winter', name: '눈 오는 마을', ic: '⛄', fx: 'snow', draw: winter },
  { id: 'field', name: '유채꽃 들판', ic: '🌼', fx: 'petal2', draw: field },
  { id: 'night', name: '보름달 밤', ic: '🌕', fx: 'fly', draw: night }
];
var cache = {};
ART.scene = function (i) { if (!cache[i]) cache[i] = ART.THEMES[i].draw(); return cache[i]; };

/* ---------- 친구 (강아지 · 고양이) ---------- */
ART.PETS = {
  dog: { name: '복실이', kind: '강아지' },
  cat: { name: '나비', kind: '고양이' }
};
ART.ACC = [
  { id: 'ribbon', name: '빨간 리본', ic: '🎀', need: 3, slot: 'head' },
  { id: 'flower', name: '꽃핀', ic: '🌼', need: 10, slot: 'head' },
  { id: 'bowtie', name: '나비넥타이', ic: '👔', need: 20, slot: 'neck' },
  { id: 'hat', name: '밀짚모자', ic: '👒', need: 30, slot: 'head' },
  { id: 'scarf', name: '목도리', ic: '🧣', need: 50, slot: 'neck' },
  { id: 'wreath', name: '꽃 화관', ic: '💐', need: 80, slot: 'head' },
  { id: 'glasses', name: '동그란 안경', ic: '👓', need: 120, slot: 'face' },
  { id: 'crown', name: '금빛 왕관', ic: '👑', need: 200, slot: 'head' },
  { id: 'santa', name: '산타 모자', ic: '🎅', need: 1, slot: 'head', month: 12 }
];
ART.SLOTS = [{ id: 'head', name: '머리', ic: '🎩' }, { id: 'face', name: '얼굴', ic: '👓' }, { id: 'neck', name: '목', ic: '🧣' }];
ART.accOpen = function (a, n) { return n >= a.need && (!a.month || new Date().getMonth() + 1 === a.month); };
ART.accById = function (id) { for (var i = 0; i < ART.ACC.length; i++) if (ART.ACC[i].id === id) return ART.ACC[i]; return null; };
function acc(id) {
  if (id === 'ribbon') return '<g transform="translate(88 24) rotate(18)"><path d="M0 0 L-16 -10 L-16 10Z" fill="#F03E3E" stroke="#B02525" stroke-width="1.5"/><path d="M0 0 L16 -10 L16 10Z" fill="#F03E3E" stroke="#B02525" stroke-width="1.5"/><circle r="4.5" fill="#C92A2A"/></g>';
  if (id === 'flower') return '<g transform="translate(33 27)">' + [0, 72, 144, 216, 288].map(function (a) { return '<ellipse cx="0" cy="-7" rx="5" ry="7.5" transform="rotate(' + a + ')" fill="#FFD43B" stroke="#F59F00" stroke-width="1"/>'; }).join('') + '<circle r="4.5" fill="#F76707"/></g>';
  if (id === 'hat') return '<g><ellipse cx="60" cy="27" rx="48" ry="10" fill="#E9C46A" stroke="#B8902E" stroke-width="2"/><path d="M36 27 Q38 2 60 1 Q82 2 84 27Z" fill="#F1D17E" stroke="#B8902E" stroke-width="2"/><path d="M37 21 Q60 26 83 21 L84 27 Q60 31 36 27Z" fill="#E03131"/></g>';
  if (id === 'scarf') return '<g><path d="M30 84 Q60 100 90 84 L92 94 Q60 110 28 94Z" fill="#E03131" stroke="#A61E1E" stroke-width="1.5"/><path d="M36 88 L38 98 M48 92 L49 102 M60 94 L60 104 M72 92 L71 102 M84 88 L82 98" stroke="#fff" stroke-width="2.5" opacity=".8"/><path d="M76 96 L86 122 L74 124 L68 98Z" fill="#E03131" stroke="#A61E1E" stroke-width="1.5"/></g>';
  if (id === 'glasses') return '<g fill="rgba(255,255,255,.25)" stroke="#3B2A22" stroke-width="2.5"><circle cx="46" cy="54" r="10"/><circle cx="74" cy="54" r="10"/><path d="M56 53 Q60 50 64 53" fill="none"/></g>';
  if (id === 'crown') return '<g><path d="M40 22 L44 2 L52 14 L60 -2 L68 14 L76 2 L80 22Z" fill="#FCC419" stroke="#E67700" stroke-width="2" stroke-linejoin="round"/><circle cx="60" cy="14" r="3" fill="#F03E3E"/><circle cx="48" cy="16" r="2.2" fill="#228BE6"/><circle cx="72" cy="16" r="2.2" fill="#40C057"/></g>';
  if (id === 'bowtie') return '<g transform="translate(60 96)"><path d="M0 0 L-17 -9 L-17 9Z" fill="#1864AB" stroke="#0B3D73" stroke-width="1.5" stroke-linejoin="round"/><path d="M0 0 L17 -9 L17 9Z" fill="#1864AB" stroke="#0B3D73" stroke-width="1.5" stroke-linejoin="round"/><circle cx="-11" cy="-2" r="1.6" fill="#fff"/><circle cx="-8" cy="4" r="1.6" fill="#fff"/><circle cx="11" cy="-2" r="1.6" fill="#fff"/><circle cx="8" cy="4" r="1.6" fill="#fff"/><rect x="-4" y="-5" width="8" height="10" rx="3" fill="#0B3D73"/></g>';
  if (id === 'santa') return '<g><path d="M30 32 C36 6 64 -6 88 4 C100 10 106 22 105 31 L97 31 C95 24 91 19 85 17 C89 23 91 28 91 32Z" fill="#E03131" stroke="#A61E1E" stroke-width="1.5" stroke-linejoin="round"/><path d="M25 32 Q60 20 95 32 L95 41 Q60 29 25 41Z" fill="#fff" stroke="#DEE2E6" stroke-width="1.5"/><circle cx="101" cy="33" r="7" fill="#fff" stroke="#DEE2E6" stroke-width="1.5"/></g>';
  if (id === 'wreath') {
    var g = '<g>', pts = [[-160, '#FF8FAB'], [-140, '#FFD43B'], [-120, '#FFFFFF'], [-100, '#FF8FAB'], [-80, '#FFD43B'], [-60, '#FFFFFF'], [-40, '#FF8FAB'], [-20, '#FFD43B']];
    pts.forEach(function (pt) {
      var an = pt[0], r = an * Math.PI / 180, x = 60 + 35 * Math.cos(r), y = 56 + 35 * Math.sin(r);
      g += '<ellipse cx="' + (x + 4).toFixed(1) + '" cy="' + (y + 3).toFixed(1) + '" rx="5" ry="2.6" fill="#51CF66" transform="rotate(' + (an + 90) + ' ' + (x + 4).toFixed(1) + ' ' + (y + 3).toFixed(1) + ')"/>';
      for (var q = 0; q < 5; q++) { var t = q * 72 * Math.PI / 180; g += '<circle cx="' + (x + 4.2 * Math.cos(t)).toFixed(1) + '" cy="' + (y + 4.2 * Math.sin(t)).toFixed(1) + '" r="3.4" fill="' + pt[1] + '" stroke="#E599B0" stroke-width=".6"/>'; }
      g += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="2.2" fill="#F59F00"/>';
    });
    return g + '</g>';
  }
  return '';
}
ART.pet = function (kind, accIn) {
  var ids = [];
  if (typeof accIn === 'string') { if (accIn) ids = [accIn]; }
  else if (accIn && typeof accIn.length === 'number') ids = accIn.slice();
  else if (accIn) ids = [accIn.neck, accIn.face, accIn.head].filter(Boolean);
  var rank = { neck: 0, face: 1, head: 2 };
  ids.sort(function (x, y) { var A = ART.accById(x), B = ART.accById(y); return (A ? rank[A.slot] : 0) - (B ? rank[B.slot] : 0); });
  var dog = kind !== 'cat', line = '#5C3D2E';
  var head = dog ? '#FFF4E0' : '#F7B267', body = dog ? '#FFF4E0' : '#F7B267', ear = dog ? '#B07A50' : '#F7B267';
  var s = '<svg class="pet" viewBox="0 0 120 132" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';
  // 꼬리
  s += dog ? '<path class="tail dogtail" d="M82 104 C98 102 106 90 100 78" stroke="' + line + '" stroke-width="10" fill="none" stroke-linecap="round"/><path class="tail dogtail" d="M82 104 C98 102 106 90 100 78" stroke="#B07A50" stroke-width="6" fill="none" stroke-linecap="round"/>'
    : '<path class="tail cattail" d="M84 110 C110 112 114 86 102 72" stroke="' + line + '" stroke-width="11" fill="none" stroke-linecap="round"/><path class="tail cattail" d="M84 110 C110 112 114 86 102 72" stroke="#F7B267" stroke-width="7" fill="none" stroke-linecap="round"/>';
  // 몸
  s += '<ellipse cx="60" cy="106" rx="28" ry="22" fill="' + body + '" stroke="' + line + '" stroke-width="2.5"/>';
  s += '<ellipse cx="60" cy="110" rx="15" ry="13" fill="' + (dog ? '#FFFFFF' : '#FFF3E2') + '"/>';
  if (dog) s += '<ellipse cx="78" cy="100" rx="7" ry="6" fill="#D9A877"/>';
  s += '<ellipse cx="48" cy="126" rx="8.5" ry="5.5" fill="' + body + '" stroke="' + line + '" stroke-width="2.2"/><ellipse cx="72" cy="126" rx="8.5" ry="5.5" fill="' + body + '" stroke="' + line + '" stroke-width="2.2"/>';
  // 고양이 귀 (머리 뒤)
  if (!dog) s += '<path d="M28 40 L30 8 L54 24Z" fill="' + ear + '" stroke="' + line + '" stroke-width="2.5" stroke-linejoin="round"/><path d="M33 33 L34 16 L47 25Z" fill="#FFB3B3"/>' +
    '<path d="M92 40 L90 8 L66 24Z" fill="' + ear + '" stroke="' + line + '" stroke-width="2.5" stroke-linejoin="round"/><path d="M87 33 L86 16 L73 25Z" fill="#FFB3B3"/>';
  // 머리
  s += '<circle cx="60" cy="56" r="36" fill="' + head + '" stroke="' + line + '" stroke-width="2.5"/>';
  if (dog) s += '<ellipse cx="75" cy="52" rx="12" ry="11" fill="#E2B88E" opacity=".85"/>';
  else s += '<path d="M52 24 L54 34 M60 22 L60 33 M68 24 L66 34" stroke="#D9822B" stroke-width="3.5" stroke-linecap="round"/><path d="M26 58 L36 60 M26 66 L36 66 M94 58 L84 60 M94 66 L84 66" stroke="#D9822B" stroke-width="3" stroke-linecap="round"/>';
  // 개 귀 (머리 앞으로 늘어짐)
  if (dog) s += '<path d="M30 30 C14 34 12 58 22 70 C30 72 34 60 36 46Z" fill="' + ear + '" stroke="' + line + '" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M90 30 C106 34 108 58 98 70 C90 72 86 60 84 46Z" fill="' + ear + '" stroke="' + line + '" stroke-width="2.5" stroke-linejoin="round"/>';
  // 주둥이, 볼
  s += '<ellipse cx="60" cy="71" rx="15" ry="11" fill="' + (dog ? '#FFFFFF' : '#FFF3E2') + '"/>';
  s += '<ellipse cx="37" cy="70" rx="6" ry="4" fill="#FF8FA3" opacity=".55"/><ellipse cx="83" cy="70" rx="6" ry="4" fill="#FF8FA3" opacity=".55"/>';
  // 눈 (기본 / 웃음 / 아이고)
  s += '<g class="e-open"><circle cx="46" cy="55" r="5.2" fill="#2B1D16"/><circle cx="74" cy="55" r="5.2" fill="#2B1D16"/><circle cx="47.8" cy="53" r="1.9" fill="#fff"/><circle cx="75.8" cy="53" r="1.9" fill="#fff"/></g>';
  s += '<g class="e-happy" fill="none" stroke="#2B1D16" stroke-width="3.2" stroke-linecap="round"><path d="M40 57 Q46 48 52 57"/><path d="M68 57 Q74 48 80 57"/></g>';
  s += '<g class="e-oops" fill="none" stroke="#2B1D16" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M41 51 L50 56 L41 61"/><path d="M79 51 L70 56 L79 61"/></g>';
  // 코
  s += dog ? '<ellipse cx="60" cy="65" rx="6.5" ry="4.8" fill="#3B2A22"/><ellipse cx="58" cy="63.5" rx="2" ry="1.2" fill="#fff" opacity=".7"/>'
    : '<path d="M56 64 H64 L60 69Z" fill="#F06595" stroke="#C2255C" stroke-width="1" stroke-linejoin="round"/>';
  if (!dog) s += '<g stroke="#5C3D2E" stroke-width="1.4" stroke-linecap="round" opacity=".7"><path d="M44 70 L28 67 M44 74 L29 76 M76 70 L92 67 M76 74 L91 76"/></g>';
  // 입
  s += '<path class="m-smile" d="' + (dog ? 'M53 73 Q60 80 67 73' : 'M53 72 Q56.5 77 60 72 Q63.5 77 67 72') + '" fill="none" stroke="#2B1D16" stroke-width="2.4" stroke-linecap="round"/>';
  s += '<g class="m-open"><path d="M51 71 Q60 88 69 71 Z" fill="#8C2F39"/><path d="M55 78 Q60 86 65 78 Q60 81 55 78Z" fill="#FF8FA3"/></g>';
  s += '<ellipse class="m-o" cx="60" cy="76" rx="3.6" ry="4.2" fill="#8C2F39"/>';
  s += '<path class="sweat" d="M95 30 Q101 40 95 45 Q89 40 95 30Z" fill="#74C0FC" stroke="#339AF0" stroke-width="1"/>';
  s += '<g class="hearts" fill="#FF6B8A"><path d="M14 30 c-4 -6 -12 -2 -8 4 l8 8 l8 -8 c4 -6 -4 -10 -8 -4z"/><path d="M106 18 c-3 -4.5 -9 -1.5 -6 3 l6 6 l6 -6 c3 -4.5 -3 -7.5 -6 -3z"/></g>';
  ids.forEach(function (id) { s += acc(id); });
  s += '</svg>';
  return s;
};
window.ART = ART;
})();
