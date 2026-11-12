(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Laadscherm: minimaal ~1 s tonen, dan omhoog schuiven en de hero starten */
  const loader = document.querySelector('.loader');
  const root = document.documentElement;
  if (loader && root.classList.contains('is-loading')) {
    const start = performance.now();
    let done = false;
    const finish = () => {
      if (done) return; done = true;
      const wait = Math.max(0, 1000 - (performance.now() - start));
      setTimeout(() => {
        loader.classList.add('is-leaving');
        root.classList.remove('is-loading');
        loader.addEventListener('animationend', (e) => { if (e.target === loader) loader.remove(); });
      }, wait);
    };
    const heroImg = document.querySelector('.hero-main img');
    if (heroImg && !heroImg.complete) {
      heroImg.addEventListener('load', finish, { once: true });
      heroImg.addEventListener('error', finish, { once: true });
    } else finish();
    setTimeout(finish, 3000); // vangnet bij een trage verbinding
  }

  /* Mobiel menu */
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('hoofdmenu');
  if (btn && nav) {
    const icon = btn.querySelector('i');
    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);
      btn.setAttribute('aria-expanded', String(open));
      icon.className = open ? 'ph ph-x' : 'ph ph-list';
    };
    btn.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); btn.focus(); }
    });
    window.matchMedia('(min-width: 1200px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
  }

  /* Sticky header: zakt naar de bovenrand zodra je scrolt (sentinel, geen scroll-listener) */
  const header = document.querySelector('.site-header');
  const sentinel = document.querySelector('.header-sentinel');
  if (header && sentinel && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => header.classList.toggle('is-scrolled', !e.isIntersecting), { threshold: 0 }).observe(sentinel);
  }

  /* Een greep: de dienst onder de muis (of met focus) wordt actief, de foto rechts wisselt mee */
  const greepLinks = document.querySelectorAll('.greep-list a');
  const greepShots = document.querySelectorAll('.greep-shot');
  const setGreep = (n) => {
    greepLinks.forEach((l) => l.classList.toggle('is-active', l.dataset.greep === n));
    greepShots.forEach((s) => s.classList.toggle('is-active', s.dataset.greep === n));
  };
  greepLinks.forEach((l) => {
    l.addEventListener('mouseenter', () => setGreep(l.dataset.greep));
    l.addEventListener('focus', () => setGreep(l.dataset.greep));
  });

  /* Onthullen bij scrollen (IntersectionObserver, geen scroll-listener op window) */
  const items = document.querySelectorAll('[data-reveal]');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
  items.forEach((el) => io.observe(el));
})();
