// Guías en portugués. Mismos campos que `en` en datos/guias.js y datos/guias-mas.js.
window.IDIOMAS.pt.guias = {
 "airsoft-legal-espana-tarjeta-de-armas": {
  "corto": "O que diz a lei espanhola, cartão A ou B, e a partir de que idade",
  "titulo": "O airsoft é legal em Espanha? Cartão e limites em joules",
  "h1": "O airsoft é legal em Espanha? Cartão de armas, idade e joules",
  "desc": "O airsoft é legal em Espanha. O limite de 3,5 joules, quando precisas do cartão de armas espanhol, cartão A ou B, idade mínima e onde se pede, com fontes.",
  "lead": "Sim, o airsoft é legal em Espanha. A réplica não pode passar de 3,5 joules e, para a levares e usares fora de casa, precisas de um cartão de armas da tua câmara municipal. As de mola vão no cartão B, as automáticas no A.",
  "s": [
   [
    "Este guia fala só de Espanha",
    "<p>Tudo o que se segue é lei espanhola e não vale noutros países. Para o teu, abre as <a href=\"@normas/\">leis de airsoft por país</a>.</p>"
   ],
   [
    "Que limites põe a lei",
    "<p>A Orden INT/2860/2012 espanhola define o que é uma réplica de airsoft. Tem de cumprir as três coisas:</p><ul><li><b>Energia:</b> 3,5 joules no máximo à boca do cano.</li><li><b>Peso da BB:</b> 0,45 gramas no máximo.</li><li><b>Diâmetro da BB:</b> 8 milímetros no máximo.</li></ul><p>Esse é o limite legal. Cada campo põe o seu, quase sempre mais baixo, e é esse que conta no dia do jogo. Podes passar os teus FPS a joules com a <a href=\"@guias/calculadora-fps-julios-airsoft/\">calculadora</a>.</p>"
   ],
   [
    "Cartão A ou cartão B",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">Cartão A</th><th scope=\"col\">Cartão B</th></tr></thead><tbody><tr><th scope=\"row\">Categoria</th><td>4.ª, 1</td><td>4.ª, 2</td></tr><tr><th scope=\"row\">Réplicas</th><td>Automáticas, e as de gás semiautomáticas ou de repetição</td><td>De mola, e as de gás de um só tiro</td></tr><tr><th scope=\"row\">Quantas</th><td>Até 6</td><td>Sem limite</td></tr><tr><th scope=\"row\">Validade</th><td>5 anos</td><td>Permanente</td></tr></tbody></table></div><p>A câmara pode baixar o número de réplicas e o tempo de validade. Vê a categoria que vem nos papéis da tua réplica, porque é essa que conta.</p>"
   ],
   [
    "Onde se pede e que papéis são precisos",
    "<p>Pede-se na câmara do município onde vives, e é o presidente que o concede. Os papéis mudam de um sítio para outro, por isso vê primeiro o site da tua. Dois exemplos:</p><ul><li><b>Saragoça</b> não dá mais de três cartões por pessoa.</li><li><b>Almería</b>, segundo o guia de burocracia Papelea, pede documento de identidade, registo criminal, atestado médico e psicológico, fatura da réplica e um documento de um armeiro com marca, modelo, número e categoria.</li></ul><p>Guarda sempre a fatura e os papéis que vêm com a réplica.</p>"
   ],
   [
    "Se jogas noutro município",
    "<p>O regulamento de armas espanhol diz que o cartão só vale no município que o concede, e Saragoça confirma-o no seu site. Se vais jogar fora, pergunta ao campo ou à câmara de lá o que precisas. Leva a réplica descarregada, no saco e com o cartão.</p>"
   ]
  ],
  "faq": [
   [
    "Preciso de cartão para ter uma réplica em casa em Espanha?",
    "O regulamento pede o cartão para levar e usar a réplica fora de casa. A câmara de Saragoça explica que comprá-la não o torna obrigatório, mas transportá-la e usá-la numa atividade autorizada sim."
   ],
   [
    "Com que idade se pode ter o cartão de airsoft espanhol?",
    "Para o cartão A tens de ter pelo menos 14 anos. Se és menor, a câmara pode pedir a autorização dos teus pais ou tutores."
   ],
   [
    "Quantos joules pode ter uma réplica de airsoft em Espanha?",
    "3,5 joules no máximo à boca do cano, com BBs até 0,45 gramas. Os campos costumam pôr limites mais baixos."
   ]
  ],
  "nota": "Isto é um resumo para te orientar, não aconselhamento jurídico. Em caso de dúvida, valem o BOE (o diário oficial espanhol) e a tua câmara."
 },
 "calculadora-fps-julios-airsoft": {
  "corto": "Passa FPS a joules com qualquer peso de BB",
  "titulo": "Calculadora de FPS para joules no airsoft (com tabela)",
  "h1": "Calculadora de FPS para joules no airsoft",
  "desc": "Passa os FPS da tua réplica a joules conforme o peso da BB e vê quantos FPS são com outras BBs. Com tabela e o limite legal de Espanha.",
  "lead": "Põe os FPS do cronógrafo e o peso da BB com que mediste. Como referência, 350 FPS com BB de 0,20 g são 1,14 joules.",
  "s": [
   [
    "Calcula os teus joules",
    "<form class=\"calc-fps\" id=\"calc-fps\"><label>FPS <input name=\"fps\" type=\"number\" inputmode=\"decimal\" min=\"50\" max=\"900\" value=\"350\"></label><label>Peso da BB <select name=\"g\"><option value=\"0.12\">0,12 g</option><option value=\"0.2\" selected>0,20 g</option><option value=\"0.23\">0,23 g</option><option value=\"0.25\">0,25 g</option><option value=\"0.28\">0,28 g</option><option value=\"0.3\">0,30 g</option><option value=\"0.32\">0,32 g</option><option value=\"0.36\">0,36 g</option><option value=\"0.4\">0,40 g</option><option value=\"0.43\">0,43 g</option><option value=\"0.45\">0,45 g</option></select></label><output aria-live=\"polite\"><b>1,14 J</b></output></form>"
   ],
   [
    "Tabela de FPS para joules",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">FPS</th><th scope=\"col\">0,20 g</th><th scope=\"col\">0,25 g</th><th scope=\"col\">0,28 g</th><th scope=\"col\">0,30 g</th><th scope=\"col\">0,36 g</th><th scope=\"col\">0,43 g</th></tr></thead><tbody><tr><th scope=\"row\">250</th><td>0,58 J</td><td>0,73 J</td><td>0,81 J</td><td>0,87 J</td><td>1,05 J</td><td>1,25 J</td></tr><tr><th scope=\"row\">280</th><td>0,73 J</td><td>0,91 J</td><td>1,02 J</td><td>1,09 J</td><td>1,31 J</td><td>1,57 J</td></tr><tr><th scope=\"row\">300</th><td>0,84 J</td><td>1,05 J</td><td>1,17 J</td><td>1,25 J</td><td>1,51 J</td><td>1,80 J</td></tr><tr><th scope=\"row\">330</th><td>1,01 J</td><td>1,26 J</td><td>1,42 J</td><td>1,52 J</td><td>1,82 J</td><td>2,18 J</td></tr><tr><th scope=\"row\">350</th><td>1,14 J</td><td>1,42 J</td><td>1,59 J</td><td>1,71 J</td><td>2,05 J</td><td>2,45 J</td></tr><tr><th scope=\"row\">370</th><td>1,27 J</td><td>1,59 J</td><td>1,78 J</td><td>1,91 J</td><td>2,29 J</td><td>2,73 J</td></tr><tr><th scope=\"row\">400</th><td>1,49 J</td><td>1,86 J</td><td>2,08 J</td><td>2,23 J</td><td>2,68 J</td><td>3,20 J</td></tr><tr><th scope=\"row\">450</th><td>1,88 J</td><td>2,35 J</td><td>2,63 J</td><td>2,82 J</td><td>3,39 J</td><td>4,04 J</td></tr><tr><th scope=\"row\">500</th><td>2,32 J</td><td>2,90 J</td><td>3,25 J</td><td>3,48 J</td><td>4,18 J</td><td>4,99 J</td></tr><tr><th scope=\"row\">550</th><td>2,81 J</td><td>3,51 J</td><td>3,93 J</td><td>4,22 J</td><td>5,06 J</td><td>6,04 J</td></tr></tbody></table></div><p>Procura a linha com os FPS que o cronógrafo deu e a coluna da BB que usaste.</p>"
   ],
   [
    "Quantos FPS são a mesma energia com outra BB",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Joules</th><th scope=\"col\">0,20 g</th><th scope=\"col\">0,25 g</th><th scope=\"col\">0,28 g</th><th scope=\"col\">0,30 g</th><th scope=\"col\">0,36 g</th><th scope=\"col\">0,43 g</th></tr></thead><tbody><tr><th scope=\"row\">1,00 J</th><td>328</td><td>293</td><td>277</td><td>268</td><td>245</td><td>224</td></tr><tr><th scope=\"row\">1,14 J</th><td>350</td><td>313</td><td>296</td><td>286</td><td>261</td><td>239</td></tr><tr><th scope=\"row\">1,50 J</th><td>402</td><td>359</td><td>340</td><td>328</td><td>299</td><td>274</td></tr><tr><th scope=\"row\">2,00 J</th><td>464</td><td>415</td><td>392</td><td>379</td><td>346</td><td>316</td></tr><tr><th scope=\"row\">2,50 J</th><td>519</td><td>464</td><td>438</td><td>424</td><td>387</td><td>354</td></tr><tr><th scope=\"row\">3,50 J</th><td>614</td><td>549</td><td>519</td><td>501</td><td>457</td><td>419</td></tr></tbody></table></div><p>A linha de 3,5 J é o máximo legal em Espanha. Os outros países têm outros valores: procura o teu nas <a href=\"@normas/\">leis de airsoft por país</a>. Os campos costumam permitir menos.</p>"
   ],
   [
    "Como se calcula",
    "<p>Joules = ½ × peso da BB em quilos × velocidade em metros por segundo ao quadrado. Para passar de FPS a metros por segundo, multiplica por 0,3048.</p><p>Com BBs mais pesadas algumas réplicas dão mais joules do que com 0,20 g, porque aproveitam melhor o ar. Chama-se «joule creep». Mede sempre com a BB com que vais jogar.</p>"
   ]
  ],
  "faq": [
   [
    "Quantos joules são 350 FPS?",
    "Com BB de 0,20 g, 350 FPS são 1,14 joules. Com BB de 0,25 g, os mesmos 350 FPS são 1,42 joules."
   ],
   [
    "Quantos FPS são 1 joule?",
    "Com BB de 0,20 g, 1 joule são cerca de 328 FPS. Com 0,25 g são 293, e com 0,28 g são 277."
   ],
   [
    "Qual é o limite legal de joules no airsoft?",
    "Depende do país. Em Espanha são 3,5 joules, cerca de 614 FPS com BB de 0,20 g. O limite do teu campo será quase de certeza mais baixo."
   ]
  ]
 },
 "que-peso-de-bolas-airsoft-usar": {
  "corto": "0,20, 0,25, 0,28 ou mais, conforme a potência",
  "titulo": "Que peso de BBs de airsoft usar: 0,20, 0,25 ou 0,28",
  "h1": "Que peso de BBs de airsoft devo usar?",
  "desc": "Tabela para escolher BBs de airsoft de 0,20, 0,25, 0,28 g ou mais conforme os FPS e joules da tua réplica, e o que muda ao subir de peso.",
  "lead": "Para a maioria das réplicas elétricas e pistolas, começa com 0,25 g. Se a tua réplica passa de 1 joule ou jogas ao ar livre, experimenta 0,28 g. Os snipers usam de 0,40 g para cima.",
  "s": [
   [
    "Tabela de pesos conforme a potência",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">BB</th><th scope=\"col\">FPS (com 0,20 g)</th><th scope=\"col\">Joules</th></tr></thead><tbody><tr><th scope=\"row\">0,25 g</th><td>230–330</td><td>0,5–1,0</td></tr><tr><th scope=\"row\">0,28 g</th><td>330–400</td><td>1,0–1,5</td></tr><tr><th scope=\"row\">0,30 g</th><td>360–400</td><td>1,2–1,5</td></tr><tr><th scope=\"row\">0,36 g</th><td>400–470</td><td>1,5–2,0</td></tr><tr><th scope=\"row\">0,40 g</th><td>430–520</td><td>1,7–2,5</td></tr><tr><th scope=\"row\">0,43 g</th><td>450–520</td><td>1,9–2,5</td></tr><tr><th scope=\"row\">0,46 g*</th><td>490–700</td><td>2,2–4,5</td></tr></tbody></table></div><p>São os intervalos que a Novritsch dá, a título indicativo. *Em Espanha a BB não pode pesar mais de 0,45 g nem a réplica passar de 3,5 joules, por isso essa última linha não é permitida lá. Vê o limite no <a href=\"@normas/\">teu país</a>.</p>"
   ],
   [
    "O que muda ao subir de peso",
    "<ul><li><b>Mais pesada:</b> voa mais estável, o vento mexe-lhe menos e agrupa melhor ao longe. Demora mais a chegar.</li><li><b>Mais leve:</b> sai mais rápida, serve bem ao perto e é mais barata. Ao longe desvia-se mais cedo.</li></ul><p>Se mudas de peso, tens de <a href=\"@guias/como-regular-el-hop-up/\">regular o hop-up</a> outra vez. Se a tua réplica não consegue levantar a BB, baixa de peso.</p>"
   ],
   [
    "Antes de comprares",
    "<ul><li>Vê que BBs o teu campo permite: muitos limitam o peso ou pedem biodegradáveis.</li><li>Compra um saco pequeno de dois pesos e experimenta-os na tua réplica.</li><li>Não uses BBs apanhadas do chão: podem encravar ou partir a réplica.</li></ul><p>Aqui tens as <a href=\"@c/bolas-gas-y-consumibles/\">BBs e consumíveis do catálogo</a>.</p>"
   ]
  ],
  "faq": [
   [
    "BBs de 0,20 ou de 0,25 g?",
    "0,25 g para quase tudo: aguenta melhor o vento e agrupa melhor. Deixa as de 0,20 g para interior, réplicas fracas e para o cronógrafo."
   ],
   [
    "Que BBs uso numa pistola a gás?",
    "As de 0,25 g servem na maioria. Se levanta a BB com folga, experimenta 0,28 g."
   ],
   [
    "Que BBs usa um sniper de airsoft?",
    "Normalmente 0,40 ou 0,43 g. Em Espanha o máximo legal é 0,45 g."
   ]
  ]
 },
 "bateria-airsoft-7-4-o-11-1-mosfet": {
  "corto": "Qual serve na tua réplica e para que serve o mosfet",
  "titulo": "Bateria de airsoft: 7,4 ou 11,1 V? Quando pôr mosfet",
  "h1": "Bateria de airsoft: 7,4 ou 11,1 V? Preciso de mosfet?",
  "desc": "Que bateria pôr na tua réplica elétrica: LiPo de 7,4 V, de 11,1 V ou NiMH. O que desgasta as peças, o que faz um mosfet e como carregar em segurança.",
  "lead": "Se a tua réplica é de série, põe uma LiPo de 7,4 V. Uma de 11,1 V dá mais cadência e um gatilho mais rápido, mas desgasta mais depressa as peças: usa-a só se o fabricante a admitir e tiveres mosfet.",
  "s": [
   [
    "Comparação rápida",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">NiMH 9.6 V</th><th scope=\"col\">LiPo 7.4 V</th><th scope=\"col\">LiPo 11.1 V</th></tr></thead><tbody><tr><th scope=\"row\">Resposta</th><td>Normal</td><td>Boa</td><td>Muito rápida</td></tr><tr><th scope=\"row\">Desgaste</th><td>Baixo</td><td>Baixo</td><td>Alto</td></tr><tr><th scope=\"row\">Mosfet</th><td>Não é preciso</td><td>Recomendado</td><td>Sim</td></tr><tr><th scope=\"row\">Cuidados</th><td>Poucos</td><td>Carregador LiPo</td><td>Carregador LiPo</td></tr><tr><th scope=\"row\">Para quem</th><td>Quem não se quer complicar</td><td>Quase toda a gente</td><td>Réplicas preparadas</td></tr></tbody></table></div>"
   ],
   [
    "O que faz um mosfet",
    "<p>Sem mosfet, toda a corrente do motor passa pelos contactos do gatilho. Com voltagens altas saltam faíscas, queimam-se, e um dia a réplica deixa de disparar. Com mosfet, pelo gatilho passa só um sinal pequeno e a corrente vai direta ao motor.</p><p><b>Não</b> reforça a gearbox. Mesmo com mosfet, uma de 11,1 V continua a ser dura para o pinhão, as engrenagens e o pistão.</p>"
   ],
   [
    "O que ver antes de comprar",
    "<ol><li><b>Que caiba.</b> Mede o espaço: é o erro mais comum.</li><li><b>O conector.</b> Tamiya ou Deans (T). Tem de ser igual ao da tua réplica.</li><li><b>A voltagem</b> que o fabricante admite. «LiPo ready» não quer dizer que aguente 11,1 V.</li><li><b>Os mAh</b> dizem quanto dura. Sobre a potência não dizem nada.</li></ol><p>Vê as <a href=\"@c/baterias-y-cargadores-de-bateria/\">baterias do catálogo</a> e as <a href=\"@c/piezas-internas/\">peças internas</a>.</p>"
   ],
   [
    "Carregá-la em segurança",
    "<ul><li>Usa sempre um carregador LiPo com balanceador e liga a ficha pequena.</li><li>Não a deixes a carregar sozinha.</li><li>Se está inchada ou amolgada, não a uses.</li><li>Desliga-a da réplica quando acabares.</li><li>Se vais passar semanas sem jogar, guarda-a a meia carga, com o modo «storage» do carregador.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Posso pôr uma de 11,1 V numa réplica de série?",
    "Só se o fabricante disser que a aguenta. Se não, usa uma de 7,4 V: funciona bem e desgasta muito menos as peças."
   ],
   [
    "O que é um mosfet no airsoft?",
    "Uma placa que tira a corrente forte dos contactos do gatilho e a manda direta ao motor. Protege-os e melhora a resposta."
   ],
   [
    "É melhor LiPo ou NiMH?",
    "Uma LiPo de 7,4 V responde melhor e ocupa menos espaço. A NiMH perdoa mais descuidos. Para começar servem as duas."
   ]
  ]
 },
 "como-regular-el-hop-up": {
  "corto": "O que é e como o afinar em cinco minutos",
  "titulo": "Hop-up no airsoft: o que é e como regulá-lo passo a passo",
  "h1": "Hop-up: o que é e como regulá-lo",
  "desc": "O hop-up faz a BB rodar para chegar mais longe. Como regulá-lo passo a passo, o que fazer se a BB sobe ou cai, e o que trocar se não a levanta.",
  "lead": "O hop-up é uma borracha que roça na BB e a faz rodar para trás, para voar mais direita e mais longe. Está bem quando a BB vai plana e só sobe um pouco no fim, mesmo antes de cair.",
  "s": [
   [
    "Como regulá-lo, passo a passo",
    "<ol><li>Põe os óculos e procura um sítio seguro com pelo menos 30 ou 40 metros livres.</li><li>Carrega a BB com que vais jogar. Se mudares de peso, tens de repetir.</li><li>Tira todo o hop-up. A BB vai cair cedo.</li><li>Sobe aos poucos e dispara várias vezes em semi depois de cada clique.</li><li>Quando a BB começar a subir demasiado, volta um clique atrás.</li><li>Para quando ela for plana e só subir um pouco no fim.</li></ol>"
   ],
   [
    "O que te dizem os teus tiros",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">O que vês</th><th scope=\"col\">O que se passa</th><th scope=\"col\">O que fazer</th></tr></thead><tbody><tr><th scope=\"row\">A BB cai logo</th><td>Pouco hop-up</td><td>Sobe um clique</td></tr><tr><th scope=\"row\">A BB sobe para o céu</th><td>Hop-up a mais</td><td>Baixa um clique</td></tr><tr><th scope=\"row\">Umas sobem e outras caem</th><td>Borracha suja ou gasta, ou BBs más</td><td>Limpa o cano e experimenta outras BBs</td></tr><tr><th scope=\"row\">Nem no máximo a levanta</th><td>BB muito pesada</td><td>Baixa de peso ou troca a borracha</td></tr><tr><th scope=\"row\">Vai sempre para um lado</th><td>Borracha torcida ou mal posta</td><td>Desmonta e volta a colocá-la</td></tr></tbody></table></div>"
   ],
   [
    "Onde está a roda",
    "<p>Na maioria das M4 elétricas fica atrás da janela de ejeção: puxa a alavanca de armar e vês. Em muitas pistolas tens de puxar para trás ou tirar a corrediça. Noutras, como a <a href=\"@p/novritsch-ssp28/\">SSP28</a>, regula-se por cima com uma chave. Se não a encontras, vê o manual.</p>"
   ],
   [
    "Se já não dá mais",
    "<p>As primeiras coisas a trocar são a borracha e o nub, que são baratos. Antes de encomendares, vê se servem na tua réplica: aqui tens as <a href=\"@c/hop-up-y-canones-internos/\">borrachas e canos do catálogo</a>. Dúvidas com a BB? Vê <a href=\"@guias/que-peso-de-bolas-airsoft-usar/\">que peso usar</a>.</p>"
   ]
  ],
  "faq": [
   [
    "O que é o hop-up no airsoft?",
    "Uma borracha dentro da réplica que roça a BB por cima e a faz rodar para trás. Essa rotação mantém-na mais tempo no ar."
   ],
   [
    "De quanto em quanto tempo se regula o hop-up?",
    "Sempre que mudares de peso de BB. Também convém confirmá-lo no início do jogo, porque o frio e o calor mexem com ele."
   ],
   [
    "O hop-up dá mais potência?",
    "Não. Dá mais alcance útil, porque a BB demora mais a cair, mas não a faz sair com mais força."
   ]
  ]
 },
 "que-replica-de-airsoft-comprar-para-empezar": {
  "corto": "Elétrica, gás, mola ou HPA, e o que comprar primeiro",
  "titulo": "Que réplica de airsoft comprar para começar: AEG, gás ou HPA",
  "h1": "Que réplica de airsoft compro para começar?",
  "desc": "As diferenças entre réplicas elétricas (AEG), a gás (GBB), de mola e HPA, qual é melhor para começar e o que mais precisas para o primeiro jogo.",
  "lead": "Para começar recomendamos uma elétrica (AEG): funciona a bateria, não depende do gás nem do tempo e gasta pouco. Antes de comprares seja o que for, aluga num campo e experimenta um jogo.",
  "s": [
   [
    "AEG, GBB, mola ou HPA",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Tipo</th><th scope=\"col\">Como funciona</th><th scope=\"col\">O bom</th><th scope=\"col\">O mau</th></tr></thead><tbody><tr><th scope=\"row\">AEG</th><td>Bateria e motor</td><td>Fácil, barata de usar, muitas BBs</td><td>Pouco recuo</td></tr><tr><th scope=\"row\">GBB</th><td>Gás, com recuo</td><td>A mais realista</td><td>Dá-se mal com o frio, carregadores caros</td></tr><tr><th scope=\"row\">Mola</th><td>Arma-se à mão</td><td>Simples e fiável</td><td>Um tiro de cada vez</td></tr><tr><th scope=\"row\">HPA</th><td>Ar de uma garrafa</td><td>Muito regular</td><td>Cara e com mangueira</td></tr></tbody></table></div><p>Podes vê-las por tipo: <a href=\"@c/fusiles-de-asalto/aeg/\">espingardas elétricas</a>, <a href=\"@c/fusiles-de-asalto/gbb/\">espingardas a gás</a>, <a href=\"@c/pistolas/\">pistolas</a> e <a href=\"@c/dmr-y-francotirador/\">espingardas de sniper</a>.</p>"
   ],
   [
    "Em que gastar primeiro",
    "<ol><li><b>Proteção.</b> Óculos ou máscara feitos para airsoft, que aguentem impactos. Aqui não poupes. Vê os <a href=\"@c/gafas-y-mascaras/\">óculos e máscaras</a>.</li><li><b>Botas</b> que segurem o tornozelo.</li><li><b>A réplica.</b></li><li><b>Dois ou três carregadores a mais,</b> antes de uma réplica mais cara.</li><li><b>Uma bateria e um bom carregador.</b> Explicamos em <a href=\"@guias/bateria-airsoft-7-4-o-11-1-mosfet/\">que bateria escolher</a>.</li></ol>"
   ],
   [
    "Como escolher o modelo",
    "<ul><li><b>Onde jogas?</b> Em interior, algo curto. Na mata, uma espingarda normal.</li><li><b>Há peças?</b> As de M4 e AK encontram-se em todo o lado. Vê as <a href=\"@compatibles/m4-aeg/\">peças compatíveis com M4</a>.</li><li><b>O que falha?</b> Lê os problemas antes de pagares em <a href=\"@merece-la-pena/\">Vale a pena?</a></li></ul><p>Não comeces como sniper: é a função que mais frustra as pessoas. Queres que te sugiramos três modelos? Faz o <a href=\"@tu-replica/\">teste de sete perguntas</a>.</p>"
   ],
   [
    "Os papéis",
    "<p>Cada país tem as suas regras de idade, potência e licenças: vê o teu nas <a href=\"@normas/\">leis de airsoft por país</a>. Em Espanha precisas de um cartão da câmara municipal para levar e usar a réplica fora de casa, e está tudo em <a href=\"@guias/airsoft-legal-espana-tarjeta-de-armas/\">a lei do airsoft em Espanha</a>.</p>"
   ]
  ],
  "faq": [
   [
    "O que é melhor para começar, AEG ou GBB?",
    "Uma AEG. É mais fácil de usar, os carregadores custam menos e funciona igual no inverno. A GBB é mais divertida de disparar, mas pede mais dinheiro e cuidados."
   ],
   [
    "O que preciso para o meu primeiro jogo?",
    "Óculos ou máscara de airsoft, roupa comprida e botas. A réplica podes alugar em muitos campos."
   ],
   [
    "Compro primeiro a pistola ou a espingarda?",
    "A espingarda. Com ela podes jogar o jogo todo, e a pistola é um extra."
   ]
  ],
  "nota": "As recomendações deste guia são a nossa opinião."
 },
 "gafas-airsoft-antivaho": {
  "corto": "Que marcação procurar e como evitar que embaciem",
  "titulo": "Óculos de airsoft antiembaciamento: quais e que norma",
  "h1": "Óculos de airsoft que não embaciam: como escolher",
  "desc": "Que óculos de airsoft embaciam menos: lente dupla, ventoinha ou rede. O que querem dizer EN 166 F, B e A, e o que fazer se usas óculos graduados.",
  "lead": "Procura óculos fechados com lente dupla (térmica) e marcação EN 166 B. Se mesmo assim embaciarem, o que funciona melhor é uma ventoinha. Nenhuns são infalíveis: também conta quanto suas e que máscara levas por baixo.",
  "s": [
   [
    "Primeiro a proteção: o que quer dizer EN 166",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Marca</th><th scope=\"col\">Velocidade do teste</th><th scope=\"col\">Energia</th><th scope=\"col\">Para airsoft</th></tr></thead><tbody><tr><th scope=\"row\">F</th><td>45 m/s</td><td>0,87 J</td><td>Curta: abaixo de muitas réplicas</td></tr><tr><th scope=\"row\">B</th><td>120 m/s</td><td>6,2 J</td><td>A que recomendamos</td></tr><tr><th scope=\"row\">A</th><td>190 m/s</td><td>15,5 J</td><td>Mais do que suficiente</td></tr></tbody></table></div><p>O teste faz-se com uma esfera de aço de 6 mm e 0,86 gramas. A letra vem gravada na lente ou na armação. Se só diz «EN 166», sem letra, não sabes que impacto aguenta.</p><p>Outros bons sinais são <b>Z87+</b> (com o sinal mais, porque o teste sem ele é mais fraco), <b>MIL-PRF-32432</b> e <b>ASTM F2879</b>, feita para airsoft. Compara com os joules do teu campo na <a href=\"@guias/calculadora-fps-julios-airsoft/\">calculadora</a>.</p>"
   ],
   [
    "Que tipo embacia menos",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Tipo</th><th scope=\"col\">Embaciamento</th><th scope=\"col\">Desvantagem</th></tr></thead><tbody><tr><th scope=\"row\">Lente simples com camada antiembaciamento</th><td>Aguenta um bocado</td><td>A camada gasta-se e risca se a esfregares molhada</td></tr><tr><th scope=\"row\">Lente dupla (térmica)</th><td>Bastante melhor</td><td>Precisa de ventilação; a água entre as lentes custa a sair</td></tr><tr><th scope=\"row\">Com ventoinha</th><td>O mais eficaz, segundo vários jogadores</td><td>Mais cara e leva pilhas</td></tr><tr><th scope=\"row\">Rede</th><td>Não embacia</td><td>Vê-se pior e podem entrar pedaços de BB</td></tr><tr><th scope=\"row\">Máscara completa de paintball</th><td>Muito pouco</td><td>Volumosa, e custa encostar a réplica ao ombro</td></tr></tbody></table></div><p>Os jogadores não estão de acordo sobre a rede: há quem a use há anos sem problemas e quem nunca a usaria, porque normalmente não tem nenhuma norma e uma BB pode partir-se contra o metal. Nós recomendamos lente.</p>"
   ],
   [
    "Porque embaciam e o que fazer",
    "<p>O ar quente e húmido da cara toca numa lente mais fria e condensa. Por ordem, de grátis a caro:</p><ol><li><b>Vê a máscara de baixo.</b> Muitas mandam a respiração para cima, direta aos óculos. Experimenta outra ou uma gola de tecido.</li><li><b>Veste-te com menos roupa.</b> Menos suor, menos embaciamento.</li><li><b>Mexe-te.</b> Ao andar entra ar e desembaciam.</li><li><b>Toalhetes antiembaciamento.</b> Ajudam, embora com muito suor acabem por deixar a lente turva.</li><li><b>Lente dupla.</b></li><li><b>Uma ventoinha,</b> nos óculos ou acrescentada.</li></ol><p>Nunca tires os óculos dentro do campo para os limpares. Vai para a zona segura.</p>"
   ],
   [
    "Se usas óculos graduados",
    "<ul><li><b>Inserto graduado:</b> uma armação pequena que vai por dentro. Tem de ser o do teu modelo, como o dos <a href=\"@p/swisseye-f-tac-goggle-smoke-orange-clear/\">SwissEye F-Tac</a>.</li><li><b>Óculos para pôr por cima (OTG):</b> vê se não apertam as hastes nem tocam nas tuas lentes.</li><li><b>Lentes de contacto:</b> o mais cómodo se já as usas.</li></ul><p>Os teus óculos do dia a dia não protegem: precisas sempre de algo por cima.</p>"
   ],
   [
    "Como cuidar deles",
    "<ul><li>Se estão molhados, seca-os com toques de microfibra. Não esfregues.</li><li>Sem álcool nem solventes: comem a camada antiembaciamento.</li><li>Não os guardes húmidos num estojo fechado.</li><li>Troca-os se a lente tiver uma fenda ou uma marca clara de impacto.</li></ul><p>Vê todos os <a href=\"@c/gafas-y-mascaras/\">óculos e máscaras do catálogo</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Que óculos de airsoft não embaciam?",
    "Nenhuns a 100%. Os que têm ventoinha embaciam menos, e a seguir os de lente dupla com boa ventilação. A rede não embacia, mas protege pior dos pedaços de BB."
   ],
   [
    "Os óculos EN 166 F servem para airsoft?",
    "A F testa-se com 0,87 joules, menos do que dão muitas réplicas. É melhor a EN 166 B, testada com cerca de 6,2 joules."
   ],
   [
    "Posso usar óculos de sol ou de obra?",
    "De sol, não. De obra, só se a marcação de impacto for suficiente e fecharem bem dos lados. Pelos espaços podem entrar ricochetes."
   ],
   [
    "Pode-se jogar airsoft com óculos graduados?",
    "Sim, mas sempre com proteção por cima ou com um inserto graduado dentro dos óculos de airsoft."
   ]
  ],
  "nota": "Recomendar lente com EN 166 B é a nossa opinião. Não testámos nenhum destes óculos em laboratório. Vê também que proteção exige o teu campo."
 },
 "mejores-replicas-airsoft-calidad-precio": {
  "corto": "Specna, Cyma ou G&G: o que comprar por menos de 200 €",
  "titulo": "Melhores réplicas de airsoft qualidade-preço (até 200 €)",
  "h1": "As melhores réplicas de airsoft em qualidade-preço",
  "desc": "Que réplica de airsoft comprar por menos de 200 €: Specna Arms, Cyma ou G&G. O bom e o mau de cada uma segundo os jogadores, com preços.",
  "lead": "Por menos de 200 €, os jogadores costumam recomendar três caminhos: uma M4 da Specna Arms, uma M4 da G&G ou uma AK metálica da Cyma. Em pistola, a AAP-01. Escolhe primeiro a forma de que gostas, porque as diferenças entre elas são pequenas.",
  "s": [
   [
    "Comparação rápida",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Réplica</th><th scope=\"col\">Preço</th><th scope=\"col\">O melhor</th><th scope=\"col\">O pior</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/cyma-cm513-m4/\">Cyma CM513 (M4)</a></th><td>99,90 €</td><td>O mais barato para começar</td><td>As M4 da Cyma agradam menos do que as AK</td></tr><tr><th scope=\"row\"><a href=\"@p/g-g-cm16-raider/\">G&amp;G CM16 Raider</a></th><td>141,71 €</td><td>Fabrico mais regular</td><td>Hop-up antigo, que pode mexer-se sozinho</td></tr><tr><th scope=\"row\"><a href=\"@p/specna-arms-sa-e01-edge/\">Specna Arms SA-E01 Edge</a></th><td>142,75 €</td><td>Muito equipamento pelo preço</td><td>Queixas do controlo de qualidade em 2021</td></tr><tr><th scope=\"row\"><a href=\"@p/cyma-cm047c-ak74-black-full-metal/\">Cyma CM047C (AK74)</a></th><td>163,90 €</td><td>Metálica e com boa fama</td><td>Pesa mais do que uma M4 de plástico</td></tr><tr><th scope=\"row\"><a href=\"@p/cyma-cm032-m14/\">Cyma CM032 (M14)</a></th><td>181,90 €</td><td>Muito alcance de série, segundo dois donos</td><td>Comprida e pesada</td></tr><tr><th scope=\"row\"><a href=\"@p/action-army-aap-01-assassin/\">Action Army AAP-01</a></th><td>94,90 €</td><td>A pistola com mais peças</td><td>O cão gasta-se</td></tr></tbody></table></div><p class=\"s\">Preços da AirsoftZone, loja com que colaboramos, a 20 de dezembro de 2026. Mudam muitas vezes: vê o de hoje na ficha.</p>"
   ],
   [
    "Specna Arms, Cyma ou G&G?",
    "<ul><li><b>Specna Arms.</b> Tens mais pelo mesmo dinheiro. A linha <a href=\"@p/specna-arms-sa-c02-core/\">Core</a> traz hop-up rotativo e troca rápida de mola, segundo um jogador que as desmontou. A queixa mais repetida é que umas saem mais bem acabadas do que outras.</li><li><b>Cyma.</b> As AK metálicas (as CM.04x) são o que mais se recomenda da marca. Melhorou muito nos últimos anos.</li><li><b>G&amp;G.</b> As M4 têm fama de sair bem de fábrica. Em troca, as CM16 básicas têm um hop-up mais antigo e menos preciso.</li></ul><p>Quase tudo o que lemos vem de fóruns britânicos entre 2021 e 2025. São opiniões de jogadores; não testámos nós as réplicas.</p>"
   ],
   [
    "Quanto vais gastar a sério",
    "<p>O preço da réplica não é o total. Conta também com:</p><ul><li><b>Óculos ou máscara.</b> Primeiro que tudo. Vê <a href=\"@guias/gafas-airsoft-antivaho/\">como escolher</a>.</li><li><b>Bateria e carregador LiPo.</b> Não poupes no carregador: os mais baratos podem não recuperar uma bateria muito descarregada. Ajudamos-te com <a href=\"@guias/bateria-airsoft-7-4-o-11-1-mosfet/\">a bateria</a>.</li><li><b>Mais um ou dois carregadores.</b></li><li><b>BBs</b> de 0,25 g ou mais.</li></ul>"
   ],
   [
    "Como escolher entre duas parecidas",
    "<ol><li><b>Leva a de que gostas.</b> É a que vais mesmo usar.</li><li><b>Vê os carregadores.</b> Os de M4 e AK estão em todo o lado.</li><li><b>Vê as peças</b> em <a href=\"@compatibles/m4-aeg/\">peças compatíveis com M4</a>.</li><li><b>Lê os problemas</b> em <a href=\"@merece-la-pena/\">Vale a pena?</a></li><li><b>Pensa em segunda mão.</b> Pede para a ver disparar e para ver os papéis.</li></ol><p>Ainda com dúvidas? O <a href=\"@tu-replica/\">teste de sete perguntas</a> dá-te três modelos.</p>"
   ]
  ],
  "faq": [
   [
    "Qual é a melhor réplica de airsoft em qualidade-preço?",
    "Para a maioria, uma M4 elétrica da Specna Arms ou da G&G, ou uma AK metálica da Cyma. As três encontram-se por menos de 200 euros."
   ],
   [
    "A Specna Arms é uma boa marca?",
    "Para o preço, sim: os jogadores destacam tudo o que traz de série. A crítica mais repetida é que a qualidade varia um pouco de uma unidade para outra."
   ],
   [
    "A Cyma é uma boa marca?",
    "As AK metálicas têm muito boa fama para o que custam. As M4 dividem mais, embora os modelos novos tenham melhorado."
   ],
   [
    "Qual é a melhor pistola de airsoft em qualidade-preço?",
    "A Action Army AAP-01 é das mais recomendadas: anda pelos 95 euros e tem imensas peças. Conta com trocar-lhe o cão mais cedo ou mais tarde."
   ]
  ],
  "nota": "A seleção é nossa, feita a partir do que dizem os jogadores nas fontes. Não experimentámos todos estes modelos. A AirsoftZone é uma loja parceira e alguns links de lojas podem ser de afiliado, mas as réplicas fomos nós que as escolhemos."
 },
 "francotirador-airsoft-barato": {
  "corto": "O que comprar, o que trocar e quanto custa mesmo",
  "titulo": "Sniper de airsoft barata: qual comprar e melhorar",
  "h1": "Sniper de airsoft barata: qual comprar",
  "desc": "A melhor sniper de airsoft barata para começar: Cyma CM.701, T11 ou TAC-41. O que trocar primeiro, quanto custa mesmo e quantos FPS precisas.",
  "lead": "Para experimentares sem gastar muito, a Cyma CM.701: anda pelos 120 € e aceita muitas peças de VSR-10. Mas uma sniper barata de série mal chega mais longe do que uma boa elétrica. A diferença vem do hop-up e da BB pesada, muito mais do que dos FPS.",
  "s": [
   [
    "O que comprar conforme o orçamento",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Réplica</th><th scope=\"col\">Preço</th><th scope=\"col\">Para quem</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/cyma-cm701-vsr-10-bolt-action-sniper-rifle/\">Cyma CM.701</a></th><td>119,90 €</td><td>Ver se gostas e melhorá-la aos poucos</td></tr><tr><th scope=\"row\"><a href=\"@p/action-army-aac-t11-short-bolt-action-sniper-rifle/\">Action Army T11 curta</a></th><td>209,90 €</td><td>Gastar um pouco mais e ter de série o gatilho de 90 graus</td></tr><tr><th scope=\"row\"><a href=\"@p/novritsch-ssg10-a3/\">Novritsch SSG10 A3</a></th><td>Ver ficha</td><td>Jogar quase sem mexer em nada</td></tr><tr><th scope=\"row\"><a href=\"@p/silverback-tac-41/\">Silverback TAC-41</a></th><td>Ver ficha</td><td>Quem já sabe que isto é a sua praia</td></tr></tbody></table></div><p class=\"s\">Preços da AirsoftZone, loja com que colaboramos, a 20 de dezembro de 2026.</p><p>Nos fóruns também recomendam muito a JG BAR-10. Aceita peças de VSR-10 e o cilindro aguenta bem. As Well MB-03 são baratas, mas várias peças são próprias e complicam os upgrades.</p>"
   ],
   [
    "Porquê a VSR-10",
    "<p>É o sistema com mais peças. Se começas com uma compatível, as peças que comprares servem-te mesmo que mudes de sniper. «Compatível» nem sempre é a 100%, por isso confirma cada peça com o teu modelo exato.</p><p>A original é a <a href=\"@p/tokyo-marui-vsr-10-pro-sniper/\">Tokyo Marui VSR-10</a>, muito bem ajustada e com pouca potência de série.</p>"
   ],
   [
    "O que trocar, e por que ordem",
    "<ol><li><b>BBs pesadas.</b> De 0,40 g ou mais, até ao limite do teu país (0,45 g em Espanha). É a mudança mais barata.</li><li><b>Borracha de hop-up</b> (desde uns 5 €), e regula-a com calma. Vê <a href=\"@guias/como-regular-el-hop-up/\">como se faz</a>.</li><li><b>Câmara de hop-up</b> (de 27 a 60 €). É ela que levanta a BB pesada sempre da mesma forma.</li><li><b>Cano interno</b> e espaçadores para não abanar.</li><li><b>Mola, pistão e gatilho.</b> No fim, e juntos: com uma mola forte, as peças de série sofrem. Para a CM.701 há um <a href=\"@p/cyma-cm701-upgrade-piston-spring-spring-guide-kit/\">kit de mola, pistão e guia</a> (34,90 €).</li></ol><p>Está tudo em <a href=\"@c/hop-up-y-canones-internos/\">hop-up e canos</a> e <a href=\"@c/piezas-internas/\">peças internas</a>.</p>"
   ],
   [
    "Quantos FPS preciso?",
    "<p>Menos do que pensas. Um jogador com duas snipers muito trabalhadas resume-o assim: manda o hop-up, os FPS quase não mudam nada. Mede em joules e com a BB com que jogas.</p><p>A lei põe um máximo (3,5 joules em Espanha; vê <a href=\"@normas/\">o do teu país</a>), mas o campo põe o seu e costuma pedir uma <b>distância mínima de tiro</b>. Pergunta antes de comprares uma mola e usa a <a href=\"@guias/calculadora-fps-julios-airsoft/\">calculadora</a>.</p>"
   ],
   [
    "O que saber antes de começar",
    "<ul><li><b>Precisas de uma pistola</b> para quando estão perto.</li><li><b>A mira compra-se à parte</b> em muitos modelos.</li><li><b>Há dias de três tiros.</b> Pede mais paciência e esconder-se do que pontaria.</li><li><b>Melhorá-la custa mais do que a própria sniper.</b> Se só queres chegar longe, uma elétrica bem afinada anda lá perto e dispara muito mais.</li></ul><p>Em Espanha uma sniper de mola é de categoria 4.ª, 2, por isso vai no <a href=\"@guias/airsoft-legal-espana-tarjeta-de-armas/\">cartão B</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Qual é a melhor sniper de airsoft barata?",
    "Para começar, a Cyma CM.701: anda pelos 120 euros e aceita muitas peças de VSR-10. Se podes gastar uns 210 euros, vê a Action Army T11."
   ],
   [
    "Que alcance tem uma sniper de airsoft?",
    "Depende sobretudo do hop-up e da BB. Um jogador com uma VSR muito melhorada e BBs de 0,48 g fala de uns 75 metros efetivos. Em Espanha essa BB não é legal, e uma barata de série fica bastante abaixo."
   ],
   [
    "É boa ideia começar no airsoft como sniper?",
    "Não recomendamos. É frustrante ao princípio e os upgrades são caros. É melhor começar com uma espingarda elétrica."
   ],
   [
    "Que cartão precisa uma sniper de airsoft em Espanha?",
    "Se é de mola, o cartão B. É a tua câmara municipal que o dá."
   ]
  ],
  "nota": "A seleção e a ordem dos upgrades são a nossa opinião a partir das fontes. A AirsoftZone é uma loja parceira e alguns links de lojas podem ser de afiliado."
 },
 "mejoras-aap-01": {
  "corto": "O que trocar primeiro, com peças e preços",
  "titulo": "Upgrades para a AAP-01: o que trocar primeiro e preços",
  "h1": "Upgrades para a AAP-01: o que trocar primeiro",
  "desc": "Os melhores upgrades para a Action Army AAP-01 por ordem: borracha e hop-up, cão de aço, cano, short stroke e coronha. Com peças e preços.",
  "lead": "Começa pela borracha do hop-up, que é o que mais se nota por menos dinheiro. Depois, o cão de aço, porque o de série gasta-se. O resto depende de quereres precisão, cadência ou uma carabina.",
  "s": [
   [
    "Ordem recomendada",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Upgrade</th><th scope=\"col\">Para quê</th><th scope=\"col\">Preço</th></tr></thead><tbody><tr><th scope=\"row\">1. Borracha de hop-up</th><td>Agrupa melhor e levanta BBs mais pesadas</td><td>Desde 5 €</td></tr><tr><th scope=\"row\">2. <a href=\"@p/action-army-aap01-tm-g18c-cnc-steel-hammer/\">Cão de aço</a></th><td>Para não te deixar ficar mal</td><td>28,90 €</td></tr><tr><th scope=\"row\">3. <a href=\"@p/action-army-aap01-hop-up-chamber/\">Câmara de hop-up</a></th><td>Ajuste mais fino</td><td>44,90 €</td></tr><tr><th scope=\"row\">4. <a href=\"@p/tti-airsoft-6-03-129mm-inner-barrel-for-aap01/\">Cano 6.03 de 129 mm</a></th><td>Um pouco mais de regularidade</td><td>19,90 €</td></tr><tr><th scope=\"row\">5. <a href=\"@p/tti-airsoft-cnc-short-stroke-kit-for-aap01/\">Kit short stroke</a></th><td>Mais cadência e menos gás por tiro</td><td>12,90 €</td></tr></tbody></table></div><p class=\"s\">Preços da AirsoftZone, loja com que colaboramos, a 20 de dezembro de 2026.</p><p>Muda uma coisa, testa-a e depois passa à seguinte. Se mudares cinco de uma vez e falhar, não vais saber qual é.</p>"
   ],
   [
    "Se queres precisão",
    "<p>Borracha nova e câmara de hop-up. O ajuste de série é incómodo porque tens de desmontar para lhe chegar. As câmaras <b>TDC</b> regulam-se por cima, como esta da <a href=\"@p/tti-airsoft-aap01-aap01c-one-piece-full-cnc-tdc-hop-up-unit/\">TTI para AAP-01 e AAP-01C</a> (58,90 €).</p><p>O cano deixa-o para depois: sem um bom hop-up quase não se nota.</p>"
   ],
   [
    "Se queres que dure",
    "<p>O cão de série é o ponto fraco, sobretudo se disparas em rajada. Podes esperar que falhe ou trocá-lo antes. Vê também o <a href=\"@p/tti-airsoft-aap01-tm-g18c-stainless-steel-hammer-set/\">conjunto completo de aço inoxidável</a> (44,90 €). Põe massa nas peças de metal que roçam e silicone nos vedantes.</p>"
   ],
   [
    "Se queres cadência",
    "<p>O short stroke encurta o percurso da culatra. Costuma ir com uma mola de recuo mais forte. Se exagerares, a pistola pode deixar de ficar aberta quando acabam as BBs e alimentar mal.</p><p>Antes de a subires, pensa que em rajada esvazias o carregador num instante, e pergunta se o teu campo a deixa usar.</p>"
   ],
   [
    "Se queres uma carabina",
    "<ul><li><a href=\"@p/action-army-aap01-folding-stock/\">Coronha rebatível</a> (41,90 €): o que mais ajuda a apontar.</li><li><a href=\"@p/tti-airsoft-ar-stock-adapter-for-aap01/\">Adaptador para coronha de AR</a> (69,90 €).</li><li><a href=\"@p/tti-airsoft-pcc-kit-for-aap01/\">Kit PCC</a> completo (196,90 €): mais do que a pistola, pensa bem.</li></ul><p>A lista completa de peças confirmadas está na <a href=\"@p/action-army-aap-01-assassin/\">ficha da AAP-01</a>.</p>"
   ],
   [
    "AAP-01 ou AAP-01C?",
    "<p>Algumas peças não servem nas duas. Os kits de corpo Black Mamba, por exemplo, são só para a AAP-01. Vê sempre se indicam o teu modelo.</p><p>As duas usam carregadores de Glock a gás no padrão Tokyo Marui. Os das Glock da GHK não servem.</p>"
   ]
  ],
  "faq": [
   [
    "Qual é a primeira coisa a trocar na AAP-01?",
    "A borracha do hop-up. Custa uns 5 euros e é o que mais melhora o agrupamento. A seguir vem o cão de aço."
   ],
   [
    "Que carregadores usa a AAP-01?",
    "Carregadores de Glock a gás no padrão Tokyo Marui. Os das Glock da GHK não funcionam."
   ],
   [
    "Vale a pena melhorar a AAP-01?",
    "A borracha e o cão, sim. Se vais gastar mais do que custa a pistola, pensa se não te compensa outra réplica."
   ],
   [
    "Que cartão de armas precisa a AAP-01 em Espanha?",
    "Dispara em automático, por isso em Espanha é de categoria 4.ª, 1, ou seja, o cartão A. Confirma-o nos papéis da tua."
   ]
  ],
  "nota": "As compatibilidades são as que as lojas indicam; não montámos todas estas peças. A ordem é a nossa opinião. A AirsoftZone é uma loja parceira e alguns links de lojas podem ser de afiliado."
 },
 "primera-partida-airsoft": {
  "corto": "O que levar, o que te vão perguntar e como corre o dia",
  "titulo": "O teu primeiro jogo de airsoft: o que levar e o que esperar",
  "h1": "O teu primeiro jogo de airsoft: o que levar e o que esperar",
  "desc": "Que roupa e proteção levar ao primeiro jogo de airsoft, como funcionam o crono e a zona segura e o que fazer quando te acertam.",
  "lead": "Reserva num campo que alugue material e leva roupa comprida, botas e água. A proteção dos olhos é a única coisa que não podes dispensar: pões antes de sair da zona segura e só tiras quando voltares.",
  "s": [
   [
    "Antes de ires",
    "<p>Escreve ao campo uns dias antes e pergunta:</p><ul><li>Se alugam réplicas e proteção, e o que inclui o preço.</li><li>O limite de joules e as BBs permitidas, se levares a tua réplica.</li><li>A idade mínima, e se os menores de 18 anos precisam de uma autorização assinada.</li><li>Se há comida. Muitos jogos duram a manhã toda.</li></ul>"
   ],
   [
    "O que vestir",
    "<ul><li><b>Olhos:</b> óculos fechados ou uma máscara feita para airsoft. Óculos de sol não servem. Vê os <a href=\"@c/gafas-y-mascaras/\">óculos e máscaras</a> do catálogo.</li><li><b>Boca:</b> uma meia máscara de rede ou tecido. O dentista sai caro.</li><li><b>Pés:</b> botas que segurem o tornozelo. Torcer um pé é mais provável do que levar uma BB num mau sítio.</li><li><b>Mãos e corpo:</b> luvas finas, mangas compridas, calças compridas. No primeiro dia não precisas de camuflado.</li><li><b>Na mochila:</b> muita água, comida, roupa para trocar, pensos e um pano vermelho.</li></ul>"
   ],
   [
    "Como corre o dia",
    "<ol><li><b>Inscrição.</b> Assinas um termo e dão-te uma equipa.</li><li><b>Crono.</b> A organização mede a potência de cada réplica. Se a tua passar o limite, fica de fora.</li><li><b>Regras de segurança.</b> Ouve até ao fim, porque cada campo tem as suas.</li><li><b>Jogos,</b> normalmente curtos, com pausas pelo meio.</li><li><b>Zona segura.</b> Entra-se com o carregador fora, a câmara vazia e a patilha de segurança posta. É o único sítio onde se tiram os óculos.</li></ol>"
   ],
   [
    "Quando te acertam",
    "<p>Levanta a mão, grita «hit», mostra o pano vermelho e sai por onde te disseram. Quem está eliminado não fala nem aponta inimigos.</p><p>O airsoft vive de cada um assumir os tiros que leva. Se tiveres dúvidas, assume. Se achares que alguém não assume os seus, avisa um marshal e continua a jogar.</p>"
   ],
   [
    "Erros habituais no primeiro dia",
    "<ul><li>Correr a fundo dez minutos e ficar sem forças.</li><li>Continuar atrás do mesmo abrigo depois de te verem.</li><li>Ires sozinho. Fica com alguém experiente e diz-lhe que é o teu primeiro jogo.</li><li>Apareceres com uma réplica nova que nunca testaste. Aluga primeiro e depois faz o nosso <a href=\"@tu-replica/\">teste de sete perguntas</a>.</li></ul>"
   ]
  ],
  "faq": [
   [
    "O airsoft dói?",
    "Arde um pouco, sobretudo de perto e na pele nua. Através de roupa comprida parece um beliscão e pode deixar marca uns dias."
   ],
   [
    "Posso ir sozinho ao primeiro jogo?",
    "Sim. Nos jogos abertos as equipas fazem-se na hora. Diz à organização que és novo."
   ],
   [
    "Preciso de cartão em Espanha se alugar?",
    "O cartão espanhol é para a réplica que levas e usas fora de casa. Uma alugada é do campo, por isso pergunta-lhes o que precisas de levar."
   ]
  ],
  "nota": "As regras e os preços mudam de campo para campo. Se algo aqui for diferente do que diz o teu, segue o campo."
 },
 "modos-de-juego-airsoft": {
  "corto": "Dominação, capturar a bandeira, CQB, milsim e speedsoft",
  "titulo": "Modos de jogo de airsoft: CQB, milsim, speedsoft e mais",
  "h1": "Os modos de jogo do airsoft e qual te serve",
  "desc": "O que muda entre jogos abertos, capturar a bandeira, dominação, CQB, speedsoft e milsim: duração, ritmo e qual serve a quem começa.",
  "lead": "Começa por um jogo aberto de domingo: várias rondas curtas, regras simples e jogadores de todos os níveis. Deixa os milsims de 12 ou 24 horas para quando souberes que material nunca usas.",
  "s": [
   [
    "Comparação rápida",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Tipo</th><th scope=\"col\">Duração</th><th scope=\"col\">Ritmo</th><th scope=\"col\">Para quem</th></tr></thead><tbody><tr><th scope=\"row\">Jogo aberto</th><td>4 a 8 horas, em rondas</td><td>Variado</td><td>Toda a gente</td></tr><tr><th scope=\"row\">CQB</th><td>Rondas curtas</td><td>Rápido, a poucos metros</td><td>Quem quer ação constante</td></tr><tr><th scope=\"row\">Speedsoft</th><td>Rondas muito curtas</td><td>A fundo</td><td>Jogadores de competição</td></tr><tr><th scope=\"row\">Milsim</th><td>12, 24 ou 48 horas</td><td>Esperas longas, picos repentinos</td><td>Equipas experientes</td></tr></tbody></table></div><p>Estes nomes dizem onde e como se joga. Os objetivos abaixo podem aparecer em qualquer um.</p>"
   ],
   [
    "Objetivos comuns",
    "<ul><li><b>Eliminação.</b> Ganha a última equipa com jogadores.</li><li><b>Capturar a bandeira.</b> Leva a bandeira inimiga para a tua base, ou uma bandeira central para a deles. Pergunta o que acontece quando acertam em quem a leva: às vezes um colega apanha-a, às vezes volta ao início.</li><li><b>Dominação.</b> Pontuas enquanto seguras pontos do mapa. Costuma ganhar a equipa mais organizada, mesmo que atire pior.</li><li><b>Ataque e defesa.</b> Uma equipa segura uma posição enquanto o relógio corre contra a outra.</li><li><b>VIP ou resgate.</b> É preciso escoltar alguém ou tirá-lo de lá.</li></ul>"
   ],
   [
    "Milsim",
    "<p>O milsim tenta parecer uma operação militar. Conta com cadeia de comando, uma farda por lado, carregadores de baixa capacidade e poucos respawns. Vais passar muito tempo a andar ou de guarda, por isso as botas, a água e o rádio contam mais do que a réplica.</p>"
   ],
   [
    "Speedsoft",
    "<p>Equipas pequenas, cinco contra cinco por exemplo, num campo curto com obstáculos. Corre-se muito, leva-se pouco e volta-se logo ao jogo. A cadência e o automático dependem do campo.</p>"
   ],
   [
    "Que réplica serve",
    "<p>Uma espingarda elétrica normal serve em todos. Algo curto, como uma <a href=\"@c/subfusiles/\">pistola-metralhadora</a>, dá jeito no CQB. Para campos abertos e alvos distantes, vê <a href=\"@guias/montar-dmr-airsoft/\">como montar um DMR</a>.</p>"
   ]
  ],
  "faq": [
   [
    "O que quer dizer CQB?",
    "Close quarters battle: edifícios, armazéns e corredores, com tiros a poucos metros."
   ],
   [
    "Qual é a diferença entre milsim e um jogo normal?",
    "O milsim dura muito mais e acrescenta cadeia de comando, fardas e limites de munição. Os jogos normais têm rondas curtas e respawns frequentes."
   ]
  ]
 },
 "transportar-replica-airsoft": {
  "corto": "De carro, a pé, de avião e se a polícia te mandar parar",
  "titulo": "Como transportar uma réplica de airsoft em Espanha",
  "h1": "Como transportar a tua réplica de airsoft em Espanha",
  "desc": "Como levar uma réplica de airsoft em Espanha de carro, na rua ou de avião: saco, cartão, o que fazer se te pararem e as mudanças de dezembro de 2026.",
  "lead": "Leva-a descarregada, num saco fechado, com o cartão, e só no caminho entre casa e o campo. No carro, vai na bagageira. Para voos, pede a resposta da companhia por escrito antes de comprares o bilhete.",
  "s": [
   [
    "O que pedem as regras",
    "<ul><li><b>Cartão.</b> O artigo 105 do Regulamento de Armas espanhol diz que as armas de categoria 4 têm de andar com o seu cartão fora de casa. É a câmara municipal que o emite.</li><li><b>Saco.</b> O artigo 149 permite levá-las na via pública urbana desmontadas, ou dentro da caixa ou do saco, entre o sítio onde se guardam e aquele onde o uso está autorizado.</li><li><b>Município.</b> O cartão só vale no município que o emitiu. Se jogares noutro, pergunta ao campo ou à câmara de lá.</li></ul><p>A lei espanhola limita as réplicas de airsoft a 3,5 joules e as BBs a 0,45 g.</p>"
   ],
   [
    "O que mudou em dezembro de 2026",
    "<p>O Real Decreto 1099/2026, em vigor desde 19 de dezembro, altera os artigos 28.10, 30, 146 e 156.j. Os artigos 105 e 149, os do cartão e do saco, não estão nessa lista.</p><p>O artigo 146 trata de levar armas em estabelecimentos públicos e ajuntamentos, e o 156.j passa a incluir a exibição de armas entre as infrações com multa. Não entres num bar com a réplica nem a mostres no parque de estacionamento.</p>"
   ],
   [
    "No carro",
    "<ol><li>Tira o carregador e dispara em seco na zona segura para esvaziar a câmara.</li><li>Desliga a bateria ou solta o gás.</li><li>Põe a réplica num saco fechado e opaco, com os carregadores à parte.</li><li>Leva-a na bagageira e vai direto ao campo ou a casa.</li><li>Tem à mão a identificação, o cartão e a fatura.</li></ol><p>Se parares para comer, não deixes a réplica à vista nem o carro sozinho muito tempo.</p>"
   ],
   [
    "Se a polícia te mandar parar",
    "<p>Diz com calma que tens uma réplica de airsoft na bagageira, com o cartão, e que vens de jogar. Não a tires nem abras o saco até te pedirem. À distância ninguém a distingue de uma arma de fogo.</p>"
   ],
   [
    "De avião",
    "<ul><li><b>Nunca na cabine.</b></li><li><b>No porão, decide a companhia.</b> A Ryanair proíbe armas de brincar, réplicas que se possam confundir com armas reais e armas de ar comprimido ou CO2, também na bagagem de porão.</li><li><b>O gás não pode voar.</b> Compra garrafas e cápsulas quando chegares.</li><li><b>As baterias LiPo</b> têm regras de bagagem próprias. Confirma as da tua companhia.</li><li><b>O teu destino</b> tem a sua própria lei. Confirma-a antes de reservares.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Posso levar uma réplica nos transportes públicos em Espanha?",
    "O regulamento fala em levá-la no saco ou desmontada até ao sítio onde se usa, mas cada operador tem as suas condições. Pergunta antes e nunca a tires."
   ],
   [
    "Com ponta laranja posso levá-la à vista?",
    "Não. Se parecer uma arma de fogo, alguém vai chamar a polícia. Usa um saco opaco."
   ],
   [
    "A réplica tem de ir desmontada?",
    "Desmontada, ou dentro do saco ou da caixa. Um saco fechado com a réplica descarregada cumpre esse ponto."
   ]
  ],
  "nota": "Orientação geral, sem valor de aconselhamento jurídico. Escrito a 23 de dezembro de 2026, dias depois da última alteração. Em caso de dúvida, pergunta à Intervención de Armas da Guardia Civil ou à tua câmara municipal."
 },
 "limpiar-mantener-replica-airsoft": {
  "corto": "O que fazer depois de cada jogo e em que não mexer",
  "titulo": "Como limpar e manter uma réplica de airsoft",
  "h1": "Como limpar e manter a tua réplica de airsoft",
  "desc": "Limpar uma réplica de airsoft passo a passo: cano, hop-up, carregadores e vedantes. Que óleo usar, com que frequência e como guardar a réplica.",
  "lead": "Depois de cada jogo, passa um pano pelo cano interno com o hop-up todo aberto. Leva cinco minutos e evita a maior parte dos tiros desviados. Usa só óleo de silicone, e muito pouco.",
  "s": [
   [
    "Limpar o cano",
    "<ol><li>Tira o carregador, dispara em seco umas duas vezes numa direção segura e desliga a bateria.</li><li>Põe o hop-up a zero. Uma vareta arrastada sobre uma borracha apertada pode rasgá-la.</li><li>Enfia na vareta um pano que entre justo e empurra-o sem forçar.</li><li>Se sair muito sujo, põe uma gota de óleo de silicone no seguinte.</li><li>Acaba sempre com um pano seco. O óleo que fica lá dentro chega à borracha e desvia-te os tiros.</li><li>Volta a regular o hop-up.</li></ol>"
   ],
   [
    "Com que frequência",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Quando</th><th scope=\"col\">O que fazer</th></tr></thead><tbody><tr><th scope=\"row\">Depois de cada jogo</th><td>Passar o cano, limpar pó e lama, esvaziar os carregadores</td></tr><tr><th scope=\"row\">Depois de chuva ou lama</th><td>O mesmo nesse dia, e deixar a réplica secar aberta antes de a guardar</td></tr><tr><th scope=\"row\">De poucos em poucos meses</th><td>Ver parafusos, conectores e a borracha do hop-up</td></tr><tr><th scope=\"row\">Quando soa diferente ou perde potência</th><td>Abrir a gearbox ou levá-la a um técnico</td></tr></tbody></table></div>"
   ],
   [
    "O que vai em cada sítio",
    "<ul><li><b>Óleo de silicone:</b> vedantes, borrachas, válvulas e calhas da corrediça nas réplicas a gás.</li><li><b>Massa para engrenagens:</b> só dentro da gearbox e onde o metal roça em metal.</li><li><b>WD-40 e óleo de armas de fogo:</b> não. Atacam a borracha e o plástico.</li></ul><p>Encontras o que precisas em <a href=\"@c/herramientas-y-mantenimiento/\">ferramentas e manutenção</a>.</p>"
   ],
   [
    "Réplicas a gás",
    "<p>De vez em quando, põe uma gota de silicone na válvula e no lábio do carregador. Guarda os carregadores de green gas com um pouco de gás para os vedantes não saírem do sítio, a não ser que o manual diga outra coisa. Tira sempre a cápsula dos carregadores de CO2.</p>"
   ],
   [
    "Guardá-la",
    "<ul><li>Dispara uma vez em semi antes de desligar a bateria, para a mola ficar o mais solta possível.</li><li>Hop-up a zero, para a borracha não ganhar forma.</li><li>Carregadores sem BBs.</li><li>Um sítio seco, fechado à chave e fora do alcance das crianças.</li></ul>"
   ]
  ],
  "faq": [
   [
    "De quanto em quanto tempo abro a gearbox?",
    "Não há um número certo. Se atira bem e soa igual, deixa-a fechada. Abre-a quando o som mudar, a potência cair ou fores montar uma peça."
   ],
   [
    "Posso usar WD-40 numa réplica de airsoft?",
    "É melhor não. Estraga a borracha e deixa resíduos no cano. Usa óleo de silicone."
   ],
   [
    "Porque atira mal depois da limpeza?",
    "Normalmente há óleo a mais no cano. Passa dois panos secos e gasta um carregador."
   ]
  ]
 },
 "averias-replica-electrica-airsoft": {
  "corto": "Não dispara, não saem BBs ou só faz clique: por onde começar",
  "titulo": "A réplica de airsoft não dispara: avarias de AEG e soluções",
  "h1": "A minha réplica elétrica não dispara: o que ver primeiro",
  "desc": "Avarias de AEG: não faz nada, soa bem mas não saem BBs, faz clique ou atira a dobrar. As verificações por ordem, da mais fácil à mais difícil.",
  "lead": "Vê primeiro a bateria, depois o carregador e as BBs, depois o cano, e deixa a gearbox para o fim. Muitas avarias aparecem nos dois primeiros passos.",
  "s": [
   [
    "Encontra o teu sintoma",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">O que acontece</th><th scope=\"col\">Causa provável</th><th scope=\"col\">O que fazer</th></tr></thead><tbody><tr><th scope=\"row\">Nada de nada</th><td>Bateria descarregada, conector solto ou fusível</td><td>Carregá-la, ver os fios, testar o fusível</td></tr><tr><th scope=\"row\">Faz clique e para</th><td>Bateria fraca ou gearbox presa a meio do ciclo</td><td>Bateria carregada, passar a semi, disparar uma vez</td></tr><tr><th scope=\"row\">Soa bem, sem BBs</th><td>Carregador sem corda, mal encaixado ou BB presa</td><td>Dar-lhe corda, testar outro carregador, ver o cano</td></tr><tr><th scope=\"row\">Pancada surda, não sai nada</th><td>Cano entupido</td><td>Vareta pela boca do cano, tudo desligado</td></tr><tr><th scope=\"row\">Duas BBs de uma vez</th><td>BBs más, borracha gasta ou nozzle</td><td>Trocar de BBs, depois ver o hop-up</td></tr><tr><th scope=\"row\">Zumbido agudo, sem tiro</th><td>Pinhão, engrenagens ou pistão</td><td>Parar, abri-la ou levá-la a um técnico</td></tr><tr><th scope=\"row\">Perde potência</th><td>Fuga de ar ou mola cansada</td><td>Crono, O-ring do pistão e nozzle</td></tr></tbody></table></div>"
   ],
   [
    "Verificações de cinco minutos",
    "<ol><li>Testa outra bateria, bem carregada.</li><li>Olha para o conector. Se estiver preto ou solto, é aí que perdes corrente.</li><li>Testa outro carregador. Os hi-cap têm uma roda que precisa de mais voltas do que parece.</li><li>Deita fora BBs do chão ou de um saco velho e usa novas.</li><li>Põe o hop-up a zero e dispara.</li></ol>"
   ],
   [
    "Soltar uma BB presa",
    "<p>Tira o carregador e a bateria. Mete a vareta pela boca do cano e empurra devagar até a BB recuar. Se não se mexer, não lhe batas: desmonta o cano. Mantém os óculos postos e nunca olhes para dentro da boca.</p>"
   ],
   [
    "O fusível",
    "<p>Põe um do mesmo valor. Um mais alto, ou um bocado de papel de alumínio, deixa passar corrente a mais e pode queimar os fios. Se o novo também queimar, há um curto ou o motor está em esforço.</p>"
   ],
   [
    "Quando parar",
    "<p>Se ouvires as engrenagens a raspar, cheirar a queimado ou a réplica continuar a disparar sozinha, desliga a bateria e para de testar. Cada tiro pode partir mais peças. Abrir a gearbox pode anular a garantia, por isso vê primeiro a fatura.</p><p>As peças estão em <a href=\"@c/piezas-internas/\">peças internas</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Porque soa como se disparasse mas não saem BBs?",
    "Costuma ser o carregador: sem corda, mal encaixado ou com BBs más. Depois disso, procura uma BB presa no cano."
   ],
   [
    "O que faço se a gearbox prender?",
    "Usa uma bateria carregada, passa a semi e dispara uma vez. Se continuar presa, é preciso soltar o anti-retorno. Se nunca o fizeste, leva-a a um técnico."
   ],
   [
    "Vale a pena reparar uma réplica barata?",
    "Pede um orçamento. Motor, borracha ou fios novos costumam compensar. Uma gearbox desfeita numa réplica económica, muitas vezes não."
   ]
  ]
 },
 "gas-airsoft-green-gas-co2-frio": {
  "corto": "Green gas ou CO2, e o que fazer com frio",
  "titulo": "Green gas ou CO2 no airsoft: diferenças e uso no inverno",
  "h1": "Green gas ou CO2: qual usar e o que faz o frio",
  "desc": "O que muda entre green gas e CO2 no airsoft, porque as pistolas a gás falham no inverno, como enchê-las bem e que gás aguenta a tua réplica.",
  "lead": "Usa o gás para que a tua réplica foi feita: o manual diz qual, e não se podem trocar. O green gas trata melhor as peças. O CO2 aguenta melhor o frio, mas gasta a réplica mais depressa.",
  "s": [
   [
    "Comparação",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">Green gas</th><th scope=\"col\">CO2</th></tr></thead><tbody><tr><th scope=\"row\">O que é</th><td>Propano, muitas vezes com óleo de silicone</td><td>Cápsulas de 12 g</td></tr><tr><th scope=\"row\">Pressão</th><td>Média: cerca de 110 a 150 psi</td><td>Mais alta</td></tr><tr><th scope=\"row\">Com frio</th><td>Perde força cedo</td><td>Aguenta melhor</td></tr><tr><th scope=\"row\">Desgaste</th><td>Menor</td><td>Mais alta</td></tr><tr><th scope=\"row\">Recarga</th><td>Garrafa, em segundos</td><td>Uma cápsula nova de cada vez</td></tr></tbody></table></div>"
   ],
   [
    "Porque falha no inverno",
    "<p>O gás está líquido no carregador e tem de evaporar para empurrar a BB. Quanto mais frio, menos pressão faz. Cada tiro também arrefece o carregador, e é por isso que uma rajada longa perde força com gás ainda lá dentro.</p><ul><li>Guarda os carregadores num bolso interior.</li><li>Leva dois ou três e vai trocando.</li><li>Atira em semi, com pausas.</li><li>Não os aqueças com isqueiro, secador ou aquecedor. A pressão sobe e podem rebentar.</li></ul><p>Em dias de muito frio, uma réplica elétrica evita o problema.</p>"
   ],
   [
    "Como encher com green gas",
    "<ol><li>Segura o carregador de pernas para o ar com a garrafa por cima, também invertida.</li><li>Carrega a direito e com firmeza uns segundos até sair um pouco para fora.</li><li>Espera um minuto antes de atirar, para aquecer.</li><li>Se a válvula verter, põe uma gota de silicone. Se continuar, troca o vedante.</li></ol><p>Faz isto ao ar livre, longe de chamas e cigarros. O propano arde.</p>"
   ],
   [
    "Posso usar CO2 numa pistola de green gas?",
    "<p>Só se o fabricante vender um carregador de CO2 para esse modelo e disser que a corrediça aguenta. Pressão a mais parte corrediças, blocos de blowback e cães. A potência também sobe, por isso volta a passá-la no crono.</p>"
   ],
   [
    "Guardar as garrafas",
    "<p>De pé e à sombra. No verão não as deixes no carro.</p><p>Vê <a href=\"@c/pistolas/\">pistolas</a> e <a href=\"@c/bolas-gas-y-consumibles/\">BBs, gás e consumíveis</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Qual é melhor, green gas ou CO2?",
    "Green gas para o verão ou para jogar em interior: poupa a réplica e enche-se depressa. CO2 para o inverno, se a tua réplica aguentar."
   ],
   [
    "Porque atira com pouca força a minha pistola a gás?",
    "Normalmente é frio, enchimento mal feito ou um vedante que verte. Aquece o carregador nas mãos, enche-o outra vez e ouve se assobia."
   ],
   [
    "Posso deixar uma cápsula de CO2 lá dentro?",
    "Não. Esvazia o carregador e tira-a quando acabares, porque a pressão constante gasta o vedante."
   ]
  ]
 },
 "hpa-airsoft-que-es": {
  "corto": "O que precisas, como se monta e para quem é",
  "titulo": "HPA airsoft: o que é, o que precisas e se vale a pena",
  "h1": "HPA no airsoft: o que é e o que precisas para começar",
  "desc": "O que é o HPA no airsoft, as peças necessárias (garrafa, regulador, linha e motor), as pressões e a quem serve em comparação com uma AEG.",
  "lead": "O HPA põe a réplica a funcionar com ar comprimido de uma garrafa que levas contigo. Os tiros são muito regulares e a potência ajusta-se em segundos. Também custa bastante, prende-te a uma mangueira e precisas de um sítio onde encher.",
  "s": [
   [
    "Os quatro elementos",
    "<ol><li><b>Garrafa.</b> Guarda o ar a alta pressão. As de alumínio costumam ser de 3.000 psi, resistentes e mais baratas. As de carbono chegam a 4.500 psi, pesam menos e dão mais tiros.</li><li><b>Regulador.</b> Baixa a pressão para a que a réplica usa, normalmente abaixo de uns 130 psi.</li><li><b>Linha.</b> A mangueira entre a garrafa e a réplica. Os comprimentos comuns são 36 e 42 polegadas.</li><li><b>Motor.</b> Substitui a gearbox ou o interior dela. Os eletrónicos também precisam de uma bateria pequena.</li></ol><p>Vê <a href=\"@c/hpa-y-adaptadores/\">HPA e adaptadores</a>.</p>"
   ],
   [
    "Garrafas SLP e normais",
    "<p>Algumas garrafas têm saída baixa (SLP, cerca de 300 psi) e outras a normal (600 a 800 psi). Um regulador SLP numa garrafa normal vai partir. Uma garrafa SLP num regulador normal funciona. Lê a cabeça da garrafa antes de enroscares alguma coisa.</p>"
   ],
   [
    "Prós e contras",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">A favor</th><th scope=\"col\">Contra</th></tr></thead><tbody><tr><th scope=\"row\">Potência muito regular de tiro para tiro</th><td>Custo inicial alto</td></tr><tr><th scope=\"row\">Joules ajustáveis rodando o regulador</th><td>Mangueira e garrafa sempre contigo</td></tr><tr><th scope=\"row\">Menos peças internas para partir</th><td>A garrafa tem de se encher</td></tr><tr><th scope=\"row\">O frio afeta-o menos do que ao gás</th><td>Alguns campos têm regras extra</td></tr></tbody></table></div>"
   ],
   [
    "Tournament lock",
    "<p>Como uma volta do regulador muda a potência, muitos campos pedem um tournament lock: uma tampa ou abraçadeira que te impede de lhe mexer depois do crono. Pergunta antes de ires.</p>"
   ],
   [
    "Segurança",
    "<ul><li>Respeita a data de teste da garrafa e não uses uma amolgada.</li><li>Enche onde haja um compressor a sério e quem o saiba usar.</li><li>Nunca ponhas óleo ou massa na rosca da garrafa.</li><li>Purga a linha antes de desligares ou desmontares alguma coisa.</li></ul>"
   ],
   [
    "Quanto custa",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Peça</th><th scope=\"col\">Preço aproximado</th></tr></thead><tbody><tr><th scope=\"row\">Motor</th><td>Desde 250 €. Os mais conhecidos, 380 a 500 €</td></tr><tr><th scope=\"row\">Garrafa de 0,8 l</th><td>55 a 60 € em alumínio, 150 a 250 € em fibra</td></tr><tr><th scope=\"row\">Linha e ligações</th><td>20 a 40 €</td></tr><tr><th scope=\"row\">Bomba manual ou compressor próprios</th><td>60 a 100 €, ou 300 a 400 €</td></tr></tbody></table></div><p>São preços da loja francesa Powair6 em dezembro de 2026, sem contar a réplica. O regulador é à parte. Pelos números dela, converter uma AEG começa por volta de 400 €. Uma espingarda a gás blowback fica mais barata, cerca de 160 €, porque se adapta o carregador e não é preciso motor.</p><p>Antes de encomendares, vê se as tuas ligações são do tipo EU ou US. Não encaixam umas nas outras, e misturá-las causa fugas.</p>"
   ],
   [
    "Vale a pena?",
    "<p>Se jogas todos os fins de semana, gostas de afinar e tens onde encher por perto, sim. Se só fizeste alguns jogos, uma AEG dá menos trabalho, e o custo de um conjunto HPA paga <a href=\"@guias/primeras-mejoras-replica-electrica/\">boas melhorias de AEG</a>.</p>"
   ]
  ],
  "faq": [
   [
    "O que quer dizer HPA?",
    "High pressure air, ar a alta pressão. No airsoft são as réplicas que funcionam com uma garrafa externa."
   ],
   [
    "Onde posso encher uma garrafa HPA?",
    "Em alguns campos, lojas de airsoft ou paintball e centros de mergulho. Liga antes, porque nem todos aceitam todas as garrafas."
   ],
   [
    "Posso converter a minha M4 elétrica para HPA?",
    "Muitas réplicas com gearbox V2 aceitam um motor HPA, mas confirma o teu modelo exato com o fabricante do motor."
   ]
  ]
 },
 "primeras-mejoras-replica-electrica": {
  "corto": "Hop-up, cano, bateria… e a mola no fim",
  "titulo": "Primeiras melhorias numa AEG: o que trocar e por que ordem",
  "h1": "O que melhorar primeiro na tua réplica elétrica (AEG)",
  "desc": "A ordem para melhorar uma AEG de airsoft: BBs, borracha do hop-up, cano, mosfet, compressão e mola, e os erros a evitar.",
  "lead": "Começa por boas BBs, o cano limpo e uma borracha de hop-up. É o que custa menos e o que mais se nota. A mola fica para o fim, e montá-la primeiro é o erro mais repetido por quem começa.",
  "s": [
   [
    "A ordem que seguiríamos",
    "<ol><li><b>BBs e limpeza.</b> Um <a href=\"@guias/limpiar-mantener-replica-airsoft/\">cano limpo</a> e BBs de 0,25 ou 0,28 g resolvem mais do que parece.</li><li><b>Borracha do hop-up e nub.</b> Mais alcance e melhor agrupamento.</li><li><b>Compressão.</b> O nozzle, a cabeça do cilindro e o pistão têm de vedar bem. Se verterem, cada BB sai de forma diferente.</li><li><b>Cano interno.</b> Quando o hop-up estiver resolvido. Antes disso mal o vais notar.</li><li><b>Mosfet e bateria.</b> Gatilho mais rápido e contactos protegidos.</li><li><b>Motor.</b> Se quiseres um semi mais vivo.</li><li><b>Mola.</b> Só se o teu campo permitir mais potência e o resto aguentar.</li></ol><p>Outros guias põem o motor ou a bateria mais cedo. Depende de quereres alcance ou resposta do gatilho. Quanto à mola há mais acordo.</p>"
   ],
   [
    "Porque a mola fica para o fim",
    "<p>Uma mola mais dura carrega o pistão, as engrenagens, o motor e a carcaça da gearbox. O que estava no limite parte. Como quase todos os campos limitam os joules, podes acabar com uma réplica mais frágil que não te deixam usar.</p>"
   ],
   [
    "O que muda cada peça",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Quero…</th><th scope=\"col\">Trocar</th></tr></thead><tbody><tr><th scope=\"row\">Mais alcance</th><td>Borracha e BBs mais pesadas</td></tr><tr><th scope=\"row\">Agrupamentos mais fechados</th><td>Hop-up, compressão e cano</td></tr><tr><th scope=\"row\">Um gatilho mais rápido</th><td>Mosfet, bateria e motor</td></tr><tr><th scope=\"row\">Mais cadência</th><td>Motor e engrenagens, com um pistão mais forte</td></tr><tr><th scope=\"row\">Mais duração</th><td>Shimming e massa</td></tr></tbody></table></div>"
   ],
   [
    "Evitar problemas",
    "<ul><li>Troca uma peça de cada vez e testa.</li><li>Aponta os joules antes e depois, com a mesma BB.</li><li>Tira fotos enquanto desmontas.</li><li>Vê se a peça serve na tua gearbox, porque a V2 e a V3 não partilham tudo. Vê <a href=\"@compatibles/gearbox-v2/\">peças V2</a> e <a href=\"@compatibles/gearbox-v3/\">peças V3</a>.</li><li>Soma o que gastaste. Às vezes uma réplica melhor sai mais barata.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Qual é a melhor primeira melhoria numa AEG?",
    "A borracha do hop-up. É barata e melhora o alcance e o agrupamento."
   ],
   [
    "Um cano de precisão aumenta o alcance?",
    "Não muito. O alcance vem sobretudo do hop-up e do peso da BB. O cano ajuda a juntar os tiros."
   ],
   [
    "Que mola devo montar?",
    "Depende da tua réplica e do limite do teu campo. Mede primeiro com a BB que usas e sobe aos poucos."
   ]
  ],
  "nota": "A ordem é a nossa opinião, comparada com as fontes."
 },
 "montar-dmr-airsoft": {
  "corto": "Réplica de base, regras do campo e o que trocar",
  "titulo": "Como montar um DMR de airsoft: base, regras e melhorias",
  "h1": "Como montar um DMR de airsoft",
  "desc": "Como montar um DMR de airsoft: que base escolher, as regras dos campos, a ordem das melhorias e que ótica e BBs usar.",
  "lead": "Um DMR é uma espingarda semiautomática afinada para chegar mais longe do que uma de assalto. Antes de comprares alguma coisa, pede ao teu campo três coisas por escrito: o limite de joules para DMR, a distância mínima e se o automático tem de estar bloqueado.",
  "s": [
   [
    "Onde se situa",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">Assalto</th><th scope=\"col\">DMR</th><th scope=\"col\">Sniper</th></tr></thead><tbody><tr><th scope=\"row\">Modo de tiro</th><td>Semi e auto</td><td>Só semi</td><td>De ferrolho</td></tr><tr><th scope=\"row\">Potência permitida</th><td>A mais baixa</td><td>No meio</td><td>A mais alta</td></tr><tr><th scope=\"row\">Distância mínima</th><td>Pouca ou nenhuma</td><td>Normalmente sim</td><td>A mais longa</td></tr><tr><th scope=\"row\">Ritmo</th><td>Constante</td><td>Tiros únicos rápidos</td><td>Muito lento</td></tr></tbody></table></div><p>Como referência, um jogador britânico cita limites de 1,48, 1,64 ou 1,88 joules conforme o campo, com 20 ou 30 metros de distância mínima. O teu campo pode ter outros.</p>"
   ],
   [
    "Escolher a base",
    "<ul><li><b>Plataforma.</b> SR25, M14 ou uma M4 de cano comprido são as escolhas habituais. Alguns campos querem a cópia de um DMR real ou um comprimento mínimo.</li><li><b>Peças.</b> As SR25 usam carregadores e peças próprios, enquanto uma M4 é mais fácil de abastecer. Vê as <a href=\"@compatibles/sr25-gg/\">peças para a G&amp;G SR25</a>.</li><li><b>Gatilho.</b> Só vais atirar em semi, por isso a resposta conta muito. Um mosfet eletrónico ajuda.</li></ul><p>Vê os <a href=\"@c/dmr-y-francotirador/\">DMR e snipers</a>.</p>"
   ],
   [
    "Ordem das melhorias",
    "<ol><li>Hop-up: borracha, nub e uma câmara que não mexa. Com o cano, é ele que faz a maior parte do trabalho à distância.</li><li>BBs de 0,30 g ou mais, tão pesadas quanto o teu hop-up consiga levantar. O máximo legal em Espanha é 0,45 g.</li><li>Compressão bem vedada, para os tiros saírem iguais.</li><li>Um bom cano interno, bem centrado.</li><li>Gatilho: mosfet e motor high torque.</li><li>Mola, se o campo permitir e a gearbox for reforçada.</li></ol>"
   ],
   [
    "Mede com a tua própria BB",
    "<p>Algumas réplicas fazem mais joules com BBs pesadas do que com 0,20 g. Passa no crono com a que vais usar em jogo e calcula os joules para esse peso.</p>"
   ],
   [
    "Em jogo",
    "<ul><li>Uma mira variável de pouca ampliação é melhor do que uma fixa muito potente. Falamos disso em <a href=\"@guias/mira-para-airsoft/\">que ótica escolher</a>.</li><li>Leva uma pistola. Se alguém estiver dentro da tua distância mínima, não lhe atires com o DMR.</li><li>Muda de sítio depois de dois tiros. Conseguem ouvir-te.</li></ul>"
   ]
  ],
  "faq": [
   [
    "O que quer dizer DMR?",
    "Designated marksman rifle, a arma do atirador que acompanha a esquadra."
   ],
   [
    "Um DMR chega mais longe do que uma M4?",
    "Um bem montado sim, mas não o dobro. A vantagem é acertar o primeiro tiro onde uma M4 começa a dispersar."
   ],
   [
    "É uma boa primeira réplica?",
    "Não aconselhamos. Uma espingarda normal serve em todos os campos e mostra-te o que te falta antes de gastares."
   ]
  ]
 },
 "mira-para-airsoft": {
  "corto": "Red dot, magnifier ou mira variável, e como a proteger",
  "titulo": "Que ótica usar no airsoft: red dot, LPVO ou mira telescópica?",
  "h1": "Que ótica escolher para airsoft?",
  "desc": "Red dot, magnifier, LPVO ou mira de muita ampliação no airsoft: qual serve para onde jogas, como a zerar e como proteger a lente.",
  "lead": "Um red dot sem ampliação serve a quase toda a gente. A ampliação ajuda a ver se acertas, mas a BB não chega mais longe. Põe sempre um protetor à frente da lente.",
  "s": [
   [
    "Conforme jogas",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Ótica</th><th scope=\"col\">Boa para</th><th scope=\"col\">Desvantagem</th></tr></thead><tbody><tr><th scope=\"row\">Red dot aberto</th><td>CQB e jogo rápido</td><td>Lente mais exposta</td></tr><tr><th scope=\"row\">Red dot de tubo</th><td>Mato, uso geral</td><td>Janela mais pequena</td></tr><tr><th scope=\"row\">Red dot com magnifier</th><td>Alternar curta e média distância</td><td>Peso e custo de duas peças</td></tr><tr><th scope=\"row\">Variável (LPVO 1-4x, 1-6x)</th><td>DMR e campos abertos</td><td>Mais pesada, mais lenta a apontar</td></tr><tr><th scope=\"row\">Mira de muita ampliação</th><td>Snipers</td><td>Inútil de perto</td></tr></tbody></table></div><p>Vê <a href=\"@c/miras-y-opticas/\">óticas e miras</a>.</p>"
   ],
   [
    "Protege a lente",
    "<p>Uma BB de perto parte o vidro. Um protetor de policarbonato aparafusa-se à calha à frente da ótica e custa pouco. Confirma que cobre a lente toda, que fica à altura certa e que não distorce a imagem, sobretudo com um magnifier.</p>"
   ],
   [
    "Zerar",
    "<ol><li>Regula primeiro o hop-up. Se o mudares depois, tens de zerar outra vez.</li><li>Apoia a réplica e põe um alvo à distância a que costumas atirar, 25 ou 30 metros por exemplo.</li><li>Atira cinco BBs em semi e olha para o agrupamento, não para uma BB só.</li><li>Roda as torres para o lado para onde queres levar o impacto. As setas indicam a direção.</li><li>Repete até coincidirem.</li></ol>"
   ],
   [
    "Antes de comprares",
    "<ul><li><b>Calha:</b> quase todas servem numa calha Picatinny de 20 mm. Se a tua réplica não tiver, precisas de um suporte.</li><li><b>Altura:</b> com máscara é difícil baixar a cara. Um suporte alto ajuda.</li><li><b>Pilhas:</b> vê o tipo e leva uma de reserva.</li><li><b>Preço:</b> as óticas de airsoft levam pancadas e lama. Para começar chega uma cópia decente.</li></ul>"
   ],
   [
    "Lasers",
    "<p>Um laser acaba por apontar aos olhos de alguém. Muitos campos proíbem-nos, por isso pergunta antes de montares um.</p>"
   ]
  ],
  "faq": [
   [
    "De quanta ampliação preciso?",
    "Nenhuma para jogar de assalto. 1 a 4x chega para um DMR."
   ],
   [
    "Posso usar uma ótica de airsoft numa arma real?",
    "Não contes com isso. As cópias baratas não são feitas para o recuo."
   ],
   [
    "Porque não caem as BBs onde está o ponto?",
    "Não está zerada, o hop-up está mal regulado ou estás a outra distância. A ótica fica vários centímetros acima do cano, e de perto isso nota-se."
   ]
  ]
 },
 "equipo-airsoft-chaleco-walkie": {
  "corto": "O que comprar primeiro, o que pode esperar e que rádios são legais",
  "titulo": "Equipamento de airsoft: colete, luvas, capacete e rádios",
  "h1": "Equipamento de airsoft: o que comprar e por que ordem",
  "desc": "Que equipamento de airsoft comprar primeiro: proteção, botas, porta-carregadores, capacete e rádio. Cinto, chest rig ou plate carrier, e que rádios usar em Espanha.",
  "lead": "Compra primeiro o que te protege, depois algo para levar carregadores, depois o resto. Óculos, meia máscara, botas, luvas e um cinto com dois porta-carregadores chegam para jogar à vontade.",
  "s": [
   [
    "Por ordem",
    "<ol><li><b>Proteção:</b> <a href=\"@c/gafas-y-mascaras/\">óculos</a> e algo para a boca.</li><li><b>Botas e luvas.</b></li><li><b>Porta-carregadores,</b> no cinto ou no colete.</li><li><b>Um saco para a réplica.</b> Precisas dele para <a href=\"@guias/transportar-replica-airsoft/\">transportar a réplica</a>.</li><li><b>Um rádio,</b> se jogares em equipa.</li><li><b>Capacete, joelheiras e mochila,</b> conforme o campo.</li></ol>"
   ],
   [
    "Cinto, chest rig ou plate carrier",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">Cinto</th><th scope=\"col\">Chest rig</th><th scope=\"col\">Plate carrier</th></tr></thead><tbody><tr><th scope=\"row\">Peso</th><td>Muito pouco</td><td>Leve</td><td>Bastante pesado</td></tr><tr><th scope=\"row\">Calor</th><td>Sem problema</td><td>Algum</td><td>Muito no verão</td></tr><tr><th scope=\"row\">Capacidade</th><td>2 a 4 carregadores</td><td>4 a 8</td><td>O que quiseres</td></tr><tr><th scope=\"row\">A favor</th><td>Principiantes e CQB</td><td>Mato</td><td>Milsim e estética</td></tr></tbody></table></div><p>As placas de airsoft são de espuma ou plástico e não param nada real. Se o aspeto não te interessa, um chest rig faz o mesmo com menos calor. Vê <a href=\"@c/chalecos-cinturones-y-portacargadores/\">coletes e cintos</a>.</p>"
   ],
   [
    "Precisas de capacete?",
    "<p>Por causa das BBs, não. Com tetos baixos, ramos e escadas pode ser diferente. Também dá jeito para uma câmara ou auscultadores. Vê se serve com os óculos postos. Aqui estão <a href=\"@c/cascos/\">os do catálogo</a>.</p>"
   ],
   [
    "Rádios legais em Espanha",
    "<p>Os rádios PMR446 usam-se livremente, sem licença. Têm 16 canais entre 446,0 e 446,2 MHz, de sobra para um campo.</p><p>Cuidado com os rádios que deixam escolher qualquer frequência. Desde 2024 o governo espanhol vigia os aparelhos que emitem fora das bandas permitidas, porque interferem com outros serviços. Compra um que diga PMR446 e tenha marcação CE.</p><p>No rádio, diz quem chamas, quem és, onde está o contacto e quantos são. Depois solta o botão. Vê <a href=\"@c/comunicaciones/\">comunicações</a>.</p>"
   ],
   [
    "O que pode esperar",
    "<ul><li>Camuflado de marca. Roupa velha de cores apagadas serve.</li><li>Granadas e fumos. Muitos campos limitam-nos, por isso pergunta antes.</li><li>Acessórios que só acrescentam peso.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Preciso de licença para um rádio de airsoft em Espanha?",
    "Para PMR446, não. As outras bandas pedem autorização ou licença de radioamador, e com ela só podes falar com outros titulares."
   ],
   [
    "Com que colete começo?",
    "Um cinto com dois porta-carregadores ou um chest rig simples. Faz alguns jogos antes de comprares um plate carrier."
   ],
   [
    "Qual é o melhor camuflado?",
    "O que se pareça com o teu campo. Ficar quieto ajuda mais do que o padrão."
   ]
  ],
  "nota": "A ordem e a comparação são a nossa opinião de jogadores."
 },
 "consejos-cqb-airsoft": {
  "corto": "Esquinas, portas e como falar com a tua equipa",
  "titulo": "Dicas de CQB no airsoft: como jogar melhor em interiores",
  "h1": "CQB no airsoft: esquinas, portas e trabalho de equipa",
  "desc": "Dicas de CQB para airsoft: como fazer uma esquina, entrar numa sala, andar com a equipa e dizer o que vês.",
  "lead": "Vai devagar nas esquinas, depressa nos espaços abertos, e não pares de falar com o teu parceiro. Em interiores, a coordenação ganha mais vezes do que a pontaria.",
  "s": [
   [
    "Esquinas",
    "<p>Afasta-te da parede e abre o ângulo aos poucos em semicírculo, com a réplica a seguir o olhar. Vês cada parte da sala antes de te verem por inteiro. Em inglês chama-se «slicing the pie».</p><ul><li>Não deixes o cano de fora da porta, porque te denuncia.</li><li>Mostra a cabeça e a réplica, e mantém o ombro e o pé cá dentro.</li><li>Muda de altura. Se te viram de pé, espreita outra vez agachado.</li></ul>"
   ],
   [
    "Entrar numa sala",
    "<ol><li>Vê de fora tudo o que conseguires.</li><li>Decidam quem fica com cada lado antes de entrar.</li><li>Entrem juntos e não parem na porta.</li><li>Cada um vê primeiro o seu canto, depois o centro.</li><li>Diz «limpo» quando estiver.</li></ol>"
   ],
   [
    "Andar a pares",
    "<p>Um cobre enquanto o outro vai para o abrigo seguinte, depois trocam. Atravessem corredores depressa e um de cada vez. Não recarreguem os dois ao mesmo tempo.</p>"
   ],
   [
    "O que dizer",
    "<ul><li><b>Contacto:</b> «Dois, janela da direita.»</li><li><b>A recarregar:</b> para alguém te cobrir.</li><li><b>A avançar:</b> para a tua própria equipa não te acertar.</li><li><b>Atrás de ti:</b> quando passas pelas costas de alguém.</li></ul><p>Se a outra equipa estiver perto, usem sinais de mão combinados antes.</p>"
   ],
   [
    "Segurança de perto",
    "<ul><li>Cobre a boca, as orelhas e o pescoço. A três metros sente-se.</li><li>Atira em semi se o campo pedir. Muitos pedem em interiores.</li><li>Não atires às cegas por cima de uma parede, porque não vês em quem acertas.</li><li>Se apanhares alguém pelas costas e o teu campo usar rendição, oferece-a.</li><li>Nas escadas não se corre.</li></ul>"
   ],
   [
    "Treinar em casa",
    "<p>O nosso <a href=\"@tiro-en-seco/\">treinador de tiro em seco</a> tem uma casa em 3D para a tua televisão. Usa-o com a réplica descarregada e sem carregador.</p>"
   ]
  ],
  "faq": [
   [
    "Qual é a melhor réplica para CQB?",
    "Algo curto e leve: uma pistola-metralhadora, uma M4 curta ou uma pistola. Pergunta o limite de joules, que em interiores costuma ser mais baixo."
   ],
   [
    "O que é «slicing the pie»?",
    "Abrir o ângulo de uma esquina aos poucos, para veres a sala por partes sem te expores."
   ],
   [
    "Preciso de máscara integral no CQB?",
    "É a melhor escolha, e alguns campos exigem-na. No mínimo, leva óculos fechados e meia máscara."
   ]
  ]
 },
 "comprar-replica-airsoft-segunda-mano": {
  "corto": "O que ver, o que perguntar e que papéis precisas",
  "titulo": "Comprar uma réplica de airsoft usada: o que ver",
  "h1": "Comprar uma réplica de airsoft em segunda mão",
  "desc": "O que ver antes de comprar uma réplica de airsoft usada: perguntas ao vendedor, testes com bateria e crono, papéis em Espanha e sinais de alerta.",
  "lead": "Encontrem-se em pessoa, vê-a disparar e não pagues sem a fatura e os papéis. Um exterior limpo não diz nada sobre a gearbox.",
  "s": [
   [
    "Pergunta antes do encontro",
    "<ul><li>Marca e modelo exatos, com foto do número de série.</li><li>Que idade tem e quanto foi usada.</li><li>Que peças foram trocadas, e por quem.</li><li>Os joules, e com que BB.</li><li>O que inclui: carregadores, bateria, caixa.</li><li>Um vídeo a disparar em semi e auto.</li></ul>"
   ],
   [
    "Testa em pessoa",
    "<ol><li><b>Exterior:</b> folgas, fendas no corpo, parafusos moídos.</li><li><b>Conector:</b> se estiver preto, andou a fazer faísca.</li><li><b>Semi:</b> dez tiros únicos. Uma falha ou um tiro duplo é mau sinal.</li><li><b>Som:</b> regular, sem raspar.</li><li><b>Hop-up:</b> a BB deve subir e descer quando o regulas.</li><li><b>Crono,</b> se houver: os tiros devem dar valores parecidos.</li><li><b>Carregadores:</b> confirma que todos alimentam.</li></ol><p>Leva a tua bateria carregada e as tuas BBs. Nas réplicas a gás, enche um carregador e espera uns minutos para ver se verte.</p>"
   ],
   [
    "Papéis em Espanha",
    "<p>Pede a fatura original e os documentos que indicam a categoria. Vais precisar deles para o cartão. Façam um contrato simples com os dados dos dois, o número de série e a data. Se a réplica estava no cartão do vendedor, ele terá de a retirar na câmara municipal dele.</p>"
   ],
   [
    "Quanto pagar",
    "<p>Vê primeiro o preço de hoje em novo. As melhorias não mantêm o valor: 100 € em peças não acrescentam 100 €. Se uma nova custar só um pouco mais, compra nova e ficas com garantia.</p>"
   ],
   [
    "Desiste se",
    "<ul><li>O preço é bom demais e estão a apressar-te.</li><li>Só aceitam pagamento adiantado sem proteção.</li><li>As fotos são de uma loja.</li><li>«Funciona, hoje é que não tenho bateria.»</li><li>Não sabem explicar a falta da fatura.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Vale a pena uma réplica de airsoft usada?",
    "Sim, se a puderes testar e for claramente mais barata do que nova. Não aconselhamos comprar à distância sem testar."
   ],
   [
    "Posso registar uma réplica em Espanha sem fatura?",
    "Depende da tua câmara municipal. Pergunta antes de comprares, porque muitas querem vê-la."
   ],
   [
    "Que réplicas envelhecem melhor?",
    "As que têm peças fáceis, como M4 e AK com gearbox V2 ou V3. Se algo partir, encontras a peça."
   ]
  ]
 },
 "glosario-airsoft": {
  "corto": "AEG, GBB, MED, hop-up e outras palavras do campo",
  "titulo": "Glossário de airsoft: o que quer dizer cada termo",
  "h1": "Glossário de airsoft",
  "desc": "O que querem dizer AEG, GBB, HPA, hop-up, FPS, joules, MED, mosfet, gearbox, respawn e outros termos de airsoft, uma linha para cada.",
  "lead": "As palavras que mais vais ouvir num campo e ler nas fichas técnicas, uma linha para cada.",
  "s": [
   [
    "Tipos de réplica",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Termo</th><th scope=\"col\">Significado</th></tr></thead><tbody><tr><th scope=\"row\">AEG</th><td>Réplica elétrica com bateria e motor</td></tr><tr><th scope=\"row\">AEP</th><td>Pistola elétrica</td></tr><tr><th scope=\"row\">GBB</th><td>Gás blowback: a corrediça ou o ferrolho mexe</td></tr><tr><th scope=\"row\">NBB</th><td>Gás, sem blowback</td></tr><tr><th scope=\"row\">GBBR</th><td>Espingarda a gás blowback</td></tr><tr><th scope=\"row\">HPA</th><td>Funciona com ar de uma garrafa. Mais em <a href=\"@guias/hpa-airsoft-que-es/\">HPA</a></td></tr><tr><th scope=\"row\">DMR</th><td>Espingarda semiautomática para média distância. Mais em <a href=\"@guias/montar-dmr-airsoft/\">como montar uma</a></td></tr></tbody></table></div>"
   ],
   [
    "Potência e tiro",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Termo</th><th scope=\"col\">Significado</th></tr></thead><tbody><tr><th scope=\"row\">FPS</th><td>Velocidade da BB em pés por segundo</td></tr><tr><th scope=\"row\">Joules</th><td>Energia da BB, que tem em conta o peso</td></tr><tr><th scope=\"row\">Crono</th><td>Aparelho que mede os FPS</td></tr><tr><th scope=\"row\">Joule creep</th><td>Quando uma BB mais pesada dá mais joules</td></tr><tr><th scope=\"row\">RPS</th><td>BBs por segundo em automático</td></tr><tr><th scope=\"row\">Hop-up</th><td>Borracha que faz a BB rodar para voar mais longe</td></tr><tr><th scope=\"row\">MED</th><td>Distância mínima de tiro: o mais perto a que podes atirar</td></tr></tbody></table></div>"
   ],
   [
    "Dentro da réplica",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Termo</th><th scope=\"col\">Significado</th></tr></thead><tbody><tr><th scope=\"row\">Gearbox</th><td>Carcaça com as engrenagens, o pistão e a mola</td></tr><tr><th scope=\"row\">V2 e V3</th><td>Os dois tamanhos mais comuns: V2 nas M4, V3 nas AK</td></tr><tr><th scope=\"row\">Bucking</th><td>A borracha do hop-up</td></tr><tr><th scope=\"row\">Nub</th><td>Peça que carrega em cima dela</td></tr><tr><th scope=\"row\">Nozzle</th><td>Tubo que mete a BB na câmara e veda o ar</td></tr><tr><th scope=\"row\">Mosfet</th><td>Placa que protege o gatilho e acelera a resposta</td></tr><tr><th scope=\"row\">Shimming</th><td>Afinar as engrenagens com anilhas finas</td></tr></tbody></table></div>"
   ],
   [
    "Carregadores",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Termo</th><th scope=\"col\">Significado</th></tr></thead><tbody><tr><th scope=\"row\">Low-cap e real-cap</th><td>Poucas BBs, como a arma real</td></tr><tr><th scope=\"row\">Mid-cap</th><td>Cerca de 100 a 150 BBs, sem roda e sem barulho</td></tr><tr><th scope=\"row\">Hi-cap</th><td>Centenas de BBs, com uma roda para dar corda</td></tr></tbody></table></div>"
   ],
   [
    "No campo",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Termo</th><th scope=\"col\">Significado</th></tr></thead><tbody><tr><th scope=\"row\">Zona segura</th><td>Não se atira, e podem tirar-se os óculos</td></tr><tr><th scope=\"row\">Respawn</th><td>Onde voltas ao jogo depois de te acertarem</td></tr><tr><th scope=\"row\">Highlander</th><td>Quem não assume os tiros. Ninguém quer essa alcunha</td></tr><tr><th scope=\"row\">Fogo amigo</th><td>Acertar na própria equipa. Conta</td></tr><tr><th scope=\"row\">CQB</th><td>Jogo em interior ou a distância muito curta</td></tr><tr><th scope=\"row\">Milsim</th><td>Jogo longo com ambiente militar</td></tr><tr><th scope=\"row\">Loadout</th><td>Todo o material que levas</td></tr></tbody></table></div>"
   ]
  ],
  "faq": [
   [
    "O que quer dizer AEG?",
    "Automatic electric gun: uma réplica que funciona a bateria."
   ],
   [
    "Qual é a diferença entre FPS e joules?",
    "Os FPS medem a velocidade e os joules a energia. Duas réplicas com os mesmos FPS dão joules diferentes com BBs de pesos diferentes."
   ],
   [
    "O que é um highlander no airsoft?",
    "Um jogador que não admite que lhe acertaram, como o imortal do filme."
   ]
  ]
 },
 "duele-el-airsoft": {
  "corto": "Quanto arde, onde dói mais e o que vestir",
  "titulo": "O airsoft dói? O que se sente e o que vestir",
  "h1": "O airsoft dói? Onde arde mais e o que vestir",
  "desc": "Um tiro de airsoft parece um beliscão, e a roupa fica com quase tudo. Onde dói mais, quanta energia perde a BB com a distância e o que proteger sempre.",
  "lead": "Arde um pouco. Um tiro normal parece um beliscão ou um elástico a bater, e através da roupa podes mal o sentir. De perto na pele nua dói e pode deixar marca. O perigo a sério é para os olhos.",
  "s": [
   [
    "De que depende",
    "<ul><li><b>Distância.</b> É o que mais muda. As BBs pesam muito pouco e o ar trava-as depressa.</li><li><b>Roupa.</b> Uma sweat tira quase todo o ardor.</li><li><b>Onde acerta.</b> Pescoço, mãos, orelhas e cara doem muito mais do que um braço ou uma perna.</li><li><b>Joules.</b> Mais energia dói mais, por isso os campos medem cada réplica antes do jogo.</li></ul>"
   ],
   [
    "Quanta energia perde uma BB",
    "<p>Calculámos a energia que resta numa BB que sai do cano com 1 joule:</p><div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">BB</th><th scope=\"col\">A 5 m</th><th scope=\"col\">A 10 m</th><th scope=\"col\">A 20 m</th><th scope=\"col\">A 30 m</th></tr></thead><tbody><tr><th scope=\"row\">0,20 g</th><td>0,68 J</td><td>0,47 J</td><td>0,22 J</td><td>0,10 J</td></tr><tr><th scope=\"row\">0,25 g</th><td>0,74 J</td><td>0,54 J</td><td>0,29 J</td><td>0,16 J</td></tr><tr><th scope=\"row\">0,28 g</th><td>0,76 J</td><td>0,58 J</td><td>0,34 J</td><td>0,19 J</td></tr></tbody></table></div><p>A 20 metros chega-te no máximo um terço da energia. É uma estimativa sem vento nem hop-up, mas mostra porque mal sentes um tiro de longe e sentes bem um a dois metros.</p>"
   ],
   [
    "Porque há distâncias mínimas",
    "<p>Muitos campos fixam uma distância mínima para réplicas mais fortes. Costuma ser 15 a 25 metros para um DMR e 20 a 30 para uma sniper, mas a regra que conta é a do teu campo. Se alguém estiver mais perto, usa a pistola ou espera.</p><p>Alguns sítios também deixam eliminar alguém à queima-roupa dizendo «bang» em vez de atirar. Pergunta se é o caso do teu.</p>"
   ],
   [
    "Cobre sempre os olhos",
    "<p>Num acompanhamento de 26 pessoas com lesões oculares de airsoft, a maioria recuperou, mas três acabaram com cataratas que não estavam lá na primeira consulta. Noutro estudo de oito anos, nenhum dos feridos usava proteção.</p><ul><li>Usa óculos fechados ou uma máscara feita para airsoft até voltares à zona segura.</li><li>Se te acertarem num olho, vai às urgências mesmo que vejas bem.</li><li>Nunca apontes a alguém sem óculos, nem com a réplica descarregada.</li></ul><p>Vê os <a href=\"@c/gafas-y-mascaras/\">óculos e máscaras</a> do catálogo.</p>"
   ],
   [
    "O que vestir para arder menos",
    "<ul><li><b>Boca:</b> uma meia máscara. A de rede deixa respirar bem, mas podem passar fragmentos se uma BB se desfizer. Uma rígida protege melhor os dentes.</li><li><b>Pescoço:</b> uma gola ou uma shemagh.</li><li><b>Mãos:</b> luvas. Os dedos são dos piores sítios para levar um tiro.</li><li><b>Corpo:</b> mangas compridas e calças, um pouco largas.</li></ul><p>Não exageres nas camadas. Se não sentires os tiros, não os vais assumir.</p>"
   ]
  ],
  "faq": [
   [
    "O airsoft dói mais do que o paintball?",
    "Normalmente dói mais o paintball. A bola é muito mais pesada, leva mais energia e deixa nódoas negras maiores."
   ],
   [
    "As BBs de airsoft deixam marcas?",
    "Às vezes. De perto na pele nua podes ficar com um vergão ou uma pequena nódoa negra. Através da roupa é raro."
   ],
   [
    "Uma BB pode partir um dente?",
    "Sim, sobretudo de perto. Cobre a boca mesmo que o campo só exija óculos."
   ],
   [
    "O airsoft é perigoso para crianças?",
    "O risco sério é para os olhos, como nos adultos. Pergunta ao campo a idade mínima, e não as deixes jogar sem óculos fechados e a boca coberta."
   ]
  ],
  "nota": "Isto não é aconselhamento médico. Se levares um tiro num olho, vai às urgências."
 },
 "mejorar-precision-airsoft": {
  "corto": "Cano 6.01 ou 6.03, borracha, BBs e como testar",
  "titulo": "Como melhorar a precisão no airsoft: 6.01 ou 6.03?",
  "h1": "Melhorar a precisão: BBs, borracha e um cano 6.01 ou 6.03",
  "desc": "O que torna mesmo uma réplica de airsoft mais precisa, se vale a pena um cano 6.01 ou 6.03, e um teste simples em casa para descobrires o que falha na tua.",
  "lead": "Limpa o cano, usa boas BBs e vê a borracha do hop-up antes de comprares um cano. Se o trocares, escolhe 6.03: um 6.01 melhora muito pouco e encrava mais.",
  "s": [
   [
    "Mede primeiro os teus agrupamentos",
    "<p>Sem um teste antes e outro depois, não vais saber se a peça ajudou. Leva dez minutos:</p><ol><li>Põe um cartão grande a 20 metros, num sítio seguro e sem vento, com os óculos postos.</li><li>Apoia a réplica numa mochila e regula o hop-up.</li><li>Atira dez BBs em semi, sempre a apontar ao mesmo ponto.</li><li>Mede a distância entre os dois impactos mais afastados e aponta-a.</li><li>Repete mais duas vezes. Um agrupamento só pode ser sorte.</li></ol>"
   ],
   [
    "O que te diz o cartão",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">O que vês</th><th scope=\"col\">Vê primeiro</th></tr></thead><tbody><tr><th scope=\"row\">Agrupado, mas fora do centro</th><td>A mira. A réplica está bem</td></tr><tr><th scope=\"row\">Vai tudo para o mesmo lado</th><td>Borracha descentrada ou hop-up torto</td></tr><tr><th scope=\"row\">Umas sobem e outras caem</th><td>Borracha gasta ou suja, ou fugas de ar</td></tr><tr><th scope=\"row\">Quase todas juntas e uma perdida de vez em quando</th><td>BBs más ou cano sujo</td></tr><tr><th scope=\"row\">Pior do que há uns meses</th><td>Limpa e depois vê a borracha</td></tr></tbody></table></div>"
   ],
   [
    "Onde gastar primeiro",
    "<ol><li><b>Limpeza.</b> Passa a vareta com um pano seco. Nada de silicone na borracha, porque ela tem de agarrar a BB.</li><li><b>BBs.</b> Redondas, sem rebarbas, de marca conhecida. Compara dois pesos.</li><li><b>Borracha do hop-up.</b> É ela que faz a BB rodar. Macia para potência normal e frio, mais dura para DMR e snipers.</li><li><b>Nada solto.</b> Se o cano interno mexer dentro do externo, cada tiro sai diferente. Às vezes basta um pouco de fita.</li><li><b>Cano interno.</b> No fim da lista.</li></ol><p>As peças estão em <a href=\"@c/hop-up-y-canones-internos/\">hop-up e canos internos</a>.</p>"
   ],
   [
    "Cano 6.01 ou 6.03?",
    "<p>O número é o diâmetro interior em milímetros. Uma BB tem cerca de 5,95 mm, por isso o que muda é a folga à volta dela:</p><div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Cano</th><th scope=\"col\">Folga</th><th scope=\"col\">Para quem</th></tr></thead><tbody><tr><th scope=\"row\">6.05 ou mais</th><td>0,10 mm</td><td>Comum em réplicas de origem. Aceita quase qualquer BB</td></tr><tr><th scope=\"row\">6.03</th><td>0,08 mm</td><td>Quase toda a gente</td></tr><tr><th scope=\"row\">6.01</th><td>0,06 mm</td><td>Quem tem BBs muito boas e limpa com frequência</td></tr></tbody></table></div><p>A Fox Airsoft, uma loja que vende os dois, chama marginal ao ganho de 6.03 para 6.01 e recomenda 6.03 à maioria. Os testes dos fóruns apontam para os dois lados, e vários jogadores dizem que o acabamento do cano conta mais do que esses dois centésimos.</p>"
   ],
   [
    "E um mais comprido?",
    "<p>Não encontrámos um teste sólido que mostre que um cano mais comprido agrupa melhor. Também tem de condizer com o ar que o teu cilindro move, e se for comprido demais pode tirar-te potência. Se queres precisão, mantém o comprimento de origem.</p>"
   ],
   [
    "O que uma peça não resolve",
    "<p>Um cano novo não compensa o vento nem um puxão no gatilho. Treinar a posição e o gatilho é grátis, e há exercícios no <a href=\"@tiro-en-seco/\">tiro em seco</a>.</p>"
   ]
  ],
  "faq": [
   [
    "É melhor um cano 6.01 ou 6.03?",
    "Para a maioria, 6.03. Um 6.01 melhora muito pouco, precisa de BBs muito boas e encrava com mais facilidade."
   ],
   [
    "Um cano de precisão aumenta o alcance?",
    "Muito pouco. O alcance vem sobretudo do hop-up e do peso da BB."
   ],
   [
    "De quanto em quanto tempo limpo o cano?",
    "Depende de quanto jogas e das tuas BBs. Uma passagem rápida depois de cada jogo é um bom hábito, e com um 6.01 é quase obrigatória."
   ],
   [
    "Porque atira a minha réplica para um lado?",
    "É quase sempre a borracha do hop-up, torta ou gasta. Abre a câmara, centra-a e testa outra vez."
   ]
  ],
  "nota": "A ordem é a nossa opinião, comparada com as fontes."
 },
 "full-metal-airsoft": {
  "corto": "O que é de metal, quanto pesa a mais e se vale a pena",
  "titulo": "Réplicas de airsoft full metal: o que é e se vale a pena",
  "h1": "Réplicas full metal: o que quer dizer e quando vale a pena",
  "desc": "Que peças são de metal numa réplica full metal, quanto pesa a mais do que o polímero e quando faz sentido em pistolas e espingardas.",
  "lead": "«Full metal» quer dizer que o corpo da réplica é de metal, embora quase sempre fiquem algumas peças de plástico. Nota-se no peso e no toque. A réplica não atira mais longe nem mais a direito.",
  "s": [
   [
    "Que peças são de metal",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Designação</th><th scope=\"col\">Normalmente de metal</th><th scope=\"col\">Normalmente de plástico</th></tr></thead><tbody><tr><th scope=\"row\">Espingarda full metal</th><td>Corpo, cano externo e guarda-mão</td><td>Punho e coronha</td></tr><tr><th scope=\"row\">Pistola full metal</th><td>Corrediça e armação</td><td>Placas do punho</td></tr><tr><th scope=\"row\">Pistola «metal version»</th><td>Corrediça</td><td>Armação</td></tr></tbody></table></div><p>As marcas usam a designação de formas diferentes, por isso vê os materiais antes de pagares. Algumas espingardas têm corpo de metal e não o dizem no nome.</p>"
   ],
   [
    "Quanto pesa a mais",
    "<p>Comparámos os pesos das réplicas da AirsoftZone no nosso catálogo. O valor é o do modelo do meio de cada grupo:</p><div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Grupo</th><th scope=\"col\">Modelos</th><th scope=\"col\">Peso</th></tr></thead><tbody><tr><th scope=\"row\">M4 elétricas com «full metal» no nome</th><td>21</td><td>2.890 g</td></tr><tr><th scope=\"row\">Todas as outras M4 elétricas</th><td>282</td><td>2.553 g</td></tr><tr><th scope=\"row\">Pistolas a gás «full metal»</th><td>101</td><td>990 g</td></tr><tr><th scope=\"row\">Pistolas a gás «metal version»</th><td>46</td><td>769 g</td></tr></tbody></table></div><p>Numa pistola são cerca de 220 gramas, e a mão nota. Numa M4 é um pouco mais de 300, que na loja não parece nada e ao fim de quatro horas parece bastante.</p>"
   ],
   [
    "Dura mais?",
    "<p>Depende do metal. Os corpos baratos podem ser de ligas moles, e muitos jogadores dos fóruns preferem um bom polímero. O polímero também não se corrói nem te gela as mãos no inverno.</p><p>O que costuma falhar numa elétrica está lá dentro: engrenagens, pistão, contactos. Um corpo de metal não os protege. Vê <a href=\"@guias/averias-replica-electrica-airsoft/\">as avarias mais comuns</a>.</p>"
   ],
   [
    "Nas pistolas a gás",
    "<p>Uma corrediça de metal é mais pesada, e o gás tem de a mover a cada tiro. Em troca, sentes mais recuo. Quando está frio e a pressão cai, é a primeira a ficar lenta. Vê <a href=\"@guias/gas-airsoft-green-gas-co2-frio/\">que gás usar no inverno</a>.</p><p>Se a tua pistola tem corrediça de plástico, como as Tokyo Marui de origem, não uses um gás mais forte do que o recomendado pelo fabricante.</p>"
   ],
   [
    "Quando vale a pena",
    "<ul><li><b>Sim,</b> se colecionas, a queres próxima da real ou simplesmente gostas do peso.</li><li><b>Sim,</b> numa 1911, porque a real é de metal.</li><li><b>Não é preciso</b> numa Glock: a real tem armação de polímero, por isso com corrediça de metal já é fiel.</li><li><b>Não,</b> se for para um adolescente ou se fizeres jogos longos a pé.</li></ul>"
   ],
   [
    "Modelos para comparar",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Réplica</th><th scope=\"col\">Peso</th><th scope=\"col\">Preço</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/cyma-cm513-m4/\">Cyma CM513 (M4)</a></th><td>2.080 g</td><td>99,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/cyma-cm007-m4-ris-full-metal/\">Cyma CM007 (M4 full metal)</a></th><td>3.207 g</td><td>189,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/we-hi-capa-5-1-k-full-metal-gbb/\">WE Hi-Capa 5.1 K full metal</a></th><td>1.000 g</td><td>99,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/kwc-m1911-full-metal-co2/\">KWC M1911 full metal CO2</a></th><td>890 g</td><td>146,90 €</td></tr></tbody></table></div><p>Preços da AirsoftZone, loja com que colaboramos, a 20 de dezembro de 2026. Vê todas em <a href=\"@c/pistolas/\">pistolas</a> e <a href=\"@c/fusiles-de-asalto/\">espingardas de assalto</a>.</p>"
   ]
  ],
  "faq": [
   [
    "O que quer dizer full metal no airsoft?",
    "Que o corpo principal da réplica é de metal: corpo e cano externo numa espingarda, corrediça e armação numa pistola. Punhos e coronhas costumam continuar a ser de plástico."
   ],
   [
    "As réplicas full metal atiram com mais força?",
    "Não. A potência vem da mola ou do gás. Uma réplica de metal e uma de polímero com o mesmo mecanismo atiram igual."
   ],
   [
    "Posso usar BBs de metal numa réplica full metal?",
    "Em jogo, nunca. As BBs de airsoft são de plástico ou biodegradáveis. As de aço fazem muito mais dano e podem estragar a réplica."
   ]
  ]
 },
 "que-glock-airsoft-comprar": {
  "corto": "G17, G19 ou G18C, gás ou CO2, e que carregadores servem",
  "titulo": "Que Glock de airsoft comprar: G17, G19, G18C, gás ou CO2",
  "h1": "Que Glock de airsoft deves comprar?",
  "desc": "O que muda entre as Glock 17, 19, 45 e 18C de airsoft, gás ou CO2, preços desde 92,90 €, que carregadores servem e como não comprar uma de 4,5 mm.",
  "lead": "Para jogar, escolhe uma Glock 17 a gás blowback: há coldres em todo o lado e o hop-up é regulável. Confirma duas coisas antes de pagares: que é de 6 mm e que carregadores leva.",
  "s": [
   [
    "Que modelo",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Modelo</th><th scope=\"col\">Para quem</th><th scope=\"col\">Preço a gás</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/glock-g17-metal-version-gbb/\">G17</a></th><td>Quase toda a gente. Tamanho real, 23 BBs</td><td>174,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/glock-g19-metal-version-gbb/\">G19</a></th><td>Mãos pequenas, ou quem a quer mais curta. 20 BBs</td><td>189,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/glock-g45-metal-version-gbb-replica/\">G45</a></th><td>Corrediça curta, punho comprido. 22 BBs</td><td>179,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/glock-g18c-metal-version-gbb/\">G18C</a></th><td>Quem quer automático. Carregador comprido de 50 BBs</td><td>199,90 €</td></tr></tbody></table></div><p>Têm a licença e as marcas oficiais da Glock. Preços da AirsoftZone, loja com que colaboramos, a 20 de dezembro de 2026.</p>"
   ],
   [
    "Gen 3, Gen 4 ou Gen 5?",
    "<p>Muda sobretudo o punho. A Gen 5 tira os sulcos para os dedos e põe a alavanca da corrediça dos dois lados, o que vai agradar aos canhotos. As versões MOS já vêm preparadas para um red dot.</p><p>Experimenta-as na mão se puderes. Atiram todas mais ou menos o mesmo.</p>"
   ],
   [
    "Gás ou CO2",
    "<p>Os modelos de CO2 mais baratos, como a <a href=\"@p/glock-g19-co2-replica/\">G19 de 92,90 €</a>, não têm blowback, e o hop-up é fixo ou não existe. Vêm indicados com 453 a 499 FPS, o que com uma BB de 0,20 g são 1,9 a 2,3 joules. É muito mais do que muitos campos permitem a uma pistola. Guarda-as para atirar a latas.</p><p>Também há Glocks de CO2 com blowback, como a <a href=\"@p/glock-g17-gen-5-mos-co2/\">G17 Gen 5 MOS</a> a 305 FPS. Essas servem para jogar e aguentam melhor o frio. Mais em <a href=\"@guias/gas-airsoft-green-gas-co2-frio/\">green gas ou CO2</a>.</p>"
   ],
   [
    "Os carregadores não são todos iguais",
    "<ul><li><b>As Glock licenciadas (Umarex/VFC)</b> usam os delas. A RedWolf avisa que a sua G17 Gen 5 V2 só aceita carregadores Umarex/VFC.</li><li><b>O padrão Tokyo Marui</b> é o que seguem a <a href=\"@p/tokyo-marui-glock-17-gen-4/\">Tokyo Marui Glock 17</a>, a <a href=\"@p/action-army-aap-01-assassin/\">AAP-01</a> e muitas outras. É o que tem mais peças. Aqui está <a href=\"@compatibles/glock-tm/\">tudo o que serve</a>.</li></ul><p>Um carregador a gás para uma Glock licenciada custa 42,90 €. Dois de reserva são metade do preço de outra pistola, por isso conta com eles.</p>"
   ],
   [
    "Atenção às versões de 4,5 mm",
    "<p>A Umarex também vende uma Glock 17 que dispara esferas de aço de 4,5 mm. É quase idêntica, mas é uma arma de ar comprimido e nunca se pode usar contra pessoas. A caixa e o anúncio devem dizer 6 mm.</p>"
   ],
   [
    "Se o logótipo não te interessa",
    "<p>A <a href=\"@p/action-army-aap-01-assassin/\">AAP-01</a> custa 94,90 €, leva carregadores do padrão Tokyo Marui e tem mais peças do que qualquer outra pistola. Não é uma Glock, mas para jogar levas mais por menos dinheiro. Vê <a href=\"@p/action-army-aap-01-assassin/\">as peças e os problemas conhecidos dela</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Qual é a melhor Glock de airsoft?",
    "Para a maioria, uma Glock 17 a gás blowback. Se pensas trocar muitas peças, procura uma que siga o padrão Tokyo Marui."
   ],
   [
    "Há Glocks de airsoft elétricas?",
    "Sim. A Tokyo Marui Glock 18C e a Cyma CM.030 funcionam a bateria. Não têm recuo e têm menos potência, mas o frio não as incomoda."
   ],
   [
    "Há alguma Glock de airsoft full metal?",
    "A corrediça costuma ser de metal. A armação é de polímero, como na Glock real."
   ]
  ],
  "nota": "Confirma sempre o limite de joules do teu campo para pistolas, porque varia."
 },
 "que-m4-airsoft-comprar": {
  "corto": "Por orçamento, de 100 a 550 €, e o que ver",
  "titulo": "Que M4 de airsoft comprar para o teu orçamento (2026)",
  "h1": "Que M4 de airsoft comprar para o teu orçamento",
  "desc": "M4 de airsoft por preço, desde 99,90 €: Cyma, G&G, Specna Arms e M4 a gás. O que ver nos FPS, peso, guarda-mão e comprimento antes de comprares.",
  "lead": "Começa com uma M4 elétrica entre 130 e 200 €. A G&G CM16 Raider é uma escolha segura e atira a 1 joule. As M4 a gás divertem mais, mas custam mais do dobro e detestam o frio.",
  "s": [
   [
    "Por orçamento",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Réplica</th><th scope=\"col\">Preço</th><th scope=\"col\">Peso</th><th scope=\"col\">FPS</th><th scope=\"col\">Porquê</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/cyma-cm513-m4/\">Cyma CM513</a></th><td>99,90 €</td><td>2.080 g</td><td>404</td><td>A mais barata que tem o essencial</td></tr><tr><th scope=\"row\"><a href=\"@p/g-g-cm16-raider/\">G&amp;G CM16 Raider</a></th><td>141,71 €</td><td>2.235 g</td><td>328</td><td>Leve, com potência aceite nos campos</td></tr><tr><th scope=\"row\"><a href=\"@p/specna-arms-sa-e01-edge/\">Specna Arms SA-E01 Edge</a></th><td>142,75 €</td><td>2.910 g</td><td>404</td><td>Mais pesada e bem equipada</td></tr><tr><th scope=\"row\"><a href=\"@p/cyma-cm007-m4-ris-full-metal/\">Cyma CM007 full metal</a></th><td>189,90 €</td><td>3.207 g</td><td>397</td><td>Para quem quer peso</td></tr><tr><th scope=\"row\"><a href=\"@p/we-m4-ris-cqb-gbr-v3/\">WE M4 RIS CQB (gás)</a></th><td>394,90 €</td><td>3.409 g</td><td>404</td><td>Recuo, com carregadores a gás</td></tr></tbody></table></div><p>Preços e dados da AirsoftZone, loja com que colaboramos, a 20 de dezembro de 2026. Vê o preço de hoje em cada ficha.</p>"
   ],
   [
    "Atenção aos FPS",
    "<p>Com uma BB de 0,20 g, 328 FPS são 1 joule e 404 FPS são 1,5. Muita gente compra o número maior e depois não passa no crono. Pergunta primeiro o limite ao teu campo.</p><ul><li><b>0.5J:</b> versões de meio joule para países com limites baixos. Num campo aberto sabem a pouco.</li><li><b>S-AEG:</b> só semi, sem automático.</li><li>Sem nada a seguir ao nome, costuma ser semi e automático.</li></ul>"
   ],
   [
    "Curta ou comprida",
    "<p>O comprimento do cano externo quase não muda a forma como atira. Uma curta passa melhor nas portas, uma comprida tem mais espaço para a bateria e os acessórios. Se jogas em interior e exterior, 10 polegadas é um bom meio-termo.</p>"
   ],
   [
    "O que ver na ficha",
    "<ul><li><b>Guarda-mão:</b> Picatinny ou M-LOK deixa montar um punho e uma lanterna. Os acessórios KeyMod começam a escassear.</li><li><b>Mosfet:</b> protege os contactos do gatilho. Vale a pena se vais usar baterias de 11,1 V.</li><li><b>Mola de troca rápida:</b> deixa subir ou baixar a potência sem abrir a gearbox.</li><li><b>Espaço da bateria:</b> coronha ou guarda-mão. Mede-o antes de comprares a bateria.</li></ul><p>Tudo o que serve numa M4 elétrica está em <a href=\"@compatibles/m4-aeg/\">peças compatíveis com M4</a>, e podes ver como ficam as peças no <a href=\"@configurador/\">configurador 3D</a>.</p>"
   ],
   [
    "E uma M4 a gás?",
    "<p>Tem recuo, maneja-se quase como a real e pede mais de tudo. Entre as da AirsoftZone que listamos, o preço do meio anda pelos 550 €, e cada carregador custa muito mais do que um elétrico. Deixa-a para a segunda réplica.</p>"
   ],
   [
    "O que acrescentar",
    "<p>Bateria, carregador de bateria, dois ou três carregadores e BBs. Um carregador de 300 BBs para M4 elétrica custa cerca de 5 €. A conta completa está em <a href=\"@guias/cuanto-cuesta-jugar-airsoft/\">quanto custa o airsoft</a>.</p>"
   ]
  ],
  "faq": [
   [
    "Qual é a melhor M4 de airsoft para começar?",
    "Uma elétrica de gama média, como a G&G CM16 Raider ou a Specna Arms SA-E01 Edge. Custam as duas cerca de 140 euros."
   ],
   [
    "Vale a pena uma M4 de airsoft de 100 euros?",
    "Sim, para descobrires se gostas do hobby. Por mais 40 euros, a G&G e a Specna Arms têm melhor reputação."
   ],
   [
    "Todas as M4 de airsoft usam os mesmos carregadores?",
    "Quase todas as M4 elétricas partilham carregadores. As de gás não: cada marca tem os seus, embora algumas sigam o padrão Tokyo Marui MWS."
   ],
   [
    "Que bateria usa uma M4 de airsoft?",
    "Normalmente uma LiPo de 7,4 V. Antes de passares a 11,1 V, confirma que a réplica está preparada."
   ]
  ]
 },
 "airsoft-o-paintball": {
  "corto": "Qual dói mais, qual custa mais e qual te serve",
  "titulo": "Airsoft ou paintball: dor, preço e diferenças",
  "h1": "Airsoft ou paintball: o que muda e qual escolher",
  "desc": "Airsoft e paintball comparados: munição, energia, dor, preço e forma de jogar. E a diferença entre réplicas de airsoft e armas de ar comprimido.",
  "lead": "O paintball marca-te com tinta, dói mais e serve para um aniversário ou uma despedida de solteiro. O airsoft usa BBs pequenas de plástico e réplicas realistas, e depende de os jogadores admitirem que lhes acertaram.",
  "s": [
   [
    "Lado a lado",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\"></th><th scope=\"col\">Airsoft</th><th scope=\"col\">Paintball</th></tr></thead><tbody><tr><th scope=\"row\">Munição</th><td>BB de plástico ou biodegradável, normalmente 6 mm</td><td>Cápsula de tinta, calibre .68 (cerca de 17 mm)</td></tr><tr><th scope=\"row\">Peso</th><td>0,20 a 0,45 g</td><td>Cerca de 3 g</td></tr><tr><th scope=\"row\">Máximo legal em Espanha</th><td>3,5 joules</td><td>16 joules</td></tr><tr><th scope=\"row\">Como se sabe que te acertaram</th><td>Dizes tu</td><td>Vê-se a tinta</td></tr><tr><th scope=\"row\">Aspeto</th><td>Cópia de uma arma real</td><td>Marcador com hopper e garrafa de ar</td></tr><tr><th scope=\"row\">Capacidade</th><td>20 a 300 ou mais por carregador</td><td>Cerca de 200 no hopper</td></tr></tbody></table></div><p>Os limites de energia vêm da portaria espanhola que regula os dois desportos. Outros países têm os seus, e os campos costumam ficar abaixo.</p>"
   ],
   [
    "Qual dói mais",
    "<p>O paintball. A RedWolf dá cerca de 12,5 joules a uma bola de paintball e 1,2 a uma BB de airsoft, dez vezes menos. Uma BB arde num ponto. Uma bola de tinta bate em cheio e deixa uma nódoa negra maior.</p><p>A proteção dos olhos é obrigatória nos dois. Explicamos <a href=\"@guias/duele-el-airsoft/\">quanto dói o airsoft</a> a várias distâncias.</p>"
   ],
   [
    "Qual custa mais",
    "<p>Num dia só, andam perto. Os anúncios da Yumping para Espanha vistos em dezembro de 2026 mostram paintball desde 18 ou 25 € com 100 ou 200 bolas incluídas, e airsoft desde 25 € com réplica alugada.</p><p>Se jogares muitas vezes, o airsoft sai mais barato. Uma garrafa de 4.000 BBs biodegradáveis (0,25 g) custa cerca de 12 €. No paintball, as 100 bolas do preço de entrada acabam depressa e depois pagas recargas.</p>"
   ],
   [
    "Como se joga cada um",
    "<ul><li><b>Paintball:</b> jogos curtos, movimento rápido, grupos de amigos. O campo empresta-te tudo.</li><li><b>Airsoft:</b> jogos mais longos, distâncias maiores e mais material teu. Vai de rondas rápidas a <a href=\"@guias/modos-de-juego-airsoft/\">milsims de um dia</a>.</li></ul><p>O airsoft tem um problema que o paintball não tem: se alguém não assume os tiros, não há tinta que o prove.</p>"
   ],
   [
    "Qual escolher",
    "<ul><li>Dez amigos à procura de uma manhã divertida: paintball.</li><li>Gostas de réplicas realistas, de mexer nelas ou de tática: airsoft.</li><li>Preocupa-te a dor: airsoft, com mangas compridas.</li><li>Não confias na honestidade das pessoas: paintball.</li></ul><p>O melhor é alugares um dia de cada. Para o airsoft, vê <a href=\"@guias/primera-partida-airsoft/\">o que levar ao primeiro jogo</a>.</p>"
   ],
   [
    "As réplicas de airsoft não são armas de ar comprimido",
    "<p>As carabinas e pistolas de ar comprimido disparam chumbos ou esferas de metal, normalmente de 4,5 mm (.177). Servem para tiro ao alvo e nunca se podem apontar a ninguém. Algumas pistolas de 4,5 mm são idênticas às de airsoft, por isso confirma que diz 6 mm.</p>"
   ]
  ],
  "faq": [
   [
    "O que dói mais, airsoft ou paintball?",
    "O paintball. A bola pesa cerca de dez vezes mais e leva mais energia, por isso as nódoas negras são maiores."
   ],
   [
    "Para começar é melhor airsoft ou paintball?",
    "Paintball para um grupo que joga uma vez. Airsoft se procuras um hobby, porque a munição é muito mais barata."
   ],
   [
    "Posso usar uma máscara de paintball no airsoft?",
    "Muitos campos aceitam-nas, porque são feitas para impactos mais fortes. Pergunta ao teu, e não uses uma com a lente riscada ou que tenha levado uma pancada."
   ]
  ],
  "nota": "Os preços são os «desde» dos sites de reservas. Pergunta ao campo o que incluem."
 },
 "cuanto-cuesta-jugar-airsoft": {
  "corto": "Um jogo, o primeiro equipamento e o custo mensal",
  "titulo": "Quanto custa o airsoft? Jogos, primeiro equipamento e gastos",
  "h1": "Quanto custa o airsoft?",
  "desc": "Quanto custa um jogo de airsoft com aluguer, um primeiro equipamento completo com preços reais, e o que gastas depois em BBs e gás.",
  "lead": "Em Espanha, um jogo com réplica alugada custa normalmente 25 a 40 €. O primeiro equipamento completo fica por cerca de 280 €, e depois pagas sobretudo a entrada no campo e algumas BBs.",
  "s": [
   [
    "Experimentar um dia",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Opção</th><th scope=\"col\">Preço visto</th><th scope=\"col\">O que levas</th></tr></thead><tbody><tr><th scope=\"row\">Entrada com material próprio</th><td>Desde 10 €</td><td>O jogo, sem material</td></tr><tr><th scope=\"row\">Com réplica alugada</th><td>Desde 25 €</td><td>Entrada e réplica</td></tr><tr><th scope=\"row\">Pacote completo em Madrid</th><td>40 €</td><td>Réplica, colete, fato-macaco, óculos e 1.000 BBs</td></tr></tbody></table></div><p>São anúncios da Yumping para Espanha vistos em dezembro de 2026, os dois primeiros perto de Barcelona. Cada campo define o seu preço. Antes de reservares, pergunta se a proteção e as BBs estão incluídas.</p>"
   ],
   [
    "O teu primeiro equipamento",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Artigo</th><th scope=\"col\">Preço</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/g-g-cm16-raider/\">Réplica: G&amp;G CM16 Raider</a></th><td>141,71 €</td></tr><tr><th scope=\"row\"><a href=\"@p/bolle-chronosoft-bssi-black-frame-vented-tactical-goggles/\">Óculos: Bollé Chronosoft</a></th><td>58,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/invader-gear-steel-half-face-mask/\">Meia máscara de rede</a></th><td>13,20 €</td></tr><tr><th scope=\"row\">Bateria LiPo de 7,4 V</th><td>14,90 €</td></tr><tr><th scope=\"row\"><a href=\"@p/nimrod-e4-lipo-balance-charger/\">Carregador de LiPo</a></th><td>29,90 €</td></tr><tr><th scope=\"row\">Dois carregadores de 300 BBs</th><td>10,10 €</td></tr><tr><th scope=\"row\"><a href=\"@p/nimrod-0-25g-bio-bb-high-performance-4000rds/\">4.000 BBs biodegradáveis, 0,25 g</a></th><td>12,35 €</td></tr><tr><th scope=\"row\"><b>Total</b></th><td><b>281,06 €</b></td></tr></tbody></table></div><p>Preços da AirsoftZone, loja com que colaboramos, a 20 de dezembro de 2026, sem portes. Confirma que a bateria cabe na tua réplica e tem o mesmo conector.</p><p>Usa o que já tens: botas, calças compridas e uma sweat.</p>"
   ],
   [
    "Onde podes poupar",
    "<ul><li><b>A réplica.</b> Há M4 desde 99,90 €. Vê <a href=\"@guias/que-m4-airsoft-comprar/\">que M4 comprar</a>.</li><li><b>Segunda mão,</b> se a vires disparar primeiro. Aqui tens <a href=\"@guias/comprar-replica-airsoft-segunda-mano/\">o que ver</a>.</li><li><b>Camuflado.</b> Não precisas dele para começar.</li></ul><p>Não poupes nos óculos nem no carregador de bateria. Os óculos protegem-te os olhos, e um carregador mau pode estragar uma LiPo ou pegar-lhe fogo.</p>"
   ],
   [
    "O que gastas depois",
    "<ul><li><b>A entrada no campo</b> sempre que jogas. É o maior gasto.</li><li><b>BBs:</b> 1.000 numa manhã são cerca de 3 €.</li><li><b>Gás:</b> uma garrafa de 500 ml custa 11,90 €, só se usares uma réplica a gás.</li><li><b>Reparações:</b> uma borracha de hop-up ou uma mola custam poucos euros. Uma gearbox nova já é outra história.</li><li><b>Combustível:</b> quase todos os campos ficam fora da cidade.</li></ul>"
   ],
   [
    "O que as pessoas esquecem",
    "<ul><li>Os papéis. Em Espanha precisas de um cartão da câmara municipal para levar a réplica, por isso pergunta quanto é a taxa.</li><li>Um saco para transportar a réplica.</li><li>As melhorias. Joga uns meses com tudo de origem antes de <a href=\"@guias/primeras-mejoras-replica-electrica/\">trocares peças</a>.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Quanto custa um jogo de airsoft?",
    "Nos anúncios espanhóis que vimos, desde 10 euros com material próprio e 25 a 40 com réplica alugada."
   ],
   [
    "Quanto custa uma réplica de airsoft?",
    "As M4 elétricas começam nos 100 euros e as pistolas de mola abaixo de 40. Para começares bem, conta com 130 a 200."
   ],
   [
    "O airsoft é um hobby caro?",
    "Caro é o começo. Quando já tens o material, pagas a entrada, as viagens e algumas BBs."
   ]
  ],
  "nota": "Os preços mudam. Pusemos a data para saberes de quando são."
 },
 "mejor-pistola-airsoft": {
  "corto": "AAP-01, Hi-Capa, Glock ou MK23: qual e para quê",
  "titulo": "Melhor pistola airsoft qualidade-preço: qual comprar",
  "h1": "A melhor pistola de airsoft em qualidade-preço",
  "desc": "Que pistola de airsoft comprar com o teu orçamento: AAP-01, Hi-Capa, Glock, MK23 ou uma elétrica. Prós, defeitos e preços de cada sistema.",
  "lead": "Para a maioria, é a Action Army AAP-01: custa cerca de 95 €, funciona bem logo que sai da caixa e tem peças para tudo. Se para ti a fiabilidade conta mais do que o preço, vê as Tokyo Marui.",
  "s": [
   [
    "Seis pistolas que os jogadores recomendam",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Pistola</th><th scope=\"col\">Sistema</th><th scope=\"col\">O melhor</th><th scope=\"col\">O pior</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@p/action-army-aap-01-assassin/\">Action Army AAP-01</a></th><td>Gás blowback</td><td>Barata e com imensas peças</td><td>O cão gasta-se</td></tr><tr><th scope=\"row\"><a href=\"@p/tokyo-marui-hi-capa-5-1/\">Tokyo Marui Hi-Capa 5.1</a></th><td>Gás blowback</td><td>Suave e a mais fácil de personalizar</td><td>A corrediça de plástico sofre com green gas</td></tr><tr><th scope=\"row\"><a href=\"@p/tokyo-marui-glock-17-gen-4/\">Tokyo Marui Glock 17 Gen 4</a></th><td>Gás blowback</td><td>Das que menos falham, mesmo com frio</td><td>Corrediça de plástico</td></tr><tr><th scope=\"row\"><a href=\"@p/tokyo-marui-mk23-socom/\">Tokyo Marui MK23</a></th><td>Gás, corrediça fixa</td><td>Muito silenciosa e precisa</td><td>Regular o hop-up é complicado</td></tr><tr><th scope=\"row\"><a href=\"@p/kj-works-cz-p-09/\">KJ Works CZ P-09</a></th><td>Gás ou CO2</td><td>Quem tem a versão de metal gosta dela</td><td>Alguns carregadores perdem gás</td></tr><tr><th scope=\"row\"><a href=\"@p/cyma-cm127-aep/\">Cyma CM127</a></th><td>Elétrica (AEP)</td><td>Não precisa de gás e é barata</td><td>Não tem recuo</td></tr></tbody></table></div><p>Queres uma com forma de Glock? Temos <a href=\"@guias/que-glock-airsoft-comprar/\">um guia só para isso</a>. E se escolheres a AAP-01, vê <a href=\"@guias/mejoras-aap-01/\">o que melhorar primeiro</a>.</p>"
   ],
   [
    "Gás, CO2, elétrica ou de mola: quanto custa cada uma",
    "<p>O sistema muda mais uma pistola do que a marca. Estas são as mais baratas de cada tipo na loja com que colaboramos:</p><ul><li><b>De mola, desde 16 €.</b> Puxas a corrediça a cada tiro. Serve para atirar em casa; num jogo fica curta.</li><li><b>Elétrica (AEP), desde 42 €.</b> Funciona a bateria, por isso o frio afeta-a menos. As Cyma custam entre 63 e 90 €.</li><li><b>CO2, desde 52 €.</b> Dispara com mais força e aguenta melhor o frio. Mede-a no cronógrafo antes de a levares para o campo.</li><li><b>Gás blowback, desde 62 €.</b> A corrediça mexe-se a cada tiro. As WE de metal começam nos 97 €.</li></ul><p class=\"s\">Preços da AirsoftZone a 20 de dezembro de 2026. Mudam muitas vezes: vê o de hoje em cada ficha.</p>"
   ],
   [
    "Antes de pagares",
    "<ul><li><b>O limite do teu campo.</b> Algumas pistolas de CO2 são fortes demais para interior. Converte os FPS em joules com <a href=\"@guias/calculadora-fps-julios-airsoft/\">a calculadora</a>.</li><li><b>Os carregadores.</b> Vê quanto custa mais um e se há à venda. A AAP-01 usa os de tipo Glock da Tokyo Marui.</li><li><b>O gás.</b> As Marui foram pensadas para gás suave. Aqui explicamos <a href=\"@guias/gas-airsoft-green-gas-co2-frio/\">que gás usar e o que muda com o frio</a>.</li><li><b>Se precisas mesmo dela.</b> Ainda não tens uma réplica principal? <a href=\"@guias/que-replica-de-airsoft-comprar-para-empezar/\">Começa por aí</a>.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Qual é a melhor pistola de airsoft em qualidade-preço?",
    "A Action Army AAP-01, por cerca de 95 euros. Conta com trocar o cão mais cedo ou mais tarde."
   ],
   [
    "Qual é a pistola de airsoft mais fiável?",
    "Os jogadores apontam sempre para a Tokyo Marui, sobretudo a Glock 17 e a Hi-Capa 5.1. São mais caras e têm a corrediça de plástico."
   ],
   [
    "As pistolas WE são boas?",
    "As opiniões dividem-se. São de metal e baratas, mas alguns jogadores contam que falham com frio e outros estão satisfeitos."
   ],
   [
    "É melhor a gás ou a CO2?",
    "O CO2 dispara com mais força e aguenta melhor o frio. O gás poupa a pistola e costuma dar menos problemas com o limite do campo."
   ]
  ],
  "nota": "A seleção é nossa, com base no que jogadores e compradores contam nas fontes; de alguns tópicos só conseguimos ler excertos. Não experimentámos todas estas pistolas. A AirsoftZone é uma loja parceira."
 },
 "mejores-marcas-airsoft": {
  "corto": "Tokyo Marui, VFC, G&G, Specna, Cyma…: qual para quê",
  "titulo": "Melhores marcas de airsoft: qual escolher",
  "h1": "As melhores marcas de airsoft e para que serve cada uma",
  "desc": "Que marca de airsoft escolher: Tokyo Marui, VFC, GHK, G&G, Specna Arms, Cyma, Krytac, LCT ou WE. O bom e o mau de cada uma segundo os jogadores.",
  "lead": "Nenhuma marca é a melhor em tudo. Tokyo Marui é o nome que mais se repete quando se fala de fiabilidade. Para uma primeira elétrica barata, Cyma ou Specna Arms. Para gás realista, VFC ou GHK.",
  "s": [
   [
    "Que marca ver segundo o que procuras",
    "<div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Procuras</th><th scope=\"col\">Vê</th><th scope=\"col\">Porquê</th></tr></thead><tbody><tr><th scope=\"row\">A tua primeira elétrica</th><td>Specna Arms, Cyma, G&amp;G</td><td>Bem equipadas por menos de 200 €</td></tr><tr><th scope=\"row\">Uma elétrica que dure</th><td>Krytac, Tokyo Marui</td><td>Boa fama de origem, a um preço mais alto</td></tr><tr><th scope=\"row\">Uma AK</th><td>Cyma, LCT, E&amp;L</td><td>Cyma pelo preço; LCT e E&amp;L pela madeira e pelo aço</td></tr><tr><th scope=\"row\">Uma espingarda a gás</th><td>Tokyo Marui (MWS), VFC, GHK</td><td>A MWS pela fiabilidade; VFC e GHK pelo realismo</td></tr><tr><th scope=\"row\">Uma pistola</th><td>Tokyo Marui, Action Army</td><td>As Marui falham pouco; a AAP-01 custa cerca de 95 €</td></tr><tr><th scope=\"row\">Uma sniper</th><td>Silverback, Novritsch, Tokyo Marui</td><td>As duas primeiras quase prontas a jogar; a VSR-10 como base para melhorar</td></tr></tbody></table></div>"
   ],
   [
    "O bom e o mau de cada uma",
    "<ul><li><b>Tokyo Marui.</b> Funciona logo que sai da caixa e peças não faltam. Em troca, pouca potência e muito plástico.</li><li><b>VFC.</b> Por fora, do melhor que há, com licenças oficiais. Quanto aos internos, há opiniões para todos os gostos.</li><li><b>GHK.</b> Gás robusto e realista. Num tópico recente, um jogador diz que o controlo de qualidade piorou.</li><li><b>G&amp;G.</b> Muito comum para começar. Há quem ache que hoje cobra demasiado pelo que dá.</li><li><b>Specna Arms.</b> Muito equipamento pelo preço. O acabamento varia de unidade para unidade.</li><li><b>Cyma.</b> As AK de metal têm muito boa fama. Com as M4 há mais dúvidas.</li><li><b>Krytac.</b> Boa gearbox e bom acabamento. Há quem a ache cara.</li><li><b>WE.</b> Catálogo enorme a gás e preços baixos. É também a mais criticada pelo desgaste.</li></ul>"
   ],
   [
    "As marcas com mais reviews neste site",
    "<p>Contámos as réplicas de cada marca no catálogo e as reviews em vídeo que têm:</p><div class=\"tabla-guia\"><table><thead><tr><th scope=\"col\">Marca</th><th scope=\"col\">Réplicas</th><th scope=\"col\">Reviews em vídeo</th></tr></thead><tbody><tr><th scope=\"row\"><a href=\"@marca/tokyo-marui/\">Tokyo Marui</a></th><td>84</td><td>155</td></tr><tr><th scope=\"row\"><a href=\"@marca/vfc/\">VFC</a></th><td>50</td><td>176</td></tr><tr><th scope=\"row\"><a href=\"@marca/novritsch/\">Novritsch</a></th><td>27</td><td>59</td></tr><tr><th scope=\"row\"><a href=\"@marca/g-g/\">G&amp;G</a></th><td>334</td><td>56</td></tr><tr><th scope=\"row\"><a href=\"@marca/we/\">WE</a></th><td>95</td><td>56</td></tr><tr><th scope=\"row\"><a href=\"@marca/cyma/\">Cyma</a></th><td>167</td><td>45</td></tr><tr><th scope=\"row\"><a href=\"@marca/double-eagle/\">Double Eagle</a></th><td>20</td><td>45</td></tr><tr><th scope=\"row\"><a href=\"@marca/lancer-tactical/\">Lancer Tactical</a></th><td>19</td><td>35</td></tr><tr><th scope=\"row\"><a href=\"@marca/specna-arms/\">Specna Arms</a></th><td>39</td><td>34</td></tr><tr><th scope=\"row\"><a href=\"@marca/ghk/\">GHK</a></th><td>11</td><td>31</td></tr></tbody></table></div><p class=\"s\">Contagem de 28 de dezembro de 2026. Mais vídeos não quer dizer melhor marca: tens é mais para ver antes de comprar.</p>"
   ],
   [
    "O que a marca não te diz",
    "<ul><li><b>O nome na caixa pode ser uma licença.</b> Há Glock da Umarex fabricadas pela VFC, por exemplo.</li><li><b>Muda muito dentro da mesma marca.</b> Lê os defeitos do teu modelo em <a href=\"@merece-la-pena/\">Vale a pena?</a></li><li><b>As peças contam mais do que o logótipo.</b> Vê <a href=\"@compatibilidades/\">quais são compatíveis</a> antes de decidires.</li><li><b>Continuas com dúvidas?</b> O <a href=\"@tu-replica/\">teste de sete perguntas</a> propõe-te três modelos.</li></ul>"
   ]
  ],
  "faq": [
   [
    "Qual é a melhor marca de airsoft?",
    "Em fiabilidade, a resposta mais repetida é Tokyo Marui. No resto depende: Cyma e Specna Arms pelo preço, VFC e GHK pelo gás realista."
   ],
   [
    "Que marca de airsoft tem a melhor relação qualidade-preço?",
    "Nas elétricas, com pouco orçamento, as mais recomendadas são Cyma e Specna Arms."
   ],
   [
    "A VFC é uma boa marca?",
    "Sim em acabamento e realismo. Os jogadores não estão de acordo sobre a fiabilidade por dentro."
   ],
   [
    "Que marca de airsoft é melhor para começar?",
    "Specna Arms, Cyma ou G&G. As três têm M4 elétricas por menos de 200 euros e peças fáceis de encontrar."
   ]
  ],
  "nota": "São opiniões de jogadores e de uma loja, não testes nossos. De alguns tópicos só conseguimos ler excertos. Nenhuma marca pagou para aparecer aqui."
 }
};
