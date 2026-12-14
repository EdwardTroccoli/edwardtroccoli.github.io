(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector('.theme-button');
  function applyTheme(theme) {
    root.dataset.theme = theme;
    if (themeButton) {
      const label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
      themeButton.setAttribute('aria-label', label);
      themeButton.title = label;
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101b2a' : '#ffffff');
  }
  let initialTheme = 'light';
  try { initialTheme = localStorage.getItem('edward-theme') || 'light'; } catch (_) {}
  applyTheme(initialTheme === 'dark' ? 'dark' : 'light');
  themeButton?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('edward-theme', next); } catch (_) {}
  });

  const dialog = document.querySelector('#citation-dialog');
  document.querySelector('#citation-open')?.addEventListener('click', () => dialog.showModal());
  document.querySelector('.dialog-close')?.addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', event => {
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog?.addEventListener('close', () => { document.querySelector('#copy-status').textContent = ''; });
  document.querySelector('#citation-copy')?.addEventListener('click', async () => {
    const text = document.querySelector('#bibtex').textContent;
    try {
      await navigator.clipboard.writeText(text);
      document.querySelector('#copy-status').textContent = 'Copied to clipboard.';
    } catch (_) {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(document.querySelector('#bibtex'));
      selection.removeAllRanges();
      selection.addRange(range);
      document.querySelector('#copy-status').textContent = 'Citation selected. Tap Copy in the selection menu, or press Ctrl+C or ⌘C.';
    }
  });
  document.querySelector('#print-cv')?.addEventListener('click', () => window.print());

  function revealProject() {
    const project = document.getElementById(location.hash.slice(1));
    if (project?.matches('#research article')) project.querySelector('details').open = true;
  }
  window.addEventListener('hashchange',revealProject);
  revealProject();
  if (location.hash === '#documents') location.replace('#research');
})();
