# Nedo Döner – Website

Professionelle, zweisprachige (DE/EN) One-Page-Website für **Nedo Döner**
(Frankfurter Str. 18, 63303 Dreieich). Reines HTML/CSS/JS – **kein Build-Step**,
einfach öffnen.

---

## 📂 Ordnerstruktur

```
Nedo/
├── index.html            # Startseite (Hero, Menü, Öffnungszeiten, Kontakt, Footer)
├── impressum.html        # Impressum (§5 TMG) – DE/EN
├── datenschutz.html      # Datenschutzerklärung (DSGVO) – DE/EN
├── css/
│   └── styles.css        # Komplettes Styling (Mobile-First)
├── js/
│   ├── menu-data.js      # ► ECHTE Speisekarte (hier Preise/Gerichte pflegen)
│   ├── translations.js   # ► Alle UI-Texte DE/EN
│   ├── main.js           # Logik der Startseite
│   └── legal.js          # Logik der Rechtsseiten
├── Logo/                 # Hier die echte Logodatei ablegen
└── README.md
```

---

## ▶️ Lokal starten

Variante 1 – **Doppelklick**: `index.html` im Browser öffnen. Fertig.

Variante 2 – **Lokaler Server** (empfohlen, vermeidet Browser-Einschränkungen):

```bash
cd Nedo
python3 -m http.server 8080
# danach im Browser:  http://localhost:8080
```

---

## ✏️ Was du leicht selbst anpassen kannst

| Anliegen | Datei | Stelle |
|---|---|---|
| Preise / Gerichte / Kategorien | `js/menu-data.js` | `MENU_DATA`-Array |
| Texte (Hero, Hinweise, Footer …) | `js/translations.js` | Objekt `TRANSLATIONS` |
| Farben | `css/styles.css` | `:root`-Variablen (`--red`, `--orange`, `--pink` …) |
| Öffnungszeiten | `js/main.js` | Konstanten `OPEN_MINUTES` / `CLOSE_MINUTES` |

### Logo einsetzen
Aktuell steht in Navbar/Footer ein **Schriftzug-Platzhalter** im Stil des echten
Logos („nedo“ in Pink + „Döner & Burger“). Sobald die echte Logodatei vorliegt:

1. Datei in `Logo/` ablegen, z. B. `Logo/nedo-logo.png`.
2. In `index.html` (Navbar) den Platzhalter ersetzen – der passende Code steht
   bereits als Kommentar daneben:
   ```html
   <img src="Logo/nedo-logo.png" alt="Nedo Döner" class="logo__img" />
   ```

### Impressum / Datenschutz vervollständigen
Alle noch fehlenden Pflichtangaben sind **orange markiert** als `[PLATZHALTER]`
in `impressum.html` und `datenschutz.html`. Einfach durch die echten Daten
ersetzen (z. B. `[INHABER]`, `[USt-IdNr.]`, `[E-MAIL-ADRESSE]`, `[HOSTING-ANBIETER]`).

---

## ✅ Enthaltene Features

- **Mobile-First & responsive** (Handy 375–430px, Tablet 768–1024px, Desktop)
- **Hamburger-Menü** (Slide-in-Overlay) mit Sprach-Toggle und großen Touch-Links
- **Sprach-Toggle DE | EN** – schaltet die GESAMTE Seite sofort um, gespeichert in `localStorage`
- **Echte Speisekarte** in klappbaren Kategorien + Sprung-Chips
- **Live-Status** „Jetzt geöffnet / Geschlossen“ + Hervorhebung des heutigen Tages
- **tel:-Link, WhatsApp-Button, Google-Maps-Route**
- **Google-Map** mit DSGVO-Consent (lädt erst nach Klick)
- **Cookie-Banner** (Akzeptieren/Ablehnen, Auswahl gespeichert, zweisprachig)
- **Impressum & Datenschutz** in DE/EN über denselben Toggle

---

## 🌐 Hosting

Die Seite ist statisch und läuft auf jedem Webspace oder via **GitHub Pages**.
Einfach alle Dateien (inkl. `css/`, `js/`, `Logo/`) hochladen.

> Hinweis: Food-Bilder werden über Unsplash-URLs geladen. Schlägt eine URL fehl,
> blendet sich das Bild dezent aus (Layout bleibt intakt). Für volle Kontrolle
> können die Bilder später durch eigene Fotos in einem `img/`-Ordner ersetzt werden.
