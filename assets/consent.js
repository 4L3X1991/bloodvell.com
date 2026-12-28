/* BLOODVELL – Einwilligung für externe Player (Apple Music, SoundCloud)
   - Vor einer Entscheidung wird nichts Fremdes geladen.
   - "Erlauben" und "Ablehnen" sind gleichwertig.
   - Entscheidung jederzeit änderbar (Footer "Datenschutz-Einstellungen"
     oder auf der Datenschutz-Seite); Widerruf schließt einen offenen Player.
   - Gespeichert wird nur die Entscheidung selbst (localStorage "bv-consent"). */
(() => {
  const KEY = 'bv-consent';
  const VERSION = 1;
  const de = () => document.documentElement.dataset.lang === 'de' || document.documentElement.lang === 'de';
  const t = (en, dt) => (de() ? dt : en);
  const both = (en, dt) => `<span lang="en">${en}</span><span lang="de">${dt}</span>`;
  const read = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return v && v.v === VERSION ? v : null; } catch (e) { return null; } };
  const write = (media) => { try { localStorage.setItem(KEY, JSON.stringify({ v: VERSION, media: !!media, ts: new Date().toISOString() })); } catch (e) {} };
  const listeners = [];
  const base = document.querySelector('meta[name="bv-base"]')?.content || '';

  const api = {
    get: () => { const c = read(); return c ? c.media : null; },
    set: (media) => { write(media); hideBanner(); listeners.forEach((fn) => fn(!!media)); },
    onChange: (fn) => listeners.push(fn),
    provider: (url) => (/soundcloud/i.test(url) ? 'SoundCloud' : /apple/i.test(url) ? 'Apple Music' : t('an external provider', 'einem externen Anbieter')),
    open: () => showBanner(true),
  };
  window.BVConsent = api;

  /* ---------- Banner ---------- */
  let banner = null;
  function build() {
    banner = document.createElement('section');
    banner.className = 'consent-bar';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', t('Privacy settings', 'Datenschutz-Einstellungen'));
    banner.innerHTML = `
      <p class="consent-bar__text">${both(
        'This site uses no cookies and no tracking. Only if you play music, a player from Apple Music or SoundCloud is loaded. Your IP address and device data then go to that provider, which may set cookies and analyse usage, possibly in the USA. You can change this at any time.',
        'Diese Seite nutzt keine Cookies und kein Tracking. Nur wenn du Musik abspielst, wird ein Player von Apple Music oder SoundCloud geladen. Dabei gehen deine IP-Adresse und Geräteinfos an den Anbieter, der Cookies setzen und die Nutzung auswerten kann, ggf. auch in den USA. Du kannst das jederzeit ändern.'
      )} <a href="${base}datenschutz/">${both('Privacy policy', 'Datenschutzerklärung')}</a> · <a href="${base}impressum/">${both('Legal notice (Impressum)', 'Impressum')}</a></p>
      <p class="consent-bar__label">${both('External music players:', 'Externe Musik-Player:')}</p>
      <div class="consent-bar__actions">
        <button type="button" class="btn" data-consent="deny">${both('Decline', 'Ablehnen')}</button>
        <button type="button" class="btn" data-consent="allow">${both('Allow', 'Erlauben')}</button>
      </div>
      <p class="consent-bar__state" aria-live="polite"></p>`;
    banner.addEventListener('click', (e) => {
      const b = e.target.closest('[data-consent]');
      if (b) api.set(b.dataset.consent === 'allow');
    });
    document.body.appendChild(banner);
    // Platz unter der Seite, damit der Hinweis Impressum und Datenschutz im Fuß nie verdeckt
    const room = () => document.body.style.setProperty('padding-bottom', banner.hidden ? '' : `${Math.ceil(innerHeight - banner.getBoundingClientRect().top) + 8}px`);
    if ('ResizeObserver' in window) new ResizeObserver(room).observe(banner);
    addEventListener('resize', room);
  }
  function showBanner(manual) {
    if (!banner) build();
    const c = api.get();
    banner.querySelector('.consent-bar__state').innerHTML =
      c === null ? '' : both(`Current setting: ${c ? 'allowed' : 'declined'}.`, `Aktuelle Einstellung: ${c ? 'erlaubt' : 'abgelehnt'}.`);
    banner.hidden = false;
    if (manual) banner.querySelector('[data-consent="deny"]').focus();
  }
  function hideBanner() { if (banner) { banner.hidden = true; document.body.style.removeProperty('padding-bottom'); } }

  /* ---------- Links "Datenschutz-Einstellungen" ---------- */
  document.addEventListener('click', (e) => {
    const l = e.target.closest('[data-consent-settings]');
    if (!l) return;
    e.preventDefault();
    showBanner(true);
  });

  const start = () => { if (api.get() === null) showBanner(false); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
