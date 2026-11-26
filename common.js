// ─── Shared layout injected into every page ───────────────────────────────────
// Just add to any page's <head>:
//   <link rel="stylesheet" href="/style.css">
//   <script src="/layout.js" defer></script>

(function () {
  // ── Detect current page for active nav link ──────────────────────────────────
  const path = window.location.pathname;

  // ── Navbar links — edit these to match your pages ────────────────────────────
  const links = [
    { label: 'Home',     href: '/index.html' },
    { label: 'About',    href: '/about.html' },
    { label: 'Projects', href: '/projects.html' },
    { label: 'Contact',  href: '/contact.html' },
  ];

  const navItems = links.map(({ label, href }) => {
    const isActive = path === href || (href === '/index.html' && path === '/');
    return `<li><a href="${href}"${isActive ? ' class="active"' : ''}>${label}</a></li>`;
  }).join('');

  // ── Inject background ─────────────────────────────────────────────────────────
  const bg = document.createElement('div');
  bg.className = 'background';
  document.body.prepend(bg);

  // ── Inject navbar ─────────────────────────────────────────────────────────────
  const nav = document.createElement('nav');
  nav.className = 'navbar';
  nav.innerHTML = `
    <a href="/index.html" class="navbar-brand">My Site</a>
    <ul class="navbar-links">${navItems}</ul>
  `;
  document.body.prepend(nav);
})();