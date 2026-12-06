/* ============================================================
   Bouton flottant « Avis » — royvanmil.fr
   Se pose en bas à droite de chaque page où ce fichier est inclus.
   Affiche la note moyenne des avis publiés (rien tant qu'il n'y en a pas).
   ============================================================ */
(function () {
  var API = "https://compteurs.royvanmil86.workers.dev";
  var LIEN = "temoignages.html";

  // 1) styles
  var css = document.createElement("style");
  css.textContent =
    ".avis-flottant{position:fixed;bottom:20px;right:20px;z-index:9999;" +
      "display:inline-flex;flex-direction:column;align-items:center;justify-content:center;" +
      "width:74px;height:74px;border-radius:50%;text-decoration:none;" +
      "background:#fff;color:#1c1d2b;border:1px solid #e4e1db;" +
      "box-shadow:0 1px 2px rgba(0,0,0,.05),0 10px 22px -10px rgba(0,0,0,.3);" +
      "font-family:'Playfair Display',Georgia,serif;transition:transform .2s,box-shadow .2s;}" +
    ".avis-flottant:hover{transform:translateY(-3px);" +
      "box-shadow:0 2px 4px rgba(0,0,0,.05),0 16px 28px -12px rgba(0,0,0,.35);}" +
    ".avis-flottant .etoile{color:#b3122e;font-size:.8rem;line-height:1;margin-bottom:.15rem;}" +
    ".avis-flottant .mot{font-size:1rem;line-height:1;}" +
    ".avis-flottant .note{font-family:Inter,system-ui,sans-serif;font-size:.7rem;font-weight:600;margin-top:.25rem;color:#a8812f;}" +
    ".avis-flottant .note:empty{display:none;}" +
    /* coussin en bas de page pour ne jamais cacher le dernier mot */
    "body{padding-bottom:110px;}" +
    "@media(max-width:600px){.avis-flottant{width:62px;height:62px;bottom:14px;right:14px;}" +
      ".avis-flottant .mot{font-size:.88rem;}.avis-flottant .note{font-size:.66rem;}}";
  document.head.appendChild(css);

  // 2) bouton
  var a = document.createElement("a");
  a.className = "avis-flottant";
  a.href = LIEN;
  a.setAttribute("aria-label", "Laisser ou lire un avis");
  a.innerHTML = '<span class="etoile" aria-hidden="true">★</span><span class="mot">Avis</span><span class="note" id="avis-note-moy"></span>';
  document.body.appendChild(a);

  // 3) note moyenne (silencieux s'il n'y a pas encore d'avis)
  fetch(API + "/avis-publics")
    .then(function (r) { return r.json(); })
    .then(function (avis) {
      if (!avis || avis.length === 0) return;
      var somme = avis.reduce(function (t, e) { return t + (e.note || 0); }, 0);
      var moy = (somme / avis.length).toFixed(1);
      var el = document.getElementById("avis-note-moy");
      if (el) el.textContent = moy + "/5";
    })
    .catch(function () { /* silencieux */ });
})();
