(function () {
  "use strict";

  var STORAGE_KEY = "lang";

  var TRANSLATIONS = {
    en: {
      "nav.boda": "The wedding",
      "nav.alojamiento": "Accommodation",
      "nav.dresscode": "Dress code",
      "nav.regalo": "Gift",
      "nav.galeria": "Gallery",
      "nav.confirmar": "RSVP",

      "hero.eyebrow": "We're getting married!!!!!!!!",
      "cd.days": "days",
      "cd.hours": "hours",
      "cd.mins": "min",
      "cd.secs": "sec",
      "aria.scrollDown": "Scroll down",

      "boda.eyebrow": "We can't wait to see you",
      "boda.title": "The wedding",
      "boda.dateMain": "Sunday, August 15, 2027",
      "boda.dateSub": "Feast of the Assumption of Our Lady",
      "venue.iglesia.time": "5:30 pm",
      "venue.casa.time": "Right after the ceremony",
      "venue.viewLocation": "View location",
      "boda.note": "The church and the house are just a 15-minute walk apart.",
      "alt.iglesia": "Church of the Assumption of Our Lady, Robledo de Chavela",
      "alt.casa": "La Cruz Prayer House, Robledo de Chavela",

      "aloj.eyebrow": "For those who need it",
      "aloj.title": "Accommodation",
      "aloj.house.title": "Stay at the house",
      "aloj.house.p1": "If you need it, there's room to sleep at the house on Sunday night into Monday. Let us know if you're interested in this option when you RSVP in the form below, and we'll give you all the details.",
      "aloj.house.p2": "You'll be able to get into the house from 2:30 pm to get ready there.",
      "aloj.other.title": "Other options",
      "aloj.other.p1": "We've used the hotel <strong>Los Cinco Enebros</strong>, in Robledo de Chavela, before, and it's our trusted option. There are also several Airbnbs and rural guesthouses in the area, if you'd prefer that.",

      "dress.eyebrow": "One last detail",
      "dress.title": "Dress code",
      "dress.formal": "Formal attire",
      "dress.lede": "White, beige, and similar<br>shades are reserved<br>for the bride.",

      "planning.eyebrow": "The day, step by step",
      "planning.title": "Schedule",
      "planning.ceremonia": "Ceremony at the Church of the Assumption of Our Lady",
      "planning.coctel": "Cocktails and dinner",
      "planning.baile": "First dance and party",
      "planning.adoracion": "Thanksgiving Eucharistic Adoration",
      "planning.thanks": "Thank you so much for being with us on this special day. Your love, presence, and prayers are the greatest gift we could receive as we begin this new journey together.",

      "regalo.note": "Also... if you'd like to arrange a surprise for the couple, you can contact:<br><strong>Andrea Ruiz de Arcaute</strong> — 682 84 97 75",
      "regalo.title": "Thank you",
      "regalo.p": "For us, the greatest gift will be having you there, but if you'd like to help us start this new chapter, you can do so here:",

      "rsvp.eyebrow": "Don't forget to check out the photo gallery below",
      "rsvp.title": "RSVP",
      "rsvp.lede": "Help us plan everything by confirming your attendance.",
      "rsvp.langNote": "The form below is in Spanish — your browser's translate feature can help if you need it.",
      "rsvp.iframeTitle": "RSVP form — Juan & Lucía's wedding",
      "rsvp.formNote": "Form not loading? <a href=\"https://forms.gle/PqmwJbjWeXGgksp68\" target=\"_blank\" rel=\"noopener\">Open it in a separate tab</a>.",

      "galeria.eyebrow": "Moments",
      "galeria.title": "Gallery",
      "alt.celebracion": "Juan and Lucía celebrating with their arms raised, next to the Virgin Mary statue",
      "alt.altar": "Juan and Lucía by the altar",
      "alt.atardecerAlgarve": "Sunset in the Algarve",
      "alt.acantiladosAlgarve": "Cliffs of the Algarve",
      "alt.pedida": "The proposal in Lourdes",
      "alt.santuario": "Juan and Lucía at the Sanctuary of Lourdes",
      "alt.puerta": "Juan and Lucía at a stone doorway",
      "alt.ainsa": "Juan and Lucía in Aínsa",
      "alt.palmeras": "Juan and Lucía among palm trees",
      "alt.ilustracion": "Juan and Lucía with the framed illustration of the Virgin Mary",
      "alt.castillo": "Juan and Lucía sitting in front of a castle lit up at night, holding a bouquet of flowers",

      "footer.date": "August 15, 2027 · Robledo de Chavela",
      "footer.backTop": "Back to top ↑",

      "lightbox.close": "Close",
      "lightbox.prev": "Previous",
      "lightbox.next": "Next",

      "page.title": "Juan & Lucía · August 15, 2027",
      "page.description": "We're getting married. Juan & Lucía, August 15, 2027, Robledo de Chavela."
    },
    fr: {
      "nav.boda": "Le mariage",
      "nav.alojamiento": "Hébergement",
      "nav.dresscode": "Tenue",
      "nav.regalo": "Cadeau",
      "nav.galeria": "Galerie",
      "nav.confirmar": "Confirmer",

      "hero.eyebrow": "On se marie !!!!!!!!",
      "cd.days": "jours",
      "cd.hours": "heures",
      "cd.mins": "min",
      "cd.secs": "sec",
      "aria.scrollDown": "Défiler vers le bas",

      "boda.eyebrow": "Nous vous attendons",
      "boda.title": "Le mariage",
      "boda.dateMain": "Dimanche 15 août 2027",
      "boda.dateSub": "Fête de l'Assomption de Notre-Dame",
      "venue.iglesia.time": "17h30",
      "venue.casa.time": "À la fin de la cérémonie",
      "venue.viewLocation": "Voir l'emplacement",
      "boda.note": "L'église et la maison sont à seulement 15 minutes à pied l'une de l'autre.",
      "alt.iglesia": "Église de l'Assomption de Notre-Dame, Robledo de Chavela",
      "alt.casa": "Maison de prière La Cruz, Robledo de Chavela",

      "aloj.eyebrow": "Pour ceux qui en ont besoin",
      "aloj.title": "Hébergement",
      "aloj.house.title": "Vous logez à la maison",
      "aloj.house.p1": "Si besoin, vous pouvez dormir à la maison la nuit du dimanche au lundi. Dites-le-nous si cette option vous intéresse en confirmant votre présence dans le formulaire ci-dessous, et nous vous donnerons tous les détails.",
      "aloj.house.p2": "Vous pourrez entrer dans la maison à partir de 14h30 pour vous y préparer.",
      "aloj.other.title": "Autres options",
      "aloj.other.p1": "Nous avons déjà fait appel à l'hôtel <strong>Los Cinco Enebros</strong>, à Robledo de Chavela, qui est notre option de confiance. Il y a aussi plusieurs Airbnb et maisons rurales dans la région, si vous préférez cette option.",

      "dress.eyebrow": "Un dernier détail",
      "dress.title": "Tenue vestimentaire",
      "dress.formal": "Tenue de soirée",
      "dress.lede": "Le blanc, le beige et les<br>teintes similaires sont réservés<br>à la mariée.",

      "planning.eyebrow": "La journée, étape par étape",
      "planning.title": "Programme",
      "planning.ceremonia": "Cérémonie à l'église de l'Assomption de Notre-Dame",
      "planning.coctel": "Cocktail et dîner",
      "planning.baile": "Ouverture du bal et fête",
      "planning.adoracion": "Adoration eucharistique d'action de grâce",
      "planning.thanks": "Merci beaucoup de nous accompagner en ce jour si spécial. Votre affection, votre présence et vos prières sont le plus beau cadeau que nous puissions recevoir pour commencer ensemble ce nouveau chemin.",

      "regalo.note": "Par ailleurs... si vous souhaitez préparer une surprise pour les mariés, vous pouvez contacter :<br><strong>Andrea Ruiz de Arcaute</strong> — 682 84 97 75",
      "regalo.title": "Merci",
      "regalo.p": "Pour nous, le plus beau cadeau sera votre présence, mais si vous souhaitez nous aider à démarrer ce nouveau chapitre, vous pouvez le faire ici :",

      "rsvp.eyebrow": "N'oubliez pas de regarder la galerie de photos plus bas",
      "rsvp.title": "Confirmer votre présence",
      "rsvp.lede": "Aidez-nous à tout organiser en confirmant votre présence.",
      "rsvp.langNote": "Le formulaire ci-dessous est en espagnol — la fonction de traduction de votre navigateur peut vous aider si besoin.",
      "rsvp.iframeTitle": "Formulaire de confirmation — Mariage de Juan et Lucía",
      "rsvp.formNote": "Le formulaire ne se charge pas ? <a href=\"https://forms.gle/PqmwJbjWeXGgksp68\" target=\"_blank\" rel=\"noopener\">Ouvrez-le dans un nouvel onglet</a>.",

      "galeria.eyebrow": "Moments",
      "galeria.title": "Galerie",
      "alt.celebracion": "Juan et Lucía célébrant les bras levés, à côté de la Vierge",
      "alt.altar": "Juan et Lucía près de l'autel",
      "alt.atardecerAlgarve": "Coucher de soleil en Algarve",
      "alt.acantiladosAlgarve": "Falaises de l'Algarve",
      "alt.pedida": "La demande en mariage à Lourdes",
      "alt.santuario": "Juan et Lucía au sanctuaire de Lourdes",
      "alt.puerta": "Juan et Lucía devant une porte en pierre",
      "alt.ainsa": "Juan et Lucía à Aínsa",
      "alt.palmeras": "Juan et Lucía parmi les palmiers",
      "alt.ilustracion": "Juan et Lucía avec l'illustration encadrée de la Vierge",
      "alt.castillo": "Juan et Lucía assis devant un château illuminé de nuit, avec un bouquet de fleurs",

      "footer.date": "15 août 2027 · Robledo de Chavela",
      "footer.backTop": "Retour en haut ↑",

      "lightbox.close": "Fermer",
      "lightbox.prev": "Précédent",
      "lightbox.next": "Suivant",

      "page.title": "Juan & Lucía · 15 août 2027",
      "page.description": "Nous nous marions. Juan & Lucía, le 15 août 2027, Robledo de Chavela."
    }
  };

  var ATTR_MAP = {
    "data-i18n-alt": { attr: "alt", suffix: "Alt" },
    "data-i18n-aria-label": { attr: "aria-label", suffix: "AriaLabel" },
    "data-i18n-title": { attr: "title", suffix: "Title" }
  };

  var originalsCaptured = false;
  function captureOriginals() {
    if (originalsCaptured) return;
    originalsCaptured = true;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.dataset.i18nOriginal = el.textContent;
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.dataset.i18nOriginal = el.innerHTML;
    });
    var pageTitleEl = document.getElementById("pageTitle");
    if (pageTitleEl) pageTitleEl.dataset.i18nOriginal = pageTitleEl.textContent;
    var pageDescriptionEl = document.getElementById("pageDescription");
    if (pageDescriptionEl) pageDescriptionEl.dataset.i18nOriginalContent = pageDescriptionEl.getAttribute("content");
    Object.keys(ATTR_MAP).forEach(function (attr) {
      var map = ATTR_MAP[attr];
      document.querySelectorAll("[" + attr + "]").forEach(function (el) {
        el.dataset["i18nOriginal" + map.suffix] = el.getAttribute(map.attr);
      });
    });
  }

  function applyLang(lang) {
    captureOriginals();
    var dict = TRANSLATIONS[lang] || null;

    document.documentElement.lang = lang;

    var pageTitle = document.getElementById("pageTitle");
    var pageDescription = document.getElementById("pageDescription");
    if (pageTitle) {
      document.title = dict && dict["page.title"] ? dict["page.title"] : pageTitle.dataset.i18nOriginal || document.title;
    }
    if (pageDescription) {
      if (dict && dict["page.description"]) {
        pageDescription.setAttribute("content", dict["page.description"]);
      } else if (pageDescription.dataset.i18nOriginalContent) {
        pageDescription.setAttribute("content", pageDescription.dataset.i18nOriginalContent);
      }
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      el.textContent = (dict && dict[key] !== undefined) ? dict[key] : el.dataset.i18nOriginal;
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      el.innerHTML = (dict && dict[key] !== undefined) ? dict[key] : el.dataset.i18nOriginal;
    });

    Object.keys(ATTR_MAP).forEach(function (attr) {
      var map = ATTR_MAP[attr];
      document.querySelectorAll("[" + attr + "]").forEach(function (el) {
        var key = el.getAttribute(attr);
        var original = el.dataset["i18nOriginal" + map.suffix];
        el.setAttribute(map.attr, (dict && dict[key] !== undefined) ? dict[key] : original);
      });
    });

    var formLangNote = document.getElementById("formLangNote");
    if (formLangNote) {
      formLangNote.hidden = (lang === "es");
    }

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === lang);
    });

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  function detectInitialLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "es" || saved === "en" || saved === "fr") return saved;
    } catch (e) {}

    var nav = (navigator.language || navigator.userLanguage || "es").toLowerCase();
    if (nav.indexOf("fr") === 0) return "fr";
    if (nav.indexOf("es") === 0) return "es";
    return "en";
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLang(detectInitialLang());

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLang(btn.getAttribute("data-lang"));
      });
    });
  });
})();
