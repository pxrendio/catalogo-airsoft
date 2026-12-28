// Guías en alemán. Mismos campos que `en` en datos/guias.js y datos/guias.js y datos/guias-mas.js.
window.IDIOMAS.de.guias = {
 "airsoft-legal-espana-tarjeta-de-armas": {
  "corto": "Was das spanische Gesetz sagt, Karte A oder B und ab welchem Alter",
  "titulo": "Ist Airsoft in Spanien legal? Waffenkarte und Joule-Grenzen",
  "h1": "Ist Airsoft in Spanien legal? Waffenkarte, Alter und Joule",
  "desc": "Airsoft ist in Spanien legal. Die Grenze von 3,5 Joule, wann du die spanische Waffenkarte brauchst, Karte A oder B, Mindestalter und wo man sie beantragt.",
  "lead": "Ja, Airsoft ist in Spanien legal. Die Replika darf höchstens 3,5 Joule haben, und um sie außer Haus zu tragen und zu benutzen, brauchst du eine Waffenkarte deiner Gemeinde. Federdruck läuft über Karte B, Vollautomatik über Karte A.",
  "s": [
   [
    "In diesem Ratgeber geht es nur um Spanien",
    "<p>Alles Folgende ist spanisches Recht und gilt nicht in anderen Ländern. Für deins öffne die <a href=\"@normas/\">Airsoft-Gesetze nach Land</a>.</p>"
   ],
   [
    "Welche Grenzen das Gesetz setzt",
    "<p>Die spanische Orden INT/2860/2012 legt fest, was eine Airsoft-Replika ist. Sie muss alle drei Punkte erfüllen:</p><ul><li><b>Energie:</b> höchstens 3,5 Joule an der Mündung.</li><li><b>BB-Gewicht:</b> höchstens 0,45 Gramm.</li><li><b>BB-Durchmesser:</b> höchstens 8 Millimeter.</li></ul><p>Das ist die gesetzliche Grenze. Jedes Spielfeld setzt seine eigene, fast immer niedriger, und die zählt am Spieltag. Deine FPS kannst du mit dem <a href=\"@guias/calculadora-fps-julios-airsoft/\">Rechner</a> in Joule umrechnen.</p>"
   ],
   [
    "Karte A oder Karte B",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">Karte A</th><th scope=\"col\">Karte B</th></tr></thead><tbody><tr><th scope=\"row\">Kategorie</th><td>4.ª, 1</td><td>4.ª, 2</td></tr><tr><th scope=\"row\">Replikas</th><td>Vollautomatische sowie halbautomatische und Repetier-Replikas mit Gas</td><td>Federdruck-Replikas und einschüssige Gas-Replikas</td></tr><tr><th scope=\"row\">Wie viele</th><td>Bis zu 6</td><td>Unbegrenzt</td></tr><tr><th scope=\"row\">Gültigkeit</th><td>5 Jahre</td><td>Unbefristet</td></tr></tbody></table></div><p>Die Gemeinde kann die Zahl der Replikas und die Gültigkeitsdauer herabsetzen. Schau auf die Kategorie in den Papieren deiner Replika, denn die zählt.</p>"
   ],
   [
    "Wo du sie beantragst und was verlangt wird",
    "<p>Du beantragst sie bei der Gemeinde, in der du wohnst, und der Bürgermeister erteilt sie. Die Unterlagen sind je nach Ort verschieden, also schau zuerst auf die Website deiner Gemeinde. Zwei Beispiele:</p><ul><li><b>Saragossa</b> vergibt höchstens drei Karten pro Person.</li><li><b>Almería</b> verlangt laut dem Behördenratgeber Papelea einen Ausweis, ein Führungszeugnis, ein medizinisch-psychologisches Attest, die Rechnung der Replika und ein Dokument eines Büchsenmachers mit Marke, Modell, Nummer und Kategorie.</li></ul><p>Heb die Rechnung und die mitgelieferten Papiere der Replika immer auf.</p>"
   ],
   [
    "Wenn du in einer anderen Gemeinde spielst",
    "<p>Laut der spanischen Waffenverordnung gilt die Karte nur in der Gemeinde, die sie erteilt, und Saragossa bestätigt das auf seiner Website. Wenn du woanders spielst, frag das Spielfeld oder die dortige Gemeinde, was du brauchst. Transportier die Replika entladen, in der Tasche und mit der Karte.</p>"
   ]
  ],
  "faq": [
   [
    "Brauche ich in Spanien eine Karte, um eine Replika zu Hause zu haben?",
    "Die Verordnung verlangt die Karte, um die Replika außer Haus zu tragen und zu benutzen. Die Gemeinde Saragossa erklärt, dass der Kauf allein sie nicht zur Pflicht macht, der Transport und die Nutzung bei einer genehmigten Aktivität aber schon."
   ],
   [
    "Ab welchem Alter bekommt man die spanische Airsoft-Karte?",
    "Für Karte A musst du mindestens 14 sein. Bei Minderjährigen kann die Gemeinde die Erlaubnis der Eltern oder Erziehungsberechtigten verlangen."
   ],
   [
    "Wie viel Joule darf eine Airsoft-Replika in Spanien haben?",
    "Höchstens 3,5 Joule an der Mündung, mit BBs bis 0,45 Gramm. Spielfelder setzen meist niedrigere Grenzen."
   ]
  ],
  "nota": "Das ist eine Zusammenfassung zur Orientierung, keine Rechtsberatung. Im Zweifel gelten das BOE (das spanische Amtsblatt) und deine Gemeinde."
 },
 "calculadora-fps-julios-airsoft": {
  "corto": "FPS in Joule umrechnen, mit jedem BB-Gewicht",
  "titulo": "Airsoft-Rechner: FPS in Joule (mit Tabelle)",
  "h1": "Airsoft-Rechner für FPS in Joule",
  "desc": "Rechne die FPS deiner Replika je nach BB-Gewicht in Joule um und sieh, wie viel FPS das mit anderen BBs sind. Mit Tabelle und dem Limit in Spanien.",
  "lead": "Gib die FPS vom Chrono und das Gewicht der BB ein, mit der du gemessen hast. Zum Vergleich: 350 FPS mit einer 0,20-g-BB sind 1,14 Joule.",
  "s": [
   [
    "Berechne deine Joule",
    "<form class=\"calc-fps\" id=\"calc-fps\"><label>FPS <input name=\"fps\" type=\"number\" inputmode=\"decimal\" min=\"50\" max=\"900\" value=\"350\"></label><label>BB-Gewicht <select name=\"g\"><option value=\"0.12\">0,12 g</option><option value=\"0.2\" selected>0,20 g</option><option value=\"0.23\">0,23 g</option><option value=\"0.25\">0,25 g</option><option value=\"0.28\">0,28 g</option><option value=\"0.3\">0,30 g</option><option value=\"0.32\">0,32 g</option><option value=\"0.36\">0,36 g</option><option value=\"0.4\">0,40 g</option><option value=\"0.43\">0,43 g</option><option value=\"0.45\">0,45 g</option></select></label><output aria-live=\"polite\"><b>1,14 J</b></output></form>"
   ],
   [
    "Tabelle FPS in Joule",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">FPS</th><th scope=\"col\">0,20 g</th><th scope=\"col\">0,25 g</th><th scope=\"col\">0,28 g</th><th scope=\"col\">0,30 g</th><th scope=\"col\">0,36 g</th><th scope=\"col\">0,43 g</th></tr></thead><tbody><tr><th scope=\"row\">250</th><td>0,58 J</td><td>0,73 J</td><td>0,81 J</td><td>0,87 J</td><td>1,05 J</td><td>1,25 J</td></tr><tr><th scope=\"row\">280</th><td>0,73 J</td><td>0,91 J</td><td>1,02 J</td><td>1,09 J</td><td>1,31 J</td><td>1,57 J</td></tr><tr><th scope=\"row\">300</th><td>0,84 J</td><td>1,05 J</td><td>1,17 J</td><td>1,25 J</td><td>1,51 J</td><td>1,80 J</td></tr><tr><th scope=\"row\">330</th><td>1,01 J</td><td>1,26 J</td><td>1,42 J</td><td>1,52 J</td><td>1,82 J</td><td>2,18 J</td></tr><tr><th scope=\"row\">350</th><td>1,14 J</td><td>1,42 J</td><td>1,59 J</td><td>1,71 J</td><td>2,05 J</td><td>2,45 J</td></tr><tr><th scope=\"row\">370</th><td>1,27 J</td><td>1,59 J</td><td>1,78 J</td><td>1,91 J</td><td>2,29 J</td><td>2,73 J</td></tr><tr><th scope=\"row\">400</th><td>1,49 J</td><td>1,86 J</td><td>2,08 J</td><td>2,23 J</td><td>2,68 J</td><td>3,20 J</td></tr><tr><th scope=\"row\">450</th><td>1,88 J</td><td>2,35 J</td><td>2,63 J</td><td>2,82 J</td><td>3,39 J</td><td>4,04 J</td></tr><tr><th scope=\"row\">500</th><td>2,32 J</td><td>2,90 J</td><td>3,25 J</td><td>3,48 J</td><td>4,18 J</td><td>4,99 J</td></tr><tr><th scope=\"row\">550</th><td>2,81 J</td><td>3,51 J</td><td>3,93 J</td><td>4,22 J</td><td>5,06 J</td><td>6,04 J</td></tr></tbody></table></div><p>Such die Zeile mit den FPS vom Chrono und die Spalte mit der BB, die du benutzt hast.</p>"
   ],
   [
    "Wie viel FPS dieselbe Energie mit einer anderen BB sind",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Joule</th><th scope=\"col\">0,20 g</th><th scope=\"col\">0,25 g</th><th scope=\"col\">0,28 g</th><th scope=\"col\">0,30 g</th><th scope=\"col\">0,36 g</th><th scope=\"col\">0,43 g</th></tr></thead><tbody><tr><th scope=\"row\">1,00 J</th><td>328</td><td>293</td><td>277</td><td>268</td><td>245</td><td>224</td></tr><tr><th scope=\"row\">1,14 J</th><td>350</td><td>313</td><td>296</td><td>286</td><td>261</td><td>239</td></tr><tr><th scope=\"row\">1,50 J</th><td>402</td><td>359</td><td>340</td><td>328</td><td>299</td><td>274</td></tr><tr><th scope=\"row\">2,00 J</th><td>464</td><td>415</td><td>392</td><td>379</td><td>346</td><td>316</td></tr><tr><th scope=\"row\">2,50 J</th><td>519</td><td>464</td><td>438</td><td>424</td><td>387</td><td>354</td></tr><tr><th scope=\"row\">3,50 J</th><td>614</td><td>549</td><td>519</td><td>501</td><td>457</td><td>419</td></tr></tbody></table></div><p>Die Zeile mit 3,5 J ist das gesetzliche Maximum in Spanien. Andere Länder haben andere Werte: Such deins in den <a href=\"@normas/\">Airsoft-Gesetzen nach Land</a>. Spielfelder erlauben meist weniger.</p>"
   ],
   [
    "So wird gerechnet",
    "<p>Joule = ½ × BB-Gewicht in Kilo × Geschwindigkeit in Metern pro Sekunde zum Quadrat. Um FPS in Meter pro Sekunde umzurechnen, multiplizier mit 0,3048.</p><p>Mit schwereren BBs geben manche Replikas mehr Joule ab als mit 0,20 g, weil sie die Luft besser nutzen. Das nennt man „Joule Creep“. Miss immer mit der BB, mit der du spielen willst.</p>"
   ]
  ],
  "faq": [
   [
    "Wie viel Joule sind 350 FPS?",
    "Mit einer 0,20-g-BB sind 350 FPS 1,14 Joule. Mit einer 0,25-g-BB sind dieselben 350 FPS 1,42 Joule."
   ],
   [
    "Wie viel FPS sind 1 Joule?",
    "Mit einer 0,20-g-BB ist 1 Joule etwa 328 FPS. Mit 0,25 g sind es 293 und mit 0,28 g 277."
   ],
   [
    "Wie hoch ist die gesetzliche Joule-Grenze für Airsoft?",
    "Das hängt vom Land ab. In Spanien sind es 3,5 Joule, etwa 614 FPS mit einer 0,20-g-BB. Die Grenze deines Spielfelds liegt fast sicher niedriger."
   ]
  ]
 },
 "que-peso-de-bolas-airsoft-usar": {
  "corto": "0,20, 0,25, 0,28 oder schwerer, je nach Leistung",
  "titulo": "Welches BB-Gewicht für Airsoft: 0,20, 0,25 oder 0,28",
  "h1": "Welches BB-Gewicht soll ich nehmen?",
  "desc": "Tabelle, um Airsoft-BBs mit 0,20, 0,25, 0,28 g oder mehr nach FPS und Joule deiner Replika zu wählen, und was sich mit schwereren BBs ändert.",
  "lead": "Für die meisten elektrischen Replikas und Pistolen fang mit 0,25 g an. Hat deine Replika über 1 Joule oder spielst du draußen, probier 0,28 g. Sniper nehmen 0,40 g und mehr.",
  "s": [
   [
    "BB-Gewicht nach Leistung",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">BB</th><th scope=\"col\">FPS (mit 0,20 g)</th><th scope=\"col\">Joule</th></tr></thead><tbody><tr><th scope=\"row\">0,25 g</th><td>230–330</td><td>0,5–1,0</td></tr><tr><th scope=\"row\">0,28 g</th><td>330–400</td><td>1,0–1,5</td></tr><tr><th scope=\"row\">0,30 g</th><td>360–400</td><td>1,2–1,5</td></tr><tr><th scope=\"row\">0,36 g</th><td>400–470</td><td>1,5–2,0</td></tr><tr><th scope=\"row\">0,40 g</th><td>430–520</td><td>1,7–2,5</td></tr><tr><th scope=\"row\">0,43 g</th><td>450–520</td><td>1,9–2,5</td></tr><tr><th scope=\"row\">0,46 g*</th><td>490–700</td><td>2,2–4,5</td></tr></tbody></table></div><p>Das sind die Richtwerte von Novritsch. *In Spanien darf die BB höchstens 0,45 g wiegen und die Replika höchstens 3,5 Joule haben, deshalb ist die letzte Zeile dort nicht erlaubt. Prüf die Grenze in <a href=\"@normas/\">deinem Land</a>.</p>"
   ],
   [
    "Was sich mit schwereren BBs ändert",
    "<ul><li><b>Schwerer:</b> fliegt stabiler, der Wind lenkt sie weniger ab, und auf Distanz ist der Streukreis enger. Sie braucht länger bis zum Ziel.</li><li><b>Leichter:</b> verlässt den Lauf schneller, ist auf kurze Distanz gut und billiger. Auf Distanz weicht sie früher ab.</li></ul><p>Wenn du das Gewicht wechselst, musst du <a href=\"@guias/como-regular-el-hop-up/\">das Hop-up neu einstellen</a>. Schafft es deine Replika nicht, die BB anzuheben, nimm leichtere.</p>"
   ],
   [
    "Vor dem Kauf",
    "<ul><li>Schau, welche BBs dein Spielfeld erlaubt: Viele begrenzen das Gewicht oder verlangen biologisch abbaubare.</li><li>Kauf eine kleine Tüte von zwei Gewichten und probier sie in deiner Replika.</li><li>Benutz keine BBs vom Boden: Sie können die Replika verklemmen oder beschädigen.</li></ul><p>Hier sind die <a href=\"@c/bolas-gas-y-consumibles/\">BBs und Verbrauchsmaterialien im Katalog</a>.</p>"
   ]
  ],
  "faq": [
   [
    "BBs mit 0,20 oder 0,25 g?",
    "0,25 g für fast alles: Sie kommt besser mit Wind klar und streut weniger. Heb dir 0,20 g für drinnen, schwache Replikas und das Chrono auf."
   ],
   [
    "Welche BBs für eine Gaspistole?",
    "0,25 g passt für die meisten. Hebt sie die BB leicht an, probier 0,28 g."
   ],
   [
    "Welche BBs nimmt ein Airsoft-Sniper?",
    "Meist 0,40 oder 0,43 g. In Spanien ist das gesetzliche Maximum 0,45 g."
   ]
  ]
 },
 "bateria-airsoft-7-4-o-11-1-mosfet": {
  "corto": "Welcher zu deiner Replika passt und wozu ein Mosfet da ist",
  "titulo": "Airsoft-Akku: 7,4 oder 11,1 V? Wann ein Mosfet sinnvoll ist",
  "h1": "Airsoft-Akku: 7,4 oder 11,1 V? Brauche ich ein Mosfet?",
  "desc": "Welcher Akku in deine elektrische Replika kommt: LiPo 7,4 V, LiPo 11,1 V oder NiMH. Was Teile verschleißt, was ein Mosfet macht und wie du sicher lädst.",
  "lead": "Ist deine Replika ab Werk unverändert, nimm einen LiPo mit 7,4 V. Einer mit 11,1 V bringt mehr Feuerrate und einen schnelleren Abzug, verschleißt die Teile aber schneller. Nimm ihn nur, wenn der Hersteller es erlaubt und du ein Mosfet hast.",
  "s": [
   [
    "Schneller Vergleich",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">NiMH 9.6 V</th><th scope=\"col\">LiPo 7.4 V</th><th scope=\"col\">LiPo 11.1 V</th></tr></thead><tbody><tr><th scope=\"row\">Ansprechverhalten</th><td>Normal</td><td>Gut</td><td>Sehr schnell</td></tr><tr><th scope=\"row\">Verschleiß</th><td>Niedrig</td><td>Niedrig</td><td>Hoch</td></tr><tr><th scope=\"row\">Mosfet</th><td>Nicht nötig</td><td>Empfohlen</td><td>Ja</td></tr><tr><th scope=\"row\">Pflege</th><td>Wenig</td><td>LiPo-Ladegerät</td><td>LiPo-Ladegerät</td></tr><tr><th scope=\"row\">Für wen</th><td>Wer es einfach haben will</td><td>Fast alle</td><td>Dafür gebaute Replikas</td></tr></tbody></table></div>"
   ],
   [
    "Was ein Mosfet macht",
    "<p>Ohne Mosfet fließt der ganze Motorstrom durch die Abzugskontakte. Bei hoher Spannung funken sie und verbrennen, und eines Tages schießt die Replika nicht mehr. Mit Mosfet läuft nur ein kleines Signal über den Abzug, und der Strom geht direkt zum Motor.</p><p>Es verstärkt die Gearbox <b>nicht</b>. Auch mit Mosfet belastet ein 11,1-V-Akku Ritzel, Zahnräder und Piston stark.</p>"
   ],
   [
    "Was du vor dem Kauf prüfst",
    "<ol><li><b>Dass er passt.</b> Miss den Platz: Das ist der häufigste Fehler.</li><li><b>Den Stecker.</b> Tamiya oder Deans (T). Er muss zu dem deiner Replika passen.</li><li><b>Die Spannung,</b> die der Hersteller erlaubt. „LiPo ready“ heißt nicht, dass sie 11,1 V aushält.</li><li><b>Die mAh</b> sagen, wie lange er hält. Über die Leistung sagen sie nichts.</li></ol><p>Sieh dir die <a href=\"@c/baterias-y-cargadores-de-bateria/\">Akkus im Katalog</a> und die <a href=\"@c/piezas-internas/\">Innenteile</a> an.</p>"
   ],
   [
    "Sicher laden",
    "<ul><li>Nimm immer ein LiPo-Ladegerät mit Balancer und steck den kleinen Stecker ein.</li><li>Lass ihn nicht unbeaufsichtigt laden.</li><li>Ist er aufgebläht oder eingedellt, benutz ihn nicht.</li><li>Steck ihn nach dem Spielen von der Replika ab.</li><li>Wenn du wochenlang nicht spielst, lagere ihn halb geladen, mit dem „Storage“-Modus des Ladegeräts.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Kann ich einen 11,1-V-Akku in eine unveränderte Replika setzen?",
    "Nur, wenn der Hersteller sagt, dass sie ihn verträgt. Sonst nimm 7,4 V: Das funktioniert gut und verschleißt die Teile viel weniger."
   ],
   [
    "Was ist ein Mosfet bei Airsoft?",
    "Eine Platine, die den starken Strom von den Abzugskontakten nimmt und direkt zum Motor schickt. Sie schützt die Kontakte und verbessert das Ansprechverhalten."
   ],
   [
    "Ist LiPo oder NiMH besser?",
    "Ein LiPo mit 7,4 V spricht besser an und braucht weniger Platz. NiMH verzeiht mehr Nachlässigkeit. Für den Anfang gehen beide."
   ]
  ]
 },
 "como-regular-el-hop-up": {
  "corto": "Was es ist und wie du es in fünf Minuten einstellst",
  "titulo": "Airsoft-Hop-up: was es ist und wie man es einstellt",
  "h1": "Hop-up: was es ist und wie du es einstellst",
  "desc": "Das Hop-up gibt der BB Drall, damit sie weiter fliegt. Wie du es einstellst, was bei steigender oder fallender BB hilft und welche Teile du tauschst.",
  "lead": "Das Hop-up ist ein Gummi, das die BB streift und ihr Rückwärtsdrall gibt, damit sie gerader und weiter fliegt. Es stimmt, wenn die BB flach fliegt und erst am Ende leicht steigt, kurz bevor sie fällt.",
  "s": [
   [
    "Einstellen, Schritt für Schritt",
    "<ol><li>Setz die Schutzbrille auf und such einen sicheren Ort mit mindestens 30 oder 40 freien Metern.</li><li>Lade die BB, mit der du spielen willst. Wechselst du das Gewicht, musst du es wiederholen.</li><li>Dreh das Hop-up ganz heraus. Die BB fällt dann früh.</li><li>Dreh es Stück für Stück auf und schieß nach jedem Klick mehrmals in Semi.</li><li>Steigt die BB zu stark, geh einen Klick zurück.</li><li>Hör auf, wenn sie flach fliegt und erst am Ende leicht steigt.</li></ol>"
   ],
   [
    "Was dir deine Schüsse sagen",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Was du siehst</th><th scope=\"col\">Was nicht stimmt</th><th scope=\"col\">Was tun</th></tr></thead><tbody><tr><th scope=\"row\">Die BB fällt sofort</th><td>Zu wenig Hop-up</td><td>Einen Klick mehr</td></tr><tr><th scope=\"row\">Die BB steigt in den Himmel</th><td>Zu viel Hop-up</td><td>Einen Klick weniger</td></tr><tr><th scope=\"row\">Manche steigen, manche fallen</th><td>Gummi schmutzig oder verschlissen, oder schlechte BBs</td><td>Lauf reinigen und andere BBs probieren</td></tr><tr><th scope=\"row\">Selbst am Maximum hebt sie nicht an</th><td>BB zu schwer</td><td>Leichtere nehmen oder das Gummi wechseln</td></tr><tr><th scope=\"row\">Sie zieht immer zu einer Seite</th><td>Gummi verdreht oder schlecht eingesetzt</td><td>Zerlegen und neu einsetzen</td></tr></tbody></table></div>"
   ],
   [
    "Wo das Rad sitzt",
    "<p>Bei den meisten elektrischen M4 hinter dem Auswurffenster: Zieh am Ladehebel, dann siehst du es. Bei vielen Pistolen musst du den Schlitten zurückziehen oder abnehmen. Bei anderen, wie der <a href=\"@p/novritsch-ssp28/\">SSP28</a>, stellst du es von oben mit einem Schlüssel ein. Findest du es nicht, schau in die Anleitung.</p>"
   ],
   [
    "Wenn es nicht weiter geht",
    "<p>Zuerst tauscht man Gummi und Nub, die sind billig. Prüf vor dem Bestellen, ob sie zu deiner Replika passen: Hier sind die <a href=\"@c/hop-up-y-canones-internos/\">Gummis und Läufe im Katalog</a>. Unsicher bei der BB? Schau, <a href=\"@guias/que-peso-de-bolas-airsoft-usar/\">welches Gewicht du nimmst</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Was ist das Hop-up bei Airsoft?",
    "Ein Gummi in der Replika, das die BB oben streift und ihr Rückwärtsdrall gibt. Dieser Drall hält sie länger in der Luft."
   ],
   [
    "Wie oft muss ich das Hop-up einstellen?",
    "Jedes Mal, wenn du das BB-Gewicht wechselst. Prüf es auch zu Spielbeginn, denn Kälte und Wärme verstellen es."
   ],
   [
    "Bringt das Hop-up mehr Leistung?",
    "Nein. Es bringt mehr nutzbare Reichweite, weil die BB später fällt, aber sie verlässt den Lauf nicht mit mehr Kraft."
   ]
  ]
 },
 "que-replica-de-airsoft-comprar-para-empezar": {
  "corto": "Elektrisch, Gas, Federdruck oder HPA und was du zuerst kaufst",
  "titulo": "Welche Airsoft zum Einstieg: AEG, Gas oder HPA",
  "h1": "Welche Airsoft-Replika kaufe ich zuerst?",
  "desc": "Die Unterschiede zwischen elektrischen (AEG), Gas- (GBB), Federdruck- und HPA-Replikas, welche zum Einstieg passt und was du fürs erste Spiel brauchst.",
  "lead": "Zum Einstieg empfehlen wir eine elektrische (AEG): Sie läuft mit Akku, hängt weder von Gas noch vom Wetter ab und ist günstig im Betrieb. Bevor du etwas kaufst, leih dir auf einem Spielfeld etwas aus und probier ein Spiel.",
  "s": [
   [
    "AEG, GBB, Federdruck oder HPA",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Art</th><th scope=\"col\">Funktionsweise</th><th scope=\"col\">Das Gute</th><th scope=\"col\">Das Schlechte</th></tr></thead><tbody><tr><th scope=\"row\">AEG</th><td>Akku und Motor</td><td>Einfach, günstig im Betrieb, viele BBs</td><td>Wenig Rückstoß</td></tr><tr><th scope=\"row\">GBB</th><td>Gas, mit Rückstoß</td><td>Am realistischsten</td><td>Mag keine Kälte, teure Magazine</td></tr><tr><th scope=\"row\">Federdruck</th><td>Von Hand gespannt</td><td>Einfach und zuverlässig</td><td>Ein Schuss nach dem anderen</td></tr><tr><th scope=\"row\">HPA</th><td>Luft aus einer Flasche</td><td>Sehr gleichmäßig</td><td>Teuer und mit Schlauch</td></tr></tbody></table></div><p>Du kannst sie nach Typ ansehen: <a href=\"@c/fusiles-de-asalto/aeg/\">elektrische Gewehre</a>, <a href=\"@c/fusiles-de-asalto/gbb/\">Gasgewehre</a>, <a href=\"@c/pistolas/\">Pistolen</a> und <a href=\"@c/dmr-y-francotirador/\">Scharfschützengewehre</a>.</p>"
   ],
   [
    "Wofür du zuerst Geld ausgibst",
    "<ol><li><b>Schutz.</b> Eine für Airsoft gemachte Brille oder Maske, die Treffer aushält. Spar hier nicht. Sieh dir <a href=\"@c/gafas-y-mascaras/\">Schutzbrillen und Masken</a> an.</li><li><b>Stiefel,</b> die den Knöchel stützen.</li><li><b>Die Replika.</b></li><li><b>Zwei oder drei Magazine extra,</b> eher als eine teurere Replika.</li><li><b>Ein Akku und ein gutes Ladegerät.</b> Wir erklären, <a href=\"@guias/bateria-airsoft-7-4-o-11-1-mosfet/\">welchen Akku du nimmst</a>.</li></ol>"
   ],
   [
    "So wählst du das Modell",
    "<ul><li><b>Wo spielst du?</b> Drinnen etwas Kurzes. Im Wald ein normales Gewehr.</li><li><b>Gibt es Ersatzteile?</b> Teile für M4 und AK findest du überall. Sieh dir die <a href=\"@compatibles/m4-aeg/\">passenden Teile für M4</a> an.</li><li><b>Was geht kaputt?</b> Lies vor dem Bezahlen über die Probleme in <a href=\"@merece-la-pena/\">Lohnt es sich?</a></li></ul><p>Fang nicht als Sniper an: In dieser Rolle sind die Leute am schnellsten frustriert. Sollen wir dir drei Modelle vorschlagen? Mach den <a href=\"@tu-replica/\">Test mit sieben Fragen</a>.</p>"
   ],
   [
    "Die Papiere",
    "<p>Jedes Land hat eigene Regeln zu Alter, Leistung und Erlaubnis: Prüf deins in den <a href=\"@normas/\">Airsoft-Gesetzen nach Land</a>. In Spanien brauchst du eine Karte deiner Gemeinde, um die Replika außer Haus zu tragen und zu benutzen. Alles dazu steht in <a href=\"@guias/airsoft-legal-espana-tarjeta-de-armas/\">Airsoft-Recht in Spanien</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Was ist zum Einstieg besser, AEG oder GBB?",
    "Eine AEG. Sie ist einfacher zu bedienen, Magazine kosten weniger, und im Winter funktioniert sie genauso gut. Eine GBB macht beim Schießen mehr Spaß, verlangt aber mehr Geld und Pflege."
   ],
   [
    "Was brauche ich für mein erstes Spiel?",
    "Airsoft-Schutzbrille oder Maske, lange Kleidung und Stiefel. Die Replika kannst du auf vielen Spielfeldern leihen."
   ],
   [
    "Kaufe ich zuerst die Pistole oder das Gewehr?",
    "Das Gewehr. Damit kannst du das ganze Spiel spielen, die Pistole ist ein Extra."
   ]
  ],
  "nota": "Die Empfehlungen in diesem Ratgeber sind unsere Meinung."
 },
 "gafas-airsoft-antivaho": {
  "corto": "Auf welche Kennzeichnung du achtest und was gegen Beschlagen hilft",
  "titulo": "Airsoft-Brille ohne Beschlagen: welche und welche Norm",
  "h1": "Airsoft-Brillen, die nicht beschlagen: so wählst du aus",
  "desc": "Welche Airsoft-Brillen am wenigsten beschlagen: Doppelscheibe, Lüfter oder Gitter. Was EN 166 F, B und A bedeuten und was Brillenträger tun können.",
  "lead": "Such eine geschlossene Brille mit Doppelscheibe (Thermo) und Kennzeichnung EN 166 B. Beschlägt sie trotzdem, hilft ein Lüfter am besten. Unfehlbar ist keine: Auch wie viel du schwitzt und welche Maske du darunter trägst, zählt.",
  "s": [
   [
    "Zuerst der Schutz: was EN 166 bedeutet",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Kennung</th><th scope=\"col\">Prüfgeschwindigkeit</th><th scope=\"col\">Energie</th><th scope=\"col\">Für Airsoft</th></tr></thead><tbody><tr><th scope=\"row\">F</th><td>45 m/s</td><td>0,87 J</td><td>Knapp: unter vielen Replikas</td></tr><tr><th scope=\"row\">B</th><td>120 m/s</td><td>6,2 J</td><td>Die empfehlen wir</td></tr><tr><th scope=\"row\">A</th><td>190 m/s</td><td>15,5 J</td><td>Mehr als genug</td></tr></tbody></table></div><p>Geprüft wird mit einer 6-mm-Stahlkugel von 0,86 Gramm. Der Buchstabe ist in Scheibe oder Rahmen graviert. Steht dort nur „EN 166“ ohne Buchstaben, weißt du nicht, welchen Aufprall sie aushält.</p><p>Weitere gute Zeichen sind <b>Z87+</b> (mit Pluszeichen, denn die Prüfung ohne ist schwächer), <b>MIL-PRF-32432</b> und <b>ASTM F2879</b>, die für Airsoft gemacht ist. Vergleich mit den Joule deines Spielfelds im <a href=\"@guias/calculadora-fps-julios-airsoft/\">Rechner</a>.</p>"
   ],
   [
    "Welcher Typ am wenigsten beschlägt",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Art</th><th scope=\"col\">Beschlag</th><th scope=\"col\">Nachteil</th></tr></thead><tbody><tr><th scope=\"row\">Einfache Scheibe mit Antibeschlag-Schicht</th><td>Hält eine Weile</td><td>Die Schicht nutzt sich ab und verkratzt, wenn du nass reibst</td></tr><tr><th scope=\"row\">Doppelscheibe (Thermo)</th><td>Deutlich besser</td><td>Braucht Belüftung; Wasser zwischen den Scheiben geht schwer raus</td></tr><tr><th scope=\"row\">Mit Lüfter</th><td>Laut mehreren Spielern am wirksamsten</td><td>Teurer und braucht Batterien</td></tr><tr><th scope=\"row\">Gitter</th><td>Beschlägt nicht</td><td>Du siehst schlechter, und BB-Splitter können durchkommen</td></tr><tr><th scope=\"row\">Paintball-Vollmaske</th><td>Sehr wenig</td><td>Klobig, und die Replika lässt sich schwer anlegen</td></tr></tbody></table></div><p>Beim Gitter sind sich die Spieler uneinig: Manche tragen es seit Jahren ohne Probleme, andere würden es nie benutzen, weil es meist keine Norm hat und eine BB am Metall zersplittern kann. Wir empfehlen eine Scheibe.</p>"
   ],
   [
    "Warum sie beschlagen und was hilft",
    "<p>Warme, feuchte Luft vom Gesicht trifft auf eine kältere Scheibe und kondensiert. Der Reihe nach, von kostenlos bis teuer:</p><ol><li><b>Prüf die untere Maske.</b> Viele leiten den Atem nach oben, direkt in die Brille. Probier eine andere oder einen Schlauchschal.</li><li><b>Zieh dich dünner an.</b> Weniger Schweiß, weniger Beschlag.</li><li><b>Beweg dich.</b> Beim Gehen kommt Luft rein, und sie wird klar.</li><li><b>Antibeschlag-Tücher.</b> Sie helfen, bei viel Schweiß wird die Scheibe am Ende aber trüb.</li><li><b>Doppelscheibe.</b></li><li><b>Ein Lüfter,</b> eingebaut oder nachgerüstet.</li></ol><p>Nimm die Brille auf dem Spielfeld nie ab, um sie zu putzen. Geh in die Safe Zone.</p>"
   ],
   [
    "Wenn du Brillenträger bist",
    "<ul><li><b>Korrektureinsatz:</b> ein kleiner Rahmen, der innen sitzt. Er muss zu deinem Modell gehören, wie der für die <a href=\"@p/swisseye-f-tac-goggle-smoke-orange-clear/\">SwissEye F-Tac</a>.</li><li><b>Überbrille (OTG):</b> Prüf, dass sie nicht auf die Bügel drückt und deine Gläser nicht berührt.</li><li><b>Kontaktlinsen:</b> am bequemsten, wenn du sie schon trägst.</li></ul><p>Deine Alltagsbrille schützt nicht: Du brauchst immer etwas darüber.</p>"
   ],
   [
    "Pflege",
    "<ul><li>Ist sie nass, tupf sie mit Mikrofaser trocken. Nicht reiben.</li><li>Kein Alkohol und keine Lösungsmittel: Sie greifen die Antibeschlag-Schicht an.</li><li>Verstau sie nicht feucht in einem geschlossenen Etui.</li><li>Tausch sie aus, wenn die Scheibe einen Riss oder eine deutliche Trefferspur hat.</li></ul><p>Sieh dir alle <a href=\"@c/gafas-y-mascaras/\">Schutzbrillen und Masken im Katalog</a> an.</p>"
   ]
  ],
  "faq": [
   [
    "Welche Airsoft-Brillen beschlagen nicht?",
    "Keine ist zu 100 % beschlagfrei. Am wenigsten beschlagen die mit Lüfter, danach Doppelscheiben mit guter Belüftung. Gitter beschlägt nicht, schützt aber schlechter vor BB-Splittern."
   ],
   [
    "Reicht eine Brille nach EN 166 F für Airsoft?",
    "F wird mit 0,87 Joule geprüft, weniger als viele Replikas haben. Besser ist EN 166 B, geprüft mit etwa 6,2 Joule."
   ],
   [
    "Kann ich eine Sonnen- oder Arbeitsschutzbrille nehmen?",
    "Sonnenbrille nein. Arbeitsschutzbrille nur, wenn die Kennzeichnung für Aufprall reicht und sie an den Seiten gut schließt. Durch Lücken können Abpraller eindringen."
   ],
   [
    "Kann man mit Korrekturbrille Airsoft spielen?",
    "Ja, aber immer mit Schutz darüber oder einem Korrektureinsatz in der Airsoft-Brille."
   ]
  ],
  "nota": "Dass wir eine Scheibe mit EN 166 B empfehlen, ist unsere Meinung. Wir haben keine dieser Brillen im Labor getestet. Prüf auch, welchen Schutz dein Spielfeld verlangt."
 },
 "mejores-replicas-airsoft-calidad-precio": {
  "corto": "Specna, Cyma oder G&G: was du unter 200 € kaufst",
  "titulo": "Airsoft mit gutem Preis-Leistungs-Verhältnis (unter 200 €)",
  "h1": "Airsoft-Replikas mit dem besten Preis-Leistungs-Verhältnis",
  "desc": "Welche Airsoft-Replika unter 200 € kaufen: Specna Arms, Cyma oder G&G. Vor- und Nachteile laut Spielern, mit Preisen.",
  "lead": "Unter 200 € empfehlen Spieler meist drei Wege: eine M4 von Specna Arms, eine M4 von G&G oder eine Metall-AK von Cyma. Als Pistole die AAP-01. Such dir zuerst die Form aus, die dir gefällt, denn die Unterschiede sind klein.",
  "s": [
   [
    "Schneller Vergleich",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Replika</th><th scope=\"col\">Preis</th><th scope=\"col\">Größter Vorteil</th><th scope=\"col\">Größter Nachteil</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/cyma-cm513-m4/\">Cyma CM513 (M4)</a></th><td>99,90 €</td><td>Der günstigste Einstieg</td><td>Cymas M4 kommen schlechter an als die AKs</td></tr><tr><th scope=\"row\"><a href=\"@p/g-g-cm16-raider/\">G&amp;G CM16 Raider</a></th><td>141,71 €</td><td>Gleichmäßigere Fertigung</td><td>Älteres Hop-up, das sich von selbst verstellen kann</td></tr><tr><th scope=\"row\"><a href=\"@p/specna-arms-sa-e01-edge/\">Specna Arms SA-E01 Edge</a></th><td>142,75 €</td><td>Viel Ausstattung fürs Geld</td><td>2021 Klagen über die Qualitätskontrolle</td></tr><tr><th scope=\"row\"><a href=\"@p/cyma-cm047c-ak74-black-full-metal/\">Cyma CM047C (AK74)</a></th><td>163,90 €</td><td>Aus Metall, mit gutem Ruf</td><td>Schwerer als eine Kunststoff-M4</td></tr><tr><th scope=\"row\"><a href=\"@p/cyma-cm032-m14/\">Cyma CM032 (M14)</a></th><td>181,90 €</td><td>Hohe Reichweite ab Werk, laut zwei Besitzern</td><td>Lang und schwer</td></tr><tr><th scope=\"row\"><a href=\"@p/action-army-aap-01-assassin/\">Action Army AAP-01</a></th><td>94,90 €</td><td>Die Pistole mit den meisten Teilen</td><td>Der Hammer verschleißt</td></tr></tbody></table></div><p class=\"s\">Preise von AirsoftZone, einem Shop, mit dem wir zusammenarbeiten, vom 20. Dezember 2026. Sie ändern sich oft, also schau auf der Produktseite nach dem heutigen.</p>"
   ],
   [
    "Specna Arms, Cyma oder G&G?",
    "<ul><li><b>Specna Arms.</b> Du bekommst mehr fürs selbe Geld. Die <a href=\"@p/specna-arms-sa-c02-core/\">Core</a>-Reihe hat ein Dreh-Hop-up und Federschnellwechsel, laut einem Spieler, der sie zerlegt hat. Der häufigste Kritikpunkt: Manche sind besser verarbeitet als andere.</li><li><b>Cyma.</b> Die Metall-AKs (die CM.04x) werden von der Marke am meisten empfohlen. Sie hat sich in den letzten Jahren stark verbessert.</li><li><b>G&amp;G.</b> Die M4 haben den Ruf, gut aus dem Werk zu kommen. Dafür haben die einfachen CM16 ein älteres, weniger genaues Hop-up.</li></ul><p>Fast alles, was wir gelesen haben, stammt aus britischen Foren von 2021 bis 2025. Das sind Meinungen von Spielern, wir haben die Replikas nicht selbst getestet.</p>"
   ],
   [
    "Was du wirklich ausgibst",
    "<p>Der Preis der Replika ist nicht alles. Rechne auch mit:</p><ul><li><b>Schutzbrille oder Maske.</b> Als Erstes. Lies, <a href=\"@guias/gafas-airsoft-antivaho/\">wie du sie auswählst</a>.</li><li><b>Akku und LiPo-Ladegerät.</b> Spar nicht am Ladegerät: Die billigsten können einen tief entladenen Akku womöglich nicht retten. Wir helfen dir beim <a href=\"@guias/bateria-airsoft-7-4-o-11-1-mosfet/\">Akku</a>.</li><li><b>Ein oder zwei weitere Magazine.</b></li><li><b>BBs</b> mit 0,25 g oder mehr.</li></ul>"
   ],
   [
    "Wenn du zwischen zwei ähnlichen schwankst",
    "<ol><li><b>Nimm die, die dir gefällt.</b> Die wirst du auch wirklich mitnehmen.</li><li><b>Schau auf die Magazine.</b> Die für M4 und AK gibt es überall.</li><li><b>Schau auf die Ersatzteile</b> bei <a href=\"@compatibles/m4-aeg/\">passende Teile für M4</a>.</li><li><b>Lies über die Probleme</b> in <a href=\"@merece-la-pena/\">Lohnt es sich?</a></li><li><b>Denk an Gebrauchtes.</b> Lass sie dir beim Schießen zeigen und frag nach den Papieren.</li></ol><p>Immer noch unsicher? Der <a href=\"@tu-replica/\">Test mit sieben Fragen</a> nennt dir drei Modelle.</p>"
   ]
  ],
  "faq": [
   [
    "Welche Airsoft-Replika hat das beste Preis-Leistungs-Verhältnis?",
    "Für die meisten eine elektrische M4 von Specna Arms oder G&G oder eine Metall-AK von Cyma. Alle drei gibt es unter 200 Euro."
   ],
   [
    "Ist Specna Arms eine gute Marke?",
    "Für den Preis ja: Spieler loben, was alles serienmäßig dabei ist. Am häufigsten kritisieren sie, dass die Qualität von Stück zu Stück etwas schwankt."
   ],
   [
    "Ist Cyma eine gute Marke?",
    "Die Metall-AKs haben für ihren Preis einen sehr guten Ruf. Bei den M4 gehen die Meinungen auseinander, auch wenn die neueren besser geworden sind."
   ],
   [
    "Welche Airsoft-Pistole hat das beste Preis-Leistungs-Verhältnis?",
    "Die Action Army AAP-01 gehört zu den meistempfohlenen: Sie kostet rund 95 Euro, und es gibt sehr viele Teile. Rechne damit, früher oder später den Hammer zu tauschen."
   ]
  ],
  "nota": "Die Auswahl stammt von uns und beruht auf dem, was Spieler in den Quellen sagen. Wir haben nicht alle Modelle ausprobiert. AirsoftZone ist ein Partnershop, und manche Shop-Links können Affiliate-Links sein, aber die Replikas haben wir selbst ausgesucht."
 },
 "francotirador-airsoft-barato": {
  "corto": "Was du kaufst, was du tauschst und was es wirklich kostet",
  "titulo": "Günstiges Airsoft-Sniper: welches kaufen und verbessern",
  "h1": "Günstiges Airsoft-Sniper: welches lohnt sich",
  "desc": "Das beste günstige Airsoft-Sniper zum Einstieg: Cyma CM.701, T11 oder TAC-41. Was du zuerst tauschst, was es wirklich kostet und wie viel FPS du brauchst.",
  "lead": "Zum Ausprobieren ohne große Kosten nimm das Cyma CM.701: Es liegt bei rund 120 € und nimmt viele VSR-10-Teile. Ein günstiges Gewehr ab Werk schießt aber kaum weiter als eine gute AEG. Den Unterschied machen Hop-up und schwere BBs, viel mehr als die FPS.",
  "s": [
   [
    "Was du mit deinem Budget kaufst",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Replika</th><th scope=\"col\">Preis</th><th scope=\"col\">Für wen</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/cyma-cm701-vsr-10-bolt-action-sniper-rifle/\">Cyma CM.701</a></th><td>119,90 €</td><td>Ausprobieren, ob es dir gefällt, und nach und nach verbessern</td></tr><tr><th scope=\"row\"><a href=\"@p/action-army-aac-t11-short-bolt-action-sniper-rifle/\">Action Army T11 kurz</a></th><td>209,90 €</td><td>Etwas mehr ausgeben und den 90-Grad-Abzug serienmäßig haben</td></tr><tr><th scope=\"row\"><a href=\"@p/novritsch-ssg10-a3/\">Novritsch SSG10 A3</a></th><td>Siehe Produktseite</td><td>Spielen, fast ohne etwas zu ändern</td></tr><tr><th scope=\"row\"><a href=\"@p/silverback-tac-41/\">Silverback TAC-41</a></th><td>Siehe Produktseite</td><td>Wer schon weiß, dass das sein Ding ist</td></tr></tbody></table></div><p class=\"s\">Preise von AirsoftZone, einem Shop, mit dem wir zusammenarbeiten, vom 20. Dezember 2026.</p><p>In den Foren wird auch das JG BAR-10 oft empfohlen. Es nimmt VSR-10-Teile, und sein Zylinder hält gut. Die Well MB-03 sind günstig, aber mehrere Teile sind herstellereigen und erschweren das Aufrüsten.</p>"
   ],
   [
    "Warum das VSR-10",
    "<p>Es ist das System mit den meisten Ersatzteilen. Fängst du mit einem kompatiblen an, kannst du gekaufte Teile auch nach einem Gewehrwechsel weiter nutzen. „Kompatibel“ gilt nicht immer vollständig, also prüf jedes Teil für dein genaues Modell.</p><p>Das Original ist das <a href=\"@p/tokyo-marui-vsr-10-pro-sniper/\">Tokyo Marui VSR-10</a>, sehr gut verarbeitet und ab Werk schwach.</p>"
   ],
   [
    "Was du tauschst und in welcher Reihenfolge",
    "<ol><li><b>Schwere BBs.</b> 0,40 g oder mehr, bis zur Grenze deines Landes (0,45 g in Spanien). Das ist die günstigste Änderung.</li><li><b>Hop-up-Gummi</b> (ab etwa 5 €), und stell es in Ruhe ein. Lies, <a href=\"@guias/como-regular-el-hop-up/\">wie das geht</a>.</li><li><b>Hop-up-Kammer</b> (27 bis 60 €). Sie hebt die schwere BB jedes Mal gleich an.</li><li><b>Innenlauf</b> und Distanzstücke, damit er nicht wackelt.</li><li><b>Feder, Piston und Abzug.</b> Zuletzt und zusammen: Mit starker Feder leiden die Serienteile. Für das CM.701 gibt es ein <a href=\"@p/cyma-cm701-upgrade-piston-spring-spring-guide-kit/\">Set aus Feder, Piston und Federführung</a> (34,90 €).</li></ol><p>Alles dazu findest du unter <a href=\"@c/hop-up-y-canones-internos/\">Hop-up und Läufe</a> und <a href=\"@c/piezas-internas/\">Innenteile</a>.</p>"
   ],
   [
    "Wie viel FPS brauche ich?",
    "<p>Weniger, als du denkst. Ein Spieler mit zwei stark umgebauten Gewehren fasst es so zusammen: Das Hop-up entscheidet, die FPS ändern fast nichts. Miss in Joule und mit der BB, mit der du spielst.</p><p>Das Gesetz setzt ein Maximum (3,5 Joule in Spanien, schau nach <a href=\"@normas/\">deinem Land</a>), aber das Spielfeld hat sein eigenes und verlangt meist eine <b>Mindestschussdistanz</b>. Frag, bevor du eine Feder kaufst, und nutz den <a href=\"@guias/calculadora-fps-julios-airsoft/\">Rechner</a>.</p>"
   ],
   [
    "Was du vor dem Einstieg wissen solltest",
    "<ul><li><b>Du brauchst eine Pistole,</b> wenn sie nah dran sind.</li><li><b>Das Zielfernrohr kostet extra</b> bei vielen Modellen.</li><li><b>An manchen Tagen gibst du drei Schüsse ab.</b> Geduld und Tarnung zählen mehr als Treffsicherheit.</li><li><b>Das Aufrüsten kostet mehr als das Gewehr.</b> Wenn du nur Reichweite willst, kommt eine gut eingestellte AEG nah heran und schießt viel mehr.</li></ul><p>In Spanien fällt ein Federdruckgewehr in die Kategorie 4.ª, 2, also läuft es über <a href=\"@guias/airsoft-legal-espana-tarjeta-de-armas/\">Karte B</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Welches günstige Airsoft-Sniper ist das beste?",
    "Zum Einstieg das Cyma CM.701: Es liegt bei rund 120 Euro und nimmt viele VSR-10-Teile. Kannst du etwa 210 Euro ausgeben, schau dir das Action Army T11 an."
   ],
   [
    "Wie weit schießt ein Airsoft-Scharfschützengewehr?",
    "Das hängt vor allem von Hop-up und BB ab. Ein Spieler mit stark verbessertem VSR und 0,48-g-BBs spricht von etwa 75 Metern effektiver Reichweite. Diese BB ist in Spanien nicht legal, und ein günstiges Gewehr ab Werk bleibt deutlich darunter."
   ],
   [
    "Ist es eine gute Idee, als Sniper anzufangen?",
    "Wir empfehlen es nicht. Am Anfang ist es frustrierend, und das Aufrüsten ist teuer. Fang besser mit einem elektrischen Gewehr an."
   ],
   [
    "Welche Karte braucht ein Airsoft-Scharfschützengewehr in Spanien?",
    "Bei Federdruck Karte B. Deine Gemeinde stellt sie aus."
   ]
  ],
  "nota": "Auswahl und Reihenfolge sind unsere Meinung auf Basis der Quellen. AirsoftZone ist ein Partnershop, und manche Shop-Links können Affiliate-Links sein."
 },
 "mejoras-aap-01": {
  "corto": "Was du zuerst tauschst, mit Teilen und Preisen",
  "titulo": "AAP-01-Upgrades: was du zuerst tauschst, mit Preisen",
  "h1": "AAP-01-Upgrades: was du zuerst tauschst",
  "desc": "Die besten Upgrades für die Action Army AAP-01 der Reihe nach: Gummi und Hop-up, Stahlhammer, Lauf, Short Stroke und Schaft. Mit Teilen und Preisen.",
  "lead": "Fang mit dem Hop-up-Gummi an, das bringt fürs wenigste Geld am meisten. Danach der Stahlhammer, weil der serienmäßige verschleißt. Der Rest hängt davon ab, ob du Präzision, Feuerrate oder einen Karabiner willst.",
  "s": [
   [
    "Empfohlene Reihenfolge",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Upgrade</th><th scope=\"col\">Wozu</th><th scope=\"col\">Preis</th></tr></thead><tbody><tr><th scope=\"row\">1. Hop-up-Gummi</th><td>Streut weniger und hebt schwerere BBs an</td><td>Ab 5 €</td></tr><tr><th scope=\"row\">2. <a href=\"@p/action-army-aap01-tm-g18c-cnc-steel-hammer/\">Stahlhammer</a></th><td>Damit sie dich nicht im Stich lässt</td><td>28,90 €</td></tr><tr><th scope=\"row\">3. <a href=\"@p/action-army-aap01-hop-up-chamber/\">Hop-up-Kammer</a></th><td>Feinere Einstellung</td><td>44,90 €</td></tr><tr><th scope=\"row\">4. <a href=\"@p/tti-airsoft-6-03-129mm-inner-barrel-for-aap01/\">6.03-Lauf, 129 mm</a></th><td>Etwas gleichmäßiger</td><td>19,90 €</td></tr><tr><th scope=\"row\">5. <a href=\"@p/tti-airsoft-cnc-short-stroke-kit-for-aap01/\">Short-Stroke-Kit</a></th><td>Mehr Feuerrate und weniger Gas pro Schuss</td><td>12,90 €</td></tr></tbody></table></div><p class=\"s\">Preise von AirsoftZone, einem Shop, mit dem wir zusammenarbeiten, vom 20. Dezember 2026.</p><p>Tausch ein Teil, teste es und mach dann das nächste. Tauschst du fünf auf einmal und etwas klappt nicht, weißt du nicht, woran es liegt.</p>"
   ],
   [
    "Wenn du Präzision willst",
    "<p>Ein neues Gummi und eine Hop-up-Kammer. Die serienmäßige Einstellung ist umständlich, weil du die Pistole dafür zerlegen musst. <b>TDC</b>-Kammern stellst du von oben ein, wie diese von <a href=\"@p/tti-airsoft-aap01-aap01c-one-piece-full-cnc-tdc-hop-up-unit/\">TTI für AAP-01 und AAP-01C</a> (58,90 €).</p><p>Den Lauf heb dir für später auf: Ohne gutes Hop-up merkst du ihn kaum.</p>"
   ],
   [
    "Wenn sie halten soll",
    "<p>Der serienmäßige Hammer ist die Schwachstelle, vor allem bei Dauerfeuer. Du kannst warten, bis er ausfällt, oder ihn vorher tauschen. Sieh dir auch das <a href=\"@p/tti-airsoft-aap01-tm-g18c-stainless-steel-hammer-set/\">komplette Set aus Edelstahl</a> (44,90 €) an. Gib Fett auf reibende Metallteile und Silikon auf die Dichtungen.</p>"
   ],
   [
    "Wenn du Feuerrate willst",
    "<p>Ein Short Stroke verkürzt den Weg des Verschlusses. Meist gehört eine stärkere Rückholfeder dazu. Übertreibst du es, bleibt die Pistole nach der letzten BB womöglich nicht mehr offen und führt schlecht zu.</p><p>Bevor du sie erhöhst: Mit Dauerfeuer ist das Magazin im Nu leer. Frag auch, ob dein Spielfeld es erlaubt.</p>"
   ],
   [
    "Wenn du einen Karabiner willst",
    "<ul><li><a href=\"@p/action-army-aap01-folding-stock/\">Klappschaft</a> (41,90 €): hilft am meisten beim Zielen.</li><li><a href=\"@p/tti-airsoft-ar-stock-adapter-for-aap01/\">Adapter für AR-Schäfte</a> (69,90 €).</li><li>Komplettes <a href=\"@p/tti-airsoft-pcc-kit-for-aap01/\">PCC-Kit</a> (196,90 €): mehr als die Pistole, also überleg es dir.</li></ul><p>Die ganze Liste bestätigter Teile steht auf <a href=\"@p/action-army-aap-01-assassin/\">der Seite der AAP-01</a>.</p>"
   ],
   [
    "AAP-01 oder AAP-01C?",
    "<p>Einige Teile passen nicht an beide. Die Black-Mamba-Body-Kits zum Beispiel sind nur für die AAP-01. Prüf immer, ob dein Modell angegeben ist.</p><p>Beide nehmen Gasmagazine für Glocks nach Tokyo-Marui-Standard. Die der GHK-Glocks passen nicht.</p>"
   ]
  ],
  "faq": [
   [
    "Was tausche ich an der AAP-01 zuerst?",
    "Das Hop-up-Gummi. Es kostet etwa 5 Euro und verbessert den Streukreis am meisten. Danach kommt der Stahlhammer."
   ],
   [
    "Welche Magazine nimmt die AAP-01?",
    "Gasmagazine für Glocks nach Tokyo-Marui-Standard. Die der GHK-Glocks funktionieren nicht."
   ],
   [
    "Lohnt es sich, die AAP-01 aufzurüsten?",
    "Gummi und Hammer ja. Willst du mehr ausgeben, als die Pistole kostet, überleg, ob eine andere Replika sinnvoller ist."
   ],
   [
    "Welche Waffenkarte braucht die AAP-01 in Spanien?",
    "Sie schießt vollautomatisch und fällt in Spanien deshalb in Kategorie 4.ª, 1, also Karte A. Prüf es in den Papieren deiner Pistole."
   ]
  ],
  "nota": "Die Kompatibilität stammt aus den Angaben der Shops, wir haben nicht alle Teile selbst verbaut. Die Reihenfolge ist unsere Meinung. AirsoftZone ist ein Partnershop, und manche Shop-Links können Affiliate-Links sein."
 },
 "primera-partida-airsoft": {
  "corto": "Was du mitbringst, was man dich fragt und wie der Tag abläuft",
  "titulo": "Dein erstes Airsoft-Spiel: was du mitbringst und was dich erwartet",
  "h1": "Dein erstes Airsoft-Spiel: was du mitbringst und was dich erwartet",
  "desc": "Welche Kleidung und Schutzausrüstung du zum ersten Airsoft-Spiel mitbringst, wie Chrono und Safe Zone funktionieren und was du bei einem Treffer machst.",
  "lead": "Buche auf einem Feld, das Ausrüstung verleiht, und bring lange Kleidung, Stiefel und Wasser mit. Auf den Augenschutz kannst du nicht verzichten: Du setzt ihn auf, bevor du die Safe Zone verlässt, und behältst ihn auf, bis du zurück bist.",
  "s": [
   [
    "Bevor du losfährst",
    "<p>Schreib dem Feld ein paar Tage vorher und frag:</p><ul><li>Ob sie Replikas und Schutzausrüstung verleihen und was im Preis enthalten ist.</li><li>Welche Joule-Grenze und welche BBs gelten, falls du deine eigene Replika mitbringst.</li><li>Welches Mindestalter gilt und ob unter 18-Jährige ein unterschriebenes Formular brauchen.</li><li>Ob es etwas zu essen gibt. Viele Spiele dauern den ganzen Vormittag.</li></ul>"
   ],
   [
    "Was du anziehst",
    "<ul><li><b>Augen:</b> dichte Schutzbrille oder eine Maske, die für Airsoft gemacht ist. Eine Sonnenbrille reicht nicht. Schau dir die <a href=\"@c/gafas-y-mascaras/\">Brillen und Masken</a> im Katalog an.</li><li><b>Mund:</b> eine untere Gesichtsmaske aus Gitter oder Stoff. Zahnersatz ist teuer.</li><li><b>Füße:</b> Stiefel, die den Knöchel stützen. Umknicken ist wahrscheinlicher als ein unglücklicher Treffer.</li><li><b>Hände und Körper:</b> dünne Handschuhe, lange Ärmel, lange Hose. Tarnkleidung brauchst du am ersten Tag nicht.</li><li><b>In den Rucksack:</b> viel Wasser, Essen, Wechselkleidung, Pflaster und ein rotes Tuch.</li></ul>"
   ],
   [
    "Wie der Tag abläuft",
    "<ol><li><b>Anmeldung.</b> Du unterschreibst ein Formular und bekommst ein Team.</li><li><b>Chrono.</b> Das Personal misst die Energie jeder Replika. Liegt deine darüber, bleibt sie draußen.</li><li><b>Sicherheitseinweisung.</b> Hör bis zum Ende zu, denn jedes Feld hat eigene Regeln.</li><li><b>Spiele,</b> meist kurz, mit Pausen dazwischen.</li><li><b>Safe Zone.</b> Du gehst mit entnommenem Magazin, leerer Kammer und gesicherter Replika hinein. Nur dort darf die Brille ab.</li></ol>"
   ],
   [
    "Wenn du getroffen wirst",
    "<p>Heb die Hand, ruf „Hit“, zeig dein rotes Tuch und geh so raus, wie man es dir erklärt hat. Wer raus ist, redet nicht und verrät keine Gegner.</p><p>Airsoft lebt davon, dass alle ihre Treffer selbst ansagen. Wenn du unsicher bist, sag ihn an. Wenn du glaubst, dass jemand seine nicht ansagt, sag einem Marshal Bescheid und spiel weiter.</p>"
   ],
   [
    "Häufige Fehler am ersten Tag",
    "<ul><li>Zehn Minuten sprinten und danach keine Kraft mehr haben.</li><li>Hinter derselben Deckung bleiben, obwohl man dich gesehen hat.</li><li>Allein losziehen. Bleib bei jemandem mit Erfahrung und sag, dass es dein erstes Spiel ist.</li><li>Mit einer neuen Replika kommen, die du nie getestet hast. Leih dir erst eine und mach dann unseren <a href=\"@tu-replica/\">Test mit sieben Fragen</a>.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Tut Airsoft weh?",
    "Es zwickt, vor allem aus der Nähe und auf nackter Haut. Durch lange Kleidung fühlt es sich wie ein Kneifen an und kann ein paar Tage lang eine Spur hinterlassen."
   ],
   [
    "Kann ich allein zu meinem ersten Spiel gehen?",
    "Ja. Bei offenen Spielen werden die Teams vor Ort eingeteilt. Sag dem Personal, dass du neu bist."
   ],
   [
    "Brauche ich in Spanien eine Karte, wenn ich leihe?",
    "Die spanische Karte gilt für eine Replika, die du außerhalb deiner Wohnung mitführst und benutzt. Eine Leihreplika gehört dem Feld, also frag dort, was du brauchst."
   ]
  ],
  "nota": "Regeln und Preise sind je nach Feld verschieden. Wenn hier etwas anders steht, als dein Feld es sagt, richte dich nach dem Feld."
 },
 "modos-de-juego-airsoft": {
  "corto": "Domination, Capture the Flag, CQB, Milsim und Speedsoft",
  "titulo": "Airsoft-Spielmodi: CQB, Milsim, Speedsoft und mehr",
  "h1": "Airsoft-Spielmodi und welcher zu dir passt",
  "desc": "Worin sich offene Spiele, Capture the Flag, Domination, CQB, Speedsoft und Milsim unterscheiden: Dauer, Tempo und was für Einsteiger passt.",
  "lead": "Fang mit einem offenen Sonntagsspiel an: mehrere kurze Runden, einfache Regeln und Spieler auf jedem Niveau. Heb dir Milsims mit 12 oder 24 Stunden auf, bis du weißt, welche Ausrüstung du nie benutzt.",
  "s": [
   [
    "Schneller Vergleich",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Art</th><th scope=\"col\">Dauer</th><th scope=\"col\">Tempo</th><th scope=\"col\">Für wen</th></tr></thead><tbody><tr><th scope=\"row\">Offenes Spiel</th><td>4 bis 8 Stunden, in Runden</td><td>Gemischt</td><td>Alle</td></tr><tr><th scope=\"row\">CQB</th><td>Kurze Runden</td><td>Schnell, auf wenige Meter</td><td>Wer ständig Action will</td></tr><tr><th scope=\"row\">Speedsoft</th><td>Sehr kurze Runden</td><td>Vollgas</td><td>Wettkampfspieler</td></tr><tr><th scope=\"row\">Milsim</th><td>12, 24 oder 48 Stunden</td><td>Langes Warten, plötzliche Spitzen</td><td>Erfahrene Teams</td></tr></tbody></table></div><p>Diese Namen beschreiben, wo und wie gespielt wird. Die Ziele weiter unten können in jeder Form vorkommen.</p>"
   ],
   [
    "Übliche Ziele",
    "<ul><li><b>Elimination.</b> Das letzte Team mit Spielern gewinnt.</li><li><b>Capture the Flag.</b> Bring die gegnerische Flagge in deine Basis oder eine Flagge aus der Mitte in ihre. Frag, was passiert, wenn der Träger getroffen wird: Manchmal nimmt ein Mitspieler sie auf, manchmal geht sie zurück.</li><li><b>Domination.</b> Du bekommst Punkte, solange du Stellen auf dem Feld hältst. Das besser organisierte Team gewinnt meist, auch wenn es schlechter schießt.</li><li><b>Angriff und Verteidigung.</b> Ein Team hält eine Stellung, während für das andere die Zeit läuft.</li><li><b>VIP oder Rettung.</b> Jemand muss begleitet oder herausgeholt werden.</li></ul>"
   ],
   [
    "Milsim",
    "<p>Milsim soll sich wie ein Militäreinsatz anfühlen. Rechne mit einer Befehlskette, einer Uniform pro Seite, Magazinen mit wenig BBs und begrenzten Respawns. Du verbringst viel Zeit mit Laufen oder Wachehalten, deshalb zählen Stiefel, Wasser und Funkgerät mehr als die Replika.</p>"
   ],
   [
    "Speedsoft",
    "<p>Kleine Teams, zum Beispiel fünf gegen fünf, auf einem kurzen Feld mit Hindernissen. Man rennt viel, trägt wenig und kommt sofort zurück ins Spiel. Feuerrate und Vollauto hängen vom Feld ab.</p>"
   ],
   [
    "Welche Replika passt",
    "<p>Ein normales elektrisches Gewehr passt überall. Etwas Kurzes wie eine <a href=\"@c/subfusiles/\">MP</a> ist im CQB praktisch. Für offene Felder und weite Ziele lies <a href=\"@guias/montar-dmr-airsoft/\">wie man ein DMR baut</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Was bedeutet CQB?",
    "Close quarters battle: Gebäude, Hallen und Gänge, mit Schüssen auf wenige Meter."
   ],
   [
    "Worin unterscheidet sich Milsim von einem normalen Spiel?",
    "Milsim dauert viel länger und bringt Befehlskette, Uniformen und Munitionslimits mit. Normale Spiele haben kurze Runden und häufige Respawns."
   ]
  ]
 },
 "transportar-replica-airsoft": {
  "corto": "Im Auto, zu Fuß, im Flugzeug und bei einer Polizeikontrolle",
  "titulo": "Airsoft-Replika in Spanien transportieren: Auto und Flugzeug",
  "h1": "So transportierst du deine Airsoft-Replika in Spanien",
  "desc": "So transportierst du eine Airsoft-Replika in Spanien im Auto, auf der Straße oder im Flugzeug: Tasche, Karte, Polizeikontrolle und die Änderungen vom Dezember 2026.",
  "lead": "Transportiere sie entladen, in einer geschlossenen Tasche, mit ihrer Karte und nur auf dem Weg zwischen Zuhause und Feld. Im Auto gehört sie in den Kofferraum. Bei Flügen lass dir die Antwort der Airline schriftlich geben, bevor du das Ticket kaufst.",
  "s": [
   [
    "Was die Vorschrift verlangt",
    "<ul><li><b>Karte.</b> Artikel 105 der spanischen Waffenverordnung schreibt vor, dass Waffen der Kategorie 4 außerhalb der Wohnung von ihrer Karte begleitet sein müssen. Das Rathaus stellt sie aus.</li><li><b>Tasche.</b> Artikel 149 erlaubt es, sie auf öffentlichen Straßen in Ortschaften zerlegt oder in ihrer Schachtel oder Tasche mitzuführen, zwischen dem Aufbewahrungsort und dem Ort, an dem der Gebrauch genehmigt ist.</li><li><b>Gemeinde.</b> Die Karte gilt nur in der Gemeinde, die sie ausgestellt hat. Spielst du woanders, frag beim Feld oder beim dortigen Rathaus nach.</li></ul><p>Das spanische Recht begrenzt Airsoft-Replikas auf 3,5 Joule und BBs auf 0,45 g.</p>"
   ],
   [
    "Was sich im Dezember 2026 geändert hat",
    "<p>Das Königliche Dekret 1099/2026, seit dem 19. Dezember in Kraft, ändert die Artikel 28.10, 30, 146 und 156.j. Die Artikel 105 und 149 zu Karte und Tasche stehen nicht auf dieser Liste.</p><p>In Artikel 146 geht es um das Führen von Waffen in öffentlichen Lokalen und bei Versammlungen, und 156.j nennt das Zurschaustellen von Waffen jetzt unter den Verstößen, die mit Bußgeld geahndet werden können. Geh mit der Replika nicht in eine Bar und zeig sie nicht auf dem Parkplatz herum.</p>"
   ],
   [
    "Im Auto",
    "<ol><li>Nimm das Magazin heraus und schieß in der Safe Zone leer ab, damit die Kammer frei ist.</li><li>Steck den Akku ab oder lass das Gas ab.</li><li>Pack die Replika in eine geschlossene, blickdichte Tasche, Magazine getrennt.</li><li>Lass sie im Kofferraum und fahr direkt zum Feld oder nach Hause.</li><li>Halte Ausweis, Karte und Rechnung griffbereit.</li></ol><p>Wenn du zum Essen anhältst, lass die Replika nicht sichtbar liegen und das Auto nicht lange allein.</p>"
   ],
   [
    "Wenn dich die Polizei anhält",
    "<p>Sag ruhig, dass im Kofferraum eine Airsoft-Replika mit Karte liegt und dass du beim Spielen warst. Hol sie nicht heraus und öffne die Tasche erst, wenn man dich darum bittet. Aus der Entfernung kann sie niemand von einer Schusswaffe unterscheiden.</p>"
   ],
   [
    "Im Flugzeug",
    "<ul><li><b>Niemals in der Kabine.</b></li><li><b>Im Frachtraum entscheidet die Airline.</b> Ryanair verbietet Spielzeugwaffen, Replikas, die man mit echten Waffen verwechseln kann, und Druckluft- oder CO2-Waffen, auch im aufgegebenen Gepäck.</li><li><b>Gas darf nicht ins Flugzeug.</b> Kauf Flaschen und Kapseln am Zielort.</li><li><b>LiPo-Akkus</b> haben eigene Gepäckregeln. Sieh bei deiner Airline nach.</li><li><b>Dein Reiseziel</b> hat eigene Gesetze. Prüf sie, bevor du buchst.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Darf ich in Spanien mit einer Airsoft-Replika öffentliche Verkehrsmittel benutzen?",
    "Die Verordnung spricht davon, sie verpackt oder zerlegt zum Ort des Gebrauchs zu bringen, aber jeder Betreiber legt eigene Bedingungen fest. Frag vorher und hol sie nie heraus."
   ],
   [
    "Darf ich sie mit oranger Spitze offen tragen?",
    "Nein. Wenn sie wie eine Schusswaffe aussieht, ruft jemand die Polizei. Nimm eine blickdichte Tasche."
   ],
   [
    "Muss die Replika zerlegt sein?",
    "Zerlegt, oder in ihrer Tasche oder Schachtel. Eine geschlossene Tasche mit entladener Replika erfüllt diesen Punkt."
   ]
  ],
  "nota": "Allgemeine Hinweise, keine Rechtsberatung. Geschrieben am 23. Dezember 2026, wenige Tage nach der letzten Änderung. Im Zweifel frag die Intervención de Armas der Guardia Civil oder dein Rathaus."
 },
 "limpiar-mantener-replica-airsoft": {
  "corto": "Was du nach jedem Spiel machst und wovon du die Finger lässt",
  "titulo": "Airsoft-Replika reinigen und pflegen",
  "h1": "So reinigst und pflegst du deine Airsoft-Replika",
  "desc": "Airsoft-Replika Schritt für Schritt reinigen: Lauf, Hop-up, Magazine und Dichtungen. Welches Öl, wie oft und wie du sie lagerst.",
  "lead": "Zieh nach jedem Spiel ein Tuch durch den Innenlauf, mit ganz zurückgedrehtem Hop-up. Das dauert fünf Minuten und verhindert die meisten verirrten Schüsse. Nimm nur Silikonöl, und sehr wenig.",
  "s": [
   [
    "Den Lauf reinigen",
    "<ol><li>Nimm das Magazin heraus, schieß ein paarmal leer in eine sichere Richtung und steck den Akku ab.</li><li>Dreh das Hop-up ganz zurück. Ein Putzstock, der über ein gespanntes Gummi schleift, kann es einreißen.</li><li>Fädle ein stramm sitzendes Tuch in den Putzstock und schieb es ohne Gewalt durch.</li><li>Kommt es sehr schmutzig heraus, gib einen Tropfen Silikonöl auf das nächste.</li><li>Hör immer mit einem trockenen Tuch auf. Öl, das im Lauf bleibt, erreicht das Gummi und lenkt deine Schüsse ab.</li><li>Stell das Hop-up wieder ein.</li></ol>"
   ],
   [
    "Wie oft",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Wann</th><th scope=\"col\">Was tun</th></tr></thead><tbody><tr><th scope=\"row\">Nach jedem Spiel</th><td>Lauf durchziehen, Staub und Schlamm abwischen, Magazine leeren</td></tr><tr><th scope=\"row\">Nach Regen oder Schlamm</th><td>Dasselbe noch am selben Tag, und die Replika offen trocknen lassen, bevor du sie wegräumst</td></tr><tr><th scope=\"row\">Alle paar Monate</th><td>Schrauben, Stecker und Hop-up-Gummi prüfen</td></tr><tr><th scope=\"row\">Wenn sie anders klingt oder Leistung verliert</th><td>Gearbox öffnen oder zum Techniker bringen</td></tr></tbody></table></div>"
   ],
   [
    "Was wohin gehört",
    "<ul><li><b>Silikonöl:</b> Dichtungen, Gummi, Ventile und Schlittenführungen bei Gas-Replikas.</li><li><b>Getriebefett:</b> nur in der Gearbox und dort, wo Metall auf Metall reibt.</li><li><b>WD-40 und Waffenöl:</b> nein. Sie greifen Gummi und Kunststoff an.</li></ul><p>Was du brauchst, findest du unter <a href=\"@c/herramientas-y-mantenimiento/\">Werkzeug und Wartung</a>.</p>"
   ],
   [
    "Gas-Replikas",
    "<p>Gib ab und zu einen Tropfen Silikon auf Ventil und Lippe des Magazins. Lagere Green-Gas-Magazine mit etwas Gas darin, damit die Dichtungen sitzen, außer die Anleitung sagt etwas anderes. Nimm die Kapsel immer aus CO2-Magazinen heraus.</p>"
   ],
   [
    "Lagerung",
    "<ul><li>Schieß einmal im Halbautomatikmodus, bevor du den Akku absteckst, damit die Feder möglichst entspannt ist.</li><li>Hop-up zurückdrehen, damit sich das Gummi nicht verformt.</li><li>Keine BBs in den Magazinen.</li><li>An einem trockenen, abgeschlossenen Ort außer Reichweite von Kindern.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Wie oft sollte ich die Gearbox öffnen?",
    "Dafür gibt es keine feste Zahl. Wenn sie gut schießt und gleich klingt, lass sie zu. Öffne sie, wenn sich der Klang ändert, die Leistung sinkt oder du ein Teil einbaust."
   ],
   [
    "Kann ich WD-40 für eine Airsoft-Replika nehmen?",
    "Besser nicht. Es schadet dem Gummi und hinterlässt Rückstände im Lauf. Nimm Silikonöl."
   ],
   [
    "Warum schießt sie nach dem Reinigen schlecht?",
    "Meist ist zu viel Öl im Lauf. Zieh ein paar trockene Tücher durch und schieß ein Magazin leer."
   ]
  ]
 },
 "averias-replica-electrica-airsoft": {
  "corto": "Schießt nicht, keine BBs oder nur ein Klicken: wo du anfängst",
  "titulo": "Airsoft schießt nicht: AEG-Probleme und Lösungen",
  "h1": "Meine elektrische Airsoft schießt nicht: was du zuerst prüfst",
  "desc": "AEG-Fehlersuche: tut nichts, klingt normal ohne BBs, klickt nur oder schießt zwei auf einmal. Prüfungen der Reihe nach, von leicht bis schwer.",
  "lead": "Prüf zuerst den Akku, dann Magazin und BBs, dann den Lauf, und lass die Gearbox bis zum Schluss. Viele Fehler findest du in den ersten beiden Schritten.",
  "s": [
   [
    "Finde dein Symptom",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Was passiert</th><th scope=\"col\">Wahrscheinliche Ursache</th><th scope=\"col\">Was tun</th></tr></thead><tbody><tr><th scope=\"row\">Gar nichts</th><td>Leerer Akku, loser Stecker oder Sicherung</td><td>Laden, Kabel ansehen, Sicherung prüfen</td></tr><tr><th scope=\"row\">Klickt und bleibt stehen</th><td>Schwacher Akku oder Gearbox mitten im Zyklus blockiert</td><td>Voller Akku, auf Halbautomatik stellen, einmal schießen</td></tr><tr><th scope=\"row\">Klingt normal, keine BBs</th><td>Magazin nicht aufgezogen, schlecht eingerastet oder BB steckt fest</td><td>Aufziehen, anderes Magazin testen, Lauf ansehen</td></tr><tr><th scope=\"row\">Dumpfer Schlag, nichts kommt heraus</th><td>Lauf verstopft</td><td>Putzstock von der Mündung aus, alles abgesteckt</td></tr><tr><th scope=\"row\">Zwei BBs auf einmal</th><td>Schlechte BBs, abgenutztes Gummi oder Nozzle</td><td>BBs wechseln, dann das Hop-up ansehen</td></tr><tr><th scope=\"row\">Hohes Pfeifen, kein Schuss</th><td>Motorritzel, Zahnräder oder Piston</td><td>Aufhören, öffnen oder zum Techniker bringen</td></tr><tr><th scope=\"row\">Verliert Leistung</th><td>Luftleck oder müde Feder</td><td>Chrono, O-Ring am Piston und Nozzle</td></tr></tbody></table></div>"
   ],
   [
    "Prüfungen in fünf Minuten",
    "<ol><li>Teste einen anderen, voll geladenen Akku.</li><li>Sieh dir den Stecker an. Ist er schwarz oder locker, verlierst du dort Strom.</li><li>Teste ein anderes Magazin. Hi-Caps haben ein Rädchen, das mehr Umdrehungen braucht, als man denkt.</li><li>Wirf BBs vom Boden oder aus einer alten Tüte weg und nimm frische.</li><li>Dreh das Hop-up zurück und schieß.</li></ol>"
   ],
   [
    "Eine festsitzende BB lösen",
    "<p>Nimm Magazin und Akku heraus. Führ den Putzstock von der Mündung ein und drück vorsichtig, bis die BB zurückfällt. Bewegt sie sich nicht, schlag nicht darauf: Bau den Lauf aus. Lass die Brille auf und schau nie in die Mündung.</p>"
   ],
   [
    "Die Sicherung",
    "<p>Setz eine mit demselben Wert ein. Eine stärkere oder ein Stück Alufolie lässt zu viel Strom durch und kann die Kabel verbrennen. Fliegt die neue auch raus, gibt es einen Kurzschluss oder der Motor läuft zu schwer.</p>"
   ],
   [
    "Wann du aufhörst",
    "<p>Wenn die Zahnräder knirschen, es verbrannt riecht oder die Replika von selbst weiterschießt, steck den Akku ab und teste nicht weiter. Jeder Schuss kann mehr Teile kaputt machen. Das Öffnen der Gearbox kann die Garantie kosten, also sieh zuerst auf die Rechnung.</p><p>Die Teile stehen unter <a href=\"@c/piezas-internas/\">Innenteile</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Warum klingt meine Replika wie beim Schuss, aber es kommen keine BBs?",
    "Meist ist es das Magazin: nicht aufgezogen, schlecht eingerastet oder mit schlechten BBs gefüllt. Danach such nach einer festsitzenden BB im Lauf."
   ],
   [
    "Was mache ich, wenn die Gearbox blockiert?",
    "Nimm einen vollen Akku, stell auf Halbautomatik und schieß einmal. Blockiert sie weiter, muss die Rücklaufsperre gelöst werden. Hast du das noch nie gemacht, geh zum Techniker."
   ],
   [
    "Lohnt sich die Reparatur einer billigen Replika?",
    "Hol dir einen Kostenvoranschlag. Motor, Gummi oder neue Kabel lohnen sich meist. Eine zerstörte Gearbox in einer günstigen Replika oft nicht."
   ]
  ]
 },
 "gas-airsoft-green-gas-co2-frio": {
  "corto": "Green Gas oder CO2 und was du bei Kälte machst",
  "titulo": "Green Gas oder CO2 bei Airsoft: Unterschiede und Winter",
  "h1": "Green Gas oder CO2: was du nimmst und was Kälte bewirkt",
  "desc": "Worin sich Green Gas und CO2 bei Airsoft unterscheiden, warum Gaspistolen im Winter schwächeln, wie man richtig füllt und welches Gas deine Replika verträgt.",
  "lead": "Nimm das Gas, für das deine Replika gebaut ist: Es steht in der Anleitung, und sie sind nicht austauschbar. Green Gas schont die Teile. CO2 kommt mit Kälte besser zurecht, verschleißt die Replika aber schneller.",
  "s": [
   [
    "Vergleich",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">Green Gas</th><th scope=\"col\">CO2</th></tr></thead><tbody><tr><th scope=\"row\">Was es ist</th><td>Propan, oft mit Silikonöl</td><td>Kapseln mit 12 g</td></tr><tr><th scope=\"row\">Druck</th><td>Mittel: etwa 110 bis 150 psi</td><td>Höher</td></tr><tr><th scope=\"row\">Bei Kälte</th><td>Lässt früh nach</td><td>Hält besser durch</td></tr><tr><th scope=\"row\">Verschleiß</th><td>Geringer</td><td>Höher</td></tr><tr><th scope=\"row\">Nachfüllen</th><td>Mit der Flasche, in Sekunden</td><td>Jedes Mal eine neue Kapsel</td></tr></tbody></table></div>"
   ],
   [
    "Warum es im Winter schwächelt",
    "<p>Das Gas liegt im Magazin flüssig vor und muss verdampfen, um die BB anzutreiben. Je kälter es ist, desto weniger Druck entsteht. Jeder Schuss kühlt das Magazin zusätzlich ab, deshalb geht einem langen Feuerstoß die Kraft aus, obwohl noch Gas drin ist.</p><ul><li>Trag die Magazine in einer Innentasche.</li><li>Nimm zwei oder drei mit und wechsle sie ab.</li><li>Schieß Halbautomatik, mit Pausen.</li><li>Wärm sie nicht mit Feuerzeug, Föhn oder Heizkörper auf. Der Druck steigt und sie können platzen.</li></ul><p>An sehr kalten Tagen umgeht eine elektrische Replika das Problem.</p>"
   ],
   [
    "Green Gas richtig nachfüllen",
    "<ol><li>Halt das Magazin kopfüber und die Flasche darüber, ebenfalls kopfüber.</li><li>Drück ein paar Sekunden gerade und fest, bis etwas Gas zurücksprüht.</li><li>Warte vor dem Schießen eine Minute, damit es warm wird.</li><li>Ist das Ventil undicht, gib einen Tropfen Silikon darauf. Bleibt es undicht, tausch die Dichtung.</li></ol><p>Mach das im Freien, weit weg von Flammen und Zigaretten. Propan brennt.</p>"
   ],
   [
    "Kann ich eine Green-Gas-Pistole mit CO2 schießen?",
    "<p>Nur wenn der Hersteller ein CO2-Magazin für dieses Modell verkauft und sagt, dass der Schlitten es aushält. Zu viel Druck zerstört Schlitten, Blowback-Einheiten und Hähne. Auch die Energie steigt, also miss am Chrono neu.</p>"
   ],
   [
    "Flaschen lagern",
    "<p>Aufrecht und im Schatten. Lass sie im Sommer nicht im Auto.</p><p>Sieh dir <a href=\"@c/pistolas/\">Pistolen</a> und <a href=\"@c/bolas-gas-y-consumibles/\">BBs, Gas und Verbrauchsmaterial</a> an.</p>"
   ]
  ],
  "faq": [
   [
    "Was ist besser, Green Gas oder CO2?",
    "Green Gas für den Sommer oder drinnen: Es schont die Replika und ist schnell nachgefüllt. CO2 für den Winter, wenn deine Replika es verträgt."
   ],
   [
    "Warum schießt meine Gaspistole schwach?",
    "Meist liegt es an Kälte, schlechter Füllung oder einer undichten Dichtung. Wärm das Magazin in den Händen, füll es neu und hör, ob es zischt."
   ],
   [
    "Kann ich eine CO2-Kapsel drin lassen?",
    "Nein. Leer das Magazin und nimm sie heraus, wenn du fertig bist, denn dauernder Druck verschleißt die Dichtung."
   ]
  ]
 },
 "hpa-airsoft-que-es": {
  "corto": "Was du brauchst, wie es zusammengehört und für wen es ist",
  "titulo": "HPA-Airsoft: was es ist, was du brauchst, ob es sich lohnt",
  "h1": "HPA-Airsoft: was es ist und was du zum Einstieg brauchst",
  "desc": "Was HPA bei Airsoft ist, welche Teile du brauchst (Flasche, Regler, Leitung und Engine), welche Drücke gelten und für wen es sich im Vergleich zur AEG eignet.",
  "lead": "HPA treibt deine Replika mit Druckluft aus einer Flasche an, die du am Körper trägst. Die Schüsse sind sehr gleichmäßig und die Energie lässt sich in Sekunden einstellen. Es kostet auch viel, bindet dich an einen Schlauch und du brauchst einen Ort zum Füllen.",
  "s": [
   [
    "Die vier Teile",
    "<ol><li><b>Flasche.</b> Speichert die Luft mit hohem Druck. Aluminiumflaschen haben meist 3.000 psi, sind robust und günstiger. Carbonflaschen erreichen 4.500 psi, wiegen weniger und geben mehr Schüsse.</li><li><b>Regler.</b> Senkt den Druck auf das, was die Replika braucht, normalerweise unter etwa 130 psi.</li><li><b>Leitung.</b> Der Schlauch zwischen Flasche und Replika. Übliche Längen sind 36 und 42 Zoll.</li><li><b>Engine.</b> Ersetzt die Gearbox oder ihr Innenleben. Elektronische brauchen zusätzlich einen kleinen Akku.</li></ol><p>Sieh dir <a href=\"@c/hpa-y-adaptadores/\">HPA und Adapter</a> an.</p>"
   ],
   [
    "SLP- und Standardflaschen",
    "<p>Manche Flaschen haben einen niedrigen Ausgangsdruck (SLP, etwa 300 psi), andere einen normalen (600 bis 800 psi). Ein SLP-Regler an einer Standardflasche geht kaputt. Eine SLP-Flasche an einem Standardregler funktioniert. Lies den Flaschenkopf, bevor du etwas anschraubst.</p>"
   ],
   [
    "Vor- und Nachteile",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Dafür</th><th scope=\"col\">Dagegen</th></tr></thead><tbody><tr><th scope=\"row\">Sehr gleichmäßige Energie von Schuss zu Schuss</th><td>Hohe Anschaffungskosten</td></tr><tr><th scope=\"row\">Joule per Dreh am Regler einstellbar</th><td>Schlauch und Flasche immer am Körper</td></tr><tr><th scope=\"row\">Weniger Innenteile, die kaputtgehen</th><td>Die Flasche muss gefüllt werden</td></tr><tr><th scope=\"row\">Kälte stört weniger als bei Gas</th><td>Manche Felder haben Zusatzregeln</td></tr></tbody></table></div>"
   ],
   [
    "Tournament locks",
    "<p>Weil ein Dreh am Regler die Energie ändert, verlangen viele Felder ein Tournament Lock: eine Kappe oder einen Kabelbinder, der verhindert, dass du nach dem Chrono etwas verstellst. Frag vorher nach.</p>"
   ],
   [
    "Sicherheit",
    "<ul><li>Beachte das Prüfdatum der Flasche und benutz keine mit Beulen.</li><li>Füll dort, wo es einen richtigen Kompressor gibt und jemand damit umgehen kann.</li><li>Nie Öl oder Fett auf das Flaschengewinde geben.</li><li>Entlüfte die Leitung, bevor du etwas absteckst oder zerlegst.</li></ul>"
   ],
   [
    "Was es kostet",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Teil</th><th scope=\"col\">Ungefährer Preis</th></tr></thead><tbody><tr><th scope=\"row\">Engine</th><td>Ab 250 €. Die bekanntesten 380 bis 500 €</td></tr><tr><th scope=\"row\">Flasche mit 0,8 l</th><td>55 bis 60 € in Aluminium, 150 bis 250 € in Faser</td></tr><tr><th scope=\"row\">Leitung und Anschlüsse</th><td>20 bis 40 €</td></tr><tr><th scope=\"row\">Eigene Handpumpe oder Kompressor</th><td>60 bis 100 € oder 300 bis 400 €</td></tr></tbody></table></div><p>Das sind Preise des französischen Shops Powair6 vom Dezember 2026, ohne die Replika. Der Regler kommt dazu. Nach seinen Zahlen beginnt der Umbau einer AEG bei rund 400 €. Ein Gasgewehr mit Blowback ist günstiger, etwa 160 €, weil du das Magazin anpasst und keine Engine brauchst.</p><p>Sieh vor der Bestellung nach, ob deine Anschlüsse EU- oder US-Typ sind. Sie passen nicht zusammen, und Mischen führt zu Lecks.</p>"
   ],
   [
    "Lohnt es sich?",
    "<p>Wenn du jedes Wochenende spielst, gern einstellst und in der Nähe füllen kannst, ja. Hast du erst ein paar Spiele hinter dir, macht eine AEG weniger Arbeit, und für den Preis eines HPA-Sets bekommst du <a href=\"@guias/primeras-mejoras-replica-electrica/\">gute AEG-Upgrades</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Wofür steht HPA?",
    "High pressure air, also Hochdruckluft. Bei Airsoft sind damit Replikas gemeint, die aus einer externen Flasche laufen."
   ],
   [
    "Wo kann ich eine HPA-Flasche füllen lassen?",
    "Auf manchen Feldern, in Airsoft- oder Paintballshops und in Tauchzentren. Ruf vorher an, denn nicht alle nehmen jede Flasche an."
   ],
   [
    "Kann ich meine elektrische M4 auf HPA umbauen?",
    "Viele Replikas mit V2-Gearbox nehmen eine HPA-Engine auf, aber prüf dein genaues Modell beim Hersteller der Engine."
   ]
  ]
 },
 "primeras-mejoras-replica-electrica": {
  "corto": "Hop-up, Lauf, Akku… und die Feder zuletzt",
  "titulo": "Erste AEG-Upgrades: was du tauschst und in welcher Reihenfolge",
  "h1": "Was du an deiner elektrischen Airsoft (AEG) zuerst verbesserst",
  "desc": "Die Reihenfolge für AEG-Upgrades: BBs, Hop-up-Gummi, Lauf, Mosfet, Kompression und Feder, dazu Fehler, die du vermeiden kannst.",
  "lead": "Fang mit guten BBs, einem sauberen Lauf und einem Hop-up-Gummi an. Das kostet am wenigsten und du merkst es am meisten. Die Feder kommt zuletzt, und sie zuerst einzubauen ist der häufigste Anfängerfehler.",
  "s": [
   [
    "Unsere Reihenfolge",
    "<ol><li><b>BBs und Reinigung.</b> Ein <a href=\"@guias/limpiar-mantener-replica-airsoft/\">sauberer Lauf</a> und BBs mit 0,25 oder 0,28 g beheben mehr, als man erwartet.</li><li><b>Hop-up-Gummi und Nub.</b> Mehr Reichweite und engere Streuung.</li><li><b>Kompression.</b> Nozzle, Zylinderkopf und Piston müssen gut abdichten. Bei Lecks verlässt jede BB den Lauf anders.</li><li><b>Innenlauf.</b> Wenn das Hop-up passt. Vorher merkst du ihn kaum.</li><li><b>Mosfet und Akku.</b> Schnellerer Abzug und geschützte Kontakte.</li><li><b>Motor.</b> Wenn du eine direktere Halbautomatik willst.</li><li><b>Feder.</b> Nur wenn dein Feld mehr Energie erlaubt und der Rest es aushält.</li></ol><p>Andere Anleitungen setzen Motor oder Akku früher an. Es kommt darauf an, ob du Reichweite oder ein schnelleres Ansprechen des Abzugs willst. Bei der Feder ist man sich eher einig.</p>"
   ],
   [
    "Warum die Feder zuletzt kommt",
    "<p>Eine härtere Feder belastet Piston, Zahnräder, Motor und Gearboxgehäuse. Was schon grenzwertig war, bricht. Da die meisten Felder die Joule begrenzen, hast du am Ende vielleicht eine anfälligere Replika, die du nicht benutzen darfst.</p>"
   ],
   [
    "Was jedes Teil verändert",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Ich will…</th><th scope=\"col\">Tauschen</th></tr></thead><tbody><tr><th scope=\"row\">Mehr Reichweite</th><td>Gummi und schwerere BBs</td></tr><tr><th scope=\"row\">Engere Streuung</th><td>Hop-up, Kompression und Lauf</td></tr><tr><th scope=\"row\">Einen schnelleren Abzug</th><td>Mosfet, Akku und Motor</td></tr><tr><th scope=\"row\">Höhere Feuerrate</th><td>Motor und Zahnräder, mit stärkerem Piston</td></tr><tr><th scope=\"row\">Längere Lebensdauer</th><td>Shimming und Fett</td></tr></tbody></table></div>"
   ],
   [
    "Ärger vermeiden",
    "<ul><li>Tausch immer nur ein Teil und teste dann.</li><li>Notier die Joule vorher und nachher, mit derselben BB.</li><li>Mach beim Zerlegen Fotos.</li><li>Prüf, ob das Teil in deine Gearbox passt, denn V2 und V3 teilen nicht alles. Sieh dir <a href=\"@compatibles/gearbox-v2/\">V2-Teile</a> und <a href=\"@compatibles/gearbox-v3/\">V3-Teile</a> an.</li><li>Rechne zusammen, was du ausgegeben hast. Manchmal ist eine bessere Replika billiger.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Was ist das beste erste AEG-Upgrade?",
    "Das Hop-up-Gummi. Es ist günstig und verbessert Reichweite und Streuung."
   ],
   [
    "Bringt ein Präzisionslauf mehr Reichweite?",
    "Nicht viel. Die Reichweite kommt vor allem vom Hop-up und vom Gewicht der BB. Der Lauf hilft, dass die Treffer enger beieinander liegen."
   ],
   [
    "Welche Feder soll ich nehmen?",
    "Das hängt von deiner Replika und der Grenze deines Feldes ab. Miss zuerst mit der BB, die du benutzt, und steigere dich langsam."
   ]
  ],
  "nota": "Die Reihenfolge ist unsere Meinung, abgeglichen mit den Quellen."
 },
 "montar-dmr-airsoft": {
  "corto": "Basis, Feldregeln und was du tauschst",
  "titulo": "Airsoft-DMR bauen: Basis, Regeln und Upgrades",
  "h1": "So baust du ein Airsoft-DMR",
  "desc": "So baust du ein Airsoft-DMR: welche Basis du nimmst, welche Regeln Felder setzen, in welcher Reihenfolge du aufrüstest und welche Optik und BBs passen.",
  "lead": "Ein DMR ist ein halbautomatisches Gewehr, das auf mehr Reichweite als ein Sturmgewehr abgestimmt ist. Bevor du etwas kaufst, lass dir von deinem Feld drei Dinge schriftlich geben: die Joule-Grenze für DMRs, den Mindestabstand und ob Vollauto gesperrt sein muss.",
  "s": [
   [
    "Wo es einzuordnen ist",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">Sturmgewehr</th><th scope=\"col\">DMR</th><th scope=\"col\">Sniper</th></tr></thead><tbody><tr><th scope=\"row\">Feuermodus</th><td>Halb- und Vollauto</td><td>Nur Halbautomatik</td><td>Repetierer</td></tr><tr><th scope=\"row\">Erlaubte Energie</th><td>Am niedrigsten</td><td>Dazwischen</td><td>Am höchsten</td></tr><tr><th scope=\"row\">Mindestabstand</th><td>Wenig oder keiner</td><td>Meistens ja</td><td>Am größten</td></tr><tr><th scope=\"row\">Tempo</th><td>Ständig</td><td>Schnelle Einzelschüsse</td><td>Sehr langsam</td></tr></tbody></table></div><p>Als Anhaltspunkt nennt ein britischer Spieler Grenzen von 1,48, 1,64 oder 1,88 Joule je nach Feld, mit 20 oder 30 Metern Mindestabstand. Dein Feld kann andere Werte haben.</p>"
   ],
   [
    "Die Basis wählen",
    "<ul><li><b>Plattform.</b> SR25, M14 oder eine M4 mit langem Lauf sind die üblichen Optionen. Manche Felder wollen die Kopie eines echten DMR oder eine Mindestlänge.</li><li><b>Teile.</b> SR25-Modelle haben eigene Magazine und Teile, eine M4 ist leichter zu versorgen. Sieh dir die <a href=\"@compatibles/sr25-gg/\">Teile für die G&amp;G SR25</a> an.</li><li><b>Abzug.</b> Du schießt nur Halbautomatik, deshalb zählt das Ansprechverhalten viel. Ein elektronischer Mosfet hilft.</li></ul><p>Stöbere in <a href=\"@c/dmr-y-francotirador/\">DMRs und Snipern</a>.</p>"
   ],
   [
    "Reihenfolge der Upgrades",
    "<ol><li>Hop-up: Gummi, Nub und eine Kammer, die sich nicht bewegt. Zusammen mit dem Lauf macht es auf Distanz die meiste Arbeit.</li><li>BBs mit 0,30 g oder mehr, so schwer, wie dein Hop-up sie anheben kann. Das gesetzliche Maximum in Spanien ist 0,45 g.</li><li>Dichte Kompression, damit die Schüsse gleich sind.</li><li>Ein guter, sauber zentrierter Innenlauf.</li><li>Abzug: Mosfet und High-Torque-Motor.</li><li>Feder, wenn das Feld es erlaubt und die Gearbox verstärkt ist.</li></ol>"
   ],
   [
    "Miss mit deiner eigenen BB",
    "<p>Manche Replikas haben mit schweren BBs mehr Joule als mit 0,20 g. Geh mit der BB ans Chrono, mit der du spielst, und rechne die Joule für dieses Gewicht aus.</p>"
   ],
   [
    "Im Spiel",
    "<ul><li>Ein variables Zielfernrohr mit wenig Vergrößerung ist besser als ein starkes festes. Mehr unter <a href=\"@guias/mira-para-airsoft/\">welche Optik du nimmst</a>.</li><li>Trag eine Pistole. Ist jemand innerhalb deines Mindestabstands, schieß nicht mit dem DMR.</li><li>Wechsle nach ein paar Schüssen die Stellung. Man kann dich hören.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Was bedeutet DMR?",
    "Designated marksman rifle, das Gewehr des Präzisionsschützen, der mit einer Gruppe vorgeht."
   ],
   [
    "Schießt ein DMR weiter als eine M4?",
    "Ein gut gebautes ja, aber nicht doppelt so weit. Sein Vorteil ist, dass der erste Schuss dort sitzt, wo eine M4 anfängt zu streuen."
   ],
   [
    "Ist es eine gute erste Replika?",
    "Wir raten davon ab. Ein normales Gewehr geht auf jedem Feld und zeigt dir, was dir fehlt, bevor du Geld ausgibst."
   ]
  ]
 },
 "mira-para-airsoft": {
  "corto": "Red Dot, Magnifier oder variables Zielfernrohr und wie du es schützt",
  "titulo": "Welche Optik für Airsoft: Red Dot, LPVO oder Zielfernrohr?",
  "h1": "Welche Optik solltest du für Airsoft nehmen?",
  "desc": "Red Dot, Magnifier, LPVO oder starkes Zielfernrohr bei Airsoft: was zu deinem Spiel passt, wie du es einschießt und wie du die Linse schützt.",
  "lead": "Ein Red Dot ohne Vergrößerung passt fast allen. Vergrößerung hilft dir zu sehen, ob du triffst, aber die BB fliegt dadurch nicht weiter. Setz immer einen Schutz vor die Linse.",
  "s": [
   [
    "Nach deiner Spielweise",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Optik</th><th scope=\"col\">Gut für</th><th scope=\"col\">Nachteil</th></tr></thead><tbody><tr><th scope=\"row\">Offenes Red Dot</th><td>CQB und schnelles Spiel</td><td>Linse liegt freier</td></tr><tr><th scope=\"row\">Red Dot mit Tubus</th><td>Wald, allgemeiner Gebrauch</td><td>Kleineres Sichtfenster</td></tr><tr><th scope=\"row\">Red Dot mit Magnifier</th><td>Wechsel zwischen kurzer und mittlerer Distanz</td><td>Gewicht und Preis von zwei Teilen</td></tr><tr><th scope=\"row\">Variabel (LPVO 1-4x, 1-6x)</th><td>DMRs und offene Felder</td><td>Schwerer, langsamer im Ziel</td></tr><tr><th scope=\"row\">Starkes Zielfernrohr</th><td>Sniper</td><td>Aus der Nähe nutzlos</td></tr></tbody></table></div><p>Stöbere in <a href=\"@c/miras-y-opticas/\">Optiken und Visieren</a>.</p>"
   ],
   [
    "Schütz die Linse",
    "<p>Eine BB aus kurzer Entfernung zerbricht Glas. Ein Schutz aus Polycarbonat wird vor der Optik auf die Schiene geschraubt und kostet wenig. Achte darauf, dass er die ganze Linse abdeckt, auf der richtigen Höhe sitzt und das Bild nicht verzerrt, vor allem mit Magnifier.</p>"
   ],
   [
    "Einschießen",
    "<ol><li>Stell zuerst das Hop-up ein. Änderst du es später, musst du neu einschießen.</li><li>Leg die Replika auf und stell ein Ziel in deiner üblichen Schussentfernung auf, zum Beispiel 25 oder 30 Meter.</li><li>Schieß fünf BBs in Halbautomatik und sieh dir die Gruppe an, nicht eine einzelne BB.</li><li>Dreh die Verstellungen in die Richtung, in die der Treffer wandern soll. Die Pfeile zeigen sie an.</li><li>Wiederhole das, bis beides übereinstimmt.</li></ol>"
   ],
   [
    "Vor dem Kauf",
    "<ul><li><b>Schiene:</b> Die meisten passen auf eine 20-mm-Picatinny-Schiene. Hat deine Replika keine, brauchst du eine Montage.</li><li><b>Höhe:</b> Mit Maske bekommst du das Gesicht schwer tief genug. Eine hohe Montage hilft.</li><li><b>Batterien:</b> Sieh nach dem Typ und nimm eine als Ersatz mit.</li><li><b>Preis:</b> Airsoft-Optiken bekommen Treffer und Schlamm ab. Für den Anfang reicht eine ordentliche Kopie.</li></ul>"
   ],
   [
    "Laser",
    "<p>Ein Laser zeigt früher oder später jemandem in die Augen. Viele Felder verbieten sie, also frag, bevor du einen montierst.</p>"
   ]
  ],
  "faq": [
   [
    "Wie viel Vergrößerung brauche ich?",
    "Als Assault keine. Für ein DMR reichen 1 bis 4x."
   ],
   [
    "Kann ich eine Airsoft-Optik auf einer echten Waffe benutzen?",
    "Verlass dich nicht darauf. Billige Kopien sind nicht für Rückstoß gemacht."
   ],
   [
    "Warum treffen die BBs nicht dort, wo der Punkt ist?",
    "Sie ist nicht eingeschossen, das Hop-up stimmt nicht oder du bist auf einer anderen Entfernung. Die Optik sitzt mehrere Zentimeter über dem Lauf, und das sieht man aus der Nähe."
   ]
  ]
 },
 "equipo-airsoft-chaleco-walkie": {
  "corto": "Was du zuerst kaufst, was warten kann und welche Funkgeräte legal sind",
  "titulo": "Airsoft-Ausrüstung: Weste, Handschuhe, Helm und Funk",
  "h1": "Airsoft-Ausrüstung: was du kaufst und in welcher Reihenfolge",
  "desc": "Welche Airsoft-Ausrüstung du zuerst kaufst: Schutz, Stiefel, Magazintaschen, Helm und Funk. Gürtel, Chest Rig oder Plate Carrier und welche Funkgeräte in Spanien erlaubt sind.",
  "lead": "Kauf zuerst, was dich schützt, dann etwas zum Tragen der Magazine, dann den Rest. Brille, untere Maske, Stiefel, Handschuhe und ein Gürtel mit zwei Magazintaschen reichen, um bequem zu spielen.",
  "s": [
   [
    "Der Reihe nach",
    "<ol><li><b>Schutz:</b> <a href=\"@c/gafas-y-mascaras/\">Brille</a> und etwas für den Mund.</li><li><b>Stiefel und Handschuhe.</b></li><li><b>Magazintaschen,</b> am Gürtel oder an der Weste.</li><li><b>Eine Tasche für die Replika.</b> Du brauchst sie, um <a href=\"@guias/transportar-replica-airsoft/\">die Replika zu transportieren</a>.</li><li><b>Ein Funkgerät,</b> wenn du im Team spielst.</li><li><b>Helm, Knieschoner und Rucksack,</b> je nach Feld.</li></ol>"
   ],
   [
    "Gürtel, Chest Rig oder Plate Carrier",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">Gürtel</th><th scope=\"col\">Chest rig</th><th scope=\"col\">Plate carrier</th></tr></thead><tbody><tr><th scope=\"row\">Gewicht</th><td>Sehr wenig</td><td>Leicht</td><td>Ziemlich schwer</td></tr><tr><th scope=\"row\">Wärme</th><td>Kein Thema</td><td>Etwas</td><td>Im Sommer viel</td></tr><tr><th scope=\"row\">Kapazität</th><td>2 bis 4 Magazine</td><td>4 bis 8</td><td>So viel du willst</td></tr><tr><th scope=\"row\">Dafür</th><td>Einsteiger und CQB</td><td>Wald</td><td>Milsim und Optik</td></tr></tbody></table></div><p>Airsoft-Platten sind aus Schaumstoff oder Kunststoff und halten nichts Echtes auf. Ist dir das Aussehen egal, macht ein Chest Rig dasselbe mit weniger Wärme. Sieh dir <a href=\"@c/chalecos-cinturones-y-portacargadores/\">Westen und Gürtel</a> an.</p>"
   ],
   [
    "Brauchst du einen Helm?",
    "<p>Wegen der BBs nicht. Bei niedrigen Decken, Ästen und Treppen kann das anders sein. Praktisch ist er auch für Kamera oder Headset. Prüf, ob er mit deiner Brille passt. Hier sind <a href=\"@c/cascos/\">die im Katalog</a>.</p>"
   ],
   [
    "Legale Funkgeräte in Spanien",
    "<p>PMR446-Geräte darf jeder ohne Lizenz benutzen. Sie haben 16 Kanäle zwischen 446,0 und 446,2 MHz, mehr als genug für ein Feld.</p><p>Vorsicht bei Funkgeräten, an denen man jede Frequenz einstellen kann. Seit 2024 überwacht die spanische Regierung Geräte, die außerhalb der erlaubten Bänder senden, weil sie andere Dienste stören. Kauf eines mit der Kennzeichnung PMR446 und CE-Zeichen.</p><p>Sag über Funk, wen du rufst, wer du bist, wo der Kontakt ist und wie viele es sind. Dann lass die Taste los. Sieh dir <a href=\"@c/comunicaciones/\">Kommunikation</a> an.</p>"
   ],
   [
    "Was warten kann",
    "<ul><li>Markentarnung. Alte Kleidung in matten Farben tut es auch.</li><li>Granaten und Rauch. Viele Felder schränken sie ein, also frag vorher.</li><li>Zubehör, das nur Gewicht bringt.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Brauche ich in Spanien eine Lizenz für ein Airsoft-Funkgerät?",
    "Für PMR446 nicht. Andere Bänder brauchen eine Genehmigung oder eine Amateurfunklizenz, und damit darfst du nur mit anderen Lizenzinhabern sprechen."
   ],
   [
    "Mit welcher Weste soll ich anfangen?",
    "Mit einem Gürtel mit zwei Magazintaschen oder einem einfachen Chest Rig. Spiel ein paarmal, bevor du einen Plate Carrier kaufst."
   ],
   [
    "Welche Tarnung ist die beste?",
    "Eine, die zu deinem Feld passt. Stillhalten hilft mehr als das Muster."
   ]
  ],
  "nota": "Reihenfolge und Vergleich sind unsere Meinung als Spieler."
 },
 "consejos-cqb-airsoft": {
  "corto": "Ecken, Türen und wie du mit deinem Team sprichst",
  "titulo": "Airsoft-CQB-Tipps: drinnen besser spielen",
  "h1": "Airsoft-CQB: Ecken, Türen und Teamarbeit",
  "desc": "CQB-Tipps für Airsoft: wie du eine Ecke nimmst, einen Raum betrittst, dich mit dem Team bewegst und ansagst, was du siehst.",
  "lead": "Geh langsam an Ecken, schnell über offene Flächen, und sprich ständig mit deinem Partner. Drinnen gewinnt Abstimmung öfter als gutes Zielen.",
  "s": [
   [
    "Ecken",
    "<p>Geh von der Wand weg und öffne den Winkel Stück für Stück im Halbkreis, die Replika folgt deinem Blick. So siehst du jeden Teil des Raums, bevor dich jemand ganz sieht. Auf Englisch heißt das „slicing the pie“.</p><ul><li>Halt den Lauf aus der Türöffnung heraus, denn er verrät dich.</li><li>Zeig nur Kopf und Replika und lass Schulter und Fuß in Deckung.</li><li>Wechsle die Höhe. Hat man dich im Stehen gesehen, schau das nächste Mal aus der Hocke.</li></ul>"
   ],
   [
    "Einen Raum betreten",
    "<ol><li>Prüf von außen alles, was du sehen kannst.</li><li>Klärt vorher, wer welche Seite nimmt.</li><li>Geht dicht hintereinander hinein und bleibt nicht in der Tür stehen.</li><li>Jeder prüft zuerst seine Ecke, dann die Mitte.</li><li>Sag „clear“, wenn es frei ist.</li></ol>"
   ],
   [
    "Zu zweit vorgehen",
    "<p>Einer deckt, der andere geht zur nächsten Deckung, dann wechselt ihr. Quert Gänge schnell und einzeln. Ladet nicht beide gleichzeitig nach.</p>"
   ],
   [
    "Was du sagst",
    "<ul><li><b>Kontakt:</b> „Zwei, rechtes Fenster.“</li><li><b>Lade nach:</b> damit dich jemand deckt.</li><li><b>Bewege mich:</b> damit dein eigenes Team nicht auf dich schießt.</li><li><b>Hinter dir:</b> wenn du hinter jemandem vorbeigehst.</li></ul><p>Ist das andere Team nah, benutzt Handzeichen, die ihr vorher vereinbart habt.</p>"
   ],
   [
    "Sicherheit auf kurze Distanz",
    "<ul><li>Schütz Mund, Ohren und Hals. Auf drei Meter spürst du einen Treffer.</li><li>Schieß Halbautomatik, wenn das Feld es verlangt. Drinnen tun das viele.</li><li>Schieß nicht blind über eine Wand, denn du siehst nicht, wen du triffst.</li><li>Erwischst du jemanden von hinten und dein Feld spielt mit Aufgeben, biete es an.</li><li>Auf Treppen wird nicht gerannt.</li></ul>"
   ],
   [
    "Zu Hause üben",
    "<p>Unser <a href=\"@tiro-en-seco/\">Trockentrainer</a> hat ein Übungshaus in 3D für deinen Fernseher. Benutz ihn mit entladener Replika und ohne Magazin.</p>"
   ]
  ],
  "faq": [
   [
    "Welche Replika ist die beste für CQB?",
    "Etwas Kurzes und Leichtes: eine MP, eine kurze M4 oder eine Pistole. Frag nach der Joule-Grenze, sie ist drinnen oft niedriger."
   ],
   [
    "Was ist „slicing the pie“?",
    "Den Winkel an einer Ecke Stück für Stück öffnen, damit du den Raum in Teilen siehst, ohne dich zu zeigen."
   ],
   [
    "Brauche ich im CQB eine Vollmaske?",
    "Sie ist die beste Wahl, und manche Felder verlangen sie. Trag mindestens eine dichte Brille und eine untere Maske."
   ]
  ]
 },
 "comprar-replica-airsoft-segunda-mano": {
  "corto": "Was du prüfst, was du fragst und welche Papiere du brauchst",
  "titulo": "Gebrauchte Airsoft kaufen: was du prüfen solltest",
  "h1": "Eine gebrauchte Airsoft-Replika kaufen",
  "desc": "Was du vor dem Kauf einer gebrauchten Airsoft prüfst: Fragen an den Verkäufer, Test mit Akku und Chrono, Papiere in Spanien und Warnzeichen.",
  "lead": "Trefft euch persönlich, sieh sie schießen und zahl nicht ohne Rechnung und Papiere. Ein sauberes Äußeres sagt nichts über die Gearbox.",
  "s": [
   [
    "Frag vor dem Treffen",
    "<ul><li>Genaue Marke und Modell, mit Foto der Seriennummer.</li><li>Wie alt sie ist und wie viel sie benutzt wurde.</li><li>Welche Teile getauscht wurden und von wem.</li><li>Ihre Joule und mit welcher BB.</li><li>Was dabei ist: Magazine, Akku, Schachtel.</li><li>Ein Video, in dem sie in Halb- und Vollauto schießt.</li></ul>"
   ],
   [
    "Vor Ort testen",
    "<ol><li><b>Außen:</b> Spiel, Risse im Gehäuse, ausgenudelte Schrauben.</li><li><b>Stecker:</b> Ist er schwarz, gab es Funken.</li><li><b>Halbautomatik:</b> zehn Einzelschüsse. Ein Aussetzer oder Doppelschuss bedeutet Ärger.</li><li><b>Klang:</b> gleichmäßig, ohne Knirschen.</li><li><b>Hop-up:</b> Beim Verstellen muss die BB steigen und fallen.</li><li><b>Chrono,</b> falls vorhanden: Die Werte sollten ähnlich sein.</li><li><b>Magazine:</b> Prüf, ob alle zuführen.</li></ol><p>Bring deinen geladenen Akku und eigene BBs mit. Bei Gas füll ein Magazin und warte ein paar Minuten, ob es undicht ist.</p>"
   ],
   [
    "Papiere in Spanien",
    "<p>Verlang die Originalrechnung und die Unterlagen, in denen die Kategorie steht. Du brauchst sie für deine Karte. Schreibt einen einfachen Vertrag mit den Daten von beiden, der Seriennummer und dem Datum. Stand die Replika auf der Karte des Verkäufers, muss er sie in seinem Rathaus austragen lassen.</p>"
   ],
   [
    "Was du zahlst",
    "<p>Sieh zuerst nach dem heutigen Neupreis. Upgrades behalten ihren Wert nicht: 100 € an Teilen bringen keine 100 € mehr. Kostet eine neue nur wenig mehr, kauf neu und du hast die Garantie.</p>"
   ],
   [
    "Lass es, wenn",
    "<ul><li>Der Preis zu gut ist und man dich drängt.</li><li>Man nur Vorkasse ohne Käuferschutz annimmt.</li><li>Die Fotos aus einem Shop stammen.</li><li>„Sie geht, ich habe nur heute keinen Akku da.“</li><li>Man die fehlende Rechnung nicht erklären kann.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Lohnt sich eine gebrauchte Airsoft?",
    "Ja, wenn du sie testen kannst und sie deutlich billiger als neu ist. Vom Kauf aus der Ferne ohne Test raten wir ab."
   ],
   [
    "Kann ich in Spanien eine Replika ohne Rechnung anmelden?",
    "Das hängt von deinem Rathaus ab. Frag vor dem Kauf, denn viele wollen eine sehen."
   ],
   [
    "Welche Replikas altern am besten?",
    "Die mit leicht erhältlichen Ersatzteilen, etwa M4 und AK mit V2- oder V3-Gearbox. Wenn etwas bricht, findest du das Teil."
   ]
  ]
 },
 "glosario-airsoft": {
  "corto": "AEG, GBB, MED, Hop-up und andere Wörter vom Feld",
  "titulo": "Airsoft-Glossar: was jeder Begriff bedeutet",
  "h1": "Airsoft-Glossar",
  "desc": "Was AEG, GBB, HPA, Hop-up, FPS, Joule, MED, Mosfet, Gearbox, Respawn und andere Airsoft-Begriffe bedeuten, jeweils in einer Zeile.",
  "lead": "Die Wörter, die du auf dem Feld am häufigsten hörst und in Datenblättern liest, jeweils in einer Zeile.",
  "s": [
   [
    "Arten von Replikas",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Begriff</th><th scope=\"col\">Bedeutung</th></tr></thead><tbody><tr><th scope=\"row\">AEG</th><td>Elektrische Replika mit Akku und Motor</td></tr><tr><th scope=\"row\">AEP</th><td>Elektrische Pistole</td></tr><tr><th scope=\"row\">GBB</th><td>Gas-Blowback: Schlitten oder Verschluss bewegt sich</td></tr><tr><th scope=\"row\">NBB</th><td>Gas ohne Blowback</td></tr><tr><th scope=\"row\">GBBR</th><td>Gasgewehr mit Blowback</td></tr><tr><th scope=\"row\">HPA</th><td>Läuft mit Luft aus einer Flasche. Mehr unter <a href=\"@guias/hpa-airsoft-que-es/\">HPA</a></td></tr><tr><th scope=\"row\">DMR</th><td>Halbautomatisches Gewehr für mittlere Distanz. Mehr unter <a href=\"@guias/montar-dmr-airsoft/\">wie man eins baut</a></td></tr></tbody></table></div>"
   ],
   [
    "Energie und Schießen",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Begriff</th><th scope=\"col\">Bedeutung</th></tr></thead><tbody><tr><th scope=\"row\">FPS</th><td>Geschwindigkeit der BB in Fuß pro Sekunde</td></tr><tr><th scope=\"row\">Joule</th><td>Energie der BB, bei der ihr Gewicht mitzählt</td></tr><tr><th scope=\"row\">Chrono</th><td>Gerät, das die FPS misst</td></tr><tr><th scope=\"row\">Joule creep</th><td>Wenn eine schwerere BB mehr Joule ergibt</td></tr><tr><th scope=\"row\">RPS</th><td>BBs pro Sekunde im Vollauto</td></tr><tr><th scope=\"row\">Hop-up</th><td>Gummi, das die BB in Drehung versetzt, damit sie weiter fliegt</td></tr><tr><th scope=\"row\">MED</th><td>Mindestabstand: So nah darfst du höchstens schießen</td></tr></tbody></table></div>"
   ],
   [
    "In der Replika",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Begriff</th><th scope=\"col\">Bedeutung</th></tr></thead><tbody><tr><th scope=\"row\">Gearbox</th><td>Gehäuse mit Zahnrädern, Piston und Feder</td></tr><tr><th scope=\"row\">V2 und V3</th><td>Die zwei häufigsten Größen: V2 in M4, V3 in AK</td></tr><tr><th scope=\"row\">Bucking</th><td>Das Hop-up-Gummi</td></tr><tr><th scope=\"row\">Nub</th><td>Teil, das darauf drückt</td></tr><tr><th scope=\"row\">Nozzle</th><td>Rohr, das die BB lädt und die Luft abdichtet</td></tr><tr><th scope=\"row\">Mosfet</th><td>Platine, die den Abzug schützt und das Ansprechen beschleunigt</td></tr><tr><th scope=\"row\">Shimming</th><td>Zahnräder mit dünnen Scheiben einstellen</td></tr></tbody></table></div>"
   ],
   [
    "Magazine",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Begriff</th><th scope=\"col\">Bedeutung</th></tr></thead><tbody><tr><th scope=\"row\">Low-Cap und Real-Cap</th><td>Wenige BBs, nah am Original</td></tr><tr><th scope=\"row\">Mid-Cap</th><td>Etwa 100 bis 150 BBs, ohne Rädchen und ohne Klappern</td></tr><tr><th scope=\"row\">Hi-Cap</th><td>Hunderte BBs, mit einem Rädchen zum Aufziehen</td></tr></tbody></table></div>"
   ],
   [
    "Auf dem Feld",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Begriff</th><th scope=\"col\">Bedeutung</th></tr></thead><tbody><tr><th scope=\"row\">Safe zone</th><td>Hier wird nicht geschossen, und die Brille darf ab</td></tr><tr><th scope=\"row\">Respawn</th><td>Wo du nach einem Treffer wieder einsteigst</td></tr><tr><th scope=\"row\">Highlander</th><td>Jemand, der Treffer nicht ansagt. So will niemand heißen</td></tr><tr><th scope=\"row\">Friendly fire</th><td>Das eigene Team treffen. Es zählt</td></tr><tr><th scope=\"row\">CQB</th><td>Spiel drinnen oder auf sehr kurze Distanz</td></tr><tr><th scope=\"row\">Milsim</th><td>Langes Spiel mit militärischem Rahmen</td></tr><tr><th scope=\"row\">Loadout</th><td>Die ganze Ausrüstung, die du trägst</td></tr></tbody></table></div>"
   ]
  ],
  "faq": [
   [
    "Wofür steht AEG?",
    "Automatic electric gun: eine Replika, die mit Akku läuft."
   ],
   [
    "Was ist der Unterschied zwischen FPS und Joule?",
    "FPS messen die Geschwindigkeit, Joule die Energie. Zwei Replikas mit gleichen FPS haben bei unterschiedlich schweren BBs verschiedene Joule-Werte."
   ],
   [
    "Was ist ein Highlander bei Airsoft?",
    "Ein Spieler, der Treffer nicht zugibt, wie der Unsterbliche im Film."
   ]
  ]
 },
 "duele-el-airsoft": {
  "corto": "Wie sehr es zwickt, wo es am meisten wehtut und was du trägst",
  "titulo": "Tut Airsoft weh? Wie sich ein Treffer anfühlt",
  "h1": "Tut Airsoft weh? Wo es am meisten zwickt und was du trägst",
  "desc": "Ein Airsoft-Treffer fühlt sich wie ein Kneifen an, und Kleidung fängt das meiste ab. Wo es am meisten wehtut, wie viel Energie eine BB verliert und was du immer schützt.",
  "lead": "Es zwickt ein bisschen. Ein normaler Treffer fühlt sich an wie ein Kneifen oder ein schnalzendes Gummiband, und durch Kleidung merkst du ihn vielleicht kaum. Aus der Nähe auf nackter Haut tut es weh und kann eine Spur hinterlassen. Wirklich gefährlich ist es für die Augen.",
  "s": [
   [
    "Wovon es abhängt",
    "<ul><li><b>Entfernung.</b> Sie macht am meisten aus. BBs wiegen sehr wenig und die Luft bremst sie schnell.</li><li><b>Kleidung.</b> Ein Hoodie nimmt den größten Teil des Zwickens weg.</li><li><b>Wo sie trifft.</b> Hals, Hände, Ohren und Gesicht tun viel mehr weh als Arm oder Bein.</li><li><b>Joule.</b> Mehr Energie tut mehr weh, deshalb messen die Felder jede Replika vor dem Spiel.</li></ul>"
   ],
   [
    "Wie viel Energie eine BB verliert",
    "<p>Wir haben ausgerechnet, wie viel Energie eine BB noch hat, die den Lauf mit 1 Joule verlässt:</p><div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">BB</th><th scope=\"col\">Bei 5 m</th><th scope=\"col\">Bei 10 m</th><th scope=\"col\">Bei 20 m</th><th scope=\"col\">Bei 30 m</th></tr></thead><tbody><tr><th scope=\"row\">0,20 g</th><td>0,68 J</td><td>0,47 J</td><td>0,22 J</td><td>0,10 J</td></tr><tr><th scope=\"row\">0,25 g</th><td>0,74 J</td><td>0,54 J</td><td>0,29 J</td><td>0,16 J</td></tr><tr><th scope=\"row\">0,28 g</th><td>0,76 J</td><td>0,58 J</td><td>0,34 J</td><td>0,19 J</td></tr></tbody></table></div><p>Auf 20 Meter kommt höchstens ein Drittel der Energie bei dir an. Das ist eine Schätzung ohne Wind und Hop-up, aber sie zeigt, warum du einen weiten Schuss kaum spürst und einen aus zwei Metern schon.</p>"
   ],
   [
    "Warum es Mindestabstände gibt",
    "<p>Viele Felder legen für stärkere Replikas einen Mindestabstand fest. Oft sind es 15 bis 25 Meter für ein DMR und 20 bis 30 für einen Sniper, aber es zählt die Regel deines Feldes. Ist jemand näher, nimm die Pistole oder warte.</p><p>An manchen Orten darfst du jemanden aus nächster Nähe auch ausschalten, indem du „Bang“ sagst, statt zu schießen. Frag, ob das bei dir gilt.</p>"
   ],
   [
    "Schütz immer deine Augen",
    "<p>In einer Nachbeobachtung von 26 Personen mit Augenverletzungen durch Airsoft erholten sich die meisten, aber drei hatten am Ende einen grauen Star, der bei der ersten Untersuchung nicht da war. In einer anderen Studie über acht Jahre trug keiner der Verletzten Schutz.</p><ul><li>Trag eine dichte Brille oder eine Maske für Airsoft, bis du wieder in der Safe Zone bist.</li><li>Bekommst du eine BB ins Auge, geh in die Notaufnahme, auch wenn du gut siehst.</li><li>Ziel nie auf jemanden ohne Brille, auch nicht mit entladener Replika.</li></ul><p>Sieh dir die <a href=\"@c/gafas-y-mascaras/\">Brillen und Masken</a> im Katalog an.</p>"
   ],
   [
    "Was du trägst, damit es weniger zwickt",
    "<ul><li><b>Mund:</b> eine untere Maske. Gitter lässt gut atmen, aber wenn eine BB zerbricht, können Splitter durchkommen. Eine starre schützt die Zähne besser.</li><li><b>Hals:</b> ein Schlauchtuch oder Shemagh.</li><li><b>Hände:</b> Handschuhe. Finger gehören zu den schlimmsten Stellen für einen Treffer.</li><li><b>Körper:</b> lange Ärmel und Hose, etwas locker.</li></ul><p>Zieh nicht zu viele Schichten an. Wenn du Treffer nicht spürst, sagst du sie nicht an.</p>"
   ]
  ],
  "faq": [
   [
    "Tut Airsoft mehr weh als Paintball?",
    "Meist tut Paintball mehr weh. Die Kugel ist viel schwerer, trägt mehr Energie und hinterlässt größere blaue Flecken."
   ],
   [
    "Hinterlassen Airsoft-BBs Spuren?",
    "Manchmal. Aus der Nähe auf nackter Haut kannst du eine Schwellung oder einen kleinen blauen Fleck bekommen. Durch Kleidung ist das selten."
   ],
   [
    "Kann eine BB einen Zahn abbrechen?",
    "Ja, vor allem aus der Nähe. Schütz den Mund, auch wenn das Feld nur eine Brille verlangt."
   ],
   [
    "Ist Airsoft für Kinder gefährlich?",
    "Das ernste Risiko betrifft die Augen, wie bei Erwachsenen. Frag das Feld nach dem Mindestalter und lass sie nicht ohne dichte Brille und geschützten Mund spielen."
   ]
  ],
  "nota": "Das ist keine medizinische Beratung. Bekommst du einen Treffer ins Auge, geh in die Notaufnahme."
 },
 "mejorar-precision-airsoft": {
  "corto": "6.01- oder 6.03-Lauf, Gummi, BBs und wie du es testest",
  "titulo": "Airsoft genauer machen: 6.01 oder 6.03?",
  "h1": "Genauer schießen: BBs, Gummi und ein 6.01- oder 6.03-Lauf",
  "desc": "Was eine Airsoft wirklich genauer macht, ob sich ein 6.01- oder 6.03-Lauf lohnt, und ein einfacher Test für zu Hause, mit dem du den Fehler findest.",
  "lead": "Reinige den Lauf, nimm gute BBs und prüf das Hop-up-Gummi, bevor du einen Lauf kaufst. Wenn du ihn tauschst, nimm 6.03: 6.01 bringt sehr wenig und verstopft öfter.",
  "s": [
   [
    "Miss zuerst deine Streuung",
    "<p>Ohne Test vorher und nachher weißt du nicht, ob das Teil geholfen hat. Es dauert zehn Minuten:</p><ol><li>Stell ein großes Stück Karton 20 Meter entfernt auf, an einem sicheren, windgeschützten Ort und mit Brille.</li><li>Leg die Replika auf einen Rucksack und stell das Hop-up ein.</li><li>Schieß zehn BBs in Halbautomatik und ziel immer auf denselben Punkt.</li><li>Miss den Abstand zwischen den zwei am weitesten entfernten Treffern und schreib ihn auf.</li><li>Mach das noch zweimal. Eine einzelne Gruppe kann Glück sein.</li></ol>"
   ],
   [
    "Was der Karton dir sagt",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Was du siehst</th><th scope=\"col\">Prüf zuerst</th></tr></thead><tbody><tr><th scope=\"row\">Enge Gruppe, aber daneben</th><td>Dein Visier. Die Replika ist in Ordnung</td></tr><tr><th scope=\"row\">Alles zieht zur selben Seite</th><td>Gummi nicht mittig oder Hop-up verdreht</td></tr><tr><th scope=\"row\">Manche steigen, manche fallen</th><td>Abgenutztes oder schmutziges Gummi oder Luftlecks</td></tr><tr><th scope=\"row\">Meist eng, ab und zu ein Ausreißer</th><td>Schlechte BBs oder schmutziger Lauf</td></tr><tr><th scope=\"row\">Schlechter als vor ein paar Monaten</th><td>Reinigen, dann das Gummi prüfen</td></tr></tbody></table></div>"
   ],
   [
    "Wofür du zuerst Geld ausgibst",
    "<ol><li><b>Reinigung.</b> Zieh den Putzstock mit trockenem Tuch durch. Halt Silikon vom Gummi fern, denn es muss die BB greifen.</li><li><b>BBs.</b> Rund, ohne Naht, von einer bekannten Marke. Vergleich zwei Gewichte.</li><li><b>Hop-up-Gummi.</b> Es versetzt die BB in Drehung. Weich für normale Energie und Kälte, härter für DMRs und Sniper.</li><li><b>Nichts Lockeres.</b> Bewegt sich der Innenlauf im Außenlauf, geht jeder Schuss anders. Manchmal hilft etwas Klebeband.</li><li><b>Innenlauf.</b> Als Letztes auf der Liste.</li></ol><p>Die Teile stehen unter <a href=\"@c/hop-up-y-canones-internos/\">Hop-up und Innenläufe</a>.</p>"
   ],
   [
    "6.01- oder 6.03-Lauf?",
    "<p>Die Zahl ist der Innendurchmesser in Millimetern. Eine BB ist etwa 5,95 mm dick, also ändert sich der Spalt um sie herum:</p><div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Lauf</th><th scope=\"col\">Spalt</th><th scope=\"col\">Für wen</th></tr></thead><tbody><tr><th scope=\"row\">6.05 oder mehr</th><td>0,10 mm</td><td>Üblich bei Serienreplikas. Verträgt fast jede BB</td></tr><tr><th scope=\"row\">6.03</th><td>0,08 mm</td><td>Fast alle</td></tr><tr><th scope=\"row\">6.01</th><td>0,06 mm</td><td>Spieler mit sehr guten BBs, die oft reinigen</td></tr></tbody></table></div><p>Fox Airsoft, ein Shop, der beide verkauft, nennt den Gewinn von 6.03 zu 6.01 marginal und empfiehlt den meisten 6.03. Tests in Foren gehen in beide Richtungen, und mehrere Spieler sagen, dass die Verarbeitung des Laufs mehr zählt als diese zwei Hundertstel.</p>"
   ],
   [
    "Und ein längerer Lauf?",
    "<p>Wir haben keinen soliden Test gefunden, der zeigt, dass ein längerer Lauf enger streut. Er muss auch zu der Luftmenge passen, die dein Zylinder bewegt, und zu lang kann er dich Leistung kosten. Willst du Präzision, bleib bei der Serienlänge.</p>"
   ],
   [
    "Was kein Teil behebt",
    "<p>Ein neuer Lauf gleicht weder Wind noch einen verrissenen Abzug aus. Haltung und Abzug zu üben kostet nichts, und Übungen findest du beim <a href=\"@tiro-en-seco/\">Trockentraining</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Ist ein 6.01- oder 6.03-Lauf besser?",
    "Für die meisten 6.03. Ein 6.01 bringt sehr wenig, braucht sehr gute BBs und verstopft leichter."
   ],
   [
    "Bringt ein Präzisionslauf mehr Reichweite?",
    "Sehr wenig. Die Reichweite kommt vor allem vom Hop-up und vom Gewicht der BB."
   ],
   [
    "Wie oft sollte ich den Lauf reinigen?",
    "Das hängt davon ab, wie viel du spielst und welche BBs du nimmst. Einmal kurz nach jedem Spiel ist eine gute Gewohnheit, und mit 6.01 fast Pflicht."
   ],
   [
    "Warum schießt meine Replika zur Seite?",
    "Fast immer ist es das Hop-up-Gummi, verdreht oder abgenutzt. Öffne die Kammer, setz es mittig und teste noch einmal."
   ]
  ],
  "nota": "Die Reihenfolge ist unsere Meinung, abgeglichen mit den Quellen."
 },
 "full-metal-airsoft": {
  "corto": "Was aus Metall ist, wie viel schwerer es ist und ob es sich lohnt",
  "titulo": "Full-Metal-Airsoft: was es bedeutet und ob es sich lohnt",
  "h1": "Full-Metal-Airsoft: was es bedeutet und wann es sich lohnt",
  "desc": "Welche Teile bei einer Full-Metal-Airsoft aus Metall sind, wie viel schwerer sie als Polymer ist und wann das bei Pistolen und Gewehren sinnvoll ist.",
  "lead": "„Full Metal“ heißt, dass der Körper der Replika aus Metall ist, auch wenn fast immer Kunststoffteile bleiben. Du merkst es am Gewicht und am Griffgefühl. Sie schießt dadurch weder weiter noch gerader.",
  "s": [
   [
    "Welche Teile aus Metall sind",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Bezeichnung</th><th scope=\"col\">Meist Metall</th><th scope=\"col\">Meist Kunststoff</th></tr></thead><tbody><tr><th scope=\"row\">Full-Metal-Gewehr</th><td>Gehäuse, Außenlauf und Handschutz</td><td>Griff und Schaft</td></tr><tr><th scope=\"row\">Full-Metal-Pistole</th><td>Schlitten und Griffstück</td><td>Griffschalen</td></tr><tr><th scope=\"row\">Pistole „Metal Version“</th><td>Schlitten</td><td>Griffstück</td></tr></tbody></table></div><p>Die Marken benutzen die Bezeichnung unterschiedlich, also sieh vor dem Bezahlen nach den Materialien. Manche Gewehre haben ein Metallgehäuse und erwähnen es im Namen nicht.</p>"
   ],
   [
    "Wie viel schwerer sie ist",
    "<p>Wir haben die Gewichte der AirsoftZone-Replikas in unserem Katalog verglichen. Der Wert ist das mittlere Modell jeder Gruppe:</p><div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Gruppe</th><th scope=\"col\">Modelle</th><th scope=\"col\">Gewicht</th></tr></thead><tbody><tr><th scope=\"row\">Elektrische M4 mit „Full Metal“ im Namen</th><td>21</td><td>2.890 g</td></tr><tr><th scope=\"row\">Alle anderen elektrischen M4</th><td>282</td><td>2.553 g</td></tr><tr><th scope=\"row\">Gaspistolen „Full Metal“</th><td>101</td><td>990 g</td></tr><tr><th scope=\"row\">Gaspistolen „Metal Version“</th><td>46</td><td>769 g</td></tr></tbody></table></div><p>Bei einer Pistole sind das etwa 220 Gramm, und die Hand merkt es. Bei einer M4 etwas über 300, was sich im Laden nach nichts anfühlt und nach vier Stunden nach ziemlich viel.</p>"
   ],
   [
    "Hält sie länger?",
    "<p>Das hängt vom Metall ab. Billige Gehäuse können aus weichen Legierungen sein, und viele Spieler in Foren nehmen lieber gutes Polymer. Polymer rostet auch nicht und lässt dir im Winter nicht die Hände frieren.</p><p>Was bei einer elektrischen meist kaputtgeht, liegt innen: Zahnräder, Piston, Kontakte. Ein Metallkörper schützt sie nicht. Lies <a href=\"@guias/averias-replica-electrica-airsoft/\">die häufigsten Fehler</a>.</p>"
   ],
   [
    "Bei Gaspistolen",
    "<p>Ein Metallschlitten ist schwerer, und das Gas muss ihn bei jedem Schuss bewegen. Dafür spürst du mehr Rückstoß. Wenn es kalt ist und der Druck sinkt, wird er als Erster träge. Hier steht, <a href=\"@guias/gas-airsoft-green-gas-co2-frio/\">welches Gas du im Winter nimmst</a>.</p><p>Hat deine Pistole einen Kunststoffschlitten wie die Serienmodelle von Tokyo Marui, nimm kein stärkeres Gas, als der Hersteller empfiehlt.</p>"
   ],
   [
    "Wann es sich lohnt",
    "<ul><li><b>Ja,</b> wenn du sammelst, nah am Original sein willst oder einfach das Gewicht magst.</li><li><b>Ja,</b> bei einer 1911, denn die echte ist aus Metall.</li><li><b>Nicht nötig</b> bei einer Glock: Die echte hat ein Griffstück aus Polymer, also ist sie mit Metallschlitten schon originalgetreu.</li><li><b>Nein,</b> wenn sie für Jugendliche ist oder du lange Spiele zu Fuß machst.</li></ul>"
   ],
   [
    "Modelle im Vergleich",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Replika</th><th scope=\"col\">Gewicht</th><th scope=\"col\">Preis</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/cyma-cm513-m4/\">Cyma CM513 (M4)</a></th><td>2.080 g</td><td>99,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/cyma-cm007-m4-ris-full-metal/\">Cyma CM007 (Full-Metal-M4)</a></th><td>3.207 g</td><td>189,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/we-hi-capa-5-1-k-full-metal-gbb/\">WE Hi-Capa 5.1 K Full Metal</a></th><td>1.000 g</td><td>99,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/kwc-m1911-full-metal-co2/\">KWC M1911 Full Metal CO2</a></th><td>890 g</td><td>146,90 €</td></tr></tbody></table></div><p>Preise von AirsoftZone, einem Shop, mit dem wir zusammenarbeiten, vom 20. Dezember 2026. Alle findest du unter <a href=\"@c/pistolas/\">Pistolen</a> und <a href=\"@c/fusiles-de-asalto/\">Sturmgewehre</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Was bedeutet Full Metal bei Airsoft?",
    "Dass der Hauptkörper der Replika aus Metall ist: Gehäuse und Außenlauf beim Gewehr, Schlitten und Griffstück bei der Pistole. Griffe und Schäfte sind meist weiter aus Kunststoff."
   ],
   [
    "Schießen Full-Metal-Airsofts stärker?",
    "Nein. Die Energie kommt von der Feder oder vom Gas. Eine Replika aus Metall und eine aus Polymer mit demselben Mechanismus schießen gleich."
   ],
   [
    "Kann ich mit einer Full-Metal-Airsoft Metall-BBs schießen?",
    "Im Spiel nie. Airsoft-BBs sind aus Kunststoff oder biologisch abbaubar. Stahlkugeln verletzen viel stärker und können die Replika zerstören."
   ]
  ]
 },
 "que-glock-airsoft-comprar": {
  "corto": "G17, G19 oder G18C, Gas oder CO2 und welche Magazine passen",
  "titulo": "Welche Airsoft-Glock kaufen: G17, G19, G18C, Gas oder CO2",
  "h1": "Welche Airsoft-Glock solltest du kaufen?",
  "desc": "Worin sich Glock 17, 19, 45 und 18C bei Airsoft unterscheiden, Gas oder CO2, Preise ab 92,90 €, welche Magazine passen und wie du keine mit 4,5 mm kaufst.",
  "lead": "Zum Spielen nimm eine Glock 17 mit Gas-Blowback: Holster gibt es überall und das Hop-up ist einstellbar. Prüf vor dem Bezahlen zwei Dinge: dass sie 6 mm hat und welche Magazine sie nimmt.",
  "s": [
   [
    "Welches Modell",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Modell</th><th scope=\"col\">Für wen</th><th scope=\"col\">Preis mit Gas</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/glock-g17-metal-version-gbb/\">G17</a></th><td>Fast alle. Volle Größe, 23 BBs</td><td>174,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/glock-g19-metal-version-gbb/\">G19</a></th><td>Kleine Hände, oder wer sie kürzer will. 20 BBs</td><td>189,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/glock-g45-metal-version-gbb-replica/\">G45</a></th><td>Kurzer Schlitten, langer Griff. 22 BBs</td><td>179,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/glock-g18c-metal-version-gbb/\">G18C</a></th><td>Wer Vollauto will. Langes Magazin mit 50 BBs</td><td>199,90 €</td></tr></tbody></table></div><p>Sie haben die offizielle Glock-Lizenz und die Markings. Preise von AirsoftZone, einem Shop, mit dem wir zusammenarbeiten, vom 20. Dezember 2026.</p>"
   ],
   [
    "Gen 3, Gen 4 oder Gen 5?",
    "<p>Vor allem der Griff ändert sich. Gen 5 hat keine Fingermulden mehr und den Verschlussfanghebel auf beiden Seiten, was Linkshänder freut. MOS-Versionen sind für ein Red Dot vorbereitet.</p><p>Nimm sie in die Hand, wenn du kannst. Sie schießen alle ungefähr gleich.</p>"
   ],
   [
    "Gas oder CO2",
    "<p>Die billigsten CO2-Modelle, wie die <a href=\"@p/glock-g19-co2-replica/\">G19 für 92,90 €</a>, haben kein Blowback, und ihr Hop-up ist fest oder fehlt. Sie sind mit 453 bis 499 FPS angegeben, das sind mit einer 0,20-g-BB 1,9 bis 2,3 Joule. Das ist weit mehr, als viele Felder bei Pistolen erlauben. Heb sie dir zum Dosenschießen auf.</p><p>Es gibt auch CO2-Glocks mit Blowback, wie die <a href=\"@p/glock-g17-gen-5-mos-co2/\">G17 Gen 5 MOS</a> mit 305 FPS. Die taugen fürs Spiel und kommen besser mit Kälte zurecht. Mehr unter <a href=\"@guias/gas-airsoft-green-gas-co2-frio/\">Green Gas oder CO2</a>.</p>"
   ],
   [
    "Magazine sind nicht alle gleich",
    "<ul><li><b>Lizenzierte Glocks (Umarex/VFC)</b> nehmen ihre eigenen. RedWolf warnt, dass seine G17 Gen 5 V2 nur Magazine von Umarex/VFC annimmt.</li><li><b>Dem Muster von Tokyo Marui</b> folgen die <a href=\"@p/tokyo-marui-glock-17-gen-4/\">Tokyo Marui Glock 17</a>, die <a href=\"@p/action-army-aap-01-assassin/\">AAP-01</a> und viele andere. Dafür gibt es die meisten Teile. Hier ist <a href=\"@compatibles/glock-tm/\">alles, was passt</a>.</li></ul><p>Ein Gasmagazin für eine lizenzierte Glock kostet 42,90 €. Zwei Ersatzmagazine kosten halb so viel wie eine weitere Pistole, also plan sie ein.</p>"
   ],
   [
    "Vorsicht bei Versionen mit 4,5 mm",
    "<p>Umarex verkauft auch eine Glock 17, die Stahlkugeln mit 4,5 mm schießt. Sie sieht fast gleich aus, ist aber eine Druckluftwaffe und darf nie gegen Menschen benutzt werden. Auf der Schachtel und in der Beschreibung muss 6 mm stehen.</p>"
   ],
   [
    "Wenn dir das Logo egal ist",
    "<p>Die <a href=\"@p/action-army-aap-01-assassin/\">AAP-01</a> kostet 94,90 €, nimmt Magazine nach dem Muster von Tokyo Marui und hat mehr Teile als jede andere Pistole. Sie ist keine Glock, aber zum Spielen bekommst du mehr für weniger Geld. Sieh dir <a href=\"@p/action-army-aap-01-assassin/\">ihre Teile und bekannten Probleme</a> an.</p>"
   ]
  ],
  "faq": [
   [
    "Was ist die beste Airsoft-Glock?",
    "Für die meisten eine Glock 17 mit Gas-Blowback. Willst du viele Teile tauschen, such eine nach dem Muster von Tokyo Marui."
   ],
   [
    "Gibt es elektrische Airsoft-Glocks?",
    "Ja. Die Tokyo Marui Glock 18C und die Cyma CM.030 laufen mit Akku. Sie haben keinen Rückstoß und weniger Energie, aber Kälte macht ihnen nichts aus."
   ],
   [
    "Gibt es eine Full-Metal-Glock für Airsoft?",
    "Der Schlitten ist meist aus Metall. Das Griffstück ist aus Polymer, wie bei der echten Glock."
   ]
  ],
  "nota": "Prüf immer die Joule-Grenze deines Feldes für Pistolen, denn sie ist unterschiedlich."
 },
 "que-m4-airsoft-comprar": {
  "corto": "Nach Budget, von 100 bis 550 €, und worauf du achtest",
  "titulo": "Welche Airsoft-M4 für dein Budget kaufen (2026)",
  "h1": "Welche Airsoft-M4 du für dein Budget kaufst",
  "desc": "Airsoft-M4 nach Preis, ab 99,90 €: Cyma, G&G, Specna Arms und Gas-M4. Was du bei FPS, Gewicht, Handschutz und Länge vor dem Kauf prüfst.",
  "lead": "Fang mit einer elektrischen M4 zwischen 130 und 200 € an. Die G&G CM16 Raider ist eine sichere Wahl und schießt mit 1 Joule. Gas-M4 machen mehr Spaß, kosten aber mehr als doppelt so viel und mögen keine Kälte.",
  "s": [
   [
    "Nach Budget",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Replika</th><th scope=\"col\">Preis</th><th scope=\"col\">Gewicht</th><th scope=\"col\">FPS</th><th scope=\"col\">Warum</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/cyma-cm513-m4/\">Cyma CM513</a></th><td>99,90 €</td><td>2.080 g</td><td>404</td><td>Die günstigste, die das Nötige kann</td></tr><tr><th scope=\"row\"><a href=\"@p/g-g-cm16-raider/\">G&amp;G CM16 Raider</a></th><td>141,71 €</td><td>2.235 g</td><td>328</td><td>Leicht, mit feldtauglicher Energie</td></tr><tr><th scope=\"row\"><a href=\"@p/specna-arms-sa-e01-edge/\">Specna Arms SA-E01 Edge</a></th><td>142,75 €</td><td>2.910 g</td><td>404</td><td>Schwerer und gut ausgestattet</td></tr><tr><th scope=\"row\"><a href=\"@p/cyma-cm007-m4-ris-full-metal/\">Cyma CM007 Full Metal</a></th><td>189,90 €</td><td>3.207 g</td><td>397</td><td>Für alle, die Gewicht wollen</td></tr><tr><th scope=\"row\"><a href=\"@p/we-m4-ris-cqb-gbr-v3/\">WE M4 RIS CQB (Gas)</a></th><td>394,90 €</td><td>3.409 g</td><td>404</td><td>Rückstoß, mit Gasmagazinen</td></tr></tbody></table></div><p>Preise und Daten von AirsoftZone, einem Shop, mit dem wir zusammenarbeiten, vom 20. Dezember 2026. Sieh auf jeder Seite nach dem heutigen Preis.</p>"
   ],
   [
    "Achte auf die FPS",
    "<p>Mit einer 0,20-g-BB sind 328 FPS 1 Joule und 404 FPS 1,5. Viele kaufen die größere Zahl und fallen dann am Chrono durch. Frag zuerst dein Feld nach der Grenze.</p><ul><li><b>0.5J:</b> Halb-Joule-Versionen für Länder mit niedriger Grenze. Auf offenem Feld fehlt ihnen Reichweite.</li><li><b>S-AEG:</b> nur Halbautomatik, kein Vollauto.</li><li>Steht nichts hinter dem Namen, ist es meist Halb- und Vollauto.</li></ul>"
   ],
   [
    "Kurz oder lang",
    "<p>Die Länge des Außenlaufs ändert das Schießverhalten kaum. Eine kurze kommt besser durch Türen, eine lange hat mehr Platz für Akku und Zubehör. Spielst du drinnen und draußen, sind 10 Zoll ein guter Kompromiss.</p>"
   ],
   [
    "Worauf du in der Beschreibung achtest",
    "<ul><li><b>Handschutz:</b> An Picatinny oder M-LOK kannst du Griff und Lampe montieren. KeyMod-Zubehör wird selten.</li><li><b>Mosfet:</b> schützt die Abzugskontakte. Sinnvoll, wenn du 11,1-V-Akkus nehmen willst.</li><li><b>Schnellwechselfeder:</b> Damit änderst du die Energie, ohne die Gearbox zu öffnen.</li><li><b>Platz für den Akku:</b> Schaft oder Handschutz. Miss nach, bevor du den Akku kaufst.</li></ul><p>Alles, was an eine elektrische M4 passt, steht unter <a href=\"@compatibles/m4-aeg/\">M4-kompatible Teile</a>, und wie Teile aussehen, siehst du im <a href=\"@configurador/\">3D-Konfigurator</a>.</p>"
   ],
   [
    "Und eine Gas-M4?",
    "<p>Sie hat Rückstoß, bedient sich fast wie die echte und verlangt von allem mehr. Unter denen, die wir von AirsoftZone führen, liegt der mittlere Preis bei etwa 550 €, und jedes Magazin kostet viel mehr als ein elektrisches. Heb sie dir für die zweite Replika auf.</p>"
   ],
   [
    "Was dazukommt",
    "<p>Akku, Ladegerät, zwei oder drei Magazine und BBs. Ein 300er-Magazin für eine elektrische M4 kostet etwa 5 €. Die ganze Rechnung steht unter <a href=\"@guias/cuanto-cuesta-jugar-airsoft/\">was Airsoft kostet</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Was ist die beste Airsoft-M4 für Einsteiger?",
    "Eine elektrische aus der Mittelklasse, wie die G&G CM16 Raider oder die Specna Arms SA-E01 Edge. Beide kosten rund 140 Euro."
   ],
   [
    "Lohnt sich eine Airsoft-M4 für 100 Euro?",
    "Ja, um herauszufinden, ob dir das Hobby gefällt. Für 40 Euro mehr haben G&G und Specna Arms einen besseren Ruf."
   ],
   [
    "Nehmen alle Airsoft-M4 die gleichen Magazine?",
    "Fast alle elektrischen M4 teilen sich die Magazine. Gas-M4 nicht: Jede Marke hat eigene, auch wenn manche dem Muster Tokyo Marui MWS folgen."
   ],
   [
    "Welchen Akku braucht eine Airsoft-M4?",
    "Meist eine LiPo mit 7,4 V. Bevor du auf 11,1 V gehst, prüf, ob die Replika dafür gebaut ist."
   ]
  ]
 },
 "airsoft-o-paintball": {
  "corto": "Was mehr wehtut, was mehr kostet und was zu dir passt",
  "titulo": "Airsoft oder Paintball: Schmerz, Kosten, Unterschiede",
  "h1": "Airsoft oder Paintball: die Unterschiede und was du wählst",
  "desc": "Airsoft und Paintball im Vergleich: Munition, Energie, Schmerz, Kosten und Spielweise. Dazu der Unterschied zwischen Airsoft-Replikas und Druckluftwaffen.",
  "lead": "Paintball markiert dich mit Farbe, tut mehr weh und passt zu Geburtstag oder Junggesellenabschied. Airsoft benutzt kleine Kunststoff-BBs und realistische Replikas und lebt davon, dass Spieler Treffer zugeben.",
  "s": [
   [
    "Im direkten Vergleich",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">Airsoft</th><th scope=\"col\">Paintball</th></tr></thead><tbody><tr><th scope=\"row\">Munition</th><td>BB aus Kunststoff oder biologisch abbaubar, meist 6 mm</td><td>Kapsel mit Farbe, Kaliber .68 (etwa 17 mm)</td></tr><tr><th scope=\"row\">Gewicht</th><td>0,20 bis 0,45 g</td><td>Etwa 3 g</td></tr><tr><th scope=\"row\">Gesetzliches Maximum in Spanien</th><td>3,5 Joule</td><td>16 Joule</td></tr><tr><th scope=\"row\">Woran man den Treffer erkennt</th><td>Du sagst ihn an</td><td>Man sieht die Farbe</td></tr><tr><th scope=\"row\">Aussehen</th><td>Kopie einer echten Waffe</td><td>Markierer mit Hopper und Luftflasche</td></tr><tr><th scope=\"row\">Kapazität</th><td>20 bis 300 oder mehr pro Magazin</td><td>Etwa 200 im Hopper</td></tr></tbody></table></div><p>Die Energiegrenzen stammen aus der spanischen Verordnung, die beide Sportarten regelt. Andere Länder haben eigene, und Felder liegen meist darunter.</p>"
   ],
   [
    "Was mehr wehtut",
    "<p>Paintball. RedWolf gibt für einen Paintball etwa 12,5 Joule an und für eine Airsoft-BB 1,2, zehnmal weniger. Eine BB zwickt an einer Stelle. Ein Paintball schlägt dumpf auf und hinterlässt einen größeren blauen Fleck.</p><p>Augenschutz ist bei beiden Pflicht. Wir erklären, <a href=\"@guias/duele-el-airsoft/\">wie weh Airsoft tut</a>, je nach Entfernung.</p>"
   ],
   [
    "Was mehr kostet",
    "<p>Für einen einzelnen Tag liegen sie nah beieinander. Yumping-Angebote für Spanien vom Dezember 2026 zeigen Paintball ab 18 oder 25 € mit 100 oder 200 Kugeln inklusive und Airsoft ab 25 € mit Leihreplika.</p><p>Spielst du oft, ist Airsoft günstiger. Eine Flasche mit 4.000 biologisch abbaubaren BBs (0,25 g) kostet rund 12 €. Beim Paintball sind die 100 Kugeln aus dem Eintrittspreis schnell weg und dann zahlst du Nachschub.</p>"
   ],
   [
    "Wie man spielt",
    "<ul><li><b>Paintball:</b> kurze Spiele, schnelle Bewegung, Freundesgruppen. Das Feld leiht dir alles.</li><li><b>Airsoft:</b> längere Spiele, größere Entfernungen und mehr eigene Ausrüstung. Es reicht von schnellen Runden bis zu <a href=\"@guias/modos-de-juego-airsoft/\">ganztägigen Milsims</a>.</li></ul><p>Airsoft hat ein Problem, das Paintball nicht hat: Sagt jemand seine Treffer nicht an, gibt es keine Farbe als Beweis.</p>"
   ],
   [
    "Was du wählst",
    "<ul><li>Zehn Freunde wollen einen lustigen Vormittag: Paintball.</li><li>Du magst realistische Replikas, Basteln oder Taktik: Airsoft.</li><li>Du hast Angst vor Schmerz: Airsoft, mit langen Ärmeln.</li><li>Du traust der Ehrlichkeit der Leute nicht: Paintball.</li></ul><p>Am besten leihst du dir für je einen Tag beides. Für Airsoft lies, <a href=\"@guias/primera-partida-airsoft/\">was du zum ersten Spiel mitbringst</a>.</p>"
   ],
   [
    "Airsoft-Replikas sind keine Druckluftwaffen",
    "<p>Luftgewehre und Luftpistolen schießen Diabolos oder Kugeln aus Metall, meist 4,5 mm (.177). Sie sind fürs Scheibenschießen da und dürfen nie auf jemanden gerichtet werden. Manche 4,5-mm-Pistolen sehen genauso aus wie Airsoft, also achte darauf, dass 6 mm draufsteht.</p>"
   ]
  ],
  "faq": [
   [
    "Was tut mehr weh, Airsoft oder Paintball?",
    "Paintball. Die Kugel wiegt rund zehnmal mehr und trägt mehr Energie, deshalb sind die blauen Flecken größer."
   ],
   [
    "Ist Airsoft oder Paintball besser für Einsteiger?",
    "Paintball für eine Gruppe, die einmal spielt. Airsoft, wenn du ein Hobby suchst, weil die Munition viel billiger ist."
   ],
   [
    "Kann ich eine Paintballmaske für Airsoft benutzen?",
    "Viele Felder akzeptieren sie, weil sie für härtere Treffer gebaut sind. Frag deins, und nimm keine mit verkratzter oder angeschlagener Scheibe."
   ]
  ],
  "nota": "Die Preise sind Ab-Preise von Buchungsseiten. Frag beim Anbieter, was enthalten ist."
 },
 "cuanto-cuesta-jugar-airsoft": {
  "corto": "Ein Spiel, die erste Ausrüstung und die monatlichen Kosten",
  "titulo": "Was kostet Airsoft? Spiele, erste Ausrüstung und Unterhalt",
  "h1": "Was kostet Airsoft?",
  "desc": "Was ein Airsoft-Spiel mit Leihausrüstung kostet, eine komplette Erstausrüstung mit echten Preisen und was du danach für BBs und Gas ausgibst.",
  "lead": "In Spanien kostet ein Spiel mit Leihreplika meist 25 bis 40 €. Deine erste komplette Ausrüstung liegt bei etwa 280 €, und danach zahlst du vor allem den Eintritt und ein paar BBs.",
  "s": [
   [
    "Einen Tag ausprobieren",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Option</th><th scope=\"col\">Gesehener Preis</th><th scope=\"col\">Was du bekommst</th></tr></thead><tbody><tr><th scope=\"row\">Eintritt mit eigener Ausrüstung</th><td>Ab 10 €</td><td>Das Spiel, ohne Ausrüstung</td></tr><tr><th scope=\"row\">Mit Leihreplika</th><td>Ab 25 €</td><td>Eintritt und Replika</td></tr><tr><th scope=\"row\">Komplettpaket in Madrid</th><td>40 €</td><td>Replika, Weste, Overall, Brille und 1.000 BBs</td></tr></tbody></table></div><p>Das sind Yumping-Angebote für Spanien vom Dezember 2026, die ersten zwei bei Barcelona. Jedes Feld legt seinen Preis selbst fest. Frag vor dem Buchen, ob Schutzausrüstung und BBs enthalten sind.</p>"
   ],
   [
    "Deine erste Ausrüstung",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Artikel</th><th scope=\"col\">Preis</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/g-g-cm16-raider/\">Replika: G&amp;G CM16 Raider</a></th><td>141,71 €</td></tr><tr><th scope=\"row\"><a href=\"@p/bolle-chronosoft-bssi-black-frame-vented-tactical-goggles/\">Brille: Bollé Chronosoft</a></th><td>58,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/invader-gear-steel-half-face-mask/\">Untere Gittermaske</a></th><td>13,20 €</td></tr><tr><th scope=\"row\">LiPo-Akku 7,4 V</th><td>14,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/nimrod-e4-lipo-balance-charger/\">LiPo-Ladegerät</a></th><td>29,90 €</td></tr><tr><th scope=\"row\">Zwei 300er-Magazine</th><td>10,10 €</td></tr><tr><th scope=\"row\"><a href=\"@p/nimrod-0-25g-bio-bb-high-performance-4000rds/\">4.000 biologisch abbaubare BBs, 0,25 g</a></th><td>12,35 €</td></tr><tr><th scope=\"row\"><b>Summe</b></th><td><b>281,06 €</b></td></tr></tbody></table></div><p>Preise von AirsoftZone, einem Shop, mit dem wir zusammenarbeiten, vom 20. Dezember 2026, ohne Versand. Achte darauf, dass der Akku in deine Replika passt und denselben Stecker hat.</p><p>Zieh an, was du schon hast: Stiefel, lange Hose und Hoodie.</p>"
   ],
   [
    "Wo du sparen kannst",
    "<ul><li><b>Die Replika.</b> M4 gibt es ab 99,90 €. Lies, <a href=\"@guias/que-m4-airsoft-comprar/\">welche M4 du kaufst</a>.</li><li><b>Gebraucht,</b> wenn du sie vorher schießen siehst. Hier steht, <a href=\"@guias/comprar-replica-airsoft-segunda-mano/\">was du prüfst</a>.</li><li><b>Tarnkleidung.</b> Zum Anfangen brauchst du sie nicht.</li></ul><p>Spar nicht an Brille oder Ladegerät. Die Brille schützt deine Augen, und ein schlechtes Ladegerät kann eine LiPo zerstören oder in Brand setzen.</p>"
   ],
   [
    "Was du später ausgibst",
    "<ul><li><b>Eintritt</b> bei jedem Spiel. Das ist der größte Posten.</li><li><b>BBs:</b> 1.000 an einem Vormittag sind etwa 3 €.</li><li><b>Gas:</b> Eine 500-ml-Flasche kostet 11,90 €, nur wenn du eine Gas-Replika hast.</li><li><b>Reparaturen:</b> Ein Hop-up-Gummi oder eine Feder kostet ein paar Euro. Eine neue Gearbox ist etwas anderes.</li><li><b>Benzin:</b> Die meisten Felder liegen außerhalb der Städte.</li></ul>"
   ],
   [
    "Was viele vergessen",
    "<ul><li>Die Papiere. In Spanien brauchst du eine Karte vom Rathaus, um die Replika mitzuführen, also frag nach der Gebühr.</li><li>Eine Tasche für den Transport.</li><li>Upgrades. Spiel ein paar Monate mit allem im Serienzustand, bevor du <a href=\"@guias/primeras-mejoras-replica-electrica/\">Teile tauschst</a>.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Was kostet ein Airsoft-Spiel?",
    "In den spanischen Angeboten, die wir gesehen haben, ab 10 Euro mit eigener Ausrüstung und 25 bis 40 mit Leihreplika."
   ],
   [
    "Was kostet eine Airsoft-Replika?",
    "Elektrische M4 beginnen bei 100 Euro und Federdruckpistolen unter 40. Für einen guten Start plan 130 bis 200 ein."
   ],
   [
    "Ist Airsoft ein teures Hobby?",
    "Teuer ist der Anfang. Hast du die Ausrüstung, zahlst du Eintritt, Fahrt und ein paar BBs."
   ]
  ],
  "nota": "Preise ändern sich. Wir haben das Datum dazugeschrieben, damit du weißt, von wann sie sind."
 },
 "mejor-pistola-airsoft": {
  "corto": "AAP-01, Hi-Capa, Glock oder MK23: welche wofür",
  "titulo": "Beste Airsoft-Pistole fürs Geld: Welche kaufen?",
  "h1": "Die Airsoft-Pistole mit dem besten Preis-Leistungs-Verhältnis",
  "desc": "Welche Airsoft-Pistole passt zu deinem Budget: AAP-01, Hi-Capa, Glock, MK23 oder eine elektrische. Vorteile, Schwächen und Preise je Antrieb.",
  "lead": "Für die meisten ist es die Action Army AAP-01: Sie kostet rund 95 €, läuft ab Werk gut, und es gibt für alles Teile. Wenn dir Zuverlässigkeit wichtiger ist als der Preis, schau dir Tokyo Marui an.",
  "s": [
   [
    "Sechs Pistolen, die Spieler empfehlen",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Pistole</th><th scope=\"col\">Antrieb</th><th scope=\"col\">Größter Vorteil</th><th scope=\"col\">Größter Nachteil</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/action-army-aap-01-assassin/\">Action Army AAP-01</a></th><td>Gas-Blowback</td><td>Günstig, mit riesiger Teileauswahl</td><td>Der Hammer verschleißt</td></tr><tr><th scope=\"row\"><a href=\"@p/tokyo-marui-hi-capa-5-1/\">Tokyo Marui Hi-Capa 5.1</a></th><td>Gas-Blowback</td><td>Läuft weich und lässt sich am leichtesten umbauen</td><td>Der Kunststoffschlitten leidet unter Green Gas</td></tr><tr><th scope=\"row\"><a href=\"@p/tokyo-marui-glock-17-gen-4/\">Tokyo Marui Glock 17 Gen 4</a></th><td>Gas-Blowback</td><td>Eine der zuverlässigsten, auch bei Kälte</td><td>Kunststoffschlitten</td></tr><tr><th scope=\"row\"><a href=\"@p/tokyo-marui-mk23-socom/\">Tokyo Marui MK23</a></th><td>Gas, fester Schlitten</td><td>Sehr leise und präzise</td><td>Das Hop-up einzustellen ist fummelig</td></tr><tr><th scope=\"row\"><a href=\"@p/kj-works-cz-p-09/\">KJ Works CZ P-09</a></th><td>Gas oder CO2</td><td>Besitzer mögen die Metallversion</td><td>Manche Magazine verlieren Gas</td></tr><tr><th scope=\"row\"><a href=\"@p/cyma-cm127-aep/\">Cyma CM127</a></th><td>Elektrisch (AEP)</td><td>Braucht kein Gas und kostet wenig</td><td>Kein Rückstoß</td></tr></tbody></table></div><p>Soll es eine Glock sein? Dafür haben wir <a href=\"@guias/que-glock-airsoft-comprar/\">einen eigenen Ratgeber</a>. Und wenn du die AAP-01 nimmst, lies, <a href=\"@guias/mejoras-aap-01/\">was du zuerst verbessern solltest</a>.</p>"
   ],
   [
    "Gas, CO2, elektrisch oder Federdruck: was sie kosten",
    "<p>Der Antrieb verändert eine Pistole stärker als die Marke. Das kosten die günstigsten jeder Art im Shop, mit dem wir zusammenarbeiten:</p><ul><li><b>Federdruck, ab 16 €.</b> Du ziehst den Schlitten vor jedem Schuss zurück. Gut für zu Hause, im Spiel zu wenig.</li><li><b>Elektrisch (AEP), ab 42 €.</b> Sie läuft mit Akku, Kälte stört sie also weniger. Die von Cyma kosten 63 bis 90 €.</li><li><b>CO2, ab 52 €.</b> Schießt stärker und kommt besser mit Kälte klar. Miss sie am Chrony, bevor du sie mit aufs Spielfeld nimmst.</li><li><b>Gas-Blowback, ab 62 €.</b> Der Schlitten bewegt sich bei jedem Schuss. Die Metallmodelle von WE beginnen bei 97 €.</li></ul><p class=\"s\">Preise von AirsoftZone vom 20. Dezember 2026. Sie ändern sich oft, also schau auf der Produktseite nach dem heutigen.</p>"
   ],
   [
    "Bevor du bezahlst",
    "<ul><li><b>Das Limit auf deinem Spielfeld.</b> Manche CO2-Pistolen sind für Hallen zu stark. Rechne FPS mit <a href=\"@guias/calculadora-fps-julios-airsoft/\">dem Rechner</a> in Joule um.</li><li><b>Magazine.</b> Schau, was ein weiteres kostet und ob du es bekommst. In die AAP-01 passen Magazine für Glocks von Tokyo Marui.</li><li><b>Gas.</b> Marui-Pistolen sind für mildes Gas gemacht. Hier steht, <a href=\"@guias/gas-airsoft-green-gas-co2-frio/\">welches Gas passt und was Kälte ausmacht</a>.</li><li><b>Ob du sie brauchst.</b> Du hast noch keine Hauptwaffe? <a href=\"@guias/que-replica-de-airsoft-comprar-para-empezar/\">Dann fang damit an</a>.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Welche Airsoft-Pistole hat das beste Preis-Leistungs-Verhältnis?",
    "Die Action Army AAP-01 für rund 95 Euro. Rechne damit, früher oder später den Hammer zu tauschen."
   ],
   [
    "Welche Airsoft-Pistole ist am zuverlässigsten?",
    "Spieler nennen immer wieder Tokyo Marui, vor allem die Glock 17 und die Hi-Capa 5.1. Sie kosten mehr und haben einen Kunststoffschlitten."
   ],
   [
    "Sind Pistolen von WE gut?",
    "Die Meinungen gehen auseinander. Sie sind aus Metall und günstig, aber manche Spieler berichten von Ausfällen bei Kälte, andere sind zufrieden."
   ],
   [
    "Ist Gas oder CO2 besser?",
    "CO2 schießt stärker und verträgt Kälte besser. Gas schont die Pistole und überschreitet seltener das Limit des Spielfelds."
   ]
  ],
  "nota": "Die Auswahl stammt von uns und beruht auf dem, was Spieler und Käufer in den Quellen sagen. Von einigen Threads konnten wir nur Auszüge lesen. Wir haben nicht alle Pistolen ausprobiert. AirsoftZone ist ein Partnershop."
 },
 "mejores-marcas-airsoft": {
  "corto": "Tokyo Marui, VFC, G&G, Specna, Cyma …: welche wofür",
  "titulo": "Beste Airsoft-Marken: Welche passt zu dir?",
  "h1": "Die besten Airsoft-Marken und was jede gut kann",
  "desc": "Welche Airsoft-Marke wählen: Tokyo Marui, VFC, GHK, G&G, Specna Arms, Cyma, Krytac, LCT oder WE. Stärken und Schwächen laut Spielern.",
  "lead": "Keine Marke ist in allem die beste. Geht es um Zuverlässigkeit, fällt am häufigsten der Name Tokyo Marui. Für die erste günstige elektrische Airsoft: Cyma oder Specna Arms. Für realistische Gasgewehre: VFC oder GHK.",
  "s": [
   [
    "Welche Marke für welchen Zweck",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Du suchst</th><th scope=\"col\">Schau bei</th><th scope=\"col\">Warum</th></tr></thead><tbody><tr><th scope=\"row\">Deine erste elektrische Airsoft</th><td>Specna Arms, Cyma, G&amp;G</td><td>Viel Ausstattung für unter 200 €</td></tr><tr><th scope=\"row\">Eine elektrische, die lange hält</th><td>Krytac, Tokyo Marui</td><td>Guter Ruf ab Werk, dafür teurer</td></tr><tr><th scope=\"row\">Eine AK</th><td>Cyma, LCT, E&amp;L</td><td>Cyma wegen des Preises, LCT und E&amp;L wegen Holz und Stahl</td></tr><tr><th scope=\"row\">Ein Gasgewehr</th><td>Tokyo Marui (MWS), VFC, GHK</td><td>Die MWS ist zuverlässig, VFC und GHK sind realistisch</td></tr><tr><th scope=\"row\">Eine Pistole</th><td>Tokyo Marui, Action Army</td><td>Maruis fallen selten aus, die AAP-01 kostet rund 95 €</td></tr><tr><th scope=\"row\">Ein Sniper</th><td>Silverback, Novritsch, Tokyo Marui</td><td>Die ersten beiden sind fast spielfertig, die VSR-10 ist eine Basis zum Aufrüsten</td></tr></tbody></table></div>"
   ],
   [
    "Stärken und Schwächen",
    "<ul><li><b>Tokyo Marui.</b> Funktioniert ab Werk, und Teile gibt es überall. Dafür wenig Leistung und viel Kunststoff.</li><li><b>VFC.</b> Außen mit das Beste, was es gibt, mit offiziellen Lizenzen. Bei den Innenteilen gehen die Meinungen weit auseinander.</li><li><b>GHK.</b> Robuste, realistische Gaswaffen. In einem neueren Thread schreibt ein Spieler, die Qualitätskontrolle habe nachgelassen.</li><li><b>G&amp;G.</b> Sehr verbreitet bei Einsteigern. Manche finden sie inzwischen zu teuer für das, was man bekommt.</li><li><b>Specna Arms.</b> Viel Ausstattung fürs Geld. Die Verarbeitung schwankt von Stück zu Stück.</li><li><b>Cyma.</b> Die Metall-AKs haben einen sehr guten Ruf. Bei den M4 sind Spieler skeptischer.</li><li><b>Krytac.</b> Gute Gearbox, gute Verarbeitung. Manchen ist sie zu teuer.</li><li><b>WE.</b> Riesige Auswahl an Gaswaffen zu niedrigen Preisen. Beim Verschleiß wird sie am meisten kritisiert.</li></ul>"
   ],
   [
    "Marken mit den meisten Tests auf dieser Website",
    "<p>Wir haben gezählt, wie viele Replikas jeder Marke im Katalog stehen und wie viele Videotests es dazu gibt:</p><div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Marke</th><th scope=\"col\">Replikas</th><th scope=\"col\">Videotests</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@marca/tokyo-marui/\">Tokyo Marui</a></th><td>84</td><td>155</td></tr><tr><th scope=\"row\"><a href=\"@marca/vfc/\">VFC</a></th><td>50</td><td>176</td></tr><tr><th scope=\"row\"><a href=\"@marca/novritsch/\">Novritsch</a></th><td>27</td><td>59</td></tr><tr><th scope=\"row\"><a href=\"@marca/g-g/\">G&amp;G</a></th><td>334</td><td>56</td></tr><tr><th scope=\"row\"><a href=\"@marca/we/\">WE</a></th><td>95</td><td>56</td></tr><tr><th scope=\"row\"><a href=\"@marca/cyma/\">Cyma</a></th><td>167</td><td>45</td></tr><tr><th scope=\"row\"><a href=\"@marca/double-eagle/\">Double Eagle</a></th><td>20</td><td>45</td></tr><tr><th scope=\"row\"><a href=\"@marca/lancer-tactical/\">Lancer Tactical</a></th><td>19</td><td>35</td></tr><tr><th scope=\"row\"><a href=\"@marca/specna-arms/\">Specna Arms</a></th><td>39</td><td>34</td></tr><tr><th scope=\"row\"><a href=\"@marca/ghk/\">GHK</a></th><td>11</td><td>31</td></tr></tbody></table></div><p class=\"s\">Stand: 28. Dezember 2026. Mehr Videos machen eine Marke nicht besser. Du kannst dir vor dem Kauf nur mehr ansehen.</p>"
   ],
   [
    "Was dir die Marke nicht verrät",
    "<ul><li><b>Der Name auf der Verpackung kann eine Lizenz sein.</b> Manche Glocks von Umarex baut zum Beispiel VFC.</li><li><b>Innerhalb einer Marke gibt es große Unterschiede.</b> Lies über die Schwächen deines Modells in <a href=\"@merece-la-pena/\">Lohnt es sich?</a></li><li><b>Ersatzteile zählen mehr als das Logo.</b> Schau vorher, <a href=\"@compatibilidades/\">welche Teile passen</a>.</li><li><b>Immer noch unsicher?</b> Der <a href=\"@tu-replica/\">Test mit sieben Fragen</a> schlägt dir drei Modelle vor.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Was ist die beste Airsoft-Marke?",
    "Bei der Zuverlässigkeit lautet die häufigste Antwort Tokyo Marui. Sonst kommt es darauf an: Cyma und Specna Arms beim Preis, VFC und GHK bei realistischen Gaswaffen."
   ],
   [
    "Welche Airsoft-Marke bietet am meisten fürs Geld?",
    "Bei elektrischen Replikas mit kleinem Budget werden Cyma und Specna Arms am häufigsten empfohlen."
   ],
   [
    "Ist VFC eine gute Marke?",
    "Bei Verarbeitung und Realismus ja. Wie zuverlässig die Innenteile sind, darüber sind sich Spieler nicht einig."
   ],
   [
    "Welche Airsoft-Marke eignet sich für Anfänger?",
    "Specna Arms, Cyma oder G&G. Alle drei haben elektrische M4 für unter 200 Euro, und Teile sind leicht zu finden."
   ]
  ],
  "nota": "Das sind Meinungen von Spielern und einem Shop, keine eigenen Tests. Von einigen Threads konnten wir nur Auszüge lesen. Keine Marke hat dafür bezahlt, hier zu stehen."
 }
};
