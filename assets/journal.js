(() => {
  const root = document.documentElement;
  const button = document.querySelector('.theme-toggle');
  const cover = document.querySelector('#night-cover');
  const preference = matchMedia('(prefers-color-scheme: dark)');

  function syncAppearance() {
    const mode = root.dataset.theme || (preference.matches ? 'dark' : 'light');
    const label = mode === 'dark' ? '切换到浅色模式' : '切换到深色模式';
    button.setAttribute('aria-label', label);
    button.title = label;
    if (cover) cover.media = mode === 'dark' ? 'all' : 'not all';
    return mode;
  }
  button.addEventListener('click', () => {
    const mode = syncAppearance() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = mode;
    try { localStorage.setItem('wangzai-theme', mode); } catch (_) {}
    syncAppearance();
  });
  preference.addEventListener('change', syncAppearance);
  syncAppearance();
  button.hidden = false;

  const songs = document.querySelectorAll('.playlist audio');
  for (const song of songs) {
    song.addEventListener('play', () => {
      for (const other of songs) if (other !== song) other.pause();
    });
  }

  const contents = document.querySelector('.toc-panel details');
  if (contents) {
    const compact = matchMedia('(max-width: 760px)');
    const fit = () => { contents.open = !compact.matches; };
    fit();
    compact.addEventListener('change', fit);
    contents.addEventListener('click', event => {
      if (compact.matches && event.target.closest('a')) contents.open = false;
    });
  }
})();
