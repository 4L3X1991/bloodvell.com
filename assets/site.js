// BLOODVELL – Karten, Player auf Klick, Sprecher, Sprache, Easter Eggs
(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} },
  };
  const t = (en, de) => (root.dataset.lang === 'de' ? de : en);

  /* ---------- Inhalt aus inhalt.js aufbauen ---------- */
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safeUrl = (u) => (/^(https:|mailto:)/i.test(String(u).trim()) ? u : '#');
  const both = (en, de) => `<span lang="en">${esc(en)}</span><span lang="de">${esc(de ?? en)}</span>`;
  const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const MONTHS_DE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  const parseDate = (s) => { const [y, m, d] = String(s).split('-').map(Number); return { y, m, d }; };
  const pad = (n) => String(n).padStart(2, '0');
  const dateShort = ({ y, m, d }) => [`${MONTHS_EN[m - 1].slice(0, 3)} ${d}, ${y}`, `${pad(d)}.${pad(m)}.${y}`];
  const dateLong = ({ y, m, d }) => [`${MONTHS_EN[m - 1]} ${d}, ${y}`, `${d}. ${MONTHS_DE[m - 1]} ${y}`];
  const seconds = (len) => { const [mm, ss] = String(len || '0:00').split(':').map(Number); return mm * 60 + (ss || 0); };
  const coverSrc = (c, size) => (String(c).includes('.') ? c : `assets/covers/${c}-${size}.webp`);
  const coverSet = (c) => (String(c).includes('.') ? '' : `srcset="assets/covers/${esc(c)}-480.webp 480w, assets/covers/${esc(c)}-960.webp 960w"`);
  const titleHtml = (r, tag = 'small') => `${esc(r.titel)}${r.zusatz ? ` <${tag}>${esc(r.zusatz)}</${tag}>` : ''}`;
  const fullTitle = (r) => r.titel + (r.zusatz ? ` ${r.zusatz.startsWith('/') ? r.zusatz : `(${r.zusatz})`}` : '');
  const playBtn = (r) => `<button class="btn btn--play" type="button" data-embed="${esc(r.player)}"${r.player_hoehe ? ` data-height="${esc(r.player_hoehe)}"` : ''} data-title="${esc(fullTitle(r))}">${both('Play', 'Abspielen')}</button>`;

  const data = window.BLOODVELL;
  const cardsEl = document.getElementById('cards');
  if (!data || !Array.isArray(data.releases) || !data.releases.length) {
    cardsEl.insertAdjacentHTML('beforeend', '<li class="deck__error" role="alert">inhalt.js konnte nicht gelesen werden. Meist fehlt ein Komma oder ein Anführungszeichen. Siehe ANLEITUNG.md, Abschnitt „Wenn etwas kaputt ist“.</li>');
  } else {
    const rel = data.releases;
    rel.forEach((r, i) => {
      const dt = parseDate(r.datum);
      const [dEn, dDe] = dateShort(dt);
      const links = Object.entries(r.links || {}).map(([name, url]) => `<a href="${esc(safeUrl(url))}">${esc(name)}</a>`).join(' ');
      const stats = r.falle ? `${both('Trap', 'Falle')}<span>${dt.y}</span>` : `<span>ATK/${seconds(r.laenge)}</span><span>DEF/${dt.y}</span>`;
      cardsEl.insertAdjacentHTML('beforeend', `
    <li class="card${r.falle ? ' card--trap' : ''}" style="--tone:${esc(r.farbe || '#5c6468')}">
      <button class="card__front" type="button">
        <span class="card__name">${titleHtml(r)}</span>
        <img src="${esc(coverSrc(r.cover, 480))}" width="480" height="480" loading="lazy" decoding="async" alt="">
        <span class="card__type">${both(`[ ${r.typ_en || 'Effect'} ]`, `[ ${r.typ_de || r.typ_en || 'Effekt'} ]`)}</span>
        <span class="card__stats">${stats}</span>
        <span class="card__code">BLV-${String(i + 1).padStart(3, '0')}</span>
      </button>
      <div class="card__back" inert>
        <p class="card__effect">${both(r.text_en, r.text_de)}</p>
        <p class="card__info">${both(dEn, dDe)}${r.feat ? `<br>${esc(r.feat)}` : ''}</p>
        ${r.player ? playBtn(r) : ''}
        ${links && !(r.start && Date.parse(r.start) > Date.now()) ? `<p class="card__links">${links}</p>` : ''}
        <button class="card__return" type="button">${both('Flip back', 'Zurückdrehen')}</button>
      </div>
    </li>`);
    });

    // Neueste Single = unterster Eintrag. Hat sie ein "start", läuft bis dahin der Countdown.
    const n = rel[rel.length - 1];
    const startAt = n.start ? Date.parse(n.start) : 0;
    const soon = startAt > Date.now();
    // „Jetzt draußen“ erst, wenn wirklich ein Player oder ein direkter Link eingetragen ist
    const direct = (u) => /^https:/i.test(u) && !/\/search(\/|\?|$)|\/artist\/|soundcloud\.com\/[^/]+\/?$/i.test(u);
    const live = !n.start || !!n.player || Object.values(n.links || {}).some(direct);
    if (n.start) document.body.classList.add('has-drop');
    const [lEn, lDe] = dateLong(parseDate(n.datum));
    const fEn = n.format_en || 'Single', fDe = n.format_de || fEn;
    const nLinks = Object.entries(n.links || {}).slice(0, 2).map(([name, url]) => `<a class="btn" href="${esc(safeUrl(url))}">${esc(name)}</a>`).join('\n      ');
    document.getElementById('neu').style.setProperty('--cover', `url("${new URL(coverSrc(n.cover, 480), location.href)}")`);
    document.getElementById('neu').insertAdjacentHTML('beforeend', `
  <img class="neu__cover" src="${esc(coverSrc(n.cover, 960))}" ${coverSet(n.cover)}
       sizes="(min-width: 900px) 460px, 88vw" width="960" height="960"
       alt="${esc(n.cover_beschreibung || `Cover of ${fullTitle(n)}`)}" data-alt-de="${esc(n.cover_beschreibung_de || `Cover von ${fullTitle(n)}`)}">
  <div class="neu__text">
    <p class="flag">${soon ? both('Coming', 'Bald') : !live ? both('Release day', 'Release-Tag') : n.start ? both('Out now', 'Jetzt draußen') : both('New', 'Neu')}</p>
    <h2 id="neu-title" class="neu__title">${titleHtml(n)}</h2>
    <p class="neu__meta">${!soon && !live ? both(`${fEn}, ${lEn}. Links follow as soon as the song is live.`, `${fDe}, ${lDe}. Links folgen, sobald der Song online ist.`) : both(`${fEn}, out ${lEn}`, soon ? `${fDe}, ab ${lDe}` : `${fDe}, erschienen am ${lDe}`)}</p>
    ${soon ? `<p class="count" id="count" role="timer" aria-live="off">${[['days', 'Tage'], ['hours', 'Stunden'], ['min', 'Min'], ['sec', 'Sek']].map(([a, b]) => `<span class="count__box"><b>00</b><small>${both(a, b)}</small></span>`).join('')}</p>` : ''}
    <div class="actions">
      ${n.player && !soon ? playBtn(n) : ''}
      ${n.hoerprobe && (soon || !n.player) ? `<button class="btn btn--taste" type="button" id="taste" aria-pressed="false"><i aria-hidden="true"></i>${both('Hear the first 8 seconds', 'Die ersten 8 Sekunden hören')}</button>` : ''}
      ${n.start ? `<a class="btn" href="#trailer">${both('Watch the trailer', 'Trailer ansehen')}</a>` : ''}
      ${soon ? '' : nLinks}
    </div>
  </div>`);

    // Countdown und Hörprobe
    if (soon) {
      const boxes = document.querySelectorAll('#count b');
      const tick = () => {
        const s = Math.ceil((startAt - Date.now()) / 1000);
        if (s <= 0) { clearInterval(timer); location.reload(); return; }
        [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].forEach((v, i) => { const x = pad(v); if (boxes[i].textContent !== x) boxes[i].textContent = x; });
      };
      const timer = setInterval(tick, 1000); tick();
    }
    const taste = document.getElementById('taste');
    if (taste) {
      let au;
      const off = () => { taste.setAttribute('aria-pressed', 'false'); };
      taste.addEventListener('click', () => {
        if (!au) { au = new Audio(n.hoerprobe); au.addEventListener('ended', off); au.addEventListener('pause', off); }
        if (!au.paused) { au.pause(); au.currentTime = 0; return; }
        document.querySelectorAll('video').forEach((v) => { if (!v.muted) v.pause(); });
        au.currentTime = 0; au.play().then(() => taste.setAttribute('aria-pressed', 'true')).catch(off);
      });
      document.getElementById('trailer-video')?.addEventListener('play', () => { if (au) au.pause(); });
    }
    const sub = document.querySelector('.boot__sub');
    if (sub && n.start) sub.innerHTML = `<a href="#neu">${soon ? both(`New single on ${lEn}`, `Neue Single am ${lDe}`) : live ? both('New single out now', 'Neue Single jetzt draußen') : both(`New single, ${lEn}`, `Neue Single, ${lDe}`)}: ${esc(n.titel)}</a>`;

    // Deck-Zeitraum im Untertitel
    const firstYear = parseDate(rel[0].datum).y;
    const lede = document.querySelector('.deck__lede');
    if (lede) lede.querySelectorAll('span[lang]:not(.swipe-hint)').forEach((s) => {
      s.textContent = s.lang === 'de' ? `Alle Releases von ${firstYear} bis heute. Tipp eine Karte an, um sie umzudrehen.` : `Every release from ${firstYear} until now. Tap a card to flip it.`;
    });

    // Crew: zu jedem Namen die Cover der gemeinsamen Tracks
    const coverOf = (name) => rel.find((r) => name === r.titel && !r.zusatz || name === `${r.titel} (${r.zusatz})` || (r.songs || []).includes(name));
    document.querySelector('.crew__list').innerHTML = (data.crew || []).map((c) => {
      const cov = [...new Set(String(c.tracks).split(/,\s*/).map(coverOf).filter(Boolean))];
      const pics = cov.length ? `<dd class="crew__covers" aria-hidden="true">${cov.map((r) => `<img src="${esc(coverSrc(r.cover, 480))}" width="96" height="96" loading="lazy" alt="">`).join('')}</dd>` : '';
      return `<div><dt>${esc(c.name)}</dt><dd>${esc(c.tracks)}</dd>${pics}</div>`;
    }).join('');
    document.querySelector('.foot__links').innerHTML = Object.entries(data.profile || {})
      .map(([name, url]) => `<li><a href="${esc(safeUrl(url))}">${esc(name)}</a></li>`).join('');
  }

  /* ---------- Bildbeschreibungen folgen der Sprache ---------- */
  const describe = () => {
    const de = root.dataset.lang === 'de';
    [['alt', 'altDe', 'altEn'], ['aria-label', 'labelDe', 'labelEn']].forEach(([attr, d, e]) => {
      document.querySelectorAll(`[data-${attr === 'alt' ? 'alt' : 'label'}-de]`).forEach((el) => {
        el.dataset[e] ??= el.getAttribute(attr) || '';
        el.setAttribute(attr, de ? el.dataset[d] : el.dataset[e]);
      });
    });
  };
  describe();

  /* ---------- Sprache (Englisch zuerst) ---------- */
  const langBtn = document.getElementById('lang-btn');
  langBtn.addEventListener('click', () => {
    const next = root.dataset.lang === 'de' ? 'en' : 'de';
    root.dataset.lang = next;
    root.lang = next;
    store.set('bv-lang', next);
    renderSound();
    describe();
  });

  /* ---------- Ton (nur nach Klick, nie automatisch) ---------- */
  let soundOn = store.get('bv-sound') !== 'off';
  const clips = {};
  const play = (name) => {
    if (!soundOn) return;
    try {
      const src = `assets/voice/${name}.mp3`;
      clips[name] = clips[name] || new Audio(src);
      clips[name].currentTime = 0;
      clips[name].play().catch(() => {});
    } catch (e) {}
  };
  const soundBtn = document.createElement('button');
  soundBtn.className = 'hud__btn';
  soundBtn.type = 'button';
  function renderSound() {
    soundBtn.textContent = soundOn ? t('Sound on', 'Ton an') : t('Sound off', 'Ton aus');
    soundBtn.setAttribute('aria-pressed', String(soundOn));
  }
  renderSound();
  soundBtn.addEventListener('click', () => {
    soundOn = !soundOn;
    store.set('bv-sound', soundOn ? 'on' : 'off');
    renderSound();
  });
  document.querySelector('.hud').prepend(soundBtn);

  const toast = document.getElementById('toast');
  let toastTimer;
  const showToast = (text) => {
    toast.textContent = text;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 3200);
  };

  /* ---------- Spielstand gefunden? ---------- */
  if (store.get('bv-save')) {
    document.body.classList.add('has-save');
    document.getElementById('save-found').hidden = false;
  }

  /* ---------- Press start ---------- */
  document.querySelector('.boot__start')?.addEventListener('click', (e) => {
    e.preventDefault();
    play('press-start');
    const target = document.getElementById('neu');
    // fx.js führt durchs Tor; ohne Effekte wird einfach gescrollt
    if (!window.BVFx?.enter(target)) setTimeout(() => target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }), reduce ? 0 : 700);
    target.setAttribute('tabindex', '-1');
    setTimeout(() => target.focus({ preventScroll: true }), reduce ? 0 : 1400);
  });

  /* ---------- Karten ---------- */
  const flip = (card, open) => {
    const front = card.querySelector('.card__front');
    const back = card.querySelector('.card__back');
    card.classList.toggle('is-flipped', open);
    front.toggleAttribute('inert', open);
    back.toggleAttribute('inert', !open);
    if (open) {
      if (card.classList.contains('card--trap')) play('trap-card');
      setTimeout(() => back.querySelector('.btn--play')?.focus({ preventScroll: true }), reduce ? 0 : 300);
    } else {
      setTimeout(() => front.focus({ preventScroll: true }), reduce ? 0 : 300);
    }
  };
  document.querySelectorAll('.card').forEach((card) => {
    card.querySelector('.card__front').addEventListener('click', () => flip(card, true));
    card.querySelector('.card__return').addEventListener('click', () => flip(card, false));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && card.classList.contains('is-flipped')) flip(card, false);
    });
  });

  /* ---------- Player-Leiste: lädt erst auf Klick ---------- */
  const tray = document.getElementById('tray');
  const frame = document.getElementById('tray-frame');
  const title = document.getElementById('tray-title');
  let lastTrigger = null;
  // Nur diese Anbieter dürfen eingebettet werden (steht auch in der Schutzregel im Kopf von index.html)
  const PLAYER_HOSTS = ['embed.music.apple.com', 'w.soundcloud.com'];
  const load = (btn) => {
    let host = ''; try { const u = new URL(btn.dataset.embed); if (u.protocol === 'https:') host = u.hostname; } catch (e) {}
    if (!PLAYER_HOSTS.includes(host)) return;
    const iframe = document.createElement('iframe');
    iframe.src = btn.dataset.embed;
    iframe.height = btn.dataset.height || '175';
    iframe.title = `Player: ${btn.dataset.title}`;
    iframe.allow = 'autoplay; encrypted-media';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.setAttribute('sandbox', 'allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation');
    frame.replaceChildren(iframe);
    title.textContent = btn.dataset.title;
    tray.hidden = false;
  };
  // Ohne Einwilligung: erst fragen, im Player-Fenster, nichts wird geladen
  const askConsent = (btn) => {
    const C = window.BVConsent;
    const prov = C ? C.provider(btn.dataset.embed) : 'Apple Music / SoundCloud';
    const box = document.createElement('div');
    box.className = 'tray__ask';
    box.innerHTML = `<p><span lang="en">This song plays via ${prov}. Loading the player sends your IP address and device data to ${prov}, which may set cookies and analyse usage, possibly in the USA. <a href="datenschutz/">Privacy</a></span><span lang="de">Dieser Song läuft über ${prov}. Beim Laden des Players gehen deine IP-Adresse und Geräteinfos an ${prov}; der Anbieter kann Cookies setzen und die Nutzung auswerten, ggf. auch in den USA. <a href="datenschutz/">Datenschutz</a></span></p>
      <div class="actions"><button type="button" class="btn" data-ask="once"><span lang="en">Load once</span><span lang="de">Einmal laden</span></button><button type="button" class="btn" data-ask="always"><span lang="en">Always allow Apple Music and SoundCloud</span><span lang="de">Apple Music und SoundCloud immer erlauben</span></button></div>`;
    box.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-ask]');
      if (!b) return;
      if (b.dataset.ask === 'always' && C) C.set(true);
      load(btn);
    });
    frame.replaceChildren(box);
    title.textContent = btn.dataset.title;
    tray.hidden = false;
    box.querySelector('[data-ask="once"]').focus({ preventScroll: true });
  };
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn--play');
    if (!btn) return;
    lastTrigger = btn;
    if (window.BVConsent && window.BVConsent.get() === true) load(btn); else askConsent(btn);
  });
  // Widerruf: offenen Player sofort schließen
  window.BVConsent?.onChange((ok) => { if (!ok && frame.querySelector('iframe')) { frame.replaceChildren(); tray.hidden = true; } });
  document.getElementById('tray-close').addEventListener('click', () => {
    frame.replaceChildren();
    tray.hidden = true;
    lastTrigger?.focus({ preventScroll: true });
  });

  /* ---------- Konami-Code: Tastatur oder Wischen ---------- */
  const CODE = ['up', 'up', 'down', 'down', 'left', 'right', 'left', 'right', 'b', 'a'];
  const SWIPE_CODE = CODE.slice(0, 8); // auf dem Handy reichen die Pfeile
  let seq = [];
  const unlock = () => {
    const card = document.getElementById('secret-card');
    if (!card.hidden) return;
    card.hidden = false;
    card.classList.add('is-new');
    document.body.classList.add('is-unlocked');
    play('secret');
    showToast(t('Secret card unlocked', 'Geheime Karte freigeschaltet'));
    store.set('bv-secret', '1');
    const cards = document.getElementById('cards');
    cards.scrollLeft = 0;
    card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center', inline: 'center' });
  };
  const push = (dir, code) => {
    seq.push(dir);
    seq = seq.slice(-code.length);
    if (seq.join() === code.join()) { seq = []; unlock(); }
  };
  const keyMap = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', b: 'b', B: 'b', a: 'a', A: 'a' };
  document.addEventListener('keydown', (e) => {
    const k = keyMap[e.key];
    if (k) push(k, CODE); else seq = [];
  });
  let sx = 0, sy = 0;
  document.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  document.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - sx;
    const dy = e.changedTouches[0].clientY - sy;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 40) return;
    const dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
    push(dir, SWIPE_CODE);
  }, { passive: true });
  // Der Cheat im Footer ist auch anklickbar: fünfmal tippen
  let taps = 0;
  document.querySelector('.foot__cheat')?.addEventListener('click', () => { if (++taps >= 5) unlock(); });
  if (store.get('bv-secret')) {
    document.getElementById('secret-card').hidden = false;
    document.body.classList.add('is-unlocked');
  }

  /* ---------- Memory Card ---------- */
  const mc = document.getElementById('memory-card');
  const q = mc.querySelector('.mc__q');
  const ask = mc.querySelector('.mc__ask');
  const saving = mc.querySelector('.mc__saving');
  const done = mc.querySelector('.mc__done');
  const lost = mc.querySelector('.mc__lost');
  document.getElementById('mc-yes').addEventListener('click', () => {
    ask.hidden = true; lost.hidden = true; q.hidden = true;
    saving.hidden = false;
    saving.classList.add('is-running');
    setTimeout(() => {
      saving.hidden = true;
      done.hidden = false;
      if (!noStore) store.set('bv-save', new Date().toISOString());
      play('saved');
    }, reduce ? 300 : 2600);
  });
  let noStore = false;
  document.getElementById('mc-no').addEventListener('click', () => {
    if (!lost.hidden) {
      // zweites Nein: Gag-Animation wie beim Speichern, aber es wird nichts gespeichert.
      noStore = true;
      document.getElementById('mc-yes').click();
      return;
    }
    lost.hidden = false;
  });
})();
