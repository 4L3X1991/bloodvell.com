// Sprachschalter auf Impressum, Datenschutz, Pressekit und 404
document.getElementById('lang-btn')?.addEventListener('click', () => {
  const r = document.documentElement, l = r.dataset.lang === 'de' ? 'en' : 'de';
  r.dataset.lang = l; r.lang = l;
  try { localStorage.setItem('bv-lang', l); } catch (e) {}
});
