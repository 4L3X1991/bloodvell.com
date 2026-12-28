/* BLOODVELL – Bewegung & Effekte (v2)
   Alles hier ist Zusatz: ohne diese Datei funktioniert die Seite genauso.
   Bei "Bewegung reduzieren" im Betriebssystem bleibt alles still. */
(() => {
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  root.classList.add('fx');
  if (calm) root.classList.add('fx--calm');

  /* ---------- Kontakt-Button und Statistik aus inhalt.js ---------- */
  const data = window.BLOODVELL || {};
  const mail = data.kontakt && data.kontakt.email;
  const cbtn = document.getElementById('contact-btn');
  if (cbtn && mail) { cbtn.href = 'mailto:' + mail + '?subject=Booking%20%2F%20Feature%20%E2%80%93%20Bloodvell'; cbtn.hidden = false; }
  const st = document.getElementById('stat-releases');
  if (st && Array.isArray(data.releases)) st.textContent = String(data.releases.length);

  /* ---------- Abschnitte einblenden (einmal pro Abschnitt) ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if (calm || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        if (e.target.id === 'deck') deal(e.target);
        io.unobserve(e.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach((el) => io.observe(el));
  }

  /* ---------- Startbildschirm: Filmschleife aus dem Bloody Valley ----------
     Das Standbild steht sofort. Der Film kommt erst nach dem Laden dazu und
     pausiert, sobald man weiterscrollt. Nicht bei "Bewegung reduzieren" oder Datensparen. */
  const wv = document.getElementById('world');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
  if (wv && !still) {
    const wide = matchMedia('(min-aspect-ratio: 1/1)');
    let seen = true;
    const go = () => { if (seen && !document.hidden) wv.play().catch(() => {}); else wv.pause(); };
    const pick = () => { wv.classList.remove('is-on'); wv.src = `assets/world/start-${wide.matches ? 'd' : 'm'}.mp4?v=8`; go(); };
    wv.muted = true;
    wv.addEventListener('playing', () => wv.classList.add('is-on'));
    wide.addEventListener('change', pick);
    new IntersectionObserver((e) => { seen = e[0].isIntersecting; if (wv.src) go(); }).observe(wv);
    document.addEventListener('visibilitychange', () => { if (wv.src) go(); });
    if (document.readyState === 'complete') pick(); else addEventListener('load', pick, { once: true });
  }

  /* ---------- Trailer: großer Startknopf statt winziger Leiste ---------- */
  const tv = document.getElementById('trailer-video'), tp = document.getElementById('trailer-play');
  if (tv && tp) {
    tv.controls = false; tp.hidden = false;
    tp.addEventListener('click', () => { tv.play().catch(() => {}); });
    tv.addEventListener('play', () => { tp.hidden = true; tv.controls = true; });
    tv.addEventListener('ended', () => { tv.controls = false; tp.hidden = false; tv.load(); });
  }

  /* ---------- Trailer-Auswahl ---------- */
  document.querySelectorAll('.trailer__pick button').forEach((b, i, all) => b.addEventListener('click', () => {
    all.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    tv.pause(); tv.poster = b.dataset.poster; tv.src = b.dataset.src; tv.controls = false; tp.hidden = false;
  }));

  /* ---------- Kathedrale hinter der neuen Single: Film nur, solange sie zu sehen ist ---------- */
  const df = document.getElementById('drop-film');
  if (df && !still && document.body.classList.contains('has-drop')) {
    df.muted = true;
    df.addEventListener('playing', () => df.classList.add('is-on'));
    new IntersectionObserver((e) => {
      if (e[0].isIntersecting) { if (!df.src) df.src = `assets/world/denim-${matchMedia('(min-aspect-ratio: 1/1)').matches ? 'd' : 'm'}.mp4?v=10`; df.play().catch(() => {}); } else if (df.src) df.pause();
    }, { rootMargin: '200px' }).observe(document.getElementById('neu'));
  }

  /* ---------- Raumlicht: das Deck nimmt die Farbe der aktiven Karte an ---------- */
  const deckEl = document.getElementById('deck'), listEl = document.getElementById('cards'), count = document.getElementById('deck-count');
  let active = null;
  const light = (card) => {
    if (!card || card === active) return;
    active = card;
    deckEl.style.setProperty('--room', card.style.getPropertyValue('--tone'));
    const all = [...listEl.querySelectorAll('.card:not([hidden])')];
    if (count) count.innerHTML = all.map((c) => `<i${c === card ? ' class="on"' : ''}></i>`).join('');
  };
  if (deckEl && listEl) {
    light(listEl.querySelector('.card:not([hidden])'));
    listEl.addEventListener('pointerover', (e) => { if (e.pointerType === 'mouse') light(e.target.closest('.card')); });
    listEl.addEventListener('focusin', (e) => light(e.target.closest('.card')));
    listEl.addEventListener('scroll', () => {
      const mid = listEl.getBoundingClientRect().left + listEl.clientWidth / 2;
      let best = null, dist = 1e9;
      listEl.querySelectorAll('.card:not([hidden])').forEach((c) => { const r = c.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - mid); if (d < dist) { dist = d; best = c; } });
      light(best);
    }, { passive: true });
  }

  /* ---------- Karten austeilen: der große Moment im Deck ---------- */
  function deal(deck) {
    const cards = [...deck.querySelectorAll('.card:not([hidden])')];
    cards.forEach((c, i) => {
      c.style.setProperty('--deal-delay', `${i * 70}ms`);
      c.classList.add('is-dealt');
    });
  }
  if (calm) document.querySelectorAll('.card').forEach((c) => c.classList.add('is-dealt'));

  /* ---------- Holo-Folie + 3D-Neigung (nur Maus) ---------- */
  if (fine && !calm) {
    const bind = (el, max) => {
      let raf = 0, px = 0.5, py = 0.5;
      const paint = () => {
        raf = 0;
        el.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        el.style.setProperty('--my', (py * 100).toFixed(1) + '%');
        el.style.setProperty('--rx', ((0.5 - py) * max).toFixed(2) + 'deg');
        el.style.setProperty('--ry', ((px - 0.5) * max).toFixed(2) + 'deg');
      };
      el.addEventListener('pointermove', (ev) => {
        const r = el.getBoundingClientRect();
        px = Math.min(1, Math.max(0, (ev.clientX - r.left) / r.width));
        py = Math.min(1, Math.max(0, (ev.clientY - r.top) / r.height));
        el.classList.add('is-tilting');
        if (!raf) raf = requestAnimationFrame(paint);
      });
      el.addEventListener('pointerleave', () => {
        el.classList.remove('is-tilting');
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      });
    };
    const watch = () => document.querySelectorAll('.card:not([data-fx]), .neu__cover:not([data-fx])').forEach((el) => {
      el.dataset.fx = '1';
      bind(el, el.classList.contains('card') ? 14 : 8);
    });
    watch();
    // geheime Karte erscheint später
    new MutationObserver(watch).observe(document.getElementById('cards') || document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
  }

  /* ---------- Handy: Holo-Glanz folgt dem Wischen durchs Deck ---------- */
  const strip = document.getElementById('cards');
  if (strip && !fine && !calm) {
    let raf2 = 0;
    const shine = () => {
      raf2 = 0;
      const mid = innerWidth / 2;
      strip.querySelectorAll('.card:not([hidden])').forEach((c) => {
        const r = c.getBoundingClientRect();
        const d = ((r.left + r.width / 2) - mid) / r.width;      // -1 … 1 um die Mitte
        const k = Math.max(0, 1 - Math.abs(d));
        c.style.setProperty('--mx', (50 - d * 60).toFixed(1) + '%');
        c.style.setProperty('--my', (35 + d * 20).toFixed(1) + '%');
        c.style.setProperty('--focus', k.toFixed(3));
      });
    };
    const kick = () => { if (!raf2) raf2 = requestAnimationFrame(shine); };
    strip.addEventListener('scroll', kick, { passive: true });
    addEventListener('scroll', kick, { passive: true });
    addEventListener('resize', kick);
    root.classList.add('fx--touch');
    kick();
  }

  /* ---------- Fortschrittsbalken: "Loading" beim Scrollen ---------- */
  const bar = document.createElement('div');
  bar.className = 'loadbar'; bar.setAttribute('aria-hidden', 'true');
  bar.innerHTML = '<span></span>';
  document.body.appendChild(bar);
  let ticking = false, lastY = scrollY;
  const onScroll = () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.setProperty('--p', max > 0 ? (scrollY / max).toFixed(4) : 0);
      root.classList.toggle('is-scrolled', scrollY > innerHeight * 0.6);
      // Schalter oben: beim Runterscrollen weg, beim Hochscrollen wieder da
      const y = scrollY;
      if (Math.abs(y - lastY) > 6) { root.classList.toggle('hud-away', y > lastY && y > 200); lastY = y; }
      ticking = false;
    });
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Startbildschirm: Parallax des Logos ---------- */
  if (fine && !calm) {
    const boot = document.querySelector('.boot');
    const logo = document.querySelector('.boot__logo');
    if (boot && logo) {
      boot.addEventListener('pointermove', (ev) => {
        const x = ev.clientX / innerWidth - 0.5, y = ev.clientY / innerHeight - 0.5;
        logo.style.setProperty('--lx', (x * 18).toFixed(1) + 'px');
        logo.style.setProperty('--ly', (y * 12).toFixed(1) + 'px');
      });
    }
  }

  /* ---------- Spielfigur zum Drehen (24 Ansichten in einem Bild, 6 x 4) ---------- */
  const fig = document.getElementById('figur');
  if (fig) {
    const N = 24, COLS = 6, ROWS = 4;
    let pos = 0, ready = false, touched = false;
    const show = () => {
      const k = ((Math.round(pos) % N) + N) % N;
      fig.style.backgroundPosition = `${(k % COLS) / (COLS - 1) * 100}% ${Math.floor(k / COLS) / (ROWS - 1) * 100}%`;
      fig.setAttribute('aria-valuenow', k * 15);
    };
    const load = () => new Promise((ok) => {
      const im = new Image();
      im.onload = () => {
        fig.style.backgroundImage = `url("${im.src}")`;
        fig.style.backgroundSize = `${COLS * 100}% ${ROWS * 100}%`;
        ready = true; show(); ok();
      };
      im.src = fig.dataset.src;
    });
    const spin = () => {
      // eine ganze Drehung beim ersten Erscheinen
      const t0 = performance.now(), D = 2600;
      const step = (t) => {
        if (touched) return;
        const u = Math.min(1, (t - t0) / D);
        pos = N * (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);
        show();
        if (u < 1) requestAnimationFrame(step); else pos = 0;
      };
      requestAnimationFrame(step);
    };
    new IntersectionObserver((es, ob) => {
      if (!es.some((e) => e.isIntersecting)) return;
      ob.disconnect(); load();
    }, { rootMargin: '600px' }).observe(fig);
    new IntersectionObserver((es, ob) => {
      if (!es.some((e) => e.isIntersecting)) return;
      ob.disconnect();
      if (!calm) { const go = () => (ready ? spin() : setTimeout(go, 120)); go(); }
    }, { threshold: 0.55 }).observe(fig);
    let x0 = null, p0 = 0;
    fig.addEventListener('pointerdown', (ev) => { touched = true; x0 = ev.clientX; p0 = pos; fig.setPointerCapture(ev.pointerId); });
    fig.addEventListener('pointermove', (ev) => { if (x0 === null || !ready) return; pos = p0 + (ev.clientX - x0) / fig.clientWidth * N * 0.9; show(); });
    ['pointerup', 'pointercancel'].forEach((n) => fig.addEventListener(n, () => { x0 = null; }));
    fig.addEventListener('keydown', (ev) => {
      const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[ev.key];
      if (!d) return;
      ev.preventDefault(); touched = true; pos += d; show();
    });
  }
})();
