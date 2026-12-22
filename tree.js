// ===== Волшебная 3D-ёлка =====
{
  // причины: замени на свои (ровно 6)
  const REASONS = [
    'За твою улыбку',
    'За твои глаза',
    'За твой характер, даже вредненький',
    'За то, что с тобой уютно',
    'За то, как ты смеёшься',
    'За то, что ты это ты ❤️'
  ];
  // где висят шарики: [сдвиг в сторону, высота] от 0 до 1
  const PLACES = [[0, 0.22], [-0.25, 0.45], [0.3, 0.52], [-0.5, 0.75], [0.05, 0.68], [0.45, 0.87]];

  const canvas = document.getElementById('treeCanvas');
  const ctx = canvas.getContext('2d');
  const text = document.getElementById('reason');
  const opened = new Set();
  const bursts = [];
  let w, h, turn = 0, speed = 0.008, lastX = null, running = false;

  const spot = i => ({ x: w / 2 + PLACES[i][0] * w * 0.42, y: 50 + PLACES[i][1] * (h - 90) });

  function dot(x, y, size, color, alpha) {
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }

  // точка на поверхности конуса: t - высота, a - угол
  function cone(t, a, wide, size, color, alpha) {
    const depth = Math.sin(a);  // -1 сзади, 1 спереди
    const r = t * w * 0.42 * wide;
    dot(w / 2 + Math.cos(a) * r, 40 + t * (h - 70) + depth * r * 0.18,
        size * (1 + depth * 0.4), color, alpha * (0.65 + depth * 0.35));
  }

  function star(x, y, r) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5 - Math.PI / 2;
      const d = i % 2 ? r * 0.45 : r;
      ctx.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d);
    }
    ctx.fill();
  }

  function burst(x, y, amount) {
    const colors = ['#ffd166', '#ff5d73', '#7ad7ff', '#fff'];
    for (let i = 0; i < amount; i++) {
      const a = Math.random() * Math.PI * 2, v = 1 + Math.random() * 4;
      bursts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, color: colors[i % 4] });
    }
  }

  function draw(ms) {
    requestAnimationFrame(draw);
    if (!canvas.clientWidth) return;  // ёлка скрыта
    const time = ms / 1000;
    turn += speed;
    speed += (0.008 - speed) * 0.02;  // после свайпа плавно замедляется
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';  // огоньки складываются в сияние

    // хвоя: 900 точек, собранных в ярусы
    for (let i = 1; i <= 900; i++) {
      const t = i / 900;
      const tier = 0.55 + 0.45 * ((t * 6) % 1);
      cone(t, i * 2.4 + turn, tier, 2.2, i % 3 ? '#1fbf75' : '#0f8a68', 0.8);
      if (i % 17 === 0) {
        const color = ['#ffd166', '#ff5d73', '#7ad7ff'][i % 3];
        cone(t, i * 2.4 + turn, tier, 3, color, 0.6 + 0.4 * Math.sin(time * 4 + i));
      }
    }
    // золотая спираль с бегущим светом
    for (let i = 0; i < 220; i++) {
      const t = i / 220;
      cone(t, t * Math.PI * 10 + turn, 1.04, 1.8, '#ffe29a', 0.55 + 0.45 * Math.sin(i * 0.25 - time * 6));
    }

    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.shadowColor = '#ffd166';

    // звезда
    ctx.shadowBlur = 20 + 12 * Math.sin(time * 3);
    ctx.fillStyle = '#ffe066';
    star(w / 2, 30, 20 + Math.sin(time * 3) * 2);

    // шарики-сюрпризы
    PLACES.forEach((_, i) => {
      const p = spot(i), open = opened.has(i);
      const size = 15 + (open ? 0 : Math.sin(time * 3 + i) * 2);
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 20;
      ctx.shadowColor = open ? '#ffd166' : '#ff5d73';
      dot(p.x, p.y, size, open ? '#fff1c1' : '#d81e4f', 1);
      ctx.shadowBlur = 0;
      dot(p.x - 5, p.y - 5, 3, '#fff', 0.8);
      ctx.globalAlpha = 1;
      ctx.font = '16px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fff';
      ctx.fillText(open ? '❤️' : '?', p.x, p.y + 1);
    });
    ctx.shadowBlur = 0;

    // искры
    for (let i = bursts.length - 1; i >= 0; i--) {
      const s = bursts[i];
      s.x += s.vx; s.y += s.vy; s.vy += 0.07; s.life -= 0.018;
      if (s.life <= 0) bursts.splice(i, 1);
      else dot(s.x, s.y, 2.5, s.color, s.life);
    }
  }

  function say(message) {
    text.textContent = message;
    text.animate([{ opacity: 0, transform: 'scale(0.5)' }, { opacity: 1, transform: 'scale(1)' }],
      { duration: 500 });
  }

  canvas.onpointerdown = e => {
    lastX = e.offsetX;
    PLACES.forEach((_, i) => {
      const p = spot(i);
      if (Math.hypot(e.offsetX - p.x, e.offsetY - p.y) > 24) return;
      const isNew = !opened.has(i);
      opened.add(i);
      burst(p.x, p.y, 40);
      say(REASONS[i]);
      if (isNew && opened.size === REASONS.length) {
        setTimeout(() => {
          burst(w / 2, 30, 200);
          confetti();
          say('И это лишь малая часть ❤️');
        }, 2500);
      }
    });
  };
  // свайп по ёлке раскручивает её
  canvas.onpointermove = e => {
    if (lastX === null) return;
    speed = Math.max(-0.15, Math.min(0.15, speed + (lastX - e.offsetX) * 0.0015));
    lastX = e.offsetX;
  };
  canvas.onpointerup = canvas.onpointerleave = canvas.onpointercancel = () => lastX = null;

  document.getElementById('toTree').onclick = () => {
    show('tree');
    const k = window.devicePixelRatio || 1;
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * k;
    canvas.height = h * k;
    ctx.setTransform(k, 0, 0, k, 0, 0);
    if (!running) { running = true; requestAnimationFrame(draw); }
  };
}
