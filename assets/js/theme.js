const themeToggle = document.getElementById('theme-toggle');
const pageRoot = document.documentElement;

themeToggle.setAttribute('aria-pressed', String(pageRoot.dataset.theme === 'dark'));

themeToggle.addEventListener('click', () => {
  const dark = pageRoot.dataset.theme !== 'dark';
  const theme = dark ? 'dark' : 'light';
  pageRoot.dataset.theme = theme;
  themeToggle.setAttribute('aria-pressed', String(dark));

  try {
    localStorage.setItem('theme', theme);
  } catch {
    // The current page can still change theme when storage is unavailable.
  }
});
