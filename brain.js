/* 두뇌튼튼 낱말놀이 - 오늘의 두뇌 운동 (문제 종류 모음)
   종류 하나 = T(번호이름, 보이는 이름, 영역, 새로 더한 것인지, 문제를 만드는 함수)
   단계마다 문제는 늘 같아요(정해진 주사위). 글로 된 문제는 아래 목록에 줄을 더하면 늘어나요 */
(function () {
'use strict';
var B = window.BRAIN = {}, L = B.TYPES = [];
B.css = `
.bt{--u:1rem;display:flex;flex-direction:column;gap:10px;flex:1;min-height:0}
.bt-q{flex:none;background:#FFF3AE;border:4px solid #D9480F;border-radius:20px;padding:11px 12px;font-size:calc(var(--u)*var(--q,1.12));font-weight:900;box-shadow:0 5px 16px rgba(120,80,0,.24);word-break:keep-all;line-height:1.38;text-align:center;text-wrap:balance}
.bt-q.big{font-size:calc(var(--u)*var(--q,1.3));padding:14px}
.bt-q b{color:#B02A00}.bt b.bt-b{color:#D9480F;letter-spacing:.05em}.bt b.bt-a,.bt-a{color:#20692F}
.bt-fig{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;background:rgba(255,255,255,.96);border-radius:18px;padding:10px}
.bt-opts{display:grid;gap:9px}.bt-opts.tri .bt-o:last-child{grid-column:1/-1;justify-self:center;width:calc(50% - 4.5px)}
.bt-o{background:#fff;border:3px solid #CDB99A;border-bottom-width:6px;border-radius:16px;min-height:calc(var(--u)*3.1);padding:6px 4px;font-size:calc(var(--u)*1.22);font-weight:900;line-height:1.2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;position:relative;color:#1f1a14;word-break:keep-all}
.bt-o:active{transform:translateY(2px)}
.bt-opts.lg .bt-o{font-size:calc(var(--u)*1.55);min-height:calc(var(--u)*3.4)}
.bt-opts.sm .bt-o{min-height:calc(var(--u)*2.75)}
.bt-opts.pic .bt-o{min-height:calc(var(--u)*4.6);padding:6px}
.bt-opts.tight{gap:6px;flex:1}.bt-opts.tight .bt-o{border-width:2px;border-bottom-width:4px;border-radius:12px;font-size:calc(var(--u)*1.05);min-height:calc(var(--u)*2.6);padding:0}
.bt-opts.tall{flex:1 1 auto;max-height:calc(var(--u)*15);grid-auto-rows:minmax(0,1fr)}.bt-opts.tall.pic{max-height:calc(var(--u)*20)}.bt-opts.tall.pic .bt-svg,.bt-opts.tall.pic .bt-svg.rope{width:100%;height:auto;max-width:150px;max-height:calc(var(--u)*7)}.bt-opts.tall .bt-e{font-size:calc(var(--u)*2.7)}
.bt-opts.trail{flex:1;gap:7px}.bt-opts.trail .bt-o{min-height:calc(var(--u)*2.7)}
.bt-o.yes{background:#E3F7E6;border-color:#2B8A3E;color:#1B5E28}
.bt-o.no,.bt-ans.no,.bt-lt.no{background:#FFE3E3;border-color:#E03131;color:#A51111}
.bt .shake{animation:btshake .4s}@keyframes btshake{25%{transform:translateX(-7px)}50%{transform:translateX(7px)}75%{transform:translateX(-4px)}}
.bt-n{position:absolute;left:10px;top:50%;margin-top:calc(var(--u)*-.75);width:calc(var(--u)*1.5);height:calc(var(--u)*1.5);border-radius:50%;background:#2B8A3E;color:#fff;font-style:normal;font-size:calc(var(--u)*.95);display:grid;place-items:center}
.bt-left{text-align:center;font-weight:900;font-size:calc(var(--u)*1);color:#5c5045;min-height:calc(var(--u)*1.4);background:rgba(255,255,255,.85);border-radius:99px;align-self:center;padding:1px 16px}.bt-left:empty{visibility:hidden}
.bt-e{font-size:calc(var(--u)*2.1);line-height:1.15;display:inline-block;font-family:"Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif}.bt-e.md{font-size:calc(var(--u)*2.8)}.bt-e.xl{font-size:calc(var(--u)*4.2)}
.bt-opts .bt-e.xl{font-size:calc(var(--u)*3.3)}.bt-opts.tight .bt-e{font-size:calc(var(--u)*1.75)}
.bt-l{font-size:calc(var(--u)*.95)}.flip{transform:scaleX(-1)}.bt-sh{filter:brightness(0)}
.bt-big{font-size:calc(var(--u)*2.7);font-weight:900;line-height:1.2}
.bt-words{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%}.bt-words span{background:#FFF3D6;border-radius:14px;padding:12px 4px;text-align:center;font-size:calc(var(--u)*1.25);font-weight:900}
.bt-svg{display:block;width:min(56px,calc(var(--u)*2.9))}.bt-svg.wide{width:min(100%,320px)}.bt-svg.clock{width:min(62vw,240px,34vh,calc(var(--u)*12))}.bt-opts.pic .bt-svg{width:auto;height:min(60px,calc(var(--u)*3.1));max-width:100%}.bt-opts.pic .bt-svg.rope{height:min(76px,calc(var(--u)*3.9))}
.bt-cal{border-collapse:collapse;width:100%;font-weight:800;font-size:calc(var(--u)*.98);text-align:center;table-layout:fixed}.bt-cal caption{font-size:calc(var(--u)*1.15);font-weight:900}.bt-cal td,.bt-cal th{padding:3px 0;border-bottom:1px solid #EFE3CD}.bt-cal .w0{color:#C92A2A}.bt-cal .w6{color:#1864AB}
.bt-side{display:flex;align-items:center;gap:14px;flex-wrap:wrap;justify-content:center}
.bt-tiles{display:flex;gap:6px;justify-content:center}.bt-tiles i{font-style:normal;font-weight:900;font-size:calc(var(--u)*1.6);width:calc(var(--u)*2.5);height:calc(var(--u)*2.7);display:grid;place-items:center;background:#fff;border:3px solid #4a3d31;border-radius:10px}.bt-tiles i.q{background:#FFD43B;border-color:#C2410C}.bt-tiles.xl i{font-size:calc(var(--u)*2.1);width:calc(var(--u)*3.3);height:calc(var(--u)*3.5)}
.bt-mean{text-align:center;font-size:calc(var(--u)*1.2);font-weight:800;line-height:1.45;text-wrap:balance}.bt-mean small{display:block;width:fit-content;margin:0 auto 6px;background:#EEE6FF;color:#4A2BA8;border-radius:99px;padding:2px 16px;font-size:calc(var(--u)*.9)}
.bt-two{width:100%;display:grid;gap:10px}.bt-two p{margin:0;background:#FFF3D6;border-radius:14px;padding:12px 10px;font-size:calc(var(--u)*1.2);font-weight:800;text-align:center;line-height:1.4;text-wrap:balance}
.bt-link{display:grid;grid-template-columns:1fr 1fr;gap:14px;flex:1}.bt-link>div{display:grid;gap:9px;grid-auto-rows:1fr;max-height:calc(var(--u)*22)}.bt-link .bt-o{font-size:calc(var(--u)*1.08);min-height:calc(var(--u)*3.4)}.bt-link .sel{background:#FFD43B;border-color:#C2410C}.bt-link .set{color:#fff}
.bt-chain{display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center;font-weight:900}.bt-chain span{font-size:calc(var(--u)*1.45);background:#FFF3D6;border-radius:12px;padding:8px 10px}.bt-chain b{color:#D9480F}.bt-chain em{color:#5c5045;font-style:normal;font-size:calc(var(--u)*.9)}.bt-chain .q,.bt-run .q,.bt-seq .q{background:#FFD43B!important;border:3px dashed #C2410C}
.bt-shop{display:flex;align-items:center;gap:14px}.bt-shop b{font-size:calc(var(--u)*1.7)}.bt-cap{font-size:calc(var(--u)*.95);font-weight:800;color:#5c5045}
.bt-money{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.bt-bill{border:2px solid;border-radius:7px;font-weight:900;font-size:calc(var(--u)*.98);padding:5px 9px}.bt-coin{width:calc(var(--u)*2.2);height:calc(var(--u)*2.2);border-radius:50%;background:#E4E4E0;border:2px solid #77776F;color:#3d3d38;font-weight:900;font-size:calc(var(--u)*.85);display:grid;place-items:center}
.bt-bill2{width:100%;font-size:calc(var(--u)*1.25);font-weight:800}.bt-bill2 div{display:flex;justify-content:space-between;padding:8px 6px;border-bottom:2px solid #F0E4CF}.bt-bill2 .t{border:0;color:#1864AB;font-weight:900}
.bt-nw{white-space:nowrap}.bt-run{display:flex;align-items:center;justify-content:center;gap:3px}.bt-run span{flex:none;width:calc(var(--u)*2.25);height:calc(var(--u)*2.25);border-radius:50%;background:#FFF3D6;border:3px solid #CDB99A;display:grid;place-items:center;font-size:calc(var(--u)*1.2);font-weight:900}.bt-run em{font-style:normal;font-weight:900;font-size:calc(var(--u)*1.05);white-space:nowrap;color:#C2410C}
.bt-seq{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;width:100%;max-width:330px}.bt-seq>span{display:grid;place-items:center;background:#FFF8EA;border-radius:12px;padding:6px;font-weight:900;font-size:calc(var(--u)*1.6);min-height:calc(var(--u)*3.2)}.bt-ar{display:inline-block}.bt-opts .bt-ar .bt-svg{height:min(56px,calc(var(--u)*2.9))}
.bt-dot{display:block;width:calc(var(--u)*2);height:calc(var(--u)*1.1);border-radius:6px;border:2px solid #3b2f25}
.bt-count{display:grid;grid-template-columns:repeat(5,1fr);gap:4px 6px;width:100%;max-width:330px;text-align:center;font-size:calc(var(--u)*1.75);line-height:1.3;font-family:"Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif}
.bt-ans{background:#fff;border:3px solid #CDB99A;border-radius:14px;min-height:calc(var(--u)*3);font-size:calc(var(--u)*1.9);font-weight:900;display:grid;place-items:center;letter-spacing:.12em}.bt-ans.yes{background:#E3F7E6;border-color:#2B8A3E}
.bt-pad{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}.bt-pad .bt-o{min-height:calc(var(--u)*2.7);font-size:calc(var(--u)*1.4)}.bt-pad [data-n=x]{font-size:calc(var(--u)*1)}.bt-pad .ok{background:#D9480F;border-color:#A83508;color:#fff;font-size:calc(var(--u)*1.15)}
.bt-card{flex:1;display:grid;place-items:center;background:#fff;border-radius:20px;border:3px solid #E6D3B6;font-size:calc(var(--u)*4);font-weight:900;min-height:calc(var(--u)*7);max-height:calc(var(--u)*15)}.bt-opts.ox .bt-o{font-size:calc(var(--u)*2.6);min-height:calc(var(--u)*4.4);font-family:Arial,sans-serif}.bt-opts.ox .o:not(.no){color:#1860B8}.bt-opts.ox .x:not(.no){color:#C92A2A}
.bt-pairs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;flex:1;max-height:calc(var(--u)*26)}.bt-cardb{background:#D9480F;border:3px solid #A83508;border-radius:16px;min-height:calc(var(--u)*3.7);display:grid;place-items:center;font-size:calc(var(--u)*2.4);font-family:"Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif}.bt-cardb span{visibility:hidden}.bt-cardb.open{background:#fff;border-color:#CDB99A}.bt-cardb.open span{visibility:visible}.bt-cardb.yes{background:#E3F7E6;border-color:#2B8A3E}
.bt-lights{background:#fff;border-radius:24px;padding:12px;display:grid;grid-template-columns:1fr 1fr;gap:12px;flex:1;max-height:calc(var(--u)*20);min-height:calc(var(--u)*12)}.bt-lt{border-radius:22px;border:4px solid rgba(0,0,0,.25);opacity:.42}.bt-lt.on{opacity:1;box-shadow:0 0 0 7px #fff,0 0 0 10px #1f1a14}.bt-lt.c0{background:#E03131}.bt-lt.c1{background:#1971C2}.bt-lt.c2{background:#2F9E44}.bt-lt.c3{background:#FCC419}
.bt-again,.bt-go{background:#fff;border:3px solid #CDB99A;border-radius:16px;min-height:calc(var(--u)*2.8);font-weight:900;font-size:calc(var(--u)*1.05)}.bt-go{background:#D9480F;border-color:#A83508;color:#fff;min-height:calc(var(--u)*3.3);font-size:calc(var(--u)*1.25)}
.bt-maze{flex:1;min-height:calc(var(--u)*8);position:relative;touch-action:none}.bt-maze svg{position:absolute;inset:0;margin:auto;width:min(100%,380px);height:min(100%,380px)}.bt-arrows{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.bt-arrows .bt-o{min-height:calc(var(--u)*3.3)}
.bt-story{display:grid;gap:12px}.bt-story p{margin:0;font-size:calc(var(--u)*1.28);font-weight:700;line-height:1.5;text-align:center;text-wrap:balance}.bt-story b{color:#C2410C}
.bt-big.sm{font-size:calc(var(--u)*1.6);white-space:nowrap}.bt-big .q{font-style:normal;display:inline-block;background:#FFD43B;border:3px dashed #C2410C;border-radius:10px;padding:0 .3em}
.bt-seq.four .bt-svg{width:100%;max-width:70px}.bt-pairs.two{grid-template-columns:1fr 1fr}
.bt.bt-in{display:flex;flex-direction:row;justify-content:center;margin:4px 0 8px}.bt-in .bt-svg{width:auto;height:70px}
.bt-q small{display:block;font-size:.72em;color:#5c5045;margin-top:4px}
.bt-opts.txt .bt-o{font-size:calc(var(--u)*1.05);padding:8px 10px;min-height:calc(var(--u)*2.9)}
.bt-o.out{background:#E9E2D5;border-color:#C9BFAE;border-style:dashed;color:#A2988A}.bt-o.out>*{opacity:.35}.bt-o.out::after{content:'✕';position:absolute;inset:0;display:grid;place-items:center;color:#C92A2A;font-size:calc(var(--u)*2.4);line-height:1}
.bt-opts.tight .bt-o.out::after{font-size:calc(var(--u)*1.4)}
.bt-mk{background:#FFE066!important;border-radius:9px;box-shadow:0 0 0 2px #E8590C}.bt-seq>span.g1{box-shadow:0 0 0 3px #1971C2;background:#E7F1FB}.bt-seq>span.g2{box-shadow:0 0 0 3px #2B8A3E;background:#E6F6E8}.bt-n.cn{background:#1864AB;left:-5px;top:-8px;margin:0;border:2px solid #fff}
.bt-shield{position:fixed;inset:0;z-index:60;touch-action:none}.bt-hand{position:fixed;left:0;top:0;z-index:62;pointer-events:none;font-size:min(3.6rem,19vw);line-height:1;transition:transform .5s cubic-bezier(.4,.1,.3,1),opacity .3s;font-family:"Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif}.bt-hand span{display:block;filter:drop-shadow(0 4px 5px rgba(60,30,0,.45))}
.bt-hand i{position:absolute;left:42%;top:6%;width:.9em;height:.9em;margin:-.45em 0 0 -.45em;border-radius:50%;border:5px solid #E8590C;opacity:0}.bt-hand.tap span{animation:bthand .34s}.bt-hand.tap i{animation:btring .55s}
@keyframes bthand{40%{transform:translateY(5px) scale(.84)}}@keyframes btring{0%{opacity:.95;transform:scale(.25)}100%{opacity:0;transform:scale(1.25)}}
.bt-say{position:fixed;z-index:61;box-sizing:border-box;display:grid;place-items:center;text-align:center;background:#E7F1FB;border:3px solid #1864AB;border-radius:16px;padding:3px 10px;font-weight:900;font-size:min(1.16rem,5.8vw);line-height:1.2;color:#12395f;word-break:keep-all;text-wrap:balance;box-shadow:0 3px 12px rgba(0,40,90,.25)}.bt-say.ask{background:#FFF9DB;border-color:#E8590C;color:#7A2E00}
.bt-tiles.four i{width:calc(var(--u)*2.75);height:calc(var(--u)*3.1);font-size:calc(var(--u)*1.8)}.bt-side.four{flex-direction:column;gap:8px}.bt-side.four .bt-tiles i,.bt-side.five .bt-tiles i{width:calc(var(--u)*2.3)}
`;
B.AREAS = [['지남력', '날짜와 상황 알기', '#1864AB'], ['언어', '말과 글', '#5F3DC4'], ['계산', '돈과 숫자', '#A61E4D'], ['사고력', '생각하고 묶기', '#B35300'],
  ['시지각', '눈으로 견주기', '#0B7285'], ['공간지각', '위치와 길', '#2B6E2F'], ['집중력', '골라내기', '#C2255C'], ['기억력', '외우고 떠올리기', '#364FC7']];
function T(id, nm, area, isNew, make) { L.push({ id: id, nm: nm, area: area, isNew: isNew, make: make }); }

/* ---------- 도우미 ---------- */
var R = Math.random, NTH = -1, LV = 1; // 주사위, 이 종류가 몇 번째로 나오는지, 난이도(0 쉬움 ~ 2 어려움)
function rnd(n) { return Math.floor(R() * n); }
function hash(t) { var h = 2166136261 >>> 0; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function dice(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function nth(pool, key) { // 목록에서 겹치지 않게 차례로 꺼내기 (다 쓰면 처음부터 다시)
  if (NTH < 0) return pick(pool); var L = pool.length, keep = R; R = dice(hash(key)); var o = mix(range(L)); R = keep; return pool[o[NTH % L]];
}
function mode(n) { return NTH < 0 ? rnd(n) : NTH % n; }
function between(a, b) { return a + rnd(b - a + 1); }
function pick(a) { return a[rnd(a.length)]; }
function mix(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function take(a, n) { return mix(a).slice(0, n); }
function range(n) { var r = []; for (var i = 0; i < n; i++) r.push(i); return r; }
function won(v) { return v.toLocaleString('ko-KR') + '원'; }
function hasEnd(w) { var c = w.charCodeAt(w.length - 1) - 0xAC00; return c >= 0 && c < 11172 && c % 28 > 0; }
function josa(w, a, b) { return w + (hasEnd(w) ? a : b); }
function ro(w) { var e = (w.charCodeAt(w.length - 1) - 0xAC00) % 28; return w + (e && e !== 8 ? '으로' : '로'); }
function ie(w) { return w + (hasEnd(w) ? '이에요' : '예요'); }
function cho(ch) { return 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'[Math.floor((ch.charCodeAt(0) - 0xAC00) / 588)]; }
function one(q, fig, right, wrongs, say, x) { // 하나 고르기
  var o = mix([right].concat(wrongs)); return Object.assign({ kind: 'one', q: q, fig: fig || '', opts: o, a: [o.indexOf(right)], say: say }, x || {});
}
function many(q, fig, right, wrongs, say, x) { // 여러 개 고르기
  var o = mix(right.concat(wrongs)); return Object.assign({ kind: 'many', q: q, fig: fig || '', opts: o, a: right.map(function (r) { return o.indexOf(r); }), say: say }, x || {});
}
function near(v, ds, min) { return take(ds.filter(function (d) { return v + d >= min; }), 3).map(function (d) { return v + d; }); }
function big(t) { return '<div class="bt-big">' + t + '</div>'; }
function emo(e, cls) { return '<span class="bt-e ' + (cls || '') + '">' + e + '</span>'; }
function lab(e, t) { return emo(e) + '<span class="bt-l">' + t + '</span>'; }
function svg(w, h, body, cls) { return '<svg class="bt-svg ' + (cls || '') + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true">' + body + '</svg>'; }
var COL = [['빨강', '#E03131'], ['파랑', '#1971C2'], ['초록', '#2F9E44'], ['노랑', '#FCC419'], ['보라', '#7048E8'], ['주황', '#F76707']];
var INK = [['빨강', '#D6201F'], ['파랑', '#1860B8'], ['초록', '#22803A'], ['보라', '#6B34D9']];

/* ================= 지남력 ================= */
T('date', '오늘 날짜', '지남력', 0, function () {
  var d = new Date(), W = '일월화수목금토', w = d.getDay(), y = d.getFullYear(), m = d.getMonth() + 1;
  var f = function (n) { var t = new Date(y, m - 1, d.getDate() + n); return (t.getMonth() + 1) + '월 ' + t.getDate() + '일'; };
  var mm = d.getMonth(), sn = ['겨울', '겨울', '봄', '봄', '봄', '여름', '여름', '여름', '가을', '가을', '가을', '겨울'][mm], ag = between(2, 5);
  return [
    function () { return one('오늘은 무슨 요일일까요?', '', W[w] + '요일', [1, 3, 5].map(function (n) { return W[(w + n) % 7] + '요일'; }), '오늘은 ' + W[w] + '요일이에요'); },
    function () { return one('내일은 몇 월 며칠일까요?', '', f(1), [f(-1), f(2), f(4)], '내일은 ' + f(1) + '이에요'); },
    function () { return one('어제는 몇 월 며칠이었을까요?', '', f(-1), [f(1), f(-3), f(2)], '어제는 ' + f(-1) + '이었어요'); },
    function () { return one('올해는 몇 년도일까요?', '', y + '년', [y - 1, y + 1, y - 2].map(function (v) { return v + '년'; }), '올해는 ' + y + '년이에요'); },
    function () { return one('지금은 어느 계절일까요?', '', sn, ['봄', '여름', '가을', '겨울'].filter(function (x) { return x !== sn; }), '지금은 ' + sn + '이에요', { keep: ['봄', '여름', '가을', '겨울'] }); },
    function () { return one(ag + '년 전은 몇 년도였을까요?', '', (y - ag) + '년', [y - ag - 1, y - ag + 1, y - ag - 2].map(function (v) { return v + '년'; }), ag + '년 전은 ' + (y - ag) + '년이었어요'); }
  ][mode(6)]();
});
var SEASON = { '봄': ['진달래', '냉이', '제비', '새싹', '봄나물', '경칩', '쑥', '아지랑이', '꽃샘추위', '개나리', '벚꽃', '모종 심기', '입춘', '봄 소풍'], '여름': ['매미', '장마', '삼복더위', '해수욕장', '모기', '부채', '수박', '팥빙수', '열대야', '선풍기', '밀짚모자', '물놀이', '삼복', '참외'],
  '가을': ['단풍', '허수아비', '코스모스', '벼 베기', '낙엽', '송편', '국화', '밤 줍기', '고추잠자리', '은행잎', '햅쌀', '추수', '보름달', '감 따기'], '겨울': ['김장', '썰매', '목도리', '함박눈', '군고구마', '고드름', '붕어빵', '난로', '눈사람', '털장갑', '내복', '연탄', '팥죽', '썰매장'] };
var DAYS = { '봄': ['삼일절', '식목일', '어린이날', '어버이날'], '여름': ['초복', '현충일', '말복'], '가을': ['추석', '한글날', '개천절'], '겨울': ['설날', '동지', '성탄절'] };
T('season', '계절 맞히기', '지남력', 0, function () {
  var ss = Object.keys(SEASON), s = pick(ss), o = ss.filter(function (x) { return x !== s; });
  if (mode(2)) { var d = pick(DAYS[s]); return one('이 중에서 <b>' + s + '</b>에 있는 날은 언제일까요?', '', d, o.map(function (x) { return pick(DAYS[x]); }), josa(d, '은', '는') + ' ' + s + '에 있어요'); }
  return one('이 낱말들과 어울리는 계절은 언제일까요?', '<div class="bt-words">' + take(SEASON[s], 4).map(function (w) { return '<span>' + w + '</span>'; }).join('') + '</div>', s, o, s + '과 어울리는 낱말이에요', { keep: ss });
});
// 어디로 갈까: [하려는 일, 갈 곳, (헷갈려서 보기에 넣지 않을 곳)]
var PLACE = [['편지를 부치려고 해요', '우체국'], ['소포를 보내려고 해요', '우체국'], ['감기약을 지으려고 해요', '약국'], ['파스를 사려고 해요', '약국', '시장'], ['파마를 하려고 해요', '미용실', '이발소'], ['통장 정리를 하려고 해요', '은행'], ['돈을 찾으려고 해요', '은행', '우체국'],
  ['이가 아파요', '치과', '약국'], ['틀니를 맞추려고 해요', '치과'], ['눈이 침침해요', '안과', '안경점'], ['침을 맞으려고 해요', '한의원'], ['책을 빌리려고 해요', '도서관'], ['기차를 타려고 해요', '기차역'], ['비행기를 타려고 해요', '공항'], ['배를 타고 섬에 가려고 해요', '항구'],
  ['겨울 외투를 깨끗이 빨려고 해요', '세탁소'], ['아버지 머리를 짧게 깎으려고 해요', '이발소', '미용실'], ['꽃다발을 사려고 해요', '꽃집', '시장'], ['안경알이 깨졌어요', '안경점', '안과'], ['신발 굽을 갈려고 해요', '구둣방'], ['주민등록등본을 떼려고 해요', '주민센터'], ['주운 지갑을 맡기려고 해요', '경찰서', '주민센터'],
  ['뜨거운 탕에 몸을 담그려고 해요', '목욕탕'], ['영화를 보려고 해요', '극장', '도서관'], ['우리 집 강아지가 아파요', '동물병원', '약국'], ['고장 난 자동차를 고치려고 해요', '정비소'], ['갓 구운 빵을 사려고 해요', '빵집', '시장'], ['또래 어르신들과 바둑을 두려고 해요', '경로당'], ['귀가 잘 안 들려요', '이비인후과'],
  ['자동차에 기름을 넣으려고 해요', '주유소', '정비소'], ['나물과 생선을 사려고 해요', '시장'], ['손주 졸업식에 가려고 해요', '학교'], ['바지 길이를 줄이려고 해요', '수선집', '세탁소']];
// 무엇이 필요할까: [상황, 그림, 이름, (보기에 넣지 않을 것)]
var THING = [['밤에 정전이 됐어요', '🔦', '손전등'], ['종이를 자르려고 해요', '✂️', '가위', '자'], ['잠긴 문을 열려고 해요', '🔑', '열쇠'], ['밖에 비가 와요', '☂️', '우산'], ['벽에 못을 박으려고 해요', '🔨', '망치'], ['국을 떠먹으려고 해요', '🥄', '숟가락', '젓가락'], ['글씨를 쓰려고 해요', '✏️', '연필', '안경'],
  ['신문 글씨가 흐려 보여요', '👓', '안경'], ['사진을 찍으려고 해요', '📷', '사진기'], ['손이 시려요', '🧤', '장갑'], ['목이 추워요', '🧣', '목도리'], ['지금 몇 시인지 알고 싶어요', '⏰', '시계'], ['멀리 사는 딸과 이야기하고 싶어요', '☎️', '전화기'], ['햇볕이 뜨거워 머리를 가리고 싶어요', '👒', '모자', '우산'],
  ['저녁 뉴스를 보려고 해요', '📺', '텔레비전'], ['달걀을 부치려고 해요', '🍳', '프라이팬'], ['누워서 자려고 해요', '🛏️', '침대'], ['발이 시려요', '🧦', '양말'], ['짐을 넣어 들고 가려고 해요', '👜', '가방'], ['길이를 재려고 해요', '📏', '자'], ['생일 촛불을 꽂으려고 해요', '🎂', '케이크'], ['오늘이 며칠인지 보려고 해요', '📅', '달력', '시계'],
  ['하늘의 별을 크게 보려고 해요', '🔭', '망원경', '안경'], ['국수를 집어 먹으려고 해요', '🥢', '젓가락', '숟가락']];
// 이럴 때 어떻게 할까: [상황, 그림, 바른 답, [틀린 답 셋]]
var SAFE = [['불이 났어요. 몇 번에 전화할까요?', '🔥', '119', ['114', '112', '131']], ['도둑이 들었어요. 몇 번에 전화할까요?', '🚨', '112', ['119', '114', '131']], ['사람이 쓰러졌어요. 몇 번에 전화할까요?', '🚑', '119', ['112', '114', '131']],
  ['모르는 사람이 전화로 돈을 보내래요. 어떻게 할까요?', '📞', '바로 끊는다', ['돈을 보낸다', '비밀번호를 알려 준다', '통장 번호를 말한다']], ['모르는 번호로 인터넷 주소가 왔어요. 어떻게 할까요?', '📱', '누르지 않고 지운다', ['바로 눌러 본다', '친구에게 보낸다', '이름을 적어 보낸다']],
  ['약을 먹었는지 헷갈려요. 어떻게 할까요?', '💊', '약 봉지나 달력을 확인한다', ['한 번 더 먹는다', '두 배로 먹는다', '남의 약을 먹는다']], ['눈이 와서 길이 미끄러워요. 무엇을 신을까요?', '❄️', '바닥이 안 미끄러운 신발', ['굽 높은 구두', '슬리퍼', '바닥이 닳은 신발']],
  ['집에서 가스 냄새가 나요. 어떻게 할까요?', '💨', '창문을 열고 밸브를 잠근다', ['성냥불을 켜 본다', '문을 꼭 닫는다', '그냥 잠을 잔다']], ['초록불이 깜박이고 있어요. 어떻게 할까요?', '🚦', '다음 초록불을 기다린다', ['급히 뛰어 건넌다', '차 사이로 건넌다', '빨간불에 건넌다']],
  ['은행이라며 전화로 비밀번호를 물어봐요. 어떻게 할까요?', '🏦', '알려 주지 않고 끊는다', ['또박또박 알려 준다', '적어서 보내 준다', '가족 것까지 알려 준다']], ['아들이라며 문자로 급히 돈을 보내래요. 어떻게 할까요?', '💬', '아들에게 직접 전화해 본다', ['바로 돈을 보낸다', '통장 사진을 보낸다', '비밀번호를 적어 보낸다']],
  ['지진으로 집이 흔들려요. 어떻게 할까요?', '🏠', '탁자 밑에서 머리를 감싼다', ['승강기를 탄다', '창가에 선다', '가스 불을 켠다']], ['불이 나서 내려가야 해요. 무엇을 이용할까요?', '🔥', '계단', ['승강기', '에스컬레이터', '짐수레']], ['한여름 낮에 너무 더워요. 어떻게 할까요?', '☀️', '그늘에서 쉬며 물을 마신다', ['밭일을 계속한다', '두꺼운 옷을 입는다', '뜨거운 차 안에 있는다']],
  ['욕실 바닥이 젖어 있어요. 어떻게 할까요?', '🛁', '손잡이를 잡고 천천히 걷는다', ['빠르게 뛰어간다', '뒤로 걷는다', '눈을 감고 걷는다']], ['우유 날짜가 한참 지났어요. 어떻게 할까요?', '🥛', '먹지 않고 버린다', ['얼른 마신다', '손주에게 준다', '밖에 두었다 마신다']], ['손이 젖었는데 전기 코드를 꽂아야 해요. 어떻게 할까요?', '🔌', '손을 말리고 꽂는다', ['젖은 손으로 꽂는다', '발로 꽂는다', '젓가락으로 민다']],
  ['공짜 선물이라며 주민등록번호를 물어봐요. 어떻게 할까요?', '🎁', '알려 주지 않는다', ['바로 알려 준다', '종이에 적어 준다', '신분증을 맡긴다']], ['외출할 때 꼭 확인할 것은 무엇일까요?', '🚪', '가스 불과 문단속', ['텔레비전 순서', '이웃집 창문', '신문 만화']], ['택배 문자에 있는 주소를 누르래요. 어떻게 할까요?', '📦', '누르지 않고 지운다', ['바로 누른다', '카드 번호를 적는다', '여러 번 누른다']],
  ['경찰이라며 통장을 맡아 준대요. 어떻게 할까요?', '👮', '거짓말이니 끊는다', ['통장을 건네준다', '돈을 찾아 준다', '현관에 놓아둔다']], ['냄비를 불에 올렸는데 손님이 왔어요. 어떻게 할까요?', '🍲', '불을 끄고 나간다', ['센 불로 올린다', '그대로 두고 나간다', '불을 잊어버린다']], ['밤길을 걸을 때 좋은 옷은 무엇일까요?', '🌙', '밝은색 옷', ['검은색 옷', '짙은 남색 옷', '어두운 회색 옷']], ['버스가 움직이고 있어요. 어떻게 할까요?', '🚌', '손잡이를 꼭 잡는다', ['일어나 걸어 다닌다', '한 발로 선다', '문에 기댄다']]];
T('need', '무엇이 필요할까', '지남력', 0, function () {
  var m = mode(3), n = NTH < 0 ? -1 : Math.floor(NTH / 3), keep = NTH, f; if (keep >= 0) NTH = n;
  try {
    if (m === 0) { f = nth(SAFE, 'safe'); return one(f[0], emo(f[1], 'xl'), f[2], f[3], f[2], f[2].length > 6 ? { cols: 1 } : {}); }
    if (m === 1) { f = nth(PLACE, 'place'); return one(f[0] + '. 어디로 갈까요?', '', f[1], take(PLACE.map(function (x) { return x[1]; }).filter(function (x, i, a) { return x !== f[1] && x !== f[2] && a.indexOf(x) === i; }), 3), ro(f[1]) + ' 가요'); }
    f = nth(THING, 'thing'); return one(f[0] + '. 무엇이 필요할까요?', '', lab(f[1], f[2]), take(THING.filter(function (x) { return x[2] !== f[2] && x[2] !== f[3]; }), 3).map(function (x) { return lab(x[1], x[2]); }), josa(f[2], '이', '가') + ' 필요해요');
  } finally { NTH = keep; }
});
T('cal', '달력 보기', '지남력', 1, function () {
  var d = new Date(), y = d.getFullYear(), m = d.getMonth(), first = new Date(y, m, 1).getDay(), last = new Date(y, m + 1, 0).getDate();
  var W = '일월화수목금토', nth = ['첫', '두', '세', '네'], n = rnd(4), w = rnd(7), ans = 1 + (w - first + 7) % 7 + n * 7;
  var h = '<table class="bt-cal"><caption>' + (m + 1) + '월</caption><tr>' + W.split('').map(function (x, i) { return '<th class="w' + i + '">' + x + '</th>'; }).join('') + '</tr><tr>';
  for (var i = 0; i < first; i++) h += '<td></td>';
  for (var k = 1; k <= last; k++) { h += '<td class="w' + ((first + k - 1) % 7) + '">' + k + '</td>'; if ((first + k) % 7 === 0 && k < last) h += '</tr><tr>'; }
  var wr = take([ans - 7, ans + 7, ans - 1, ans + 1, ans + 2].filter(function (v) { return v >= 1 && v <= last; }), 3);
  return one((m + 1) + '월의 ' + nth[n] + ' 번째 ' + W[w] + '요일은 며칠일까요?', h + '</tr></table>', ans + '일', wr.map(function (v) { return v + '일'; }), nth[n] + ' 번째 ' + W[w] + '요일은 ' + ans + '일이에요', { small: 1 });
});
T('clock', '시계 보기', '지남력', 1, function () {
  var h = between(1, 12), m = pick([[0, 30], [0, 10, 15, 20, 30, 40, 45, 50], [5, 10, 20, 25, 35, 40, 50, 55]][LV]), b = '<circle cx="100" cy="100" r="94" fill="#fff" stroke="#5C3D2E" stroke-width="7"/>';
  for (var i = 1; i <= 12; i++) { var a = i * Math.PI / 6; b += '<text x="' + (100 + 74 * Math.sin(a)).toFixed(1) + '" y="' + (108 - 74 * Math.cos(a)).toFixed(1) + '" text-anchor="middle" font-size="23" font-weight="900" fill="#1f1a14">' + i + '</text>'; }
  var hand = function (ang, len, w, c) { var r = ang * Math.PI / 180; return '<line x1="100" y1="100" x2="' + (100 + len * Math.sin(r)).toFixed(1) + '" y2="' + (100 - len * Math.cos(r)).toFixed(1) + '" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"/>'; };
  b += hand(h * 30 + m / 2, 38, 11, '#1f1a14') + hand(m * 6, 60, 7, '#D9480F') + '<circle cx="100" cy="100" r="8" fill="#1f1a14"/>';
  var f = function (hh, mm) { hh = (hh + 11) % 12 + 1; return hh + '시' + (mm ? ' ' + mm + '분' : ''); }, s = f(h, m), seen = {}; seen[s] = 1;
  var sw = [[m / 5 || 12, (h % 12) * 5], [h + 1, m], [h - 1, m], [h, (m + 30) % 60], [h, (m + 15) % 60]].map(function (p) { return f(p[0], p[1]); }).filter(function (t) { return seen[t] ? 0 : (seen[t] = 1); });
  return one('지금 몇 시일까요?', svg(200, 200, b, 'clock'), s, sw.slice(0, 3), ie(s).replace('분예요', '분이에요'));
});

/* ================= 언어 ================= */
// 그림과 이름 (* 는 다르게도 불러서 글자 수 문제에는 안 써요)
var PIC = '🥕당근 🍇포도 🍎사과 🍉수박 🍓딸기 🍆가지 🥒오이 ✂️가위 ☂️우산 🔑열쇠 👓안경 🎈풍선 🐇토끼 🦋나비 🦁사자 🦆오리 🐳고래 🐙문어 🦐새우 🐧펭귄 🐊악어 🦊여우 🐺늑대 🦒기린 🐪낙타 🐖돼지 🦇박쥐 🐜개미 🕷️거미 🥔감자 🍄버섯 🌶️고추 🥜땅콩 🍋레몬 🚌버스 🚂기차 🚕택시 🔨망치 🎸기타 🛏️침대 🕯️촛불* 💡전구 ✏️연필 ✉️편지 ⏰시계 👞구두 🧤장갑 🧦양말 👒모자 👜가방 🥛우유 🥚달걀 🍞식빵* 🥟만두 🍜라면 🎁선물 🌹장미 🍯꿀통* 🥁장구* 🍅토마토 🍌바나나 🍠고구마 🌽옥수수 🍑복숭아 🚲자전거 ✈️비행기 🥄숟가락 🐘코끼리 🐅호랑이 🐒원숭이 🐈고양이 🐢거북이 🦑오징어 🦅독수리 🦉부엉이 🐿️다람쥐 🐌달팽이 🚒소방차* 🚑구급차 🎹피아노 ☎️전화기* 📷사진기 🧣목도리 ⛄눈사람 🌈무지개 ⚽축구공 🏀농구공 🍁단풍잎* ⛵돛단배* 🥢젓가락 🧥외투* 📅달력 🐸개구리 🐐염소 🌵선인장 🍬사탕 📺텔레비전 🚁헬리콥터 🐞무당벌레 🌻해바라기 🎻바이올린 🍳프라이팬 🏍️오토바이'
  .split(' ').map(function (x) { var m = x.match(/^([^가-힣]+)([가-힣]+)(\*?)$/); return { e: m[1], w: m[2], alt: !!m[3] }; });
/* 한글 한 글자를 첫소리·가운뎃소리·받침으로 나누고 다시 합치기 */
function split(ch) { var c = ch.charCodeAt(0) - 0xAC00; return [Math.floor(c / 588), Math.floor(c % 588 / 28), c % 28]; }
function join(a) { return String.fromCharCode(0xAC00 + a[0] * 588 + a[1] * 28 + a[2]); }
var NOGOOD = /자지|보지|잠지|시발|씨발|씹|좆|젖|년|놈|똥|변태|병신|새끼|창녀|성기|후장|섹|지랄|미친|죽음|시체|자살|강간|애무|음부|항문/;
var VSWAP = { 0: [4, 2, 8], 1: [5, 0], 2: [6, 0], 4: [0, 6, 8], 5: [1, 4], 6: [2, 4], 8: [13, 4, 12], 12: [17, 8], 13: [8, 17, 18], 17: [12, 13], 18: [13, 20], 20: [18, 4], 9: [0, 14], 11: [5, 20], 14: [9, 4], 16: [20, 13] }, FSWAP = { 1: [4, 8], 4: [8, 16, 21], 8: [4, 16], 16: [17, 4, 21], 17: [16, 1], 19: [4, 1], 21: [4, 16] };
function lookalikes(w, n, at) { // 비슷하게 생긴 다른 글자 만들기 (at: 그 자리만)
  var out = [], guard = 0, cho1 = [0, 2, 3, 5, 6, 7, 9, 11, 12, 18];
  while (out.length < n && guard++ < 400) {
    var i = at == null ? rnd(w.length) : at, a = split(w[i]), k = rnd(3);
    if (k === 0) a[0] = pick(cho1); else if (k === 1) a[1] = pick(VSWAP[a[1]] || [0, 4]); else a[2] = pick(FSWAP[a[2]] || [a[2]]);
    var v = w.slice(0, i) + join(a) + w.slice(i + 1); if (v !== w && out.indexOf(v) < 0 && !NOGOOD.test(v)) out.push(v);
  }
  return out;
}
var FILLS = []; PIC.forEach(function (p) { for (var i = 0; i < p.w.length; i++) FILLS.push([p, i]); });
T('fill', '빈 글자 채우기', '언어', 0, function () {
  var f = nth(FILLS, 'fill2'), p = f[0], i = f[1], w = p.w.split('');
  return one('그림을 보고 빈칸에 들어갈 글자를 고르세요', '<div class="bt-side' + (w.length > 3 ? ' four' : '') + '">' + emo(p.e, 'xl') + '<span class="bt-tiles">' + w.map(function (c, k) { return k === i ? '<i class="q">?</i>' : '<i>' + c + '</i>'; }).join('') + '</span></div>', w[i], lookalikes(p.w, LV > 1 ? 5 : 3, i).map(function (v) { return v[i]; }), ie(p.w), { lg: 1 });
});
var FOOD = '비빔밥 볶음밥 오곡밥 주먹밥 김치전 갈비탕 설렁탕 삼계탕 추어탕 해물탕 감자탕 매운탕 동태탕 칼국수 콩국수 막국수 물냉면 수제비 만둣국 미역국 북엇국 청국장 육개장 빈대떡 떡볶이 불고기 갈비찜 계란찜 아귀찜 장조림 호박죽 순두부 깍두기 동치미 파김치 수정과 인절미 시루떡 찹쌀떡 가래떡 붕어빵 팥빙수 부침개 된장찌개 콩나물국 시금치국 잔치국수 비빔국수 메밀국수 비빔냉면 해물파전 도토리묵 열무김치 배추김치 총각김치 나박김치 감자조림 두부조림 멸치볶음 제육볶음 꼬리곰탕'.split(' '), FOODK = [];
FOOD.forEach(function (w) { for (var i = 0; i < w.length; i++) FOODK.push([w, i]); });
T('cho', '초성 보고 음식 이름', '언어', 0, function () {
  var f = nth(FOODK, 'food2'), w = f[0], keep = f[1], hint = w.split('').map(function (c, i) { return '<i' + (i === keep ? '' : ' class="q"') + '>' + (i === keep ? c : cho(c)) + '</i>'; }).join('');
  var same = function (x) { return x.split('').every(function (c, i) { return i === keep ? c === w[i] : cho(c) === cho(w[i]); }); };
  return one('무슨 음식일까요?', '<div class="bt-tiles xl' + (w.length > 3 ? ' four' : '') + '">' + hint + '</div>', w, take(FOOD.filter(function (x) { return x.length === w.length && !same(x); }), LV > 1 ? 5 : 3), ie(w));
});
T('len', '이름 글자 수', '언어', 0, function () {
  var n = mode(2) ? 3 : 2, by = function (k) { return PIC.filter(function (p) { return p.w.length === k && !p.alt; }); }, r = take(by(n), 3), w = take(by(5 - n), 3), f = function (x) { return emo(x.e); };
  return many('이름이 <b>' + (n === 2 ? '두' : '세') + ' 글자</b>인 것을 3개 찾으세요', '', r.map(f), w.map(f), r.map(function (x) { return x.w; }).join(', '), { cols: 3 });
});
// 속담: 빈칸 문장 | 답 | 뜻 | 틀린 보기 셋
var PROV = `○○○ 목에 방울 달기|고양이|하기 어려운 일을 공연히 의논한다|강아지,송아지,호랑이
빈 ○○가 요란하다|수레|실속 없는 사람이 더 떠들어 댄다|가마,냄비,바구니
○○ 밑이 어둡다|등잔|가까이 있는 일을 오히려 잘 모른다|지붕,마루,굴뚝
바늘 도둑이 ○○○ 된다|소도둑|작은 잘못이 버릇되면 큰 잘못을 한다|말도둑,닭도둑,쌀도둑
○○ 싸움에 새우 등 터진다|고래|강한 사람들 싸움에 약한 사람이 다친다|상어,문어,악어
공든 ○이 무너지랴|탑|정성을 다한 일은 헛되지 않는다|집,담,성
가랑비에 ○ 젖는 줄 모른다|옷|조금씩 쌓이면 어느새 크게 된다|발,길,논
우물에 가 ○○ 찾는다|숭늉|일의 순서를 모르고 급하게 군다|식혜,막걸리,커피
윗물이 맑아야 ○○○이 맑다|아랫물|윗사람이 잘해야 아랫사람도 잘한다|빗물,강물,샘물
○○○도 나무에서 떨어진다|원숭이|잘하는 사람도 실수할 때가 있다|다람쥐,고양이,너구리
○○ 보고 놀란 가슴 솥뚜껑 보고 놀란다|자라|한번 크게 놀라면 비슷한 것만 봐도 겁낸다|개미,여우,참새
밑 빠진 ○에 물 붓기|독|아무리 애써도 보람이 없다|솥,컵,병
○ 놓고 기역 자도 모른다|낫|아주 쉬운 것도 모른다|톱,칼,삽
배보다 ○○이 더 크다|배꼽|딸린 것이 원래 것보다 더 크다|손톱,발톱,콧등
○○○도 밟으면 꿈틀한다|지렁이|순한 사람도 업신여기면 화를 낸다|개구리,송충이,달팽이
목마른 사람이 ○○ 판다|우물|아쉬운 사람이 먼저 나서게 된다|마당,도랑,텃밭
울며 ○○ 먹기|겨자|싫은 일을 억지로 한다|고추,마늘,생강
꿩 대신 ○|닭|꼭 맞는 것이 없으면 비슷한 것으로 대신한다|오리,매,학
○○○도 맞들면 낫다|백지장|쉬운 일도 힘을 합치면 더 쉽다|밥그릇,보따리,항아리
천 리 길도 한 ○○부터|걸음|큰 일도 작은 것부터 시작된다|마을,고개,사람
티끌 모아 ○○|태산|작은 것도 모이면 큰 것이 된다|바다,구름,강물
돌다리도 ○○○ 보고 건너라|두들겨|잘 아는 일도 꼼꼼히 확인해야 한다|만들어,들어다,닦아만
세 살 버릇 ○○까지 간다|여든|어릴 때 버릇은 고치기 어렵다|스물,마흔,예순
○○이 제 발 저리다|도둑|지은 죄가 있으면 마음이 조마조마하다|주인,손님,이웃
가는 날이 ○○|장날|뜻밖의 일이 공교롭게 겹친다|생일,설날,보름
가재는 ○ 편|게|비슷한 사람끼리 서로 편을 든다|소,닭,꿩
금강산도 ○○○|식후경|아무리 좋은 일도 배가 불러야 즐겁다|구경꾼,단풍철,나들이
까마귀 날자 ○ 떨어진다|배|우연히 겹쳐서 괜한 의심을 받는다|감,밤,잎
낮말은 새가 듣고 밤말은 ○가 듣는다|쥐|아무도 없는 곳에서도 말을 조심해야 한다|개,소,해
누워서 ○ 먹기|떡|아주 하기 쉬운 일이다|밥,죽,엿
누워서 ○ 뱉기|침|남을 해치려다 자기가 당한다|씨,물,말
달면 삼키고 ○○ 뱉는다|쓰면|이로우면 가까이하고 해로우면 멀리한다|짜면,시면,차면
독 안에 든 ○|쥐|아무리 애써도 벗어날 수 없다|소,개,새
땅 짚고 ○○○○|헤엄치기|아주 하기 쉬운 일이다|줄타기,팽이치기,널뛰기
말 한마디에 천 냥 ○을 갚는다|빚|말을 잘하면 어려운 일도 풀린다|돈,집,논
모르는 게 ○|약|차라리 모르는 편이 마음 편하다|병,독,힘
못 먹는 감 ○○○ 본다|찔러나|내가 못 가질 바에는 심술을 부린다|만져나,먹어나,던져나
미운 놈 ○ 하나 더 준다|떡|미울수록 더 잘해 주어야 한다|매,일,꿀
믿는 ○○에 발등 찍힌다|도끼|믿던 사람에게 배신을 당한다|망치,호미,괭이
바늘 가는 데 ○ 간다|실|서로 떨어지지 않고 늘 함께 다닌다|천,옷,못
백 번 듣는 것이 한 번 ○○ 것만 못하다|보는|직접 보아야 확실히 안다|묻는,쓰는,먹는
병 주고 ○ 준다|약|해를 입히고 나서 도와주는 척한다|떡,돈,밥
보기 좋은 ○이 먹기도 좋다|떡|겉모양이 좋으면 속도 좋다|밥,엿,굴
비 온 뒤에 ○이 굳어진다|땅|어려움을 겪고 나면 더 단단해진다|돌,산,길
사공이 많으면 배가 ○으로 간다|산|저마다 나서면 일이 엉뚱하게 된다|섬,강,집
선무당이 ○○ 잡는다|사람|서투른 사람이 나서면 일을 망친다|도둑,귀신,장단
소문난 잔치에 먹을 것 ○○|없다|소문만 크고 실속이 없다|많다,있다,남다
소 귀에 ○ 읽기|경|아무리 일러도 알아듣지 못한다|책,시,글
쇠뿔도 ○○에 빼라|단김|일은 마음먹었을 때 바로 해야 한다|한낮,새벽,겨울
수박 ○ 핥기|겉|속 내용은 모르고 겉만 건드린다|속,씨,밭
시작이 ○이다|반|무슨 일이든 시작하기가 어렵다|끝,일,힘
식은 ○ 먹기|죽|아주 하기 쉬운 일이다|밥,국,떡
아니 땐 ○○에 연기 날까|굴뚝|까닭 없이 생기는 일은 없다|지붕,마당,부엌
어물전 망신은 ○○○가 시킨다|꼴뚜기|못난 사람이 여럿을 망신시킨다|고등어,오징어,가자미
엎드려 ○ 받기|절|마음 없는 사람에게 억지로 대접을 받는다|돈,상,떡
열 손가락 ○○○ 안 아픈 손가락 없다|깨물어|자식은 모두 똑같이 소중하다|주물러,두드려,씻어서
원님 덕에 ○○ 분다|나팔|남의 덕으로 좋은 대접을 받는다|피리,바람,풍선
작은 ○○가 맵다|고추|몸집은 작아도 야무지고 재주가 뛰어나다|배추,상추,호두
재주는 ○이 넘고 돈은 주인이 받는다|곰|애쓴 사람은 따로 있고 이익은 남이 챙긴다|말,뱀,닭
제 눈에 ○○|안경|남이 뭐래도 내 마음에 들면 좋다|눈물,먼지,가시
쥐구멍에도 ○ 들 날 있다|볕|고생하는 사람에게도 좋은 날이 온다|물,쌀,눈
지성이면 ○○|감천|정성을 다하면 하늘도 돕는다|만사,천금,장사
집에서 새는 ○○○ 들에서도 샌다|바가지|나쁜 버릇은 어디서나 드러난다|주전자,항아리,물동이
콩 심은 데 콩 나고 ○ 심은 데 ○ 난다|팥|뿌린 대로 거둔다|깨,쌀,밤
핑계 없는 ○○ 없다|무덤|무슨 일이든 둘러댈 이유는 있다|사람,싸움,잔치
하늘의 ○ 따기|별|이루기가 매우 어려운 일이다|달,해,꽃
하늘이 무너져도 솟아날 ○○이 있다|구멍|아무리 어려워도 살아날 길은 있다|기둥,지붕,나팔
호랑이 굴에 가야 호랑이 ○○를 잡는다|새끼|뜻을 이루려면 위험도 무릅써야 한다|꼬리,다리,어미
호랑이도 제 ○ 하면 온다|말|마침 이야기하던 사람이 나타난다|일,떡,꿈
혹 떼러 갔다 혹 ○○ 온다|붙여|이익을 보려다 오히려 손해를 본다|떼어,잃고,팔고
뛰는 놈 위에 ○○ 놈 있다|나는|잘난 사람 위에 더 잘난 사람이 있다|걷는,기는,앉은
개구리 ○○○ 적 생각 못 한다|올챙이|형편이 나아지면 어렵던 때를 잊는다|송사리,두꺼비,달팽이
가지 많은 나무에 ○○ 잘 날 없다|바람|자식 많은 부모는 걱정이 끊이지 않는다|열매,그늘,먼지
고생 끝에 ○이 온다|낙|힘든 일을 견디면 즐거운 일이 생긴다|밤,잠,병
구슬이 서 말이라도 꿰어야 ○○|보배|좋은 것도 쓸모 있게 만들어야 값지다|바늘,단추,반지
급할수록 ○○○라|돌아가|바쁠 때일수록 차근차근 해야 한다|뛰어가,날아가,달려가
남의 ○이 커 보인다|떡|남의 것이 더 좋아 보인다|밥,집,꿈
될성부른 나무는 ○○부터 알아본다|떡잎|크게 될 사람은 어릴 때부터 다르다|뿌리,열매,가지
말이 ○가 된다|씨|늘 하던 말이 그대로 이루어진다|배,새,비
모난 돌이 ○ 맞는다|정|너무 튀면 남에게 미움을 받는다|비,눈,꿀
벼룩의 ○을 내먹는다|간|어려운 사람의 것을 빼앗는다|알,발,눈
빛 좋은 ○○○|개살구|겉만 그럴듯하고 실속이 없다|참외꽃,복숭아,도라지
소 뒷걸음질 치다 ○ 잡기|쥐|우연히 뜻밖의 좋은 일을 해낸다|닭,꿩,새
손바닥으로 ○○ 가리기|하늘|숨길 수 없는 일을 숨기려 한다|얼굴,햇빛,바다
아는 ○도 물어 가라|길|잘 아는 일도 확인하는 것이 좋다|집,곳,말
찬물도 ○○○가 있다|위아래|무슨 일에나 순서가 있다|임자,온도,뚜껑
평안 감사도 저 ○○○ 그만이다|싫으면|아무리 좋은 일도 제가 싫으면 할 수 없다|좋으면,바쁘면,아프면
호미로 막을 것을 ○○로 막는다|가래|작을 때 처리하지 않아 큰 힘을 들인다|도끼,바위,지게
가는 말이 고와야 오는 말이 ○○|곱다|내가 잘해야 남도 나에게 잘한다|길다,빠르다,많다
웃는 얼굴에 ○ 못 뱉는다|침|좋게 대하는 사람에게는 나쁘게 못 한다|말,물,씨`.split('\n').map(function (l) { var p = l.split('|'); return [p[0], p[1], p[2], p[3].split(',')]; });
// 뜻이 비슷해서 '뜻 고르기' 보기에 함께 넣지 않는 속담들 (답으로 표시)
var NEARBY = ['두들겨 길 보는', '태산 옷 걸음', '수레 없다 개살구 겉 떡', '구멍 볕 낙 땅 감천 탑', '독 경 쥐', '굴뚝 팥 무덤 탑', '숭늉 단김 돌아가 위아래', '사람 산 꼴뚜기', '보배 떡', '여든 떡잎 바가지 소도둑', '별 구멍 새끼', '씨 말 쥐 배', '침 붙여', '곱다 침 빚 떡', '게 실', '안경 떡', '반 걸음', '약 빚', '우물 단김', '겨자 싫으면 절', '곰 간', '원숭이 나는 고추'].map(function (x) { return x.split(' '); });
function blank(s, w, on) { return s.replace(/○+/g, on ? '<b class="bt-a">' + w + '</b>' : '<b class="bt-b">' + '○'.repeat(w.length) + '</b>'); }
T('prov', '속담과 뜻', '언어', 0, function () {
  var m = mode(2), keep = NTH, p; if (keep >= 0) NTH = Math.floor(NTH / 2) + (m ? Math.floor(PROV.length / 2) : 0); p = nth(PROV, 'prov2'); NTH = keep;
  if (!m) return one(blank(p[0], p[1]), '<div class="bt-mean"><small>뜻</small>' + p[2] + '</div>', p[1], p[3], blank(p[0], p[1], 1), { bigq: 1 });
  var no = NEARBY.filter(function (g) { return g.indexOf(p[1]) >= 0; }).join(',').split(',');
  return one(p[0].replace(/○+/g, p[1]), '', p[2], take(PROV.filter(function (x, i) { return x[2] !== p[2] && x[1] !== p[1] && no.indexOf(x[1]) < 0 && !PROV.some(function (y, k) { return k < i && y[2] === x[2]; }); }), 3).map(function (x) { return x[2]; }), '「' + p[0].replace(/○+/g, p[1]) + '」<br>' + p[2], { bigq: 1, cols: 1, cls: 'txt', sub: '이 속담의 뜻은 무엇일까요?' });
});
// 한 낱말이 들어가는 속담 모음: 두 개씩 짝지어 문제를 만들어요. 낱말 | 틀린 보기 | 속담들
var WORDP = `말|글,돈,손|가는 ○이 고와야 오는 ○이 곱다/발 없는 ○이 천 리 간다/○ 한마디에 천 냥 빚을 갚는다/○이 씨가 된다/낮○은 새가 듣고 밤○은 쥐가 듣는다
소|개,말,닭|○ 잃고 외양간 고친다/○ 귀에 경 읽기/바늘 도둑이 ○도둑 된다/○ 닭 보듯 한다/○도 언덕이 있어야 비빈다
개|소,말,쥐|서당 ○ 삼 년이면 풍월을 읊는다/오뉴월 ○ 팔자/닭 쫓던 ○ 지붕 쳐다본다/○똥도 약에 쓰려면 없다
물|집,산,논|윗○이 맑아야 아랫○이 맑다/엎지른 ○은 다시 담지 못한다/○에 빠지면 지푸라기라도 잡는다/밑 빠진 독에 ○ 붓기/○이 깊어야 고기가 모인다/열 길 ○속은 알아도 한 길 사람 속은 모른다
불|눈,돌,풀|○난 집에 부채질한다/○에 기름 붓기/발등에 ○이 떨어지다/강 건너 ○구경
쥐|소,개,새|○구멍에도 볕 들 날 있다/독 안에 든 ○/고양이 앞에 ○/소 뒷걸음질 치다 ○ 잡기/고양이 ○ 생각
호랑이|고양이,너구리,강아지|○○○도 제 말 하면 온다/○○○ 굴에 가야 새끼를 잡는다/○○○ 없는 골에 토끼가 왕 노릇 한다/○○○에게 물려 가도 정신만 차리면 산다/○○○는 죽어서 가죽을 남긴다
고양이|강아지,호랑이,다람쥐|○○○ 목에 방울 달기/○○○한테 생선을 맡기다/○○○ 쥐 생각/얌전한 ○○○ 부뚜막에 먼저 올라간다
개구리|거북이,두꺼비,미꾸라지|○○○ 올챙이 적 생각 못 한다/우물 안 ○○○/○○○도 움츠려야 뛴다
돌|공,콩,못|구르는 ○에는 이끼가 안 낀다/모난 ○이 정 맞는다/○다리도 두들겨 보고 건너라/굴러온 ○이 박힌 ○ 뺀다
바늘|가위,구슬,단추|○○ 가는 데 실 간다/○○ 도둑이 소도둑 된다/잔디밭에서 ○○ 찾기/○○구멍으로 하늘 보기
나무|바위,기둥,울타리|열 번 찍어 안 넘어가는 ○○ 없다/가지 많은 ○○에 바람 잘 날 없다/원숭이도 ○○에서 떨어진다/오르지 못할 ○○는 쳐다보지도 마라/될성부른 ○○는 떡잎부터 알아본다
콩|깨,쌀,밤|번갯불에 ○ 볶아 먹는다/○ 심은 데 ○ 난다/○으로 메주를 쑨다 해도 안 믿는다/가물에 ○ 나듯 한다
하늘|지붕,마당,바다|○○의 별 따기/○○이 무너져도 솟아날 구멍이 있다/손바닥으로 ○○ 가리기/마른○○에 날벼락/○○ 보고 주먹질한다
떡|밥,약,술|누워서 ○ 먹기/남의 ○이 커 보인다/보기 좋은 ○이 먹기도 좋다/그림의 ○/미운 놈 ○ 하나 더 준다
닭|개,오리,매|꿩 대신 ○/소 ○ 보듯 한다/○ 쫓던 개 지붕 쳐다본다
발|코,귀,입|믿는 도끼에 ○등 찍힌다/○ 없는 말이 천 리 간다/○등에 불이 떨어지다/누울 자리 봐 가며 ○을 뻗어라
감|밤,떡,귤|○ 놔라 배 놔라/못 먹는 ○ 찔러나 본다/○나무 밑에 누워 ○ 떨어지기를 기다린다
눈|코,입,귀|○ 가리고 아웅/○ 뜨고 코 베어 간다/제 ○에 안경/○에 콩깍지가 씌다
코|귀,입,눈|엎어지면 ○ 닿을 데/내 ○가 석 자/눈 뜨고 ○ 베어 간다/손 안 대고 ○ 풀기
귀|코,눈,입|소 ○에 경 읽기/벽에도 ○가 있다/○에 걸면 ○걸이 코에 걸면 코걸이
입|손,목,몸|○은 비뚤어져도 말은 바로 해라/○에 쓴 약이 몸에 좋다
밥|떡,국,죽|다 된 ○에 재 뿌리기/한솥○을 먹는다/찬○ 더운○ 가린다
죽|밥,떡,국|식은 ○ 먹기/○ 쒀서 개 준다/변덕이 ○ 끓듯 한다
병|떡,돈,책|○ 주고 약 준다/아는 게 ○/긴 ○에 효자 없다
약|떡,밥,술|병 주고 ○ 준다/모르는 게 ○/입에 쓴 ○이 몸에 좋다/개똥도 ○에 쓰려면 없다
산|강,들,논|사공이 많으면 배가 ○으로 간다/○ 넘어 ○/금강○도 식후경/○에 가야 범을 잡는다
도끼|망치,호미,괭이|믿는 ○○에 발등 찍힌다/제 ○○에 제 발등 찍힌다/신선놀음에 ○○ 자루 썩는 줄 모른다
우물|마당,연못,도랑|○○ 안 개구리/○○에 가 숭늉 찾는다/목마른 사람이 ○○ 판다/○○을 파도 한 ○○을 파라
땅|논,집,물|○ 짚고 헤엄치기/사촌이 ○을 사면 배가 아프다/비 온 뒤에 ○이 굳어진다
길|집,말,일|천 리 ○도 한 걸음부터/아는 ○도 물어 가라/○이 아니면 가지 마라
사람|짐승,임금,도둑|열 길 물속은 알아도 한 길 ○○ 속은 모른다/목마른 ○○이 우물 판다/○○은 죽어서 이름을 남긴다
고기|나물,김치,국수|물이 깊어야 ○○가 모인다/○○도 먹어 본 사람이 많이 먹는다/○○는 씹어야 맛이요 말은 해야 맛이다
까마귀|비둘기,꾀꼬리,부엉이|○○○ 날자 배 떨어진다/○○○ 고기를 먹었나
토끼|여우,사슴,노루|○○ 둘을 잡으려다 하나도 못 잡는다/호랑이 없는 골에 ○○가 왕 노릇 한다
꿩|학,매,소|○ 대신 닭/○ 먹고 알 먹기/○ 구워 먹은 자리
비|눈,해,잠|○ 온 뒤에 땅이 굳어진다/가랑○에 옷 젖는 줄 모른다
배|코,차,개|○보다 배꼽이 더 크다/사공이 많으면 ○가 산으로 간다
새우|조개,멸치,문어|고래 싸움에 ○○ 등 터진다/○○로 잉어를 낚는다`.split('\n').map(function (l) { var p = l.split('|'); return [p[0], p[1].split(','), p[2].split('/')]; });
var COMMON = []; (function () { for (var g = 1; g < 6; g++) WORDP.forEach(function (w) { for (var i = 0; i + g < w[2].length; i++) COMMON.push([[w[2][i], w[2][i + g]], w[0], w[1]]); }); })();
T('common', '두 속담에 같은 말', '언어', 0, function () {
  var c = nth(COMMON, 'common2'); return one('두 속담에 <b>똑같이</b> 들어가는 말은?', '<div class="bt-two">' + mix(c[0]).map(function (s) { return '<p>' + blank(s, c[1]) + '</p>'; }).join('') + '</div>', c[1], c[2], c[0].map(function (s) { return blank(s, c[1], 1); }).join('<br>'));
});
var HALF = '돌다리도/두들겨 보고 건너라|천 리 길도/한 걸음부터|티끌 모아/태산|백지장도/맞들면 낫다|시작이/반이다|누워서/떡 먹기|꿩 대신/닭|쇠뿔도/단김에 빼라|아니 땐 굴뚝에/연기 날까|가재는/게 편|하룻강아지/범 무서운 줄 모른다|세 살 버릇/여든까지 간다|빈 수레가/요란하다|공든 탑이/무너지랴|원숭이도/나무에서 떨어진다|등잔 밑이/어둡다|우물 안/개구리|소 잃고/외양간 고친다|병 주고/약 준다|땅 짚고/헤엄치기|수박/겉 핥기|도둑이/제 발 저리다|작은 고추가/맵다|고생 끝에/낙이 온다|가는 말이 고와야/오는 말이 곱다|낮말은 새가 듣고/밤말은 쥐가 듣는다|사공이 많으면/배가 산으로 간다|콩 심은 데/콩 난다|비 온 뒤에/땅이 굳어진다|바늘 가는 데/실 간다|까마귀 날자/배 떨어진다|제 눈에/안경|지성이면/감천|시장이/반찬이다|웃는 얼굴에/침 못 뱉는다|개구리 올챙이 적/생각 못 한다|모르는 게/약|믿는 도끼에/발등 찍힌다|하늘의/별 따기|그림의/떡|급할수록/돌아가라|첫술에/배부르랴|독 안에/든 쥐|번갯불에/콩 볶아 먹는다|달면 삼키고/쓰면 뱉는다|선무당이/사람 잡는다|새 발의/피|빛 좋은/개살구|쥐구멍에도/볕 들 날 있다|목마른 사람이/우물 판다|구슬이 서 말이라도/꿰어야 보배|말 한마디에/천 냥 빚도 갚는다'.split('|').map(function (x) { return x.split('/'); });
T('link', '속담 짝 잇기', '언어', 0, function () { var N = LV ? 4 : 3, p = take(HALF, N); return { kind: 'link', q: '왼쪽을 누르고, 이어지는 말을 누르세요', left: p.map(function (x) { return x[0]; }), right: p.map(function (x) { return x[1]; }), perm: mix(range(N)), say: '속담 ' + N + '개를 모두 이었어요' }; });
// 끝말잇기: 게임 낱말 목록(words.js)에서 저절로 만들어요. 목록이 없으면 아래 몇 개만 써요
var CHAINS = null;
function sounds(ch) { var a = split(ch), o = [ch], y = [2, 6, 12, 17, 20, 7].indexOf(a[1]) >= 0; if (a[0] === 5) o.push(join([y ? 11 : 2, a[1], a[2]])); if (a[0] === 2 && y) o.push(join([11, a[1], a[2]])); return o; } // 두음법칙(리→이)으로도 이어질 수 있는 소리
function chains() {
  if (CHAINS) return CHAINS; var ws = [], seen = {}, by = {}, keep = R; R = dice(77);
  String(window.NALMAL || '').split('\n').forEach(function (l) { var w = l.split('=')[0].trim(); if (/^[가-힣]{2,4}$/.test(w) && l.indexOf('=') > 0 && !seen[w]) { seen[w] = 1; ws.push(w); (by[w[0]] = by[w[0]] || []).push(w); } });
  var out = []; ws = mix(ws); ws.forEach(function (b) { var a = ws.filter(function (x) { return x !== b && x.slice(-1) === b[0]; }), c = (by[b.slice(-1)] || []).filter(function (x) { return x !== b; }); if (a.length && c.length) { var c1 = pick(c), a1 = pick(a); if (a1 !== c1) out.push([a1, b, c1]); } });
  CHAINS = out.length > 40 ? { list: out, ws: ws } : { list: [['가방', '방석', '석류'], ['기차', '차표', '표범'], ['나비', '비누', '누룽지'], ['소나무', '무지개', '개나리'], ['사과', '과일', '일기장'], ['강아지', '지우개', '개구리']], ws: ['가지', '돌담', '방울', '기린', '호랑이', '세수', '당근', '토마토', '진달래', '바구니', '고양이', '꽃병'] };
  R = keep; return CHAINS;
}
T('chain', '끝말잇기', '언어', 1, function () {
  var C = chains(), c = nth(C.list, 'chain2'), no = sounds(c[1].slice(-1)), bad = C.ws.filter(function (w) { return no.indexOf(w[0]) < 0 && c.indexOf(w) < 0; }), trap = bad.filter(function (w) { return w[0] === c[1][0]; }), t = trap.length ? [pick(trap)] : [];
  return one('끝말잇기를 이어 보세요', '<div class="bt-chain"><span>' + c[0] + '</span><em>▶</em><span>' + c[1].slice(0, -1) + '<b>' + c[1].slice(-1) + '</b></span><em>▶</em><span class="q">?</span></div>', c[2], t.concat(take(bad.filter(function (w) { return t.indexOf(w) < 0; }), (LV > 1 ? 5 : 3) - t.length)), c[0] + ' → ' + c[1] + ' → ' + c[2]);
});

/* ================= 계산 ================= */
var GOODS = [['🧤', '장갑'], ['🧣', '목도리'], ['👞', '구두'], ['☂️', '우산'], ['👒', '모자'], ['👜', '가방'], ['👖', '바지'], ['👕', '윗옷'], ['🎒', '배낭'], ['⏰', '시계'], ['🍉', '수박'], ['🎂', '케이크']];
function money(b10, b5, b1, c5) {
  var bill = function (t, c, d) { return '<span class="bt-bill" style="background:' + c + ';border-color:' + d + ';color:' + d + '">' + t + '</span>'; }, h = '';
  for (var i = 0; i < b10; i++) h += bill('10,000', '#DDF1DC', '#256B2B'); for (i = 0; i < b5; i++) h += bill('5,000', '#FBE6CC', '#8A4300');
  for (i = 0; i < b1; i++) h += bill('1,000', '#DCEAF8', '#1B4F86'); for (i = 0; i < c5; i++) h += '<span class="bt-coin">500</span>'; return '<div class="bt-money">' + h + '</div>';
}
T('short', '모자란 돈', '계산', 0, function () {
  var a = between(1, 2), b = LV ? rnd(2) : 0, c = LV ? between(1, 4) : rnd(3), k = LV ? pick(LV > 1 ? [1, 2, 3] : [0, 0, 2]) : 0, have = a * 10000 + b * 5000 + c * 1000 + k * 500, need = LV > 1 ? between(5, 18) * 500 : between(2, LV ? 9 : 5) * 1000, g = pick(GOODS);
  return one(josa(g[1], '을', '를') + ' 사려면 얼마가 더 필요할까요?', '<div class="bt-shop">' + emo(g[0], 'md') + '<b>' + won(have + need) + '</b></div><div class="bt-cap">가진 돈</div>' + money(a, b, c, k), won(need), near(need, LV > 1 ? [-1000, -500, 500, 1000, 1500] : [-2000, -1000, 1000, 2000, 3000], LV > 1 ? 500 : 1000).map(won), won(have + need) + ' − ' + won(have) + ' = ' + won(need), { small: 1 });
});
T('addsub', '더하기 빼기', '계산', 0, function () {
  var plus = rnd(2), a, b; if (plus) { a = between(11, [29, 58, 78][LV]); b = between(3, [15, 38, 58][LV]); } else { a = between([15, 31, 45][LV], [35, 80, 99][LV]); b = between(3, Math.min(a - 5, [9, 45, 80][LV])); }
  var v = plus ? a + b : a - b; return { kind: 'pad', q: '숫자를 눌러 답을 쓰세요', fig: big(a + ' ' + (plus ? '+' : '−') + ' ' + b), a: String(v), say: a + (plus ? ' + ' : ' − ') + b + ' = ' + v };
});
T('run', '이어서 계산하기', '계산', 0, function () {
  var v = LV > 1 ? between(12, 28) : between(8, 15), s = v, steps = [], i, d, K = LV ? 3 : 2; for (i = 0; i < K; i++) { d = LV > 1 ? between(4, 14) : between(2, 9); if (s - d > 0 && (i === 1 || rnd(3) === 0)) d = -d; steps.push(d); s += d; }
  return one('차례대로 계산하면 마지막은 얼마일까요?', '<div class="bt-run"><span>' + v + '</span>' + steps.map(function (x, j) { return '<em>' + (x > 0 ? '+' : '−') + Math.abs(x) + '</em><span class="q">' + (j === K - 1 ? '?' : '') + '</span>'; }).join('') + '</div>', String(s), near(s, [-3, -2, -1, 1, 2, 3, 4], 0).map(String), v + steps.map(function (x) { return (x > 0 ? ' + ' : ' − ') + Math.abs(x); }).join('') + ' = ' + s);
});
T('sum', '두 수 모아 만들기', '계산', 0, function () {
  var t = pick([[20, 30], [30, 40, 50, 60], [60, 70, 80, 90, 100]][LV]), a, ns, ok;
  if (mode(2)) { var g1 = between(1, 3) * 5, g2 = between(1, t / 5 - g1 / 5 - 1) * 5, g3 = t - g1 - g2; return one('빈칸을 채워 <b>' + t + '</b>을 만드세요', '<div class="bt-big sm">' + g1 + ' + ' + g2 + ' + <i class="q">?</i> = ' + t + '</div>', String(g3), near(g3, [-10, -5, 5, 10, 15], 5).map(String), g1 + ' + ' + g2 + ' + ' + g3 + ' = ' + t); }
  if (LV > 1) do { // 5로 끊어지지 않는 수로
    a = between(11, t / 2 - 2); ns = [a, t - a]; while (ns.length < 6) ns.push(between(8, t - 8)); ok = 0; for (var i2 = 0; i2 < 6; i2++) for (var j2 = i2 + 1; j2 < 6; j2++) { if (ns[i2] + ns[j2] === t) ok++; if (ns[i2] === ns[j2]) ok = 9; }
  } while (ok !== 1); else do {
    a = pick(t < 30 ? [5] : [5, 10, 15, 20]); ns = [a, t - a]; while (ns.length < 6) { var x = between(1, t / 5 - 1) * 5; if (ns.indexOf(x) < 0) ns.push(x); else ns.push(between(2, t - 3)); }
    ok = 0; for (var i = 0; i < 6; i++) for (var j = i + 1; j < 6; j++) if (ns[i] + ns[j] === t) ok++; for (i = 0; i < 6; i++) if (ns.indexOf(ns[i]) !== i) ok = 9;
  } while (ok !== 1 || a * 2 === t);
  return many('더해서 <b>' + t + '</b>' + '이' + ' 되는 두 수를 고르세요', '', [String(a), String(t - a)], ns.slice(2).map(String), a + ' + ' + (t - a) + ' = ' + t, { cols: 3, lg: 1 });
});
T('change', '거스름돈 받기', '계산', 1, function () {
  var all = [['두부', 2500], ['콩나물', 1500], ['애호박', 2000], ['달걀', 6500], ['고등어', 5500], ['시금치', 3000], ['사과', 4000], ['오이', 1500], ['당근', 2500], ['갈치', 7500], ['참기름', 6000], ['미역', 3500], ['국수', 2000], ['김', 4500], ['감자', 3500]], s = take(LV ? all : all.filter(function (x) { return x[1] % 1000 === 0; }), LV > 1 ? 3 : 2), t = s.reduce(function (a, x) { return a + x[1]; }, 0), g = t < 5000 ? 5000 : t < 10000 ? 10000 : 20000, c = g - t;
  return one('거스름돈은 얼마일까요?', '<div class="bt-bill2">' + s.map(function (x) { return '<div><span>' + x[0] + '</span><span>' + won(x[1]) + '</span></div>'; }).join('') + '<div class="t"><span>낸 돈</span><span>' + won(g) + '</span></div></div>', won(c), near(c, [500, -500, 1000, -1000, 1500, 2000], 500).map(won), won(g) + ' − ' + won(t) + ' = ' + won(c));
});

/* ================= 사고력 ================= */
// 그림 무리: 이름 | 맞는 것 | 아닌 것
var GROUP = `하늘을 나는 것|🦅독수리 🐝벌 ✈️비행기 🦋나비 🚁헬리콥터|🐢거북이 🐘코끼리 🚂기차 🐖돼지 🚲자전거
물에 사는 것|🐟물고기 🐙문어 🦐새우 🐳고래 🦑오징어|🐇토끼 🐓닭 🐄소 🦁사자 🐝벌
바퀴가 있는 것|🚲자전거 🚗자동차 🚌버스 🚂기차 🛴킥보드|⛵돛단배 🐎말 🚪문 🎈풍선 ✂️가위
과일|🍎사과 🍇포도 🍑복숭아 🍐배 🍌바나나|🥕당근 🌽옥수수 🍄버섯 🍞식빵 🥔감자
풀을 먹는 동물|🐄젖소 🐇토끼 🐎말 🐑양 🦒기린|🦁사자 🐺늑대 🐊악어 🦅독수리 🐅호랑이
다리가 넷인 동물|🐕개 🐈고양이 🐄소 🐎말 🐘코끼리|🐓닭 🐟물고기 🐍뱀 🦅독수리 🐝벌
추운 날 쓰는 것|🧤장갑 🧣목도리 🧥외투 🧦양말|🍦얼음과자 👒밀짚모자 🕶️색안경 🏊수영
악기|🥁북 🎸기타 🎺나팔 🎹피아노 🎻바이올린|📖책 🔨망치 📞전화기 👞구두 🔑열쇠
부엌에서 쓰는 것|🥄숟가락 🍳프라이팬 🍽️접시 🥢젓가락|👞구두 🛏️침대 ✏️연필 🎈풍선
새|🦅독수리 🦆오리 🐧펭귄 🦉부엉이 🐓닭|🐝벌 🦋나비 🐇토끼 🐟물고기 🐌달팽이
채소|🥕당근 🥒오이 🍆가지 🥔감자 🌶️고추|🍎사과 🍇포도 🍌바나나 🍞식빵 🥚달걀
벌레|🐝벌 🐜개미 🦋나비 🐞무당벌레 🦗메뚜기|🐢거북이 🐸개구리 🐟물고기 🐇토끼 🦆오리
몸에 입거나 신는 것|👖바지 👗원피스 🧦양말 👞구두 🧥외투|🍎사과 🔑열쇠 🥄숟가락 📖책 ⏰시계
불빛을 내는 것|💡전구 🔦손전등 🕯️촛불 🏮등불|🔑열쇠 ✂️가위 🥄숟가락 📖책
사람을 태우는 것|🚌버스 🚕택시 🚂기차 ⛵돛단배 🚲자전거|🚪문 🛏️침대 ⏰시계 🎁선물 ⚽축구공
글을 읽거나 쓸 때 쓰는 것|📖책 ✏️연필 👓안경 📒공책|🥄숟가락 🔨망치 🥁북 👞구두
맛이 단 것|🍬사탕 🍰케이크 🍫초콜릿 🍯꿀 🍩도넛|🌶️고추 🧂소금 🥔감자 🥒오이
날개가 있는 것|🦅독수리 🐝벌 🦋나비 ✈️비행기 🐓닭|🐘코끼리 🚗자동차 🐟물고기 🐢거북이 🚲자전거
농장에서 기르는 동물|🐄젖소 🐖돼지 🐓닭 🐑양 🐐염소|🦁사자 🐘코끼리 🐳고래 🐧펭귄 🦒기린
운동할 때 쓰는 것|⚽축구공 🏀농구공 🎾테니스공 🏓탁구채 🏸배드민턴채|🥄숟가락 📖책 🛏️침대 🎹피아노 ☂️우산
꽃|🌻해바라기 🌹장미 🌷튤립 🌸벚꽃|🍄버섯 🥕당근 🌽옥수수 🌵선인장
빨간색인 것|🍎사과 🍓딸기 🍅토마토 🚒소방차 🌶️고추|🍌바나나 🥒오이 🥕당근 🐘코끼리 🍇포도
노란색인 것|🍌바나나 🍋레몬 🐥병아리 🌽옥수수|🍎사과 🍇포도 🐸개구리 🍆가지 🐘코끼리
시간이나 날짜를 알려 주는 것|⏰시계 ⌚손목시계 📅달력 ⌛모래시계|🔑열쇠 🥄숟가락 🧤장갑 ⚽축구공
바다에서 볼 수 있는 것|🐳고래 🦀게 🐚조개 ⛵돛단배 🐙문어|🐄소 🌻해바라기 🚂기차 🌽옥수수 🐓닭
종이로 만든 것|📖책 ✉️편지 📅달력 📒공책|🥄숟가락 🔑열쇠 🔨망치 🥛우유`.split('\n').map(function (l) { var f = function (t) { return t.split(' ').map(function (x) { var m = x.match(/^([^가-힣]+)([가-힣]+)$/); return [m[1], m[2]]; }); }, p = l.split('|'); return [p[0], f(p[1]), f(p[2])]; });
T('group', '같은 무리 고르기', '사고력', 0, function () {
  var g = nth(GROUP, 'group2'), r = take(g[1], 3), w = take(g[2], 3), f = function (x) { return lab(x[0], x[1]); };
  return many('<b>' + g[0] + '</b>' + (hasEnd(g[0]) ? '을' : '를') + ' 3개 고르세요', '', r.map(f), w.map(f), r.map(function (x) { return x[1]; }).join(', '), { cols: 3 });
});
// 낱말 무리: 이름 | 갈래(같은 갈래끼리는 섞지 않아요) | 낱말들
var SORT = `채소|먹|배추 시금치 오이 상추 가지 미나리 부추 열무
악기|악|장구 피리 꽹과리 가야금 북 징 거문고 단소
꽃|꽃|장미 국화 채송화 봉선화 튤립 목련 백합 코스모스
가구|집|책상 옷장 의자 침대 서랍장 식탁 책장 소파
명절 음식|먹|송편 떡국 식혜 동그랑땡 강정 약과 산적 한과
날씨|날|소나기 안개 함박눈 천둥 태풍 우박 황사 장마
탈것|탈|버스 지하철 택시 오토바이 기차 비행기 자전거 트럭
곡식|먹|보리 수수 팥 메밀 쌀 조 귀리 밀
생선|먹|고등어 갈치 명태 조기 꽁치 삼치 가자미 도미
옷|옷|저고리 치마 바지 조끼 외투 셔츠 두루마기 내복
우리 몸|몸|무릎 어깨 팔꿈치 이마 발등 손목 허리 뒤꿈치
부엌 도구|집|냄비 국자 주걱 도마 밥솥 프라이팬 뒤집개 주전자
과일|먹|사과 포도 복숭아 참외 자두 살구 감 귤
국과 찌개|먹|미역국 된장찌개 북엇국 육개장 동태찌개 콩나물국 김칫국 뭇국
김치|먹|깍두기 총각김치 동치미 갓김치 열무김치 백김치 파김치 나박김치
떡|먹|인절미 절편 시루떡 가래떡 백설기 경단 찹쌀떡 송편
집에서 기르는 동물|동|소 돼지 닭 염소 오리 양 거위 강아지
산에 사는 동물|동|호랑이 여우 늑대 멧돼지 사슴 곰 너구리 노루
새|동|참새 제비 까치 비둘기 갈매기 독수리 부엉이 기러기
벌레|동|개미 잠자리 매미 메뚜기 나비 귀뚜라미 무당벌레 꿀벌
농사 도구|농|호미 낫 괭이 삽 쟁기 갈퀴 쇠스랑 지게
학용품|학|연필 공책 지우개 색종이 볼펜 필통 크레파스 물감
직업|직|의사 경찰관 소방관 이발사 목수 농부 간호사 어부
가족과 친척|가|할머니 삼촌 고모 이모 손자 며느리 사위 외삼촌
운동 경기|놀|축구 배구 씨름 탁구 수영 농구 태권도 유도
민속놀이|놀|윷놀이 널뛰기 연날리기 제기차기 팽이치기 그네뛰기 강강술래 투호
색깔|색|빨강 노랑 하양 검정 보라 분홍 초록 파랑
나라|곳|미국 중국 일본 영국 프랑스 독일 인도 캐나다
우리나라 도시|곳|부산 대구 광주 대전 울산 인천 전주 강릉
산 이름|곳|설악산 한라산 지리산 북한산 내장산 속리산 계룡산 오대산
요일|요|월요일 화요일 수요일 목요일 금요일 토요일 일요일
신발|옷|구두 고무신 운동화 슬리퍼 장화 짚신 나막신 털신
전기로 쓰는 물건|집|냉장고 세탁기 텔레비전 선풍기 청소기 다리미 에어컨 전기장판
양념|먹|간장 고추장 된장 참기름 소금 식초 설탕 후추
마실 것|먹|보리차 수정과 우유 커피 녹차 콩국 유자차 매실차`.split('\n').map(function (l) { var p = l.split('|'); return [p[0], p[1], p[2].split(' ')]; });
T('sort', '종류별 낱말', '사고력', 0, function () {
  var s = nth(SORT, 'sort2'), r = take(s[2], 4), w = [], tags = {}; tags[s[1]] = 1;
  mix(SORT).forEach(function (x) { if (tags[x[1]] || w.length >= 5) return; tags[x[1]] = 1; w = w.concat(take(x[2], w.length ? 1 : 2)); }); if (!LV) w = w.slice(0, 2);
  return many('<b>' + s[0] + '</b>' + (hasEnd(s[0]) ? '을' : '를') + ' 4개 고르세요', '', r, w, r.join(', '), { cols: 3 });
});
function shape(k, c, x, y, r) {
  var p = ' fill="' + c + '" stroke="#3b2f25" stroke-width="2.5" stroke-linejoin="round"', pt = function (n, a0, rr) { return range(n).map(function (i) { var a = a0 + i * 2 * Math.PI / n, q = typeof rr === 'function' ? rr(i) : rr; return (x + q * Math.cos(a)).toFixed(1) + ',' + (y + q * Math.sin(a)).toFixed(1); }).join(' '); };
  if (k === 'o') return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"' + p + '/>';
  if (k === 's') return '<rect x="' + (x - r * .88) + '" y="' + (y - r * .88) + '" width="' + r * 1.76 + '" height="' + r * 1.76 + '"' + p + '/>';
  if (k === 't') return '<polygon points="' + pt(3, -Math.PI / 2, r * 1.15) + '"' + p + '/>';
  if (k === 'd') return '<polygon points="' + pt(4, -Math.PI / 2, r * 1.1) + '"' + p + '/>';
  return '<polygon points="' + pt(10, -Math.PI / 2, function (i) { return i % 2 ? r * .48 : r * 1.15; }) + '"' + p + '/>';
}
T('rule', '규칙 찾기', '사고력', 0, function () {
  var md = mode(4);
  if (md === 3) { // 칸 안의 점들이 한 바퀴씩 도는 규칙
    var pts = pick([[[0, 0], [1, 0]], [[0, 0], [0, 1], [1, 1]], [[1, 0], [2, 0]], [[0, 0], [1, 0], [2, 1]]]), pc = take(COL, 3), rot = function (a) { return a.map(function (c) { return [2 - c[1], c[0]]; }); };
    var bd = function (a, cs) { var h = '<rect x="2" y="2" width="66" height="66" fill="#fff" stroke="#3b2f25" stroke-width="2.5"/><path d="M24 2V68M46 2V68M2 24H68M2 46H68" stroke="#A99B86" stroke-width="1.5"/>'; a.forEach(function (c, i) { h += '<circle cx="' + (13 + c[0] * 22) + '" cy="' + (13 + c[1] * 22) + '" r="8.5" fill="' + cs[i][1] + '" stroke="#3b2f25" stroke-width="2"/>'; }); return svg(70, 70, h); };
    var g1 = rot(pts), g2 = rot(g1), g3 = rot(g2), sw = [pc[1], pc[0], pc[2]];
    return one('점들이 돌고 있어요. <span class="bt-nw"><b>?</b>에</span> 올 그림은?', '<div class="bt-seq four">' + [pts, g1, g2].map(function (g) { return '<span>' + bd(g, pc) + '</span>'; }).join('') + '<span class="q">?</span></div>', bd(g3, pc), [bd(g3, sw), bd(g1, pc), bd(pts, sw)], '점들이 시계 방향으로 한 번씩 돌아요', { pic: 1 });
  }
  if (md === 0) {
    var ks = take(['o', 's', 't', 'd', 'x'], 3), cs = take(COL, 3), pat = pick([[[0, 1, 2]], [[0, 1, 2], [0, 0, 1], [0, 1, 1], [0, 1, 2, 1]], [[0, 1, 2, 1], [0, 0, 1, 2], [0, 1, 1, 2]]][LV]), n = 8, draw = function (i) { return svg(60, 60, shape(ks[i], cs[i][1], 30, 31, 22)); }, h = '', i;
    for (i = 0; i < n - 1; i++) h += '<span>' + draw(pat[i % pat.length]) + '</span>'; h += '<span class="q">?</span>';
    var a = pat[(n - 1) % pat.length], alt = svg(60, 60, shape(ks[a], cs[(a + 1) % 3][1], 30, 31, 22));
    return one('규칙을 보고 <span class="bt-nw"><b>?</b>에</span> 올 것을 고르세요', '<div class="bt-seq">' + h + '</div>', draw(a), range(3).filter(function (x) { return x !== a; }).map(draw).concat(alt), '모양이 차례대로 되풀이돼요', { pic: 1 });
  }
  if (md === 1) {
    var st = pick([45, 90, -90]), s0 = rnd(8) * 45, ar = function (d) { return '<span class="bt-ar" style="transform:rotate(' + d + 'deg)">' + svg(60, 60, '<path d="M30 6 L52 32 H38 V54 H22 V32 H8Z" fill="#1971C2" stroke="#3b2f25" stroke-width="2.5" stroke-linejoin="round"/>') + '</span>'; };
    return one('화살표가 돌고 있어요. 다음은 어느 쪽일까요?', '<div class="bt-seq four">' + [0, 1, 2].map(function (i) { return '<span>' + ar(s0 + st * i) + '</span>'; }).join('') + '<span class="q">?</span></div>', ar(s0 + st * 3), [1, 2, 3].map(function (i) { return ar(s0 + st * 3 + i * 90 + (st % 90 ? 0 : 0)); }), '같은 쪽으로 똑같이 돌아요', { pic: 1 });
  }
  var b = between(1, LV > 1 ? 20 : 9), d = pick([[2, 5, 10], [2, 3, 5, 10], [4, 6, 7, 8, 9]][LV]), q = range(4).map(function (i) { return b + d * i; }), v = b + d * 4;
  return one('규칙을 보고 <span class="bt-nw"><b>?</b>에</span> 올 수를 고르세요', '<div class="bt-run">' + q.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '<span class="q">?</span></div>', String(v), near(v, [-2, -1, 1, 2, 4], 1).map(String), d + '씩 커지는 규칙이에요');
});
// 순서 맞추기: 물음 | 차례대로 넷
var STEPS = `라면을 끓이는 순서대로|물을 끓인다,면과 수프를 넣는다,그릇에 담는다,맛있게 먹는다
편지를 보내는 순서대로|편지를 쓴다,봉투에 넣는다,우표를 붙인다,우체통에 넣는다
빨래하는 순서대로|빨랫감을 모은다,세탁기를 돌린다,빨래를 넌다,마른 옷을 갠다
버스를 타는 순서대로|정류장에 간다,버스에 오른다,벨을 누른다,버스에서 내린다
밥을 짓는 순서대로|쌀을 씻는다,밥솥에 안친다,뜸을 들인다,주걱으로 푼다
세수하는 순서대로|수도를 튼다,얼굴에 비누칠을 한다,물로 헹군다,수건으로 닦는다
병원에 가는 순서대로|접수를 한다,차례를 기다린다,진료를 받는다,약국에서 약을 탄다
식물이 자라는 순서대로|씨앗을 심는다,싹이 튼다,꽃이 핀다,열매가 열린다
나이가 드는 순서대로|아기,어린이,청년,할아버지
하루를 보내는 순서대로|아침에 일어난다,점심을 먹는다,저녁을 먹는다,잠자리에 든다
달걀을 삶는 순서대로|물에 달걀을 넣는다,불을 켜고 삶는다,찬물에 식힌다,껍데기를 깐다
설날부터 한 해 순서대로|설날,단오,추석,동지
은행에서 하는 순서대로|번호표를 뽑는다,차례를 기다린다,창구에서 볼일을 본다,인사하고 나온다
이를 닦는 순서대로|칫솔에 치약을 짠다,이를 닦는다,물로 입을 헹군다,칫솔을 씻어 둔다
편지를 받은 순서대로|우체통에서 꺼낸다,봉투를 뜯는다,편지를 읽는다,답장을 쓴다
벼가 쌀이 되는 순서대로|모를 심는다,벼가 익는다,벼를 벤다,방아를 찧는다
김장하는 순서대로|배추를 절인다,배추를 씻는다,양념을 넣는다,김치통에 담는다
옷을 다리는 순서대로|다리미를 켠다,뜨거워지길 기다린다,옷을 다린다,옷걸이에 건다
기차를 타는 순서대로|표를 산다,승강장으로 간다,기차에 오른다,자리에 앉는다
전화하는 순서대로|수화기를 든다,번호를 누른다,이야기를 나눈다,수화기를 내려놓는다
고추 농사 순서대로|모종을 심는다,꽃이 핀다,풋고추가 열린다,빨갛게 익어 딴다
눈사람을 만드는 순서대로|눈이 내린다,눈을 굴린다,눈덩이를 쌓는다,눈 코 입을 붙인다
나비가 자라는 순서대로|알,애벌레,번데기,나비
닭이 자라는 순서대로|달걀을 품는다,알을 깨고 나온다,병아리가 자란다,어미 닭이 된다
개구리가 자라는 순서대로|알,올챙이,뒷다리가 난 올챙이,개구리
장을 보는 순서대로|살 것을 적는다,시장에 간다,물건을 산다,집에 와서 정리한다
목욕하는 순서대로|옷을 벗는다,몸을 씻는다,수건으로 닦는다,새 옷을 입는다
집을 나서는 순서대로|양말을 신는다,신발을 신는다,신발 끈을 묶는다,밖으로 나간다
영화를 보는 순서대로|표를 산다,자리에 앉는다,영화를 본다,극장을 나온다
비행기를 타는 순서대로|짐을 부친다,비행기에 탄다,하늘로 떠오른다,땅에 내린다
선물하는 순서대로|선물을 고른다,포장을 한다,친구에게 준다,친구가 풀어 본다
설거지하는 순서대로|그릇을 물에 담근다,수세미로 닦는다,물로 헹군다,그릇을 말린다
꽃을 심는 순서대로|화분에 흙을 담는다,꽃을 심는다,물을 준다,꽃이 활짝 핀다
봄부터 계절 순서대로|봄,여름,가을,겨울
하루가 가는 순서대로|새벽,아침,점심,저녁
월요일부터 순서대로|월요일,수요일,금요일,일요일
몸집이 작은 것부터|개미,고양이,소,코끼리
가벼운 것부터|깃털,사과,수박,냉장고
느린 것부터|달팽이,사람,자동차,비행기
짧은 시간부터|일 분,한 시간,하루,일 년
적은 돈부터|백 원,오백 원,천 원,만 원
학교에 다니는 순서대로|초등학교,중학교,고등학교,대학교
낮은 것부터|민들레,장독,이층집,한라산
봄부터 절기 순서대로|입춘,입하,입추,입동
한 해에 오는 순서대로|삼일절,어린이날,광복절,성탄절
오래된 나라부터|고조선,신라,고려,조선
송편을 빚는 순서대로|반죽을 한다,소를 넣는다,모양을 빚는다,솔잎을 깔고 찐다
곶감을 만드는 순서대로|감을 딴다,껍질을 깎는다,실에 매단다,꾸덕꾸덕 말린다
메주를 만드는 순서대로|콩을 삶는다,콩을 찧는다,네모나게 빚는다,짚으로 묶어 단다
미역국을 끓이는 순서대로|미역을 불린다,고기와 볶는다,물을 붓고 끓인다,그릇에 담는다
택시를 타는 순서대로|손을 들어 세운다,택시에 탄다,갈 곳을 말한다,돈을 내고 내린다
머리를 감는 순서대로|머리를 적신다,거품을 낸다,물로 헹군다,수건으로 말린다
이른 달부터|이월,오월,팔월,십이월
작은 수부터|일곱,열둘,스물,쉰
나이가 많은 순서대로|증조할머니,할머니,어머니,딸`.split('\n').map(function (l) { var p = l.split('|'); return [p[0] + ' 누르세요', p[1].split(',')]; });
T('steps', '일의 순서 맞추기', '사고력', 1, function () { var s = nth(STEPS, 'steps2'), o = mix(range(4)); if (!LV) { var dr = 1 + rnd(3), s1 = s[1].filter(function (x, i) { return i !== dr; }); s = [s[0], s1]; o = mix(range(3)); } return { kind: 'order', q: s[0], opts: o.map(function (i) { return s[1][i]; }), order: range(o.length).map(function (i) { return o.indexOf(i); }), num: 1, cols: 1, say: s[1].join(' → ') }; });

/* ================= 시지각 ================= */
// 옆을 보는 동물만 문제로 써요 (앞을 보는 그림은 뒤집어도 똑같아서 답이 둘이 돼요)
var SHADOW = [[['🐟', '🐠', '🐡', '🦈', '🐬'], []], [['🐄', '🐎', '🐖', '🐑', '🐐'], []], [['🐘', '🐪', '🦒', '🐎', '🐄'], []], [['🦆', '🐓'], ['🦉', '🐧', '🦃']], [['🐢', '🐊', '🐌'], ['🦎', '🐍', '🦂']], [['🐇', '🐕', '🐈', '🐿️'], []], [['🐎', '🐂', '🐪', '🐫'], []], [['🐋', '🐳', '🐬', '🦈'], []]];
T('shadow', '그림자 찾기', '시지각', 0, function () {
  var g = nth(SHADOW, 'shadow2'), a = pick(g[0]), s = mix(g[0].concat(g[1]).filter(function (x) { return x !== a; })), sh = function (e, f) { return '<span class="bt-e xl bt-sh' + (f ? ' flip' : '') + '">' + e + '</span>'; };
  return one('방향까지 <b>똑같은</b> 그림자를 고르세요', emo(a, 'xl'), sh(a), [sh(a, 1), sh(s[0]), sh(s[1])], '모양과 방향이 똑같아요', { pic: 1 });
});
T('rope', '가장 긴 끈', '시지각', 0, function () {
  var k = mix([[1, 2, 3, 6], [2, 3, 4, 6], [3, 4, 5, 6]][LV]), hs = mix([64, 67, 62, 66]), best = 0, len = [], cs = ['#C05621', '#2B6CB0', '#2F855A', '#97266D'];
  var o = k.map(function (n, i) { var h = hs[i], w = 104 / n, y0 = 40 - h / 2 + 4, y1 = 40 + h / 2 - 4, d = 'M10 ' + y1, j, x = 10; len[i] = 0;
    for (j = 0; j < n; j++) { d += ' V' + (j % 2 ? y1 : y0) + ' H' + (x + w).toFixed(1); x += w; len[i] += y1 - y0 + w; } if (len[i] > len[best]) best = i;
    return svg(124, 80, '<path d="' + d + '" fill="none" stroke="' + cs[i] + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>', 'rope'); });
  return { kind: 'one', q: '끈을 쫙 폈을 때 <b>가장 긴</b> 끈은?', fig: '', opts: o, a: [best], pic: 1, say: '많이 꺾인 끈일수록 길어요' };
});
T('area', '가장 넓은 조각보', '시지각', 0, function () {
  var ns = mix([[3, 5, 7, 12], [5, 7, 9, 12], [8, 9, 10, 12]][LV]), best = ns.indexOf(12), o = ns.map(function (n, idx) {
    var cells = [[1, 1]], key = { '1,1': 1 }; while (cells.length < n) { var c = pick(cells), d = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]), x = c[0] + d[0], y = c[1] + d[1]; if (x < 0 || y < 0 || x > 4 || y > 3 || key[x + ',' + y]) continue; key[x + ',' + y] = 1; cells.push([x, y]); }
    var ext = function (k, full) { var v = cells.map(function (c) { return c[k]; }); return (full - (Math.max.apply(null, v) + Math.min.apply(null, v) + 1)) * 11 + 2; }, ox = ext(0, 5), oy = ext(1, 4);
    return svg(114, 92, cells.map(function (c) { return '<rect x="' + (ox + c[0] * 22) + '" y="' + (oy + c[1] * 22) + '" width="22" height="22" fill="' + ['#74C0FC', '#FFB3C6', '#B2F2BB', '#FFE066'][idx] + '" stroke="#3b2f25" stroke-width="2"/>'; }).join(''));
  });
  return { kind: 'one', q: '크기가 같은 천을 이었어요. <b>가장 넓은</b> 것은?', fig: '', opts: o, a: [best], pic: 1, say: '천 12조각으로 가장 넓어요' };
});
T('path', '가장 긴 길', '시지각', 0, function () {
  var cs = take(COL.filter(function (c) { return c[0] !== '노랑'; }), 3), S = 26, len = mix(pick([[[3, 5, 8], [4, 6, 9]], [[4, 6, 8], [5, 7, 9], [4, 6, 9]], [[6, 7, 8], [7, 8, 9]]][LV])), g = '', i, j;
  for (i = 0; i <= 8; i++) g += '<line x1="' + (6 + i * S) + '" y1="6" x2="' + (6 + i * S) + '" y2="' + (6 + 6 * S) + '" stroke="#C9B896" stroke-width="1.5"/>'; for (j = 0; j <= 6; j++) g += '<line x1="6" y1="' + (6 + j * S) + '" x2="' + (6 + 8 * S) + '" y2="' + (6 + j * S) + '" stroke="#C9B896" stroke-width="1.5"/>';
  len.forEach(function (n, r) { // 길마다 두 줄을 써요: 옆으로 가다가 한 칸 꺾어서 더 가요
    var y = r * 2.5, y0 = Math.floor(y), y1 = y0 + 1, tot = n - 1, a = between(1, Math.min(tot - 1, 6)), b = tot - a, x0, dir = 1;
    if (a + b > 8) { b = Math.min(b, 8); a = tot - b; } x0 = rnd(8 - (a + b) + 1);
    g += '<path d="M' + (6 + x0 * S) + ' ' + (6 + y0 * S) + ' h' + a * S + ' v' + S + ' h' + dir * b * S + '" fill="none" stroke="' + cs[r][1] + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>';
  });
  var m = len.indexOf(Math.max.apply(null, len)); return { kind: 'one', q: '칸을 세어 <b>가장 긴</b> 길을 고르세요', fig: svg(220, 168, g, 'wide'), opts: cs.map(function (c) { return '<i class="bt-dot" style="background:' + c[1] + '"></i>' + c[0]; }), a: [m], cols: 3, say: ({ '빨강': '빨간', '파랑': '파란' }[cs[m][0]] || cs[m][0] + '색') + ' 길이 ' + len[m] + '칸으로 가장 길어요' };
});

/* ================= 공간지각 ================= */
T('behind', '맨 아래 그림', '공간지각', 0, function () {
  var ks = mix(['o', 's', 't', 'x']), cs = take(COL, 4), up = rnd(2), rev = rnd(2), pos = [[62, 62], [104, 88], [146, 62], [188, 90]]; if (rev) pos.reverse();
  var body = ks.map(function (k, i) { return shape(k, cs[i][1], pos[i][0], pos[i][1], 40); }).join(''), a = up ? 3 : 0;
  var o = ks.map(function (k, i) { return svg(60, 60, shape(k, cs[i][1], 30, 31, 22)); }), pm = mix(range(4));
  return { kind: 'one', q: '<b>맨 ' + (up ? '위' : '아래') + '</b>에 있는 그림은 어느 것일까요?', fig: svg(250, 146, body, 'wide'), opts: pm.map(function (i) { return o[i]; }), a: [pm.indexOf(a)], pic: 1, say: '맨 ' + (up ? '위' : '아래') + '에 있는 그림을 잘 찾으셨어요' };
});
T('stick', '쌓인 막대 순서', '공간지각', 0, function () {
  var cs = take(COL, 4), n = pick([2, 3]), left = rnd(2), g = ''; // cs[0]이 맨 아래
  range(4).forEach(function (i) { var s = left ? i : 3 - i, x = 40 + s * 46, t = s % 2 ? 1 : -1; g += '<g transform="rotate(' + t * 24 + ' ' + (x + 16) + ' 80)"><rect x="' + (x + 5) + '" y="4" width="22" height="152" rx="6" fill="' + cs[i][1] + '" stroke="#3b2f25" stroke-width="2.5"/></g>'; });
  var a = 4 - n, o = mix(cs); return { kind: 'one', q: '<b>위에서 ' + (n === 2 ? '두' : '세') + ' 번째</b> 막대는 무슨 색일까요?', fig: svg(250, 160, g, 'wide'), opts: o.map(function (c) { return '<i class="bt-dot" style="background:' + c[1] + '"></i>' + c[0]; }), a: [o.indexOf(cs[a])], say: '위에서 ' + (n === 2 ? '두' : '세') + ' 번째는 ' + cs[a][0] + ' 막대예요' };
});
T('maze', '길 찾기', '공간지각', 1, function () {
  var N = 5 + LV, w = range(N * N).map(function () { return [1, 1, 1, 1]; }), seen = {}, D = [[0, -1], [1, 0], [0, 1], [-1, 0]], st = [[0, 0]]; seen['0,0'] = 1; // 벽: 위, 오른쪽, 아래, 왼쪽
  while (st.length) { var c = st[st.length - 1], ds = mix([0, 1, 2, 3]).filter(function (d) { var x = c[0] + D[d][0], y = c[1] + D[d][1]; return x >= 0 && y >= 0 && x < N && y < N && !seen[x + ',' + y]; });
    if (!ds.length) { st.pop(); continue; } var d = ds[0], x = c[0] + D[d][0], y = c[1] + D[d][1]; w[c[1] * N + c[0]][d] = 0; w[y * N + x][(d + 2) % 4] = 0; seen[x + ',' + y] = 1; st.push([x, y]); }
  return { kind: 'maze', q: '화살표를 눌러 집까지 데려다주세요', N: N, w: w, say: '집에 잘 도착했어요' };
});

/* ================= 집중력 ================= */
T('ox', '색깔과 글자 O X', '집중력', 0, function () {
  var cs = mix([[1, 1, 0, 0], [1, 1, 1, 0, 0, 0], [1, 1, 1, 1, 0, 0, 0, 0]][LV]).map(function (ok) { var a = pick(INK), b = ok ? a : pick(INK.filter(function (x) { return x !== a; })); return { h: '<span style="color:' + b[1] + '">' + a[0] + '</span>', a: !!ok }; });
  return { kind: 'ox', q: '글자의 뜻과 글자 색이 <b>같으면 O</b>, 다르면 X', cards: cs, say: cs.length + '장을 모두 살펴봤어요' };
});
var LOOK = '바람 나무 구름 고향 시장 사랑 친구 마음 노래 하늘 바다 가을 호박 자두 버선 수저 마당 구두 보리 거울 저녁 소금 기차 그네 단추 매미 부채 장독 두부 안개 이슬 사진 달력 감자 우산 솜사탕'.split(' ').filter(function (w) { return w.length === 2; });
T('same', '같은 글자 찾기', '집중력', 0, function () {
  var w = nth(LOOK, 'look'), v = lookalikes(w, 3), M = [12, 16, 20][LV], n = [between(3, 4), between(4, 6), between(5, 7)][LV], o = [];
  for (var i = 0; i < M; i++) o.push(i < n ? w : v[rnd(3)]); o = mix(o);
  return { kind: 'many', q: '<b class="bt-b">' + w + '</b>' + (hasEnd(w) ? '을' : '를') + ' 모두 찾으세요', fig: '', opts: o, a: range(M).filter(function (i) { return o[i] === w; }), cols: 4, tight: 1, say: w + ' ' + n + '개를 모두 찾았어요' };
});
T('count', '몇 개일까', '집중력', 0, function () {
  var e = take([['🍎', '사과'], ['🍇', '포도'], ['🍓', '딸기'], ['🍌', '바나나'], ['🍊', '귤'], ['🍐', '배'], ['🥕', '당근'], ['🌽', '옥수수'], ['🌹', '장미'], ['🐟', '물고기'], ['🦋', '나비'], ['⭐', '별'], ['🎈', '풍선'], ['🔔', '종']], 3), n = [between(3, 5), between(5, 8), between(7, 10)][LV], m = LV > 1 ? between(6, 8) : between(4, 6), o = []; for (var i = 0; i < [15, 20, 25][LV]; i++) o.push(i < n ? e[0][0] : i < n + m ? e[1][0] : e[2][0]);
  return one(josa(e[0][1], '은', '는') + ' 모두 몇 개일까요?', '<div class="bt-count">' + mix(o).map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>', n + '개', near(n, [-2, -1, 1, 2], 1).map(function (v) { return v + '개'; }), josa(e[0][1], '은', '는') + ' ' + n + '개예요', { small: 1, e: e[0][0] });
});
T('odd', '다른 하나 찾기', '집중력', 1, function () {
  var e = pick(['🐇', '🐎', '🐘', '🐖', '🦆', '🐟', '🐄', '🐓', '🐌', '🐊', '🐑', '🐪']), M = [12, 16, 20][LV], k = rnd(M); return { kind: 'one', q: '<b>혼자 다른 쪽</b>을 보는 그림을 찾으세요', fig: '', opts: range(M).map(function (i) { return '<span class="bt-e' + (i === k ? ' flip' : '') + '">' + e + '</span>'; }), a: [k], cols: 4, tight: 1, say: '혼자 반대쪽을 보고 있었어요' };
});
T('trail', '차례대로 누르기', '집중력', 1, function () {
  var ab = LV ? mode(2) : 0, mx = [9, 12, 15][LV], s = ab ? ['1', '가', '2', '나', '3', '다', '4', '라', '5', '마', '6', '바'].slice(0, LV > 1 ? 12 : 10) : range(mx).map(function (i) { return String(i + 1); }), o = mix(range(s.length));
  return { kind: 'order', q: ab ? '숫자와 글자를 번갈아 누르세요<br><b>1 → 가 → 2 → 나 …</b>' : '<b>1부터 ' + mx + '까지</b> 차례대로 누르세요', opts: o.map(function (i) { return s[i]; }), order: range(s.length).map(function (i) { return o.indexOf(i); }), cols: ab ? 2 : 3, cls: 'trail', lg: 1, say: '끝까지 차례대로 눌렀어요' };
});

/* ================= 기억력 ================= */
T('pair', '그림 짝 맞추기', '기억력', 1, function () { var e = take(['🍎', '🌻', '🐟', '🚗', '☂️', '🔔', '🐓', '🍇', '👒', '🎁', '⚽', '🔑', '✂️', '🦋', '🌽', '🚲', '🥁', '🐘', '🍌', '🎈', '⏰', '🐢', '🌈', '🚂', '👓', '🍉', '⛄', '🌹'], LV ? 6 : 4); return { kind: 'pair', two: !LV, q: '같은 그림 두 장을 찾으세요', cards: mix(e.concat(e)), say: '짝을 모두 찾았어요' }; });
T('light', '불빛 기억하기', '기억력', 1, function () { var s = [], i; for (i = 0; i < 3 + LV; i++) { var n = rnd(4); while (i && n === s[i - 1]) n = rnd(4); s.push(n); } return { kind: 'light', q: '불빛이 켜진 순서대로 누르세요', seq: s, say: '순서를 그대로 기억하셨어요' }; });
// 이야기는 아래 틀에 이름과 물건을 바꿔 끼워 만들어요. {이름표} 자리에 하나씩 들어가요
var SLOT = { 이름: '영순 순자 옥자 경희 미자 정숙 복순 영자 말순 춘자 명자 금순 상철 영호 종수 만수 덕수 길동 병호 철수'.split(' '), 요일: '월요일 화요일 수요일 목요일 금요일 토요일'.split(' '), 시각: '여섯 시,일곱 시,여덟 시,아홉 시,열 시,열한 시'.split(','),
  새벽: '다섯 시,여섯 시,일곱 시,여덟 시,아홉 시'.split(','),
  반찬: '고등어 시금치 두부 콩나물 갈치 애호박 오징어 도라지'.split(' '), 탈것: '버스 택시 지하철 자전거 기차'.split(' '), 가족: '손녀 손자 아들 딸 며느리 사위 조카 여동생'.split(' '), 음식: '만두 떡국 비빔밥 잡채 칼국수 수제비 팥죽 불고기'.split(' '), 놀이: '윷놀이 바둑 장기 끝말잇기 노래자랑 공기놀이'.split(' '),
  도시: '부산 강릉 여수 경주 제주 목포 속초 통영'.split(' '), 구경: '등대 폭포 단풍 유채꽃 갈매기 돌탑 동백꽃'.split(' '), 기념: '모자 부채 목도리 찻잔 손수건 열쇠고리 엽서'.split(' '), 채소: '상추 고추 오이 가지 호박 토마토 옥수수 감자'.split(' '), 이웃: '이장님 옆집 친구 경비원 경로당 동생'.split(' '),
  아픈곳: '무릎 허리 어깨 손목 발목 목'.split(' '), 곳: '공원 찻집 도서관 시장 기차역 우체국'.split(' '), 차: '대추차 녹차 유자차 생강차 보리차 커피'.split(' '), 물건: '지갑 우산 안경 장갑 가방 열쇠'.split(' '), 취미: '붓글씨 노래 춤 장구 그림 뜨개질'.split(' '), 고향: '전주 대구 춘천 광주 청주 안동'.split(' '),
  색: '빨간색 파란색 노란색 보라색 초록색 분홍색'.split(' '), 옷: '스웨터 양말 조끼 목도리 신발 잠옷'.split(' '), 답례: '용돈 떡 반찬 사과 책 과자'.split(' '), 수: '두,세,네,다섯,여섯,일곱'.split(','), 고기: '붕어 잉어 메기 고등어 도미 우럭'.split(' '), 꽃: '봉선화 국화 장미 해바라기 채송화 백일홍'.split(' '), 계절: '봄 여름 가을 겨울'.split(' '), 새: '까치 참새 제비 비둘기 꾀꼬리 오리'.split(' ') };
// [문장 셋] / [물음, 이름표] 셋. 을(를) 같은 말은 저절로 맞춰져요
var TALE = [
  [['{이름} 씨는 {요일}에 시장에 갔어요.', '거기서 {반찬}을(를) 샀어요.', '집에 올 때 {탈것}을(를) 탔어요.'], [['무슨 요일에 시장에 갔을까요?', '요일'], ['시장에서 무엇을 샀을까요?', '반찬'], ['집에 올 때 무엇을 탔을까요?', '탈것']]],
  [['{이름} 씨 집에 {가족}이(가) 놀러 왔어요.', '함께 {음식}을(를) 먹었어요.', '저녁에는 {놀이}을(를) 했어요.'], [['누가 놀러 왔을까요?', '가족'], ['함께 무엇을 먹었을까요?', '음식'], ['저녁에 무엇을 했을까요?', '놀이']]],
  [['{이름} 씨는 {도시}(으)로 여행을 갔어요.', '거기서 {구경}을(를) 보았어요.', '선물로 {기념}을(를) 샀어요.'], [['어디로 여행을 갔을까요?', '도시'], ['여행 가서 무엇을 보았을까요?', '구경'], ['선물로 무엇을 샀을까요?', '기념']]],
  [['{이름} 씨는 아침 {새벽}에 일어났어요.', '밭에서 {채소}을(를) 땄어요.', '{이웃}에게 나누어 주었어요.'], [['몇 시에 일어났을까요?', '새벽'], ['밭에서 무엇을 땄을까요?', '채소'], ['누구에게 나누어 주었을까요?', '이웃']]],
  [['{이름} 씨는 {요일}에 병원에 갔어요.', '{아픈곳}이(가) 아파서 치료를 받았어요.', '집에 와서 {음식}을(를) 먹었어요.'], [['무슨 요일에 병원에 갔을까요?', '요일'], ['어디가 아팠을까요?', '아픈곳'], ['집에 와서 무엇을 먹었을까요?', '음식']]],
  [['{이름} 씨는 {시각}에 친구를 만났어요.', '만난 곳은 {곳}이에요(예요).', '함께 {차}을(를) 마셨어요.'], [['몇 시에 친구를 만났을까요?', '시각'], ['어디에서 만났을까요?', '곳'], ['함께 무엇을 마셨을까요?', '차']]],
  [['{이름} 씨는 {곳}에서 {물건}을(를) 잃어버렸어요.', '{가족}이(가) 찾아 주었어요.', '고마워서 {답례}을(를) 주었어요.'], [['무엇을 잃어버렸을까요?', '물건'], ['누가 찾아 주었을까요?', '가족'], ['고마워서 무엇을 주었을까요?', '답례']]],
  [['{이름} 씨는 {요일}마다 {취미}을(를) 배워요.', '선생님 고향은 {고향}이에요(예요).', '같이 배우는 사람은 {수} 명이에요.'], [['무슨 요일마다 배울까요?', '요일'], ['무엇을 배울까요?', '취미'], ['선생님 고향은 어디일까요?', '고향']]],
  [['{가족}이(가) {옷}을(를) 선물했어요.', '색깔은 {색}이었어요.', '{이름} 씨는 {답례}을(를) 주었어요.'], [['누가 선물했을까요?', '가족'], ['무엇을 선물했을까요?', '옷'], ['무슨 색이었을까요?', '색']]],
  [['{이름} 씨는 {가족}와(과) 낚시를 갔어요.', '{고기}을(를) {수} 마리 잡았어요.', '해 질 무렵에 돌아왔어요.'], [['누구와 낚시를 갔을까요?', '가족'], ['무엇을 잡았을까요?', '고기'], ['몇 마리를 잡았을까요?', '수', ' 마리']]],
  [['{이름} 씨는 마당에 {꽃}을(를) 심었어요.', '모두 {수} 포기를 심었어요.', '{가족}이(가) 물을 주었어요.'], [['무엇을 심었을까요?', '꽃'], ['몇 포기를 심었을까요?', '수', ' 포기'], ['누가 물을 주었을까요?', '가족']]],
  [['{이름} 씨 집 마당에 {새}이(가) 날아왔어요.', '모두 {수} 마리였어요.', '{이름} 씨는 {색} 모자를 쓰고 있었어요.'], [['무슨 새가 날아왔을까요?', '새'], ['몇 마리였을까요?', '수', ' 마리'], ['무슨 색 모자를 쓰고 있었을까요?', '색']]]];
function fillJosa(t, w) { // 을(를), 이(가), 와(과), (으)로, 이에요(예요) 고르기
  var e = hasEnd(w), l = (w.charCodeAt(w.length - 1) - 0xAC00) % 28 === 8;
  return t.replace(/^을\(를\)/, e ? '을' : '를').replace(/^이\(가\)/, e ? '이' : '가').replace(/^와\(과\)/, e ? '과' : '와').replace(/^\(으\)로/, e && !l ? '으로' : '로').replace(/^이에요\(예요\)/, e ? '이에요' : '예요').replace(/^이었어요/, e ? '이었어요' : '였어요');
}
T('story', '이야기 기억하기', '기억력', 1, function () {
  var s = nth(TALE, 'tale'), v = {}, t = s[0].map(function (line) {
    var ps = line.split(/\{([가-힣]+)\}/), h = ps[0]; for (var i = 1; i < ps.length; i += 2) { var k = ps[i], w = v[k] || (v[k] = pick(SLOT[k])); h += (k === '이름' ? w : '<b>' + w + '</b>') + fillJosa(ps[i + 1], w); } return h; });
  return { kind: 'memo', q: '이야기를 잘 읽고 기억하세요', show: '<div class="bt-story">' + t.map(function (x) { return '<p>' + x + '</p>'; }).join('') + '</div>', read: t.join(' ').replace(/<[^>]+>/g, ''), btn: '다 읽었어요',
    next: take(s[1], LV + 1).map(function (q) { var u = q[2] || ''; return one(q[0], '', v[q[1]] + u, take(SLOT[q[1]].filter(function (x) { return x !== v[q[1]]; }), 3).map(function (x) { return x + u; }), ''); }), say: '이야기를 잘 기억하셨어요' };
});
T('back', '숫자 거꾸로', '기억력', 1, function () { var d = take([1, 2, 3, 4, 5, 6, 7, 8, 9], LV > 1 ? 4 : 3); return { kind: 'memo', q: '숫자 ' + (LV > 1 ? '네' : '세') + ' 개를 기억하세요', show: big(d.join('&nbsp;&nbsp;')), read: d.join(', '), btn: '다 외웠어요', next: [{ kind: 'pad', q: '방금 본 숫자를 <b>거꾸로</b> 누르세요', fig: '', a: d.slice().reverse().join(''), say: '' }], say: d.join(' ') + ' → ' + d.slice().reverse().join(' ') }; });

/* ================= 단계 짜기 =================
   한 단계 10문제: 여덟 영역이 하나도 빠지지 않고, 다섯 단계면 37가지가 모두 한 번 이상 나와요 */
B.STAGES = 500; B.SIZE = 10;
var PLAN = {};
B.plan = function (round) {
  if (PLAN[round]) return PLAN[round];
  var by = {}, seen = {}, out = []; B.AREAS.forEach(function (a) { by[a[0]] = L.filter(function (t) { return t.area === a[0]; }).map(function (t) { return t.id; }); });
  var at = function (a, i) { return by[a][i % by[a].length]; }, EX = ['계산', '사고력', '시지각', '지남력', '기억력'];
  for (var c = 0; c < B.STAGES; c++) {
    var g = Math.floor(c / 5), x = EX[c % 5], xi = c + g + 1 + rndAt(c, by[x].length - 1); // 덤 문제는 그 단계에 이미 나온 종류와 겹치지 않게
    var ids = [at('지남력', c + g), at('언어', c * 2), at('계산', c + g), at('시지각', c + g), at('기억력', c + g), at('사고력', c + g), at('언어', c * 2 + 1), at('공간지각', c + g), at(x, xi), at('집중력', c + g)];
    out.push(ids.map(function (id, k) { var n = seen[id] = (seen[id] || 0) + 1; return { id: id, n: n - 1 + round * 7, seed: hash('ch' + round + '|' + c + '|' + k + '|' + id), lv: c < 20 ? 0 : c < 120 ? 1 : 2 }; }));
  }
  return (PLAN[round] = out);
};
function rndAt(c, n) { return n > 0 ? hash('ex' + c) % n : 0; }
function easy(p) { // 쉬움 단계는 틀린 보기를 하나 덜어 셋 중에 골라요
  if (p.kind !== 'one' || p.opts.length !== 4) return; var d = pick(range(4).filter(function (i) { return p.a.indexOf(i) < 0; })); p.opts = p.opts.filter(function (o, i) { return i !== d; }); p.a = p.a.map(function (i) { return i > d ? i - 1 : i; });
}
B.make = function (q) { var t = L.filter(function (x) { return x.id === q.id; })[0]; R = q.seed == null ? Math.random : dice(q.seed); NTH = q.n == null ? -1 : q.n; LV = q.lv == null ? 1 : q.lv; var p = t.make(); if (!LV) [p].concat(p.next || []).forEach(easy); R = Math.random; NTH = -1; LV = 1; p.type = t; return p; };

/* ================= 팔도 유람 =================
   열 단계마다 한 고장. [고장, 이름난 곳, 그림, 하늘, 동경, 북위, 한 줄 소개] */
B.TRIP = `서울|경복궁|palace|0|126.98|37.58|조선 시대 첫 궁궐이에요. 1395년에 지었어요
인천|월미도|sea|1|126.60|37.47|바다를 보며 걷기 좋은 나들이 길이에요
강화도|고인돌|dolmen|0|126.44|37.74|아주 먼 옛날 사람들이 세운 돌무덤이 남아 있어요
수원|화성|fort|2|127.01|37.28|정조 임금이 쌓은 성이에요. 세계유산이에요
용인|한국민속촌|han|0|127.20|37.23|옛날 초가집과 기와집, 장터를 볼 수 있어요
여주|세종대왕릉|hill|3|127.63|37.30|한글을 만드신 세종대왕의 능이 있어요
춘천|소양강|lake|0|127.73|37.88|호수의 도시예요. 닭갈비와 막국수가 유명해요
속초|설악산|mt|2|128.50|38.17|울산바위와 가을 단풍이 아름다워요
강릉|경포호|pavil|3|128.89|37.79|호수도 있고 바다도 있는 경치 좋은 곳이에요
정선|오일장|market|0|128.66|37.38|정선아리랑이 흐르는 산골 장터예요
태백|검룡소|mt|3|128.98|37.17|한강 물줄기가 시작되는 샘이에요
영월|청령포|pavil|0|128.44|37.17|어린 임금 단종이 머물던 곳이에요
단양|도담삼봉|isle|0|128.33|36.98|강 한가운데 세 봉우리가 솟아 있어요
영주|부석사|tower|2|128.66|36.86|배흘림기둥으로 이름난 무량수전이 있어요
안동|하회마을|han|1|128.62|36.55|강물이 마을을 감싸고 돌아요. 하회탈의 고장이에요
울릉도|도동항|isle|1|130.88|37.49|오징어와 호박엿이 유명한 동쪽 바다 섬이에요
포항|호미곶|sunrise|2|129.52|36.05|바다 위로 떠오르는 해돋이가 유명해요
경주|불국사|tower|0|129.30|35.80|다보탑과 석가탑이 나란히 서 있어요
대구|서문시장|market|2|128.59|35.88|조선 시대부터 이어져 온 큰 시장이에요
합천|해인사|tower|3|128.12|35.72|팔만대장경을 간직한 절이에요
창녕|우포늪|reed|0|128.42|35.50|철새가 쉬어 가는 넓은 늪이에요
부산|해운대|sea|0|129.15|35.17|여름이면 피서객으로 북적이는 바닷가예요
부산|자갈치시장|market|1|129.02|35.07|싱싱한 생선이 가득한 시장이에요
거제|바람의 언덕|mill|0|128.66|34.80|바다를 바라보는 언덕에 풍차가 서 있어요
통영|한산도|isle|2|128.42|34.80|이순신 장군이 크게 이긴 한산도 앞바다예요
진주|촉석루|pavil|0|128.08|35.18|남강을 내려다보는 누각이에요. 논개 이야기가 전해져요
남해|다랭이마을|field|1|127.91|34.74|바다를 보는 비탈에 계단처럼 논이 있어요
하동|화개장터|market|3|127.67|35.17|전라도와 경상도 사람들이 어울리던 장터예요
구례|지리산|mt|0|127.50|35.32|1967년에 정해진 우리나라 첫 국립공원이에요
남원|광한루|palace|3|127.38|35.43|춘향과 이몽룡이 만난 곳으로 전해져요
여수|오동도|sunrise|1|127.75|34.72|겨울이면 동백꽃이 붉게 피는 섬이에요
순천|순천만|reed|2|127.50|34.92|끝없는 갈대밭에 흑두루미가 찾아와요
보성|녹차밭|field|0|127.12|34.76|푸른 차밭이 언덕을 따라 물결쳐요
완도|청해진|isle|3|126.74|34.33|장보고 장군이 바닷길을 지키던 곳이에요
해남|땅끝마을|sunrise|3|126.50|34.33|우리나라 육지의 남쪽 끝 마을이에요
진도|진도대교|lake|2|126.27|34.49|진돗개와 진도아리랑의 고장이에요
목포|유달산|pavil|1|126.38|34.80|산에 오르면 항구와 섬들이 한눈에 보여요
나주|배밭|pear|0|126.72|35.02|달고 시원한 배와 나주곰탕이 유명해요
광주|무등산|mt|3|126.98|35.13|돌기둥이 병풍처럼 늘어선 서석대가 있어요
담양|죽녹원|bamboo|0|127.00|35.33|시원한 대나무 숲길을 걸을 수 있어요
고창|선운사|tower|1|126.58|35.48|동백꽃과 꽃무릇이 아름다운 절이에요
전주|한옥마을|han|2|127.14|35.81|기와지붕 골목을 걷고 비빔밥도 먹어요
군산|옛 항구|sea|3|126.72|35.97|오래된 항구 거리가 남아 있어요
부여|낙화암|pavil|2|126.90|36.28|백마강 절벽 위에 백제의 옛이야기가 전해져요
공주|공산성|fort|1|127.12|36.47|백제 때 쌓은 성이에요. 금강이 내려다보여요
보은|속리산|mt|2|127.80|36.52|법주사 가는 길에 정이품송이 서 있어요
대전|유성온천|spa|0|127.38|36.35|따뜻한 온천과 과학의 도시예요
태안|안면도|sunrise|2|126.34|36.50|소나무 숲과 바다 노을이 아름다워요
제주|성산일출봉|peak|1|126.90|33.45|바닷속 화산이 터져 생긴 봉우리예요
제주|한라산|crater|0|126.53|33.36|남한에서 가장 높은 산이에요. 꼭대기에 백록담이 있어요`.split('\n').map(function (l) { var p = l.split('|'); return { town: p[0], spot: p[1], pic: p[2], sky: +p[3], lon: +p[4], lat: +p[5], text: p[6] }; });
var SKY = [['#BFE3F7', '#FFFFFF', '#FFD43B', 262, 38], ['#FFD9B8', '#FFF1DE', '#FF8A3D', 250, 62], ['#CFE8D8', '#FFFFFF', '#FFC94D', 60, 40], ['#C9C3EE', '#FBE3EC', '#FFB3A7', 70, 56]];
var LEAF = ['#3F8F4F', '#E0722B', '#5BA05C', '#D9A62E'];
function pp(d, f, s, w) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + '/>'; }
function rc(x, y, w, h, f, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (r ? ' rx="' + r + '"' : '') + '/>'; }
function ci(x, y, r, f) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"/>'; }
function roof(x, y, w, h, c) { return pp('M' + (x - w / 2 - 9) + ' ' + (y + h - 3) + ' Q' + (x - w * .36) + ' ' + (y + h - 3) + ' ' + (x - w * .3) + ' ' + y + ' H' + (x + w * .3) + ' Q' + (x + w * .36) + ' ' + (y + h - 3) + ' ' + (x + w / 2 + 9) + ' ' + (y + h - 3) + ' L' + (x + w / 2 + 4) + ' ' + (y + h + 4) + ' H' + (x - w / 2 - 4) + 'Z', c || '#48505C'); }
function hut(x, y, w, h, c, wall) { var s = rc(x - w / 2, y, w, h, wall || '#F6E9D2'), n = Math.max(2, Math.round(w / 22)), i; for (i = 0; i <= n; i++) s += rc(x - w / 2 + i * (w - 4) / n, y, 4, h, '#8A4B2E'); return s + rc(x - 7, y + h * .3, 14, h * .7, '#C98B5A') + roof(x, y - h * .62, w, h * .62, c); }
function tree(x, y, s, c) { return rc(x - 2 * s, y - 10 * s, 4 * s, 11 * s, '#7A4E2D') + ci(x, y - 19 * s, 11 * s, c) + ci(x - 8 * s, y - 13 * s, 8 * s, c) + ci(x + 8 * s, y - 13 * s, 8 * s, c); }
function pine(x, y, s) { return rc(x - 2 * s, y - 8 * s, 4 * s, 9 * s, '#7A4E2D') + pp('M' + x + ' ' + (y - 38 * s) + ' l' + 13 * s + ' ' + 18 * s + ' h' + -6 * s + ' l' + 9 * s + ' ' + 13 * s + ' h' + -32 * s + ' l' + 9 * s + ' ' + -13 * s + ' h' + -6 * s + 'Z', '#2F7A4A'); }
function waves(y, c) { var s = '', i, j; for (j = 0; j < 3; j++) for (i = 0; i < 6; i++) s += pp('M' + (i * 58 + j * 22 - 12) + ' ' + (y + 14 + j * 15) + ' q8 -6 16 0 t16 0', '', c || '#FFFFFF', 2.4); return s; }
function boat(x, y, s) { return pp('M' + (x - 20 * s) + ' ' + y + ' h' + 40 * s + ' l' + -8 * s + ' ' + 11 * s + ' h' + -24 * s + 'Z', '#A14A2B') + rc(x - 1.5, y - 28 * s, 3, 28 * s, '#6B3D22') + pp('M' + (x + 3) + ' ' + (y - 27 * s) + ' q' + 18 * s + ' ' + 12 * s + ' 0 ' + 23 * s + 'Z', '#FFF6E5'); }
function gull(x, y) { return pp('M' + (x - 9) + ' ' + y + ' q5 -7 9 0 q4 -7 9 0', '', '#55606B', 2.2); }
B.card = function (n) { // n번째 고장의 엽서 그림
  var t = B.TRIP[n], k = SKY[t.sky], lf = LEAF[t.sky], g = '#9CCB7B', far = t.sky === 1 ? '#C9917A' : t.sky === 3 ? '#8E88BD' : '#8FB6A0', s, i;
  s = rc(0, 0, 320, 190, k[0]) + rc(0, 78, 320, 112, k[1]) + ci(k[3], k[4], 17, k[2]) + pp('M34 40 q6 -13 20 -8 q11 -11 22 1 q15 0 13 12 h-54 q-9 -1 -1 -5Z', '#FFFFFF') + pp('M168 30 q5 -10 16 -6 q9 -8 17 1 q11 0 10 9 h-42 q-7 -1 -1 -4Z', '#FFFFFF');
  var hills = pp('M0 118 Q40 74 88 104 Q130 66 182 104 Q232 72 320 112 V190 H0Z', far), ground = rc(0, 138, 320, 52, g), sea = function (y) { return rc(0, y, 320, 190 - y, t.sky === 1 ? '#5E9DB8' : '#5BB0D0') + waves(y); };
  if (t.pic === 'palace') s += hills + ground + rc(56, 140, 208, 14, '#D8D2C6', 2) + rc(76, 132, 168, 10, '#E7E1D5', 2) + hut(160, 104, 150, 28) + rc(118, 70, 84, 18, '#F6E9D2') + rc(118, 76, 84, 5, '#2F7A5B') + roof(160, 50, 92, 22) + pp('M138 190 L150 154 H170 L182 190Z', '#EFE6D2') + tree(30, 156, 1, lf) + tree(292, 156, 1, lf);
  else if (t.pic === 'fort') { s += hills + ground + rc(0, 112, 320, 44, '#CDBFA6'); for (i = 0; i < 16; i++) s += rc(i * 21, 103, 14, 11, '#BBAA8E'); s += pp('M0 128 H320 M0 142 H320', '', '#B09E80', 1.5) + rc(106, 92, 108, 66, '#C2B294', 3) + pp('M142 158 V128 a18 18 0 0 1 36 0 V158Z', '#5B4636') + hut(160, 72, 78, 22) + tree(40, 172, .9, lf) + tree(282, 172, .9, lf) + pp('M250 104 V84 l16 5 l-16 5', '#E03131', '#6B3D22', 2); }
  else if (t.pic === 'han') s += hills + ground + hut(76, 118, 78, 26) + hut(244, 114, 86, 28) + hut(160, 134, 96, 32, '#C79A54', '#F3E3C6') + tree(20, 150, .9, lf) + tree(304, 154, .8, lf) + pp('M118 190 Q150 172 210 176 Q262 178 320 170', '', '#F3E7CC', 9) + ci(206, 162, 7, '#8A5A3A') + ci(222, 164, 6, '#9C6B45') + ci(214, 153, 5, '#8A5A3A');
  else if (t.pic === 'tower') { s += hills + ground + hut(232, 116, 104, 32, '#48505C', '#E9C9A0') + rc(192, 112, 80, 4, '#2F7A5B'); for (i = 0; i < 4; i++) s += rc(92 - 22 + i * 4.5, 128 - i * 23, 44 - i * 9, 17, '#DDD6C8') + pp('M' + (56 + i * 5) + ' ' + (128 - i * 23) + ' h' + (72 - i * 10) + ' l-8 -8 h' + -(56 - i * 10) + 'Z', '#BDB4A2'); s += rc(90, 32, 4, 20, '#9A917F') + ci(92, 31, 4, '#D9A62E') + rc(58, 145, 68, 9, '#CFC7B6', 2) + pine(24, 160, 1) + pine(160, 158, .9) + pine(304, 164, 1); }
  else if (t.pic === 'mt') { s += pp('M-10 140 L58 48 L98 98 L150 30 L204 96 L252 56 L330 140 V190 H-10Z', far) + pp('M150 30 L172 57 L158 52 L148 60 L138 50 L131 55Z M58 48 L73 67 L60 63 L48 66Z M252 56 L270 73 L254 70 L240 72Z', '#FFFFFF') + ground; for (i = 0; i < 11; i++) s += tree(12 + i * 30, 150 + (i % 3) * 13, .8, [lf, '#6BA85F', '#E9A23B'][i % 3]); }
  else if (t.pic === 'sea') s += pp('M0 112 Q70 88 130 112Z', far) + sea(110) + pp('M0 190 V166 Q90 146 190 166 T320 160 V190Z', '#F4DDAE') + boat(226, 124, .9) + boat(110, 118, .6) + gull(150, 84) + gull(182, 70) + rc(61, 138, 3, 34, '#8A4B2E') + pp('M30 144 a33 26 0 0 1 66 0Z', '#F06449') + pp('M52 144 a11 26 0 0 1 22 0Z', '#FFF6E5');
  else if (t.pic === 'sunrise') s += ci(160, 112, 40, '#FF7A4D') + ci(160, 112, 30, '#FFC15A') + rc(0, 112, 320, 78, '#3F86A8') + pp('M118 124 h84 M130 136 h60 M140 148 h40', '', '#FFD9A0', 4) + waves(120, '#8FC4DB') + pp('M0 190 V126 q30 -8 56 10 q26 18 38 54Z', '#5E7F55') + pine(24, 132, 1) + pine(52, 146, .8) + gull(220, 72) + gull(250, 84) + rc(276, 96, 12, 40, '#FFFFFF') + rc(276, 108, 12, 8, '#E03131') + rc(273, 88, 18, 9, '#E03131', 2) + pp('M256 190 q10 -58 64 -54 V190Z', '#6B7F63');
  else if (t.pic === 'isle') s += sea(118) + pp('M104 132 Q112 70 134 62 Q150 74 160 132Z', '#7E8B72') + pp('M160 134 Q166 40 190 34 Q214 52 222 134Z', '#6F7D66') + pp('M222 134 Q230 88 246 84 Q260 96 266 134Z', '#87947A') + pine(134, 68, .6) + pine(190, 42, .8) + pine(200, 58, .5) + pine(246, 90, .6) + boat(58, 142, .9) + gull(80, 82) + gull(264, 62);
  else if (t.pic === 'field') { s += hills; for (i = 0; i < 6; i++) s += pp('M0 ' + (112 + i * 13) + ' Q80 ' + (90 + i * 15) + ' 170 ' + (112 + i * 13) + ' T320 ' + (104 + i * 15) + ' V190 H0Z', ['#8CC36B', '#6FB257'][i % 2], '#4F9444', 2); s += pine(40, 112, .9) + pine(62, 112, .7) + hut(262, 98, 44, 18) + pp('M150 176 l10 -18 l10 18Z', '#F6E9D2') + ci(160, 157, 6, '#F2C9A5') + pp('M148 156 h24 l-12 -10Z', '#D9A62E'); }
  else if (t.pic === 'market') { s += hills + ground; for (i = 0; i < 3; i++) { var x = 14 + i * 102, c = ['#E8590C', '#1971C2', '#2F9E44'][i], j; s += rc(x + 4, 96, 4, 60, '#7A4E2D') + rc(x + 82, 96, 4, 60, '#7A4E2D') + rc(x, 134, 90, 24, '#B98254', 3); for (j = 0; j < 6; j++) s += pp('M' + (x + j * 15) + ' 78 h15 v20 a7.5 7 0 0 1 -15 0Z', j % 2 ? '#FFF6E5' : c); for (j = 0; j < 7; j++) s += ci(x + 11 + j * 11.5, 131 - (j % 2) * 3, 6, [['#E03131', '#F59F00', '#E03131'], ['#74A9C9', '#8FB9D3', '#5E93B5'], ['#51A351', '#7BC043', '#F2C94C']][i][j % 3]); } s += ci(108, 164, 9, '#F2C9A5') + ci(218, 168, 8, '#F2C9A5') + pp('M98 163 a10 10 0 0 1 20 0 q-10 -6 -20 0Z M208 167 a10 9 0 0 1 20 0 q-10 -6 -20 0Z', '#4A3B33') + pp('M94 190 q0 -18 14 -18 t14 18Z', '#7048E8') + pp('M205 190 q0 -15 13 -15 t13 15Z', '#C2255C'); }
  else if (t.pic === 'bamboo') { s += rc(0, 60, 320, 130, '#CDE7B8') + pp('M118 190 Q150 120 158 92 H168 Q178 124 214 190Z', '#EBDDBB'); for (i = 0; i < 15; i++) { var bx = i < 7 ? 6 + i * 17 : 192 + (i - 7) * 17, h = 190; s += rc(bx, 0, 7, h, i % 2 ? '#4F9A55' : '#6DB566', 2); for (var q = 1; q < 6; q++) s += rc(bx - 1, q * 32 + (i % 3) * 7, 9, 2.5, '#2F6B39'); s += pp('M' + (bx + 7) + ' ' + (44 + (i % 4) * 26) + ' q16 -8 22 4 q-14 4 -22 -4Z', '#3F8F4F'); } s += ci(162, 134, 6, '#F2C9A5') + pp('M152 158 q0 -18 10 -18 t10 18Z', '#E8590C'); }
  else if (t.pic === 'pavil') s += hills + rc(0, 134, 320, 56, '#7CC0D8') + waves(136) + pp('M150 190 Q158 118 190 112 H320 V190Z', '#8E9A7E') + rc(206, 104, 84, 9, '#B9AD98', 2) + hut(248, 76, 78, 28) + pine(190, 116, .9) + pine(306, 118, 1) + boat(74, 150, .9);
  else if (t.pic === 'reed') { s += hills + rc(0, 128, 320, 62, '#8CC3D3') + pp('M0 190 V150 Q60 134 120 158 T320 146 V190Z', '#C9A15A'); for (i = 0; i < 34; i++) { var rx = i * 9.6 + 3, ry = 156 + (i * 7) % 18; s += pp('M' + rx + ' 190 Q' + rx + ' ' + ry + ' ' + (rx + 5) + ' ' + (ry - 26), '', '#A67A35', 2) + pp('M' + (rx + 5) + ' ' + (ry - 26) + ' q7 -10 3 -17 q-7 6 -3 17Z', '#EFD9A6'); } s += pp('M170 132 q-3 -20 8 -26 q-10 -3 -14 6 q-3 8 -1 15 q-16 0 -26 12 q22 4 33 -7Z', '#FFFFFF', '#55606B', 1.6) + pp('M160 138 v16 M166 137 v16', '', '#55606B', 2) + ci(177, 107, 2.5, '#E03131') + gull(230, 76) + gull(256, 66) + gull(208, 62); }
  else if (t.pic === 'mill') s += sea(128) + pp('M96 190 Q140 104 230 108 Q290 112 320 138 V190Z', '#8CC36B') + pp('M196 116 L204 62 H226 L234 116Z', '#FFF6E5', '#B9AD98', 2) + pp('M200 64 L215 46 L230 64Z', '#C2410C') + rc(209, 96, 12, 20, '#8A4B2E', 3) + pp('M215 68 L180 40 l-6 9Z M215 68 L250 40 l6 9Z M215 68 L182 98 l8 7Z M215 68 L248 98 l-8 7Z', '#C98B5A', '#7A4E2D', 1.5) + ci(215, 68, 4, '#7A4E2D') + tree(276, 142, .8, lf) + boat(54, 146, .8) + gull(98, 78) + gull(124, 66);
  else if (t.pic === 'dolmen') s += hills + ground + pp('M96 154 L104 108 H128 L130 154Z', '#8F8878') + pp('M196 154 L198 110 H222 L230 154Z', '#857E6E') + pp('M66 108 Q74 84 128 82 L228 80 Q262 86 256 106 Q240 114 160 114 T66 108Z', '#A59D8B', '#7A7363', 2) + tree(30, 160, 1, lf) + tree(294, 162, .9, lf) + pp('M50 176 q4 -10 8 0 M142 178 q4 -10 8 0 M262 180 q4 -10 8 0', '', '#4F9444', 3);
  else if (t.pic === 'hill') s += hills + pp('M20 168 Q150 40 300 168 V190 H20Z', '#8CC36B') + ground + pp('M100 118 Q160 74 220 118 Q160 130 100 118Z', '#A9D987', '#6FA955', 2) + hut(160, 136, 58, 22) + pine(52, 164, 1) + pine(80, 158, .8) + pine(244, 158, .8) + pine(272, 164, 1) + pp('M150 190 L156 158 H164 L172 190Z', '#EFE6D2');
  else if (t.pic === 'lake') s += hills + rc(0, 116, 320, 74, '#6FB7D3') + waves(122) + pp('M0 190 V170 Q80 158 150 176 T320 172 V190Z', g) + rc(40, 108, 240, 6, '#8A5A3A') + pp('M60 108 V92 M100 108 V92 M140 108 V92 M180 108 V92 M220 108 V92 M260 108 V92 M40 94 H280', '', '#8A5A3A', 3) + boat(110, 142, .9) + boat(230, 148, .7) + tree(20, 178, .9, lf) + tree(300, 180, .9, lf);
  else if (t.pic === 'peak') s += sea(122) + pp('M70 136 Q86 82 104 66 L116 74 L128 62 L142 72 L160 60 L176 72 L192 62 L206 74 L218 66 Q240 86 256 136Z', '#7E9B62', '#5F7A48', 2) + pp('M112 78 Q160 100 212 78 Q160 86 112 78Z', '#A9C98A') + pp('M0 190 V160 Q60 146 130 168 T320 170 V190Z', '#F2D64B') + boat(284, 142, .7) + gull(50, 80) + gull(286, 76);
  else if (t.pic === 'spa') s += hills + ground + hut(236, 108, 96, 30) + tree(28, 150, 1, lf) + tree(300, 158, .8, lf) + pp('M34 164 Q40 140 110 140 Q182 140 186 164 Q180 184 110 184 T34 164Z', '#B9AD98') + pp('M44 163 Q52 147 110 147 Q170 147 176 163 Q168 177 110 177 T44 163Z', '#7FC8DC') + pp('M78 138 q-8 -10 0 -20 t0 -20 M110 134 q-8 -10 0 -20 t0 -20 M142 138 q-8 -10 0 -20 t0 -20', '', '#FFFFFF', 5) + ci(88, 158, 8, '#F2C9A5') + ci(134, 159, 8, '#F2C9A5') + rc(80, 147, 16, 5, '#FFFFFF', 2) + rc(126, 148, 16, 5, '#F7B7C8', 2);
  else if (t.pic === 'pear') { s += hills + ground; for (i = 0; i < 9; i++) { var tx = 34 + (i % 5) * 64 + (i > 4 ? 32 : 0), ty = i > 4 ? 176 : 146, u; s += tree(tx, ty, 1.15, i % 2 ? '#5BA05C' : '#4C9150'); for (u = 0; u < 5; u++) s += ci(tx - 12 + u * 6, ty - 14 - (u * 7) % 17, 3.6, '#F4D77A'); } s += rc(148, 170, 26, 14, '#B98254', 2) + ci(154, 168, 5, '#F4D77A') + ci(162, 167, 5, '#F4D77A') + ci(169, 168, 5, '#F4D77A'); }
  else s += pp('M-10 146 Q90 122 128 62 Q160 78 194 62 Q232 122 330 146 V190 H-10Z', '#7FA37A') + pp('M128 62 Q160 84 194 62 Q160 70 128 62Z', '#5BB0D0', '#4A7A50', 2) + pp('M128 62 Q120 78 108 94 l12 -5 l8 8 l12 -15Z M194 62 Q202 78 214 94 l-12 -5 l-8 8 l-12 -15Z', '#FFFFFF') + ground + tree(40, 166, .9, '#3F8F4F') + tree(70, 172, .8, '#F08C00') + tree(256, 170, .8, '#F08C00') + tree(286, 166, .9, '#3F8F4F') + pp('M0 178 H320 M0 186 H320', '', '#6E6A62', 4);
  return '<svg class="tcard" viewBox="0 0 320 190" role="img" aria-label="' + t.town + ' ' + t.spot + ' 그림">' + s + '</svg>';
};
B.map = function (n, at) { // n곳까지 다녀온 지도 (at을 주면 그곳에 이름표를 크게 단 작은 지도)
  var X = function (lon) { return ((lon - 125.75) * 56).toFixed(1); }, Y = function (lat) { return ((38.8 - lat) * 70).toFixed(1); };
  var land = [[126.68, 37.8], [126.95, 38], [127.2, 38.28], [127.7, 38.32], [128.1, 38.33], [128.36, 38.61], [128.6, 38.2], [128.92, 37.8], [129.2, 37.35], [129.42, 37], [129.42, 36.5], [129.38, 36.08], [129.57, 36.08], [129.5, 35.7], [129.33, 35.35], [129.22, 35.16], [128.98, 35.03], [128.75, 35.1], [128.72, 34.8], [128.4, 34.78], [128.05, 34.95], [127.98, 34.7], [127.78, 34.9], [127.78, 34.62], [127.55, 34.82], [127.35, 34.48], [127.12, 34.66], [126.8, 34.42], [126.5, 34.28], [126.28, 34.62], [126.33, 34.85], [126.28, 35.1], [126.45, 35.4], [126.48, 35.65], [126.68, 35.95], [126.52, 36.2], [126.48, 36.42], [126.28, 36.45], [126.13, 36.8], [126.4, 36.98], [126.78, 36.95], [126.78, 37.2], [126.58, 37.45], [126.55, 37.62]];
  var isl = function (lon, lat, rx, ry) { return '<ellipse cx="' + X(lon) + '" cy="' + Y(lat) + '" rx="' + rx + '" ry="' + ry + '" fill="#CFE6AE" stroke="#7FA35E" stroke-width="2"/>'; };
  var s = '<rect width="100%" height="100%" rx="16" fill="#BFE3F2"/><path d="M' + land.map(function (p) { return X(p[0]) + ' ' + Y(p[1]); }).join('L') + 'Z" fill="#CFE6AE" stroke="#7FA35E" stroke-width="3" stroke-linejoin="round"/>' + isl(126.55, 33.38, 22, 11) + isl(130.88, 37.49, 6, 5) + isl(126.44, 37.7, 6, 8) + isl(126.25, 34.47, 8, 7) + isl(126.74, 34.33, 6, 5);
  var pt = B.TRIP.map(function (t) { return [X(t.lon), Y(t.lat)]; }); if (n > 1) s += '<polyline points="' + pt.slice(0, n).map(function (p) { return p.join(','); }).join(' ') + '" fill="none" stroke="#E8590C" stroke-width="2.5" stroke-dasharray="1 5" stroke-linecap="round"/>';
  pt.forEach(function (p, i) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i < n ? 5.5 : 3.6) * (at != null ? 1.3 : 1) + '" fill="' + (i < n ? '#E8590C' : '#FFFFFF') + '" stroke="' + (i < n ? '#FFFFFF' : '#9A8C78') + '" stroke-width="1.6"/>'; });
  if (at != null) { var q = pt[at], tw = B.TRIP[at].town, bw = tw.length * 34 + 20, bx = Math.max(4, Math.min(296 - bw, +q[0] - bw / 2)), up = +q[1] > 80; s += '<circle class="tnext" cx="' + q[0] + '" cy="' + q[1] + '" r="13" fill="none" stroke="#C2255C" stroke-width="5"/><rect x="' + bx + '" y="' + (up ? +q[1] - 64 : +q[1] + 20) + '" width="' + bw + '" height="44" rx="13" fill="#1f1a14"/><text x="' + (bx + bw / 2) + '" y="' + (up ? +q[1] - 31 : +q[1] + 53) + '" text-anchor="middle" font-size="32" font-weight="900" fill="#fff">' + tw + '</text>'; n = -1; }
  if (n >= 0 && n < 50) s += '<circle class="tnext" cx="' + pt[n][0] + '" cy="' + pt[n][1] + '" r="8" fill="none" stroke="#C2255C" stroke-width="3"/>';
  if (n > 0) { var a = B.TRIP[n - 1], ax = +pt[n - 1][0], ay = +pt[n - 1][1], left = ax > 180; s += '<g><rect x="' + (left ? ax - 14 - a.town.length * 15 : ax + 10) + '" y="' + (ay - 25) + '" width="' + (a.town.length * 15 + 8) + '" height="21" rx="7" fill="#1f1a14"/><text x="' + (left ? ax - 10 - a.town.length * 7.5 : ax + 14 + a.town.length * 7.5) + '" y="' + (ay - 9.5) + '" text-anchor="middle" font-size="14" font-weight="900" fill="#fff">' + a.town + '</text></g>'; }
  return '<svg class="tmap" viewBox="0 0 300 400" role="img" aria-label="팔도 유람 지도. 50곳 중 ' + n + '곳을 다녀왔어요">' + s + '</svg>';
};

/* ================= 화면에 그리고 채점하기 ================= */
var gen = 0;
/* host: 넣을 곳, id: 종류 이름이나 단계의 문제 하나, h: { sound(이름, 숫자), right(설명), wrong() } */
var styled = 0;
B.play = function (host, id, h) {
  if (!styled) { styled = 1; var st = document.createElement('style'); st.textContent = B.css; document.head.appendChild(st); }
  host.classList.add('bt');
  var p = B.make(typeof id === 'string' ? { id: id } : id), my = ++gen; B.cur = p; B.host = host; B.busy = 0; host.style.removeProperty('--u'); draw(host, p, h, function () { return my === gen; }, function () { h.right(p.say); });
};
B.fit = function () { // 화면을 넘치면 글자를 줄이고, 자리가 남으면 문제 글자를 들어가는 만큼 키워요
  var e = B.host; if (!e || !e.isConnected) return; e.style.removeProperty('--u'); e.style.removeProperty('--q'); var u = parseFloat(getComputedStyle(document.documentElement).fontSize), lo = 13, u0 = u;
  var fg = e.querySelector('.bt-fig'), spill = function () { // 그림이나 보기 글이 제 칸을 넘치는지
    if (e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1) return true;
    if (fg) { var f = fg.getBoundingClientRect(); if ([].some.call(fg.children, function (c) { var r = c.getBoundingClientRect(); return r.top < f.top + 1 || r.bottom > f.bottom - 1 || r.left < f.left - 1 || r.right > f.right + 1; })) return true; }
    return [].some.call(e.querySelectorAll('.bt-o'), function (b) { return b.scrollHeight > b.clientHeight + 3 || b.scrollWidth > b.clientWidth + 2; });
  };
  while (spill() && u > lo) { u -= .5; e.style.setProperty('--u', u + 'px'); }
  var qb = e.querySelector('.bt-q'); if (!qb || u < u0) return;
  var boxes = [].slice.call(e.querySelectorAll('.bt-fig,.bt-card,.bt-maze,.bt-opts,.bt-link,.bt-lights,.bt-pairs,.bt-o,.bt-pad'));
  var over = function () { return boxes.map(function (b) { return [Math.max(0, b.scrollHeight - b.clientHeight), Math.max(0, b.scrollWidth - b.clientWidth)]; }); }, base = over();
  var ok = function () { // 다른 그림이나 보기가 눌리거나 잘리지 않을 때만
    if (spill() || e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1 || qb.scrollWidth > qb.clientWidth + 1 || qb.offsetHeight > e.clientHeight * .36) return false;
    return over().every(function (o, i) { return o[0] <= base[i][0] + 1 && o[1] <= base[i][1] + 1; });
  };
  var q0 = qb.classList.contains('big') ? 1.3 : 1.12, q, k;
  for (k = 1.14; k > 1.01; k -= .07) { e.style.setProperty('--u', (u0 * k) + 'px'); if (ok()) break; } if (k <= 1.01) e.style.removeProperty('--u'); // 보기 글자도 조금 크게
  for (q = 1.62; q > q0 + .02; q -= .06) { e.style.setProperty('--q', q.toFixed(2)); if (ok()) return; } e.style.removeProperty('--q');
};
B.stop = function () { gen++; };
function veil(f) { if (document.getElementById('ov')) setTimeout(function () { veil(f); }, 250); else f(); } // 도움말 창이 닫힌 뒤에 하기
function draw(host, p, h, live, done) {
  var bad = function (el) { h.sound('bad'); if (el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('no', 'shake'); } h.wrong(); };
  var qhtml = '<div class="bt-q' + (p.bigq ? ' big' : '') + '">' + p.q + (p.sub ? '<small>' + p.sub + '</small>' : '') + '</div>', over = false;
  B.step = p; B.used = 0; B.ready = null; setTimeout(function () { if (live()) B.fit(); }, 0);
  var end = function () { if (over) return; over = true; h.sound('ok'); setTimeout(function () { if (live()) done(); }, 350); };
  var cols = p.cols || 2, cls = 'bt-opts' + (p.pic ? ' pic' : '') + (p.lg ? ' lg' : '') + (p.small ? ' sm' : '') + (p.tight ? ' tight' : '') + (p.cls ? ' ' + p.cls : '') + ((p.kind === 'one' || p.kind === 'many') && !p.fig && !p.tight ? ' tall' : '');
  var grid = function (o, extra) { return '<div class="' + cls + (cols === 2 && o.length === 3 ? ' tri' : '') + (extra || '') + '" style="grid-template-columns:repeat(' + cols + ',minmax(0,1fr))">' + o.map(function (x, i) { return '<button class="bt-o" data-i="' + i + '">' + x + '</button>'; }).join('') + '</div>'; };
  var on = function (sel, fn) { [].forEach.call(host.querySelectorAll(sel), function (b) { b.addEventListener('click', function () { if (live() && !over && !b.classList.contains('out')) fn(+b.dataset.i, b); }); }); };

  if (p.kind === 'one' || p.kind === 'many') {
    if (p.keep) { var r = p.opts[p.a[0]]; p.opts = p.keep; p.a = [p.opts.indexOf(r)]; }
    var left = p.a.length; host.innerHTML = qhtml + (p.fig ? '<div class="bt-fig">' + p.fig + '</div>' : '') + grid(p.opts) + (p.kind === 'many' ? '<div class="bt-left" aria-live="polite"></div>' : '');
    var tell = function () { var e = host.querySelector('.bt-left'); if (e) e.textContent = left ? '앞으로 ' + left + '개' : ''; }; tell();
    on('.bt-o', function (i, b) { if (b.classList.contains('yes')) return; if (p.a.indexOf(i) < 0) { bad(b); return; } b.classList.remove('no'); b.classList.add('yes'); left--; tell(); if (left) h.sound('tap'); else end(); });
  } else if (p.kind === 'order') {
    var k = 0; host.innerHTML = qhtml + grid(p.opts);
    on('.bt-o', function (i, b) { if (b.classList.contains('yes')) return; if (p.order[k] !== i) { bad(b); return; } k++; [].forEach.call(host.querySelectorAll('.no'), function (x) { x.classList.remove('no'); }); b.classList.add('yes'); if (p.num) b.insertAdjacentHTML('afterbegin', '<i class="bt-n">' + k + '</i>'); if (k < p.order.length) h.sound('tap'); else end(); });
  } else if (p.kind === 'pad') {
    var v = ''; host.innerHTML = qhtml + (p.fig ? '<div class="bt-fig">' + p.fig + '</div>' : '') + '<div class="bt-ans" aria-live="polite"></div><div class="bt-pad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 'x', 0, 'ok'].map(function (n) { return '<button class="bt-o' + (n === 'ok' ? ' ok' : '') + '" data-n="' + n + '">' + (n === 'x' ? '지우기' : n === 'ok' ? '확인' : n) + '</button>'; }).join('') + '</div>';
    var a = host.querySelector('.bt-ans'), show = function () { a.innerHTML = v || '<span>&nbsp;</span>'; }; show();
    [].forEach.call(host.querySelectorAll('.bt-pad button'), function (b) { b.addEventListener('click', function () {
      if (!live() || over) return; var n = b.dataset.n; a.classList.remove('no');
      if (n === 'x') { v = v.slice(0, -1); h.sound('tap'); show(); } else if (n === 'ok') { if (!v) { h.sound('tap'); return; } if (v === p.a) { a.classList.add('yes'); end(); } else { bad(a); v = ''; setTimeout(function () { if (live() && !v) { a.classList.remove('no'); show(); } }, 700); } } else if (v.length < Math.max(3, p.a.length)) { v += n; h.sound('tap'); show(); }
    }); });
  } else if (p.kind === 'link') {
    var sel = -1, n2 = 0, lc = ['#1864AB', '#A61E4D', '#2B6E2F', '#8A4300'];
    host.innerHTML = qhtml + '<div class="bt-link"><div>' + p.left.map(function (x, i) { return '<button class="bt-o l" data-i="' + i + '">' + x + '</button>'; }).join('') + '</div><div>' + p.perm.map(function (i) { return '<button class="bt-o r" data-i="' + i + '">' + p.right[i] + '</button>'; }).join('') + '</div></div>';
    on('.l', function (i, b) { if (b.classList.contains('set')) return; sel = i; h.sound('tap'); [].forEach.call(host.querySelectorAll('.l'), function (x) { x.classList.toggle('sel', x === b); }); [].forEach.call(host.querySelectorAll('.no'), function (x) { x.classList.remove('no'); }); });
    on('.r', function (i, b) { if (b.classList.contains('set')) return; if (sel < 0) { h.sound('tap'); return; } if (i !== sel) { bad(b); return; } var lb = host.querySelector('.l[data-i="' + i + '"]'); [lb, b].forEach(function (x) { x.classList.remove('sel', 'no'); x.classList.add('set'); x.style.background = lc[n2]; x.style.borderColor = lc[n2]; }); n2++; sel = -1; if (n2 < 4) h.sound('tap'); else end(); });
  } else if (p.kind === 'ox') {
    var c = 0, card = function () { host.querySelector('.bt-card').innerHTML = p.cards[c].h; host.querySelector('.bt-left').textContent = (c + 1) + ' / ' + p.cards.length; };
    host.innerHTML = qhtml + '<div class="bt-card"></div><div class="bt-left"></div><div class="bt-opts ox" style="grid-template-columns:1fr 1fr"><button class="bt-o o" data-i="1" aria-label="같아요">O</button><button class="bt-o x" data-i="0" aria-label="달라요">X</button></div>'; card();
    on('.bt-o', function (i, b) { if ((i === 1) !== p.cards[c].a) { bad(b); return; } [].forEach.call(host.querySelectorAll('.no'), function (x) { x.classList.remove('no'); }); c++; if (c === p.cards.length) end(); else { h.sound('tap'); card(); } });
    B.at = function () { return c; };
  } else if (p.kind === 'pair') {
    var up = [], got = 0, lock = true; host.innerHTML = qhtml + '<div class="bt-pairs' + (p.two ? ' two' : '') + '">' + p.cards.map(function (x, i) { return '<button class="bt-cardb open" data-i="' + i + '"><span>' + x + '</span></button>'; }).join('') + '</div><div class="bt-left">그림을 잘 봐 두세요</div>';
    var bs = host.querySelectorAll('.bt-cardb'), hide = function () { if (!live()) return; [].forEach.call(bs, function (b) { b.classList.remove('open'); }); host.querySelector('.bt-left').textContent = ''; lock = false; };
    setTimeout(function () { if (document.getElementById('ov')) veil(function () { setTimeout(hide, 3000); }); else hide(); }, 4000); B.ready = function () { return !lock; };
    on('.bt-cardb', function (i, b) { if (lock || b.classList.contains('open')) return; b.classList.add('open'); up.push(i); h.sound('tap'); if (up.length < 2) return; var x = up[0], y = up[1]; up = []; if (p.cards[x] === p.cards[y]) { bs[x].classList.add('yes'); bs[y].classList.add('yes'); if (++got === p.cards.length / 2) end(); else h.sound('good'); } else { lock = true; setTimeout(function () { if (!live()) return; bs[x].classList.remove('open'); bs[y].classList.remove('open'); lock = false; }, 1100); } });
  } else if (p.kind === 'light') {
    var at = 0, busy = true; host.innerHTML = qhtml + '<div class="bt-lights">' + [0, 1, 2, 3].map(function (i) { return '<button class="bt-lt c' + i + '" data-i="' + i + '" aria-label="' + ['빨강', '파랑', '초록', '노랑'][i] + '"></button>'; }).join('') + '</div><div class="bt-left" aria-live="polite"></div><button class="bt-again">불빛 다시 보기</button>';
    var lt = host.querySelectorAll('.bt-lt'), msg = host.querySelector('.bt-left'), flash = function (i, ms) { lt[i].classList.add('on'); h.sound('tone', i); setTimeout(function () { lt[i].classList.remove('on'); }, ms); };
    var run = function () { var hid = 0; busy = true; at = 0; msg.textContent = '잘 보세요'; p.seq.forEach(function (s, i) { setTimeout(function () { if (document.getElementById('ov')) hid = 1; if (live() && !hid) flash(s, 600); }, 700 + i * 950); }); setTimeout(function () { if (!live()) return; if (hid) { veil(run); return; } busy = false; msg.textContent = '이제 눌러 보세요'; }, 700 + p.seq.length * 950); };
    B.ready = function () { return !busy; }; B.flash = flash; B.lightZero = function () { at = 0; msg.textContent = '이제 눌러 보세요'; };
    run(); host.querySelector('.bt-again').addEventListener('click', function () { if (live() && !busy && !over) run(); });
    on('.bt-lt', function (i, b) { if (busy) return; if (p.seq[at] !== i) { bad(b); setTimeout(function () { b.classList.remove('no'); }, 500); at = 0; msg.textContent = '처음부터 다시 눌러 보세요'; return; } flash(i, 250); at++; msg.textContent = at + ' / ' + p.seq.length; if (at === p.seq.length) end(); });
  } else if (p.kind === 'maze') {
    var S = 40, N = p.N, px = 0, py = 0, g = '', D = [[0, -1], [1, 0], [0, 1], [-1, 0]], trail = [[0, 0]];
    p.w.forEach(function (w, i) { var x = 4 + (i % N) * S, y = 4 + Math.floor(i / N) * S; if (w[0]) g += 'M' + x + ' ' + y + 'h' + S; if (w[3]) g += 'M' + x + ' ' + y + 'v' + S; if (w[1]) g += 'M' + (x + S) + ' ' + y + 'v' + S; if (w[2]) g += 'M' + x + ' ' + (y + S) + 'h' + S; });
    host.innerHTML = qhtml + '<div class="bt-maze">' + '<svg viewBox="0 0 ' + (N * S + 8) + ' ' + (N * S + 8) + '" aria-hidden="true"><rect width="100%" height="100%" rx="8" fill="#FFFDF8"/><polyline class="tr" fill="none" stroke="#FFC078" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="' + g + '" stroke="#5C3D2E" stroke-width="5" stroke-linecap="round" fill="none"/><text x="' + (4 + (N - .5) * S) + '" y="' + (14 + (N - .5) * S) + '" font-size="28" text-anchor="middle">🏠</text><text class="me" font-size="28" text-anchor="middle">🐕</text></svg></div><div class="bt-arrows">' + [['왼쪽', 3, 180], ['위', 0, 270], ['아래', 2, 90], ['오른쪽', 1, 0]].map(function (a) { return '<button class="bt-o" data-i="' + a[1] + '" aria-label="' + a[0] + '"><svg viewBox="0 0 40 40" width="38" height="38" style="transform:rotate(' + a[2] + 'deg)" aria-hidden="true"><path d="M12 6 L32 20 L12 34Z" fill="#1f1a14"/></svg></button>'; }).join('') + '</div>';
    var me = host.querySelector('.me'), tr = host.querySelector('.tr'), put = function () { me.setAttribute('x', 4 + (px + .5) * S); me.setAttribute('y', 14 + (py + .5) * S); tr.setAttribute('points', trail.map(function (q) { return (4 + (q[0] + .5) * S) + ',' + (4 + (q[1] + .5) * S); }).join(' ')); }; put();
    B.mazeAt = function () { return [px, py]; };
    var go = function (d) { if (p.w[py * N + px][d]) { h.sound('bump'); return; } h.sound('tap'); // 갈림길이나 꺾이는 곳까지 쭉 가요
      do { px += D[d][0]; py += D[d][1]; var j = trail.length - 2; if (j >= 0 && trail[j][0] === px && trail[j][1] === py) trail.pop(); else trail.push([px, py]); var w = p.w[py * N + px], open = 4 - w[0] - w[1] - w[2] - w[3]; } while (!w[d] && open === 2 && !(px === N - 1 && py === N - 1));
      put(); if (px === N - 1 && py === N - 1) end(); };
    on('.bt-arrows .bt-o', function (d) { go(d); });
    var sx, sy, mz = host.querySelector('.bt-maze'); mz.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; }); mz.addEventListener('pointerup', function (e) { var dx = e.clientX - sx, dy = e.clientY - sy; if (!live() || over || Math.max(Math.abs(dx), Math.abs(dy)) < 18) return; go(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 1 : 3) : (dy > 0 ? 2 : 0)); });
  } else if (p.kind === 'memo') {
    host.innerHTML = qhtml + '<div class="bt-fig">' + p.show + '</div><button class="bt-go">' + p.btn + '</button>';
    host.querySelector('.bt-go').addEventListener('click', function () { if (!live()) return; h.sound('tap'); var i = 0, nx = function () { if (i < p.next.length) draw(host, p.next[i++], h, live, nx); else done(); }; nx(); });
  }
}

/* ================= 도와주세요: 푸는 방법을 쉬운 말로 =================
   답은 알려 주지 않아요. 종류마다 두세 줄. 고치고 싶으면 따옴표 안의 글만 바꾸면 돼요 */
function plain(t) { return String(t || '').replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim(); }
function nj(n, a, b) { return n + ('013678'.indexOf(String(n).slice(-1)) >= 0 ? a : b); } // 숫자 뒤의 을/를, 이/가
var HOW = {
  date: function (p, q) {
    if (/요일/.test(q)) return ['어제가 무슨 요일이었는지 떠올려요', '그다음 요일이 오늘이에요', '달력을 보고 와도 괜찮아요'];
    if (/내일/.test(q)) return ['오늘이 며칠인지 먼저 떠올려요', '거기에 하루를 더해요', '달이 끝났으면 다음 달 1일이에요'];
    if (/어제/.test(q)) return ['오늘이 며칠인지 먼저 떠올려요', '거기서 하루를 빼요'];
    if (/계절/.test(q)) return ['창밖이 더운지 추운지 떠올려요', '지금 입고 있는 옷을 보세요', '지금과 어울리는 계절을 골라요'];
    if (/년 전/.test(q)) return ['올해가 몇 년도인지 먼저 떠올려요', '거기서 ' + nj(parseInt(q, 10), '을', '를') + ' 빼면 돼요'];
    return ['벽에 걸린 달력을 떠올려 보세요', '맨 위에 적힌 네 자리 숫자가 올해예요'];
  },
  season: function (p, q) {
    return /낱말/.test(q) ? ['낱말 네 개를 하나씩 읽어요', '언제 보거나 먹던 것인지 떠올려요', '넷이 모두 어울리는 계절을 골라요'] :
      ['보기의 날이 몇 월에 있는지 떠올려요', '봄 3~5월, 여름 6~8월', '가을 9~11월, 겨울 12~2월이에요'];
  },
  need: ['어떤 일인지 천천히 읽어요', '나라면 어떻게 할지 떠올려요', '가장 알맞은 것 하나를 골라요'],
  cal: function (p, q) {
    var m = q.match(/의 (\S+) 번째 (\S)요일/);
    return ['맨 윗줄에서 “' + m[2] + '” 글자를 찾아요', '그 아래로 숫자를 따라 내려가요', '위에서 ' + m[1] + ' 번째 숫자를 고르면 돼요'];
  },
  clock: ['짧고 굵은 검은 바늘이 “시”예요', '길고 가는 주황 바늘이 “분”이에요', '긴 바늘은 1이면 5분, 2면 10분이에요'],
  fill: ['그림의 이름을 소리 내어 말해요', '노란 칸에 들어갈 소리를 찾아요', '비슷한 글자가 많으니 천천히 보세요'],
  cho: ['노란 칸에는 글자의 첫소리만 있어요', 'ㄱ은 “가, 고, 김, 국”이 될 수 있어요', '보기를 하나씩 맞춰 읽어 보세요'],
  len: function (p, q) { return ['그림의 이름을 소리 내어 말해요', '손가락을 꼽으며 글자를 세어요', '“바람”은 두 글자, “아버지”는 세 글자예요']; },
  prov: function (p) { return p.sub ? ['속담을 소리 내어 읽어요', '언제 쓰던 말인지 떠올려요', '그때와 어울리는 뜻을 골라요'] : ['아래에 적힌 뜻을 먼저 읽어요', '보기를 ○ 자리에 하나씩 넣어 읽어요', '귀에 익은 말을 고르면 돼요']; },
  common: ['두 속담에 똑같은 말이 빠져 있어요', '보기를 ○ 자리에 넣어 읽어요', '두 줄이 다 말이 되는 것을 골라요'],
  link: ['왼쪽에서 하나를 누르면 노래져요', '뒤에 이어지는 말을 오른쪽에서 눌러요', '아는 속담부터 해도 돼요'],
  chain: ['가운데 낱말의 끝 글자를 봐요', '그 글자로 시작하는 낱말을 찾아요', '이렇게요: 사과 → 과자 → 자두'],
  short: ['가진 돈을 큰 돈부터 모두 더해요', '물건 값에서 그 돈을 빼요', '남은 만큼이 더 필요한 돈이에요'],
  addsub: function (p) { return /\+/.test(p.say) ? ['두 수를 더하는 문제예요', '뒤의 수를 나누어 더하면 쉬워요', '숫자를 누르고 확인을 눌러요'] : ['앞의 수에서 뒤의 수를 빼요', '뒤의 수를 나누어 빼면 쉬워요', '숫자를 누르고 확인을 눌러요']; },
  run: ['왼쪽부터 차례대로 하나씩 해요', '+ 는 더하기, − 는 빼기예요', '나온 수로 그다음 계산을 이어 가요'],
  sum: function (p) { return p.kind === 'many' ? ['먼저 수 하나를 골라 봐요', '만들 수에서 그 수를 빼요', '남은 수가 보기에 있으면 그 둘이에요'] : ['앞의 두 수를 먼저 더해요', '만들 수에서 그만큼 빼요', '남은 수가 빈칸에 들어가요']; },
  change: ['물건 값을 모두 더해요', '낸 돈에서 그 값을 빼요', '남은 돈이 거스름돈이에요'],
  group: ['무엇을 고르는지 먼저 읽어요', '그림마다 “이것도 그럴까?” 물어봐요', '맞는 것 세 개를 눌러요'],
  sort: ['무엇을 고르는지 먼저 읽어요', '낱말을 하나씩 소리 내어 읽어요', '같은 종류 네 개를 눌러요'],
  rule: function (p, q) {
    if (/화살표/.test(q)) return ['화살표가 어느 쪽으로 도는지 봐요', '한 번에 얼마나 도는지 봐요', '똑같이 한 번 더 돌려 보세요'];
    if (/점들/.test(q)) return ['점 하나만 골라 눈으로 따라가요', '점은 시계 방향으로 돌고 있어요', '한 번 더 돈 그림을 찾아요. 색도 보세요'];
    if (/올 수/.test(q)) return ['옆에 있는 수와 얼마나 다른지 봐요', '늘 똑같은 만큼 커지고 있어요', '마지막 수에 그만큼 더해요'];
    return ['왼쪽부터 모양을 말해 봐요', '똑같이 되풀이되는 묶음을 찾아요', '그 차례대로 다음 모양을 골라요'];
  },
  steps: ['맨 처음 올 것을 찾아 눌러요', '누르면 번호가 붙어요', '남은 것 중 그다음 것을 눌러요'],
  shadow: ['위의 그림이 어느 쪽을 보는지 봐요', '모양이 다른 그림자는 빼요', '보는 쪽까지 같은 것을 골라요'],
  rope: ['끈이 위아래로 몇 번 오가는지 세어요', '많이 오갈수록 펴면 더 길어요', '가장 많이 오가는 끈을 골라요'],
  area: ['네모 조각이 몇 개인지 세어요', '조각 크기는 모두 똑같아요', '조각이 가장 많은 것을 골라요'],
  path: ['길마다 지나는 칸을 세어요', '꺾인 다음에도 이어서 세어요', '칸이 가장 많은 길을 골라요'],
  behind: function (p, q) { return /맨 위/.test(q) ? ['그림이 겹친 곳을 봐요', '가려진 그림은 아래에 있는 거예요', '하나도 안 가려진 그림을 찾아요'] : ['그림이 겹친 곳을 봐요', '가려진 그림이 아래에 있는 거예요', '옆 그림을 하나도 안 가린 그림을 찾아요']; },
  stick: function (p, q) { return ['막대가 겹친 곳을 봐요', '하나도 안 가려진 막대가 맨 위예요', '맨 위부터 차례로 세어 내려가요']; },
  maze: ['강아지를 🏠 집까지 데려가요', '화살표를 누르면 갈림길까지 쭉 가요', '막힌 길이면 되돌아 나오면 돼요'],
  ox: ['글자를 읽어요. 무슨 색 이름일까요?', '이번에는 글자에 칠한 색을 봐요', '둘이 같으면 O, 다르면 X를 눌러요'],
  same: ['찾을 글자를 소리 내어 읽어요', '왼쪽 위부터 한 줄씩 봐요', '한 획만 달라도 다른 글자예요'],
  count: ['세어야 할 그림만 봐요', '왼쪽 위부터 한 줄씩 세어요', '손가락으로 짚으며 세면 쉬워요'],
  odd: ['그림들이 어느 쪽을 보는지 봐요', '한 줄씩 천천히 살펴요', '혼자 반대쪽을 보는 것을 눌러요'],
  trail: function (p, q) { return /번갈아/.test(q) ? ['숫자 1을 누르고, 다음은 “가”예요', '그다음은 2, 또 그다음은 “나”예요', '숫자와 글자를 하나씩 번갈아 눌러요'] : ['1을 찾아서 눌러요', '그다음 2, 3, 4 차례로 찾아요', '서두르지 않아도 괜찮아요']; },
  pair: ['카드 두 장을 뒤집어 봐요', '같은 그림이면 그대로 남아요', '다르면 덮이니 자리를 기억해 두세요'],
  light: ['불이 켜지는 차례를 잘 봐요', '“빨강, 파랑…” 하고 말하며 외워요', '다 켜지면 같은 차례로 눌러요'],
  story: [['이야기를 소리 내어 읽어요', '주황색 글자를 잘 기억해요', '다 외웠으면 아래 주황 단추를 눌러요'], ['방금 읽은 이야기를 떠올려요', '머릿속에 그림을 그려 보세요', '떠오르는 것을 고르면 돼요']],
  back: [['숫자를 소리 내어 여러 번 읽어요', '끝에서부터 거꾸로도 말해 봐요', '다 외웠으면 아래 주황 단추를 눌러요'], ['맨 끝에 본 숫자부터 눌러요', '1, 2, 3을 보았다면 3, 2, 1이에요', '다 눌렀으면 확인을 눌러요']]
};
B.how = function () { var c = B.cur, s = B.step, h = HOW[c.type.id]; if (c.kind === 'memo') h = h[s === c ? 0 : 1]; return typeof h === 'function' ? h(s, plain(s.q)) : h; };

/* ================= 손가락이 풀어 주기 (아이템) =================
   손가락이 사람처럼 눌러 보이며 앞부분만 풀어 줘요. 마지막은 늘 직접 풀게 남겨 둬요
   걸음 하나 = { to: 가리킬 곳, say: 하는 말, act: 누를 때 할 일, w: 기다리는 시간 }, 맨 끝의 글은 남기는 물음 */
var CNAME = { '#D6201F': '빨강', '#1860B8': '파랑', '#22803A': '초록', '#6B34D9': '보라' }, NTHW = ['첫', '두', '세', '네', '다섯'], CNT = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열', '열한', '열두'];
function qa(s, e) { return [].slice.call((e || B.host).querySelectorAll(s)); }
function q1(s) { return B.host.querySelector(s); }
function mid(e, fx, fy) { var r = e.getBoundingClientRect(); return [r.left + r.width * (fx == null ? .5 : fx), r.top + r.height * (fy == null ? .55 : fy)]; }
function onSvg(sv, x, y) { var m = sv.getScreenCTM(); return [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]; }
function hit(b) { return function () { b.click(); }; }
function cross(b) { return function () { b.classList.remove('no'); b.classList.add('out'); }; }
function badge(b, n) { var o = b.querySelector('.bt-n'); if (o) o.remove(); b.insertAdjacentHTML('afterbegin', '<i class="bt-n cn">' + n + '</i>'); }
function lb(p, i) { return plain(p.opts[i]); }
function names(p, i) { var t = lb(p, i), m = t.match(/[가-힣]+/); if (m) return m[0]; var f = PIC.filter(function (x) { return t.indexOf(x.e) === 0; })[0]; return f ? f.w : ''; }
var WHY = { // 틀린 보기를 지우면서 하는 말
  season: function (p, i) { var o = lb(p, i), k = Object.keys(DAYS).filter(function (s) { return DAYS[s].indexOf(o) >= 0; })[0]; return k ? josa(o, '은', '는') + ' ' + k + '에 있어요' : ''; },
  fill: function (p, i) { return '“' + qa('.bt-tiles i').map(function (e) { return e.classList.contains('q') ? lb(p, i) : e.textContent; }).join('') + '”? 그림과 달라요'; },
  cho: function (p, i) { return josa(lb(p, i), '은', '는') + ' 첫소리가 달라요'; },
  prov: function (p, i) { return p.sub ? '' : '“' + plain(p.q).replace(/○+/, lb(p, i)) + '”? 어색해요'; },
  common: function (p, i) { return '“' + plain(qa('.bt-two p')[0].textContent).replace(/○+/g, lb(p, i)) + '”? 어색해요'; },
  chain: function (p, i) { return '“' + lb(p, i) + '”' + (hasEnd(lb(p, i)) ? '은' : '는') + ' “' + lb(p, i)[0] + '”' + ro(lb(p, i)[0]).slice(1) + ' 시작해요'; },
  shadow: function (p, i) { return /flip/.test(p.opts[i]) ? '보는 쪽이 반대예요' : '모양이 달라요'; },
  len: function (p, i) { var w = names(p, i); return w.split('').join('·') + ', ' + CNT[w.length] + ' 글자라 아니에요'; },
  group: function (p, i) { return josa(names(p, i), '은', '는') + ' 여기에 안 맞아요'; },
  sort: function (p, i) { return josa(names(p, i), '은', '는') + ' 여기에 안 맞아요'; },
  same: function () { return '비슷하지만 다른 글자예요'; },
  story: function () { return '이건 아니었어요'; }
}, YES = {
  len: function (p, i) { var w = names(p, i); return w.split('').join('·') + ', ' + CNT[w.length] + ' 글자! 맞아요'; },
  group: function (p, i) { return names(p, i) + ', 맞아요!'; }, sort: function (p, i) { return names(p, i) + ', 맞아요!'; }, same: function () { return '여기 있네요!'; }
};
function wrongs(p) { var b = qa('.bt-o'); return range(p.opts.length).filter(function (i) { return p.a.indexOf(i) < 0 && !b[i].classList.contains('out'); }); }
function strike(p, id, n, keepText) { // 틀린 보기 n개를 이유와 함께 지우기
  var b = qa('.bt-o'), ws = wrongs(p), no = ws.filter(function (i) { return b[i].classList.contains('no'); }), rest = mix(ws.filter(function (i) { return no.indexOf(i) < 0; }));
  if (id === 'shadow') rest.sort(function (x, y) { return /flip/.test(p.opts[x]) - /flip/.test(p.opts[y]); });
  return no.concat(rest).slice(0, n).map(function (i, k) { return { to: b[i], say: (WHY[id] && WHY[id](p, i)) || (k ? '이것도 아니에요' : '이건 아니에요'), act: cross(b[i]) }; });
}
var BASE = {
  one: function (p, id) {
    var w = wrongs(p).length; if (!w) return '남은 하나를 눌러 보세요'; if (w > 6 || (id === 'odd' && w > 3)) return ODD(p);
    return strike(p, id, w > 1 ? w - 1 : 1).concat(w > 1 ? '둘 중에 어느 쪽일까요?' : '남은 하나를 눌러 보세요');
  },
  many: function (p, id) {
    var b = qa('.bt-o'), left = p.a.filter(function (i) { return !b[i].classList.contains('yes'); }), w = wrongs(p).length; if (left.length < 2) { if (!w) return '남은 하나를 눌러 보세요'; return strike(p, id, w > 2 ? w - 2 : w).concat(w > 2 ? '남은 것 중에 하나 더 있어요' : '남은 하나를 눌러 보세요'); }
    var n = Math.floor(left.length / 2), s = strike(p, id, w > 1 ? 1 : 0); mix(left).slice(0, n).forEach(function (i) { s.push({ to: b[i], say: YES[id] ? YES[id](p, i) : '이거예요', act: hit(b[i]) }); });
    return s.concat('이제 ' + CNT[left.length - n] + ' 개 남았어요. 찾아 보세요');
  },
  order: function (p) {
    var b = qa('.bt-o'), k = qa('.bt-o.yes').length, left = p.order.length - k; if (left < 2) return '마지막 하나예요. 눌러 보세요';
    var n = p.num ? Math.min(2, left - 1) : Math.max(1, Math.min(4, left - 3)), s = p.order.slice(k, k + n).map(function (i, j) { var t = lb(p, i); return { to: b[i], say: p.num ? (k + j ? '그다음은 “' : '맨 처음은 “') + t + '”' : j ? '' : '“' + t + '”부터 찾아볼게요', act: hit(b[i]) }; });
    return s.concat(p.num ? '그다음은 무엇일까요?' : '“' + lb(p, p.order[k + n]) + '”부터 이어서 눌러 보세요');
  },
  pad: function (p) { // 앞의 숫자부터 하나씩 눌러 줘요
    var t = plain(q1('.bt-ans').textContent), ok = p.a.indexOf(t) === 0 && t.length < p.a.length ? t.length : 0, s = [], B2 = function (n) { return q1('.bt-pad [data-n="' + n + '"]'); }, j;
    if (p.a.length - ok < 2) return '숫자 하나만 더 누르면 돼요';
    for (j = 0; j < t.length - ok; j++) s.push({ to: B2('x'), say: j ? '' : '먼저 지울게요', act: hit(B2('x')) });
    s.push({ to: B2(p.a[ok]), say: (ok ? '그다음 숫자는 ' : '첫 숫자는 ') + nj(p.a[ok], '이에요', '예요'), act: hit(B2(p.a[ok])) }); return s.concat('다음 숫자는 무엇일까요?');
  },
  link: function (p) {
    var ls = qa('.l').filter(function (x) { return !x.classList.contains('set'); }), n = ls.length; if (n < 2) return '남은 짝을 이어 보세요'; var s = [];
    mix(ls).slice(0, n > 3 ? 2 : 1).forEach(function (l, j) { var i = l.dataset.i, r = q1('.r[data-i="' + i + '"]'); s.push({ to: l, say: '“' + p.left[i] + '”…', act: hit(l) }, { to: r, say: '“' + p.right[i] + '”!', act: hit(r) }); }); return s.concat('나머지도 이어 보세요');
  },
  ox: function (p) {
    var c = B.at(), left = p.cards.length - c; if (left < 2) return '마지막 한 장이에요. 직접 해 보세요';
    var s = []; range(Math.min(2, left - 1)).forEach(function (j) { var k = p.cards[c + j], col = CNAME[(k.h.match(/#[0-9A-F]{6}/) || [])[0]], t = plain(k.h); s.push({ to: q1('.bt-card'), say: '글자는 “' + t + '”, 칠한 색은 ' + col }, { to: q1(k.a ? '.o' : '.x'), say: k.a ? '둘이 같으니 O' : '둘이 다르니 X', act: hit(q1(k.a ? '.o' : '.x')) }); }); return s.concat('다음 글자도 읽고, 색을 보세요');
  },
  pair: function (p) {
    var b = qa('.bt-cardb'), rest = range(b.length).filter(function (i) { return !b[i].classList.contains('yes'); }), up = rest.filter(function (i) { return b[i].classList.contains('open'); }), n = rest.length / 2; if (n < 2) return '마지막 짝이에요. 직접 뒤집어 보세요';
    var seen = {}, s = [], ps = up.concat(mix(rest.filter(function (i) { return up.indexOf(i) < 0; }))), t = n > 4 ? 2 : 1, i;
    for (i = 0; i < ps.length && t; i++) { var c = p.cards[ps[i]]; if (seen[c]) continue; seen[c] = 1; t--; var m = rest.filter(function (k) { return k !== ps[i] && p.cards[k] === c; })[0]; if (up.indexOf(ps[i]) < 0) s.push({ to: b[ps[i]], say: '하나를 뒤집어 볼게요', act: hit(b[ps[i]]) }); s.push({ to: b[m], say: '같은 그림이 여기 있었네요', act: hit(b[m]) }); } return s.concat('나머지 짝도 찾아 보세요');
  },
  light: function (p) {
    var g = ['빨강', '파랑', '초록', '노랑'], l = qa('.bt-lt'); B.lightZero();
    return p.seq.map(function (c, i) { return { to: l[c], say: (i ? '그다음 ' : '먼저 ') + g[c], act: function () { B.flash(c, 700); }, w: 900 }; }).concat('손가락이 누른 차례대로 눌러 보세요');
  },
  maze: function (p) { // 집까지 가는 길의 앞쪽 절반만
    var N = p.N, D = [[0, -1], [1, 0], [0, 1], [-1, 0]], A = B.mazeAt(), x = A[0], y = A[1], Q = [[N - 1, N - 1]], dist = {}, ds = [], e; dist[(N - 1) + ',' + (N - 1)] = 0;
    while (Q.length) { e = Q.shift(); D.forEach(function (d, k) { var n = [e[0] + d[0], e[1] + d[1]]; if (!p.w[e[1] * N + e[0]][k] && dist[n] === undefined) { dist[n] = dist[e] + 1; Q.push(n); } }); }
    while (x !== N - 1 || y !== N - 1) { var d = range(4).filter(function (k) { return !p.w[y * N + x][k] && dist[[x + D[k][0], y + D[k][1]]] < dist[[x, y]]; })[0], w; ds.push(d); do { x += D[d][0]; y += D[d][1]; w = p.w[y * N + x]; } while (!w[d] && w[0] + w[1] + w[2] + w[3] === 2 && !(x === N - 1 && y === N - 1)); }
    if (ds.length < 2) return '한 번만 더 누르면 집이에요'; var nm = ['위쪽', '오른쪽', '아래쪽', '왼쪽'];
    return ds.slice(0, Math.min(5, Math.ceil((ds.length - 1) / 2))).map(function (k) { var b = q1('.bt-arrows [data-i="' + k + '"]'); return { to: b, say: '길이 난 ' + nm[k] + '으로', act: hit(b) }; }).concat('여기서부터 집을 찾아가 보세요');
  }
};
function ODD(p) { // 다른 하나 찾기: 없는 줄부터 지워요
  var b = qa('.bt-o'), r = Math.floor(p.a[0] / 4), rows = range(b.length / 4).filter(function (k) { return k !== r && !b[k * 4].classList.contains('out'); });
  return mix(rows).slice(0, rows.length > 1 ? rows.length - 1 : 1).map(function (k, j) { return { to: b[k * 4], then: b[k * 4 + 3], say: j ? '이 줄에도 없어요' : '이 줄은 모두 같은 쪽을 봐요', act: function () { for (var i = 0; i < 4; i++) cross(b[k * 4 + i])(); } }; }).concat(rows.length > 1 ? '남은 두 줄에 숨어 있어요' : '남은 한 줄에 숨어 있어요');
}
/* 처음 한 번은 그 문제에 맞게 풀이 순서를 보여 줘요. 여기 없는 종류는 위의 BASE대로 해요 */
var FIRST = {
  date: function (p, q) {
    var d = new Date(), t = q1('.bt-q'), y = d.getFullYear(), now = '오늘은 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일이에요';
    if (/요일/.test(q)) return [{ to: t, say: '어제는 ' + '일월화수목금토'[(d.getDay() + 6) % 7] + '요일이었어요' }, '그럼 오늘은 무슨 요일일까요?'];
    if (/내일/.test(q)) return [{ to: t, say: now }, '여기에 하루를 더하면 며칠일까요?']; if (/어제/.test(q)) return [{ to: t, say: now }, '여기서 하루를 빼면 며칠일까요?'];
    if (/년 전/.test(q)) return [{ to: t, say: '올해는 ' + y + '년이에요' }, y + '에서 ' + nj(parseInt(q, 10), '을', '를') + ' 빼면 몇일까요?']; if (/올해/.test(q)) return [{ to: t, say: '작년은 ' + (y - 1) + '년이었어요' }, '그럼 올해는 몇 년도일까요?'];
  },
  season: function (p, q) { if (!/낱말/.test(q)) return; var w = qa('.bt-words span'); return [{ to: w[0], say: '“' + w[0].textContent + '”' }, { to: w[1], say: '“' + w[1].textContent + '”… 언제일까요?' }].concat(BASE.one(p, 'x')); },
  cal: function (p, q) {
    var m = q.match(/의 (\S+) 번째 (\S)요일/), n = NTHW.indexOf(m[1]), w = '일월화수목금토'.indexOf(m[2]), c = qa('.bt-cal td.w' + w), s = [{ to: q1('.bt-cal th.w' + w), say: '먼저 “' + m[2] + '”을 찾아요'.replace('을', hasEnd(m[2]) ? '을' : '를'), act: function () { q1('.bt-cal th.w' + w).classList.add('bt-mk'); } }];
    c.slice(0, n).forEach(function (e, i) { s.push({ to: e, say: NTHW[i] + ' 번째', act: function () { e.classList.add('bt-mk'); } }); }); return s.concat(n ? '그다음 칸이 ' + m[1] + ' 번째예요. 며칠일까요?' : '바로 아래 첫 숫자는 며칠일까요?');
  },
  clock: function (p) {
    var r = lb(p, p.a[0]).match(/(\d+)시(?: (\d+)분)?/), h = r[1], m = +(r[2] || 0), sv = q1('.bt-fig svg'), l = qa('.bt-fig line'), at = function (e) { return function () { return onSvg(sv, +e.getAttribute('x2'), +e.getAttribute('y2')); }; };
    return [{ to: at(l[0]), say: '짧은 바늘은 ' + (m ? nj(h, '을', '를') + ' 지났어요' : nj(h, '을', '를') + ' 가리켜요') + '. ' + h + '시!' }, { to: at(l[1]), say: '긴 바늘은 ' + nj(m / 5 || 12, '을', '를') + ' 가리켜요' }, m ? '숫자 하나에 5분이면, ' + nj(m / 5, '은', '는') + ' 몇 분일까요?' : '12를 가리키면 딱 그 시예요. 몇 시일까요?'];
  },
  fill: function (p) { return [{ to: q1('.bt-side .bt-e'), say: '이 그림의 이름은 무엇일까요?', w: 2200 }].concat(BASE.one(p, 'fill')); },
  chain: function (p) { var e = q1('.bt-chain b'), s = BASE.one(p, 'chain'); s[s.length - 1] = '“' + e.textContent + '”' + ro(e.textContent).slice(1) + ' 이어지는 것은 어느 쪽일까요?'; return [{ to: e, say: '끝 글자가 “' + e.textContent + '”' + (hasEnd(e.textContent) ? '이에요' : '예요') }].concat(s); },
  shadow: function (p) { var s = BASE.one(p, 'shadow'); s[s.length - 1] = '보는 쪽까지 같은 것은 어느 쪽일까요?'; return s; },
  short: function (p) { var v = p.say.match(/[\d,]+원/g); var t = 0, b = qa('.bt-money span'), s = b.map(function (e, i) { t += +e.textContent.replace(/,/g, ''); return { to: e, say: won(t), w: i === b.length - 1 ? 1300 : 420, act: function () { e.classList.add('bt-mk'); } }; }); return s.concat([{ to: q1('.bt-shop b'), say: '가진 돈은 ' + v[1] + ', 물건은 ' + v[0] }, v[0] + '에서 ' + v[1] + '을 빼면 얼마일까요?']); },
  change: function (p) { var v = p.say.match(/[\d,]+원/g), r = qa('.bt-bill2 div'), n = r.length; return [{ to: r[0], say: '물건 값을 모두 더해 볼게요' }].concat(r.slice(1, n - 1).map(function (e, i) { return { to: e, say: i === n - 3 ? '모두 ' + v[1] + '이에요' : '여기도 더하고' }; }), [{ to: r[n - 1], say: '낸 돈은 ' + v[0] + '이에요' }, v[0] + '에서 ' + v[1] + '을 빼면 얼마일까요?']); },
  addsub: function (p) {
    var m = p.say.match(/(\d+) ([+−]) (\d+)/), a = +m[1], b = +m[3], pl = m[2] === '+', T = b - b % 10, O = b % 10, f = q1('.bt-big'), k = pl ? (10 - a % 10) % 10 : a % 10, one, rest, s = pl ? 1 : -1;
    if (T && O) { one = T; rest = O; } else if (!T && k && k < O) { one = k; rest = O - k; } else return [{ to: f, say: '손가락을 하나씩 꼽아 보세요' }, { to: f, say: a + (pl ? ' 다음은 ' : ' 앞은 ') + nj(a + s, '이에요', '예요') }, pl ? a + '에서 ' + b + '만큼 더 세면 몇일까요?' : a + '에서 ' + b + '만큼 거꾸로 세면요?'];
    return [{ to: f, say: nj(b, '을', '를') + ' ' + nj(one, '과', '와') + ' ' + nj(rest, '으로', '로').replace(/([178])으로$/, '$1로') + ' 나눠요' }, { to: f, say: a + (pl ? ' 더하기 ' : ' 빼기 ') + nj(one, '은', '는') + ' ' + (a + s * one) }, (a + s * one) + (pl ? '에 ' : '에서 ') + nj(rest, '을', '를') + (pl ? ' 더하면 몇일까요?' : ' 빼면 몇일까요?')];
  },
  run: function (p) {
    var n = p.say.split('=')[0].match(/[+−]?\s?\d+/g).map(function (x) { return +x.replace('−', '-').replace(/\s/g, '').replace('+', ''); }), c = qa('.bt-run span'), v = n[0], s = [], say = function (a, d) { return a + (d > 0 ? ' 더하기 ' : ' 빼기 ') + nj(Math.abs(d), '은', '는') + ' '; };
    n.slice(1, -1).forEach(function (d, i) { var t = v + d; s.push({ to: c[i + 1], say: say(v, d) + t, act: function () { c[i + 1].textContent = t; c[i + 1].classList.remove('q'); } }); v = t; }); return s.concat(say(v, n[n.length - 1]) + '몇일까요?');
  },
  sum: function (p) {
    var v = p.say.match(/\d+/g).map(Number), b = qa('.bt-o'); if (p.kind === 'one') return [{ to: q1('.bt-big'), say: v[0] + ' 더하기 ' + nj(v[1], '은', '는') + ' ' + nj(v[0] + v[1], '이에요', '예요') }, v[3] + '에서 ' + nj(v[0] + v[1], '을', '를') + ' 빼면 몇일까요?'];
    if (qa('.bt-o.yes').length) return; var i = p.a[rnd(2)], x = +lb(p, i); return [{ to: b[i], say: '먼저 ' + nj(x, '을', '를') + ' 골라 볼게요', act: hit(b[i]) }, v[2] + '에서 ' + nj(x, '을', '를') + ' 빼면 몇일까요?'];
  },
  rule: function (p, q) {
    var c, s = [], L; if (/올 수/.test(q)) { c = qa('.bt-run span'); var n = c.slice(0, 4).map(function (e) { return +e.textContent; }), d = n[1] - n[0]; return [{ to: c[1], say: n[0] + '에서 ' + nj(n[1], '은', '는') + ' ' + d + '만큼 커졌어요' }, { to: c[2], say: n[1] + '에서 ' + n[2] + '도 ' + d + '만큼 커졌어요' }, { to: c[3], say: '여기도 똑같아요' }, n[3] + '보다 ' + d + '만큼 큰 수는 몇일까요?']; }
    if (/화살표/.test(q)) { c = qa('.bt-fig .bt-ar'); L = c.map(function (e) { return +e.style.transform.match(/-?\d+/)[0]; }); var t = L[1] - L[0]; return [{ to: c[0], say: '여기서 시작해요' }, { to: c[1], say: t < 0 ? '왼쪽으로 돌았어요' : t < 60 ? '오른쪽으로 조금 돌았어요' : '오른쪽으로 돌았어요' }, { to: c[2], say: '똑같이 한 번 더 돌았어요' }, '한 번 더 돌면 어느 쪽을 볼까요?']; }
    if (/점들/.test(q)) return qa('.bt-seq>span').slice(0, 3).map(function (e, i) { return { to: qa('circle', e)[0], say: ['이 색 점만 따라가 볼게요', '여기로 옮겨 갔어요', '또 이렇게 돌았어요'][i] }; }).concat('다음에는 이 점이 어디로 갈까요?');
    c = qa('.bt-seq>span').slice(0, 7); var h = c.map(function (e) { return e.innerHTML; }); for (L = 2; L < 5; L++) if (range(7 - L).every(function (i) { return h[i] === h[i + L]; })) break;
    range(L * 2 > 7 ? 7 : L * 2).forEach(function (i) { s.push({ to: c[i], say: i === 0 ? '여기부터' : i === L - 1 ? '여기까지가 한 묶음이에요' : i === L ? '여기부터 똑같이 되풀이돼요' : '', act: function () { c[i].classList.add(i < L ? 'g1' : 'g2'); } }); }); return s.concat('? 자리에는 무엇이 올까요?');
  },
  rope: function (p) { var b = qa('.bt-o'), n = b.map(function (e) { return e.querySelector('path').getAttribute('d').match(/V/g).length; }); return wrongs(p).sort(function (x, y) { return n[x] - n[y]; }).slice(0, 2).map(function (i) { return { to: b[i], say: '이 끈은 위아래로 ' + CNT[n[i]] + ' 번 지나가요', act: function () { badge(b[i], n[i]); } }; }).concat('남은 끈도 세어 보세요'); },
  area: function (p) {
    var b = qa('.bt-o'), n = b.map(function (e) { return qa('rect', e).length; }), s = []; wrongs(p).sort(function (x, y) { return n[x] - n[y]; }).slice(0, 2).forEach(function (i, j) { qa('rect', b[i]).forEach(function (r, k, l) { s.push({ to: r, say: k === l.length - 1 ? '이 천은 ' + CNT[n[i]] + ' 조각이에요' : k || j ? '' : '조각을 하나씩 세어요', w: k === l.length - 1 || !(k || j) ? 0 : 130, act: function () { r.setAttribute('fill', '#fff'); if (k === l.length - 1) badge(b[i], n[i]); } }); }); }); return s.concat('남은 천도 세어 보세요');
  },
  path: function (p) {
    var b = qa('.bt-o'), g = qa('.bt-fig path'), sv = q1('.bt-fig svg'), n = g.map(function (e) { return Math.round(e.getTotalLength() / 26); }), i = wrongs(p).sort(function (x, y) { return n[x] - n[y]; })[0], s = [], c = plain(b[i].textContent); c = { '빨강': '빨간', '파랑': '파란' }[c] || c + '색';
    range(n[i]).forEach(function (k) { s.push({ to: function () { var q = g[i].getPointAtLength((k + .5) * 26); return onSvg(sv, q.x, q.y); }, say: k ? '' : c + ' 길을 세어 볼게요', tap: 1, w: k ? 130 : 0 }); }); s.push({ to: b[i], say: c + ' 길은 ' + n[i] + '칸이에요', act: function () { badge(b[i], n[i]); } }); return s.concat('다른 길도 칸을 세어 보세요');
  },
  behind: function (p, q) {
    var up = /맨 위/.test(q), g = [].slice.call(q1('.bt-fig svg').children), b = qa('.bt-o'), fl = function (e) { return e.getAttribute('fill'); }, c = function (e) { var r = e.getBBox(); return [r.x + r.width / 2, r.y + r.height / 2]; }, sv = q1('.bt-fig svg'), s = [];
    var n_ = 0; (up ? [0, 1, 2] : [3, 2, 1]).forEach(function (j) { var k = up ? j + 1 : j - 1, A = c(g[j]), Z = c(g[k]), o = b.filter(function (x) { return fl(x.querySelector('svg').firstElementChild) === fl(g[j]); })[0]; if (!o || o.classList.contains('out') || n_ >= Math.min(2, wrongs(p).length - 1)) return; n_++; s.push({ to: function () { return onSvg(sv, (A[0] + Z[0]) / 2, (A[1] + Z[1]) / 2); }, say: up ? '여기를 보세요. 옆 그림에 가려졌어요' : '여기를 보세요. 옆 그림을 가렸어요' }, { to: o, say: '그러니 이건 맨 ' + (up ? '위' : '아래') + '가 아니에요', act: cross(o) }); }); return s.concat('둘 중에 어느 쪽일까요?');
  },
  stick: function (p, q) {
    var n = /두 번째/.test(q) ? 2 : 3, g = qa('.bt-fig g'), b = qa('.bt-o'), s = []; range(n - 1).forEach(function (k) { var r = g[3 - k].firstElementChild, o = b.filter(function (x) { return x.querySelector('.bt-dot').style.background.replace(/\s/g, '') === rgb(r.getAttribute('fill')); })[0], t = COL.filter(function (c) { return c[1] === r.getAttribute('fill'); })[0][0]; s.push({ to: function () { return mid(r); }, say: k ? '바로 아래에 ' + t + '. 두 번째예요' : '안 가려진 ' + t + '이 맨 위예요'.replace(/^이/, hasEnd(t) ? '이' : '가') }); if (o && b.length > 3) s.push({ to: o, say: '', act: cross(o) }); }); // 쉬움에서는 그 보기가 없을 수 있어요 return s.concat('그 바로 아래 막대는 무슨 색일까요?');
  },
  count: function (p) { var e = qa('.bt-count span').filter(function (x) { return x.textContent === p.e; }), n = Math.max(2, e.length - 3); return e.slice(0, n).map(function (x, i) { return { to: x, say: i ? i === n - 1 ? '여기까지 ' + CNT[n] + ' 개예요' : '' : '하나씩 짚으며 세어요', act: function () { x.classList.add('bt-mk'); } }; }).concat(CNT[n] + ' 개 다음부터 이어서 세어 보세요'); }
};
function rgb(h) { return 'rgb(' + [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }).join(',') + ')'; }
B.demo = function (foot, end) { // 손가락을 움직여요. 풀어 줄 것이 없으면 그 까닭을 글로 돌려줘요
  if (B.busy || !B.host || !B.host.isConnected) return '';
  var host = B.host, p = B.step, id = B.cur.type.id, my = gen, list; if (p.kind === 'memo') return '문제가 나오면 쓸 수 있어요';
  var make = function () { var f = B.used ? null : FIRST[id]; return (f && f(p, plain(p.q))) || BASE[p.kind](p, id); };
  if (B.ready && !B.ready()) list = null; else { list = make(); if (typeof list === 'string') return list; }
  B.busy = 1; var app = host.parentNode, sh = document.createElement('div'), hd = document.createElement('div'), say = document.createElement('div');
  sh.className = 'bt-shield'; hd.className = 'bt-hand'; hd.innerHTML = '<i></i><span>👆</span>'; say.className = 'bt-say'; say.setAttribute('role', 'status'); hd.style.opacity = 0; [sh, say, hd].forEach(function (e) { app.appendChild(e); });
  var r = foot.getBoundingClientRect(); say.style.left = r.left + 'px'; say.style.width = r.width + 'px'; say.style.top = (r.top - 5) + 'px'; say.style.minHeight = (r.height + 7) + 'px';
  var tell = function (t) { say.textContent = t; say.style.fontSize = ''; var f = parseFloat(getComputedStyle(say).fontSize); while (say.offsetHeight > window.innerHeight - r.top + 2 && f > 13) say.style.fontSize = (f -= .5) + 'px'; };
  var ok = function () { return my === gen && host.isConnected; }, off = function () { B.busy = 0; [sh, hd].forEach(function (e) { e.remove(); }); };
  var go = function (i) {
    if (!ok()) { off(); say.remove(); return; } var s = list[i];
    if (typeof s === 'string') { // 남은 것은 직접: 무언가 누르면 글이 사라져요
      tell('👉 ' + s); say.classList.add('ask'); off(); var bye = function () { if (say.isConnected) say.remove(); document.removeEventListener('pointerdown', bye, true); }; setTimeout(function () { document.addEventListener('pointerdown', bye, true); }, 60); if (end) end(); return;
    }
    var xy = typeof s.to === 'function' ? s.to() : mid(s.to), w0 = hd.offsetWidth; hd.style.opacity = 1; hd.style.transform = 'translate(' + (xy[0] - w0 * .42) + 'px,' + (xy[1] - w0 * .06) + 'px)'; if (s.say) setTimeout(function () { if (ok()) tell(s.say); }, i ? 330 : 0); // 손가락이 닿을 즈음에 말해요
    var quick = !s.say && s.w; setTimeout(function () {
      if (!ok()) { off(); say.remove(); return; }
      if (s.then) { xy = mid(s.then); hd.style.transform = 'translate(' + (xy[0] - w0 * .42) + 'px,' + (xy[1] - w0 * .06) + 'px)'; }
      setTimeout(function () { if (!ok()) { off(); say.remove(); return; } hd.classList.remove('tap'); void hd.offsetWidth; hd.classList.add('tap'); if (s.act) s.act(); setTimeout(function () { go(i + 1); }, s.w || (s.say ? 650 + s.say.length * 62 : 330)); }, s.then ? 560 : 0);
    }, quick ? 330 : 620);
  };
  var from = Date.now(), wait = function () { if (!ok()) { off(); say.remove(); return; } if (B.ready && !B.ready() && Date.now() - from < 15000) { tell('먼저 잘 봐 두세요'); setTimeout(wait, 250); return; } if (!list) { list = make(); if (typeof list === 'string') list = [list]; } B.used++; go(0); };
  wait(); return true;
};
})();
