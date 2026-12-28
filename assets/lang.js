// Sprache setzen, bevor die Seite erscheint: gespeicherte Wahl, sonst Englisch.
// Rechtliches, Pressekit und 404 richten sich ohne gespeicherte Wahl nach der Browsersprache.
(function(){var r=document.documentElement,l=null;try{l=localStorage.getItem('bv-lang');}catch(e){}
if(l!=='de'&&l!=='en')l=r.hasAttribute('data-lang-auto')?(/^de/i.test(navigator.language)?'de':'en'):null;
if(l){r.dataset.lang=l;r.lang=l;}})();
