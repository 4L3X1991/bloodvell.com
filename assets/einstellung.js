// Einwilligung auf der Datenschutz-Seite anzeigen und ändern
document.addEventListener('DOMContentLoaded', () => {
  const C = window.BVConsent, st = document.getElementById('cs-state');
  if (!C) { st.textContent = 'nicht verfügbar (JavaScript aus) – es wird dann auch kein Player geladen'; return; }
  const show = () => { const v = C.get(); st.textContent = v === null ? 'noch nicht entschieden' : v ? 'erlaubt' : 'abgelehnt'; };
  document.getElementById('cs-allow').addEventListener('click', () => { C.set(true); show(); });
  document.getElementById('cs-deny').addEventListener('click', () => { C.set(false); show(); });
  C.onChange(show); show();
});
