(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Mobiel menu: paneel met de links onder de header */
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('hoofdmenu');
  if (btn && nav) {
    const icon = btn.querySelector('i');
    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      icon.className = open ? 'ph ph-x' : 'ph ph-list';
    };
    btn.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('click', (e) => { if (!e.target.closest('.site-header')) setOpen(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); btn.focus(); }
    });
    window.matchMedia('(min-width: 1140px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
  }

  /* Sticky header: klasse is-scrolled zodra je scrolt (sentinel, geen scroll-listener) */
  const header = document.querySelector('.site-header');
  const sentinel = document.querySelector('.header-sentinel');
  if (header && sentinel && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => header.classList.toggle('is-scrolled', !e.isIntersecting), { threshold: 0 }).observe(sentinel);
  }

  /* Actieve sectie: de link in het menu krijgt een lijn zolang je in die sectie bent */
  const navLinks = [...document.querySelectorAll('.nav ul a[href^="#"]')];
  const spyTargets = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if (spyTargets.length && 'IntersectionObserver' in window) {
    const setCurrent = (id) => navLinks.forEach((a) => {
      if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setCurrent(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    spyTargets.forEach((t) => spy.observe(t));
    // Boven de eerste sectie (in de hero) is er geen actieve link
    const hero = document.querySelector('.hero');
    if (hero) new IntersectionObserver(([e]) => { if (e.isIntersecting) setCurrent(''); }, { rootMargin: '-45% 0px -50% 0px' }).observe(hero);
  }

  /* Materiaalkaart in de hero: wisselt elke 5 s, pauzeert bij aanwijzen of focus, staat stil bij 'minder beweging' */
  const heroCard = document.querySelector('[data-hero-card]');
  if (heroCard) {
    const slides = [...heroCard.querySelectorAll('.hero-slide')];
    const prev = heroCard.querySelector('[data-prev]');
    const next = heroCard.querySelector('[data-next]');
    let current = 0;
    let timer = null;
    const show = (n) => {
      current = (n + slides.length) % slides.length;
      slides.forEach((s, k) => {
        const on = k === current;
        s.classList.toggle('is-active', on);
        s.inert = !on;
        s.setAttribute('aria-hidden', String(!on));
      });
    };
    const stop = () => { clearInterval(timer); timer = null; };
    const play = () => { stop(); if (!reduce) timer = setInterval(() => show(current + 1), 5000); };
    if (prev) prev.addEventListener('click', () => { show(current - 1); play(); });
    if (next) next.addEventListener('click', () => { show(current + 1); play(); });
    heroCard.addEventListener('mouseenter', stop);
    heroCard.addEventListener('mouseleave', play);
    heroCard.addEventListener('focusin', stop);
    heroCard.addEventListener('focusout', (e) => { if (!heroCard.contains(e.relatedTarget)) play(); });
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : play()));
    show(0);
    play();
  }

  /* Merkenbalk: de rij logo's wordt één keer gekopieerd (verborgen voor schermlezers), zodat de band naadloos doorloopt */
  const track = document.querySelector('.marquee-track');
  if (track && !reduce) {
    const copy = track.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.querySelectorAll('img').forEach((img) => { img.alt = ''; });
    track.after(copy);
    track.parentElement.classList.add('is-moving');
  }

  /* Veelgestelde vragen: antwoord schuift soepel open en dicht; er staat er steeds één open.
     Zonder JS doet <details name="faq"> hetzelfde, maar dan zonder animatie. */
  const faqItems = [...document.querySelectorAll('.faq-list details')];
  if (faqItems.length && !reduce) {
    const DUR = 420;
    const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
    const running = new Map();
    const animate = (d, open) => {
      const body = d.querySelector('.faq-answer');
      // Eerst meten: een lopende animatie stopt dan op de plek waar hij is. Een dichte vraag start op 0
      // (Chrome geeft bij een gesloten <details> anders de volle hoogte terug).
      const from = d.open ? body.getBoundingClientRect().height : 0;
      running.get(d)?.cancel();
      if (open) d.open = true;
      d.classList.toggle('is-closing', !open);
      const to = open ? body.scrollHeight : 0;
      const anim = body.animate(
        [{ height: from + 'px', opacity: open ? 0 : 1 }, { height: to + 'px', opacity: open ? 1 : 0 }],
        { duration: DUR, easing: EASE }
      );
      running.set(d, anim);
      anim.onfinish = () => {
        running.delete(d);
        if (!open) { d.open = false; d.classList.remove('is-closing'); }
      };
    };
    faqItems.forEach((d) => {
      d.removeAttribute('name'); // de browser zou andere vragen anders direct (zonder animatie) sluiten
      d.querySelector('summary').addEventListener('click', (e) => {
        e.preventDefault();
        const opening = !d.open || d.classList.contains('is-closing');
        if (opening) faqItems.forEach((o) => { if (o !== d && o.open && !o.classList.contains('is-closing')) animate(o, false); });
        animate(d, opening);
      });
    });
  }

  /* Start een project: knoppen met data-start vinken de juiste dienst alvast aan */
  const starter = document.querySelector('[data-starter]');
  if (starter) {
    document.querySelectorAll('[data-start]').forEach((a) => a.addEventListener('click', () => {
      const box = [...starter.elements.dienst].find((i) => i.value === a.dataset.start);
      if (box) box.checked = true;
    }));

    const status = starter.querySelector('.form-status');
    const rules = {
      naam: (v) => (v.trim() ? '' : 'Vul je naam in.'),
      telefoon: (v) => ((v.match(/\d/g) || []).length >= 8 ? '' : 'Vul een telefoonnummer in, dan kunnen we je bellen.'),
    };
    const check = (name) => {
      const input = starter.elements[name];
      const msg = rules[name](input.value);
      input.setAttribute('aria-invalid', String(Boolean(msg)));
      document.getElementById(input.id + '-fout').textContent = msg;
      return !msg;
    };
    Object.keys(rules).forEach((name) => {
      // pas na het verlaten van het veld controleren, en alleen opnieuw als er al een fout stond
      starter.elements[name].addEventListener('blur', (e) => { if (e.target.value || e.target.getAttribute('aria-invalid') === 'true') check(name); });
    });
    starter.addEventListener('submit', (e) => {
      e.preventDefault();
      const bad = Object.keys(rules).filter((name) => !check(name));
      if (bad.length) { status.textContent = ''; starter.elements[bad[0]].focus(); return; }
      const diensten = [...starter.elements.dienst].filter((i) => i.checked).map((i) => i.value);
      const body = [
        'Naam: ' + starter.elements.naam.value.trim(),
        'Telefoon: ' + starter.elements.telefoon.value.trim(),
        'Waar gaat het om: ' + (diensten.join(', ') || 'nog niet gekozen'),
        '',
        starter.elements.bericht.value.trim(),
      ].join('\n');
      const link = starter.querySelector('.form-mailto');
      link.href = 'mailto:info@mdstoffering.nl?subject=' + encodeURIComponent('Aanvraag via de website') + '&body=' + encodeURIComponent(body);
      link.click();
      status.textContent = 'Je mailprogramma opent met je aanvraag. Verstuur de mail om hem bij ons te krijgen.';
    });
  }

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
