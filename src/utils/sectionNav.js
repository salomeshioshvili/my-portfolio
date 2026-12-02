/**
 * Vite serves this app under a trailing-slash base (e.g. /my-portfolio/).
 * React Router's navigate('/') rewrites the browser URL to /my-portfolio (no
 * slash). That misses the home route and 404s on reload — blank/black screen.
 */
export function homeUrl(hashId = '') {
  const base = import.meta.env.BASE_URL || '/';
  const normalized = base.endsWith('/') ? base : `${base}/`;
  return hashId ? `${normalized}#${hashId}` : normalized;
}

/**
 * Go to a home-page section (#projects, #about, …).
 * If that section is on the current page, scroll to it.
 * Otherwise (e.g. reading a blog post) do a full navigation to home + hash.
 */
export function goToHomeSection(hashId = '') {
  const targetId = hashId || 'home';
  const el = document.getElementById(targetId);

  // Section is on this page — just scroll
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', homeUrl(hashId));
    return;
  }

  // Section isn't mounted (blog post / other route) — full load with trailing slash
  window.location.assign(homeUrl(hashId));
}
