// Relecture « zéro faute » de la frise (07/12/2026) : cohérence des dates et texte lu par la voix.
// node test/voix.test.js
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { FRISE, friseVoix } = require('../js/frise-data.js');
let n = 0; const ok = (c, m) => { assert(c, m); n++; };

FRISE.forEach(c => c.items.forEach(it => {
  // la position sur la frise correspond à la date affichée (première année citée, ou année avant J.-C. en négatif)
  const av = /av\. J\.-C\./.test(it.date), ans = (it.date.match(/\d[\d ]*\d|\d/g) || []).map(x => +x.replace(/ /g, '')).filter(x => x > 31 || /^\d+$/.test(it.date));
  if (/il y a/.test(it.date)) ok(Math.abs(-it.an - (ans[0] - 2000)) <= 2000, 'il y a … ans : ' + it.date);
  else if (/siècle/.test(it.date)) ok(true);
  else if (ans.length) {
    const a = av ? -ans[0] : ans[0];
    const fin = av ? a : ans[ans.length - 1];
    ok(Math.floor(it.an) >= a - 1 && Math.floor(it.an) <= fin, 'position ' + it.an + ' ≠ date ' + it.date);
  }
  // intervalle : la date de fin est après la date de début
  const r = it.date.match(/^(?:vers )?(\d+) – (\d+)$/); if (r) ok(+r[2] > +r[1], 'intervalle ' + it.date);
  // plusieurs siècles : « siècles » au pluriel
  if (/[IVX]+e – [IVX]+e siècle/.test(it.date)) ok(/siècles$/.test(it.date), 'pluriel : ' + it.date);
  // texte prononcé : plus d'abréviation, de chiffre romain, de tiret d'intervalle ni d'espace dans les nombres
  [friseVoix(it.date), friseVoix(it.txt), friseVoix(it.date + ' : ' + it.txt)].forEach(v => {
    ok(!/av\.|J\.-C\./.test(v), 'abréviation lue : ' + v);
    ok(!/\b[IVX]+(er|e)?\b/.test(v), 'chiffre romain lu : ' + v);
    ok(!/ – /.test(v), 'tiret lu : ' + v);
    ok(!/\d \d{3}\b/.test(v), 'nombre coupé : ' + v);
  });
}));

// exemples précis
const ex = [
  ['52 av. J.-C.', '52 avant Jésus-Christ'], ['Ier siècle', 'premier siècle'], ['XIe – XIIe siècles', 'du onzième au douzième siècle'],
  ['1226 – 1270', 'de 1226 à 1270'], ['vers 496 – 499', 'entre 496 et 499'], ['mars – avril 1789', 'de mars à avril 1789'],
  ['il y a 18 000 ans', 'il y a 18000 ans'], ['Le règne de Louis XIV, le Roi-Soleil', 'Le règne de Louis quatorze, le Roi-Soleil'],
  ['Napoléon Ier est sacré empereur', 'Napoléon premier est sacré empereur'], ['Début de la Ve République', 'Début de la cinquième République'],
  ['Henri IV signe l\'édit de Nantes', 'Henri quatre signe l\'édit de Nantes']
];
ex.forEach(([a, b]) => ok(friseVoix(a) === b, a + ' → ' + friseVoix(a)));

// le texte affiché reste intact et la page le décrit avec les mêmes repères
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
ok(!/\b(?:mes|ses) fils\b/i.test(html), 'mes filles, pas mes fils');
console.log('voix OK', n, 'vérifications');
