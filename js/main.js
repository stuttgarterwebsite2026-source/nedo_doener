/* ==========================================================================
   NEDO DÖNER – Hauptlogik
   --------------------------------------------------------------------------
   - Sprachumschaltung DE/EN (localStorage)
   - Menü-Rendering aus MENU_DATA (klappbare Kategorien + Sprung-Chips)
   - Öffnungszeiten-Tabelle + Live-Status ("Jetzt geöffnet / Geschlossen")
   - Hamburger-Menü (Overlay) mit Smooth-Scroll
   - Cookie-Banner (Akzeptieren/Ablehnen, localStorage)
   - Google-Maps Consent (lädt iframe erst nach Zustimmung)
   ========================================================================== */
(function () {
  "use strict";

  /* ----- Konfiguration ----- */
  var CLOSE_MINUTES = 22 * 60 + 30; // 22:30
  var OPEN_MINUTES = 11 * 60; // 11:00
  var MAPS_EMBED =
    "https://www.google.com/maps?q=Frankfurter+Str.+18,+63303+Dreieich&output=embed";

  var DAY_LABELS = {
    de: ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"],
    en: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  };

  /* ----- Sprachzustand ----- */
  var currentLang = localStorage.getItem("nedo_lang") || "de";

  function t(key) {
    var dict = window.TRANSLATIONS[currentLang] || window.TRANSLATIONS.de;
    return dict[key] != null ? dict[key] : key;
  }

  function fmtPrice(value) {
    // 9 -> "9,00 €"
    return value.toFixed(2).replace(".", ",") + " €";
  }

  /* ======================================================================
     SPRACHE ANWENDEN
     ====================================================================== */
  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "de";
    localStorage.setItem("nedo_lang", currentLang);
    document.documentElement.lang = currentLang;

    // Alle data-i18n Elemente ersetzen
    var nodes = document.querySelectorAll("[data-i18n]");
    nodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var value = t(key);
      if (el.hasAttribute("data-i18n-html")) {
        el.innerHTML = value;
      } else {
        el.textContent = value;
      }
    });

    // Aktiven Toggle-Button markieren
    document.querySelectorAll(".lang-toggle__btn").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    // Dynamische Bereiche neu rendern
    renderMenu();
    renderHours();
    updateStatus();
  }

  /* ======================================================================
     MENÜ RENDERN
     ====================================================================== */
  function renderMenu() {
    var list = document.getElementById("menu-list");
    var chips = document.getElementById("menu-chips");
    if (!list || !window.MENU_DATA) return;

    list.innerHTML = "";
    chips.innerHTML = "";

    window.MENU_DATA.forEach(function (cat, index) {
      // Sprung-Chip
      var chip = document.createElement("a");
      chip.className = "menu-chip";
      chip.href = "#cat-" + cat.id;
      chip.innerHTML =
        '<span aria-hidden="true">' + cat.icon + "</span> " + cat.title[currentLang];
      chips.appendChild(chip);

      // Kategorie-Karte (klappbar)
      var card = document.createElement("article");
      card.className = "menu-cat" + (index === 0 ? " is-open" : "");
      card.id = "cat-" + cat.id;

      var note = cat.note
        ? '<p class="menu-cat__note">' + cat.note[currentLang] + "</p>"
        : "";

      var itemsHtml = cat.items
        .map(function (item) {
          var hint = item.hint
            ? '<span class="menu-item__hint">' + item.hint[currentLang] + "</span>"
            : "";
          return (
            '<li class="menu-item">' +
            '<div class="menu-item__main">' +
            '<span class="menu-item__name">' +
            item.name +
            "</span>" +
            hint +
            "</div>" +
            '<span class="menu-item__dots" aria-hidden="true"></span>' +
            '<span class="menu-item__price">' +
            fmtPrice(item.price) +
            "</span>" +
            "</li>"
          );
        })
        .join("");

      card.innerHTML =
        '<button class="menu-cat__header" type="button" aria-expanded="' +
        (index === 0 ? "true" : "false") +
        '">' +
        '<span class="menu-cat__icon" aria-hidden="true">' +
        cat.icon +
        "</span>" +
        '<span class="menu-cat__title">' +
        cat.title[currentLang] +
        "</span>" +
        '<span class="menu-cat__count">' +
        cat.items.length +
        "</span>" +
        '<span class="menu-cat__chevron" aria-hidden="true"></span>' +
        "</button>" +
        '<div class="menu-cat__body">' +
        '<div class="menu-cat__inner">' +
        (cat.image
          ? '<div class="menu-cat__media"><img loading="lazy" src="' +
            cat.image +
            '" alt="' +
            cat.title[currentLang] +
            '" onerror="this.parentNode.classList.add(\'is-fallback\')" /></div>'
          : "") +
        '<div class="menu-cat__content">' +
        note +
        '<ul class="menu-items">' +
        itemsHtml +
        "</ul>" +
        "</div>" +
        "</div>" +
        "</div>";

      list.appendChild(card);
    });

    // Klapp-Logik
    list.querySelectorAll(".menu-cat__header").forEach(function (header) {
      header.addEventListener("click", function () {
        var card = header.closest(".menu-cat");
        var isOpen = card.classList.toggle("is-open");
        header.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    });
  }

  /* ======================================================================
     ÖFFNUNGSZEITEN-TABELLE
     ====================================================================== */
  function getTodayIndex() {
    // JS: 0=Sonntag..6=Samstag  ->  unser Array: 0=Montag..6=Sonntag
    var js = new Date().getDay();
    return js === 0 ? 6 : js - 1;
  }

  function renderHours() {
    var body = document.getElementById("hours-body");
    if (!body) return;
    body.innerHTML = "";

    var today = getTodayIndex();
    DAY_LABELS[currentLang].forEach(function (day, i) {
      var tr = document.createElement("tr");
      if (i === today) tr.className = "is-today";
      tr.innerHTML =
        "<td>" +
        day +
        (i === today
          ? ' <span class="badge-today">' + t("hours.today") + "</span>"
          : "") +
        "</td>" +
        "<td>11:00 – 22:30</td>";
      body.appendChild(tr);
    });
  }

  /* ======================================================================
     LIVE-STATUS (geöffnet / geschlossen)
     ====================================================================== */
  function isOpenNow() {
    var now = new Date();
    var minutes = now.getHours() * 60 + now.getMinutes();
    return minutes >= OPEN_MINUTES && minutes < CLOSE_MINUTES;
  }

  function updateStatus() {
    var open = isOpenNow();

    // Hero-Status
    var heroStatus = document.getElementById("hero-status");
    var dot = document.getElementById("status-dot");
    var text = document.getElementById("status-text");
    if (heroStatus && dot && text) {
      heroStatus.hidden = false;
      heroStatus.classList.toggle("is-open", open);
      heroStatus.classList.toggle("is-closed", !open);
      dot.className = "status-dot " + (open ? "is-open" : "is-closed");
      text.textContent = open ? t("hero.statusOpen") : t("hero.statusClosed");
    }

    // Öffnungszeiten-Status
    var hDot = document.getElementById("hours-status-dot");
    var hText = document.getElementById("hours-status-text");
    var hSub = document.getElementById("hours-status-sub");
    var hStatus = document.getElementById("hours-status");
    if (hDot && hText && hSub && hStatus) {
      hStatus.classList.toggle("is-open", open);
      hStatus.classList.toggle("is-closed", !open);
      hDot.className = "status-dot " + (open ? "is-open" : "is-closed");
      hText.textContent = open ? t("hours.open") : t("hours.closed");
      hSub.textContent = open ? t("hours.closesAt") : t("hours.opensAt");
    }
  }

  /* ======================================================================
     HAMBURGER / MOBILE-MENÜ
     ====================================================================== */
  function setupMobileMenu() {
    var hamburger = document.getElementById("hamburger");
    var menu = document.getElementById("mobile-menu");
    var backdrop = document.getElementById("overlay-backdrop");
    var closeBtn = document.getElementById("mobile-close");
    if (!hamburger || !menu) return;

    function openMenu() {
      menu.classList.add("is-open");
      backdrop.classList.add("is-visible");
      hamburger.classList.add("is-active");
      hamburger.setAttribute("aria-expanded", "true");
      hamburger.setAttribute("aria-label", t("nav.close"));
      menu.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
    function closeMenu() {
      menu.classList.remove("is-open");
      backdrop.classList.remove("is-visible");
      hamburger.classList.remove("is-active");
      hamburger.setAttribute("aria-expanded", "false");
      hamburger.setAttribute("aria-label", t("nav.open"));
      menu.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    hamburger.addEventListener("click", function () {
      if (menu.classList.contains("is-open")) closeMenu();
      else openMenu();
    });
    closeBtn.addEventListener("click", closeMenu);
    backdrop.addEventListener("click", closeMenu);

    // Beim Klick auf einen Link: schließen (Smooth-Scroll via CSS)
    menu.querySelectorAll(".mobile-menu__link").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    // ESC schließt
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) closeMenu();
    });
  }

  /* ======================================================================
     SPRACH-TOGGLE BUTTONS
     ====================================================================== */
  function setupLangToggle() {
    document.querySelectorAll(".lang-toggle__btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.getAttribute("data-lang"));
      });
    });
  }

  /* ======================================================================
     NAVBAR SCROLL-EFFEKT
     ====================================================================== */
  function setupNavbarScroll() {
    var navbar = document.getElementById("navbar");
    if (!navbar) return;
    function onScroll() {
      if (window.scrollY > 20) navbar.classList.add("is-scrolled");
      else navbar.classList.remove("is-scrolled");
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ======================================================================
     COOKIE-BANNER
     ====================================================================== */
  function setupCookieBanner() {
    var banner = document.getElementById("cookie-banner");
    if (!banner) return;
    var choice = localStorage.getItem("nedo_cookie");

    if (!choice) {
      setTimeout(function () {
        banner.classList.add("is-visible");
        banner.setAttribute("aria-hidden", "false");
      }, 600);
    }

    function decide(value) {
      localStorage.setItem("nedo_cookie", value);
      banner.classList.remove("is-visible");
      banner.setAttribute("aria-hidden", "true");
    }
    document
      .getElementById("cookie-accept")
      .addEventListener("click", function () {
        decide("accepted");
      });
    document
      .getElementById("cookie-decline")
      .addEventListener("click", function () {
        decide("declined");
      });
  }

  /* ======================================================================
     GOOGLE-MAPS CONSENT
     ====================================================================== */
  function setupMapConsent() {
    var btn = document.getElementById("map-load-btn");
    var consent = document.getElementById("map-consent");
    var frame = document.getElementById("map-frame");
    if (!btn || !frame) return;

    function loadMap() {
      if (frame.classList.contains("is-loaded")) return;
      var iframe = document.createElement("iframe");
      iframe.src = MAPS_EMBED;
      iframe.title = t("contact.mapTitle");
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      iframe.allowFullscreen = true;
      frame.appendChild(iframe);
      frame.classList.add("is-loaded");
      if (consent) consent.style.display = "none";
    }

    btn.addEventListener("click", function () {
      localStorage.setItem("nedo_map", "loaded");
      loadMap();
    });

    if (
      localStorage.getItem("nedo_map") === "loaded" ||
      localStorage.getItem("nedo_cookie") === "accepted"
    ) {
      loadMap();
    }
  }

  /* ======================================================================
     INIT
     ====================================================================== */
  function init() {
    var yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    setupLangToggle();
    setupMobileMenu();
    setupNavbarScroll();
    setupCookieBanner();
    setupMapConsent();

    applyLanguage(currentLang);

    // Status minütlich aktualisieren
    setInterval(updateStatus, 60 * 1000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
