/* Album de la frise d'histoire (12/12/2026, Matthieu : « je veux qu'il y ait une harmonie dans les jeux et la présentation », « pensée sur téléphone et tablette »).
   Les mêmes autocollants, badges éclair ⚡ et image cadeau que les jeux de maths, français, anglais et sciences (js/fidelite.js, identique partout).
   Une période de la frise = un autocollant ; un album par classe (CM1, CM2).
   Un jeu = un autocollant, gagné avec 3 étoiles (90 % des étoiles de la partie). Badge éclair : partie parfaite en moins du temps à battre
   (s secondes par question, temps actif seulement, aucun chrono affiché pendant le jeu).
   Chargé après js/commun.js et js/fidelite.js. */
(function () {
  'use strict';
  var W = window.WG, F = window.WGF; if (!W || !F) return;
  /* un autocollant par période de la frise (la période « Noël », en bonus, n'en a pas) ; un album par classe, comme les jeux de matières */
  var FR = window.FRISE || [];
  var EMO = { 'avant-la-france': '🏺', 'moyen-age': '🏰', dynasties: '👑', renaissance: '🎨', explorations: '⛵', 'temps-modernes': '⚜️', '1789': '🗽', 'revolution-empire': '🥁', xixe: '🚂', guerres: '🕊️', 'depuis-1945': '🇪🇺' };
  W.du = function (n) { return n === '6E' ? 'de 6e' : 'du ' + n; };
  var M = {
    id: 'album-frise', site: 'histoire', deNom: 'd\'histoire', sansDefi: true, teinte: ['#c0703a', '#8e5cf7'],
    ateliers: FR.filter(function (c) { return !c.bonus && /^(CP|CE1|CE2|CM1|CM2|6E)$/.test(c.classe); }).map(function (c) {
      return { id: c.id, niv: c.classe, titre: c.titre, emoji: EMO[c.id] || '📜', url: '#' + c.id, s: 8 };
    })
  };
  var NIV = 'CM1';
  function atelier(id) { return M.ateliers.filter(function (a) { return a.id === id; })[0]; }
  function data() { var d = W.data(M.id); d.best = d.best || {}; return d; }
  function total() { var b = data().best, n = 0; for (var k in b) if (atelier(k)) n += Math.min(3, +b[k] || 0); return n; }

  /* ouvrir un jeu de l'album : sur cette page, on le lance ; sinon on va sur sa page */
  var ici = null;
  function lancer(id) {
    var a = atelier(id); if (!a) return;
    if (ici && ici(id) !== false) return;
    location.href = a.url;
  }

  /* la ligne de l'accueil, sous le titre : 📒 Mon album · 🐾 n/N · ⚡ · 🔥 */
  function ligne(avant, lancerIci, niv) {
    if (lancerIci) ici = lancerIci;
    if (niv && M.ateliers.some(function (a) { return a.niv === niv; })) NIV = niv;
    var z = document.getElementById('fid-zone');
    if (!z) { z = document.createElement('div'); z.id = 'fid-zone'; if (avant.classList.contains('top')) avant.appendChild(z); /* dans la ligne ★ 👤 🔊 : la carte reste haute sur téléphone */ else avant.parentNode.insertBefore(z, avant); }
    z.innerHTML = F.ligne(M, NIV, data());
    F.brancher(z, M, NIV, data(), lancer);
  }

  /* temps actif d'une partie (page visible seulement) */
  var t0 = 0, cumul = 0;
  function vis() { if (document.hidden) { if (t0) cumul += Date.now() - t0; t0 = 0; } else if (!t0) t0 = Date.now(); }
  document.addEventListener('visibilitychange', vis);
  function depart() { cumul = 0; t0 = document.hidden ? 0 : Date.now(); }
  function duree() { return cumul + (t0 ? Date.now() - t0 : 0); }

  /* fin d'une partie d'un jeu de l'album : renvoie le HTML (autocollant, éclair, série, prénom) à mettre sous le score */
  function fin(id, etoiles, max, n) {
    var a = atelier(id); if (!a || !max) return '';
    var r = etoiles / max, e = r >= 0.9 ? 3 : r >= 0.7 ? 2 : r > 0 ? 1 : 0, d = data(), avant = +d.best[id] || 0;
    if (e > avant) { d.best[id] = e; W.save(M.id, d); }
    return F.fin({ M: M, niv: a.niv, mode: 'atelier', a: a, sc: etoiles === max ? n : Math.max(0, n - 1), n: n, e: e, avant: avant, rec: 0, duree: duree(), seuil: n * a.s * 1000 });
  }
  function brancherFin(racine, ok) { F.brancherFin(racine, ok, lancer); }
  /* étoiles gagnées avant l'album (12/12/2026) : elles comptent tout de suite */
  function reprendre(id, etoiles, max) {
    if (!atelier(id) || !max) return; var r = etoiles / max, e = r >= 0.9 ? 3 : r >= 0.7 ? 2 : r > 0 ? 1 : 0, d = data();
    if (e > (+d.best[id] || 0)) { d.best[id] = e; W.save(M.id, d); }
  }

  window.WGA = { M: M, ligne: ligne, fin: fin, brancherFin: brancherFin, depart: depart, total: total, lancer: lancer, reprendre: reprendre };
})();
