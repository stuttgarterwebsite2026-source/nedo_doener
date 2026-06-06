/* ==========================================================================
   NEDO DÖNER – Übersetzungen (Deutsch / Englisch)
   --------------------------------------------------------------------------
   Alle sichtbaren UI-Texte liegen hier zentral. Über das data-i18n Attribut
   im HTML werden sie automatisch ersetzt (siehe js/main.js -> applyLanguage).
   Gerichtsnamen bleiben Deutsch (siehe menu-data.js) – hier nur die Rahmen-
   Texte, Kategorien-Hinweise und Rechtstexte.
   ========================================================================== */

const TRANSLATIONS = {
  de: {
    // --- Navigation ---
    "nav.home": "Start",
    "nav.menu": "Menü",
    "nav.hours": "Öffnungszeiten",
    "nav.contact": "Kontakt",
    "nav.menuLabel": "Navigation",
    "nav.close": "Menü schließen",
    "nav.open": "Menü öffnen",

    // --- Hero ---
    "hero.badge": "Döner & Burger · seit 1984",
    "hero.title": "Frischer Döner.<br>Echter Geschmack.",
    "hero.subtitle":
      "Saftiger Drehspieß, knusprige Pide, herzhafte Burger – täglich frisch zubereitet in Dreieich.",
    "hero.callBtn": "Anrufen",
    "hero.routeBtn": "Route",
    "hero.menuBtn": "Zur Speisekarte",
    "hero.statusOpen": "Jetzt geöffnet",
    "hero.statusClosed": "Aktuell geschlossen",

    // --- Menü ---
    "menu.kicker": "Unsere Karte",
    "menu.title": "Speisekarte",
    "menu.subtitle":
      "Alles frisch zubereitet. Tippe auf eine Kategorie, um direkt hinzuspringen.",
    "menu.tapHint": "Kategorie öffnen/schließen",

    // --- Öffnungszeiten ---
    "hours.kicker": "Wann wir für dich da sind",
    "hours.title": "Öffnungszeiten",
    "hours.subtitle": "Montag bis Sonntag durchgehend für dich geöffnet.",
    "hours.today": "Heute",
    "hours.dayLabel": "Tag",
    "hours.timeLabel": "Uhrzeit",
    "hours.open": "Geöffnet",
    "hours.closed": "Geschlossen",
    "hours.opensAt": "Öffnet um 11:00 Uhr",
    "hours.closesAt": "Schließt um 22:30 Uhr",
    "hours.allDays": "Montag – Sonntag",

    // --- Kontakt ---
    "contact.kicker": "So findest du uns",
    "contact.title": "Standort & Kontakt",
    "contact.subtitle":
      "Mitten in Dreieich – komm vorbei oder ruf uns an. Wir freuen uns auf dich!",
    "contact.addressTitle": "Adresse",
    "contact.phoneTitle": "Telefon",
    "contact.hoursTitle": "Öffnungszeiten",
    "contact.callBtn": "Jetzt anrufen",
    "contact.whatsappBtn": "WhatsApp",
    "contact.routeBtn": "Route planen",
    "contact.mapTitle": "Standort von Nedo Döner auf der Karte",

    // --- Footer ---
    "footer.tagline": "Döner & Burger seit 1984 – frisch, herzhaft, ehrlich.",
    "footer.contact": "Kontakt",
    "footer.hours": "Öffnungszeiten",
    "footer.legal": "Rechtliches",
    "footer.imprint": "Impressum",
    "footer.privacy": "Datenschutz",
    "footer.rights": "Alle Rechte vorbehalten.",
    "footer.madeWith": "Frisch serviert in Dreieich.",

    // --- Sprache ---
    "lang.label": "Sprache",

    // --- Cookie-Banner ---
    "cookie.text":
      "Wir verwenden nur technisch notwendige Cookies sowie – mit deiner Zustimmung – eine eingebettete Google-Karte. Details findest du in der Datenschutzerklärung.",
    "cookie.accept": "Akzeptieren",
    "cookie.decline": "Ablehnen",
    "cookie.privacy": "Datenschutz",

    // --- Karte (Consent) ---
    "map.consentTitle": "Google Maps anzeigen",
    "map.consentText":
      "Zum Schutz deiner Daten wird die Karte erst nach deiner Zustimmung geladen. Dabei können Daten an Google übertragen werden.",
    "map.consentBtn": "Karte laden",

    // --- Rechtsseiten (gemeinsam) ---
    "legal.back": "Zurück zur Startseite",
  },

  en: {
    // --- Navigation ---
    "nav.home": "Home",
    "nav.menu": "Menu",
    "nav.hours": "Opening Hours",
    "nav.contact": "Contact",
    "nav.menuLabel": "Navigation",
    "nav.close": "Close menu",
    "nav.open": "Open menu",

    // --- Hero ---
    "hero.badge": "Döner & Burger · since 1984",
    "hero.title": "Fresh Döner.<br>Real Flavour.",
    "hero.subtitle":
      "Juicy rotisserie, crispy pide, hearty burgers – freshly prepared every day in Dreieich.",
    "hero.callBtn": "Call us",
    "hero.routeBtn": "Directions",
    "hero.menuBtn": "View Menu",
    "hero.statusOpen": "Open now",
    "hero.statusClosed": "Currently closed",

    // --- Menu ---
    "menu.kicker": "Our Menu",
    "menu.title": "Menu",
    "menu.subtitle":
      "Everything freshly made. Tap a category to jump straight to it.",
    "menu.tapHint": "Expand/collapse category",

    // --- Opening hours ---
    "hours.kicker": "When we're here for you",
    "hours.title": "Opening Hours",
    "hours.subtitle": "Open for you every day, Monday to Sunday.",
    "hours.today": "Today",
    "hours.dayLabel": "Day",
    "hours.timeLabel": "Hours",
    "hours.open": "Open",
    "hours.closed": "Closed",
    "hours.opensAt": "Opens at 11:00",
    "hours.closesAt": "Closes at 22:30",
    "hours.allDays": "Monday – Sunday",

    // --- Contact ---
    "contact.kicker": "How to find us",
    "contact.title": "Location & Contact",
    "contact.subtitle":
      "Right in the heart of Dreieich – drop by or give us a call. We look forward to seeing you!",
    "contact.addressTitle": "Address",
    "contact.phoneTitle": "Phone",
    "contact.hoursTitle": "Opening Hours",
    "contact.callBtn": "Call now",
    "contact.whatsappBtn": "WhatsApp",
    "contact.routeBtn": "Get directions",
    "contact.mapTitle": "Location of Nedo Döner on the map",

    // --- Footer ---
    "footer.tagline": "Döner & Burger since 1984 – fresh, hearty, honest.",
    "footer.contact": "Contact",
    "footer.hours": "Opening Hours",
    "footer.legal": "Legal",
    "footer.imprint": "Imprint",
    "footer.privacy": "Privacy",
    "footer.rights": "All rights reserved.",
    "footer.madeWith": "Freshly served in Dreieich.",

    // --- Language ---
    "lang.label": "Language",

    // --- Cookie banner ---
    "cookie.text":
      "We only use technically necessary cookies and – with your consent – an embedded Google map. Find details in our privacy policy.",
    "cookie.accept": "Accept",
    "cookie.decline": "Decline",
    "cookie.privacy": "Privacy",

    // --- Map (consent) ---
    "map.consentTitle": "Show Google Maps",
    "map.consentText":
      "To protect your data, the map only loads after your consent. Data may be transferred to Google.",
    "map.consentBtn": "Load map",

    // --- Legal pages (shared) ---
    "legal.back": "Back to home",
  },
};

if (typeof window !== "undefined") {
  window.TRANSLATIONS = TRANSLATIONS;
}
