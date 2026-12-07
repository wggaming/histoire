/* Repères de la frise d'histoire (CM1-CM2), d'après le programme d'histoire du cycle 3 (BO spécial n° 11 du 26/11/2015) et le projet du CSP de juin 2025 (CM1 : royaume de France, Église au Moyen Âge, monarchie XVIe-XVIIe, explorations, 1789).
   Dates historiques vérifiées : le projet 2025 écrit « 1515 » pour l'arrivée de Léonard de Vinci (1516), « 1689 » pour Versailles (1682) et attribue 1488 à Vasco de Gama (c'est Bartolomeu Dias).
   an : position sur la frise (nombre décimal pour les dates précises d'une même année) ; date : texte affiché ; txt : l'événement. */
var FRISE = [
  /* Saison (décembre) : repères repris de la page histoire-de-noel.html (vérifiés le 04/12). bonus : hors contrôle noté. */
  { id: 'noel', titre: '🎄 Noël dans l\'histoire', classe: 'Décembre', bonus: true, items: [
    { an: 336, date: 'vers 336', txt: 'À Rome, plus ancienne trace connue d\'un Noël fêté le 25 décembre' },
    { an: 497, date: 'vers 496 – 499', txt: 'Clovis, roi des Francs, est baptisé à Reims un jour de Noël' },
    { an: 800.98, date: '25 décembre 800', txt: 'Charlemagne est sacré empereur à Rome, le jour de Noël' },
    { an: 1066.98, date: '25 décembre 1066', txt: 'Guillaume le Conquérant est couronné roi d\'Angleterre' },
    { an: 1223, date: '1223', txt: 'François d\'Assise organise une crèche vivante en Italie' },
    { an: 1521, date: '1521', txt: 'À Sélestat, en Alsace, plus ancienne mention écrite du sapin de Noël' },
    { an: 1823, date: '1823', txt: 'Un poème américain imagine le traîneau et les rennes du Père Noël' },
    { an: 1914.95, date: 'décembre 1914', txt: 'Trêve de Noël : sur une partie du front, des soldats ennemis cessent de se battre' }
  ] },
  { id: 'avant-la-france', titre: 'Avant la France', classe: 'CM1', items: [
    { an: -16000, date: 'il y a 18 000 ans', txt: 'Des hommes préhistoriques peignent la grotte de Lascaux' },
    { an: -4500, date: 'vers 4500 av. J.-C.', txt: 'Les premiers menhirs sont dressés à Carnac' },
    { an: -600, date: 'vers 600 av. J.-C.', txt: 'Des Grecs fondent Marseille (Massalia)' },
    { an: -52, date: '52 av. J.-C.', txt: 'Alésia : Vercingétorix se rend à Jules César' },
    { an: 50, date: 'Ier siècle', txt: 'Les Romains construisent le pont du Gard' },
    { an: 476, date: '476', txt: 'Fin de l\'Empire romain d\'Occident' }
  ] },
  { id: 'moyen-age', titre: 'Le Moyen Âge', classe: 'CM1', libre: true, items: [
    { an: 481, date: 'vers 481', txt: 'Clovis devient roi des Francs' },
    { an: 800, date: '800', txt: 'Charlemagne est sacré empereur' },
    { an: 987, date: '987', txt: 'Hugues Capet devient roi de France' },
    { an: 1050, date: 'XIe – XIIe siècles', txt: 'La France se couvre d\'églises romanes' },
    { an: 1163, date: '1163', txt: 'Début de la construction de Notre-Dame de Paris' },
    { an: 1226, date: '1226 – 1270', txt: 'Le règne de Louis IX (Saint Louis)' },
    { an: 1337, date: '1337 – 1453', txt: 'La guerre de Cent Ans' },
    { an: 1429, date: '1429', txt: 'Jeanne d\'Arc délivre Orléans' },
    { an: 1066, date: '1066', txt: 'Guillaume le Conquérant, duc de Normandie, conquiert l\'Angleterre' },
    { an: 1214, date: '1214', txt: 'Philippe Auguste remporte la bataille de Bouvines' }
  ] },
  { id: 'dynasties', titre: 'Les dynasties de rois', classe: 'CM1', items: [
    { an: 481, date: '481 – 751', txt: 'Les Mérovingiens (Clovis)' },
    { an: 751, date: '751 – 987', txt: 'Les Carolingiens (Charlemagne)' },
    { an: 987, date: '987 – 1328', txt: 'Les Capétiens (Hugues Capet, Saint Louis)' },
    { an: 1328, date: '1328 – 1589', txt: 'Les Valois (François Ier)' },
    { an: 1589, date: '1589 – 1792', txt: 'Les Bourbons (Henri IV, Louis XIV)' }
  ] },
  { id: 'renaissance', titre: 'La Renaissance', classe: 'CM1', items: [
    { an: 1450, date: 'vers 1450', txt: 'Gutenberg invente l\'imprimerie' },
    { an: 1515, date: '1515', txt: 'François Ier devient roi : victoire de Marignan' },
    { an: 1516, date: '1516', txt: 'Léonard de Vinci vient en France, invité par François Ier' },
    { an: 1519, date: '1519', txt: 'Mort de Léonard de Vinci ; début de la construction de Chambord' },
    { an: 1539, date: '1539', txt: 'Ordonnance de Villers-Cotterêts : les actes officiels s\'écrivent en français' },
    { an: 1547, date: '1547', txt: 'Mort de François Ier' }
  ] },
  { id: 'explorations', titre: 'Les grandes explorations', classe: 'CM1', items: [
    { an: 1488, date: '1488', txt: 'Bartolomeu Dias passe le cap de Bonne-Espérance' },
    { an: 1492, date: '1492', txt: 'Christophe Colomb arrive en Amérique' },
    { an: 1498, date: '1498', txt: 'Vasco de Gama atteint l\'Inde par la mer' },
    { an: 1519, date: '1519 – 1522', txt: 'L\'expédition de Magellan fait le tour du monde' },
    { an: 1534, date: '1534', txt: 'Jacques Cartier explore le Canada' },
    { an: 1608, date: '1608', txt: 'Samuel de Champlain fonde Québec' }
  ] },
  { id: 'temps-modernes', titre: 'Henri IV et Louis XIV', classe: 'CM1', items: [
    { an: 1562, date: '1562 – 1598', txt: 'Les guerres de Religion entre catholiques et protestants' },
    { an: 1572, date: '24 août 1572', txt: 'Le massacre de la Saint-Barthélemy' },
    { an: 1598, date: '1598', txt: 'Henri IV signe l\'édit de Nantes' },
    { an: 1610, date: '1610', txt: 'Henri IV est assassiné par Ravaillac' },
    { an: 1643, date: '1643 – 1715', txt: 'Le règne de Louis XIV, le Roi-Soleil' },
    { an: 1682, date: '1682', txt: 'Louis XIV s\'installe au château de Versailles' },
    { an: 1685, date: '1685', txt: 'Louis XIV révoque l\'édit de Nantes' },
    { an: 1635, date: '1635', txt: 'Richelieu fonde l\'Académie française' }
  ] },
  { id: '1789', titre: 'L\'année 1789', classe: 'CM1', items: [
    { an: 1789.34, date: '5 mai 1789', txt: 'Ouverture des États généraux' },
    { an: 1789.47, date: '20 juin 1789', txt: 'Le serment du Jeu de paume' },
    { an: 1789.53, date: '14 juillet 1789', txt: 'La prise de la Bastille' },
    { an: 1789.59, date: '4 août 1789', txt: 'L\'abolition des privilèges' },
    { an: 1789.65, date: '26 août 1789', txt: 'La Déclaration des droits de l\'homme et du citoyen' },
    { an: 1789.8, date: '5 et 6 octobre 1789', txt: 'Le roi et sa famille sont ramenés de Versailles à Paris' }
  ] },
  { id: 'revolution-empire', titre: 'La Révolution et l\'Empire', classe: 'CM1', items: [
    { an: 1791, date: '1791', txt: 'Louis XVI tente de fuir : il est arrêté à Varennes' },
    { an: 1792, date: '1792', txt: 'Naissance de la République' },
    { an: 1793, date: '1793', txt: 'Exécution du roi Louis XVI' },
    { an: 1799, date: '1799', txt: 'Coup d\'État : Napoléon Bonaparte prend le pouvoir' },
    { an: 1802, date: '1802', txt: 'Bonaparte rétablit l\'esclavage' },
    { an: 1804.22, date: '21 mars 1804', txt: 'Le Code civil' },
    { an: 1804.92, date: '2 décembre 1804', txt: 'Napoléon Ier est sacré empereur' },
    { an: 1815, date: '1815', txt: 'Défaite de Waterloo : fin de l\'Empire' },
    { an: 1800, date: '1800', txt: 'Bonaparte crée la Banque de France' }
  ] },
  { id: 'xixe', titre: 'Le XIXe siècle', classe: 'CM2', items: [
    { an: 1769, date: '1769', txt: 'James Watt améliore la machine à vapeur' },
    { an: 1825, date: '1825', txt: 'Première ligne de train à vapeur (Stephenson)' },
    { an: 1848, date: '1848', txt: 'Suffrage universel masculin et abolition de l\'esclavage' },
    { an: 1881, date: '1881 – 1882', txt: 'Lois Jules Ferry : école gratuite, laïque et obligatoire' },
    { an: 1885, date: '1885', txt: 'Pasteur réussit le vaccin contre la rage' },
    { an: 1905, date: '1905', txt: 'Loi de séparation des Églises et de l\'État' },
    { an: 1889, date: '1889', txt: 'La tour Eiffel est construite pour l\'Exposition universelle' },
    { an: 1895, date: '1895', txt: 'Les frères Lumière présentent le cinématographe' },
    { an: 1903, date: '1903', txt: 'Le premier Tour de France cycliste' }
  ] },
  { id: 'guerres', titre: 'Les deux guerres mondiales', classe: 'CM2', items: [
    { an: 1914, date: '1914 – 1918', txt: 'La Première Guerre mondiale' },
    { an: 1918.86, date: '11 novembre 1918', txt: 'L\'armistice' },
    { an: 1939, date: '1939 – 1945', txt: 'La Seconde Guerre mondiale' },
    { an: 1940.46, date: '18 juin 1940', txt: 'L\'appel du général de Gaulle' },
    { an: 1942.54, date: '1942', txt: 'La rafle du Vél d\'Hiv' },
    { an: 1944.43, date: '6 juin 1944', txt: 'Le débarquement en Normandie' },
    { an: 1945.35, date: '8 mai 1945', txt: 'Capitulation de l\'Allemagne nazie' },
    { an: 1916, date: '1916', txt: 'La bataille de Verdun' }
  ] },
  { id: 'depuis-1945', titre: 'Depuis 1944', classe: 'CM2', items: [
    { an: 1944.3, date: '1944', txt: 'Les femmes obtiennent le droit de vote' },
    { an: 1945.8, date: '1945', txt: 'Création de la Sécurité sociale' },
    { an: 1957, date: '1957', txt: 'Traité de Rome : naissance de la CEE' },
    { an: 1958, date: '1958', txt: 'Début de la Ve République' },
    { an: 1992, date: '1992', txt: 'Traité de Maastricht : l\'Union européenne' },
    { an: 2002, date: '2002', txt: 'L\'euro arrive dans les porte-monnaie' },
    { an: 1969, date: '1969', txt: 'Premiers pas d\'un homme sur la Lune' },
    { an: 1981, date: '1981', txt: 'Abolition de la peine de mort en France' },
    { an: 1989, date: '1989', txt: 'Chute du mur de Berlin' }
  ] }
];

/* Repères ajoutés le 06/12 (soir), en FIN de chaque période : les clés (période|rang) des erreurs déjà enregistrées ne bougent pas. */
(function () {
  var plus = {
    'avant-la-france': [
      { an: -450000, date: 'il y a 450 000 ans', txt: 'L\'homme de Tautavel vit dans les Pyrénées' },
      { an: -6000, date: 'vers 6000 av. J.-C.', txt: 'Les premiers agriculteurs et éleveurs s\'installent (le Néolithique)' },
      { an: -58, date: '58 av. J.-C.', txt: 'Jules César commence la conquête de la Gaule' }
    ],
    'renaissance': [
      { an: 1494, date: '1494', txt: 'Charles VIII lance les guerres d\'Italie' },
      { an: 1503, date: 'vers 1503', txt: 'Léonard de Vinci commence à peindre la Joconde' }
    ],
    'explorations': [
      { an: 1521, date: '1521', txt: 'Hernán Cortés s\'empare de Tenochtitlan, la capitale des Aztèques' },
      { an: 1532, date: '1532', txt: 'Francisco Pizarro capture Atahualpa, l\'empereur des Incas' }
    ],
    '1789': [
      { an: 1789.2, date: 'mars – avril 1789', txt: 'Les Français écrivent les cahiers de doléances' },
      { an: 1789.56, date: 'juillet – août 1789', txt: 'La Grande Peur dans les campagnes' }
    ]
  };
  FRISE.forEach(function (c) { (plus[c.id] || []).forEach(function (it) { c.items.push(it); }); });
})();

/* Texte lu par la voix (relecture du 07/12/2026) : la synthèse vocale lit mal « av. J.-C. », les chiffres romains
   (« François Ier », « XIe siècle », « Ve République »), les intervalles « 1226 – 1270 » et « 18 000 ».
   On garde le texte affiché tel quel et on ne change que ce qui est prononcé. Testé par test/voix.test.js. */
var FRISE_ORDINAUX = { I: 'premier', II: 'deuxième', III: 'troisième', IV: 'quatrième', V: 'cinquième', VI: 'sixième', VII: 'septième', VIII: 'huitième', IX: 'neuvième', X: 'dixième',
  XI: 'onzième', XII: 'douzième', XIII: 'treizième', XIV: 'quatorzième', XV: 'quinzième', XVI: 'seizième', XVII: 'dix-septième', XVIII: 'dix-huitième', XIX: 'dix-neuvième', XX: 'vingtième', XXI: 'vingt et unième' };
var FRISE_CARDINAUX = { II: 'deux', III: 'trois', IV: 'quatre', V: 'cinq', VI: 'six', VII: 'sept', VIII: 'huit', IX: 'neuf', X: 'dix', XI: 'onze', XII: 'douze',
  XIII: 'treize', XIV: 'quatorze', XV: 'quinze', XVI: 'seize', XVII: 'dix-sept', XVIII: 'dix-huit' };
function friseVoix(t) {
  return String(t)
    .replace(/(\d) (\d{3})\b/g, '$1$2')                                    // 18 000 → 18000 (lu « dix-huit mille »)
    .replace(/\bav\. J\.-C\./g, 'avant Jésus-Christ')
    .replace(/\b(Louis|Henri|François|Charles|Napoléon|Philippe)\s+(I)er\b/g, '$1 premier')
    .replace(/\b(Louis|Henri|François|Charles|Napoléon|Philippe)\s+([IVX]+)\b/g, function (m, nom, r) { return FRISE_CARDINAUX[r] ? nom + ' ' + FRISE_CARDINAUX[r] : m; })
    .replace(/\b([IVX]+)(?:er|e)\s+–\s+([IVX]+)e\s+siècles?\b/g, function (m, a, b) { return FRISE_ORDINAUX[a] && FRISE_ORDINAUX[b] ? 'du ' + FRISE_ORDINAUX[a] + ' au ' + FRISE_ORDINAUX[b] + ' siècle' : m; })
    .replace(/\b([IVX]+)(?:er|e)\b/g, function (m, r) { return FRISE_ORDINAUX[r] || m; })
    .replace(/\bvers (\d+) – (\d+)\b/g, 'entre $1 et $2')
    .replace(/\b(janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre) – /g, 'de $1 à ') // mars – avril 1789
    .replace(/\b(\d+) – (\d+)\b/g, 'de $1 à $2')                            // 1226 – 1270
    .replace(/\bCEE\b/g, 'Communauté économique européenne')
    .replace(/\bVél d'Hiv\b/g, 'Vel d\'Hiv');
}
if (typeof module !== 'undefined') module.exports = { FRISE: FRISE, friseVoix: friseVoix };
