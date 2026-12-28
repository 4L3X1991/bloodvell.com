// Die Seite soll nicht in fremde Seiten eingebettet werden (Schutz vor untergeschobenen Klicks).
// GitHub Pages kann dafür keine Server-Regel senden, deshalb hier: Inhalt ausblenden und direkt verlinken.
if (window.top !== window.self) {
  const a = document.createElement('a');
  a.href = location.origin + location.pathname; a.target = '_top'; a.textContent = 'bloodvell.com'; a.className = 'btn';
  document.body.replaceChildren(a);
}
