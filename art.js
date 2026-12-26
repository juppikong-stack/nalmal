/* 두뇌튼튼 낱말놀이 — 그림 (단계 배경 16가지와 첫 화면 달마다 배경 12가지, 강아지·고양이 친구)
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
(function () {
/* ---------- 새 배경 10가지 ---------- */
function sky(id, st) { return '<defs>' + grad(id, st) + '</defs><rect width="400" height="860" fill="url(#' + id + ')"/>'; }
function P(d, f, x) { return '<path d="' + d + '" fill="' + f + '"' + (x || '') + '/>'; }
function LN(d, c, w, x) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (x || '') + '/>'; }
function C(x, y, r, f, x2) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (x2 || '') + '/>'; }
function E(x, y, a, b, f, x2) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '"' + (x2 || '') + '/>'; }
function G(x, y, s, inner, rot) { return '<g transform="translate(' + (+x).toFixed(1) + ' ' + (+y).toFixed(1) + ') scale(' + (+s).toFixed(2) + ')' + (rot ? ' rotate(' + rot + ')' : '') + '">' + inner + '</g>'; }
function petals(n, rx, ry, d, f) { var s = '', i; for (i = 0; i < n; i++) s += '<ellipse cy="-' + d + '" rx="' + rx + '" ry="' + ry + '" transform="rotate(' + (i * 360 / n) + ')" fill="' + f + '"/>'; return s; }

function sunflower() { // 해바라기 언덕
  var r = R(21), i, k, x, y, z, s = sky('sf1', [[0, '#7CC8F2'], [.6, '#D9F1FB'], [1, '#FFF6D6']]) + cloud(90, 190, 1, .95) + cloud(310, 260, .8, .9);
  s += P('M0 560 Q90 505 200 545 T400 520 V860 H0Z', '#A9D383') + P('M0 610 Q120 570 240 600 T400 585 V860 H0Z', '#86BF5E');
  s += G(318, 520, .95, '<path d="M-17 48 L-11 -20 H11 L17 48Z" fill="#FFF7E8" stroke="#C9A37A" stroke-width="2"/><path d="M-15 -18 Q0 -44 15 -18Z" fill="#D9574A"/><rect x="-6" y="24" width="12" height="24" rx="6" fill="#9B6B47"/>' + G(0, -14, 1, [0, 90, 180, 270].map(function (a) { return '<rect x="-5" y="-46" width="10" height="42" rx="2" fill="#fff" stroke="#C9A37A" stroke-width="1.5" transform="rotate(' + (a + 24) + ')"/>'; }).join('') + C(0, 0, 5, '#9B6B47')));
  for (k = 0; k < 5; k++) for (i = 0; i < 9 - k; i++) {
    z = .34 + k * .2; x = (i + .5 + (k % 2 ? .3 : -.1)) * 400 / (8.6 - k) + r() * 12 - 6; y = 622 + k * 48 + r() * 10;
    s += LN('M' + x.toFixed(0) + ' ' + y.toFixed(0) + ' v' + (110 * z).toFixed(0), '#4E8F3A', 5 * z) + G(x + 11 * z, y + 48 * z, z, '<path d="M-11 6 Q8 -20 32 -8 Q18 14 -11 6Z" fill="#5DA544"/>') + G(x, y, z, petals(14, 6, 14, 21, '#FFC421') + petals(14, 4, 10, 18, '#FFDB57') + C(0, 0, 15, '#7A4A22') + C(0, 0, 9, '#5E3615'), r() * 20);
  }
  return svg(s);
}
function lotus() { // 연꽃 연못
  var r = R(5), i, x, y, z, s = sky('lt1', [[0, '#BFE6EE'], [.6, '#F3FBEF'], [1, '#DDF3E2']]) + cloud(300, 200, .9, .8) + cloud(80, 270, .7, .7);
  s += P('M0 545 Q70 470 150 520 Q230 455 310 515 Q360 480 400 505 V640 H0Z', '#A8D3B5') + P('M0 585 Q100 550 200 575 T400 560 V660 H0Z', '#7DBB87') + '<rect y="608" width="400" height="252" fill="#7FCBCB"/><rect y="608" width="400" height="60" fill="#A5DDD8" opacity=".6"/>';
  s += G(292, 556, 1.25, '<path d="M-34 44 V4 M34 44 V4 M-12 44 V4 M12 44 V4" stroke="#B5452F" stroke-width="5"/><rect x="-42" y="26" width="84" height="7" fill="#C9694F"/><rect x="-46" y="42" width="92" height="8" rx="2" fill="#8D5B3A"/><path d="M-60 4 Q-46 0 -30 -20 Q-10 -36 0 -48 Q10 -36 30 -20 Q46 0 60 4 Q0 14 -60 4Z" fill="#4E6472"/>' + C(0, -49, 5, '#E0A93B'));
  for (i = 0; i < 9; i++) s += LN('M' + (r() * 350).toFixed(0) + ' ' + (640 + r() * 200).toFixed(0) + ' q14 -5 28 0 t28 0', '#fff', 2.4, ' opacity=".55"');
  for (i = 0; i < 17; i++) { y = 640 + i * 13; z = .5 + i * .055; x = (i * 149 + 40) % 420 - 5; s += G(x, y, z, E(0, 0, 40, 14, '#3F9B5B') + E(0, -2, 36, 11, '#5DB873') + '<path d="M0 -2 L38 -7 L36 4Z" fill="#7FCBCB"/>'); }
  [[70, 678, .75], [215, 700, .8], [345, 725, 1], [120, 765, 1.25], [262, 800, 1.2], [30, 835, 1.1]].forEach(function (p) {
    s += G(p[0], p[1], p[2], [-62, 62, -38, 38, -16, 16, 0].map(function (a, n) { return '<path d="M0 8 Q-13 -14 0 -40 Q13 -14 0 8Z" transform="rotate(' + a + ' 0 8)" fill="' + ['#F28DB2', '#F28DB2', '#F7A8C4', '#F7A8C4', '#FBC4D7', '#FBC4D7', '#FFDCE8'][n] + '"/>'; }).join('') + E(0, 8, 9, 5, '#FFD75E'));
  });
  return svg(s);
}
function hydrangea() { // 수국 정원
  var r = R(31), cs = [['#7FA8EA', '#9DBDF2', '#6A92DB'], ['#B79AE8', '#CBB4F1', '#A282DB'], ['#F29BC1', '#F8B9D3', '#E681AE'], ['#8FD0E8', '#B4E2F2', '#74BEDB']], i, k, s = sky('hy1', [[0, '#C9DDF0'], [.6, '#EEF5FA'], [1, '#E3F1DC']]) + cloud(90, 200, 1.1, .9) + cloud(300, 250, 1, .9);
  s += P('M0 560 Q110 510 220 550 T400 535 V860 H0Z', '#B9DBA8') + hanok(110, 556, .95, '#FBF3E4', '#5C6B78') + P('M0 610 Q200 580 400 605 V860 H0Z', '#9CCB86') + P('M165 860 Q212 740 196 604 H214 Q240 740 268 860Z', '#EADFCB');
  for (i = 0; i < 6; i++) s += E(212 + (i % 2 ? 9 : -7) , 640 + i * 38, 11 + i * 2.6, 5 + i, '#CDBFA8');
  function bush(x, y, z, c) {
    var h = '', j; for (j = 0; j < 7; j++) h += '<path d="M0 10 Q' + (-30 + j * 10) + ' -10 ' + (-54 + j * 18) + ' ' + (18 - Math.abs(j - 3) * -4) + ' Q' + (-20 + j * 7) + ' 30 0 10Z" fill="' + (j % 2 ? '#4C9A55' : '#3E8748') + '"/>';
    for (j = 0; j < 34; j++) { var a = r() * 6.28, d = Math.sqrt(r()) * 27; h += G(Math.cos(a) * d, -8 + Math.sin(a) * d * .85, .95 + r() * .3, '<path d="M0 0 Q-8 -8 0 -9 Q8 -8 0 0 Q8 8 9 0 Q8 -8 0 0 Q8 8 0 9 Q-8 8 0 0 Q-8 8 -9 0 Q-8 -8 0 0Z" fill="' + c[Math.floor(r() * 3)] + '"/><circle r="1.6" fill="#fff"/>', Math.floor(r() * 90)); }
    return G(x, y, z, h);
  }
  for (k = 0; k < 4; k++) [[-1, 158 - k * 9], [-1, 88 - k * 14], [-1, 18 - k * 6], [1, 252 + k * 10], [1, 322 + k * 14], [1, 390 + k * 6]].forEach(function (p, n) { s += bush(p[1], 640 + k * 56 + (n % 3) * 10, .62 + k * .2, cs[(n + k) % 4]); });
  return svg(s);
}
function tea() { // 초록 차밭
  var i, s = sky('te1', [[0, '#A9DDF3'], [.55, '#EAF8F2'], [1, '#F6FBE0']]) + C(80, 180, 40, '#FFF3B8') + cloud(280, 200, 1, .95) + cloud(120, 290, .7, .8);
  s += P('M0 540 Q80 440 170 510 Q260 430 400 520 V860 H0Z', '#B4DCC3') + P('M0 580 Q130 500 270 560 T400 545 V860 H0Z', '#93CB97');
  var cl = ['#79BC63', '#5FA84E'];
  for (i = 0; i < 9; i++) { var y = 585 + i * 32, b = 26 + i * 3; s += P('M-10 ' + (y + 30) + ' Q120 ' + (y - 42) + ' 260 ' + y + ' T410 ' + (y - 14) + ' V' + (y + 70) + ' H-10Z', '#C9B98C') + P('M-10 ' + (y + 34) + ' Q120 ' + (y - 36) + ' 260 ' + (y + 5) + ' T410 ' + (y - 8) + ' v' + b + ' Q340 ' + (y + b + 14) + ' 260 ' + (y + b + 2) + ' T-10 ' + (y + b + 30) + 'Z', cl[i % 2]) + LN('M-10 ' + (y + 38) + ' Q120 ' + (y - 32) + ' 260 ' + (y + 9) + ' T410 ' + (y - 4), '#A6DA84', 5); }
  [[330, 520, .8], [366, 526, 1], [30, 545, .8]].forEach(function (p) { s += pine(p[0], p[1], p[2]); });
  s += G(96, 668, 1.15, '<path d="M-15 40 Q-16 6 0 2 Q16 6 15 40Z" fill="#E98A9E"/><path d="M-13 14 Q-24 24 -14 32 M13 14 Q24 24 14 32" stroke="#F6D2B0" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cy="37" rx="19" ry="9" fill="#C89455"/><ellipse cy="33" rx="16" ry="6" fill="#6DB457"/><circle cy="-3" r="12" fill="#F6D2B0"/><circle cx="-4" cy="-1" r="1.6" fill="#3b2a1c"/><circle cx="5" cy="-1" r="1.6" fill="#3b2a1c"/><path d="M-3 4 Q1 7 5 4" stroke="#C0392B" stroke-width="1.6" fill="none"/><path d="M-24 -9 Q0 -34 24 -9 Q0 -3 -24 -9Z" fill="#E7C27D"/>');
  return svg(s);
}
function bamboo() { // 대나무 숲
  var r = R(8), i, x, w, y, s = sky('bb1', [[0, '#DDF3CF'], [.6, '#F5FBE4'], [1, '#CFE8B4']]) + C(200, 330, 170, '#FFFFF0', ' opacity=".75"');
  function stalk(x, w, c1, c2) { var h = '<rect x="' + x + '" y="0" width="' + w + '" height="860" fill="' + c1 + '"/><rect x="' + (x + w * .18) + '" y="0" width="' + w * .2 + '" height="860" fill="' + c2 + '"/>', y; for (y = 30 + r() * 60; y < 860; y += 74 + w) h += '<rect x="' + (x - 1.5) + '" y="' + y.toFixed(0) + '" width="' + (w + 3) + '" height="4" rx="2" fill="#4B7F3C"/>'; return h; }
  function leaf(x, y, z, d) { return G(x, y, z, [0, 28, 56, -24].map(function (a, n) { return '<path d="M0 0 Q20 -9 46 2 Q20 9 0 0Z" fill="' + ['#5BA548', '#79BC5E', '#4C9440', '#8CCB70'][n] + '" transform="scale(' + d + ' 1) rotate(' + a + ')"/>'; }).join('')); }
  for (i = 0; i < 13; i++) s += '<g opacity=".45">' + stalk(i * 32 + r() * 12, 7, '#A9D18C', '#C3E2AA') + '</g>';
  s += P('M0 650 Q200 612 400 650 V860 H0Z', '#A5CF7F') + P('M120 860 Q190 740 192 634 H212 Q222 740 300 860Z', '#EFE2C2');
  [[8, 17], [44, 12], [82, 9], [302, 9], [334, 13], [372, 18]].forEach(function (p) { s += stalk(p[0], p[1], '#7DB85F', '#A4D583'); });
  for (i = 0; i < 26; i++) { x = i % 2 ? r() * 105 : 295 + r() * 105; s += leaf(x, 60 + i * 27, .8 + r() * .5, i % 2 ? 1 : -1); }
  for (i = 0; i < 8; i++) s += LN('M' + (i % 2 ? 60 + i * 10 : 330 - i * 10) + ' ' + (700 + i * 18) + ' l-5 -15 m5 15 l1 -19 m-1 19 l7 -14', '#6FAE4F', 3);
  s += G(306, 742, 1.15, '<path d="M-26 34 Q-30 -4 0 -6 Q30 -4 26 34Z" fill="#fff"/>' + C(0, -20, 23, '#fff') + C(-18, -38, 8, '#2F3A35') + C(18, -38, 8, '#2F3A35') + '<ellipse cx="-9" cy="-20" rx="6" ry="8" fill="#2F3A35" transform="rotate(20 -9 -20)"/><ellipse cx="9" cy="-20" rx="6" ry="8" fill="#2F3A35" transform="rotate(-20 9 -20)"/>' + C(-8, -21, 2, '#fff') + C(8, -21, 2, '#fff') + E(0, -12, 4, 3, '#2F3A35') + '<path d="M-26 4 Q0 -8 26 4 Q24 18 12 10 Q0 6 -12 10 Q-24 18 -26 4Z" fill="#2F3A35"/>' + E(-15, 34, 11, 9, '#2F3A35') + E(15, 34, 11, 9, '#2F3A35'));
  return svg(s);
}
function rice() { // 황금 들녘
  var r = R(14), i, k, x, y, z, s = sky('ri1', [[0, '#6FBCEB'], [.6, '#CDEBF8'], [1, '#FFF3CF']]) + cloud(100, 180, .9) + cloud(300, 240, 1.1) + cloud(180, 330, .6, .8);
  s += P('M0 540 Q70 450 160 515 Q250 440 330 505 Q370 480 400 500 V700 H0Z', '#8DB98A') + P('M0 580 Q200 545 400 575 V700 H0Z', '#B7C96F') + choga(82, 560, .85) + choga(150, 570, .6) + puff(r, 30, 555, 8, 18, 13, ['#D98E3A', '#E7A74C', '#C97B2E']);
  s += P('M0 600 Q200 585 400 600 V860 H0Z', '#F0C04A') + P('M0 660 Q200 640 400 662 V860 H0Z', '#E9B23A') + P('M0 740 Q200 715 400 742 V860 H0Z', '#DDA02B') + LN('M0 658 Q200 638 400 660 M0 738 Q200 713 400 740', '#9CB552', 7);
  for (k = 0; k < 5; k++) for (i = 0; i < 15; i++) { z = .5 + k * .17; x = i * 29 + r() * 14 - 8; y = 640 + k * 48 + r() * 10; s += G(x, y, z, LN('M0 24 Q0 0 10 -14 M0 24 Q-2 4 -10 -8 M0 24 Q4 6 17 -4', '#C58A1E', 2.4) + E(13, -15, 3.4, 8, '#FFDF7E', ' transform="rotate(55 13 -15)"') + E(-13, -8, 3.2, 7.5, '#FFDF7E', ' transform="rotate(-55 -13 -8)"') + E(20, -3, 3.2, 7, '#FFDF7E', ' transform="rotate(70 20 -3)"')); }
  s += G(300, 650, 1.35, '<path d="M0 74 V-6 M-42 8 H42" stroke="#8A5A33" stroke-width="6" stroke-linecap="round"/><path d="M-38 -2 H38 V17 H17 L21 52 H-21 L-17 17 H-38Z" fill="#4F86C6"/><path d="M0 -2 V52" stroke="#3A6CA5" stroke-width="2"/><rect x="-12" y="26" width="12" height="12" fill="#F2B84B"/>' + C(0, -17, 15, '#FBE6C3') + C(-5, -18, 2, '#3b2a1c') + C(5, -18, 2, '#3b2a1c') + '<path d="M-5 -11 Q0 -7 5 -11" stroke="#C0392B" stroke-width="2" fill="none"/><path d="M-27 -24 Q0 -52 27 -24 Q0 -18 -27 -24Z" fill="#D9A84E"/>');
  [[120, 420], [150, 405], [230, 430]].forEach(function (p) { s += LN('M' + p[0] + ' ' + p[1] + ' q7 -8 13 0 q7 -8 13 0', '#5B5148', 2.4); });
  return svg(s);
}
function cosmos() { // 코스모스 길
  var r = R(17), c = ['#F27FB0', '#F9B2D0', '#FFFFFF', '#D9488B', '#F598C1'], i, x, y, z, s = sky('cs1', [[0, '#5FB1E8'], [.6, '#C3E6F8'], [1, '#FDEFF4']]) + cloud(90, 200, .9) + cloud(290, 170, .7) + cloud(320, 310, 1, .9);
  s += P('M0 560 Q120 490 240 545 T400 520 V860 H0Z', '#9CC98F') + P('M0 605 Q200 575 400 602 V860 H0Z', '#83B86B') + P('M140 860 Q200 730 222 592 H236 Q262 730 300 860Z', '#F3E3C5');
  s += G(228, 640, .8, '<g fill="none" stroke="#39485A" stroke-width="4"><circle cx="-34" cy="20" r="22"/><circle cx="38" cy="20" r="22"/><path d="M-34 20 L-12 -10 L26 -10 L4 20Z M-12 -10 L4 20 M38 20 L24 -22 H34 M-17 -18 H-3" stroke="#E0533D" stroke-width="5"/></g><path d="M24 -20 h26 l-4 18 h-18Z" fill="#C89455"/>' + G(32, -24, .5, petals(8, 5, 9, 11, '#F27FB0') + C(0, 0, 5, '#FFD43B')) + G(44, -23, .45, petals(8, 5, 9, 11, '#fff') + C(0, 0, 5, '#FFD43B')));
  for (i = 0; i < 74; i++) { z = .38 + i * .0125; y = 615 + i * 3.1; var e = 150 - (y - 615) * .1; x = i % 2 ? r() * e : 400 - r() * e; s += LN('M' + x.toFixed(0) + ' ' + y.toFixed(0) + ' q' + (r() * 10 - 5).toFixed(0) + ' ' + (30 * z).toFixed(0) + ' 0 ' + (66 * z).toFixed(0), '#4F9A48', 2.4 * z) + G(x, y, z, petals(8, 5.6, 9.5, 11.5, c[Math.floor(r() * 5)]) + C(0, 0, 5.5, '#FFD43B'), Math.floor(r() * 45)); }
  [[110, 470, '#E8590C'], [292, 440, '#E03131']].forEach(function (p) { s += G(p[0], p[1], 1, '<path d="M-16 0 H14" stroke="' + p[2] + '" stroke-width="4" stroke-linecap="round"/><g fill="#fff" stroke="#8FB8CF" stroke-width="1.2" opacity=".9"><ellipse cx="6" cy="-9" rx="4" ry="11" transform="rotate(20 6 -9)"/><ellipse cx="6" cy="9" rx="4" ry="11" transform="rotate(-20 6 9)"/><ellipse cx="-1" cy="-8" rx="3.4" ry="10" transform="rotate(-14 -1 -8)"/><ellipse cx="-1" cy="8" rx="3.4" ry="10" transform="rotate(14 -1 8)"/></g>' + C(16, 0, 4.5, p[2]), -18); });
  return svg(s);
}
function persimmon() { // 감나무 마당
  var r = R(23), i, s = sky('pe1', [[0, '#8FCDEE'], [.6, '#E4F3F6'], [1, '#FFF0D6']]) + cloud(110, 190, 1) + cloud(260, 290, .7, .85);
  s += P('M0 550 Q110 470 210 530 T400 500 V700 H0Z', '#C9B877') + P('M0 580 Q200 545 400 575 V700 H0Z', '#D9A860') + hanok(128, 604, 1.6, '#FBF1DE', '#4F5B66') + '<rect y="648" width="400" height="212" fill="#EAD6B0"/>' + P('M0 690 Q200 670 400 692 V860 H0Z', '#E0C798');
  for (i = 0; i < 17; i++) s += E(i * 25, 652 + (i % 2) * 3, 15, 9, ['#A79C8C', '#BDB2A1', '#958A7B'][i % 3]);
  s += LN('M352 700 Q344 600 354 520 Q356 440 330 380 M352 560 Q300 510 262 492 M354 510 Q392 470 400 440 M344 440 Q300 420 280 392', '#7A5238', 13) + LN('M300 516 Q288 540 270 548 M318 470 Q290 455 270 456', '#7A5238', 6);
  for (i = 0; i < 30; i++) s += E(258 + r() * 142, 372 + r() * 190, 11, 6, ['#C9612B', '#E08A35', '#9DAE4A'][i % 3], ' transform="rotate(' + Math.floor(r() * 60 - 30) + ' 330 460)"');
  [[266, 500], [292, 468], [318, 520], [284, 402], [340, 392], [372, 452], [390, 500], [312, 432], [274, 556], [364, 544], [336, 486]].forEach(function (p) { s += G(p[0], p[1], 1.05, C(0, 0, 14, '#F4772A') + E(-5, -4, 4, 5, '#FBA35F') + '<path d="M-8 -11 Q0 -17 8 -11 Q0 -6 -8 -11Z" fill="#5E8B3A"/>'); });
  [[40, 742, 1.5], [82, 752, 1.25], [118, 760, 1], [20, 790, 1.7], [68, 798, 1.6], [116, 800, 1.3]].forEach(function (p) { s += jar(p[0], p[1], p[2]); });
  s += G(262, 770, 1.1, E(0, 12, 58, 18, '#C89455') + E(0, 8, 50, 13, '#E3B877') + [-30, -10, 12, 32, -20, 2, 23].map(function (x, n) { return C(x, n < 4 ? 8 : -5, 11, '#F4772A') + '<path d="M' + (x - 6) + ' ' + ((n < 4 ? 8 : -5) - 9) + ' q6 -5 12 0 q-6 4 -12 0Z" fill="#5E8B3A"/>'; }).join(''));
  return svg(s);
}
function sunrise() { // 해돋이 등대
  var i, r = R(9), s = sky('su1', [[0, '#6E9BD1'], [.35, '#F7B9A2'], [.62, '#FFD98A'], [1, '#FFE9B8']]);
  s += C(185, 560, 118, '#FFE9A8', ' opacity=".5"') + C(185, 560, 82, '#FFD15C', ' opacity=".7"') + C(185, 560, 54, '#FF7A45') + cloud(80, 260, .9, .6) + cloud(310, 330, .8, .55);
  s += '<rect y="566" width="400" height="294" fill="#3F86B5"/><rect y="566" width="400" height="60" fill="#6FA9CB" opacity=".7"/>';
  for (i = 0; i < 9; i++) s += '<rect x="' + (185 - 44 + i * 3 - r() * 16).toFixed(0) + '" y="' + (574 + i * 19) + '" width="' + (92 - i * 5 + r() * 22).toFixed(0) + '" height="7" rx="4" fill="#FFC36B" opacity="' + (.95 - i * .07).toFixed(2) + '"/>';
  for (i = 0; i < 16; i++) s += LN('M' + (r() * 370).toFixed(0) + ' ' + (612 + r() * 220).toFixed(0) + ' q12 -7 24 0 t24 0', '#A9D3E8', 2.6, ' opacity=".7"');
  s += P('M250 860 Q262 720 300 690 Q330 664 400 660 V860Z', '#6B5B55') + P('M292 700 Q330 668 400 664 V690 Q340 690 292 700Z', '#7FA65A') + P('M0 860 V800 Q40 780 80 806 Q120 820 130 860Z', '#5C4D48');
  s += G(344, 610, 1.25, '<path d="M-17 54 L-12 -34 H12 L17 54Z" fill="#fff"/><path d="M-15.600 30 L-14.300 8 H14.300 L15.600 30Z M-13 -14 L-12 -34 H12 L13 -14Z" fill="#E03131"/><rect x="-17" y="-40" width="34" height="7" rx="2" fill="#39485A"/><rect x="-9" y="-58" width="18" height="18" fill="#FFF3B0" stroke="#39485A" stroke-width="2.500"/><path d="M-13 -58 Q0 -76 13 -58Z" fill="#E03131"/><rect x="-5" y="36" width="10" height="18" rx="5" fill="#39485A"/>');
  s += G(82, 668, 1.2, '<path d="M-44 0 H44 Q36 24 24 24 H-26 Q-38 22 -44 0Z" fill="#fff"/><path d="M-41 8 H41 L38 14 H-38Z" fill="#2F6FB0"/><rect x="-12" y="-20" width="26" height="20" rx="3" fill="#F2B84B"/><rect x="-6" y="-14" width="9" height="8" fill="#DDF1FA"/><path d="M22 0 V-34 L36 -26 L22 -20" stroke="#8A5A33" stroke-width="3" fill="#E03131"/>');
  [[120, 440], [160, 420], [270, 450], [60, 480]].forEach(function (p) { s += LN('M' + p[0] + ' ' + p[1] + ' q9 -11 17 0 q8 -11 17 0', '#fff', 3.4); });
  return svg(s);
}
function kites() { // 연 날리는 언덕
  var i, s = sky('ki1', [[0, '#79C3F0'], [.6, '#DFF3FB'], [1, '#FFF9E2']]) + cloud(70, 250, .9) + cloud(330, 210, .8) + cloud(200, 390, 1, .85);
  s += P('M0 570 Q80 490 180 545 Q270 480 400 540 V860 H0Z', '#BFDDB0') + hanok(330, 578, .8, '#FBF3E4', '#5C6B78') + hanok(258, 588, .55, '#FBF3E4', '#6C7B88') + P('M0 640 Q140 575 270 625 T400 615 V860 H0Z', '#A3CF7C') + P('M0 740 Q200 690 400 745 V860 H0Z', '#8CC063');
  function kid(x, y, z, top, bot, girl) { return G(x, y, z, '<path d="' + (girl ? 'M-22 46 Q-20 10 0 8 Q20 10 22 46Z' : 'M-15 46 V20 H15 V46 H3 V30 H-3 V46Z') + '" fill="' + bot + '"/><path d="M-17 26 Q-18 2 0 0 Q18 2 17 26 Q0 32 -17 26Z" fill="' + top + '"/><path d="M-3 2 L3 14 M0 12 q-9 5 -5 14" stroke="#fff" stroke-width="3" fill="none"/><path d="M14 8 L32 -12" stroke="' + top + '" stroke-width="9" stroke-linecap="round"/>' + C(34, -14, 4.5, '#F9DBBB') + C(0, -14, 15, '#F9DBBB') + '<path d="M-16 -14 Q-16 -32 0 -32 Q16 -32 16 -14 Q8 -24 0 -24 Q-8 -24 -16 -14Z" fill="#3A2A20"/>' + (girl ? C(-17, -4, 5, '#3A2A20') + C(-17, 3, 3, '#E03131') : '') + C(-5, -13, 1.9, '#3b2a1c') + C(6, -13, 1.9, '#3b2a1c') + '<path d="M-4 -7 Q1 -3 6 -7" stroke="#C0392B" stroke-width="2" fill="none"/>'); }
  s += LN('M118 686 Q180 600 118 455 M232 700 Q330 590 318 420', '#8A8A8A', 1.5);
  s += kid(78, 706, 1.2, '#F2B632', '#E8557A', 1) + kid(192, 720, 1.2, '#3E86D0', '#F3E9DA', 0);
  s += G(112, 425, 1.25, '<rect x="-22" y="-28" width="44" height="56" fill="#fff" stroke="#B08860" stroke-width="2"/><path d="M-22 -28 H22 V-10 H-22Z" fill="#E03131"/><path d="M-22 28 H22 V12 H-22Z" fill="#1C7ED6"/>' + C(0, 1, 9, '#fff') + '<path d="M-22 -28 L22 28 M22 -28 L-22 28" stroke="#B08860" stroke-width="1"/>' + C(0, 1, 8, '#FFD43B'), -10);
  s += G(320, 385, 1.2, '<path d="M0 -32 L26 0 L0 32 L-26 0Z" fill="#FFD43B" stroke="#B08860" stroke-width="2"/><path d="M0 -32 L26 0 H-26Z" fill="#40C057"/><path d="M0 32 q-12 16 0 30 q12 14 0 30" stroke="#E8590C" stroke-width="5" fill="none"/><path d="M-26 0 q-14 10 -8 26 M26 0 q14 10 8 26" stroke="#E64980" stroke-width="4" fill="none"/>', 12);
  for (i = 0; i < 16; i++) s += G([14, 52, 128, 160, 236, 262, 300, 338, 372, 392, 30, 104, 148, 286, 324, 360][i], [778, 806, 790, 826, 800, 772, 822, 784, 812, 766, 836, 834, 762, 842, 756, 840][i], .7, petals(5, 4, 6, 6, i % 2 ? '#fff' : '#FFE066') + C(0, 0, 3.4, '#F59F00'));
  return svg(s);
}
/* ---------- 첫 화면 계절 배경 시안 12가지 ---------- */
function can(r, x, y, w, c, n) { // 겹겹이 풍성한 나뭇잎
  var s = '', k, i, a, d; for (k = 0; k < c.length; k++) for (i = 0; i < (n || 13); i++) { a = r() * 6.283; d = Math.sqrt(r()) * w * (.86 - k * .1); s += C((x + Math.cos(a) * d - k * w * .05).toFixed(1), (y + Math.sin(a) * d * .66 - k * w * .1).toFixed(1), (w * (.31 - k * .055) * (.7 + r() * .5)).toFixed(1), c[k]); } return s;
}
function trunk(x, y, h, w, c, d) { return P('M' + (x - w) + ' ' + y + ' Q' + (x - w * .3) + ' ' + (y - h * .4) + ' ' + (x - w * .5 + d * .5) + ' ' + (y - h) + ' h' + w + ' Q' + (x + w * .7) + ' ' + (y - h * .4) + ' ' + (x + w * 1.3) + ' ' + y + 'Z', c) + LN('M' + (x + w * .1) + ' ' + (y - h * .55) + ' q' + d + ' ' + (-h * .2) + ' ' + d * 2 + ' ' + (-h * .42) + ' M' + (x + w * .1) + ' ' + (y - h * .7) + ' q' + (-d * .7) + ' ' + (-h * .12) + ' ' + (-d * 1.5) + ' ' + (-h * .32), c, w * .6); }
function flip(inner) { return '<g transform="translate(400 0) scale(-1 1)">' + inner + '</g>'; }
function glow(x, y, a, c) { return C(x, y, a, c, ' opacity=".22"') + C(x, y, a * .74, c, ' opacity=".35"'); }
function mist(y, c) { return E(80, y, 190, 16, c || '#fff', ' opacity=".45"') + E(330, y + 10, 170, 14, c || '#fff', ' opacity=".4"'); }
function branch(r, fn) { // 위 구석에서 드리운 가지
  var b = [[20, 62], [52, 74], [84, 78], [112, 92], [136, 112], [40, 100], [62, 122], [16, 118], [30, 146], [96, 112]];
  return LN('M-10 44 Q50 60 96 84 T146 118 M34 66 Q50 100 66 128 M6 54 Q10 100 26 150', '#7A5546', 5) + b.map(function (p, i) { return fn(p[0], p[1], i); }).join('');
}
var BL = ['#FFD9E5', '#FFC2D4', '#FFB0C8', '#FFEAF0'];
function springA() { // 벚꽃 흐르는 시냇가
  var r = R(3), i, s = sky('qa', [[0, '#A9DBF5'], [.3, '#DDF0FB'], [.48, '#FFE9F0'], [1, '#F2F7DE']]) + glow(200, 300, 150, '#FFFFFF') + cloud(110, 200, .8, .9) + cloud(300, 170, .9, .9);
  s += P('M0 380 Q60 318 130 356 Q205 296 280 350 Q340 312 400 350 V470 H0Z', '#C9DFE3') + P('M0 402 Q110 356 210 388 T400 376 V470 H0Z', '#B9DDB9') + mist(398);
  for (i = 0; i < 9; i++) { var x = 14 + i * 47; s += '<rect x="' + (x - 2) + '" y="398" width="4" height="16" fill="#9B7462"/>' + can(r, x, 392, 21, ['#F5A9C2', '#FFC2D4', '#FFE1EA'], 7); }
  s += P('M0 412 Q200 398 400 412 V860 H0Z', '#BFE29D') + P('M186 408 H214 Q236 440 300 480 Q360 540 330 640 Q300 760 340 860 H60 Q100 760 70 640 Q40 540 100 480 Q164 440 186 408Z', '#9ADAEE') + P('M194 410 H206 Q222 450 250 500 Q290 600 250 860 H190 Q220 600 180 500 Q176 450 194 410Z', '#C9EEF8');
  s += '<path d="M146 426 Q200 376 254 426 L248 434 Q200 394 152 434Z" fill="#D9CDBB"/><path d="M146 426 Q200 376 254 426" stroke="#A8957D" stroke-width="4" fill="none"/>' + LN('M160 414 v-12 M180 404 v-13 M200 401 v-13 M220 404 v-13 M240 414 v-12 M156 403 Q200 370 244 403', '#A8957D', 3);
  s += trunk(40, 470, 150, 13, '#8A6152', 22) + can(r, 34, 300, 92, ['#EE9DB9', '#F9B4CA', '#FFCEDC', '#FFE8EF'], 16) + flip(trunk(34, 462, 160, 13, '#8A6152', 20) + can(r, 26, 286, 88, ['#EE9DB9', '#F9B4CA', '#FFCEDC', '#FFE8EF'], 16));
  for (i = 0; i < 46; i++) s += blossom(i % 2 ? r() * 105 : 295 + r() * 105, 235 + r() * 125, .85 + r() * .5, BL[i % 4], '#E8678A', r() * 70);
  s += branch(r, function (x, y) { return clusterBlossoms(r, x, y, 9, 17, 1.1); });
  for (i = 0; i < 60; i++) { var x2 = r() * 400, y2 = 440 + r() * 400; s += E(x2.toFixed(0), y2.toFixed(0), 3.6, 2, '#FFB7CD', ' transform="rotate(' + Math.floor(r() * 90) + ' ' + x2.toFixed(0) + ' ' + y2.toFixed(0) + ')"'); }
  return svg(s);
}
function springB() { // 제주 유채꽃과 돌담
  var r = R(6), i, x, y, z, s = sky('qb', [[0, '#6FC3F2'], [.36, '#CDEBFA'], [.48, '#F2FAFB'], [1, '#FFF3B0']]) + cloud(90, 210, .9) + cloud(300, 185, 1.05);
  s += P('M0 384 Q110 350 170 306 Q200 288 232 306 Q300 350 400 380 V420 H0Z', '#A9C8DC') + P('M186 296 Q200 288 216 296 L226 306 L212 302 L202 310 L190 302 L178 306Z', '#fff') + '<rect y="376" width="400" height="44" fill="#4FA9D6"/><rect y="376" width="400" height="12" fill="#86C9E6"/>' + G(292, 380, .42, '<path d="M-44 0 H44 Q36 24 24 24 H-26 Q-38 22 -44 0Z" fill="#fff"/><path d="M0 -4 V-64 L36 -8Z" fill="#fff"/>');
  s += P('M0 412 Q120 396 230 410 T400 402 V860 H0Z', '#F7D43A') + P('M0 412 Q120 396 230 410 T400 402 V418 Q300 414 230 424 T0 428Z', '#9CCB5E');
  for (i = 0; i < 260; i++) { y = 420 + Math.pow(r(), 1.3) * 420; z = .5 + (y - 420) / 260; x = r() * 400; s += C(x.toFixed(0), y.toFixed(0), (3.2 * z).toFixed(1), ['#FFE352', '#FFF08A', '#FFC919', '#7DB548'][i % 4]); }
  for (i = 0; i < 26; i++) { x = i * 16.5 - 6; y = 450 + Math.sin(i * .35) * 5; s += E(x, y, 11.5, 9, ['#5F5B5A', '#77716E', '#8A8480'][i % 3]) + E(x + 7, y + 14, 12, 9, ['#6B6664', '#58534F', '#7D7774'][i % 3]); }
  s += G(48, 392, 1.25, '<path d="M-27 66 L-25 6 Q-24 -22 0 -24 Q24 -22 25 6 L27 66Z" fill="#7B7672"/><path d="M-25 -18 Q-24 -46 0 -48 Q24 -46 25 -18 Q0 -10 -25 -18Z" fill="#69645F"/>' + C(-10, -5, 6.5, '#ECE7DF') + C(10, -5, 6.5, '#ECE7DF') + C(-10, -5, 3, '#33302e') + C(10, -5, 3, '#33302e') + '<path d="M-4 -4 Q-8 10 0 11 Q8 10 4 -4Z" fill="#8F8A85"/><path d="M-7 18 Q0 23 7 18" stroke="#3f3b38" stroke-width="2.5" fill="none"/><path d="M-22 32 Q-8 24 2 36 M22 46 Q8 38 -2 50" stroke="#5a5551" stroke-width="7" fill="none" stroke-linecap="round"/>');
  function rape(x, y, z) { var h = LN('M0 70 V0 M0 40 Q-14 26 -18 12 M0 46 Q14 32 18 14', '#6FA83C', 4), j; for (j = 0; j < 17; j++) h += blossom([-18, 0, 18][j % 3] + r() * 18 - 9, [8, -8, 10][j % 3] + r() * 20 - 10, .95, ['#FFD91F', '#FFE85C'][j % 2], '#E8A200', r() * 70); return G(x, y, z, h); }
  [[338, 410, 1.1], [372, 392, 1.3], [306, 440, .9], [8, 470, 1.2], [92, 474, 1], [352, 470, 1.3], [394, 460, 1.3], [40, 500, 1.3]].forEach(function (p) { s += rape(p[0], p[1], p[2]); });
  s += flip(branch(r, function (x, y) { return [0, 1, 2, 3, 4].map(function (k) { var a = r() * 6.28, X = (x + Math.cos(a) * 11).toFixed(0), Y = (y + Math.sin(a) * 9).toFixed(0); return E(X, Y, 11, 6, ['#5FAE4B', '#7CC463', '#98D67E'][k % 3], ' transform="rotate(' + Math.floor(r() * 120 - 60) + ' ' + X + ' ' + Y + ')"'); }).join(''); }));
  [[100, 330, '#FF922B'], [312, 320, '#fff'], [280, 360, '#FFD43B']].forEach(function (p) { s += G(p[0], p[1], .9, '<path d="M0 0 Q-16 -18 -18 -2 Q-16 10 0 2 Q16 10 18 -2 Q16 -18 0 0Z" fill="' + p[2] + '" stroke="#8a6a4a" stroke-width="1"/><path d="M0 -5 V7" stroke="#5b4636" stroke-width="2.500"/>', 14); });
  return svg(s);
}
function springC() { // 진달래 피는 고향 동산
  var r = R(12), i, s = sky('qc', [[0, '#9FD6F2'], [.34, '#E3F4FB'], [.48, '#FFF7E8'], [1, '#EAF5D2']]) + C(300, 190, 34, '#FFF1B0') + glow(300, 190, 66, '#FFF1B0') + cloud(110, 190, .95) + cloud(210, 250, .55, .8);
  s += P('M0 370 Q70 268 150 340 Q230 250 310 330 Q360 296 400 322 V470 H0Z', '#BBD6D8') + P('M0 392 Q90 316 190 368 Q290 306 400 366 V480 H0Z', '#93C79C');
  for (i = 0; i < 42; i++) { var x = r() * 400, y = 372 + r() * 34; s += can(r, x, y, 11, ['#D9578F', '#EE7FAE', '#F9AECB'], 3); }
  s += mist(404) + P('M0 420 Q130 394 260 414 T400 406 V860 H0Z', '#A9D67F') + P('M172 860 Q236 640 196 520 Q176 460 232 414 H246 Q214 462 238 520 Q290 640 262 860Z', '#F5E6C8');
  s += choga(306, 392, 1.1) + choga(352, 408, .8) + can(r, 268, 402, 18, ['#E1609A', '#F28DB5', '#FBC0D6'], 7);
  s += trunk(52, 462, 120, 10, '#7D5B49', 18) + can(r, 46, 330, 62, ['#7DBB58', '#96CE6B', '#B4E08A', '#CBECA6'], 14);
  function gae(x, y, z) { var h = '', j; for (j = 0; j < 9; j++) { var a = -64 + j * 16; h += LN('M0 30 Q' + a * .5 + ' ' + (-34 + Math.abs(a) * .2) + ' ' + a + ' ' + (4 + Math.abs(a) * .25), '#8A7A35', 2.4); for (var q = 1; q < 7; q++) { var t = q / 7; h += C((a * t * (.55 + .45 * t)).toFixed(1), (30 - 92 * t * (1 - t) * (1 - Math.abs(a) * .004) - (26 - Math.abs(a) * .25) * t * t + r() * 5).toFixed(1), 4.6, ['#FFD91F', '#FFEA6E', '#FFC61A'][(q + j) % 3]); } } return G(x, y, z, h); }
  s += gae(36, 452, 1.1) + gae(368, 456, 1.15) + gae(-4, 480, 1.2) + gae(410, 492, 1.2) + gae(98, 474, .75) + gae(318, 480, .7);
  function azal(x, y) { return can(r, x, y, 26, ['#C9437F', '#E56BA0', '#F593BC'], 8) + clusterBlossoms(r, x, y - 5, 9, 20, 1.1); }
  s += azal(120, 500) + azal(292, 508) + azal(20, 520) + azal(388, 530) + azal(70, 640) + azal(340, 660);
  s += branch(r, function (x, y, i2) { return i2 % 2 ? E(x, y, 9, 5, '#9CD06B', ' transform="rotate(35 ' + x + ' ' + y + ')"') + E(x + 9, y + 7, 8, 4.5, '#B9E08D', ' transform="rotate(-20 ' + x + ' ' + y + ')"') : clusterBlossoms(r, x, y, 7, 14, 1.1); });
  [[128, 330], [270, 300]].forEach(function (p, i3) { s += G(p[0], p[1], 1, '<path d="M0 0 Q-16 -18 -18 -2 Q-16 10 0 2 Q16 10 18 -2 Q16 -18 0 0Z" fill="' + ['#FFD43B', '#fff'][i3] + '" stroke="#8a6a4a" stroke-width="1"/><path d="M0 -5 V7" stroke="#5b4636" stroke-width="2.500"/>', -12); });
  return svg(s);
}
function big(x, y, s, op) { return cloud(x, y, s, op) + cloud(x - 40 * s, y + 16 * s, s * .8, op) + cloud(x + 46 * s, y + 18 * s, s * .75, op); }
function summerA() { // 푸른 바닷가
  var r = R(4), i, s = sky('qd', [[0, '#2E9BE6'], [.3, '#8FD2F8'], [.46, '#E3F6FD'], [1, '#FFEFC4']]) + big(90, 310, 1.15, .98) + big(320, 280, 1.3, .98) + cloud(200, 190, .6, .85);
  s += '<rect y="366" width="400" height="120" fill="#1E93C9"/><rect y="366" width="400" height="26" fill="#1779B0"/><rect y="414" width="400" height="60" fill="#4FC0DC"/>' + P('M0 368 Q30 346 66 356 Q90 350 108 368Z', '#4F8F6B') + P('M290 368 Q330 336 372 352 L400 346 V368Z', '#5C9C74');
  s += G(352, 336, .62, '<path d="M-13 26 L-9 -34 H9 L13 26Z" fill="#fff"/><path d="M-10 -14 L-9 -34 H9 L10 -14Z" fill="#E03131"/><rect x="-7" y="-50" width="14" height="16" fill="#FFF3B0" stroke="#39485A" stroke-width="2.500"/><path d="M-11 -50 Q0 -64 11 -50Z" fill="#E03131"/>') + G(150, 372, .55, '<path d="M-44 0 H44 Q36 22 24 22 H-26 Q-38 20 -44 0Z" fill="#fff"/><path d="M4 -5 V-80 L48 -10Z" fill="#fff"/><path d="M-3 -8 V-66 L-34 -10Z" fill="#FF8787"/>');
  for (i = 0; i < 26; i++) s += LN('M' + (r() * 380).toFixed(0) + ' ' + (384 + r() * 72).toFixed(0) + ' h' + (8 + r() * 22).toFixed(0), '#fff', 2.2, ' opacity=".65"');
  s += P('M0 462 Q60 446 130 460 T270 458 T400 452 V480 Q300 492 200 480 T0 488Z', '#fff', ' opacity=".9"') + P('M0 472 Q60 456 130 470 T270 468 T400 462 V860 H0Z', '#FBE3AE') + P('M0 600 Q200 570 400 600 V860 H0Z', '#F5D693');
  s += G(338, 432, 1.35, '<path d="M4 62 L-6 -40" stroke="#fff" stroke-width="5"/><g transform="rotate(-6)"><path d="M-62 -26 Q-54 -78 -4 -82 Q50 -80 58 -26 Q43 -38 28 -26 Q12 -38 -2 -26 Q-18 -38 -32 -26 Q-46 -38 -62 -26Z" fill="#FF6B6B"/><path d="M-32 -26 Q-30 -66 -4 -82 Q22 -66 28 -26 Q12 -38 -2 -26 Q-18 -38 -32 -26Z" fill="#fff"/><path d="M-12 -31 Q-14 -64 -4 -82 Q8 -64 12 -32 Q5 -32 -2 -26 Q-7 -31 -12 -31Z" fill="#FF6B6B"/></g>') + G(318, 502, 1, '<path d="M-34 10 L22 10 L44 -22" stroke="#E8A64B" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-30 4 H20 L38 -22" stroke="#fff" stroke-width="7" fill="none"/>');
  s += LN('M22 480 Q50 380 34 250', '#8A5E40', 14) + LN('M36 380 Q70 350 92 340 M40 320 Q10 296 -6 290', '#8A5E40', 7);
  [[30, 232, 58], [90, 326, 34], [-2, 280, 38], [66, 268, 40]].forEach(function (p) { s += can(r, p[0], p[1], p[2], ['#1F6B45', '#2F8656', '#48A56C', '#6BBF83'], 9); });
  s += G(66, 494, 1, C(0, 0, 19, '#fff') + '<path d="M0 -19 A19 19 0 0 1 16 10 L0 0Z" fill="#FF6B6B"/><path d="M-16 10 A19 19 0 0 1 -16 -10 L0 0Z" fill="#339AF0"/><path d="M-8 17 A19 19 0 0 0 12 15 L0 0Z" fill="#FFD43B"/>') + G(130, 510, .55, '<path d="M0 -24 L7 -7 L25 -6 L11 5 L16 23 L0 12 L-16 23 L-11 5 L-25 -6 L-7 -7Z" fill="#FF922B" stroke="#E8740C" stroke-width="2" stroke-linejoin="round"/>');
  [[250, 220], [280, 206], [120, 236]].forEach(function (p) { s += LN('M' + p[0] + ' ' + p[1] + ' q9 -11 17 0 q8 -11 17 0', '#fff', 3.4); });
  return svg(s);
}
function lot(x, y, z) { return G(x, y, z, [-68, 68, -44, 44, -20, 20, 0].map(function (a, n) { return '<path d="M0 8 Q-14 -14 0 -44 Q14 -14 0 8Z" transform="rotate(' + a + ' 0 8)" fill="' + ['#EE7FAA', '#EE7FAA', '#F598BC', '#F598BC', '#FBB9D0', '#FBB9D0', '#FFDCE8'][n] + '"/>'; }).join('') + E(0, 8, 9, 5, '#FFD75E')); }
function pad(x, y, z) { return G(x, y, z, E(0, 0, 40, 14, '#2F8A50') + E(0, -2, 37, 11.5, '#57B273') + LN('M0 -2 L-28 -6 M0 -2 L-16 7 M0 -2 L10 8 M0 -2 L-4 -12 M0 -2 L18 -10', '#3F9B5B', 1.2)); }
function summerB() { // 연꽃 연못과 정자
  var r = R(5), i, j, s = sky('qe', [[0, '#8FD8E8'], [.32, '#D8F3EF'], [.46, '#F7FCE9'], [1, '#CBEBE0']]) + cloud(230, 195, .8, .9) + C(270, 260, 46, '#FFFCE0', ' opacity=".9"') + glow(270, 260, 90, '#FFFCE0');
  s += P('M0 366 Q60 284 130 336 Q210 262 290 326 Q350 290 400 316 V440 H0Z', '#A9D6BF') + P('M0 386 Q100 340 200 370 T400 356 V440 H0Z', '#74B88A') + mist(388) + '<rect y="400" width="400" height="460" fill="#6CC4C6"/><rect y="400" width="400" height="50" fill="#A8E0DA" opacity=".75"/>';
  s += G(76, 372, 1.3, '<path d="M-40 36 V74 M40 36 V74 M-14 40 V80 M14 40 V80" stroke="#8D5B3A" stroke-width="5"/><path d="M-36 34 V-8 M36 34 V-8 M-12 34 V-8 M12 34 V-8" stroke="#C04B33" stroke-width="5"/><path d="M-42 20 H42 M-42 28 H42 M-28 20 V34 M28 20 V34 M0 20 V34" stroke="#D86A4C" stroke-width="3"/><rect x="-50" y="33" width="100" height="8" rx="2" fill="#9B6B47"/><rect x="-44" y="-14" width="88" height="8" fill="#3E8E6B"/><path d="M-70 -8 Q-52 -14 -32 -34 Q-10 -48 0 -64 Q10 -48 32 -34 Q52 -14 70 -8 Q0 2 -70 -8Z" fill="#46586A"/><path d="M-32 -34 Q-10 -48 0 -64 Q10 -48 32 -34" stroke="#6C8093" stroke-width="3" fill="none"/>' + C(0, -66, 6, '#E0A93B')) + '<g opacity=".25">' + E(76, 470, 70, 10, '#2A6E6A') + '</g>';
  for (i = 0; i < 12; i++) s += LN('M' + (r() * 340).toFixed(0) + ' ' + (420 + r() * 380).toFixed(0) + ' q14 -5 28 0 t28 0', '#fff', 2.4, ' opacity=".6"');
  [[250, 420, .6], [330, 424, .7], [200, 438, .7], [380, 446, .9], [290, 454, .9], [140, 470, .9], [30, 486, 1.1], [352, 490, 1.2], [230, 500, 1.1], [100, 524, 1.2], [300, 540, 1.3], [20, 580, 1.4], [200, 620, 1.4], [370, 640, 1.5], [90, 700, 1.6], [290, 740, 1.6]].forEach(function (p) { s += pad(p[0], p[1], p[2]); });
  [[326, 410, .8], [286, 440, .95], [372, 436, 1.25], [340, 482, 1.45], [24, 484, 1.2], [70, 520, 1.3], [250, 516, 1.1], [180, 600, 1.4], [330, 640, 1.6]].forEach(function (p) { s += lot(p[0], p[1], p[2]); });
  s += LN('M410 60 Q360 46 320 66 M410 90 Q384 80 350 92', '#7A6A45', 6);
  for (i = 0; i < 13; i++) { var x = 296 + i * 9, len = 110 + r() * 130, y0 = 62 + (i % 3) * 8; s += LN('M' + x + ' ' + y0 + ' q' + (6 - r() * 12).toFixed(0) + ' ' + (len / 2).toFixed(0) + ' 0 ' + len.toFixed(0), '#6BAA4C', 1.8); for (j = 1; j < len / 13; j++) s += E(x + (j % 2 ? 4 : -4), (y0 + j * 13).toFixed(0), 5.5, 2.3, ['#8CC965', '#6FB24E', '#A6DB7F'][j % 3], ' transform="rotate(' + (j % 2 ? 58 : -58) + ' ' + (x + (j % 2 ? 4 : -4)) + ' ' + (y0 + j * 13).toFixed(0) + ')"'); }
  [[130, 300], [214, 330]].forEach(function (p) { s += G(p[0], p[1], 1, '<path d="M-16 0 H14" stroke="#1C7ED6" stroke-width="4" stroke-linecap="round"/><g fill="#fff" stroke="#8FB8CF" stroke-width="1.200"><ellipse cx="6" cy="-9" rx="4" ry="11" transform="rotate(20 6 -9)"/><ellipse cx="6" cy="9" rx="4" ry="11" transform="rotate(-20 6 9)"/></g>' + C(16, 0, 4.5, '#1C7ED6'), -18); });
  return svg(s);
}
function sunf(x, y, z, r) { return LN('M' + x + ' ' + y + ' v' + (150 * z).toFixed(0), '#4E8F3A', 7 * z) + G(x, y + 62 * z, z, '<path d="M2 6 Q26 -26 50 -6 Q32 22 2 6Z M-2 26 Q-26 -6 -50 14 Q-32 42 -2 26Z" fill="#5DA544"/><path d="M4 5 Q26 -6 46 -5 M-4 25 Q-26 14 -46 15" stroke="#3F8431" stroke-width="2" fill="none"/>') + G(x, y, z, petals(16, 6.5, 16, 25, '#FFB915') + petals(16, 5, 13, 22, '#FFD84A') + C(0, 0, 18, '#7A4A22') + C(0, 0, 13, '#5E3615') + C(-4, -4, 5, '#8B5A2B', ' opacity=".6"'), r); }
function summerC() { // 해바라기와 원두막
  var r = R(7), i, s = sky('qf', [[0, '#49ABEC'], [.32, '#B5E2FA'], [.46, '#F1FAF6'], [1, '#D7EFA8']]) + big(290, 270, 1.2, .97) + big(80, 210, .8, .95) + C(330, 120, 30, '#FFE066') + glow(330, 120, 60, '#FFE066');
  s += P('M0 376 Q70 306 150 350 Q230 296 300 346 Q350 320 400 338 V460 H0Z', '#93C9A5') + P('M0 402 Q120 366 230 392 T400 382 V860 H0Z', '#9ED174') + P('M0 440 Q200 408 400 436 V860 H0Z', '#82BE57');
  s += G(204, 372, .95, '<path d="M-34 62 V-4 M34 62 V-4 M-14 62 V-4 M14 62 V-4" stroke="#8D5B3A" stroke-width="5"/><rect x="-44" y="26" width="88" height="8" fill="#B07A4C"/><path d="M-58 0 Q-40 -44 0 -48 Q40 -44 58 0 Q0 10 -58 0Z" fill="#DDAE57"/><path d="M-48 -8 Q0 2 48 -8 M-36 -26 Q0 -18 36 -26" stroke="#B9862F" stroke-width="2.500" fill="none"/>');
  for (i = 0; i < 26; i++) s += G((i * 16).toFixed(0), 408 + r() * 14 + Math.abs(i - 13) * .3, .24 + r() * .06, petals(12, 6, 14, 20, '#FFC421') + C(0, 0, 14, '#7A4A22'));
  [[118, 418, .5], [150, 432, .5], [282, 416, .5], [252, 432, .5], [86, 384, .72], [314, 380, .72]].forEach(function (p, n) { s += sunf(p[0], p[1], p[2], n * 9); });
  s += sunf(34, 300, 1.25, 8) + sunf(368, 290, 1.3, -6) + sunf(72, 372, 1, -10) + sunf(334, 372, 1.02, 12) + sunf(6, 410, 1.15, 14) + sunf(398, 408, 1.15, -12);
  function melon(x, y, z) { return G(x, y, z, E(0, 0, 32, 26, '#2F8F4A') + '<path d="M0 -26 Q-9 0 0 26 M-14 -23 Q-26 0 -14 23 M14 -23 Q26 0 14 23" stroke="#1B5E34" stroke-width="4.500" fill="none"/><path d="M0 -26 q3 -9 10 -8" stroke="#6B8E3A" stroke-width="3" fill="none"/>' + E(-10, -11, 7, 4, '#6FBF7F')); }
  s += melon(112, 500, .85) + melon(300, 504, .9) + G(262, 516, .8, '<path d="M-30 0 A30 30 0 0 0 30 0Z" fill="#2F8F4A"/><path d="M-26 0 A26 26 0 0 0 26 0Z" fill="#fff"/><path d="M-23 0 A23 23 0 0 0 23 0Z" fill="#FF5C5C"/>' + [-12, 0, 12].map(function (x) { return E(x, 8 - Math.abs(x) * .2, 1.8, 3, '#3b2a1c'); }).join(''));
  for (i = 0; i < 20; i++) s += sunf((i * 83) % 400, 600 + i * 11, .7, i * 7);
  return svg(s);
}
function mapleLeaf(x, y, z, c, a) { return G(x, y, z, '<path d="M0 12 L-2 4 L-11 7 L-8 1 L-14 -4 L-8 -5 L-9 -12 L-3 -8 L0 -16 L3 -8 L9 -12 L8 -5 L14 -4 L8 1 L11 7 L2 4 L0 12Z" fill="' + c + '"/><path d="M0 4 V17" stroke="' + c + '" stroke-width="1.800"/>', a); }
var MP = ['#E03131', '#F76707', '#FAB005', '#C92A2A', '#FD7E14'];
function autumnA() { // 단풍 숲길
  var r = R(15), i, s = sky('qg', [[0, '#8CCBEE'], [.3, '#E2F1F4'], [.46, '#FFF1D8'], [1, '#F6D9A0']]) + glow(200, 320, 150, '#FFF6DC') + cloud(200, 180, .7, .85);
  s += P('M0 372 Q70 262 140 332 Q210 240 280 322 Q340 276 400 308 V470 H0Z', '#C7B7C9') + P('M0 388 Q90 318 190 364 Q290 308 400 356 V470 H0Z', '#DD9A62');
  for (i = 0; i < 34; i++) s += can(r, r() * 400, 372 + r() * 32, 13, [['#C9502A', '#E07A35', '#F2A24D'], ['#B93A2A', '#D9573A', '#EE8154'], ['#C98A1E', '#E5AE36', '#F6CF66']][i % 3], 3);
  s += mist(408, '#FFF4E0') + P('M0 418 Q200 398 400 416 V860 H0Z', '#D9A04E') + P('M190 412 H212 Q236 470 300 560 Q350 660 360 860 H40 Q60 660 110 560 Q168 470 190 412Z', '#F3DDB4');
  s += G(200, 390, .62, '<path d="M-30 40 V0 M30 40 V0" stroke="#B5452F" stroke-width="7"/><path d="M-60 -2 Q-44 -8 -32 -26 H32 Q44 -8 60 -2 Q0 8 -60 -2Z" fill="#4A5A68"/>');
  var A = ['#B02A22', '#D9402C', '#F0643A', '#FB8F5A'], B = ['#C9651A', '#E8861F', '#F9A93A', '#FFCB6B'];
  s += trunk(44, 480, 170, 14, '#6B4638', 24) + can(r, 34, 290, 96, A, 18) + flip(trunk(36, 474, 175, 14, '#6B4638', 22) + can(r, 26, 280, 92, B, 18));
  for (i = 0; i < 44; i++) { var L = i % 2; s += mapleLeaf(L ? r() * 118 : 288 + r() * 112, 225 + r() * 130, .75 + r() * .4, L ? ['#FFB08A', '#F25C3A', '#C92A2A'][i % 3] : ['#FFE08A', '#F59F00', '#E8740C'][i % 3], r() * 360); }
  s += branch(r, function (x, y) { return [0, 1, 2, 3].map(function (k) { return mapleLeaf(x + r() * 30 - 15, y + r() * 26 - 10, 1.05, MP[k + (r() > .5 ? 1 : 0)], r() * 360); }).join(''); });
  for (i = 0; i < 80; i++) s += mapleLeaf(r() * 400, 440 + r() * 400, .55 + r() * .4, MP[i % 5], r() * 360);
  return svg(s);
}
function autumnB() { // 황금 들녘과 감나무
  var r = R(18), i, k, x, y, z, s = sky('qh', [[0, '#4FA9E6'], [.32, '#BCE3F6'], [.46, '#FFF6DA'], [1, '#F6D27A']]) + cloud(130, 200, .9) + cloud(230, 262, .65, .9);
  s += P('M0 366 Q80 282 160 336 Q240 270 320 330 Q366 304 400 318 V460 H0Z', '#8FB9A4') + P('M0 392 Q110 350 210 378 T400 368 V460 H0Z', '#C5B65E') + can(r, 150, 384, 15, ['#C9651A', '#E8861F', '#F9A93A'], 6) + can(r, 268, 380, 16, ['#B93A2A', '#D9573A', '#EE8154'], 6) + choga(196, 374, .85) + choga(236, 382, .6);
  s += P('M0 408 Q200 392 400 406 V860 H0Z', '#F3C443') + P('M0 446 Q200 424 400 446 V860 H0Z', '#EBB535') + P('M0 540 Q200 510 400 542 V860 H0Z', '#DFA32B') + LN('M0 444 Q200 422 400 444 M0 538 Q200 508 400 540', '#93AF4C', 6);
  for (k = 0; k < 8; k++) for (i = 0; i < 17; i++) { z = .42 + k * .11; x = i * 25 + r() * 12 - 6; y = 420 + k * 34 + k * k * 2.6; s += G(x, y, z, LN('M0 24 Q0 0 10 -14 M0 24 Q-2 4 -10 -8', '#C58A1E', 2.6) + E(13, -15, 3.6, 8.5, '#FFE386', ' transform="rotate(55 13 -15)"') + E(-13, -8, 3.4, 8, '#FFE386', ' transform="rotate(-55 -13 -8)"')); }
  s += G(58, 384, 1.35, '<path d="M0 84 V-6 M-42 8 H42" stroke="#8A5A33" stroke-width="6" stroke-linecap="round"/><path d="M-38 -2 H38 V17 H17 L21 54 H-21 L-17 17 H-38Z" fill="#4F86C6"/><path d="M-9 -2 L0 12 L9 -2" fill="#fff"/><path d="M0 12 V54" stroke="#3A6CA5" stroke-width="2"/><rect x="-13" y="28" width="12" height="12" fill="#F2B84B"/><rect x="24" y="0" width="10" height="10" fill="#E8590C"/>' + C(0, -17, 16, '#FBE6C3') + C(-6, -18, 2.2, '#3b2a1c') + C(6, -18, 2.2, '#3b2a1c') + C(-10, -12, 3, '#F5A98C') + C(10, -12, 3, '#F5A98C') + '<path d="M-5 -11 Q0 -6 5 -11" stroke="#C0392B" stroke-width="2" fill="none"/><path d="M-29 -24 Q0 -54 29 -24 Q0 -17 -29 -24Z" fill="#D9A84E"/><path d="M-20 -29 Q0 -22 20 -29" stroke="#B9862F" stroke-width="2" fill="none"/>');
  s += trunk(368, 486, 190, 14, '#6F4A36', -20) + LN('M372 340 Q330 300 288 296 M366 300 Q330 240 300 226 M362 380 Q330 362 304 364 M372 270 Q380 200 340 160', '#6F4A36', 7);
  for (i = 0; i < 54; i++) { x = 286 + r() * 120; y = 150 + r() * 226; s += E(x.toFixed(0), y.toFixed(0), 12, 7, ['#C9612B', '#E08A35', '#8FA83F', '#D9732E'][i % 4], ' transform="rotate(' + Math.floor(r() * 80 - 40) + ' ' + x.toFixed(0) + ' ' + y.toFixed(0) + ')"'); }
  [[296, 236], [322, 262], [350, 214], [386, 246], [290, 306], [328, 314], [360, 296], [392, 318], [308, 374], [340, 366], [336, 172], [374, 178], [384, 372]].forEach(function (p) { s += G(p[0], p[1], 1.2, C(0, 0, 14, '#F4661B') + E(-5, -5, 4, 5, '#FF9F5A') + '<path d="M-9 -10 Q0 -18 9 -10 Q0 -5 -9 -10Z" fill="#5E8B3A"/>'); });
  [[120, 300, '#E03131'], [246, 200, '#E8590C'], [98, 236, '#E03131']].forEach(function (p) { s += G(p[0], p[1], 1, '<path d="M-16 0 H14" stroke="' + p[2] + '" stroke-width="4" stroke-linecap="round"/><g fill="#fff" stroke="#8FB8CF" stroke-width="1.200"><ellipse cx="6" cy="-9" rx="4" ry="11" transform="rotate(20 6 -9)"/><ellipse cx="6" cy="9" rx="4" ry="11" transform="rotate(-20 6 9)"/><ellipse cx="-1" cy="-8" rx="3.400" ry="10" transform="rotate(-14 -1 -8)"/></g>' + C(16, 0, 4.5, p[2]), -16); });
  return svg(s);
}
function autumnC() { // 한가위 보름달과 억새
  var r = R(20), i, s = sky('qi', [[0, '#3B4A8C'], [.22, '#7D74B8'], [.38, '#E79AA0'], [.48, '#FFCF8F'], [1, '#C98A5A']]);
  for (i = 0; i < 40; i++) s += C((r() * 400).toFixed(0), (40 + r() * 190).toFixed(0), (.8 + r() * 1.5).toFixed(1), '#FFF6D8');
  s += C(200, 292, 150, '#FFE9A8', ' opacity=".18"') + C(200, 292, 126, '#FFE9A8', ' opacity=".28"') + C(200, 292, 104, '#FFF0B8') + C(172, 262, 14, '#F9DD90') + C(232, 316, 19, '#F9DD90') + C(222, 246, 9, '#F9DD90') + cloud(70, 250, .8, .45) + cloud(336, 330, .9, .45);
  s += P('M0 380 Q70 306 150 356 Q230 300 310 350 Q360 324 400 338 V480 H0Z', '#8E6E9E') + P('M0 402 Q120 364 240 390 T400 380 V480 H0Z', '#7A5A78') + hanok(70, 400, 1, '#FFE3A1', '#3E3A52') + hanok(334, 402, 1.05, '#FFE3A1', '#3E3A52') + hanok(136, 406, .6, '#FFDB8A', '#4B4562');
  s += P('M0 430 Q200 412 400 430 V860 H0Z', '#B5764A') + P('M0 520 Q200 490 400 520 V860 H0Z', '#A0633D');
  function reed(x, y, z, a) { return G(x, y, z, LN('M0 130 Q4 50 14 0', '#B98A4A', 3) + '<path d="M14 6 Q8 -30 34 -58 Q38 -30 14 6Z" fill="#FFF3DA"/><path d="M14 4 Q18 -28 34 -56 M14 2 Q26 -16 37 -38 M13 0 Q12 -24 26 -46" stroke="#E3C79A" stroke-width="1.600" fill="none"/>', a); }
  for (i = 0; i < 44; i++) { var L = i % 2, e = r() * 100; s += reed(L ? e - 16 : 400 - e, 330 + e * .75 + r() * 50, .8 + r() * .5, L ? r() * 14 - 4 : -14 + r() * 8); }
  for (i = 0; i < 40; i++) s += reed(r() * 400 - 10, 500 + r() * 260, 1 + r() * .4, r() * 16 - 8);
  [[118, 200], [142, 188], [168, 198], [276, 176]].forEach(function (p) { s += LN('M' + p[0] + ' ' + p[1] + ' q9 -11 17 0 q8 -11 17 0', '#2F2B45', 3); });
  return svg(s);
}
function snowpine(x, y, z) { return pine(x, y, z, 1); }
function lit(x, y, z) { return hanok(x, y, z, '#FFF0CE', '#46546B', 1) + G(x, y, z, '<rect x="-10" y="4" width="20" height="30" fill="#FFC44D" opacity=".85"/><rect x="-40" y="4" width="18" height="16" fill="#FFC44D" opacity=".85"/><rect x="22" y="4" width="18" height="16" fill="#FFC44D" opacity=".85"/><path d="M0 4 V34 M-10 14 H10 M-10 24 H10 M-31 4 V20 M-40 12 H-22 M31 4 V20 M22 12 H40" stroke="#8D5B3A" stroke-width="1.600"/>'); }
function flakes(r, n, y0, h) { var s = '', i; for (i = 0; i < n; i++) s += C((r() * 400).toFixed(0), (y0 + r() * h).toFixed(0), (1.4 + r() * 2.6).toFixed(1), '#fff', ' opacity="' + (.6 + r() * .4).toFixed(2) + '"'); return s; }
function winterA() { // 불 켜진 눈 내린 한옥마을
  var r = R(25), i, s = sky('qj', [[0, '#26366F'], [.24, '#5B6BB0'], [.4, '#C79BC4'], [.49, '#FFD0B0'], [1, '#DCE6F6']]) + C(318, 165, 30, '#FFF6D0') + glow(318, 165, 60, '#FFF6D0');
  s += P('M0 370 Q70 276 150 340 Q230 258 310 330 Q360 296 400 314 V470 H0Z', '#8E9CCB') + P('M150 340 Q190 296 230 276 Q262 292 290 316 L262 308 L244 322 L226 304 L206 320 L188 316Z', '#fff', ' opacity=".8"') + P('M0 392 Q100 346 200 376 T400 362 V470 H0Z', '#C3CEE8');
  for (i = 0; i < 12; i++) s += snowpine(10 + i * 34, 376 + r() * 14, .42 + r() * .16);
  s += lit(200, 392, .62) + lit(136, 398, .6) + lit(268, 398, .64) + P('M0 416 Q200 398 400 416 V860 H0Z', '#EAF0FB') + lit(58, 420, 1.25) + lit(346, 418, 1.25);
  s += '<g opacity=".5">' + E(58, 470, 62, 9, '#FFD98A') + E(346, 468, 62, 9, '#FFD98A') + '</g>' + P('M0 476 Q100 456 200 472 T400 466 V860 H0Z', '#F7FAFF') + P('M160 860 Q150 640 190 540 Q206 500 196 470 H212 Q226 500 214 540 Q200 640 270 860Z', '#D5DFF2');
  s += snowpine(8, 338, 1.5) + snowpine(394, 330, 1.6) + LN('M-6 330 Q80 366 134 320 M406 320 Q330 360 270 316', '#5A4A5E', 2);
  [[28, 340, '#E8453C'], [66, 346, '#F2A93B'], [104, 338, '#2F9E6B'], [372, 334, '#E8453C'], [334, 342, '#2F9E6B'], [298, 332, '#F2A93B']].forEach(function (p) { s += G(p[0], p[1], .9, C(0, 14, 20, '#FFE08A', ' opacity=".35"') + '<path d="M0 0 V6" stroke="#5A4A5E" stroke-width="2"/><rect x="-10" y="5" width="20" height="20" rx="8" fill="' + p[2] + '"/><path d="M-10 15 H10" stroke="#FFF3C4" stroke-width="3"/><path d="M0 25 V34" stroke="' + p[2] + '" stroke-width="3"/>'); });
  return svg(s + flakes(r, 90, 40, 480));
}
function frost(r, x, y, h, z) { return trunk(x, y, h, 9 * z, '#7C8AA6', 16) + can(r, x, y - h * 1.02, 62 * z, ['#B7CDE8', '#D3E3F5', '#EAF3FC', '#FFFFFF'], 15); }
function winterB() { // 눈꽃 나무와 눈사람
  var r = R(28), i, s = sky('qk', [[0, '#7FBFEE'], [.3, '#CDE8FA'], [.46, '#F6FBFF'], [1, '#E3EEFA']]) + C(290, 170, 30, '#FFF7D0') + glow(290, 170, 66, '#FFF7D0') + cloud(110, 190, .9, .95);
  s += P('M0 376 Q60 270 130 336 Q205 240 280 326 Q340 280 400 310 V470 H0Z', '#A9C7E4') + P('M100 312 Q160 296 205 268 Q250 296 280 326 L250 310 L230 324 L208 302 L186 322 L166 306 L140 330Z', '#fff') + P('M0 394 Q110 352 220 380 T400 366 V470 H0Z', '#D3E4F4');
  for (i = 0; i < 9; i++) s += frost(r, 18 + i * 46, 410, 30, .3); 
  s += P('M0 414 Q200 398 400 414 V860 H0Z', '#F4F9FF') + P('M150 412 H250 Q290 440 270 470 Q230 510 290 560 Q360 640 300 860 H120 Q160 660 120 570 Q80 500 140 462 Q170 440 150 412Z', '#BFE0F3') + LN('M160 440 h40 M190 470 h34 M130 530 h50 M200 560 h44', '#fff', 3, ' opacity=".8"');
  s += frost(r, 18, 470, 150, 1.25) + frost(r, 386, 466, 160, 1.3) + frost(r, 334, 440, 90, .62) + snowpine(112, 392, .8);
  s += G(72, 404, 1.12, E(0, 48, 40, 7, '#C5D8EC') + C(0, 22, 28, '#fff', ' stroke="#C9DAEC" stroke-width="2"') + C(0, -18, 20, '#fff', ' stroke="#C9DAEC" stroke-width="2"') + LN('M-26 14 L-48 -4 M-42 1 l-8 4 M26 14 L48 -6 M42 -1 l9 3', '#7A5546', 4) + C(-7, -21, 2.6, '#33302e') + C(7, -21, 2.6, '#33302e') + '<path d="M0 -17 L16 -13 L0 -11Z" fill="#F4772A"/><path d="M-8 -8 Q0 -3 8 -8" stroke="#33302e" stroke-width="2" fill="none"/><path d="M-20 -4 Q0 8 20 -4 L18 4 Q0 14 -18 4Z" fill="#E03131"/><path d="M10 4 L18 26 L9 28 L4 7Z" fill="#E03131"/><path d="M-19 -28 Q-18 -50 0 -50 Q18 -50 19 -28Z" fill="#1C7ED6"/><rect x="-21" y="-32" width="42" height="8" rx="4" fill="#fff" stroke="#C9DAEC"/>' + C(0, -52, 6, '#fff', ' stroke="#C9DAEC"') + C(0, 16, 3, '#33302e') + C(0, 30, 3, '#33302e'));
  s += G(322, 486, .95, E(0, 16, 40, 5, '#C5D8EC') + '<path d="M-38 12 H30 Q42 12 42 0 M-28 12 V0 M20 12 V0" stroke="#A8642F" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="-38" y="-6" width="72" height="8" rx="4" fill="#E03131"/>');
  return svg(s + flakes(r, 70, 40, 500));
}
function camel(x, y, z, a) { return G(x, y, z, '<path d="M-20 10 Q-36 0 -38 -14 Q-18 -14 -10 4Z M18 12 Q36 6 40 -8 Q20 -12 8 4Z M-6 16 Q-12 32 -26 34 Q-24 16 -10 10Z" fill="#2B7A45"/>' + petals(5, 11, 12, 11, '#D6293A') + petals(5, 8, 9, 8, '#EF4A58') + C(0, 0, 6.5, '#FFD43B') + [0, 72, 144, 216, 288].map(function (q) { return '<circle cy="-4.500" r="1.500" fill="#E8890C" transform="rotate(' + q + ')"/>'; }).join(''), a); }
function winterC() { // 눈 속의 동백꽃과 장독대
  var r = R(30), i, s = sky('ql', [[0, '#A8C8E8'], [.3, '#E2ECF7'], [.46, '#FFF3EE'], [1, '#EEF3FA']]) + glow(200, 300, 150, '#FFFFFF') + cloud(250, 180, .8, .9);
  s += P('M0 374 Q80 286 160 344 Q240 268 320 334 Q366 304 400 320 V470 H0Z', '#C0D2E6') + P('M0 394 Q110 352 220 380 T400 368 V470 H0Z', '#DCE7F3') + hanok(212, 392, .95, '#FBF1DE', '#54637A', 1) + snowpine(134, 384, .7) + snowpine(292, 382, .8);
  s += P('M0 418 Q200 402 400 418 V860 H0Z', '#F6FAFF');
  for (i = 0; i < 18; i++) s += i > 6 && i < 11 ? '' : E(i * 23.5, 438 + (i % 2) * 2, 14, 10, ['#9A938A', '#B1A99E', '#877F76'][i % 3]) + E(i * 23.5 + 10, 452, 14, 9, ['#A79F94', '#8D857B', '#BAB2A7'][i % 3]);
  s += P('M-10 430 Q0 420 20 426 Q50 418 80 426 Q110 418 146 428 L140 436 Q110 428 80 435 Q50 428 20 435 L-10 440Z M262 428 Q300 418 330 426 Q360 418 410 426 V436 Q360 428 330 435 Q300 428 266 437Z', '#fff');
  s += P('M0 466 Q110 450 200 464 T400 458 V860 H0Z', '#fff');
  function sj(x, y, z) { return jar(x, y, z) + G(x, y, z, '<path d="M-13 -20 Q-10 -29 0 -29 Q11 -29 13 -20 Q7 -15 3 -18 Q-3 -14 -7 -18 Q-11 -15 -13 -20Z" fill="#fff"/>'); }
  s += sj(318, 424, 1.05) + sj(350, 420, 1.35) + sj(386, 418, 1.5) + sj(332, 448, 1.1) + sj(368, 450, 1.3);
  s += LN('M30 500 Q34 420 26 350 M30 440 Q58 410 74 402 M28 400 Q4 376 -6 372', '#6B4A3A', 8);
  [[28, 330, 60], [72, 396, 32], [-4, 372, 34], [14, 440, 36]].forEach(function (p) { s += can(r, p[0], p[1], p[2], ['#1D5C36', '#2B7A45', '#3F955A'], 9) + E(p[0] - 4, p[1] - p[2] * .55, p[2] * .62, p[2] * .17, '#fff'); });
  [[20, 316, 1, 0], [58, 346, .95, 40], [-2, 356, .9, 10], [74, 400, .9, 80], [26, 376, 1, 60], [6, 434, 1, 20], [40, 446, .85, 50], [50, 300, .8, 100]].forEach(function (p) { s += camel(p[0], p[1], p[2], p[3]); });
  function br() { return LN('M-10 50 Q60 60 104 92 T150 130 M40 62 Q58 96 60 124', '#6B4A3A', 6) + [[4, 64, .95, 0], [44, 60, 1.05, 40], [88, 86, 1.1, 70], [62, 124, 1, 20], [142, 126, 1, 10], [112, 100, .75, 100]].map(function (p) { return camel(p[0], p[1], p[2], p[3]); }).join('') + P('M10 44 Q34 40 58 52 Q40 54 10 50Z M96 72 Q116 74 130 94 Q112 88 96 78Z', '#fff'); }
  s += flip(br()) + G(268, 172, 1, '<path d="M-16 4 Q-12 -12 4 -12 Q18 -12 20 0 Q18 14 2 14 Q-10 14 -16 4Z" fill="#7FA05A"/><path d="M-14 4 L-32 12 L-14 10Z" fill="#5E7E42"/><path d="M-4 4 Q6 0 12 6 Q4 14 -4 4Z" fill="#5E7E42"/>' + C(10, -4, 5, '#fff') + C(11, -4, 2.4, '#222') + '<path d="M20 -2 L28 1 L20 4Z" fill="#4A4038"/><path d="M0 14 V22 M6 14 V22" stroke="#8A6A4A" stroke-width="2"/>');
  for (i = 0; i < 9; i++) s += G(60 + r() * 60, 490 + i * 34, .5, petals(5, 11, 12, 11, '#D6293A') + C(0, 0, 6, '#FFD43B'));
  return svg(s + flakes(r, 70, 40, 500));
}
ART.THEMES = ART.THEMES.concat([
  { id: 'sunfl', name: '해바라기 언덕', ic: '🌻', fx: '', draw: sunflower }, { id: 'lotus', name: '연꽃 연못', ic: '💮', fx: '', draw: lotus },
  { id: 'hydra', name: '수국 정원', ic: '💠', fx: '', draw: hydrangea }, { id: 'tea', name: '초록 차밭', ic: '🍵', fx: '', draw: tea },
  { id: 'bamboo', name: '대나무 숲', ic: '🎋', fx: '', draw: bamboo }, { id: 'rice', name: '황금 들녘', ic: '🌾', fx: '', draw: rice },
  { id: 'cosmos', name: '코스모스 길', ic: '🚲', fx: '', draw: cosmos }, { id: 'persim', name: '감나무 마당', ic: '🍊', fx: 'leaf', draw: persimmon },
  { id: 'sunrise', name: '해돋이 바다', ic: '🌅', fx: '', draw: sunrise }, { id: 'kite', name: '연 날리는 언덕', ic: '🎏', fx: '', draw: kites }
]);
ART.STAGES = ART.THEMES.length; // 열 단계마다 돌아가며 나오는 배경 수
// 첫 화면 배경: 1월부터 12월까지 차례대로 (순서를 바꾸면 그 달의 배경이 바뀌어요)
ART.MONTH0 = ART.THEMES.length;
ART.THEMES = ART.THEMES.concat([
  { id: 'm1', name: '눈꽃 나무와 눈사람', ic: '⛄', fx: 'snow', draw: winterB },
  { id: 'm2', name: '동백꽃과 장독대', ic: '🌺', fx: 'snow', draw: winterC },
  { id: 'm3', name: '고향 꽃동산', ic: '🌷', fx: 'petal', draw: springC },
  { id: 'm4', name: '벚꽃 시냇가', ic: '🌸', fx: 'petal', draw: springA },
  { id: 'm5', name: '제주 유채꽃', ic: '🌼', fx: 'petal2', draw: springB },
  { id: 'm6', name: '해바라기 들판', ic: '🌻', fx: '', draw: summerC },
  { id: 'm7', name: '연꽃 정자', ic: '🌿', fx: '', draw: summerB },
  { id: 'm8', name: '푸른 바닷가', ic: '🏖️', fx: '', draw: summerA },
  { id: 'm9', name: '한가위 보름달', ic: '🌕', fx: '', draw: autumnC },
  { id: 'm10', name: '황금 들녘과 감나무', ic: '🌾', fx: 'leaf', draw: autumnB },
  { id: 'm11', name: '단풍 숲길', ic: '🍁', fx: 'leaf', draw: autumnA },
  { id: 'm12', name: '불 켜진 한옥마을', ic: '🏮', fx: 'snow', draw: winterA }
]);
})();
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
  // 단계가 500까지 늘어나서 더한 소품
  { id: 'bell', name: '방울 목걸이', ic: '🔔', need: 65, slot: 'neck' },
  { id: 'balloon', name: '빨간 풍선', ic: '🎈', need: 100, slot: 'side' },
  { id: 'sunglass', name: '선글라스', ic: '😎', need: 140, slot: 'face' },
  { id: 'gat', name: '멋진 갓', ic: '🎩', need: 170, slot: 'head' },
  { id: 'bouquet', name: '꽃다발', ic: '💐', need: 230, slot: 'side' },
  { id: 'beret', name: '베레모', ic: '🎨', need: 260, slot: 'head' },
  { id: 'hanbok', name: '색동저고리', ic: '👘', need: 300, slot: 'neck' },
  { id: 'pinwheel', name: '바람개비', ic: '🌀', need: 350, slot: 'side' },
  { id: 'bunny', name: '토끼 머리띠', ic: '🐰', need: 400, slot: 'head' },
  { id: 'heartg', name: '하트 안경', ic: '💗', need: 460, slot: 'face' },
  { id: 'fan', name: '태극 부채', ic: '🎐', need: 520, slot: 'side' },
  { id: 'chef', name: '요리사 모자', ic: '👨‍🍳', need: 600, slot: 'head' },
  { id: 'lei', name: '꽃목걸이', ic: '🌺', need: 700, slot: 'neck' },
  { id: 'melon', name: '수박 한 쪽', ic: '🍉', need: 800, slot: 'side' },
  { id: 'cap', name: '야구 모자', ic: '🧢', need: 900, slot: 'head' },
  { id: 'medal', name: '금메달', ic: '🥇', need: 1000, slot: 'neck' },
  { id: 'mustache', name: '멋쟁이 콧수염', ic: '🧔', need: 1150, slot: 'face' },
  { id: 'jokduri', name: '꽃 족두리', ic: '👸', need: 1300, slot: 'head' },
  { id: 'wand', name: '별 요술봉', ic: '⭐', need: 1450, slot: 'side' },
  { id: 'pearl', name: '진주 목걸이', ic: '📿', need: 1600, slot: 'neck' },
  { id: 'maple', name: '단풍 머리핀', ic: '🍁', need: 1800, slot: 'head' },
  { id: 'drum', name: '작은 북', ic: '🥁', need: 2000, slot: 'side' },
  { id: 'starg', name: '별 안경', ic: '🤩', need: 2250, slot: 'face' },
  { id: 'grad', name: '학사모', ic: '🎓', need: 2500, slot: 'head' },
  { id: 'cape', name: '영웅 망토', ic: '🦸', need: 2800, slot: 'neck' },
  { id: 'rainbow', name: '무지개 머리띠', ic: '🌈', need: 3100, slot: 'head' },
  { id: 'trophy', name: '금빛 우승컵', ic: '🏆', need: 3500, slot: 'side' },
  { id: 'santa', name: '산타 모자', ic: '🎅', need: 1, slot: 'head', month: 12 }
];
ART.SLOTS = [{ id: 'head', name: '머리', ic: '🎩' }, { id: 'face', name: '얼굴', ic: '👓' }, { id: 'neck', name: '목', ic: '🧣' }, { id: 'side', name: '손', ic: '🎈' }];
ART.ACC.sort(function (a, b) { return a.need - b.need; });
/* 새 모양 소품 */
[['cotton', '솜사탕', 'side'], ['beanie', '방울 털모자', 'head'], ['umbrella', '노란 우산', 'side'], ['tie', '신사 넥타이', 'neck'], ['party', '생일 고깔', 'head'], ['mono', '신사 외알 안경', 'face'], ['icecream', '아이스크림', 'side'],
 ['berry', '딸기 모자', 'head'], ['pouch', '복주머니', 'neck'], ['flowerg', '꽃 안경', 'face'], ['lantern', '청사초롱', 'side'], ['cowboy', '카우보이 모자', 'head'], ['teddy', '곰 인형', 'side'], ['clover', '네잎클로버', 'neck'],
 ['kite', '가오리연', 'side'], ['chick', '병아리 친구', 'head'], ['goggles', '파란 물안경', 'face'], ['sunhat', '해바라기 머리띠', 'head'], ['cheeks', '하트 볼 스티커', 'face'], ['carna', '빨간 카네이션', 'neck'], ['royal', '장원급제 어사화', 'head']
 , ['laurel', '금빛 월계관', 'head'], ['tiara', '은빛 티아라', 'head'], ['phones', '헤드폰', 'head'], ['frog', '개구리 모자', 'head'], ['bear', '곰돌이 머리띠', 'head'], ['mushroom', '버섯 모자', 'head'], ['pumpkin', '호박 모자', 'head'], ['captain', '선장 모자', 'head'],
 ['fireman', '소방관 모자', 'head'], ['helmet', '노란 안전모', 'head'], ['silk', '마술사 모자', 'head'], ['bee', '꿀벌 더듬이', 'head'], ['antler', '사슴 뿔', 'head'], ['unicorn', '유니콘 뿔', 'head'], ['kerchief', '물방울 두건', 'head'], ['sprout', '새싹', 'head'], ['cherry', '체리 핀', 'head'],
 ['butterfly', '나비 핀', 'head'], ['propeller', '프로펠러 모자', 'head'], ['bucket', '벙거지 모자', 'head'], ['halo', '천사 고리', 'head'], ['cake', '케이크 모자', 'head'], ['egg', '달걀 껍질 모자', 'head'], ['general', '장군 투구', 'head'], ['starband', '별 머리띠', 'head'],
 ['clown', '빨간 코', 'face'], ['mask', '무도회 가면', 'face'], ['square', '까만 뿔테 안경', 'face'], ['threed', '입체 영화 안경', 'face'], ['beard', '산신령 수염', 'face'], ['patch', '해적 안대', 'face'], ['ski', '스키 고글', 'face'], ['rose', '입에 문 장미', 'face'], ['swirl', '빙글빙글 안경', 'face'], ['band', '볼 반창고', 'face'], ['reading', '돋보기 안경', 'face'],
 ['whistle', '호루라기', 'neck'], ['camera', '카메라', 'neck'], ['bib', '하트 턱받이', 'neck'], ['stetho', '청진기', 'neck'], ['locket', '하트 목걸이', 'neck'], ['key', '황금 열쇠', 'neck'], ['ruff', '레이스 목장식', 'neck'], ['tube', '물놀이 튜브', 'neck'], ['bag', '책가방', 'neck'], ['bandana', '삼각 스카프', 'neck'], ['sash', '최고 어깨띠', 'neck'], ['sailor', '세일러 옷깃', 'neck'], ['binoc', '쌍안경', 'neck'], ['vest', '포근한 털조끼', 'neck'],
 ['book', '그림책', 'side'], ['fishbread', '붕어빵', 'side'], ['tea', '따뜻한 찻잔', 'side'], ['guitar', '기타', 'side'], ['mic', '마이크', 'side'], ['flag', '응원 깃발', 'side'], ['rod', '낚싯대', 'side'], ['can', '물뿌리개', 'side'], ['apple', '빨간 사과', 'side'], ['lollipop', '막대사탕', 'side'], ['corn', '옥수수', 'side'], ['gift', '선물 상자', 'side'], ['trumpet', '나팔', 'side'], ['pot', '튤립 화분', 'side']
].forEach(function (x) { ART.ACC.push({ id: x[0], name: x[1], ic: '🎁', slot: x[2] }); });
/* 소품 받는 순서. 모두 120개이고, 전체 게임에서 깬 단계를 더한 수가 3이면 첫 소품, 800이면 마지막 소품이에요.
   처음엔 5단계, 뒤로 갈수록 8단계쯤마다 하나씩이에요. 순서를 바꾸려면 이름만 옮기면 돼요. */
var ACCORDER = ('ribbon flower bowtie sprout hat apple bell cherry scarf balloon ' +
  'clown wreath lollipop butterfly sunglass whistle gat gift phones glasses ' +
  'bouquet bear crown book bandana beret cotton band hanbok beanie ' +
  'tea pinwheel bee heartg locket bunny umbrella frog tie square ' +
  'party mic bib fan starband mono chef corn lei bucket ' +
  'icecream threed berry camera melon cap pouch mushroom flowerg lantern ' +
  'cowboy sailor teddy propeller mask medal flag helmet mustache guitar ' +
  'jokduri clover kite chick patch ruff fishbread laurel goggles binoc ' +
  'can pumpkin pearl wand sunhat cheeks stetho pot captain drum ' +
  'rose maple carna rod egg reading key trumpet fireman swirl ' +
  'tube starg antler bag grad unicorn vest halo beard cape ' +
  'kerchief silk ski cake tiara sash rainbow general royal trophy').split(' ');
var ACCEND = 800; // 마지막 소품을 받는 단계
// 12.25-4 판에서 이미 받은 소품은 간격이 늘어나도 그대로 둬요 (그때의 받는 단계)
var OLDNEED = 'ribbon flower bowtie hat bell scarf balloon wreath sunglass gat glasses bouquet crown beret hanbok pinwheel bunny heartg fan chef lei melon cap medal mustache jokduri wand pearl maple drum starg grad cape rainbow'.split(' ');
ART.accHad = 0; // 받는 순서가 바뀌던 날까지 깬 단계 수 (index.html이 넣어 줘요)
(function () {
  var N = {}, m = ACCORDER.length - 1, avg = (ACCEND - 3) / m; // 간격이 5에서 시작해 조금씩 넓어져요
  ACCORDER.forEach(function (id, k) { N[id] = Math.round(3 + 5 * k + (avg - 5) * k * k / m); });
  ART.ACC.forEach(function (a) { var i = OLDNEED.indexOf(a.id); if (N[a.id]) a.need = N[a.id]; a.old = i < 0 ? 0 : i ? 2 + i * 8 : 3; });
  ART.ACC.sort(function (a, b) { return a.need - b.need; });
})();
var ACCMAP = {}; ART.ACC.forEach(function (a) { ACCMAP[a.id] = a; });
ART.accOpen = function (a, n) { return (n >= a.need || (a.old && a.old <= ART.accHad)) && (!a.month || new Date().getMonth() + 1 === a.month); };
ART.accById = function (id) { id = String(id || '').split('~')[0]; return ACCMAP.hasOwnProperty(id) ? ACCMAP[id] : null; };
ART.accNext = function (n) { for (var i = 0; i < ART.ACC.length; i++) if (!ART.ACC[i].month && !ART.accOpen(ART.ACC[i], n)) return ART.ACC[i]; return null; }; // 다음에 받을 소품
var BOX = { head: '6 -24 108 74', face: '28 34 64 44', neck: '16 78 88 52', side: '-10 0 56 116',
  ribbon: '64 6 48 36', flower: '14 10 38 34', crown: '32 -10 56 38', beret: '18 -10 88 46', maple: '50 -6 62 48', jokduri: '34 -12 52 52', hat: '8 -4 104 44', wreath: '16 10 88 48', santa: '20 -6 90 50', mustache: '28 60 64 28', bell: '26 80 68 32', bowtie: '36 82 48 28', lei: '24 76 72 38', pearl: '24 78 72 40', fan: '-4 54 48 60', melon: '-6 68 52 46', drum: '-2 58 46 54', bouquet: '-4 60 48 56',
  sprout: '32 -13 55 43', apple: '-2 52 46 62', cherry: '64 -3 46 46', scarf: '24 80 71 47', balloon: '-4 3 45 112', clown: '42 50 36 30', lollipop: '-2 36 43 78', butterfly: '56 -5 54 47', sunglass: '30 42 61 30', whistle: '28 82 63 42', gat: '6 -8 109 104', gift: '-4 52 49 62', phones: '10 8 101 68', glasses: '32 39 55 30', bear: '20 -2 81 38', book: '-4 59 49 55', bandana: '28 80 65 49', cotton: '-4 30 46 84', band: '27 53 74 30', hanbok: '20 84 81 43', beanie: '22 -20 77 61', tea: '0 40 49 74', pinwheel: '-2 44 45 71', bee: '20 -22 80 58', heartg: '29 40 62 30', locket: '28 82 63 42', bunny: '26 -24 67 57', umbrella: '-10 18 59 97', frog: '22 -14 77 52', tie: '34 82 51 49', square: '29 40 62 30', party: '36 -32 49 61', mic: '1 38 47 77', bib: '26 84 68 45', starband: '24 -26 72 61', mono: '34 35 62 58', chef: '21 -22 79 52', corn: '0 36 42 78', bucket: '16 -16 87 52', icecream: '4 34 38 82', threed: '26 40 67 30', berry: '21 -22 78 58', camera: '30 82 59 48', cap: '22 -4 93 43', pouch: '28 82 63 49', mushroom: '14 -20 91 56', flowerg: '27 36 65 37', lantern: '-4 43 44 70', cowboy: '4 -14 111 50', sailor: '22 82 77 44', teddy: '-4 58 46 60', propeller: '24 -26 71 57', mask: '24 6 75 64', medal: '32 82 55 42', flag: '4 30 47 84', helmet: '16 -12 89 47', guitar: '-13 22 54 92', clover: '28 82 63 48', kite: '-12 0 53 114', chick: '32 -28 55 58', patch: '22 38 77 34', ruff: '17 77 86 36', fishbread: '-2 64 51 51', laurel: '11 5 99 57', goggles: '22 40 77 30', binoc: '30 82 59 48', can: '-14 66 56 49', pumpkin: '20 -28 81 60', wand: '-4 44 46 71', sunhat: '18 -13 83 54', cheeks: '22 28 75 54', stetho: '30 78 59 52', pot: '0 32 42 83', captain: '21 -14 78 53', rose: '40 56 61 34', carna: '34 84 51 46', rod: '-7 20 48 94', egg: '24 -16 73 53', reading: '24 50 73 44', key: '28 82 63 49', trumpet: '-12 34 54 81', fireman: '8 -16 103 54', swirl: '30 40 59 31', tube: '18 98 85 30', starg: '27 36 66 34', antler: '20 -20 79 55', bag: '16 84 87 42', grad: '8 -14 103 57', unicorn: '24 -30 71 71', vest: '28 83 63 48', halo: '21 -20 78 30', beard: '30 37 59 93', cape: '8 84 103 47', kerchief: '20 0 92 67', silk: '14 -23 91 61', ski: '20 38 79 32', cake: '30 -32 61 63', tiara: '30 -16 59 48', sash: '30 80 62 48', rainbow: '16 -12 87 49', general: '20 -28 80 95', royal: '-3 -24 128 57', trophy: '-6 56 52 58' };
ART.accPic = function (id) { var a = ART.accById(id); return a ? '<svg viewBox="' + (BOX[a.id] || BOX[a.slot]) + '" aria-hidden="true">' + acc(a.id).replace(PAW, '').replace(/<ellipse[^>]*rx="8" ry="7" fill="#FFF4E0"[^>]*>/, '') + '</svg>' : ''; }; // 소품만 그린 그림
function star5(x, y, R, f, st) { var d = '', i; for (i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? R * .46 : R; d += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1); } return '<path d="' + d + 'Z" fill="' + f + '" stroke="' + st + '" stroke-width="1.6" stroke-linejoin="round"/>'; }
function bloom(x, y, z, c) { var g = '', i; for (i = 0; i < 5; i++) { var t = i * 72 * Math.PI / 180; g += '<circle cx="' + (x + 4 * z * Math.cos(t)).toFixed(1) + '" cy="' + (y + 4 * z * Math.sin(t)).toFixed(1) + '" r="' + (3.3 * z).toFixed(1) + '" fill="' + c + '"/>'; } return g + '<circle cx="' + x + '" cy="' + y + '" r="' + (2 * z).toFixed(1) + '" fill="#F59F00"/>'; }
var PAW = '<ellipse cx="20" cy="104" rx="8" ry="7" fill="#FFF4E0" stroke="#5C3D2E" stroke-width="2.2"/><path d="M27 102 Q34 99 38 100" stroke="#5C3D2E" stroke-width="2.2" fill="none"/>';
/* ---- 소품 그림 모음 2 (그리기 도우미 + 그림) ---- */
function pa(d, f, st, w, x) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (w || 1.8) + '" stroke-linejoin="round" stroke-linecap="round"' : '') + (x ? ' ' + x : '') + '/>'; }
function el(x, y, a, b, f, st, w, t) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + (f || 'none') + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (w || 1.8) + '"' : '') + (t ? ' transform="' + t + '"' : '') + '/>'; }
function ci(x, y, r, f, st, w) { return el(x, y, r, r, f, st, w); }
function re(x, y, w, h, r, f, st, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + (f || 'none') + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (sw || 1.8) + '"' : '') + '/>'; }
function gr(t, g) { return '<g transform="' + t + '">' + g + '</g>'; }
function mir(g) { return g + gr('matrix(-1 0 0 1 120 0)', g); } // 좌우 똑같이
function hrt(x, y, z, f, st) { return gr('translate(' + x + ' ' + y + ') scale(' + z + ')', pa('M0 8 C-13 0 -9 -9 -4 -8 Q-1 -7 0 -4 Q1 -7 4 -8 C9 -9 13 0 0 8Z', f, st, 1.6)); }
function txt(x, y, z, f, t, r) { return '<text transform="translate(' + x + ' ' + y + ')' + (r ? ' rotate(' + r + ')' : '') + '" font-size="' + z + '" font-weight="900" text-anchor="middle" fill="' + f + '">' + t + '</text>'; }
function coil(x, y, R, n) { var d = '', i; for (i = 0; i <= n * 12; i++) { var t = i * Math.PI / 6, q = R * i / (n * 12); d += (i ? 'L' : 'M') + (x + q * Math.cos(t)).toFixed(1) + ' ' + (y + q * Math.sin(t)).toFixed(1); } return d; }
var ARC = 'M28 32 Q60 4 92 32', CORD = 'M32 86 Q60 101 88 86';
var PIC2 = {
  laurel: function () { var g = '', i; for (i = 0; i < 7; i++) { var a = (-172 + i * 12.5), r = a * Math.PI / 180; [31, 41].forEach(function (R, k) { g += el((60 + R * Math.cos(r)).toFixed(1), (56 + R * Math.sin(r)).toFixed(1), 6.6, 3, k ? '#FFD43B' : '#FFE88A', '#C98A1E', 1.2, 'rotate(' + (a + (k ? 60 : 120)) + ' ' + (60 + R * Math.cos(r)).toFixed(1) + ' ' + (56 + R * Math.sin(r)).toFixed(1) + ')'); }); } return pa('M25 52 A36 36 0 0 1 95 52', '', '#C98A1E', 2) + mir(g) + ci(60, 19, 3.4, '#F03E3E', '#A61E1E', 1.2); },
  tiara: function () { return pa('M34 28 Q60 13 86 28 L83 11 L73 17 L68 1 L60 -9 L52 1 L47 17 L37 11Z', '#EDF6FF', '#6C96C4', 2) + pa('M36 24 Q60 9 84 24', '', '#6C96C4', 1.6) + ci(60, 5, 4.4, '#FF8FBC', '#C2255C', 1.4) + ci(46, 21, 2.4, '#74C0FC', '#1971C2', 1) + ci(74, 21, 2.4, '#74C0FC', '#1971C2', 1) + ci(37, 10, 2.4, '#fff', '#6C96C4', 1.2) + ci(83, 10, 2.4, '#fff', '#6C96C4', 1.2) + ci(60, -10, 2.8, '#fff', '#6C96C4', 1.2); },
  phones: function () { return pa('M22 54 Q18 12 60 11 Q102 12 98 54', '', '#212529', 7) + pa('M22 54 Q18 12 60 11 Q102 12 98 54', '', '#868E96', 3) + mir(re(13, 44, 15, 28, 7, '#FF6B6B', '#A61E1E', 2) + re(25, 48, 6, 20, 3, '#343A40', '#16191c', 1.4) + pa('M18 51 V60', '', '#fff', 2.4)); },
  frog: function () { return pa('M26 35 Q20 2 60 0 Q100 2 94 35 Q60 20 26 35Z', '#69DB7C', '#2B8A3E', 2) + mir(ci(40, 0, 10, '#69DB7C', '#2B8A3E', 2) + ci(40, -1, 6, '#fff') + ci(41, -1, 3.2, '#2B1D16') + ci(40, -2.4, 1.1, '#fff') + el(36, 18, 4, 2.6, '#FF8FA3')) + pa('M48 14 Q60 22 72 14', '', '#2B8A3E', 2.4); },
  bear: function () { return pa(ARC, '', '#8D5B3A', 5) + mir(ci(35, 13, 12, '#B97A4B', '#6B4226', 2) + ci(35, 14.5, 6.4, '#F1D3B3')); },
  mushroom: function () { return pa('M18 29 Q20 -14 60 -16 Q100 -14 102 29 Q60 13 18 29Z', '#F03E3E', '#A61E1E', 2) + pa('M22 27.500 Q60 12 98 27.500 L95 33 Q60 20 25 33Z', '#FFF3E0', '#C9A77A', 1.6) + ci(42, -1, 6.4, '#fff') + ci(66, -7, 5, '#fff') + ci(84, 8, 6, '#fff') + ci(60, 8, 4.4, '#fff') + ci(29, 14, 4.4, '#fff'); },
  pumpkin: function () { return mir(el(38, 9, 15, 19, '#FF922B', '#B84F00', 1.8) + el(48, 8, 13, 21, '#FFA94D', '#B84F00', 1.6)) + el(60, 8, 10, 21, '#FFB866', '#B84F00', 1.6) + pa('M57 -12 Q55 -22 64 -24 L68 -19 Q63 -17 64 -12Z', '#2F9E44', '#1B5E2A', 1.6) + pa('M64 -14 Q74 -24 84 -15 Q76 -8 64 -14Z', '#69DB7C', '#1B5E2A', 1.6); },
  captain: function () { return pa('M25 17 Q20 -8 60 -10 Q100 -8 95 17 Q60 3 25 17Z', '#fff', '#8FA0B3', 2) + pa('M31 16 Q60 5 89 16 L89 27 Q60 16 31 27Z', '#1C3F73', '#0B2447', 1.8) + pa('M31 27 Q60 16 89 27 Q80 38 60 35 Q40 38 31 27Z', '#212529', '#0f1113', 1.8) + pa('M60 -4 V9 M53 3 Q54 10 60 10 Q66 10 67 3 M56 0 H64', '', '#D08A00', 2.4) + ci(60, -5.5, 2, '#fff', '#D08A00', 1.6) + pa('M33 21 Q60 10 87 21', '', '#FFD43B', 1.8); },
  fireman: function () { return pa('M28 29 Q29 -6 60 -8 Q91 -6 92 29 Q60 18 28 29Z', '#E03131', '#8A1B1B', 2) + pa('M55 -7 Q60 -17 65 -7 V18 H55Z', '#FF8787', '#8A1B1B', 1.6) + pa('M12 31 Q60 8 108 31 Q100 40 60 28 Q20 40 12 31Z', '#C92A2A', '#8A1B1B', 2) + pa('M47 1 H73 V13 Q71 22 60 25 Q49 22 47 13Z', '#FFD43B', '#A86A00', 1.8) + txt(60, 15, 11, '#8A1B1B', '119'); },
  helmet: function () { return pa('M28 27 Q29 -7 60 -9 Q91 -7 92 27 Q60 17 28 27Z', '#FFD43B', '#B87A00', 2) + pa('M49 -7 Q45 6 46 20 M71 -7 Q75 6 74 20', '', '#B87A00', 2.2) + pa('M19 31 Q24 23 32 24 Q60 13 88 24 Q96 23 101 31 Q60 20 19 31Z', '#FFE066', '#B87A00', 2) + pa('M60 -1 V11 M54 5 H66', '', '#2F9E44', 4.4); },
  silk: function () { return el(60, 26, 42, 8.5, '#343A40', '#16191c', 2) + pa('M38 25 L34 -16 Q60 -23 86 -16 L82 25 Q60 32 38 25Z', '#212529', '#16191c', 2) + pa('M37 13 Q60 20 83 13 L82 23 Q60 30 38 23Z', '#9775FA', '#5F3DC4', 1.4) + star5(60, -2, 7.5, '#FFD43B', '#E67700') + ci(44, -6, 1.6, '#FFE066') + ci(75, 4, 1.6, '#FFE066') + ci(74, -11, 1.4, '#fff'); },
  bee: function () { return pa(ARC, '', '#343A40', 5) + mir(pa('M46 17 Q43 0 33 -8', '', '#343A40', 3.2) + ci(31, -11, 7.5, '#FFD43B', '#B87A00', 2) + ci(29, -13, 2, '#fff')); },
  antler: function () { var d = 'M43 22 Q34 6 40 -16 M38 5 Q28 2 24 -8 M38 -3 Q48 -6 49 -15'; return mir(pa(d, '', '#5C3317', 8) + pa(d, '', '#C6935F', 4.6)) + pa(ARC, '', '#C92A2A', 5) + ci(60, 18, 4.6, '#FFD43B', '#C98A1E', 1.4) + el(50, 18, 7, 3.4, '#2F9E44', '#1B5E2A', 1.2, 'rotate(-18 50 18)') + el(70, 18, 7, 3.4, '#2F9E44', '#1B5E2A', 1.2, 'rotate(18 70 18)'); },
  unicorn: function () { return pa('M51 20 L60 -26 L69 20 Q60 14 51 20Z', '#FFF0C9', '#D08A00', 2) + pa('M53 9 L67 4 M55 -1 L65 -6 M57.500 -11 L63 -14', '', '#D08A00', 1.8) + ci(35, 31, 7, '#74C0FC', '#1971C2', 1.4) + ci(44, 23, 8.5, '#B197FC', '#6741D9', 1.4) + ci(85, 31, 7, '#FFE066', '#E8A200', 1.4) + ci(76, 23, 8.5, '#FF9EC4', '#D6336C', 1.4); },
  kerchief: function () { return pa('M24 46 Q18 5 60 3 Q102 5 96 46 Q86 23 60 22 Q34 23 24 46Z', '#F06595', '#A61E4D', 2) + [[34, 24], [46, 14], [60, 10], [74, 14], [86, 24], [28, 35], [92, 35]].map(function (q) { return ci(q[0], q[1], 2.8, '#fff'); }).join('') + pa('M91 44 Q102 38 108 46 Q103 52 94 50Z M92 47 Q100 56 97 63 Q89 60 90 50Z', '#F06595', '#A61E4D', 1.8); },
  sprout: function () { return el(60, 22, 11, 4.6, '#8D5B3A', '#5C3317', 1.6) + pa('M60 21 Q59 10 60 3', '', '#2F9E44', 3.8) + pa('M60 5 Q42 8 36 -9 Q55 -13 60 5Z', '#69DB7C', '#2B8A3E', 1.8) + pa('M60 5 Q78 8 84 -9 Q65 -13 60 5Z', '#8CE99A', '#2B8A3E', 1.8) + pa('M44 -4 Q52 -2 57 3 M76 -4 Q68 -2 63 3', '', '#2B8A3E', 1.3); },
  cherry: function () { return pa('M77 26 Q78 12 88 5 M93 23 Q94 12 88 5', '', '#2F9E44', 2.4) + pa('M88 5 Q98 -4 107 4 Q98 12 88 5Z', '#69DB7C', '#2B8A3E', 1.6) + ci(76, 31, 8, '#F03E3E', '#A61E1E', 1.8) + ci(94, 29, 8, '#F03E3E', '#A61E1E', 1.8) + ci(73, 28, 2, '#fff') + ci(91, 26, 2, '#fff'); },
  butterfly: function () { var w = pa('M0 0 Q-3 -19 -17 -16 Q-25 -7 -13 1 Q-21 10 -11 14 Q-2 13 0 3Z', '#74C0FC', '#1864AB', 1.8) + ci(-12, -8, 3, '#FFE066') + ci(-10, 8, 2.2, '#fff'); return gr('translate(82 20) rotate(14)', w + gr('scale(-1 1)', w) + pa('M0 -9 V12', '', '#343A40', 3.4) + pa('M-1 -9 Q-4 -16 -8 -17 M1 -9 Q4 -16 8 -17', '', '#343A40', 1.6)); },
  propeller: function () { return pa('M28 28 Q28 -4 60 -6 Q92 -4 92 28 Q60 17 28 28Z', '#FFD43B', '#9A6A00', 2) + pa('M28 28 Q28 -4 60 -6 Q43 4 44 22 Q36 25 28 28Z', '#FF6B6B', '#9A6A00', 1.6) + pa('M92 28 Q92 -4 60 -6 Q77 4 76 22 Q84 25 92 28Z', '#4DABF7', '#9A6A00', 1.6) + pa('M60 -6 V-15', '', '#495057', 3) + el(46, -16, 14, 4.6, '#51CF66', '#237032', 1.6, 'rotate(-6 46 -16)') + el(74, -16, 14, 4.6, '#FF922B', '#B84F00', 1.6, 'rotate(-6 74 -16)') + ci(60, -16, 3.6, '#fff', '#495057', 1.6); },
  bucket: function () { return pa('M35 14 L41 -9 Q60 -16 79 -9 L85 14 Q60 6 35 14Z', '#A9C46C', '#55702A', 2) + pa('M35 13 Q60 4 85 13 L100 33 Q60 17 20 33Z', '#BFD98A', '#55702A', 2) + pa('M31 22 Q60 11 89 22', '', '#55702A', 1.4, 'stroke-dasharray="3 3.4"') + pa('M37 8 Q60 0 83 8', '', '#55702A', 3) + bloom(72, 3, 1.15, '#fff'); },
  halo: function () { return el(60, -1, 25, 7.5, '', '#D08A00', 7.6) + el(60, -1, 25, 7.5, '', '#FFE066', 4.6) + pa('M43 -5 Q50 -8 58 -8', '', '#fff', 2) + pa('M28 -14 v7 M24.500 -10.500 h7 M92 -16 v7 M88.500 -12.500 h7', '', '#FFC53D', 2); },
  cake: function () { return pa('M33 28 V5 Q60 -4 87 5 V28 Q60 18 33 28Z', '#FFE3B8', '#A8692B', 2) + pa('M33 18 Q60 8 87 18', '', '#FF8FBC', 3.4) + pa('M33 9 V4 Q35 -5 60 -6 Q85 -5 87 4 V9 Q83 15 79 8 Q74 15 69 7 Q64 14 60 6 Q55 14 51 7 Q46 15 41 8 Q37 15 33 9Z', '#FF9EC4', '#C2255C', 1.8) + ci(44, -1, 3.4, '#F03E3E', '#A61E1E', 1.2) + ci(76, -1, 3.4, '#F03E3E', '#A61E1E', 1.2) + re(57, -17, 6, 14, 1.6, '#74C0FC', '#1971C2', 1.4) + pa('M57 -8 L63 -12', '', '#fff', 1.6) + pa('M60 -28 Q67 -21 60 -17 Q53 -21 60 -28Z', '#FFA94D', '#E8590C', 1.4); },
  egg: function () { return pa('M27 33 L27 24 Q29 -11 60 -13 Q91 -11 93 24 L93 33 L85 23 L77 32 L69 21 L60 30 L51 21 L43 32 L35 23Z', '#FFFDF5', '#B9A98A', 2.2) + pa('M44 -2 Q36 5 35 14', '', '#F0E4CC', 4) + pa('M72 2 l5 5 -4 4 6 5', '', '#B9A98A', 1.8); },
  general: function () { return mir(pa('M31 27 Q20 44 25 64 L37 61 Q32 44 38 30Z', '#C92A2A', '#7A1414', 1.8) + ci(29, 42, 1.7, '#FFD43B') + ci(29.500, 51, 1.7, '#FFD43B') + ci(31, 59, 1.7, '#FFD43B')) + pa('M29 31 Q29 1 60 -5 Q91 1 91 31 Q60 20 29 31Z', '#5C6670', '#212529', 2) + pa('M55 -4 Q60 -7 65 -4 L66 21 H54Z', '#FFD43B', '#9A6A00', 1.6) + pa('M31 30 Q60 17 89 30 L86 37 Q60 25 34 37Z', '#E8A200', '#7A5200', 1.8) + pa('M60 -5 V-13', '', '#9A6A00', 3.4) + pa('M51 -20 Q60 -28 69 -20 Q72 -10 60 -10 Q48 -10 51 -20Z', '#E03131', '#7A1414', 1.8) + ci(41, 12, 2, '#FFD43B') + ci(79, 12, 2, '#FFD43B'); },
  starband: function () { return pa(ARC, '', '#9775FA', 5) + mir(pa('M46 17 q-6 -3 -2 -6 q4 -3 -3 -6 q-5 -2 -1 -5', '', '#5F3DC4', 2) + star5(38, -11, 11, '#FFD43B', '#E67700')); },
  clown: function () { return ci(60, 65, 8.6, '#FF3B3B', '#A61E1E', 1.8) + el(57, 62, 2.6, 1.9, '#fff'); },
  mask: function () { return pa('M86 46 Q100 28 92 10 Q82 24 82 44Z', '#FF9EC4', '#C2255C', 1.6) + pa('M88 42 Q94 28 91 16', '', '#C2255C', 1.2) + pa('M27 46 Q44 36 60 46 Q76 36 93 46 Q93 68 76 67 Q66 66 60 59 Q54 66 44 67 Q27 68 27 46Z M38 55 a8 6.500 0 1 0 16 0 a8 6.500 0 1 0 -16 0Z M66 55 a8 6.500 0 1 0 16 0 a8 6.500 0 1 0 -16 0Z', '#9775FA', '#5F3DC4', 1.8, 'fill-rule="evenodd"') + el(46, 55, 8, 6.5, '', '#FFD43B', 1.8) + el(74, 55, 8, 6.5, '', '#FFD43B', 1.8) + ci(60, 48, 2.4, '#FFD43B', '#C98A1E', 1); },
  square: function () { return re(32.500, 45, 24.500, 20, 4.500, 'rgba(255,255,255,.3)', '#212529', 4.6) + re(63, 45, 24.500, 20, 4.500, 'rgba(255,255,255,.3)', '#212529', 4.6) + pa('M57 52 Q60 50 63 52', '', '#212529', 4) + pa('M37 52 L41 48.500 M67.500 52 L71.500 48.500', '', '#fff', 2); },
  threed: function () { return pa('M30 43 H90 V62 Q90 66 86 66 H67 L62 60 H58 L53 66 H34 Q30 66 30 62Z M35 48 V61 H53 V48Z M67 48 V61 H85 V48Z', '#fff', '#8F9BA8', 1.8, 'fill-rule="evenodd"') + re(35, 48, 18, 13, 1, 'rgba(240,62,62,.55)') + re(67, 48, 18, 13, 1, 'rgba(28,126,214,.55)'); },
  beard: function () { return pa('M34 68 Q32 98 47 111 Q53 119 60 127 Q67 119 73 111 Q88 98 86 68 Q80 82 68 82 Q64 79.500 60 81 Q56 79.500 52 82 Q40 82 34 68Z', '#fff', '#A9B4C0', 2) + pa('M46 90 Q48 103 54 110 M74 90 Q72 103 66 110 M60 90 V114', '', '#C6CED7', 1.8) + mir(pa('M37 45 Q45 38 54 43', '', '#A9B4C0', 7) + pa('M37 45 Q45 38 54 43', '', '#fff', 4.4)); },
  patch: function () { return pa('M26 41 Q60 43 96 60', '', '#212529', 3.2) + pa('M61 46 Q74 42 88 49 Q89 65 76 68 Q62 65 61 46Z', '#212529', '#0f1113', 2) + hrt(75, 56, .62, '#fff'); },
  ski: function () { return pa('M24 52 H96', '', '#E64980', 9) + re(31, 42, 58, 25, 12, 'rgba(132,94,247,.38)', '#4B2E9E', 8) + re(31, 42, 58, 25, 12, '', '#fff', 4.6) + pa('M40 50 L48 46 M44 56 L56 49', '', '#fff', 2.2); },
  rose: function () { return pa('M44 79 Q64 80 84 71', '', '#2F9E44', 3) + pa('M66 77 Q70 68 77 71 Q75 78 66 77Z', '#69DB7C', '#2B8A3E', 1.3) + pa('M56 79 Q56 87 49 86 Q48 80 56 79Z', '#69DB7C', '#2B8A3E', 1.3) + ci(89, 68, 9, '#E03131', '#8A1B1B', 1.8) + pa('M84 66 Q87 60 92 63 Q96 67 91 71 Q87 73 86 69 Q87 66 90 67', '', '#8A1B1B', 1.6); },
  swirl: function () { return [46, 74].map(function (x) { return ci(x, 55, 12, '#fff', '#3B2A22', 3) + pa(coil(x, 55, 9.5, 2.5), '', '#1C7ED6', 2); }).join('') + pa('M57 53 Q60 50 63 53', '', '#3B2A22', 3); },
  band: function () { return gr('translate(84 68) rotate(-20)', re(-13, -5.500, 26, 11, 5.500, '#FFD8A8', '#B87A45', 1.6) + re(-5, -5.500, 10, 11, 0, '#FFB56B') + ci(-2, -2, .9, '#fff') + ci(2, -2, .9, '#fff') + ci(-2, 2, .9, '#fff') + ci(2, 2, .9, '#fff')) + hrt(37, 70, .7, '#FF8FA3'); },
  reading: function () { return mir(pa('M34 57 Q20 74 34 90', '', '#C98A1E', 3, 'stroke-dasharray="0.1 5"') + pa('M33 54 H57 Q57 69 45 69 Q33 69 33 54Z', 'rgba(255,255,255,.38)', '#C2255C', 3)) + pa('M57 55 Q60 52 63 55', '', '#C2255C', 3); },
  whistle: function () { return pa(CORD, '', '#E03131', 3.6) + pa('M60 95 V101', '', '#868E96', 2.4) + pa('M56 102 H78 V109 H65 A9.500 9.500 0 1 1 56 102Z', '#FFD43B', '#A86A00', 2) + ci(56, 112, 3.6, '#7A4A20') + pa('M81 101 l4 -3 M82 106 h5', '', '#868E96', 1.8); },
  camera: function () { return pa('M34 85 L44 104 M86 85 L76 104', '', '#343A40', 3.6) + re(50, 97, 16, 8, 2, '#5C6670', '#212529', 1.6) + re(39, 101, 42, 25, 5, '#5C6670', '#212529', 2) + pa('M39 108 H81', '', '#C6864A', 3) + ci(60, 114, 9.5, '#DEE2E6', '#212529', 2) + ci(60, 114, 6, '#1C7ED6', '#0B3D73', 1.4) + ci(57.8, 111.8, 1.8, '#fff') + re(72, 103, 6, 4, 1, '#FFD43B', '#A86A00', 1); },
  bib: function () { return pa('M35 87 Q60 99 85 87 Q95 98 87 109 Q80 124 60 125 Q40 124 33 109 Q25 98 35 87Z', '#fff', '#74C0FC', 3) + pa('M39 92 Q60 103 81 92', '', '#A5D8FF', 2) + hrt(60, 111, 1.05, '#FF8FA3', '#D6336C'); },
  stetho: function () { return pa('M37 84 Q36 105 57 107 Q80 105 83 84', '', '#343A40', 4) + pa('M57 107 Q56 122 68 121', '', '#343A40', 4) + ci(76, 119, 7.5, '#DEE2E6', '#495057', 2) + ci(76, 119, 4, '#fff', '#ADB5BD', 1.2) + ci(37, 84, 3, '#868E96') + ci(83, 84, 3, '#868E96'); },
  locket: function () { return pa(CORD, '', '#D08A00', 2.6) + hrt(60, 109, 1.45, '#FF5C7A', '#B0174A') + ci(54.5, 102.5, 2.2, '#fff'); },
  key: function () { var d = 'M60 110 V128 M60 121 H67.500 M60 127 H66'; return pa(CORD, '', '#9775FA', 3) + ci(60, 103, 6.6, '', '#8A5A00', 6) + pa(d, '', '#8A5A00', 6) + ci(60, 103, 6.6, '', '#FFD43B', 3.4) + pa(d, '', '#FFD43B', 3.4); },
  ruff: function () { var g = '', i; for (i = 0; i < 11; i++) { var t = Math.PI * (1 - i / 10); g += ci((60 + 33 * Math.cos(t)).toFixed(1), (87 + 16 * Math.sin(t)).toFixed(1), 6.4, '#fff', '#B3BDC8', 1.6); } return g + pa('M30 85 Q60 107 90 85', '', '#FF9EC4', 3) + ci(60, 101, 5, '#74C0FC', '#1971C2', 1.6) + ci(58.5, 99.5, 1.4, '#fff'); },
  tube: function () { var d = 'M21 103 Q24 121 60 122 Q96 121 99 103'; return pa(d, '', '#A61E1E', 15) + pa(d, '', '#fff', 11.6) + pa(d, '', '#FF6B6B', 11.6, 'stroke-dasharray="15 13" style="stroke-linecap:butt"') + pa('M27 103 Q34 113 52 116', '', '#fff', 2, 'opacity=".7"'); },
  bag: function () { return mir(pa('M36 92 Q21 93 20 110 Q20 124 34 122Z', '#FF922B', '#9A4400', 2) + pa('M22 109 H33', '', '#9A4400', 1.6) + pa('M41 87 Q36 104 41 121', '', '#9A4400', 7.6) + pa('M41 87 Q36 104 41 121', '', '#FFB866', 4.4)) + pa('M40 105 H80', '', '#9A4400', 3.6) + re(54, 100.5, 12, 9, 2, '#FFD43B', '#9A4400', 1.8); },
  bandana: function () { return pa('M31 83 Q60 98 89 83 L88 93 Q76 104 60 125 Q44 104 32 93Z', '#E03131', '#8A1B1B', 2) + pa('M37 95 Q60 104 83 95', '', '#fff', 1.6, 'stroke-dasharray="3 3"') + [[48, 101], [60, 106], [72, 101], [60, 115], [53, 109], [67, 109]].map(function (q) { return ci(q[0], q[1], 1.8, '#fff'); }).join(''); },
  sash: function () { return pa('M34 91 L45 84 L89 115 L80 125Z', '#FFD43B', '#A86A00', 2) + pa('M37 91 L45.500 86.500 L86 115 L80 121Z', '', '#fff', 1.2) + txt(59.5, 110, 13, '#C92A2A', '최고', 37); },
  sailor: function () { return pa('M33 85 Q60 96 87 85 L95 103 Q77 100 60 116 Q43 100 25 103Z', '#fff', '#1C3F73', 2.2) + pa('M31 97 Q46 95 60 109 Q74 95 89 97', '', '#1C3F73', 2.2) + pa('M60 114 L47 108 V122Z M60 114 L73 108 V122Z', '#F03E3E', '#8A1B1B', 1.8) + ci(60, 114.5, 3.4, '#C92A2A', '#8A1B1B', 1.4); },
  binoc: function () { return pa('M34 85 L46 104 M86 85 L74 104', '', '#343A40', 3.2) + re(54, 104, 12, 9, 2, '#868E96', '#212529', 1.6) + mir(pa('M43 100 H56 L58 122 H40Z', '#5C6670', '#212529', 2) + el(49, 122, 9, 4, '#74C0FC', '#212529', 2) + pa('M44 122 q3 -2 6 -1.500', '', '#fff', 1.6)); },
  vest: function () { return mir(pa('M33 96 Q40 86 48 87 L57 105 L56 128 Q40 128 32 119Z', '#C6864A', '#6B4226', 2) + pa('M48 87.500 L57 105 L56 127', '', '#A98F74', 7) + pa('M48 87.500 L57 105 L56 127', '', '#FFF4E0', 5) + pa('M39 109 H50', '', '#6B4226', 2)) + ci(60, 110, 2.2, '#7A3E1D') + ci(60, 119, 2.2, '#7A3E1D'); },
  book: function () { return pa('M-1 66 L20 72 L41 66 V95 L20 101 L-1 95Z', '#4DABF7', '#0B4F8A', 2) + pa('M2 63 Q13 61 20 69 Q27 61 38 63 V90 Q27 88 20 96 Q13 88 2 90Z', '#fff', '#7F8A96', 1.6) + pa('M20 69 V96', '', '#7F8A96', 1.6) + pa('M25 71 Q29 68.500 34 69 M25 78 Q29 75.500 34 76 M25 85 Q29 82.500 34 83', '', '#ADB5BD', 1.8) + bloom(11, 76, 1.2, '#FF8787') + PAW; },
  fishbread: function () { return pa('M1 82 Q8 63 25 71 Q30 74 33 78 L44 67 Q46 82 44 97 L33 88 Q27 99 14 97 Q3 95 1 82Z', '#E3A04F', '#7A4A1B', 2) + ci(10, 79, 2.2, '#3B2A22') + pa('M17 73 Q13 82 18 94 M23 76 q4 3 0 6 M23 84 q4 3 0 6 M29 78 q4 3 0 6', '', '#7A4A1B', 1.6) + pa('M37 78 L41 74 M38 83 H42 M37 87 L41 91', '', '#7A4A1B', 1.6) + PAW; },
  tea: function () { return pa('M13 66 q-5 -6 0 -11 q5 -6 0 -11 M25 66 q-5 -6 0 -11 q5 -6 0 -11', '', '#9FB0C0', 2.6) + pa('M35 80 Q47 80 45 89 Q43 96 32 95', '', '#3B6EA8', 3.4) + pa('M3 75 H37 Q37 102 20 102 Q3 102 3 75Z', '#fff', '#3B6EA8', 2) + el(20, 75, 17, 4.6, '#C98A4B', '#3B6EA8', 1.8) + bloom(20, 89, 1.2, '#74A9D8') + PAW; },
  guitar: function () { return gr('rotate(-14 20 92)', re(17, 38, 6, 42, 1, '#8D5B3A', '#4A2A15', 1.6) + re(14.500, 27, 11, 13, 2.500, '#5C3317', '#3B1F0E', 1.6) + pa('M20 72 Q31 71 30 80 Q29 85 33 91 Q37 107 20 108 Q3 107 7 91 Q11 85 10 80 Q9 71 20 72Z', '#F0B067', '#7A4A1B', 2) + ci(20, 88, 5, '#4A2A15') + re(14, 98, 12, 3, 1, '#5C3317') + pa('M18.500 32 V98 M21.500 32 V98', '', '#FFF6E0', .9) + ci(13, 31, 1.5, '#FFD43B') + ci(27, 31, 1.5, '#FFD43B') + ci(13, 36, 1.5, '#FFD43B') + ci(27, 36, 1.5, '#FFD43B')) + PAW; },
  mic: function () { return pa('M10 76 L18 109 H27 L27 74Z', '#343A40', '#16191c', 2) + ci(17, 63, 12.5, '#C6CED7', '#495057', 2) + pa('M7 58 L27 58 M5.500 65 H28.500 M12 52 L12 74 M21 52 V74', '', '#7F8A96', 1.4) + pa('M8 74 Q18 80 28 73', '', '#FFD43B', 4.4) + pa('M36 58 V44 L44 41 V54', '', '#D6336C', 2.2) + el(33.5, 58.5, 3.4, 2.6, '#D6336C') + el(41.5, 54.5, 3.4, 2.6, '#D6336C') + PAW; },
  flag: function () { return pa('M20 111 L11 38', '', '#8D5B3A', 3.4) + ci(11, 37, 3, '#FFD43B', '#A86A00', 1.4) + pa('M12 41 Q22 34 31 40 Q38 45 46 40 L48 63 Q40 68 33 63 Q24 57 15 64Z', '#4DABF7', '#0B4F8A', 2) + txt(31, 56, 12.5, '#fff', '힘!', -3) + PAW; },
  rod: function () { return pa('M25 110 L10 24', '', '#7A4A1B', 3.6) + pa('M25 110 L21.500 90', '', '#343A40', 5.6) + ci(24, 88, 4.4, '#ADB5BD', '#495057', 1.6) + pa('M10 24 Q0 44 3 66', '', '#7F8A96', 1.4) + pa('M3 68 Q-4 74 -3 83 Q0 90 5 90 Q12 88 10 76 Q8 70 3 68Z', '#74C0FC', '#1864AB', 1.8) + pa('M4 90 L-3 99 H11Z', '#74C0FC', '#1864AB', 1.8) + ci(5.5, 75, 1.6, '#0B2447') + pa('M-1 81 Q3 84 8 81', '', '#1864AB', 1.4) + PAW; },
  can: function () { return pa('M12 80 Q22 58 35 80', '', '#1B5E2A', 3.6) + pa('M11 97 L1 74 L-4 77 L6 103Z', '#51CF66', '#1B5E2A', 1.8) + pa('M-7 80 L4 71', '', '#1B5E2A', 5) + pa('M10 79 H37 L39 106 H8Z', '#69DB7C', '#1B5E2A', 2) + pa('M10 85 H37.500', '', '#1B5E2A', 1.6) + bloom(27, 93, 1.1, '#fff') + ci(-7, 88, 2, '#74C0FC', '#1971C2', 1) + ci(-3, 95, 2, '#74C0FC', '#1971C2', 1) + ci(-8, 98, 2, '#74C0FC', '#1971C2', 1) + PAW; },
  apple: function () { return pa('M20 70 Q9 61 2 72 Q-2 89 11 100 Q16 102 20 99 Q24 102 29 100 Q42 89 38 72 Q31 61 20 70Z', '#F03E3E', '#8A1B1B', 2) + pa('M20 70 Q19 62 23 57', '', '#7A4A1B', 3) + pa('M23 61 Q31 52 40 58 Q33 67 23 61Z', '#69DB7C', '#2B8A3E', 1.6) + pa('M8 76 Q7 83 10 88', '', '#fff', 3) + PAW; },
  lollipop: function () { return pa('M20 111 V74', '', '#B9A98A', 4.6) + pa('M20 111 V74', '', '#fff', 2.4) + ci(20, 58, 18, '#FF8FBC', '#C2255C', 2) + pa(coil(20, 58, 15, 2.5), '', '#fff', 3.4) + pa('M20 78 L10 73 V84Z M20 78 L30 73 V84Z', '#74C0FC', '#1864AB', 1.4) + PAW; },
  corn: function () { return pa('M20 40 Q33 50 32 76 Q31 98 20 101 Q9 98 8 76 Q7 50 20 40Z', '#FFD43B', '#B87A00', 2) + pa('M15 47 V98 M20 42 V100 M25 47 V98', '', '#E8A200', 1.4) + pa('M11 56 H29 M9 64 H31 M9 72 H31 M9 80 H31 M10 88 H30', '', '#E8A200', 1.4) + pa('M7 72 Q-2 88 10 103 Q17 107 20 104 Q10 92 7 72Z M33 72 Q42 88 30 103 Q23 107 20 104 Q30 92 33 72Z', '#69DB7C', '#2B8A3E', 1.8) + PAW; },
  gift: function () { return re(3, 76, 34, 30, 3, '#FF9EC4', '#A61E4D', 2) + re(-1, 69, 42, 10, 3, '#F06595', '#A61E4D', 2) + re(16, 69, 8, 37, 0, '#FFE066', '#C98A1E', 1.2) + pa('M20 69 Q2 66 6 57 Q12 51 20 69Z M20 69 Q38 66 34 57 Q28 51 20 69Z', '#FFE066', '#C98A1E', 1.8) + ci(20, 68, 3.4, '#FFD43B', '#C98A1E', 1.4) + PAW; },
  trumpet: function () { return pa('M29 108 L13 66', '', '#8A5A00', 8) + pa('M29 108 L13 66', '', '#FFD43B', 4.8) + pa('M-6 56 L20 42 Q15 58 18 70 L10 74 Q4 62 -6 56Z', '#FFD43B', '#8A5A00', 2) + el(7, 49, 15, 5.4, '#FFE88A', '#8A5A00', 2, 'rotate(-28 7 49)') + pa('M24 82 L34 78 M27 90 L37 86 M20.500 76 L30 72', '', '#8A5A00', 3) + PAW; },
  pot: function () { return pa('M20 78 V58 M20 74 Q8 72 6 60 Q17 60 20 74 M20 74 Q32 72 34 60 Q23 60 20 74', '#69DB7C', '#2B8A3E', 1.8) + pa('M9 38 L15 45 L20 35 L25 45 L31 38 V50 Q31 60 20 60 Q9 60 9 50Z', '#FF6B6B', '#A61E1E', 2) + pa('M15 45 V54 M25 45 V54', '', '#A61E1E', 1.4) + pa('M6 83 H34 L30 108 H10Z', '#E07B3C', '#7A3E1D', 2) + re(3, 76, 34, 9, 2.500, '#F0965B', '#7A3E1D', 2) + PAW; }
};
function acc2(id) {
  if (PIC2.hasOwnProperty(id)) return PIC2[id]();
  switch (id) {
    case 'bell': return '<path d="M32 86 Q60 102 88 86" stroke="#E03131" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="60" cy="99" r="7.5" fill="#FFD43B" stroke="#E67700" stroke-width="1.6"/><path d="M54 99 H66 M60 101 V106" stroke="#A35200" stroke-width="1.8"/><circle cx="60" cy="101" r="1.8" fill="#A35200"/>';
    case 'balloon': return '<path d="M20 100 Q10 70 15 42" stroke="#8A8A8A" stroke-width="1.6" fill="none"/><path d="M15 44 L11 49 H19Z" fill="#C92A2A"/><ellipse cx="15" cy="25" rx="15" ry="18.500" fill="#FF6B6B" stroke="#C92A2A" stroke-width="1.8"/><ellipse cx="10" cy="17" rx="3.500" ry="6" fill="#fff" opacity=".65" transform="rotate(20 10 17)"/>' + PAW;
    case 'sunglass': return '<path d="M33 48 H87" stroke="#212529" stroke-width="4" stroke-linecap="round"/><path d="M34 48 H57 Q57 65 45 65 Q35 64 34 48Z M63 48 H86 Q85 64 75 65 Q63 65 63 48Z" fill="#212529"/><path d="M39 52 L45 52 M68 52 L74 52" stroke="#fff" stroke-width="2.500" stroke-linecap="round" opacity=".7"/>';
    case 'gat': return '<path d="M30 30 Q26 62 44 88 M90 30 Q94 62 76 88" stroke="#212529" stroke-width="1.800" fill="none"/><path d="M44 88 q8 5 16 3 q8 2 16 -3" stroke="#212529" stroke-width="1.800" fill="none"/><ellipse cx="60" cy="27" rx="51" ry="9.500" fill="#343A40" stroke="#161a1d" stroke-width="2"/><path d="M40 26 L43 -3 Q60 -7 77 -3 L80 26 Q60 31 40 26Z" fill="#212529" stroke="#161a1d" stroke-width="2"/><path d="M40.500 21 Q60 26 79.500 21" stroke="#868E96" stroke-width="2" fill="none"/>';
    case 'bouquet': return '<path d="M8 82 L20 112 L33 84Z" fill="#FFF0F6" stroke="#E64980" stroke-width="1.600" stroke-linejoin="round"/>' + '<ellipse cx="6" cy="80" rx="7" ry="3.500" fill="#51CF66" transform="rotate(-30 6 80)"/><ellipse cx="35" cy="81" rx="7" ry="3.500" fill="#51CF66" transform="rotate(30 35 81)"/>' + bloom(11, 79, 1.35, '#FF8787') + bloom(29, 80, 1.35, '#B197FC') + bloom(20, 73, 1.5, '#FFD43B') + bloom(20, 85, 1.2, '#F783AC') + '<path d="M14 98 H27" stroke="#E64980" stroke-width="4" stroke-linecap="round"/>' + PAW;
    case 'beret': return '<path d="M27 32 Q24 6 58 4 Q100 4 97 27 Q80 21 60 23 Q42 25 27 32Z" fill="#C2255C" stroke="#8A1740" stroke-width="2" stroke-linejoin="round"/><path d="M27 32 Q42 25 60 23 Q80 21 97 27" stroke="#8A1740" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M62 5 L65 -4" stroke="#8A1740" stroke-width="4" stroke-linecap="round"/>';
    case 'hanbok': return '<path d="M33 96 Q40 86 60 88 Q80 86 87 96 L89 116 Q60 126 31 116Z" fill="#FFE066" stroke="#5C3D2E" stroke-width="2"/><path d="M33 96 Q24 100 23 112 L31 116Z M87 96 Q96 100 97 112 L89 116Z" fill="#FF8787" stroke="#5C3D2E" stroke-width="1.800"/><path d="M29 99 L28 115 M91 99 L92 115" stroke="#4DABF7" stroke-width="3"/><path d="M46 87 L60 103 L74 87" stroke="#fff" stroke-width="5" fill="none" stroke-linejoin="round"/><path d="M60 103 L52 101 L55 107Z" fill="#E03131"/><path d="M60 103 q-9 9 -6 20 M60 103 q3 9 1 17" stroke="#E03131" stroke-width="4" fill="none" stroke-linecap="round"/>';
    case 'pinwheel': return '<path d="M20 110 V74" stroke="#8D5B3A" stroke-width="3" stroke-linecap="round"/><g transform="translate(20 66)">' + ['#FF6B6B', '#FFD43B', '#51CF66', '#4DABF7'].map(function (c, i) { return '<path d="M0 0 L0 -19 Q15 -17 12 -5Z" fill="' + c + '" stroke="#fff" stroke-width="1" transform="rotate(' + i * 90 + ')"/>'; }).join('') + '<circle r="3.500" fill="#fff" stroke="#8D5B3A" stroke-width="1.500"/></g>' + PAW;
    case 'bunny': return '<path d="M30 30 Q60 6 90 30" stroke="#F783AC" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M40 20 Q26 -16 40 -20 Q54 -16 51 15Z" fill="#fff" stroke="#E599B0" stroke-width="2"/><path d="M42 12 Q35 -9 41 -12 Q48 -9 47 10Z" fill="#FFC2D4"/><path d="M80 20 Q94 -16 80 -20 Q66 -16 69 15Z" fill="#fff" stroke="#E599B0" stroke-width="2"/><path d="M78 12 Q85 -9 79 -12 Q72 -9 73 10Z" fill="#FFC2D4"/>';
    case 'heartg': return '<path d="M45 66 Q31 57 33 49 Q35 42 41 44 Q45 46 45 49 Q46 46 50 44 Q57 42 58 49 Q59 57 45 66Z M75 66 Q61 57 62 49 Q64 42 70 44 Q74 46 75 49 Q75 46 79 44 Q86 42 88 49 Q89 57 75 66Z" fill="rgba(255,107,129,.45)" stroke="#E03163" stroke-width="2.800" stroke-linejoin="round"/><path d="M57 50 Q60 48 63 50" stroke="#E03163" stroke-width="2.800" fill="none"/>';
    case 'fan': return '<path d="M20 108 V94" stroke="#8D5B3A" stroke-width="4" stroke-linecap="round"/><circle cx="20" cy="76" r="19" fill="#FFF9DB" stroke="#C98A1E" stroke-width="2"/><path d="M8 76 a12 12 0 0 1 24 0 a6 6 0 0 1 -12 0 a6 6 0 0 0 -12 0Z" fill="#E03131"/><path d="M8 76 a12 12 0 0 0 24 0 a6 6 0 0 1 -12 0 a6 6 0 0 0 -12 0Z" fill="#1C7ED6"/>' + PAW;
    case 'chef': return '<path d="M36 27 L34 10 Q20 6 26 -6 Q34 -14 44 -9 Q50 -20 62 -18 Q74 -18 78 -9 Q92 -13 96 -2 Q98 8 86 11 L84 27 Q60 20 36 27Z" fill="#fff" stroke="#ADB5BD" stroke-width="2" stroke-linejoin="round"/><path d="M36 27 Q60 20 84 27 L84.500 18 Q60 11 35 18Z" fill="#F1F3F5" stroke="#ADB5BD" stroke-width="1.600"/><path d="M48 10 V0 M61 8 V-4 M73 10 V0" stroke="#CED4DA" stroke-width="2"/>';
    case 'lei': return [[33, 85], [38, 93], [46, 99], [55, 103], [65, 103], [74, 99], [82, 93], [87, 85]].map(function (p, i) { return bloom(p[0], p[1], 1.25, ['#F06595', '#FFFFFF', '#FFA94D', '#DA77F2'][i % 4]); }).join('');
    case 'melon': return '<path d="M-1 82 L41 74 Q40 104 20 106 Q2 106 -1 82Z" fill="#2F9E44" stroke="#1E7A33" stroke-width="1.600" stroke-linejoin="round"/><path d="M4 82 L37 76 Q35 99 20 101 Q7 101 4 82Z" fill="#fff"/><path d="M7 82 L35 77 Q32 96 20 98 Q10 97 7 82Z" fill="#FF6B6B"/><path d="M15 85 v4 M22 84 v4 M28 83 v4 M19 92 v3 M25 91 v3" stroke="#3B2A22" stroke-width="2" stroke-linecap="round"/>' + PAW;
    case 'cap': return '<path d="M26 32 Q24 4 60 2 Q94 4 92 31 Q60 22 26 32Z" fill="#1C7ED6" stroke="#0B4F8A" stroke-width="2" stroke-linejoin="round"/><path d="M60 26 Q100 20 112 32 Q92 40 62 33Z" fill="#1864AB" stroke="#0B4F8A" stroke-width="2" stroke-linejoin="round"/><circle cx="60" cy="3" r="3" fill="#0B4F8A"/>' + star5(54, 17, 7, '#FFD43B', '#E67700');
    case 'medal': return '<path d="M36 86 L58 106 M84 86 L62 106" stroke="#1C7ED6" stroke-width="6"/><path d="M40 86 L60 104 M80 86 L60 104" stroke="#E03131" stroke-width="3"/><circle cx="60" cy="110" r="11" fill="#FFD43B" stroke="#E67700" stroke-width="2.200"/>' + star5(60, 110, 6.5, '#FFF3BF', '#E67700');
    case 'mustache': return '<path d="M60 71 Q52 66 44 72 Q38 76 33 72 Q36 82 47 80 Q56 79 60 74 Q64 79 73 80 Q84 82 87 72 Q82 76 76 72 Q68 66 60 71Z" fill="#3B2A22"/>';
    case 'jokduri': return '<path d="M42 22 Q42 0 60 -2 Q78 0 78 22 Q60 28 42 22Z" fill="#212529" stroke="#C98A1E" stroke-width="2"/><path d="M42 21 Q60 27 78 21" stroke="#FFD43B" stroke-width="4" fill="none"/>' + bloom(60, 11, 1.7, '#FF8787') + '<circle cx="48" cy="14" r="2.600" fill="#51CF66"/><circle cx="72" cy="14" r="2.600" fill="#4DABF7"/><circle cx="60" cy="-4" r="4" fill="#E03131" stroke="#FFD43B" stroke-width="1.500"/><path d="M40 23 v10 M80 23 v10" stroke="#C98A1E" stroke-width="1.500"/><circle cx="40" cy="35" r="2.800" fill="#E03131"/><circle cx="80" cy="35" r="2.800" fill="#E03131"/>';
    case 'wand': return '<path d="M22 110 L16 74" stroke="#9775FA" stroke-width="4" stroke-linecap="round"/><path d="M18 78 q-12 4 -14 14 M20 78 q12 2 14 12" stroke="#F783AC" stroke-width="2.400" fill="none" stroke-linecap="round"/>' + star5(15, 62, 15, '#FFD43B', '#E67700') + '<circle cx="34" cy="54" r="2" fill="#FFD43B"/><circle cx="1" cy="80" r="1.800" fill="#F783AC"/>' + PAW;
    case 'pearl': return [[31, 84], [35, 91], [41, 96], [48, 100], [56, 102], [64, 102], [72, 100], [79, 96], [85, 91], [89, 84]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.300" fill="#FFFDF5" stroke="#C9BFA8" stroke-width="1.200"/><circle cx="' + (p[0] - 1.3) + '" cy="' + (p[1] - 1.4) + '" r="1.200" fill="#fff"/>'; }).join('') + '<circle cx="60" cy="109" r="5.500" fill="#74C0FC" stroke="#1C7ED6" stroke-width="1.500"/>';
    case 'maple': return '<g transform="translate(84 24) rotate(24) scale(1.25)"><path d="M0 14 L-2 5 L-12 8 L-9 1 L-16 -4 L-9 -6 L-10 -13 L-4 -9 L0 -18 L4 -9 L10 -13 L9 -6 L16 -4 L9 1 L12 8 L2 5Z" fill="#E8590C" stroke="#A63C06" stroke-width="1.300" stroke-linejoin="round"/><path d="M0 14 V-8 M0 2 L-8 -3 M0 2 L8 -3" stroke="#FFC078" stroke-width="1.200"/></g><g transform="translate(66 17) rotate(-14) scale(.8)"><path d="M0 14 L-2 5 L-12 8 L-9 1 L-16 -4 L-9 -6 L-10 -13 L-4 -9 L0 -18 L4 -9 L10 -13 L9 -6 L16 -4 L9 1 L12 8 L2 5Z" fill="#FAB005" stroke="#B87A00" stroke-width="1.300" stroke-linejoin="round"/></g>';
    case 'drum': return '<path d="M4 84 V102 Q20 112 36 102 V84Z" fill="#E03131" stroke="#8A1B1B" stroke-width="1.800"/><path d="M4 86 L12 106 L20 90 L28 106 L36 86" stroke="#FFD43B" stroke-width="2" fill="none"/><ellipse cx="20" cy="84" rx="16" ry="6.500" fill="#FFF3D6" stroke="#8A1B1B" stroke-width="1.800"/><path d="M8 66 L20 82 M36 68 L25 82" stroke="#8D5B3A" stroke-width="3" stroke-linecap="round"/><circle cx="8" cy="65" r="3.500" fill="#FFD43B"/><circle cx="36" cy="67" r="3.500" fill="#FFD43B"/>';
    case 'starg': return star5(45, 55, 15, 'rgba(255,212,59,.45)', '#E67700') + star5(75, 55, 15, 'rgba(255,212,59,.45)', '#E67700') + '<path d="M56 52 Q60 50 64 52" stroke="#E67700" stroke-width="2.800" fill="none"/>';
    case 'grad': return '<path d="M36 28 L38 12 H82 L84 28 Q60 20 36 28Z" fill="#212529" stroke="#0f1113" stroke-width="2"/><path d="M60 -10 L108 8 L60 24 L12 8Z" fill="#343A40" stroke="#0f1113" stroke-width="2" stroke-linejoin="round"/><path d="M60 7 L96 13 V30" stroke="#FFD43B" stroke-width="2.600" fill="none"/><path d="M92 29 h8 l2 11 h-12Z" fill="#FFD43B" stroke="#E67700" stroke-width="1.200"/>';
    case 'cape': return '<path d="M36 88 Q18 100 12 126 Q26 122 32 128 Q31 106 40 92Z M84 88 Q102 100 108 126 Q94 122 88 128 Q89 106 80 92Z" fill="#E03131" stroke="#8A1B1B" stroke-width="1.800" stroke-linejoin="round"/><path d="M34 88 Q60 100 86 88" stroke="#E03131" stroke-width="7" fill="none" stroke-linecap="round"/>' + '<circle cx="60" cy="97" r="8" fill="#FFD43B" stroke="#E67700" stroke-width="1.800"/>' + star5(60, 97, 5, '#fff', '#E67700');
    case 'rainbow': return ['#FF6B6B', '#FFA94D', '#FFD43B', '#51CF66', '#4DABF7', '#9775FA'].map(function (c, i) { return '<path d="M' + (28 + i * 3.2) + ' 26 A' + (32 - i * 3.2) + ' ' + (34 - i * 3.2) + ' 0 0 1 ' + (92 - i * 3.2) + ' 26" stroke="' + c + '" stroke-width="3.500" fill="none"/>'; }).join('') + '<g fill="#fff" stroke="#CED4DA" stroke-width="1"><circle cx="27" cy="27" r="7"/><circle cx="35" cy="24" r="8"/><circle cx="43" cy="27" r="6"/><circle cx="93" cy="27" r="7"/><circle cx="85" cy="24" r="8"/><circle cx="77" cy="27" r="6"/></g>';
    case 'cotton': return '<path d="M20 110 L18 78" stroke="#C98A5A" stroke-width="3.2" stroke-linecap="round"/><g fill="#FFC2DD" stroke="#F06595" stroke-width="1.8"><circle cx="8" cy="68" r="9"/><circle cx="28" cy="68" r="9"/><circle cx="8" cy="54" r="9"/><circle cx="28" cy="54" r="9"/><circle cx="18" cy="44" r="10"/></g><circle cx="18" cy="60" r="15" fill="#FFC2DD"/><path d="M9 56 q6 -7 13 -2 M12 67 q7 5 14 -1" stroke="#FF8FBC" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="12" cy="47" r="2.6" fill="#fff" opacity=".8"/>' + PAW;
    case 'beanie': return '<path d="M28 32 Q26 0 60 -2 Q94 0 92 32 Q60 20 28 32Z" fill="#4DABF7" stroke="#1864AB" stroke-width="2"/><path d="M31 18 l6 -5 6 5 6 -6 6 5 5 -6 5 6 6 -5 6 6 6 -5 6 5" stroke="#fff" stroke-width="2.6" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M25 38 Q60 24 95 38 L94 26 Q60 13 26 26Z" fill="#fff" stroke="#A5B4C4" stroke-width="1.8" stroke-linejoin="round"/><path d="M35 23 v10 M45 20.500 v9.500 M55 19 v9.500 M65 19 v9.500 M75 20.500 v9.500 M85 23 v10" stroke="#CED9E5" stroke-width="2"/><circle cx="60" cy="-6" r="10" fill="#fff" stroke="#A5B4C4" stroke-width="1.8"/>';
    case 'umbrella': return '<path d="M20 112 V50" stroke="#8D5B3A" stroke-width="3" stroke-linecap="round"/><path d="M-6 58 Q-4 30 20 28 Q44 30 46 58 Q40 52 33 58 Q27 52 20 58 Q13 52 7 58 Q0 52 -6 58Z" fill="#FFD43B" stroke="#E67700" stroke-width="2" stroke-linejoin="round"/><path d="M20 28 Q9 40 7 58 M20 28 Q31 40 33 58" stroke="#E67700" stroke-width="1.500" fill="none"/><path d="M20 28 V22" stroke="#8D5B3A" stroke-width="3" stroke-linecap="round"/><path d="M2 44 Q4 37 9 35" stroke="#fff" stroke-width="2.600" stroke-linecap="round" fill="none"/>' + PAW;
    case 'tie': return '<path d="M38 86 L50 101 L60 93 L70 101 L82 86 Q60 97 38 86Z" fill="#fff" stroke="#ADB5BD" stroke-width="1.800" stroke-linejoin="round"/><path d="M57 101 L51 119 L60 128 L69 119 L63 101Z" fill="#1971C2" stroke="#0B3D73" stroke-width="1.800" stroke-linejoin="round"/><path d="M55 108 L64 104 M53 115 L67 109 M55 122 L68 116" stroke="#FFD43B" stroke-width="2.200"/><path d="M54 93 H66 L63 102 H57Z" fill="#1864AB" stroke="#0B3D73" stroke-width="1.800" stroke-linejoin="round"/>';
    case 'party': return '<path d="M39 25 L60 -20 L81 25 Q60 17 39 25Z" fill="#FF8787" stroke="#C92A2A" stroke-width="2" stroke-linejoin="round"/><path d="M52.500 -4 L70 2 M46.500 9 L76 15" stroke="#FFE066" stroke-width="4.500"/><circle cx="58" cy="8" r="2.600" fill="#fff"/><circle cx="66" cy="-3" r="2" fill="#fff"/><circle cx="52" cy="19" r="2.400" fill="#fff"/>' + star5(60, -21, 8, '#FFD43B', '#E67700');
    case 'mono': return '<path d="M85 60 Q98 72 88 90" stroke="#C98A1E" stroke-width="2" fill="none" stroke-dasharray="3 2"/><circle cx="74" cy="54" r="12.500" fill="rgba(255,255,255,.3)" stroke="#E8A200" stroke-width="3.200"/><path d="M67 49 L71 45" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/><path d="M37 41 Q45 36 53 41" stroke="#5C3D2E" stroke-width="3" fill="none" stroke-linecap="round"/>';
    case 'icecream': return '<path d="M8 82 L20 112 L32 82Z" fill="#E9B872" stroke="#A8692B" stroke-width="1.800" stroke-linejoin="round"/><path d="M12 90 L26 98 M10 84 L29 94 M28 90 L14 98 M30 84 L11 94" stroke="#A8692B" stroke-width="1.200"/><circle cx="20" cy="58" r="10" fill="#B2F2E5" stroke="#0CA678" stroke-width="1.800"/><circle cx="20" cy="74" r="12.500" fill="#FFB3CC" stroke="#E64980" stroke-width="1.800"/><path d="M8 78 q3 7 6 1 q3 7 6 1 q3 7 6 1 q3 6 6 -1" fill="#FFB3CC" stroke="#E64980" stroke-width="1.600"/><circle cx="21" cy="46" r="4" fill="#F03E3E" stroke="#A61E1E" stroke-width="1.300"/><path d="M22 42 q2 -5 6 -5" stroke="#2B8A3E" stroke-width="1.600" fill="none"/><path d="M14 68 l2 3 M24 69 l-1 3 M17 55 l2 2 M24 58 l-2 2" stroke="#fff" stroke-width="2" stroke-linecap="round"/>' + PAW;
    case 'berry': return '<path d="M26 33 Q20 2 40 -3 Q60 -9 80 -3 Q100 2 94 33 Q60 20 26 33Z" fill="#FA5252" stroke="#B02525" stroke-width="2"/><g fill="#FFE066">' + [[36, 10], [48, 14], [60, 11], [72, 14], [84, 10], [32, 22], [43, 23], [77, 23], [88, 22]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="1.700" ry="2.600"/>'; }).join('') + '</g><path d="M60 -8 L42 -10 L48 0 L52 6 L60 0 L68 6 L72 0 L78 -10Z" fill="#51CF66" stroke="#237032" stroke-width="1.800" stroke-linejoin="round"/><path d="M60 -7 Q60 -16 67 -18" stroke="#237032" stroke-width="4" fill="none" stroke-linecap="round"/>';
    case 'pouch': return '<path d="M32 86 Q60 102 88 86" stroke="#E8A200" stroke-width="3.600" fill="none" stroke-linecap="round"/><path d="M48 105 Q40 128 60 128 Q80 128 72 105 Q60 110 48 105Z" fill="#E03131" stroke="#8A1B1B" stroke-width="1.800"/><path d="M49 105 Q43 95 52 97 Q56 92 60 96 Q64 92 68 97 Q77 95 71 105 Q60 110 49 105Z" fill="#FF6B6B" stroke="#8A1B1B" stroke-width="1.600"/><path d="M48.500 105.500 Q60 111 71.500 105.500" stroke="#FFD43B" stroke-width="3" fill="none"/>' + bloom(60, 118, 1.15, '#FFE066');
    case 'flowerg': return [46, 74].map(function (x) { var g = '', i; for (i = 0; i < 7; i++) { var t = i * 2 * Math.PI / 7 - Math.PI / 2; g += '<circle cx="' + (x + 10.8 * Math.cos(t)).toFixed(1) + '" cy="' + (55 + 10.8 * Math.sin(t)).toFixed(1) + '" r="4.700" fill="' + (x < 60 ? '#FF9EC4' : '#B197FC') + '" stroke="' + (x < 60 ? '#D6336C' : '#6741D9') + '" stroke-width="1.300"/>'; } return g + '<circle cx="' + x + '" cy="55" r="7.800" fill="none" stroke="#FFD43B" stroke-width="2.600"/>'; }).join('');
    case 'lantern': return '<path d="M27 106 L22 52 Q18 44 11 48 V56" stroke="#8D5B3A" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M1 62 Q-2 75 1 76 H21 Q24 75 21 62Z" fill="#E03131"/><path d="M1 76 Q-2 78 1 90 H21 Q24 78 21 76Z" fill="#1C7ED6"/><path d="M1 62 Q-3 76 1 90 H21 Q25 76 21 62Z" fill="none" stroke="#5C3D2E" stroke-width="1.600"/><path d="M8 62 Q6 76 8 90 M14 62 Q16 76 14 90" stroke="#fff" stroke-width="1.200" opacity=".6" fill="none"/><rect x="3" y="57" width="16" height="5" rx="2" fill="#FFD43B" stroke="#C98A1E" stroke-width="1.200"/><rect x="3" y="90" width="16" height="5" rx="2" fill="#FFD43B" stroke="#C98A1E" stroke-width="1.200"/><path d="M11 95 v4 M11 99 l-3 9 M11 99 v10 M11 99 l3 9" stroke="#E03131" stroke-width="1.800" stroke-linecap="round"/>' + '<ellipse cx="28" cy="103" rx="8" ry="7" fill="#FFF4E0" stroke="#5C3D2E" stroke-width="2.2"/>';
    case 'cowboy': return '<path d="M36 24 Q36 -8 48 -10 Q56 -8 60 -3 Q64 -8 72 -10 Q84 -8 84 24 Q60 32 36 24Z" fill="#C6864A" stroke="#7A4A20" stroke-width="2" stroke-linejoin="round"/><path d="M36 17 Q60 25 84 17 L84 24 Q60 32 36 24Z" fill="#7A3E1D"/>' + star5(60, 22, 5, '#FFD43B', '#E67700') + '<path d="M8 16 Q14 34 60 33 Q106 34 112 16 Q104 24 84 23 Q60 31 36 23 Q16 24 8 16Z" fill="#D79A5B" stroke="#7A4A20" stroke-width="2" stroke-linejoin="round"/>';
    case 'teddy': return '<g fill="#B97A4B" stroke="#6B4226" stroke-width="1.800"><circle cx="9" cy="66" r="5"/><circle cx="27" cy="66" r="5"/><ellipse cx="18" cy="97" rx="12" ry="13"/><ellipse cx="6" cy="93" rx="4" ry="6" transform="rotate(25 6 93)"/><ellipse cx="11" cy="110" rx="5" ry="4"/><ellipse cx="25" cy="110" rx="5" ry="4"/><circle cx="18" cy="75" r="12"/></g><ellipse cx="18" cy="98" rx="6.500" ry="7.500" fill="#F1D3B3"/><ellipse cx="18" cy="79.500" rx="5" ry="4" fill="#F1D3B3"/><circle cx="13.500" cy="73" r="1.700" fill="#2B1D16"/><circle cx="22.500" cy="73" r="1.700" fill="#2B1D16"/><ellipse cx="18" cy="78" rx="2" ry="1.400" fill="#2B1D16"/><path d="M18 86 l-6 -3 v6Z M18 86 l6 -3 v6Z" fill="#F03E3E"/>' + '<ellipse cx="31" cy="99" rx="8" ry="7" fill="#FFF4E0" stroke="#5C3D2E" stroke-width="2.2"/>';
    case 'clover': return '<path d="M32 86 Q60 101 88 86" stroke="#C98A1E" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M60 112 Q62 122 68 125" stroke="#237032" stroke-width="3" fill="none" stroke-linecap="round"/><g fill="#51CF66" stroke="#237032" stroke-width="1.500" stroke-linejoin="round">' + [0, 90, 180, 270].map(function (r) { return '<path d="M60 110 C50 106 48 96 54 95 Q59 94 60 99 Q61 94 66 95 C72 96 70 106 60 110Z" transform="rotate(' + (r + 45) + ' 60 110)"/>'; }).join('') + '</g><path d="M60 110 L55 105 M60 110 L65 105 M60 110 L55 115 M60 110 L65 115" stroke="#B2F2BB" stroke-width="1.400"/>';
    case 'kite': return '<path d="M20 100 Q26 74 14 46" stroke="#8A8A8A" stroke-width="1.500" fill="none"/><path d="M12 50 q-10 8 -4 16 q6 7 -2 15" stroke="#F06595" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M14 4 L36 27 L14 50 L-8 27Z" fill="#fff" stroke="#8D5B3A" stroke-width="2" stroke-linejoin="round"/><path d="M14 4 L36 27 H-8Z" fill="#FF6B6B"/><path d="M14 50 L36 27 H-8Z" fill="#4DABF7"/><path d="M14 4 V50 M-8 27 H36" stroke="#8D5B3A" stroke-width="1.600"/><circle cx="14" cy="27" r="6.500" fill="#FFD43B" stroke="#8D5B3A" stroke-width="1.500"/>' + PAW;
    case 'chick': return '<path d="M42 22 Q42 28 60 26 Q78 28 78 22 Q60 14 42 22Z" fill="#B07D5B" stroke="#6B4230" stroke-width="1.600"/><ellipse cx="60" cy="13" rx="17" ry="12" fill="#FFE066" stroke="#E8A200" stroke-width="1.800"/><circle cx="60" cy="-6" r="12" fill="#FFE066" stroke="#E8A200" stroke-width="1.800"/><ellipse cx="60" cy="8" rx="9" ry="4" fill="#FFE066"/><path d="M44 10 q-7 -3 -8 -9 q8 0 12 4 M76 10 q7 -3 8 -9 q-8 0 -12 4" fill="#FFD43B" stroke="#E8A200" stroke-width="1.600" stroke-linejoin="round"/><circle cx="55.500" cy="-8" r="1.900" fill="#2B1D16"/><circle cx="64.500" cy="-8" r="1.900" fill="#2B1D16"/><path d="M56.500 -4 H63.500 L60 1Z" fill="#FF922B" stroke="#D9480F" stroke-width="1" stroke-linejoin="round"/><path d="M58 -18 q-3 -5 0 -7 M61 -18 q3 -4 1 -7" stroke="#E8A200" stroke-width="1.800" fill="none" stroke-linecap="round"/><circle cx="51" cy="-3" r="2.200" fill="#FFA8A8"/><circle cx="69" cy="-3" r="2.200" fill="#FFA8A8"/>';
    case 'goggles': return '<path d="M25 50 Q28 46 34 48 M95 50 Q92 46 86 48" stroke="#0B4F8A" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="33" y="44" width="25" height="21" rx="9.500" fill="rgba(116,192,252,.42)" stroke="#1C7ED6" stroke-width="4"/><rect x="62" y="44" width="25" height="21" rx="9.500" fill="rgba(116,192,252,.42)" stroke="#1C7ED6" stroke-width="4"/><path d="M57 52 Q60 49 63 52" stroke="#1C7ED6" stroke-width="4" fill="none"/><path d="M38.500 52 L43 48 M67.500 52 L72 48" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/>';
    case 'sunhat': return '<path d="M28 34 Q60 4 92 34" stroke="#2F9E44" stroke-width="5" fill="none" stroke-linecap="round"/>' + [[60, 11, 1.25], [36, 23, .85], [84, 23, .85]].map(function (p) { var g = '<g transform="translate(' + p[0] + ' ' + p[1] + ') scale(' + p[2] + ')">', i; for (i = 0; i < 12; i++) g += '<ellipse cx="0" cy="-10.500" rx="3" ry="6" fill="' + (i % 2 ? '#FFD43B' : '#FCC419') + '" stroke="#E8A200" stroke-width=".7" transform="rotate(' + i * 30 + ')"/>'; return g + '<circle r="7" fill="#7A4A20" stroke="#5C3317" stroke-width="1"/><g fill="#C98A5A"><circle cx="-2.500" cy="-2" r="1"/><circle cx="2.500" cy="-2" r="1"/><circle cx="0" cy="2.500" r="1"/><circle cx="-3" cy="2.500" r=".8"/><circle cx="3.300" cy="2" r=".8"/></g></g>'; }).join('');
    case 'cheeks': return [[36, 70, -10], [84, 70, 10]].map(function (p) { return '<path d="M0 8 C-13 0 -9 -9 -4 -8 Q-1 -7 0 -4 Q1 -7 4 -8 C9 -9 13 0 0 8Z" fill="#FF5C7A" stroke="#D6336C" stroke-width="1.500" stroke-linejoin="round" transform="translate(' + p[0] + ' ' + p[1] + ') rotate(' + p[2] + ')"/><circle cx="' + (p[0] - 3.5) + '" cy="' + (p[1] - 3.5) + '" r="1.500" fill="#fff" opacity=".85"/>'; }).join('') + star5(60, 38, 6, '#FFD43B', '#E67700');
    case 'carna': return '<path d="M60 108 L50 127 M60 108 L70 127" stroke="#F783AC" stroke-width="5" stroke-linecap="round"/><path d="M60 112 V122" stroke="#2F9E44" stroke-width="3" stroke-linecap="round"/><path d="M52 108 Q40 108 38 116 Q48 118 55 111Z M68 108 Q80 108 82 116 Q72 118 65 111Z" fill="#51CF66" stroke="#237032" stroke-width="1.400" stroke-linejoin="round"/>' + [[13, 12, '#C92A2A'], [9, 9, '#E03131'], [5, 6, '#FA5252']].map(function (r) { var d = '', i; for (i = 0; i <= r[1] * 2; i++) { var t = i * Math.PI / r[1] - Math.PI / 2, q = i % 2 ? r[0] : r[0] * .8; d += (i ? 'L' : 'M') + (60 + q * Math.cos(t)).toFixed(1) + ' ' + (99 + q * .88 * Math.sin(t)).toFixed(1); } return '<path d="' + d + 'Z" fill="' + r[2] + '" stroke="#8A1B1B" stroke-width="1.100" stroke-linejoin="round"/>'; }).join('');
    case 'royal': return '<path d="M76 -8 Q112 -26 116 14 M44 -8 Q8 -26 4 14" stroke="#2F9E44" stroke-width="2.200" fill="none" stroke-linecap="round"/><path d="M33 29 Q33 7 45 6 L47 -10 Q60 -16 73 -10 L75 6 Q87 7 87 29 Q60 20 33 29Z" fill="#343A40" stroke="#16191c" stroke-width="2" stroke-linejoin="round"/><path d="M45 6 Q60 1 75 6" stroke="#868E96" stroke-width="1.600" fill="none"/><path d="M34 26 Q60 17 86 26" stroke="#E8A200" stroke-width="2.600" fill="none"/>' + bloom(88, -13, 1.05, '#FF8787') + bloom(104, -8, 1.05, '#FFD43B') + bloom(113, 5, 1.05, '#B197FC') + bloom(32, -13, 1.05, '#FFD43B') + bloom(16, -8, 1.05, '#FF8787') + bloom(7, 5, 1.05, '#74C0FC');
    case 'trophy': return '<path d="M6 66 Q-6 68 -1 80 Q3 87 10 84 M34 66 Q46 68 41 80 Q37 87 30 84" stroke="#E67700" stroke-width="3" fill="none"/><path d="M5 60 H35 Q36 86 23 91 V98 H30 V105 H10 V98 H17 V91 Q4 86 5 60Z" fill="#FFD43B" stroke="#E67700" stroke-width="2" stroke-linejoin="round"/>' + star5(20, 74, 7, '#FFF9DB', '#E67700') + PAW;
  }
  return '';
}
function acc(id) {
  id = String(id || '').split('~')[0];
  var q = acc2(id); if (q) return q;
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
ART.petTop = function (acc) { var t = 99; Object.keys(acc || {}).forEach(function (k) { var a = ART.accById(acc[k]), bx = a && BOX[a.id]; if (bx) t = Math.min(t, +bx.split(' ')[1]); }); return t; }; // 끼운 소품이 위로 어디까지 올라오는지
ART.pet = function (kind, accIn, cap) { // cap: 모자가 머리 위로 올라와도 되는 높이 (없으면 끝까지)
  var ids = [];
  if (typeof accIn === 'string') { if (accIn) ids = [accIn]; }
  else if (accIn && typeof accIn.length === 'number') ids = accIn.slice();
  else if (accIn) ids = [accIn.neck, accIn.side, accIn.face, accIn.head].filter(Boolean);
  var rank = { neck: 0, side: 1, face: 2, head: 3 };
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
  ids.forEach(function (id) {
    var g = dog ? acc(id) : acc(id).replace('rx="8" ry="7" fill="#FFF4E0"', 'rx="8" ry="7" fill="#F7B267"'), o = ART.accById(id), bx = o && BOX[o.id], y = bx ? +bx.split(' ')[1] + 4 : 0;
    s += cap != null && o && o.slot === 'head' && y < -cap ? '<g transform="translate(0 30) scale(1 ' + ((30 + cap) / (30 - y)).toFixed(3) + ') translate(0 -30)">' + g + '</g>' : g; // 좁은 자리(문제 화면 위쪽)에서는 몸집 말고 모자 높이만 살짝 낮춰요
  });
  s += '</svg>';
  return s;
};
window.ART = ART;
})();
