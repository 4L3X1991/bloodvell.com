# bloodvell.com – Anleitung

Die Seite besteht nur aus normalen Dateien (HTML, CSS, JavaScript, Bilder). Kein Baukasten, keine Datenbank, kein Abo. Sie liegt kostenlos auf **GitHub Pages**, die Domain **bloodvell.com** ist bei **STRATO** registriert.

Für neue Songs musst du genau **eine Datei** ändern: `inhalt.js`. Programmieren musst du dafür nicht.

---

## Was ist wo?

| Datei / Ordner | Inhalt | Musst du anfassen? |
| --- | --- | --- |
| `inhalt.js` | Alle Releases, Crew, Profil-Links | **Ja, für neue Songs** |
| `assets/covers/` | Cover-Bilder | Ja, neues Cover reinlegen |
| `index.html` | Seitengerüst, Texte von Start, Trailer, Artwork, Memory Card | Selten |
| `assets/site.css` | Aussehen (Farben, Schriften, Layout) | Nein |
| `assets/site.js` | Technik (Karten drehen, Player, Easter Eggs) | Nein |
| `assets/voice/` | Sprecher-Sounds | Nein |
| `assets/trailer.mp4`, `assets/trailer-*.mp4` | Trailer | Nur für neuen Trailer |
| `assets/audio/` | Kurze Hörproben | Nur für Ankündigungen |
| `CNAME` | Sagt GitHub, dass die Seite unter bloodvell.com läuft | Nein, nie löschen |

---

## Neuen Song oder neue EP hinzufügen

### 1. Cover vorbereiten

- Quadratisch, mindestens **960 × 960 Pixel**, JPG oder WebP.
- Dateiname klein und ohne Leerzeichen, z. B. `neuer-song.jpg`.
- In den Ordner `assets/covers/` hochladen.

### 2. Eintrag in `inhalt.js`

Ganz unten in der Liste `releases` steht die Zeile
`/* ---- NEUEN RELEASE HIER DRUNTER EINFÜGEN ---- */`.
Direkt darunter diese Vorlage einfügen und ausfüllen:

```js
    {
      titel: "Songname",
      cover: "assets/covers/neuer-song.jpg",
      farbe: "#7a1d24",
      datum: "2027-03-01",
      laenge: "2:45",
      feat: "feat. TELARAN",
      typ_en: "Demon / Effect", typ_de: "Dämon / Effekt",
      text_en: "Card text in English.",
      text_de: "Kartentext auf Deutsch.",
      player: "https://embed.music.apple.com/de/album/...",
      links: {
        "Apple Music": "https://music.apple.com/de/album/...",
        "Spotify": "https://open.spotify.com/track/...",
      },
    },
```

Was die Felder machen:

| Feld | Bedeutung |
| --- | --- |
| `titel` | Name auf der Karte |
| `zusatz` | optional, kleiner Text hinter dem Titel, z. B. `"RAGE-REMiX"` |
| `cover` | Pfad zum Bild aus Schritt 1 |
| `farbe` | Farbe der Karte als Hex-Code (z. B. von [htmlcolorcodes.com](https://htmlcolorcodes.com)) |
| `datum` | Erscheinungstag, immer `JJJJ-MM-TT` |
| `laenge` | Songlänge. Wird zur ATK-Zahl (Sekunden), das Jahr wird zur DEF-Zahl |
| `feat` | Features, oder `"Solo"` |
| `falle: true` | optional: macht eine Fallenkarte mit „Trap Card“-Sound |
| `typ_en` / `typ_de` | Kartentyp in eckigen Klammern |
| `text_en` / `text_de` | Kartentext auf der Rückseite |
| `format_en` / `format_de` | optional, Standard ist „Single“ (z. B. `"EP"`) |
| `player` | Einbett-Link für den Play-Button (siehe unten) |
| `player_hoehe: 300` | optional, nur für EPs/Alben mit mehreren Tracks |
| `links` | beliebig viele Buttons: `"Name": "Link"` |
| `start` | optional, für Ankündigungen: Zeitpunkt der Veröffentlichung, z. B. `"2027-01-01T00:00:00+01:00"`. Bis dahin läuft ein Countdown, danach steht dort automatisch „Out now“ |
| `hoerprobe` | optional, kurze Vorschau als MP3 in `assets/audio/` |

**Automatisch passiert:** Der unterste Release wird oben als „Neu“ angezeigt, die Karten werden durchnummeriert (BLV-001 …), Datum und Sprache werden formatiert.

### 3. Player-Link holen

- **Apple Music:** Song öffnen → `…` → *Teilen* → *Einbetten* → aus dem Code nur den Link hinter `src="` kopieren (beginnt mit `https://embed.music.apple.com/`).
- **SoundCloud:** Track → *Teilen* → *Einbetten* → Link hinter `src="` kopieren (beginnt mit `https://w.soundcloud.com/player/`).

### 4. Prüfen und veröffentlichen

Auf GitHub (siehe unten) speichern. Nach 1–2 Minuten ist die Änderung auf bloodvell.com live. Seite am Handy neu laden und kurz durchklicken.

---

## Wenn etwas kaputt ist

Zeigt das Deck nur einen roten Kasten „inhalt.js konnte nicht gelesen werden“, ist in `inhalt.js` ein Tippfehler. Fast immer eins davon:

- Ein Komma fehlt hinter `}` oder hinter einer Zeile.
- Ein `"` fehlt oder ist ein typografisches „ “.
- Im Text steht ein `"`. Dann stattdessen `'` oder `“ ”` verwenden.

Auf GitHub kannst du jede Datei mit *History* auf eine frühere Version zurücksetzen.

---

## Einrichtung (einmalig)

### A. GitHub-Repository anlegen

1. Konto auf [github.com](https://github.com) anlegen (am besten gleich Mikes eigenes Konto).
2. Oben rechts **+** → **New repository** → Name `bloodvell.com` → **Public** → **Create repository**.
3. Auf der leeren Seite **uploading an existing file** klicken.
4. Den **Inhalt** des entpackten Website-Ordners (`index.html`, `inhalt.js`, `CNAME`, `ANLEITUNG.md`, Ordner `assets`) ins Browserfenster ziehen → **Commit changes**.
5. **Settings** → **Pages** → *Source*: **Deploy from a branch** → Branch **main**, Ordner **/ (root)** → **Save**.
6. Unter *Custom domain* `bloodvell.com` eintragen → **Save**.

### B. Domain bei STRATO auf GitHub zeigen lassen

Im STRATO-Login: **Domains** → **Domainverwaltung** → bei bloodvell.com das Zahnrad → **DNS**.

| Eintrag | Für | Wert |
| --- | --- | --- |
| A-Record | bloodvell.com | `185.199.108.153` (weitere, falls STRATO mehrere zulässt: `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) |
| AAAA-Record | bloodvell.com | `2606:50c0:8000::153` (optional) |
| CNAME | www | `DEIN-GITHUB-NAME.github.io` |

Danach dauert es 10 Minuten bis einige Stunden. Dann in GitHub unter **Settings → Pages** einen Haken bei **Enforce HTTPS** setzen. Fertig, wenn https://bloodvell.com mit Schloss-Symbol lädt.

Empfohlen: In GitHub unter **Settings (Profil) → Pages → Add a domain** bloodvell.com verifizieren. Dann kann niemand anderes die Domain auf GitHub für sich beanspruchen.

---

## Neu in Version 2

| Datei / Ordner | Inhalt |
| --- | --- |
| `assets/fx.js` | Bewegung: Fackeln, Funken, Kamerafahrt, Karten austeilen und neigen, Schalter „Bewegung anhalten“. Ohne diese Datei läuft die Seite genauso, nur ruhiger. |
| `presse/` | Pressekit: Kurzbio, Logo und Cover zum Download |
| `impressum/` | Impressum (Pflicht!) |
| `datenschutz/` | Datenschutzerklärung |
| `404.html` | „Game Over“-Seite für falsche Adressen |
| `robots.txt`, `sitemap.xml` | für Google |

### Kontakt-Button
In `inhalt.js` bei `kontakt` die E-Mail eintragen, z. B. `email: "booking@bloodvell.com"`. Ist das Feld leer, wird der Button „Booking & Features“ nicht angezeigt.

### Impressum und Datenschutz
Beide Seiten sind zweisprachig. Jede Änderung in `impressum/index.html` und `datenschutz/index.html` deshalb immer im deutschen **und** im englischen Text machen. Bei Änderungen am Angebot (z. B. Shop, Newsletter, neue eingebettete Dienste) muss die Datenschutzerklärung angepasst werden.

---

## Lokal ansehen (optional)

Ordner öffnen und `index.html` doppelklicken. Fast alles funktioniert so; die Musik-Player brauchen eine Internetverbindung.

### Neue Dienste
- Neue eingebettete Dienste (z. B. YouTube) nur mit Hinweis vor dem Laden und Ergänzung in der Datenschutzerklärung (deutsch **und** englisch).
- **Schutzregel (CSP):** Steht oben in jeder HTML-Datei. Soll ein weiterer Player dazu, muss seine Adresse in `index.html` bei `frame-src` und in `assets/site.js` bei `PLAYER_HOSTS` stehen.
- Schriftlizenzen: `assets/fonts/OFL-*.txt` gehören zu den Schriften und bleiben im Ordner.

### Optik (Version 3)
- `assets/world/` enthält die Räume aus der 3D-Welt des Trailers: `start-*` ist die Filmschleife vom Startbildschirm (mit Standbild), die übrigen Bilder liegen hinter den Abschnitten. `-m` ist für Handys (hochkant), `-d` für Computer (quer).
- Das Deck nimmt die `farbe` der gerade aktiven Karte als Raumlicht an. Der Abschnitt „Neu“ nutzt automatisch das Cover des neuesten Releases als Hintergrundlicht.
- Logos liegen in `assets/logos/` und zum Herunterladen in `presse/`, die Bilder für Profil und Memory Card in `assets/img/`.
- Bei EPs in `inhalt.js` unter `songs` die Titel eintragen, dann erscheint das Cover auch bei der Crew.

### Vorschau auf einen neuen Song (Version 9)
- **Ablauf:** Release mit `start` und `hoerprobe` in `inhalt.js` eintragen. Am Erscheinungstag nur noch `player` und `links` mit den echten Adressen füllen, sonst stellt sich alles selbst um. „Jetzt draußen“ erscheint erst, wenn ein Player oder ein direkter Song-Link eingetragen ist. Such- und Profil-Links zählen nicht, bis dahin steht dort „Release-Tag“.
- **Nie den ganzen Song vor dem Erscheinungstag hochladen.** Alles in diesem Repository ist öffentlich, auch wenn es auf der Seite nicht verlinkt ist. Nur kurze Hörproben.
- **Trailer-Auswahl:** In `index.html` im Abschnitt `trailer` steht pro Trailer ein Button mit `data-src` (Video), `data-lite` (kleine Fassung für langsames Netz, 540 x 960) und `data-poster` (Standbild). Der erste ist voreingestellt.
- **Bilder des Abschnitts:** `assets/world/denim-*` (Filmschleife und Standbild) gehören zu „distressed vintage denim“. Für den nächsten Song diese Dateien ersetzen und in `index.html` und `assets/fx.js` die Zahl hinter `?v=` erhöhen.

### Lebendige Räume (Version 11)
- In `assets/fx.js` steht unter `PLACES`, wo auf jedem Raumbild die Fackeln sitzen (Position von 0 bis 1). Wer ein Bild in `assets/world/` austauscht, passt dort die Stellen an.
- Alles bewegt sich nur im sichtbaren Abschnitt. Der Pause-Knopf oben rechts hält alles an.
- Covers und Logos bleiben unverändert: Der Folienglanz der Karten liegt nur auf dem Rahmen.
- Nach Änderungen an `assets/site.css`, `site.js` oder `fx.js` in allen HTML-Dateien die Zahl hinter `?v=` erhöhen.
