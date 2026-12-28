/* =====================================================================
   BLOODVELL – INHALT DER WEBSITE
   ---------------------------------------------------------------------
   Das hier ist die EINZIGE Datei, die du für neue Songs anfassen musst.
   Anleitung: siehe ANLEITUNG.md

   Regeln, damit nichts kaputtgeht:
   - Text immer in "Anführungszeichen".
   - Nach jedem Eintrag ein Komma, auch nach dem letzten ist okay.
   - Neue Releases kommen UNTEN in die Liste "releases" (älteste oben).
   - Der unterste Release ist automatisch "Neu" ganz oben auf der Seite.
   - Nach dem Speichern: Seite im Browser neu laden und kurz prüfen.
   ===================================================================== */

window.BLOODVELL = {

  releases: [

    {
      titel: "WWWW",
      cover: "wwww",                 // Datei in assets/covers (siehe Anleitung)
      farbe: "#5c6468",              // Kartenfarbe (Hex-Farbcode)
      datum: "2023-05-19",           // JJJJ-MM-TT
      laenge: "2:58",                // Länge, wird zur ATK-Zahl
      feat: "feat. BR0KEN SKVLL & TELARAN",
      typ_en: "Skeleton / Effect", typ_de: "Skelett / Effekt",
      text_en: "When this card is summoned, call BR0KEN SKVLL and TELARAN to the field. In a world where water whispers, Bloodvell may make one phone call per turn.",
      text_de: "Wenn diese Karte beschworen wird, rufe BR0KEN SKVLL und TELARAN aufs Feld. In einer Welt, in der Wasser flüstert, darf Bloodvell einmal pro Zug anrufen.",
      player: "https://embed.music.apple.com/de/album/wwww/1688192924?i=1688192925",
      links: {
        "Apple Music": "https://music.apple.com/de/album/wwww-feat-br0ken-skvll-telaran-single/1688192924",
        "Spotify": "https://open.spotify.com/search/Bloodvell%20WWWW",
        "Deezer": "https://www.deezer.com/de/album/442245887",
      },
    },

    {
      titel: "ATLANTIS",
      cover: "atlantis",
      farbe: "#4f7a6c",
      datum: "2023-09-09",
      laenge: "2:18",
      feat: "feat. TELARAN",
      typ_en: "Serpent / Effect", typ_de: "Schlange / Effekt",
      text_en: "Hand-drawn. While this card is face-up, every skull on the field gains 500 ATK. TELARAN fights at its side.",
      text_de: "Handgezeichnet. Solange diese Karte offen liegt, erhalten alle Totenköpfe auf dem Feld 500 ATK. TELARAN kämpft an ihrer Seite.",
      player: "https://embed.music.apple.com/de/album/atlantis/1705619227?i=1705619228",
      links: {
        "Apple Music": "https://music.apple.com/de/album/atlantis-feat-telaran-single/1705619227",
        "Spotify": "https://open.spotify.com/search/Bloodvell%20ATLANTIS",
      },
    },

    {
      titel: "MISERY",
      cover: "misery",
      farbe: "#91517f",
      datum: "2023-10-30",
      laenge: "2:40",
      feat: "feat. TELARAN",
      falle: true,                   // true = Fallenkarte (mit Sprecher-Sound)
      typ_en: "Trap Card", typ_de: "Fallenkarte",
      text_en: "When MISERY is activated, BLOODVELL and TELARAN enter the field. BLOODVELL gains 666 ATK for every monster that lost blood this game.",
      text_de: "Wenn MISERY aktiviert wird, betreten BLOODVELL und TELARAN das Feld. BLOODVELL erhält 666 ATK für jedes Monster, das in diesem Spiel Blut verloren hat.",
      player: "https://embed.music.apple.com/de/album/misery/1713415394?i=1713415395",
      links: {
        "Apple Music": "https://music.apple.com/de/album/misery-feat-telaran-single/1713415394",
        "Spotify": "https://open.spotify.com/search/Bloodvell%20MISERY",
      },
    },

    {
      titel: "ATLANTIS",
      zusatz: "RAGE-REMiX",          // kleiner Zusatz hinter dem Titel
      cover: "atlantis-rage-remix",
      farbe: "#3376b3",
      datum: "2024-05-09",
      laenge: "3:09",
      feat: "feat. TELARAN",
      typ_en: "Island / Remix", typ_de: "Insel / Remix",
      text_en: "Can only be played while ATLANTIS is in the graveyard. Brings the sunken island back to the surface, faster and louder.",
      text_de: "Kann nur gespielt werden, wenn ATLANTIS bereits im Friedhof liegt. Holt die versunkene Insel schneller und lauter zurück an die Oberfläche.",
      player: "https://embed.music.apple.com/de/album/atlantis-rage-remix/1745480622?i=1745480623",
      links: {
        "Apple Music": "https://music.apple.com/de/album/atlantis-rage-remix-feat-telaran-single/1745480622",
        "Spotify": "https://open.spotify.com/track/146jaOuI8AIqsOBUtOA8HI",
      },
    },

    {
      titel: "Autumn",
      cover: "autumn",
      farbe: "#b6242d",
      datum: "2024-11-04",
      laenge: "2:25",
      feat: "feat. TELARAN",
      typ_en: "Bird / Effect", typ_de: "Vogel / Effekt",
      text_en: "At the start of every autumn phase, all birds on the field fly into the red sun. Strongest in November.",
      text_de: "Zu Beginn jeder Herbstphase fliegen alle Vögel auf dem Feld in die rote Sonne. Diese Karte wirkt am stärksten im November.",
      player: "https://embed.music.apple.com/de/album/autumn/1778685953?i=1778685954",
      links: {
        "Apple Music": "https://music.apple.com/de/album/autumn-feat-telaran-single/1778685953",
        "Spotify": "https://open.spotify.com/search/Bloodvell%20Autumn",
      },
    },

    {
      titel: "lost not found",
      cover: "lost-not-found",
      farbe: "#35779e",
      datum: "2025-06-13",
      laenge: "2:37",
      feat: "feat. TELARAN",
      typ_en: "Ghost / Effect", typ_de: "Geist / Effekt",
      text_en: "This card cannot be searched for. Whoever tries finds another ghost instead.",
      text_de: "Diese Karte kann nicht gesucht werden. Wer es trotzdem versucht, findet stattdessen einen weiteren Geist.",
      player: "https://embed.music.apple.com/de/album/lost-not-found/1819532824?i=1819532825",
      links: {
        "Apple Music": "https://music.apple.com/de/album/lost-not-found-feat-telaran-single/1819532824",
        "Spotify": "https://open.spotify.com/search/Bloodvell%20lost%20not%20found",
      },
    },

    {
      titel: "bedauern",
      zusatz: "// сожаление",
      cover: "bedauern",
      farbe: "#5a564c",
      datum: "2026-09-03",
      laenge: "6:53",                // alle 3 Tracks zusammen
      songs: ["burn my blunt", "dungeon in my town", "end of the night"],  // nur bei EPs/Alben
      feat: "feat. TELARAN & KruddTheGuru",
      typ_en: "Ritual / 3 Tracks", typ_de: "Ritual / 3 Tracks",
      text_en: "Bedauern in German, сожаление in Russian, regret in any language. Draw three cards: burn my blunt, dungeon in my town, end of the night.",
      text_de: "Bedauern auf Deutsch, сожаление auf Russisch. Ziehe drei Karten: burn my blunt, dungeon in my town, end of the night.",
      player: "https://embed.music.apple.com/de/album/bedauern/6801043147",
      player_hoehe: 300,             // nur bei EPs/Alben mit mehreren Tracks
      links: {
        "Apple Music": "https://music.apple.com/de/album/bedauern-%D1%81%D0%BE%D0%B6%D0%B0%D0%BB%D0%B5%D0%BD%D0%B8%D0%B5-single/6801043147",
        "Spotify": "https://open.spotify.com/search/Bloodvell%20bedauern",
        "Amazon": "https://music.amazon.de/albums/B0HF47M59S",
      },
    },

    {
      titel: "this is not OKAY",
      cover: "this-is-not-okay",
      cover_beschreibung: "Cover of this is not OKAY: black-and-white artwork with a black metal logo",
      cover_beschreibung_de: "Cover von this is not OKAY: Artwork in Schwarz-Weiß mit Black-Metal-Logo",
      farbe: "#6b6a68",
      datum: "2026-11-13",
      laenge: "2:25",
      feat: "Solo",
      format_en: "Single", format_de: "Single",
      typ_en: "Dark / Effect", typ_de: "Dunkel / Effekt",
      text_en: "The newest card in the deck. Cannot be treated as okay under any circumstances.",
      text_de: "Die neueste Karte im Deck. Kann unter keinen Umständen als okay behandelt werden.",
      player: "https://embed.music.apple.com/de/album/this-is-not-okay/6822506243?i=6822506244",
      links: {
        "Apple Music": "https://music.apple.com/de/album/this-is-not-okay-single/6822506243",
        "Spotify": "https://open.spotify.com/search/Bloodvell%20this%20is%20not%20OKAY",
      },
    },

    {
      titel: "distressed vintage denim",
      cover: "distressed-vintage-denim",
      cover_beschreibung: "Cover of distressed vintage denim: a stone sculpture on a cross with a crown of thorns, wearing ripped vintage jeans",
      cover_beschreibung_de: "Cover von distressed vintage denim: eine Steinfigur am Kreuz mit Dornenkrone, in zerrissener Vintage-Jeans",
      farbe: "#35506e",
      datum: "2027-01-01",
      // Bis zu diesem Zeitpunkt zeigt die Seite den Countdown, danach von selbst "Jetzt draußen".
      start: "2027-01-01T00:00:00+01:00",
      hoerprobe: "assets/audio/distressed-vintage-denim-8s.mp3",   // kurze Hörprobe, nie der ganze Song vor dem Release
      laenge: "1:49",
      format_en: "Single", format_de: "Single",
      typ_en: "Relic / Equip", typ_de: "Relikt / Ausrüstung",
      text_en: "Equip only to a monster that has already been torn once. Every rip on this card counts as armor.",
      text_de: "Nur an ein Monster anlegen, das schon einmal zerrissen wurde. Jeder Riss auf dieser Karte zählt als Rüstung.",
      // Sobald der Song online ist: player eintragen und die Links unten durch die direkten ersetzen.
      player: "",
      links: {
        "Spotify": "https://open.spotify.com/search/Bloodvell%20distressed%20vintage%20denim",
        "Apple Music": "https://music.apple.com/de/artist/bloodvell/1497466190",
        "SoundCloud": "https://soundcloud.com/bloodvell",
      },
    },

    /* ---- NEUEN RELEASE HIER DRUNTER EINFÜGEN (Vorlage in ANLEITUNG.md) ---- */

  ],

  // Feature-Partner und ihre Tracks (Abschnitt "Crew")
  crew: [
    { name: "TELARAN", tracks: "WWWW, ATLANTIS, MISERY, ATLANTIS (RAGE-REMiX), Autumn, lost not found, dungeon in my town" },
    { name: "BR0KEN SKVLL", tracks: "WWWW" },
    { name: "KruddTheGuru", tracks: "end of the night" },
    { name: "Pook", tracks: "Navy Blue Dance" },
    { name: "CRI$TIAN", tracks: "SWORD MAN" },
  ],

  // Kontakt für Booking & Features. Leer lassen = Button wird nicht angezeigt.
  kontakt: {
    email: "business.bloodyvelly@gmail.com",                       // z. B. "booking@bloodvell.com"
  },

  // Profile ganz unten auf der Seite
  profile: {
    "Apple Music": "https://music.apple.com/de/artist/bloodvell/1497466190",
    "Spotify": "https://open.spotify.com/search/Bloodvell",
    "SoundCloud": "https://soundcloud.com/bloodvell",
    "Deezer": "https://www.deezer.com/de/search/Bloodvell",
    "Amazon Music": "https://music.amazon.de/search/Bloodvell",
  },
};
