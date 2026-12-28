// Einwilligung auf der Datenschutz-Seite anzeigen und ändern
document.addEventListener('DOMContentLoaded', () => {
  const C = window.BVConsent, st = document.getElementById('cs-state');
  const say = (en, de) => { st.innerHTML = `<span lang="en">${en}</span><span lang="de">${de}</span>`; };
  if (!C) { say('not available', 'nicht verfügbar'); return; }
  const show = () => { const v = C.get(); if (v === null) say('not decided yet', 'noch nicht entschieden'); else if (v) say('allowed', 'erlaubt'); else say('declined', 'abgelehnt'); };
  document.getElementById('cs-allow').addEventListener('click', () => { C.set(true); show(); });
  document.getElementById('cs-deny').addEventListener('click', () => { C.set(false); show(); });
  C.onChange(show); show();
});
