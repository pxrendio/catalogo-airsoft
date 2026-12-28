// Guías en francés. Mismos campos que `en` en datos/guias.js y datos/guias-mas.js.
window.IDIOMAS.fr.guias = {
 "airsoft-legal-espana-tarjeta-de-armas": {
  "corto": "Ce que dit la loi espagnole, carte A ou B, et à partir de quel âge",
  "titulo": "L'airsoft est-il légal en Espagne ? Carte et joules",
  "h1": "L'airsoft est-il légal en Espagne ? Carte d'armes, âge et joules",
  "desc": "L'airsoft est légal en Espagne. La limite de 3,5 joules, quand il faut la carte d'armes espagnole, carte A ou B, l'âge minimum et où la demander, avec sources.",
  "lead": "Oui, l'airsoft est légal en Espagne. La réplique ne peut pas dépasser 3,5 joules et, pour la transporter et l'utiliser hors de chez toi, il te faut une carte d'armes de ta mairie. Les répliques à ressort relèvent de la carte B, les automatiques de la carte A.",
  "s": [
   [
    "Ce guide ne parle que de l'Espagne",
    "<p>Tout ce qui suit est la loi espagnole et ne vaut pas dans les autres pays. Pour le tien, ouvre les <a href=\"@normas/\">lois sur l'airsoft par pays</a>.</p>"
   ],
   [
    "Les limites fixées par la loi",
    "<p>L'Orden INT/2860/2012 espagnole définit ce qu'est une réplique d'airsoft. Elle doit remplir les trois conditions :</p><ul><li><b>Énergie :</b> 3,5 joules maximum à la bouche du canon.</li><li><b>Poids de la bille :</b> 0,45 gramme maximum.</li><li><b>Diamètre de la bille :</b> 8 millimètres maximum.</li></ul><p>C'est la limite légale. Chaque terrain fixe la sienne, presque toujours plus basse, et c'est elle qui compte le jour de la partie. Tu peux convertir tes FPS en joules avec la <a href=\"@guias/calculadora-fps-julios-airsoft/\">calculatrice</a>.</p>"
   ],
   [
    "Carte A ou carte B",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">Carte A</th><th scope=\"col\">Carte B</th></tr></thead><tbody><tr><th scope=\"row\">Catégorie</th><td>4.ª, 1</td><td>4.ª, 2</td></tr><tr><th scope=\"row\">Répliques</th><td>Automatiques, et celles à gaz semi-automatiques ou à répétition</td><td>À ressort, et celles à gaz à un coup</td></tr><tr><th scope=\"row\">Combien</th><td>Jusqu'à 6</td><td>Sans limite</td></tr><tr><th scope=\"row\">Validité</th><td>5 ans</td><td>Permanente</td></tr></tbody></table></div><p>La mairie peut réduire le nombre de répliques et la durée de validité. Regarde la catégorie inscrite sur les papiers de ta réplique : c'est elle qui compte.</p>"
   ],
   [
    "Où la demander et quels papiers fournir",
    "<p>Elle se demande à la mairie de la commune où tu habites, et c'est le maire qui l'accorde. Les papiers changent d'un endroit à l'autre, alors regarde d'abord le site de ta mairie. Deux exemples :</p><ul><li><b>Saragosse</b> ne donne pas plus de trois cartes par personne.</li><li><b>Almería</b>, d'après le guide administratif Papelea, demande une pièce d'identité, un extrait de casier judiciaire, un certificat médical et psychologique, la facture de la réplique et un document d'un armurier avec marque, modèle, numéro et catégorie.</li></ul><p>Garde toujours la facture et les papiers fournis avec la réplique.</p>"
   ],
   [
    "Si tu joues dans une autre commune",
    "<p>Le règlement espagnol sur les armes dit que la carte n'est valable que dans la commune qui la délivre, et Saragosse le confirme sur son site. Si tu joues ailleurs, demande au terrain ou à sa mairie ce qu'il te faut. Transporte la réplique déchargée, dans sa housse et avec la carte.</p>"
   ]
  ],
  "faq": [
   [
    "Faut-il une carte pour garder une réplique chez soi en Espagne ?",
    "Le règlement exige la carte pour transporter et utiliser la réplique hors du domicile. La mairie de Saragosse explique que l'achat seul ne la rend pas obligatoire, mais que la transporter et l'utiliser dans une activité autorisée, si."
   ],
   [
    "À quel âge peut-on avoir la carte d'airsoft espagnole ?",
    "Pour la carte A, il faut avoir au moins 14 ans. Si tu es mineur, la mairie peut demander l'autorisation de tes parents ou tuteurs."
   ],
   [
    "Combien de joules peut avoir une réplique d'airsoft en Espagne ?",
    "3,5 joules maximum à la bouche du canon, avec des billes de 0,45 gramme au plus. Les terrains fixent en général des limites plus basses."
   ]
  ],
  "nota": "C'est un résumé pour t'orienter, pas un conseil juridique. En cas de doute, c'est le BOE (le journal officiel espagnol) et ta mairie qui font foi."
 },
 "calculadora-fps-julios-airsoft": {
  "corto": "Convertis les FPS en joules avec n'importe quel poids de bille",
  "titulo": "Calculatrice FPS en joules pour l'airsoft (avec tableau)",
  "h1": "Calculatrice de FPS en joules pour l'airsoft",
  "desc": "Convertis les FPS de ta réplique en joules selon le poids de la bille et vois l'équivalent avec d'autres billes. Avec tableau et limite légale espagnole.",
  "lead": "Entre les FPS du chrony et le poids de la bille utilisée pour la mesure. Pour référence, 350 FPS avec une bille de 0,20 g font 1,14 joule.",
  "s": [
   [
    "Calcule tes joules",
    "<form class=\"calc-fps\" id=\"calc-fps\"><label>FPS <input name=\"fps\" type=\"number\" inputmode=\"decimal\" min=\"50\" max=\"900\" value=\"350\"></label><label>Poids de la bille <select name=\"g\"><option value=\"0.12\">0,12 g</option><option value=\"0.2\" selected>0,20 g</option><option value=\"0.23\">0,23 g</option><option value=\"0.25\">0,25 g</option><option value=\"0.28\">0,28 g</option><option value=\"0.3\">0,30 g</option><option value=\"0.32\">0,32 g</option><option value=\"0.36\">0,36 g</option><option value=\"0.4\">0,40 g</option><option value=\"0.43\">0,43 g</option><option value=\"0.45\">0,45 g</option></select></label><output aria-live=\"polite\"><b>1,14 J</b></output></form>"
   ],
   [
    "Tableau des FPS en joules",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">FPS</th><th scope=\"col\">0,20 g</th><th scope=\"col\">0,25 g</th><th scope=\"col\">0,28 g</th><th scope=\"col\">0,30 g</th><th scope=\"col\">0,36 g</th><th scope=\"col\">0,43 g</th></tr></thead><tbody><tr><th scope=\"row\">250</th><td>0,58 J</td><td>0,73 J</td><td>0,81 J</td><td>0,87 J</td><td>1,05 J</td><td>1,25 J</td></tr><tr><th scope=\"row\">280</th><td>0,73 J</td><td>0,91 J</td><td>1,02 J</td><td>1,09 J</td><td>1,31 J</td><td>1,57 J</td></tr><tr><th scope=\"row\">300</th><td>0,84 J</td><td>1,05 J</td><td>1,17 J</td><td>1,25 J</td><td>1,51 J</td><td>1,80 J</td></tr><tr><th scope=\"row\">330</th><td>1,01 J</td><td>1,26 J</td><td>1,42 J</td><td>1,52 J</td><td>1,82 J</td><td>2,18 J</td></tr><tr><th scope=\"row\">350</th><td>1,14 J</td><td>1,42 J</td><td>1,59 J</td><td>1,71 J</td><td>2,05 J</td><td>2,45 J</td></tr><tr><th scope=\"row\">370</th><td>1,27 J</td><td>1,59 J</td><td>1,78 J</td><td>1,91 J</td><td>2,29 J</td><td>2,73 J</td></tr><tr><th scope=\"row\">400</th><td>1,49 J</td><td>1,86 J</td><td>2,08 J</td><td>2,23 J</td><td>2,68 J</td><td>3,20 J</td></tr><tr><th scope=\"row\">450</th><td>1,88 J</td><td>2,35 J</td><td>2,63 J</td><td>2,82 J</td><td>3,39 J</td><td>4,04 J</td></tr><tr><th scope=\"row\">500</th><td>2,32 J</td><td>2,90 J</td><td>3,25 J</td><td>3,48 J</td><td>4,18 J</td><td>4,99 J</td></tr><tr><th scope=\"row\">550</th><td>2,81 J</td><td>3,51 J</td><td>3,93 J</td><td>4,22 J</td><td>5,06 J</td><td>6,04 J</td></tr></tbody></table></div><p>Cherche la ligne avec les FPS donnés par le chrony et la colonne de la bille que tu as utilisée.</p>"
   ],
   [
    "Combien de FPS pour la même énergie avec une autre bille",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Joules</th><th scope=\"col\">0,20 g</th><th scope=\"col\">0,25 g</th><th scope=\"col\">0,28 g</th><th scope=\"col\">0,30 g</th><th scope=\"col\">0,36 g</th><th scope=\"col\">0,43 g</th></tr></thead><tbody><tr><th scope=\"row\">1,00 J</th><td>328</td><td>293</td><td>277</td><td>268</td><td>245</td><td>224</td></tr><tr><th scope=\"row\">1,14 J</th><td>350</td><td>313</td><td>296</td><td>286</td><td>261</td><td>239</td></tr><tr><th scope=\"row\">1,50 J</th><td>402</td><td>359</td><td>340</td><td>328</td><td>299</td><td>274</td></tr><tr><th scope=\"row\">2,00 J</th><td>464</td><td>415</td><td>392</td><td>379</td><td>346</td><td>316</td></tr><tr><th scope=\"row\">2,50 J</th><td>519</td><td>464</td><td>438</td><td>424</td><td>387</td><td>354</td></tr><tr><th scope=\"row\">3,50 J</th><td>614</td><td>549</td><td>519</td><td>501</td><td>457</td><td>419</td></tr></tbody></table></div><p>La ligne de 3,5 J est le maximum légal en Espagne. Les autres pays fixent d'autres chiffres : cherche le tien dans les <a href=\"@normas/\">lois sur l'airsoft par pays</a>. Les terrains autorisent en général moins.</p>"
   ],
   [
    "Comment ça se calcule",
    "<p>Joules = ½ × poids de la bille en kilos × vitesse en mètres par seconde au carré. Pour passer des FPS aux mètres par seconde, multiplie par 0,3048.</p><p>Avec des billes plus lourdes, certaines répliques donnent plus de joules qu'avec de la 0,20 g, parce qu'elles exploitent mieux l'air. On appelle ça le « joule creep ». Mesure toujours avec la bille avec laquelle tu vas jouer.</p>"
   ]
  ],
  "faq": [
   [
    "Combien de joules font 350 FPS ?",
    "Avec une bille de 0,20 g, 350 FPS font 1,14 joule. Avec une bille de 0,25 g, les mêmes 350 FPS font 1,42 joule."
   ],
   [
    "Combien de FPS fait 1 joule ?",
    "Avec une bille de 0,20 g, 1 joule fait environ 328 FPS. Avec 0,25 g, c'est 293, et avec 0,28 g, 277."
   ],
   [
    "Quelle est la limite légale en joules pour l'airsoft ?",
    "Ça dépend du pays. En Espagne, c'est 3,5 joules, soit environ 614 FPS avec une bille de 0,20 g. La limite de ton terrain sera presque sûrement plus basse."
   ]
  ]
 },
 "que-peso-de-bolas-airsoft-usar": {
  "corto": "0,20, 0,25, 0,28 ou plus lourd, selon ta puissance",
  "titulo": "Quel poids de billes airsoft : 0,20, 0,25 ou 0,28",
  "h1": "Quel poids de billes d'airsoft utiliser ?",
  "desc": "Tableau pour choisir des billes d'airsoft de 0,20, 0,25, 0,28 g ou plus selon les FPS et joules de ta réplique, et ce qui change quand tu montes en poids.",
  "lead": "Pour la plupart des répliques électriques et des pistolets, commence avec de la 0,25 g. Si ta réplique dépasse 1 joule ou si tu joues dehors, essaie la 0,28 g. Les snipers utilisent 0,40 g et plus.",
  "s": [
   [
    "Tableau des poids selon la puissance",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Bille</th><th scope=\"col\">FPS (avec 0,20 g)</th><th scope=\"col\">Joules</th></tr></thead><tbody><tr><th scope=\"row\">0,25 g</th><td>230–330</td><td>0,5–1,0</td></tr><tr><th scope=\"row\">0,28 g</th><td>330–400</td><td>1,0–1,5</td></tr><tr><th scope=\"row\">0,30 g</th><td>360–400</td><td>1,2–1,5</td></tr><tr><th scope=\"row\">0,36 g</th><td>400–470</td><td>1,5–2,0</td></tr><tr><th scope=\"row\">0,40 g</th><td>430–520</td><td>1,7–2,5</td></tr><tr><th scope=\"row\">0,43 g</th><td>450–520</td><td>1,9–2,5</td></tr><tr><th scope=\"row\">0,46 g*</th><td>490–700</td><td>2,2–4,5</td></tr></tbody></table></div><p>Ce sont les plages données par Novritsch, à titre indicatif. *En Espagne, la bille ne peut pas peser plus de 0,45 g ni la réplique dépasser 3,5 joules, donc cette dernière ligne n'y est pas permise. Vérifie la limite dans <a href=\"@normas/\">ton pays</a>.</p>"
   ],
   [
    "Ce qui change avec une bille plus lourde",
    "<ul><li><b>Plus lourde :</b> elle vole plus stable, le vent la dévie moins et elle groupe mieux de loin. Elle met plus de temps à arriver.</li><li><b>Plus légère :</b> elle part plus vite, marche bien de près et coûte moins cher. De loin, elle dévie plus tôt.</li></ul><p>Si tu changes de poids, il faut <a href=\"@guias/como-regular-el-hop-up/\">régler le hop-up</a> à nouveau. Si ta réplique n'arrive pas à lever la bille, prends plus léger.</p>"
   ],
   [
    "Avant d'acheter",
    "<ul><li>Regarde quelles billes ton terrain autorise : beaucoup limitent le poids ou exigent du biodégradable.</li><li>Achète un petit sachet de deux poids et essaie-les dans ta réplique.</li><li>N'utilise pas de billes ramassées par terre : elles peuvent bloquer ou casser la réplique.</li></ul><p>Voici les <a href=\"@c/bolas-gas-y-consumibles/\">billes et consommables du catalogue</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Des billes de 0,20 ou de 0,25 g ?",
    "0,25 g pour presque tout : elle résiste mieux au vent et groupe mieux. Garde la 0,20 g pour l'intérieur, les répliques faibles et le chrony."
   ],
   [
    "Quelles billes utiliser dans un pistolet à gaz ?",
    "La 0,25 g convient à la plupart. S'il lève la bille facilement, essaie la 0,28 g."
   ],
   [
    "Quelles billes utilise un sniper en airsoft ?",
    "En général 0,40 ou 0,43 g. En Espagne, le maximum légal est de 0,45 g."
   ]
  ]
 },
 "bateria-airsoft-7-4-o-11-1-mosfet": {
  "corto": "Laquelle va à ta réplique et à quoi sert un mosfet",
  "titulo": "Batterie airsoft : 7,4 ou 11,1 V ? Quand mettre un mosfet",
  "h1": "Batterie airsoft : 7,4 ou 11,1 V ? Faut-il un mosfet ?",
  "desc": "Quelle batterie mettre dans ta réplique électrique : LiPo 7,4 V, LiPo 11,1 V ou NiMH. Ce qui use les pièces, le rôle du mosfet et la charge sans risque.",
  "lead": "Si ta réplique est d'origine, mets une LiPo 7,4 V. Une 11,1 V donne plus de cadence et une détente plus rapide, mais use plus vite les pièces : ne l'utilise que si le fabricant l'autorise et que tu as un mosfet.",
  "s": [
   [
    "Comparaison rapide",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">NiMH 9.6 V</th><th scope=\"col\">LiPo 7.4 V</th><th scope=\"col\">LiPo 11.1 V</th></tr></thead><tbody><tr><th scope=\"row\">Réponse</th><td>Normale</td><td>Bonne</td><td>Très rapide</td></tr><tr><th scope=\"row\">Usure</th><td>Faible</td><td>Faible</td><td>Élevée</td></tr><tr><th scope=\"row\">Mosfet</th><td>Pas nécessaire</td><td>Recommandé</td><td>Oui</td></tr><tr><th scope=\"row\">Entretien</th><td>Peu</td><td>Chargeur LiPo</td><td>Chargeur LiPo</td></tr><tr><th scope=\"row\">Pour qui</th><td>Ceux qui veulent du simple</td><td>Presque tout le monde</td><td>Répliques prévues pour</td></tr></tbody></table></div>"
   ],
   [
    "Ce que fait un mosfet",
    "<p>Sans mosfet, tout le courant du moteur passe par les contacts de la détente. À haute tension, ils font des étincelles, brûlent, et un jour la réplique ne tire plus. Avec un mosfet, seul un petit signal passe par la détente et le courant va directement au moteur.</p><p>Il ne renforce <b>pas</b> la gearbox. Même avec un mosfet, une 11,1 V reste dure pour le pignon, les engrenages et le piston.</p>"
   ],
   [
    "À vérifier avant d'acheter",
    "<ol><li><b>Qu'elle rentre.</b> Mesure l'espace : c'est l'erreur la plus courante.</li><li><b>Le connecteur.</b> Tamiya ou Deans (T). Il doit être le même que celui de ta réplique.</li><li><b>La tension</b> admise par le fabricant. « LiPo ready » ne veut pas dire qu'elle supporte 11,1 V.</li><li><b>Les mAh</b> indiquent combien de temps elle dure. Ils ne disent rien de la puissance.</li></ol><p>Regarde les <a href=\"@c/baterias-y-cargadores-de-bateria/\">batteries du catalogue</a> et les <a href=\"@c/piezas-internas/\">pièces internes</a>.</p>"
   ],
   [
    "La charger sans risque",
    "<ul><li>Utilise toujours un chargeur LiPo avec équilibreur et branche la petite prise.</li><li>Ne la laisse pas charger sans surveillance.</li><li>Si elle est gonflée ou enfoncée, ne l'utilise pas.</li><li>Débranche-la de la réplique quand tu as fini.</li><li>Si tu ne joues pas pendant des semaines, range-la à moitié chargée, avec le mode « storage » du chargeur.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Puis-je mettre une 11,1 V dans une réplique d'origine ?",
    "Seulement si le fabricant dit qu'elle la supporte. Sinon, prends une 7,4 V : elle marche bien et use beaucoup moins les pièces."
   ],
   [
    "Qu'est-ce qu'un mosfet en airsoft ?",
    "Une carte qui retire le courant fort des contacts de la détente et l'envoie directement au moteur. Elle les protège et améliore la réponse."
   ],
   [
    "LiPo ou NiMH, laquelle est la meilleure ?",
    "Une LiPo 7,4 V répond mieux et prend moins de place. La NiMH pardonne plus de négligences. Pour débuter, les deux conviennent."
   ]
  ]
 },
 "como-regular-el-hop-up": {
  "corto": "Ce que c'est et comment le régler en cinq minutes",
  "titulo": "Hop-up airsoft : ce que c'est et comment le régler",
  "h1": "Hop-up : ce que c'est et comment le régler",
  "desc": "Le hop-up fait tourner la bille pour qu'elle aille plus loin. Comment le régler pas à pas, que faire si la bille monte ou tombe, et quoi changer sinon.",
  "lead": "Le hop-up est un joint qui frotte la bille et la fait tourner vers l'arrière pour qu'elle vole plus droit et plus loin. Il est bien réglé quand la bille vole à plat et ne monte qu'un peu à la fin, juste avant de tomber.",
  "s": [
   [
    "Comment le régler, pas à pas",
    "<ol><li>Mets tes lunettes et trouve un endroit sûr avec au moins 30 ou 40 mètres dégagés.</li><li>Charge la bille avec laquelle tu vas jouer. Si tu changes de poids, il faut recommencer.</li><li>Enlève tout le hop-up. La bille tombera vite.</li><li>Monte petit à petit et tire plusieurs fois en semi après chaque cran.</li><li>Quand la bille commence à trop monter, reviens d'un cran.</li><li>Arrête quand elle vole à plat et ne monte qu'un peu à la fin.</li></ol>"
   ],
   [
    "Ce que tes tirs te disent",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Ce que tu vois</th><th scope=\"col\">Ce qui ne va pas</th><th scope=\"col\">Quoi faire</th></tr></thead><tbody><tr><th scope=\"row\">La bille tombe tout de suite</th><td>Pas assez de hop-up</td><td>Monte d'un cran</td></tr><tr><th scope=\"row\">La bille part vers le ciel</th><td>Trop de hop-up</td><td>Descends d'un cran</td></tr><tr><th scope=\"row\">Certaines montent, d'autres tombent</th><td>Joint sale ou usé, ou mauvaises billes</td><td>Nettoie le canon et essaie d'autres billes</td></tr><tr><th scope=\"row\">Même au maximum, elle ne se lève pas</th><td>Bille trop lourde</td><td>Prends plus léger ou change le joint</td></tr><tr><th scope=\"row\">Elle part toujours du même côté</th><td>Joint tourné ou mal monté</td><td>Démonte et remets-le en place</td></tr></tbody></table></div>"
   ],
   [
    "Où se trouve la molette",
    "<p>Sur la plupart des M4 électriques, derrière la fenêtre d'éjection : tire le levier d'armement et tu la verras. Sur beaucoup de pistolets, il faut reculer ou enlever la culasse. Sur d'autres, comme le <a href=\"@p/novritsch-ssp28/\">SSP28</a>, ça se règle par le dessus avec une clé. Si tu ne la trouves pas, regarde le manuel.</p>"
   ],
   [
    "Si tu es au bout du réglage",
    "<p>Les premières choses à changer sont le joint et le nub, qui ne coûtent pas cher. Avant de commander, vérifie qu'ils vont sur ta réplique : voici les <a href=\"@c/hop-up-y-canones-internos/\">joints et canons du catalogue</a>. Un doute sur la bille ? Regarde <a href=\"@guias/que-peso-de-bolas-airsoft-usar/\">quel poids utiliser</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Qu'est-ce que le hop-up en airsoft ?",
    "Un joint dans la réplique qui frotte le dessus de la bille et la fait tourner vers l'arrière. Cette rotation la garde plus longtemps en l'air."
   ],
   [
    "Tous les combien faut-il régler le hop-up ?",
    "Chaque fois que tu changes de poids de bille. Vérifie-le aussi en début de partie, parce que le froid et la chaleur le font bouger."
   ],
   [
    "Le hop-up donne-t-il plus de puissance ?",
    "Non. Il donne plus de portée utile, parce que la bille met plus de temps à tomber, mais elle ne sort pas plus fort."
   ]
  ]
 },
 "que-replica-de-airsoft-comprar-para-empezar": {
  "corto": "Électrique, gaz, ressort ou HPA, et quoi acheter d'abord",
  "titulo": "Quelle réplique airsoft pour débuter : AEG, gaz ou HPA",
  "h1": "Quelle réplique d'airsoft acheter pour débuter ?",
  "desc": "Les différences entre répliques électriques (AEG), à gaz (GBB), à ressort et HPA, laquelle prendre pour débuter et ce qu'il te faut pour ta première partie.",
  "lead": "Pour débuter, on te conseille une électrique (AEG) : elle marche sur batterie, ne dépend ni du gaz ni de la météo et coûte peu à l'usage. Avant d'acheter quoi que ce soit, loue sur un terrain et essaie une partie.",
  "s": [
   [
    "AEG, GBB, ressort ou HPA",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Type</th><th scope=\"col\">Fonctionnement</th><th scope=\"col\">Points forts</th><th scope=\"col\">Points faibles</th></tr></thead><tbody><tr><th scope=\"row\">AEG</th><td>Batterie et moteur</td><td>Facile, pas chère à l'usage, beaucoup de billes</td><td>Peu de recul</td></tr><tr><th scope=\"row\">GBB</th><td>Gaz, avec recul</td><td>La plus réaliste</td><td>N'aime pas le froid, chargeurs chers</td></tr><tr><th scope=\"row\">Ressort</th><td>S'arme à la main</td><td>Simple et fiable</td><td>Un tir à la fois</td></tr><tr><th scope=\"row\">HPA</th><td>Air d'une bouteille</td><td>Très régulière</td><td>Chère et avec un tuyau</td></tr></tbody></table></div><p>Tu peux les voir par type : <a href=\"@c/fusiles-de-asalto/aeg/\">fusils électriques</a>, <a href=\"@c/fusiles-de-asalto/gbb/\">fusils à gaz</a>, <a href=\"@c/pistolas/\">pistolets</a> et <a href=\"@c/dmr-y-francotirador/\">fusils de sniper</a>.</p>"
   ],
   [
    "Dans quoi dépenser d'abord",
    "<ol><li><b>La protection.</b> Des lunettes ou un masque faits pour l'airsoft, qui encaissent les impacts. Ne fais pas d'économies là-dessus. Regarde les <a href=\"@c/gafas-y-mascaras/\">lunettes et masques</a>.</li><li><b>Des chaussures</b> qui tiennent la cheville.</li><li><b>La réplique.</b></li><li><b>Deux ou trois chargeurs de plus,</b> avant une réplique plus chère.</li><li><b>Une batterie et un bon chargeur.</b> On t'explique <a href=\"@guias/bateria-airsoft-7-4-o-11-1-mosfet/\">quelle batterie choisir</a>.</li></ol>"
   ],
   [
    "Comment choisir le modèle",
    "<ul><li><b>Où joues-tu ?</b> En intérieur, quelque chose de court. En forêt, un fusil normal.</li><li><b>Y a-t-il des pièces ?</b> Celles de M4 et d'AK se trouvent partout. Regarde les <a href=\"@compatibles/m4-aeg/\">pièces compatibles avec une M4</a>.</li><li><b>Qu'est-ce qui tombe en panne ?</b> Lis les problèmes avant de payer dans <a href=\"@merece-la-pena/\">Ça vaut le coup ?</a></li></ul><p>Ne commence pas comme sniper : c'est le rôle qui frustre le plus de monde. Tu veux qu'on te propose trois modèles ? Fais le <a href=\"@tu-replica/\">test de sept questions</a>.</p>"
   ],
   [
    "Les papiers",
    "<p>Chaque pays a ses règles d'âge, de puissance et de permis : regarde le tien dans les <a href=\"@normas/\">lois sur l'airsoft par pays</a>. En Espagne, il faut une carte de ta mairie pour transporter et utiliser la réplique hors de chez toi, et tout est dans <a href=\"@guias/airsoft-legal-espana-tarjeta-de-armas/\">la loi sur l'airsoft en Espagne</a>.</p>"
   ]
  ],
  "faq": [
   [
    "AEG ou GBB pour débuter ?",
    "Une AEG. Elle est plus facile à utiliser, les chargeurs coûtent moins cher et elle marche aussi bien en hiver. La GBB est plus amusante à tirer, mais demande plus d'argent et de soin."
   ],
   [
    "Que faut-il pour jouer ma première partie ?",
    "Des lunettes ou un masque d'airsoft, des vêtements longs et de bonnes chaussures. Beaucoup de terrains te loueront la réplique."
   ],
   [
    "J'achète d'abord le pistolet ou le fusil ?",
    "Le fusil. Tu peux jouer toute la partie avec, et le pistolet est un plus."
   ]
  ],
  "nota": "Les recommandations de ce guide sont notre opinion."
 },
 "gafas-airsoft-antivaho": {
  "corto": "Quel marquage chercher et comment éviter la buée",
  "titulo": "Lunettes airsoft antibuée : lesquelles choisir et quelle norme",
  "h1": "Lunettes d'airsoft sans buée : comment les choisir",
  "desc": "Quelles lunettes d'airsoft s'embuent le moins : double écran, ventilateur ou grille. Ce que veulent dire EN 166 F, B et A, et que faire avec des lunettes de vue.",
  "lead": "Cherche des lunettes fermées à double écran (thermique) avec un marquage EN 166 B. Si elles s'embuent quand même, c'est un ventilateur qui marche le mieux. Aucune n'est infaillible : ta transpiration et le masque que tu portes dessous comptent aussi.",
  "s": [
   [
    "D'abord la protection : ce que veut dire EN 166",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Marque</th><th scope=\"col\">Vitesse du test</th><th scope=\"col\">Énergie</th><th scope=\"col\">Pour l'airsoft</th></tr></thead><tbody><tr><th scope=\"row\">F</th><td>45 m/s</td><td>0,87 J</td><td>Juste : en dessous de beaucoup de répliques</td></tr><tr><th scope=\"row\">B</th><td>120 m/s</td><td>6,2 J</td><td>Celle qu'on recommande</td></tr><tr><th scope=\"row\">A</th><td>190 m/s</td><td>15,5 J</td><td>Largement assez</td></tr></tbody></table></div><p>Le test se fait avec une bille d'acier de 6 mm et 0,86 gramme. La lettre est gravée sur l'écran ou la monture. S'il n'y a que « EN 166 », sans lettre, tu ne sais pas quel impact elle encaisse.</p><p>Autres bons signes : <b>Z87+</b> (avec le signe plus, car le test sans lui est moins exigeant), <b>MIL-PRF-32432</b> et <b>ASTM F2879</b>, conçue pour l'airsoft. Compare avec les joules de ton terrain dans la <a href=\"@guias/calculadora-fps-julios-airsoft/\">calculatrice</a>.</p>"
   ],
   [
    "Quel type s'embue le moins",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Type</th><th scope=\"col\">Buée</th><th scope=\"col\">Inconvénient</th></tr></thead><tbody><tr><th scope=\"row\">Écran simple avec traitement antibuée</th><td>Tient un moment</td><td>Le traitement s'use et se raye si tu frottes mouillé</td></tr><tr><th scope=\"row\">Double écran (thermique)</th><td>Nettement mieux</td><td>Il faut de l'aération ; l'eau entre les écrans est difficile à enlever</td></tr><tr><th scope=\"row\">Avec ventilateur</th><td>Le plus efficace, selon plusieurs joueurs</td><td>Plus cher, et il faut des piles</td></tr><tr><th scope=\"row\">Grille</th><td>Pas de buée</td><td>On voit moins bien et des morceaux de bille peuvent entrer</td></tr><tr><th scope=\"row\">Masque intégral de paintball</th><td>Très peu</td><td>Encombrant, et difficile d'épauler la réplique</td></tr></tbody></table></div><p>Les joueurs ne sont pas d'accord sur la grille : certains la portent depuis des années sans souci, d'autres n'en voudraient jamais, parce qu'elle n'a en général aucune norme et qu'une bille peut éclater contre le métal. Nous, on recommande un écran.</p>"
   ],
   [
    "Pourquoi elles s'embuent et que faire",
    "<p>L'air chaud et humide de ton visage touche un écran plus froid et se condense. Dans l'ordre, du gratuit au plus cher :</p><ol><li><b>Regarde ton bas de masque.</b> Beaucoup renvoient le souffle vers le haut, droit dans les lunettes. Essaie-en un autre ou un tour de cou en tissu.</li><li><b>Couvre-toi moins.</b> Moins de sueur, moins de buée.</li><li><b>Bouge.</b> En marchant, l'air entre et elles se dégagent.</li><li><b>Lingettes antibuée.</b> Elles aident, même si avec beaucoup de sueur elles finissent par laisser l'écran flou.</li><li><b>Double écran.</b></li><li><b>Un ventilateur,</b> intégré ou ajouté.</li></ol><p>N'enlève jamais tes lunettes sur le terrain pour les nettoyer. Va en zone sûre.</p>"
   ],
   [
    "Si tu portes des lunettes de vue",
    "<ul><li><b>Insert correcteur :</b> une petite monture qui se met à l'intérieur. Il doit être celui de ton modèle, comme celui des <a href=\"@p/swisseye-f-tac-goggle-smoke-orange-clear/\">SwissEye F-Tac</a>.</li><li><b>Lunettes à porter par-dessus (OTG) :</b> vérifie qu'elles n'appuient pas sur les branches et ne touchent pas tes verres.</li><li><b>Lentilles :</b> le plus confortable si tu en portes déjà.</li></ul><p>Tes lunettes de tous les jours ne protègent pas : il te faut toujours quelque chose par-dessus.</p>"
   ],
   [
    "Comment en prendre soin",
    "<ul><li>Si elles sont mouillées, tamponne-les avec une microfibre. Ne frotte pas.</li><li>Pas d'alcool ni de solvants : ils rongent le traitement antibuée.</li><li>Ne les range pas humides dans un étui fermé.</li><li>Change-les si l'écran a une fissure ou une trace d'impact nette.</li></ul><p>Regarde toutes les <a href=\"@c/gafas-y-mascaras/\">lunettes et tous les masques du catalogue</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Quelles lunettes d'airsoft ne s'embuent pas ?",
    "Aucune à 100 %. Celles à ventilateur s'embuent le moins, puis celles à double écran bien aérées. La grille ne s'embue pas, mais protège moins bien des morceaux de bille."
   ],
   [
    "Les lunettes EN 166 F suffisent-elles pour l'airsoft ?",
    "La F est testée à 0,87 joule, moins que ce que donnent beaucoup de répliques. Mieux vaut l'EN 166 B, testée à environ 6,2 joules."
   ],
   [
    "Peut-on utiliser des lunettes de soleil ou de chantier ?",
    "De soleil, non. De chantier, seulement si leur marquage d'impact est suffisant et qu'elles ferment bien sur les côtés. Des ricochets peuvent passer par les trous."
   ],
   [
    "Peut-on jouer à l'airsoft avec des lunettes de vue ?",
    "Oui, mais toujours avec une protection par-dessus ou un insert correcteur dans les lunettes d'airsoft."
   ]
  ],
  "nota": "Recommander un écran EN 166 B est notre opinion. On n'a testé aucune de ces lunettes en laboratoire. Vérifie aussi quelle protection ton terrain exige."
 },
 "mejores-replicas-airsoft-calidad-precio": {
  "corto": "Specna, Cyma ou G&G : quoi acheter à moins de 200 €",
  "titulo": "Répliques airsoft : le meilleur rapport qualité-prix (- de 200 €)",
  "h1": "Les répliques d'airsoft au meilleur rapport qualité-prix",
  "desc": "Quelle réplique d'airsoft acheter à moins de 200 € : Specna Arms, Cyma ou G&G. Le bon et le moins bon de chacune selon les joueurs, avec les prix.",
  "lead": "À moins de 200 €, les joueurs conseillent en général trois options : une M4 Specna Arms, une M4 G&G ou une AK métal Cyma. En pistolet, l'AAP-01. Choisis d'abord la forme qui te plaît, car les différences entre elles sont petites.",
  "s": [
   [
    "Comparaison rapide",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Réplique</th><th scope=\"col\">Prix</th><th scope=\"col\">Point fort</th><th scope=\"col\">Point faible</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/cyma-cm513-m4/\">Cyma CM513 (M4)</a></th><td>99,90 €</td><td>La moins chère pour débuter</td><td>Les M4 de Cyma plaisent moins que ses AK</td></tr><tr><th scope=\"row\"><a href=\"@p/g-g-cm16-raider/\">G&amp;G CM16 Raider</a></th><td>141,71 €</td><td>Fabrication plus régulière</td><td>Hop-up ancien, qui peut bouger tout seul</td></tr><tr><th scope=\"row\"><a href=\"@p/specna-arms-sa-e01-edge/\">Specna Arms SA-E01 Edge</a></th><td>142,75 €</td><td>Beaucoup d'équipement pour le prix</td><td>Plaintes sur le contrôle qualité en 2021</td></tr><tr><th scope=\"row\"><a href=\"@p/cyma-cm047c-ak74-black-full-metal/\">Cyma CM047C (AK74)</a></th><td>163,90 €</td><td>En métal, avec une bonne réputation</td><td>Plus lourde qu'une M4 en plastique</td></tr><tr><th scope=\"row\"><a href=\"@p/cyma-cm032-m14/\">Cyma CM032 (M14)</a></th><td>181,90 €</td><td>Longue portée d'origine, selon deux propriétaires</td><td>Longue et lourde</td></tr><tr><th scope=\"row\"><a href=\"@p/action-army-aap-01-assassin/\">Action Army AAP-01</a></th><td>94,90 €</td><td>Le pistolet avec le plus de pièces</td><td>Le marteau s'use</td></tr></tbody></table></div><p class=\"s\">Prix d'AirsoftZone, une boutique avec laquelle on collabore, au 20 décembre 2026. Ils changent souvent : regarde celui du jour sur la fiche.</p>"
   ],
   [
    "Specna Arms, Cyma ou G&G ?",
    "<ul><li><b>Specna Arms.</b> Tu as plus pour le même argent. La gamme <a href=\"@p/specna-arms-sa-c02-core/\">Core</a> a un hop-up rotatif et un changement rapide de ressort, selon un joueur qui en a démonté. Le reproche le plus fréquent : certaines sortent mieux finies que d'autres.</li><li><b>Cyma.</b> Les AK métal (les CM.04x) sont ce qu'on conseille le plus de la marque. Elle a beaucoup progressé ces dernières années.</li><li><b>G&amp;G.</b> Ses M4 ont la réputation de bien sortir d'usine. En contrepartie, les CM16 de base ont un hop-up plus ancien et moins précis.</li></ul><p>Presque tout ce qu'on a lu vient de forums britanniques entre 2021 et 2025. Ce sont des avis de joueurs ; on n'a pas testé les répliques nous-mêmes.</p>"
   ],
   [
    "Ce que tu vas vraiment dépenser",
    "<p>Le prix de la réplique n'est pas le total. Compte aussi :</p><ul><li><b>Des lunettes ou un masque.</b> En premier. Regarde <a href=\"@guias/gafas-airsoft-antivaho/\">comment les choisir</a>.</li><li><b>Une batterie et un chargeur LiPo.</b> N'économise pas sur le chargeur : les moins chers peuvent ne pas récupérer une batterie très déchargée. On t'aide avec <a href=\"@guias/bateria-airsoft-7-4-o-11-1-mosfet/\">la batterie</a>.</li><li><b>Un ou deux chargeurs de plus.</b></li><li><b>Des billes</b> de 0,25 g ou plus.</li></ul>"
   ],
   [
    "Choisir entre deux répliques proches",
    "<ol><li><b>Prends celle qui te plaît.</b> C'est celle que tu sortiras vraiment.</li><li><b>Regarde les chargeurs.</b> Ceux de M4 et d'AK sont partout.</li><li><b>Regarde les pièces</b> dans <a href=\"@compatibles/m4-aeg/\">compatibles avec une M4</a>.</li><li><b>Lis les problèmes</b> dans <a href=\"@merece-la-pena/\">Ça vaut le coup ?</a></li><li><b>Pense à l'occasion.</b> Demande à la voir tirer et à voir les papiers.</li></ol><p>Tu hésites encore ? Le <a href=\"@tu-replica/\">test de sept questions</a> te donne trois modèles.</p>"
   ]
  ],
  "faq": [
   [
    "Quelle est la réplique d'airsoft au meilleur rapport qualité-prix ?",
    "Pour la plupart, une M4 électrique de Specna Arms ou G&G, ou une AK métal de Cyma. Les trois se trouvent à moins de 200 euros."
   ],
   [
    "Specna Arms est-elle une bonne marque ?",
    "Pour son prix, oui : les joueurs soulignent tout ce qui est fourni d'origine. La critique la plus répétée est que la qualité varie un peu d'un exemplaire à l'autre."
   ],
   [
    "Cyma est-elle une bonne marque ?",
    "Ses AK métal ont très bonne réputation pour leur prix. Les avis sur ses M4 sont plus partagés, même si les modèles récents ont progressé."
   ],
   [
    "Quel est le pistolet d'airsoft au meilleur rapport qualité-prix ?",
    "L'Action Army AAP-01 est l'un des plus conseillés : il coûte environ 95 euros et a énormément de pièces. Attends-toi à changer le marteau tôt ou tard."
   ]
  ],
  "nota": "La sélection est la nôtre, d'après ce que disent les joueurs dans les sources. On n'a pas essayé tous ces modèles. AirsoftZone est une boutique partenaire et certains liens de boutique peuvent être affiliés, mais on a choisi les répliques nous-mêmes."
 },
 "francotirador-airsoft-barato": {
  "corto": "Quoi acheter, quoi changer et ce que ça coûte vraiment",
  "titulo": "Sniper airsoft pas cher : lequel acheter et améliorer",
  "h1": "Sniper airsoft pas cher : lequel acheter",
  "desc": "Le meilleur sniper airsoft pas cher pour débuter : Cyma CM.701, T11 ou TAC-41. Quoi changer d'abord, ce que ça coûte vraiment et combien de FPS il faut.",
  "lead": "Pour essayer sans trop dépenser, prends le Cyma CM.701 : il est autour de 120 € et accepte beaucoup de pièces de VSR-10. Mais un fusil pas cher d'origine porte à peine plus loin qu'une bonne électrique. C'est le hop-up et la bille lourde qui font la différence, bien plus que les FPS.",
  "s": [
   [
    "Quoi acheter selon ton budget",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Réplique</th><th scope=\"col\">Prix</th><th scope=\"col\">Pour qui</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/cyma-cm701-vsr-10-bolt-action-sniper-rifle/\">Cyma CM.701</a></th><td>119,90 €</td><td>Voir si ça te plaît et l'améliorer petit à petit</td></tr><tr><th scope=\"row\"><a href=\"@p/action-army-aac-t11-short-bolt-action-sniper-rifle/\">Action Army T11 court</a></th><td>209,90 €</td><td>Dépenser un peu plus et avoir d'origine la détente à 90 degrés</td></tr><tr><th scope=\"row\"><a href=\"@p/novritsch-ssg10-a3/\">Novritsch SSG10 A3</a></th><td>Voir la fiche</td><td>Jouer sans presque rien toucher</td></tr><tr><th scope=\"row\"><a href=\"@p/silverback-tac-41/\">Silverback TAC-41</a></th><td>Voir la fiche</td><td>Ceux qui savent déjà que c'est leur truc</td></tr></tbody></table></div><p class=\"s\">Prix d'AirsoftZone, une boutique avec laquelle on collabore, au 20 décembre 2026.</p><p>Sur les forums, on conseille aussi beaucoup le JG BAR-10. Il accepte les pièces de VSR-10 et son cylindre tient bien. Les Well MB-03 sont bon marché, mais plusieurs pièces sont propres à la marque et compliquent les améliorations.</p>"
   ],
   [
    "Pourquoi le VSR-10",
    "<p>C'est le système avec le plus de pièces. Si tu commences avec un compatible, les pièces que tu achètes te servent encore si tu changes de fusil. « Compatible » ne l'est pas toujours à 100 %, alors vérifie chaque pièce avec ton modèle exact.</p><p>L'original est le <a href=\"@p/tokyo-marui-vsr-10-pro-sniper/\">Tokyo Marui VSR-10</a>, très bien ajusté et peu puissant d'origine.</p>"
   ],
   [
    "Quoi changer, et dans quel ordre",
    "<ol><li><b>Des billes lourdes.</b> 0,40 g ou plus, jusqu'à la limite de ton pays (0,45 g en Espagne). C'est le changement le moins cher.</li><li><b>Le joint hop-up</b> (à partir de 5 € environ), en prenant le temps de le régler. Regarde <a href=\"@guias/como-regular-el-hop-up/\">comment faire</a>.</li><li><b>La chambre hop-up</b> (de 27 à 60 €). C'est elle qui lève la bille lourde toujours de la même façon.</li><li><b>Le canon interne</b> et des entretoises pour qu'il ne bouge pas.</li><li><b>Ressort, piston et détente.</b> En dernier, et ensemble : avec un ressort fort, les pièces d'origine souffrent. Pour le CM.701, il y a un <a href=\"@p/cyma-cm701-upgrade-piston-spring-spring-guide-kit/\">kit ressort, piston et guide</a> (34,90 €).</li></ol><p>Tout est dans <a href=\"@c/hop-up-y-canones-internos/\">hop-up et canons</a> et <a href=\"@c/piezas-internas/\">pièces internes</a>.</p>"
   ],
   [
    "Combien de FPS me faut-il ?",
    "<p>Moins que tu ne crois. Un joueur avec deux fusils très travaillés le résume ainsi : c'est le hop-up qui commande, les FPS ne changent presque rien. Mesure en joules et avec la bille avec laquelle tu joues.</p><p>La loi fixe un maximum (3,5 joules en Espagne ; regarde <a href=\"@normas/\">celui de ton pays</a>), mais le terrain fixe le sien et demande en général une <b>distance minimale d'engagement</b>. Demande avant d'acheter un ressort, et utilise la <a href=\"@guias/calculadora-fps-julios-airsoft/\">calculatrice</a>.</p>"
   ],
   [
    "À savoir avant de commencer",
    "<ul><li><b>Il te faut un pistolet</b> pour quand ils sont près.</li><li><b>La lunette est vendue à part</b> sur beaucoup de modèles.</li><li><b>Il y a des jours à trois tirs.</b> C'est plus de la patience et du camouflage que de l'adresse.</li><li><b>L'améliorer coûte plus cher que le fusil.</b> Si tu veux seulement tirer loin, une électrique bien réglée s'en approche et tire beaucoup plus.</li></ul><p>En Espagne, un fusil à ressort est de catégorie 4.ª, 2, donc il relève de la <a href=\"@guias/airsoft-legal-espana-tarjeta-de-armas/\">carte B</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Quel est le meilleur sniper airsoft pas cher ?",
    "Pour débuter, le Cyma CM.701 : il est autour de 120 euros et accepte beaucoup de pièces de VSR-10. Si tu peux mettre environ 210 euros, regarde l'Action Army T11."
   ],
   [
    "Quelle est la portée d'un sniper airsoft ?",
    "Ça dépend surtout du hop-up et de la bille. Un joueur avec un VSR très amélioré et des billes de 0,48 g parle d'environ 75 mètres efficaces. Cette bille n'est pas légale en Espagne, et un fusil pas cher d'origine reste nettement en dessous."
   ],
   [
    "Est-ce une bonne idée de débuter l'airsoft comme sniper ?",
    "On ne le conseille pas. C'est frustrant au début et les améliorations coûtent cher. Commence plutôt avec un fusil électrique."
   ],
   [
    "Quelle carte faut-il pour un sniper airsoft en Espagne ?",
    "S'il est à ressort, la carte B. C'est ta mairie qui la délivre."
   ]
  ],
  "nota": "La sélection et l'ordre des améliorations sont notre opinion, d'après les sources. AirsoftZone est une boutique partenaire et certains liens de boutique peuvent être affiliés."
 },
 "mejoras-aap-01": {
  "corto": "Quoi changer d'abord, avec pièces et prix",
  "titulo": "Améliorer l'AAP-01 : quoi changer d'abord, avec les prix",
  "h1": "Améliorer l'AAP-01 : quoi changer d'abord",
  "desc": "Les meilleures améliorations de l'Action Army AAP-01 dans l'ordre : joint et hop-up, marteau acier, canon, short stroke et crosse. Avec pièces et prix.",
  "lead": "Commence par le joint hop-up : c'est le changement le plus sensible pour le moins d'argent. Ensuite le marteau en acier, parce que celui d'origine s'use. Le reste dépend de ce que tu veux : précision, cadence ou carabine.",
  "s": [
   [
    "Ordre conseillé",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Amélioration</th><th scope=\"col\">Pour quoi faire</th><th scope=\"col\">Prix</th></tr></thead><tbody><tr><th scope=\"row\">1. Joint hop-up</th><td>Groupe mieux et lève des billes plus lourdes</td><td>À partir de 5 €</td></tr><tr><th scope=\"row\">2. <a href=\"@p/action-army-aap01-tm-g18c-cnc-steel-hammer/\">Marteau en acier</a></th><td>Pour ne pas tomber en panne</td><td>28,90 €</td></tr><tr><th scope=\"row\">3. <a href=\"@p/action-army-aap01-hop-up-chamber/\">Chambre hop-up</a></th><td>Réglage plus fin</td><td>44,90 €</td></tr><tr><th scope=\"row\">4. <a href=\"@p/tti-airsoft-6-03-129mm-inner-barrel-for-aap01/\">Canon 6.03 de 129 mm</a></th><td>Un peu plus de régularité</td><td>19,90 €</td></tr><tr><th scope=\"row\">5. <a href=\"@p/tti-airsoft-cnc-short-stroke-kit-for-aap01/\">Kit short stroke</a></th><td>Plus de cadence et moins de gaz par tir</td><td>12,90 €</td></tr></tbody></table></div><p class=\"s\">Prix d'AirsoftZone, une boutique avec laquelle on collabore, au 20 décembre 2026.</p><p>Change une chose, teste-la, puis passe à la suivante. Si tu en changes cinq d'un coup et que ça ne marche plus, tu ne sauras pas laquelle est en cause.</p>"
   ],
   [
    "Si tu veux de la précision",
    "<p>Un joint neuf et une chambre hop-up. Le réglage d'origine est pénible parce qu'il faut démonter pour y accéder. Les chambres <b>TDC</b> se règlent par le dessus, comme celle de <a href=\"@p/tti-airsoft-aap01-aap01c-one-piece-full-cnc-tdc-hop-up-unit/\">TTI pour AAP-01 et AAP-01C</a> (58,90 €).</p><p>Garde le canon pour plus tard : sans un bon hop-up, tu le sentiras à peine.</p>"
   ],
   [
    "Si tu veux qu'il dure",
    "<p>Le marteau d'origine est le point faible, surtout si tu tires en rafale. Tu peux attendre qu'il lâche ou le changer avant. Regarde aussi le <a href=\"@p/tti-airsoft-aap01-tm-g18c-stainless-steel-hammer-set/\">jeu complet en acier inoxydable</a> (44,90 €). Mets de la graisse sur les pièces métalliques qui frottent et du silicone sur les joints.</p>"
   ],
   [
    "Si tu veux de la cadence",
    "<p>Le short stroke raccourcit la course de la culasse. Il va en général avec un ressort de rappel plus fort. Si tu exagères, le pistolet peut ne plus rester ouvert à la fin des billes et mal alimenter.</p><p>Avant de l'augmenter, pense qu'en rafale tu vides le chargeur en un instant, et demande si ton terrain l'autorise.</p>"
   ],
   [
    "Si tu veux une carabine",
    "<ul><li><a href=\"@p/action-army-aap01-folding-stock/\">Crosse pliante</a> (41,90 €) : ce qui aide le plus à viser.</li><li><a href=\"@p/tti-airsoft-ar-stock-adapter-for-aap01/\">Adaptateur pour crosse AR</a> (69,90 €).</li><li><a href=\"@p/tti-airsoft-pcc-kit-for-aap01/\">Kit PCC</a> complet (196,90 €) : plus que le pistolet, réfléchis bien.</li></ul><p>La liste complète des pièces confirmées est sur <a href=\"@p/action-army-aap-01-assassin/\">la fiche de l'AAP-01</a>.</p>"
   ],
   [
    "AAP-01 ou AAP-01C ?",
    "<p>Certaines pièces ne vont pas sur les deux. Les kits de corps Black Mamba, par exemple, sont réservés à l'AAP-01. Vérifie toujours que ton modèle est indiqué.</p><p>Les deux prennent des chargeurs de Glock à gaz au standard Tokyo Marui. Ceux des Glock GHK ne vont pas.</p>"
   ]
  ],
  "faq": [
   [
    "Que faut-il changer en premier sur l'AAP-01 ?",
    "Le joint hop-up. Il coûte environ 5 euros et c'est ce qui améliore le plus le groupement. Ensuite, le marteau en acier."
   ],
   [
    "Quels chargeurs utilise l'AAP-01 ?",
    "Des chargeurs de Glock à gaz au standard Tokyo Marui. Ceux des Glock GHK ne marchent pas."
   ],
   [
    "Est-ce que ça vaut le coup d'améliorer l'AAP-01 ?",
    "Le joint et le marteau, oui. Si tu comptes dépenser plus que le prix du pistolet, demande-toi si une autre réplique n'est pas un meilleur choix."
   ],
   [
    "Quelle carte d'armes faut-il pour l'AAP-01 en Espagne ?",
    "Il tire en automatique, donc en Espagne il est en catégorie 4.ª, 1, soit la carte A. Vérifie-le sur les papiers du tien."
   ]
  ],
  "nota": "Les compatibilités sont celles indiquées par les boutiques ; on n'a pas monté toutes ces pièces. L'ordre est notre opinion. AirsoftZone est une boutique partenaire et certains liens de boutique peuvent être affiliés."
 },
 "primera-partida-airsoft": {
  "corto": "Quoi emporter, ce qu'on va te demander et comment se passe la journée",
  "titulo": "Ta première partie d'airsoft : quoi emporter et à quoi t'attendre",
  "h1": "Ta première partie d'airsoft : quoi emporter et à quoi t'attendre",
  "desc": "Quels vêtements et quelles protections emporter à ta première partie d'airsoft, comment marchent le chrony et la zone neutre, et quoi faire quand tu es touché.",
  "lead": "Réserve sur un terrain qui loue du matériel et viens avec des vêtements longs, des chaussures montantes et de l'eau. La seule chose dont tu ne peux pas te passer, c'est la protection des yeux : tu la mets avant de quitter la zone neutre et tu la gardes jusqu'au retour.",
  "s": [
   [
    "Avant de partir",
    "<p>Écris au terrain quelques jours avant et demande :</p><ul><li>S'ils louent des répliques et des protections, et ce que le prix comprend.</li><li>Leur limite en joules et les billes autorisées, si tu viens avec ta réplique.</li><li>L'âge minimum, et si les moins de 18 ans doivent apporter une autorisation signée.</li><li>S'il y a de quoi manger. Beaucoup de parties durent toute la matinée.</li></ul>"
   ],
   [
    "Comment s'habiller",
    "<ul><li><b>Yeux :</b> des lunettes étanches ou un masque prévu pour l'airsoft. Des lunettes de soleil ne suffisent pas. Regarde les <a href=\"@c/gafas-y-mascaras/\">lunettes et masques</a> du catalogue.</li><li><b>Bouche :</b> un bas de masque en grille ou en tissu. Les soins dentaires coûtent cher.</li><li><b>Pieds :</b> des chaussures qui tiennent la cheville. Une entorse est plus probable qu'une bille mal placée.</li><li><b>Mains et corps :</b> gants fins, manches longues, pantalon long. Pas besoin de camouflage le premier jour.</li><li><b>Dans le sac :</b> beaucoup d'eau, à manger, des vêtements de rechange, des pansements et un chiffon rouge.</li></ul>"
   ],
   [
    "Comment se passe la journée",
    "<ol><li><b>Accueil.</b> Tu signes une décharge et on te donne une équipe.</li><li><b>Chrony.</b> L'équipe du terrain mesure la puissance de chaque réplique. Si la tienne dépasse, elle reste au repos.</li><li><b>Consignes de sécurité.</b> Écoute-les en entier, car chaque terrain a ses règles.</li><li><b>Parties,</b> courtes en général, avec des pauses entre elles.</li><li><b>Zone neutre.</b> Tu y entres chargeur retiré, chambre vide et sûreté mise. C'est le seul endroit où on enlève les lunettes.</li></ol>"
   ],
   [
    "Quand tu es touché",
    "<p>Lève la main, crie « out », montre ton chiffon rouge et sors par où on te l'a indiqué. Un joueur éliminé ne parle pas et ne montre pas où sont les adversaires.</p><p>L'airsoft repose sur le fair-play : chacun annonce ses touches. Dans le doute, annonce-la. Si tu penses que quelqu'un n'annonce pas les siennes, préviens un arbitre et continue à jouer.</p>"
   ],
   [
    "Erreurs fréquentes le premier jour",
    "<ul><li>Courir à fond pendant dix minutes et ne plus avoir de jambes.</li><li>Rester derrière le même abri une fois repéré.</li><li>Partir seul. Reste avec quelqu'un d'expérimenté et dis-lui que c'est ta première partie.</li><li>Venir avec une réplique neuve que tu n'as jamais essayée. Loue d'abord, puis fais notre <a href=\"@tu-replica/\">test en sept questions</a>.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Est-ce que l'airsoft fait mal ?",
    "Ça pique, surtout de près et sur la peau nue. À travers des vêtements longs, ça ressemble à un pincement et ça peut laisser une marque quelques jours."
   ],
   [
    "Je peux aller seul à ma première partie ?",
    "Oui. Dans les parties ouvertes, les équipes se font sur place. Dis à l'organisation que tu débutes."
   ],
   [
    "Faut-il une carte en Espagne si je loue ?",
    "La carte espagnole concerne la réplique que tu transportes et utilises hors de chez toi. Une réplique de location appartient au terrain : demande-leur ce qu'il te faut."
   ]
  ],
  "nota": "Les règles et les prix changent d'un terrain à l'autre. Si quelque chose ici ne correspond pas à ce que dit le tien, suis le terrain."
 },
 "modos-de-juego-airsoft": {
  "corto": "Domination, capture de drapeau, CQB, milsim et speedsoft",
  "titulo": "Modes de jeu airsoft : CQB, milsim, speedsoft et autres",
  "h1": "Les modes de jeu en airsoft et celui qui te convient",
  "desc": "Ce qui change entre partie ouverte, capture de drapeau, domination, CQB, speedsoft et milsim : durée, rythme et lequel choisir quand on débute.",
  "lead": "Commence par une partie ouverte du dimanche : plusieurs manches courtes, des règles simples et des joueurs de tous niveaux. Garde les milsims de 12 ou 24 heures pour quand tu sauras quel matériel tu n'utilises jamais.",
  "s": [
   [
    "Comparaison rapide",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Type</th><th scope=\"col\">Durée</th><th scope=\"col\">Rythme</th><th scope=\"col\">Pour qui</th></tr></thead><tbody><tr><th scope=\"row\">Partie ouverte</th><td>4 à 8 heures, en manches</td><td>Variable</td><td>Tout le monde</td></tr><tr><th scope=\"row\">CQB</th><td>Manches courtes</td><td>Rapide, à quelques mètres</td><td>Ceux qui veulent de l'action sans arrêt</td></tr><tr><th scope=\"row\">Speedsoft</th><td>Manches très courtes</td><td>À fond</td><td>Joueurs de compétition</td></tr><tr><th scope=\"row\">Milsim</th><td>12, 24 ou 48 heures</td><td>Longues attentes, pics soudains</td><td>Équipes expérimentées</td></tr></tbody></table></div><p>Ces noms disent où et comment on joue. Les objectifs ci-dessous peuvent se retrouver dans n'importe lequel.</p>"
   ],
   [
    "Objectifs courants",
    "<ul><li><b>Élimination.</b> La dernière équipe avec des joueurs en jeu gagne.</li><li><b>Capture de drapeau.</b> Ramène le drapeau adverse à ta base, ou porte un drapeau central jusqu'à la leur. Demande ce qui se passe quand le porteur est touché : parfois un coéquipier le ramasse, parfois il revient au départ.</li><li><b>Domination.</b> Tu marques des points tant que tu tiens des positions sur le terrain. L'équipe la mieux organisée gagne souvent, même si elle tire moins bien.</li><li><b>Attaque et défense.</b> Une équipe tient une position pendant que le temps joue contre l'autre.</li><li><b>VIP ou sauvetage.</b> Il faut escorter quelqu'un ou le faire sortir.</li></ul>"
   ],
   [
    "Milsim",
    "<p>Le milsim cherche à ressembler à une opération militaire. Attends-toi à une chaîne de commandement, une tenue par camp, des chargeurs de faible capacité et peu de respawns. Tu passeras de longs moments à marcher ou à monter la garde, donc les chaussures, l'eau et la radio comptent plus que la réplique.</p>"
   ],
   [
    "Speedsoft",
    "<p>De petites équipes, à cinq contre cinq par exemple, sur un terrain court avec des obstacles. On court beaucoup, on porte peu et on revient en jeu tout de suite. La cadence et le tir en rafale dépendent du terrain.</p>"
   ],
   [
    "Quelle réplique prendre",
    "<p>Un fusil électrique normal va partout. Quelque chose de court, comme un <a href=\"@c/subfusiles/\">pistolet-mitrailleur</a>, est pratique en CQB. Pour les terrains ouverts et les cibles lointaines, regarde <a href=\"@guias/montar-dmr-airsoft/\">comment monter un DMR</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Que veut dire CQB ?",
    "Close quarters battle : bâtiments, hangars et couloirs, avec des tirs à quelques mètres."
   ],
   [
    "Quelle différence entre un milsim et une partie normale ?",
    "Un milsim dure bien plus longtemps et ajoute une chaîne de commandement, des tenues et des limites de munitions. Une partie normale se joue en manches courtes avec des respawns fréquents."
   ]
  ]
 },
 "transportar-replica-airsoft": {
  "corto": "En voiture, à pied, en avion, et si la police t'arrête",
  "titulo": "Transporter une réplique d'airsoft en Espagne, voiture et avion",
  "h1": "Comment transporter ta réplique d'airsoft en Espagne",
  "desc": "Comment transporter une réplique d'airsoft en Espagne en voiture, dans la rue ou en avion : housse, carte, contrôle de police et changements de décembre 2026.",
  "lead": "Transporte-la déchargée, dans une housse fermée, avec sa carte, et seulement sur le trajet entre chez toi et le terrain. En voiture, mets-la dans le coffre. Pour l'avion, obtiens la réponse de la compagnie par écrit avant d'acheter le billet.",
  "s": [
   [
    "Ce que demande la règle",
    "<ul><li><b>Carte.</b> L'article 105 du Règlement des armes espagnol dit que les armes de catégorie 4 doivent être accompagnées de leur carte hors du domicile. C'est la mairie qui la délivre.</li><li><b>Housse.</b> L'article 149 permet de les porter sur la voie publique urbaine démontées, ou dans leur boîte ou leur housse, entre le lieu où elles sont gardées et celui où leur usage est autorisé.</li><li><b>Commune.</b> La carte n'est valable que dans la commune qui l'a délivrée. Si tu joues ailleurs, demande au terrain ou à sa mairie.</li></ul><p>La loi espagnole limite les répliques d'airsoft à 3,5 joules et les billes à 0,45 g.</p>"
   ],
   [
    "Ce qui a changé en décembre 2026",
    "<p>Le décret royal 1099/2026, en vigueur depuis le 19 décembre, modifie les articles 28.10, 30, 146 et 156.j. Les articles 105 et 149, ceux de la carte et de la housse, ne sont pas dans cette liste.</p><p>L'article 146 concerne le port d'armes dans les établissements publics et les rassemblements, et le 156.j cite maintenant l'exhibition d'armes parmi les infractions passibles d'amende. N'entre pas dans un bar avec ta réplique et ne la montre pas sur le parking.</p>"
   ],
   [
    "En voiture",
    "<ol><li>Retire le chargeur et tire à vide en zone neutre pour vider la chambre.</li><li>Débranche la batterie ou vide le gaz.</li><li>Mets la réplique dans une housse fermée et opaque, chargeurs à part.</li><li>Garde-la dans le coffre et va directement au terrain ou chez toi.</li><li>Garde à portée de main ta pièce d'identité, la carte et la facture.</li></ol><p>Si tu t'arrêtes manger, ne laisse pas la réplique en vue ni la voiture seule trop longtemps.</p>"
   ],
   [
    "Si la police t'arrête",
    "<p>Dis calmement qu'il y a une réplique d'airsoft dans le coffre, avec sa carte, et que tu reviens d'une partie. Ne la sors pas et n'ouvre pas la housse avant qu'on te le demande. De loin, personne ne peut la distinguer d'une arme à feu.</p>"
   ],
   [
    "En avion",
    "<ul><li><b>Jamais en cabine.</b></li><li><b>En soute, c'est la compagnie qui décide.</b> Ryanair interdit les armes jouets, les répliques qu'on peut prendre pour de vraies armes et les armes à air comprimé ou à CO2, y compris en bagage enregistré.</li><li><b>Le gaz ne voyage pas en avion.</b> Achète bouteilles et capsules à l'arrivée.</li><li><b>Les batteries LiPo</b> ont leurs propres règles de bagages. Vérifie celles de ta compagnie.</li><li><b>Ta destination</b> a sa propre loi. Vérifie-la avant de réserver.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Peut-on prendre les transports en commun avec une réplique en Espagne ?",
    "Le règlement parle de la porter en housse ou démontée sur le trajet vers le lieu où on l'utilise, mais chaque opérateur fixe ses conditions. Demande avant et ne la sors jamais."
   ],
   [
    "Un embout orange permet-il de la porter à la vue de tous ?",
    "Non. Si elle ressemble à une arme à feu, quelqu'un appellera la police. Utilise une housse opaque."
   ],
   [
    "Faut-il démonter la réplique ?",
    "Démontée, ou dans sa housse ou sa boîte. Une housse fermée avec la réplique déchargée répond à ce point."
   ]
  ],
  "nota": "Indications générales, sans valeur de conseil juridique. Écrit le 23 décembre 2026, quelques jours après la dernière modification. En cas de doute, demande à l'Intervención de Armas de la Guardia Civil ou à ta mairie."
 },
 "limpiar-mantener-replica-airsoft": {
  "corto": "Quoi faire après chaque partie et à quoi ne pas toucher",
  "titulo": "Nettoyer et entretenir une réplique d'airsoft",
  "h1": "Comment nettoyer et entretenir ta réplique d'airsoft",
  "desc": "Nettoyer une réplique d'airsoft étape par étape : canon, hop-up, chargeurs et joints. Quelle huile utiliser, à quelle fréquence et comment ranger la réplique.",
  "lead": "Après chaque partie, passe un chiffon dans le canon interne avec le hop-up à zéro. Ça prend cinq minutes et ça évite la plupart des tirs qui partent de travers. N'utilise que de l'huile silicone, et très peu.",
  "s": [
   [
    "Nettoyer le canon",
    "<ol><li>Retire le chargeur, tire à vide deux fois dans une direction sûre et débranche la batterie.</li><li>Mets le hop-up à zéro. Une tige qu'on traîne sur un joint serré peut le déchirer.</li><li>Passe un bout de tissu bien ajusté dans la tige et pousse-le sans forcer.</li><li>S'il ressort très sale, mets une goutte d'huile silicone sur le suivant.</li><li>Finis toujours avec un tissu sec. L'huile qui reste dans le canon arrive au joint et dévie tes tirs.</li><li>Règle à nouveau le hop-up.</li></ol>"
   ],
   [
    "À quelle fréquence",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Quand</th><th scope=\"col\">Quoi faire</th></tr></thead><tbody><tr><th scope=\"row\">Après chaque partie</th><td>Passer un tissu dans le canon, enlever poussière et boue, vider les chargeurs</td></tr><tr><th scope=\"row\">Après la pluie ou la boue</th><td>La même chose le jour même, et laisser sécher la réplique ouverte avant de la ranger</td></tr><tr><th scope=\"row\">Tous les quelques mois</th><td>Contrôler les vis, les connecteurs et le joint hop-up</td></tr><tr><th scope=\"row\">Quand le bruit change ou que la puissance baisse</th><td>Ouvrir la gearbox ou l'apporter à un technicien</td></tr></tbody></table></div>"
   ],
   [
    "Quel produit, à quel endroit",
    "<ul><li><b>Huile silicone :</b> joints, caoutchoucs, valves et rails de culasse des répliques à gaz.</li><li><b>Graisse à engrenages :</b> seulement dans la gearbox et là où du métal frotte sur du métal.</li><li><b>WD-40 et huile pour armes à feu :</b> non. Elles attaquent le caoutchouc et le plastique.</li></ul><p>Tu trouveras de quoi faire dans <a href=\"@c/herramientas-y-mantenimiento/\">outils et entretien</a>.</p>"
   ],
   [
    "Répliques à gaz",
    "<p>De temps en temps, mets une goutte de silicone sur la valve et la lèvre du chargeur. Range les chargeurs green gas avec un peu de gaz dedans pour que les joints restent en place, sauf si le manuel dit autre chose. Retire toujours la capsule des chargeurs CO2.</p>"
   ],
   [
    "La ranger",
    "<ul><li>Tire une fois en semi avant de débrancher la batterie, pour que le ressort reste le plus détendu possible.</li><li>Hop-up à zéro, pour que le joint ne se déforme pas.</li><li>Pas de billes dans les chargeurs.</li><li>Un endroit sec, fermé à clé et hors de portée des enfants.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Tous les combien ouvrir la gearbox ?",
    "Il n'y a pas de chiffre fixe. Si elle tire bien et que le bruit est le même, laisse-la fermée. Ouvre-la quand le bruit change, que la puissance baisse ou que tu montes une pièce."
   ],
   [
    "Peut-on mettre du WD-40 sur une réplique d'airsoft ?",
    "Mieux vaut éviter. Il abîme le caoutchouc et laisse des résidus dans le canon. Prends de l'huile silicone."
   ],
   [
    "Pourquoi elle tire mal après le nettoyage ?",
    "En général, il reste trop d'huile dans le canon. Passe deux tissus secs et tire un chargeur."
   ]
  ]
 },
 "averias-replica-electrica-airsoft": {
  "corto": "Elle ne tire pas, pas de billes ou juste un clic : par où commencer",
  "titulo": "Réplique airsoft qui ne tire plus : pannes AEG et solutions",
  "h1": "Ma réplique électrique ne tire plus : quoi vérifier d'abord",
  "desc": "Pannes d'AEG : ne fait rien, fait du bruit sans sortir de billes, clique ou tire deux billes. Les vérifications dans l'ordre, de la plus facile à la plus difficile.",
  "lead": "Vérifie d'abord la batterie, puis le chargeur et les billes, puis le canon, et garde la gearbox pour la fin. Beaucoup de pannes se trouvent dans les deux premières étapes.",
  "s": [
   [
    "Trouve ton symptôme",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Ce qui se passe</th><th scope=\"col\">Cause probable</th><th scope=\"col\">Quoi faire</th></tr></thead><tbody><tr><th scope=\"row\">Rien du tout</th><td>Batterie vide, connecteur débranché ou fusible</td><td>La charger, contrôler les fils, tester le fusible</td></tr><tr><th scope=\"row\">Clique et s'arrête</th><td>Batterie faible ou gearbox bloquée en plein cycle</td><td>Batterie chargée, passer en semi, tirer une fois</td></tr><tr><th scope=\"row\">Bruit normal, pas de billes</th><td>Chargeur pas remonté, mal enclenché, ou bille coincée</td><td>Le remonter, essayer un autre chargeur, regarder le canon</td></tr><tr><th scope=\"row\">Bruit sourd, rien ne sort</th><td>Canon bouché</td><td>Tige par la bouche du canon, tout débranché</td></tr><tr><th scope=\"row\">Deux billes à la fois</th><td>Mauvaises billes, joint usé ou nozzle</td><td>Changer de billes, puis regarder le hop-up</td></tr><tr><th scope=\"row\">Sifflement aigu, pas de tir</th><td>Pignon, engrenages ou piston</td><td>Arrêter, l'ouvrir ou l'apporter à un technicien</td></tr><tr><th scope=\"row\">Perte de puissance</th><td>Fuite d'air ou ressort fatigué</td><td>Chrony, joint de piston et nozzle</td></tr></tbody></table></div>"
   ],
   [
    "Vérifications en cinq minutes",
    "<ol><li>Essaie une autre batterie, chargée à fond.</li><li>Regarde le connecteur. S'il est noir ou s'il a du jeu, tu perds du courant à cet endroit.</li><li>Essaie un autre chargeur. Les hi-cap ont une molette qu'il faut tourner plus qu'on ne croit.</li><li>Jette les billes ramassées par terre ou d'un vieux sac et prends-en des neuves.</li><li>Mets le hop-up à zéro et tire.</li></ol>"
   ],
   [
    "Débloquer une bille",
    "<p>Retire le chargeur et la batterie. Entre la tige par la bouche et pousse doucement jusqu'à ce que la bille recule. Si elle ne bouge pas, ne tape pas : démonte le canon. Garde tes lunettes et ne regarde jamais dans la bouche.</p>"
   ],
   [
    "Le fusible",
    "<p>Mets-en un du même ampérage. Un plus fort, ou un bout de papier alu, laisse passer trop de courant et peut brûler les fils. Si le nouveau saute aussi, il y a un court-circuit ou le moteur force.</p>"
   ],
   [
    "Quand s'arrêter",
    "<p>Si tu entends les engrenages gratter, si ça sent le brûlé ou si la réplique tire toute seule, débranche la batterie et arrête les essais. Chaque tir peut casser d'autres pièces. Ouvrir la gearbox peut annuler la garantie, donc regarde d'abord ta facture.</p><p>Les pièces sont dans <a href=\"@c/piezas-internas/\">pièces internes</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Pourquoi ma réplique fait le bruit du tir mais ne tire pas de billes ?",
    "C'est souvent le chargeur : pas remonté, mal enclenché ou rempli de mauvaises billes. Ensuite, cherche une bille coincée dans le canon."
   ],
   [
    "Que faire si la gearbox se bloque ?",
    "Mets une batterie chargée, passe en semi et tire une fois. Si elle reste bloquée, il faut libérer l'anti-retour. Si tu ne l'as jamais fait, va voir un technicien."
   ],
   [
    "Ça vaut le coup de réparer une réplique pas chère ?",
    "Demande un devis. Un moteur, un joint ou un recâblage valent souvent la dépense. Une gearbox détruite sur une réplique d'entrée de gamme, souvent non."
   ]
  ]
 },
 "gas-airsoft-green-gas-co2-frio": {
  "corto": "Green gas ou CO2, et quoi faire quand il fait froid",
  "titulo": "Green gas ou CO2 en airsoft : différences et usage en hiver",
  "h1": "Green gas ou CO2 : lequel utiliser et ce que fait le froid",
  "desc": "Ce qui change entre green gas et CO2 en airsoft, pourquoi les pistolets à gaz peinent en hiver, comment bien les remplir et quel gaz ta réplique supporte.",
  "lead": "Utilise le gaz pour lequel ta réplique est faite : le manuel le dit, et ils ne sont pas interchangeables. Le green gas ménage les pièces. Le CO2 supporte mieux le froid mais use la réplique plus vite.",
  "s": [
   [
    "Comparaison",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">Green gas</th><th scope=\"col\">CO2</th></tr></thead><tbody><tr><th scope=\"row\">Ce que c'est</th><td>Du propane, souvent avec de l'huile silicone</td><td>Des capsules de 12 g</td></tr><tr><th scope=\"row\">Pression</th><td>Moyenne : environ 110 à 150 psi</td><td>Plus élevée</td></tr><tr><th scope=\"row\">Au froid</th><td>Faiblit tôt</td><td>Tient mieux</td></tr><tr><th scope=\"row\">Usure</th><td>Plus faible</td><td>Plus élevée</td></tr><tr><th scope=\"row\">Recharge</th><td>À la bouteille, en quelques secondes</td><td>Une capsule neuve à chaque fois</td></tr></tbody></table></div>"
   ],
   [
    "Pourquoi ça peine en hiver",
    "<p>Le gaz est liquide dans le chargeur et doit s'évaporer pour pousser la bille. Plus il fait froid, moins il donne de pression. Chaque tir refroidit aussi le chargeur : c'est pour ça qu'une longue rafale manque de force alors qu'il reste du gaz.</p><ul><li>Garde les chargeurs dans une poche intérieure.</li><li>Prends-en deux ou trois et alterne.</li><li>Tire en semi, avec des pauses.</li><li>Ne les chauffe pas avec un briquet, un sèche-cheveux ou un radiateur. La pression monte et ils peuvent éclater.</li></ul><p>Les jours de grand froid, une réplique électrique évite le problème.</p>"
   ],
   [
    "Comment remplir au green gas",
    "<ol><li>Tiens le chargeur à l'envers, avec la bouteille au-dessus, à l'envers elle aussi.</li><li>Appuie droit et fermement quelques secondes jusqu'à ce qu'un peu de gaz ressorte.</li><li>Attends une minute avant de tirer, pour qu'il se réchauffe.</li><li>Si la valve fuit, mets une goutte de silicone. Si elle fuit encore, change le joint.</li></ol><p>Fais-le dehors, loin des flammes et des cigarettes. Le propane brûle.</p>"
   ],
   [
    "Je peux mettre du CO2 dans un pistolet green gas ?",
    "<p>Seulement si le fabricant vend un chargeur CO2 pour ce modèle et dit que la culasse le supporte. Trop de pression casse les culasses, les blocs blowback et les marteaux. La puissance monte aussi, donc repasse au chrony.</p>"
   ],
   [
    "Ranger les bouteilles",
    "<p>Debout et à l'ombre. Ne les laisse pas dans la voiture en été.</p><p>Regarde les <a href=\"@c/pistolas/\">pistolets</a> et les <a href=\"@c/bolas-gas-y-consumibles/\">billes, gaz et consommables</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Lequel est le mieux, green gas ou CO2 ?",
    "Green gas pour l'été ou en intérieur : il ménage la réplique et se recharge vite. CO2 pour l'hiver, si ta réplique le supporte."
   ],
   [
    "Pourquoi mon pistolet à gaz tire faiblement ?",
    "En général : froid, mauvais remplissage ou joint qui fuit. Réchauffe le chargeur dans tes mains, remplis-le et écoute s'il siffle."
   ],
   [
    "Je peux laisser la capsule de CO2 dedans ?",
    "Non. Vide le chargeur et retire-la quand tu as fini, car la pression constante use le joint."
   ]
  ]
 },
 "hpa-airsoft-que-es": {
  "corto": "Ce qu'il te faut, comment ça se monte et pour qui",
  "titulo": "HPA airsoft : ce que c'est, le matériel, est-ce que ça vaut le coup ?",
  "h1": "HPA en airsoft : ce que c'est et ce qu'il faut pour débuter",
  "desc": "Ce qu'est le HPA en airsoft, le matériel nécessaire (bouteille, régulateur, ligne et moteur), les pressions et à qui ça convient par rapport à un AEG.",
  "lead": "Le HPA fait marcher ta réplique avec l'air comprimé d'une bouteille que tu portes. Les tirs sont très réguliers et la puissance se règle en quelques secondes. Ça coûte aussi cher, ça t'attache à un tuyau et il faut un endroit où recharger.",
  "s": [
   [
    "Les quatre éléments",
    "<ol><li><b>Bouteille.</b> Elle garde l'air à haute pression. Celles en aluminium sont en général à 3 000 psi, solides et moins chères. Celles en carbone montent à 4 500 psi, pèsent moins et donnent plus de tirs.</li><li><b>Régulateur.</b> Il baisse la pression au niveau qu'utilise la réplique, normalement en dessous d'environ 130 psi.</li><li><b>Ligne.</b> Le tuyau entre la bouteille et la réplique. Les longueurs courantes sont 36 et 42 pouces.</li><li><b>Moteur.</b> Il remplace la gearbox ou son contenu. Les modèles électroniques demandent en plus une petite batterie.</li></ol><p>Regarde <a href=\"@c/hpa-y-adaptadores/\">HPA et adaptateurs</a>.</p>"
   ],
   [
    "Bouteilles SLP et standard",
    "<p>Certaines bouteilles ont une sortie basse (SLP, environ 300 psi) et d'autres une sortie standard (600 à 800 psi). Un régulateur SLP sur une bouteille standard va casser. Une bouteille SLP avec un régulateur standard marche. Lis la tête de la bouteille avant de visser quoi que ce soit.</p>"
   ],
   [
    "Pour et contre",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Pour</th><th scope=\"col\">Contre</th></tr></thead><tbody><tr><th scope=\"row\">Puissance très régulière d'un tir à l'autre</th><td>Prix de départ élevé</td></tr><tr><th scope=\"row\">Joules réglables en tournant le régulateur</th><td>Tuyau et bouteille toujours sur toi</td></tr><tr><th scope=\"row\">Moins de pièces internes à casser</th><td>Il faut recharger la bouteille</td></tr><tr><th scope=\"row\">Le froid le gêne moins que le gaz</th><td>Certains terrains ajoutent des règles</td></tr></tbody></table></div>"
   ],
   [
    "Tournament lock",
    "<p>Comme un tour de régulateur change la puissance, beaucoup de terrains demandent un tournament lock : un capuchon ou un collier qui empêche d'y toucher après le chrony. Demande avant d'y aller.</p>"
   ],
   [
    "Sécurité",
    "<ul><li>Respecte la date d'épreuve de la bouteille et n'en utilise pas une cabossée.</li><li>Recharge là où il y a un vrai compresseur et des gens qui savent s'en servir.</li><li>Jamais d'huile ni de graisse sur le filetage de la bouteille.</li><li>Purge la ligne avant de débrancher ou de démonter quoi que ce soit.</li></ul>"
   ],
   [
    "Ce que ça coûte",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Élément</th><th scope=\"col\">Prix approximatif</th></tr></thead><tbody><tr><th scope=\"row\">Moteur</th><td>À partir de 250 €. Les plus connus, 380 à 500 €</td></tr><tr><th scope=\"row\">Bouteille de 0,8 l</th><td>55 à 60 € en aluminium, 150 à 250 € en fibre</td></tr><tr><th scope=\"row\">Ligne et raccords</th><td>20 à 40 €</td></tr><tr><th scope=\"row\">Ta propre pompe à main ou ton compresseur</th><td>60 à 100 €, ou 300 à 400 €</td></tr></tbody></table></div><p>Ce sont des prix de la boutique française Powair6 en décembre 2026, sans compter la réplique. Le régulateur est en plus. D'après ses chiffres, convertir un AEG commence autour de 400 €. Un fusil à gaz blowback revient moins cher, environ 160 €, parce qu'on adapte le chargeur et qu'il n'y a pas besoin de moteur.</p><p>Avant de commander, regarde si tes raccords sont de type EU ou US. Ils ne vont pas ensemble, et les mélanger provoque des fuites.</p>"
   ],
   [
    "Est-ce que ça vaut le coup ?",
    "<p>Si tu joues tous les week-ends, que tu aimes régler et que tu as où recharger près de chez toi, oui. Si tu n'as fait que quelques parties, un AEG donne moins de travail, et le prix d'un ensemble HPA paie de <a href=\"@guias/primeras-mejoras-replica-electrica/\">bonnes améliorations d'AEG</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Que veut dire HPA ?",
    "High pressure air, air haute pression. En airsoft, ce sont les répliques alimentées par une bouteille externe."
   ],
   [
    "Où recharger une bouteille HPA ?",
    "Sur certains terrains, dans des boutiques d'airsoft ou de paintball et dans des centres de plongée. Appelle avant, car tous ne prennent pas toutes les bouteilles."
   ],
   [
    "Je peux convertir ma M4 électrique en HPA ?",
    "Beaucoup de répliques à gearbox V2 acceptent un moteur HPA, mais vérifie ton modèle exact auprès du fabricant du moteur."
   ]
  ]
 },
 "primeras-mejoras-replica-electrica": {
  "corto": "Hop-up, canon, batterie… et le ressort en dernier",
  "titulo": "Premières améliorations AEG : quoi changer et dans quel ordre",
  "h1": "Quoi améliorer en premier sur ta réplique électrique (AEG)",
  "desc": "L'ordre pour améliorer un AEG d'airsoft : billes, joint hop-up, canon, mosfet, compression et ressort, et les erreurs à éviter.",
  "lead": "Commence par de bonnes billes, un canon propre et un joint hop-up. C'est ce qui coûte le moins et ce que tu sentiras le plus. Le ressort vient en dernier, et le monter en premier est l'erreur de débutant la plus répétée.",
  "s": [
   [
    "L'ordre qu'on suivrait",
    "<ol><li><b>Billes et nettoyage.</b> Un <a href=\"@guias/limpiar-mantener-replica-airsoft/\">canon propre</a> et des billes de 0,25 ou 0,28 g règlent plus de choses qu'on ne croit.</li><li><b>Joint hop-up et nub.</b> Plus de portée et un meilleur groupement.</li><li><b>Compression.</b> Le nozzle, la tête de cylindre et le piston doivent bien étancher. S'ils fuient, chaque bille part différemment.</li><li><b>Canon interne.</b> Une fois le hop-up réglé. Avant, tu le sentiras à peine.</li><li><b>Mosfet et batterie.</b> Détente plus rapide et contacts protégés.</li><li><b>Moteur.</b> Si tu veux un semi plus vif.</li><li><b>Ressort.</b> Seulement si ton terrain autorise plus de puissance et que le reste le supporte.</li></ol><p>D'autres guides placent le moteur ou la batterie plus tôt. Ça dépend si tu cherches de la portée ou de la réponse à la détente. Sur le ressort, il y a plus d'accord.</p>"
   ],
   [
    "Pourquoi le ressort en dernier",
    "<p>Un ressort plus dur charge le piston, les engrenages, le moteur et la coque de gearbox. Ce qui était limite casse. Comme la plupart des terrains limitent les joules, tu peux finir avec une réplique plus fragile que tu n'as pas le droit d'utiliser.</p>"
   ],
   [
    "Ce que change chaque pièce",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Je veux…</th><th scope=\"col\">Changer</th></tr></thead><tbody><tr><th scope=\"row\">Plus de portée</th><td>Joint et billes plus lourdes</td></tr><tr><th scope=\"row\">Un meilleur groupement</th><td>Hop-up, compression et canon</td></tr><tr><th scope=\"row\">Une détente plus rapide</th><td>Mosfet, batterie et moteur</td></tr><tr><th scope=\"row\">Plus de cadence</th><td>Moteur et engrenages, avec un piston renforcé</td></tr><tr><th scope=\"row\">Plus de durée de vie</th><td>Calage et graisse</td></tr></tbody></table></div>"
   ],
   [
    "Éviter les ennuis",
    "<ul><li>Change une pièce à la fois et teste.</li><li>Note les joules avant et après, avec la même bille.</li><li>Prends des photos pendant le démontage.</li><li>Vérifie que la pièce va dans ta gearbox, car V2 et V3 ne partagent pas tout. Regarde les <a href=\"@compatibles/gearbox-v2/\">pièces V2</a> et les <a href=\"@compatibles/gearbox-v3/\">pièces V3</a>.</li><li>Additionne ce que tu as dépensé. Parfois, une meilleure réplique revient moins cher.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Quelle est la meilleure première amélioration d'un AEG ?",
    "Le joint hop-up. Il coûte peu et améliore la portée et le groupement."
   ],
   [
    "Un canon de précision augmente-t-il la portée ?",
    "Pas beaucoup. La portée vient surtout du hop-up et du poids de la bille. Le canon aide à regrouper les tirs."
   ],
   [
    "Quel ressort choisir ?",
    "Ça dépend de ta réplique et de la limite de ton terrain. Mesure d'abord avec la bille que tu utilises et monte petit à petit."
   ]
  ],
  "nota": "L'ordre est notre avis, comparé avec les sources."
 },
 "montar-dmr-airsoft": {
  "corto": "Réplique de base, règles du terrain et quoi changer",
  "titulo": "Monter un DMR airsoft : base, règles et améliorations",
  "h1": "Comment monter un DMR d'airsoft",
  "desc": "Comment monter un DMR d'airsoft : quelle base choisir, les règles des terrains, l'ordre des améliorations, et quelle optique et quelles billes utiliser.",
  "lead": "Un DMR est un fusil semi-automatique réglé pour porter plus loin qu'un fusil d'assaut. Avant d'acheter quoi que ce soit, demande trois choses par écrit à ton terrain : sa limite en joules pour les DMR, sa distance minimale d'engagement et s'il faut bloquer la rafale.",
  "s": [
   [
    "Où il se situe",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">Assaut</th><th scope=\"col\">DMR</th><th scope=\"col\">Sniper</th></tr></thead><tbody><tr><th scope=\"row\">Mode de tir</th><td>Semi et rafale</td><td>Semi seulement</td><td>À verrou</td></tr><tr><th scope=\"row\">Puissance autorisée</th><td>La plus basse</td><td>Entre les deux</td><td>La plus haute</td></tr><tr><th scope=\"row\">Distance minimale</th><td>Peu ou pas</td><td>En général oui</td><td>La plus longue</td></tr><tr><th scope=\"row\">Rythme</th><td>Constant</td><td>Coups par coup rapides</td><td>Très lent</td></tr></tbody></table></div><p>À titre de repère, un joueur britannique cite des limites de 1,48, 1,64 ou 1,88 joule selon le terrain, avec 20 ou 30 mètres de distance minimale. Ton terrain peut avoir d'autres chiffres.</p>"
   ],
   [
    "Choisir la base",
    "<ul><li><b>Plateforme.</b> SR25, M14 ou une M4 à canon long sont les choix habituels. Certains terrains exigent la copie d'un vrai DMR ou une longueur minimale.</li><li><b>Pièces.</b> Les SR25 ont leurs propres chargeurs et pièces, alors qu'une M4 est plus facile à équiper. Regarde les <a href=\"@compatibles/sr25-gg/\">pièces pour la G&amp;G SR25</a>.</li><li><b>Détente.</b> Tu ne tireras qu'en semi, donc la réponse compte beaucoup. Un mosfet électronique aide.</li></ul><p>Parcours les <a href=\"@c/dmr-y-francotirador/\">DMR et snipers</a>.</p>"
   ],
   [
    "Ordre des améliorations",
    "<ol><li>Hop-up : joint, nub et une chambre qui ne bouge pas. Avec le canon, c'est lui qui fait l'essentiel du travail à distance.</li><li>Billes de 0,30 g ou plus, aussi lourdes que ton hop-up peut lever. Le maximum légal en Espagne est de 0,45 g.</li><li>Une compression étanche, pour des tirs réguliers.</li><li>Un bon canon interne, bien centré.</li><li>Détente : mosfet et moteur high torque.</li><li>Ressort, si le terrain le permet et que la gearbox est renforcée.</li></ol>"
   ],
   [
    "Mesure avec ta propre bille",
    "<p>Certaines répliques donnent plus de joules avec des billes lourdes qu'avec de la 0,20 g. Passe au chrony avec celle que tu utiliseras et calcule les joules pour ce poids.</p>"
   ],
   [
    "En jeu",
    "<ul><li>Une lunette variable à faible grossissement vaut mieux qu'une lunette fixe puissante. Plus de détails dans <a href=\"@guias/mira-para-airsoft/\">quelle optique choisir</a>.</li><li>Prends un pistolet. Si quelqu'un est en dessous de ta distance minimale, ne lui tire pas dessus avec le DMR.</li><li>Bouge après deux tirs. On peut t'entendre.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Que veut dire DMR ?",
    "Designated marksman rifle, le fusil du tireur de précision qui se déplace avec une escouade."
   ],
   [
    "Un DMR porte-t-il plus loin qu'une M4 ?",
    "Oui s'il est bien monté, mais pas deux fois plus. Son avantage est de placer le premier tir là où une M4 commence à disperser."
   ],
   [
    "C'est une bonne première réplique ?",
    "On ne le conseille pas. Un fusil normal va sur tous les terrains et te montre ce qui te manque avant de dépenser."
   ]
  ]
 },
 "mira-para-airsoft": {
  "corto": "Point rouge, magnifier ou lunette variable, et comment la protéger",
  "titulo": "Quelle optique pour l'airsoft : point rouge, LPVO ou lunette ?",
  "h1": "Quelle optique choisir pour l'airsoft ?",
  "desc": "Point rouge, magnifier, LPVO ou lunette puissante en airsoft : laquelle va avec ta façon de jouer, comment la régler et comment protéger la lentille.",
  "lead": "Un point rouge sans grossissement convient à presque tout le monde. Le grossissement aide à voir si tu touches, mais la bille n'ira pas plus loin. Mets toujours une protection devant la lentille.",
  "s": [
   [
    "Selon ta façon de jouer",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Optique</th><th scope=\"col\">Bien pour</th><th scope=\"col\">Inconvénient</th></tr></thead><tbody><tr><th scope=\"row\">Point rouge ouvert</th><td>CQB et jeu rapide</td><td>Lentille plus exposée</td></tr><tr><th scope=\"row\">Point rouge à tube</th><td>Forêt, usage général</td><td>Fenêtre plus petite</td></tr><tr><th scope=\"row\">Point rouge avec magnifier</th><td>Alterner courte et moyenne distance</td><td>Poids et prix de deux éléments</td></tr><tr><th scope=\"row\">Variable (LPVO 1-4x, 1-6x)</th><td>DMR et terrains ouverts</td><td>Plus lourde, visée plus lente</td></tr><tr><th scope=\"row\">Lunette puissante</th><td>Snipers</td><td>Inutile de près</td></tr></tbody></table></div><p>Parcours les <a href=\"@c/miras-y-opticas/\">optiques et viseurs</a>.</p>"
   ],
   [
    "Protège la lentille",
    "<p>Une bille de près casse le verre. Une protection en polycarbonate se visse sur le rail devant l'optique et coûte peu. Vérifie qu'elle couvre toute la lentille, qu'elle est à la bonne hauteur et qu'elle ne déforme pas la vue, surtout avec un magnifier.</p>"
   ],
   [
    "Régler le zéro",
    "<ol><li>Règle d'abord le hop-up. Si tu le changes après, il faudra refaire le zéro.</li><li>Cale la réplique et mets une cible à la distance où tu tires d'habitude, 25 ou 30 mètres par exemple.</li><li>Tire cinq billes en semi et regarde le groupement, pas une bille seule.</li><li>Tourne les tourelles vers l'endroit où tu veux amener l'impact. Les flèches indiquent le sens.</li><li>Recommence jusqu'à ce que ça coïncide.</li></ol>"
   ],
   [
    "Avant d'acheter",
    "<ul><li><b>Rail :</b> la plupart vont sur un rail Picatinny de 20 mm. Si ta réplique n'en a pas, il faut un montage.</li><li><b>Hauteur :</b> avec un masque, c'est difficile de baisser le visage. Un montage haut aide.</li><li><b>Piles :</b> regarde le type et garde-en une de rechange.</li><li><b>Prix :</b> en airsoft, une optique prend des coups et de la boue. Une copie correcte suffit pour commencer.</li></ul>"
   ],
   [
    "Lasers",
    "<p>Un laser finit toujours par viser les yeux de quelqu'un. Beaucoup de terrains les interdisent, donc demande avant d'en monter un.</p>"
   ]
  ],
  "faq": [
   [
    "De quel grossissement ai-je besoin ?",
    "Aucun pour jouer en assaut. 1 à 4x suffit pour un DMR."
   ],
   [
    "Peut-on mettre une optique d'airsoft sur une vraie arme ?",
    "Ne compte pas dessus. Les copies bon marché ne sont pas faites pour le recul."
   ],
   [
    "Pourquoi les billes n'arrivent pas où est le point ?",
    "L'optique n'est pas réglée, le hop-up est mal réglé ou tu es à une autre distance. L'optique est à plusieurs centimètres au-dessus du canon, et ça se voit de près."
   ]
  ]
 },
 "equipo-airsoft-chaleco-walkie": {
  "corto": "Quoi acheter d'abord, ce qui peut attendre et quelles radios sont légales",
  "titulo": "Équipement airsoft : gilet, gants, casque et radios",
  "h1": "Équipement d'airsoft : quoi acheter et dans quel ordre",
  "desc": "Quel équipement d'airsoft acheter en premier : protection, chaussures, porte-chargeurs, casque et radio. Ceinture, chest rig ou plate carrier, et radios légales en Espagne.",
  "lead": "Achète d'abord ce qui te protège, puis de quoi porter des chargeurs, puis le reste. Lunettes, bas de masque, chaussures, gants et une ceinture avec deux porte-chargeurs suffisent pour jouer à l'aise.",
  "s": [
   [
    "Dans l'ordre",
    "<ol><li><b>Protection :</b> <a href=\"@c/gafas-y-mascaras/\">lunettes</a> et quelque chose pour la bouche.</li><li><b>Chaussures et gants.</b></li><li><b>Porte-chargeurs,</b> sur une ceinture ou un gilet.</li><li><b>Une housse.</b> Il t'en faut une pour <a href=\"@guias/transportar-replica-airsoft/\">transporter la réplique</a>.</li><li><b>Une radio,</b> si tu joues en équipe.</li><li><b>Casque, genouillères et sac à dos,</b> selon le terrain.</li></ol>"
   ],
   [
    "Ceinture, chest rig ou plate carrier",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">Ceinture</th><th scope=\"col\">Chest rig</th><th scope=\"col\">Plate carrier</th></tr></thead><tbody><tr><th scope=\"row\">Poids</th><td>Très peu</td><td>Léger</td><td>Assez lourd</td></tr><tr><th scope=\"row\">Chaleur</th><td>Pas de souci</td><td>Un peu</td><td>Beaucoup en été</td></tr><tr><th scope=\"row\">Capacité</th><td>2 à 4 chargeurs</td><td>4 à 8</td><td>Autant que tu veux</td></tr><tr><th scope=\"row\">Pour</th><td>Débutants et CQB</td><td>Forêt</td><td>Milsim et apparence</td></tr></tbody></table></div><p>Les plaques d'airsoft sont en mousse ou en plastique et n'arrêtent rien de réel. Si l'apparence ne t'intéresse pas, un chest rig fait le même travail avec moins de chaleur. Regarde les <a href=\"@c/chalecos-cinturones-y-portacargadores/\">gilets et ceintures</a>.</p>"
   ],
   [
    "Faut-il un casque ?",
    "<p>Pas pour les billes. Les plafonds bas, les branches et les escaliers, c'est autre chose. Il sert aussi à fixer une caméra ou un casque audio. Vérifie qu'il va avec tes lunettes. Voici <a href=\"@c/cascos/\">ceux du catalogue</a>.</p>"
   ],
   [
    "Radios légales en Espagne",
    "<p>Les radios PMR446 s'utilisent librement, sans licence. Elles ont 16 canaux entre 446,0 et 446,2 MHz, largement assez pour un terrain.</p><p>Attention aux radios qui permettent de choisir n'importe quelle fréquence. Depuis 2024, le gouvernement espagnol surveille les appareils qui émettent hors des bandes autorisées, parce qu'ils brouillent d'autres services. Prends-en une marquée PMR446 avec le marquage CE.</p><p>À la radio, dis qui tu appelles, qui tu es, où est le contact et combien ils sont. Puis relâche le bouton. Regarde <a href=\"@c/comunicaciones/\">communications</a>.</p>"
   ],
   [
    "Ce qui peut attendre",
    "<ul><li>Le camouflage de marque. De vieux vêtements aux couleurs ternes font l'affaire.</li><li>Grenades et fumigènes. Beaucoup de terrains les limitent, donc demande avant.</li><li>Les accessoires de réplique qui n'ajoutent que du poids.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Faut-il une licence pour une radio d'airsoft en Espagne ?",
    "Pas pour le PMR446. Les autres bandes demandent une autorisation ou une licence de radioamateur, et avec elle tu ne peux parler qu'à d'autres titulaires."
   ],
   [
    "Par quel gilet commencer ?",
    "Une ceinture avec deux porte-chargeurs ou un chest rig simple. Fais quelques parties avant d'acheter un plate carrier."
   ],
   [
    "Quel est le meilleur camouflage ?",
    "Celui qui ressemble à ton terrain. Rester immobile aide plus que le motif."
   ]
  ],
  "nota": "L'ordre et la comparaison sont notre avis de joueurs."
 },
 "consejos-cqb-airsoft": {
  "corto": "Angles, portes et communication avec ton équipe",
  "titulo": "Conseils CQB airsoft : mieux jouer en intérieur",
  "h1": "CQB en airsoft : angles, portes et travail d'équipe",
  "desc": "Conseils CQB pour l'airsoft : prendre un angle, entrer dans une pièce, avancer avec ton équipe et annoncer ce que tu vois.",
  "lead": "Va lentement dans les angles, vite dans les espaces ouverts, et parle sans arrêt à ton binôme. En intérieur, la coordination gagne plus souvent que la visée.",
  "s": [
   [
    "Les angles",
    "<p>Écarte-toi du mur et ouvre l'angle petit à petit en demi-cercle, avec la réplique qui suit ton regard. Tu vois chaque partie de la pièce avant qu'on te voie en entier. En anglais, ça s'appelle « slicing the pie ».</p><ul><li>Ne laisse pas dépasser le canon de la porte, il te trahit.</li><li>Montre la tête et la réplique, et garde l'épaule et le pied à couvert.</li><li>Change de hauteur. Si on t'a vu debout, regarde à nouveau accroupi.</li></ul>"
   ],
   [
    "Entrer dans une pièce",
    "<ol><li>Contrôle tout ce que tu peux depuis l'extérieur.</li><li>Décidez qui prend quel côté avant d'entrer.</li><li>Entrez collés l'un à l'autre et ne vous arrêtez pas dans l'encadrement.</li><li>Chacun contrôle d'abord son coin, puis le centre.</li><li>Dis « clair » quand c'est le cas.</li></ol>"
   ],
   [
    "Avancer à deux",
    "<p>L'un couvre pendant que l'autre va jusqu'à l'abri suivant, puis vous échangez. Traversez les couloirs vite et un par un. Ne rechargez pas tous les deux en même temps.</p>"
   ],
   [
    "Quoi dire",
    "<ul><li><b>Contact :</b> « Deux, fenêtre de droite. »</li><li><b>Je recharge :</b> pour qu'on te couvre.</li><li><b>Je bouge :</b> pour que ta propre équipe ne te tire pas dessus.</li><li><b>Derrière toi :</b> quand tu passes dans le dos de quelqu'un.</li></ul><p>Si l'autre équipe est proche, utilisez des signes de la main convenus avant.</p>"
   ],
   [
    "La sécurité de près",
    "<ul><li>Couvre-toi la bouche, les oreilles et le cou. À trois mètres, une touche se sent.</li><li>Tire en semi si le terrain le demande. Beaucoup le font en intérieur.</li><li>Ne tire pas à l'aveugle par-dessus un mur, car tu ne vois pas qui tu touches.</li><li>Si tu surprends quelqu'un par derrière et que ton terrain accepte la reddition, propose-la.</li><li>On ne court pas dans les escaliers.</li></ul>"
   ],
   [
    "S'entraîner à la maison",
    "<p>Notre <a href=\"@tiro-en-seco/\">entraîneur de tir à sec</a> a une maison en 3D pour ta télé. Utilise-le avec la réplique déchargée et le chargeur retiré.</p>"
   ]
  ],
  "faq": [
   [
    "Quelle est la meilleure réplique pour le CQB ?",
    "Quelque chose de court et léger : un pistolet-mitrailleur, une M4 courte ou un pistolet. Demande la limite en joules, souvent plus basse en intérieur."
   ],
   [
    "C'est quoi « slicing the pie » ?",
    "Ouvrir l'angle petit à petit pour voir la pièce par morceaux sans t'exposer."
   ],
   [
    "Faut-il un masque intégral en CQB ?",
    "C'est le meilleur choix, et certains terrains l'exigent. Au minimum, porte des lunettes étanches et un bas de masque."
   ]
  ]
 },
 "comprar-replica-airsoft-segunda-mano": {
  "corto": "Quoi vérifier, quoi demander et quels papiers il te faut",
  "titulo": "Acheter une réplique airsoft d'occasion : quoi vérifier",
  "h1": "Acheter une réplique d'airsoft d'occasion",
  "desc": "Quoi vérifier avant d'acheter une réplique d'airsoft d'occasion : questions au vendeur, essai avec batterie et chrony, papiers en Espagne et signaux d'alerte.",
  "lead": "Voyez-vous en personne, regarde-la tirer, et ne paie pas sans la facture et les papiers. Un extérieur propre ne dit rien de la gearbox.",
  "s": [
   [
    "Demande avant le rendez-vous",
    "<ul><li>Marque et modèle exacts, avec une photo du numéro de série.</li><li>Son âge et combien elle a servi.</li><li>Quelles pièces ont été changées, et par qui.</li><li>Ses joules, et avec quelle bille.</li><li>Ce qui est fourni : chargeurs, batterie, boîte.</li><li>Une vidéo où elle tire en semi et en rafale.</li></ul>"
   ],
   [
    "À essayer sur place",
    "<ol><li><b>Extérieur :</b> jeu, fissures dans le corps, vis abîmées.</li><li><b>Connecteur :</b> s'il est noir, il a fait des arcs.</li><li><b>Semi :</b> dix tirs au coup par coup. Un raté ou un doublé annonce un problème.</li><li><b>Bruit :</b> régulier, sans grattement.</li><li><b>Hop-up :</b> la bille doit monter et descendre quand tu le règles.</li><li><b>Chrony,</b> s'il y en a un : les tirs doivent se ressembler.</li><li><b>Chargeurs :</b> vérifie qu'ils alimentent tous.</li></ol><p>Apporte ta batterie chargée et tes billes. Avec une réplique à gaz, remplis un chargeur et attends quelques minutes pour voir s'il fuit.</p>"
   ],
   [
    "Les papiers en Espagne",
    "<p>Demande la facture d'origine et les documents qui indiquent la catégorie. Il te les faudra pour ta carte. Faites un contrat simple avec les coordonnées des deux, le numéro de série et la date. Si la réplique figurait sur la carte du vendeur, il devra la faire retirer à sa mairie.</p>"
   ],
   [
    "Combien payer",
    "<p>Regarde d'abord le prix neuf du jour. Les améliorations ne gardent pas leur valeur : 100 € de pièces n'ajoutent pas 100 €. Si une neuve coûte à peine plus, achète-la neuve et tu auras la garantie.</p>"
   ],
   [
    "Laisse tomber si",
    "<ul><li>Le prix est trop beau et on te presse.</li><li>On n'accepte qu'un paiement d'avance sans protection.</li><li>Les photos viennent d'une boutique.</li><li>« Elle marche, c'est juste que je n'ai pas de batterie aujourd'hui. »</li><li>On n'explique pas l'absence de facture.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Ça vaut le coup, une réplique d'occasion ?",
    "Oui, si tu peux l'essayer et qu'elle est nettement moins chère que neuve. On ne conseille pas d'acheter à distance sans essai."
   ],
   [
    "Peut-on enregistrer une réplique en Espagne sans facture ?",
    "Ça dépend de ta mairie. Demande avant d'acheter, car beaucoup veulent la voir."
   ],
   [
    "Quelles répliques vieillissent le mieux ?",
    "Celles dont les pièces se trouvent facilement, comme les M4 et AK à gearbox V2 ou V3. Si quelque chose casse, tu trouveras la pièce."
   ]
  ]
 },
 "glosario-airsoft": {
  "corto": "AEG, GBB, MED, hop-up et autres mots du terrain",
  "titulo": "Glossaire airsoft : ce que veut dire chaque terme",
  "h1": "Glossaire de l'airsoft",
  "desc": "Ce que veulent dire AEG, GBB, HPA, hop-up, FPS, joules, MED, mosfet, gearbox, respawn et d'autres termes d'airsoft, en une ligne chacun.",
  "lead": "Les mots que tu entendras le plus sur un terrain et que tu verras sur les fiches techniques, en une ligne chacun.",
  "s": [
   [
    "Types de répliques",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Terme</th><th scope=\"col\">Signification</th></tr></thead><tbody><tr><th scope=\"row\">AEG</th><td>Réplique électrique avec batterie et moteur</td></tr><tr><th scope=\"row\">AEP</th><td>Pistolet électrique</td></tr><tr><th scope=\"row\">GBB</th><td>Gaz blowback : la culasse bouge</td></tr><tr><th scope=\"row\">NBB</th><td>Gaz, sans blowback</td></tr><tr><th scope=\"row\">GBBR</th><td>Fusil à gaz blowback</td></tr><tr><th scope=\"row\">HPA</th><td>Marche à l'air d'une bouteille. Plus dans <a href=\"@guias/hpa-airsoft-que-es/\">HPA</a></td></tr><tr><th scope=\"row\">DMR</th><td>Fusil semi-automatique pour moyenne distance. Plus dans <a href=\"@guias/montar-dmr-airsoft/\">comment en monter un</a></td></tr></tbody></table></div>"
   ],
   [
    "Puissance et tir",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Terme</th><th scope=\"col\">Signification</th></tr></thead><tbody><tr><th scope=\"row\">FPS</th><td>Vitesse de la bille en pieds par seconde</td></tr><tr><th scope=\"row\">Joules</th><td>Énergie de la bille, qui tient compte de son poids</td></tr><tr><th scope=\"row\">Chrony</th><td>Appareil qui mesure les FPS</td></tr><tr><th scope=\"row\">Joule creep</th><td>Quand une bille plus lourde donne plus de joules</td></tr><tr><th scope=\"row\">RPS</th><td>Billes par seconde en rafale</td></tr><tr><th scope=\"row\">Hop-up</th><td>Joint qui fait tourner la bille pour qu'elle vole plus loin</td></tr><tr><th scope=\"row\">MED</th><td>Distance minimale d'engagement : le plus près où tu peux tirer</td></tr></tbody></table></div>"
   ],
   [
    "Dans la réplique",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Terme</th><th scope=\"col\">Signification</th></tr></thead><tbody><tr><th scope=\"row\">Gearbox</th><td>Coque qui contient les engrenages, le piston et le ressort</td></tr><tr><th scope=\"row\">V2 et V3</th><td>Les deux tailles les plus courantes : V2 sur les M4, V3 sur les AK</td></tr><tr><th scope=\"row\">Joint hop-up</th><td>Le caoutchouc du hop-up</td></tr><tr><th scope=\"row\">Nub</th><td>Pièce qui appuie dessus</td></tr><tr><th scope=\"row\">Nozzle</th><td>Tube qui charge la bille et fait l'étanchéité</td></tr><tr><th scope=\"row\">Mosfet</th><td>Carte qui protège la détente et accélère la réponse</td></tr><tr><th scope=\"row\">Calage (shimming)</th><td>Régler les engrenages avec des rondelles fines</td></tr></tbody></table></div>"
   ],
   [
    "Chargeurs",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Terme</th><th scope=\"col\">Signification</th></tr></thead><tbody><tr><th scope=\"row\">Low-cap et real-cap</th><td>Peu de billes, comme sur la vraie arme</td></tr><tr><th scope=\"row\">Mid-cap</th><td>Environ 100 à 150 billes, sans molette et sans bruit</td></tr><tr><th scope=\"row\">Hi-cap</th><td>Des centaines de billes, avec une molette à tourner</td></tr></tbody></table></div>"
   ],
   [
    "Sur le terrain",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Terme</th><th scope=\"col\">Signification</th></tr></thead><tbody><tr><th scope=\"row\">Zone neutre</th><td>On n'y tire pas, et les lunettes peuvent s'enlever</td></tr><tr><th scope=\"row\">Respawn</th><td>Là où tu reviens en jeu après une touche</td></tr><tr><th scope=\"row\">Highlander</th><td>Celui qui n'annonce pas ses touches. Personne ne veut ce surnom</td></tr><tr><th scope=\"row\">Tir ami</th><td>Toucher son propre camp. Ça compte</td></tr><tr><th scope=\"row\">CQB</th><td>Jeu en intérieur ou à très courte distance</td></tr><tr><th scope=\"row\">Milsim</th><td>Longue partie dans un cadre militaire</td></tr><tr><th scope=\"row\">Loadout</th><td>Tout le matériel que tu portes</td></tr></tbody></table></div>"
   ]
  ],
  "faq": [
   [
    "Que veut dire AEG ?",
    "Automatic electric gun : une réplique qui marche sur batterie."
   ],
   [
    "Quelle différence entre FPS et joules ?",
    "Les FPS mesurent la vitesse et les joules l'énergie. Deux répliques avec les mêmes FPS donnent des joules différents avec des billes de poids différents."
   ],
   [
    "C'est quoi un highlander en airsoft ?",
    "Un joueur qui n'admet pas avoir été touché, comme l'immortel du film."
   ]
  ]
 },
 "duele-el-airsoft": {
  "corto": "Combien ça pique, où ça fait le plus mal et quoi porter",
  "titulo": "L'airsoft fait-il mal ? Ce qu'on sent et quoi porter",
  "h1": "L'airsoft fait-il mal ? Où ça pique le plus et quoi porter",
  "desc": "Une touche d'airsoft ressemble à un pincement, et les vêtements en absorbent la plus grande partie. Où ça fait le plus mal, combien d'énergie perd la bille et quoi toujours protéger.",
  "lead": "Ça pique un peu. Une touche normale ressemble à un pincement ou à un élastique qui claque, et à travers les vêtements tu peux à peine la sentir. De près sur la peau nue, ça fait mal et ça peut laisser une marque. Le vrai danger est pour les yeux.",
  "s": [
   [
    "De quoi ça dépend",
    "<ul><li><b>La distance.</b> C'est ce qui change le plus. Les billes pèsent très peu et l'air les freine vite.</li><li><b>Les vêtements.</b> Un sweat enlève presque toute la piqûre.</li><li><b>L'endroit touché.</b> Le cou, les mains, les oreilles et le visage font bien plus mal qu'un bras ou une jambe.</li><li><b>Les joules.</b> Plus d'énergie fait plus mal, c'est pour ça que les terrains passent chaque réplique au chrony avant de jouer.</li></ul>"
   ],
   [
    "Combien d'énergie perd une bille",
    "<p>On a calculé l'énergie qui reste dans une bille sortie du canon à 1 joule :</p><div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Bille</th><th scope=\"col\">À 5 m</th><th scope=\"col\">À 10 m</th><th scope=\"col\">À 20 m</th><th scope=\"col\">À 30 m</th></tr></thead><tbody><tr><th scope=\"row\">0,20 g</th><td>0,68 J</td><td>0,47 J</td><td>0,22 J</td><td>0,10 J</td></tr><tr><th scope=\"row\">0,25 g</th><td>0,74 J</td><td>0,54 J</td><td>0,29 J</td><td>0,16 J</td></tr><tr><th scope=\"row\">0,28 g</th><td>0,76 J</td><td>0,58 J</td><td>0,34 J</td><td>0,19 J</td></tr></tbody></table></div><p>À 20 mètres, un tiers de l'énergie au maximum arrive jusqu'à toi. C'est une estimation sans vent ni hop-up, mais elle montre pourquoi tu sens à peine un tir de loin et bien un tir à deux mètres.</p>"
   ],
   [
    "Pourquoi il y a des distances minimales",
    "<p>Beaucoup de terrains fixent une distance minimale pour les répliques puissantes. C'est souvent 15 à 25 mètres pour un DMR et 20 à 30 pour un sniper, mais c'est la règle de ton terrain qui compte. Si quelqu'un est plus près, prends ton pistolet ou attends.</p><p>Certains endroits permettent aussi d'éliminer quelqu'un à bout portant en disant « bang » au lieu de tirer. Demande si le tien le fait.</p>"
   ],
   [
    "Couvre-toi toujours les yeux",
    "<p>Dans un suivi de 26 personnes blessées à l'œil en airsoft, la plupart ont récupéré, mais trois ont fini avec une cataracte absente au premier examen. Dans une autre étude sur huit ans, aucun des blessés ne portait de protection.</p><ul><li>Porte des lunettes étanches ou un masque prévu pour l'airsoft jusqu'au retour en zone neutre.</li><li>Si tu prends une bille dans l'œil, va aux urgences même si tu vois bien.</li><li>Ne vise jamais quelqu'un qui n'a pas de lunettes, même avec une réplique déchargée.</li></ul><p>Regarde les <a href=\"@c/gafas-y-mascaras/\">lunettes et masques</a> du catalogue.</p>"
   ],
   [
    "Quoi porter pour que ça pique moins",
    "<ul><li><b>Bouche :</b> un bas de masque. La grille laisse bien respirer, mais des éclats peuvent passer si une bille se brise. Un modèle rigide protège mieux les dents.</li><li><b>Cou :</b> un tour de cou ou un chèche.</li><li><b>Mains :</b> des gants. Les doigts sont un des pires endroits où être touché.</li><li><b>Corps :</b> manches longues et pantalon, un peu amples.</li></ul><p>N'empile pas trop de couches. Si tu ne sens pas les touches, tu ne les annonceras pas.</p>"
   ]
  ],
  "faq": [
   [
    "L'airsoft fait-il plus mal que le paintball ?",
    "En général, c'est le paintball qui fait plus mal. Sa bille est bien plus lourde, porte plus d'énergie et laisse des bleus plus gros."
   ],
   [
    "Les billes d'airsoft laissent-elles des marques ?",
    "Parfois. De près sur la peau nue, tu peux avoir une rougeur gonflée ou un petit bleu. À travers les vêtements, c'est rare."
   ],
   [
    "Une bille peut-elle casser une dent ?",
    "Oui, surtout de près. Couvre-toi la bouche même si le terrain n'exige que des lunettes."
   ],
   [
    "L'airsoft est-il dangereux pour les enfants ?",
    "Le risque sérieux concerne les yeux, comme pour les adultes. Demande l'âge minimum au terrain, et ne les laisse pas jouer sans lunettes étanches et bouche couverte."
   ]
  ],
  "nota": "Ceci n'est pas un avis médical. Si tu prends une bille dans l'œil, va aux urgences."
 },
 "mejorar-precision-airsoft": {
  "corto": "Canon 6.01 ou 6.03, joint, billes et comment tester",
  "titulo": "Améliorer la précision en airsoft : 6.01 ou 6.03 ?",
  "h1": "Améliorer la précision : billes, joint et canon 6.01 ou 6.03",
  "desc": "Ce qui rend vraiment une réplique d'airsoft plus précise, si un canon 6.01 ou 6.03 vaut le coup, et un test simple à la maison pour trouver ce qui cloche.",
  "lead": "Nettoie le canon, prends de bonnes billes et contrôle le joint hop-up avant d'acheter un canon. Si tu le changes, prends un 6.03 : un 6.01 améliore très peu et se bouche plus.",
  "s": [
   [
    "Mesure d'abord tes groupements",
    "<p>Sans test avant et après, tu ne sauras pas si la pièce a servi. Ça prend dix minutes :</p><ol><li>Mets un grand carton à 20 mètres, dans un endroit sûr et à l'abri du vent, lunettes sur le nez.</li><li>Pose la réplique sur un sac à dos et règle le hop-up.</li><li>Tire dix billes en semi, en visant toujours le même point.</li><li>Mesure l'écart entre les deux impacts les plus éloignés et note-le.</li><li>Recommence deux fois. Un seul groupement peut être de la chance.</li></ol>"
   ],
   [
    "Ce que dit le carton",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Ce que tu vois</th><th scope=\"col\">À vérifier d'abord</th></tr></thead><tbody><tr><th scope=\"row\">Groupé, mais décentré</th><td>Ta visée. La réplique va bien</td></tr><tr><th scope=\"row\">Tout part du même côté</th><td>Joint décentré ou hop-up tordu</td></tr><tr><th scope=\"row\">Certaines montent, d'autres tombent</th><td>Joint usé ou sale, ou fuites d'air</td></tr><tr><th scope=\"row\">Bien groupé, avec une bille folle de temps en temps</th><td>Mauvaises billes ou canon sale</td></tr><tr><th scope=\"row\">Moins bien qu'il y a quelques mois</th><td>Nettoie, puis contrôle le joint</td></tr></tbody></table></div>"
   ],
   [
    "Où dépenser d'abord",
    "<ol><li><b>Nettoyage.</b> Passe la tige avec un tissu sec. Pas de silicone sur le joint, car il doit accrocher la bille.</li><li><b>Billes.</b> Rondes, sans bavure, d'une marque connue. Compare deux poids.</li><li><b>Joint hop-up.</b> C'est lui qui fait tourner la bille. Souple pour une puissance normale et le froid, plus dur pour DMR et snipers.</li><li><b>Rien qui bouge.</b> Si le canon interne a du jeu dans l'externe, chaque tir part différemment. Un peu de ruban adhésif suffit parfois.</li><li><b>Canon interne.</b> En dernier sur la liste.</li></ol><p>Les pièces sont dans <a href=\"@c/hop-up-y-canones-internos/\">hop-up et canons internes</a>.</p>"
   ],
   [
    "Canon 6.01 ou 6.03 ?",
    "<p>Le chiffre est le diamètre intérieur en millimètres. Une bille fait environ 5,95 mm, donc ce qui change est l'espace autour :</p><div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Canon</th><th scope=\"col\">Espace</th><th scope=\"col\">Pour qui</th></tr></thead><tbody><tr><th scope=\"row\">6.05 ou plus</th><td>0,10 mm</td><td>Courant sur les répliques d'origine. Accepte presque toutes les billes</td></tr><tr><th scope=\"row\">6.03</th><td>0,08 mm</td><td>Presque tout le monde</td></tr><tr><th scope=\"row\">6.01</th><td>0,06 mm</td><td>Ceux qui ont de très bonnes billes et nettoient souvent</td></tr></tbody></table></div><p>Fox Airsoft, une boutique qui vend les deux, qualifie de marginal le gain du 6.03 au 6.01 et conseille le 6.03 à la plupart. Les tests des forums vont dans les deux sens, et plusieurs joueurs disent que la finition du canon compte plus que ces deux centièmes.</p>"
   ],
   [
    "Et un canon plus long ?",
    "<p>On n'a pas trouvé de test solide qui montre qu'un canon plus long groupe mieux. Il doit aussi correspondre à l'air que déplace ton cylindre, et trop long, il peut te faire perdre de la puissance. Si tu cherches la précision, garde la longueur d'origine.</p>"
   ],
   [
    "Ce qu'une pièce ne corrige pas",
    "<p>Un canon neuf ne compense ni le vent ni un doigt qui arrache la détente. Travailler ta position et ta détente est gratuit, et il y a des exercices dans <a href=\"@tiro-en-seco/\">tir à sec</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Canon 6.01 ou 6.03, lequel est le mieux ?",
    "Pour la plupart des joueurs, le 6.03. Un 6.01 améliore très peu, demande de très bonnes billes et se bouche plus facilement."
   ],
   [
    "Un canon de précision augmente-t-il la portée ?",
    "Très peu. La portée vient surtout du hop-up et du poids de la bille."
   ],
   [
    "Tous les combien nettoyer le canon ?",
    "Ça dépend de combien tu joues et de tes billes. Un passage rapide après chaque partie est une bonne habitude, et avec un 6.01 c'est presque obligatoire."
   ],
   [
    "Pourquoi ma réplique tire d'un côté ?",
    "C'est presque toujours le joint hop-up, tordu ou usé. Ouvre la chambre, centre-le et recommence le test."
   ]
  ],
  "nota": "L'ordre est notre avis, comparé avec les sources."
 },
 "full-metal-airsoft": {
  "corto": "Ce qui est en métal, combien ça pèse en plus et si ça vaut le coup",
  "titulo": "Répliques airsoft full metal : définition et intérêt",
  "h1": "Répliques full metal : ce que ça veut dire et quand ça vaut le coup",
  "desc": "Quelles pièces sont en métal sur une réplique full metal, combien elle pèse de plus que le polymère, et quand ça se justifie pour un pistolet ou un fusil.",
  "lead": "« Full metal » veut dire que le corps de la réplique est en métal, même s'il reste presque toujours des pièces en plastique. Tu le remarques au poids et au toucher. La réplique ne tire ni plus loin ni plus droit.",
  "s": [
   [
    "Quelles pièces sont en métal",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Mention</th><th scope=\"col\">En général en métal</th><th scope=\"col\">En général en plastique</th></tr></thead><tbody><tr><th scope=\"row\">Fusil full metal</th><td>Corps, canon externe et garde-main</td><td>Poignée et crosse</td></tr><tr><th scope=\"row\">Pistolet full metal</th><td>Culasse et carcasse</td><td>Plaquettes de poignée</td></tr><tr><th scope=\"row\">Pistolet « metal version »</th><td>Culasse</td><td>Carcasse</td></tr></tbody></table></div><p>Les marques n'emploient pas toutes la mention de la même façon, donc regarde les matériaux avant de payer. Certains fusils ont un corps en métal et ne le disent pas dans leur nom.</p>"
   ],
   [
    "Combien elle pèse en plus",
    "<p>On a comparé les poids des répliques AirsoftZone de notre catalogue. Le chiffre est le modèle du milieu de chaque groupe :</p><div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Groupe</th><th scope=\"col\">Modèles</th><th scope=\"col\">Poids</th></tr></thead><tbody><tr><th scope=\"row\">M4 électriques avec « full metal » dans le nom</th><td>21</td><td>2 890 g</td></tr><tr><th scope=\"row\">Toutes les autres M4 électriques</th><td>282</td><td>2 553 g</td></tr><tr><th scope=\"row\">Pistolets à gaz « full metal »</th><td>101</td><td>990 g</td></tr><tr><th scope=\"row\">Pistolets à gaz « metal version »</th><td>46</td><td>769 g</td></tr></tbody></table></div><p>Sur un pistolet, ça fait environ 220 grammes, et ta main le sent. Sur une M4, un peu plus de 300, ce qui n'est rien en boutique et pas mal après quatre heures.</p>"
   ],
   [
    "Est-ce que ça dure plus longtemps ?",
    "<p>Ça dépend du métal. Les corps bon marché peuvent être en alliage mou, et beaucoup de joueurs des forums préfèrent un bon polymère. Le polymère ne rouille pas et ne te gèle pas les mains en hiver.</p><p>Ce qui lâche d'habitude sur une électrique est à l'intérieur : engrenages, piston, contacts. Un corps en métal ne les protège pas. Regarde <a href=\"@guias/averias-replica-electrica-airsoft/\">les pannes les plus courantes</a>.</p>"
   ],
   [
    "Sur les pistolets à gaz",
    "<p>Une culasse en métal est plus lourde, et le gaz doit la bouger à chaque tir. En échange, tu sens plus de recul. Quand il fait froid et que la pression baisse, c'est la première à ralentir. Voici <a href=\"@guias/gas-airsoft-green-gas-co2-frio/\">quel gaz utiliser en hiver</a>.</p><p>Si ton pistolet a une culasse en plastique, comme les Tokyo Marui d'origine, n'utilise pas un gaz plus fort que celui conseillé par le fabricant.</p>"
   ],
   [
    "Quand ça vaut le coup",
    "<ul><li><b>Oui,</b> si tu collectionnes, si tu veux coller à la vraie ou si tu aimes simplement le poids.</li><li><b>Oui,</b> sur un 1911, puisque le vrai est en métal.</li><li><b>Pas besoin</b> sur un Glock : le vrai a une carcasse en polymère, donc une culasse en métal suffit pour être fidèle.</li><li><b>Non,</b> si c'est pour un ado ou si tu fais de longues parties à pied.</li></ul>"
   ],
   [
    "Modèles à comparer",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Réplique</th><th scope=\"col\">Poids</th><th scope=\"col\">Prix</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/cyma-cm513-m4/\">Cyma CM513 (M4)</a></th><td>2 080 g</td><td>99,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/cyma-cm007-m4-ris-full-metal/\">Cyma CM007 (M4 full metal)</a></th><td>3 207 g</td><td>189,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/we-hi-capa-5-1-k-full-metal-gbb/\">WE Hi-Capa 5.1 K full metal</a></th><td>1 000 g</td><td>99,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/kwc-m1911-full-metal-co2/\">KWC M1911 full metal CO2</a></th><td>890 g</td><td>146,90 €</td></tr></tbody></table></div><p>Prix d'AirsoftZone, boutique avec laquelle on collabore, au 20 décembre 2026. Tu les as tous dans <a href=\"@c/pistolas/\">pistolets</a> et <a href=\"@c/fusiles-de-asalto/\">fusils d'assaut</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Que veut dire full metal en airsoft ?",
    "Que le corps principal de la réplique est en métal : corps et canon externe sur un fusil, culasse et carcasse sur un pistolet. Poignées et crosses restent en général en plastique."
   ],
   [
    "Une réplique full metal tire-t-elle plus fort ?",
    "Non. La puissance vient du ressort ou du gaz. Une réplique en métal et une en polymère avec le même mécanisme tirent pareil."
   ],
   [
    "Peut-on tirer des billes en métal avec une réplique full metal ?",
    "Jamais en partie. Les billes d'airsoft sont en plastique ou biodégradables. Celles en acier blessent bien plus et peuvent détruire la réplique."
   ]
  ]
 },
 "que-glock-airsoft-comprar": {
  "corto": "G17, G19 ou G18C, gaz ou CO2, et quels chargeurs vont dessus",
  "titulo": "Quel Glock airsoft acheter : G17, G19, G18C, gaz ou CO2",
  "h1": "Quel Glock d'airsoft acheter ?",
  "desc": "Ce qui change entre les Glock 17, 19, 45 et 18C d'airsoft, gaz ou CO2, prix dès 92,90 €, quels chargeurs vont dessus et comment éviter d'acheter un 4,5 mm.",
  "lead": "Pour jouer, prends un Glock 17 à gaz blowback : on trouve des holsters partout et il a un hop-up réglable. Vérifie deux choses avant de payer : que c'est du 6 mm, et quels chargeurs il prend.",
  "s": [
   [
    "Quel modèle",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Modèle</th><th scope=\"col\">Pour qui</th><th scope=\"col\">Prix en gaz</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/glock-g17-metal-version-gbb/\">G17</a></th><td>Presque tout le monde. Taille réelle, 23 billes</td><td>174,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/glock-g19-metal-version-gbb/\">G19</a></th><td>Petites mains, ou pour l'avoir plus court. 20 billes</td><td>189,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/glock-g45-metal-version-gbb-replica/\">G45</a></th><td>Culasse courte, poignée longue. 22 billes</td><td>179,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/glock-g18c-metal-version-gbb/\">G18C</a></th><td>Ceux qui veulent de la rafale. Chargeur long de 50 billes</td><td>199,90 €</td></tr></tbody></table></div><p>Ils ont la licence et les marquages officiels Glock. Prix d'AirsoftZone, boutique avec laquelle on collabore, au 20 décembre 2026.</p>"
   ],
   [
    "Gen 3, Gen 4 ou Gen 5 ?",
    "<p>C'est surtout la poignée qui change. La Gen 5 enlève les rainures pour les doigts et met l'arrêtoir de culasse des deux côtés, ce qui plaira aux gauchers. Les versions MOS sont prêtes pour un point rouge.</p><p>Prends-les en main si tu peux. Ils tirent tous à peu près pareil.</p>"
   ],
   [
    "Gaz ou CO2",
    "<p>Les modèles CO2 les moins chers, comme le <a href=\"@p/glock-g19-co2-replica/\">G19 à 92,90 €</a>, n'ont pas de blowback, et leur hop-up est fixe ou absent. Ils sont annoncés entre 453 et 499 FPS, ce qui fait 1,9 à 2,3 joules avec une bille de 0,20 g. C'est bien plus que ce que beaucoup de terrains autorisent pour un pistolet. Garde-les pour tirer sur des canettes.</p><p>Il y a aussi des Glock CO2 avec blowback, comme le <a href=\"@p/glock-g17-gen-5-mos-co2/\">G17 Gen 5 MOS</a> à 305 FPS. Ceux-là vont en partie et supportent mieux le froid. Plus dans <a href=\"@guias/gas-airsoft-green-gas-co2-frio/\">green gas ou CO2</a>.</p>"
   ],
   [
    "Les chargeurs ne sont pas tous pareils",
    "<ul><li><b>Les Glock sous licence (Umarex/VFC)</b> prennent les leurs. RedWolf prévient que son G17 Gen 5 V2 n'accepte que les chargeurs Umarex/VFC.</li><li><b>Le standard Tokyo Marui</b> est celui du <a href=\"@p/tokyo-marui-glock-17-gen-4/\">Tokyo Marui Glock 17</a>, de l'<a href=\"@p/action-army-aap-01-assassin/\">AAP-01</a> et de beaucoup d'autres. C'est lui qui a le plus de pièces. Voici <a href=\"@compatibles/glock-tm/\">tout ce qui va dessus</a>.</li></ul><p>Un chargeur à gaz pour un Glock sous licence coûte 42,90 €. Deux de rechange font la moitié du prix d'un autre pistolet, donc compte-les dans le budget.</p>"
   ],
   [
    "Attention aux versions 4,5 mm",
    "<p>Umarex vend aussi un Glock 17 qui tire des billes en acier de 4,5 mm. Il est presque identique, mais c'est une arme à air comprimé et il ne faut jamais l'utiliser sur des personnes. La boîte et la fiche doivent indiquer 6 mm.</p>"
   ],
   [
    "Si le logo t'est égal",
    "<p>L'<a href=\"@p/action-army-aap-01-assassin/\">AAP-01</a> coûte 94,90 €, prend les chargeurs au standard Tokyo Marui et a plus de pièces que n'importe quel autre pistolet. Ce n'est pas un Glock, mais pour jouer tu en as plus pour moins cher. Regarde <a href=\"@p/action-army-aap-01-assassin/\">ses pièces et ses défauts connus</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Quel est le meilleur Glock d'airsoft ?",
    "Pour la plupart des joueurs, un Glock 17 à gaz blowback. Si tu comptes changer beaucoup de pièces, cherche-en un au standard Tokyo Marui."
   ],
   [
    "Y a-t-il des Glock d'airsoft électriques ?",
    "Oui. Le Tokyo Marui Glock 18C et le Cyma CM.030 marchent sur batterie. Ils n'ont pas de recul et moins de puissance, mais le froid ne les gêne pas."
   ],
   [
    "Existe-t-il un Glock d'airsoft full metal ?",
    "La culasse est en général en métal. La carcasse est en polymère, comme sur le vrai Glock."
   ]
  ],
  "nota": "Vérifie toujours la limite en joules de ton terrain pour les pistolets, car elle varie."
 },
 "que-m4-airsoft-comprar": {
  "corto": "Par budget, de 100 à 550 €, et quoi regarder",
  "titulo": "Quelle M4 airsoft acheter selon ton budget (2026)",
  "h1": "Quelle M4 d'airsoft acheter selon ton budget",
  "desc": "M4 d'airsoft par prix, dès 99,90 € : Cyma, G&G, Specna Arms et M4 à gaz. Quoi vérifier sur les FPS, le poids, le garde-main et la longueur avant d'acheter.",
  "lead": "Commence par une M4 électrique entre 130 et 200 €. La G&G CM16 Raider est un choix sûr et tire à 1 joule. Les M4 à gaz sont plus amusantes, mais elles coûtent plus du double et détestent le froid.",
  "s": [
   [
    "Par budget",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Réplique</th><th scope=\"col\">Prix</th><th scope=\"col\">Poids</th><th scope=\"col\">FPS</th><th scope=\"col\">Pourquoi</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/cyma-cm513-m4/\">Cyma CM513</a></th><td>99,90 €</td><td>2 080 g</td><td>404</td><td>La moins chère qui fait l'essentiel</td></tr><tr><th scope=\"row\"><a href=\"@p/g-g-cm16-raider/\">G&amp;G CM16 Raider</a></th><td>141,71 €</td><td>2 235 g</td><td>328</td><td>Légère, avec une puissance acceptée sur les terrains</td></tr><tr><th scope=\"row\"><a href=\"@p/specna-arms-sa-e01-edge/\">Specna Arms SA-E01 Edge</a></th><td>142,75 €</td><td>2 910 g</td><td>404</td><td>Plus lourde et bien équipée</td></tr><tr><th scope=\"row\"><a href=\"@p/cyma-cm007-m4-ris-full-metal/\">Cyma CM007 full metal</a></th><td>189,90 €</td><td>3 207 g</td><td>397</td><td>Pour ceux qui veulent du poids</td></tr><tr><th scope=\"row\"><a href=\"@p/we-m4-ris-cqb-gbr-v3/\">WE M4 RIS CQB (gaz)</a></th><td>394,90 €</td><td>3 409 g</td><td>404</td><td>Du recul, avec chargeurs à gaz</td></tr></tbody></table></div><p>Prix et données d'AirsoftZone, boutique avec laquelle on collabore, au 20 décembre 2026. Vérifie le prix du jour sur chaque fiche.</p>"
   ],
   [
    "Attention aux FPS",
    "<p>Avec une bille de 0,20 g, 328 FPS font 1 joule et 404 FPS font 1,5. Beaucoup de gens achètent le plus gros chiffre et ne passent pas le chrony. Demande d'abord sa limite à ton terrain.</p><ul><li><b>0.5J :</b> versions à un demi-joule pour les pays à limite basse. Elles paraissent courtes sur un terrain ouvert.</li><li><b>S-AEG :</b> semi seulement, pas de rafale.</li><li>Sans rien après le nom, c'est en général semi et rafale.</li></ul>"
   ],
   [
    "Courte ou longue",
    "<p>La longueur du canon externe change à peine la façon de tirer. Une courte passe mieux les portes, une longue a plus de place pour la batterie et les accessoires. Si tu joues en intérieur et en extérieur, 10 pouces est un bon compromis.</p>"
   ],
   [
    "Quoi regarder sur la fiche",
    "<ul><li><b>Garde-main :</b> Picatinny ou M-LOK permet de monter une poignée et une lampe. Les accessoires KeyMod se font rares.</li><li><b>Mosfet :</b> il protège les contacts de la détente. Utile si tu veux des batteries 11,1 V.</li><li><b>Ressort à changement rapide :</b> il permet de monter ou baisser la puissance sans ouvrir la gearbox.</li><li><b>Place de la batterie :</b> crosse ou garde-main. Mesure-la avant d'acheter la batterie.</li></ul><p>Tout ce qui va sur une M4 électrique est dans <a href=\"@compatibles/m4-aeg/\">pièces compatibles M4</a>, et tu peux voir le rendu des pièces dans le <a href=\"@configurador/\">configurateur 3D</a>.</p>"
   ],
   [
    "Et une M4 à gaz ?",
    "<p>Elle a du recul, se manipule presque comme la vraie et demande plus de tout. Parmi celles d'AirsoftZone qu'on répertorie, le prix du milieu est d'environ 550 €, et chaque chargeur coûte bien plus qu'un électrique. Garde-la pour ta deuxième réplique.</p>"
   ],
   [
    "À ajouter",
    "<p>Batterie, chargeur de batterie, deux ou trois chargeurs et des billes. Un chargeur de 300 billes pour M4 électrique coûte environ 5 €. Le total complet est dans <a href=\"@guias/cuanto-cuesta-jugar-airsoft/\">combien coûte l'airsoft</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Quelle est la meilleure M4 d'airsoft pour débuter ?",
    "Une électrique de milieu de gamme, comme la G&G CM16 Raider ou la Specna Arms SA-E01 Edge. Les deux coûtent environ 140 euros."
   ],
   [
    "Une M4 à 100 euros, ça vaut le coup ?",
    "Oui, pour savoir si le loisir te plaît. Pour 40 euros de plus, G&G et Specna Arms ont meilleure réputation."
   ],
   [
    "Toutes les M4 d'airsoft prennent-elles les mêmes chargeurs ?",
    "Presque toutes les M4 électriques partagent leurs chargeurs. Celles à gaz non : chaque marque a les siens, même si certaines suivent le standard Tokyo Marui MWS."
   ],
   [
    "Quelle batterie pour une M4 d'airsoft ?",
    "En général une LiPo 7,4 V. Avant de passer à 11,1 V, assure-toi que la réplique est faite pour."
   ]
  ]
 },
 "airsoft-o-paintball": {
  "corto": "Lequel fait le plus mal, lequel coûte le plus et lequel te convient",
  "titulo": "Airsoft ou paintball : douleur, prix et différences",
  "h1": "Airsoft ou paintball : les différences et lequel choisir",
  "desc": "Airsoft et paintball comparés : munitions, énergie, douleur, prix et façon de jouer. Et la différence entre une réplique d'airsoft et une arme à air comprimé.",
  "lead": "Le paintball te marque de peinture, fait plus mal et convient à un anniversaire ou un enterrement de vie de garçon. L'airsoft utilise de petites billes en plastique et des répliques réalistes, et repose sur l'honnêteté du joueur touché.",
  "s": [
   [
    "Face à face",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">Airsoft</th><th scope=\"col\">Paintball</th></tr></thead><tbody><tr><th scope=\"row\">Munition</th><td>Bille en plastique ou biodégradable, en général 6 mm</td><td>Capsule de peinture, calibre .68 (environ 17 mm)</td></tr><tr><th scope=\"row\">Poids</th><td>0,20 à 0,45 g</td><td>Environ 3 g</td></tr><tr><th scope=\"row\">Maximum légal en Espagne</th><td>3,5 joules</td><td>16 joules</td></tr><tr><th scope=\"row\">Comment on sait que tu es touché</th><td>Tu le dis</td><td>La peinture se voit</td></tr><tr><th scope=\"row\">Apparence</th><td>Copie d'une vraie arme</td><td>Lanceur avec loader et bouteille d'air</td></tr><tr><th scope=\"row\">Capacité</th><td>20 à 300 ou plus par chargeur</td><td>Environ 200 dans le loader</td></tr></tbody></table></div><p>Les limites d'énergie viennent de l'arrêté espagnol qui couvre les deux sports. Les autres pays fixent les leurs, et les terrains descendent en général plus bas.</p>"
   ],
   [
    "Lequel fait le plus mal",
    "<p>Le paintball. RedWolf donne environ 12,5 joules pour une bille de paintball et 1,2 pour une d'airsoft, dix fois moins. Une bille d'airsoft pique en un point. Une bille de peinture cogne et laisse un bleu plus gros.</p><p>La protection des yeux est obligatoire dans les deux. On explique <a href=\"@guias/duele-el-airsoft/\">combien l'airsoft fait mal</a> selon la distance.</p>"
   ],
   [
    "Lequel coûte le plus",
    "<p>Pour une seule journée, ils se valent. Les annonces Yumping pour l'Espagne vues en décembre 2026 montrent du paintball dès 18 ou 25 € avec 100 ou 200 billes comprises, et de l'airsoft dès 25 € avec réplique de location.</p><p>Si tu joues souvent, l'airsoft revient moins cher. Une bouteille de 4 000 billes biodégradables (0,25 g) coûte environ 12 €. Au paintball, les 100 billes du prix d'entrée partent vite et ensuite tu paies les recharges.</p>"
   ],
   [
    "Comment on joue à chacun",
    "<ul><li><b>Paintball :</b> parties courtes, mouvements rapides, groupes d'amis. Le terrain te prête tout.</li><li><b>Airsoft :</b> parties plus longues, distances plus grandes et plus de matériel à toi. Ça va des manches rapides aux <a href=\"@guias/modos-de-juego-airsoft/\">milsims d'une journée</a>.</li></ul><p>L'airsoft a un problème que le paintball n'a pas : si quelqu'un n'annonce pas ses touches, il n'y a pas de peinture pour le prouver.</p>"
   ],
   [
    "Lequel choisir",
    "<ul><li>Dix amis pour une matinée sympa : paintball.</li><li>Tu aimes les répliques réalistes, le bricolage ou la tactique : airsoft.</li><li>La douleur t'inquiète : airsoft, en manches longues.</li><li>Tu ne fais pas confiance à l'honnêteté des gens : paintball.</li></ul><p>Le mieux est de louer une journée de chaque. Pour l'airsoft, regarde <a href=\"@guias/primera-partida-airsoft/\">quoi emporter à ta première partie</a>.</p>"
   ],
   [
    "Une réplique d'airsoft n'est pas une arme à air comprimé",
    "<p>Les carabines et pistolets à air comprimé tirent des plombs ou des billes en métal, en général de 4,5 mm (.177). Ils servent au tir sur cible et ne doivent jamais viser quelqu'un. Certains pistolets de 4,5 mm sont identiques à ceux d'airsoft, donc vérifie qu'il est écrit 6 mm.</p>"
   ]
  ],
  "faq": [
   [
    "Qu'est-ce qui fait le plus mal, airsoft ou paintball ?",
    "Le paintball. La bille pèse environ dix fois plus et porte plus d'énergie, donc les bleus sont plus gros."
   ],
   [
    "Airsoft ou paintball pour débuter ?",
    "Paintball pour un groupe qui joue une fois. Airsoft si tu cherches un loisir, parce que les munitions coûtent bien moins cher."
   ],
   [
    "Peut-on utiliser un masque de paintball en airsoft ?",
    "Beaucoup de terrains les acceptent, car ils sont faits pour des impacts plus forts. Demande au tien, et n'en utilise pas un dont l'écran est rayé ou a pris un choc."
   ]
  ],
  "nota": "Les prix sont ceux « à partir de » des sites de réservation. Demande au terrain ce qu'ils comprennent."
 },
 "cuanto-cuesta-jugar-airsoft": {
  "corto": "Une partie, le premier équipement et le coût par mois",
  "titulo": "Combien coûte l'airsoft ? Partie, premier équipement et suite",
  "h1": "Combien coûte l'airsoft ?",
  "desc": "Ce que coûte une partie d'airsoft avec location, un premier équipement complet à prix réels, et ce que tu dépenses ensuite en billes et en gaz.",
  "lead": "En Espagne, une partie avec réplique de location coûte en général 25 à 40 €. Ton premier équipement complet revient à environ 280 €, et ensuite tu paies surtout l'entrée au terrain et quelques billes.",
  "s": [
   [
    "Essayer une journée",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Option</th><th scope=\"col\">Prix vu</th><th scope=\"col\">Ce que tu as</th></tr></thead><tbody><tr><th scope=\"row\">Entrée avec ton matériel</th><td>Dès 10 €</td><td>La partie, sans matériel</td></tr><tr><th scope=\"row\">Avec réplique de location</th><td>Dès 25 €</td><td>Entrée et réplique</td></tr><tr><th scope=\"row\">Pack complet à Madrid</th><td>40 €</td><td>Réplique, gilet, combinaison, lunettes et 1 000 billes</td></tr></tbody></table></div><p>Ce sont des annonces Yumping pour l'Espagne vues en décembre 2026, les deux premières près de Barcelone. Chaque terrain fixe son prix. Demande si la protection et les billes sont comprises avant de réserver.</p>"
   ],
   [
    "Ton premier équipement",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Article</th><th scope=\"col\">Prix</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/g-g-cm16-raider/\">Réplique : G&amp;G CM16 Raider</a></th><td>141,71 €</td></tr><tr><th scope=\"row\"><a href=\"@p/bolle-chronosoft-bssi-black-frame-vented-tactical-goggles/\">Lunettes : Bollé Chronosoft</a></th><td>58,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/invader-gear-steel-half-face-mask/\">Bas de masque en grille</a></th><td>13,20 €</td></tr><tr><th scope=\"row\">Batterie LiPo 7,4 V</th><td>14,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/nimrod-e4-lipo-balance-charger/\">Chargeur LiPo</a></th><td>29,90 €</td></tr><tr><th scope=\"row\">Deux chargeurs de 300 billes</th><td>10,10 €</td></tr><tr><th scope=\"row\"><a href=\"@p/nimrod-0-25g-bio-bb-high-performance-4000rds/\">4 000 billes biodégradables, 0,25 g</a></th><td>12,35 €</td></tr><tr><th scope=\"row\"><b>Total</b></th><td><b>281,06 €</b></td></tr></tbody></table></div><p>Prix d'AirsoftZone, boutique avec laquelle on collabore, au 20 décembre 2026, sans la livraison. Vérifie que la batterie entre dans ta réplique et qu'elle a le même connecteur.</p><p>Mets ce que tu as déjà : chaussures montantes, pantalon long et sweat.</p>"
   ],
   [
    "Où économiser",
    "<ul><li><b>La réplique.</b> Les M4 commencent à 99,90 €. Regarde <a href=\"@guias/que-m4-airsoft-comprar/\">quelle M4 acheter</a>.</li><li><b>L'occasion,</b> si tu la vois tirer avant. Voici <a href=\"@guias/comprar-replica-airsoft-segunda-mano/\">quoi vérifier</a>.</li><li><b>Le camouflage.</b> Tu n'en as pas besoin pour commencer.</li></ul><p>Ne rogne pas sur les lunettes ni sur le chargeur de batterie. Les lunettes protègent tes yeux, et un mauvais chargeur peut abîmer une LiPo ou y mettre le feu.</p>"
   ],
   [
    "Ce que tu dépenses ensuite",
    "<ul><li><b>L'entrée au terrain</b> à chaque partie. C'est la plus grosse dépense.</li><li><b>Billes :</b> 1 000 en une matinée, environ 3 €.</li><li><b>Gaz :</b> une bouteille de 500 ml coûte 11,90 €, seulement si tu as une réplique à gaz.</li><li><b>Réparations :</b> un joint hop-up ou un ressort coûte quelques euros. Une gearbox neuve, c'est autre chose.</li><li><b>Essence :</b> la plupart des terrains sont hors des villes.</li></ul>"
   ],
   [
    "Ce qu'on oublie",
    "<ul><li>Les papiers. En Espagne, il faut une carte de ta mairie pour transporter la réplique, donc demande combien coûte la taxe.</li><li>Une housse pour transporter la réplique.</li><li>Les améliorations. Joue quelques mois avec tout d'origine avant de <a href=\"@guias/primeras-mejoras-replica-electrica/\">changer des pièces</a>.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Combien coûte une partie d'airsoft ?",
    "Dans les annonces espagnoles qu'on a vues, dès 10 euros avec ton matériel et 25 à 40 avec réplique de location."
   ],
   [
    "Combien coûte une réplique d'airsoft ?",
    "Les M4 électriques commencent à 100 euros et les pistolets à ressort à moins de 40. Pour bien débuter, prévois 130 à 200."
   ],
   [
    "L'airsoft est-il un loisir cher ?",
    "C'est le début qui coûte cher. Une fois que tu as le matériel, tu paies l'entrée, les trajets et quelques billes."
   ]
  ],
  "nota": "Les prix changent. On a mis la date pour que tu saches de quand ils sont."
 },
 "mejor-pistola-airsoft": {
  "corto": "AAP-01, Hi-Capa, Glock ou MK23 : laquelle et pour quoi",
  "titulo": "Meilleur pistolet airsoft qualité-prix : lequel acheter",
  "h1": "Le meilleur pistolet airsoft qualité-prix",
  "desc": "Quel pistolet airsoft acheter selon ton budget : AAP-01, Hi-Capa, Glock, MK23 ou électrique. Points forts, défauts et prix de chaque système.",
  "lead": "Pour la plupart des joueurs, c'est l'Action Army AAP-01 : environ 95 €, elle marche bien dès la sortie de la boîte et il existe des pièces pour tout. Si la fiabilité compte plus que le prix, regarde chez Tokyo Marui.",
  "s": [
   [
    "Six pistolets que les joueurs recommandent",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Pistolet</th><th scope=\"col\">Système</th><th scope=\"col\">Le mieux</th><th scope=\"col\">Le moins bien</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/action-army-aap-01-assassin/\">Action Army AAP-01</a></th><td>Gaz blowback</td><td>Pas cher, avec énormément de pièces</td><td>Le marteau s'use</td></tr><tr><th scope=\"row\"><a href=\"@p/tokyo-marui-hi-capa-5-1/\">Tokyo Marui Hi-Capa 5.1</a></th><td>Gaz blowback</td><td>Doux et le plus facile à personnaliser</td><td>La culasse en plastique souffre au green gas</td></tr><tr><th scope=\"row\"><a href=\"@p/tokyo-marui-glock-17-gen-4/\">Tokyo Marui Glock 17 Gen 4</a></th><td>Gaz blowback</td><td>L'un des plus fiables, même par temps froid</td><td>Culasse en plastique</td></tr><tr><th scope=\"row\"><a href=\"@p/tokyo-marui-mk23-socom/\">Tokyo Marui MK23</a></th><td>Gaz, culasse fixe</td><td>Très silencieux et précis</td><td>Le hop-up est pénible à régler</td></tr><tr><th scope=\"row\"><a href=\"@p/kj-works-cz-p-09/\">KJ Works CZ P-09</a></th><td>Gaz ou CO2</td><td>La version métal plaît à ses propriétaires</td><td>Certains chargeurs fuient</td></tr><tr><th scope=\"row\"><a href=\"@p/cyma-cm127-aep/\">Cyma CM127</a></th><td>Électrique (AEP)</td><td>Pas besoin de gaz et petit prix</td><td>Aucun recul</td></tr></tbody></table></div><p>Tu veux une forme de Glock ? On a <a href=\"@guias/que-glock-airsoft-comprar/\">un guide rien que pour ça</a>. Et si tu prends l'AAP-01, regarde <a href=\"@guias/mejoras-aap-01/\">quoi améliorer en premier</a>.</p>"
   ],
   [
    "Gaz, CO2, électrique ou ressort : combien ça coûte",
    "<p>Le système change plus un pistolet que la marque. Voici les moins chers de chaque type chez la boutique avec laquelle on collabore :</p><ul><li><b>Ressort, dès 16 €.</b> Tu armes la culasse à chaque tir. Parfait pour tirer chez soi, trop juste en partie.</li><li><b>Électrique (AEP), dès 42 €.</b> Il marche sur batterie, donc le froid le gêne moins. Les Cyma coûtent de 63 à 90 €.</li><li><b>CO2, dès 52 €.</b> Il tire plus fort et supporte mieux le froid. Passe-le au chrono avant de l'emmener sur un terrain.</li><li><b>Gaz blowback, dès 62 €.</b> La culasse bouge à chaque tir. Les WE en métal commencent à 97 €.</li></ul><p class=\"s\">Prix d'AirsoftZone au 20 décembre 2026. Ils changent souvent : regarde celui du jour sur chaque fiche.</p>"
   ],
   [
    "Avant de payer",
    "<ul><li><b>La limite de ton terrain.</b> Certains pistolets au CO2 sont trop puissants en intérieur. Convertis les FPS en joules avec <a href=\"@guias/calculadora-fps-julios-airsoft/\">la calculatrice</a>.</li><li><b>Les chargeurs.</b> Regarde combien coûte un chargeur de plus et si on en trouve. L'AAP-01 prend ceux de type Glock Tokyo Marui.</li><li><b>Le gaz.</b> Les Marui sont prévus pour un gaz doux. On explique ici <a href=\"@guias/gas-airsoft-green-gas-co2-frio/\">quel gaz utiliser et ce que change le froid</a>.</li><li><b>Si tu en as besoin.</b> Tu n'as pas encore de réplique principale ? <a href=\"@guias/que-replica-de-airsoft-comprar-para-empezar/\">Commence par là</a>.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Quel est le meilleur pistolet airsoft qualité-prix ?",
    "L'Action Army AAP-01, à environ 95 euros. Prévois de changer le marteau tôt ou tard."
   ],
   [
    "Quel est le pistolet airsoft le plus fiable ?",
    "Les joueurs citent sans cesse Tokyo Marui, surtout le Glock 17 et le Hi-Capa 5.1. Ils sont plus chers et leur culasse est en plastique."
   ],
   [
    "Les pistolets WE sont-ils bons ?",
    "Les avis sont partagés. Ils sont en métal et pas chers, mais certains joueurs racontent des pannes par temps froid et d'autres en sont contents."
   ],
   [
    "Gaz ou CO2 pour un pistolet airsoft ?",
    "Le CO2 tire plus fort et supporte mieux le froid. Le gaz ménage le pistolet et risque moins de dépasser la limite du terrain."
   ]
  ],
  "nota": "La sélection est la nôtre, à partir de ce que disent joueurs et acheteurs dans les sources ; de certains fils, on n'a pu lire que des extraits. On n'a pas essayé tous ces pistolets. AirsoftZone est une boutique partenaire."
 },
 "mejores-marcas-airsoft": {
  "corto": "Tokyo Marui, VFC, G&G, Specna, Cyma… : laquelle pour quoi",
  "titulo": "Meilleures marques airsoft : laquelle choisir",
  "h1": "Les meilleures marques airsoft et ce que chacune fait bien",
  "desc": "Quelle marque airsoft choisir : Tokyo Marui, VFC, GHK, G&G, Specna Arms, Cyma, Krytac, LCT ou WE. Le bon et le moins bon de chacune selon les joueurs.",
  "lead": "Aucune marque n'est la meilleure partout. Tokyo Marui est le nom qui revient le plus quand on parle de fiabilité. Pour une première électrique pas chère, Cyma ou Specna Arms. Pour du gaz réaliste, VFC ou GHK.",
  "s": [
   [
    "Quelle marque regarder selon ton besoin",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Tu cherches</th><th scope=\"col\">Regarde</th><th scope=\"col\">Pourquoi</th></tr></thead><tbody><tr><th scope=\"row\">Ta première électrique</th><td>Specna Arms, Cyma, G&amp;G</td><td>Bien équipées pour moins de 200 €</td></tr><tr><th scope=\"row\">Une électrique qui dure</th><td>Krytac, Tokyo Marui</td><td>Bonne réputation d'origine, à un prix plus élevé</td></tr><tr><th scope=\"row\">Une AK</th><td>Cyma, LCT, E&amp;L</td><td>Cyma pour le prix ; LCT et E&amp;L pour le bois et l'acier</td></tr><tr><th scope=\"row\">Un fusil à gaz</th><td>Tokyo Marui (MWS), VFC, GHK</td><td>Le MWS pour la fiabilité ; VFC et GHK pour le réalisme</td></tr><tr><th scope=\"row\">Un pistolet</th><td>Tokyo Marui, Action Army</td><td>Les Marui tombent rarement en panne ; l'AAP-01 coûte environ 95 €</td></tr><tr><th scope=\"row\">Un sniper</th><td>Silverback, Novritsch, Tokyo Marui</td><td>Les deux premières presque prêtes à jouer ; le VSR-10 comme base à améliorer</td></tr></tbody></table></div>"
   ],
   [
    "Le bon et le moins bon de chacune",
    "<ul><li><b>Tokyo Marui.</b> Ça marche dès la sortie de la boîte et les pièces ne manquent pas. En échange, peu de puissance et beaucoup de plastique.</li><li><b>VFC.</b> Des extérieurs parmi les plus réussis, sous licence officielle. Sur les internes, les avis divergent.</li><li><b>GHK.</b> Du gaz solide et réaliste. Dans un fil récent, un joueur trouve que le contrôle qualité a baissé.</li><li><b>G&amp;G.</b> Très répandue pour débuter. Certains la trouvent maintenant trop chère pour ce qu'elle offre.</li><li><b>Specna Arms.</b> Beaucoup d'équipement pour le prix. La finition varie d'un exemplaire à l'autre.</li><li><b>Cyma.</b> Ses AK en métal ont très bonne réputation. Ses M4 convainquent moins.</li><li><b>Krytac.</b> Bonne gearbox et bonne finition. Certains la trouvent chère.</li><li><b>WE.</b> Un catalogue gaz énorme et des prix bas. C'est aussi la plus critiquée pour l'usure.</li></ul>"
   ],
   [
    "Les marques avec le plus de tests sur ce site",
    "<p>On a compté les répliques de chaque marque dans le catalogue et leurs tests en vidéo :</p><div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Marque</th><th scope=\"col\">Répliques</th><th scope=\"col\">Tests vidéo</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@marca/tokyo-marui/\">Tokyo Marui</a></th><td>84</td><td>155</td></tr><tr><th scope=\"row\"><a href=\"@marca/vfc/\">VFC</a></th><td>50</td><td>176</td></tr><tr><th scope=\"row\"><a href=\"@marca/novritsch/\">Novritsch</a></th><td>27</td><td>59</td></tr><tr><th scope=\"row\"><a href=\"@marca/g-g/\">G&amp;G</a></th><td>334</td><td>56</td></tr><tr><th scope=\"row\"><a href=\"@marca/we/\">WE</a></th><td>95</td><td>56</td></tr><tr><th scope=\"row\"><a href=\"@marca/cyma/\">Cyma</a></th><td>167</td><td>45</td></tr><tr><th scope=\"row\"><a href=\"@marca/double-eagle/\">Double Eagle</a></th><td>20</td><td>45</td></tr><tr><th scope=\"row\"><a href=\"@marca/lancer-tactical/\">Lancer Tactical</a></th><td>19</td><td>35</td></tr><tr><th scope=\"row\"><a href=\"@marca/specna-arms/\">Specna Arms</a></th><td>39</td><td>34</td></tr><tr><th scope=\"row\"><a href=\"@marca/ghk/\">GHK</a></th><td>11</td><td>31</td></tr></tbody></table></div><p class=\"s\">Comptage du 28 décembre 2026. Plus de vidéos ne veut pas dire meilleure marque : tu as juste plus à regarder avant d'acheter.</p>"
   ],
   [
    "Ce que la marque ne te dit pas",
    "<ul><li><b>Le nom sur la boîte est parfois une licence.</b> Il existe par exemple des Glock Umarex fabriqués par VFC.</li><li><b>Tout change d'un modèle à l'autre.</b> Lis les défauts du tien dans <a href=\"@merece-la-pena/\">Ça vaut le coup ?</a></li><li><b>Les pièces comptent plus que le logo.</b> Regarde <a href=\"@compatibilidades/\">lesquelles sont compatibles</a> avant de choisir.</li><li><b>Tu hésites encore ?</b> Le <a href=\"@tu-replica/\">test en sept questions</a> te propose trois modèles.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Quelle est la meilleure marque d'airsoft ?",
    "Pour la fiabilité, la réponse la plus fréquente est Tokyo Marui. Sinon ça dépend : Cyma et Specna Arms pour le prix, VFC et GHK pour le gaz réaliste."
   ],
   [
    "Quelle marque airsoft a le meilleur rapport qualité-prix ?",
    "En électrique, avec un petit budget, Cyma et Specna Arms sont les plus recommandées."
   ],
   [
    "VFC est-elle une bonne marque ?",
    "Oui pour la finition et le réalisme. Les joueurs ne sont pas d'accord sur la fiabilité des internes."
   ],
   [
    "Quelle marque airsoft pour débuter ?",
    "Specna Arms, Cyma ou G&G. Toutes trois ont des M4 électriques à moins de 200 euros et des pièces faciles à trouver."
   ]
  ],
  "nota": "Ce sont les avis de joueurs et d'une boutique, pas des essais de notre part. De certains fils, on n'a pu lire que des extraits. Aucune marque n'a payé pour figurer ici."
 }
};
