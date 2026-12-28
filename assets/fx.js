/* BLOODVELL – Bewegung & Effekte (v11)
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

  const deckEl = document.getElementById('deck');

  /* ---------- Bewegung anhalten: Schalter oben rechts ----------
     Hält Filme, Funken, Licht und Kamerafahrten an. Wird gemerkt (bv-motion). */
  const saver = !!navigator.connection?.saveData;
  let still = calm;
  try { still = still || localStorage.getItem('bv-motion') === 'off'; } catch (e) {}
  const onStill = [];
  const hud = document.querySelector('.hud');
  if (hud && !calm) {
    const mb = document.createElement('button');
    mb.className = 'hud__btn hud__btn--motion'; mb.type = 'button';
    mb.innerHTML = '<i aria-hidden="true"></i>';
    const draw = () => {
      root.classList.toggle('fx--still', still);
      const en = still ? 'Play motion' : 'Pause motion', de = still ? 'Bewegung abspielen' : 'Bewegung anhalten';
      mb.dataset.labelEn = en; mb.dataset.labelDe = de;
      mb.setAttribute('aria-label', root.dataset.lang === 'de' ? de : en);
    };
    mb.addEventListener('click', () => {
      still = !still;
      try { localStorage.setItem('bv-motion', still ? 'off' : 'on'); } catch (e) {}
      draw(); onStill.forEach((fn) => fn());
    });
    draw(); hud.prepend(mb);
  }

  /* ---------- Was ist gerade zu sehen? Nur dort bewegt sich etwas ---------- */
  const liveFns = new Map();
  const live = new IntersectionObserver((es) => es.forEach((e) => {
    const on = e.isIntersecting && e.intersectionRect.height > 24;
    e.target.classList.toggle('is-live', on);
    liveFns.get(e.target)?.(on);
  }), { threshold: [0, 0.03, 0.1] });
  const whenLive = (el, fn) => { if (!el) return; liveFns.set(el, fn); live.observe(el); };
  const afterLoad = (fn) => { if (document.readyState === 'complete') fn(); else addEventListener('load', fn, { once: true }); };

  /* ---------- Hintergrundfilme (Start und neue Single) ----------
     Das Standbild steht sofort. Der Film kommt erst nach dem Laden und nur, solange
     der Abschnitt zu sehen ist. Nicht bei "Bewegung reduzieren" oder Datensparen. */
  const wide = matchMedia('(min-aspect-ratio: 1/1)');
  const seenFns = new Map();
  const film = (v, box, name, version) => {
    if (!v || !box) return;
    let seen = false, loaded = false;
    const src = () => `assets/world/${name}-${wide.matches ? 'd' : 'm'}.mp4?v=${version}`;
    const go = () => {
      if (loaded && seen && !still && !saver && !document.hidden) { if (!v.src) v.src = src(); v.play().catch(() => {}); }
      else if (v.src) v.pause();
    };
    v.muted = true;
    v.addEventListener('playing', () => v.classList.add('is-on'));
    wide.addEventListener('change', () => { if (!v.src) return; v.classList.remove('is-on'); v.src = src(); go(); });
    document.addEventListener('visibilitychange', go);
    onStill.push(go);
    seenFns.set(box, (on) => { seen = on; go(); });
    afterLoad(() => { loaded = true; go(); });
  };
  const boot = document.querySelector('.boot'), neu = document.getElementById('neu');
  film(document.getElementById('world'), boot, 'start', 11);
  if (document.body.classList.contains('has-drop')) film(document.getElementById('drop-film'), neu, 'denim', 10);

  /* ---------- Trailer: Vorschaubild kurz vorher, kleine Fassung bei langsamem Netz ---------- */
  const tv = document.getElementById('trailer-video'), tp = document.getElementById('trailer-play');
  const picks = [...document.querySelectorAll('.trailer__pick button')];
  if (tv && tp) {
    const slow = () => saver || /(^|-)(2g|3g)$/.test(navigator.connection?.effectiveType || '');
    const set = (b) => { tv.poster = b.dataset.poster; tv.src = slow() && b.dataset.lite ? b.dataset.lite : b.dataset.src; };
    tv.controls = false; tp.hidden = false;
    new IntersectionObserver((es, ob) => { if (es.some((e) => e.isIntersecting) && picks[0]) { ob.disconnect(); if (!tv.poster) set(picks[0]); } }, { rootMargin: '900px' }).observe(tv);
    tp.addEventListener('click', () => { tv.play().catch(() => {}); });
    tv.addEventListener('play', () => { tp.hidden = true; tv.controls = true; });
    tv.addEventListener('ended', () => { tv.controls = false; tp.hidden = false; tv.load(); });
    picks.forEach((b) => b.addEventListener('click', () => {
      picks.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      tv.pause(); set(b); tv.controls = false; tp.hidden = false;
    }));
  }

  /* ---------- Licht und Luft: Fackeln, Funken, Staub ----------
     Auf jedem Raumbild sitzt eine kleine Zeichenfläche. Die Punkte unten sind die echten
     Lichtquellen im Bild (x, y von 0 bis 1, Größe). Dort flackert es, dort steigen Funken auf. */
  const PLACES = {
    start: { m: { size: [720, 1280], pos: 0.6, embers: 30 }, d: { size: [1600, 900], pos: 0.6, embers: 46 } },
    deck: { m: { size: [720, 1280], fire: [[0.106, 0.487, 1], [0.892, 0.475, 1.1], [0.242, 0.487, 0.55], [0.756, 0.483, 0.65]] },
      d: { size: [1600, 900], fire: [[0.149, 0.455, 1.5], [0.857, 0.43, 1.7], [0.338, 0.485, 0.65], [0.659, 0.476, 0.8]] } },
    about: { m: { size: [720, 1280], glow: [[0.5, 0.62, 5]], embers: 16 }, d: { size: [1600, 900], glow: [[0.428, 0.6, 5]], embers: 22 } },
    art: { m: { size: [720, 1280], fire: [[0.268, 0.472, 0.8, 1], [0.963, 0.475, 0.9, 1], [0.449, 0.485, 0.55]] },
      d: { size: [1600, 900], fire: [[0.144, 0.385, 1.1, 1], [0.729, 0.335, 1.6, 1], [0.393, 0.465, 0.6], [0.698, 0.455, 0.8]] } },
    crew: { m: { size: [720, 1280], glow: [[0.47, 0.51, 2.4]], embers: 14 }, d: { size: [1600, 900], glow: [[0.487, 0.512, 2.4]], embers: 20 } },
    foot: { m: { size: [720, 1280], embers: 26 }, d: { size: [1600, 900], embers: 40 } },
    dust: { m: { dust: 26 }, d: { dust: 40 } },
  };
  // weiche Lichtpunkte einmal zeichnen, danach nur noch kopieren
  const blob = (r, g, b, core) => {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, `rgba(${r},${g},${b},1)`); gr.addColorStop(core, `rgba(${r},${g},${b},.42)`);
    gr.addColorStop(0.6, `rgba(${r},${g},${b},.09)`); gr.addColorStop(1, `rgba(${r},${g},${b},0)`);
    x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return c;
  };
  let LOOK = null;
  const rnd = (a, b) => a + Math.random() * (b - a);
  // unregelmäßiges Flackern: mehrere langsame und schnelle Schwingungen, nie im Takt
  const flick = (t, s) => 0.74 + 0.12 * Math.sin(t * 2.3 + s) + 0.08 * Math.sin(t * 5.7 + s * 2.1) + 0.06 * Math.sin(t * 13.1 + s * 3.7);
  const scenes = [];
  const scene = (section, host, key) => {
    if (!section || !host || calm) return;
    const cv = document.createElement('canvas'); cv.className = 'air'; cv.setAttribute('aria-hidden', 'true');
    host.append(cv);
    const sc = { cv, x: cv.getContext('2d'), key, on: false, W: 0, H: 0, bits: [], flames: [] };
    const fit = () => {
      const w = host.clientWidth, h = cv.clientHeight; if (!w || !h) return;
      const k = Math.min(1, Math.sqrt(7e5 / (w * h)))   /* weiches Licht braucht keine feinen Pixel */;
      sc.W = w; sc.H = h; sc.k = k; cv.width = Math.round(w * k); cv.height = Math.round(h * k);
      const p = sc.p = PLACES[key][wide.matches ? 'd' : 'm'];
      if (p.size) {
        const s = Math.max(w / p.size[0], h / p.size[1]);
        sc.map = (u, v) => [(w - p.size[0] * s) / 2 + u * p.size[0] * s, (h - p.size[1] * s) * (p.pos ?? 0.5) + v * p.size[1] * s];
        sc.unit = s * (p.size[0] > p.size[1] ? 1.25 : 1);
      }
      sc.flames = (p.fire || []).map(([u, v, z, cold], i) => { const [fx, fy] = sc.map(u, v); return { x: fx, y: fy, z: z * sc.unit, cold, s: i * 7.3 + 1, puffs: Array.from({ length: 9 }, (_, n) => ({ a: n / 9 })) }; });
      const n = Math.round((p.embers || p.dust || 0) * scenes.quality);
      sc.bits = Array.from({ length: n }, () => born(sc, true));
    };
    new ResizeObserver(fit).observe(host);
    wide.addEventListener('change', fit);
    seenFns.set(section, ((prev) => (on) => { prev?.(on); sc.on = on; kick(); })(seenFns.get(section)));
    scenes.push(sc);
  };
  scenes.quality = (navigator.hardwareConcurrency || 4) <= 4 && !fine ? 0.7 : 1;
  const born = (sc, first) => {
    const z = Math.pow(Math.random(), 2.2);          // Tiefe: die meisten weit weg, wenige nah
    if (sc.p.dust) return { dust: 1, z, x: rnd(0, sc.W), y: rnd(0, sc.H), vx: rnd(-3, 3), vy: rnd(-4, 1.5), s: rnd(0, 99), a: first ? Math.random() : 0, life: rnd(9, 18) };
    return { z, x: rnd(-0.05, 1.05) * sc.W, y: first ? rnd(0.15, 1) * sc.H : sc.H + 12, vy: -(16 + 46 * z) * rnd(0.75, 1.3), s: rnd(0, 99), a: first ? Math.random() * 0.8 : 0, life: rnd(6, 12) };
  };
  const paint = (sc, t, dt) => {
    const { x, W, H, k } = sc; if (!W) return;
    x.setTransform(k, 0, 0, k, 0, 0); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W, H); x.globalCompositeOperation = 'lighter';
    const dot = (im, px, py, r, a, stretch = 1) => { if (a <= 0.004 || px < -r || px > W + r || py < -r * stretch || py > H + r * stretch) return; x.globalAlpha = Math.min(1, a); x.drawImage(im, px - r, py - r * stretch, r * 2, r * 2 * stretch); };
    (sc.p.glow || []).forEach(([u, v, z], i) => { const [gx, gy] = sc.map(u, v), f = flick(t * 0.7, i * 5 + 2); dot(LOOK.orange, gx, gy, z * 74 * sc.unit * (0.94 + f * 0.1), 0.2 * f, 1.25); });
    sc.flames.forEach((f) => {
      const f1 = flick(t, f.s), hot = f.cold ? LOOK.rose : LOOK.orange;
      dot(hot, f.x, f.y - 12 * f.z, 190 * f.z * (0.9 + f1 * 0.16), 0.42 * f1);          // Schein auf der Wand
      f.puffs.forEach((p, n) => {                                                      // Flamme aus aufsteigenden Ballen
        p.a += dt * (1.15 + 0.5 * ((n * 37 % 10) / 10)); if (p.a > 1) { p.a -= 1; p.d = rnd(-1, 1); }
        const u = p.a, sway = Math.sin(t * 3.1 + f.s + u * 3.2) * 5 * u + (p.d || 0) * 4 * (1 - u);
        const r = (32 - 24 * u) * f.z * (0.85 + f1 * 0.25);
        dot(u < 0.42 ? LOOK.gold : u < 0.74 ? hot : LOOK.red, f.x + sway * f.z, f.y + (20 - 78 * u) * f.z, r, 0.85 * Math.sin(Math.PI * Math.min(1, u * 1.15 + 0.12)), 1.35);
      });
      if (Math.random() < dt * 1.5 * scenes.quality && sc.bits.length < 40) sc.bits.push({ spark: 1, z: rnd(0.05, 0.4), x: f.x + rnd(-5, 5) * f.z, y: f.y - 14 * f.z, vy: -rnd(28, 70), s: rnd(0, 99), a: 0, life: rnd(1, 2.4) });
    });
    for (let i = sc.bits.length - 1; i >= 0; i--) {
      const p = sc.bits[i]; p.a += dt / p.life;
      if (p.a >= 1 || p.y < -20) { if (p.spark) sc.bits.splice(i, 1); else sc.bits[i] = born(sc, false); continue; }
      const fade = Math.min(1, p.a * 6) * Math.min(1, (1 - p.a) * 3);
      if (p.dust) {
        // Staub: sichtbar wird er vor allem dort, wo der Lichtstrahl steht
        p.x += (p.vx + 5 * Math.sin(t * 0.23 + p.s)) * dt; p.y += (p.vy + 3 * Math.sin(t * 0.31 + p.s * 1.7)) * dt;
        const beam = Math.max(0, 1 - Math.abs((p.x / W) - (1 - 0.62 * (p.y / H))) * 3.4);
        dot(LOOK.dust, p.x, p.y, 1.6 + p.z * 9, fade * (0.07 + 0.5 * beam) * (1 - p.z * 0.72) * (0.8 + 0.2 * Math.sin(t * 0.9 + p.s)));
      } else {
        // Funken: steigen in Wirbeln, kühlen von Gold über Orange nach Rot ab
        const wind = 16 * Math.sin(t * 0.5 + p.s) + 11 * Math.sin(t * 1.3 + p.y * 0.012 + p.s * 2.3);
        p.x += wind * (0.35 + p.z) * dt; p.y += p.vy * (0.85 + 0.25 * Math.sin(t * 0.8 + p.s)) * dt;
        const im = p.a < 0.3 ? LOOK.gold : p.a < 0.65 ? LOOK.orange : LOOK.red;
        dot(im, p.x, p.y, (p.spark ? 2.2 : 2.4) + p.z * 9, fade * (0.95 - p.z * 0.55) * flick(t * 1.4, p.s), 1.25);
      }
    }
    x.globalAlpha = 1;
  };
  let raf = 0, last = 0, slowFrames = 0;
  const loop = (now) => {
    raf = 0;
    const gap = now - last; last = now;
    const dt = Math.min(0.05, gap / 1000);
    // schafft das Gerät keine ruhigen Bilder, wird die Luft dünner statt ruckelig
    if (gap > 26 && gap < 200) slowFrames++; else if (slowFrames) slowFrames -= 0.25;
    if (slowFrames > 40 && scenes.quality > 0.3) { scenes.quality *= 0.6; slowFrames = 0; scenes.forEach((s) => { s.bits.length = Math.ceil(s.bits.length * 0.6); }); }
    scenes.forEach((s) => { if (s.on) paint(s, now / 1000, dt); });
    if (scenes.some((s) => s.on) && !still && !document.hidden) raf = requestAnimationFrame(loop);
  };
  const kick = () => { if (!raf && !still && !document.hidden && scenes.some((s) => s.on)) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  onStill.push(kick); document.addEventListener('visibilitychange', kick);
  if (!calm) {
    LOOK = { gold: blob(255, 214, 128, 0.22), orange: blob(255, 132, 40, 0.2), red: blob(226, 52, 22, 0.2), rose: blob(255, 120, 190, 0.2), dust: blob(255, 238, 206, 0.24) };
    scene(boot, boot, 'start');
    if (document.body.classList.contains('has-drop')) scene(neu, neu.querySelector('.room'), 'dust');
    document.querySelectorAll('.room[data-room]').forEach((r) => scene(r.parentElement, r.querySelector('.room__cam'), r.dataset.room));
  }
  [boot, ...document.querySelectorAll('main > section, .foot')].forEach((el) => whenLive(el, seenFns.get(el) || (() => {})));

  /* ---------- Durchs Tor: "Press start" fliegt ins Licht und kommt in der Kathedrale an ---------- */
  window.BVFx = {
    enter: (target) => {
      if (still || !boot) return false;
      const flash = document.createElement('div');
      flash.className = 'gate'; flash.setAttribute('aria-hidden', 'true');
      document.body.append(flash);
      boot.classList.add('is-entering');
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'instant' });
        boot.classList.remove('is-entering');
        flash.classList.add('is-through');
        setTimeout(() => flash.remove(), 1300);
      }, 1050);
      return true;
    },
  };

  /* ---------- Raumlicht: das Deck nimmt die Farbe der aktiven Karte an ---------- */
  const listEl = document.getElementById('cards'), count = document.getElementById('deck-count');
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

  /* ---------- Karten: Folie, Glanz und eigener Schatten ---------- */
  const dress = (c) => {
    if (c.querySelector('.card__foil')) return;
    const mk = (cls, inner) => { const e = document.createElement('span'); e.className = cls; e.setAttribute('aria-hidden', 'true'); if (inner) e.append(document.createElement('i')); return e; };
    // eigener Körper: die Karte bewegt sich, ihr Platz in der Reihe bleibt fest (sonst rastet das Wischen falsch ein)
    const body = document.createElement('div'); body.className = 'card__body';
    body.append(...c.childNodes); c.append(body);
    body.prepend(mk('card__shadow'));
    c.querySelector('.card__front').prepend(mk('card__foil', true));
    c.querySelector('.card__front').append(mk('card__glare', true));
  };
  document.querySelectorAll('.card').forEach(dress);

  /* ---------- Karten austeilen: vom Stapel an ihren Platz ---------- */
  function deal(deck) {
    const cards = [...deck.querySelectorAll('.card:not([hidden])')];
    const list = document.getElementById('cards').getBoundingClientRect(), strip = list.width < 560;
    cards.forEach((c, i) => {
      c.classList.add('is-dealt');
      const r = c.getBoundingClientRect();
      if (still || r.left > innerWidth * 1.4) return;
      const dx = strip ? innerWidth * 0.7 : list.left + list.width / 2 - (r.left + r.width / 2), dy = strip ? 24 : innerHeight - r.top;
      c.firstElementChild.animate([
        { opacity: 0, translate: `${dx}px ${dy}px`, rotate: `${strip ? 10 : -16 + i * 3}deg`, scale: 0.72 },
        { opacity: 1, offset: 0.22 },
        { opacity: 1, translate: '0px 0px', rotate: '0deg', scale: 1 },
      ], { duration: 950, delay: i * 90, easing: 'cubic-bezier(.17,.84,.29,1)', fill: 'backwards' });
    });
  }
  if (calm) document.querySelectorAll('.card').forEach((c) => c.classList.add('is-dealt'));

  // Umdrehen: die Karte hebt ab, ihr Schatten wird weicher und kleiner, dann landet sie
  document.getElementById('cards')?.addEventListener('click', (e) => {
    const b = e.target.closest('.card__front, .card__return'); if (!b || still) return;
    const c = b.closest('.card__body'), o = { duration: 760, easing: 'cubic-bezier(.4,0,.3,1)' };
    c.animate([{ translate: '0 0', scale: 1 }, { translate: '0 -14px', scale: 1.05, offset: 0.45 }, { translate: '0 0', scale: 1 }], o);
    c.querySelector('.card__shadow').animate([{ translate: '0 0', scale: 1, opacity: 0.8 }, { translate: '0 34px', scale: 0.84, opacity: 0.38, offset: 0.45 }, { translate: '0 0', scale: 1, opacity: 0.8 }], o);
  });

  /* ---------- Neigen mit Trägheit: Karte, Folie, Glanz und Schatten hängen zusammen ---------- */
  const pose = (el, rx, ry, k) => {
    // rx, ry in Grad; k = wie stark die Folie leuchtet (0 bis 1)
    el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    const foil = el.querySelector?.('.card__foil'); if (!foil) return;
    foil.style.opacity = (0.22 + 0.78 * k).toFixed(3);
    foil.firstElementChild.style.transform = `translate3d(${(ry * 2.1).toFixed(2)}%, ${(-rx * 2.1).toFixed(2)}%, 0)`;
    const gl = el.querySelector('.card__glare'); gl.style.opacity = k.toFixed(3);
    gl.firstElementChild.style.transform = `translate3d(${(ry * 3.2).toFixed(2)}%, ${(-rx * 3.2).toFixed(2)}%, 0)`;
    // das Licht kommt von oben: der Schatten rutscht gegen die Neigung
    el.querySelector('.card__shadow').style.transform = `translate3d(${(-ry * 1.3).toFixed(1)}px, ${(8 + rx * 0.9).toFixed(1)}px, 0)`;
  };
  if (fine && !calm) {
    const moving = new Set(); let tick = 0;
    const run = () => {
      tick = 0;
      moving.forEach((m) => {
        m.x += (m.tx - m.x) * 0.14; m.y += (m.ty - m.y) * 0.14; m.k += (m.tk - m.k) * 0.12;
        if (Math.abs(m.tx - m.x) + Math.abs(m.ty - m.y) + Math.abs(m.tk - m.k) < 0.01) { m.x = m.tx; m.y = m.ty; m.k = m.tk; moving.delete(m); }
        m.draw(m);
      });
      if (moving.size) tick = requestAnimationFrame(run);
    };
    const wake = (m) => { moving.add(m); if (!tick) tick = requestAnimationFrame(run); };
    const bind = (el, max, draw) => {
      const m = { x: 0, y: 0, k: 0, tx: 0, ty: 0, tk: 0, draw };
      el.addEventListener('pointermove', (ev) => {
        if (still || ev.pointerType !== 'mouse') return;
        const r = el.getBoundingClientRect(), f = el.classList.contains('is-flipped') ? 0.35 : 1;
        m.tx = (0.5 - (ev.clientY - r.top) / r.height) * max * f; m.ty = ((ev.clientX - r.left) / r.width - 0.5) * max * f; m.tk = f === 1 ? 1 : 0;
        wake(m);
      });
      el.addEventListener('pointerleave', () => { m.tx = m.ty = m.tk = 0; wake(m); });
    };
    document.querySelectorAll('.card').forEach((el) => bind(el, 16, (m) => pose(el.firstElementChild, m.x, m.y, m.k)));
    const cov = document.querySelector('.neu__cover'); if (cov) bind(cov, 7, (m) => pose(cov, m.x, m.y, 0));
    // Start: das Tal liegt hinter dem Schriftzug und verschiebt sich gegen ihn
    if (boot) {
      const worlds = boot.querySelectorAll('.boot__world'), title = boot.querySelector('.boot__title');
      bind(boot, 1, (m) => {
        worlds.forEach((w) => { w.style.translate = `${(-m.y * 22).toFixed(1)}px ${(m.x * 14).toFixed(1)}px`; });
        title.style.translate = `${(m.y * 9).toFixed(1)}px ${(-m.x * 6).toFixed(1)}px`;
      });
    }
  }

  /* ---------- Handy: Karten drehen sich beim Wischen mit ---------- */
  const strip = document.getElementById('cards');
  if (strip && !fine && !calm) {
    let raf2 = 0; const flat = new WeakSet();
    const shine = () => {
      raf2 = 0;
      if (!deckEl.classList.contains('is-live')) return;
      const mid = innerWidth / 2;
      const seen = [...strip.querySelectorAll('.card:not([hidden])')].map((c) => { const r = c.getBoundingClientRect(); return [c, (r.left + r.width / 2 - mid) / (c.offsetWidth || 1), r.top]; });
      seen.forEach(([c, d, top]) => {
        if (Math.abs(d) > 1.5) { if (flat.has(c)) return; flat.add(c); } else flat.delete(c);
        const row = strip.scrollWidth <= strip.clientWidth + 4;           // Tablet: Raster statt Reihe
        const q = Math.max(-1, Math.min(1, d)), v = Math.max(-1, Math.min(1, top / innerHeight - 0.3));
        const body = c.firstElementChild;
        pose(body, v * 5, row ? 0 : -q * 20, row ? 0.35 : Math.max(0, 1 - Math.abs(d) * 1.15) * 0.8);
        body.style.scale = row ? '' : (1 - Math.min(1, Math.abs(d)) * 0.07).toFixed(3);
      });
    };
    const kick2 = () => { if (!raf2 && !still) raf2 = requestAnimationFrame(shine); };
    strip.addEventListener('scroll', kick2, { passive: true });
    addEventListener('scroll', kick2, { passive: true });
    addEventListener('resize', kick2);
    root.classList.add('fx--touch');
  }

  /* ---------- Countdown: die Zahl fällt an ihren Platz ---------- */
  document.querySelectorAll('#count b').forEach((b) => new MutationObserver(() => {
    if (still || !neu.classList.contains('is-live')) return;
    b.animate([{ transform: 'translateY(-38%)', opacity: 0 }, { transform: 'translateY(4%)', opacity: 1, offset: 0.7 }, { transform: 'none', opacity: 1 }], { duration: 340, easing: 'cubic-bezier(.3,.7,.3,1)' });
  }).observe(b, { childList: true, characterData: true, subtree: true }));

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
      if (!still) { const go = () => (ready ? spin() : setTimeout(go, 120)); go(); }
    }, { threshold: 0.55 }).observe(fig);
    // Loslassen: die Figur dreht mit Schwung aus, statt stehen zu bleiben
    let x0 = null, p0 = 0, vel = 0, tPrev = 0, roll = 0;
    const coast = () => {
      roll = 0; vel *= 0.95; pos += vel; show();
      if (Math.abs(vel) > 0.012 && x0 === null) roll = requestAnimationFrame(coast);
    };
    fig.addEventListener('pointerdown', (ev) => { touched = true; cancelAnimationFrame(roll); vel = 0; tPrev = ev.timeStamp; x0 = ev.clientX; p0 = pos; fig.setPointerCapture(ev.pointerId); });
    fig.addEventListener('pointermove', (ev) => { if (x0 === null || !ready) return; const was = pos; pos = p0 + (ev.clientX - x0) / fig.clientWidth * N * 0.9; const ms = Math.max(4, ev.timeStamp - tPrev); tPrev = ev.timeStamp; vel = vel * 0.6 + (pos - was) / ms * 16.7 * 0.4; show(); });
    ['pointerup', 'pointercancel'].forEach((n) => fig.addEventListener(n, (ev) => { if (x0 === null) return; x0 = null; if (!still && ev.timeStamp - tPrev < 80) { vel = Math.max(-1.6, Math.min(1.6, vel)); roll = requestAnimationFrame(coast); } }));
    fig.addEventListener('keydown', (ev) => {
      const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[ev.key];
      if (!d) return;
      ev.preventDefault(); touched = true; pos += d; show();
    });
  }
})();
