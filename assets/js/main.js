/* DAXE landing page: language switch and booking link. */
(function () {
  "use strict";

  /* Paste the booking page URL here once it exists (e.g. a Cal.com or Google
     appointment link). While empty, "Book a call" opens an email instead. */
  var BOOKING_URL = "https://cal.com/axel-firer-hfoxqn/30min";
  var EMAIL = "axel.firer@daxe-limited.com";

  document.documentElement.classList.add("js");

  var FR = {
    "meta.title": "DAXE · Conseil en opérations transfrontalières, Europe et Asie du Sud-Est",
    "meta.description": "DAXE conseille les opérations transfrontalières entre l’Europe et l’Asie : implantation en Asie du Sud-Est, joint-ventures, fusions-acquisitions et due diligence. Bangkok, Hong Kong, Paris.",
    "nav.skip": "Aller au contenu",
    "nav.label": "Navigation principale",
    "nav.advisory": "Conseil",
    "nav.principal": "À propos",
    "nav.contact": "Contact",
    "hero.title": "Transactions transfrontalières entre l’Europe et l’Asie.",
    "hero.sub": "Conseil en M&amp;A et partenariats stratégiques <span class='nowrap'>— Bangkok, Hong Kong, Paris.</span>",
    "m.entry": "Implantation",
    "m.jv": "Joint-ventures",
    "m.ma": "Fusions-acquisitions",
    "m.dd": "Due diligence",
    "cta.book": "Planifier un échange",
    "cities.label": "Bureaux",
    "advisory.title": "Conseil",
    "advisory.lede": "Pour les entreprises qui franchissent une frontière : s’implanter, s’associer ou acquérir.",
    "adv.entry.title": "Implantation",
    "adv.entry.scope": "Asie du Sud-Est",
    "adv.entry.text": "S’implanter ou vendre dans la région, avec un partenaire sur place.",
    "adv.jv.title": "Joint-ventures",
    "adv.jv.scope": "Recherche de partenaire et montage",
    "adv.jv.text": "Trouver le bon partenaire, asiatique ou occidental, puis structurer la coentreprise.",
    "adv.ma.title": "Fusions-acquisitions",
    "adv.ma.scope": "Acquisitions dans la région",
    "adv.ma.text": "Acquérir une entreprise en Asie du Sud-Est.",
    "adv.dd.title": "Due diligence",
    "adv.dd.scope": "Avant de vous engager",
    "adv.dd.text": "Une vision claire d’un partenaire, d’un fournisseur ou d’une cible avant de signer.",
    "principal.title": "À propos",
    "record.title": "Parcours",
    "record.cacib.role": "Banque de financement et d’investissement",
    "record.un.org": "Nations unies",
    "record.un.role": "Consultant",
    "record.statrys.place": "Hong Kong · Singapour · France · Émirats arabes unis",
    "record.statrys.role": "Développement commercial et licences",
    "record.daxe.role": "Directeur",
    "record.daxe.years": "Depuis 2026",
    "record.ins.org": "Secteur de l’assurance",
    "record.ins.role": "Expert en assurance",
    "principal.linkedin.label": "Axel Firer sur LinkedIn (s’ouvre dans un nouvel onglet)",
    "principal.role": "Directeur, DAXE",
    "bio.lead": "Entre l’Europe et l’Asie, Axel identifie vos futures cibles d’acquisition, partenaires stratégiques ou acquéreurs — tout en s’assurant que vous sachiez exactement à qui vous avez affaire avant de vous engager.",
    "bio.p1": "Au sein de DAXE, il accompagne des groupes familiaux, des investisseurs et des industriels dans leur expansion internationale. De l’origination de cibles ou de partenaires de joint-venture jusqu’au closing, il initie les discussions et pilote l’ensemble du processus. DAXE conseille notamment l’une des plus importantes familles industrielles d’Asie du Sud dans sa recherche d’acquisitions et d’alliances stratégiques entre l’Asie et l’Europe.",
    "bio.p2": "Pour chaque mandat, Axel mobilise un réseau éprouvé de spécialistes en fusions-acquisitions, ainsi que des avocats et auditeurs locaux de premier plan. Il demeure votre interlocuteur unique, de la première prise de contact jusqu’à la signature.",
    "bio.p3": "Il compte 15 ans d’expérience en Asie.",
    "contact.title": "Commençons par un échange.",
    "contact.text": "Parlez-nous du marché, du partenaire ou de l’entreprise que vous visez.",
    "foot.rights": "© {year} DAXE. Tous droits réservés."
  };

  var MAIL_SUBJECT = { en: "Introductory call", fr: "Premier échange" };
  var year = new Date().getFullYear();

  /* Capture the English strings already in the page so switching back is lossless. */
  var EN = {};
  var textNodes = document.querySelectorAll("[data-i18n]");
  var attrNodes = document.querySelectorAll("[data-i18n-attr]");
  textNodes.forEach(function (el) { EN[el.dataset.i18n] = el.innerHTML; });
  EN["foot.rights"] = "© {year} DAXE. All rights reserved.";
  attrNodes.forEach(function (el) {
    el.dataset.i18nAttr.split(";").forEach(function (pair) {
      var parts = pair.split(":");
      EN[parts[1]] = el.getAttribute(parts[0]);
    });
  });

  function applyLang(lang) {
    var dict = lang === "fr" ? FR : EN;
    textNodes.forEach(function (el) {
      var value = dict[el.dataset.i18n];
      if (value == null) return;
      if (el.dataset.i18n === "foot.rights") {
        el.textContent = value.replace("{year}", year);
      } else {
        el.innerHTML = value; /* trusted, authored strings; FR may contain <em> or entities */
      }
    });
    attrNodes.forEach(function (el) {
      el.dataset.i18nAttr.split(";").forEach(function (pair) {
        var parts = pair.split(":");
        if (dict[parts[1]] != null) el.setAttribute(parts[0], dict[parts[1]]);
      });
    });
    document.documentElement.lang = lang;
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    setBooking(lang);
  }

  function setBooking(lang) {
    var href = BOOKING_URL ||
      "mailto:" + EMAIL + "?subject=" + encodeURIComponent(MAIL_SUBJECT[lang]);
    document.querySelectorAll(".js-book").forEach(function (a) {
      a.href = href;
      if (BOOKING_URL) { a.target = "_blank"; a.rel = "noopener"; }
    });
  }

  /* Language: English by default; French only once the visitor has chosen it with the switch */
  var stored = null;
  try { stored = localStorage.getItem("daxe-lang"); } catch (e) {}
  var initial = stored === "fr" ? "fr" : "en";
  applyLang(initial);

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      applyLang(b.dataset.lang);
      try { localStorage.setItem("daxe-lang", b.dataset.lang); } catch (e) {}
    });
  });

  /* Hairline under the bar once the page scrolls */
  var bar = document.querySelector(".bar");
  var onScroll = function () { bar.classList.toggle("is-scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
