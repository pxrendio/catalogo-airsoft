// ===================================================================
//  COMPATIBILIDADES CONFIRMADAS EN INTERNET (dos webs distintas como mínimo)
//  id de la réplica → { si: [[pieza, [urls], nota_es, nota_en]], no: [[[es, en], [urls]]] }
//  pieza = id del catálogo, o [español, inglés] si no tiene ficha.
//  Reglas: en «si», al menos 2 webs distintas que nombren esa réplica (generar.js se para si no).
//  No significa que la hayamos probado: eso es «Comprobado», y se marca en la Hoja.
// ===================================================================
window.COMPATIBLES_WEB = {
  "action-army-aap-01-assassin": {
    si: [
      [["Cargadores de Glock de gas patrón Tokyo Marui (serie G)","Tokyo Marui-pattern gas Glock (G-series) magazines"],["https://www.redwolfairsoft.com/tti-airsoft-light-weight-gas-magazine-for-vfc-tokyo-marui-we-g-series-aap01-50rds-aluminum-bk.html","https://airsoftshottimer.com/en/posts/action-army-aap-01-guide/"]],
      ["action-army-drum-magazine-aap01-gbb-350rds",["https://www.airsoftzone.com/en/p/drum-magazine-aap01-gbb-350rds-120466/","https://www.bb-shop.be/en/action-army-drum-magazine-aap01-gbb-350rds.html"]],
      ["action-army-aap01-hop-up-chamber",["https://www.airsoftzone.com/en/p/aap01-hop-up-chamber-111174/","https://www.bb-shop.be/en/action-army-aap01-hop-up-chamber.html"]],
      ["tti-airsoft-6-03-129mm-inner-barrel-for-aap01",["https://www.airsoftzone.com/en/p/6.03-129mm-inner-barrel-for-aap01-118717/","https://www.bb-shop.be/en/tti-603-129mm-inner-barrel-for-aap01.html"]],
      ["maple-leaf-6-04-crazy-jet-barrel-for-aap001-gbb-pistol-131mm",["https://www.airsoftzone.com/en/p/6.04-crazy-jet-barrel-for-aap001-gbb-pistol-131mm-111589/","https://www.redwolfairsoft.com/maple-leaf-crazy-jet-inner-barrel-l-131mm-for-aac-app-01-gbb-series.html"]],
      ["action-army-aap01-tm-g18c-cnc-steel-hammer",["https://www.airsoftzone.com/en/p/aap01-tm-g18c-cnc-steel-hammer-110939/","https://www.bb-shop.be/en/action-army-aap01-tm-g-series-18-c-cnc-steel-hamme.html"]],
      ["tti-airsoft-cnc-short-stroke-kit-for-aap01",["https://www.airsoftzone.com/en/p/cnc-short-stroke-kit-for-aap01-113310/","https://www.bb-shop.be/en/tti-cnc-short-stroke-kit-for-aap01.html"]],
      ["tti-airsoft-aap01-piston-head",["https://www.airsoftzone.com/en/p/aap01-piston-head-113327/","https://www.bb-shop.be/en/tti-aap01-piston-head.html"]],
      ["tti-airsoft-tactical-adjustable-trigger-for-aap01",["https://www.airsoftzone.com/en/p/tactical-adjustable-trigger-for-aap01-113309/","https://www.bb-shop.be/en/tti-aap01-tactical-adjustable-trigger-red.html"]],
      ["action-army-aap01-thumb-stopper",["https://www.airsoftzone.com/en/p/aap01-thumb-stopper-110421/","https://www.bb-shop.be/en/action-army-aap01-thumb-stopper-silver.html"]],
      ["action-army-aap01-folding-stock",["https://www.airsoftzone.com/en/p/aap01-folding-stock-110611/","https://www.bb-shop.be/en/action-army-aap01-folding-stock-black-135218129.html"]],
      ["tti-airsoft-ar-stock-adapter-for-aap01",["https://www.airsoftzone.com/en/p/ar-stock-adapter-for-aap01-113317/","https://www.bb-shop.be/en/tti-ar-stock-adapter-for-aap01.html"]],
      ["action-army-aap01-ris-rear-mount",["https://www.airsoftzone.com/en/p/aap01-ris-rear-mount-110420/","https://www.bb-shop.be/en/action-army-aap01-rear-mount.html"]],
      ["action-army-aap01-cnc-charging-handle-type-1",["https://www.airsoftzone.com/en/p/aap01-cnc-charging-handle-type-1-110422/","https://www.bb-shop.be/en/action-army-aap01-cnc-charging-handle-ty-135218179.html"]],
      ["action-army-aap01-cnc-charging-ring",["https://www.airsoftzone.com/en/p/aap01-cnc-charging-ring-110423/","https://www.bb-shop.be/en/action-army-aap01-cnc-charging-ring-red.html"]],
      ["tti-airsoft-charging-ring-for-aap01",["https://www.airsoftzone.com/en/p/charging-ring-for-aap01-113314/","https://www.bb-shop.be/en/tti-aap01-cnc-charging-ring-black.html"]],
      ["tti-airsoft-extended-charging-handle-with-selector-switch-for-aap01",["https://www.airsoftzone.com/en/p/extended-charging-handle-with-selector-switch-for-aap01-113311/","https://www.bb-shop.be/en/tti-extended-charging-handle-with-select-136662110.html"]],
      ["tti-airsoft-charging-ring-with-selector-switch-for-aap01",["https://www.airsoftzone.com/en/p/charging-ring-with-selector-switch-for-aap01-113312/","https://www.bb-shop.be/en/tti-charging-ring-with-selector-switch-for-aap01-r.html"]],
      ["action-army-aap01-cnc-magwell",["https://www.airsoftzone.com/en/p/aap01-cnc-magwell-110425/","https://www.bb-shop.be/en/action-army-aap01-cnc-magwell-red.html"]],
      ["tti-airsoft-cnc-magwell-for-aap01",["https://www.airsoftzone.com/en/p/cnc-magwell-for-aap01-113315/","https://www.bb-shop.be/en/tti-cnc-magwell-for-aap01-blue.html"]],
      ["tti-airsoft-cnc-drum-magwell-for-aap01",["https://www.airsoftzone.com/en/p/cnc-drum-magwell-for-aap01-113316/","https://www.bb-shop.be/en/tti-cnc-drum-magwell-for-aap01-black.html"]],
      ["action-army-mim-rear-sight-for-aap01-01c",["https://www.airsoftzone.com/en/p/mim-rear-sight-for-aap01-01c-122644/","https://www.bb-shop.be/en/action-army-mim-rear-sight-for-aap0101c.html"]],
      ["tti-airsoft-pcc-kit-for-aap01",["https://www.airsoftzone.com/en/p/pcc-kit-for-aap01-113318/","https://www.bb-shop.be/en/tti-pcc-kit-for-aap01-fde.html"]],
      ["action-army-aap01-black-mamba-cnc-upper-receiver-kit-a",["https://www.airsoftzone.com/en/p/aap01-black-mamba-cnc-upper-receiver-kit-a-113406/","https://airtac.me/en-us/products/action-army-black-mamba-cnc-upper-kit-a"],"No vale para la AAP-01C","Does not fit the AAP-01C"],
      ["action-army-aap01-black-mamba-cnc-upper-receiver-kit-b",["https://www.airsoftzone.com/en/p/aap01-black-mamba-cnc-upper-receiver-kit-b-113407/","https://airtac.me/en-us/products/action-army-black-mamba-cnc-upper-kit-b"],"No vale para la AAP-01C","Does not fit the AAP-01C"]
    ],
    no: [
      [["Cargadores de las Glock de GHK: usan otro diseño.","GHK Glock magazines: they use a different design."],["https://tridos.design/products/aap-01-shotgun-shell-hpa-adapter"]]
    ]
  },
  "krytac-kriss-vector": {
    si: [
      ["perun-for-krytac-kriss-vector",["https://www.airsoftzone.com/en/p/perun-for-krytac-kriss-vector-129597/","https://www.bb-shop.be/en/perun-krytac-kriss-vector-mosfet.html"]],
      ["krytac-kriss-vector-aeg-battery-extended-cap",["https://www.airsoftzone.com/en/p/kriss-vector-aeg-battery-extended-cap-109260/","https://www.bb-shop.be/en/krytac-kriss-vector-aeg-battery-extended-132099026.html"]],
      ["krytac-kriss-vector-folding-stock-assembly",["https://www.airsoftzone.com/en/p/kriss-vector-folding-stock-assembly-109261/","https://www.bb-shop.be/en/krytac-kriss-vector-folding-stock-assembly-black.html"]],
      ["krytac-kriss-vector-side-rail-kit",["https://www.airsoftzone.com/en/p/kriss-vector-side-rail-kit-107673/","https://www.bb-shop.be/en/krytac-kriss-vector-side-rail-kit-black.html"]],
      ["laylax-kriss-vector-short-outer-barrel",["https://www.airsoftzone.com/en/p/kriss-vector-short-outer-barrel-109289/","https://www.bb-shop.be/en/laylax-kriss-vector-short-outer-barrel-krytac.html"]],
      ["krytac-vector-mock-supressor-hps-4gsk",["https://www.airsoftzone.com/en/p/vector-mock-supressor-hps-4gsk-109265/","https://www.bb-shop.be/en/krytac-kriss-vector-mock-supressor-hps-4gsk.html"]],
      ["laylax-l-a-s-kriss-vector-strike-knuckle-guard-advanced-grip",["https://www.airsoftzone.com/en/p/l.a.s.-kriss-vector-strike-knuckle-guard-advanced-grip-109288/","https://www.bb-shop.be/en/vector-strike-knuckle-guard-advanced-grip.html"]],
      ["first-factory-kriss-vector-neo-custom-magazine-catch-for-aeg-and-gbb",["https://www.airsoftzone.com/en/p/kriss-vector-neo-custom-magazine-catch-for-aeg-and-gbb-126241/","https://www.bb-shop.be/en/kriss-vector-neo-custom-magazine-catch-for-aeg-and.html"]],
      ["airtech-studios-ibs-inner-barrel-stabilizer-krytac-kriss-vector",["https://www.airsoftzone.com/en/p/ibs-inner-barrel-stabilizer-krytac-kriss-vector-110653/","https://www.bb-shop.be/en/airtech-studios-ibs-inner-barrel-stabili-136516629.html"]],
      ["krytac-kriss-vector-hopup-assembly",["https://www.airsoftzone.com/en/p/kriss-vector-hopup-assembly-107608/","https://www.bb-shop.be/en/krytac-kriss-vector-hopup-assembly.html"]],
      ["krytac-kriss-vector-nozzle",["https://www.airsoftzone.com/en/p/kriss-vector-nozzle-107599/","https://www.bb-shop.be/en/krytac-kriss-vector-nozzle.html"]],
      ["krytac-kriss-vector-cylinder-head-assembly",["https://www.airsoftzone.com/en/p/kriss-vector-cylinder-head-assembly-107600/","https://www.bb-shop.be/en/krytac-kriss-vector-cylinder-head-assembly.html"]],
      ["krytac-kriss-vector-tappet-plate",["https://www.airsoftzone.com/en/p/kriss-vector-tappet-plate-107596/","https://www.bb-shop.be/en/krytac-kriss-vector-tappet-plate.html"]],
      ["krytac-kriss-vector-tappet-plate-arm",["https://www.airsoftzone.com/en/p/kriss-vector-tappet-plate-arm-107597/","https://www.bb-shop.be/en/krytac-kriss-vector-tappet-plate-arm.html"]],
      ["krytac-kriss-vector-tappet-plate-link",["https://www.airsoftzone.com/en/p/kriss-vector-tappet-plate-link-107598/","https://www.bb-shop.be/en/krytac-kriss-vector-tappet-plate-link.html"]],
      ["krytac-kriss-vector-selector-board-assembly",["https://www.airsoftzone.com/en/p/kriss-vector-selector-board-assembly-107587/","https://www.bb-shop.be/en/krytac-kriss-vector-selector-board-assembly.html"]],
      ["krytac-kriss-vector-trigger-housing-assembly-new-version",["https://www.airsoftzone.com/en/p/kriss-vector-trigger-housing-assembly-new-version-111572/","https://www.bb-shop.be/en/krytac-kriss-vector-trigger-housing-assembly-new-v.html"]],
      ["krytac-kriss-vector-disconnector-assembly",["https://www.airsoftzone.com/en/p/kriss-vector-disconnector-assembly-107601/","https://www.bb-shop.be/en/krytac-kriss-vector-disconnector-assembly.html"]],
      ["krytac-kriss-vector-anti-sector-gear-reverse-lever",["https://www.airsoftzone.com/en/p/kriss-vector-anti-sector-gear-reverse-lever-107603/","https://www.bb-shop.be/en/krytac-kriss-vector-anti-sector-gear-reverse-lever.html"]],
      ["krytac-kriss-vector-spring-plate-guide-assembly",["https://www.airsoftzone.com/en/p/kriss-vector-spring-plate-guide-assembly-108447/","https://www.bb-shop.be/en/krytac-kriss-vector-spring-plate-and-guide-assembl.html"]],
      ["krytac-kriss-vector-safety-selector-lever-set",["https://www.airsoftzone.com/en/p/kriss-vector-safety-selector-lever-set-107592/","https://www.bb-shop.be/en/krytac-kriss-vector-safetyselector-lever-set.html"]],
      ["krytac-kriss-vector-magazine-release",["https://www.airsoftzone.com/en/p/kriss-vector-magazine-release-107594/","https://www.bb-shop.be/en/krytac-kriss-vector-magazine-release.html"]],
      ["krytac-kriss-vector-magazine-button",["https://www.airsoftzone.com/en/p/kriss-vector-magazine-button-107595/","https://www.bb-shop.be/en/krytac-kriss-vector-magazine-button.html"]],
      ["krytac-kriss-vector-ejection-port-assembly",["https://www.airsoftzone.com/en/p/kriss-vector-ejection-port-assembly-107591/","https://www.bb-shop.be/en/krytac-kriss-vector-ejection-port-assembly.html"]],
      ["krytac-kriss-vector-trigger-cover",["https://www.airsoftzone.com/en/p/kriss-vector-trigger-cover-107589/","https://www.bb-shop.be/en/krytac-kriss-vector-trigger-cover.html"]],
      ["krytac-kriss-vector-body-pin-set",["https://www.airsoftzone.com/en/p/kriss-vector-body-pin-set-107604/","https://www.bb-shop.be/en/krytac-kriss-vector-body-pin-set.html"]],
      ["krytac-kriss-vector-stock-sling-mount",["https://www.airsoftzone.com/en/p/kriss-vector-stock-sling-mount-107607/","https://www.bb-shop.be/en/krytac-kriss-vector-stock-sling-mount.html"]]
    ]
  },
  "novritsch-ssp28": {
    si: [
      [["Cargador Novritsch SSP28 de 30 bolas","Novritsch SSP28 30-round magazine"],["https://www.redwolfairsoft.com/novritsch-ssp28-green-gas-magazine-30rounds-black.html","https://www.anareus.cz/gb/g-series/18474-novritsch-ssp28-gbb-pistol-black-NOVRITSCH240.html"]],
      [["Cargadores serie G patrón Tokyo Marui / WE (como los de la AAP-01 y la SSP18)","Tokyo Marui / WE-pattern G-series magazines (like the AAP-01 and SSP18 ones)"],["https://www.anareus.cz/gb/g-series/18474-novritsch-ssp28-gbb-pistol-black-NOVRITSCH240.html","https://tridos.design/products/aap-01-shotgun-shell-hpa-adapter"]],
      [["Fundas para pistolas de la serie G","G-series holsters"],["https://www.ehobbyasia.com/products/novritsch-ssp28-gbb-airsoft-pistol-black","https://www.anareus.cz/gb/g-series/18474-novritsch-ssp28-gbb-pistol-black-NOVRITSCH240.html"]],
      [["Silenciadores y trazadoras con rosca de 14 mm a izquierdas (CCW)","Suppressors and tracer units with a 14 mm CCW thread"],["https://www.ehobbyasia.com/products/novritsch-ssp28-gbb-airsoft-pistol-black","https://www.anareus.cz/gb/g-series/18474-novritsch-ssp28-gbb-pistol-black-NOVRITSCH240.html"]]
    ],
    no: [
      [["Cargadores de las Glock de GHK: usan otro diseño.","GHK Glock magazines: they use a different design."],["https://tridos.design/products/aap-01-shotgun-shell-hpa-adapter"]]
    ]
  },
  "akriva-t56": {
    si: [
      [["Cargador de gas Akriva Type 56 de 30 bolas","Akriva Type 56 30-round gas magazine"],["https://www.redwolfairsoft.com/akriva-airsoft-type-56-gas-magazine-30-rounds.html","https://www.powair6.com/en/gbbr-assault/94694-akriva-type-56-2-gbbr-real-wood-style.html"]]
    ],
    no: [
      [["Cargadores y sistema de GHK: se parecen, pero la tienda avisa de que no son compatibles.","GHK magazines and system: similar, but the shop warns they are not compatible."],["https://www.powair6.com/en/gbbr-assault/94694-akriva-type-56-2-gbbr-real-wood-style.html","https://www.redwolfairsoft.com/akriva-airsoft-type-56-gas-magazine-30-rounds.html"]]
    ]
  },
  "g-g-sr25-s-e2-apc-m-lok": {
    si: [
      [["Cargadores G&G para GR25 / SR25 (tipo .308)","G&G GR25 / SR25 magazines (.308 style)"],["https://www.powair6.com/en/aeg-magazine/5424-gg-50-rounds-magazine-for-gr25-sr25-gg.html","https://www.redwolfairsoft.com/g-g-kac-sr25-airsoft-aeg-rifle-g2-gearbox-sr25-e2-apc-m-lok.html","https://ampedairsoft.com/g-g-knights-armament-sr-25-e2-apc-aeg-rifle-black"],"El corte al vaciarse solo funciona con los propios de esta réplica","The empty cut-off only works with this rifle's own magazines"],
      ["g-g-hop-up-chamber-for-gr25",["https://www.airsoftzone.com/en/p/hop-up-chamber-for-gr25-128808/","https://www.airsoftmaster.com/g-g-gr25-hop-up-chamber-metal-g-20-004/"],"Ref. G-20-004","Ref. G-20-004"]
    ],
    no: [
      [["SR25 de Cyma: el taller de Powair6 dice que los cargadores de G&G solo valen en las SR25 de G&G.","Cyma SR25: Powair6's workshop says G&G magazines only fit G&G SR25s."],["https://www.powair6.com/en/aeg-magazine/5424-gg-50-rounds-magazine-for-gr25-sr25-gg.html"]]
    ]
  },
  "ares-sr-25": {
    si: [
      [["Cargador ARES midcap de 130 bolas para AR308 / SR25 / M110","ARES 130-round midcap for AR308 / SR25 / M110"],["https://www.ops-store.com/en/mid-cap-130-ball-magazine-for-ar308/sr25/m110/rapax-ares-a17926.html","https://airsoftstation.com/ares-sr-25-ar308-130rd-polymer-mid-cap-magazine-black/","https://www.airsoftera.com/products/airsoft-ares-130rd-mid-cap-magazine-for-arcturus-for-ares-ar308-sr25-m110-series-aeg-rifle-dark-earth"]]
    ]
  },
  "novritsch-ssg24": {
    si: [
      ["kpp-arm-for-hop-up-concave-modify-ssg24",["https://www.airsoftzone.com/en/p/arm-for-hop-up-concave-modify-ssg24-121134/","https://www.bb-shop.be/en/kpp-arm-for-hop-up-concave-modifyssg24.html"]],
      ["kpp-arm-for-hop-up-flat-modify-ssg24",["https://www.airsoftzone.com/en/p/arm-for-hop-up-flat-modify-ssg24-121138/","https://www.bb-shop.be/en/kpp-arm-for-hop-up-flat-modifyssg24.html"]],
      [["Brazo de hop-up Modify Predator de aluminio (MOD24 / SSG24)","Modify Predator aluminium hop-up arm (MOD24 / SSG24)"],["https://www.redwolfairsoft.com/modify-predator-aluminum-hop-up-arm-for-modify-mod24-novritsch-ssg24.html","https://www.ehobbyasia.com/products/modify-predator-aluminum-hop-up-arm-for-modify-mod24-novritsch-ssg24"]]
    ]
  },
  "asg-cz-scorpion-evo-3-a1": {
    si: [
      [["Cargador ASG midcap de 75 bolas","ASG 75-round midcap"],["https://www.powair6.com/en/aeg-magazine/6257-asg-75rds-magazine-for-asg-scorpion-evo-3-a1-3-pack-smoky.html","https://ampedairsoft.com/action-sport-games-cz-scorpion-evo-magazine-3-pack-black/"]],
      [["Cargador ASG hicap de 375 bolas","ASG 375-round hi-cap"],["https://www.anareus.cz/gb/magazines-for-electric-airsoft-cz-scorpion-evo-3/4075-magazine-high-cap-scorpion-evo-3-a1-375-rds-ASG112.html","https://ampedairsoft.com/asg-cz-scorpion-evo-a1-hi-cap-aeg-magazine-375-rounds/"],"No vale para la versión ATEK con brocal de midcap","Does not fit the ATEK version with a midcap magwell"],
      ["jefftron-leviathan-evo3",["https://www.airsoftzone.com/en/p/leviathan-evo3-112459/","https://www.powair6.com/en/aeg-mosfet/12132-jefftron-leviathan-bluetooth-mosfet-for-asg-scorpion.html","https://www.redwolfairsoft.com/jefftron-leviathan-drop-in-programmable-mosfet-module-for-asg-cz-scorpion-evo3-aeg.html"]],
      ["airtech-studios-ssu-stock-stabilizer-unit-scorpion-evo-3-a1",["https://www.airsoftzone.com/en/p/ssu-stock-stabilizer-unit-scorpion-evo-3-a1-108609/","https://www.airtechstudios.com/products/scorpion-evo-3-a1-stock-butt-stabilizer-unit"]]
    ]
  },
  "tokyo-marui-hk416d-next-gen": {
    si: [
      ["gate-titan-v2-ngrs-expert-module-front-wired",["https://www.airsoftzone.com/en/p/titan-v2-ngrs-expert-module-front-wired-125076/","https://us.gatee.eu/products/titan-v2-ngrs","https://airsoftstation.com/gate-titan-v2-ngrs-expert-module-rear-wired/"]],
      ["gate-titan-v2-ngrs-expert-module-rear-wired",["https://www.airsoftzone.com/en/p/titan-v2-ngrs-expert-module-rear-wired-125075/","https://us.gatee.eu/products/titan-v2-ngrs","https://airsoftstation.com/gate-titan-v2-ngrs-expert-module-rear-wired/"]]
    ]
  },
  "tokyo-marui-mp5a5-next-gen": {
    si: [
      [["Cargador Tokyo Marui de 72 bolas para MP5 Next Gen","Tokyo Marui 72-round magazine for the Next Gen MP5"],["https://www.socomtactical.net/tokyo-marui-mp5-a5-ngrs-72-round-magazine/","https://www.ops-store.com/en/30/72-round-magazine-for-mp5a5-next-gen-ngrs-tokyo-marui-a17094.html"],"Solo para la versión Next Gen","Next Gen version only"]
    ]
  },
  "tokyo-marui-mp7a1": {
    si: [
      [["Gatillo Nine Ball Custom","Nine Ball Custom Trigger"],["https://www.ehobbyasia.com/products/nine-ball-tokyo-marui-gbb-mp7a1-custom-trigger","https://laylax.com/products/4580887534912"]],
      [["Válvula Nine Ball High Bullet","Nine Ball High Bullet Valve"],["https://www.ehobbyasia.com/products/nine-ball-high-bullet-valve-for-tokyo-marui-mp7a1-gbb-smg","https://www.redwolfairsoft.com/accessories-gbb-valves-kits-nine-ball-high-bullet-valve-for-tokyo-marui-mp7a1.html"]],
      [["Adaptador de silenciador Nine Ball S.A.S. Neo (de 12 a 14 mm CCW)","Nine Ball S.A.S. Neo suppressor adapter (12 mm to 14 mm CCW)"],["https://www.ehobbyasia.com/products/nine-ball-silencer-adapter-s-a-s-neo-for-tokyo-marui-mp7a1-aeg-gbb-series-12mm-ccw-to-14mm-ccw","https://www.bb-shop.be/en/nine-ball-marui-tmmp7a1-airsoft-silencer-adapter-s.html"]]
    ]
  },
  "tokyo-marui-akm-gbbr": {
    si: [
      [["Cargador de gas Tokyo Marui AKM / AKX de 35 bolas","Tokyo Marui AKM / AKX 35-round gas magazine"],["https://impulse101.jp/en/590-tokyo-marui-akm-gbbr-series","https://www.bb-shop.be/en/tokyo-marui-akm-gbb-magazine-35-rnds.html"]],
      [["Cargador Tokyo Marui de baquelita (Realskin)","Tokyo Marui bakelite (Realskin) magazine"],["https://impulse101.jp/en/590-tokyo-marui-akm-gbbr-series","https://www.bb-shop.be/en/tokyo-marui-akmakx-gbb-realskin-bakelite-magazine.html"]],
      [["Pistón Angry Gun Hard Kick","Angry Gun Hard Kick gas piston"],["https://impulse101.jp/en/590-tokyo-marui-akm-gbbr-series","https://www.bb-shop.be/en/angry-gun-tokyo-marui-akm-hard-kick-gas-piston.html"]]
    ]
  },
  "vfc-hk416a5": {
    si: [
      [["Cargadores eléctricos de M4 de VFC","VFC electric M4 magazines"],["https://www.redwolfairsoft.com/electric-guns-aeg-aep-umarex-umarex-hk416-a5-aeg-asia-edition-black-by-vfc.html","https://prozishop.com/products/umarex-hk416-a5-aeg-asia-edition-black-by-vfc"],"RedWolf dice que también entran los de M4 / AR-15 estándar","RedWolf says standard M4 / AR-15 AEG magazines fit too"]
    ]
  }
};
