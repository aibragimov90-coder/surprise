// ===== Волшебные карты желаний =====
{
  // [картинка, надпись, верхний цвет, нижний цвет]
  const CARDS = [
    ['💆‍♀️', 'Массаж', '#8e6bff', '#3b1f8f'],
    ['💋', 'Поцелуйчик', '#ff6b8b', '#a3103f'],
    ['🤗', 'Обнимашки', '#ffb347', '#c2541b'],
    ['🥰', 'Взятие на ручки', '#ff8ad8', '#8a1c7c'],
    ['🍫', 'Шоколадка', '#b9825a', '#4e2a17'],
    ['🥑', 'Мармеладки авокадо', '#8edb6b', '#1f6b3a'],
    ['🙈', 'Ничего', '#8fa3c7', '#2c3a5c']
  ];

  // оформление карт
  const style = document.createElement('style');
  style.textContent = `
    #wishes { margin-top: 2vh; background: rgba(8, 6, 32, 0.7); }
    #wdeck { position: relative; display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }
    .wcard { width: 30%; height: 15vh; min-height: 100px; max-height: 132px; position: relative;
      transition: transform .2s, opacity .5s; cursor: pointer; }
    .float { height: 100%; animation: float 2.4s ease-in-out infinite alternate; }
    @keyframes float { to { transform: translateY(-6px); } }
    .wflip { position: relative; height: 100%; transform-style: preserve-3d;
      transition: transform .8s cubic-bezier(.3, 1.4, .5, 1); }
    .wcard.open .wflip { transform: rotateY(180deg); }
    .side { position: absolute; inset: 0; overflow: hidden; border-radius: 14px; box-sizing: border-box;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      backface-visibility: hidden; -webkit-backface-visibility: hidden;
      border: 2px solid #ffd978; box-shadow: 0 8px 18px rgba(0,0,0,.5), inset 0 0 0 3px rgba(0,0,0,.35),
      inset 0 0 0 4px #c99a3b; }
    .wback { background: radial-gradient(circle, #7b1c5c, #230b3f 75%); }
    .wback svg { width: 80%; animation: spin 12s linear infinite; filter: drop-shadow(0 0 6px #ffd166); }
    .wface { transform: rotateY(180deg); background: linear-gradient(160deg, var(--a), var(--b));
      font-size: 11px; font-weight: 800; line-height: 1.2; padding: 6px; text-shadow: 0 1px 3px #000; }
    .wface b { font-size: 36px; margin-bottom: 6px; }
    /* бегущий блик и свет под пальцем */
    .side::before { content: ''; position: absolute; inset: 0;
      background: linear-gradient(115deg, transparent 35%, rgba(255,255,255,.45) 50%, transparent 65%);
      transform: translateX(-120%); animation: shine 3.5s infinite; }
    .side::after { content: ''; position: absolute; inset: 0;
      background: radial-gradient(circle at var(--x, -100%) var(--y, -100%), rgba(255,255,255,.55), transparent 55%); }
    @keyframes shine { 40%, 100% { transform: translateX(120%); } }
    @keyframes spin { to { rotate: 360deg; } }
    .wcard.winner .side { box-shadow: 0 0 25px 8px #ffd166; }
    #rays { position: absolute; left: 50%; top: 50%; width: 420px; height: 420px; margin: -210px;
      border-radius: 50%; pointer-events: none; opacity: 0; transition: opacity .5s; z-index: 4;
      background: repeating-conic-gradient(rgba(255,217,120,.55) 0 8deg, transparent 8deg 24deg);
      -webkit-mask: radial-gradient(#000, transparent 68%); mask: radial-gradient(#000, transparent 68%);
      animation: spin 10s linear infinite; }
    #wprize { min-height: 1.5em; font: 24px 'Marck Script', cursive; color: #ffe29a; }
  `;
  document.head.appendChild(style);

  // снежинка-узор на рубашке
  const flake = `<svg viewBox="-50 -50 100 100" fill="none" stroke="#ffd978" stroke-width="2.5">
    <circle r="44" stroke-dasharray="2 6"/><circle r="12"/>
    ${[0, 60, 120, 180, 240, 300].map(a =>
      `<path transform="rotate(${a})" d="M0 -12V-38M-7 -32L0 -24L7 -32"/>`).join('')}
  </svg>`;

  const screen = document.createElement('div');
  screen.className = 'screen hidden';
  screen.id = 'wishes';
  screen.innerHTML = `<h2>Вытяни своё желание ✨</h2>
    <div id="wdeck"></div>
    <p id="wprize"></p>
    <button id="afterCards" class="hidden">А теперь ёлка 🎄</button>`;
  document.body.appendChild(screen);

  const deck = screen.querySelector('#wdeck');
  const prize = screen.querySelector('#wprize');
  const next = screen.querySelector('#afterCards');
  const wait = ms => new Promise(done => setTimeout(done, ms));
  let locked = true;

  function shuffle(list) {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // сдвиг от карты до центра колоды
  function toCenter(card) {
    const d = deck.getBoundingClientRect();
    const r = card.getBoundingClientRect();
    return [d.left + d.width / 2 - r.left - r.width / 2, d.top + d.height / 2 - r.top - r.height / 2];
  }

  async function deal() {
    locked = true;
    prize.textContent = '';
    next.classList.add('hidden');
    deck.innerHTML = '<div id="rays"></div>';

    const cards = shuffle(CARDS).map(([icon, name, a, b]) => {
      const card = document.createElement('div');
      card.className = 'wcard';
      card.style.setProperty('--a', a);
      card.style.setProperty('--b', b);
      card.innerHTML = `<div class="float"><div class="wflip">
        <div class="side wback">${flake}</div>
        <div class="side wface"><b>${icon}</b>${name}</div>
      </div></div>`;
      card.querySelector('.float').style.animationDelay = -Math.random() * 3 + 's';
      card.onclick = () => pick(card, name);
      card.onpointermove = e => {
        if (locked) return;
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.transform = `perspective(400px) rotateY(${(x - .5) * 35}deg) rotateX(${(.5 - y) * 35}deg) scale(1.1)`;
        card.style.setProperty('--x', x * 100 + '%');
        card.style.setProperty('--y', y * 100 + '%');
      };
      card.onpointerleave = card.onpointerup = () => {
        if (!locked) card.style.transform = '';
        card.style.removeProperty('--x');
      };
      deck.appendChild(card);
      return card;
    });

    // тасовка в центре, потом раздача веером
    cards.forEach((card, i) => {
      const [x, y] = toCenter(card);
      const side = i % 2 ? 1 : -1;
      const center = `translate(${x}px, ${y}px)`;
      card.animate(
        [{ transform: center },
         { transform: `translate(${x + side * 70}px, ${y}px) rotate(${side * 15}deg)`, offset: .15 },
         { transform: center, offset: .3 },
         { transform: `translate(${x - side * 60}px, ${y}px) rotate(${-side * 12}deg)`, offset: .45 },
         { transform: center, offset: .6 },
         { transform: 'perspective(600px) rotateY(0deg)' }],
        { duration: 1700 + i * 130, easing: 'ease-in-out' }
      );
    });
    await wait(2600);
    locked = false;
    prize.textContent = 'Выбирай сердцем 💫';
  }

  async function pick(card, name) {
    if (locked) return;
    locked = true;
    prize.textContent = '';
    const others = [...deck.querySelectorAll('.wcard')].filter(c => c !== card);
    const rays = deck.querySelector('#rays');

    // выбранная карта летит в центр, растёт и переворачивается
    const [x, y] = toCenter(card);
    others.forEach(c => c.style.opacity = .25);
    card.style.zIndex = 5;
    card.style.transition = 'transform .8s cubic-bezier(.3, 1.4, .5, 1)';
    card.style.transform = `translate(${x}px, ${y}px) scale(1.9)`;
    await wait(500);
    card.classList.add('open', 'winner');
    rays.style.opacity = 1;
    const empty = name === 'Ничего';
    report('🎴 Камила вытянула карту: ' + name);
    prize.textContent = empty ? 'Ой... пусто 🙈' : name + '!';
    if (!empty) confetti();
    await wait(2500);

    // возвращается на место, остальные открываются волной
    rays.style.opacity = 0;
    card.style.transform = '';
    await wait(600);
    for (const other of others) {
      other.style.opacity = .7;
      other.classList.add('open');
      await wait(180);
    }
    prize.textContent = empty ? 'В этот раз пусто 🙈' : 'Твой приз: ' + name + ' 🎁';
    next.classList.remove('hidden');
  }

  const toTree = document.getElementById('toTree');
  next.onclick = toTree.onclick;
  toTree.textContent = 'А теперь подарки 🎁';
  toTree.onclick = () => {
    show('wishes');
    deal();
  };
}
