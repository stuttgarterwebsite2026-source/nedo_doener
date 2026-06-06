/* ==========================================================================
   NEDO DÖNER – Speisekarte (echte Daten)
   --------------------------------------------------------------------------
   Hier kannst du die komplette Menükarte bequem pflegen.
   - Preise als Zahl (z. B. 9.00) – die Anzeige formatiert automatisch "9,00 €".
   - Reihenfolge der Kategorien = Reihenfolge auf der Seite.
   - Möchtest du ein Gericht ändern/hinzufügen? Einfach im passenden
     "items"-Array eine Zeile { name: "...", price: 0.00 } ergänzen.
   - "note" = Hinweis unter der Kategorie (z. B. Saucen-Auswahl).
   - "image" = optionales Stimmungsbild der Kategorie (Unsplash-URL).
   ========================================================================== */

const MENU_DATA = [
  {
    id: "doener-yufka",
    title: { de: "Döner & Yufka", en: "Döner & Yufka" },
    icon: "🥙",
    image:
      "https://images.unsplash.com/photo-1633321088355-d0f81134ca3b?auto=format&fit=crop&w=900&q=70",
    note: {
      de: "Alle Gerichte wahlweise mit Cocktailsoße, Joghurtsauce oder Scharfer Sauce.",
      en: "All dishes available with cocktail sauce, yoghurt sauce or hot sauce.",
    },
    items: [
      { name: "Döner im Brot (Drehspieß)", price: 9.0 },
      { name: "Döner im Brot (Hähnchen)", price: 9.0 },
      { name: "Yufka (Hähnchen)", price: 10.0 },
      { name: "Yufka (Drehspieß)", price: 10.0 },
      { name: "Falafel im Brot", price: 8.5 },
      { name: "Yufka-Menü + Getränk", price: 12.0 },
      { name: "Falafel in Yufka", price: 9.0 },
      { name: "Vegi Döner", price: 8.0 },
      { name: "Vegi Yufka", price: 8.5 },
    ],
  },
  {
    id: "teller-boxen",
    title: { de: "Teller & Boxen", en: "Plates & Boxes" },
    icon: "🍱",
    image:
      "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=900&q=70",
    note: {
      de: "Alle Gerichte wahlweise mit Cocktailsoße, Joghurtsauce oder Scharfer Sauce.",
      en: "All dishes available with cocktail sauce, yoghurt sauce or hot sauce.",
    },
    items: [
      { name: "Fleischbox", price: 10.5 },
      { name: "Dönerbox Hähnchen (Pommes/Reis)", price: 9.0 },
      { name: "Dönerbox (Pommes/Reis)", price: 9.0 },
      { name: "Vegi-Box", price: 8.5 },
      { name: "Falafelbox", price: 8.5 },
      { name: "Falafel-Teller", price: 12.0 },
      { name: "Dönerteller-Menü + Getränk", price: 15.0 },
      { name: "Dönerteller Hähnchen (Pommes/Reis)", price: 13.5 },
      { name: "Dönerteller Drehspieß (Pommes/Reis)", price: 13.5 },
    ],
  },
  {
    id: "pide-lahmacun",
    title: { de: "Pide & Lahmacun", en: "Pide & Lahmacun" },
    icon: "🫓",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=70",
    note: null,
    items: [
      { name: "Pide Dönerfleisch", price: 13.5 },
      { name: "Pide Hähnchen + Käse", price: 13.5 },
      { name: "Pide Spinat", price: 13.0 },
      { name: "Pide Sucuk", price: 13.5 },
      { name: "Pide Käse", price: 10.0 },
      { name: "Pide Hack + Käse", price: 11.5 },
      {
        name: "Lahmacun (Fleisch)",
        price: 10.5,
        hint: {
          de: "wahlweise mit Cocktailsoße, Joghurtsauce oder Scharfer Sauce",
          en: "with cocktail sauce, yoghurt sauce or hot sauce",
        },
      },
      {
        name: "Lahmacun (Salat)",
        price: 8.5,
        hint: {
          de: "wahlweise mit Cocktailsoße, Joghurtsauce oder Scharfer Sauce",
          en: "with cocktail sauce, yoghurt sauce or hot sauce",
        },
      },
    ],
  },
  {
    id: "burger",
    title: { de: "Burger", en: "Burgers" },
    icon: "🍔",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=70",
    note: null,
    items: [
      { name: "Chickenburger", price: 10.0 },
      { name: "Hamburger", price: 9.0 },
      { name: "Double Cheeseburger", price: 10.0 },
      { name: "Vegi-Burger", price: 10.0 },
      { name: "Burger-Menü + Getränk", price: 13.5 },
      { name: "Chili-Burger", price: 10.0 },
      { name: "Cheeseburger", price: 10.0 },
    ],
  },
  {
    id: "fingerfood",
    title: { de: "Fingerfood & Beilagen", en: "Finger Food & Sides" },
    icon: "🍟",
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=70",
    note: null,
    items: [
      { name: "Nuggets + Pommes", price: 10.5 },
      { name: "Nuggets (9 Stück)", price: 7.5 },
      { name: "Wings-Teller + Getränk", price: 15.0 },
      { name: "Wings (6 Stück)", price: 6.0 },
      { name: "Pommes", price: 4.5 },
      { name: "Cigara Börek (5 Stück)", price: 6.0 },
      { name: "Börek", price: 5.0 },
    ],
  },
  {
    id: "salate",
    title: { de: "Salate", en: "Salads" },
    icon: "🥗",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=70",
    note: null,
    items: [
      { name: "Salat Hähnchen", price: 13.0 },
      { name: "Salat Thunfisch", price: 12.0 },
      { name: "Mixsalat", price: 9.0 },
      { name: "Griechischer Salat", price: 12.0 },
    ],
  },
  {
    id: "dessert",
    title: { de: "Dessert", en: "Dessert" },
    icon: "🍯",
    image:
      "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=900&q=70",
    note: null,
    items: [{ name: "Baklava (1 Stück)", price: 1.5 }],
  },
  {
    id: "getraenke",
    title: { de: "Getränke", en: "Drinks" },
    icon: "🥤",
    image:
      "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?auto=format&fit=crop&w=900&q=70",
    note: {
      de: "Alle Preise inkl. 0,25 € Pfand.",
      en: "All prices incl. €0.25 deposit.",
    },
    items: [
      { name: "Coca Cola 0,33 l", price: 3.25 },
      { name: "Coca Cola Zero 0,33 l", price: 3.25 },
      { name: "Fanta 0,33 l", price: 3.25 },
      { name: "Sprite 0,33 l", price: 3.25 },
      { name: "Mezzo Mix 0,33 l", price: 3.25 },
    ],
  },
];

/* In Browser- und Modulkontext verfügbar machen */
if (typeof window !== "undefined") {
  window.MENU_DATA = MENU_DATA;
}
