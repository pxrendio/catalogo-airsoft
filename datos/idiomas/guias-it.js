// Guías en italiano. Mismos campos que `en` en datos/guias.js y datos/guias-mas.js.
window.IDIOMAS.it.guias = {
 "airsoft-legal-espana-tarjeta-de-armas": {
  "corto": "Cosa dice la legge spagnola, tessera A o B, e da che età",
  "titulo": "Il softair è legale in Spagna? Tessera e limiti in joule",
  "h1": "Il softair è legale in Spagna? Tessera d'armi, età e joule",
  "desc": "Il softair è legale in Spagna. Il limite di 3,5 joule, quando serve la tessera d'armi spagnola, tessera A o B, età minima e dove si chiede, con le fonti.",
  "lead": "Sì, il softair è legale in Spagna. La replica non può superare i 3,5 joule e, per portarla e usarla fuori casa, ti serve una tessera d'armi del tuo comune. Quelle a molla vanno sulla tessera B, quelle automatiche sulla A.",
  "s": [
   [
    "Questa guida parla solo della Spagna",
    "<p>Tutto quello che segue è legge spagnola e non vale negli altri paesi. Per il tuo, apri le <a href=\"@normas/\">leggi sul softair per paese</a>.</p>"
   ],
   [
    "Che limiti mette la legge",
    "<p>L'Orden INT/2860/2012 spagnola definisce cos'è una replica da softair. Deve rispettare tutte e tre le condizioni:</p><ul><li><b>Energia:</b> al massimo 3,5 joule alla volata.</li><li><b>Peso del pallino:</b> al massimo 0,45 grammi.</li><li><b>Diametro del pallino:</b> al massimo 8 millimetri.</li></ul><p>Questo è il limite di legge. Ogni campo mette il suo, quasi sempre più basso, ed è quello che conta il giorno della partita. Puoi convertire i tuoi FPS in joule con la <a href=\"@guias/calculadora-fps-julios-airsoft/\">calcolatrice</a>.</p>"
   ],
   [
    "Tessera A o tessera B",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">Tessera A</th><th scope=\"col\">Tessera B</th></tr></thead><tbody><tr><th scope=\"row\">Categoria</th><td>4.ª, 1</td><td>4.ª, 2</td></tr><tr><th scope=\"row\">Repliche</th><td>Automatiche, e quelle a gas semiautomatiche o a ripetizione</td><td>A molla, e quelle a gas a colpo singolo</td></tr><tr><th scope=\"row\">Quante</th><td>Fino a 6</td><td>Senza limite</td></tr><tr><th scope=\"row\">Validità</th><td>5 anni</td><td>Permanente</td></tr></tbody></table></div><p>Il comune può ridurre il numero di repliche e la durata. Guarda la categoria scritta sui documenti della tua replica, perché è quella che conta.</p>"
   ],
   [
    "Dove si chiede e che documenti servono",
    "<p>Si chiede al comune in cui abiti e la concede il sindaco. I documenti cambiano da un posto all'altro, quindi guarda prima il sito del tuo comune. Due esempi:</p><ul><li><b>Saragozza</b> non dà più di tre tessere a persona.</li><li><b>Almería</b>, secondo la guida alle pratiche Papelea, chiede documento d'identità, certificato penale, certificato medico e psicologico, fattura della replica e un documento di un armiere con marca, modello, numero e categoria.</li></ul><p>Conserva sempre la fattura e i documenti che arrivano con la replica.</p>"
   ],
   [
    "Se giochi in un altro comune",
    "<p>Il regolamento spagnolo sulle armi dice che la tessera vale solo nel comune che la concede, e Saragozza lo conferma sul suo sito. Se vai a giocare altrove, chiedi al campo o al suo comune cosa ti serve. Porta la replica scarica, nella custodia e con la tessera.</p>"
   ]
  ],
  "faq": [
   [
    "Serve la tessera per tenere una replica in casa in Spagna?",
    "Il regolamento chiede la tessera per portare e usare la replica fuori casa. Il comune di Saragozza spiega che comprarla non la rende obbligatoria, ma trasportarla e usarla in un'attività autorizzata sì."
   ],
   [
    "A che età si può avere la tessera spagnola per il softair?",
    "Per la tessera A devi avere almeno 14 anni. Se sei minorenne, il comune può chiedere l'autorizzazione dei genitori o tutori."
   ],
   [
    "Quanti joule può avere una replica da softair in Spagna?",
    "Al massimo 3,5 joule alla volata, con pallini fino a 0,45 grammi. I campi di solito mettono limiti più bassi."
   ]
  ],
  "nota": "È un riassunto per orientarti, non una consulenza legale. In caso di dubbio valgono il BOE (la gazzetta ufficiale spagnola) e il tuo comune."
 },
 "calculadora-fps-julios-airsoft": {
  "corto": "Converti gli FPS in joule con qualsiasi peso di pallino",
  "titulo": "Calcolatrice da FPS a joule per il softair (con tabella)",
  "h1": "Calcolatrice da FPS a joule per il softair",
  "desc": "Converti gli FPS della tua replica in joule secondo il peso del pallino e vedi quanti FPS sono con altri pallini. Con tabella e limite di legge in Spagna.",
  "lead": "Inserisci gli FPS del cronografo e il peso del pallino con cui hai misurato. Come riferimento, 350 FPS con un pallino da 0,20 g sono 1,14 joule.",
  "s": [
   [
    "Calcola i tuoi joule",
    "<form class=\"calc-fps\" id=\"calc-fps\"><label>FPS <input name=\"fps\" type=\"number\" inputmode=\"decimal\" min=\"50\" max=\"900\" value=\"350\"></label><label>Peso del pallino <select name=\"g\"><option value=\"0.12\">0,12 g</option><option value=\"0.2\" selected>0,20 g</option><option value=\"0.23\">0,23 g</option><option value=\"0.25\">0,25 g</option><option value=\"0.28\">0,28 g</option><option value=\"0.3\">0,30 g</option><option value=\"0.32\">0,32 g</option><option value=\"0.36\">0,36 g</option><option value=\"0.4\">0,40 g</option><option value=\"0.43\">0,43 g</option><option value=\"0.45\">0,45 g</option></select></label><output aria-live=\"polite\"><b>1,14 J</b></output></form>"
   ],
   [
    "Tabella da FPS a joule",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">FPS</th><th scope=\"col\">0,20 g</th><th scope=\"col\">0,25 g</th><th scope=\"col\">0,28 g</th><th scope=\"col\">0,30 g</th><th scope=\"col\">0,36 g</th><th scope=\"col\">0,43 g</th></tr></thead><tbody><tr><th scope=\"row\">250</th><td>0,58 J</td><td>0,73 J</td><td>0,81 J</td><td>0,87 J</td><td>1,05 J</td><td>1,25 J</td></tr><tr><th scope=\"row\">280</th><td>0,73 J</td><td>0,91 J</td><td>1,02 J</td><td>1,09 J</td><td>1,31 J</td><td>1,57 J</td></tr><tr><th scope=\"row\">300</th><td>0,84 J</td><td>1,05 J</td><td>1,17 J</td><td>1,25 J</td><td>1,51 J</td><td>1,80 J</td></tr><tr><th scope=\"row\">330</th><td>1,01 J</td><td>1,26 J</td><td>1,42 J</td><td>1,52 J</td><td>1,82 J</td><td>2,18 J</td></tr><tr><th scope=\"row\">350</th><td>1,14 J</td><td>1,42 J</td><td>1,59 J</td><td>1,71 J</td><td>2,05 J</td><td>2,45 J</td></tr><tr><th scope=\"row\">370</th><td>1,27 J</td><td>1,59 J</td><td>1,78 J</td><td>1,91 J</td><td>2,29 J</td><td>2,73 J</td></tr><tr><th scope=\"row\">400</th><td>1,49 J</td><td>1,86 J</td><td>2,08 J</td><td>2,23 J</td><td>2,68 J</td><td>3,20 J</td></tr><tr><th scope=\"row\">450</th><td>1,88 J</td><td>2,35 J</td><td>2,63 J</td><td>2,82 J</td><td>3,39 J</td><td>4,04 J</td></tr><tr><th scope=\"row\">500</th><td>2,32 J</td><td>2,90 J</td><td>3,25 J</td><td>3,48 J</td><td>4,18 J</td><td>4,99 J</td></tr><tr><th scope=\"row\">550</th><td>2,81 J</td><td>3,51 J</td><td>3,93 J</td><td>4,22 J</td><td>5,06 J</td><td>6,04 J</td></tr></tbody></table></div><p>Cerca la riga con gli FPS del cronografo e la colonna del pallino che hai usato.</p>"
   ],
   [
    "Quanti FPS sono la stessa energia con un altro pallino",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Joule</th><th scope=\"col\">0,20 g</th><th scope=\"col\">0,25 g</th><th scope=\"col\">0,28 g</th><th scope=\"col\">0,30 g</th><th scope=\"col\">0,36 g</th><th scope=\"col\">0,43 g</th></tr></thead><tbody><tr><th scope=\"row\">1,00 J</th><td>328</td><td>293</td><td>277</td><td>268</td><td>245</td><td>224</td></tr><tr><th scope=\"row\">1,14 J</th><td>350</td><td>313</td><td>296</td><td>286</td><td>261</td><td>239</td></tr><tr><th scope=\"row\">1,50 J</th><td>402</td><td>359</td><td>340</td><td>328</td><td>299</td><td>274</td></tr><tr><th scope=\"row\">2,00 J</th><td>464</td><td>415</td><td>392</td><td>379</td><td>346</td><td>316</td></tr><tr><th scope=\"row\">2,50 J</th><td>519</td><td>464</td><td>438</td><td>424</td><td>387</td><td>354</td></tr><tr><th scope=\"row\">3,50 J</th><td>614</td><td>549</td><td>519</td><td>501</td><td>457</td><td>419</td></tr></tbody></table></div><p>La riga da 3,5 J è il massimo di legge in Spagna. Gli altri paesi hanno valori diversi: cerca il tuo nelle <a href=\"@normas/\">leggi sul softair per paese</a>. I campi di solito permettono meno.</p>"
   ],
   [
    "Come si calcola",
    "<p>Joule = ½ × peso del pallino in chili × velocità in metri al secondo al quadrato. Per passare da FPS a metri al secondo, moltiplica per 0,3048.</p><p>Con pallini più pesanti alcune repliche danno più joule che con lo 0,20 g, perché sfruttano meglio l'aria. Si chiama «joule creep». Misura sempre con il pallino con cui giocherai.</p>"
   ]
  ],
  "faq": [
   [
    "Quanti joule sono 350 FPS?",
    "Con un pallino da 0,20 g, 350 FPS sono 1,14 joule. Con un pallino da 0,25 g, gli stessi 350 FPS sono 1,42 joule."
   ],
   [
    "Quanti FPS sono 1 joule?",
    "Con un pallino da 0,20 g, 1 joule sono circa 328 FPS. Con 0,25 g sono 293, e con 0,28 g 277."
   ],
   [
    "Qual è il limite di legge in joule per il softair?",
    "Dipende dal paese. In Spagna sono 3,5 joule, circa 614 FPS con un pallino da 0,20 g. Il limite del tuo campo sarà quasi di sicuro più basso."
   ]
  ]
 },
 "que-peso-de-bolas-airsoft-usar": {
  "corto": "0,20, 0,25, 0,28 o più, secondo la potenza",
  "titulo": "Che peso di pallini da softair usare: 0,20, 0,25 o 0,28",
  "h1": "Che peso di pallini da softair uso?",
  "desc": "Tabella per scegliere pallini da softair da 0,20, 0,25, 0,28 g o più secondo gli FPS e i joule della tua replica, e cosa cambia salendo di peso.",
  "lead": "Per la maggior parte delle repliche elettriche e delle pistole, parti dallo 0,25 g. Se la tua replica supera 1 joule o giochi all'aperto, prova lo 0,28 g. I cecchini usano da 0,40 g in su.",
  "s": [
   [
    "Tabella dei pesi secondo la potenza",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Pallino</th><th scope=\"col\">FPS (con 0,20 g)</th><th scope=\"col\">Joule</th></tr></thead><tbody><tr><th scope=\"row\">0,25 g</th><td>230–330</td><td>0,5–1,0</td></tr><tr><th scope=\"row\">0,28 g</th><td>330–400</td><td>1,0–1,5</td></tr><tr><th scope=\"row\">0,30 g</th><td>360–400</td><td>1,2–1,5</td></tr><tr><th scope=\"row\">0,36 g</th><td>400–470</td><td>1,5–2,0</td></tr><tr><th scope=\"row\">0,40 g</th><td>430–520</td><td>1,7–2,5</td></tr><tr><th scope=\"row\">0,43 g</th><td>450–520</td><td>1,9–2,5</td></tr><tr><th scope=\"row\">0,46 g*</th><td>490–700</td><td>2,2–4,5</td></tr></tbody></table></div><p>Sono gli intervalli che dà Novritsch, indicativi. *In Spagna il pallino non può pesare più di 0,45 g né la replica superare i 3,5 joule, quindi l'ultima riga lì non è permessa. Controlla il limite nel <a href=\"@normas/\">tuo paese</a>.</p>"
   ],
   [
    "Cosa cambia salendo di peso",
    "<ul><li><b>Più pesante:</b> vola più stabile, il vento lo sposta meno e da lontano la rosata è più stretta. Ci mette di più ad arrivare.</li><li><b>Più leggero:</b> esce più veloce, va bene da vicino e costa meno. Da lontano devia prima.</li></ul><p>Se cambi peso, devi <a href=\"@guias/como-regular-el-hop-up/\">regolare di nuovo l'hop-up</a>. Se la tua replica non riesce ad alzare il pallino, scendi di peso.</p>"
   ],
   [
    "Prima di comprare",
    "<ul><li>Guarda quali pallini permette il tuo campo: molti limitano il peso o li chiedono biodegradabili.</li><li>Compra un sacchetto piccolo di due pesi e provali nella tua replica.</li><li>Non usare pallini raccolti da terra: possono bloccare o rompere la replica.</li></ul><p>Qui trovi i <a href=\"@c/bolas-gas-y-consumibles/\">pallini e materiali di consumo del catalogo</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Pallini da 0,20 o da 0,25 g?",
    "0,25 g per quasi tutto: regge meglio il vento e raggruppa meglio. Tieni lo 0,20 g per gli interni, le repliche deboli e il cronografo."
   ],
   [
    "Che pallini uso in una pistola a gas?",
    "Lo 0,25 g va bene per la maggior parte. Se alza il pallino con facilità, prova lo 0,28 g."
   ],
   [
    "Che pallini usa un cecchino da softair?",
    "Di solito 0,40 o 0,43 g. In Spagna il massimo di legge è 0,45 g."
   ]
  ]
 },
 "bateria-airsoft-7-4-o-11-1-mosfet": {
  "corto": "Quale va bene per la tua replica e a cosa serve il mosfet",
  "titulo": "Batteria softair: 7,4 o 11,1 V? Quando mettere il mosfet",
  "h1": "Batteria softair: 7,4 o 11,1 V? Mi serve un mosfet?",
  "desc": "Che batteria mettere nella tua replica elettrica: LiPo da 7,4 V, da 11,1 V o NiMH. Cosa consuma i pezzi, cosa fa un mosfet e come caricarla in sicurezza.",
  "lead": "Se la tua replica è di serie, metti una LiPo da 7,4 V. Quella da 11,1 V dà più cadenza e un grilletto più rapido, ma consuma prima i pezzi: usala solo se il produttore la ammette e hai un mosfet.",
  "s": [
   [
    "Confronto rapido",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">NiMH 9.6 V</th><th scope=\"col\">LiPo 7.4 V</th><th scope=\"col\">LiPo 11.1 V</th></tr></thead><tbody><tr><th scope=\"row\">Risposta</th><td>Normale</td><td>Buona</td><td>Molto rapida</td></tr><tr><th scope=\"row\">Usura</th><td>Bassa</td><td>Bassa</td><td>Alta</td></tr><tr><th scope=\"row\">Mosfet</th><td>Non serve</td><td>Consigliato</td><td>Sì</td></tr><tr><th scope=\"row\">Cura</th><td>Poca</td><td>Caricatore LiPo</td><td>Caricatore LiPo</td></tr><tr><th scope=\"row\">Per chi</th><td>Chi vuole una cosa semplice</td><td>Quasi tutti</td><td>Repliche predisposte</td></tr></tbody></table></div>"
   ],
   [
    "Cosa fa un mosfet",
    "<p>Senza mosfet, tutta la corrente del motore passa dai contatti del grilletto. Con tensioni alte fanno scintille, si bruciano e un giorno la replica smette di sparare. Con il mosfet dal grilletto passa solo un piccolo segnale e la corrente va dritta al motore.</p><p><b>Non</b> rinforza il gearbox. Anche con il mosfet, una 11,1 V resta dura per pignone, ingranaggi e pistone.</p>"
   ],
   [
    "Cosa guardare prima di comprare",
    "<ol><li><b>Che ci stia.</b> Misura lo spazio: è l'errore più comune.</li><li><b>Il connettore.</b> Tamiya o Deans (T). Dev'essere uguale a quello della tua replica.</li><li><b>La tensione</b> ammessa dal produttore. «LiPo ready» non vuol dire che regga gli 11,1 V.</li><li><b>I mAh</b> dicono quanto dura. Sulla potenza non dicono niente.</li></ol><p>Guarda le <a href=\"@c/baterias-y-cargadores-de-bateria/\">batterie del catalogo</a> e i <a href=\"@c/piezas-internas/\">pezzi interni</a>.</p>"
   ],
   [
    "Caricarla in sicurezza",
    "<ul><li>Usa sempre un caricatore LiPo con bilanciatore e collega lo spinotto piccolo.</li><li>Non lasciarla in carica da sola.</li><li>Se è gonfia o ammaccata, non usarla.</li><li>Staccala dalla replica quando hai finito.</li><li>Se non giochi per settimane, conservala a metà carica, con la modalità «storage» del caricatore.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Posso mettere una 11,1 V in una replica di serie?",
    "Solo se il produttore dice che la regge. Altrimenti usa una 7,4 V: funziona bene e consuma molto meno i pezzi."
   ],
   [
    "Cos'è un mosfet nel softair?",
    "Una scheda che toglie la corrente forte dai contatti del grilletto e la manda dritta al motore. Li protegge e migliora la risposta."
   ],
   [
    "È meglio LiPo o NiMH?",
    "Una LiPo da 7,4 V risponde meglio e occupa meno spazio. La NiMH perdona di più la poca cura. Per iniziare vanno bene tutte e due."
   ]
  ]
 },
 "como-regular-el-hop-up": {
  "corto": "Cos'è e come regolarlo in cinque minuti",
  "titulo": "Hop-up nel softair: cos'è e come regolarlo passo passo",
  "h1": "Hop-up: cos'è e come regolarlo",
  "desc": "L'hop-up fa girare il pallino perché vada più lontano. Come regolarlo passo passo, cosa fare se il pallino sale o cade, e cosa cambiare se non lo alza.",
  "lead": "L'hop-up è un gommino che sfiora il pallino e lo fa girare all'indietro perché voli più dritto e più lontano. È a posto quando il pallino va piatto e sale solo un po' alla fine, appena prima di cadere.",
  "s": [
   [
    "Come regolarlo, passo passo",
    "<ol><li>Metti gli occhiali e trova un posto sicuro con almeno 30 o 40 metri liberi.</li><li>Carica il pallino con cui giocherai. Se cambi peso, devi rifarlo.</li><li>Togli tutto l'hop-up. Il pallino cadrà presto.</li><li>Alzalo poco a poco e spara più volte in semi dopo ogni scatto.</li><li>Quando il pallino comincia a salire troppo, torna indietro di uno scatto.</li><li>Fermati quando va piatto e sale solo un po' alla fine.</li></ol>"
   ],
   [
    "Cosa ti dicono i tuoi tiri",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Cosa vedi</th><th scope=\"col\">Cosa non va</th><th scope=\"col\">Cosa fare</th></tr></thead><tbody><tr><th scope=\"row\">Il pallino cade subito</th><td>Poco hop-up</td><td>Sali di uno scatto</td></tr><tr><th scope=\"row\">Il pallino sale verso il cielo</th><td>Troppo hop-up</td><td>Scendi di uno scatto</td></tr><tr><th scope=\"row\">Alcuni salgono e altri cadono</th><td>Gommino sporco o consumato, o pallini scadenti</td><td>Pulisci la canna e prova altri pallini</td></tr><tr><th scope=\"row\">Neanche al massimo lo alza</th><td>Pallino troppo pesante</td><td>Scendi di peso o cambia il gommino</td></tr><tr><th scope=\"row\">Va sempre da un lato</th><td>Gommino girato o montato male</td><td>Smonta e rimettilo a posto</td></tr></tbody></table></div>"
   ],
   [
    "Dove si trova la rotella",
    "<p>Nella maggior parte degli M4 elettrici è dietro la finestra di espulsione: tira la leva di armamento e la vedi. In molte pistole bisogna arretrare o togliere il carrello. In altre, come la <a href=\"@p/novritsch-ssp28/\">SSP28</a>, si regola dall'alto con una chiave. Se non la trovi, guarda il manuale.</p>"
   ],
   [
    "Se non va oltre",
    "<p>Le prime cose da cambiare sono il gommino e il nub, che costano poco. Prima di ordinare, controlla che vadano sulla tua replica: qui ci sono i <a href=\"@c/hop-up-y-canones-internos/\">gommini e le canne del catalogo</a>. Dubbi sul pallino? Guarda <a href=\"@guias/que-peso-de-bolas-airsoft-usar/\">che peso usare</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Cos'è l'hop-up nel softair?",
    "Un gommino dentro la replica che sfiora il pallino da sopra e lo fa girare all'indietro. Quella rotazione lo tiene in aria più a lungo."
   ],
   [
    "Ogni quanto va regolato l'hop-up?",
    "Ogni volta che cambi peso di pallino. Conviene anche controllarlo a inizio partita, perché freddo e caldo lo spostano."
   ],
   [
    "L'hop-up dà più potenza?",
    "No. Dà più gittata utile, perché il pallino ci mette di più a cadere, ma non esce con più forza."
   ]
  ]
 },
 "que-replica-de-airsoft-comprar-para-empezar": {
  "corto": "Elettrica, gas, molla o HPA, e cosa comprare prima",
  "titulo": "Che replica da softair comprare per iniziare: AEG, gas o HPA",
  "h1": "Che replica da softair compro per iniziare?",
  "desc": "Le differenze tra repliche elettriche (AEG), a gas (GBB), a molla e HPA, quale va meglio per iniziare e cos'altro ti serve per la prima partita.",
  "lead": "Per iniziare consigliamo un'elettrica (AEG): va a batteria, non dipende dal gas né dal meteo e costa poco da usare. Prima di comprare qualsiasi cosa, noleggia in un campo e prova una partita.",
  "s": [
   [
    "AEG, GBB, molla o HPA",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Tipo</th><th scope=\"col\">Come funziona</th><th scope=\"col\">Pro</th><th scope=\"col\">Contro</th></tr></thead><tbody><tr><th scope=\"row\">AEG</th><td>Batteria e motore</td><td>Facile, economica da usare, tanti pallini</td><td>Poco rinculo</td></tr><tr><th scope=\"row\">GBB</th><td>Gas, con rinculo</td><td>La più realistica</td><td>Soffre il freddo, caricatori cari</td></tr><tr><th scope=\"row\">Molla</th><td>Si arma a mano</td><td>Semplice e affidabile</td><td>Un colpo alla volta</td></tr><tr><th scope=\"row\">HPA</th><td>Aria da una bombola</td><td>Molto costante</td><td>Cara e con il tubo</td></tr></tbody></table></div><p>Puoi vederle per tipo: <a href=\"@c/fusiles-de-asalto/aeg/\">fucili elettrici</a>, <a href=\"@c/fusiles-de-asalto/gbb/\">fucili a gas</a>, <a href=\"@c/pistolas/\">pistole</a> e <a href=\"@c/dmr-y-francotirador/\">fucili da cecchino</a>.</p>"
   ],
   [
    "In cosa spendere prima",
    "<ol><li><b>Protezione.</b> Occhiali o maschera fatti per il softair, che reggano gli impatti. Qui non risparmiare. Guarda <a href=\"@c/gafas-y-mascaras/\">occhiali e maschere</a>.</li><li><b>Scarponi</b> che tengano la caviglia.</li><li><b>La replica.</b></li><li><b>Due o tre caricatori in più,</b> prima di una replica più cara.</li><li><b>Una batteria e un buon caricabatterie.</b> Te lo spieghiamo in <a href=\"@guias/bateria-airsoft-7-4-o-11-1-mosfet/\">quale batteria scegliere</a>.</li></ol>"
   ],
   [
    "Come scegliere il modello",
    "<ul><li><b>Dove giochi?</b> Al chiuso, qualcosa di corto. Nel bosco, un fucile normale.</li><li><b>Ci sono ricambi?</b> Quelli di M4 e AK si trovano ovunque. Guarda i <a href=\"@compatibles/m4-aeg/\">pezzi compatibili con l'M4</a>.</li><li><b>Cosa si rompe?</b> Leggi i problemi prima di pagare in <a href=\"@merece-la-pena/\">Ne vale la pena?</a></li></ul><p>Non iniziare da cecchino: è il ruolo in cui la gente si scoraggia di più. Vuoi che ti proponiamo tre modelli? Fai il <a href=\"@tu-replica/\">test di sette domande</a>.</p>"
   ],
   [
    "I documenti",
    "<p>Ogni paese ha le sue regole su età, potenza e permessi: guarda il tuo nelle <a href=\"@normas/\">leggi sul softair per paese</a>. In Spagna ti serve una tessera del tuo comune per portare e usare la replica fuori casa, ed è tutto in <a href=\"@guias/airsoft-legal-espana-tarjeta-de-armas/\">la legge sul softair in Spagna</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Cos'è meglio per iniziare, AEG o GBB?",
    "Una AEG. È più facile da usare, i caricatori costano meno e d'inverno funziona altrettanto bene. La GBB è più divertente da sparare, ma chiede più soldi e più cura."
   ],
   [
    "Cosa mi serve per la prima partita?",
    "Occhiali o maschera da softair, vestiti lunghi e scarponi. In molti campi puoi noleggiare la replica."
   ],
   [
    "Compro prima la pistola o il fucile?",
    "Il fucile. Con quello giochi tutta la partita, e la pistola è un extra."
   ]
  ],
  "nota": "I consigli di questa guida sono la nostra opinione."
 },
 "gafas-airsoft-antivaho": {
  "corto": "Che marcatura guardare e come evitare che si appannino",
  "titulo": "Occhiali softair antiappannamento: quali scegliere e che norma",
  "h1": "Occhiali da softair che non si appannano: come sceglierli",
  "desc": "Quali occhiali da softair si appannano meno: doppia lente, ventola o rete. Cosa vogliono dire EN 166 F, B e A, e cosa fare se porti gli occhiali da vista.",
  "lead": "Cerca occhiali chiusi con doppia lente (termica) e marcatura EN 166 B. Se si appannano lo stesso, la cosa che funziona meglio è una ventola. Nessuno è infallibile: contano anche quanto sudi e che maschera porti sotto.",
  "s": [
   [
    "Prima la protezione: cosa vuol dire EN 166",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Marchio</th><th scope=\"col\">Velocità della prova</th><th scope=\"col\">Energia</th><th scope=\"col\">Per il softair</th></tr></thead><tbody><tr><th scope=\"row\">F</th><td>45 m/s</td><td>0,87 J</td><td>Scarsa: sotto molte repliche</td></tr><tr><th scope=\"row\">B</th><td>120 m/s</td><td>6,2 J</td><td>Quella che consigliamo</td></tr><tr><th scope=\"row\">A</th><td>190 m/s</td><td>15,5 J</td><td>Più che sufficiente</td></tr></tbody></table></div><p>La prova si fa con una sfera d'acciaio da 6 mm e 0,86 grammi. La lettera è incisa sulla lente o sulla montatura. Se c'è scritto solo «EN 166», senza lettera, non sai che impatto regge.</p><p>Altri buoni segni sono <b>Z87+</b> (con il segno più, perché la prova senza è più debole), <b>MIL-PRF-32432</b> e <b>ASTM F2879</b>, fatta per il softair. Confronta con i joule del tuo campo nella <a href=\"@guias/calculadora-fps-julios-airsoft/\">calcolatrice</a>.</p>"
   ],
   [
    "Che tipo si appanna meno",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Tipo</th><th scope=\"col\">Appannamento</th><th scope=\"col\">Svantaggio</th></tr></thead><tbody><tr><th scope=\"row\">Lente singola con trattamento antiappannamento</th><td>Regge per un po'</td><td>Il trattamento si consuma e si graffia se strofini da bagnato</td></tr><tr><th scope=\"row\">Doppia lente (termica)</th><td>Decisamente meglio</td><td>Serve ventilazione; l'acqua tra le lenti è difficile da togliere</td></tr><tr><th scope=\"row\">Con ventola</th><td>La più efficace, secondo vari giocatori</td><td>Costa di più e ha bisogno di pile</td></tr><tr><th scope=\"row\">Rete</th><td>Non si appanna</td><td>Si vede peggio e possono entrare pezzi di pallino</td></tr><tr><th scope=\"row\">Maschera integrale da paintball</th><td>Pochissimo</td><td>Ingombrante, ed è difficile imbracciare la replica</td></tr></tbody></table></div><p>Sulla rete i giocatori non sono d'accordo: c'è chi la porta da anni senza problemi e chi non la userebbe mai, perché di solito non ha nessuna norma e un pallino può rompersi contro il metallo. Noi consigliamo la lente.</p>"
   ],
   [
    "Perché si appannano e cosa fare",
    "<p>L'aria calda e umida del viso tocca una lente più fredda e si condensa. In ordine, da gratis a caro:</p><ol><li><b>Controlla la maschera bassa.</b> Molte mandano il fiato in su, dritto negli occhiali. Provane un'altra o uno scaldacollo di stoffa.</li><li><b>Vestiti più leggero.</b> Meno sudore, meno appannamento.</li><li><b>Muoviti.</b> Camminando entra aria e si schiariscono.</li><li><b>Salviette antiappannamento.</b> Aiutano, anche se con tanto sudore finiscono per lasciare la lente sfocata.</li><li><b>Doppia lente.</b></li><li><b>Una ventola,</b> integrata o aggiunta.</li></ol><p>Non toglierti mai gli occhiali in campo per pulirli. Vai nella zona sicura.</p>"
   ],
   [
    "Se porti gli occhiali da vista",
    "<ul><li><b>Inserto graduato:</b> una piccola montatura che va all'interno. Dev'essere quello del tuo modello, come quello degli <a href=\"@p/swisseye-f-tac-goggle-smoke-orange-clear/\">SwissEye F-Tac</a>.</li><li><b>Occhiali da mettere sopra (OTG):</b> controlla che non premano sulle stanghette e non tocchino le tue lenti.</li><li><b>Lenti a contatto:</b> la cosa più comoda se le usi già.</li></ul><p>I tuoi occhiali di tutti i giorni non proteggono: ti serve sempre qualcosa sopra.</p>"
   ],
   [
    "Come averne cura",
    "<ul><li>Se sono bagnati, tamponali con la microfibra. Non strofinare.</li><li>Niente alcol né solventi: rovinano il trattamento antiappannamento.</li><li>Non metterli via umidi in una custodia chiusa.</li><li>Cambiali se la lente ha una crepa o un segno d'impatto evidente.</li></ul><p>Guarda tutti gli <a href=\"@c/gafas-y-mascaras/\">occhiali e le maschere del catalogo</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Che occhiali da softair non si appannano?",
    "Nessuno al 100%. Quelli con ventola si appannano meno, poi quelli a doppia lente con una buona ventilazione. La rete non si appanna, ma protegge peggio dai pezzi di pallino."
   ],
   [
    "Gli occhiali EN 166 F bastano per il softair?",
    "La F si prova a 0,87 joule, meno di quanto danno molte repliche. Meglio la EN 166 B, provata a circa 6,2 joule."
   ],
   [
    "Vanno bene gli occhiali da sole o da lavoro?",
    "Da sole no. Da lavoro solo se la marcatura d'impatto è sufficiente e chiudono bene ai lati. Dagli spazi possono entrare i rimbalzi."
   ],
   [
    "Si può giocare a softair con gli occhiali da vista?",
    "Sì, ma sempre con una protezione sopra o con un inserto graduato dentro gli occhiali da softair."
   ]
  ],
  "nota": "Che consigliamo la lente con EN 166 B è la nostra opinione. Non abbiamo provato in laboratorio nessuno di questi occhiali. Controlla anche che protezione chiede il tuo campo."
 },
 "mejores-replicas-airsoft-calidad-precio": {
  "corto": "Specna, Cyma o G&G: cosa comprare sotto i 200 €",
  "titulo": "Repliche softair qualità-prezzo: le migliori sotto i 200 €",
  "h1": "Le migliori repliche da softair per qualità-prezzo",
  "desc": "Che replica da softair comprare sotto i 200 €: Specna Arms, Cyma o G&G. Pregi e difetti di ognuna secondo i giocatori, con i prezzi.",
  "lead": "Sotto i 200 € i giocatori di solito consigliano tre strade: un M4 di Specna Arms, un M4 di G&G o un AK in metallo di Cyma. Come pistola, la AAP-01. Scegli prima la forma che ti piace, perché le differenze tra loro sono piccole.",
  "s": [
   [
    "Confronto rapido",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Replica</th><th scope=\"col\">Prezzo</th><th scope=\"col\">Il meglio</th><th scope=\"col\">Il peggio</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/cyma-cm513-m4/\">Cyma CM513 (M4)</a></th><td>99,90 €</td><td>Il modo più economico per iniziare</td><td>Gli M4 di Cyma piacciono meno dei suoi AK</td></tr><tr><th scope=\"row\"><a href=\"@p/g-g-cm16-raider/\">G&amp;G CM16 Raider</a></th><td>141,71 €</td><td>Fabbricazione più costante</td><td>Hop-up vecchio, che può muoversi da solo</td></tr><tr><th scope=\"row\"><a href=\"@p/specna-arms-sa-e01-edge/\">Specna Arms SA-E01 Edge</a></th><td>142,75 €</td><td>Tanta dotazione per il prezzo</td><td>Lamentele sul controllo qualità nel 2021</td></tr><tr><th scope=\"row\"><a href=\"@p/cyma-cm047c-ak74-black-full-metal/\">Cyma CM047C (AK74)</a></th><td>163,90 €</td><td>In metallo e con buona fama</td><td>Pesa più di un M4 in plastica</td></tr><tr><th scope=\"row\"><a href=\"@p/cyma-cm032-m14/\">Cyma CM032 (M14)</a></th><td>181,90 €</td><td>Tanta gittata di serie, secondo due proprietari</td><td>Lungo e pesante</td></tr><tr><th scope=\"row\"><a href=\"@p/action-army-aap-01-assassin/\">Action Army AAP-01</a></th><td>94,90 €</td><td>La pistola con più pezzi</td><td>Il cane si consuma</td></tr></tbody></table></div><p class=\"s\">Prezzi di AirsoftZone, negozio con cui collaboriamo, al 20 dicembre 2026. Cambiano spesso: guarda quello di oggi sulla scheda.</p>"
   ],
   [
    "Specna Arms, Cyma o G&G?",
    "<ul><li><b>Specna Arms.</b> Hai di più per gli stessi soldi. La serie <a href=\"@p/specna-arms-sa-c02-core/\">Core</a> ha hop-up rotativo e cambio rapido della molla, secondo un giocatore che le ha smontate. La critica più ripetuta è che alcune escono rifinite meglio di altre.</li><li><b>Cyma.</b> Gli AK in metallo (i CM.04x) sono ciò che si consiglia di più della marca. È migliorata molto negli ultimi anni.</li><li><b>G&amp;G.</b> I suoi M4 hanno fama di uscire bene dalla fabbrica. In cambio, i CM16 base hanno un hop-up più vecchio e meno preciso.</li></ul><p>Quasi tutto quello che abbiamo letto viene da forum britannici tra il 2021 e il 2025. Sono opinioni di giocatori; le repliche non le abbiamo provate noi.</p>"
   ],
   [
    "Quanto spenderai davvero",
    "<p>Il prezzo della replica non è il totale. Metti in conto anche:</p><ul><li><b>Occhiali o maschera.</b> Prima di tutto. Guarda <a href=\"@guias/gafas-airsoft-antivaho/\">come sceglierli</a>.</li><li><b>Batteria e caricatore LiPo.</b> Non risparmiare sul caricatore: i più economici possono non recuperare una batteria molto scarica. Ti aiutiamo con <a href=\"@guias/bateria-airsoft-7-4-o-11-1-mosfet/\">la batteria</a>.</li><li><b>Uno o due caricatori in più.</b></li><li><b>Pallini</b> da 0,25 g o più.</li></ul>"
   ],
   [
    "Come scegliere tra due simili",
    "<ol><li><b>Prendi quella che ti piace.</b> È quella che userai davvero.</li><li><b>Guarda i caricatori.</b> Quelli di M4 e AK sono ovunque.</li><li><b>Guarda i ricambi</b> in <a href=\"@compatibles/m4-aeg/\">pezzi compatibili con l'M4</a>.</li><li><b>Leggi i problemi</b> in <a href=\"@merece-la-pena/\">Ne vale la pena?</a></li><li><b>Valuta l'usato.</b> Chiedi di vederla sparare e di vedere i documenti.</li></ol><p>Hai ancora dubbi? Il <a href=\"@tu-replica/\">test di sette domande</a> ti dà tre modelli.</p>"
   ]
  ],
  "faq": [
   [
    "Qual è la replica da softair con il miglior rapporto qualità-prezzo?",
    "Per la maggior parte, un M4 elettrico di Specna Arms o G&G, o un AK in metallo di Cyma. Tutti e tre si trovano sotto i 200 euro."
   ],
   [
    "Specna Arms è una buona marca?",
    "Per il suo prezzo sì: i giocatori sottolineano tutto quello che ha di serie. La critica più ripetuta è che la qualità varia un po' da un esemplare all'altro."
   ],
   [
    "Cyma è una buona marca?",
    "I suoi AK in metallo hanno un'ottima fama per quello che costano. Sugli M4 le opinioni sono più divise, anche se i modelli nuovi sono migliorati."
   ],
   [
    "Qual è la pistola da softair con il miglior rapporto qualità-prezzo?",
    "La Action Army AAP-01 è tra le più consigliate: costa circa 95 euro e ha tantissimi pezzi. Metti in conto di cambiarle il cane prima o poi."
   ]
  ],
  "nota": "La selezione è nostra, fatta su quello che dicono i giocatori nelle fonti. Non abbiamo provato tutti questi modelli. AirsoftZone è un negozio partner e alcuni link ai negozi possono essere di affiliazione, ma le repliche le abbiamo scelte noi."
 },
 "francotirador-airsoft-barato": {
  "corto": "Cosa comprare, cosa cambiare e quanto costa davvero",
  "titulo": "Fucile da cecchino softair economico: quale comprare",
  "h1": "Fucile da cecchino softair economico: quale scegliere",
  "desc": "Il miglior fucile da cecchino softair economico per iniziare: Cyma CM.701, T11 o TAC-41. Cosa cambiare prima, quanto costa davvero e quanti FPS servono.",
  "lead": "Per provare senza spendere molto, prendi il Cyma CM.701: sta sui 120 € e accetta molti pezzi VSR-10. Ma un fucile economico di serie arriva appena più lontano di una buona elettrica. La differenza la fanno l'hop-up e il pallino pesante, molto più degli FPS.",
  "s": [
   [
    "Cosa comprare secondo il budget",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Replica</th><th scope=\"col\">Prezzo</th><th scope=\"col\">Per chi</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/cyma-cm701-vsr-10-bolt-action-sniper-rifle/\">Cyma CM.701</a></th><td>119,90 €</td><td>Vedere se ti piace e migliorarlo poco a poco</td></tr><tr><th scope=\"row\"><a href=\"@p/action-army-aac-t11-short-bolt-action-sniper-rifle/\">Action Army T11 corto</a></th><td>209,90 €</td><td>Spendere un po' di più e avere di serie il grilletto a 90 gradi</td></tr><tr><th scope=\"row\"><a href=\"@p/novritsch-ssg10-a3/\">Novritsch SSG10 A3</a></th><td>Vedi la scheda</td><td>Giocare quasi senza toccare niente</td></tr><tr><th scope=\"row\"><a href=\"@p/silverback-tac-41/\">Silverback TAC-41</a></th><td>Vedi la scheda</td><td>Chi sa già che è la sua strada</td></tr></tbody></table></div><p class=\"s\">Prezzi di AirsoftZone, negozio con cui collaboriamo, al 20 dicembre 2026.</p><p>Nei forum consigliano molto anche il JG BAR-10. Accetta pezzi VSR-10 e il suo cilindro regge bene. I Well MB-03 costano poco, ma vari pezzi sono proprietari e complicano gli upgrade.</p>"
   ],
   [
    "Perché il VSR-10",
    "<p>È il sistema con più ricambi. Se inizi con uno compatibile, i pezzi che compri ti servono anche se cambi fucile. «Compatibile» non lo è sempre del tutto, quindi controlla ogni pezzo con il tuo modello esatto.</p><p>L'originale è il <a href=\"@p/tokyo-marui-vsr-10-pro-sniper/\">Tokyo Marui VSR-10</a>, molto ben fatto e poco potente di serie.</p>"
   ],
   [
    "Cosa cambiare, e in che ordine",
    "<ol><li><b>Pallini pesanti.</b> Da 0,40 g in su, fino al limite del tuo paese (0,45 g in Spagna). È il cambio più economico.</li><li><b>Gommino hop-up</b> (da circa 5 €), regolandolo con calma. Guarda <a href=\"@guias/como-regular-el-hop-up/\">come si fa</a>.</li><li><b>Camera hop-up</b> (da 27 a 60 €). È quella che alza il pallino pesante sempre allo stesso modo.</li><li><b>Canna interna</b> e distanziali perché non balli.</li><li><b>Molla, pistone e grilletto.</b> Per ultimi, e insieme: con una molla forte i pezzi di serie soffrono. Per il CM.701 c'è un <a href=\"@p/cyma-cm701-upgrade-piston-spring-spring-guide-kit/\">kit con molla, pistone e guidamolla</a> (34,90 €).</li></ol><p>È tutto in <a href=\"@c/hop-up-y-canones-internos/\">hop-up e canne</a> e <a href=\"@c/piezas-internas/\">pezzi interni</a>.</p>"
   ],
   [
    "Quanti FPS mi servono?",
    "<p>Meno di quanto pensi. Un giocatore con due fucili molto elaborati lo riassume così: comanda l'hop-up, gli FPS non cambiano quasi niente. Misura in joule e con il pallino con cui giochi.</p><p>La legge mette un massimo (3,5 joule in Spagna; guarda <a href=\"@normas/\">quello del tuo paese</a>), ma il campo mette il suo e di solito chiede una <b>distanza minima di ingaggio</b>. Chiedi prima di comprare una molla e usa la <a href=\"@guias/calculadora-fps-julios-airsoft/\">calcolatrice</a>.</p>"
   ],
   [
    "Cosa sapere prima di iniziare",
    "<ul><li><b>Ti serve una pistola</b> per quando sono vicini.</li><li><b>L'ottica si compra a parte</b> in molti modelli.</li><li><b>Ci sono giorni da tre tiri.</b> Servono pazienza e nascondersi, più che mira.</li><li><b>Migliorarlo costa più del fucile.</b> Se vuoi solo arrivare lontano, un'elettrica ben messa a punto ci si avvicina e spara molto di più.</li></ul><p>In Spagna un fucile a molla è di categoria 4.ª, 2, quindi va sulla <a href=\"@guias/airsoft-legal-espana-tarjeta-de-armas/\">tessera B</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Qual è il miglior fucile da cecchino softair economico?",
    "Per iniziare, il Cyma CM.701: sta sui 120 euro e accetta molti pezzi VSR-10. Se puoi spendere circa 210 euro, guarda l'Action Army T11."
   ],
   [
    "Che gittata ha un fucile da cecchino softair?",
    "Dipende soprattutto da hop-up e pallino. Un giocatore con un VSR molto migliorato e pallini da 0,48 g parla di circa 75 metri effettivi. In Spagna quel pallino non è legale, e un fucile economico di serie resta parecchio sotto."
   ],
   [
    "È una buona idea iniziare il softair da cecchino?",
    "Non lo consigliamo. All'inizio è frustrante e gli upgrade sono cari. Meglio iniziare con un fucile elettrico."
   ],
   [
    "Che tessera serve per un fucile da cecchino softair in Spagna?",
    "Se è a molla, la tessera B. La rilascia il tuo comune."
   ]
  ],
  "nota": "La selezione e l'ordine degli upgrade sono la nostra opinione in base alle fonti. AirsoftZone è un negozio partner e alcuni link ai negozi possono essere di affiliazione."
 },
 "mejoras-aap-01": {
  "corto": "Cosa cambiare prima, con pezzi e prezzi",
  "titulo": "Upgrade per la AAP-01: cosa cambiare prima, con i prezzi",
  "h1": "Upgrade per la AAP-01: cosa cambiare prima",
  "desc": "I migliori upgrade per la Action Army AAP-01 in ordine: gommino e hop-up, cane in acciaio, canna, short stroke e calcio. Con pezzi e prezzi.",
  "lead": "Inizia dal gommino hop-up, che è il cambio che si nota di più con meno soldi. Poi il cane in acciaio, perché quello di serie si consuma. Il resto dipende da cosa vuoi: precisione, cadenza o una carabina.",
  "s": [
   [
    "Ordine consigliato",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Upgrade</th><th scope=\"col\">A cosa serve</th><th scope=\"col\">Prezzo</th></tr></thead><tbody><tr><th scope=\"row\">1. Gommino hop-up</th><td>Raggruppa meglio e alza pallini più pesanti</td><td>Da 5 €</td></tr><tr><th scope=\"row\">2. <a href=\"@p/action-army-aap01-tm-g18c-cnc-steel-hammer/\">Cane in acciaio</a></th><td>Per non restare a piedi</td><td>28,90 €</td></tr><tr><th scope=\"row\">3. <a href=\"@p/action-army-aap01-hop-up-chamber/\">Camera hop-up</a></th><td>Regolazione più fine</td><td>44,90 €</td></tr><tr><th scope=\"row\">4. <a href=\"@p/tti-airsoft-6-03-129mm-inner-barrel-for-aap01/\">Canna 6.03 da 129 mm</a></th><td>Un po' più di costanza</td><td>19,90 €</td></tr><tr><th scope=\"row\">5. <a href=\"@p/tti-airsoft-cnc-short-stroke-kit-for-aap01/\">Kit short stroke</a></th><td>Più cadenza e meno gas a colpo</td><td>12,90 €</td></tr></tbody></table></div><p class=\"s\">Prezzi di AirsoftZone, negozio con cui collaboriamo, al 20 dicembre 2026.</p><p>Cambia una cosa, provala e poi passa alla successiva. Se ne cambi cinque insieme e qualcosa non va, non saprai quale è.</p>"
   ],
   [
    "Se vuoi precisione",
    "<p>Gommino nuovo e camera hop-up. La regolazione di serie è scomoda perché bisogna smontare per arrivarci. Le camere <b>TDC</b> si regolano dall'alto, come questa di <a href=\"@p/tti-airsoft-aap01-aap01c-one-piece-full-cnc-tdc-hop-up-unit/\">TTI per AAP-01 e AAP-01C</a> (58,90 €).</p><p>La canna lasciala per dopo: senza un buon hop-up la noti appena.</p>"
   ],
   [
    "Se vuoi che duri",
    "<p>Il cane di serie è il punto debole, soprattutto se spari a raffica. Puoi aspettare che ceda o cambiarlo prima. Guarda anche il <a href=\"@p/tti-airsoft-aap01-tm-g18c-stainless-steel-hammer-set/\">set completo in acciaio inox</a> (44,90 €). Metti grasso sui pezzi metallici che sfregano e silicone sulle guarnizioni.</p>"
   ],
   [
    "Se vuoi cadenza",
    "<p>Lo short stroke accorcia la corsa dell'otturatore. Di solito va con una molla di recupero più forte. Se esageri, la pistola può non restare più aperta a fine pallini e alimentare male.</p><p>Prima di alzarla, pensa che a raffica svuoti il caricatore in un attimo, e chiedi se il tuo campo la permette.</p>"
   ],
   [
    "Se vuoi una carabina",
    "<ul><li><a href=\"@p/action-army-aap01-folding-stock/\">Calcio pieghevole</a> (41,90 €): quello che aiuta di più a mirare.</li><li><a href=\"@p/tti-airsoft-ar-stock-adapter-for-aap01/\">Adattatore per calci AR</a> (69,90 €).</li><li><a href=\"@p/tti-airsoft-pcc-kit-for-aap01/\">Kit PCC</a> completo (196,90 €): più della pistola, pensaci bene.</li></ul><p>La lista completa dei pezzi confermati è nella <a href=\"@p/action-army-aap-01-assassin/\">scheda della AAP-01</a>.</p>"
   ],
   [
    "AAP-01 o AAP-01C?",
    "<p>Alcuni pezzi non vanno su entrambe. I kit corpo Black Mamba, per esempio, sono solo per la AAP-01. Controlla sempre che sia indicato il tuo modello.</p><p>Entrambe usano caricatori Glock a gas in standard Tokyo Marui. Quelli delle Glock GHK non vanno.</p>"
   ]
  ],
  "faq": [
   [
    "Cosa si cambia per prima cosa sulla AAP-01?",
    "Il gommino hop-up. Costa circa 5 euro ed è quello che migliora di più la rosata. Poi viene il cane in acciaio."
   ],
   [
    "Che caricatori usa la AAP-01?",
    "Caricatori Glock a gas in standard Tokyo Marui. Quelli delle Glock GHK non funzionano."
   ],
   [
    "Vale la pena migliorare la AAP-01?",
    "Gommino e cane sì. Se vuoi spendere più di quanto costa la pistola, valuta se non ha più senso un'altra replica."
   ],
   [
    "Che tessera d'armi serve per la AAP-01 in Spagna?",
    "Spara a raffica, quindi in Spagna rientra nella categoria 4.ª, 1, cioè la tessera A. Controllalo sui documenti della tua."
   ]
  ],
  "nota": "Le compatibilità sono quelle indicate dai negozi; non abbiamo montato tutti questi pezzi. L'ordine è la nostra opinione. AirsoftZone è un negozio partner e alcuni link ai negozi possono essere di affiliazione."
 },
 "primera-partida-airsoft": {
  "corto": "Cosa portare, cosa ti chiederanno e come va la giornata",
  "titulo": "La tua prima partita di softair: cosa portare e cosa aspettarti",
  "h1": "La tua prima partita di softair: cosa portare e cosa aspettarti",
  "desc": "Quali vestiti e protezioni portare alla prima partita di softair, come funzionano crono e safe zone e cosa fare quando ti colpiscono.",
  "lead": "Prenota in un campo che noleggia l'attrezzatura e porta vestiti lunghi, scarponi e acqua. La protezione per gli occhi è l'unica cosa di cui non puoi fare a meno: la metti prima di uscire dalla safe zone e la tieni finché non torni.",
  "s": [
   [
    "Prima di andare",
    "<p>Scrivi al campo qualche giorno prima e chiedi:</p><ul><li>Se noleggiano repliche e protezioni, e cosa comprende il prezzo.</li><li>Il limite in joule e i pallini ammessi, se porti la tua replica.</li><li>L'età minima, e se i minori di 18 anni devono portare un modulo firmato.</li><li>Se c'è da mangiare. Molte partite durano tutta la mattina.</li></ul>"
   ],
   [
    "Come vestirsi",
    "<ul><li><b>Occhi:</b> occhiali a tenuta o una maschera fatta per il softair. Gli occhiali da sole non bastano. Guarda <a href=\"@c/gafas-y-mascaras/\">occhiali e maschere</a> nel catalogo.</li><li><b>Bocca:</b> una mezza maschera in rete o tessuto. Il dentista costa caro.</li><li><b>Piedi:</b> scarponi che tengano la caviglia. Una storta è più probabile di un brutto colpo.</li><li><b>Mani e corpo:</b> guanti sottili, maniche lunghe, pantaloni lunghi. Il primo giorno la mimetica non serve.</li><li><b>Nello zaino:</b> tanta acqua, cibo, vestiti di ricambio, cerotti e uno straccio rosso.</li></ul>"
   ],
   [
    "Come va la giornata",
    "<ol><li><b>Iscrizione.</b> Firmi un modulo e ti assegnano una squadra.</li><li><b>Crono.</b> Lo staff misura la potenza di ogni replica. Se la tua supera il limite, resta fuori.</li><li><b>Briefing di sicurezza.</b> Ascoltalo tutto, perché ogni campo ha le sue regole.</li><li><b>Partite,</b> di solito brevi, con pause in mezzo.</li><li><b>Safe zone.</b> Si entra con il caricatore tolto, la camera vuota e la sicura inserita. È l'unico posto dove ci si toglie gli occhiali.</li></ol>"
   ],
   [
    "Quando ti colpiscono",
    "<p>Alza la mano, grida «colpito», mostra lo straccio rosso ed esci da dove ti hanno detto. Chi è eliminato non parla e non indica i nemici.</p><p>Il softair si regge sul fatto che ognuno dichiara i colpi presi. Se hai il dubbio, dichiaralo. Se pensi che qualcuno non dichiari i suoi, avvisa un arbitro e continua a giocare.</p>"
   ],
   [
    "Errori tipici del primo giorno",
    "<ul><li>Correre a tutta per dieci minuti e restare senza forze.</li><li>Rimanere dietro lo stesso riparo dopo che ti hanno visto.</li><li>Andare da soli. Resta con qualcuno di esperto e digli che è la tua prima partita.</li><li>Presentarsi con una replica nuova mai provata. Prima noleggia, poi fai il nostro <a href=\"@tu-replica/\">test in sette domande</a>.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Il softair fa male?",
    "Pizzica, soprattutto da vicino e sulla pelle nuda. Attraverso i vestiti lunghi sembra un pizzicotto e può lasciare un segno per qualche giorno."
   ],
   [
    "Posso andare da solo alla prima partita?",
    "Sì. Nelle partite aperte le squadre si fanno sul posto. Di' allo staff che sei nuovo."
   ],
   [
    "In Spagna serve la tessera se noleggio?",
    "La tessera spagnola riguarda la replica che porti e usi fuori casa. Una a noleggio è del campo, quindi chiedi a loro cosa ti serve."
   ]
  ],
  "nota": "Regole e prezzi cambiano da campo a campo. Se qui trovi qualcosa di diverso da quello che dice il tuo, segui il campo."
 },
 "modos-de-juego-airsoft": {
  "corto": "Dominazione, cattura la bandiera, CQB, milsim e speedsoft",
  "titulo": "Modalità di gioco softair: CQB, milsim, speedsoft e altre",
  "h1": "Le modalità di gioco del softair e quale fa per te",
  "desc": "In cosa cambiano partite aperte, cattura la bandiera, dominazione, CQB, speedsoft e milsim: durata, ritmo e quale va bene per chi inizia.",
  "lead": "Inizia con una partita aperta della domenica: più round brevi, regole semplici e giocatori di ogni livello. Lascia i milsim da 12 o 24 ore a quando saprai quale attrezzatura non usi mai.",
  "s": [
   [
    "Confronto rapido",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Tipo</th><th scope=\"col\">Durata</th><th scope=\"col\">Ritmo</th><th scope=\"col\">Per chi</th></tr></thead><tbody><tr><th scope=\"row\">Partita aperta</th><td>Da 4 a 8 ore, a round</td><td>Misto</td><td>Tutti</td></tr><tr><th scope=\"row\">CQB</th><td>Round brevi</td><td>Veloce, a pochi metri</td><td>Chi vuole azione continua</td></tr><tr><th scope=\"row\">Speedsoft</th><td>Round brevissimi</td><td>A tutta</td><td>Giocatori da competizione</td></tr><tr><th scope=\"row\">Milsim</th><td>12, 24 o 48 ore</td><td>Lunghe attese, picchi improvvisi</td><td>Squadre esperte</td></tr></tbody></table></div><p>Questi nomi dicono dove e come si gioca. Gli obiettivi qui sotto possono comparire in ognuno.</p>"
   ],
   [
    "Obiettivi comuni",
    "<ul><li><b>Eliminazione.</b> Vince l'ultima squadra con giocatori in campo.</li><li><b>Cattura la bandiera.</b> Porta la bandiera nemica alla tua base, o una bandiera centrale alla loro. Chiedi cosa succede quando colpiscono chi la porta: a volte la raccoglie un compagno, a volte torna indietro.</li><li><b>Dominazione.</b> Fai punti finché tieni delle posizioni sulla mappa. Di solito vince la squadra meglio organizzata, anche se spara peggio.</li><li><b>Attacco e difesa.</b> Una squadra tiene una posizione mentre il tempo corre contro l'altra.</li><li><b>VIP o salvataggio.</b> Bisogna scortare qualcuno o portarlo fuori.</li></ul>"
   ],
   [
    "Milsim",
    "<p>Il milsim cerca di somigliare a un'operazione militare. Aspettati una catena di comando, un'uniforme per parte, caricatori a bassa capacità e respawn limitati. Passerai molto tempo a camminare o di guardia, quindi scarponi, acqua e radio contano più della replica.</p>"
   ],
   [
    "Speedsoft",
    "<p>Squadre piccole, per esempio cinque contro cinque, su un campo corto con ripari. Si corre molto, si porta poco e si rientra subito. Cadenza e raffica dipendono dal campo.</p>"
   ],
   [
    "Quale replica va bene",
    "<p>Un normale fucile elettrico va bene in tutte. Qualcosa di corto, come una <a href=\"@c/subfusiles/\">mitraglietta</a>, è comodo nel CQB. Per campi aperti e bersagli lontani guarda <a href=\"@guias/montar-dmr-airsoft/\">come preparare un DMR</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Cosa vuol dire CQB?",
    "Close quarters battle: edifici, capannoni e corridoi, con tiri a pochi metri."
   ],
   [
    "Che differenza c'è tra milsim e partita normale?",
    "Il milsim dura molto di più e aggiunge catena di comando, uniformi e limiti di munizioni. Le partite normali hanno round brevi e respawn frequenti."
   ]
  ]
 },
 "transportar-replica-airsoft": {
  "corto": "In auto, a piedi, in aereo e se ti ferma la polizia",
  "titulo": "Come trasportare una replica da softair in Spagna, auto e aereo",
  "h1": "Come trasportare la tua replica da softair in Spagna",
  "desc": "Come portare una replica da softair in Spagna in auto, per strada o in aereo: custodia, tessera, cosa fare se ti fermano e le modifiche di dicembre 2026.",
  "lead": "Portala scarica, in una custodia chiusa, con la sua tessera e solo nel tragitto tra casa e campo. In auto mettila nel bagagliaio. Per i voli fatti dare la risposta della compagnia per iscritto prima di comprare il biglietto.",
  "s": [
   [
    "Cosa chiede la norma",
    "<ul><li><b>Tessera.</b> L'articolo 105 del Regolamento spagnolo sulle armi dice che le armi di categoria 4 devono viaggiare con la loro tessera fuori casa. La rilascia il comune.</li><li><b>Custodia.</b> L'articolo 149 permette di portarle sulle vie pubbliche urbane smontate, o dentro la loro scatola o custodia, tra il luogo dove si tengono e quello dove l'uso è autorizzato.</li><li><b>Comune.</b> La tessera vale solo nel comune che l'ha rilasciata. Se giochi altrove, chiedi al campo o al suo comune.</li></ul><p>La legge spagnola limita le repliche da softair a 3,5 joule e i pallini a 0,45 g.</p>"
   ],
   [
    "Cosa è cambiato a dicembre 2026",
    "<p>Il Regio decreto 1099/2026, in vigore dal 19 dicembre, modifica gli articoli 28.10, 30, 146 e 156.j. Gli articoli 105 e 149, quelli su tessera e custodia, non sono in quell'elenco.</p><p>L'articolo 146 riguarda il porto di armi in locali pubblici e assembramenti, e il 156.j ora cita l'esibizione di armi tra le infrazioni punibili con multa. Non entrare in un bar con la replica e non mostrarla nel parcheggio.</p>"
   ],
   [
    "In auto",
    "<ol><li>Togli il caricatore e spara a vuoto in safe zone per liberare la camera.</li><li>Stacca la batteria o scarica il gas.</li><li>Metti la replica in una custodia chiusa e opaca, con i caricatori a parte.</li><li>Tienila nel bagagliaio e vai diretto al campo o a casa.</li><li>Tieni a portata di mano documento, tessera e fattura.</li></ol><p>Se ti fermi a mangiare, non lasciare la replica in vista né l'auto da sola a lungo.</p>"
   ],
   [
    "Se ti ferma la polizia",
    "<p>Di' con calma che nel bagagliaio c'è una replica da softair, con la sua tessera, e che torni da una partita. Non tirarla fuori e non aprire la custodia finché non te lo chiedono. Da lontano nessuno la distingue da un'arma da fuoco.</p>"
   ],
   [
    "In aereo",
    "<ul><li><b>Mai in cabina.</b></li><li><b>In stiva decide la compagnia.</b> Ryanair vieta armi giocattolo, repliche che si possono scambiare per armi vere e armi ad aria compressa o CO2, anche nel bagaglio imbarcato.</li><li><b>Il gas non può volare.</b> Compra bombole e capsule quando arrivi.</li><li><b>Le batterie LiPo</b> hanno regole proprie per il bagaglio. Controlla quelle della tua compagnia.</li><li><b>La tua destinazione</b> ha una legge sua. Controllala prima di prenotare.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Posso portare una replica sui mezzi pubblici in Spagna?",
    "Il regolamento parla di portarla in custodia o smontata verso il luogo dove si usa, ma ogni operatore ha le sue condizioni. Chiedi prima e non tirarla mai fuori."
   ],
   [
    "Con la punta arancione posso portarla in vista?",
    "No. Se sembra un'arma da fuoco, qualcuno chiamerà la polizia. Usa una custodia opaca."
   ],
   [
    "La replica va smontata?",
    "Smontata, o dentro la custodia o la scatola. Una custodia chiusa con la replica scarica soddisfa questo punto."
   ]
  ],
  "nota": "Indicazioni generali, non consulenza legale. Scritto il 23 dicembre 2026, pochi giorni dopo l'ultima modifica. In caso di dubbio chiedi all'Intervención de Armas della Guardia Civil o al tuo comune."
 },
 "limpiar-mantener-replica-airsoft": {
  "corto": "Cosa fare dopo ogni partita e cosa non toccare",
  "titulo": "Come pulire e mantenere una replica da softair",
  "h1": "Come pulire e mantenere la tua replica da softair",
  "desc": "Pulire una replica da softair passo per passo: canna, hop-up, caricatori e guarnizioni. Quale olio usare, ogni quanto e come riporla.",
  "lead": "Dopo ogni partita passa un panno nella canna interna con l'hop-up tutto aperto. Ci vogliono cinque minuti ed evita gran parte dei tiri storti. Usa solo olio di silicone, e pochissimo.",
  "s": [
   [
    "Pulire la canna",
    "<ol><li>Togli il caricatore, spara a vuoto un paio di volte in una direzione sicura e stacca la batteria.</li><li>Porta l'hop-up a zero. Una bacchetta trascinata su un gommino stretto può strapparlo.</li><li>Infila nella bacchetta un panno che entri giusto e spingilo senza forzare.</li><li>Se esce molto sporco, metti una goccia di olio di silicone sul successivo.</li><li>Finisci sempre con un panno asciutto. L'olio che resta dentro arriva al gommino e ti fa deviare i tiri.</li><li>Regola di nuovo l'hop-up.</li></ol>"
   ],
   [
    "Ogni quanto",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Quando</th><th scope=\"col\">Cosa fare</th></tr></thead><tbody><tr><th scope=\"row\">Dopo ogni partita</th><td>Passare la canna, togliere polvere e fango, svuotare i caricatori</td></tr><tr><th scope=\"row\">Dopo pioggia o fango</th><td>Lo stesso in giornata, e lasciare asciugare la replica aperta prima di riporla</td></tr><tr><th scope=\"row\">Ogni pochi mesi</th><td>Controllare viti, connettori e gommino hop-up</td></tr><tr><th scope=\"row\">Quando il suono cambia o perde potenza</th><td>Aprire il gearbox o portarla da un tecnico</td></tr></tbody></table></div>"
   ],
   [
    "Cosa va dove",
    "<ul><li><b>Olio di silicone:</b> guarnizioni, gomme, valvole e guide del carrello nelle repliche a gas.</li><li><b>Grasso per ingranaggi:</b> solo dentro il gearbox e dove il metallo sfrega sul metallo.</li><li><b>WD-40 e olio per armi da fuoco:</b> no. Attaccano gomma e plastica.</li></ul><p>Trovi il necessario in <a href=\"@c/herramientas-y-mantenimiento/\">attrezzi e manutenzione</a>.</p>"
   ],
   [
    "Repliche a gas",
    "<p>Ogni tanto metti una goccia di silicone sulla valvola e sul labbro del caricatore. Riponi i caricatori green gas con un po' di gas dentro perché le guarnizioni restino al loro posto, salvo che il manuale dica altro. Togli sempre la capsula dai caricatori CO2.</p>"
   ],
   [
    "Riporla",
    "<ul><li>Spara una volta in semi prima di staccare la batteria, così la molla resta il più scarica possibile.</li><li>Hop-up a zero, così il gommino non si deforma.</li><li>Niente pallini nei caricatori.</li><li>Un posto asciutto, chiuso a chiave e lontano dai bambini.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Ogni quanto devo aprire il gearbox?",
    "Non c'è un numero fisso. Se spara bene e suona uguale, lascialo chiuso. Aprilo quando cambia il suono, cala la potenza o devi montare un pezzo."
   ],
   [
    "Posso usare il WD-40 su una replica da softair?",
    "Meglio di no. Rovina la gomma e lascia residui nella canna. Usa olio di silicone."
   ],
   [
    "Perché spara male dopo la pulizia?",
    "Di solito c'è troppo olio nella canna. Passa un paio di panni asciutti e spara un caricatore."
   ]
  ]
 },
 "averias-replica-electrica-airsoft": {
  "corto": "Non spara, niente pallini o fa solo clic: da dove iniziare",
  "titulo": "La replica da softair non spara: guasti AEG e soluzioni",
  "h1": "La mia replica elettrica non spara: cosa controllare prima",
  "desc": "Guasti delle AEG: non fa niente, suona bene ma non escono pallini, fa clic o spara doppio. Controlli in ordine, dal più facile al più difficile.",
  "lead": "Controlla prima la batteria, poi caricatore e pallini, poi la canna, e lascia il gearbox per ultimo. Molti guasti saltano fuori nei primi due passaggi.",
  "s": [
   [
    "Trova il tuo sintomo",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Cosa succede</th><th scope=\"col\">Causa probabile</th><th scope=\"col\">Cosa fare</th></tr></thead><tbody><tr><th scope=\"row\">Niente di niente</th><td>Batteria scarica, connettore staccato o fusibile</td><td>Caricarla, guardare i cavi, provare il fusibile</td></tr><tr><th scope=\"row\">Fa clic e si ferma</th><td>Batteria debole o gearbox bloccato a metà ciclo</td><td>Batteria carica, passare in semi, sparare una volta</td></tr><tr><th scope=\"row\">Suona bene, niente pallini</th><td>Caricatore non caricato, inserito male o pallino incastrato</td><td>Caricarlo, provarne un altro, guardare la canna</td></tr><tr><th scope=\"row\">Colpo sordo, non esce niente</th><td>Canna ostruita</td><td>Bacchetta dalla volata, tutto staccato</td></tr><tr><th scope=\"row\">Due pallini alla volta</th><td>Pallini scadenti, gommino consumato o spingipallino</td><td>Cambiare pallini, poi guardare l'hop-up</td></tr><tr><th scope=\"row\">Fischio acuto, nessun tiro</th><td>Pignone, ingranaggi o pistone</td><td>Fermarsi, aprirla o portarla da un tecnico</td></tr><tr><th scope=\"row\">Perde potenza</th><td>Perdita d'aria o molla stanca</td><td>Crono, O-ring del pistone e spingipallino</td></tr></tbody></table></div>"
   ],
   [
    "Controlli da cinque minuti",
    "<ol><li>Prova un'altra batteria, ben carica.</li><li>Guarda il connettore. Se è nero o lento, lì stai perdendo corrente.</li><li>Prova un altro caricatore. Gli hi-cap hanno una rotella che va girata più di quanto pensi.</li><li>Butta i pallini raccolti da terra o di un vecchio sacchetto e provane di nuovi.</li><li>Porta l'hop-up a zero e spara.</li></ol>"
   ],
   [
    "Liberare un pallino incastrato",
    "<p>Togli caricatore e batteria. Infila la bacchetta dalla volata e spingi piano finché il pallino torna indietro. Se non si muove, non prenderlo a martellate: smonta la canna. Tieni gli occhiali e non guardare mai nella volata.</p>"
   ],
   [
    "Il fusibile",
    "<p>Mettine uno dello stesso valore. Uno più alto, o un pezzo di stagnola, fa passare troppa corrente e può bruciare i cavi. Se salta anche il nuovo, c'è un corto o il motore è sotto sforzo.</p>"
   ],
   [
    "Quando fermarsi",
    "<p>Se senti gli ingranaggi grattare, odore di bruciato o la replica continua a sparare da sola, stacca la batteria e smetti di provare. Ogni tiro può rompere altri pezzi. Aprire il gearbox può far perdere la garanzia, quindi guarda prima la fattura.</p><p>I pezzi sono in <a href=\"@c/piezas-internas/\">parti interne</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Perché la mia replica suona come se sparasse ma non escono pallini?",
    "Di solito è il caricatore: non caricato, inserito male o pieno di pallini scadenti. Dopo, cerca un pallino incastrato nella canna."
   ],
   [
    "Cosa faccio se il gearbox si blocca?",
    "Metti una batteria carica, passa in semi e spara una volta. Se resta bloccato, bisogna sganciare l'antiritorno. Se non l'hai mai fatto, vai da un tecnico."
   ],
   [
    "Conviene riparare una replica economica?",
    "Chiedi un preventivo. Motore, gommino o cavi nuovi di solito convengono. Un gearbox distrutto in una replica economica spesso no."
   ]
  ]
 },
 "gas-airsoft-green-gas-co2-frio": {
  "corto": "Green gas o CO2, e cosa fare con il freddo",
  "titulo": "Green gas o CO2 nel softair: differenze e uso in inverno",
  "h1": "Green gas o CO2: quale usare e cosa fa il freddo",
  "desc": "In cosa cambiano green gas e CO2 nel softair, perché le pistole a gas soffrono d'inverno, come riempirle bene e quale gas regge la tua replica.",
  "lead": "Usa il gas per cui è fatta la tua replica: lo dice il manuale, e non sono intercambiabili. Il green gas è più delicato con i pezzi. La CO2 regge meglio il freddo ma consuma prima la replica.",
  "s": [
   [
    "Confronto",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">Green gas</th><th scope=\"col\">CO2</th></tr></thead><tbody><tr><th scope=\"row\">Cos'è</th><td>Propano, spesso con olio di silicone</td><td>Capsule da 12 g</td></tr><tr><th scope=\"row\">Pressione</th><td>Media: circa 110-150 psi</td><td>Più alta</td></tr><tr><th scope=\"row\">Al freddo</th><td>Cala presto</td><td>Regge meglio</td></tr><tr><th scope=\"row\">Usura</th><td>Minore</td><td>Più alta</td></tr><tr><th scope=\"row\">Ricarica</th><td>Con la bombola, in pochi secondi</td><td>Una capsula nuova ogni volta</td></tr></tbody></table></div>"
   ],
   [
    "Perché d'inverno soffre",
    "<p>Il gas sta nel caricatore in forma liquida e deve evaporare per spingere il pallino. Più fa freddo, meno pressione produce. Ogni tiro raffredda anche il caricatore, ed è per questo che una raffica lunga perde spinta con il gas ancora dentro.</p><ul><li>Tieni i caricatori in una tasca interna.</li><li>Portane due o tre e alternali.</li><li>Spara in semi, con pause.</li><li>Non scaldarli con accendino, asciugacapelli o termosifone. La pressione sale e possono scoppiare.</li></ul><p>Nei giorni molto freddi una replica elettrica evita il problema.</p>"
   ],
   [
    "Come riempire di green gas",
    "<ol><li>Tieni il caricatore capovolto con la bombola sopra, capovolta anche lei.</li><li>Premi dritto e deciso per qualche secondo finché ne esce un po'.</li><li>Aspetta un minuto prima di sparare, così si scalda.</li><li>Se la valvola perde, metti una goccia di silicone. Se continua a perdere, cambia la guarnizione.</li></ol><p>Fallo all'aperto, lontano da fiamme e sigarette. Il propano brucia.</p>"
   ],
   [
    "Posso usare la CO2 in una pistola a green gas?",
    "<p>Solo se il produttore vende un caricatore CO2 per quel modello e dice che il carrello lo regge. Troppa pressione rompe carrelli, gruppi blowback e cani. Sale anche la potenza, quindi ripassala al crono.</p>"
   ],
   [
    "Conservare le bombole",
    "<p>In piedi e all'ombra. D'estate non lasciarle in auto.</p><p>Guarda <a href=\"@c/pistolas/\">pistole</a> e <a href=\"@c/bolas-gas-y-consumibles/\">pallini, gas e consumabili</a>.</p>"
   ]
  ],
  "faq": [
   [
    "È meglio il green gas o la CO2?",
    "Green gas per l'estate o per giocare al chiuso: tratta meglio la replica e si ricarica in fretta. CO2 per l'inverno, se la tua replica la regge."
   ],
   [
    "Perché la mia pistola a gas spara piano?",
    "Di solito per il freddo, un riempimento fatto male o una guarnizione che perde. Scalda il caricatore tra le mani, riempilo di nuovo e ascolta se fischia."
   ],
   [
    "Posso lasciare dentro una capsula di CO2?",
    "No. Svuota il caricatore e toglila quando finisci, perché la pressione costante consuma la guarnizione."
   ]
  ]
 },
 "hpa-airsoft-que-es": {
  "corto": "Cosa ti serve, come si monta e per chi è",
  "titulo": "HPA softair: cos'è, cosa serve e se ne vale la pena",
  "h1": "HPA nel softair: cos'è e cosa ti serve per iniziare",
  "desc": "Cos'è l'HPA nel softair, i pezzi che servono (bombola, regolatore, linea e motore), le pressioni e a chi conviene rispetto a un'AEG.",
  "lead": "L'HPA fa funzionare la replica con l'aria compressa di una bombola che porti addosso. I tiri sono molto costanti e la potenza si regola in pochi secondi. Costa anche parecchio, ti lega a un tubo e ti serve un posto dove ricaricare.",
  "s": [
   [
    "I quattro elementi",
    "<ol><li><b>Bombola.</b> Conserva l'aria ad alta pressione. Quelle in alluminio sono di solito da 3.000 psi, robuste e più economiche. Quelle in carbonio arrivano a 4.500 psi, pesano meno e danno più tiri.</li><li><b>Regolatore.</b> Abbassa la pressione a quella che usa la replica, di norma sotto i 130 psi circa.</li><li><b>Linea.</b> Il tubo tra bombola e replica. Le lunghezze comuni sono 36 e 42 pollici.</li><li><b>Motore.</b> Sostituisce il gearbox o i suoi interni. Quelli elettronici vogliono anche una piccola batteria.</li></ol><p>Guarda <a href=\"@c/hpa-y-adaptadores/\">HPA e adattatori</a>.</p>"
   ],
   [
    "Bombole SLP e standard",
    "<p>Alcune bombole hanno un'uscita bassa (SLP, circa 300 psi) e altre una standard (da 600 a 800 psi). Un regolatore SLP su una bombola standard si rompe. Una bombola SLP con un regolatore standard funziona. Leggi la testa della bombola prima di avvitare qualsiasi cosa.</p>"
   ],
   [
    "Pro e contro",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">A favore</th><th scope=\"col\">Contro</th></tr></thead><tbody><tr><th scope=\"row\">Potenza molto uniforme da un tiro all'altro</th><td>Costo iniziale alto</td></tr><tr><th scope=\"row\">Joule regolabili girando il regolatore</th><td>Tubo e bombola sempre addosso</td></tr><tr><th scope=\"row\">Meno parti interne da rompere</th><td>La bombola va ricaricata</td></tr><tr><th scope=\"row\">Il freddo la disturba meno del gas</th><td>Alcuni campi aggiungono regole</td></tr></tbody></table></div>"
   ],
   [
    "Tournament lock",
    "<p>Dato che un giro di regolatore cambia la potenza, molti campi chiedono un tournament lock: un cappuccio o una fascetta che ti impedisce di toccarlo dopo il crono. Chiedi prima di andare.</p>"
   ],
   [
    "Sicurezza",
    "<ul><li>Rispetta la data di collaudo della bombola e non usarne una ammaccata.</li><li>Ricarica dove hanno un compressore vero e sanno usarlo.</li><li>Mai olio o grasso sulla filettatura della bombola.</li><li>Scarica la linea prima di scollegare o smontare qualcosa.</li></ul>"
   ],
   [
    "Quanto costa",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Pezzo</th><th scope=\"col\">Prezzo indicativo</th></tr></thead><tbody><tr><th scope=\"row\">Motore</th><td>Da 250 €. I più noti, da 380 a 500 €</td></tr><tr><th scope=\"row\">Bombola da 0,8 l</th><td>Da 55 a 60 € in alluminio, da 150 a 250 € in fibra</td></tr><tr><th scope=\"row\">Linea e raccordi</th><td>Da 20 a 40 €</td></tr><tr><th scope=\"row\">Pompa a mano o compressore propri</th><td>Da 60 a 100 €, o da 300 a 400 €</td></tr></tbody></table></div><p>Sono prezzi del negozio francese Powair6 a dicembre 2026, senza contare la replica. Il regolatore è a parte. Secondo i suoi dati, convertire un'AEG parte da circa 400 €. Un fucile a gas blowback costa meno, circa 160 €, perché si adatta il caricatore e non serve un motore.</p><p>Prima di ordinare, controlla se i tuoi raccordi sono di tipo EU o US. Non vanno bene insieme, e mischiarli provoca perdite.</p>"
   ],
   [
    "Ne vale la pena?",
    "<p>Se giochi ogni fine settimana, ti piace regolare e hai dove ricaricare vicino, sì. Se hai fatto solo qualche partita, un'AEG dà meno lavoro, e con il costo di un impianto HPA ti paghi <a href=\"@guias/primeras-mejoras-replica-electrica/\">buone migliorie per l'AEG</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Cosa vuol dire HPA?",
    "High pressure air, aria ad alta pressione. Nel softair indica le repliche che funzionano con una bombola esterna."
   ],
   [
    "Dove posso ricaricare una bombola HPA?",
    "In alcuni campi, nei negozi di softair o paintball e nei centri sub. Chiama prima, perché non tutti accettano ogni bombola."
   ],
   [
    "Posso convertire la mia M4 elettrica a HPA?",
    "Molte repliche con gearbox V2 accettano un motore HPA, ma controlla il tuo modello esatto con il produttore del motore."
   ]
  ]
 },
 "primeras-mejoras-replica-electrica": {
  "corto": "Hop-up, canna, batteria… e la molla per ultima",
  "titulo": "Prime migliorie per un'AEG: cosa cambiare e in che ordine",
  "h1": "Cosa migliorare per primo nella tua replica elettrica (AEG)",
  "desc": "L'ordine per migliorare un'AEG da softair: pallini, gommino hop-up, canna, mosfet, compressione e molla, più gli errori da evitare.",
  "lead": "Inizia con buoni pallini, la canna pulita e un gommino hop-up. Sono le cose che costano meno e che noterai di più. La molla va per ultima, e montarla per prima è l'errore più ripetuto tra i principianti.",
  "s": [
   [
    "L'ordine che seguiremmo",
    "<ol><li><b>Pallini e pulizia.</b> Una <a href=\"@guias/limpiar-mantener-replica-airsoft/\">canna pulita</a> e pallini da 0,25 o 0,28 g risolvono più di quanto pensi.</li><li><b>Gommino hop-up e nub.</b> Più gittata e rosata più stretta.</li><li><b>Compressione.</b> Spingipallino, testa cilindro e pistone devono tenere bene. Se perdono, ogni pallino esce in modo diverso.</li><li><b>Canna interna.</b> Quando l'hop-up è a posto. Prima la noterai appena.</li><li><b>Mosfet e batteria.</b> Grilletto più rapido e contatti protetti.</li><li><b>Motore.</b> Se vuoi un semi più pronto.</li><li><b>Molla.</b> Solo se il tuo campo permette più potenza e il resto la regge.</li></ol><p>Altre guide mettono prima il motore o la batteria. Dipende se cerchi gittata o risposta del grilletto. Sulla molla c'è più accordo.</p>"
   ],
   [
    "Perché la molla va per ultima",
    "<p>Una molla più dura carica pistone, ingranaggi, motore e guscio del gearbox. Quello che era al limite si rompe. Dato che quasi tutti i campi limitano i joule, puoi ritrovarti con una replica più fragile che non puoi usare.</p>"
   ],
   [
    "Cosa cambia ogni pezzo",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Voglio…</th><th scope=\"col\">Cambiare</th></tr></thead><tbody><tr><th scope=\"row\">Più gittata</th><td>Gommino e pallini più pesanti</td></tr><tr><th scope=\"row\">Rosata più stretta</th><td>Hop-up, compressione e canna</td></tr><tr><th scope=\"row\">Un grilletto più rapido</th><td>Mosfet, batteria e motore</td></tr><tr><th scope=\"row\">Più cadenza</th><td>Motore e ingranaggi, con un pistone più forte</td></tr><tr><th scope=\"row\">Più durata</th><td>Spessoramento e grasso</td></tr></tbody></table></div>"
   ],
   [
    "Evitare guai",
    "<ul><li>Cambia un pezzo alla volta e prova.</li><li>Annota i joule prima e dopo, con lo stesso pallino.</li><li>Fai foto mentre smonti.</li><li>Controlla che il pezzo vada nel tuo gearbox, perché V2 e V3 non condividono tutto. Guarda <a href=\"@compatibles/gearbox-v2/\">pezzi V2</a> e <a href=\"@compatibles/gearbox-v3/\">pezzi V3</a>.</li><li>Somma quello che hai speso. A volte una replica migliore costa meno.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Qual è la prima miglioria per un'AEG?",
    "Il gommino hop-up. Costa poco e migliora gittata e rosata."
   ],
   [
    "Una canna di precisione aumenta la gittata?",
    "Non molto. La gittata viene soprattutto dall'hop-up e dal peso del pallino. La canna aiuta a raggruppare i tiri."
   ],
   [
    "Quale molla devo montare?",
    "Dipende dalla tua replica e dal limite del tuo campo. Misura prima con il pallino che usi e sali poco alla volta."
   ]
  ],
  "nota": "L'ordine è una nostra opinione, confrontata con le fonti."
 },
 "montar-dmr-airsoft": {
  "corto": "Replica di base, regole del campo e cosa cambiare",
  "titulo": "Come preparare un DMR da softair: base, regole e migliorie",
  "h1": "Come preparare un DMR da softair",
  "desc": "Come preparare un DMR da softair: quale base scegliere, le regole dei campi, l'ordine delle migliorie e quale ottica e pallini usare.",
  "lead": "Un DMR è un fucile semiautomatico messo a punto per arrivare più lontano di un fucile d'assalto. Prima di comprare qualsiasi cosa, fatti dare dal tuo campo tre cose per iscritto: il limite in joule per i DMR, la distanza minima d'ingaggio e se la raffica va bloccata.",
  "s": [
   [
    "Dove si colloca",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">Assalto</th><th scope=\"col\">DMR</th><th scope=\"col\">Sniper</th></tr></thead><tbody><tr><th scope=\"row\">Modalità di fuoco</th><td>Semi e raffica</td><td>Solo semi</td><td>A otturatore</td></tr><tr><th scope=\"row\">Potenza ammessa</th><td>La più bassa</td><td>Intermedia</td><td>La più alta</td></tr><tr><th scope=\"row\">Distanza minima</th><td>Poca o nessuna</td><td>Di solito sì</td><td>La più lunga</td></tr><tr><th scope=\"row\">Ritmo</th><td>Costante</td><td>Colpi singoli rapidi</td><td>Molto lento</td></tr></tbody></table></div><p>Come riferimento, un giocatore britannico cita limiti di 1,48, 1,64 o 1,88 joule secondo il campo, con 20 o 30 metri di distanza minima. Il tuo campo può avere altri valori.</p>"
   ],
   [
    "Scegliere la base",
    "<ul><li><b>Piattaforma.</b> SR25, M14 o una M4 a canna lunga sono le scelte abituali. Alcuni campi vogliono la copia di un vero DMR o una lunghezza minima.</li><li><b>Pezzi.</b> Le SR25 usano caricatori e pezzi propri, mentre una M4 è più facile da rifornire. Guarda <a href=\"@compatibles/sr25-gg/\">i pezzi per la G&amp;G SR25</a>.</li><li><b>Grilletto.</b> Sparerai solo in semi, quindi la risposta conta molto. Un mosfet elettronico aiuta.</li></ul><p>Sfoglia <a href=\"@c/dmr-y-francotirador/\">DMR e sniper</a>.</p>"
   ],
   [
    "Ordine delle migliorie",
    "<ol><li>Hop-up: gommino, nub e una camera che non si muova. Insieme alla canna fa la maggior parte del lavoro a distanza.</li><li>Pallini da 0,30 g o più, pesanti quanto il tuo hop-up riesce a sollevare. Il massimo legale in Spagna è 0,45 g.</li><li>Compressione a tenuta, così i tiri sono uguali.</li><li>Una buona canna interna, ben centrata.</li><li>Grilletto: mosfet e motore high torque.</li><li>Molla, se il campo lo permette e il gearbox è rinforzato.</li></ol>"
   ],
   [
    "Misura con il tuo pallino",
    "<p>Alcune repliche fanno più joule con pallini pesanti che con lo 0,20 g. Passa al crono con quello che userai in gioco e calcola i joule per quel peso.</p>"
   ],
   [
    "In partita",
    "<ul><li>Un'ottica variabile a basso ingrandimento è meglio di una fissa molto potente. Ne parliamo in <a href=\"@guias/mira-para-airsoft/\">quale ottica scegliere</a>.</li><li>Porta una pistola. Se qualcuno è sotto la tua distanza minima, non sparargli con il DMR.</li><li>Spostati dopo un paio di tiri. Ti possono sentire.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Cosa vuol dire DMR?",
    "Designated marksman rifle, il fucile del tiratore scelto che si muove con la squadra."
   ],
   [
    "Un DMR arriva più lontano di una M4?",
    "Uno fatto bene sì, ma non il doppio. Il suo vantaggio è piazzare il primo tiro dove una M4 comincia a disperdere."
   ],
   [
    "È una buona prima replica?",
    "Non lo consigliamo. Un fucile normale va bene in ogni campo e ti fa capire cosa ti manca prima di spendere."
   ]
  ]
 },
 "mira-para-airsoft": {
  "corto": "Punto rosso, magnifier o ottica variabile, e come proteggerla",
  "titulo": "Quale ottica per il softair: punto rosso, LPVO o cannocchiale?",
  "h1": "Quale ottica scegliere per il softair?",
  "desc": "Punto rosso, magnifier, LPVO o cannocchiale potente nel softair: quale va bene per come giochi, come azzerarla e come proteggere la lente.",
  "lead": "Un punto rosso senza ingrandimento va bene quasi a tutti. L'ingrandimento aiuta a vedere se colpisci, ma il pallino non va più lontano. Metti sempre una protezione davanti alla lente.",
  "s": [
   [
    "Secondo come giochi",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Ottica</th><th scope=\"col\">Va bene per</th><th scope=\"col\">Svantaggio</th></tr></thead><tbody><tr><th scope=\"row\">Punto rosso aperto</th><td>CQB e gioco veloce</td><td>Lente più esposta</td></tr><tr><th scope=\"row\">Punto rosso a tubo</th><td>Bosco, uso generale</td><td>Finestra più piccola</td></tr><tr><th scope=\"row\">Punto rosso con magnifier</th><td>Alternare corta e media distanza</td><td>Peso e costo di due pezzi</td></tr><tr><th scope=\"row\">Variabile (LPVO 1-4x, 1-6x)</th><td>DMR e campi aperti</td><td>Più pesante, mira più lenta</td></tr><tr><th scope=\"row\">Cannocchiale potente</th><td>Sniper</td><td>Inutile da vicino</td></tr></tbody></table></div><p>Sfoglia <a href=\"@c/miras-y-opticas/\">ottiche e mirini</a>.</p>"
   ],
   [
    "Proteggi la lente",
    "<p>Un pallino da vicino rompe il vetro. Una protezione in policarbonato si avvita alla slitta davanti all'ottica e costa poco. Controlla che copra tutta la lente, stia all'altezza giusta e non deformi l'immagine, soprattutto con un magnifier.</p>"
   ],
   [
    "Azzeramento",
    "<ol><li>Regola prima l'hop-up. Se lo cambi dopo, dovrai azzerare di nuovo.</li><li>Appoggia la replica e metti un bersaglio alla distanza a cui spari di solito, per esempio 25 o 30 metri.</li><li>Spara cinque pallini in semi e guarda la rosata, non un pallino solo.</li><li>Gira le torrette verso dove vuoi portare l'impatto. Le frecce indicano la direzione.</li><li>Ripeti finché coincidono.</li></ol>"
   ],
   [
    "Prima di comprare",
    "<ul><li><b>Slitta:</b> quasi tutte vanno su una slitta Picatinny da 20 mm. Se la tua replica non ce l'ha, serve un attacco.</li><li><b>Altezza:</b> con la maschera è difficile abbassare il viso. Un attacco alto aiuta.</li><li><b>Batterie:</b> guarda il tipo e portane una di scorta.</li><li><b>Prezzo:</b> le ottiche da softair prendono colpi e fango. Per iniziare basta una copia decente.</li></ul>"
   ],
   [
    "Laser",
    "<p>Un laser finisce per puntare gli occhi di qualcuno. Molti campi li vietano, quindi chiedi prima di montarne uno.</p>"
   ]
  ],
  "faq": [
   [
    "Quanto ingrandimento mi serve?",
    "Nessuno per giocare da assalto. Da 1 a 4x basta per un DMR."
   ],
   [
    "Posso usare un'ottica da softair su un'arma vera?",
    "Non farci conto. Le copie economiche non sono fatte per il rinculo."
   ],
   [
    "Perché i pallini non arrivano dove c'è il punto?",
    "L'ottica non è azzerata, l'hop-up è fuori regolazione o sei a un'altra distanza. L'ottica sta diversi centimetri sopra la canna, e da vicino si nota."
   ]
  ]
 },
 "equipo-airsoft-chaleco-walkie": {
  "corto": "Cosa comprare prima, cosa può aspettare e quali radio sono legali",
  "titulo": "Attrezzatura softair: gilet, guanti, casco e radio",
  "h1": "Attrezzatura da softair: cosa comprare e in che ordine",
  "desc": "Quale attrezzatura da softair comprare prima: protezione, scarponi, portacaricatori, casco e radio. Cintura, chest rig o plate carrier, e quali radio usare in Spagna.",
  "lead": "Compra prima ciò che ti protegge, poi qualcosa per portare i caricatori, poi il resto. Occhiali, mezza maschera, scarponi, guanti e una cintura con due portacaricatori bastano per giocare comodi.",
  "s": [
   [
    "In ordine",
    "<ol><li><b>Protezione:</b> <a href=\"@c/gafas-y-mascaras/\">occhiali</a> e qualcosa per la bocca.</li><li><b>Scarponi e guanti.</b></li><li><b>Portacaricatori,</b> su cintura o gilet.</li><li><b>Una custodia.</b> Ti serve per <a href=\"@guias/transportar-replica-airsoft/\">trasportare la replica</a>.</li><li><b>Una radio,</b> se giochi in squadra.</li><li><b>Casco, ginocchiere e zaino,</b> secondo il campo.</li></ol>"
   ],
   [
    "Cintura, chest rig o plate carrier",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">Cintura</th><th scope=\"col\">Chest rig</th><th scope=\"col\">Plate carrier</th></tr></thead><tbody><tr><th scope=\"row\">Peso</th><td>Pochissimo</td><td>Leggero</td><td>Piuttosto pesante</td></tr><tr><th scope=\"row\">Caldo</th><td>Nessun problema</td><td>Un po'</td><td>Molto d'estate</td></tr><tr><th scope=\"row\">Capacità</th><td>Da 2 a 4 caricatori</td><td>Da 4 a 8</td><td>Quanto vuoi</td></tr><tr><th scope=\"row\">A favore</th><td>Principianti e CQB</td><td>Bosco</td><td>Milsim ed estetica</td></tr></tbody></table></div><p>Le piastre da softair sono di schiuma o plastica e non fermano niente di reale. Se l'aspetto non ti interessa, un chest rig fa lo stesso lavoro con meno caldo. Guarda <a href=\"@c/chalecos-cinturones-y-portacargadores/\">gilet e cinture</a>.</p>"
   ],
   [
    "Serve il casco?",
    "<p>Per i pallini no. Con soffitti bassi, rami e scale può essere un'altra cosa. È comodo anche per una videocamera o le cuffie. Controlla che vada bene con gli occhiali addosso. Ecco <a href=\"@c/cascos/\">quelli del catalogo</a>.</p>"
   ],
   [
    "Radio legali in Spagna",
    "<p>Le radio PMR446 si usano liberamente, senza licenza. Hanno 16 canali tra 446,0 e 446,2 MHz, più che sufficienti per un campo.</p><p>Attenzione alle radio che lasciano scegliere qualsiasi frequenza. Dal 2024 il governo spagnolo controlla gli apparecchi che trasmettono fuori dalle bande permesse, perché disturbano altri servizi. Comprane una con la scritta PMR446 e il marchio CE.</p><p>In radio di' chi chiami, chi sei, dove sta il contatto e quanti sono. Poi rilascia il pulsante. Guarda <a href=\"@c/comunicaciones/\">comunicazioni</a>.</p>"
   ],
   [
    "Cosa può aspettare",
    "<ul><li>La mimetica di marca. Vanno bene vestiti vecchi di colori spenti.</li><li>Granate e fumogeni. Molti campi li limitano, quindi chiedi prima.</li><li>Gli accessori che aggiungono solo peso.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Serve una licenza per una radio da softair in Spagna?",
    "Per il PMR446 no. Le altre bande richiedono un'autorizzazione o una licenza da radioamatore, e con quella puoi parlare solo con altri titolari."
   ],
   [
    "Con quale gilet inizio?",
    "Una cintura con due portacaricatori o un chest rig semplice. Fai qualche partita prima di comprare un plate carrier."
   ],
   [
    "Qual è la mimetica migliore?",
    "Quella che somiglia al tuo campo. Stare fermi aiuta più del disegno."
   ]
  ],
  "nota": "L'ordine e il confronto sono la nostra opinione di giocatori."
 },
 "consejos-cqb-airsoft": {
  "corto": "Angoli, porte e come parlare con la squadra",
  "titulo": "Consigli CQB softair: come giocare meglio al chiuso",
  "h1": "CQB nel softair: angoli, porte e lavoro di squadra",
  "desc": "Consigli CQB per il softair: come affrontare un angolo, entrare in una stanza, muoverti con la squadra e comunicare cosa vedi.",
  "lead": "Vai piano negli angoli, veloce negli spazi aperti, e continua a parlare con il compagno. Al chiuso la coordinazione vince più spesso della mira.",
  "s": [
   [
    "Angoli",
    "<p>Allontanati dal muro e apri l'angolo poco a poco a semicerchio, con la replica che segue lo sguardo. Vedi ogni parte della stanza prima che ti vedano per intero. In inglese si chiama «slicing the pie».</p><ul><li>Non far sporgere la canna dalla porta, perché ti tradisce.</li><li>Mostra testa e replica, e tieni dentro spalla e piede.</li><li>Cambia altezza. Se ti hanno visto in piedi, riaffacciati accovacciato.</li></ul>"
   ],
   [
    "Entrare in una stanza",
    "<ol><li>Controlla da fuori tutto quello che puoi.</li><li>Decidete chi prende quale lato prima di entrare.</li><li>Entrate vicini e non fermatevi sulla porta.</li><li>Ognuno controlla prima il suo angolo, poi il centro.</li><li>Di' «libero» quando lo è.</li></ol>"
   ],
   [
    "Muoversi in coppia",
    "<p>Uno copre mentre l'altro va al riparo successivo, poi vi scambiate. Attraversate i corridoi in fretta e uno alla volta. Non ricaricate tutti e due insieme.</p>"
   ],
   [
    "Cosa dire",
    "<ul><li><b>Contatto:</b> «Due, finestra a destra.»</li><li><b>Ricarico:</b> così qualcuno ti copre.</li><li><b>Mi muovo:</b> così la tua squadra non ti spara.</li><li><b>Dietro di te:</b> quando passi alle spalle di qualcuno.</li></ul><p>Se l'altra squadra è vicina, usate segnali con le mani concordati prima.</p>"
   ],
   [
    "Sicurezza da vicino",
    "<ul><li>Copri bocca, orecchie e collo. A tre metri un colpo si sente.</li><li>Spara in semi se il campo lo chiede. Molti lo fanno al chiuso.</li><li>Non sparare alla cieca sopra un muro, perché non vedi chi colpisci.</li><li>Se sorprendi qualcuno alle spalle e il tuo campo usa la resa, proponila.</li><li>Sulle scale non si corre.</li></ul>"
   ],
   [
    "Allenarsi a casa",
    "<p>Il nostro <a href=\"@tiro-en-seco/\">allenatore di tiro a secco</a> ha una casa in 3D per la tua TV. Usalo con la replica scarica e il caricatore tolto.</p>"
   ]
  ],
  "faq": [
   [
    "Qual è la replica migliore per il CQB?",
    "Qualcosa di corto e leggero: una mitraglietta, una M4 corta o una pistola. Chiedi il limite in joule, che al chiuso è spesso più basso."
   ],
   [
    "Cos'è «slicing the pie»?",
    "Aprire l'angolo poco a poco per vedere la stanza a pezzi senza esporti."
   ],
   [
    "Serve la maschera integrale nel CQB?",
    "È la scelta migliore, e alcuni campi la richiedono. Come minimo porta occhiali a tenuta e mezza maschera."
   ]
  ]
 },
 "comprar-replica-airsoft-segunda-mano": {
  "corto": "Cosa controllare, cosa chiedere e quali documenti ti servono",
  "titulo": "Comprare una replica da softair usata: cosa controllare",
  "h1": "Comprare una replica da softair usata",
  "desc": "Cosa controllare prima di comprare una replica da softair usata: domande al venditore, prova con batteria e crono, documenti in Spagna e segnali d'allarme.",
  "lead": "Incontratevi di persona, guardala sparare e non pagare senza fattura e documenti. Un esterno pulito non dice niente del gearbox.",
  "s": [
   [
    "Chiedi prima di incontrarvi",
    "<ul><li>Marca e modello esatti, con foto del numero di serie.</li><li>Quanti anni ha e quanto è stata usata.</li><li>Quali pezzi sono stati cambiati, e da chi.</li><li>I joule, e con quale pallino.</li><li>Cosa è incluso: caricatori, batteria, scatola.</li><li>Un video in cui spara in semi e a raffica.</li></ul>"
   ],
   [
    "Da provare di persona",
    "<ol><li><b>Esterno:</b> giochi, crepe nel corpo, viti spanate.</li><li><b>Connettore:</b> se è nero, ha fatto scintille.</li><li><b>Semi:</b> dieci colpi singoli. Uno a vuoto o uno doppio vuol dire guai.</li><li><b>Suono:</b> uniforme, senza grattare.</li><li><b>Hop-up:</b> il pallino deve salire e scendere mentre lo regoli.</li><li><b>Crono,</b> se c'è: i tiri devono somigliarsi.</li><li><b>Caricatori:</b> controlla che alimentino tutti.</li></ol><p>Porta la tua batteria carica e i tuoi pallini. Con una replica a gas, riempi un caricatore e aspetta qualche minuto per vedere se perde.</p>"
   ],
   [
    "Documenti in Spagna",
    "<p>Chiedi la fattura originale e i documenti che indicano la categoria. Ti serviranno per la tessera. Scrivete un contratto semplice con i dati di entrambi, il numero di serie e la data. Se la replica era sulla tessera del venditore, dovrà farla togliere nel suo comune.</p>"
   ],
   [
    "Quanto pagare",
    "<p>Guarda prima il prezzo del nuovo oggi. Le migliorie non mantengono il valore: 100 € di pezzi non aggiungono 100 €. Se una nuova costa poco di più, comprala nuova e hai la garanzia.</p>"
   ],
   [
    "Lascia perdere se",
    "<ul><li>Il prezzo è troppo bello e ti mettono fretta.</li><li>Accettano solo pagamento anticipato senza protezione.</li><li>Le foto vengono da un negozio.</li><li>«Funziona, è solo che oggi non ho la batteria.»</li><li>Non sanno spiegare perché manca la fattura.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Conviene una replica da softair usata?",
    "Sì, se puoi provarla e costa chiaramente meno che nuova. Sconsigliamo di comprare a distanza senza prova."
   ],
   [
    "Posso registrare una replica in Spagna senza fattura?",
    "Dipende dal tuo comune. Chiedi prima di comprare, perché molti vogliono vederla."
   ],
   [
    "Quali repliche invecchiano meglio?",
    "Quelle con ricambi facili, come M4 e AK con gearbox V2 o V3. Se si rompe qualcosa, il pezzo lo trovi."
   ]
  ]
 },
 "glosario-airsoft": {
  "corto": "AEG, GBB, MED, hop-up e altre parole da campo",
  "titulo": "Glossario softair: cosa vuol dire ogni termine",
  "h1": "Glossario del softair",
  "desc": "Cosa vogliono dire AEG, GBB, HPA, hop-up, FPS, joule, MED, mosfet, gearbox, respawn e altri termini del softair, una riga ciascuno.",
  "lead": "Le parole che sentirai di più in campo e vedrai nelle schede tecniche, una riga ciascuna.",
  "s": [
   [
    "Tipi di replica",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Termine</th><th scope=\"col\">Significato</th></tr></thead><tbody><tr><th scope=\"row\">AEG</th><td>Replica elettrica con batteria e motore</td></tr><tr><th scope=\"row\">AEP</th><td>Pistola elettrica</td></tr><tr><th scope=\"row\">GBB</th><td>Gas blowback: il carrello o l'otturatore si muove</td></tr><tr><th scope=\"row\">NBB</th><td>A gas, senza blowback</td></tr><tr><th scope=\"row\">GBBR</th><td>Fucile a gas blowback</td></tr><tr><th scope=\"row\">HPA</th><td>Funziona con l'aria di una bombola. Ne parliamo in <a href=\"@guias/hpa-airsoft-que-es/\">HPA</a></td></tr><tr><th scope=\"row\">DMR</th><td>Fucile semiautomatico per media distanza. Ne parliamo in <a href=\"@guias/montar-dmr-airsoft/\">come prepararne uno</a></td></tr></tbody></table></div>"
   ],
   [
    "Potenza e tiro",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Termine</th><th scope=\"col\">Significato</th></tr></thead><tbody><tr><th scope=\"row\">FPS</th><td>Velocità del pallino in piedi al secondo</td></tr><tr><th scope=\"row\">Joule</th><td>Energia del pallino, che tiene conto del peso</td></tr><tr><th scope=\"row\">Crono</th><td>Apparecchio che misura gli FPS</td></tr><tr><th scope=\"row\">Joule creep</th><td>Quando un pallino più pesante fa più joule</td></tr><tr><th scope=\"row\">RPS</th><td>Pallini al secondo a raffica</td></tr><tr><th scope=\"row\">Hop-up</th><td>Gommino che fa girare il pallino perché voli più lontano</td></tr><tr><th scope=\"row\">MED</th><td>Distanza minima d'ingaggio: il punto più vicino da cui puoi sparare</td></tr></tbody></table></div>"
   ],
   [
    "Dentro la replica",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Termine</th><th scope=\"col\">Significato</th></tr></thead><tbody><tr><th scope=\"row\">Gearbox</th><td>Guscio con ingranaggi, pistone e molla</td></tr><tr><th scope=\"row\">V2 e V3</th><td>Le due misure più comuni: V2 nelle M4, V3 negli AK</td></tr><tr><th scope=\"row\">Bucking</th><td>Il gommino dell'hop-up</td></tr><tr><th scope=\"row\">Nub</th><td>Pezzo che ci preme sopra</td></tr><tr><th scope=\"row\">Spingipallino (nozzle)</th><td>Tubo che carica il pallino e tiene l'aria</td></tr><tr><th scope=\"row\">Mosfet</th><td>Scheda che protegge il grilletto e rende più rapida la risposta</td></tr><tr><th scope=\"row\">Spessoramento (shimming)</th><td>Regolare gli ingranaggi con rondelle sottili</td></tr></tbody></table></div>"
   ],
   [
    "Caricatori",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Termine</th><th scope=\"col\">Significato</th></tr></thead><tbody><tr><th scope=\"row\">Low-cap e real-cap</th><td>Pochi pallini, come l'arma vera</td></tr><tr><th scope=\"row\">Mid-cap</th><td>Circa 100-150 pallini, senza rotella e senza rumore</td></tr><tr><th scope=\"row\">Hi-cap</th><td>Centinaia di pallini, con una rotella da girare</td></tr></tbody></table></div>"
   ],
   [
    "In campo",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Termine</th><th scope=\"col\">Significato</th></tr></thead><tbody><tr><th scope=\"row\">Safe zone</th><td>Non si spara, e ci si può togliere gli occhiali</td></tr><tr><th scope=\"row\">Respawn</th><td>Dove rientri dopo un colpo</td></tr><tr><th scope=\"row\">Highlander</th><td>Chi non dichiara i colpi. Nessuno vuole quel nome</td></tr><tr><th scope=\"row\">Fuoco amico</th><td>Colpire la propria squadra. Vale</td></tr><tr><th scope=\"row\">CQB</th><td>Gioco al chiuso o a distanza molto corta</td></tr><tr><th scope=\"row\">Milsim</th><td>Partita lunga con ambientazione militare</td></tr><tr><th scope=\"row\">Loadout</th><td>Tutta l'attrezzatura che porti</td></tr></tbody></table></div>"
   ]
  ],
  "faq": [
   [
    "Cosa vuol dire AEG?",
    "Automatic electric gun: una replica che va a batteria."
   ],
   [
    "Che differenza c'è tra FPS e joule?",
    "Gli FPS misurano la velocità e i joule l'energia. Due repliche con gli stessi FPS danno joule diversi con pallini di peso diverso."
   ],
   [
    "Cos'è un highlander nel softair?",
    "Un giocatore che non ammette di essere stato colpito, come l'immortale del film."
   ]
  ]
 },
 "duele-el-airsoft": {
  "corto": "Quanto pizzica, dove fa più male e cosa indossare",
  "titulo": "Il softair fa male? Cosa si sente e cosa indossare",
  "h1": "Il softair fa male? Dove pizzica di più e cosa indossare",
  "desc": "Un colpo di softair sembra un pizzicotto, e i vestiti ne assorbono la maggior parte. Dove fa più male, quanta energia perde il pallino e cosa proteggere sempre.",
  "lead": "Pizzica un po'. Un colpo normale sembra un pizzicotto o un elastico che schiocca, e attraverso i vestiti lo senti appena. Da vicino sulla pelle nuda fa male e può lasciare un segno. Il pericolo vero è per gli occhi.",
  "s": [
   [
    "Da cosa dipende",
    "<ul><li><b>Distanza.</b> È quella che cambia di più. I pallini pesano pochissimo e l'aria li frena in fretta.</li><li><b>Vestiti.</b> Una felpa toglie quasi tutto il pizzicore.</li><li><b>Dove arriva.</b> Collo, mani, orecchie e viso fanno molto più male di un braccio o una gamba.</li><li><b>Joule.</b> Più energia fa più male, per questo i campi misurano ogni replica prima di giocare.</li></ul>"
   ],
   [
    "Quanta energia perde un pallino",
    "<p>Abbiamo calcolato quanta energia resta in un pallino che esce dalla canna a 1 joule:</p><div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Pallino</th><th scope=\"col\">A 5 m</th><th scope=\"col\">A 10 m</th><th scope=\"col\">A 20 m</th><th scope=\"col\">A 30 m</th></tr></thead><tbody><tr><th scope=\"row\">0,20 g</th><td>0,68 J</td><td>0,47 J</td><td>0,22 J</td><td>0,10 J</td></tr><tr><th scope=\"row\">0,25 g</th><td>0,74 J</td><td>0,54 J</td><td>0,29 J</td><td>0,16 J</td></tr><tr><th scope=\"row\">0,28 g</th><td>0,76 J</td><td>0,58 J</td><td>0,34 J</td><td>0,19 J</td></tr></tbody></table></div><p>A 20 metri ti arriva al massimo un terzo dell'energia. È una stima senza vento né hop-up, ma mostra perché un tiro da lontano lo senti appena e uno da due metri sì.</p>"
   ],
   [
    "Perché ci sono distanze minime",
    "<p>Molti campi fissano una distanza minima d'ingaggio per le repliche più potenti. Spesso è da 15 a 25 metri per un DMR e da 20 a 30 per uno sniper, ma conta la regola del tuo campo. Se qualcuno è più vicino, usa la pistola o aspetta.</p><p>In alcuni posti puoi anche eliminare qualcuno a bruciapelo dicendo «bang» invece di sparare. Chiedi se nel tuo si può.</p>"
   ],
   [
    "Copri sempre gli occhi",
    "<p>In un controllo nel tempo di 26 persone con lesioni agli occhi da softair, quasi tutte sono guarite, ma tre hanno finito con una cataratta che alla prima visita non c'era. In un altro studio lungo otto anni, nessuno dei feriti portava protezioni.</p><ul><li>Porta occhiali a tenuta o una maschera fatta per il softair finché non torni in safe zone.</li><li>Se ti colpiscono in un occhio, vai al pronto soccorso anche se vedi bene.</li><li>Non puntare mai chi è senza occhiali, neanche con la replica scarica.</li></ul><p>Guarda <a href=\"@c/gafas-y-mascaras/\">occhiali e maschere</a> nel catalogo.</p>"
   ],
   [
    "Cosa indossare perché pizzichi meno",
    "<ul><li><b>Bocca:</b> una mezza maschera. La rete fa respirare bene, ma se un pallino si frantuma possono passare dei frammenti. Una rigida protegge meglio i denti.</li><li><b>Collo:</b> uno scaldacollo o una shemagh.</li><li><b>Mani:</b> guanti. Le dita sono tra i punti peggiori dove essere colpiti.</li><li><b>Corpo:</b> maniche lunghe e pantaloni, un po' larghi.</li></ul><p>Non esagerare con gli strati. Se non senti i colpi, non li dichiari.</p>"
   ]
  ],
  "faq": [
   [
    "Il softair fa più male del paintball?",
    "Di solito fa più male il paintball. La pallina è molto più pesante, porta più energia e lascia lividi più grandi."
   ],
   [
    "I pallini da softair lasciano segni?",
    "A volte. Da vicino sulla pelle nuda può venirti un gonfiore o un piccolo livido. Attraverso i vestiti è raro."
   ],
   [
    "Un pallino può rompere un dente?",
    "Sì, soprattutto da vicino. Copri la bocca anche se il campo chiede solo gli occhiali."
   ],
   [
    "Il softair è pericoloso per i bambini?",
    "Il rischio serio è per gli occhi, come per gli adulti. Chiedi al campo l'età minima e non farli giocare senza occhiali a tenuta e bocca coperta."
   ]
  ],
  "nota": "Questo non è un consiglio medico. Se prendi un colpo in un occhio, vai al pronto soccorso."
 },
 "mejorar-precision-airsoft": {
  "corto": "Canna 6.01 o 6.03, gommino, pallini e come provare",
  "titulo": "Come rendere più precisa una replica softair: 6.01 o 6.03?",
  "h1": "Migliorare la precisione: pallini, gommino e canna 6.01 o 6.03",
  "desc": "Cosa rende davvero più precisa una replica da softair, se conviene una canna 6.01 o 6.03, e una prova semplice a casa per trovare cosa non va nella tua.",
  "lead": "Pulisci la canna, usa buoni pallini e controlla il gommino hop-up prima di comprare una canna. Se la cambi, prendi una 6.03: una 6.01 migliora pochissimo e si inceppa di più.",
  "s": [
   [
    "Prima misura la tua rosata",
    "<p>Senza una prova prima e dopo non saprai se il pezzo è servito. Ci vogliono dieci minuti:</p><ol><li>Metti un cartone grande a 20 metri, in un posto sicuro e senza vento, con gli occhiali addosso.</li><li>Appoggia la replica su uno zaino e regola l'hop-up.</li><li>Spara dieci pallini in semi, mirando sempre allo stesso punto.</li><li>Misura la distanza tra i due colpi più lontani e scrivila.</li><li>Rifallo altre due volte. Una rosata sola può essere fortuna.</li></ol>"
   ],
   [
    "Cosa ti dice il cartone",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Cosa vedi</th><th scope=\"col\">Controlla prima</th></tr></thead><tbody><tr><th scope=\"row\">Rosata stretta, ma fuori centro</th><td>Il mirino. La replica va bene</td></tr><tr><th scope=\"row\">Va tutto dalla stessa parte</th><td>Gommino decentrato o hop-up storto</td></tr><tr><th scope=\"row\">Alcuni salgono e altri cadono</th><td>Gommino consumato o sporco, o perdite d'aria</td></tr><tr><th scope=\"row\">Quasi tutti vicini, ogni tanto uno pazzo</th><td>Pallini scadenti o canna sporca</td></tr><tr><th scope=\"row\">Peggio di qualche mese fa</th><td>Pulisci, poi controlla il gommino</td></tr></tbody></table></div>"
   ],
   [
    "Dove spendere prima",
    "<ol><li><b>Pulizia.</b> Passa la bacchetta con un panno asciutto. Niente silicone sul gommino, perché deve afferrare il pallino.</li><li><b>Pallini.</b> Tondi, senza bave, di una marca nota. Confronta due pesi.</li><li><b>Gommino hop-up.</b> È lui che fa girare il pallino. Morbido per potenza normale e freddo, più duro per DMR e sniper.</li><li><b>Niente di lento.</b> Se la canna interna si muove dentro quella esterna, ogni tiro esce diverso. A volte basta un po' di nastro.</li><li><b>Canna interna.</b> Ultima della lista.</li></ol><p>I pezzi sono in <a href=\"@c/hop-up-y-canones-internos/\">hop-up e canne interne</a>.</p>"
   ],
   [
    "Canna 6.01 o 6.03?",
    "<p>Il numero è il diametro interno in millimetri. Un pallino misura circa 5,95 mm, quindi cambia lo spazio che ha intorno:</p><div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Canna</th><th scope=\"col\">Spazio</th><th scope=\"col\">Per chi</th></tr></thead><tbody><tr><th scope=\"row\">6.05 o più</th><td>0,10 mm</td><td>Comune nelle repliche di serie. Prende quasi ogni pallino</td></tr><tr><th scope=\"row\">6.03</th><td>0,08 mm</td><td>Quasi tutti</td></tr><tr><th scope=\"row\">6.01</th><td>0,06 mm</td><td>Chi ha pallini molto buoni e pulisce spesso</td></tr></tbody></table></div><p>Fox Airsoft, un negozio che vende entrambe, definisce marginale il guadagno da 6.03 a 6.01 e consiglia la 6.03 alla maggior parte. Le prove nei forum vanno in tutte e due le direzioni, e diversi giocatori dicono che la finitura della canna conta più di quei due centesimi.</p>"
   ],
   [
    "E una più lunga?",
    "<p>Non abbiamo trovato una prova solida che mostri che una canna più lunga raggruppi meglio. Deve anche corrispondere all'aria che muove il cilindro, e se è troppo lunga può farti perdere potenza. Se cerchi precisione, tieni la lunghezza di serie.</p>"
   ],
   [
    "Quello che un pezzo non risolve",
    "<p>Una canna nuova non compensa il vento né un grilletto strappato. Allenare posizione e grilletto è gratis, e trovi esercizi nel <a href=\"@tiro-en-seco/\">tiro a secco</a>.</p>"
   ]
  ],
  "faq": [
   [
    "È meglio una canna 6.01 o 6.03?",
    "Per la maggior parte, 6.03. Una 6.01 migliora pochissimo, vuole pallini molto buoni e si inceppa più facilmente."
   ],
   [
    "Una canna di precisione aumenta la gittata?",
    "Pochissimo. La gittata viene soprattutto dall'hop-up e dal peso del pallino."
   ],
   [
    "Ogni quanto devo pulire la canna?",
    "Dipende da quanto giochi e dai tuoi pallini. Una passata veloce dopo ogni partita è una buona abitudine, e con una 6.01 è quasi obbligatoria."
   ],
   [
    "Perché la mia replica spara da un lato?",
    "Quasi sempre è il gommino hop-up, storto o consumato. Apri la camera, centralo e riprova."
   ]
  ],
  "nota": "L'ordine è una nostra opinione, confrontata con le fonti."
 },
 "full-metal-airsoft": {
  "corto": "Cosa è in metallo, quanto pesa in più e se conviene",
  "titulo": "Repliche softair full metal: cosa vuol dire e se conviene",
  "h1": "Repliche full metal: cosa vuol dire e quando conviene",
  "desc": "Quali pezzi sono in metallo in una replica full metal, quanto pesa più del polimero e quando ha senso per pistole e fucili.",
  "lead": "«Full metal» vuol dire che il corpo della replica è in metallo, anche se quasi sempre resta qualche pezzo in plastica. Si nota nel peso e al tatto. La replica non spara più lontano né più dritto.",
  "s": [
   [
    "Quali pezzi sono in metallo",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Dicitura</th><th scope=\"col\">Di solito in metallo</th><th scope=\"col\">Di solito in plastica</th></tr></thead><tbody><tr><th scope=\"row\">Fucile full metal</th><td>Corpo, canna esterna e paramano</td><td>Impugnatura e calcio</td></tr><tr><th scope=\"row\">Pistola full metal</th><td>Carrello e fusto</td><td>Guancette</td></tr><tr><th scope=\"row\">Pistola «metal version»</th><td>Carrello</td><td>Fusto</td></tr></tbody></table></div><p>Le marche usano la dicitura in modi diversi, quindi controlla i materiali prima di pagare. Alcuni fucili hanno il corpo in metallo e nel nome non lo dicono.</p>"
   ],
   [
    "Quanto pesa in più",
    "<p>Abbiamo confrontato i pesi delle repliche AirsoftZone del nostro catalogo. Il dato è il modello centrale di ogni gruppo:</p><div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Gruppo</th><th scope=\"col\">Modelli</th><th scope=\"col\">Peso</th></tr></thead><tbody><tr><th scope=\"row\">M4 elettriche con «full metal» nel nome</th><td>21</td><td>2.890 g</td></tr><tr><th scope=\"row\">Tutte le altre M4 elettriche</th><td>282</td><td>2.553 g</td></tr><tr><th scope=\"row\">Pistole a gas «full metal»</th><td>101</td><td>990 g</td></tr><tr><th scope=\"row\">Pistole a gas «metal version»</th><td>46</td><td>769 g</td></tr></tbody></table></div><p>In una pistola sono circa 220 grammi, e la mano se ne accorge. In una M4 un po' più di 300, che in negozio non sembrano niente e dopo quattro ore parecchio.</p>"
   ],
   [
    "Dura di più?",
    "<p>Dipende dal metallo. I corpi economici possono essere in leghe tenere, e molti giocatori nei forum preferiscono un buon polimero. Il polimero non si corrode e d'inverno non ti gela le mani.</p><p>Quello che di solito cede in un'elettrica è dentro: ingranaggi, pistone, contatti. Un corpo in metallo non li protegge. Guarda <a href=\"@guias/averias-replica-electrica-airsoft/\">i guasti più comuni</a>.</p>"
   ],
   [
    "Nelle pistole a gas",
    "<p>Un carrello in metallo pesa di più, e il gas deve muoverlo a ogni tiro. In cambio senti più rinculo. Quando fa freddo e la pressione cala, è il primo a rallentare. Ecco <a href=\"@guias/gas-airsoft-green-gas-co2-frio/\">quale gas usare d'inverno</a>.</p><p>Se la tua pistola ha il carrello in plastica, come le Tokyo Marui di serie, non usare un gas più forte di quello consigliato dal produttore.</p>"
   ],
   [
    "Quando conviene",
    "<ul><li><b>Sì,</b> se collezioni, la vuoi vicina all'originale o semplicemente ti piace il peso.</li><li><b>Sì,</b> in una 1911, perché quella vera è in metallo.</li><li><b>Non serve</b> in una Glock: quella vera ha il fusto in polimero, quindi con il carrello in metallo è già fedele.</li><li><b>No,</b> se è per un ragazzo o se fai partite lunghe a piedi.</li></ul>"
   ],
   [
    "Modelli da confrontare",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Replica</th><th scope=\"col\">Peso</th><th scope=\"col\">Prezzo</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/cyma-cm513-m4/\">Cyma CM513 (M4)</a></th><td>2.080 g</td><td>99,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/cyma-cm007-m4-ris-full-metal/\">Cyma CM007 (M4 full metal)</a></th><td>3.207 g</td><td>189,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/we-hi-capa-5-1-k-full-metal-gbb/\">WE Hi-Capa 5.1 K full metal</a></th><td>1.000 g</td><td>99,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/kwc-m1911-full-metal-co2/\">KWC M1911 full metal CO2</a></th><td>890 g</td><td>146,90 €</td></tr></tbody></table></div><p>Prezzi di AirsoftZone, negozio con cui collaboriamo, al 20 dicembre 2026. Le trovi tutte in <a href=\"@c/pistolas/\">pistole</a> e <a href=\"@c/fusiles-de-asalto/\">fucili d'assalto</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Cosa vuol dire full metal nel softair?",
    "Che il corpo principale della replica è in metallo: corpo e canna esterna in un fucile, carrello e fusto in una pistola. Impugnature e calci di solito restano in plastica."
   ],
   [
    "Le repliche full metal sparano più forte?",
    "No. La potenza viene dalla molla o dal gas. Una replica in metallo e una in polimero con lo stesso meccanismo sparano uguale."
   ],
   [
    "Posso usare pallini di metallo in una replica full metal?",
    "In partita mai. I pallini da softair sono di plastica o biodegradabili. Quelli d'acciaio fanno molto più male e possono distruggere la replica."
   ]
  ]
 },
 "que-glock-airsoft-comprar": {
  "corto": "G17, G19 o G18C, gas o CO2, e quali caricatori vanno",
  "titulo": "Quale Glock da softair comprare: G17, G19, G18C, gas o CO2",
  "h1": "Quale Glock da softair comprare?",
  "desc": "In cosa cambiano Glock 17, 19, 45 e 18C da softair, gas o CO2, prezzi da 92,90 €, quali caricatori vanno e come evitare di comprarne una da 4,5 mm.",
  "lead": "Per giocare prendi una Glock 17 a gas blowback: le fondine si trovano ovunque e ha l'hop-up regolabile. Controlla due cose prima di pagare: che sia da 6 mm e quali caricatori prende.",
  "s": [
   [
    "Quale modello",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Modello</th><th scope=\"col\">Per chi</th><th scope=\"col\">Prezzo a gas</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/glock-g17-metal-version-gbb/\">G17</a></th><td>Quasi tutti. Dimensioni reali, 23 pallini</td><td>174,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/glock-g19-metal-version-gbb/\">G19</a></th><td>Mani piccole, o chi la vuole più corta. 20 pallini</td><td>189,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/glock-g45-metal-version-gbb-replica/\">G45</a></th><td>Carrello corto, impugnatura lunga. 22 pallini</td><td>179,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/glock-g18c-metal-version-gbb/\">G18C</a></th><td>Chi vuole la raffica. Caricatore lungo da 50 pallini</td><td>199,90 €</td></tr></tbody></table></div><p>Hanno licenza e marchi ufficiali Glock. Prezzi di AirsoftZone, negozio con cui collaboriamo, al 20 dicembre 2026.</p>"
   ],
   [
    "Gen 3, Gen 4 o Gen 5?",
    "<p>Cambia soprattutto l'impugnatura. La Gen 5 toglie gli incavi per le dita e mette la leva di sblocco del carrello su entrambi i lati, cosa che piacerà ai mancini. Le versioni MOS sono pronte per un punto rosso.</p><p>Provale in mano se puoi. Sparano tutte più o meno uguale.</p>"
   ],
   [
    "Gas o CO2",
    "<p>I modelli a CO2 più economici, come la <a href=\"@p/glock-g19-co2-replica/\">G19 da 92,90 €</a>, non hanno blowback, e l'hop-up è fisso o manca. Sono dati tra 453 e 499 FPS, che con un pallino da 0,20 g fanno da 1,9 a 2,3 joule. È molto più di quanto tanti campi ammettono per una pistola. Tienile per sparare alle lattine.</p><p>Ci sono anche Glock a CO2 con blowback, come la <a href=\"@p/glock-g17-gen-5-mos-co2/\">G17 Gen 5 MOS</a> a 305 FPS. Quelle vanno bene in partita e reggono meglio il freddo. Ne parliamo in <a href=\"@guias/gas-airsoft-green-gas-co2-frio/\">green gas o CO2</a>.</p>"
   ],
   [
    "I caricatori non sono tutti uguali",
    "<ul><li><b>Le Glock su licenza (Umarex/VFC)</b> prendono i loro. RedWolf avverte che la sua G17 Gen 5 V2 accetta solo caricatori Umarex/VFC.</li><li><b>Lo schema Tokyo Marui</b> è quello della <a href=\"@p/tokyo-marui-glock-17-gen-4/\">Tokyo Marui Glock 17</a>, della <a href=\"@p/action-army-aap-01-assassin/\">AAP-01</a> e di molte altre. È quello con più pezzi. Ecco <a href=\"@compatibles/glock-tm/\">tutto quello che va bene</a>.</li></ul><p>Un caricatore a gas per una Glock su licenza costa 42,90 €. Due di scorta fanno metà del prezzo di un'altra pistola, quindi mettili in conto.</p>"
   ],
   [
    "Attenzione alle versioni da 4,5 mm",
    "<p>Umarex vende anche una Glock 17 che spara sfere d'acciaio da 4,5 mm. È quasi identica, ma è un'arma ad aria compressa e non va mai usata su persone. Sulla scatola e nella scheda deve esserci scritto 6 mm.</p>"
   ],
   [
    "Se il logo non ti interessa",
    "<p>La <a href=\"@p/action-army-aap-01-assassin/\">AAP-01</a> costa 94,90 €, prende i caricatori dello schema Tokyo Marui e ha più pezzi di qualsiasi altra pistola. Non è una Glock, ma per giocare hai di più spendendo meno. Guarda <a href=\"@p/action-army-aap-01-assassin/\">i suoi pezzi e i problemi noti</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Qual è la migliore Glock da softair?",
    "Per la maggior parte, una Glock 17 a gas blowback. Se pensi di cambiare molti pezzi, cercane una con lo schema Tokyo Marui."
   ],
   [
    "Ci sono Glock da softair elettriche?",
    "Sì. La Tokyo Marui Glock 18C e la Cyma CM.030 vanno a batteria. Non hanno rinculo e hanno meno potenza, ma il freddo non le disturba."
   ],
   [
    "Esiste una Glock da softair full metal?",
    "Il carrello di solito è in metallo. Il fusto è in polimero, come nella Glock vera."
   ]
  ],
  "nota": "Controlla sempre il limite in joule del tuo campo per le pistole, perché cambia."
 },
 "que-m4-airsoft-comprar": {
  "corto": "Per budget, da 100 a 550 €, e cosa guardare",
  "titulo": "Quale M4 da softair comprare per il tuo budget (2026)",
  "h1": "Quale M4 da softair comprare per il tuo budget",
  "desc": "M4 da softair per prezzo, da 99,90 €: Cyma, G&G, Specna Arms e M4 a gas. Cosa controllare su FPS, peso, paramano e lunghezza prima di comprare.",
  "lead": "Inizia con una M4 elettrica tra 130 e 200 €. La G&G CM16 Raider è una scelta sicura e spara a 1 joule. Le M4 a gas divertono di più, ma costano più del doppio e odiano il freddo.",
  "s": [
   [
    "Per budget",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Replica</th><th scope=\"col\">Prezzo</th><th scope=\"col\">Peso</th><th scope=\"col\">FPS</th><th scope=\"col\">Perché</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/cyma-cm513-m4/\">Cyma CM513</a></th><td>99,90 €</td><td>2.080 g</td><td>404</td><td>La più economica che ha l'essenziale</td></tr><tr><th scope=\"row\"><a href=\"@p/g-g-cm16-raider/\">G&amp;G CM16 Raider</a></th><td>141,71 €</td><td>2.235 g</td><td>328</td><td>Leggera, con una potenza adatta ai campi</td></tr><tr><th scope=\"row\"><a href=\"@p/specna-arms-sa-e01-edge/\">Specna Arms SA-E01 Edge</a></th><td>142,75 €</td><td>2.910 g</td><td>404</td><td>Più pesante e ben equipaggiata</td></tr><tr><th scope=\"row\"><a href=\"@p/cyma-cm007-m4-ris-full-metal/\">Cyma CM007 full metal</a></th><td>189,90 €</td><td>3.207 g</td><td>397</td><td>Per chi vuole peso</td></tr><tr><th scope=\"row\"><a href=\"@p/we-m4-ris-cqb-gbr-v3/\">WE M4 RIS CQB (gas)</a></th><td>394,90 €</td><td>3.409 g</td><td>404</td><td>Rinculo, con caricatori a gas</td></tr></tbody></table></div><p>Prezzi e dati di AirsoftZone, negozio con cui collaboriamo, al 20 dicembre 2026. Controlla il prezzo di oggi in ogni scheda.</p>"
   ],
   [
    "Attenzione agli FPS",
    "<p>Con un pallino da 0,20 g, 328 FPS sono 1 joule e 404 FPS sono 1,5. Tanti comprano il numero più grande e poi non passano il crono. Chiedi prima il limite al tuo campo.</p><ul><li><b>0.5J:</b> versioni da mezzo joule per paesi con limiti bassi. In campo aperto sembrano corte.</li><li><b>S-AEG:</b> solo semi, niente raffica.</li><li>Se dopo il nome non c'è niente, di solito è semi e raffica.</li></ul>"
   ],
   [
    "Corta o lunga",
    "<p>La lunghezza della canna esterna cambia appena il modo di sparare. Una corta passa meglio dalle porte, una lunga ha più spazio per batteria e accessori. Se giochi sia al chiuso sia all'aperto, 10 pollici è un buon compromesso.</p>"
   ],
   [
    "Cosa guardare nella scheda",
    "<ul><li><b>Paramano:</b> Picatinny o M-LOK permette di montare impugnatura e torcia. Gli accessori KeyMod cominciano a scarseggiare.</li><li><b>Mosfet:</b> protegge i contatti del grilletto. Utile se userai batterie da 11,1 V.</li><li><b>Molla a cambio rapido:</b> permette di alzare o abbassare la potenza senza aprire il gearbox.</li><li><b>Spazio per la batteria:</b> calcio o paramano. Misuralo prima di comprare la batteria.</li></ul><p>Tutto quello che va su una M4 elettrica è in <a href=\"@compatibles/m4-aeg/\">pezzi compatibili M4</a>, e puoi vedere come stanno i pezzi nel <a href=\"@configurador/\">configuratore 3D</a>.</p>"
   ],
   [
    "E una M4 a gas?",
    "<p>Rincula, si maneggia quasi come quella vera e chiede di più in tutto. Tra quelle di AirsoftZone che elenchiamo, il prezzo centrale è circa 550 €, e ogni caricatore costa molto più di uno elettrico. Lasciala per la seconda replica.</p>"
   ],
   [
    "Cosa aggiungere",
    "<p>Batteria, caricabatterie, due o tre caricatori e pallini. Un caricatore da 300 pallini per M4 elettrica costa circa 5 €. Il conto completo è in <a href=\"@guias/cuanto-cuesta-jugar-airsoft/\">quanto costa il softair</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Qual è la migliore M4 da softair per iniziare?",
    "Una elettrica di fascia media, come la G&G CM16 Raider o la Specna Arms SA-E01 Edge. Costano entrambe circa 140 euro."
   ],
   [
    "Conviene una M4 da 100 euro?",
    "Sì, per capire se il gioco ti piace. Per 40 euro in più, G&G e Specna Arms hanno una fama migliore."
   ],
   [
    "Tutte le M4 da softair prendono gli stessi caricatori?",
    "Quasi tutte le M4 elettriche condividono i caricatori. Quelle a gas no: ogni marca ha i suoi, anche se alcune seguono lo schema Tokyo Marui MWS."
   ],
   [
    "Che batteria usa una M4 da softair?",
    "Di solito una LiPo da 7,4 V. Prima di passare a 11,1 V, assicurati che la replica sia fatta per reggerla."
   ]
  ]
 },
 "airsoft-o-paintball": {
  "corto": "Quale fa più male, quale costa di più e quale fa per te",
  "titulo": "Softair o paintball: dolore, costi e differenze",
  "h1": "Softair o paintball: in cosa cambiano e quale scegliere",
  "desc": "Softair e paintball a confronto: munizioni, energia, dolore, costi e modo di giocare. E la differenza tra repliche da softair e armi ad aria compressa.",
  "lead": "Il paintball ti segna di vernice, fa più male e va bene per un compleanno o un addio al celibato. Il softair usa piccoli pallini di plastica e repliche realistiche, e si regge su chi ammette di essere stato colpito.",
  "s": [
   [
    "Fianco a fianco",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">Softair</th><th scope=\"col\">Paintball</th></tr></thead><tbody><tr><th scope=\"row\">Munizione</th><td>Pallino di plastica o biodegradabile, di solito 6 mm</td><td>Capsula di vernice, calibro .68 (circa 17 mm)</td></tr><tr><th scope=\"row\">Peso</th><td>Da 0,20 a 0,45 g</td><td>Circa 3 g</td></tr><tr><th scope=\"row\">Massimo legale in Spagna</th><td>3,5 joule</td><td>16 joule</td></tr><tr><th scope=\"row\">Come si sa che sei colpito</th><td>Lo dici tu</td><td>Si vede la vernice</td></tr><tr><th scope=\"row\">Aspetto</th><td>Copia di un'arma vera</td><td>Marcatore con hopper e bombola d'aria</td></tr><tr><th scope=\"row\">Capacità</th><td>Da 20 a 300 o più per caricatore</td><td>Circa 200 nell'hopper</td></tr></tbody></table></div><p>I limiti di energia vengono dall'ordinanza spagnola che regola i due sport. Altri paesi hanno i loro, e i campi di solito stanno più bassi.</p>"
   ],
   [
    "Quale fa più male",
    "<p>Il paintball. RedWolf dà circa 12,5 joule per una pallina di paintball e 1,2 per un pallino da softair, dieci volte meno. Il pallino pizzica in un punto. La pallina di vernice picchia e lascia un livido più grande.</p><p>La protezione degli occhi è obbligatoria in entrambi. Spieghiamo <a href=\"@guias/duele-el-airsoft/\">quanto fa male il softair</a> a diverse distanze.</p>"
   ],
   [
    "Quale costa di più",
    "<p>Per una giornata sola siamo lì. Gli annunci di Yumping per la Spagna visti a dicembre 2026 mostrano paintball da 18 o 25 € con 100 o 200 palline incluse, e softair da 25 € con replica a noleggio.</p><p>Se giochi spesso, il softair costa meno. Una bottiglia da 4.000 pallini biodegradabili (0,25 g) costa circa 12 €. Nel paintball le 100 palline del prezzo d'ingresso finiscono presto e poi paghi le ricariche.</p>"
   ],
   [
    "Come si gioca a ognuno",
    "<ul><li><b>Paintball:</b> partite brevi, movimento veloce, gruppi di amici. Il campo ti presta tutto.</li><li><b>Softair:</b> partite più lunghe, distanze maggiori e più attrezzatura propria. Va dai round veloci ai <a href=\"@guias/modos-de-juego-airsoft/\">milsim di un giorno intero</a>.</li></ul><p>Il softair ha un problema che il paintball non ha: se qualcuno non dichiara i colpi, non c'è vernice che lo provi.</p>"
   ],
   [
    "Quale scegliere",
    "<ul><li>Dieci amici che vogliono una mattinata divertente: paintball.</li><li>Ti piacciono repliche realistiche, smanettare o la tattica: softair.</li><li>Ti preoccupa il dolore: softair, con le maniche lunghe.</li><li>Non ti fidi dell'onestà della gente: paintball.</li></ul><p>La cosa migliore è noleggiare per un giorno ciascuno. Per il softair guarda <a href=\"@guias/primera-partida-airsoft/\">cosa portare alla prima partita</a>.</p>"
   ],
   [
    "Le repliche da softair non sono armi ad aria compressa",
    "<p>Carabine e pistole ad aria compressa sparano piombini o sfere di metallo, di solito da 4,5 mm (.177). Servono per il tiro al bersaglio e non vanno mai puntate su nessuno. Alcune pistole da 4,5 mm sono identiche a quelle da softair, quindi controlla che ci sia scritto 6 mm.</p>"
   ]
  ],
  "faq": [
   [
    "Fa più male il softair o il paintball?",
    "Il paintball. La pallina pesa circa dieci volte di più e porta più energia, quindi i lividi sono più grandi."
   ],
   [
    "Per iniziare è meglio softair o paintball?",
    "Paintball per un gruppo che gioca una volta. Softair se cerchi un passatempo, perché le munizioni costano molto meno."
   ],
   [
    "Posso usare una maschera da paintball per il softair?",
    "Molti campi le accettano, perché sono fatte per colpi più forti. Chiedi al tuo, e non usarne una con la lente graffiata o che ha preso una botta."
   ]
  ],
  "nota": "I prezzi sono quelli «a partire da» dei siti di prenotazione. Chiedi al campo cosa includono."
 },
 "cuanto-cuesta-jugar-airsoft": {
  "corto": "Una partita, la prima attrezzatura e il costo mensile",
  "titulo": "Quanto costa il softair? Partite, prima attrezzatura e spese",
  "h1": "Quanto costa il softair?",
  "desc": "Quanto costa una partita di softair con noleggio, una prima attrezzatura completa con prezzi reali e quanto spendi poi in pallini e gas.",
  "lead": "In Spagna una partita con replica a noleggio costa di solito da 25 a 40 €. La prima attrezzatura completa sta intorno ai 280 €, e poi paghi soprattutto l'ingresso al campo e qualche pallino.",
  "s": [
   [
    "Provare per un giorno",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Opzione</th><th scope=\"col\">Prezzo visto</th><th scope=\"col\">Cosa hai</th></tr></thead><tbody><tr><th scope=\"row\">Ingresso con attrezzatura propria</th><td>Da 10 €</td><td>La partita, senza attrezzatura</td></tr><tr><th scope=\"row\">Con replica a noleggio</th><td>Da 25 €</td><td>Ingresso e replica</td></tr><tr><th scope=\"row\">Pacchetto completo a Madrid</th><td>40 €</td><td>Replica, gilet, tuta, occhiali e 1.000 pallini</td></tr></tbody></table></div><p>Sono annunci di Yumping per la Spagna visti a dicembre 2026, i primi due vicino a Barcellona. Ogni campo fissa il suo prezzo. Prima di prenotare chiedi se protezioni e pallini sono inclusi.</p>"
   ],
   [
    "La tua prima attrezzatura",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Articolo</th><th scope=\"col\">Prezzo</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/g-g-cm16-raider/\">Replica: G&amp;G CM16 Raider</a></th><td>141,71 €</td></tr><tr><th scope=\"row\"><a href=\"@p/bolle-chronosoft-bssi-black-frame-vented-tactical-goggles/\">Occhiali: Bollé Chronosoft</a></th><td>58,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/invader-gear-steel-half-face-mask/\">Mezza maschera in rete</a></th><td>13,20 €</td></tr><tr><th scope=\"row\">Batteria LiPo da 7,4 V</th><td>14,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/nimrod-e4-lipo-balance-charger/\">Caricabatterie LiPo</a></th><td>29,90 €</td></tr><tr><th scope=\"row\">Due caricatori da 300 pallini</th><td>10,10 €</td></tr><tr><th scope=\"row\"><a href=\"@p/nimrod-0-25g-bio-bb-high-performance-4000rds/\">4.000 pallini biodegradabili, 0,25 g</a></th><td>12,35 €</td></tr><tr><th scope=\"row\"><b>Totale</b></th><td><b>281,06 €</b></td></tr></tbody></table></div><p>Prezzi di AirsoftZone, negozio con cui collaboriamo, al 20 dicembre 2026, senza spedizione. Controlla che la batteria entri nella tua replica e abbia lo stesso connettore.</p><p>Mettiti quello che hai già: scarponi, pantaloni lunghi e una felpa.</p>"
   ],
   [
    "Dove puoi risparmiare",
    "<ul><li><b>La replica.</b> Le M4 partono da 99,90 €. Guarda <a href=\"@guias/que-m4-airsoft-comprar/\">quale M4 comprare</a>.</li><li><b>L'usato,</b> se prima la vedi sparare. Ecco <a href=\"@guias/comprar-replica-airsoft-segunda-mano/\">cosa controllare</a>.</li><li><b>La mimetica.</b> Per iniziare non ti serve.</li></ul><p>Non risparmiare su occhiali e caricabatterie. Gli occhiali ti proteggono la vista, e un caricabatterie scadente può rovinare una LiPo o darle fuoco.</p>"
   ],
   [
    "Quanto spendi dopo",
    "<ul><li><b>L'ingresso al campo</b> ogni volta che giochi. È la spesa più grossa.</li><li><b>Pallini:</b> 1.000 in una mattina sono circa 3 €.</li><li><b>Gas:</b> una bombola da 500 ml costa 11,90 €, solo se usi una replica a gas.</li><li><b>Riparazioni:</b> un gommino hop-up o una molla costano pochi euro. Un gearbox nuovo è un altro discorso.</li><li><b>Benzina:</b> quasi tutti i campi sono fuori città.</li></ul>"
   ],
   [
    "Cosa ci si dimentica",
    "<ul><li>I documenti. In Spagna serve una tessera del comune per portare la replica, quindi chiedi quanto costa la tassa.</li><li>Una custodia per trasportare la replica.</li><li>Le migliorie. Gioca qualche mese con tutto di serie prima di <a href=\"@guias/primeras-mejoras-replica-electrica/\">cambiare pezzi</a>.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Quanto costa una partita di softair?",
    "Negli annunci spagnoli che abbiamo visto, da 10 euro con attrezzatura propria e da 25 a 40 con replica a noleggio."
   ],
   [
    "Quanto costa una replica da softair?",
    "Le M4 elettriche partono da 100 euro e le pistole a molla da meno di 40. Per iniziare bene calcola da 130 a 200."
   ],
   [
    "Il softair è un passatempo caro?",
    "È cara la partenza. Una volta che hai l'attrezzatura, paghi ingresso, viaggio e qualche pallino."
   ]
  ],
  "nota": "I prezzi cambiano. Abbiamo messo la data così sai a quando risalgono."
 },
 "mejor-pistola-airsoft": {
  "corto": "AAP-01, Hi-Capa, Glock o MK23: quale e per cosa",
  "titulo": "Migliore pistola softair qualità-prezzo: quale comprare",
  "h1": "La migliore pistola softair per qualità-prezzo",
  "desc": "Quale pistola softair comprare in base al budget: AAP-01, Hi-Capa, Glock, MK23 o elettrica. Pregi, difetti e prezzi di ogni sistema.",
  "lead": "Per la maggior parte dei giocatori è la Action Army AAP-01: costa circa 95 €, va bene appena tolta dalla scatola e ha ricambi per tutto. Se per te l'affidabilità conta più del prezzo, guarda le Tokyo Marui.",
  "s": [
   [
    "Sei pistole consigliate dai giocatori",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Pistola</th><th scope=\"col\">Sistema</th><th scope=\"col\">Il meglio</th><th scope=\"col\">Il peggio</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/action-army-aap-01-assassin/\">Action Army AAP-01</a></th><td>Gas blowback</td><td>Economica e con tantissimi ricambi</td><td>Il cane si consuma</td></tr><tr><th scope=\"row\"><a href=\"@p/tokyo-marui-hi-capa-5-1/\">Tokyo Marui Hi-Capa 5.1</a></th><td>Gas blowback</td><td>Fluida e la più facile da personalizzare</td><td>Il carrello in plastica soffre con il green gas</td></tr><tr><th scope=\"row\"><a href=\"@p/tokyo-marui-glock-17-gen-4/\">Tokyo Marui Glock 17 Gen 4</a></th><td>Gas blowback</td><td>Tra le più affidabili, anche con il freddo</td><td>Carrello in plastica</td></tr><tr><th scope=\"row\"><a href=\"@p/tokyo-marui-mk23-socom/\">Tokyo Marui MK23</a></th><td>Gas, carrello fisso</td><td>Molto silenziosa e precisa</td><td>Regolare l'hop-up è scomodo</td></tr><tr><th scope=\"row\"><a href=\"@p/kj-works-cz-p-09/\">KJ Works CZ P-09</a></th><td>Gas o CO2</td><td>La versione in metallo piace a chi ce l'ha</td><td>Alcuni caricatori perdono gas</td></tr><tr><th scope=\"row\"><a href=\"@p/cyma-cm127-aep/\">Cyma CM127</a></th><td>Elettrica (AEP)</td><td>Non serve gas e costa poco</td><td>Nessun rinculo</td></tr></tbody></table></div><p>La vuoi a forma di Glock? Abbiamo <a href=\"@guias/que-glock-airsoft-comprar/\">una guida apposta</a>. E se scegli la AAP-01, guarda <a href=\"@guias/mejoras-aap-01/\">cosa migliorare per primo</a>.</p>"
   ],
   [
    "Gas, CO2, elettrica o a molla: quanto costano",
    "<p>Il sistema cambia una pistola più della marca. Ecco le più economiche di ogni tipo nel negozio con cui collaboriamo:</p><ul><li><b>A molla, da 16 €.</b> Arretri il carrello a ogni colpo. Va bene per sparare a casa, in partita è poco.</li><li><b>Elettrica (AEP), da 42 €.</b> Va a batteria, quindi il freddo la disturba meno. Le Cyma costano tra 63 e 90 €.</li><li><b>CO2, da 52 €.</b> Spara più forte e regge meglio il freddo. Passala al cronografo prima di portarla al campo.</li><li><b>Gas blowback, da 62 €.</b> Il carrello si muove a ogni colpo. Le WE in metallo partono da 97 €.</li></ul><p class=\"s\">Prezzi di AirsoftZone al 20 dicembre 2026. Cambiano spesso: guarda quello di oggi in ogni scheda.</p>"
   ],
   [
    "Prima di pagare",
    "<ul><li><b>Il limite del tuo campo e della legge.</b> In Italia il massimo è 1 joule. Converti gli FPS in joule con <a href=\"@guias/calculadora-fps-julios-airsoft/\">il calcolatore</a>.</li><li><b>I caricatori.</b> Guarda quanto costa averne uno in più e se si trova. La AAP-01 usa quelli per Glock Tokyo Marui.</li><li><b>Il gas.</b> Le Marui sono pensate per gas leggero. Qui spieghiamo <a href=\"@guias/gas-airsoft-green-gas-co2-frio/\">quale gas usare e cosa succede con il freddo</a>.</li><li><b>Se ti serve davvero.</b> Non hai ancora una replica principale? <a href=\"@guias/que-replica-de-airsoft-comprar-para-empezar/\">Comincia da quella</a>.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Qual è la migliore pistola softair per qualità-prezzo?",
    "La Action Army AAP-01, a circa 95 euro. Metti in conto di cambiare il cane, prima o poi."
   ],
   [
    "Qual è la pistola softair più affidabile?",
    "I giocatori indicano sempre Tokyo Marui, soprattutto la Glock 17 e la Hi-Capa 5.1. Costano di più e hanno il carrello in plastica."
   ],
   [
    "Le pistole WE sono buone?",
    "I pareri sono divisi. Sono in metallo e costano poco, ma alcuni giocatori raccontano di guasti con il freddo e altri sono contenti."
   ],
   [
    "Meglio a gas o a CO2?",
    "La CO2 spara più forte e regge meglio il freddo. Il gas è più delicato con la pistola e di solito dà meno problemi con i limiti di potenza."
   ]
  ],
  "nota": "La selezione è nostra, basata su ciò che raccontano giocatori e acquirenti nelle fonti; di alcune discussioni abbiamo potuto leggere solo estratti. Non abbiamo provato tutte queste pistole. AirsoftZone è un negozio partner."
 },
 "mejores-marcas-airsoft": {
  "corto": "Tokyo Marui, VFC, G&G, Specna, Cyma…: quale per cosa",
  "titulo": "Migliori marche softair: quale scegliere",
  "h1": "Le migliori marche softair e in cosa è brava ognuna",
  "desc": "Quale marca softair scegliere: Tokyo Marui, VFC, GHK, G&G, Specna Arms, Cyma, Krytac, LCT o WE. Pregi e difetti di ognuna secondo i giocatori.",
  "lead": "Nessuna marca è la migliore in tutto. Tokyo Marui è il nome che torna più spesso quando si parla di affidabilità. Per una prima elettrica economica, Cyma o Specna Arms. Per il gas realistico, VFC o GHK.",
  "s": [
   [
    "Quale marca guardare in base a cosa cerchi",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Cerchi</th><th scope=\"col\">Guarda</th><th scope=\"col\">Perché</th></tr></thead><tbody><tr><th scope=\"row\">La tua prima elettrica</th><td>Specna Arms, Cyma, G&amp;G</td><td>Ben equipaggiate sotto i 200 €</td></tr><tr><th scope=\"row\">Un'elettrica che duri</th><td>Krytac, Tokyo Marui</td><td>Buona fama di serie, a un prezzo più alto</td></tr><tr><th scope=\"row\">Un AK</th><td>Cyma, LCT, E&amp;L</td><td>Cyma per il prezzo; LCT ed E&amp;L per legno e acciaio</td></tr><tr><th scope=\"row\">Un fucile a gas</th><td>Tokyo Marui (MWS), VFC, GHK</td><td>L'MWS per l'affidabilità; VFC e GHK per il realismo</td></tr><tr><th scope=\"row\">Una pistola</th><td>Tokyo Marui, Action Army</td><td>Le Marui si guastano di rado; la AAP-01 costa circa 95 €</td></tr><tr><th scope=\"row\">Un fucile da sniper</th><td>Silverback, Novritsch, Tokyo Marui</td><td>I primi due quasi pronti per giocare; il VSR-10 come base da migliorare</td></tr></tbody></table></div>"
   ],
   [
    "Pregi e difetti di ognuna",
    "<ul><li><b>Tokyo Marui.</b> Funziona appena tolta dalla scatola e i ricambi abbondano. In cambio, poca potenza e molta plastica.</li><li><b>VFC.</b> Esterni tra i più riusciti, con licenze ufficiali. Sugli interni i pareri sono molto diversi.</li><li><b>GHK.</b> Gas robusto e realistico. In una discussione recente un giocatore dice che il controllo qualità è peggiorato.</li><li><b>G&amp;G.</b> Molto diffusa per iniziare. C'è chi pensa che oggi costi troppo per quello che offre.</li><li><b>Specna Arms.</b> Tanta dotazione per il prezzo. La finitura varia da un esemplare all'altro.</li><li><b>Cyma.</b> I suoi AK in metallo hanno un'ottima fama. Sugli M4 ci sono più dubbi.</li><li><b>Krytac.</b> Buon gearbox e buone finiture. Per qualcuno è cara.</li><li><b>WE.</b> Catalogo a gas enorme e prezzi bassi. È anche la più criticata per l'usura.</li></ul>"
   ],
   [
    "Le marche con più recensioni su questo sito",
    "<p>Abbiamo contato le repliche di ogni marca nel catalogo e le loro recensioni video:</p><div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Marca</th><th scope=\"col\">Repliche</th><th scope=\"col\">Recensioni video</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@marca/tokyo-marui/\">Tokyo Marui</a></th><td>84</td><td>155</td></tr><tr><th scope=\"row\"><a href=\"@marca/vfc/\">VFC</a></th><td>50</td><td>176</td></tr><tr><th scope=\"row\"><a href=\"@marca/novritsch/\">Novritsch</a></th><td>27</td><td>59</td></tr><tr><th scope=\"row\"><a href=\"@marca/g-g/\">G&amp;G</a></th><td>334</td><td>56</td></tr><tr><th scope=\"row\"><a href=\"@marca/we/\">WE</a></th><td>95</td><td>56</td></tr><tr><th scope=\"row\"><a href=\"@marca/cyma/\">Cyma</a></th><td>167</td><td>45</td></tr><tr><th scope=\"row\"><a href=\"@marca/double-eagle/\">Double Eagle</a></th><td>20</td><td>45</td></tr><tr><th scope=\"row\"><a href=\"@marca/lancer-tactical/\">Lancer Tactical</a></th><td>19</td><td>35</td></tr><tr><th scope=\"row\"><a href=\"@marca/specna-arms/\">Specna Arms</a></th><td>39</td><td>34</td></tr><tr><th scope=\"row\"><a href=\"@marca/ghk/\">GHK</a></th><td>11</td><td>31</td></tr></tbody></table></div><p class=\"s\">Conteggio del 28 dicembre 2026. Più video non vuol dire marca migliore: hai solo più materiale da guardare prima di comprare.</p>"
   ],
   [
    "Quello che la marca non ti dice",
    "<ul><li><b>Il nome sulla scatola può essere una licenza.</b> Per esempio, ci sono Glock Umarex prodotte da VFC.</li><li><b>Dentro la stessa marca cambia molto.</b> Leggi i difetti del tuo modello in <a href=\"@merece-la-pena/\">Ne vale la pena?</a></li><li><b>I ricambi contano più del logo.</b> Guarda <a href=\"@compatibilidades/\">quali pezzi sono compatibili</a> prima di decidere.</li><li><b>Hai ancora dubbi?</b> Il <a href=\"@tu-replica/\">test di sette domande</a> ti propone tre modelli.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Qual è la migliore marca di softair?",
    "Per l'affidabilità, la risposta più frequente è Tokyo Marui. Per il resto dipende: Cyma e Specna Arms per il prezzo, VFC e GHK per il gas realistico."
   ],
   [
    "Quale marca softair ha il miglior rapporto qualità-prezzo?",
    "Tra le elettriche, con un budget ridotto, le più consigliate sono Cyma e Specna Arms."
   ],
   [
    "VFC è una buona marca?",
    "Sì per finiture e realismo. Sull'affidabilità degli interni i giocatori non sono d'accordo."
   ],
   [
    "Quale marca softair scegliere per iniziare?",
    "Specna Arms, Cyma o G&G. Tutte e tre hanno M4 elettrici sotto i 200 euro e ricambi facili da trovare."
   ]
  ],
  "nota": "Sono opinioni di giocatori e di un negozio, non prove nostre. Di alcune discussioni abbiamo potuto leggere solo estratti. Nessuna marca ha pagato per essere qui."
 }
};
