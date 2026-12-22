// ===== Полный экран и вибрации Telegram =====
{
  const app = window.Telegram?.WebApp;
  const can = version => app?.isVersionAtLeast?.(version);
  const phone = app?.platform === 'android' || app?.platform === 'ios';

  // --- полный экран (только на телефоне) ---
  if (phone && can('8.0')) {
    app.requestFullscreen();
    app.lockOrientation();   // чтобы экран не поворачивался
  }

  // отступы, чтобы кнопки Telegram и «чёлка» ничего не закрывали
  const style = document.createElement('style');
  style.textContent = `
    :root {
      --top: calc(var(--tg-safe-area-inset-top, 0px) + var(--tg-content-safe-area-inset-top, 0px));
      --bottom: var(--tg-safe-area-inset-bottom, 0px);
    }
    body { box-sizing: border-box; padding-top: var(--top); }
    .garland { top: calc(var(--top) + 6px); }
    #sound, #toLetter { bottom: calc(12px + var(--bottom)); }
    #skyHint { margin-top: calc(7vh + var(--top)); }
    #lsheet { top: calc(4% + var(--top)); bottom: calc(80px + var(--bottom)); }
  `;
  document.head.appendChild(style);

  // --- вибрации ---
  const haptic = can('6.1') ? app.HapticFeedback : null;

  document.addEventListener('click', event => {
    if (!haptic) return;
    const target = event.target;
    if (target.closest('.option')) haptic.selectionChanged();                 // выбор варианта
    else if (target.closest('#box, .wcard, #lcard')) haptic.impactOccurred('medium');  // коробка, карты, конверт
    else if (target.closest('button, #countdown > div, #treeCanvas')) haptic.impactOccurred('light');
  }, true);

  // ошибка (экран трясётся) — «вибрация ошибки»
  const oldShake = window.shake;
  window.shake = element => {
    haptic?.notificationOccurred('error');
    oldShake(element);
  };

  // праздник (конфетти) — «вибрация успеха»
  const oldConfetti = window.confetti;
  window.confetti = () => {
    haptic?.notificationOccurred('success');
    oldConfetti();
  };
}
