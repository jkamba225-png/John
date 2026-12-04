(() => {
  const storageKey = 'john-portfolio-theme';
  const root = document.documentElement;
  const moonIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.2A8.5 8.5 0 0 1 8.8 3.8 8.5 8.5 0 1 0 20.2 15.2Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const sunIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  const applyTheme = (theme) => { root.dataset.theme = theme; const button = document.querySelector('.theme-toggle'); if (!button) return; const dark = theme === 'dark'; button.innerHTML = dark ? sunIcon : moonIcon; button.setAttribute('aria-label', dark ? 'Activer le thème clair' : 'Activer le thème sombre'); button.setAttribute('title', dark ? 'Activer le thème clair' : 'Activer le thème sombre'); };
  let savedTheme = 'light';
  try { savedTheme = localStorage.getItem(storageKey) || 'light'; } catch (_) {}
  applyTheme(savedTheme === 'dark' ? 'dark' : 'light');
  document.addEventListener('DOMContentLoaded', () => { const button = document.querySelector('.theme-toggle'); if (!button) return; button.addEventListener('click', () => { const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark'; applyTheme(nextTheme); try { localStorage.setItem(storageKey, nextTheme); } catch (_) {} }); });
})();
