    const tg = window.Telegram.WebApp;
    tg.ready();
    tg.expand();
    if (tg.disableVerticalSwipes) tg.disableVerticalSwipes();

    // ===== Секретная фраза и музыка =====
    const SECRET = 'Ой, какой прикольный стикер у вас для новеньких';

    // ===== Тексты поздравлений (их можно менять) =====
    const GIFT_TEXT = 'Камила, спасибо, что ты у меня есть. Пусть в новом году у нас будет ещё больше тёплых вечеров и счастливых моментов ❤️ Вернись в этого бота в новогоднюю ночь';
    const NEW_YEAR_TEXT = 'Пусть этот год принесёт тебе радость, а нам ещё больше времени вместе. Я тебя люблю ❤️';

    const form = document.getElementById('form');
    const input = document.getElementById('phrase');
    const errorText = document.getElementById('error');
    const music = document.getElementById('music');
    const soundButton = document.getElementById('sound');
    music.volume = 0.5;

    // Убираем всё лишнее: большие буквы, ё, пробелы и знаки препинания
    function clean(text) {
      return text.toLowerCase().replace(/ё/g, 'е').replace(/[^а-яa-z0-9]/g, '');
    }

    function playMusic() {
      music.play()
        .then(() => soundButton.textContent = '🔊')
        .catch(() => soundButton.textContent = '🔇');
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (clean(input.value) === clean(SECRET)) {
        input.blur();
        document.getElementById('newYearText').textContent = NEW_YEAR_TEXT;
        show('hello');
        startCountdown();
        soundButton.classList.remove('hidden');
        playMusic();
      } else {
        errorText.textContent = 'Не та фраза. Подсказка: вспомни про стикер 😉';
        shake(form);
      }
    });

    function shake(element) {
      element.classList.remove('shake');
      void element.offsetWidth;  // чтобы тряска запускалась каждый раз заново
      element.classList.add('shake');
    }

    // нужно, чтобы на iPhone было видно нажатие кнопок
    document.addEventListener('touchstart', () => {});

    let musicOn = true;
    soundButton.addEventListener('click', () => {
      if (music.paused) {
        musicOn = true;
        playMusic();
      } else {
        musicOn = false;
        music.pause();
        soundButton.textContent = '🔇';
      }
    });

    // Если приложение свернули, музыка замолкает
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) music.pause();
      else if (musicOn && !soundButton.classList.contains('hidden')) playMusic();
    });

    // ===== Вопросы (их можно менять) =====
    const QUESTIONS = [
      {
        text: 'Какое свидание устроим в январе?',
        options: ['Выпьем кофе в Dosan', 'Покушаем питсу в Stuzzico', 'Съедим чизкейки в Safia', 'Все вместе!']
      },
      {
        text: 'Куда сходим с тобой в новом году?',
        options: ['Сходим в кино', 'Покатаемся на коньках', 'Дома под пледом с фильмом', 'Прогуляемся под снегом']
      },
      {
        text: 'Камила, что бы ты хотела на Новый год?',
        free: true  // свободный ответ вместо вариантов
      },
      {
        text: 'Что я больше всего люблю в тебе?',
        options: ['Твою улыбку', 'Твои глаза', 'Твой характер (хоть он и вредненький)', 'Абсолютно всё.'],
        correct: 'Абсолютно всё.'  // единственный правильный ответ
      }
    ];

    const answers = [];  // сюда складываются её ответы
    let current = 0;     // номер вопроса (счёт идёт с нуля)

    function show(id) {
      document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
      document.getElementById(id).classList.remove('hidden');
    }

    function showQuestion() {
      const q = QUESTIONS[current];
      document.getElementById('question').textContent = q.text;
      const box = document.getElementById('options');
      box.innerHTML = '';
      document.getElementById('quizError').textContent = '';

      if (q.free) {
        const field = document.createElement('textarea');
        field.id = 'free';
        field.rows = 4;
        field.placeholder = 'Напиши здесь...';
        box.appendChild(field);
        return;
      }

      for (const option of q.options) {
        const button = document.createElement('button');
        button.className = 'option';
        button.textContent = option;
        button.onclick = () => {
          // если ответ должен быть один, снимаем отметку с остальных
          if (q.correct) {
            box.querySelectorAll('.option').forEach(b => {
              if (b !== button) b.classList.remove('selected');
            });
          }
          button.classList.toggle('selected');
          document.getElementById('quizError').textContent = '';
        };
        box.appendChild(button);
      }
    }

    document.getElementById('start').onclick = () => {
      showQuestion();
      show('quiz');
    };

    document.getElementById('next').onclick = () => {
      let chosen;
      if (QUESTIONS[current].free) {
        const text = document.getElementById('free').value.trim();
        chosen = text ? [text] : [];
      } else {
        chosen = [...document.querySelectorAll('.option.selected')]
          .map(b => b.textContent);
      }
      // без ответа дальше не пускаем: подсказываем и трясём экран
      if (chosen.length === 0) {
        document.getElementById('quizError').textContent =
          QUESTIONS[current].free ? 'Напиши ответ 😉' : 'Выбери ответ 😉';
        shake(document.getElementById('quiz'));
        return;
      }

      const right = QUESTIONS[current].correct;
      if (right && chosen[0] !== right) {
        document.getElementById('quizError').textContent = 'Не совсем... Подумай ещё 😉';
        shake(document.getElementById('quiz'));
        return;
      }

      answers.push({ question: QUESTIONS[current].text, chosen: chosen });
      current++;

      if (current < QUESTIONS.length) showQuestion();
            else {
        show('done');
        report('💌 Ответы Камилы:\n\n' +
          answers.map(a => a.question + '\n→ ' + a.chosen.join(', ')).join('\n\n'));
      }
    };

    // ===== Обратный отсчёт =====
    // год, месяц (январь = 0), день, часы, минуты
    const NEW_YEAR = new Date(2026, 11, 22, 17, 57);
    let timer = null;

    // создаём четыре кольца таймера
    const units = ['дни', 'часы', 'мин', 'сек'].map(label => {
      const unit = document.createElement('div');
      unit.innerHTML = `<div class="ring"><b></b></div>${label}`;
      unit.onclick = () => {
        unit.animate(
          [{ transform: 'scale(1)' }, { transform: 'scale(1.3) rotate(8deg)' }, { transform: 'scale(1)' }],
          { duration: 400 }
        );
        sparks(unit);
      };
      document.getElementById('countdown').appendChild(unit);
      return unit;
    });

    // искры, разлетающиеся от нажатого кольца
    function sparks(element) {
      const place = element.getBoundingClientRect();
      for (let i = 0; i < 10; i++) {
        const spark = document.createElement('span');
        spark.className = 'confetti';
        spark.textContent = i % 2 ? '✨' : '❄️';
        spark.style.left = place.left + place.width / 2 - 12 + 'px';
        spark.style.top = place.top + place.height / 2 - 12 + 'px';
        document.body.appendChild(spark);
        const angle = i / 10 * Math.PI * 2;
        spark.animate(
          [{ transform: 'translate(0, 0)', opacity: 1 },
           { transform: `translate(${Math.cos(angle) * 70}px, ${Math.sin(angle) * 70}px)`, opacity: 0 }],
          { duration: 700, easing: 'ease-out', fill: 'forwards' }
        ).onfinish = () => spark.remove();
      }
    }

    function startCountdown() {
      clearInterval(timer);
      timer = setInterval(tick, 1000);  // обновляем каждую секунду
      tick();
    }

    function tick() {
      const left = Math.ceil((NEW_YEAR - new Date()) / 1000);  // сколько секунд осталось

      // время вышло: прячем таймер и показываем кнопку
      if (left <= 0) {
        clearInterval(timer);
        document.getElementById('waiting').classList.add('hidden');
        document.getElementById('nyButton').classList.remove('hidden');
        confetti();
        return;
      }

      const values = [
        Math.floor(left / 86400),       // дни
        Math.floor(left / 3600) % 24,   // часы
        Math.floor(left / 60) % 60,     // минуты
        left % 60                       // секунды
      ];
      const max = [31, 24, 60, 60];     // чему равно полное кольцо

      values.forEach((value, i) => {
        const ring = units[i].firstChild;
        const number = ring.firstChild;
        const text = String(value).padStart(2, '0');
        ring.style.setProperty('--p', value / max[i] * 100 + '%');
        if (number.textContent !== text) {
          number.textContent = text;
          // новая цифра «падает» сверху
          number.animate(
            [{ transform: 'translateY(-16px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }],
            { duration: 350, easing: 'ease-out' }
          );
        }
      });

      // последние 10 секунд кольца пульсируют
      document.getElementById('countdown').classList.toggle('final', left <= 10);
    }

    document.getElementById('nyButton').onclick = () => {
      show('newyear');
      confetti();
    };

    // ===== Подарочная коробка =====
    const box = document.getElementById('box');
    let taps = 0;

    box.onclick = () => {
      taps++;
      if (taps < 10) {
        // коробка трясётся и понемногу растёт
        const size = 1 + taps * 0.06;
        box.animate(
          [0, -15, 15, -10, 0].map(deg => ({ transform: `scale(${size}) rotate(${deg}deg)` })),
          { duration: 400, fill: 'forwards' }
        );
      } else {
        box.classList.add('hidden');
        document.getElementById('hint').classList.add('hidden');
        const text = document.getElementById('giftText');
        text.textContent = GIFT_TEXT;
        text.classList.remove('hidden');
        confetti();
      }
    };

    // Конфетти разлетается из центра экрана
    function confetti() {
      const icons = ['🎉', '✨', '❤️', '⭐', '🍊'];
      for (let i = 0; i < 40; i++) {
        const piece = document.createElement('span');
        piece.className = 'confetti';
        piece.textContent = icons[i % icons.length];
        document.body.appendChild(piece);
        const x = (Math.random() - 0.5) * window.innerWidth;
        const y = (Math.random() - 0.5) * window.innerHeight;
        piece.animate(
          [{ transform: 'translate(0, 0)', opacity: 1 },
           { transform: `translate(${x}px, ${y}px) rotate(360deg)`, opacity: 0 }],
          { duration: 1500 + Math.random() * 1000, easing: 'ease-out', fill: 'forwards' }
        ).onfinish = () => piece.remove();
      }
    }

    // ===== Снег =====
    const canvas = document.getElementById('snow');
    const ctx = canvas.getContext('2d');

    function resize() {
      const k = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * k;
      canvas.height = window.innerHeight * k;
      ctx.scale(k, k);
    }
    window.addEventListener('resize', resize);
    resize();

    const flakes = [];
    for (let i = 0; i < 80; i++) {
      flakes.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 3 + Math.random() * 9,
        speed: 0.4 + Math.random() * 1.2,
        angle: Math.random() * 6,
        pushX: 0,
        pushY: 0
      });
    }

    let finger = null;
    function move(e) { finger = { x: e.clientX, y: e.clientY }; }
    function stop() { finger = null; }
    window.addEventListener('pointerdown', move);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', stop);
    window.addEventListener('pointercancel', stop);

    function drawFlake(f) {
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.angle);
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -f.r);
        ctx.moveTo(0, -f.r * 0.6);
        ctx.lineTo(-f.r * 0.25, -f.r * 0.85);
        ctx.moveTo(0, -f.r * 0.6);
        ctx.lineTo(f.r * 0.25, -f.r * 0.85);
        ctx.rotate(Math.PI / 3);
      }
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.stroke();
      ctx.restore();
    }

    function animate() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      for (const f of flakes) {
        if (finger) {
          const dx = f.x - finger.x;
          const dy = f.y - finger.y;
          const d = Math.hypot(dx, dy);
          if (d > 0 && d < 100) {
            f.pushX += dx / d * 0.8;
            f.pushY += dy / d * 0.8;
          }
        }
        f.pushX *= 0.94;
        f.pushY *= 0.94;
        f.angle += 0.01;
        f.x += Math.sin(f.angle) * 0.5 + f.pushX;
        f.y += f.speed + f.pushY;

        if (f.y > h + 15) { f.y = -15; f.x = Math.random() * w; }
        if (f.x < -15) f.x = w + 15;
        if (f.x > w + 15) f.x = -15;

        drawFlake(f);
      }
      requestAnimationFrame(animate);
    }
    animate();

// ===== Почтальон =====
const POSTMAN_URL = 'https://script.google.com/macros/s/AKfycbxMAb4uRKdM8UdoJbghzL4puz53ploHit7uDHDm3Qk6lkBV8mb9pvXvfvUZvCwZ1XR8/exec';

function report(text) {
  fetch(POSTMAN_URL, {
    method: 'POST',
    mode: 'no-cors',
    body: JSON.stringify({ initData: tg.initData, text: text })
  }).catch(() => {});
}
