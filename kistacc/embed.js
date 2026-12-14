const embedMode = new URLSearchParams(location.search).get('embed');
const embedded = embedMode === '1' || (window.self !== window.top && embedMode !== 'site');
if (embedded) {
  document.documentElement.classList.add('embedded');
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#')) return;
    const url = new URL(href, location.href);
    if (url.origin === location.origin && url.pathname.includes('/kistacc/') && url.pathname.endsWith('.html')) {
      url.searchParams.set('embed', '1'); link.href = url.href;
    }
  });
}
const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');
if (toggle && navigation) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    navigation.classList.toggle('open', open);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
      navigation.classList.remove('open');
      document.querySelectorAll('.research-dropdown[open]').forEach(item => item.removeAttribute('open'));
    }
  });
}

// Keep anchored sections visible beneath the sticky header at every menu width.
const siteHeader = document.querySelector('.site-header');
if (siteHeader && !embedded && typeof ResizeObserver !== 'undefined') {
  new ResizeObserver(() => {
    document.documentElement.style.setProperty('--header-offset', `${siteHeader.getBoundingClientRect().height + 24}px`);
  }).observe(siteHeader);
}
document.querySelectorAll('.research-dropdown').forEach(dropdown => {
  document.addEventListener('click', event => {
    if (!dropdown.parentElement.contains(event.target)) dropdown.removeAttribute('open');
  });
});

// Whole-site Google Sites embed retains the site's own menu during navigation.
if (embedMode === 'site') {
  document.querySelectorAll('a[href]').forEach(link => {
    const url = new URL(link.getAttribute('href'), location.href);
    if (url.origin === location.origin && url.pathname.includes('/kistacc/') && url.pathname.endsWith('.html')) {
      url.searchParams.set('embed', 'site'); link.href = url.href;
    }
  });
}

// Carry the current content revision across all in-site links, including Google Sites.
const contentRevision = '20261215-menu14-final';
document.querySelectorAll('a[href]').forEach(link => {
 const url = new URL(link.getAttribute('href'), location.href);
 if (url.origin === location.origin && url.pathname.includes('/kistacc/') && url.pathname.endsWith('.html')) {
   url.searchParams.set('v', contentRevision); link.href = url.href;
 }
});
