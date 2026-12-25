(() => {
  const root = document.documentElement;
  const themeButton = document.getElementById('themeToggle');
  const themeLabel = themeButton && themeButton.querySelector('.theme-label');
  const themeIcon = themeButton && themeButton.querySelector('.theme-icon');
  const storageKey = 'tacithomes-theme';

  function setTheme(theme, save) {
    const isDark = theme === 'dark';
    root.dataset.theme = isDark ? 'dark' : 'light';
    if (themeButton) {
      themeButton.setAttribute('aria-pressed', String(isDark));
      themeButton.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      if (themeLabel) themeLabel.textContent = isDark ? 'Light mode' : 'Dark mode';
      if (themeIcon) themeIcon.textContent = isDark ? '☼' : '◐';
    }
    if (save) {
      try { localStorage.setItem(storageKey, theme); } catch (_) { /* Storage is optional. */ }
    }
  }

  let storedTheme = null;
  try { storedTheme = localStorage.getItem(storageKey); } catch (_) { /* Use system preference. */ }
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  setTheme(storedTheme === 'dark' || storedTheme === 'light' ? storedTheme : (prefersDark ? 'dark' : 'light'), false);
  themeButton && themeButton.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true));

  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  function closeMenu() {
    if (!navToggle || !navLinks) return;
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation');
  }
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navToggle.getAttribute('aria-expanded') !== 'true';
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      navLinks.classList.toggle('open', open);
    });
    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
    document.addEventListener('click', event => {
      if (navLinks.classList.contains('open') && !navLinks.contains(event.target) && !navToggle.contains(event.target)) closeMenu();
    });
  }

  const roleCard = document.getElementById('roleCard');
  if (roleCard) {
    const front = roleCard.querySelector('.role-front');
    const back = roleCard.querySelector('.role-back');
    roleCard.addEventListener('click', () => {
      const open = roleCard.getAttribute('aria-expanded') !== 'true';
      roleCard.setAttribute('aria-expanded', String(open));
      roleCard.setAttribute('aria-label', open ? 'Show the front of the note' : 'Show more about my approach');
      if (front) front.setAttribute('aria-hidden', String(open));
      if (back) back.setAttribute('aria-hidden', String(!open));
    });
  }

  const options = Array.from(document.querySelectorAll('.add-price'));
  const total = document.getElementById('totalPrice');
  const count = document.getElementById('estimateCount');
  const emailLink = document.getElementById('estimateEmail');
  const note = document.getElementById('projectNote');
  const reset = document.getElementById('resetEstimate');
  const formatter = new Intl.NumberFormat('en-KE');
  function updateEstimate() {
    const selected = options.filter(option => option.getAttribute('aria-pressed') === 'true');
    const amount = selected.reduce((sum, option) => sum + Number(option.dataset.price || 0), 0);
    if (total) total.textContent = `KSh ${formatter.format(amount)}`;
    if (count) count.textContent = selected.length ? `${selected.length} starting point${selected.length === 1 ? '' : 's'} selected` : 'Nothing selected yet';
    if (emailLink) {
      const lines = selected.map(option => {
        const row = option.closest('.price-row');
        const name = row ? row.querySelector('h3').textContent.trim() : 'Project option';
        return `${name} — KSh ${formatter.format(Number(option.dataset.price || 0))}`;
      });
      const details = lines.length ? lines.join('\n') : 'I would like to discuss a project.';
      const noteText = note && note.value.trim() ? `\n\nProject note: ${note.value.trim()}` : '';
      const body = `${details}\n\nStarting estimate: KSh ${formatter.format(amount)}\nThis is a starting estimate, not a final quote.${noteText}`;
      emailLink.href = `mailto:jmgitahi590@gmail.com?subject=${encodeURIComponent('Project estimate — TACITHOMES')}&body=${encodeURIComponent(body)}`;
    }
  }
  options.forEach(option => option.addEventListener('click', () => {
    option.setAttribute('aria-pressed', String(option.getAttribute('aria-pressed') !== 'true'));
    updateEstimate();
  }));
  note && note.addEventListener('input', updateEstimate);
  reset && reset.addEventListener('click', () => {
    options.forEach(option => option.setAttribute('aria-pressed', 'false'));
    updateEstimate();
  });
  updateEstimate();
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
