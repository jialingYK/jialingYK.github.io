(() => {
  const $ = id => document.getElementById(id);
  const canvas = $('screen'), stage = $('stage'), status = $('status');
  const asked = new URLSearchParams(location.search).get('lang');
  const kept = (() => { try { return localStorage.getItem('lift.lang'); } catch { return null; } })();
  const lang = [asked, kept].find(v => v === 'en' || v === 'zh') ?? (navigator.language.startsWith('zh') ? 'zh' : 'en');
  const text = {
    en: { title: 'Seven Nights', back: '← Back', other: '中文', full: 'Full screen', load: 'Waiting for the lift…', fail: 'The lift is stuck. Please reload the page.',
      help: 'Headphones on. Click or tap the buttons, or use the keys shown on them. Two players share one keyboard. Progress is saved in this browser.' },
    zh: { title: '七夜', back: '← 返回', other: 'English', full: '全屏', load: '正在等电梯…', fail: '电梯卡住了，请刷新页面。',
      help: '建议戴耳机。点画面上的按钮，或按按钮上标的键。双人玩时共用一个键盘。进度保存在这个浏览器里。' },
  }[lang];
  if (matchMedia('(pointer: coarse)').matches) text.help = lang === 'zh' ? '建议戴耳机，把手机横过来玩。进度保存在这个浏览器里。' : 'Headphones on. Turn your phone sideways for a bigger picture. Progress is saved in this browser.';
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.title = text.title;
  $('back').textContent = text.back; $('lang').textContent = text.other; $('full').textContent = text.full; $('help').textContent = text.help; status.textContent = text.load;
  canvas.setAttribute('aria-label', text.title);
  const read = key => { try { return localStorage.getItem(key) ?? ''; } catch { return ''; } };
  $('lang').onclick = () => {
    const next = lang === 'zh' ? 'en' : 'zh';
    try { localStorage.setItem('lift.lang', next); } catch { /* private window */ }
    location.search = '?lang=' + next;
  };
  if (document.documentElement.requestFullscreen) $('full').onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
  else $('full').hidden = true;

  const art = ['hall', 'annex', 'neighbors', 'uninvited', 'people', 'ghost'];
  const picture = name => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok([name + '.png', i]); i.onerror = no; i.src = `art/${name}.webp`; });
  const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });

  Promise.all([Promise.all(art.map(picture)), script(`lift-${lang}.js`)])
    .then(([pictures]) => Lift({ canvas, art: Object.fromEntries(pictures), leave: () => { location.href = $('back').href; } }))
    .then(start)
    .catch(e => { console.error(e); status.textContent = text.fail; });

  function start(game) {
    game.ccall('boot', null, ['number', 'string', 'number'], [crypto.getRandomValues(new Uint32Array(1))[0], read('lift.story'), Number(read('lift.catalog')) || 0]);
    window.lift = game;
    status.textContent = '';
    let shape = '';
    const fit = () => {
      const main = document.querySelector('main'), ratio = canvas.width / canvas.height;
      const w = Math.min(main.clientWidth - 16, main.clientHeight * ratio, 720 * ratio);
      stage.style.width = canvas.style.width = `${Math.floor(w)}px`; canvas.style.height = `${Math.floor(w / ratio)}px`;
      game._two_panes(innerWidth >= 900 && innerWidth > innerHeight ? 1 : 0);
    };
    addEventListener('resize', fit);

    const spot = e => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * canvas.width / 2, (e.clientY - r.top) / r.height * 320].map(Math.floor); };
    const point = kind => e => { if (kind && e.button > 0) return; game._pointer(e.pointerId, kind, ...spot(e)); canvas.classList.toggle('hot', !!game._hovering()); };
    canvas.addEventListener('pointermove', point(0));
    canvas.addEventListener('pointerdown', e => { wake(); canvas.setPointerCapture(e.pointerId); canvas.focus({ preventScroll: true }); point(1)(e); });
    canvas.addEventListener('pointerup', e => { point(2)(e); if (e.pointerType !== 'mouse') game._pointer(e.pointerId, 0, -1, -1); });
    canvas.addEventListener('pointercancel', point(3));
    canvas.addEventListener('contextmenu', e => e.preventDefault());

    const special = { ArrowLeft: 1001, ArrowRight: 1002, ArrowUp: 1003, ArrowDown: 1004, Enter: 13, Escape: 27, Space: 32, Tab: 9 };
    const code = e => special[e.code] ?? (/^Key[A-Z]$/.test(e.code) ? e.code.charCodeAt(3) + 32 : /^(Digit|Numpad)[0-9]$/.test(e.code) ? e.code.at(-1).charCodeAt(0) : 0);
    addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('a,button') || e.shiftKey && e.code === 'Tab') return;
      const k = code(e); if (!k) return;
      if (k === 9 && !game._on_title()) return;
      e.preventDefault(); wake(); if (!e.repeat) game._key(k);
    });
    addEventListener('keyup', e => game._key_up(code(e)));
    const attend = () => game._focus(document.hasFocus() && !document.hidden ? 1 : 0);
    addEventListener('blur', attend); addEventListener('focus', attend); document.addEventListener('visibilitychange', attend);

    let audio = null;
    function wake() {
      if (audio) { if (audio.state === 'suspended') audio.resume(); return; }
      const Context = window.AudioContext ?? window.webkitAudioContext; if (!Context) return;
      audio = new Context({ sampleRate: 48000 });
      const node = audio.createScriptProcessor(2048, 1, 1);
      node.onaudioprocess = e => { const at = game._sound(2048) >> 2; e.outputBuffer.getChannelData(0).set(game.HEAPF32.subarray(at, at + 2048)); };
      node.connect(audio.destination);
    }
    let last = 0;
    const loop = now => {
      requestAnimationFrame(loop);
      if (now - last < 30) return;
      last = now; game._frame(now);
      const next = canvas.width + 'x' + canvas.height; if (next !== shape) { shape = next; fit(); }
    };
    fit(); requestAnimationFrame(loop);
  }
})();
