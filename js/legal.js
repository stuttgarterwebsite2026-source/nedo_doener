/* ==========================================================================
   NEDO DÖNER – Logik für Rechtsseiten (Impressum / Datenschutz)
   --------------------------------------------------------------------------
   - Sprach-Toggle (DE/EN) identisch zur Hauptseite (localStorage: nedo_lang)
   - i18n für Navigation/Buttons über TRANSLATIONS
   - Rechtstext-Blöcke: [data-lang-content="de"|"en"] werden ein-/ausgeblendet
   ========================================================================== */
(function () {
  "use strict";

  var currentLang = localStorage.getItem("nedo_lang") || "de";

  function t(key) {
    var dict = window.TRANSLATIONS[currentLang] || window.TRANSLATIONS.de;
    return dict[key] != null ? dict[key] : key;
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "de";
    localStorage.setItem("nedo_lang", currentLang);
    document.documentElement.lang = currentLang;

    // i18n-Texte (Navigation, Footer, Buttons)
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });

    // Toggle-Buttons markieren
    document.querySelectorAll(".lang-toggle__btn").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    // Rechtstext-Blöcke umschalten
    document.querySelectorAll("[data-lang-content]").forEach(function (block) {
      block.hidden = block.getAttribute("data-lang-content") !== currentLang;
    });
  }

  function init() {
    var yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    document.querySelectorAll(".lang-toggle__btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.getAttribute("data-lang"));
      });
    });

    applyLanguage(currentLang);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
