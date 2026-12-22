(() => {
  if (!['trapeznikovdesign.ru', 'www.trapeznikovdesign.ru'].includes(location.hostname) || location.pathname !== '/') return;
  const id = 115269649;
  const key = 'td-analytics-v1';
  const panel = document.getElementById('analytics-choice');
  let consent = null;
  let active = false;
  try { consent = localStorage.getItem(key); } catch {}
  function start() {
    if (active) return;
    active = true;
    window.ym = window.ym || function () {
      (window.ym.a = window.ym.a || []).push(arguments);
    };
    window.ym.l = Date.now();
    window.ym(id, 'init', {ssr:true, webvisor:true, clickmap:true, trackLinks:true, accurateTrackBounce:true});
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://mc.yandex.ru/metrika/tag.js?id=' + id;
    document.head.appendChild(tag);
  }
  if (consent === 'yes') start();
  else if (consent !== 'no') panel.hidden = false;
  document.addEventListener('click', event => {
    if (event.target.closest('#analytics-settings')) {
      panel.hidden = false;
      panel.querySelector('button').focus({preventScroll:true});
    }
  });
  panel.addEventListener('click', event => {
    const value = event.target.dataset.choice;
    if (value !== 'yes' && value !== 'no') return;
    try { localStorage.setItem(key, value); } catch {}
    panel.hidden = true;
    if (value === 'yes') start();
    else if (active) {
      active = false;
      window.ym(id, 'destruct');
    }
  });
  window.addEventListener('td-gallery', event => {
    if (!active || typeof event.detail !== 'string') return;
    window.ym(id, 'params', {gallery_open: event.detail});
    window.ym(id, 'reachGoal', 'gallery_open', {project: event.detail});
  });
  window.addEventListener('td-lead', () => {
    if (active) window.ym(id, 'reachGoal', 'lead_success');
  });
})();
