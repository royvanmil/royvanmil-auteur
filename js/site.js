/* ============================================================
   royvanmil.fr — en-tête, pied de page, langues, compteurs, appli
   Chaque page met :  <body data-page="accueil" data-compte="accueil">
                      <header id="entete"></header> ... <footer id="pied"></footer>
   Textes propres à la page : window.TEXTES = {fr:{...},en:{...},nl:{...}}
   puis data-i18n="cle" sur les éléments.
   ============================================================ */
(function () {
  var API = "https://compteurs.royvanmil86.workers.dev";
  var AMAZON = "https://www.amazon.fr/stores/author/B0HH4KJ7HN/allbooks";

  /* ---------- Compteurs ---------- */
  window.compte = function (cle) {
    var url = API + "/compte?c=" + cle;
    try { if (navigator.sendBeacon && navigator.sendBeacon(url)) return; } catch (e) {}
    try { fetch(url, { mode: "cors", keepalive: true }); } catch (e) {}
  };

  /* ---------- Textes communs ---------- */
  var COMMUN = {
    fr: {
      nLivres: "Livres", nAudio: "Audio", nVideos: "Vidéos", nAvis: "Avis", nContact: "Contact", nApp: "Appli",
      pApropos: "Auteur dans le Gers. Microhistoires, roman et livre technique. Des histoires à lire, et aussi à écouter gratuitement.",
      pLivres: "Livres", pEcouter: "Écouter & voir", pLiens: "Liens utiles",
      pAudio: "Histoires audio", pVideos: "Vidéos", pAvis: "Avis des lecteurs", pIA: "IA et moi ?",
      pContact: "Contact", pConcours: "Concours", pDon: "Faire un don", pAmazon: "Tous les livres sur Amazon",
      pDroits: "Tous droits réservés", pNL: "Nederlandse website"
    },
    en: {
      nLivres: "Books", nAudio: "Audio", nVideos: "Videos", nAvis: "Reviews", nContact: "Contact", nApp: "App",
      pApropos: "Author living in the Gers, France. Short stories, a novel and a practical book. Stories to read, and to listen to for free.",
      pLivres: "Books", pEcouter: "Listen & watch", pLiens: "Useful links",
      pAudio: "Audio stories", pVideos: "Videos", pAvis: "Reader reviews", pIA: "AI and me?",
      pContact: "Contact", pConcours: "Contest", pDon: "Make a donation", pAmazon: "All books on Amazon",
      pDroits: "All rights reserved", pNL: "Nederlandse website"
    },
    nl: {
      nLivres: "Boeken", nAudio: "Audio", nVideos: "Video's", nAvis: "Recensies", nContact: "Contact", nApp: "App",
      pApropos: "Auteur in de Gers, Frankrijk. Korte verhalen, een roman en een praktisch boek. Verhalen om te lezen, en gratis te beluisteren.",
      pLivres: "Boeken", pEcouter: "Luisteren & kijken", pLiens: "Handige links",
      pAudio: "Audioverhalen", pVideos: "Video's", pAvis: "Recensies van lezers", pIA: "AI en ik?",
      pContact: "Contact", pConcours: "Wedstrijd", pDon: "Doneren", pAmazon: "Alle boeken op Amazon",
      pDroits: "Alle rechten voorbehouden", pNL: "Nederlandse website"
    }
  };

  var page = document.body.getAttribute("data-page") || "";

  /* ---------- En-tête ---------- */
  var entete = document.getElementById("entete");
  if (entete) {
    entete.className = "entete";
    var menu = [
      ["accueil", "index.html#livres", "nLivres"],
      ["audio", "Piste-Audio.html", "nAudio"],
      ["videos", "videos.html", "nVideos"],
      ["avis", "temoignages.html", "nAvis"],
      ["contact", "contact.html", "nContact"]
    ];
    entete.innerHTML =
      '<div class="wrap">' +
        '<div class="top">' +
          '<div class="cote g">' +
            '<a href="https://www.instagram.com/royvanmil.auteur" target="_blank" rel="noopener">Instagram</a>' +
            '<a href="https://www.facebook.com/profile.php?id=61591924633577" target="_blank" rel="noopener">Facebook</a>' +
          '</div>' +
          '<a href="index.html" class="logo" aria-label="Roy Van Mil — accueil"><img src="img/roy-van-mil.png" alt="Roy Van Mil"></a>' +
          '<div class="cote d">' +
            '<a href="app/" id="btn-appli" data-i18n="nApp">Appli</a>' +
            '<span aria-hidden="true" style="color:#ddd">|</span>' +
            '<button type="button" data-lang="fr">FR</button>' +
            '<button type="button" data-lang="en">EN</button>' +
            '<button type="button" data-lang="nl">NL</button>' +
          '</div>' +
        '</div>' +
        '<nav class="menu" aria-label="Navigation principale">' +
          menu.map(function (m) {
            var actif = m[0] === page || (page === "livre" && m[0] === "accueil");
            return '<a href="' + m[1] + '"' + (actif ? ' class="actif" aria-current="page"' : '') + ' data-i18n="' + m[2] + '"></a>';
          }).join("") +
        '</nav>' +
      '</div>';
  }

  /* ---------- Pied de page ---------- */
  var pied = document.getElementById("pied");
  if (pied) {
    pied.className = "pied";
    pied.innerHTML =
      '<div class="wrap">' +
        '<div class="cols">' +
          '<div><h4>Roy Van Mil</h4><p data-i18n="pApropos"></p></div>' +
          '<div class="col"><h4 data-i18n="pLivres"></h4>' +
            '<a href="un-instant.html">Un instant, ou Deux…</a>' +
            '<a href="trois-instants.html">Un instant, ou Trois…</a>' +
            '<a href="quatre-instants.html">Un instant, ou Quatre…</a>' +
            '<a href="la-cloche-des-morts.html">La Cloche des Morts</a>' +
            '<a href="cette-maison.html">Cette maison</a>' +
          '</div>' +
          '<div class="col"><h4 data-i18n="pEcouter"></h4>' +
            '<a href="Piste-Audio.html" data-i18n="pAudio"></a>' +
            '<a href="videos.html" data-i18n="pVideos"></a>' +
            '<a href="temoignages.html" data-i18n="pAvis"></a>' +
            '<a href="ia-et-moi.html" data-i18n="pIA"></a>' +
          '</div>' +
          '<div class="col"><h4 data-i18n="pLiens"></h4>' +
            '<a href="contact.html" data-i18n="pContact"></a>' +
            '<a href="' + AMAZON + '" target="_blank" rel="noopener" data-i18n="pAmazon"></a>' +
            '<a href="https://www.leetchi.com/fr/c/des-histoires-pour-aveugles-1218180" target="_blank" rel="noopener" data-i18n="pDon"></a>' +
            '<a href="NL/indexNL.html" lang="nl" data-i18n="pNL"></a>' +
          '</div>' +
        '</div>' +
        '<div class="fin">' +
          '<img src="img/roy-van-mil.png" alt="Roy Van Mil">' +
          '<small>Roy Van Mil © 2026 — <span data-i18n="pDroits"></span></small>' +
          '<a href="IndexPhotos.html" class="photo-discret" aria-label="Photographe" title="Photographe">' +
            '<svg viewBox="0 0 24 24"><path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>' +
          '</a>' +
        '</div>' +
      '</div>';
  }

  /* ---------- Langues ---------- */
  function choisirLangue(lang) {
    var t = COMMUN[lang] || COMMUN.fr;
    var tp = (window.TEXTES && (window.TEXTES[lang] || window.TEXTES.fr)) || {};
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      var v = tp[k] !== undefined ? tp[k] : t[k];
      if (v !== undefined) el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-ph");
      if (tp[k] !== undefined) el.placeholder = tp[k];
    });
    if (tp.titrePage) document.title = tp.titrePage;
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-lang") === lang);
    });
    try { localStorage.setItem("royvanmil-lang", lang); } catch (e) {}
    try { document.dispatchEvent(new CustomEvent("langue", { detail: lang })); } catch (e) {}
  }
  window.choisirLangue = choisirLangue;
  /* texte de la page dans la langue en cours */
  window.texte = function (k) {
    var l = document.documentElement.lang || "fr";
    var tp = (window.TEXTES && (window.TEXTES[l] || window.TEXTES.fr)) || {};
    if (tp[k] !== undefined) return tp[k];
    return (window.TEXTES && window.TEXTES.fr && window.TEXTES.fr[k]) || "";
  };
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { choisirLangue(b.getAttribute("data-lang")); });
  });
  var depart = "fr";
  try {
    var memo = localStorage.getItem("royvanmil-lang") || localStorage.getItem("rvm-lang");
    if (memo && COMMUN[memo]) depart = memo;
    else {
      var l = (navigator.language || "fr").toLowerCase();
      if (l.indexOf("nl") === 0) depart = "nl"; else if (l.indexOf("en") === 0) depart = "en";
    }
  } catch (e) {}
  choisirLangue(depart);

  /* ---------- Compteur de la page ---------- */
  var cle = document.body.getAttribute("data-compte");
  if (cle) window.compte(cle);

  /* ---------- Appli (installation en un clic) ---------- */
  (function () {
    var b = document.getElementById("btn-appli");
    if (!b) return;
    var evt = null;
    try { if (matchMedia("(display-mode: standalone)").matches || navigator.standalone) b.style.display = "none"; } catch (e) {}
    if ("serviceWorker" in navigator) { try { navigator.serviceWorker.register("/sw-app.js", { scope: "/" }).catch(function () {}); } catch (e) {} }
    window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); evt = e; });
    window.addEventListener("appinstalled", function () { window.compte("app-installe"); b.style.display = "none"; });
    b.addEventListener("click", function (e) {
      window.compte("app-bouton");
      if (evt) {
        e.preventDefault(); evt.prompt();
        evt.userChoice.then(function (r) { evt = null; if (r.outcome === "accepted") b.style.display = "none"; });
      }
    });
  })();

  /* ---------- Agrandir une image : data-agrandir="chemin" ---------- */
  (function () {
    var cibles = document.querySelectorAll("[data-agrandir]");
    if (!cibles.length) return;
    var box = document.createElement("div");
    box.className = "agrandi"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true");
    box.innerHTML = '<button type="button" aria-label="Fermer">×</button><img alt="">';
    document.body.appendChild(box);
    var img = box.querySelector("img");
    function fermer() { box.classList.remove("ouvert"); document.body.style.overflow = ""; }
    cibles.forEach(function (c) {
      c.setAttribute("tabindex", "0");
      function ouvrir() { img.src = c.getAttribute("data-agrandir"); img.alt = c.getAttribute("data-alt") || ""; box.classList.add("ouvert"); document.body.style.overflow = "hidden"; }
      c.addEventListener("click", ouvrir);
      c.addEventListener("keydown", function (e) { if (e.key === "Enter") ouvrir(); });
    });
    box.addEventListener("click", fermer);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") fermer(); });
  })();

  /* ---------- Scripts communs : bouton avis + retour appli ---------- */
  (page === "avis" ? ["/app-retour.js"] : ["avis-bouton.js", "/app-retour.js"]).forEach(function (src) {
    var s = document.createElement("script"); s.src = src; s.defer = true; document.body.appendChild(s);
  });
})();
