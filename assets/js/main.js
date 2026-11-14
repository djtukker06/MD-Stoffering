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
    const dots = [...heroCard.querySelectorAll('.hero-dots button')];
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
      dots.forEach((d, k) => d.setAttribute('aria-pressed', String(k === current)));
    };
    const stop = () => { clearInterval(timer); timer = null; };
    const play = () => { stop(); if (!reduce) timer = setInterval(() => show(current + 1), 5000); };
    dots.forEach((d, k) => d.addEventListener('click', () => { show(k); play(); }));
    heroCard.addEventListener('mouseenter', stop);
    heroCard.addEventListener('mouseleave', play);
    heroCard.addEventListener('focusin', stop);
    heroCard.addEventListener('focusout', (e) => { if (!heroCard.contains(e.relatedTarget)) play(); });
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : play()));
    show(0);
    play();
  }

  /* Vloerwijzer: ruimte + wensen -> best passende vloer, met de redenen erbij.
     De punten en redenen komen uit de dienstteksten van MD Stoffering. */
  const wijzer = document.querySelector('[data-wijzer]');
  const result = document.querySelector('.wijzer-result');
  if (wijzer && result) {
    const FLOORS = {
      pvc:        { name: 'PVC', dienst: 'PVC', img: 'dienst-pvc-800.webp', alt: 'Lichte pvc-vloer in houtlook onder een eettafel' },
      laminaat:   { name: 'Laminaat', dienst: 'Laminaat', img: 'dienst-laminaat-800.webp', alt: 'Stoel van rotan en staal op een lichte laminaatvloer' },
      vinyl:      { name: 'Vinyl', dienst: 'Vinyl', img: 'dienst-vinyl-800.webp', alt: 'Woonkamer met een vinylvloer in visgraatpatroon' },
      tapijt:     { name: 'Tapijt', dienst: 'Tapijt', img: 'dienst-tapijt-800.webp', alt: 'Donkergrijs tapijt bij een glazen deur' },
      traptapijt: { name: 'Trap met tapijt', dienst: 'Trapbekleding', img: 'uitgelicht-trap-tapijt-800.webp', alt: 'Witte trap bekleed met antraciet tapijt' },
      trappvc:    { name: 'Trap met pvc', dienst: 'Trapbekleding', img: 'dienst-trap-800.webp', alt: 'Trap bekleed met pvc in houtlook' },
    };
    const ROOMS = {
      woonkamer:  { pvc: [2, 'Past in elke ruimte in huis'], laminaat: [2, 'Natuurlijke uitstraling met houtlook'], vinyl: [2, 'Komt goed tot zijn recht in de woonkamer'], tapijt: [1, 'Geeft de kamer sfeer en warmte'] },
      slaapkamer: { tapijt: [2, 'Geeft de kamer sfeer en comfort'], vinyl: [2, 'Komt goed tot zijn recht in de slaapkamer'], laminaat: [1, 'Natuurlijke uitstraling met houtlook'], pvc: [1, 'Past in elke ruimte in huis'] },
      badkamer:   { pvc: [3, 'Geschikt voor vochtige ruimtes zoals de badkamer'] },
      trap:       { traptapijt: [2, 'Veel keuze, van klassiek tot modern'], trappvc: [2, 'De hele trap of alleen de treden'] },
    };
    const WISHES = {
      verwarming: { pvc: [3, 'Laat warmte goed door, dus geschikt voor vloerverwarming'] },
      schoon:     { pvc: [2, 'Makkelijk te onderhouden'], laminaat: [2, 'Stofzuigen of dweilen is genoeg'], vinyl: [2, 'Makkelijk te reinigen'], trappvc: [2, 'Makkelijk schoon te houden'] },
      zacht:      { tapijt: [3, 'Voelt zacht en warm aan'], vinyl: [1, 'Voelt comfortabel aan'], traptapijt: [3, 'Warm en zacht, ook op blote voeten'] },
      stil:       { tapijt: [3, 'Absorbeert geluid'], pvc: [2, 'Werkt geluiddempend'], vinyl: [1, 'Draagt bij aan de akoestiek'], traptapijt: [3, 'Dempt contactgeluid op de trap'] },
      prijs:      { laminaat: [3, 'Goede verhouding tussen prijs en prestatie'] },
    };
    const el = {
      img: result.querySelector('.wijzer-img img'), name: result.querySelector('.wijzer-name'),
      reasons: result.querySelector('.wijzer-reasons'), alt: result.querySelector('.wijzer-alt'), cta: result.querySelector('[data-start]'),
    };
    let shown = 'pvc';
    const update = () => {
      const room = ROOMS[wijzer.elements.ruimte.value];
      const wishes = [...wijzer.querySelectorAll('input[name="wens"]:checked')].map((i) => i.value);
      const ranked = Object.keys(room).map((key) => {
        let score = room[key][0];
        const reasons = [room[key][1]];
        wishes.forEach((w) => { const m = WISHES[w][key]; if (m) { score += m[0]; reasons.unshift(m[1]); } });
        return { key, score, reasons };
      }).sort((a, b) => b.score - a.score);
      const [best, second] = ranked;
      const floor = FLOORS[best.key];
      el.name.textContent = floor.name;
      el.reasons.replaceChildren(...best.reasons.map((text) => {
        const li = document.createElement('li');
        const i = document.createElement('i');
        i.className = 'ph ph-check'; i.setAttribute('aria-hidden', 'true');
        li.append(i, text);
        return li;
      }));
      el.alt.textContent = second ? 'Ook een optie: ' + FLOORS[second.key].name : '';
      el.cta.dataset.start = floor.dienst;
      if (best.key !== shown) {
        shown = best.key;
        el.img.removeAttribute('srcset');
        el.img.src = 'assets/img/' + floor.img;
        el.img.alt = floor.alt;
        result.classList.remove('is-swapping');
        void result.offsetWidth; // animatie opnieuw starten
        result.classList.add('is-swapping');
      }
    };
    wijzer.addEventListener('change', update);
    wijzer.addEventListener('submit', (e) => e.preventDefault());
    Object.values(FLOORS).forEach((f) => { new Image().src = 'assets/img/' + f.img; }); // vooraf laden, zodat wisselen direct gaat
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
