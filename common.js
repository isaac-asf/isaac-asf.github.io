// ─── Shared layout injected into every page ───────────────────────────────────
// Add this to any page's <head>:
//   <link rel="stylesheet" href="/style.css">
//   <script src="/common.js" defer></script>

(function () {
  'use strict';

  // Lets the CSS know JavaScript is running (used by the scroll-reveal styles)
  document.documentElement.classList.add('js');

  // Guard against the script being included twice
  if (document.querySelector('.navbar')) return;

  // ── Settings — edit these ────────────────────────────────────────────────────
  const SITE_NAME = 'Isaac';

  const links = [
    { label: 'Home',     href: '/' },
    { label: 'About',    href: '/about.html' },
    { label: 'Projects', href: '/projects.html' },
    { label: 'Contact',  href: '/contact.html' },
  ];

  // ── Normalise paths so "/about", "/about/" and "/about.html" all match ───────
  const normalize = (p) => {
    const s = p.replace(/\.html$/, '').replace(/\/+$/, '');
    return s === '' || s === '/index' ? '/' : s;
  };

  const current = normalize(window.location.pathname);

  const navItems = links.map(({ label, href }) => {
    const isActive = normalize(href) === current;
    return `<li><a href="${href}"${isActive ? ' class="active" aria-current="page"' : ''}>${label}</a></li>`;
  }).join('');

  // ── Inject background ────────────────────────────────────────────────────────
  const bg = document.createElement('div');
  bg.className = 'background';
  bg.setAttribute('aria-hidden', 'true');
  document.body.prepend(bg);

  // ── Inject navbar ────────────────────────────────────────────────────────────
  const nav = document.createElement('nav');
  nav.className = 'navbar';
  nav.setAttribute('aria-label', 'Main');
  nav.innerHTML = `
    <a href="/" class="navbar-brand">${SITE_NAME}</a>
    <button class="navbar-toggle" type="button" aria-expanded="false" aria-controls="navbar-links" aria-label="Toggle menu">&#9776;</button>
    <ul class="navbar-links" id="navbar-links">${navItems}</ul>
  `;
  document.body.prepend(nav);

  // ── Mobile menu ──────────────────────────────────────────────────────────────
  const toggle = nav.querySelector('.navbar-toggle');

  const setOpen = (open) => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.innerHTML = open ? '&#10005;' : '&#9776;';
  };

  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  nav.querySelectorAll('.navbar-links a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  window.addEventListener('resize', () => { if (window.innerWidth > 640) setOpen(false); });

  // ── Scroll reveal ────────────────────────────────────────────────────────────
  // Anything with class="reveal" fades in when scrolled into view.
  // Direct children of <main> get it automatically.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !reduceMotion) {
    const targets = document.querySelectorAll('.reveal, main > *');

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    targets.forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${Math.min(i, 8) * 50}ms`;
      io.observe(el);
    });
  }
})();
