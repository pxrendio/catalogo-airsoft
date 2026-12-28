// Guías en polaco. Mismos campos que `en` en datos/guias.js y datos/guias-mas.js.
window.IDIOMAS.pl.guias = {
 "airsoft-legal-espana-tarjeta-de-armas": {
  "corto": "Co mówi hiszpańskie prawo, karta A czy B i od jakiego wieku",
  "titulo": "Czy ASG jest legalne w Hiszpanii? Karta i limity dżuli",
  "h1": "Czy ASG jest legalne w Hiszpanii? Karta na broń, wiek i dżule",
  "desc": "ASG jest w Hiszpanii legalne. Limit 3,5 dżula, kiedy potrzebna jest hiszpańska karta na broń, karta A czy B, minimalny wiek i gdzie ją dostać, ze źródłami.",
  "lead": "Tak, ASG jest w Hiszpanii legalne. Replika nie może przekraczać 3,5 dżula, a żeby nosić ją i używać poza domem, potrzebujesz karty na broń z urzędu gminy. Sprężynowe wpisuje się na kartę B, automatyczne na kartę A.",
  "s": [
   [
    "Ten poradnik dotyczy tylko Hiszpanii",
    "<p>Wszystko poniżej to prawo hiszpańskie i nie obowiązuje w innych krajach. Dla swojego kraju otwórz <a href=\"@normas/\">przepisy ASG według krajów</a>.</p>"
   ],
   [
    "Jakie limity ustala prawo",
    "<p>Hiszpańska Orden INT/2860/2012 określa, czym jest replika ASG. Musi spełniać wszystkie trzy warunki:</p><ul><li><b>Energia:</b> najwyżej 3,5 dżula u wylotu lufy.</li><li><b>Waga kulki:</b> najwyżej 0,45 grama.</li><li><b>Średnica kulki:</b> najwyżej 8 milimetrów.</li></ul><p>To limit prawny. Każde pole ustala własny, prawie zawsze niższy, i to on liczy się w dniu gry. FPS przeliczysz na dżule <a href=\"@guias/calculadora-fps-julios-airsoft/\">kalkulatorem</a>.</p>"
   ],
   [
    "Karta A czy karta B",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">Karta A</th><th scope=\"col\">Karta B</th></tr></thead><tbody><tr><th scope=\"row\">Kategoria</th><td>4.ª, 1</td><td>4.ª, 2</td></tr><tr><th scope=\"row\">Repliki</th><td>Automatyczne oraz gazowe samopowtarzalne i powtarzalne</td><td>Sprężynowe i gazowe jednostrzałowe</td></tr><tr><th scope=\"row\">Ile sztuk</th><td>Do 6</td><td>Bez limitu</td></tr><tr><th scope=\"row\">Ważność</th><td>5 lat</td><td>Bezterminowo</td></tr></tbody></table></div><p>Urząd gminy może zmniejszyć liczbę replik i skrócić ważność. Sprawdź kategorię w dokumentach swojej repliki, bo to ona się liczy.</p>"
   ],
   [
    "Gdzie złożyć wniosek i jakie dokumenty są potrzebne",
    "<p>Wniosek składasz w urzędzie gminy, w której mieszkasz, a kartę wydaje burmistrz. Dokumenty różnią się w zależności od miejsca, więc najpierw sprawdź stronę swojego urzędu. Dwa przykłady:</p><ul><li><b>Saragossa</b> wydaje najwyżej trzy karty na osobę.</li><li><b>Almería</b>, według poradnika urzędowego Papelea, wymaga dokumentu tożsamości, zaświadczenia o niekaralności, zaświadczenia lekarskiego i psychologicznego, faktury za replikę oraz dokumentu od rusznikarza z marką, modelem, numerem i kategorią.</li></ul><p>Zawsze zachowuj fakturę i dokumenty dołączone do repliki.</p>"
   ],
   [
    "Jeśli grasz w innej gminie",
    "<p>Hiszpańskie rozporządzenie o broni mówi, że karta jest ważna tylko w gminie, która ją wydała, a Saragossa potwierdza to na swojej stronie. Jeśli grasz gdzie indziej, zapytaj pole lub tamtejszy urząd, czego potrzebujesz. Przewoź replikę rozładowaną, w pokrowcu i z kartą.</p>"
   ]
  ],
  "faq": [
   [
    "Czy w Hiszpanii potrzebuję karty, żeby trzymać replikę w domu?",
    "Rozporządzenie wymaga karty do noszenia i używania repliki poza domem. Urząd w Saragossie wyjaśnia, że sam zakup jej nie wymaga, ale przewożenie i używanie w dozwolonej aktywności już tak."
   ],
   [
    "Od jakiego wieku można mieć hiszpańską kartę na ASG?",
    "Do karty A trzeba mieć co najmniej 14 lat. Od niepełnoletnich urząd może wymagać zgody rodziców lub opiekunów."
   ],
   [
    "Ile dżuli może mieć replika ASG w Hiszpanii?",
    "Najwyżej 3,5 dżula u wylotu lufy, z kulkami do 0,45 grama. Pola zwykle ustalają niższe limity."
   ]
  ],
  "nota": "To streszczenie dla orientacji, nie porada prawna. W razie wątpliwości rozstrzygają BOE (hiszpański dziennik urzędowy) i twój urząd gminy."
 },
 "calculadora-fps-julios-airsoft": {
  "corto": "Przelicz FPS na dżule przy dowolnej wadze kulki",
  "titulo": "Kalkulator FPS na dżule do ASG (z tabelą)",
  "h1": "Kalkulator FPS na dżule do ASG",
  "desc": "Przelicz FPS swojej repliki na dżule według wagi kulki i zobacz, ile to FPS przy innych kulkach. Z tabelą i limitem prawnym w Hiszpanii.",
  "lead": "Wpisz FPS z chrono i wagę kulki, którą mierzono. Dla orientacji: 350 FPS z kulką 0,20 g to 1,14 dżula.",
  "s": [
   [
    "Policz swoje dżule",
    "<form class=\"calc-fps\" id=\"calc-fps\"><label>FPS <input name=\"fps\" type=\"number\" inputmode=\"decimal\" min=\"50\" max=\"900\" value=\"350\"></label><label>Waga kulki <select name=\"g\"><option value=\"0.12\">0,12 g</option><option value=\"0.2\" selected>0,20 g</option><option value=\"0.23\">0,23 g</option><option value=\"0.25\">0,25 g</option><option value=\"0.28\">0,28 g</option><option value=\"0.3\">0,30 g</option><option value=\"0.32\">0,32 g</option><option value=\"0.36\">0,36 g</option><option value=\"0.4\">0,40 g</option><option value=\"0.43\">0,43 g</option><option value=\"0.45\">0,45 g</option></select></label><output aria-live=\"polite\"><b>1,14 J</b></output></form>"
   ],
   [
    "Tabela FPS na dżule",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">FPS</th><th scope=\"col\">0,20 g</th><th scope=\"col\">0,25 g</th><th scope=\"col\">0,28 g</th><th scope=\"col\">0,30 g</th><th scope=\"col\">0,36 g</th><th scope=\"col\">0,43 g</th></tr></thead><tbody><tr><th scope=\"row\">250</th><td>0,58 J</td><td>0,73 J</td><td>0,81 J</td><td>0,87 J</td><td>1,05 J</td><td>1,25 J</td></tr><tr><th scope=\"row\">280</th><td>0,73 J</td><td>0,91 J</td><td>1,02 J</td><td>1,09 J</td><td>1,31 J</td><td>1,57 J</td></tr><tr><th scope=\"row\">300</th><td>0,84 J</td><td>1,05 J</td><td>1,17 J</td><td>1,25 J</td><td>1,51 J</td><td>1,80 J</td></tr><tr><th scope=\"row\">330</th><td>1,01 J</td><td>1,26 J</td><td>1,42 J</td><td>1,52 J</td><td>1,82 J</td><td>2,18 J</td></tr><tr><th scope=\"row\">350</th><td>1,14 J</td><td>1,42 J</td><td>1,59 J</td><td>1,71 J</td><td>2,05 J</td><td>2,45 J</td></tr><tr><th scope=\"row\">370</th><td>1,27 J</td><td>1,59 J</td><td>1,78 J</td><td>1,91 J</td><td>2,29 J</td><td>2,73 J</td></tr><tr><th scope=\"row\">400</th><td>1,49 J</td><td>1,86 J</td><td>2,08 J</td><td>2,23 J</td><td>2,68 J</td><td>3,20 J</td></tr><tr><th scope=\"row\">450</th><td>1,88 J</td><td>2,35 J</td><td>2,63 J</td><td>2,82 J</td><td>3,39 J</td><td>4,04 J</td></tr><tr><th scope=\"row\">500</th><td>2,32 J</td><td>2,90 J</td><td>3,25 J</td><td>3,48 J</td><td>4,18 J</td><td>4,99 J</td></tr><tr><th scope=\"row\">550</th><td>2,81 J</td><td>3,51 J</td><td>3,93 J</td><td>4,22 J</td><td>5,06 J</td><td>6,04 J</td></tr></tbody></table></div><p>Znajdź wiersz z FPS z chrono i kolumnę z kulką, której użyto do pomiaru.</p>"
   ],
   [
    "Ile FPS to ta sama energia z inną kulką",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Dżule</th><th scope=\"col\">0,20 g</th><th scope=\"col\">0,25 g</th><th scope=\"col\">0,28 g</th><th scope=\"col\">0,30 g</th><th scope=\"col\">0,36 g</th><th scope=\"col\">0,43 g</th></tr></thead><tbody><tr><th scope=\"row\">1,00 J</th><td>328</td><td>293</td><td>277</td><td>268</td><td>245</td><td>224</td></tr><tr><th scope=\"row\">1,14 J</th><td>350</td><td>313</td><td>296</td><td>286</td><td>261</td><td>239</td></tr><tr><th scope=\"row\">1,50 J</th><td>402</td><td>359</td><td>340</td><td>328</td><td>299</td><td>274</td></tr><tr><th scope=\"row\">2,00 J</th><td>464</td><td>415</td><td>392</td><td>379</td><td>346</td><td>316</td></tr><tr><th scope=\"row\">2,50 J</th><td>519</td><td>464</td><td>438</td><td>424</td><td>387</td><td>354</td></tr><tr><th scope=\"row\">3,50 J</th><td>614</td><td>549</td><td>519</td><td>501</td><td>457</td><td>419</td></tr></tbody></table></div><p>Wiersz 3,5 J to prawne maksimum w Hiszpanii. Inne kraje mają inne wartości: swój znajdziesz w <a href=\"@normas/\">przepisach ASG według krajów</a>. Pola zwykle pozwalają na mniej.</p>"
   ],
   [
    "Jak to się liczy",
    "<p>Dżule = ½ × waga kulki w kilogramach × prędkość w metrach na sekundę do kwadratu. Żeby zamienić FPS na metry na sekundę, pomnóż przez 0,3048.</p><p>Z cięższymi kulkami niektóre repliki dają więcej dżuli niż z 0,20 g, bo lepiej wykorzystują powietrze. Nazywa się to „joule creep”. Zawsze mierz kulką, którą będziesz grać.</p>"
   ]
  ],
  "faq": [
   [
    "Ile dżuli to 350 FPS?",
    "Z kulką 0,20 g 350 FPS to 1,14 dżula. Z kulką 0,25 g te same 350 FPS to 1,42 dżula."
   ],
   [
    "Ile FPS to 1 dżul?",
    "Z kulką 0,20 g 1 dżul to około 328 FPS. Z 0,25 g to 293, a z 0,28 g 277."
   ],
   [
    "Jaki jest prawny limit dżuli w ASG?",
    "Zależy od kraju. W Hiszpanii to 3,5 dżula, około 614 FPS z kulką 0,20 g. Limit na twoim polu będzie prawie na pewno niższy."
   ]
  ]
 },
 "que-peso-de-bolas-airsoft-usar": {
  "corto": "0,20, 0,25, 0,28 lub cięższe, zależnie od mocy",
  "titulo": "Jaką wagę kulek ASG wybrać: 0,20, 0,25 czy 0,28",
  "h1": "Jakiej wagi kulek ASG używać?",
  "desc": "Tabela do wyboru kulek ASG 0,20, 0,25, 0,28 g lub cięższych według FPS i dżuli twojej repliki oraz co się zmienia przy cięższych.",
  "lead": "Do większości replik elektrycznych i pistoletów zacznij od 0,25 g. Jeśli twoja replika ma ponad 1 dżul albo grasz na zewnątrz, spróbuj 0,28 g. Snajperzy używają 0,40 g i więcej.",
  "s": [
   [
    "Tabela wagi kulek według mocy",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Kulka</th><th scope=\"col\">FPS (z 0,20 g)</th><th scope=\"col\">Dżule</th></tr></thead><tbody><tr><th scope=\"row\">0,25 g</th><td>230–330</td><td>0,5–1,0</td></tr><tr><th scope=\"row\">0,28 g</th><td>330–400</td><td>1,0–1,5</td></tr><tr><th scope=\"row\">0,30 g</th><td>360–400</td><td>1,2–1,5</td></tr><tr><th scope=\"row\">0,36 g</th><td>400–470</td><td>1,5–2,0</td></tr><tr><th scope=\"row\">0,40 g</th><td>430–520</td><td>1,7–2,5</td></tr><tr><th scope=\"row\">0,43 g</th><td>450–520</td><td>1,9–2,5</td></tr><tr><th scope=\"row\">0,46 g*</th><td>490–700</td><td>2,2–4,5</td></tr></tbody></table></div><p>To orientacyjne zakresy podawane przez Novritsch. *W Hiszpanii kulka nie może ważyć więcej niż 0,45 g, a replika przekraczać 3,5 dżula, więc ostatni wiersz nie jest tam dozwolony. Sprawdź limit w <a href=\"@normas/\">swoim kraju</a>.</p>"
   ],
   [
    "Co zmienia cięższa kulka",
    "<ul><li><b>Cięższa:</b> leci stabilniej, wiatr mniej ją znosi i na dystansie daje lepsze skupienie. Dłużej leci do celu.</li><li><b>Lżejsza:</b> wylatuje szybciej, sprawdza się z bliska i jest tańsza. Na dystansie wcześniej schodzi z toru.</li></ul><p>Gdy zmieniasz wagę, musisz <a href=\"@guias/como-regular-el-hop-up/\">ustawić hop-up</a> od nowa. Jeśli replika nie podnosi kulki, weź lżejszą.</p>"
   ],
   [
    "Zanim kupisz",
    "<ul><li>Sprawdź, jakie kulki dopuszcza twoje pole: wiele ogranicza wagę albo wymaga biodegradowalnych.</li><li>Kup małą torebkę dwóch wag i wypróbuj je w swojej replice.</li><li>Nie używaj kulek zebranych z ziemi: mogą zaciąć lub uszkodzić replikę.</li></ul><p>Tu są <a href=\"@c/bolas-gas-y-consumibles/\">kulki i materiały eksploatacyjne z katalogu</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Kulki 0,20 czy 0,25 g?",
    "0,25 g prawie do wszystkiego: lepiej znoszą wiatr i dają lepsze skupienie. 0,20 g zostaw do wnętrz, słabych replik i na chrono."
   ],
   [
    "Jakich kulek używać w pistolecie gazowym?",
    "0,25 g pasuje do większości. Jeśli bez trudu podnosi kulkę, spróbuj 0,28 g."
   ],
   [
    "Jakich kulek używa snajper ASG?",
    "Zwykle 0,40 lub 0,43 g. W Hiszpanii prawne maksimum to 0,45 g."
   ]
  ]
 },
 "bateria-airsoft-7-4-o-11-1-mosfet": {
  "corto": "Która pasuje do twojej repliki i po co jest mosfet",
  "titulo": "Bateria do ASG: 7,4 czy 11,1 V? Kiedy założyć mosfet",
  "h1": "Bateria do ASG: 7,4 czy 11,1 V? Czy potrzebuję mosfetu?",
  "desc": "Jaką baterię włożyć do elektrycznej repliki: LiPo 7,4 V, LiPo 11,1 V czy NiMH. Co zużywa części, co robi mosfet i jak bezpiecznie ładować.",
  "lead": "Jeśli twoja replika jest fabryczna, weź LiPo 7,4 V. Bateria 11,1 V daje większą szybkostrzelność i szybszy spust, ale szybciej zużywa części. Używaj jej tylko wtedy, gdy producent na to pozwala i masz mosfet.",
  "s": [
   [
    "Szybkie porównanie",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">NiMH 9.6 V</th><th scope=\"col\">LiPo 7.4 V</th><th scope=\"col\">LiPo 11.1 V</th></tr></thead><tbody><tr><th scope=\"row\">Reakcja</th><td>Normalna</td><td>Dobra</td><td>Bardzo szybka</td></tr><tr><th scope=\"row\">Zużycie</th><td>Małe</td><td>Małe</td><td>Duże</td></tr><tr><th scope=\"row\">Mosfet</th><td>Niepotrzebny</td><td>Zalecany</td><td>Tak</td></tr><tr><th scope=\"row\">Obsługa</th><td>Prosta</td><td>Ładowarka LiPo</td><td>Ładowarka LiPo</td></tr><tr><th scope=\"row\">Dla kogo</th><td>Dla tych, którzy chcą prostoty</td><td>Prawie wszyscy</td><td>Do przygotowanych replik</td></tr></tbody></table></div>"
   ],
   [
    "Co robi mosfet",
    "<p>Bez mosfetu cały prąd silnika płynie przez styki spustu. Przy wysokim napięciu iskrzą i się wypalają, aż pewnego dnia replika przestaje strzelać. Z mosfetem przez spust idzie tylko mały sygnał, a prąd płynie prosto do silnika.</p><p><b>Nie</b> wzmacnia gearboxa. Nawet z mosfetem bateria 11,1 V mocno obciąża zębatkę silnika, zębatki i tłok.</p>"
   ],
   [
    "Co sprawdzić przed zakupem",
    "<ol><li><b>Czy się zmieści.</b> Zmierz miejsce: to najczęstszy błąd.</li><li><b>Wtyczkę.</b> Tamiya lub Deans (T). Musi być taka sama jak w twojej replice.</li><li><b>Napięcie</b> dopuszczone przez producenta. „LiPo ready” nie znaczy, że wytrzyma 11,1 V.</li><li><b>mAh</b> mówią, jak długo wystarczy. O mocy nie mówią nic.</li></ol><p>Zobacz <a href=\"@c/baterias-y-cargadores-de-bateria/\">baterie z katalogu</a> i <a href=\"@c/piezas-internas/\">części wewnętrzne</a>.</p>"
   ],
   [
    "Bezpieczne ładowanie",
    "<ul><li>Zawsze używaj ładowarki LiPo z balanserem i podłączaj małą wtyczkę.</li><li>Nie zostawiaj jej podczas ładowania bez nadzoru.</li><li>Jeśli jest spuchnięta lub wgnieciona, nie używaj jej.</li><li>Po grze odłącz ją od repliki.</li><li>Jeśli nie grasz przez kilka tygodni, przechowuj ją naładowaną do połowy, w trybie „storage” ładowarki.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Czy mogę włożyć 11,1 V do fabrycznej repliki?",
    "Tylko jeśli producent mówi, że ją wytrzyma. W innym razie weź 7,4 V: działa dobrze i dużo mniej zużywa części."
   ],
   [
    "Co to jest mosfet w ASG?",
    "Płytka, która zdejmuje duży prąd ze styków spustu i kieruje go prosto do silnika. Chroni je i poprawia reakcję."
   ],
   [
    "Co jest lepsze, LiPo czy NiMH?",
    "LiPo 7,4 V lepiej reaguje i zajmuje mniej miejsca. NiMH wybacza więcej zaniedbań. Na początek nadają się obie."
   ]
  ]
 },
 "como-regular-el-hop-up": {
  "corto": "Co to jest i jak ustawić go w pięć minut",
  "titulo": "Hop-up w ASG: co to jest i jak go ustawić krok po kroku",
  "h1": "Hop-up: co to jest i jak go ustawić",
  "desc": "Hop-up nadaje kulce rotację, żeby leciała dalej. Jak go ustawić krok po kroku, co robić, gdy kulka się wznosi lub spada, i co wymienić, gdy nie podnosi.",
  "lead": "Hop-up to gumka, która ociera się o kulkę i nadaje jej wsteczną rotację, żeby leciała prościej i dalej. Jest dobrze ustawiony, gdy kulka leci płasko i wznosi się lekko dopiero na końcu, tuż przed opadnięciem.",
  "s": [
   [
    "Jak go ustawić, krok po kroku",
    "<ol><li>Załóż gogle i znajdź bezpieczne miejsce z co najmniej 30 lub 40 metrami wolnej przestrzeni.</li><li>Załaduj kulkę, którą będziesz grać. Gdy zmienisz wagę, trzeba to powtórzyć.</li><li>Skręć hop-up do zera. Kulka szybko opadnie.</li><li>Zwiększaj po trochu i po każdym kliknięciu strzel kilka razy na semi.</li><li>Gdy kulka zacznie za bardzo się wznosić, cofnij o jedno kliknięcie.</li><li>Zatrzymaj się, gdy leci płasko i wznosi się lekko dopiero na końcu.</li></ol>"
   ],
   [
    "Co mówią twoje strzały",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Co widzisz</th><th scope=\"col\">Co jest nie tak</th><th scope=\"col\">Co zrobić</th></tr></thead><tbody><tr><th scope=\"row\">Kulka od razu spada</th><td>Za mało hop-upa</td><td>Dodaj jedno kliknięcie</td></tr><tr><th scope=\"row\">Kulka ucieka w niebo</th><td>Za dużo hop-upa</td><td>Odejmij jedno kliknięcie</td></tr><tr><th scope=\"row\">Jedne się wznoszą, inne spadają</th><td>Brudna lub zużyta gumka albo złe kulki</td><td>Wyczyść lufę i spróbuj innych kulek</td></tr><tr><th scope=\"row\">Nawet na maksimum nie podnosi</th><td>Za ciężka kulka</td><td>Weź lżejszą albo wymień gumkę</td></tr><tr><th scope=\"row\">Zawsze ucieka w jedną stronę</th><td>Gumka skręcona lub źle założona</td><td>Rozbierz i załóż ją od nowa</td></tr></tbody></table></div>"
   ],
   [
    "Gdzie jest pokrętło",
    "<p>W większości elektrycznych M4 za oknem wyrzutowym: pociągnij rączkę przeładowania i je zobaczysz. W wielu pistoletach trzeba odciągnąć lub zdjąć zamek. W innych, jak <a href=\"@p/novritsch-ssp28/\">SSP28</a>, ustawia się je od góry kluczem. Jeśli go nie znajdziesz, zajrzyj do instrukcji.</p>"
   ],
   [
    "Gdy skończy się zakres",
    "<p>Najpierw wymienia się gumkę i nub, bo są tanie. Przed zamówieniem sprawdź, czy pasują do twojej repliki: tu są <a href=\"@c/hop-up-y-canones-internos/\">gumki i lufy z katalogu</a>. Nie wiesz, jaka kulka? Zobacz, <a href=\"@guias/que-peso-de-bolas-airsoft-usar/\">jakiej wagi używać</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Co to jest hop-up w ASG?",
    "Gumka w replice, która ociera się o kulkę od góry i nadaje jej wsteczną rotację. Dzięki tej rotacji kulka dłużej utrzymuje się w powietrzu."
   ],
   [
    "Jak często ustawiać hop-up?",
    "Za każdym razem, gdy zmieniasz wagę kulki. Warto też sprawdzić go na początku gry, bo zimno i ciepło go przestawiają."
   ],
   [
    "Czy hop-up zwiększa moc?",
    "Nie. Zwiększa użyteczny zasięg, bo kulka później opada, ale nie wylatuje z większą siłą."
   ]
  ]
 },
 "que-replica-de-airsoft-comprar-para-empezar": {
  "corto": "Elektryczna, gazowa, sprężynowa czy HPA i co kupić najpierw",
  "titulo": "Jaką replikę ASG kupić na początek: AEG, gaz czy HPA",
  "h1": "Jaką replikę ASG kupić na początek?",
  "desc": "Czym różnią się repliki elektryczne (AEG), gazowe (GBB), sprężynowe i HPA, która jest najlepsza na start i czego jeszcze potrzebujesz na pierwszą grę.",
  "lead": "Na początek polecamy elektryczną (AEG): działa na baterię, nie zależy od gazu ani pogody i jest tania w użyciu. Zanim coś kupisz, wypożycz sprzęt na polu i spróbuj jednej gry.",
  "s": [
   [
    "AEG, GBB, sprężyna czy HPA",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Rodzaj</th><th scope=\"col\">Jak działa</th><th scope=\"col\">Zalety</th><th scope=\"col\">Wady</th></tr></thead><tbody><tr><th scope=\"row\">AEG</th><td>Bateria i silnik</td><td>Łatwa, tania w użyciu, dużo kulek</td><td>Mały odrzut</td></tr><tr><th scope=\"row\">GBB</th><td>Gaz, z odrzutem</td><td>Najbardziej realistyczna</td><td>Nie lubi zimna, drogie magazynki</td></tr><tr><th scope=\"row\">Sprężyna</th><td>Napinana ręcznie</td><td>Prosta i niezawodna</td><td>Jeden strzał naraz</td></tr><tr><th scope=\"row\">HPA</th><td>Powietrze z butli</td><td>Bardzo równa</td><td>Droga i z przewodem</td></tr></tbody></table></div><p>Możesz je przejrzeć według rodzaju: <a href=\"@c/fusiles-de-asalto/aeg/\">karabinki elektryczne</a>, <a href=\"@c/fusiles-de-asalto/gbb/\">karabinki gazowe</a>, <a href=\"@c/pistolas/\">pistolety</a> i <a href=\"@c/dmr-y-francotirador/\">snajperki</a>.</p>"
   ],
   [
    "Na co wydać najpierw",
    "<ol><li><b>Ochrona.</b> Gogle lub maska do ASG, które wytrzymują uderzenia. Tu nie oszczędzaj. Zobacz <a href=\"@c/gafas-y-mascaras/\">gogle i maski</a>.</li><li><b>Buty,</b> które trzymają kostkę.</li><li><b>Replika.</b></li><li><b>Dwa lub trzy dodatkowe magazynki,</b> zanim droższa replika.</li><li><b>Bateria i dobra ładowarka.</b> Wyjaśniamy to w poradniku <a href=\"@guias/bateria-airsoft-7-4-o-11-1-mosfet/\">jaką baterię wybrać</a>.</li></ol>"
   ],
   [
    "Jak wybrać model",
    "<ul><li><b>Gdzie grasz?</b> W budynkach coś krótkiego. W lesie zwykły karabinek.</li><li><b>Czy są części?</b> Te do M4 i AK są wszędzie. Zobacz <a href=\"@compatibles/m4-aeg/\">części pasujące do M4</a>.</li><li><b>Co się psuje?</b> Zanim zapłacisz, przeczytaj o problemach w dziale <a href=\"@merece-la-pena/\">Czy warto?</a></li></ul><p>Nie zaczynaj jako snajper: ta rola najbardziej zniechęca. Chcesz, żebyśmy podpowiedzieli trzy modele? Zrób <a href=\"@tu-replica/\">test z siedmioma pytaniami</a>.</p>"
   ],
   [
    "Dokumenty",
    "<p>Każdy kraj ma własne zasady dotyczące wieku, mocy i pozwoleń: sprawdź swój w <a href=\"@normas/\">przepisach ASG według krajów</a>. W Hiszpanii do noszenia i używania repliki poza domem potrzebna jest karta z urzędu gminy, a wszystko o niej jest w poradniku <a href=\"@guias/airsoft-legal-espana-tarjeta-de-armas/\">prawo ASG w Hiszpanii</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Co jest lepsze na początek, AEG czy GBB?",
    "AEG. Jest łatwiejsza w obsłudze, magazynki kosztują mniej i zimą działa tak samo. GBB daje więcej frajdy ze strzelania, ale wymaga więcej pieniędzy i troski."
   ],
   [
    "Czego potrzebuję na pierwszą grę?",
    "Gogli lub maski do ASG, długiego ubrania i wysokich butów. Replikę wypożyczysz na wielu polach."
   ],
   [
    "Najpierw kupić pistolet czy karabinek?",
    "Karabinek. Zagrasz nim całą grę, a pistolet to dodatek."
   ]
  ],
  "nota": "Zalecenia w tym poradniku to nasza opinia."
 },
 "gafas-airsoft-antivaho": {
  "corto": "Jakiego oznaczenia szukać i jak zapobiec parowaniu",
  "titulo": "Gogle ASG, które nie parują: jakie wybrać i jaka norma",
  "h1": "Gogle ASG, które nie parują: jak wybrać",
  "desc": "Które gogle ASG parują najmniej: podwójna szyba, wentylator czy siatka. Co znaczą EN 166 F, B i A oraz co zrobić, gdy nosisz okulary korekcyjne.",
  "lead": "Szukaj szczelnych gogli z podwójną (termiczną) szybą i oznaczeniem EN 166 B. Jeśli mimo to parują, najlepiej działa wentylator. Żadne nie są niezawodne: liczy się też to, jak się pocisz i jaką maskę nosisz pod spodem.",
  "s": [
   [
    "Najpierw ochrona: co znaczy EN 166",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Oznaczenie</th><th scope=\"col\">Prędkość w teście</th><th scope=\"col\">Energia</th><th scope=\"col\">Do ASG</th></tr></thead><tbody><tr><th scope=\"row\">F</th><td>45 m/s</td><td>0,87 J</td><td>Na styk: mniej, niż daje wiele replik</td></tr><tr><th scope=\"row\">B</th><td>120 m/s</td><td>6,2 J</td><td>To polecamy</td></tr><tr><th scope=\"row\">A</th><td>190 m/s</td><td>15,5 J</td><td>Aż nadto</td></tr></tbody></table></div><p>Test wykonuje się stalową kulką 6 mm o wadze 0,86 grama. Litera jest wygrawerowana na szybie lub oprawie. Jeśli jest samo „EN 166”, bez litery, nie wiesz, jakie uderzenie wytrzyma.</p><p>Inne dobre znaki to <b>Z87+</b> (z plusem, bo test bez niego jest słabszy), <b>MIL-PRF-32432</b> i <b>ASTM F2879</b>, stworzona dla ASG. Porównaj z dżulami na swoim polu w <a href=\"@guias/calculadora-fps-julios-airsoft/\">kalkulatorze</a>.</p>"
   ],
   [
    "Który rodzaj paruje najmniej",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Rodzaj</th><th scope=\"col\">Parowanie</th><th scope=\"col\">Wada</th></tr></thead><tbody><tr><th scope=\"row\">Pojedyncza szyba z powłoką przeciw parowaniu</th><td>Wytrzymuje jakiś czas</td><td>Powłoka się ściera i rysuje, gdy trzesz ją na mokro</td></tr><tr><th scope=\"row\">Podwójna szyba (termiczna)</th><td>Wyraźnie lepiej</td><td>Potrzebuje wentylacji; wodę spomiędzy szyb trudno usunąć</td></tr><tr><th scope=\"row\">Z wentylatorem</th><td>Najskuteczniejsze według kilku graczy</td><td>Droższe i potrzebują baterii</td></tr><tr><th scope=\"row\">Siatka</th><td>Nie paruje</td><td>Gorzej widać i mogą wpaść odłamki kulek</td></tr><tr><th scope=\"row\">Pełna maska paintballowa</th><td>Bardzo mała</td><td>Duża i trudno w niej złożyć się do strzału</td></tr></tbody></table></div><p>Gracze nie są zgodni co do siatki: jedni noszą ją od lat bez kłopotów, inni nigdy by jej nie założyli, bo zwykle nie ma żadnej normy, a kulka może rozbić się o metal. My polecamy szybę.</p>"
   ],
   [
    "Dlaczego parują i co zrobić",
    "<p>Ciepłe, wilgotne powietrze z twarzy trafia na chłodniejszą szybę i się skrapla. Po kolei, od darmowych do drogich:</p><ol><li><b>Sprawdź dolną maskę.</b> Wiele kieruje oddech w górę, prosto w gogle. Spróbuj innej albo materiałowego komina.</li><li><b>Ubierz się lżej.</b> Mniej potu, mniej pary.</li><li><b>Ruszaj się.</b> Podczas chodzenia wpada powietrze i szyba się oczyszcza.</li><li><b>Chusteczki przeciw parowaniu.</b> Pomagają, choć przy dużym poceniu szyba w końcu robi się mętna.</li><li><b>Podwójna szyba.</b></li><li><b>Wentylator,</b> wbudowany lub dołożony.</li></ol><p>Nigdy nie zdejmuj gogli na polu, żeby je przetrzeć. Idź do strefy bezpiecznej.</p>"
   ],
   [
    "Jeśli nosisz okulary",
    "<ul><li><b>Wkładka korekcyjna:</b> mała oprawka montowana w środku. Musi być do twojego modelu, jak ta do <a href=\"@p/swisseye-f-tac-goggle-smoke-orange-clear/\">SwissEye F-Tac</a>.</li><li><b>Gogle na okulary (OTG):</b> sprawdź, czy nie uciskają zauszników i nie dotykają twoich szkieł.</li><li><b>Soczewki kontaktowe:</b> najwygodniejsze, jeśli już je nosisz.</li></ul><p>Zwykłe okulary nie chronią: zawsze potrzebujesz czegoś na wierzchu.</p>"
   ],
   [
    "Jak o nie dbać",
    "<ul><li>Jeśli są mokre, osusz je mikrofibrą, dotykając, bez pocierania.</li><li>Bez alkoholu i rozpuszczalników: niszczą powłokę przeciw parowaniu.</li><li>Nie chowaj wilgotnych do zamkniętego etui.</li><li>Wymień je, jeśli szyba ma pęknięcie lub wyraźny ślad uderzenia.</li></ul><p>Zobacz wszystkie <a href=\"@c/gafas-y-mascaras/\">gogle i maski z katalogu</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Które gogle ASG nie parują?",
    "Żadne nie są w 100% odporne. Najmniej parują te z wentylatorem, potem te z podwójną szybą i dobrą wentylacją. Siatka nie paruje, ale słabiej chroni przed odłamkami kulek."
   ],
   [
    "Czy gogle EN 166 F wystarczą do ASG?",
    "F testuje się energią 0,87 dżula, mniejszą, niż daje wiele replik. Lepiej wybrać EN 166 B, testowaną energią około 6,2 dżula."
   ],
   [
    "Czy mogę użyć okularów przeciwsłonecznych lub ochronnych?",
    "Przeciwsłonecznych nie. Ochronnych tylko wtedy, gdy oznaczenie odporności na uderzenie wystarcza i dobrze przylegają po bokach. Przez szpary mogą wpaść rykoszety."
   ],
   [
    "Czy można grać w ASG w okularach korekcyjnych?",
    "Tak, ale zawsze z ochroną na wierzchu albo z wkładką korekcyjną w goglach ASG."
   ]
  ],
  "nota": "Polecanie szyby z EN 166 B to nasza opinia. Żadnych z tych gogli nie badaliśmy w laboratorium. Sprawdź też, jakiej ochrony wymaga twoje pole."
 },
 "mejores-replicas-airsoft-calidad-precio": {
  "corto": "Specna, Cyma czy G&G: co kupić poniżej 200 €",
  "titulo": "Najlepsze repliki ASG w dobrej cenie (poniżej 200 €)",
  "h1": "Najlepsze repliki ASG pod względem jakości do ceny",
  "desc": "Jaką replikę ASG kupić poniżej 200 €: Specna Arms, Cyma czy G&G. Zalety i wady każdej według graczy, z cenami.",
  "lead": "Poniżej 200 € gracze zwykle polecają trzy opcje: M4 od Specna Arms, M4 od G&G albo metalowe AK od Cymy. Z pistoletów AAP-01. Najpierw wybierz kształt, który ci się podoba, bo różnice między nimi są małe.",
  "s": [
   [
    "Szybkie porównanie",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Replika</th><th scope=\"col\">Cena</th><th scope=\"col\">Największa zaleta</th><th scope=\"col\">Największa wada</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/cyma-cm513-m4/\">Cyma CM513 (M4)</a></th><td>99,90 €</td><td>Najtańszy sposób na start</td><td>M4 Cymy są mniej lubiane niż jej AK</td></tr><tr><th scope=\"row\"><a href=\"@p/g-g-cm16-raider/\">G&amp;G CM16 Raider</a></th><td>141,71 €</td><td>Bardziej równe wykonanie</td><td>Starszy hop-up, który może sam się przestawiać</td></tr><tr><th scope=\"row\"><a href=\"@p/specna-arms-sa-e01-edge/\">Specna Arms SA-E01 Edge</a></th><td>142,75 €</td><td>Dużo wyposażenia w tej cenie</td><td>Skargi na kontrolę jakości w 2021</td></tr><tr><th scope=\"row\"><a href=\"@p/cyma-cm047c-ak74-black-full-metal/\">Cyma CM047C (AK74)</a></th><td>163,90 €</td><td>Metalowa, z dobrą opinią</td><td>Cięższa niż plastikowa M4</td></tr><tr><th scope=\"row\"><a href=\"@p/cyma-cm032-m14/\">Cyma CM032 (M14)</a></th><td>181,90 €</td><td>Duży zasięg prosto z pudełka, według dwóch właścicieli</td><td>Długa i ciężka</td></tr><tr><th scope=\"row\"><a href=\"@p/action-army-aap-01-assassin/\">Action Army AAP-01</a></th><td>94,90 €</td><td>Pistolet z największym wyborem części</td><td>Kurek się zużywa</td></tr></tbody></table></div><p class=\"s\">Ceny AirsoftZone, sklepu, z którym współpracujemy, z 20 grudnia 2026. Często się zmieniają, więc sprawdź dzisiejszą na stronie produktu.</p>"
   ],
   [
    "Specna Arms, Cyma czy G&G?",
    "<ul><li><b>Specna Arms.</b> Dostajesz więcej za te same pieniądze. Seria <a href=\"@p/specna-arms-sa-c02-core/\">Core</a> ma obrotowy hop-up i szybką wymianę sprężyny, według gracza, który je rozbierał. Najczęstszy zarzut jest taki, że jedne egzemplarze są lepiej wykończone niż inne.</li><li><b>Cyma.</b> Metalowe AK (CM.04x) poleca się z tej marki najczęściej. W ostatnich latach bardzo się poprawiła.</li><li><b>G&amp;G.</b> Jej M4 mają opinię dobrze zrobionych fabrycznie. Za to podstawowe CM16 mają starszy, mniej dokładny hop-up.</li></ul><p>Prawie wszystko, co przeczytaliśmy, pochodzi z brytyjskich forów z lat 2021–2025. To opinie graczy, sami tych replik nie testowaliśmy.</p>"
   ],
   [
    "Ile naprawdę wydasz",
    "<p>Cena repliki to nie wszystko. Dolicz też:</p><ul><li><b>Gogle lub maskę.</b> Na samym początku. Zobacz, <a href=\"@guias/gafas-airsoft-antivaho/\">jak je wybrać</a>.</li><li><b>Baterię i ładowarkę LiPo.</b> Nie oszczędzaj na ładowarce: najtańsze mogą nie uratować mocno rozładowanej baterii. Pomożemy ci z <a href=\"@guias/bateria-airsoft-7-4-o-11-1-mosfet/\">baterią</a>.</li><li><b>Jeden lub dwa dodatkowe magazynki.</b></li><li><b>Kulki</b> 0,25 g lub cięższe.</li></ul>"
   ],
   [
    "Jak wybrać między dwiema podobnymi",
    "<ol><li><b>Weź tę, która ci się podoba.</b> To jej będziesz naprawdę używać.</li><li><b>Sprawdź magazynki.</b> Te do M4 i AK są wszędzie.</li><li><b>Sprawdź części</b> w dziale <a href=\"@compatibles/m4-aeg/\">części pasujące do M4</a>.</li><li><b>Przeczytaj o problemach</b> w dziale <a href=\"@merece-la-pena/\">Czy warto?</a></li><li><b>Rozważ używaną.</b> Poproś o pokazanie, jak strzela, i o dokumenty.</li></ol><p>Dalej nie wiesz? <a href=\"@tu-replica/\">Test z siedmioma pytaniami</a> poda ci trzy modele.</p>"
   ]
  ],
  "faq": [
   [
    "Która replika ASG ma najlepszy stosunek jakości do ceny?",
    "Dla większości elektryczna M4 od Specna Arms lub G&G albo metalowe AK od Cymy. Wszystkie trzy znajdziesz poniżej 200 euro."
   ],
   [
    "Czy Specna Arms to dobra marka?",
    "Jak na swoją cenę tak: gracze chwalą to, ile dostaje się w standardzie. Najczęstszy zarzut jest taki, że jakość trochę się różni między egzemplarzami."
   ],
   [
    "Czy Cyma to dobra marka?",
    "Jej metalowe AK mają bardzo dobrą opinię jak na swoją cenę. O M4 zdania są bardziej podzielone, choć nowsze modele są lepsze."
   ],
   [
    "Który pistolet ASG ma najlepszy stosunek jakości do ceny?",
    "Action Army AAP-01 należy do najczęściej polecanych: kosztuje około 95 euro i ma ogromny wybór części. Licz się z tym, że prędzej czy później trzeba będzie wymienić kurek."
   ]
  ],
  "nota": "Wybór jest nasz, na podstawie tego, co gracze mówią w źródłach. Nie wypróbowaliśmy wszystkich tych modeli. AirsoftZone to sklep partnerski i niektóre linki do sklepów mogą być afiliacyjne, ale repliki wybraliśmy sami."
 },
 "francotirador-airsoft-barato": {
  "corto": "Co kupić, co wymienić i ile to naprawdę kosztuje",
  "titulo": "Tania snajperka ASG: którą kupić i co ulepszyć",
  "h1": "Tania snajperka ASG: którą kupić",
  "desc": "Najlepsza tania snajperka ASG na początek: Cyma CM.701, T11 czy TAC-41. Co wymienić najpierw, ile to naprawdę kosztuje i ile FPS potrzebujesz.",
  "lead": "Żeby spróbować bez dużych wydatków, weź Cyma CM.701: kosztuje około 120 € i przyjmuje wiele części VSR-10. Tania fabryczna snajperka strzela jednak niewiele dalej niż dobra elektryczna replika. Różnicę robią hop-up i ciężka kulka, dużo bardziej niż FPS.",
  "s": [
   [
    "Co kupić na swój budżet",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Replika</th><th scope=\"col\">Cena</th><th scope=\"col\">Dla kogo</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/cyma-cm701-vsr-10-bolt-action-sniper-rifle/\">Cyma CM.701</a></th><td>119,90 €</td><td>Sprawdzić, czy ci się podoba, i ulepszać po trochu</td></tr><tr><th scope=\"row\"><a href=\"@p/action-army-aac-t11-short-bolt-action-sniper-rifle/\">Action Army T11 krótka</a></th><td>209,90 €</td><td>Wydać trochę więcej i mieć w standardzie spust 90 stopni</td></tr><tr><th scope=\"row\"><a href=\"@p/novritsch-ssg10-a3/\">Novritsch SSG10 A3</a></th><td>Zobacz stronę</td><td>Grać prawie bez żadnych zmian</td></tr><tr><th scope=\"row\"><a href=\"@p/silverback-tac-41/\">Silverback TAC-41</a></th><td>Zobacz stronę</td><td>Dla tych, którzy już wiedzą, że to dla nich</td></tr></tbody></table></div><p class=\"s\">Ceny AirsoftZone, sklepu, z którym współpracujemy, z 20 grudnia 2026.</p><p>Na forach często polecają też JG BAR-10. Przyjmuje części VSR-10, a jego cylinder dobrze się trzyma. Well MB-03 są tanie, ale kilka części jest niestandardowych i utrudnia ulepszanie.</p>"
   ],
   [
    "Dlaczego VSR-10",
    "<p>To system z największym wyborem części. Jeśli zaczniesz od kompatybilnej, kupione części przydadzą się także po zmianie snajperki. „Kompatybilna” nie zawsze znaczy w pełni, więc sprawdź każdą część ze swoim dokładnym modelem.</p><p>Oryginał to <a href=\"@p/tokyo-marui-vsr-10-pro-sniper/\">Tokyo Marui VSR-10</a>, bardzo dobrze spasowana i fabrycznie słaba.</p>"
   ],
   [
    "Co wymienić i w jakiej kolejności",
    "<ol><li><b>Ciężkie kulki.</b> 0,40 g lub więcej, do limitu w twoim kraju (0,45 g w Hiszpanii). To najtańsza zmiana.</li><li><b>Gumka hop-up</b> (od około 5 €), ustawiona bez pośpiechu. Zobacz, <a href=\"@guias/como-regular-el-hop-up/\">jak to zrobić</a>.</li><li><b>Komora hop-up</b> (od 27 do 60 €). To ona podnosi ciężką kulkę za każdym razem tak samo.</li><li><b>Lufa wewnętrzna</b> i dystanse, żeby się nie ruszała.</li><li><b>Sprężyna, tłok i spust.</b> Na końcu i razem: przy mocnej sprężynie fabryczne części cierpią. Do CM.701 jest <a href=\"@p/cyma-cm701-upgrade-piston-spring-spring-guide-kit/\">zestaw sprężyny, tłoka i prowadnicy</a> (34,90 €).</li></ol><p>Wszystko jest w działach <a href=\"@c/hop-up-y-canones-internos/\">hop-up i lufy</a> oraz <a href=\"@c/piezas-internas/\">części wewnętrzne</a>.</p>"
   ],
   [
    "Ile FPS potrzebuję?",
    "<p>Mniej, niż myślisz. Gracz z dwiema mocno przerobionymi snajperkami podsumowuje to tak: rządzi hop-up, a FPS prawie nic nie zmieniają. Mierz w dżulach i kulką, którą grasz.</p><p>Prawo ustala maksimum (3,5 dżula w Hiszpanii; sprawdź <a href=\"@normas/\">swój kraj</a>), ale pole ustala własne i zwykle wymaga <b>minimalnej odległości strzału</b>. Zapytaj, zanim kupisz sprężynę, i użyj <a href=\"@guias/calculadora-fps-julios-airsoft/\">kalkulatora</a>.</p>"
   ],
   [
    "Co wiedzieć przed startem",
    "<ul><li><b>Potrzebujesz pistoletu,</b> gdy przeciwnik jest blisko.</li><li><b>Lunetę kupuje się osobno</b> do wielu modeli.</li><li><b>Bywają dni z trzema strzałami.</b> Trzeba więcej cierpliwości i ukrywania się niż celności.</li><li><b>Ulepszanie kosztuje więcej niż sama snajperka.</b> Jeśli chcesz tylko zasięgu, dobrze ustawiona elektryczna replika jest blisko i strzela dużo więcej.</li></ul><p>W Hiszpanii snajperka sprężynowa to kategoria 4.ª, 2, więc wpisuje się ją na <a href=\"@guias/airsoft-legal-espana-tarjeta-de-armas/\">kartę B</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Jaka jest najlepsza tania snajperka ASG?",
    "Na początek Cyma CM.701: kosztuje około 120 euro i przyjmuje wiele części VSR-10. Jeśli możesz wydać około 210 euro, zobacz Action Army T11."
   ],
   [
    "Jaki zasięg ma snajperka ASG?",
    "Zależy głównie od hop-upa i kulki. Gracz z mocno ulepszoną VSR i kulkami 0,48 g mówi o około 75 metrach skutecznego zasięgu. W Hiszpanii ta kulka jest nielegalna, a tania fabryczna snajperka strzela wyraźnie bliżej."
   ],
   [
    "Czy warto zaczynać ASG jako snajper?",
    "Nie polecamy. Na początku to frustrujące, a ulepszenia są drogie. Lepiej zacząć od elektrycznego karabinka."
   ],
   [
    "Jakiej karty wymaga snajperka ASG w Hiszpanii?",
    "Jeśli jest sprężynowa, karty B. Wydaje ją urząd gminy."
   ]
  ],
  "nota": "Wybór i kolejność ulepszeń to nasza opinia na podstawie źródeł. AirsoftZone to sklep partnerski i niektóre linki do sklepów mogą być afiliacyjne."
 },
 "mejoras-aap-01": {
  "corto": "Co wymienić najpierw, z częściami i cenami",
  "titulo": "Ulepszenia AAP-01: co wymienić najpierw, z cenami",
  "h1": "Ulepszenia AAP-01: co wymienić najpierw",
  "desc": "Najlepsze ulepszenia Action Army AAP-01 po kolei: gumka i hop-up, stalowy kurek, lufa, short stroke i kolba. Z częściami i cenami.",
  "lead": "Zacznij od gumki hop-up, bo za najmniejsze pieniądze czuć ją najbardziej. Potem stalowy kurek, bo fabryczny się zużywa. Reszta zależy od tego, czy chcesz celności, szybkostrzelności czy karabinka.",
  "s": [
   [
    "Zalecana kolejność",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Ulepszenie</th><th scope=\"col\">Po co</th><th scope=\"col\">Cena</th></tr></thead><tbody><tr><th scope=\"row\">1. Gumka hop-up</th><td>Lepsze skupienie i podnosi cięższe kulki</td><td>Od 5 €</td></tr><tr><th scope=\"row\">2. <a href=\"@p/action-army-aap01-tm-g18c-cnc-steel-hammer/\">Stalowy kurek</a></th><td>Żeby cię nie zawiódł</td><td>28,90 €</td></tr><tr><th scope=\"row\">3. <a href=\"@p/action-army-aap01-hop-up-chamber/\">Komora hop-up</a></th><td>Dokładniejsza regulacja</td><td>44,90 €</td></tr><tr><th scope=\"row\">4. <a href=\"@p/tti-airsoft-6-03-129mm-inner-barrel-for-aap01/\">Lufa 6.03, 129 mm</a></th><td>Trochę równiejsze strzały</td><td>19,90 €</td></tr><tr><th scope=\"row\">5. <a href=\"@p/tti-airsoft-cnc-short-stroke-kit-for-aap01/\">Zestaw short stroke</a></th><td>Większa szybkostrzelność i mniej gazu na strzał</td><td>12,90 €</td></tr></tbody></table></div><p class=\"s\">Ceny AirsoftZone, sklepu, z którym współpracujemy, z 20 grudnia 2026.</p><p>Wymień jedną rzecz, sprawdź ją, a potem weź się za następną. Jeśli wymienisz pięć naraz i coś nie działa, nie dowiesz się, co zawiniło.</p>"
   ],
   [
    "Jeśli chcesz celności",
    "<p>Nowa gumka i komora hop-up. Fabryczna regulacja jest niewygodna, bo trzeba rozebrać pistolet, żeby się do niej dostać. Komory <b>TDC</b> ustawia się od góry, jak tę od <a href=\"@p/tti-airsoft-aap01-aap01c-one-piece-full-cnc-tdc-hop-up-unit/\">TTI do AAP-01 i AAP-01C</a> (58,90 €).</p><p>Lufę zostaw na później: bez dobrego hop-upa prawie jej nie poczujesz.</p>"
   ],
   [
    "Jeśli ma być trwały",
    "<p>Fabryczny kurek to słaby punkt, zwłaszcza przy ogniu ciągłym. Możesz poczekać, aż się podda, albo wymienić go wcześniej. Zobacz też <a href=\"@p/tti-airsoft-aap01-tm-g18c-stainless-steel-hammer-set/\">pełny zestaw ze stali nierdzewnej</a> (44,90 €). Daj smar na trące części metalowe i silikon na uszczelki.</p>"
   ],
   [
    "Jeśli chcesz szybkostrzelności",
    "<p>Short stroke skraca ruch zamka. Zwykle idzie w parze z mocniejszą sprężyną powrotną. Jeśli przesadzisz, pistolet może przestać zostawać otwarty po ostatniej kulce i źle podawać.</p><p>Zanim ją zwiększysz, pamiętaj, że ogniem ciągłym opróżnisz magazynek w moment, i zapytaj, czy twoje pole na to pozwala.</p>"
   ],
   [
    "Jeśli chcesz karabinka",
    "<ul><li><a href=\"@p/action-army-aap01-folding-stock/\">Składana kolba</a> (41,90 €): najbardziej pomaga celować.</li><li><a href=\"@p/tti-airsoft-ar-stock-adapter-for-aap01/\">Adapter do kolb AR</a> (69,90 €).</li><li>Kompletny <a href=\"@p/tti-airsoft-pcc-kit-for-aap01/\">zestaw PCC</a> (196,90 €): więcej niż pistolet, więc się zastanów.</li></ul><p>Pełna lista potwierdzonych części jest na <a href=\"@p/action-army-aap-01-assassin/\">stronie AAP-01</a>.</p>"
   ],
   [
    "AAP-01 czy AAP-01C?",
    "<p>Niektóre części nie pasują do obu. Zestawy korpusu Black Mamba na przykład są tylko do AAP-01. Zawsze sprawdź, czy podano twój model.</p><p>Oba przyjmują gazowe magazynki do Glocka w standardzie Tokyo Marui. Te do Glocków GHK nie pasują.</p>"
   ]
  ],
  "faq": [
   [
    "Co najpierw wymienić w AAP-01?",
    "Gumkę hop-up. Kosztuje około 5 euro i najbardziej poprawia skupienie. Następny jest stalowy kurek."
   ],
   [
    "Jakich magazynków używa AAP-01?",
    "Gazowych magazynków do Glocka w standardzie Tokyo Marui. Te do Glocków GHK nie działają."
   ],
   [
    "Czy warto ulepszać AAP-01?",
    "Gumkę i kurek tak. Jeśli chcesz wydać więcej, niż kosztuje pistolet, zastanów się, czy inna replika nie ma więcej sensu."
   ],
   [
    "Jakiej karty na broń wymaga AAP-01 w Hiszpanii?",
    "Strzela ogniem ciągłym, więc w Hiszpanii to kategoria 4.ª, 1, czyli karta A. Sprawdź to w dokumentach swojego egzemplarza."
   ]
  ],
  "nota": "Kompatybilność podajemy za sklepami, nie montowaliśmy wszystkich tych części. Kolejność to nasza opinia. AirsoftZone to sklep partnerski i niektóre linki do sklepów mogą być afiliacyjne."
 },
 "primera-partida-airsoft": {
  "corto": "Co zabrać, o co cię zapytają i jak wygląda dzień",
  "titulo": "Twoja pierwsza gra ASG: co zabrać i czego się spodziewać",
  "h1": "Twoja pierwsza gra ASG: co zabrać i czego się spodziewać",
  "desc": "Jakie ubranie i ochronę zabrać na pierwszą grę ASG, jak działają chrono i strefa bezpieczna i co zrobić, gdy dostaniesz trafienie.",
  "lead": "Zapisz się na pole, które wypożycza sprzęt, i weź długie ubranie, wysokie buty oraz wodę. Z ochrony oczu nie możesz zrezygnować: zakładasz ją przed wyjściem ze strefy bezpiecznej i nosisz aż do powrotu.",
  "s": [
   [
    "Zanim pojedziesz",
    "<p>Napisz do pola kilka dni wcześniej i zapytaj:</p><ul><li>Czy wypożyczają repliki i ochronę i co obejmuje cena.</li><li>Jaki mają limit dżuli i jakie kulki są dozwolone, jeśli bierzesz własną replikę.</li><li>Jaki jest minimalny wiek i czy osoby poniżej 18 lat potrzebują podpisanej zgody.</li><li>Czy jest coś do jedzenia. Wiele gier trwa całe przedpołudnie.</li></ul>"
   ],
   [
    "Jak się ubrać",
    "<ul><li><b>Oczy:</b> szczelne gogle albo maska do ASG. Okulary przeciwsłoneczne nie wystarczą. Zobacz <a href=\"@c/gafas-y-mascaras/\">gogle i maski</a> w katalogu.</li><li><b>Usta:</b> dolna maska z siatki lub materiału. Dentysta jest drogi.</li><li><b>Stopy:</b> buty, które trzymają kostkę. Skręcenie jest bardziej prawdopodobne niż groźne trafienie kulką.</li><li><b>Dłonie i ciało:</b> cienkie rękawice, długie rękawy, długie spodnie. Pierwszego dnia kamuflaż nie jest potrzebny.</li><li><b>Do plecaka:</b> dużo wody, jedzenie, ubranie na zmianę, plastry i czerwona szmatka.</li></ul>"
   ],
   [
    "Jak wygląda dzień",
    "<ol><li><b>Zapisy.</b> Podpisujesz formularz i dostajesz drużynę.</li><li><b>Chrono.</b> Obsługa mierzy moc każdej repliki. Jeśli twoja przekracza limit, nie wchodzi do gry.</li><li><b>Odprawa.</b> Wysłuchaj jej do końca, bo każde pole ma swoje zasady.</li><li><b>Gry,</b> zwykle krótkie, z przerwami.</li><li><b>Strefa bezpieczna.</b> Wchodzisz z wyjętym magazynkiem, pustą komorą i włączonym bezpiecznikiem. Tylko tu zdejmuje się gogle.</li></ol>"
   ],
   [
    "Gdy dostaniesz trafienie",
    "<p>Podnieś rękę, krzyknij „hit”, pokaż czerwoną szmatkę i zejdź tak, jak ci powiedziano. Trafieni nie rozmawiają i nie wskazują przeciwników.</p><p>ASG działa dzięki temu, że każdy przyznaje się do trafień. Jeśli masz wątpliwość, przyznaj się. Jeśli myślisz, że ktoś się nie przyznaje, powiedz organizatorowi i graj dalej.</p>"
   ],
   [
    "Typowe błędy pierwszego dnia",
    "<ul><li>Sprint przez dziesięć minut i brak sił na resztę.</li><li>Zostawanie za tą samą osłoną, gdy już cię zauważono.</li><li>Chodzenie w pojedynkę. Trzymaj się kogoś doświadczonego i powiedz mu, że to twoja pierwsza gra.</li><li>Przyjazd z nową repliką, której nikt nie sprawdził. Najpierw wypożycz, a potem zrób nasz <a href=\"@tu-replica/\">test z siedmioma pytaniami</a>.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Czy ASG boli?",
    "Szczypie, głównie z bliska i na gołej skórze. Przez długie ubranie przypomina uszczypnięcie i może zostawić ślad na kilka dni."
   ],
   [
    "Czy mogę iść na pierwszą grę w pojedynkę?",
    "Tak. Na otwartych grach drużyny ustala się na miejscu. Powiedz obsłudze, że to twój pierwszy raz."
   ],
   [
    "Czy w Hiszpanii potrzebuję karty, jeśli wypożyczam?",
    "Hiszpańska karta dotyczy repliki, którą nosisz i używasz poza domem. Wypożyczona należy do pola, więc zapytaj tam, czego od ciebie potrzebują."
   ]
  ],
  "nota": "Zasady i ceny zależą od pola. Jeśli coś tutaj różni się od tego, co mówi twoje, trzymaj się zasad pola."
 },
 "modos-de-juego-airsoft": {
  "corto": "Dominacja, zdobycie flagi, CQB, milsim i speedsoft",
  "titulo": "Tryby gry w ASG: CQB, milsim, speedsoft i inne",
  "h1": "Tryby gry w ASG i który ci pasuje",
  "desc": "Czym różnią się otwarte gry, zdobycie flagi, dominacja, CQB, speedsoft i milsim: czas, tempo i co sprawdza się na początek.",
  "lead": "Zacznij od otwartej niedzielnej gry: kilka krótkich rund, proste zasady i gracze na każdym poziomie. Milsimy po 12 lub 24 godziny zostaw na później, gdy już wiesz, którego sprzętu nigdy nie używasz.",
  "s": [
   [
    "Szybkie porównanie",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Rodzaj</th><th scope=\"col\">Czas</th><th scope=\"col\">Tempo</th><th scope=\"col\">Dla kogo</th></tr></thead><tbody><tr><th scope=\"row\">Otwarta gra</th><td>Od 4 do 8 godzin, w rundach</td><td>Różne</td><td>Dla wszystkich</td></tr><tr><th scope=\"row\">CQB</th><td>Krótkie rundy</td><td>Szybkie, na kilka metrów</td><td>Dla lubiących ciągłą akcję</td></tr><tr><th scope=\"row\">Speedsoft</th><td>Bardzo krótkie rundy</td><td>Na pełnych obrotach</td><td>Dla graczy turniejowych</td></tr><tr><th scope=\"row\">Milsim</th><td>12, 24 lub 48 godzin</td><td>Długie czekanie, nagłe zrywy</td><td>Dla doświadczonych drużyn</td></tr></tbody></table></div><p>Te nazwy mówią, gdzie i jak się gra. Cele opisane niżej mogą pojawić się w każdej z nich.</p>"
   ],
   [
    "Typowe cele",
    "<ul><li><b>Eliminacja.</b> Wygrywa ostatnia drużyna, która ma graczy.</li><li><b>Zdobycie flagi.</b> Przynieś flagę przeciwnika do swojej bazy albo flagę ze środka do jego bazy. Zapytaj, co się dzieje, gdy trafią niosącego: czasem podnosi ją kolega, czasem wraca na miejsce.</li><li><b>Dominacja.</b> Zdobywasz punkty, dopóki trzymasz miejsca na mapie. Zwykle wygrywa lepiej zorganizowana drużyna, nawet jeśli gorzej strzela.</li><li><b>Atak i obrona.</b> Jedna drużyna trzyma pozycję, a drugiej ucieka czas.</li><li><b>VIP lub odbicie.</b> Trzeba kogoś eskortować albo wyprowadzić.</li></ul>"
   ],
   [
    "Milsim",
    "<p>Milsim ma przypominać operację wojskową. Licz się z hierarchią dowodzenia, mundurem dla każdej strony, magazynkami o małej pojemności i ograniczoną liczbą respawnów. Dużo czasu spędzisz na marszu lub warcie, więc buty, woda i radio liczą się bardziej niż replika.</p>"
   ],
   [
    "Speedsoft",
    "<p>Małe drużyny, na przykład pięciu na pięciu, na krótkim polu z osłonami. Gracze dużo biegają, mało niosą i od razu wracają do gry. Szybkostrzelność i ogień ciągły zależą od pola.</p>"
   ],
   [
    "Jaka replika pasuje",
    "<p>Zwykły karabinek elektryczny pasuje wszędzie. Coś krótkiego, jak <a href=\"@c/subfusiles/\">pistolet maszynowy</a>, przydaje się w CQB. Na otwarte pola i dalekie cele zobacz <a href=\"@guias/montar-dmr-airsoft/\">jak złożyć DMR</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Co znaczy CQB?",
    "Close quarters battle: budynki, hale i korytarze, strzały na kilka metrów."
   ],
   [
    "Czym milsim różni się od zwykłej gry?",
    "Milsim trwa dużo dłużej i dodaje hierarchię dowodzenia, mundury i limity amunicji. Zwykłe gry mają krótkie rundy i częste respawny."
   ]
  ]
 },
 "transportar-replica-airsoft": {
  "corto": "Samochodem, pieszo, samolotem i podczas kontroli policji",
  "titulo": "Jak przewozić replikę ASG w Hiszpanii autem i samolotem",
  "h1": "Jak przewozić replikę ASG w Hiszpanii",
  "desc": "Jak przewozić replikę ASG w Hiszpanii samochodem, po ulicy i samolotem: pokrowiec, karta, co zrobić przy kontroli i zmiany z grudnia 2026.",
  "lead": "Przewoź ją rozładowaną, w zamkniętym pokrowcu, z kartą i tylko w drodze między domem a polem. W samochodzie trzymaj ją w bagażniku. Przed lotem poproś linię o odpowiedź na piśmie, zanim kupisz bilet.",
  "s": [
   [
    "Czego wymagają przepisy",
    "<ul><li><b>Karta.</b> Artykuł 105 hiszpańskiego rozporządzenia o broni mówi, że broń kategorii 4 musi mieć poza domem swoją kartę. Wydaje ją urząd gminy.</li><li><b>Pokrowiec.</b> Artykuł 149 pozwala nosić ją po miejskich drogach publicznych rozłożoną albo w pudełku lub pokrowcu, między miejscem przechowywania a miejscem, gdzie wolno jej używać.</li><li><b>Gmina.</b> Karta jest ważna tylko w gminie, która ją wydała. Jeśli grasz gdzie indziej, zapytaj na polu lub w tamtejszym urzędzie.</li></ul><p>Hiszpańskie prawo ogranicza repliki ASG do 3,5 dżula, a kulki do 0,45 g.</p>"
   ],
   [
    "Co się zmieniło w grudniu 2026",
    "<p>Dekret królewski 1099/2026, obowiązujący od 19 grudnia, zmienia artykuły 28.10, 30, 146 i 156.j. Artykułów 105 i 149, tych o karcie i pokrowcu, nie ma na tej liście.</p><p>Artykuł 146 dotyczy noszenia broni w lokalach publicznych i na zgromadzeniach, a 156.j wymienia teraz pokazywanie broni wśród wykroczeń zagrożonych grzywną. Nie wchodź z repliką do baru i nie pokazuj jej na parkingu.</p>"
   ],
   [
    "W samochodzie",
    "<ol><li>Wyjmij magazynek i strzel na pusto w strefie bezpiecznej, żeby opróżnić komorę.</li><li>Odłącz baterię albo spuść gaz.</li><li>Włóż replikę do zamkniętego, nieprzezroczystego pokrowca, magazynki osobno.</li><li>Trzymaj ją w bagażniku i jedź prosto na pole lub do domu.</li><li>Miej pod ręką dokument, kartę i fakturę.</li></ol><p>Jeśli zatrzymasz się na jedzenie, nie zostawiaj repliki na widoku ani auta na długo bez opieki.</p>"
   ],
   [
    "Gdy zatrzyma cię policja",
    "<p>Powiedz spokojnie, że w bagażniku jest replika ASG z kartą i że wracasz z gry. Nie wyjmuj jej i nie otwieraj pokrowca, dopóki cię nie poproszą. Z daleka nikt nie odróżni jej od broni palnej.</p>"
   ],
   [
    "Samolotem",
    "<ul><li><b>Nigdy w kabinie.</b></li><li><b>W luku decyduje linia.</b> Ryanair zabrania broni zabawkowej, replik, które można pomylić z prawdziwą bronią, oraz broni na sprężone powietrze lub CO2, także w bagażu rejestrowanym.</li><li><b>Gaz nie może lecieć.</b> Kup butle i kapsuły na miejscu.</li><li><b>Baterie LiPo</b> mają osobne zasady bagażowe. Sprawdź je u swojej linii.</li><li><b>Kraj docelowy</b> ma własne prawo. Sprawdź je przed rezerwacją.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Czy mogę jechać z repliką komunikacją miejską w Hiszpanii?",
    "Rozporządzenie mówi o noszeniu jej w pokrowcu lub rozłożonej w drodze do miejsca użycia, ale każdy przewoźnik ustala własne warunki. Zapytaj wcześniej i nigdy jej nie wyjmuj."
   ],
   [
    "Czy pomarańczowa końcówka pozwala nosić ją na widoku?",
    "Nie. Jeśli wygląda jak broń palna, ktoś zadzwoni na policję. Użyj nieprzezroczystego pokrowca."
   ],
   [
    "Czy replika musi być rozłożona?",
    "Rozłożona albo w pokrowcu lub pudełku. Zamknięty pokrowiec z rozładowaną repliką spełnia ten wymóg."
   ]
  ],
  "nota": "Ogólne wskazówki, nie porada prawna. Napisane 23 grudnia 2026, kilka dni po ostatniej zmianie. W razie wątpliwości zapytaj Intervención de Armas w Guardia Civil lub urząd gminy."
 },
 "limpiar-mantener-replica-airsoft": {
  "corto": "Co robić po każdej grze i czego nie ruszać",
  "titulo": "Jak czyścić i konserwować replikę ASG",
  "h1": "Jak czyścić i konserwować swoją replikę ASG",
  "desc": "Czyszczenie repliki ASG krok po kroku: lufa, hop-up, magazynki i uszczelki. Jakiego oleju użyć, jak często i jak przechowywać replikę.",
  "lead": "Po każdej grze przeciągnij szmatkę przez lufę wewnętrzną z hop-upem skręconym do zera. Zajmuje to pięć minut i zapobiega większości chybionych strzałów. Używaj tylko oleju silikonowego i bardzo mało.",
  "s": [
   [
    "Czyszczenie lufy",
    "<ol><li>Wyjmij magazynek, strzel parę razy na pusto w bezpiecznym kierunku i odłącz baterię.</li><li>Skręć hop-up do zera. Wycior przeciągany po napiętej gumce może ją rozerwać.</li><li>Załóż na wycior dobrze dopasowaną szmatkę i przepchnij ją bez siły.</li><li>Jeśli wyjdzie bardzo brudna, na następną daj kroplę oleju silikonowego.</li><li>Zawsze kończ suchą szmatką. Olej, który zostanie w lufie, dociera do gumki i psuje strzały.</li><li>Ustaw hop-up od nowa.</li></ol>"
   ],
   [
    "Jak często",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Kiedy</th><th scope=\"col\">Co zrobić</th></tr></thead><tbody><tr><th scope=\"row\">Po każdej grze</th><td>Przetrzeć lufę, usunąć kurz i błoto, opróżnić magazynki</td></tr><tr><th scope=\"row\">Po deszczu lub błocie</th><td>To samo jeszcze tego dnia i dać otwartej replice wyschnąć przed schowaniem</td></tr><tr><th scope=\"row\">Co kilka miesięcy</th><td>Sprawdzić śruby, wtyczki i gumkę hop-up</td></tr><tr><th scope=\"row\">Gdy brzmi inaczej lub traci moc</th><td>Otworzyć gearbox albo oddać ją serwisantowi</td></tr></tbody></table></div>"
   ],
   [
    "Co do czego",
    "<ul><li><b>Olej silikonowy:</b> uszczelki, gumki, zawory i prowadnice zamka w replikach gazowych.</li><li><b>Smar do zębatek:</b> tylko w gearboxie i tam, gdzie metal trze o metal.</li><li><b>WD-40 i olej do broni palnej:</b> nie. Niszczą gumę i plastik.</li></ul><p>Potrzebne rzeczy znajdziesz w dziale <a href=\"@c/herramientas-y-mantenimiento/\">narzędzia i konserwacja</a>.</p>"
   ],
   [
    "Repliki gazowe",
    "<p>Od czasu do czasu daj kroplę silikonu na zawór i usta magazynka. Magazynki na green gas przechowuj z odrobiną gazu w środku, żeby uszczelki trzymały się na miejscu, chyba że instrukcja mówi inaczej. Z magazynków CO2 zawsze wyjmuj kapsułę.</p>"
   ],
   [
    "Przechowywanie",
    "<ul><li>Strzel raz ogniem pojedynczym przed odłączeniem baterii, żeby sprężyna była jak najbardziej rozprężona.</li><li>Hop-up na zero, żeby gumka się nie odkształciła.</li><li>Magazynki bez kulek.</li><li>Suche, zamknięte miejsce, z dala od dzieci.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Jak często otwierać gearbox?",
    "Nie ma stałej liczby. Jeśli strzela dobrze i brzmi tak samo, zostaw go zamkniętego. Otwórz go, gdy zmieni się dźwięk, spadnie moc albo montujesz część."
   ],
   [
    "Czy mogę użyć WD-40 w replice ASG?",
    "Lepiej nie. Szkodzi gumie i zostawia osad w lufie. Użyj oleju silikonowego."
   ],
   [
    "Dlaczego po czyszczeniu strzela źle?",
    "Zwykle w lufie jest za dużo oleju. Przeciągnij parę suchych szmatek i wystrzel jeden magazynek."
   ]
  ]
 },
 "averias-replica-electrica-airsoft": {
  "corto": "Nie strzela, nie ma kulek albo tylko klika: od czego zacząć",
  "titulo": "Replika ASG nie strzela: usterki AEG i rozwiązania",
  "h1": "Moja elektryczna replika nie strzela: co sprawdzić najpierw",
  "desc": "Usterki AEG: nic nie robi, brzmi dobrze bez kulek, klika albo strzela podwójnie. Kontrole po kolei, od łatwych do trudnych.",
  "lead": "Najpierw sprawdź baterię, potem magazynek i kulki, potem lufę, a gearbox zostaw na koniec. Wiele usterek wychodzi w dwóch pierwszych krokach.",
  "s": [
   [
    "Znajdź swój objaw",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Co się dzieje</th><th scope=\"col\">Prawdopodobna przyczyna</th><th scope=\"col\">Co zrobić</th></tr></thead><tbody><tr><th scope=\"row\">Zupełnie nic</th><td>Rozładowana bateria, luźna wtyczka lub bezpiecznik</td><td>Naładować, obejrzeć kable, sprawdzić bezpiecznik</td></tr><tr><th scope=\"row\">Klika i staje</th><td>Słaba bateria lub gearbox zablokowany w połowie cyklu</td><td>Naładowana bateria, przełączyć na semi, strzelić raz</td></tr><tr><th scope=\"row\">Brzmi dobrze, nie ma kulek</th><td>Nienakręcony lub źle wpięty magazynek albo zaklinowana kulka</td><td>Nakręcić, sprawdzić inny magazynek, obejrzeć lufę</td></tr><tr><th scope=\"row\">Głuche uderzenie, nic nie wylatuje</th><td>Zatkana lufa</td><td>Wycior od wylotu, wszystko odłączone</td></tr><tr><th scope=\"row\">Dwie kulki naraz</th><td>Złe kulki, zużyta gumka lub dysza</td><td>Zmienić kulki, potem obejrzeć hop-up</td></tr><tr><th scope=\"row\">Wysoki pisk, brak strzału</th><td>Zębatka silnika, zębatki lub tłok</td><td>Przestać, otworzyć albo oddać serwisantowi</td></tr><tr><th scope=\"row\">Traci moc</th><td>Nieszczelność lub zmęczona sprężyna</td><td>Chrono, o-ring tłoka i dysza</td></tr></tbody></table></div>"
   ],
   [
    "Kontrole na pięć minut",
    "<ol><li>Sprawdź inną, w pełni naładowaną baterię.</li><li>Obejrzyj wtyczkę. Jeśli jest czarna lub luźna, tam tracisz prąd.</li><li>Sprawdź inny magazynek. Hi-capy mają kółko, które trzeba nakręcić mocniej, niż się wydaje.</li><li>Wyrzuć kulki z ziemi albo ze starej torebki i weź świeże.</li><li>Skręć hop-up do zera i strzel.</li></ol>"
   ],
   [
    "Usuwanie zaklinowanej kulki",
    "<p>Wyjmij magazynek i baterię. Wsuń wycior od wylotu i delikatnie pchaj, aż kulka się cofnie. Jeśli ani drgnie, nie uderzaj w nią: wyjmij lufę. Nie zdejmuj gogli i nigdy nie zaglądaj do wylotu.</p>"
   ],
   [
    "Bezpiecznik",
    "<p>Załóż taki o tej samej wartości. Mocniejszy albo kawałek folii przepuszcza za duży prąd i może spalić przewody. Jeśli nowy też się przepali, jest zwarcie albo silnik pracuje zbyt ciężko.</p>"
   ],
   [
    "Kiedy przestać",
    "<p>Jeśli słyszysz zgrzyt zębatek, czujesz spaleniznę albo replika strzela sama, odłącz baterię i przerwij próby. Każdy strzał może uszkodzić kolejne części. Otwarcie gearboxa może unieważnić gwarancję, więc najpierw sprawdź fakturę.</p><p>Części są w dziale <a href=\"@c/piezas-internas/\">części wewnętrzne</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Dlaczego replika brzmi, jakby strzelała, a kulki nie lecą?",
    "Zwykle to magazynek: nienakręcony, źle wpięty lub ze złymi kulkami. Potem szukaj kulki zaklinowanej w lufie."
   ],
   [
    "Co zrobić, gdy gearbox się zablokuje?",
    "Weź naładowaną baterię, przełącz na semi i strzel raz. Jeśli dalej stoi, trzeba zwolnić zapadkę przeciwpowrotną. Jeśli to dla ciebie nowość, oddaj replikę serwisantowi."
   ],
   [
    "Czy opłaca się naprawiać tanią replikę?",
    "Poproś o wycenę. Silnik, gumka lub nowe przewody zwykle się opłacają. Zniszczony gearbox w budżetowej replice często nie."
   ]
  ]
 },
 "gas-airsoft-green-gas-co2-frio": {
  "corto": "Green gas czy CO2 i co robić na mrozie",
  "titulo": "Green gas czy CO2 w ASG: różnice i zima",
  "h1": "Green gas czy CO2: co wybrać i co robi zimno",
  "desc": "Czym różnią się green gas i CO2 w ASG, dlaczego pistolety gazowe zawodzą zimą, jak je dobrze napełniać i jaki gaz wytrzyma twoja replika.",
  "lead": "Używaj gazu, do którego zrobiono twoją replikę: podaje go instrukcja, a zamieniać ich nie można. Green gas jest łagodniejszy dla części. CO2 lepiej znosi zimno, ale szybciej zużywa replikę.",
  "s": [
   [
    "Porównanie",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">Green gas</th><th scope=\"col\">CO2</th></tr></thead><tbody><tr><th scope=\"row\">Co to jest</th><td>Propan, często z olejem silikonowym</td><td>Kapsuły 12 g</td></tr><tr><th scope=\"row\">Ciśnienie</th><td>Średnie: około 110–150 psi</td><td>Wyższe</td></tr><tr><th scope=\"row\">Na zimnie</th><td>Szybko słabnie</td><td>Trzyma lepiej</td></tr><tr><th scope=\"row\">Zużycie</th><td>Mniejsze</td><td>Wyższe</td></tr><tr><th scope=\"row\">Napełnianie</th><td>Z butli, w kilka sekund</td><td>Za każdym razem nowa kapsuła</td></tr></tbody></table></div>"
   ],
   [
    "Dlaczego zawodzi zimą",
    "<p>Gaz jest w magazynku cieczą i musi odparować, żeby wypchnąć kulkę. Im zimniej, tym mniejsze ciśnienie. Każdy strzał dodatkowo chłodzi magazynek, dlatego długa seria traci siłę, choć gaz jeszcze jest.</p><ul><li>Trzymaj magazynki w wewnętrznej kieszeni.</li><li>Weź dwa lub trzy i zmieniaj je.</li><li>Strzelaj pojedynczo, z przerwami.</li><li>Nie podgrzewaj ich zapalniczką, suszarką ani na grzejniku. Ciśnienie rośnie i mogą pęknąć.</li></ul><p>W bardzo zimne dni replika elektryczna omija ten problem.</p>"
   ],
   [
    "Jak napełniać green gasem",
    "<ol><li>Trzymaj magazynek do góry dnem, a butlę nad nim, też odwróconą.</li><li>Dociśnij prosto i mocno na kilka sekund, aż trochę gazu pryśnie na zewnątrz.</li><li>Odczekaj minutę przed strzelaniem, żeby się ogrzał.</li><li>Jeśli zawór przepuszcza, daj kroplę silikonu. Jeśli dalej przepuszcza, wymień uszczelkę.</li></ol><p>Rób to na zewnątrz, z dala od ognia i papierosów. Propan się pali.</p>"
   ],
   [
    "Czy mogę użyć CO2 w pistolecie na green gas?",
    "<p>Tylko jeśli producent sprzedaje magazynek CO2 do tego modelu i mówi, że zamek to wytrzyma. Za duże ciśnienie niszczy zamki, bloki blowback i kurki. Moc też rośnie, więc sprawdź ją znów na chrono.</p>"
   ],
   [
    "Przechowywanie butli",
    "<p>Pionowo i w cieniu. Latem nie zostawiaj ich w samochodzie.</p><p>Zobacz <a href=\"@c/pistolas/\">pistolety</a> oraz <a href=\"@c/bolas-gas-y-consumibles/\">kulki, gaz i materiały eksploatacyjne</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Co jest lepsze, green gas czy CO2?",
    "Green gas na lato lub do gry w budynku: oszczędza replikę i szybko się go uzupełnia. CO2 na zimę, jeśli twoja replika go wytrzyma."
   ],
   [
    "Dlaczego mój pistolet gazowy strzela słabo?",
    "Zwykle winne są zimno, złe napełnienie albo nieszczelna uszczelka. Ogrzej magazynek w dłoniach, napełnij go ponownie i posłuchaj, czy syczy."
   ],
   [
    "Czy mogę zostawić kapsułę CO2 w środku?",
    "Nie. Po grze opróżnij magazynek i wyjmij ją, bo stałe ciśnienie zużywa uszczelkę."
   ]
  ]
 },
 "hpa-airsoft-que-es": {
  "corto": "Czego potrzebujesz, jak to się łączy i dla kogo to jest",
  "titulo": "HPA w ASG: co to jest, czego potrzebujesz i czy warto",
  "h1": "HPA w ASG: co to jest i czego potrzebujesz na start",
  "desc": "Czym jest HPA w ASG, jakie części są potrzebne (butla, regulator, przewód i silnik), jakie są ciśnienia i dla kogo to jest w porównaniu z AEG.",
  "lead": "HPA napędza replikę sprężonym powietrzem z butli, którą masz na sobie. Strzały są bardzo równe, a moc ustawiasz w kilka sekund. To też spory koszt, przewód na stałe przy replice i potrzeba miejsca do napełniania.",
  "s": [
   [
    "Cztery części",
    "<ol><li><b>Butla.</b> Przechowuje powietrze pod wysokim ciśnieniem. Aluminiowe mają zwykle 3000 psi, są wytrzymałe i tańsze. Karbonowe dochodzą do 4500 psi, ważą mniej i dają więcej strzałów.</li><li><b>Regulator.</b> Obniża ciśnienie do takiego, jakiego używa replika, zwykle poniżej około 130 psi.</li><li><b>Przewód.</b> Wąż między butlą a repliką. Typowe długości to 36 i 42 cale.</li><li><b>Silnik.</b> Zastępuje gearbox lub jego wnętrze. Elektroniczne potrzebują też małej baterii.</li></ol><p>Zobacz <a href=\"@c/hpa-y-adaptadores/\">HPA i adaptery</a>.</p>"
   ],
   [
    "Butle SLP i standardowe",
    "<p>Niektóre butle mają niskie ciśnienie wyjściowe (SLP, około 300 psi), a inne standardowe (od 600 do 800 psi). Regulator SLP na standardowej butli się zepsuje. Butla SLP ze standardowym regulatorem działa. Przeczytaj oznaczenie na głowicy butli, zanim cokolwiek przykręcisz.</p>"
   ],
   [
    "Plusy i minusy",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Za</th><th scope=\"col\">Przeciw</th></tr></thead><tbody><tr><th scope=\"row\">Bardzo równa moc strzał po strzale</th><td>Wysoki koszt na start</td></tr><tr><th scope=\"row\">Dżule regulowane pokrętłem regulatora</th><td>Przewód i butla zawsze przy tobie</td></tr><tr><th scope=\"row\">Mniej części wewnętrznych do zepsucia</th><td>Butlę trzeba napełniać</td></tr><tr><th scope=\"row\">Zimno przeszkadza mniej niż przy gazie</th><td>Niektóre pola mają dodatkowe zasady</td></tr></tbody></table></div>"
   ],
   [
    "Tournament locks",
    "<p>Obrót regulatora zmienia moc, więc wiele pól wymaga tournament locka: nakładki lub opaski, która nie pozwala go ruszyć po chrono. Zapytaj przed wyjazdem.</p>"
   ],
   [
    "Bezpieczeństwo",
    "<ul><li>Pilnuj daty badania butli i nie używaj wgniecionej.</li><li>Napełniaj tam, gdzie mają porządną sprężarkę i umieją jej używać.</li><li>Nigdy nie dawaj oleju ani smaru na gwint butli.</li><li>Odpowietrz przewód, zanim coś odłączysz lub rozbierzesz.</li></ul>"
   ],
   [
    "Ile to kosztuje",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Część</th><th scope=\"col\">Orientacyjna cena</th></tr></thead><tbody><tr><th scope=\"row\">Silnik</th><td>Od 250 €. Najbardziej znane od 380 do 500 €</td></tr><tr><th scope=\"row\">Butla 0,8 l</th><td>Od 55 do 60 € aluminiowa, od 150 do 250 € z włókna</td></tr><tr><th scope=\"row\">Przewód i złączki</th><td>Od 20 do 40 €</td></tr><tr><th scope=\"row\">Własna pompka ręczna lub sprężarka</th><td>Od 60 do 100 € albo od 300 do 400 €</td></tr></tbody></table></div><p>To ceny francuskiego sklepu Powair6 z grudnia 2026, bez repliki. Regulator płaci się osobno. Według jego danych przeróbka AEG zaczyna się od około 400 €. Karabinek gazowy z blowbackiem wychodzi taniej, około 160 €, bo adaptujesz magazynek i silnik nie jest potrzebny.</p><p>Przed zamówieniem sprawdź, czy twoje złączki są typu EU czy US. Nie pasują do siebie, a mieszanie ich powoduje nieszczelności.</p>"
   ],
   [
    "Czy warto?",
    "<p>Jeśli grasz co weekend, lubisz ustawiać sprzęt i masz blisko punkt napełniania, tak. Jeśli masz za sobą tylko kilka gier, z AEG jest mniej zachodu, a za cenę zestawu HPA kupisz <a href=\"@guias/primeras-mejoras-replica-electrica/\">dobre ulepszenia do AEG</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Co oznacza HPA?",
    "High pressure air, czyli powietrze pod wysokim ciśnieniem. W ASG to repliki zasilane z zewnętrznej butli."
   ],
   [
    "Gdzie napełnię butlę HPA?",
    "Na niektórych polach, w sklepach ASG lub paintballowych i w centrach nurkowych. Najpierw zadzwoń, bo nie wszędzie przyjmują każdą butlę."
   ],
   [
    "Czy mogę przerobić elektryczną M4 na HPA?",
    "Wiele replik z gearboxem V2 przyjmie silnik HPA, ale sprawdź dokładnie swój model u producenta silnika."
   ]
  ]
 },
 "primeras-mejoras-replica-electrica": {
  "corto": "Hop-up, lufa, bateria… a sprężyna na końcu",
  "titulo": "Pierwsze ulepszenia AEG: co wymienić i w jakiej kolejności",
  "h1": "Co najpierw ulepszyć w elektrycznej replice (AEG)",
  "desc": "Kolejność ulepszania AEG: kulki, gumka hop-up, lufa, mosfet, kompresja i sprężyna oraz błędy, których warto uniknąć.",
  "lead": "Zacznij od dobrych kulek, czystej lufy i gumki hop-up. Kosztują najmniej, a czuć je najbardziej. Sprężyna jest na końcu, a montowanie jej na początku to najczęstszy błąd początkujących.",
  "s": [
   [
    "Kolejność według nas",
    "<ol><li><b>Kulki i czyszczenie.</b> <a href=\"@guias/limpiar-mantener-replica-airsoft/\">Czysta lufa</a> i kulki 0,25 lub 0,28 g rozwiązują więcej, niż się wydaje.</li><li><b>Gumka hop-up i nub.</b> Większy zasięg i lepsze skupienie.</li><li><b>Kompresja.</b> Dysza, głowica cylindra i tłok muszą dobrze uszczelniać. Gdy przepuszczają, każda kulka wylatuje inaczej.</li><li><b>Lufa wewnętrzna.</b> Gdy hop-up już działa jak trzeba. Wcześniej prawie jej nie poczujesz.</li><li><b>Mosfet i bateria.</b> Szybszy spust i chronione styki.</li><li><b>Silnik.</b> Jeśli chcesz żywszego semi.</li><li><b>Sprężyna.</b> Tylko gdy pole pozwala na większą moc, a reszta to wytrzyma.</li></ol><p>Inne poradniki stawiają silnik lub baterię wcześniej. Zależy, czy chcesz zasięgu, czy szybszej reakcji spustu. Co do sprężyny jest większa zgoda.</p>"
   ],
   [
    "Dlaczego sprężyna na końcu",
    "<p>Twardsza sprężyna obciąża tłok, zębatki, silnik i obudowę gearboxa. To, co było na granicy, pęka. Większość pól ogranicza dżule, więc możesz skończyć z bardziej awaryjną repliką, której nie wolno ci używać.</p>"
   ],
   [
    "Co zmienia każda część",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Chcę…</th><th scope=\"col\">Wymień</th></tr></thead><tbody><tr><th scope=\"row\">Większego zasięgu</th><td>Gumkę i kulki na cięższe</td></tr><tr><th scope=\"row\">Lepszego skupienia</th><td>Hop-up, kompresję i lufę</td></tr><tr><th scope=\"row\">Szybszego spustu</th><td>Mosfet, baterię i silnik</td></tr><tr><th scope=\"row\">Większej szybkostrzelności</th><td>Silnik i zębatki, z mocniejszym tłokiem</td></tr><tr><th scope=\"row\">Dłuższej żywotności</th><td>Shimming i smar</td></tr></tbody></table></div>"
   ],
   [
    "Jak uniknąć kłopotów",
    "<ul><li>Wymieniaj po jednej części i sprawdzaj.</li><li>Zapisuj dżule przed i po, z tą samą kulką.</li><li>Rób zdjęcia przy rozbieraniu.</li><li>Sprawdź, czy część pasuje do twojego gearboxa, bo V2 i V3 nie mają wszystkiego wspólnego. Zobacz <a href=\"@compatibles/gearbox-v2/\">części V2</a> i <a href=\"@compatibles/gearbox-v3/\">części V3</a>.</li><li>Zsumuj wydatki. Czasem lepsza replika wychodzi taniej.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Jakie jest najlepsze pierwsze ulepszenie AEG?",
    "Gumka hop-up. Jest tania i poprawia zasięg oraz skupienie."
   ],
   [
    "Czy lufa precyzyjna zwiększa zasięg?",
    "Niewiele. Zasięg zależy głównie od hop-upa i wagi kulki. Lufa pomaga, żeby strzały były bliżej siebie."
   ],
   [
    "Jaką sprężynę założyć?",
    "Zależy od repliki i limitu twojego pola. Najpierw zmierz moc z kulką, której używasz, i zwiększaj ją stopniowo."
   ]
  ],
  "nota": "Kolejność to nasza opinia, porównana ze źródłami."
 },
 "montar-dmr-airsoft": {
  "corto": "Baza, zasady pola i co wymienić",
  "titulo": "Jak złożyć DMR do ASG: baza, zasady i ulepszenia",
  "h1": "Jak złożyć DMR do ASG",
  "desc": "Jak złożyć DMR do ASG: jaką bazę wybrać, jakie zasady ustalają pola, w jakiej kolejności ulepszać oraz jaka optyka i kulki pasują.",
  "lead": "DMR to karabin samopowtarzalny ustawiony tak, by sięgał dalej niż szturmowy. Zanim coś kupisz, poproś swoje pole o trzy rzeczy na piśmie: limit dżuli dla DMR, minimalną odległość strzału i czy ogień ciągły musi być zablokowany.",
  "s": [
   [
    "Gdzie się mieści",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">Szturmowy</th><th scope=\"col\">DMR</th><th scope=\"col\">Snajperka</th></tr></thead><tbody><tr><th scope=\"row\">Tryb ognia</th><td>Semi i auto</td><td>Tylko semi</td><td>Czterotakt</td></tr><tr><th scope=\"row\">Dozwolona moc</th><td>Najniższa</td><td>Pomiędzy</td><td>Najwyższa</td></tr><tr><th scope=\"row\">Minimalna odległość</th><td>Mała lub żadna</td><td>Zwykle tak</td><td>Największa</td></tr><tr><th scope=\"row\">Tempo</th><td>Stały</td><td>Szybkie pojedyncze strzały</td><td>Bardzo wolny</td></tr></tbody></table></div><p>Dla orientacji: jeden z brytyjskich graczy podaje limity 1,48, 1,64 lub 1,88 dżula zależnie od pola, z minimalną odległością 20 lub 30 metrów. Na twoim polu może być inaczej.</p>"
   ],
   [
    "Wybór bazy",
    "<ul><li><b>Platforma.</b> SR25, M14 lub M4 z długą lufą to typowe wybory. Niektóre pola wymagają kopii prawdziwego DMR albo minimalnej długości.</li><li><b>Części.</b> SR25 mają własne magazynki i części, a do M4 łatwiej wszystko dostać. Zobacz <a href=\"@compatibles/sr25-gg/\">części do G&amp;G SR25</a>.</li><li><b>Spust.</b> Będziesz strzelać tylko pojedynczo, więc reakcja dużo znaczy. Pomaga elektroniczny mosfet.</li></ul><p>Przejrzyj <a href=\"@c/dmr-y-francotirador/\">DMR i snajperki</a>.</p>"
   ],
   [
    "Kolejność ulepszeń",
    "<ol><li>Hop-up: gumka, nub i komora, która się nie rusza. Razem z lufą robi większość roboty na dystansie.</li><li>Kulki 0,30 g lub cięższe, tak ciężkie, jak uniesie twój hop-up. Prawne maksimum w Hiszpanii to 0,45 g.</li><li>Szczelna kompresja, żeby strzały były równe.</li><li>Dobra lufa wewnętrzna, dobrze wycentrowana.</li><li>Spust: mosfet i silnik high torque.</li><li>Sprężyna, jeśli pole pozwala, a gearbox jest wzmocniony.</li></ol>"
   ],
   [
    "Mierz własną kulką",
    "<p>Niektóre repliki dają więcej dżuli z ciężkimi kulkami niż z 0,20 g. Sprawdź na chrono tę, którą będziesz grać, i policz dżule dla tej wagi.</p>"
   ],
   [
    "W grze",
    "<ul><li>Luneta zmienna o małym powiększeniu jest lepsza niż mocna stała. Więcej w poradniku <a href=\"@guias/mira-para-airsoft/\">jaką optykę wybrać</a>.</li><li>Noś pistolet. Jeśli ktoś jest bliżej niż twoja minimalna odległość, nie strzelaj do niego z DMR.</li><li>Po paru strzałach zmień miejsce. Mogą cię usłyszeć.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Co znaczy DMR?",
    "Designated marksman rifle, broń strzelca wyborowego, który porusza się z drużyną."
   ],
   [
    "Czy DMR strzela dalej niż M4?",
    "Dobrze złożony tak, ale nie dwa razy dalej. Jego zaleta to celny pierwszy strzał tam, gdzie M4 zaczyna mieć rozrzut."
   ],
   [
    "Czy to dobra pierwsza replika?",
    "Nie polecamy. Zwykły karabinek działa na każdym polu i pokaże ci, czego ci brakuje, zanim wydasz pieniądze."
   ]
  ]
 },
 "mira-para-airsoft": {
  "corto": "Kolimator, powiększalnik czy luneta zmienna i jak ją chronić",
  "titulo": "Jaka optyka do ASG: kolimator, LPVO czy luneta?",
  "h1": "Jaką optykę wybrać do ASG?",
  "desc": "Kolimator, powiększalnik, LPVO czy mocna luneta w ASG: co pasuje do twojej gry, jak to wyzerować i jak chronić soczewkę.",
  "lead": "Kolimator bez powiększenia pasuje prawie każdemu. Powiększenie pomaga zobaczyć, czy trafiasz, ale kulka nie poleci dalej. Zawsze zakładaj osłonę przed soczewkę.",
  "s": [
   [
    "Według stylu gry",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Optyka</th><th scope=\"col\">Dobra do</th><th scope=\"col\">Wada</th></tr></thead><tbody><tr><th scope=\"row\">Otwarty kolimator</th><td>CQB i szybka gra</td><td>Bardziej odsłonięta soczewka</td></tr><tr><th scope=\"row\">Kolimator tubowy</th><td>Las, ogólne zastosowanie</td><td>Mniejsze okienko</td></tr><tr><th scope=\"row\">Kolimator z powiększalnikiem</th><td>Bliski i średni dystans na zmianę</td><td>Waga i koszt dwóch rzeczy</td></tr><tr><th scope=\"row\">Zmienna (LPVO 1-4x, 1-6x)</th><td>DMR i otwarte pola</td><td>Cięższa, wolniej się celuje</td></tr><tr><th scope=\"row\">Mocna luneta</th><td>Snajperki</td><td>Z bliska bezużyteczna</td></tr></tbody></table></div><p>Przejrzyj <a href=\"@c/miras-y-opticas/\">optykę i celowniki</a>.</p>"
   ],
   [
    "Chroń soczewkę",
    "<p>Kulka z bliska rozbija szkło. Osłonę z poliwęglanu przykręca się do szyny przed optyką i kosztuje niewiele. Sprawdź, czy zakrywa całą soczewkę, jest na dobrej wysokości i nie zniekształca obrazu, zwłaszcza z powiększalnikiem.</p>"
   ],
   [
    "Zerowanie",
    "<ol><li>Najpierw ustaw hop-up. Jeśli zmienisz go później, trzeba będzie zerować od nowa.</li><li>Oprzyj replikę i ustaw cel w odległości, z której zwykle strzelasz, na przykład 25 lub 30 metrów.</li><li>Strzel pięć kulek pojedynczo i patrz na skupienie, a nie na jedną kulkę.</li><li>Kręć pokrętłami w stronę, w którą ma się przesunąć trafienie. Strzałki pokazują kierunek.</li><li>Powtarzaj, aż się zgodzą.</li></ol>"
   ],
   [
    "Zanim kupisz",
    "<ul><li><b>Szyna:</b> większość pasuje na szynę Picatinny 20 mm. Jeśli twoja replika jej nie ma, potrzebujesz montażu.</li><li><b>Wysokość:</b> w masce trudno opuścić twarz. Pomaga wysoki montaż.</li><li><b>Baterie:</b> sprawdź typ i noś zapasową.</li><li><b>Cena:</b> optyka w ASG obrywa kulkami i błotem. Na początek wystarczy przyzwoita kopia.</li></ul>"
   ],
   [
    "Lasery",
    "<p>Laser prędzej czy później trafia komuś w oczy. Wiele pól ich zabrania, więc zapytaj, zanim go założysz.</p>"
   ]
  ],
  "faq": [
   [
    "Ile powiększenia potrzebuję?",
    "Do gry szturmowej żadnego. Do DMR wystarczy od 1 do 4x."
   ],
   [
    "Czy mogę użyć optyki ASG na prawdziwej broni?",
    "Nie licz na to. Tanie kopie nie są zrobione na odrzut."
   ],
   [
    "Dlaczego kulki nie trafiają tam, gdzie kropka?",
    "Optyka nie jest wyzerowana, hop-up jest źle ustawiony albo jesteś w innej odległości. Optyka siedzi kilka centymetrów nad lufą i z bliska to widać."
   ]
  ]
 },
 "equipo-airsoft-chaleco-walkie": {
  "corto": "Co kupić najpierw, co może poczekać i które radia są legalne",
  "titulo": "Sprzęt do ASG: kamizelka, rękawice, hełm i radio",
  "h1": "Sprzęt do ASG: co kupić i w jakiej kolejności",
  "desc": "Jaki sprzęt do ASG kupić najpierw: ochrona, buty, ładownice, hełm i radio. Pas, chest rig czy plate carrier oraz jakich radiostacji używać w Hiszpanii.",
  "lead": "Najpierw kup to, co cię chroni, potem coś na magazynki, a potem resztę. Gogle, dolna maska, buty, rękawice i pas z dwiema ładownicami wystarczą, żeby grać wygodnie.",
  "s": [
   [
    "Po kolei",
    "<ol><li><b>Ochrona:</b> <a href=\"@c/gafas-y-mascaras/\">gogle</a> i coś na usta.</li><li><b>Buty i rękawice.</b></li><li><b>Ładownice</b> na pasie lub kamizelce.</li><li><b>Pokrowiec na replikę.</b> Potrzebujesz go, żeby <a href=\"@guias/transportar-replica-airsoft/\">przewozić replikę</a>.</li><li><b>Radio,</b> jeśli grasz w drużynie.</li><li><b>Hełm, nakolanniki i plecak,</b> zależnie od pola.</li></ol>"
   ],
   [
    "Pas, chest rig czy plate carrier",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">Pas</th><th scope=\"col\">Chest rig</th><th scope=\"col\">Plate carrier</th></tr></thead><tbody><tr><th scope=\"row\">Waga</th><td>Bardzo mała</td><td>Lekki</td><td>Dość ciężki</td></tr><tr><th scope=\"row\">Ciepło</th><td>Bez problemu</td><td>Trochę</td><td>Latem dużo</td></tr><tr><th scope=\"row\">Pojemność</th><td>Od 2 do 4 magazynków</td><td>Od 4 do 8</td><td>Ile chcesz</td></tr><tr><th scope=\"row\">Za</th><td>Początkujący i CQB</td><td>Las</td><td>Milsim i wygląd</td></tr></tbody></table></div><p>Płyty do ASG są z pianki lub plastiku i nie zatrzymają niczego prawdziwego. Jeśli wygląd cię nie interesuje, chest rig robi to samo i mniej grzeje. Zobacz <a href=\"@c/chalecos-cinturones-y-portacargadores/\">kamizelki i pasy</a>.</p>"
   ],
   [
    "Czy potrzebujesz hełmu?",
    "<p>Z powodu kulek nie. Przy niskich sufitach, gałęziach i schodach może być inaczej. Przydaje się też do kamery lub słuchawek. Sprawdź, czy pasuje razem z goglami. Tu są <a href=\"@c/cascos/\">hełmy z katalogu</a>.</p>"
   ],
   [
    "Legalne radia w Hiszpanii",
    "<p>Radia PMR446 można używać swobodnie, bez licencji. Mają 16 kanałów między 446,0 a 446,2 MHz, na pole aż nadto.</p><p>Uważaj na radia, w których można ustawić dowolną częstotliwość. Od 2024 roku hiszpański rząd kontroluje urządzenia nadające poza dozwolonymi pasmami, bo zakłócają inne służby. Kup takie z oznaczeniem PMR446 i znakiem CE.</p><p>W radiu powiedz, kogo wywołujesz, kim jesteś, gdzie jest kontakt i ilu ich jest. Potem puść przycisk. Zobacz <a href=\"@c/comunicaciones/\">łączność</a>.</p>"
   ],
   [
    "Co może poczekać",
    "<ul><li>Markowy kamuflaż. Wystarczą stare ubrania w zgaszonych kolorach.</li><li>Granaty i dymy. Wiele pól je ogranicza, więc najpierw zapytaj.</li><li>Dodatki do repliki, które tylko dodają wagi.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Czy w Hiszpanii potrzebuję licencji na radio do ASG?",
    "Na PMR446 nie. Inne pasma wymagają zezwolenia lub licencji krótkofalarskiej, a z nią możesz rozmawiać tylko z innymi licencjonowanymi osobami."
   ],
   [
    "Od jakiej kamizelki zacząć?",
    "Od pasa z dwiema ładownicami lub prostego chest riga. Zagraj parę razy, zanim kupisz plate carrier."
   ],
   [
    "Jaki kamuflaż jest najlepszy?",
    "Taki, który przypomina twoje pole. Pozostawanie w bezruchu pomaga bardziej niż wzór."
   ]
  ],
  "nota": "Kolejność i porównanie to nasza opinia jako graczy."
 },
 "consejos-cqb-airsoft": {
  "corto": "Rogi, drzwi i rozmowa z drużyną",
  "titulo": "Porady CQB w ASG: jak lepiej grać w budynkach",
  "h1": "CQB w ASG: rogi, drzwi i praca zespołowa",
  "desc": "Porady CQB do ASG: jak brać róg, wejść do pokoju, poruszać się z drużyną i mówić, co widzisz.",
  "lead": "Na rogach idź powoli, przez otwarte miejsca szybko i cały czas rozmawiaj z partnerem. W budynkach zgranie wygrywa częściej niż celność.",
  "s": [
   [
    "Rogi",
    "<p>Odsuń się od ściany i otwieraj kąt po trochu, po półkolu, z repliką podążającą za wzrokiem. Widzisz każdą część pokoju, zanim ktoś zobaczy cię całego. Po angielsku nazywa się to „slicing the pie”.</p><ul><li>Nie wystawiaj lufy za framugę, bo cię zdradza.</li><li>Pokaż głowę i replikę, a bark i stopę trzymaj w środku.</li><li>Zmieniaj wysokość. Jeśli widzieli cię na stojąco, wyjrzyj znowu z przysiadu.</li></ul>"
   ],
   [
    "Wejście do pokoju",
    "<ol><li>Sprawdź z zewnątrz wszystko, co się da.</li><li>Przed wejściem ustalcie, kto bierze którą stronę.</li><li>Wchodźcie blisko siebie i nie zatrzymujcie się w drzwiach.</li><li>Każdy sprawdza najpierw swój róg, potem środek.</li><li>Powiedz „czysto”, gdy jest czysto.</li></ol>"
   ],
   [
    "Ruch w parach",
    "<p>Jedna osoba osłania, druga idzie do następnej osłony, potem zmiana. Korytarze przecinajcie szybko i pojedynczo. Nie przeładowujcie oboje naraz.</p>"
   ],
   [
    "Co mówić",
    "<ul><li><b>Kontakt:</b> „Dwóch, prawe okno.”</li><li><b>Przeładowuję:</b> żeby ktoś cię osłaniał.</li><li><b>Ruszam:</b> żeby nie strzeliła do ciebie własna drużyna.</li><li><b>Za tobą:</b> gdy przechodzisz komuś za plecami.</li></ul><p>Gdy przeciwnicy są blisko, używajcie znaków ręką ustalonych wcześniej.</p>"
   ],
   [
    "Bezpieczeństwo z bliska",
    "<ul><li>Osłoń usta, uszy i szyję. Trafienie z trzech metrów czuć.</li><li>Strzelaj pojedynczo, jeśli pole tego wymaga. W budynkach wiele wymaga.</li><li>Nie strzelaj na ślepo nad ścianą, bo nie widzisz, kogo trafiasz.</li><li>Jeśli zajdziesz kogoś od tyłu, a na polu działa poddanie, zaproponuj je.</li><li>Na schodach się nie biega.</li></ul>"
   ],
   [
    "Ćwiczenie w domu",
    "<p>Nasz <a href=\"@tiro-en-seco/\">trener strzelania na sucho</a> ma dom w 3D na telewizor. Używaj go z rozładowaną repliką i bez magazynka.</p>"
   ]
  ],
  "faq": [
   [
    "Jaka replika jest najlepsza do CQB?",
    "Coś krótkiego i lekkiego: pistolet maszynowy, krótka M4 albo pistolet. Zapytaj o limit dżuli, w budynkach często jest niższy."
   ],
   [
    "Co to jest „slicing the pie”?",
    "Otwieranie kąta na rogu po trochu, tak żeby widzieć pokój częściami i się nie odsłaniać."
   ],
   [
    "Czy do CQB potrzebuję maski na całą twarz?",
    "To najlepszy wybór, a niektóre pola jej wymagają. Załóż przynajmniej szczelne gogle i dolną maskę."
   ]
  ]
 },
 "comprar-replica-airsoft-segunda-mano": {
  "corto": "Co sprawdzić, o co zapytać i jakie dokumenty są potrzebne",
  "titulo": "Kupno używanej repliki ASG: co sprawdzić",
  "h1": "Kupno używanej repliki ASG",
  "desc": "Co sprawdzić przed kupnem używanej repliki ASG: pytania do sprzedawcy, próba z baterią i chrono, dokumenty w Hiszpanii i sygnały ostrzegawcze.",
  "lead": "Spotkajcie się osobiście, zobacz, jak strzela, i nie płać bez faktury i dokumentów. Czysty wygląd nic nie mówi o gearboxie.",
  "s": [
   [
    "Zapytaj przed spotkaniem",
    "<ul><li>Dokładna marka i model, ze zdjęciem numeru seryjnego.</li><li>Ile ma lat i jak dużo jej używano.</li><li>Które części wymieniono i kto to zrobił.</li><li>Ile ma dżuli i z jaką kulką.</li><li>Co jest w zestawie: magazynki, bateria, pudełko.</li><li>Film, na którym strzela w semi i auto.</li></ul>"
   ],
   [
    "Sprawdź osobiście",
    "<ol><li><b>Z zewnątrz:</b> luzy, pęknięcia korpusu, wyrobione śruby.</li><li><b>Wtyczka:</b> jeśli jest czarna, iskrzyła.</li><li><b>Semi:</b> dziesięć pojedynczych strzałów. Brak strzału lub podwójny oznacza kłopoty.</li><li><b>Dźwięk:</b> równy, bez zgrzytów.</li><li><b>Hop-up:</b> kulka powinna iść w górę i w dół, gdy go regulujesz.</li><li><b>Chrono,</b> jeśli jest: wyniki powinny być podobne.</li><li><b>Magazynki:</b> sprawdź, czy wszystkie podają.</li></ol><p>Weź własną naładowaną baterię i kulki. Przy gazowej napełnij magazynek i poczekaj kilka minut, czy nie przepuszcza.</p>"
   ],
   [
    "Dokumenty w Hiszpanii",
    "<p>Poproś o oryginalną fakturę i dokumenty z kategorią. Będą potrzebne do karty. Spiszcie prostą umowę z danymi obu stron, numerem seryjnym i datą. Jeśli replika była na karcie sprzedawcy, trzeba będzie ją wykreślić w jego urzędzie gminy.</p>"
   ],
   [
    "Ile zapłacić",
    "<p>Najpierw sprawdź dzisiejszą cenę nowej. Ulepszenia nie trzymają wartości: części za 100 € nie dodają 100 €. Jeśli nowa kosztuje tylko trochę więcej, kup nową i masz gwarancję.</p>"
   ],
   [
    "Odpuść, jeśli",
    "<ul><li>Cena jest za dobra i ktoś cię pogania.</li><li>Przyjmują tylko przedpłatę bez ochrony kupującego.</li><li>Zdjęcia pochodzą ze sklepu.</li><li>„Działa, tylko dziś nie mam baterii.”</li><li>Nie umieją wyjaśnić braku faktury.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Czy warto kupić używaną replikę ASG?",
    "Tak, jeśli możesz ją sprawdzić i jest wyraźnie tańsza od nowej. Nie polecamy kupowania na odległość bez sprawdzenia."
   ],
   [
    "Czy w Hiszpanii zarejestruję replikę bez faktury?",
    "Zależy od urzędu gminy. Zapytaj przed zakupem, bo wiele urzędów chce ją zobaczyć."
   ],
   [
    "Które repliki starzeją się najlepiej?",
    "Te z łatwo dostępnymi częściami, jak M4 i AK z gearboxem V2 lub V3. Jeśli coś pęknie, znajdziesz część."
   ]
  ]
 },
 "glosario-airsoft": {
  "corto": "AEG, GBB, MED, hop-up i inne słowa z pola",
  "titulo": "Słowniczek ASG: co znaczy każdy termin",
  "h1": "Słowniczek ASG",
  "desc": "Co znaczą AEG, GBB, HPA, hop-up, FPS, dżule, MED, mosfet, gearbox, respawn i inne terminy ASG, każdy w jednym zdaniu.",
  "lead": "Słowa, które najczęściej usłyszysz na polu i zobaczysz w kartach technicznych, każde w jednym zdaniu.",
  "s": [
   [
    "Rodzaje replik",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Termin</th><th scope=\"col\">Znaczenie</th></tr></thead><tbody><tr><th scope=\"row\">AEG</th><td>Replika elektryczna z baterią i silnikiem</td></tr><tr><th scope=\"row\">AEP</th><td>Pistolet elektryczny</td></tr><tr><th scope=\"row\">GBB</th><td>Gazowy blowback: rusza się zamek</td></tr><tr><th scope=\"row\">NBB</th><td>Gazowa, bez blowbacku</td></tr><tr><th scope=\"row\">GBBR</th><td>Karabinek z gazowym blowbackiem</td></tr><tr><th scope=\"row\">HPA</th><td>Działa na powietrze z butli. Więcej w poradniku <a href=\"@guias/hpa-airsoft-que-es/\">HPA</a></td></tr><tr><th scope=\"row\">DMR</th><td>Karabin samopowtarzalny na średni dystans. Więcej w poradniku <a href=\"@guias/montar-dmr-airsoft/\">jak go złożyć</a></td></tr></tbody></table></div>"
   ],
   [
    "Moc i strzelanie",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Termin</th><th scope=\"col\">Znaczenie</th></tr></thead><tbody><tr><th scope=\"row\">FPS</th><td>Prędkość kulki w stopach na sekundę</td></tr><tr><th scope=\"row\">Dżule</th><td>Energia kulki, która uwzględnia jej wagę</td></tr><tr><th scope=\"row\">Chrono</th><td>Urządzenie, które mierzy FPS</td></tr><tr><th scope=\"row\">Joule creep</th><td>Gdy cięższa kulka daje więcej dżuli</td></tr><tr><th scope=\"row\">RPS</th><td>Kulki na sekundę w ogniu ciągłym</td></tr><tr><th scope=\"row\">Hop-up</th><td>Gumka, która nadaje kulce rotację, żeby leciała dalej</td></tr><tr><th scope=\"row\">MED</th><td>Minimalna odległość strzału: bliżej strzelać nie wolno</td></tr></tbody></table></div>"
   ],
   [
    "Wnętrze repliki",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Termin</th><th scope=\"col\">Znaczenie</th></tr></thead><tbody><tr><th scope=\"row\">Gearbox</th><td>Obudowa z zębatkami, tłokiem i sprężyną</td></tr><tr><th scope=\"row\">V2 i V3</th><td>Dwa najczęstsze rozmiary: V2 w M4, V3 w AK</td></tr><tr><th scope=\"row\">Bucking</th><td>Gumka hop-up</td></tr><tr><th scope=\"row\">Nub</th><td>Element, który ją dociska</td></tr><tr><th scope=\"row\">Dysza (nozzle)</th><td>Rurka, która podaje kulkę i uszczelnia powietrze</td></tr><tr><th scope=\"row\">Mosfet</th><td>Płytka, która chroni spust i przyspiesza reakcję</td></tr><tr><th scope=\"row\">Shimming</th><td>Ustawianie zębatek cienkimi podkładkami</td></tr></tbody></table></div>"
   ],
   [
    "Magazynki",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Termin</th><th scope=\"col\">Znaczenie</th></tr></thead><tbody><tr><th scope=\"row\">Low-cap i real-cap</th><td>Mało kulek, jak w prawdziwej broni</td></tr><tr><th scope=\"row\">Mid-cap</th><td>Mniej więcej 100–150 kulek, bez kółka i bez grzechotania</td></tr><tr><th scope=\"row\">Hi-cap</th><td>Setki kulek, z kółkiem do nakręcania</td></tr></tbody></table></div>"
   ],
   [
    "Na polu",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Termin</th><th scope=\"col\">Znaczenie</th></tr></thead><tbody><tr><th scope=\"row\">Strefa bezpieczna</th><td>Nie strzela się i można zdjąć gogle</td></tr><tr><th scope=\"row\">Respawn</th><td>Miejsce, z którego wracasz do gry po trafieniu</td></tr><tr><th scope=\"row\">Highlander</th><td>Ktoś, kto nie przyznaje się do trafień. Nikt nie chce tak się nazywać</td></tr><tr><th scope=\"row\">Friendly fire</th><td>Trafienie swojego. Liczy się</td></tr><tr><th scope=\"row\">CQB</th><td>Gra w budynku lub na bardzo krótkim dystansie</td></tr><tr><th scope=\"row\">Milsim</th><td>Długa gra w wojskowej oprawie</td></tr><tr><th scope=\"row\">Loadout</th><td>Cały sprzęt, który masz na sobie</td></tr></tbody></table></div>"
   ]
  ],
  "faq": [
   [
    "Co oznacza AEG?",
    "Automatic electric gun: replika, która działa na baterię."
   ],
   [
    "Jaka jest różnica między FPS a dżulami?",
    "FPS mierzą prędkość, a dżule energię. Dwie repliki z tymi samymi FPS dają różne dżule przy kulkach o różnej wadze."
   ],
   [
    "Kto to jest highlander w ASG?",
    "Gracz, który nie przyznaje się do trafienia, jak nieśmiertelny z filmu."
   ]
  ]
 },
 "duele-el-airsoft": {
  "corto": "Jak bardzo szczypie, gdzie boli najbardziej i co założyć",
  "titulo": "Czy ASG boli? Co czuć i co założyć",
  "h1": "Czy ASG boli? Gdzie szczypie najbardziej i co założyć",
  "desc": "Trafienie w ASG przypomina uszczypnięcie, a ubranie przejmuje większość. Gdzie boli najbardziej, ile energii traci kulka z odległością i co zawsze chronić.",
  "lead": "Trochę szczypie. Zwykłe trafienie przypomina uszczypnięcie albo strzał z gumki, a przez ubranie możesz go prawie nie poczuć. Z bliska na gołej skórze boli i może zostawić ślad. Prawdziwe zagrożenie dotyczy oczu.",
  "s": [
   [
    "Od czego to zależy",
    "<ul><li><b>Odległość.</b> Zmienia najwięcej. Kulki ważą bardzo mało i powietrze szybko je hamuje.</li><li><b>Ubranie.</b> Bluza zabiera większość bólu.</li><li><b>Miejsce trafienia.</b> Szyja, dłonie, uszy i twarz bolą dużo bardziej niż ręka czy noga.</li><li><b>Dżule.</b> Więcej energii boli bardziej, dlatego pola mierzą każdą replikę przed grą.</li></ul>"
   ],
   [
    "Ile energii traci kulka",
    "<p>Policzyliśmy, ile energii zostaje w kulce, która wylatuje z lufy z 1 dżulem:</p><div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Kulka</th><th scope=\"col\">Na 5 m</th><th scope=\"col\">Na 10 m</th><th scope=\"col\">Na 20 m</th><th scope=\"col\">Na 30 m</th></tr></thead><tbody><tr><th scope=\"row\">0,20 g</th><td>0,68 J</td><td>0,47 J</td><td>0,22 J</td><td>0,10 J</td></tr><tr><th scope=\"row\">0,25 g</th><td>0,74 J</td><td>0,54 J</td><td>0,29 J</td><td>0,16 J</td></tr><tr><th scope=\"row\">0,28 g</th><td>0,76 J</td><td>0,58 J</td><td>0,34 J</td><td>0,19 J</td></tr></tbody></table></div><p>Na 20 metrach dociera do ciebie najwyżej jedna trzecia energii. To szacunek bez wiatru i hop-upa, ale pokazuje, dlaczego strzał z daleka ledwo czuć, a z dwóch metrów już tak.</p>"
   ],
   [
    "Po co są minimalne odległości",
    "<p>Wiele pól ustala minimalną odległość dla mocniejszych replik. Często to od 15 do 25 metrów dla DMR i od 20 do 30 dla snajperki, ale liczy się zasada twojego pola. Jeśli ktoś jest bliżej, użyj pistoletu albo poczekaj.</p><p>W niektórych miejscach możesz też wyeliminować kogoś z przyłożenia, mówiąc „bang” zamiast strzelać. Zapytaj, czy u ciebie też.</p>"
   ],
   [
    "Zawsze chroń oczy",
    "<p>W obserwacji 26 osób z urazami oczu po ASG większość wróciła do zdrowia, ale u trzech pojawiła się zaćma, której nie było przy pierwszym badaniu. W innym badaniu, obejmującym osiem lat, nikt z rannych nie miał ochrony.</p><ul><li>Noś szczelne gogle lub maskę do ASG, aż wrócisz do strefy bezpiecznej.</li><li>Jeśli dostaniesz w oko, jedź na SOR, nawet gdy dobrze widzisz.</li><li>Nigdy nie celuj w kogoś bez gogli, nawet z rozładowanej repliki.</li></ul><p>Zobacz <a href=\"@c/gafas-y-mascaras/\">gogle i maski</a> w katalogu.</p>"
   ],
   [
    "Co założyć, żeby mniej szczypało",
    "<ul><li><b>Usta:</b> dolna maska. Przez siatkę dobrze się oddycha, ale gdy kulka się rozbije, mogą przejść odłamki. Sztywna lepiej chroni zęby.</li><li><b>Szyja:</b> komin lub arafatka.</li><li><b>Dłonie:</b> rękawice. Palce to jedno z najgorszych miejsc na trafienie.</li><li><b>Ciało:</b> długie rękawy i spodnie, lekko luźne.</li></ul><p>Nie przesadzaj z warstwami. Jeśli nie czujesz trafień, nie będziesz ich zgłaszać.</p>"
   ]
  ],
  "faq": [
   [
    "Czy ASG boli bardziej niż paintball?",
    "Zwykle bardziej boli paintball. Jego kulka jest dużo cięższa, niesie więcej energii i zostawia większe siniaki."
   ],
   [
    "Czy kulki ASG zostawiają ślady?",
    "Czasem. Z bliska na gołej skórze może powstać pręga lub mały siniak. Przez ubranie to rzadkość."
   ],
   [
    "Czy kulka może złamać ząb?",
    "Tak, zwłaszcza z bliska. Osłoń usta, nawet jeśli pole wymaga tylko gogli."
   ],
   [
    "Czy ASG jest niebezpieczne dla dzieci?",
    "Poważne ryzyko dotyczy oczu, tak samo jak u dorosłych. Zapytaj pole o minimalny wiek i nie pozwalaj im grać bez szczelnych gogli i osłoniętych ust."
   ]
  ],
  "nota": "To nie jest porada medyczna. Jeśli dostaniesz w oko, jedź na SOR."
 },
 "mejorar-precision-airsoft": {
  "corto": "Lufa 6.01 czy 6.03, gumka, kulki i jak to sprawdzić",
  "titulo": "Jak poprawić celność repliki ASG: 6.01 czy 6.03?",
  "h1": "Lepsza celność: kulki, gumka i lufa 6.01 lub 6.03",
  "desc": "Co naprawdę poprawia celność repliki ASG, czy warto kupić lufę 6.01 lub 6.03 i prosty domowy test, który pokaże, co nie gra w twojej.",
  "lead": "Wyczyść lufę, używaj dobrych kulek i sprawdź gumkę hop-up, zanim kupisz lufę. Jeśli ją wymieniasz, weź 6.03: 6.01 poprawia bardzo niewiele i częściej się zacina.",
  "s": [
   [
    "Najpierw zmierz skupienie",
    "<p>Bez próby przed i po nie dowiesz się, czy część pomogła. To dziesięć minut:</p><ol><li>Ustaw duży karton 20 metrów dalej, w bezpiecznym miejscu bez wiatru, i załóż gogle.</li><li>Oprzyj replikę na plecaku i ustaw hop-up.</li><li>Strzel dziesięć kulek pojedynczo, zawsze celując w ten sam punkt.</li><li>Zmierz odległość między dwoma najdalszymi trafieniami i zapisz ją.</li><li>Powtórz to jeszcze dwa razy. Jedno skupienie może być szczęściem.</li></ol>"
   ],
   [
    "Co mówi karton",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Co widzisz</th><th scope=\"col\">Sprawdź najpierw</th></tr></thead><tbody><tr><th scope=\"row\">Ciasno, ale obok środka</th><td>Celownik. Replika jest w porządku</td></tr><tr><th scope=\"row\">Wszystko ucieka w tę samą stronę</th><td>Gumka nie na środku lub skręcony hop-up</td></tr><tr><th scope=\"row\">Jedne idą w górę, inne w dół</th><td>Zużyta lub brudna gumka albo nieszczelności</td></tr><tr><th scope=\"row\">Zwykle ciasno, czasem jedna szalona</th><td>Złe kulki lub brudna lufa</td></tr><tr><th scope=\"row\">Gorzej niż parę miesięcy temu</th><td>Wyczyść, potem sprawdź gumkę</td></tr></tbody></table></div>"
   ],
   [
    "Na co wydać najpierw",
    "<ol><li><b>Czyszczenie.</b> Przeciągnij wycior z suchą szmatką. Nie dawaj silikonu na gumkę, bo musi chwytać kulkę.</li><li><b>Kulki.</b> Okrągłe, bez szwów, znanej marki. Porównaj dwie wagi.</li><li><b>Gumka hop-up.</b> To ona nadaje kulce rotację. Miękka do normalnej mocy i na zimno, twardsza do DMR i snajperek.</li><li><b>Żadnych luzów.</b> Jeśli lufa wewnętrzna rusza się w zewnętrznej, każdy strzał idzie inaczej. Czasem pomaga kawałek taśmy.</li><li><b>Lufa wewnętrzna.</b> Ostatnia na liście.</li></ol><p>Części są w dziale <a href=\"@c/hop-up-y-canones-internos/\">hop-up i lufy wewnętrzne</a>.</p>"
   ],
   [
    "Lufa 6.01 czy 6.03?",
    "<p>Liczba to średnica wewnętrzna w milimetrach. Kulka ma około 5,95 mm, więc zmienia się szczelina wokół niej:</p><div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Lufa</th><th scope=\"col\">Szczelina</th><th scope=\"col\">Dla kogo</th></tr></thead><tbody><tr><th scope=\"row\">6.05 lub więcej</th><td>0,10 mm</td><td>Częsta w fabrycznych replikach. Przyjmie prawie każdą kulkę</td></tr><tr><th scope=\"row\">6.03</th><td>0,08 mm</td><td>Prawie wszyscy</td></tr><tr><th scope=\"row\">6.01</th><td>0,06 mm</td><td>Gracze z bardzo dobrymi kulkami, którzy często czyszczą</td></tr></tbody></table></div><p>Fox Airsoft, sklep, który sprzedaje obie, nazywa zysk z 6.03 na 6.01 marginalnym i większości poleca 6.03. Testy na forach wskazują w obie strony, a kilku graczy mówi, że wykończenie lufy liczy się bardziej niż te dwie setne.</p>"
   ],
   [
    "A dłuższa lufa?",
    "<p>Nie znaleźliśmy solidnego testu, który pokazuje, że dłuższa lufa daje lepsze skupienie. Musi też pasować do ilości powietrza z cylindra, a zbyt długa może odebrać moc. Jeśli zależy ci na celności, zostaw fabryczną długość.</p>"
   ],
   [
    "Czego część nie naprawi",
    "<p>Nowa lufa nie zrekompensuje wiatru ani szarpnięcia spustu. Ćwiczenie postawy i spustu nic nie kosztuje, a ćwiczenia są w <a href=\"@tiro-en-seco/\">treningu na sucho</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Która lufa jest lepsza, 6.01 czy 6.03?",
    "Dla większości graczy 6.03. 6.01 poprawia bardzo niewiele, wymaga bardzo dobrych kulek i łatwiej się zacina."
   ],
   [
    "Czy lufa precyzyjna zwiększa zasięg?",
    "Bardzo niewiele. Zasięg zależy głównie od hop-upa i wagi kulki."
   ],
   [
    "Jak często czyścić lufę?",
    "Zależy, ile grasz i jakich kulek używasz. Szybkie przetarcie po każdej grze to dobry nawyk, a przy 6.01 prawie obowiązek."
   ],
   [
    "Dlaczego replika strzela w jedną stronę?",
    "Prawie zawsze to gumka hop-up, skręcona lub zużyta. Otwórz komorę, wycentruj ją i sprawdź ponownie."
   ]
  ],
  "nota": "Kolejność to nasza opinia, porównana ze źródłami."
 },
 "full-metal-airsoft": {
  "corto": "Co jest z metalu, o ile jest cięższa i czy warto",
  "titulo": "Repliki ASG full metal: co to znaczy i czy warto",
  "h1": "Repliki full metal: co to znaczy i kiedy warto",
  "desc": "Które części repliki full metal są z metalu, o ile jest cięższa od polimerowej i kiedy ma to sens w pistoletach i karabinkach.",
  "lead": "„Full metal” oznacza, że korpus repliki jest z metalu, choć prawie zawsze zostają jakieś plastikowe części. Czuć to w wadze i w dotyku. Replika nie strzela przez to dalej ani prościej.",
  "s": [
   [
    "Które części są z metalu",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Oznaczenie</th><th scope=\"col\">Zwykle metal</th><th scope=\"col\">Zwykle plastik</th></tr></thead><tbody><tr><th scope=\"row\">Karabinek full metal</th><td>Korpus, lufa zewnętrzna i łoże</td><td>Chwyt i kolba</td></tr><tr><th scope=\"row\">Pistolet full metal</th><td>Zamek i szkielet</td><td>Okładziny chwytu</td></tr><tr><th scope=\"row\">Pistolet „metal version”</th><td>Zamek</td><td>Szkielet</td></tr></tbody></table></div><p>Marki używają tego oznaczenia różnie, więc przed zapłatą sprawdź materiały. Niektóre karabinki mają metalowy korpus i nie wspominają o tym w nazwie.</p>"
   ],
   [
    "O ile jest cięższa",
    "<p>Porównaliśmy wagi replik AirsoftZone z naszego katalogu. Liczba to środkowy model każdej grupy:</p><div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Grupa</th><th scope=\"col\">Modele</th><th scope=\"col\">Waga</th></tr></thead><tbody><tr><th scope=\"row\">Elektryczne M4 z „full metal” w nazwie</th><td>21</td><td>2890 g</td></tr><tr><th scope=\"row\">Wszystkie pozostałe elektryczne M4</th><td>282</td><td>2553 g</td></tr><tr><th scope=\"row\">Pistolety gazowe „full metal”</th><td>101</td><td>990 g</td></tr><tr><th scope=\"row\">Pistolety gazowe „metal version”</th><td>46</td><td>769 g</td></tr></tbody></table></div><p>W pistolecie to około 220 gramów i dłoń to czuje. W M4 trochę ponad 300, co w sklepie wydaje się niczym, a po czterech godzinach już całkiem sporo.</p>"
   ],
   [
    "Czy jest trwalsza?",
    "<p>Zależy od metalu. Tanie korpusy bywają z miękkich stopów i wielu graczy na forach woli od nich dobry polimer. Polimer nie koroduje i zimą nie ziębi dłoni.</p><p>W elektrycznej zwykle psuje się to, co w środku: zębatki, tłok, styki. Metalowy korpus ich nie chroni. Zobacz <a href=\"@guias/averias-replica-electrica-airsoft/\">najczęstsze usterki</a>.</p>"
   ],
   [
    "W pistoletach gazowych",
    "<p>Metalowy zamek jest cięższy, a gaz musi nim poruszyć przy każdym strzale. W zamian czujesz większy odrzut. Gdy jest zimno i ciśnienie spada, on pierwszy zwalnia. Zobacz <a href=\"@guias/gas-airsoft-green-gas-co2-frio/\">jakiego gazu używać zimą</a>.</p><p>Jeśli twój pistolet ma plastikowy zamek, jak fabryczne Tokyo Marui, nie używaj mocniejszego gazu, niż zaleca producent.</p>"
   ],
   [
    "Kiedy warto",
    "<ul><li><b>Tak,</b> jeśli kolekcjonujesz, chcesz być blisko oryginału albo po prostu lubisz ciężar.</li><li><b>Tak,</b> przy 1911, bo prawdziwy jest z metalu.</li><li><b>Nie trzeba</b> przy Glocku: prawdziwy ma polimerowy szkielet, więc z metalowym zamkiem już jest wierny.</li><li><b>Nie,</b> jeśli to dla nastolatka albo grasz długie gry na piechotę.</li></ul>"
   ],
   [
    "Modele do porównania",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Replika</th><th scope=\"col\">Waga</th><th scope=\"col\">Cena</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/cyma-cm513-m4/\">Cyma CM513 (M4)</a></th><td>2080 g</td><td>99,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/cyma-cm007-m4-ris-full-metal/\">Cyma CM007 (M4 full metal)</a></th><td>3207 g</td><td>189,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/we-hi-capa-5-1-k-full-metal-gbb/\">WE Hi-Capa 5.1 K full metal</a></th><td>1000 g</td><td>99,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/kwc-m1911-full-metal-co2/\">KWC M1911 full metal CO2</a></th><td>890 g</td><td>146,90 €</td></tr></tbody></table></div><p>Ceny AirsoftZone, sklepu, z którym współpracujemy, z 20 grudnia 2026. Wszystkie zobaczysz w działach <a href=\"@c/pistolas/\">pistolety</a> i <a href=\"@c/fusiles-de-asalto/\">karabinki szturmowe</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Co znaczy full metal w ASG?",
    "Że główny korpus repliki jest z metalu: korpus i lufa zewnętrzna w karabinku, zamek i szkielet w pistolecie. Chwyty i kolby zwykle dalej są plastikowe."
   ],
   [
    "Czy repliki full metal strzelają mocniej?",
    "Nie. Moc pochodzi ze sprężyny lub gazu. Metalowa i polimerowa replika z tym samym mechanizmem strzelają tak samo."
   ],
   [
    "Czy mogę używać metalowych kulek w replice full metal?",
    "W grze nigdy. Kulki ASG są plastikowe lub biodegradowalne. Stalowe robią dużo większą krzywdę i mogą zniszczyć replikę."
   ]
  ]
 },
 "que-glock-airsoft-comprar": {
  "corto": "G17, G19 czy G18C, gaz czy CO2 i które magazynki pasują",
  "titulo": "Jakiego Glocka ASG kupić: G17, G19, G18C, gaz czy CO2",
  "h1": "Jakiego Glocka ASG kupić?",
  "desc": "Czym różnią się Glock 17, 19, 45 i 18C do ASG, gaz czy CO2, ceny od 92,90 €, które magazynki pasują i jak nie kupić wersji 4,5 mm.",
  "lead": "Do gry weź Glocka 17 z gazowym blowbackiem: kabury są wszędzie, a hop-up jest regulowany. Przed zapłatą sprawdź dwie rzeczy: czy to 6 mm i jakie magazynki przyjmuje.",
  "s": [
   [
    "Który model",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Model</th><th scope=\"col\">Dla kogo</th><th scope=\"col\">Cena gazowego</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/glock-g17-metal-version-gbb/\">G17</a></th><td>Prawie dla każdego. Pełny rozmiar, 23 kulki</td><td>174,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/glock-g19-metal-version-gbb/\">G19</a></th><td>Małe dłonie albo ktoś, kto woli krótszy. 20 kulek</td><td>189,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/glock-g45-metal-version-gbb-replica/\">G45</a></th><td>Krótki zamek, długi chwyt. 22 kulki</td><td>179,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/glock-g18c-metal-version-gbb/\">G18C</a></th><td>Dla tych, którzy chcą ognia ciągłego. Długi magazynek na 50 kulek</td><td>199,90 €</td></tr></tbody></table></div><p>Mają oficjalną licencję i oznaczenia Glocka. Ceny AirsoftZone, sklepu, z którym współpracujemy, z 20 grudnia 2026.</p>"
   ],
   [
    "Gen 3, Gen 4 czy Gen 5?",
    "<p>Zmienia się głównie chwyt. Gen 5 nie ma rowków na palce, a dźwignia zwalniania zamka jest po obu stronach, co ucieszy leworęcznych. Wersje MOS są gotowe na kolimator.</p><p>Jeśli możesz, weź je do ręki. Wszystkie strzelają mniej więcej tak samo.</p>"
   ],
   [
    "Gaz czy CO2",
    "<p>Najtańsze modele CO2, jak <a href=\"@p/glock-g19-co2-replica/\">G19 za 92,90 €</a>, nie mają blowbacku, a hop-up jest stały albo go brak. Podaje się dla nich od 453 do 499 FPS, czyli z kulką 0,20 g od 1,9 do 2,3 dżula. To dużo więcej, niż wiele pól dopuszcza dla pistoletu. Zostaw je do strzelania do puszek.</p><p>Są też Glocki CO2 z blowbackiem, jak <a href=\"@p/glock-g17-gen-5-mos-co2/\">G17 Gen 5 MOS</a> z 305 FPS. Te nadają się do gry i lepiej znoszą zimno. Więcej w poradniku <a href=\"@guias/gas-airsoft-green-gas-co2-frio/\">green gas czy CO2</a>.</p>"
   ],
   [
    "Magazynki nie są takie same",
    "<ul><li><b>Licencjonowane Glocki (Umarex/VFC)</b> przyjmują własne. RedWolf ostrzega, że jego G17 Gen 5 V2 działa tylko z magazynkami Umarex/VFC.</li><li><b>Standard Tokyo Marui</b> mają <a href=\"@p/tokyo-marui-glock-17-gen-4/\">Tokyo Marui Glock 17</a>, <a href=\"@p/action-army-aap-01-assassin/\">AAP-01</a> i wiele innych. Do niego jest najwięcej części. Tu jest <a href=\"@compatibles/glock-tm/\">wszystko, co pasuje</a>.</li></ul><p>Magazynek gazowy do licencjonowanego Glocka kosztuje 42,90 €. Dwa zapasowe to połowa ceny kolejnego pistoletu, więc uwzględnij je w budżecie.</p>"
   ],
   [
    "Uwaga na wersje 4,5 mm",
    "<p>Umarex sprzedaje też Glocka 17 na stalowe kulki 4,5 mm. Wygląda prawie tak samo, ale to wiatrówka i nigdy nie wolno używać jej przeciw ludziom. Na pudełku i w opisie powinno być 6 mm.</p>"
   ],
   [
    "Jeśli logo cię nie obchodzi",
    "<p><a href=\"@p/action-army-aap-01-assassin/\">AAP-01</a> kosztuje 94,90 €, przyjmuje magazynki w standardzie Tokyo Marui i ma więcej części niż jakikolwiek inny pistolet. To nie Glock, ale do gry dostajesz więcej za mniej. Zobacz <a href=\"@p/action-army-aap-01-assassin/\">jego części i znane problemy</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Jaki jest najlepszy Glock ASG?",
    "Dla większości graczy Glock 17 z gazowym blowbackiem. Jeśli planujesz wymieniać dużo części, szukaj takiego w standardzie Tokyo Marui."
   ],
   [
    "Czy są elektryczne Glocki ASG?",
    "Tak. Tokyo Marui Glock 18C i Cyma CM.030 działają na baterię. Nie mają odrzutu i mają mniej mocy, ale zimno im nie przeszkadza."
   ],
   [
    "Czy jest Glock ASG full metal?",
    "Zamek jest zwykle metalowy. Szkielet jest z polimeru, jak w prawdziwym Glocku."
   ]
  ],
  "nota": "Zawsze sprawdzaj limit dżuli dla pistoletów na swoim polu, bo bywa różny."
 },
 "que-m4-airsoft-comprar": {
  "corto": "Według budżetu, od 100 do 550 €, i na co patrzeć",
  "titulo": "Jaką M4 ASG kupić na swój budżet (2026)",
  "h1": "Jaką M4 ASG kupić na swój budżet",
  "desc": "M4 ASG według ceny, od 99,90 €: Cyma, G&G, Specna Arms i gazowe M4. Co sprawdzić przed zakupem: FPS, wagę, łoże i długość.",
  "lead": "Zacznij od elektrycznej M4 między 130 a 200 €. G&G CM16 Raider to pewny wybór i strzela z 1 dżulem. Gazowe M4 dają więcej frajdy, ale kosztują ponad dwa razy tyle i nie lubią zimna.",
  "s": [
   [
    "Według budżetu",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Replika</th><th scope=\"col\">Cena</th><th scope=\"col\">Waga</th><th scope=\"col\">FPS</th><th scope=\"col\">Dlaczego</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/cyma-cm513-m4/\">Cyma CM513</a></th><td>99,90 €</td><td>2080 g</td><td>404</td><td>Najtańsza, która ma to, co trzeba</td></tr><tr><th scope=\"row\"><a href=\"@p/g-g-cm16-raider/\">G&amp;G CM16 Raider</a></th><td>141,71 €</td><td>2235 g</td><td>328</td><td>Lekka, z mocą akceptowaną na polach</td></tr><tr><th scope=\"row\"><a href=\"@p/specna-arms-sa-e01-edge/\">Specna Arms SA-E01 Edge</a></th><td>142,75 €</td><td>2910 g</td><td>404</td><td>Cięższa i dobrze wyposażona</td></tr><tr><th scope=\"row\"><a href=\"@p/cyma-cm007-m4-ris-full-metal/\">Cyma CM007 full metal</a></th><td>189,90 €</td><td>3207 g</td><td>397</td><td>Dla tych, którzy chcą ciężaru</td></tr><tr><th scope=\"row\"><a href=\"@p/we-m4-ris-cqb-gbr-v3/\">WE M4 RIS CQB (gazowa)</a></th><td>394,90 €</td><td>3409 g</td><td>404</td><td>Odrzut, z magazynkami na gaz</td></tr></tbody></table></div><p>Ceny i dane AirsoftZone, sklepu, z którym współpracujemy, z 20 grudnia 2026. Sprawdź dzisiejszą cenę na stronie każdego modelu.</p>"
   ],
   [
    "Uważaj na FPS",
    "<p>Z kulką 0,20 g 328 FPS to 1 dżul, a 404 FPS to 1,5. Wiele osób kupuje większą liczbę, a potem nie przechodzi chrono. Najpierw zapytaj o limit na swoim polu.</p><ul><li><b>0.5J:</b> wersje na pół dżula do krajów z niskim limitem. Na otwartym polu brakuje im zasięgu.</li><li><b>S-AEG:</b> tylko semi, bez ognia ciągłego.</li><li>Jeśli po nazwie nic nie ma, zwykle jest semi i auto.</li></ul>"
   ],
   [
    "Krótka czy długa",
    "<p>Długość lufy zewnętrznej prawie nie zmienia strzału. Krótka łatwiej przechodzi przez drzwi, długa ma więcej miejsca na baterię i dodatki. Jeśli grasz w budynkach i na zewnątrz, 10 cali to dobry kompromis.</p>"
   ],
   [
    "Na co patrzeć w opisie",
    "<ul><li><b>Łoże:</b> na Picatinny lub M-LOK założysz chwyt i latarkę. Akcesoria KeyMod robią się rzadkie.</li><li><b>Mosfet:</b> chroni styki spustu. Warto go mieć, jeśli chcesz używać baterii 11,1 V.</li><li><b>Sprężyna z szybką wymianą:</b> pozwala zmienić moc bez otwierania gearboxa.</li><li><b>Miejsce na baterię:</b> kolba lub łoże. Zmierz je, zanim kupisz baterię.</li></ul><p>Wszystko, co pasuje do elektrycznej M4, jest w dziale <a href=\"@compatibles/m4-aeg/\">części do M4</a>, a jak wyglądają części, zobaczysz w <a href=\"@configurador/\">konfiguratorze 3D</a>.</p>"
   ],
   [
    "A gazowa M4?",
    "<p>Kopie, obsługuje się ją prawie jak prawdziwą i wymaga więcej wszystkiego. Wśród tych z AirsoftZone, które mamy w katalogu, środkowa cena to około 550 €, a każdy magazynek kosztuje dużo więcej niż elektryczny. Zostaw ją na drugą replikę.</p>"
   ],
   [
    "Co dokupić",
    "<p>Baterię, ładowarkę, dwa lub trzy magazynki i kulki. Magazynek na 300 kulek do elektrycznej M4 kosztuje około 5 €. Całe wyliczenie jest w poradniku <a href=\"@guias/cuanto-cuesta-jugar-airsoft/\">ile kosztuje ASG</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Jaka M4 ASG jest najlepsza na początek?",
    "Elektryczna ze średniej półki, jak G&G CM16 Raider lub Specna Arms SA-E01 Edge. Obie kosztują około 140 euro."
   ],
   [
    "Czy M4 ASG za 100 euro ma sens?",
    "Tak, żeby sprawdzić, czy to hobby dla ciebie. Za 40 euro więcej G&G i Specna Arms mają lepszą opinię."
   ],
   [
    "Czy wszystkie M4 ASG przyjmują te same magazynki?",
    "Prawie wszystkie elektryczne M4 mają wspólne magazynki. Gazowe nie: każda marka ma swoje, choć niektóre trzymają się standardu Tokyo Marui MWS."
   ],
   [
    "Jakiej baterii używa M4 ASG?",
    "Zwykle LiPo 7,4 V. Zanim przejdziesz na 11,1 V, upewnij się, że replika jest do tego zrobiona."
   ]
  ]
 },
 "airsoft-o-paintball": {
  "corto": "Co bardziej boli, co więcej kosztuje i co ci pasuje",
  "titulo": "ASG czy paintball: ból, koszty i różnice",
  "h1": "ASG czy paintball: czym się różnią i co wybrać",
  "desc": "Porównanie ASG i paintballa: amunicja, energia, ból, koszty i sposób gry. Do tego różnica między replikami ASG a wiatrówkami.",
  "lead": "Paintball znaczy cię farbą, boli bardziej i pasuje na urodziny lub wieczór kawalerski. ASG używa małych plastikowych kulek i realistycznych replik i opiera się na tym, że gracze przyznają się do trafień.",
  "s": [
   [
    "Obok siebie",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">ASG</th><th scope=\"col\">Paintball</th></tr></thead><tbody><tr><th scope=\"row\">Amunicja</th><td>Kulka plastikowa lub biodegradowalna, zwykle 6 mm</td><td>Kapsułka z farbą, kaliber .68 (około 17 mm)</td></tr><tr><th scope=\"row\">Waga</th><td>Od 0,20 do 0,45 g</td><td>Około 3 g</td></tr><tr><th scope=\"row\">Prawne maksimum w Hiszpanii</th><td>3,5 dżula</td><td>16 dżuli</td></tr><tr><th scope=\"row\">Skąd wiadomo o trafieniu</th><td>Mówisz o tym</td><td>Widać farbę</td></tr><tr><th scope=\"row\">Wygląd</th><td>Kopia prawdziwej broni</td><td>Marker z magazynkiem na kulki i butlą powietrza</td></tr><tr><th scope=\"row\">Pojemność</th><td>Od 20 do 300 lub więcej na magazynek</td><td>Około 200 w zasobniku</td></tr></tbody></table></div><p>Limity energii pochodzą z hiszpańskiego rozporządzenia, które obejmuje oba sporty. Inne kraje mają własne, a pola zwykle ustalają niższe.</p>"
   ],
   [
    "Co bardziej boli",
    "<p>Paintball. RedWolf podaje dla kulki paintballowej około 12,5 dżula, a dla kulki ASG 1,2, dziesięć razy mniej. Kulka ASG szczypie w jednym punkcie. Paintballowa uderza tępo i zostawia większego siniaka.</p><p>Ochrona oczu jest obowiązkowa w obu. Wyjaśniamy, <a href=\"@guias/duele-el-airsoft/\">jak bardzo boli ASG</a> na różnych dystansach.</p>"
   ],
   [
    "Co więcej kosztuje",
    "<p>Za jeden dzień wychodzi podobnie. Oferty Yumping dla Hiszpanii z grudnia 2026 pokazują paintball od 18 lub 25 € ze 100 lub 200 kulkami w cenie, a ASG od 25 € z wypożyczoną repliką.</p><p>Przy częstej grze ASG jest tańsze. Butelka 4000 kulek biodegradowalnych (0,25 g) kosztuje około 12 €. W paintballu 100 kulek z ceny wejścia szybko się kończy i potem płacisz za kolejne.</p>"
   ],
   [
    "Jak się gra",
    "<ul><li><b>Paintball:</b> krótkie gry, szybki ruch, grupy znajomych. Na miejscu pożyczą ci wszystko.</li><li><b>ASG:</b> dłuższe gry, większe odległości i więcej własnego sprzętu. Od szybkich rund po <a href=\"@guias/modos-de-juego-airsoft/\">całodniowe milsimy</a>.</li></ul><p>ASG ma problem, którego paintball nie ma: jeśli ktoś nie przyznaje się do trafień, nie ma farby, która to udowodni.</p>"
   ],
   [
    "Co wybrać",
    "<ul><li>Dziesięcioro znajomych na wesołe przedpołudnie: paintball.</li><li>Lubisz realistyczne repliki, grzebanie w sprzęcie lub taktykę: ASG.</li><li>Boisz się bólu: ASG, w długich rękawach.</li><li>Nie wierzysz w uczciwość ludzi: paintball.</li></ul><p>Najlepiej wypożycz sprzęt na jeden dzień każdego. Przed ASG zobacz <a href=\"@guias/primera-partida-airsoft/\">co zabrać na pierwszą grę</a>.</p>"
   ],
   [
    "Repliki ASG to nie wiatrówki",
    "<p>Wiatrówki strzelają metalowym śrutem lub kulkami, zwykle 4,5 mm (.177). Służą do strzelania do tarczy i nigdy nie wolno z nich celować w ludzi. Niektóre pistolety 4,5 mm wyglądają tak samo jak ASG, więc sprawdź, czy jest napisane 6 mm.</p>"
   ]
  ],
  "faq": [
   [
    "Co bardziej boli, ASG czy paintball?",
    "Paintball. Kulka waży około dziesięć razy więcej i niesie więcej energii, więc siniaki są większe."
   ],
   [
    "Co lepsze na początek, ASG czy paintball?",
    "Paintball dla grupy, która gra jeden raz. ASG, jeśli szukasz hobby, bo amunicja jest dużo tańsza."
   ],
   [
    "Czy mogę użyć maski paintballowej do ASG?",
    "Wiele pól je przyjmuje, bo są zrobione na mocniejsze uderzenia. Zapytaj na swoim i nie używaj takiej z porysowaną lub uderzoną szybą."
   ]
  ],
  "nota": "Ceny to ceny „od” z serwisów rezerwacyjnych. Zapytaj na miejscu, co obejmują."
 },
 "cuanto-cuesta-jugar-airsoft": {
  "corto": "Jedna gra, pierwszy zestaw i miesięczne koszty",
  "titulo": "Ile kosztuje ASG? Gry, pierwszy zestaw i utrzymanie",
  "h1": "Ile kosztuje ASG?",
  "desc": "Ile kosztuje gra ASG z wypożyczeniem, kompletny pierwszy zestaw z prawdziwymi cenami i ile potem wydajesz na kulki i gaz.",
  "lead": "W Hiszpanii gra z wypożyczoną repliką kosztuje zwykle od 25 do 40 €. Pierwszy pełny zestaw to około 280 €, a potem płacisz głównie za wejście na pole i trochę kulek.",
  "s": [
   [
    "Próba na jeden dzień",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Opcja</th><th scope=\"col\">Znaleziona cena</th><th scope=\"col\">Co dostajesz</th></tr></thead><tbody><tr><th scope=\"row\">Wejście z własnym sprzętem</th><td>Od 10 €</td><td>Gra, bez sprzętu</td></tr><tr><th scope=\"row\">Z wypożyczoną repliką</th><td>Od 25 €</td><td>Wejście i replika</td></tr><tr><th scope=\"row\">Pełny pakiet w Madrycie</th><td>40 €</td><td>Replika, kamizelka, kombinezon, gogle i 1000 kulek</td></tr></tbody></table></div><p>To oferty Yumping dla Hiszpanii z grudnia 2026, dwie pierwsze z okolic Barcelony. Każde pole ustala własną cenę. Przed rezerwacją zapytaj, czy ochrona i kulki są w cenie.</p>"
   ],
   [
    "Twój pierwszy zestaw",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Rzecz</th><th scope=\"col\">Cena</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/g-g-cm16-raider/\">Replika: G&amp;G CM16 Raider</a></th><td>141,71 €</td></tr><tr><th scope=\"row\"><a href=\"@p/bolle-chronosoft-bssi-black-frame-vented-tactical-goggles/\">Gogle: Bollé Chronosoft</a></th><td>58,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/invader-gear-steel-half-face-mask/\">Dolna maska z siatki</a></th><td>13,20 €</td></tr><tr><th scope=\"row\">Bateria LiPo 7,4 V</th><td>14,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/nimrod-e4-lipo-balance-charger/\">Ładowarka LiPo</a></th><td>29,90 €</td></tr><tr><th scope=\"row\">Dwa magazynki na 300 kulek</th><td>10,10 €</td></tr><tr><th scope=\"row\"><a href=\"@p/nimrod-0-25g-bio-bb-high-performance-4000rds/\">4000 kulek biodegradowalnych, 0,25 g</a></th><td>12,35 €</td></tr><tr><th scope=\"row\"><b>Razem</b></th><td><b>281,06 €</b></td></tr></tbody></table></div><p>Ceny AirsoftZone, sklepu, z którym współpracujemy, z 20 grudnia 2026, bez wysyłki. Upewnij się, że bateria mieści się w replice i ma tę samą wtyczkę.</p><p>Załóż to, co już masz: wysokie buty, długie spodnie i bluzę.</p>"
   ],
   [
    "Na czym można oszczędzić",
    "<ul><li><b>Replika.</b> M4 zaczynają się od 99,90 €. Zobacz <a href=\"@guias/que-m4-airsoft-comprar/\">jaką M4 kupić</a>.</li><li><b>Używana,</b> jeśli najpierw zobaczysz, jak strzela. Tu jest <a href=\"@guias/comprar-replica-airsoft-segunda-mano/\">co sprawdzić</a>.</li><li><b>Kamuflaż.</b> Na początek go nie potrzebujesz.</li></ul><p>Nie oszczędzaj na goglach ani ładowarce. Gogle chronią oczy, a zła ładowarka może zniszczyć LiPo albo ją podpalić.</p>"
   ],
   [
    "Na co wydajesz później",
    "<ul><li><b>Wejście na pole</b> przy każdej grze. To największy koszt.</li><li><b>Kulki:</b> 1000 na jedno przedpołudnie to około 3 €.</li><li><b>Gaz:</b> butla 500 ml kosztuje 11,90 €, tylko jeśli masz replikę gazową.</li><li><b>Naprawy:</b> gumka hop-up lub sprężyna kosztuje parę euro. Nowy gearbox to już inna sprawa.</li><li><b>Paliwo:</b> większość pól jest poza miastem.</li></ul>"
   ],
   [
    "O czym się zapomina",
    "<ul><li>Dokumenty. W Hiszpanii do noszenia repliki potrzebna jest karta z urzędu gminy, więc zapytaj o opłatę.</li><li>Pokrowiec do przewożenia repliki.</li><li>Ulepszenia. Pograj kilka miesięcy z fabrycznym sprzętem, zanim zaczniesz <a href=\"@guias/primeras-mejoras-replica-electrica/\">wymieniać części</a>.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Ile kosztuje gra ASG?",
    "W hiszpańskich ofertach, które widzieliśmy, od 10 euro z własnym sprzętem i od 25 do 40 z wypożyczoną repliką."
   ],
   [
    "Ile kosztuje replika ASG?",
    "Elektryczne M4 zaczynają się od 100 euro, a pistolety sprężynowe są poniżej 40. Na dobry start przeznacz od 130 do 200."
   ],
   [
    "Czy ASG to drogie hobby?",
    "Drogi jest początek. Gdy masz już sprzęt, płacisz za wejście, dojazd i trochę kulek."
   ]
  ],
  "nota": "Ceny się zmieniają. Podaliśmy datę, żeby było wiadomo, z kiedy są."
 },
 "mejor-pistola-airsoft": {
  "corto": "AAP-01, Hi-Capa, Glock czy MK23: który i do czego",
  "titulo": "Najlepszy pistolet ASG w dobrej cenie: który kupić",
  "h1": "Najlepszy pistolet ASG w stosunku jakości do ceny",
  "desc": "Jaki pistolet ASG kupić przy twoim budżecie: AAP-01, Hi-Capa, Glock, MK23 czy elektryczny. Zalety, wady i ceny każdego napędu.",
  "lead": "Dla większości graczy to Action Army AAP-01: kosztuje około 95 €, działa dobrze prosto z pudełka i ma części do wszystkiego. Jeśli niezawodność jest dla ciebie ważniejsza niż cena, zobacz Tokyo Marui.",
  "s": [
   [
    "Sześć pistoletów, które polecają gracze",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Pistolet</th><th scope=\"col\">Napęd</th><th scope=\"col\">Największa zaleta</th><th scope=\"col\">Największa wada</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/action-army-aap-01-assassin/\">Action Army AAP-01</a></th><td>Gaz, blowback</td><td>Tani i z ogromnym wyborem części</td><td>Kurek się zużywa</td></tr><tr><th scope=\"row\"><a href=\"@p/tokyo-marui-hi-capa-5-1/\">Tokyo Marui Hi-Capa 5.1</a></th><td>Gaz, blowback</td><td>Płynny i najłatwiejszy do przerabiania</td><td>Plastikowy zamek cierpi na green gazie</td></tr><tr><th scope=\"row\"><a href=\"@p/tokyo-marui-glock-17-gen-4/\">Tokyo Marui Glock 17 Gen 4</a></th><td>Gaz, blowback</td><td>Jeden z najbardziej niezawodnych, także na mrozie</td><td>Plastikowy zamek</td></tr><tr><th scope=\"row\"><a href=\"@p/tokyo-marui-mk23-socom/\">Tokyo Marui MK23</a></th><td>Gaz, nieruchomy zamek</td><td>Bardzo cichy i celny</td><td>Regulacja hop-upu jest uciążliwa</td></tr><tr><th scope=\"row\"><a href=\"@p/kj-works-cz-p-09/\">KJ Works CZ P-09</a></th><td>Gaz lub CO2</td><td>Właściciele chwalą wersję metalową</td><td>Niektóre magazynki tracą gaz</td></tr><tr><th scope=\"row\"><a href=\"@p/cyma-cm127-aep/\">Cyma CM127</a></th><td>Elektryczny (AEP)</td><td>Nie potrzebuje gazu i jest tani</td><td>Brak odrzutu</td></tr></tbody></table></div><p>Chcesz Glocka? Mamy <a href=\"@guias/que-glock-airsoft-comprar/\">osobny poradnik</a>. A jeśli wybierzesz AAP-01, zobacz, <a href=\"@guias/mejoras-aap-01/\">co ulepszyć najpierw</a>.</p>"
   ],
   [
    "Gaz, CO2, elektryczny czy sprężynowy: ile kosztują",
    "<p>Napęd zmienia pistolet bardziej niż marka. Oto najtańsze z każdego rodzaju w sklepie, z którym współpracujemy:</p><ul><li><b>Sprężynowy, od 16 €.</b> Przeładowujesz zamek przed każdym strzałem. Wystarczy do strzelania w domu, na rozgrywkę to za mało.</li><li><b>Elektryczny (AEP), od 42 €.</b> Działa na baterię, więc zimno mniej mu przeszkadza. Modele Cymy kosztują od 63 do 90 €.</li><li><b>CO2, od 52 €.</b> Strzela mocniej i lepiej znosi zimno. Zmierz go na chronografie, zanim zabierzesz go na pole.</li><li><b>Gaz, blowback, od 62 €.</b> Zamek pracuje przy każdym strzale. Metalowe WE zaczynają się od 97 €.</li></ul><p class=\"s\">Ceny z AirsoftZone z 20 grudnia 2026. Często się zmieniają, więc sprawdź dzisiejszą na stronie produktu.</p>"
   ],
   [
    "Zanim zapłacisz",
    "<ul><li><b>Limit na twoim polu.</b> Niektóre pistolety na CO2 są za mocne do budynków. Przelicz FPS na dżule <a href=\"@guias/calculadora-fps-julios-airsoft/\">kalkulatorem</a>.</li><li><b>Magazynki.</b> Sprawdź, ile kosztuje dodatkowy i czy da się go kupić. Do AAP-01 pasują magazynki do Glocków Tokyo Marui.</li><li><b>Gaz.</b> Pistolety Marui są zrobione pod łagodny gaz. Tu piszemy, <a href=\"@guias/gas-airsoft-green-gas-co2-frio/\">jaki gaz wybrać i co robi z nim zimno</a>.</li><li><b>Czy go potrzebujesz.</b> Nie masz jeszcze głównej repliki? <a href=\"@guias/que-replica-de-airsoft-comprar-para-empezar/\">Zacznij od niej</a>.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Jaki pistolet ASG ma najlepszy stosunek jakości do ceny?",
    "Action Army AAP-01, za około 95 euro. Licz się z tym, że prędzej czy później wymienisz kurek."
   ],
   [
    "Który pistolet ASG jest najbardziej niezawodny?",
    "Gracze ciągle wskazują Tokyo Marui, zwłaszcza Glocka 17 i Hi-Capę 5.1. Kosztują więcej i mają plastikowy zamek."
   ],
   [
    "Czy pistolety WE są dobre?",
    "Zdania są podzielone. Są metalowe i tanie, ale część graczy opisuje awarie na mrozie, a inni są zadowoleni."
   ],
   [
    "Lepszy pistolet na gaz czy na CO2?",
    "CO2 strzela mocniej i lepiej znosi zimno. Gaz jest łagodniejszy dla pistoletu i rzadziej przekracza limit pola."
   ]
  ],
  "nota": "Wybór jest nasz i opiera się na tym, co piszą gracze i kupujący w źródłach; z niektórych wątków mogliśmy przeczytać tylko fragmenty. Nie wypróbowaliśmy wszystkich tych pistoletów. AirsoftZone to sklep partnerski."
 },
 "mejores-marcas-airsoft": {
  "corto": "Tokyo Marui, VFC, G&G, Specna, Cyma…: która do czego",
  "titulo": "Najlepsze marki ASG: którą wybrać",
  "h1": "Najlepsze marki ASG i w czym każda jest dobra",
  "desc": "Jaką markę ASG wybrać: Tokyo Marui, VFC, GHK, G&G, Specna Arms, Cyma, Krytac, LCT czy WE. Zalety i wady każdej według graczy.",
  "lead": "Żadna marka nie jest najlepsza we wszystkim. Gdy mowa o niezawodności, najczęściej pada nazwa Tokyo Marui. Na pierwszą tanią replikę elektryczną: Cyma albo Specna Arms. Na realistyczny gaz: VFC albo GHK.",
  "s": [
   [
    "Jaka marka do czego",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Szukasz</th><th scope=\"col\">Zobacz</th><th scope=\"col\">Dlaczego</th></tr></thead><tbody><tr><th scope=\"row\">Pierwszej repliki elektrycznej</th><td>Specna Arms, Cyma, G&amp;G</td><td>Dobrze wyposażone za mniej niż 200 €</td></tr><tr><th scope=\"row\">Repliki elektrycznej na lata</th><td>Krytac, Tokyo Marui</td><td>Dobra opinia prosto z pudełka, ale wyższa cena</td></tr><tr><th scope=\"row\">AK</th><td>Cyma, LCT, E&amp;L</td><td>Cyma za cenę; LCT i E&amp;L za drewno i stal</td></tr><tr><th scope=\"row\">Karabinu gazowego</th><td>Tokyo Marui (MWS), VFC, GHK</td><td>MWS za niezawodność; VFC i GHK za realizm</td></tr><tr><th scope=\"row\">Pistoletu</th><td>Tokyo Marui, Action Army</td><td>Marui rzadko zawodzą; AAP-01 kosztuje około 95 €</td></tr><tr><th scope=\"row\">Snajperki</th><td>Silverback, Novritsch, Tokyo Marui</td><td>Dwie pierwsze są prawie gotowe do gry; VSR-10 to baza do ulepszeń</td></tr></tbody></table></div>"
   ],
   [
    "Zalety i wady każdej marki",
    "<ul><li><b>Tokyo Marui.</b> Działa prosto z pudełka, a części nie brakuje. W zamian ma małą moc i dużo plastiku.</li><li><b>VFC.</b> Z zewnątrz jedne z najlepszych, na oficjalnych licencjach. O częściach wewnętrznych zdania są bardzo różne.</li><li><b>GHK.</b> Solidne, realistyczne repliki gazowe. W niedawnym wątku jeden z graczy pisze, że kontrola jakości się pogorszyła.</li><li><b>G&amp;G.</b> Bardzo popularna na początek. Niektórzy uważają, że dziś kosztuje za dużo jak na to, co daje.</li><li><b>Specna Arms.</b> Dużo wyposażenia za tę cenę. Wykonanie różni się między egzemplarzami.</li><li><b>Cyma.</b> Jej metalowe AK mają bardzo dobrą opinię. Co do M4 gracze mają więcej wątpliwości.</li><li><b>Krytac.</b> Dobry gearbox i dobre wykonanie. Dla niektórych za droga.</li><li><b>WE.</b> Ogromny wybór replik gazowych i niskie ceny. Jest też najczęściej krytykowana za zużywanie się części.</li></ul>"
   ],
   [
    "Marki z największą liczbą recenzji na tej stronie",
    "<p>Policzyliśmy repliki każdej marki w katalogu i ich recenzje wideo:</p><div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Marka</th><th scope=\"col\">Repliki</th><th scope=\"col\">Recenzje wideo</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@marca/tokyo-marui/\">Tokyo Marui</a></th><td>84</td><td>155</td></tr><tr><th scope=\"row\"><a href=\"@marca/vfc/\">VFC</a></th><td>50</td><td>176</td></tr><tr><th scope=\"row\"><a href=\"@marca/novritsch/\">Novritsch</a></th><td>27</td><td>59</td></tr><tr><th scope=\"row\"><a href=\"@marca/g-g/\">G&amp;G</a></th><td>334</td><td>56</td></tr><tr><th scope=\"row\"><a href=\"@marca/we/\">WE</a></th><td>95</td><td>56</td></tr><tr><th scope=\"row\"><a href=\"@marca/cyma/\">Cyma</a></th><td>167</td><td>45</td></tr><tr><th scope=\"row\"><a href=\"@marca/double-eagle/\">Double Eagle</a></th><td>20</td><td>45</td></tr><tr><th scope=\"row\"><a href=\"@marca/lancer-tactical/\">Lancer Tactical</a></th><td>19</td><td>35</td></tr><tr><th scope=\"row\"><a href=\"@marca/specna-arms/\">Specna Arms</a></th><td>39</td><td>34</td></tr><tr><th scope=\"row\"><a href=\"@marca/ghk/\">GHK</a></th><td>11</td><td>31</td></tr></tbody></table></div><p class=\"s\">Stan na 28 grudnia 2026. Więcej filmów nie oznacza lepszej marki. Masz po prostu więcej do obejrzenia przed zakupem.</p>"
   ],
   [
    "Czego marka ci nie powie",
    "<ul><li><b>Nazwa na pudełku może być licencją.</b> Na przykład niektóre Glocki Umarexa robi VFC.</li><li><b>Modele jednej marki bardzo się różnią.</b> O wadach swojego przeczytasz w <a href=\"@merece-la-pena/\">Czy warto?</a></li><li><b>Części liczą się bardziej niż logo.</b> Zanim zdecydujesz, sprawdź, <a href=\"@compatibilidades/\">co pasuje</a>.</li><li><b>Nadal nie wiesz?</b> <a href=\"@tu-replica/\">Test z siedmioma pytaniami</a> zaproponuje ci trzy modele.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Jaka jest najlepsza marka ASG?",
    "Jeśli chodzi o niezawodność, najczęstsza odpowiedź to Tokyo Marui. Poza tym zależy: Cyma i Specna Arms za cenę, VFC i GHK za realistyczny gaz."
   ],
   [
    "Która marka ASG ma najlepszy stosunek jakości do ceny?",
    "Wśród replik elektrycznych przy małym budżecie najczęściej poleca się Cymę i Specna Arms."
   ],
   [
    "Czy VFC to dobra marka?",
    "Tak, jeśli chodzi o wykonanie i realizm. Co do niezawodności wnętrza gracze nie są zgodni."
   ],
   [
    "Jaka marka ASG na początek?",
    "Specna Arms, Cyma albo G&G. Wszystkie trzy mają elektryczne M4 za mniej niż 200 euro i łatwo dostępne części."
   ]
  ],
  "nota": "To opinie graczy i jednego sklepu, nie nasze testy. Z niektórych wątków mogliśmy przeczytać tylko fragmenty. Żadna marka nie zapłaciła za obecność tutaj."
 }
};
