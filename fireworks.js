// ===== Новогоднее салют-шоу =====
{
  const LINES = ['Я люблю', 'тебя,', 'Камила'];  // что сложится из огней
  const NEEDED = 6;                              // сколько тапов до финала
  const COLORS = ['#ffd166', '#ff4d7d', '#5cc8ff', '#6dffb0', '#c78bff', '#ff9a3c'];
  const TYPES = ['sphere', 'heart', 'willow', 'ring', 'double', 'crackle'];

  const style = document.createElement('style');
  style.textContent = `
    #salute { position: fixed; inset: 0; margin: 0; padding: 0; width: 100%; max-width: none;
      border: 0; border-radius: 0; background: #02030f; animation: none; overflow: hidden; }
    #sky { pointer-events: auto; }
    #flash { position: fixed; inset: 0; pointer-events: none; opacity: 0; }
    #skyHint { position: relative; margin-top: 7vh; pointer-events: none;
      font: 28px 'Marck Script', cursive; color: #ffe29a; text-shadow: 0 0 12px #ff9a3c; }
    #sound { z-index: 10; }`;
  document.head.appendChild(style);

  const screen = document.createElement('div');
  screen.className = 'screen hidden';
  screen.id = 'salute';
  screen.innerHTML = '<canvas id="land"></canvas><div id="flash"></div><canvas id="sky"></canvas><p id="skyHint">Коснись неба ✨</p>';
  document.body.appendChild(screen);

  const [land, flash, sky, hint] = screen.children;
  const ctx = sky.getContext('2d');
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const rand = (a, b) => a + Math.random() * (b - a);
  let w, h, taps = 0, shots = 0, rockets = [], parts = [], letters = [], finale = false, running = false, audio;

  // заранее рисуем светящиеся точки — так телефон не тормозит
  const glow = {};
  for (const color of [...COLORS, '#ffffff']) {
    const c = document.createElement('canvas');
    c.width = c.height = 32;
    const g = c.getContext('2d');
    const gr = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    gr.addColorStop(0, '#fff');
    gr.addColorStop(0.2, color);
    gr.addColorStop(1, 'transparent');
    g.fillStyle = gr;
    g.fillRect(0, 0, 32, 32);
    glow[color] = c;
  }
  function dot(x, y, size, color, alpha) {
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.drawImage(glow[color], x - size, y - size, size * 2, size * 2);
  }

  // ===== Пейзаж =====
  const mirror = document.createElement('canvas');  // отражение салюта в озере
  mirror.style.cssText = 'bottom:auto;opacity:.45;pointer-events:none';
  land.after(mirror);
  let horizon;

  // неровная линия гор: делим отрезки пополам и каждый раз чуть смещаем середину
  function ridge(base, height) {
    let points = [base - rand(0, height), base - rand(0, height)];
    let rough = height;
    for (let step = 0; step < 7; step++) {
      points = points.flatMap((y, i) => i < points.length - 1 ? [y, (y + points[i + 1]) / 2 + rand(-rough, rough) / 2] : [y]);
      rough *= 0.55;
    }
    return points.map((y, i) => [i / (points.length - 1) * w, y]);
  }

  function mountains(c, base, height, top, bottom) {
    const g = c.createLinearGradient(0, base - height * 1.3, 0, base);
    g.addColorStop(0, top);
    g.addColorStop(0.45, bottom);
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(0, base);
    ridge(base - height * 0.3, height).forEach(([x, y]) => c.lineTo(x, Math.min(y, base)));
    c.lineTo(w, base);
    c.fill();
  }

  // пушистая ель: ярусы веток со снегом на них
  function fir(c, x, base, tall) {
    for (let i = 0; i < 9; i++) {
      const y = base - tall + tall * i / 10;
      const half = tall * (0.05 + i * 0.028) * rand(0.85, 1.15);
      c.fillStyle = '#06151f';
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(x + half * 0.3, y + tall * 0.1, x + half, y + tall * 0.17);
      c.quadraticCurveTo(x, y + tall * 0.12, x - half, y + tall * 0.17);
      c.quadraticCurveTo(x - half * 0.3, y + tall * 0.1, x, y);
      c.fill();
      c.strokeStyle = 'rgba(200,220,255,.3)';
      c.lineWidth = Math.max(1, tall / 90);
      c.beginPath();
      c.moveTo(x - half * 0.8, y + tall * 0.145);
      c.quadraticCurveTo(x - half * 0.25, y + tall * 0.09, x, y + tall * 0.02);
      c.stroke();
    }
  }

  function circle(c, x, y, r, color) {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  }

  function drawLand() {
    land.width = w; land.height = h;
    horizon = Math.round(h * 0.76);
    const c = land.getContext('2d');

    const night = c.createLinearGradient(0, 0, 0, horizon);
    night.addColorStop(0, '#01020c');
    night.addColorStop(0.55, '#0b1645');
    night.addColorStop(1, '#3a4f8c');
    c.fillStyle = night;
    c.fillRect(0, 0, w, horizon);

    // северное сияние из тонких полупрозрачных лучей
    for (const [color, level, shift] of [['80,255,180', 0.3, 0], ['150,110,255', 0.22, 2]]) {
      for (let x = 0; x < w; x += 3) {
        const y = h * level + Math.sin(x / 70 + shift) * 35 + Math.sin(x / 23) * 8;
        const tall = 90 + Math.sin(x / 31 + shift) * 40;
        const g = c.createLinearGradient(0, y - tall, 0, y + 20);
        g.addColorStop(0, `rgba(${color},0)`);
        g.addColorStop(0.8, `rgba(${color},${0.1 + 0.06 * Math.sin(x / 11)})`);
        g.addColorStop(1, `rgba(${color},0)`);
        c.fillStyle = g;
        c.fillRect(x, y - tall, 3, tall + 20);
      }
    }

    // звёзды разной яркости и Млечный путь
    for (let i = 0; i < 700; i++) {
      const x = rand(0, w);
      const y = i < 350 ? h * 0.35 - x * 0.25 + rand(-50, 50) * Math.random() + 40 : rand(0, horizon * 0.85);
      circle(c, x, y, Math.random() ** 4 * 1.4 + 0.3, `rgba(255,255,255,${rand(0.2, 0.9)})`);
    }

    // луна с мягким ореолом и кратерами
    const mx = w * 0.82, my = h * 0.11;
    const halo = c.createRadialGradient(mx, my, 15, mx, my, 100);
    halo.addColorStop(0, 'rgba(255,240,200,.35)');
    halo.addColorStop(1, 'rgba(255,240,200,0)');
    circle(c, mx, my, 100, halo);
    circle(c, mx, my, 22, '#fdf3d6');
    [[-8, -5, 5], [6, 7, 6], [9, -8, 3], [-5, 11, 3]].forEach(([x, y, r]) => circle(c, mx + x, my + y, r, 'rgba(180,165,130,.35)'));

    // два ряда заснеженных гор и лес вдоль берега
    mountains(c, horizon, h * 0.22, '#c5d5ff', '#2b3a72');
    mountains(c, horizon, h * 0.12, '#8198cf', '#152250');
    for (let x = 0; x < w; x += rand(5, 11)) fir(c, x, horizon, rand(18, 48));

    // домики с тёплыми окнами
    for (const place of [0.28, 0.45, 0.68]) {
      const x = w * place, y = horizon;
      c.fillStyle = '#1a1422';
      c.fillRect(x, y - 16, 26, 16);
      c.fillStyle = '#dce8ff';
      c.beginPath(); c.moveTo(x - 4, y - 15); c.lineTo(x + 13, y - 29); c.lineTo(x + 30, y - 15); c.fill();
      c.shadowColor = '#ffb347'; c.shadowBlur = 12; c.fillStyle = '#ffd98a';
      c.fillRect(x + 5, y - 11, 5, 6);
      c.fillRect(x + 16, y - 11, 5, 6);
      c.shadowBlur = 0;
    }

    // замёрзшее озеро с отражением берега
    c.fillStyle = '#0a1438';
    c.fillRect(0, horizon, w, h - horizon);
    c.save();
    c.globalAlpha = 0.45;
    c.translate(0, horizon * 2);
    c.scale(1, -1);
    c.drawImage(land, 0, horizon - (h - horizon), w, h - horizon, 0, horizon - (h - horizon), w, h - horizon);
    c.restore();
    for (let i = 0; i < 90; i++) {
      c.fillStyle = `rgba(190,215,255,${rand(0.04, 0.18)})`;
      c.fillRect(rand(-20, w), rand(horizon, h), rand(15, 70), 1);
    }

    // снежный берег и большие ели по краям
    const snow = c.createLinearGradient(0, h * 0.9, 0, h);
    snow.addColorStop(0, '#b9caf5');
    snow.addColorStop(1, '#4a5c96');
    c.fillStyle = snow;
    c.beginPath();
    c.moveTo(0, h * 0.9);
    c.bezierCurveTo(w * 0.3, h * 0.9, w * 0.35, h, w * 0.55, h * 0.985);
    c.bezierCurveTo(w * 0.75, h * 0.97, w * 0.8, h * 0.92, w, h * 0.91);
    c.lineTo(w, h); c.lineTo(0, h);
    c.fill();
    fir(c, w * 0.04, h * 0.95, h * 0.27);
    fir(c, w * 0.15, h * 0.94, h * 0.14);
    fir(c, w * 0.97, h * 0.96, h * 0.23);

    mirror.width = w;
    mirror.height = h - horizon;
    mirror.style.top = horizon + 'px';
    mirror.style.height = h - horizon + 'px';
  }

  // каждый кадр переворачиваем небо с салютом в озеро
  function reflect() {
    const m = mirror.getContext('2d');
    m.clearRect(0, 0, w, mirror.height);
    m.save();
    m.scale(1, -0.5);
    m.drawImage(sky, 0, 0, w, horizon, 0, -horizon, w, horizon);
    m.restore();
  }

  // звуки взрывов создаются кодом; молчат, если музыка выключена
  function noise(length, freq, volume, delay = 0) {
    if (!audio || document.getElementById('music').paused) return;
    const buffer = audio.createBuffer(1, audio.sampleRate * length, audio.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3;
    const source = audio.createBufferSource(), filter = audio.createBiquadFilter(), gain = audio.createGain();
    source.buffer = buffer;
    filter.frequency.value = freq;
    gain.gain.value = volume;
    source.connect(filter).connect(gain).connect(audio.destination);
    source.start(audio.currentTime + delay);
  }

  function launch(x, y) {
    rockets.push({ x, ty: y, t: 0, color: pick(COLORS), type: TYPES[shots++ % TYPES.length] });
  }

  function add(x, y, vx, vy, color, extra) {
    parts.push({ x, y, vx, vy, color, life: 1, decay: rand(0.01, 0.018), size: 6, g: 0.035, drag: 0.965, ...extra });
  }

  function explode(x, y, color, type) {
    window.Telegram?.WebApp?.HapticFeedback?.impactOccurred('heavy');
    noise(1.2, 500, 1);
    flash.style.background = `radial-gradient(circle at ${x}px ${y}px, ${color}, transparent 60%)`;
    flash.animate([{ opacity: 0.55 }, { opacity: 0 }], { duration: 600 });
    sky.animate([{ transform: 'translate(3px,-3px)' }, { transform: 'translate(-3px,2px)' }, { transform: 'none' }], { duration: 180 });
    dot(x, y, 70, '#ffffff', 1);
    const second = pick(COLORS);
    const amount = 130;
    for (let i = 0; i < amount; i++) {
      const a = i / amount * Math.PI * 2;
      const v = Math.sqrt(Math.random()) * 7;  // объёмный шар
      if (type === 'heart') {
        add(x, y, 16 * Math.sin(a) ** 3 * 0.33,
          -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 0.33, '#ff4d7d', { g: 0.015 });
      } else if (type === 'willow') {
        add(x, y, Math.cos(a) * v * 0.8, Math.sin(a) * v * 0.8, '#ffd166', { decay: 0.006, drag: 0.975, size: 4, g: 0.045 });
      } else if (type === 'ring') {
        add(x, y, Math.cos(a) * 6, Math.sin(a) * 2.2, color);
        if (i % 3 === 0) add(x, y, Math.cos(a) * 2, Math.sin(a) * 2, '#ffffff');
      } else if (type === 'double') {
        const speed = i % 2 ? 6 : 3;
        add(x, y, Math.cos(a) * speed, Math.sin(a) * speed, i % 2 ? color : second);
      } else {
        add(x, y, Math.cos(a) * v, Math.sin(a) * v, color, { flicker: type === 'crackle' });
      }
    }
    if (type === 'crackle') for (let i = 0; i < 12; i++) noise(0.05, 6000, 0.4, 0.4 + Math.random() * 0.8);
  }

  // точки букв и сердца
  function makeText() {
    const hidden = document.createElement('canvas');
    hidden.width = w; hidden.height = h;
    const c = hidden.getContext('2d');
    const size = Math.min(w / 4.4, 90);
    c.font = `800 ${size}px Nunito, sans-serif`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    LINES.forEach((line, i) => c.fillText(line, w / 2, h * 0.38 + (i - 1) * size * 1.1));
    const pixels = c.getImageData(0, 0, w, h).data;
    const point = (tx, ty, color, heart) => letters.push({ x: w / 2, y: h * 0.3, vx: rand(-14, 14), vy: rand(-14, 14), tx, ty, color, heart });
    for (let y = 0; y < h; y += 4) {
      for (let x = 0; x < w; x += 4) {
        if (pixels[(y * w + x) * 4 + 3] > 128) point(x, y, '#ffd166');
      }
    }
    for (let i = 0; i < 120; i++) {
      const a = i / 120 * Math.PI * 2;
      point(16 * Math.sin(a) ** 3 * 4,
        -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 4, '#ff4d7d', true);
    }
  }

  function startFinale() {
    finale = true;
    hint.textContent = '';
    for (let i = 0; i < 14; i++) setTimeout(() => launch(rand(w * 0.1, w * 0.9), rand(h * 0.1, h * 0.5)), 800 + i * 220);
    setTimeout(() => {
      makeText();
      explode(w / 2, h * 0.3, '#ffd166', 'sphere');
      setInterval(() => {
        if (sky.clientWidth) launch(rand(w * 0.1, w * 0.9), rand(h * 0.06, h * 0.22));
      }, 1100);
    }, 5200);
  }

  function draw(time) {
    requestAnimationFrame(draw);
    if (!sky.clientWidth) return;
    ctx.globalCompositeOperation = 'destination-out';  // старые кадры тают — получаются хвосты
    ctx.globalAlpha = 0.22;
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';

    rockets = rockets.filter(r => {
      r.t += 0.022;
      const y = h - (h - r.ty) * (1 - (1 - r.t) ** 2);
      dot(r.x + Math.sin(r.t * 30) * 2, y, 8, r.color, 1);
      add(r.x, y, rand(-0.5, 0.5), rand(0.5, 2), '#ffd166', { decay: 0.05, size: 3 });
      if (r.t < 1) return true;
      explode(r.x, y, r.color, r.type);
      return false;
    });
    parts = parts.filter(p => {
      p.x += p.vx; p.y += p.vy;
      p.vx *= p.drag; p.vy = p.vy * p.drag + p.g;
      p.life -= p.decay;
      if (p.life <= 0) return false;
      dot(p.x, p.y, p.size * (0.4 + p.life * 0.6), p.color, p.flicker && Math.random() < 0.4 ? 0 : p.life);
      return true;
    });
    const beat = 1 + 0.12 * Math.max(0, Math.sin(time / 180)) ** 4;  // сердцебиение
    letters.forEach((p, i) => {
      const tx = p.heart ? w / 2 + p.tx * beat : p.tx;
      const ty = p.heart ? h * 0.7 + p.ty * beat : p.ty;
      p.vx = (p.vx + (tx - p.x) * 0.012) * 0.88;
      p.vy = (p.vy + (ty - p.y) * 0.012) * 0.88;
      p.x += p.vx; p.y += p.vy;
      dot(p.x, p.y, 3, p.color, 0.25 + 0.12 * Math.sin(time / 250 + p.tx / 30));
    });
    reflect();
    if (Math.random() < 0.004) add(rand(0, w / 2), rand(0, h * 0.3), 9, 3, '#ffffff', { g: 0, drag: 1, decay: 0.025, size: 4 });  // падающая звезда
  }

  sky.onpointerdown = e => {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    launch(e.clientX, Math.min(e.clientY, h * 0.7));
    // касание разгоняет буквы, и они собираются обратно
    letters.forEach(p => {
      const d = Math.hypot(p.x - e.clientX, p.y - e.clientY);
      if (d > 0 && d < 90) { p.vx += (p.x - e.clientX) / d * 12; p.vy += (p.y - e.clientY) / d * 12; }
    });
    if (finale) return;
    taps++;
    if (taps >= NEEDED) startFinale();
    else hint.textContent = '✨'.repeat(taps) + ' ещё!';
  };

  function openSalute() {
    show('salute');
    w = window.innerWidth; h = window.innerHeight;
    sky.width = w; sky.height = h;
    drawLand();
    if (!running) { running = true; requestAnimationFrame(draw); }
  }
  window.openSalute = openSalute;

  const button = document.createElement('button');
  button.textContent = 'Посмотри на небо 🎆';
  button.className = 'hidden';
  button.onclick = openSalute;
  document.getElementById('tree').appendChild(button);

  const seen = new Set();
  const reason = document.getElementById('reason');
  new MutationObserver(() => {
    seen.add(reason.textContent);
    if (seen.size > 6) button.classList.remove('hidden');
  }).observe(reason, { childList: true });
}
