// ===== Волшебное письмо =====
{
  // ТВОЁ ПИСЬМО: пиши между косыми кавычками ` `, можно с новых строк
  const LETTER = `Камила,

с новым годом!

Спасибо за каждый день рядом. С тобой даже самые обычные вещи становятся особенными.

Я тебя очень сильно люблю. Спасибо тебе за все моменты, которые были у нас в старом году. Надеюсь, что в новом году будет еще больше
наших ярких моментов. Этот год я желаю провести вместе с тобой. Как и последущие. Как и всю свою жизнь.

Пусть этот год будет нашим.

Люблю тебя.

P.S. Я скоро приеду, жди :)`;

  const style = document.createElement('style');
  style.textContent = `
    #letter { position: fixed; inset: 0; z-index: 5; margin: 0; padding: 0; width: 100%; max-width: none; border: 0;
      border-radius: 0; animation: none; backdrop-filter: none; -webkit-backdrop-filter: none;
      background: radial-gradient(circle at 50% 40%, #5a1531, #1c0614 60%, #07020a);
      user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
    #sound { z-index: 10; }
    #letter { box-shadow: none; }
    .confetti { z-index: 20; }
    #ldust { pointer-events: none; z-index: 3; }
    #lscene { position: absolute; left: calc(50% - 150px); top: 34%; width: 300px; height: 200px; perspective: 900px;
      animation: lfloat 2.4s ease-in-out infinite alternate; transition: transform .2s, top 1s, opacity 1s; }
    @keyframes lfloat { to { translate: 0 -12px; } }
    #lcard { position: absolute; inset: 0; transform-style: preserve-3d; transition: transform 1.2s cubic-bezier(.3,1.3,.5,1); }
    #lcard.turned { transform: rotateY(180deg); }
    .lface { position: absolute; inset: 0; border-radius: 10px; backface-visibility: hidden; -webkit-backface-visibility: hidden;
      box-shadow: 0 25px 40px rgba(0,0,0,.6); }
    .lfront { background: linear-gradient(135deg, #fbf0d9, #e5cfa3); border: 3px double #b8862f; box-sizing: border-box;
      color: #5a1531; font: 40px/190px 'Marck Script', cursive; }
    .lstamp { position: absolute; top: 12px; right: 12px; font: 30px/48px serif; width: 42px; background: #a5163f;
      border: 3px dotted #fbf0d9; }
    .lmark { position: absolute; top: 20px; right: 48px; font: 11px/46px sans-serif; width: 46px; border: 2px solid #5a153188;
      border-radius: 50%; rotate: -15deg; }
    .lback { transform: rotateY(180deg); background: #5c0b24; }
    .lback > div { position: absolute; }
    .lpeek { left: 16px; right: 16px; top: 14px; bottom: 12px; z-index: 2; background: #fbf0d9; transition: transform 1s .9s; }
    .lpocket { inset: 0; z-index: 3; border-radius: 10px; background: linear-gradient(20deg, #7d0f30, #c42a55);
      clip-path: polygon(0 0, 50% 58%, 100% 0, 100% 100%, 0 100%); }
    .lflap { left: 0; right: 0; top: 0; height: 64%; z-index: 4; background: linear-gradient(#e0557c, #a9193f);
      clip-path: polygon(0 0, 100% 0, 50% 100%); transform-origin: top; transition: transform .9s .2s, z-index 0s .7s; }
    .open .lflap { transform: rotateX(180deg); z-index: 1; }
    .open .lpeek { transform: translateY(-130px); }
    #lseal { left: 111px; top: 89px; width: 78px; height: 78px; z-index: 5; border-radius: 50%; touch-action: none; }
    #lseal::before { content: ''; position: absolute; inset: -9px; border-radius: 50%;
      background: conic-gradient(#ffd166 var(--p, 0%), rgba(255,255,255,.15) 0);
      -webkit-mask: radial-gradient(closest-side, transparent 85%, #000 87%); mask: radial-gradient(closest-side, transparent 85%, #000 87%); }
    #lseal svg { position: absolute; inset: 0; filter: drop-shadow(0 4px 5px rgba(0,0,0,.6)); }
    #lhint { position: absolute; left: 0; right: 0; top: 68%; font: 27px 'Marck Script', cursive; color: #ffe2a8; }
    #lsheet { position: absolute; left: 5%; right: 5%; top: 6%; bottom: 80px; overflow-y: auto; touch-action: pan-y;
      box-sizing: border-box; padding: 30px 24px; text-align: left; border-radius: 6px; color: #3a1424;
      font: 24px/34px 'Marck Script', cursive;
      background: radial-gradient(circle, #fff9ea, #f1dfb9);
      box-shadow: 0 0 0 6px #f1dfb9, 0 0 0 8px #b8862f, 0 0 60px rgba(255,190,90,.45);
      animation: lunfold 1.6s cubic-bezier(.2,.9,.3,1); }
    @keyframes lunfold { 0% { transform: perspective(900px) translateY(60px) rotateX(75deg) scale(.4); opacity: 0; clip-path: inset(40% -20px); }
      55% { opacity: 1; clip-path: inset(40% -20px); } 100% { clip-path: inset(-20px); } }
    .lw { display: inline-block; white-space: pre; }
    .lc { opacity: 0; }
    .lc.on { opacity: 1; animation: link 1s; }
    @keyframes link { from { opacity: 0; filter: blur(4px); color: #ffb020; text-shadow: 0 0 12px #ffd166; } }
    #lquill { position: absolute; font-size: 28px; pointer-events: none; transition: left .08s, top .08s; }
    #lheart { display: block; width: 90px; margin: 10px auto 0; }
    #lheart path { fill: none; stroke: #b01843; stroke-width: 3; stroke-linecap: round; stroke-dasharray: 320;
      animation: ldraw 2.5s ease-in-out; }
    @keyframes ldraw { from { stroke-dashoffset: 320; } }
    #toLetter { position: fixed; z-index: 10; left: 8%; bottom: 12px; width: 68%; }`;
  document.head.appendChild(style);

  const wax = `<svg viewBox="0 0 100 100"><defs><radialGradient id="lwax" cx=".35" cy=".3">
    <stop offset="0" stop-color="#ffdf8a"/><stop offset=".55" stop-color="#c8891d"/><stop offset="1" stop-color="#6e4205"/></radialGradient></defs>
    <path fill="url(#lwax)" d="M50 3C62 1 67 11 78 14S98 29 94 41S100 62 91 72S83 93 68 91S49 101 38 94S14 91 11 77S-1 58 6 47S5 24 19 18S37 1 50 3Z"/>
    <circle cx="50" cy="50" r="32" fill="none" stroke="#7a4a08" stroke-width="3"/>
    <text x="50" y="68" text-anchor="middle" font-family="Marck Script, cursive" font-size="50" fill="#6e4205">К</text></svg>`;

  const screen = document.createElement('div');
  screen.className = 'screen hidden';
  screen.id = 'letter';
  screen.innerHTML = `<canvas id="ldust"></canvas>
    <div id="lscene"><div id="lcard">
      <div class="lface lfront">Для Камилы<span class="lstamp">🎄</span><span class="lmark">31.12</span></div>
      <div class="lface lback"><div style="inset:0"></div><div class="lpeek"></div><div class="lpocket"></div>
        <div class="lflap"></div><div id="lseal">${wax}</div></div>
    </div></div>
    <p id="lhint">Тебе письмо. Коснись его ✨</p>`;
  document.body.appendChild(screen);

  const $ = s => screen.querySelector(s);
  const canvas = $('#ldust'), ctx = canvas.getContext('2d');
  const scene = $('#lscene'), card = $('#lcard'), seal = $('#lseal'), hint = $('#lhint');
  const tg = window.Telegram?.WebApp;
  const haptic = power => tg?.HapticFeedback?.impactOccurred(power);
  const rand = (a, b) => a + Math.random() * (b - a);
  let w, h, items = [], audio, storm = false, running = false;

  // звуки: шорох бумаги, треск воска и колокольчики (молчат, если музыка выключена)
  const muted = () => !audio || document.getElementById('music').paused;
  function rustle(length, freq, volume) {
    if (muted()) return;
    const buffer = audio.createBuffer(1, audio.sampleRate * length, audio.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / data.length);
    const source = audio.createBufferSource(), filter = audio.createBiquadFilter(), gain = audio.createGain();
    source.buffer = buffer;
    filter.type = 'bandpass';
    filter.frequency.value = freq;
    gain.gain.value = volume;
    source.connect(filter).connect(gain).connect(audio.destination);
    source.start();
  }
  function chime() {
    if (muted()) return;
    [1047, 1319, 1568, 2093].forEach((freq, i) => {
      const tone = audio.createOscillator(), gain = audio.createGain(), t = audio.currentTime + i * 0.15;
      tone.frequency.value = freq;
      gain.gain.setValueAtTime(0.15, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 1.5);
      tone.connect(gain).connect(audio.destination);
      tone.start(t);
      tone.stop(t + 1.5);
    });
  }

  // золотая пыль, лепестки роз и сердечки
  function spawn(type, x = rand(0, w), y = rand(0, h)) {
    const burst = type === 'heart';
    items.push({ type, x, y, size: type === 'petal' ? rand(7, 14) : rand(1, 4), a: rand(0, 7),
      vx: burst ? rand(-4, 4) : rand(-0.4, 0.4), vy: burst ? rand(-6, 1) : type === 'petal' ? rand(1, 2.5) : rand(-0.5, -0.1) });
  }
  function draw() {
    requestAnimationFrame(draw);
    if (!canvas.clientWidth) return;
    ctx.clearRect(0, 0, w, h);
    if (Math.random() < (storm ? 0.35 : 0.04)) spawn('petal', rand(0, w), -20);
    items = items.filter(p => {
      p.a += 0.03;
      p.x += p.vx + (p.type === 'petal' ? Math.sin(p.a) : 0);
      p.y += p.vy;
      if (p.type === 'gold') {
        if (p.y < 0) p.y = h;
        ctx.globalAlpha = 0.35 + 0.35 * Math.sin(p.a * 2);
        ctx.fillStyle = '#ffd98a';
        ctx.shadowColor = '#ffb020'; ctx.shadowBlur = 12;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, 7); ctx.fill();
        ctx.shadowBlur = 0;
        return true;
      }
      ctx.globalAlpha = 0.9;
      if (p.type === 'heart') {
        p.vy += 0.12;
        ctx.font = p.size * 6 + 'px serif';
        ctx.fillText('❤️', p.x, p.y);
      } else {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.a);
        ctx.scale(Math.cos(p.a * 2), 1);  // лепесток кувыркается в воздухе
        ctx.fillStyle = p.size > 10 ? '#c4164a' : '#f0668c';
        ctx.beginPath();
        ctx.moveTo(0, p.size);
        ctx.bezierCurveTo(-p.size * 1.4, 0, -p.size * 0.6, -p.size, 0, -p.size * 0.5);
        ctx.bezierCurveTo(p.size * 0.6, -p.size, p.size * 1.4, 0, 0, p.size);
        ctx.fill();
        ctx.restore();
      }
      return p.y < h + 30;
    });
  }

  // наклон конверта: пальцем или поворотом телефона
  const tilt = (x, y) => scene.style.transform = `perspective(900px) rotateY(${x * 22}deg) rotateX(${-y * 22}deg)`;
  screen.addEventListener('pointermove', e => tilt(e.clientX / w - 0.5, e.clientY / h - 0.5));
  if (tg?.isVersionAtLeast?.('8.0')) {
    tg.onEvent('deviceOrientationChanged', () =>
      tilt(tg.DeviceOrientation.gamma * 0.7, (tg.DeviceOrientation.beta - 0.8) * 0.7));
  }

  screen.addEventListener('pointerdown', e => {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    for (let i = 0; i < 6; i++) spawn('heart', e.clientX, e.clientY);
  });

  // 1. переворачиваем конверт
  card.onclick = () => {
    if (card.classList.contains('turned')) return;
    card.classList.add('turned');
    rustle(0.6, 1800, 0.5);
    hint.textContent = 'Удерживай печать 💛';
  };

  // 2. удерживаем печать
  let hold = null, progress = 0, broken = false;
  seal.onpointerdown = e => {
    if (broken || !card.classList.contains('turned')) return;
    seal.setPointerCapture(e.pointerId);
    hold = setInterval(() => {
      progress += 4;
      seal.style.setProperty('--p', progress + '%');
      seal.style.scale = 1 - progress / 800;
      seal.style.rotate = rand(-1, 1) * progress / 15 + 'deg';
      if (progress % 20 === 0) haptic('light');
      if (progress >= 100) crack();
    }, 50);
  };
  seal.onpointerup = seal.onpointercancel = () => {
    clearInterval(hold);
    if (broken) return;
    progress = 0;
    seal.style.setProperty('--p', '0%');
    seal.style.scale = seal.style.rotate = '';
  };

  // 3. печать раскалывается, конверт открывается
  function crack() {
    broken = true;
    clearInterval(hold);
    haptic('heavy');
    rustle(0.15, 3500, 1.5);
    const box = seal.getBoundingClientRect();
    for (let i = 0; i < 30; i++) spawn('heart', box.left + box.width / 2, box.top + box.height / 2);
    [-1, 1].forEach(side => {
      const half = seal.cloneNode(true);
      half.removeAttribute('id');
      half.style.cssText = 'position:absolute;left:111px;top:89px;width:78px;height:78px;z-index:6';
      half.style.clipPath = side < 0 ? 'polygon(0 0,55% 0,42% 35%,60% 60%,45% 100%,0 100%)'
        : 'polygon(55% 0,100% 0,100% 100%,45% 100%,60% 60%,42% 35%)';
      seal.parentNode.appendChild(half);
      half.animate([{ transform: 'none' }, { transform: `translate(${side * 100}px,160px) rotate(${side * 160}deg)`, opacity: 0 }],
        { duration: 1100, easing: 'ease-in', fill: 'forwards' });
    });
    seal.style.visibility = 'hidden';
    hint.textContent = '';
    setTimeout(() => { card.classList.add('open'); rustle(0.9, 1500, 0.6); }, 500);
    setTimeout(() => { scene.style.top = '110%'; scene.style.opacity = 0; }, 2800);
    setTimeout(write, 3500);
  }

  // 4. перо пишет письмо
  function write() {
    scene.style.display = 'none';
    const sheet = document.createElement('div');
    sheet.id = 'lsheet';
    for (const line of LETTER.split('\n')) {
      const row = document.createElement('div');
      row.style.minHeight = '34px';
      for (const word of line.split(' ')) {
        const span = document.createElement('span');
        span.className = 'lw';
        for (const letter of Array.from(word + ' ')) {
          const c = document.createElement('span');
          c.className = 'lc';
          c.textContent = letter;
          span.appendChild(c);
        }
        row.appendChild(span);
      }
      sheet.appendChild(row);
    }
    const quill = document.createElement('span');
    quill.id = 'lquill';
    quill.textContent = '🪶';
    sheet.appendChild(quill);
    screen.appendChild(sheet);
    rustle(1.2, 1200, 0.5);

    const chars = [...sheet.querySelectorAll('.lc')];
    let n = 0, fast = false;
    sheet.onclick = () => fast = true;  // касание листа дописывает сразу
    function next() {
      if (n >= chars.length) return finish(sheet, quill);
      const c = chars[n++];
      c.classList.add('on');
      quill.style.left = c.offsetLeft + c.offsetWidth + 'px';
      quill.style.top = c.offsetTop - 16 + 'px';
      if (c.offsetTop > sheet.scrollTop + sheet.clientHeight - 80) sheet.scrollTop = c.offsetTop - sheet.clientHeight + 80;
      setTimeout(next, fast ? 2 : /[.,!?]/.test(c.textContent) ? 420 : 65);
    }
    setTimeout(next, 1700);
  }

  // 5. финал: сердце рисуется само, сыплются лепестки
  function finish(sheet, quill) {
    quill.remove();
    sheet.insertAdjacentHTML('beforeend', `<svg id="lheart" viewBox="0 0 100 90">
      <path d="M50 82C20 62 6 44 8 28C11 6 40 4 50 26C60 4 89 6 92 28C94 44 80 62 50 82Z"/></svg>`);
    sheet.scrollTo({ top: sheet.scrollHeight, behavior: 'smooth' });
    storm = true;
    chime();
    haptic('heavy');
    confetti();
  }

  window.openLetter = () => {
    show('letter');
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w; canvas.height = h;
    tg?.DeviceOrientation?.start?.({ refresh_rate: 60 });
    if (!running) {
      running = true;
      for (let i = 0; i < 60; i++) spawn('gold');
      requestAnimationFrame(draw);
    }
  };

  // кнопка появляется на небе после финала салюта
  const button = document.createElement('button');
  button.id = 'toLetter';
  button.className = 'hidden';
  button.textContent = 'Тебе письмо 💌';
  button.onclick = window.openLetter;
  document.getElementById('salute').appendChild(button);

  let taps = 0;
  document.getElementById('sky').addEventListener('pointerdown', () => {
    if (++taps === 6) setTimeout(() => button.classList.remove('hidden'), 11000);
  });
}
