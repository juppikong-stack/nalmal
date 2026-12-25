/* 두뇌튼튼 낱말놀이 - 배경음악
   LIST에 있는 곡이 순서를 섞어 차례로 나와요. 곡을 빼려면 LIST에서 그 줄을 지우고 mp3 파일도 지우면 돼요.
   곡을 더하려면 mp3 파일을 같은 곳에 올리고 LIST에 한 줄을 더하면 돼요.
   모두 만든 사람이 자유롭게 쓰라고 내놓은 곡(CC0)이에요: 1·2·8 Rafael Krux / 3 Loyalty Freak Music / 5·7 Bryan Teoh / 9 Kevin MacLeod */
(function () {
  var LIST = [
    { id: 'bgm1', nm: '휘파람 우쿨렐레' },
    { id: 'bgm2', nm: '우쿨렐레 노래' },
    { id: 'bgm3', nm: '소풍 가는 길' },
    { id: 'bgm5', nm: '소소한 하루' },
    { id: 'bgm7', nm: '토끼 친구' },
    { id: 'bgm8', nm: '시골 장날' },
    { id: 'bgm9', nm: '분홍빛 오후' }
  ];
  var ctx = null, src = null, gain = null, buf = null, now = '', last = '', bag = [], mode = '', on = false, want = 0, live = [], from = 0, pos = 0, miss = 0;
  function get(id) { for (var i = 0; i < LIST.length; i++) if (LIST[i].id === id) return LIST[i]; return null; }
  function pick() { // 일곱 곡이 한 번씩 다 나온 뒤에 다시 섞고, 같은 곡이 바로 이어지지 않게 해요
    if (get(mode)) return mode;
    if (!bag.length) { bag = LIST.map(function (m) { return m.id; }); for (var i = bag.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = bag[i]; bag[i] = bag[j]; bag[j] = t; } if (bag.length > 1 && bag[bag.length - 1] === last) bag.unshift(bag.pop()); }
    return bag.pop();
  }
  function cut(sec) { // 소리 나는 것을 모두 찾아 확실히 멈춰요
    if (src) { pos = Math.max(0, ctx.currentTime - from); src.onended = null; } src = gain = null;
    live.splice(0).forEach(function (x) {
      try { x.g.gain.cancelScheduledValues(ctx.currentTime); x.g.gain.setTargetAtTime(0, ctx.currentTime, sec / 3 + 0.005); } catch (e) {}
      setTimeout(function () { try { x.g.gain.value = 0; x.g.disconnect(); } catch (e) {} try { x.s.stop(0); } catch (e) {} }, sec * 1000 + 60);
    });
  }
  function start(at) {
    src = ctx.createBufferSource(); src.buffer = buf; gain = ctx.createGain();
    gain.gain.setValueAtTime(0, ctx.currentTime); gain.gain.linearRampToValueAtTime(M.level, ctx.currentTime + 1);
    live.push({ s: src, g: gain }); src.connect(gain); gain.connect(ctx.destination); src.onended = function () { live = []; src = gain = null; pos = 0; if (on) song(pick()); };
    src.start(0, at); from = ctx.currentTime - at; miss = 0;
  }
  function song(id) {
    var me = ++want; now = last = id; pos = 0; buf = null;
    fetch('./' + id + '.mp3').then(function (r) { if (!r.ok) throw new Error('no file'); return r.arrayBuffer(); })
      .then(function (a) { return new Promise(function (ok, no) { ctx.decodeAudioData(a, ok, no); }); })
      .then(function (b) { if (me !== want) return; buf = b; if (on) start(0); })
      .catch(function () { if (me !== want) return; now = ''; if (on && ++miss < LIST.length && !get(mode)) song(pick()); else on = false; }); // 못 읽은 곡은 건너뛰어요
  }
  var M = window.MUSIC = {
    LIST: LIST, level: 0.4, get: get,
    playing: function () { return on ? now : ''; },
    play: function (c, m) { // m: 'mix'면 섞어서, 곡 이름표면 그 곡만 되풀이
      ctx = c; if (m !== mode) { mode = m; if (get(m) && m !== now) { cut(0.3); on = true; miss = 0; return song(m); } }
      if (on) return; on = true; miss = 0;
      if (src) return; if (buf && now) start(pos < buf.duration - 2 ? pos : 0); else song(now || pick()); // 멈췄던 곳부터 이어서
    },
    next: function (c) { ctx = c || ctx; cut(0.3); on = true; miss = 0; song(pick()); },
    stop: function (sec) { on = false; cut(sec == null ? 0.15 : sec); },
    vol: function (v) { M.level = v; if (gain) { gain.gain.cancelScheduledValues(ctx.currentTime); gain.gain.setTargetAtTime(v, ctx.currentTime, 0.15); } }
  };
})();
