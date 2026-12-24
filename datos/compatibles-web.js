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

// Piezas sueltas contrastadas entre AirsoftZone y otra tienda (la segunda también nombra esa réplica). Webs abreviadas: a: AirsoftZone · r: RedWolf · p: Powair6 · b: Patrol Base
// Webs abreviadas: r: RedWolf · p: Powair6 · b: Patrol Base · a: AirsoftZone · e: Evike → [antes, después]
window.COMPAT_WEBS = { r: ["https://www.redwolfairsoft.com/", ".html"], p: ["https://www.powair6.com/fr/", ".html"], b: ["https://www.patrolbase.co.uk/", ""], a: ["https://www.airsoftzone.com/en/p/", "/"], e: ["https://www.evike.com/products/", "/"] };
window.COMPATIBLES_PIEZAS = {
  "tokyo-marui-vsr-10-pro-sniper": {
    "action-army-hop-up-rubber-vsr-10-and-hi-capa": ["a:hop-up-rubber-vsr-10-and-hi-capa-101973", "r:accessories-gbb-hop-ups-related-parts-action-army-hop-up-bucking-for-tokyo-marui-vsr-10-hi-capa-gbb"],
    "action-army-vsr-10-spring-guide": ["a:vsr-10-spring-guide-101972", "r:action-army-spring-guide-for-tokyo-marui-vsr-10"],
    "action-army-vsr-10-piston": ["a:vsr-10-piston-101971", "r:action-army-vsr-10-piston-for-tokyo-marui-vsr-10-for-90-degree-trigger-used"],
    "tokyo-marui-vsr-10-sling-swivel-set-2pcs": ["a:vsr-10-sling-swivel-set-2pcs-104045", "p:sangle/48465-tokyo-marui-vsr-10-sniper-sling-swivel"],
    "tokyo-marui-vsr-10-barrel-and-chamber-set-430mm": ["a:vsr-10-barrel-and-chamber-set-430mm-104046", "p:bloc-hop-up-snipers/12334-tokyo-marui-canon-interne-430mm-avec-bloc-hop-up-pour-vsr-10"],
    "action-army-vsr10-hop-up-chamber": ["a:vsr10-hop-up-chamber-104615", "r:action-army-hop-up-chamber-for-tokyo-marui-vsr10", "p:bloc-hop-up-snipers/7333-action-army-chambre-hop-up-vsr10"],
    "action-army-vsr-10-g-spec-inner-barrel-spacer-set": ["a:vsr-10-g-spec-inner-barrel-spacer-set-106118", "r:action-army-inner-barrel-spacer-set-for-tokyo-marui-vsr-10-g-spec"],
    "action-army-magazin-vsr-10-50rds": ["a:magazin-vsr-10-50rds-106766", "p:chargeur-sniper/7615-action-army-chargeur-vsr-10-50rds"],
    "action-army-vsr-10-steel-bolt-handle-type-a": ["a:vsr-10-steel-bolt-handle-type-a-106992", "r:accessories-rifle-parts-action-army-steel-bolt-handle-type-a-for-tokyo-marui-vsr-10"],
    "kpp-arm-for-hop-up-flat-vsr-10": ["a:arm-for-hop-up-flat-vsr-10-121139", "p:bloc-hop-up-snipers/45758-kpp-arm-pour-hop-up-flat-vsr-10"],
    "kpp-gasket-short-piston-90-for-vsr-10": ["a:gasket-short-piston-900-for-vsr-10-121158", "p:piston-sniper/39345-kpp-gasket-short-piston-90-degres-pour-vsr-10"],
    "action-army-vsr-10-kjw-m700-long-scope-mount": ["a:vsr-10-kjw-m700-long-scope-mount-107157", "r:action-army-long-scope-rail-for-tokyo-marui-vsr-10-kj-works-m700"],
    "action-army-vsr-10-steel-bolt-cap": ["a:vsr-10-steel-bolt-cap-107158", "r:action-army-bolt-cap-for-tokyo-marui-vsr-10-silver"],
    "action-army-6-03-barrel-500mm-for-marui-vsr-10": ["a:6.03-barrel-500mm-for-marui-vsr-10-108296", "p:canon-interne-sniper/8460-action-army-aac-canon-de-precision-603-pour-vsr-10-500mm"],
    "action-army-6-03-barrel-550mm-for-marui-vsr-10": ["a:6.03-barrel-550mm-for-marui-vsr-10-108298", "p:canon-interne-sniper/8461-action-army-aac-canon-de-precision-603-pour-vsr-10-550mm"],
    "maple-leaf-mlc-s1-tactical-stock-for-vsr-10": ["a:mlc-s1-tactical-stock-for-vsr-10-109396", "r:maple-leaf-mlc-s1-rifle-stock-for-vsr-10-series-tan"],
    "action-army-vsr-10-m150-spring": ["a:vsr-10-m150-spring-108359", "r:action-army-vsr-10-m150-spring"],
    "maple-leaf-vsr-10-magazine-30rds": ["a:vsr-10-magazine-30rds-107386", "r:maple-leaf-vsr-10-30-rounds-magazine-transparent", "b:maple-leaf-30rnd-transparent-magazine-for-vsr-10-sniper-rifle"],
    "tokyo-marui-magazine-vsr-10-sniper-rifle-30rds": ["a:magazine-vsr-10-sniper-rifle-30rds-101020", "b:tokyo-marui-v-01-vsr-10-sniper-30rnd-magazine"],
    "maple-leaf-whisper-vsr-10-bull-barrel-spacer": ["a:whisper-vsr-10-bull-barrel-spacer-107429", "r:maple-leaf-tokyo-marui-vsr-10-g-spec-whisper-bull-barrel-spacer"],
    "maple-leaf-vsr-10-cnc-trigger-box": ["a:vsr-10-cnc-trigger-box-107430", "r:accessories-rifle-parts-maple-leaf-cnc-trigger-box-for-vsr-10-vsr11-fn-spr-a4m"],
    "maple-leaf-vsr-10-enlarged-magazine-catch-set": ["a:vsr-10-enlarged-magazine-catch-set-107436", "r:maple-leaf-enlarged-magazine-catch-set-for-vsr-10-snipe-rifle"],
    "maple-leaf-vsr-10-rail-bubble-lever-green": ["a:vsr-10-rail-bubble-lever-green-107453", "r:maple-leaf-cnc-scope-rail-with-green-bubble-level-for-tokyo-marui-vsr-10-dt-m40"],
    "action-army-twisted-cylinder-kit-for-vsr-10-t10": ["a:twisted-cylinder-kit-for-vsr-10-t10-108603", "p:guide-ressort-sniper/9604-action-army-kit-cylindre-twiste-pour-aac-t10-vsr-10"],
    "maple-leaf-super-hop-up-rubber-75-for-vsr-10-gbb": ["a:super-hop-up-rubber-750-for-vsr-10-gbb-108718", "p:joint-hop-up-gbb/14824-maple-leaf-super-hop-up-rubber-pour-vsr-gbb-75-degres"],
    "maple-leaf-wonder-hop-up-rubber-75-for-vsr-10-gbb": ["a:wonder-hop-up-rubber-750-for-vsr-10-gbb-108723", "p:joint-hop-up-gbb/14829-maple-leaf-wonder-hop-up-rubber-pour-vsr-gbb-75-degres"],
    "maple-leaf-delta-hop-up-rubber-75-for-vsr-10-gbb": ["a:delta-hop-up-rubber-750-for-vsr-10-gbb-108733", "p:joint-hop-up-gbb/5843-maple-leaf-joint-hop-up-delta-system-pour-gbb-vsr-75"],
    "maple-leaf-delta-hop-up-rubber-80-for-vsr-10-gbb": ["a:delta-hop-up-rubber-800-for-vsr-10-gbb-108734", "r:accessories-gbb-hop-ups-related-parts-maple-leaf-delta-system-hop-up-rubber-80-degree-for-tokyo-marui-we-kj-gbb-vsr"],
    "maple-leaf-vsr-10-hop-up-chamber": ["a:vsr-10-hop-up-chamber-108746", "r:maple-leaf-mlc-hop-up-chamber-kits-for-tm-vsr-10-series-2-0-new-ver"],
    "maple-leaf-mr-hop-up-rubber-50-for-vsr-gbb": ["a:mr.-hop-up-rubber-500-for-vsr-gbb-109874", "r:maple-leaf-mr-hop-up-bucking-50-degree-for-tokyo-marui-we-kj-gbb-pistol-tokyo-marui-vsr-10", "p:joint-hop-up-gbb/69022-maple-leaf-mr-2023-joint-hop-up-pour-vsr-gbb-50-degres"],
    "maple-leaf-mr-hop-up-rubber-60-for-vsr-gbb": ["a:mr.-hop-up-rubber-600-for-vsr-gbb-109875", "p:joint-hop-up-gbb/69026-maple-leaf-joint-hop-up-mr-2023-silicone-pour-vsr-gbb-60-degres"],
    "maple-leaf-mr-hop-up-rubber-50-silicone-for-vsr-gbb": ["a:mr.-hop-up-rubber-500-silicone-for-vsr-gbb-111604", "p:joint-hop-up-gbb/14870-maple-leaf-joint-hop-up-mr-silicone-pour-marui-we-vsr-10-50-degree"],
    "maple-leaf-mr-hop-up-rubber-60-silicone-for-vsr-gbb": ["a:mr.-hop-up-rubber-600-silicone-for-vsr-gbb-111605", "p:joint-hop-up-gbb/69026-maple-leaf-joint-hop-up-mr-2023-silicone-pour-vsr-gbb-60-degres"],
    "maple-leaf-vsr-hop-chamber-2-0-tdc-design": ["a:vsr-hop-chamber-2.0-tdc-design-113022", "r:maple-leaf-vsr-hop-up-chamber-2-0-with-tdc-design-chamber-slider-only"],
    "tti-airsoft-vss-zero-trigger-for-vsr10": ["a:vss-zero-trigger-for-vsr10-114264", "r:tti-airsoft-vsr10-vss10-zero-airsoft-trigger", "p:bloc-detente-sniper/32441-tti-airsoft-vss-zero-trigger-pour-vsr10"],
    "madbull-vsr-10-sniper-accellerated-hop-up-bucking": ["a:vsr-10-sniper-accellerated-hop-up-bucking-103489", "r:accessories-rifle-parts-madbull-sniper-accelerator-hop-up-bucking-2pcs-for-echo1-m28-tokyo-marui-vsr-10", "p:joint-hop-up-gbb/5029-madbull-sniper-accelerator-hop-up-bucking-pour-vsr-10-lot-de-2"],
    "maple-leaf-tactical-folding-stock-for-vsr-10": ["a:tactical-folding-stock-for-vsr-10-126932", "r:maple-leaf-mlc-s2-tactical-folding-stock-for-vsr-10-mlc-338-with-hinge-od"],
    "maple-leaf-updated-mr-hop-up-80-silicone-hop-up-rubber-for-vsr-and-gbb": ["a:updated-mr.-hop-up-800-silicone-hop-up-rubber-for-vsr-and-gbb-126210", "p:joint-hop-up-gbb/69029-maple-leaf-joint-hop-up-mr-2023-silicone-pour-vsr-gbb-80-degres"],
    "maple-leaf-vsr-magnum-vortex-high-volume-cylinder": ["a:vsr-magnum-vortex-high-volume-cylinder-126216", "r:maple-leaf-vsr-magnum-vortex-high-volume-cylinder"],
    "maple-leaf-vsr-upgrade-piston-for-magnum-high-volume-cylinder": ["a:vsr-upgrade-piston-for-magnum-high-volume-cylinder-126218", "r:maple-leaf-vsr-upgrade-piston-for-magnum-high-volume-cylinder-aluminum-7075"],
    "maple-leaf-vsr-10-hop-up-adjustment-lever": ["a:vsr-10-hop-up-adjustment-lever-128882", "r:maple-leaf-vsr-10-zinc-alloy-hop-up-adjustment-lever"],
    "pss-vsr-10-re-zero-trigger-with-high-pressure-zero-piston": ["a:pss-vsr-10-re-zero-trigger-with-high-pressure-zero-piston-121394", "r:laylax-pss-zero-trigger-w-high-pressure-zero-piston-for-tokyo-marui-vsr-10-sniper-rifle"]
  },
  "action-army-aap-01-assassin": {
    "action-army-aap01-thumb-stopper": ["a:aap01-thumb-stopper-110421", "r:action-army-thumb-stopper-for-aap01-silver"],
    "action-army-aap01-cnc-charging-ring": ["a:aap01-cnc-charging-ring-110423", "r:action-army-cnc-charging-ring-for-aap01-red"],
    "action-army-aap01-cnc-magwell": ["a:aap01-cnc-magwell-110425", "r:action-army-cnc-magwell-for-aap01-red"],
    "tti-airsoft-aap01-type-a-compensator-14mm-ccw": ["a:aap01-type-a-compensator-14mm-ccw-121806", "p:externe-gbb/45772-tti-aap01-compensateur-type-a-14mm-ccw-silver"],
    "tti-airsoft-extended-charging-handle-with-selector-switch-for-aap01": ["a:extended-charging-handle-with-selector-switch-for-aap01-113311", "b:tti-airsoft-extended-charging-handle-w-selector-switch-for-aap01"],
    "tti-airsoft-charging-ring-with-selector-switch-for-aap01": ["a:charging-ring-with-selector-switch-for-aap01-113312", "p:externe-gbb/24849-tti-charging-handle-ring-avec-selecteur-switch-pour-aap01-rouge"],
    "tti-airsoft-cnc-drum-magwell-for-aap01": ["a:cnc-drum-magwell-for-aap01-113316", "r:tti-airsoft-aap01-aw-drum-cnc-magwell-red", "p:magwell-gbb/49807-tti-cnc-magwell-drum-pour-aap01-silver"],
    "tti-airsoft-ar-stock-adapter-for-aap01": ["a:ar-stock-adapter-for-aap01-113317", "p:kit-de-conversion-gbb/24911-tti-ar-stock-adapter-pour-aap01-noir"],
    "tti-airsoft-pcc-kit-for-aap01": ["a:pcc-kit-for-aap01-113318", "p:kit-de-conversion-gbb/24910-tti-aap01-pcc-upper-kit-fde"],
    "tti-airsoft-aap01-aap01c-one-piece-full-cnc-tdc-hop-up-unit": ["a:aap01-aap01c-one-piece-full-cnc-tdc-hop-up-unit-127265", "r:tti-airsoft-action-army-aap01-aap01c-gbb-series-infinity-one-piece-full-cnc-tdc-hop-up-chamber-red"],
    "tti-airsoft-aap01-tm-g18c-stainless-steel-hammer-set": ["a:aap01-tm-g18c-stainless-steel-hammer-set-125598", "p:marteau-gbb/54965-tti-stainless-steel-hammer-set-pour-aap-01-tm-g18c"]
  },
  "we-hi-capa-5-1": {
    "we-magazine-hi-capa-5-1-gbb-31rds": ["a:magazine-hi-capa-5.1-gbb-31rds-101056", "r:we-31rds-magazine-for-hi-capa-5-1-series-gbb-pistol-we-galaxy-5-1-black"],
    "maple-leaf-esd-cylinder-valve-for-marui-we-hi-capa-m1911-g-series": ["a:esd-cylinder-valve-for-marui-we-hi-capa-m1911-g-series-109893", "r:maple-leaf-esd-cylinder-valve-for-tokyo-marui-kj-we-hi-capa-1911-g-series", "p:trigger-box-gbb/69047-maple-leaf-valve-esd-pour-hi-capa-m1911-glock-tokyo-marui-we"]
  },
  "tokyo-marui-hi-capa-5-1": {
    "action-army-hop-up-rubber-vsr-10-and-hi-capa": ["a:hop-up-rubber-vsr-10-and-hi-capa-101973", "r:accessories-gbb-hop-ups-related-parts-action-army-hop-up-bucking-for-tokyo-marui-vsr-10-hi-capa-gbb"],
    "maple-leaf-adjustment-lever-gbb-glock-m1911-hi-capa": ["a:adjustment-lever-gbb-glock-m1911-hi-capa-107448", "r:maple-leaf-adjustment-lever-for-glock-m1911-hi-capa-gbb-pistol"],
    "maple-leaf-esd-cylinder-valve-for-marui-we-hi-capa-m1911-g-series": ["a:esd-cylinder-valve-for-marui-we-hi-capa-m1911-g-series-109893", "r:maple-leaf-esd-cylinder-valve-for-tokyo-marui-kj-we-hi-capa-1911-g-series", "p:trigger-box-gbb/69047-maple-leaf-valve-esd-pour-hi-capa-m1911-glock-tokyo-marui-we"]
  },
  "tokyo-marui-m1911a1-colt-government": {
    "maple-leaf-adjustment-lever-gbb-glock-m1911-hi-capa": ["a:adjustment-lever-gbb-glock-m1911-hi-capa-107448", "r:maple-leaf-adjustment-lever-for-glock-m1911-hi-capa-gbb-pistol"],
    "maple-leaf-esd-cylinder-valve-for-marui-we-hi-capa-m1911-g-series": ["a:esd-cylinder-valve-for-marui-we-hi-capa-m1911-g-series-109893", "p:trigger-box-gbb/69047-maple-leaf-valve-esd-pour-hi-capa-m1911-glock-tokyo-marui-we"],
    "aw-custom-magazin-1911-single-stack-gbb-15rds": ["a:magazin-1911-single-stack-gbb-15rds-122964", "r:aw-custom-1911-single-stack-gas-magazine-15rds-for-aw-we-tokyo-marui-cybergun-1911-series-black"],
    "pts-syndicate-enhanced-pistol-shockplate-1911": ["a:enhanced-pistol-shockplate-1911-125358", "r:magazines-mag-clamps-mag-wells-accessories-pts-enhanced-pistol-shockplate-1911-3pcs-pack-black"]
  },
  "we-m1911": {
    "aw-custom-magazin-1911-single-stack-gbb-15rds": ["a:magazin-1911-single-stack-gbb-15rds-122964", "r:aw-custom-1911-single-stack-gas-magazine-15rds-for-aw-we-tokyo-marui-cybergun-1911-series-black"],
    "maple-leaf-esd-cylinder-valve-for-marui-we-hi-capa-m1911-g-series": ["a:esd-cylinder-valve-for-marui-we-hi-capa-m1911-g-series-109893", "p:trigger-box-gbb/69047-maple-leaf-valve-esd-pour-hi-capa-m1911-glock-tokyo-marui-we"]
  },
  "we-galaxy-1911-series": {
    "tti-airsoft-we-galaxy-1911-cnc-hop-up-unit": ["a:we-galaxy-1911-cnc-hop-up-unit-114271", "r:tti-airsoft-cnc-hop-up-chamber-for-we-galaxy-1911-hi-capa-premium-gbb-airsoft-black", "p:bloc-hop-up-gbb/49802-tti-chambre-hop-up-cnc-pour-we-galaxy-hi-capa-1911"]
  },
  "we-galaxy-g-series": {
    "tti-airsoft-we-galaxy-g-series-cnc-hop-up-unit": ["a:we-galaxy-g-series-cnc-hop-up-unit-114270", "r:tti-airsoft-cnc-hop-up-chamber-for-we-galaxy-g-series-gbb-airsoft", "p:bloc-hop-up-gbb/18132-tti-airsoft-chambre-hop-up-cnc-pour-we-galaxy-g-series"]
  },
  "tokyo-marui-glock-17-gen-4": {
    "maple-leaf-adjustment-lever-gbb-glock-m1911-hi-capa": ["a:adjustment-lever-gbb-glock-m1911-hi-capa-107448", "r:maple-leaf-adjustment-lever-for-glock-m1911-hi-capa-gbb-pistol"],
    "maple-leaf-esd-cylinder-valve-for-marui-we-hi-capa-m1911-g-series": ["a:esd-cylinder-valve-for-marui-we-hi-capa-m1911-g-series-109893", "r:maple-leaf-esd-cylinder-valve-for-tokyo-marui-kj-we-hi-capa-1911-g-series", "p:trigger-box-gbb/69047-maple-leaf-valve-esd-pour-hi-capa-m1911-glock-tokyo-marui-we"],
    "tti-airsoft-g-series-cnc-lightweight-magazine-50rds": ["a:g-series-cnc-lightweight-magazine-50rds-125597", "r:tti-airsoft-light-weight-gas-magazine-for-vfc-tokyo-marui-we-g-series-aap01-50rds-aluminum-sv"]
  },
  "umarex-vfc-glock-17-gen-5": {
    "maple-leaf-t-key-for-vfc-glock-series-gbb-pistols": ["a:t-key-for-vfc-glock-series-gbb-pistols-109891", "r:maple-leaf-t-key-for-vfc-glock-gbb-pistol-for-hop-up-system", "p:interne-gbb/12851-maple-leaf-t-key-pour-glock-dorigine-vfc"],
    "maple-leaf-g17-hop-up-chamber-for-vfc-g17-gen-5-g19-gen-4-g19x-g45": ["a:g17-hop-up-chamber-for-vfc-g17-gen.5-g19-gen.4-g19x-g45-113020", "r:maple-leaf-chamber-set-for-umarex-vfc-g17-gen5-g19-gen-4-g19x-g45-gbb-airsoft"],
    "tti-airsoft-g-series-cnc-lightweight-magazine-50rds": ["a:g-series-cnc-lightweight-magazine-50rds-125597", "r:tti-airsoft-light-weight-gas-magazine-for-vfc-tokyo-marui-we-g-series-aap01-50rds-aluminum-sv"]
  },
  "umarex-vfc-hk45-compact-tactical": {
    "maple-leaf-adjustment-lever-vfc-hk45ct": ["a:adjustment-lever-vfc-hk45ct-108741", "r:maple-leaf-adjustment-lever-w-i-key-for-sig-sauer-p320-vfc-hk45ct-usp-gbb-hop-up-chamber"]
  },
  "sig-air-vfc-p320-m17": {
    "tti-airsoft-sig-m17-m18-one-piece-full-cnc-tdc-hop-up-unit": ["a:sig-m17-m18-one-piece-full-cnc-tdc-hop-up-unit-127266", "r:tti-airsoft-sig-air-vfc-m17-m18-gbb-series-infinity-one-piece-full-cnc-tdc-hop-up-chamber-blue", "p:bloc-hop-up-gbb/67568-tti-chambre-hop-up-cnc-infinity-tdc-pour-m17-m18-sig-bleu"]
  },
  "well-mb4401-l96": {
    "mancraft-sdik-l96-well-stardard": ["a:sdik-l96-well-stardard-112830", "p:systemes-hpa/10808-mancraft-sdik-conversion-kit-pour-well-l96"]
  },
  "ares-striker-as01": {
    "amoeba-s1-striker-power-spring-bolt-upgraded-version": ["a:s1-striker-power-spring-bolt-upgraded-version-106249", "r:accessories-conversion-kits-other-ares-compact-power-spring-bolt-for-ares-amoeba-striker-s1-sniper-rifle-upgraded-version"],
    "amoeba-s1-striker-sound-silencer": ["a:s1-striker-sound-silencer-106250", "r:accessories-silencers-ares-amoeba-striker-s1-silencer"],
    "amoeba-striker-cpsb-stainless-piston": ["a:striker-cpsb-stainless-piston-106792", "r:accessories-rifle-parts-ares-c-p-s-b-stainless-piston-for-ares-amoeba-striker-s1-sniper-rifle"],
    "amoeba-striker-cpsb-stainless-spring-guide": ["a:striker-cpsb-stainless-spring-guide-106793", "r:accessories-springs-spring-guides-rifle-ares-c-p-s-b-stainless-steel-spring-guide-for-ares-amoeba-striker-s1-sniper-rifle"],
    "action-army-cylinder-kit-for-amoeba-striker": ["a:cylinder-kit-for-amoeba-striker-108088", "r:action-army-cylinder-set-for-ares-amoeba-striker-as01-as02"],
    "amoeba-striker-series-multi-adjust-tactical-stock": ["a:striker-series-multi-adjust-tactical-stock-109679", "r:ares-striker-multi-adjust-tactical-stock-for-amoeba-striker-series-black"]
  },
  "amoeba-striker-as-01-bolt-action-sniper-rifle": {
    "amoeba-s1-striker-power-spring-bolt-upgraded-version": ["a:s1-striker-power-spring-bolt-upgraded-version-106249", "r:accessories-conversion-kits-other-ares-compact-power-spring-bolt-for-ares-amoeba-striker-s1-sniper-rifle-upgraded-version"],
    "amoeba-s1-striker-sound-silencer": ["a:s1-striker-sound-silencer-106250", "r:accessories-silencers-ares-amoeba-striker-s1-silencer"],
    "amoeba-striker-cpsb-stainless-piston": ["a:striker-cpsb-stainless-piston-106792", "r:accessories-rifle-parts-ares-c-p-s-b-stainless-piston-for-ares-amoeba-striker-s1-sniper-rifle"],
    "amoeba-striker-cpsb-stainless-spring-guide": ["a:striker-cpsb-stainless-spring-guide-106793", "r:accessories-springs-spring-guides-rifle-ares-c-p-s-b-stainless-steel-spring-guide-for-ares-amoeba-striker-s1-sniper-rifle"],
    "action-army-cylinder-kit-for-amoeba-striker": ["a:cylinder-kit-for-amoeba-striker-108088", "r:action-army-cylinder-set-for-ares-amoeba-striker-as01-as02"],
    "amoeba-striker-series-multi-adjust-tactical-stock": ["a:striker-series-multi-adjust-tactical-stock-109679", "r:ares-striker-multi-adjust-tactical-stock-for-amoeba-striker-series-black"]
  },
  "amoeba-striker-as-02-bolt-action-sniper-rifle": {
    "action-army-cylinder-kit-for-amoeba-striker": ["a:cylinder-kit-for-amoeba-striker-108088", "r:action-army-cylinder-set-for-ares-amoeba-striker-as01-as02"],
    "action-army-amoeba-striker-hop-up-adjusting-wheel": ["a:amoeba-striker-hop-up-adjusting-wheel-107323", "r:action-army-hop-up-adjusting-wheel-for-ares-amoeba-striker-as02"]
  },
  "silverback-srs-a2-m2": {
    "maxx-model-ultra-precision-hopup-chamber-sre-l-h-for-srs-hti": ["a:ultra-precision-hopup-chamber-sre-l-h-for-srs-hti-111787", "r:maxx-model-sre-ultra-precision-hopup-chamber-for-silverback-srs-hti-airsoft-sniper-rifles-right-handed"],
    "mancraft-sdik-srs-silverback-pull-version": ["a:sdik-srs-silverback-pull-version-112826", "p:systemes-hpa/10823-mancraft-sdik-conversion-kit-pour-silverback-srs-version-pull"],
    "silverback-srs-hti-hop-up-unit": ["a:srs-hti-hop-up-unit-112990", "r:silverback-srs-a1-a2-hti-fast-hop-up-unit-left-handed"],
    "silverback-srs-a1-a2-replacement-o-ring-set": ["a:srs-a1-a2-replacement-o-ring-set-113003", "r:silverback-srs-a1-a2-replacement-o-ring-set"],
    "silverback-srs-hti-dual-stage-trigger-speed": ["a:srs-hti-dual-stage-trigger-speed-113006", "r:accessories-rifle-parts-silverback-srs-dual-stage-trigger-speed", "p:detente-sniper/50323-silverback-srs-hti-dual-stage-trigger-classic"],
    "maple-leaf-hot-shot-hop-up-rubber-60-for-srs": ["a:hot-shot-hop-up-rubber-600-for-srs-124810", "p:joint-hop-up-gbb/11948-maple-leaf-joint-hop-up-hot-shot-pour-srs-60"],
    "maple-leaf-hot-shot-hop-up-rubber-70-for-srs": ["a:hot-shot-hop-up-rubber-700-for-srs-124811", "p:joint-hop-up-gbb/11949-maple-leaf-joint-hop-up-hot-shot-pour-srs-70"],
    "maple-leaf-hot-shot-hop-up-rubber-75-for-srs": ["a:hot-shot-hop-up-rubber-750-for-srs-124812", "p:joint-hop-up-gbb/11950-maple-leaf-joint-hop-up-hot-shot-pour-srs-75"]
  },
  "asg-cz-scorpion-evo-3-a1": {
    "airtech-studios-ssu-stock-stabilizer-unit-scorpion-evo-3-a1": ["a:ssu-stock-stabilizer-unit-scorpion-evo-3-a1-108609", "b:airtech-studios-stock-butt-stabilizer-unit-for-asg-scorpion-evo-3-a1"],
    "strike-industries-dovetail-mount-angled-qd-for-cz-evo": ["a:dovetail-mount-angled-qd-for-cz-evo-121821", "r:strike-industries-cz-scorpion-evo-3-dovetail-mount-angled-quick-detach-black"],
    "strike-industries-dovetail-mount-flated-qd-for-cz-evo": ["a:dovetail-mount-flated-qd-for-cz-evo-121822", "r:strike-industries-cz-scorpion-evo-3-dovetail-mount-flated-quick-detach-black"],
    "maxx-model-cnc-aluminum-advanced-speed-trigger-for-evo-3-style-e": ["a:cnc-aluminum-advanced-speed-trigger-for-evo-3-style-e-123837", "p:detente-aeg/39824-maxx-model-detente-cnc-advanced-speed-style-e-titane-pour-scorpion-evo-3"],
    "maxx-model-cnc-aluminum-advanced-speed-trigger-for-evo-3-style-d": ["a:cnc-aluminum-advanced-speed-trigger-for-evo-3-style-d-123836", "p:detente-aeg/39819-maxx-model-detente-cnc-advanced-speed-style-d-titane-pour-scorpion-evo-3"],
    "maxx-model-cnc-aluminum-advanced-speed-trigger-for-evo-3-style-b": ["a:cnc-aluminum-advanced-speed-trigger-for-evo-3-style-b-123835", "p:detente-aeg/39813-maxx-model-detente-cnc-advanced-speed-style-b-rouge-pour-scorpion-evo-3"]
  },
  "cyma-cm-048-akm": {
    "5ku-ab-8-folding-stock-for-lct-cyma-ak": ["a:ab-8-folding-stock-for-lct-cyma-ak-119112", "r:5ku-ab-8-with-folding-buttplate-stock-for-ghk-lct-cyma-ak-series"],
    "5ku-ab-8r-folding-stock-for-lct-cyma-ak": ["a:ab-8r-folding-stock-for-lct-cyma-ak-119114", "r:5ku-ab-8r-with-folding-buttplate-stock-for-ghk-lct-cyma-ak-series"],
    "5ku-pt-1-ak-folding-stock-for-lct-cyma-ak": ["a:pt-1-ak-folding-stock-for-lct-cyma-ak-119269", "r:5ku-ak-pt-1-stock-telescopic-side-folding-gen-2-for-lct-ghk-cyma-airsoft-ak-aeg-gbbr-series-tan", "b:5ku-pt-1-3-stock-adapter-for-lct-ghk-cyma-side-folding-ak-receiver"],
    "5ku-ss-8-stock-lct-cyma-ak": ["a:ss-8-stock-lct-cyma-ak-119301", "r:5ku-ak-ss-8-folding-buttplate-stock-for-ghk-lct-cyma-ak-series", "p:crosse/78601-5ku-crosse-ss-8-pliable-type-skeleton-pour-ak-ghk-lct-cyma"],
    "5ku-ss-8r-stock-for-lct-cyma-ak": ["a:ss-8r-stock-for-lct-cyma-ak-119303", "r:5ku-ss-8r-folding-stock-for-ghk-lct-cyma-ak-series", "p:crosse/78603-5ku-crosse-ss-8r-pliable-type-skeleton-pour-ak-ghk-lct-cyma"],
    "5ku-st-6-folding-stock-for-lct-cyma-ak": ["a:st-6-folding-stock-for-lct-cyma-ak-119304", "r:5ku-ak-st-6-lightweight-folding-bar-rear-bar-for-ghk-lct-cyma-dboys-ak-sig-mcx-mpx-series"],
    "5ku-ak-rear-sight-ris-mount": ["a:ak-rear-sight-ris-mount-119125", "r:5ku-ak-rear-sight-rail-mount-for-ak-aeg-gbb-series"],
    "5ku-b-10m-ak-handguard": ["a:b-10m-ak-handguard-119135", "r:5ku-aluminum-b-10m-lower-rail-handguard-for-ak-series"],
    "5ku-b-10u-ak-handguard": ["a:b-10u-ak-handguard-119136", "r:5ku-ak-lower-handguard-zenitco-b-10u-for-cyma-ak-series-except-aks74u-black"],
    "5ku-rp-1-extended-charging-handle-for-ak": ["a:rp-1-extended-charging-handle-for-ak-119290", "r:5ku-rp-1-charging-handle-for-ak-aeg-gbbr-airsoft-series-tan"],
    "5ku-b-31-long-upper-ak-handguard": ["a:b-31-long-upper-ak-handguard-119151", "r:5ku-aluminum-b-31-upper-handguard-for-ak-series"],
    "5ku-vs-24-ak-keymod-handguard-for-cyma": ["a:vs-24-ak-keymod-handguard-for-cyma-119306", "r:5ku-vs-24-aluminum-ak-long-tubular-handguard-for-cyma-ak-aeg-airsoft-series-tan"],
    "5ku-short-handguard-for-cyma-akm-ak74s-ak105": ["a:short-handguard-for-cyma-akm-ak74s-ak105-128037", "r:5ku-cyma-akm-ak74s-ak105-airsoft-ak-aeg-short-handguard"],
    "ares-super-high-torque-slim-motor-ak": ["a:super-high-torque-slim-motor-ak-107697", "r:accessories-aeg-motors-ares-super-high-torque-slim-ak-aeg-motor", "p:moteur-aeg/98063-ares-moteur-pour-ak-super-high-torque-slim-axe-court"],
    "ares-high-torque-slim-motor-ak": ["a:high-torque-slim-motor-ak-107700", "p:moteur-aeg/98064-ares-moteur-pour-ak-high-torque-slim-axe-court"],
    "point-hop-up-chamber-for-ak-series-cnc": ["a:hop-up-chamber-for-ak-series-cnc-108939", "p:bloc-hop-up-aeg/9260-point-bloc-hop-up-cnc-pour-ak-aeg"]
  },
  "lct-ak-74m": {
    "5ku-ab-8-folding-stock-for-lct-cyma-ak": ["a:ab-8-folding-stock-for-lct-cyma-ak-119112", "r:5ku-ab-8-with-folding-buttplate-stock-for-ghk-lct-cyma-ak-series"],
    "5ku-ab-8r-folding-stock-for-lct-cyma-ak": ["a:ab-8r-folding-stock-for-lct-cyma-ak-119114", "r:5ku-ab-8r-with-folding-buttplate-stock-for-ghk-lct-cyma-ak-series"],
    "5ku-pt-1-ak-folding-stock-for-lct-cyma-ak": ["a:pt-1-ak-folding-stock-for-lct-cyma-ak-119269", "r:5ku-ak-pt-1-stock-telescopic-side-folding-gen-2-for-lct-ghk-cyma-airsoft-ak-aeg-gbbr-series-tan", "b:5ku-pt-1-3-stock-adapter-for-lct-ghk-cyma-side-folding-ak-receiver"],
    "5ku-ss-8-stock-lct-cyma-ak": ["a:ss-8-stock-lct-cyma-ak-119301", "r:5ku-ak-ss-8-folding-buttplate-stock-for-ghk-lct-cyma-ak-series", "p:crosse/78601-5ku-crosse-ss-8-pliable-type-skeleton-pour-ak-ghk-lct-cyma"],
    "5ku-ss-8r-stock-for-lct-cyma-ak": ["a:ss-8r-stock-for-lct-cyma-ak-119303", "r:5ku-ss-8r-folding-stock-for-ghk-lct-cyma-ak-series", "p:crosse/78603-5ku-crosse-ss-8r-pliable-type-skeleton-pour-ak-ghk-lct-cyma"],
    "5ku-st-6-folding-stock-for-lct-cyma-ak": ["a:st-6-folding-stock-for-lct-cyma-ak-119304", "r:5ku-ak-st-6-lightweight-folding-bar-rear-bar-for-ghk-lct-cyma-dboys-ak-sig-mcx-mpx-series"],
    "5ku-ak-rear-sight-ris-mount": ["a:ak-rear-sight-ris-mount-119125", "r:5ku-ak-rear-sight-rail-mount-for-ak-aeg-gbb-series"],
    "5ku-b-11-ak-handguard": ["a:b-11-ak-handguard-119137", "r:5ku-ak-lower-handguard-zenitco-b-11-for-lct-ghk-aks74u-aeg-gbbr-airsoft-tan"],
    "5ku-rp-1-extended-charging-handle-for-ak": ["a:rp-1-extended-charging-handle-for-ak-119290", "r:5ku-rp-1-charging-handle-for-ak-aeg-gbbr-airsoft-series-tan"],
    "5ku-vs-24-ak-keymod-handguard-for-lct-ghk": ["a:vs-24-ak-keymod-handguard-for-lct-ghk-119307", "r:5ku-vs-24-aluminum-ak-long-tubular-handguard-for-lct-ghk-ak-aeg-gbb-airsoft-series-tan"],
    "lct-ak-upper-rail-system": ["a:ak-upper-rail-system-110593", "r:parts-original-parts-lct-lct-ak-upper-rail-system-pk-213"]
  },
  "ghk-akm-gbbr": {
    "5ku-ab-8-folding-stock-for-lct-cyma-ak": ["a:ab-8-folding-stock-for-lct-cyma-ak-119112", "r:5ku-ab-8-with-folding-buttplate-stock-for-ghk-lct-cyma-ak-series"],
    "5ku-ab-8r-folding-stock-for-lct-cyma-ak": ["a:ab-8r-folding-stock-for-lct-cyma-ak-119114", "r:5ku-ab-8r-with-folding-buttplate-stock-for-ghk-lct-cyma-ak-series"],
    "5ku-pt-1-ak-folding-stock-for-lct-cyma-ak": ["a:pt-1-ak-folding-stock-for-lct-cyma-ak-119269", "r:5ku-ak-pt-1-stock-telescopic-side-folding-gen-2-for-lct-ghk-cyma-airsoft-ak-aeg-gbbr-series-tan", "b:5ku-pt-1-3-stock-adapter-for-lct-ghk-cyma-side-folding-ak-receiver"],
    "5ku-ss-8-stock-lct-cyma-ak": ["a:ss-8-stock-lct-cyma-ak-119301", "r:5ku-ak-ss-8-folding-buttplate-stock-for-ghk-lct-cyma-ak-series", "p:crosse/78601-5ku-crosse-ss-8-pliable-type-skeleton-pour-ak-ghk-lct-cyma"],
    "5ku-ss-8r-stock-for-lct-cyma-ak": ["a:ss-8r-stock-for-lct-cyma-ak-119303", "r:5ku-ss-8r-folding-stock-for-ghk-lct-cyma-ak-series", "p:crosse/78603-5ku-crosse-ss-8r-pliable-type-skeleton-pour-ak-ghk-lct-cyma"],
    "5ku-st-6-folding-stock-for-lct-cyma-ak": ["a:st-6-folding-stock-for-lct-cyma-ak-119304", "r:5ku-ak-st-6-lightweight-folding-bar-rear-bar-for-ghk-lct-cyma-dboys-ak-sig-mcx-mpx-series"],
    "maple-leaf-ghk-hop-up-chamber-for-ak-gbb-series": ["a:ghk-hop-up-chamber-for-ak-gbb-series-123275", "r:maple-leaf-ghk-ak-v3-gbbr-series-hop-up-chamber-aluminum"],
    "5ku-vs-24-ak-keymod-handguard-for-lct-ghk": ["a:vs-24-ak-keymod-handguard-for-lct-ghk-119307", "r:5ku-vs-24-aluminum-ak-long-tubular-handguard-for-lct-ghk-ak-aeg-gbb-airsoft-series-tan"]
  },
  "e-l-akm-essential": {
    "5ku-pt-1-ak-folding-stock-for-e-l-ak": ["a:pt-1-ak-folding-stock-for-e-l-ak-119268", "r:5ku-e-l-ak-pt-1-3-side-folding-stock-adapter"]
  },
  "tokyo-marui-hk416d-next-gen": {
    "gate-titan-v2-ngrs-expert-blu-set-rear-wired": ["a:titan-v2-ngrs-expert-blu-set-rear-wired-111494", "r:gate-titan-v2-ngrs-expert-blu-set-rear-wired-for-tokyo-marui-next-generation-series"],
    "gate-titan-v2-ngrs-expert-blu-set-front-wired": ["a:titan-v2-ngrs-expert-blu-set-front-wired-111495", "r:gate-titan-v2-ngrs-expert-blu-set-front-wired-for-tokyo-marui-next-generation-series"]
  },
  "tokyo-marui-m4a1-next-gen-ngrs": {
    "gate-titan-v2-ngrs-expert-blu-set-rear-wired": ["a:titan-v2-ngrs-expert-blu-set-rear-wired-111494", "r:gate-titan-v2-ngrs-expert-blu-set-rear-wired-for-tokyo-marui-next-generation-series"],
    "gate-titan-v2-ngrs-expert-blu-set-front-wired": ["a:titan-v2-ngrs-expert-blu-set-front-wired-111495", "r:gate-titan-v2-ngrs-expert-blu-set-front-wired-for-tokyo-marui-next-generation-series"]
  },
  "cyma-cm-041-mp5": {
    "5ku-rail-with-charging-handle-for-cyma-mp5": ["a:rail-with-charging-handle-for-cyma-mp5-128035", "r:5ku-cyma-mp5-rail-with-charging-handle", "p:gardemain-ris/78331-5ku-garde-main-m-lok-avec-charging-handle-pour-mp5-cyma-aeg-noir"],
    "5ku-1913-adapter-for-cyma-mp5": ["a:1913-adapter-for-cyma-mp5-128040", "r:5ku-cyma-mp5-airsoft-aeg-1913-adapter"]
  },
  "vfc-umarex-hk-mp5a5": {
    "5ku-1913-adapter-for-vfc-mp5-gbb": ["a:1913-adapter-for-vfc-mp5-gbb-128041", "r:5ku-umarex-vfc-mp5-airsoft-gbb-1913-adapter"]
  },
  "g-g-arp-9": {
    "airtech-studios-beu-battery-extension-unit-arp9-arp556": ["a:beu-battery-extension-unit-arp9-arp556-107670", "r:accessories-grips-and-stocks-aeg-airtech-studios-beutm-battery-extension-unit-for-g-g-arp9-arp556-series-red"],
    "airtech-studios-buttstock-extension-for-g-g-arp9": ["a:buttstock-extension-for-g-g-arp9-112052", "r:airtech-studios-stock-butt-extension-for-g-g-arp9-arp556-raider-l2-0e-cmf-16k-bk"],
    "g-g-arp9-magazine-coupler": ["a:arp9-magazine-coupler-127750", "r:g-g-arp9-magazine-coupler"]
  },
  "ghk-m4-colt-mk18-gbbr": {
    "maple-leaf-ghk-hop-up-chamber-for-m4-gbb-series": ["a:ghk-hop-up-chamber-for-m4-gbb-series-123276", "r:maple-leaf-vfc-ghk-m4-gbb-hop-up-chamber-set-cnc-aluminum", "p:bloc-hop-up-gbb/69053-maple-leaf-chambre-hop-up-aluminium-pour-vfc-ghk-m4-gbbr"],
    "maple-leaf-aluminum-cnc-hop-up-chamber-set-for-vfc-and-ghk-m4-ar-gbbr": ["a:aluminum-cnc-hop-up-chamber-set-for-vfc-and-ghk-m4-ar-gbbr-126215", "r:maple-leaf-vfc-ghk-m4-gbb-hop-up-chamber-set-cnc-aluminum", "p:bloc-hop-up-gbb/69053-maple-leaf-chambre-hop-up-aluminium-pour-vfc-ghk-m4-gbbr"]
  },
  "tokyo-marui-m4a1-mws-gbbr": {
    "first-factory-strike-hop-arm-for-mws": ["a:strike-hop-arm-for-mws-128995", "r:accessories-gbb-hop-ups-related-parts-first-factory-aluminum-strike-hop-arm-for-tokyo-marui-m4-gbbr-mws-cqbr-carbine"],
    "first-factory-mws-custom-hop-chamber": ["a:mws-custom-hop-chamber-128996", "r:first-factory-custom-hop-up-chamber-for-tokyo-marui-mws-m4a1-gbbr"]
  },
  "wolverine-airsoft-mtw-billet-tactical-14-5": {
    "maxx-model-cnc-aluminum-enhanced-bolt-catch-for-mtw-style-b": ["a:cnc-aluminum-enhanced-bolt-catch-for-mtw-style-b-129831", "p:bolt-catch-gbbr/32394-maxx-model-bolt-catch-cnc-style-b-pour-mtw-noir"],
    "maxx-model-cnc-aluminum-advanced-feed-tube-v3-for-mtw-m4": ["a:cnc-aluminum-advanced-feed-tube-v3-for-mtw-m4-129817", "p:hop-up-mtw/71178-maxx-model-advanced-feed-tube-v3-pour-mtw-m4"],
    "maxx-model-cnc-aluminum-advanced-speed-trigger-for-mtw-style-d": ["a:cnc-aluminum-advanced-speed-trigger-for-mtw-style-d-129833", "p:detente-mtw/30525-maxx-model-detente-cnc-advanced-speed-style-d-gold-pour-mtw"],
    "maxx-model-cnc-aluminum-advanced-speed-trigger-for-mtw-style-b": ["a:cnc-aluminum-advanced-speed-trigger-for-mtw-style-b-129835", "p:detente-mtw/30517-maxx-model-detente-cnc-advanced-speed-style-b-gold-pour-mtw"]
  },
  "novritsch-ssg10-a3": {
    "maple-leaf-2-slots-m-lok-accessory-rail-for-mlc-s2-mlc-ltr-ssg10a3": ["a:2-slots-m-lok-accessory-rail-for-mlc-s2-mlc-ltr-ssg10a3-126940", "r:maple-leaf-m-lok-extension-rod-for-mlc-s2-mlc-ltr-ssg10a3-2-slots-black"],
    "maple-leaf-3-slots-m-lok-accessory-rail-for-mlc-s2-mlc-ltr-ssg10a3": ["a:3-slots-m-lok-accessory-rail-for-mlc-s2-mlc-ltr-ssg10a3-126941", "r:maple-leaf-m-lok-extension-rod-for-mlc-s2-mlc-ltr-ssg10a3-3-slots-black"],
    "maple-leaf-4-slots-m-lok-accessory-rail-for-mlc-s2-mlc-ltr-ssg10a3": ["a:4-slots-m-lok-accessory-rail-for-mlc-s2-mlc-ltr-ssg10a3-126944", "r:maple-leaf-m-lok-extension-rod-for-mlc-s2-mlc-ltr-ssg10a3-4-slots-black"]
  },
  "tokyo-marui-p226-e2": {
    "guarder-p226-steel-outer-barrel-silver-marui-kjw-cw": ["a:p226-steel-outer-barrel-silver-marui-kjw-cw-102900", "r:guarder-steel-outer-barrel-for-tokyo-marui-kj-p226"]
  },
  "we-m4-open-bolt-gbbr": {
    "maple-leaf-tornado-gbb-valve-for-we-m4-series-gbb-magazine": ["a:tornado-gbb-valve-for-we-m4-series-gbb-magazine-108743", "r:maple-leaf-tornado-gbb-valve-for-we-m4-gbb-magazine", "p:rocket-valve-gbbr/5863-maple-leaf-valve-tornado-pour-chargeur-we-m4-gbbr"],
    "we-m4-scar-l-open-bolt-gbb-30rds-magazine-v3": ["a:m4-scar-l-open-bolt-gbb-30rds-magazine-v3-125612", "r:we-m4-v3-gas-magazine-30-rounds-open-bolt-version-compatible-with-m4-scar-l85"]
  },
  "g-g-gtp9": {
    "g-g-gtp9-nozzle-kit": ["a:gtp9-nozzle-kit-124463", "r:g-g-gtp9-nozzle-kit"]
  },
  "krytac-kriss-vector": {
    "krytac-kriss-vector-aeg-battery-extended-cap": ["a:kriss-vector-aeg-battery-extended-cap-109260", "r:accessories-grips-and-stocks-aeg-krytac-kriss-vector-aeg-battery-extended-cap"],
    "krytac-vector-mock-supressor-hps-4gsk": ["a:vector-mock-supressor-hps-4gsk-109265", "r:accessories-silencers-krytac-mock-suppressor-hps-4gsk-vector"],
    "laylax-l-a-s-kriss-vector-strike-knuckle-guard-advanced-grip": ["a:l.a.s.-kriss-vector-strike-knuckle-guard-advanced-grip-109288", "p:poignee-avant/10159-laylax-kit-las-advanced-grip-knuckle-guard-pour-kriss-vector"],
    "laylax-kriss-vector-short-outer-barrel": ["a:kriss-vector-short-outer-barrel-109289", "r:accessories-outer-barrels-aeg-laylax-short-outer-barrel-134mm-for-krytac-kriss-vector-aeg-14mm-ccw"],
    "airtech-studios-ibs-inner-barrel-stabilizer-krytac-kriss-vector": ["a:ibs-inner-barrel-stabilizer-krytac-kriss-vector-110653", "r:airtech-studios-ibs-inner-barrel-stabilizer-for-krytac-kriss-vector", "p:canon-precision-aeg/12654-airtech-studios-stabilisateur-de-canon-interne-ibs-pour-krytac-kriss-vector-859188181274"],
    "krytac-kriss-vector-selector-board-assembly": ["a:kriss-vector-selector-board-assembly-107587", "r:krytac-kriss-vector-board-assembly-aeg", "p:mosfet-aeg/8392-krytac-trigger-board-pour-kriss-vector"],
    "krytac-kriss-vector-tappet-plate-arm": ["a:kriss-vector-tappet-plate-arm-107597", "r:krytac-kriss-vector-tappet-plate-arm-aeg", "p:tappet-plate-aeg/8387-krytac-tappet-plate-arm-pour-kriss-vector"],
    "krytac-kriss-vector-tappet-plate-link": ["a:kriss-vector-tappet-plate-link-107598", "r:krytac-kriss-vector-tappet-plate-link-aeg", "p:tappet-plate-aeg/8386-krytac-tappet-plate-link-pour-kriss-vector"],
    "krytac-kriss-vector-cylinder-head-assembly": ["a:kriss-vector-cylinder-head-assembly-107600", "r:krytac-kriss-vector-cylinder-head-assembly-aeg"],
    "krytac-kriss-vector-disconnector-assembly": ["a:kriss-vector-disconnector-assembly-107601", "r:krytac-kriss-vector-disconnector-assembly-aeg"],
    "krytac-kriss-vector-anti-reverse-latch": ["a:kriss-vector-anti-reverse-latch-107602", "r:krytac-kriss-vector-anit-reverse-latch-spring-aeg"],
    "krytac-kriss-vector-anti-sector-gear-reverse-lever": ["a:kriss-vector-anti-sector-gear-reverse-lever-107603", "r:krytac-kriss-vector-anit-sector-gear-reverse-lever-asgpl-assembly-aeg"],
    "krytac-kriss-vector-body-pin-set": ["a:kriss-vector-body-pin-set-107604", "r:krytac-kriss-vector-aeg-airsoft-body-pin-set-3pcs-set-black"],
    "laylax-kriss-vector-400rds-drum-magazine-adapter": ["a:kriss-vector-400rds-drum-magazine-adapter-109757", "r:first-factory-laylax-kriss-vector-400-rds-drum-magazine-adapter-for-krytac-kriss-vector-series-except-for-limited-edition-black"],
    "krytac-kriss-vector-side-rail-kit": ["a:kriss-vector-side-rail-kit-107673", "r:krytac-kriss-vector-side-rail-assembly-aeg"],
    "acetech-thor-tracer-unit-with-bifrost-m-for-kriss-vector": ["a:thor-tracer-unit-with-bifrost-m-for-kriss-vector-113509", "r:acetech-thor-tracer-unit-w-bifrost-m-inside-multi-color-flame-rainbow-effect-for-krytac-kriss-vector", "p:silencieux/17907-acetech-silencieux-tracer-thor-bifrost-m-pour-kriss-vector-krytac"],
    "krytac-vector-gearbox-shell": ["a:vector-gearbox-shell-124889", "r:krytac-kriss-vector-gearbox-shell-aeg"],
    "krytac-vector-motor-bracket-assembly": ["a:vector-motor-bracket-assembly-124890", "r:krytac-kriss-vector-motor-bracket-assembly-aeg"],
    "first-factory-kriss-vector-neo-custom-magazine-catch-for-aeg-and-gbb": ["a:kriss-vector-neo-custom-magazine-catch-for-aeg-and-gbb-126241", "r:first-factory-krytac-kriss-vector-aeg-gbb-airsoft-custom-magazine-catch-neo-black"],
    "acetech-thor-tracer-unit-with-brighter-r-for-kriss-vector": ["a:thor-tracer-unit-with-brighter-r-for-kriss-vector-127906", "r:acetech-thor-tracer-unit-w-brighter-r-for-krytac-kriss-vector-compatible-with-green-red-bbs-black", "p:silencieux/88290-acetech-silencieux-tracer-thor-brighter-r-pour-kriss-vector-krytac"],
    "perun-for-krytac-kriss-vector": ["a:perun-for-krytac-kriss-vector-129597", "r:perun-krytac-kriss-kriss-vector-aeg-gearbox-mosfet", "p:mosfet-aeg/16321-perun-mosfet-pour-krytac-kriss-vector-5907622628245"],
    "krytac-kriss-vector-cnc-brushless-short-motor-30k": ["a:kriss-vector-cnc-brushless-short-motor-30k-130202", "r:krytac-kriss-vector-brushless-motor-30k-cnc-short"]
  },
  "krytac-kriss-vector-gbb": {
    "krytac-kriss-vector-gbb-magazine-base-with-pins": ["a:kriss-vector-gbb-magazine-base-with-pins-126231", "r:krytac-kriss-vector-gbb-magazine-base-with-pins-original-part-ka-243-42u-ka-243-73u"],
    "first-factory-kriss-vector-neo-custom-magazine-catch-for-aeg-and-gbb": ["a:kriss-vector-neo-custom-magazine-catch-for-aeg-and-gbb-126241", "r:first-factory-krytac-kriss-vector-aeg-gbb-airsoft-custom-magazine-catch-neo-black"]
  }
};
(function () {
  const W = window.COMPAT_WEBS;
  const T = window.COMPATIBLES_WEB;
  Object.entries(window.COMPATIBLES_PIEZAS).forEach(([replica, piezas]) => {
    const si = (T[replica] = T[replica] || { si: [] }).si;
    Object.entries(piezas).forEach(([id, webs]) => { if (!si.some((x) => x[0] === id)) si.push([id, webs.map((w) => W[w[0]][0] + w.slice(2) + W[w[0]][1])]); });
  });
})();

// Más piezas de tienda (24-12-2026): pieza → [réplicas del catálogo, páginas de /compatibilidades/, webs que lo dicen], con las direcciones abreviadas
window.COMPATIBLES_FICHAS = {
  "pts-syndicate-pts-epg-m4-grip-gbb": [[], ["piezas-m4-electrico"], ["b:pts-syndicate-epg-enhanced-polymer-m4-grip", "p:poignee-moteur-aeg/3540-pts-poignee-moteur-epg-pour-aeg-m4-noir", "r:pts-epg-c2-m4-grip-aeg-black"]],
  "amoeba-s1-striker-sound-silencer": [["ares-striker-as01", "amoeba-striker-as-01-bolt-action-sniper-rifle"], ["piezas-striker"], ["a:s1-striker-sound-silencer-106250", "p:silencieux/5047-ares-amoeba-silencieux-pour-striker-as01", "r:accessories-silencers-ares-amoeba-striker-s1-silencer"]],
  "maple-leaf-chamber-set-for-marui-we-kj-hi-capa-series": [["tokyo-marui-hi-capa-5-1", "tokyo-marui-hi-capa-4-3"], ["piezas-hi-capa"], ["a:chamber-set-for-marui-we-kj-hi-capa-series-107450", "p:bloc-hop-up-gbb/5890-maple-leaf-set-chambre-hop-up-pour-hi-capa-tm-we", "r:maple-leaf-hop-up-chamber-set-for-tokyo-marui-we-hi-capa-5-1-4-3-gbb"]],
  "prometheus-air-nozzle-for-krytac-m4": [[], ["piezas-m4-electrico"], ["a:air-nozzle-for-krytac-m4-107258", "p:tete-de-cylindre-aeg/5918-prometheus-nozzle-etanche-cylindre-aero-pour-aeg-krytac-m4", "r:accessories-aeg-air-nozzles-prometheus-sealing-nozzle-for-krytac-m4-series", "r:accessories-aeg-cylinders-pistons-prometheus-sealing-nozzle-aero-cylinder-head-for-krytac-m4-series"]],
  "prometheus-perfect-tappet-plate-ver-2": [[], ["piezas-gearbox-v2"], ["a:perfect-tappet-plate-ver-2-106934", "p:tappet-plate-aeg/5922-prometheus-perfect-tappet-plate-pour-gearbox-aeg-version-2", "r:accessories-aeg-misc-gearbox-parts-prometheus-perfect-tappet-plate-for-tokyo-marui-aeg-version-2-gearbox"]],
  "amoeba-magazin-s1-striker-sniper-rifle-45rds-short": [["ares-striker-as01", "amoeba-striker-as-01-bolt-action-sniper-rifle"], ["piezas-striker"], ["a:magazin-s1-striker-sniper-rifle-45rds-short-110486", "p:chargeur-sniper/5937-ares-amoeba-chargeur-court-45-billes-pour-striker-s1-noir", "r:magazines-ares-sniper-rifle-ares-amoeba-striker-s1-45-rds-short-magazine-black"]],
  "amoeba-striker-cpsb-stainless-spring-guide": [["ares-striker-as01", "amoeba-striker-as-01-bolt-action-sniper-rifle"], ["piezas-striker"], ["a:striker-cpsb-stainless-spring-guide-106793", "p:guide-ressort-sniper/6116-ares-guide-ressort-inox-pour-ares-amoeba-striker-s1", "r:accessories-springs-spring-guides-rifle-ares-c-p-s-b-stainless-steel-spring-guide-for-ares-amoeba-striker-s1-sniper-rifle"]],
  "maxx-model-cnc-stainless-steel-aluminum-spring-guide": [[], ["piezas-gearbox-v2"], ["p:guide-ressort-aeg/6330-maxx-model-guide-ressort-cnc-aluminium-pour-gearbox-v2", "r:maxx-cnc-stainless-steel-aluminum-spring-guide-for-version-2-airsoft-aeg-series"]],
  "amoeba-flashhider-adapter-for-s1-striker-outer-barrel": [["ares-striker-as01", "amoeba-striker-as-01-bolt-action-sniper-rifle"], ["piezas-striker"], ["a:flashhider-adapter-for-s1-striker-outer-barrel-107561", "p:cache-flamme-sniper/6465-ares-adaptateur-flash-hider-pour-canon-amoeba-striker", "r:accessories-barrel-thread-adapters-ares-flash-hider-adapter-for-amoeba-striker-outer-barrel"]],
  "maple-leaf-vsr-10-hop-up-chamber": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:vsr-10-hop-up-chamber-108746", "p:bloc-hop-up-snipers/6861-maple-leaf-chambre-hop-up-pour-tokyo-marui-vsr-10", "r:maple-leaf-aluminum-hop-up-chamber-block-for-tokyo-marui-vsr-10"]],
  "ares-s1-striker-cnc-handguard": [["ares-striker-as01", "amoeba-striker-as-01-bolt-action-sniper-rifle"], ["piezas-striker"], ["a:s1-striker-cnc-handguard-108348", "p:gardemain-ris/7214-ares-garde-main-m-lok-pour-striker-dark-earth", "r:accessories-ris-systems-ares-amoeba-cnc-m-lok-handguard-for-amoeba-striker-series-dark-earth"]],
  "action-army-vsr10-hop-up-chamber": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:vsr10-hop-up-chamber-104615", "p:bloc-hop-up-snipers/7333-action-army-chambre-hop-up-vsr10", "r:action-army-hop-up-chamber-for-tokyo-marui-vsr10"]],
  "silverback-srs-steel-piston-sear": [[], ["piezas-srs-hti"], ["a:srs-steel-piston-sear-118862", "p:bloc-detente-sniper/7358-silverback-piston-sear-cnc-acier-pour-silverback-srs-a1", "r:accessories-rifle-parts-silverback-steel-cnc-machining-piston-sear-for-silverback-srs-a1"]],
  "krytac-kriss-vector-cylinder-head-assembly": [["krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:kriss-vector-cylinder-head-assembly-107600", "p:tete-de-cylindre-aeg/7533-krytac-tete-de-cylindre-pour-kriss-vector", "r:krytac-kriss-vector-cylinder-head-assembly-aeg"]],
  "krytac-kriss-vector-side-rail-kit": [["krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:kriss-vector-side-rail-kit-107673", "p:autres-rails/7534-krytac-rail-lateral-pour-kriss-vector", "r:krytac-kriss-vector-aeg-airsoft-bottom-rail-black", "r:krytac-kriss-vector-side-rail-assembly-aeg"]],
  "guarder-cut-off-lever-v3": [[], ["piezas-gearbox-v3"], ["a:cut-off-lever-v3-102885", "p:gearbox-aeg/8297-guarder-cut-off-lever-pour-gearbox-version-3", "r:accessories-aeg-misc-gearbox-parts-shs-cut-off-lever-for-version-3-gearbox"]],
  "krytac-kriss-vector-tappet-plate-link": [["krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:kriss-vector-tappet-plate-link-107598", "p:tappet-plate-aeg/8386-krytac-tappet-plate-link-pour-kriss-vector", "r:krytac-kriss-vector-tappet-plate-link-aeg"]],
  "krytac-kriss-vector-tappet-plate-arm": [["krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:kriss-vector-tappet-plate-arm-107597", "p:tappet-plate-aeg/8387-krytac-tappet-plate-arm-pour-kriss-vector", "r:krytac-kriss-vector-tappet-plate-arm-aeg"]],
  "krytac-kriss-vector-body-pin-set": [["krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:kriss-vector-body-pin-set-107604", "p:corps-pieces-aeg/8388-krytac-set-de-goupilles-pour-corps-de-kriss-vector", "r:krytac-kriss-vector-aeg-airsoft-body-pin-set-3pcs-set-black", "r:krytac-kriss-vector-security-pin-assembly-aeg"]],
  "maple-leaf-ghk-hop-up-chamber-for-ak-gbb-series": [["ghk-akm-gbbr", "ghk-ak-74mn-gbbr"], ["piezas-ak"], ["a:ghk-hop-up-chamber-for-ak-gbb-series-123275", "p:bloc-hop-up-gbb/8579-maple-leaf-chambre-hop-up-pour-ghk-ak-gbb", "r:maple-leaf-ghk-ak-gbb-series-cnc-hop-up-chamber-set"]],
  "laylax-kriss-vector-short-outer-barrel": [["krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:kriss-vector-short-outer-barrel-109289", "p:canon-externe-aeg/10161-laylax-canon-externe-court-pour-kriss-vector", "r:accessories-outer-barrels-aeg-laylax-short-outer-barrel-134mm-for-krytac-kriss-vector-aeg-14mm-ccw"]],
  "krytac-vector-mock-supressor-hps-4gsk": [["krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:vector-mock-supressor-hps-4gsk-109265", "p:silencieux/10283-krytac-silencieux-hps-4gsk-vector", "r:accessories-silencers-krytac-mock-suppressor-hps-4gsk-vector"]],
  "maxx-model-ultra-precision-hopup-chamber-sre-l-h-for-srs-hti": [["silverback-srs-a2-m2"], ["piezas-srs-hti"], ["a:ultra-precision-hopup-chamber-sre-l-h-for-srs-hti-111787", "p:bloc-hop-up-snipers/11435-maxx-model-bloc-hop-up-ultra-precision-sre-pour-silverback-srs-hti-gaucher", "r:maxx-model-sre-ultra-precision-hopup-chamber-for-silverback-srs-hti-airsoft-sniper-rifles-left-handed", "r:maxx-model-sre-ultra-precision-hopup-chamber-for-silverback-srs-hti-airsoft-sniper-rifles-right-handed"]],
  "krytac-magazine-m4-midcap-150rds": [[], ["piezas-m4-electrico"], ["a:magazine-m4-midcap-150rds-109666", "p:chargeur-aeg/11616-krytac-chargeur-midcap-150-billes-pour-m4-aeg", "r:krytac-150rds-m4-uhp-magazine-black-5-pack", "r:krytac-m4-magazine-150-rounds-uhp-aeg-magazine-fde"]],
  "prometheus-eg-hard-selector-plate-neo-m4-m16": [[], ["piezas-m4-electrico"], ["a:eg-hard-selector-plate-neo-m4-m16-109700", "p:selector-plate-aeg/11827-prometheus-eg-hard-selector-plate-neo-m4-m16", "r:prometheus-hard-selector-plate-neo-for-tokyo-marui-m4-m16-aeg-series"]],
  "maple-leaf-hot-shot-hop-up-rubber-60-for-srs": [["silverback-srs-a2-m2"], ["piezas-srs-hti"], ["a:hot-shot-hop-up-rubber-600-for-srs-124810", "p:joint-hop-up-gbb/11948-maple-leaf-joint-hop-up-hot-shot-pour-srs-60", "r:maple-leaf-hot-shot-hop-up-bucking-for-silverback-srs-series-used-gbb-inner-barrel-60-degree"]],
  "maple-leaf-hot-shot-hop-up-rubber-70-for-srs": [["silverback-srs-a2-m2"], ["piezas-srs-hti"], ["a:hot-shot-hop-up-rubber-700-for-srs-124811", "p:joint-hop-up-gbb/11949-maple-leaf-joint-hop-up-hot-shot-pour-srs-70", "r:maple-leaf-hot-shot-hop-up-bucking-for-silverback-srs-series-used-gbb-inner-barrel-70-degree"]],
  "maple-leaf-hot-shot-hop-up-rubber-75-for-srs": [["silverback-srs-a2-m2"], ["piezas-srs-hti"], ["a:hot-shot-hop-up-rubber-750-for-srs-124812", "p:joint-hop-up-gbb/11950-maple-leaf-joint-hop-up-hot-shot-pour-srs-75", "r:maple-leaf-hot-shot-hop-up-bucking-for-silverback-srs-series-used-gbb-inner-barrel-75-degree"]],
  "jefftron-leviathan-evo3": [["asg-cz-scorpion-evo-3-a1"], ["piezas-scorpion-evo"], ["a:leviathan-evo3-112459", "p:mosfet-aeg/12132-jefftron-mosfet-leviathan-bluetooth-pour-scorpion-asg", "r:jefftron-leviathan-drop-in-programmable-mosfet-module-for-asg-cz-scorpion-evo3-aeg"]],
  "pts-syndicate-epm-enhanced-polymer-magazine-g36-120rds": [["jing-gong-jg-g36c"], [], ["a:epm-enhanced-polymer-magazine-g36-120rds-111897", "p:chargeur-aeg/14316-pts-chargeur-epm-g-pour-aeg-g36", "r:pts-120rds-epm-g-magazine-for-g36-series-aeg-black"]],
  "maple-leaf-mr-hop-up-rubber-50-silicone-for-vsr-gbb": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:mr.-hop-up-rubber-500-silicone-for-vsr-gbb-111604", "p:joint-hop-up-gbb/14870-maple-leaf-joint-hop-up-mr-silicone-pour-marui-we-vsr-10-50-degree", "r:maple-leaf-mr-silicone-hop-bucking-50-degree-for-gbb-pistol-tokyo-marui-vsr-10-series-green"]],
  "maple-leaf-mr-hop-up-rubber-60-silicone-for-vsr-gbb": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:mr.-hop-up-rubber-600-silicone-for-vsr-gbb-111605", "p:joint-hop-up-gbb/14878-maple-leaf-joint-hop-up-mr-silicone-pour-marui-we-vsr-10-60-degree", "p:joint-hop-up-gbb/69026-maple-leaf-joint-hop-up-mr-2023-silicone-pour-vsr-gbb-60-degres", "r:maple-leaf-mr-silicone-hop-bucking-60-degree-for-gbb-pistol-tokyo-marui-vsr-10-series-yellow"]],
  "maple-leaf-updated-mr-hop-up-80-silicone-hop-up-rubber-for-vsr-and-gbb": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:updated-mr.-hop-up-800-silicone-hop-up-rubber-for-vsr-and-gbb-126210", "p:joint-hop-up-gbb/14880-maple-leaf-joint-hop-up-mr-silicone-pour-marui-we-vsr-10-80-degree", "p:joint-hop-up-gbb/69029-maple-leaf-joint-hop-up-mr-2023-silicone-pour-vsr-gbb-80-degres", "r:maple-leaf-mr-silicone-hop-bucking-80-degree-for-gbb-pistol-tokyo-marui-vsr-10-series-red"]],
  "amoeba-silencer-adapter-for-s1-striker-outer-barrel": [["ares-striker-as01", "amoeba-striker-as-01-bolt-action-sniper-rifle"], ["piezas-striker"], ["a:silencer-adapter-for-s1-striker-outer-barrel-107562", "p:adaptateur/15984-ares-adaptateur-silencieux-pour-canon-amoeba-striker", "r:accessories-barrel-thread-adapters-ares-silencer-adapter-for-amoeba-striker-outer-barrel"]],
  "krytac-magazine-fn-p90-midcap-200-50rds": [["krytac-fn-p90"], ["piezas-p90"], ["a:magazine-fn-p90-midcap-200-50rds-126229", "p:chargeur-aeg/16086-krytac-chargeur-50-200-billes-pour-krytac-fn-herstal-p90", "r:krytac-p90-magazine-200-50-rounds-selectable-capacity-aeg-magazine-3pcs-set"]],
  "tti-airsoft-we-galaxy-g-series-cnc-hop-up-unit": [["tokyo-marui-glock-17-gen-4"], ["piezas-glock"], ["a:we-galaxy-g-series-cnc-hop-up-unit-114270", "p:bloc-hop-up-gbb/18132-tti-airsoft-chambre-hop-up-cnc-pour-we-galaxy-g-series", "r:tti-airsoft-cnc-hop-up-chamber-for-we-galaxy-g-series-gbb-airsoft"]],
  "tti-airsoft-charging-ring-with-selector-switch-for-aap01": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:charging-ring-with-selector-switch-for-aap01-113312", "p:externe-gbb/24846-tti-competition-charging-handle-ring-avec-selecteur-switch-pour-aap01-noir", "p:externe-gbb/49831-tti-selector-switch-charge-ring-pour-aap-01-noir", "r:tti-airsoft-selector-switch-charging-ring-for-aap-01-gbb-pistol-red"]],
  "krytac-trident-m4-crb-outer-barrel-assembly": [[], ["piezas-m4-electrico"], ["a:trident-m4-crb-outer-barrel-assembly-112297", "p:canon-externe-aeg/24905-krytac-canon-externe-trident-m4-crb", "r:parts-original-parts-krytac-krytac-trident-m4-pdw-outer-barrel-assembly"]],
  "tti-airsoft-ar-stock-adapter-for-aap01": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:ar-stock-adapter-for-aap01-113317", "p:kit-de-conversion-gbb/24911-tti-ar-stock-adapter-pour-aap01-noir", "r:tti-airsoft-aap-01-ar-stock-adapter"]],
  "silverback-tac-41-twisted-cylinder-stainless-steel": [["silverback-tac-41"], ["piezas-tac-41"], ["a:tac-41-twisted-cylinder-stainless-steel-113010", "p:cylindre-sniper/25052-silverback-tac-41-cylindre-torsade-acier-inoxydable-pvd", "r:silverback-tac-41-airsoft-aluminium-cylinder"]],
  "silverback-srs-light-magazine-25rds": [["silverback-srs-a2-m2"], ["piezas-srs-hti"], ["a:srs-light-magazine-25rds-112994", "p:chargeur-sniper/27009-silverback-srs-chargeur-en-polymere-25-rds-black", "p:chargeur-sniper/27011-silverback-srs-chargeur-en-polymere-25-rds-od", "r:silverback-srs-25rds-polymer-magazine-black"]],
  "tti-airsoft-vss-zero-trigger-for-vsr10": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:vss-zero-trigger-for-vsr10-114264", "p:bloc-detente-sniper/32441-tti-airsoft-vss-zero-trigger-pour-vsr10", "r:tti-airsoft-vsr10-vss10-zero-airsoft-trigger"]],
  "prometheus-eg-spring-guide-smoother-new-ver-2": [[], ["piezas-m4-electrico"], ["a:eg-spring-guide-smoother-new-ver.2-107960", "p:guide-ressort-aeg/39672-prometheus-eg-spring-guide-pour-la-nouvelle-ver2-sopmod-m4", "r:accessories-springs-spring-guides-aeg-prometheus-eg-spring-guide-for-new-ver-2-sopmod-m4"]],
  "tti-airsoft-cnc-magwell-for-aap01": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:cnc-magwell-for-aap01-113315", "p:magwell-gbb/43122-tti-cnc-magwell-pour-aap01-rouge", "r:tti-airsoft-aap01-aw-drum-cnc-magwell-black"]],
  "tti-airsoft-cnc-short-stroke-kit-for-aap01": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:cnc-short-stroke-kit-for-aap01-113310", "p:guide-ressort-gbb/45778-tti-tactical-kit-buffer-short-stroke-pour-aap-01", "r:tti-airsoft-cnc-short-stroke-kit-for-aap-01-gbb-pistol"]],
  "glock-magazine-for-glock-g18c-metal-version-gbb": [[], ["piezas-glock"], ["a:magazine-for-glock-g18c-metal-version-gbb-110197", "p:chargeur-gbb/48691-glock-chargeur-extended-50-billes-gaz-pour-glock-18c", "r:umarex-glock-18c-50-rds-gas-magazine-by-vfc"]],
  "tti-airsoft-we-galaxy-1911-cnc-hop-up-unit": [["we-galaxy-1911-series"], ["piezas-1911", "piezas-hi-capa"], ["a:we-galaxy-1911-cnc-hop-up-unit-114271", "p:bloc-hop-up-gbb/49802-tti-chambre-hop-up-cnc-pour-we-galaxy-hi-capa-1911", "r:tti-airsoft-cnc-hop-up-chamber-for-we-galaxy-1911-hi-capa-premium-gbb-airsoft-black"]],
  "tti-airsoft-aap01-adapter-14mm": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:aap01-adapter-14mm-117900", "p:externe-gbb/49808-tti-adaptateur-silencieux-14mm-ccw-pour-aap-01", "r:tti-airsoft-action-army-aap-01-silencer-adapter-kit-14mm-ccw-cnc-bk"]],
  "silverback-srs-hti-dual-stage-trigger-speed": [["silverback-srs-a2-m2"], ["piezas-srs-hti"], ["a:srs-hti-dual-stage-trigger-speed-113006", "p:detente-sniper/50323-silverback-srs-hti-dual-stage-trigger-classic", "r:accessories-rifle-parts-silverback-srs-dual-stage-trigger-classic", "r:accessories-rifle-parts-silverback-srs-dual-stage-trigger-speed"]],
  "acetech-blaster-tracer-unit": [[], ["piezas-ak"], ["b:acetech-blaster-ak-tracer-unit", "p:traceur/53050-acetech-blaster-ak-module-tracer", "r:acetech-blaster-ak-tracer-unit-black"]],
  "glock-magazine-for-glock-g19-metal-version-gbb": [["umarex-vfc-glock-17-gen-5", "tokyo-marui-glock-17-gen-4"], ["piezas-glock"], ["a:magazine-for-glock-g19-metal-version-gbb-110195", "p:chargeur-gbb/53062-glock-chargeur-20-billes-gaz-pour-glock-19", "r:umarex-glock-19-gen-5-green-gas-magazine-20-rounds-by-vfc"]],
  "glock-magazine-for-glock-g17-gen-5-metal-version-gbb": [["umarex-vfc-glock-17-gen-5", "tokyo-marui-glock-17-gen-4"], ["piezas-glock"], ["a:magazine-for-glock-g17-gen-5-metal-version-gbb-110199", "p:chargeur-gbb/53064-glock-chargeur-22-billes-gaz-pour-glock-17-gen5", "r:reload-vfc-glock-17-lightweight-airsoft-co2-magazine-22-rounds"]],
  "tti-airsoft-aap01-tm-g18c-stainless-steel-hammer-set": [["action-army-aap-01-assassin", "tokyo-marui-glock-18c"], ["piezas-aap-01", "piezas-glock"], ["a:aap01-tm-g18c-stainless-steel-hammer-set-125598", "p:marteau-gbb/54965-tti-stainless-steel-hammer-set-pour-aap-01-tm-g18c", "r:tti-airsoft-action-army-aap-01-tokyo-marui-g18c-gbb-airsoft-hammer-set-stainless-steel"]],
  "krytac-magazine-kriss-vector-gbb-60rds": [["krytac-kriss-vector-gbb"], ["piezas-kriss-vector"], ["a:magazine-kriss-vector-gbb-60rds-124880", "p:autre-chargeur-gbbr/55777-krytac-chargeur-60-rds-gaz-pour-kriss-vector-gbbr", "r:krytac-kriss-vector-gas-magazine-60-rounds"]],
  "maxx-model-cnc-aluminum-hopup-chamber-m4e": [[], ["piezas-m4-electrico"], ["p:bloc-hop-up-aeg/55922-maxx-model-bloc-hop-up-cnc-m4e-pour-aeg-m4", "r:maxx-m4-aeg-hop-up-chamber-m4e-for-m4-m16-aeg-except-kwa-cnc-aluminum", "r:maxx-model-cnc-aluminum-hopup-chamber-me-pro-for-m4-m16-aeg-except-kwa"]],
  "glock-magazine-for-glock-g19x-metal-version-gbb": [["umarex-vfc-glock-17-gen-5"], ["piezas-glock"], ["a:magazine-for-glock-g19x-metal-version-gbb-110200", "p:chargeur-gbb/57030-glock-chargeur-22-billes-gaz-pour-glock-19x-coyote", "r:umarex-glock-19x-22-rds-gas-magazine-by-vfc"]],
  "nineball-hi-capa-hpa-m4-magazine-adapter": [["tokyo-marui-hi-capa-5-1", "tokyo-marui-hi-capa-4-3"], ["piezas-hi-capa", "piezas-m4-electrico"], ["a:hi-capa-hpa-m4-magazine-adapter-125103", "p:adaptateur-chargeur-hpa/64725-nine-ball-adaptateur-hpa-pour-chargeur-hi-capa-m4", "r:nine-ball-tokyo-marui-hi-capa-gbb-hpa-m4-magazine-adapter-black"]],
  "krytac-magazine-m4-midcap-30-120rds": [[], ["piezas-m4-electrico"], ["a:magazine-m4-midcap-30-120rds-124885", "p:chargeur-aeg/64731-krytac-chargeur-mid-cap-m4-30-120-billes", "r:krytac-m4-magazine-30-120-rounds-aeg-magazine-black"]],
  "tti-airsoft-sig-m17-m18-one-piece-full-cnc-tdc-hop-up-unit": [["sig-air-vfc-p320-m17"], ["piezas-p320-m17"], ["a:sig-m17-m18-one-piece-full-cnc-tdc-hop-up-unit-127266", "p:bloc-hop-up-gbb/67567-tti-chambre-hop-up-cnc-infinity-tdc-pour-p320-m17-m18-sig-noir", "r:tti-airsoft-sig-air-vfc-m17-m18-gbb-series-infinity-one-piece-full-cnc-tdc-hop-up-chamber-blue"]],
  "maple-leaf-esd-cylinder-valve-for-marui-we-hi-capa-m1911-g-series": [["tokyo-marui-hi-capa-5-1", "tokyo-marui-hi-capa-4-3", "tokyo-marui-glock-17-gen-4"], ["piezas-glock", "piezas-hi-capa"], ["a:esd-cylinder-valve-for-marui-we-hi-capa-m1911-g-series-109893", "p:trigger-box-gbb/69047-maple-leaf-valve-esd-pour-hi-capa-m1911-glock-tokyo-marui-we", "r:maple-leaf-esd-cylinder-valve-for-tokyo-marui-kj-we-hi-capa-1911-g-series"]],
  "maple-leaf-aluminum-cnc-hop-up-chamber-set-for-vfc-and-ghk-m4-ar-gbbr": [[], ["piezas-hk416-m4-vfc"], ["a:aluminum-cnc-hop-up-chamber-set-for-vfc-and-ghk-m4-ar-gbbr-126215", "p:bloc-hop-up-gbb/69053-maple-leaf-chambre-hop-up-aluminium-pour-vfc-ghk-m4-gbbr", "r:maple-leaf-vfc-ghk-m4-gbb-hop-up-chamber-set-cnc-aluminum"]],
  "5ku-pdw-stock": [[], ["piezas-m4-electrico"], ["p:crosse/78278-5ku-crosse-lightweight-pour-m4-aeg", "p:crosse/78279-5ku-crosse-pdw-type-m7a1-pour-m4-aeg", "r:5ku-pdw-stock-for-tokyo-marui-m4-aeg"]],
  "5ku-pt-1-ak-folding-stock-for-lct-cyma-ak": [["ghk-akm-gbbr", "ghk-ak-74mn-gbbr"], ["piezas-ak"], ["a:pt-1-ak-folding-stock-for-lct-cyma-ak-119269", "p:crosse/78309-5ku-crosse-reglable-pt-1-pour-ak-lct-ghk", "r:5ku-ak-pt-1-stock-telescopic-side-folding-gen-2-for-lct-ghk-cyma-airsoft-ak-aeg-gbbr-series-tan", "r:5ku-pt-1-pt-3-stock-adapter-for-cyma-ghk-lct-ak-series"]],
  "5ku-mp5k-rail-with-charging-handle-for-cyma-mp5k": [["cyma-cm-041-mp5"], ["piezas-mp5"], ["a:mp5k-rail-with-charging-handle-for-cyma-mp5k-128028", "p:gardemain-ris/78331-5ku-garde-main-m-lok-avec-charging-handle-pour-mp5-cyma-aeg-noir", "p:gardemain-ris/78699-5ku-garde-main-m-lok-avec-charging-handle-pour-mp5k-cyma-aeg-noir", "r:5ku-cyma-mp5-rail-with-charging-handle"]],
  "5ku-ab-8-folding-stock-for-lct-cyma-ak": [["ghk-akm-gbbr", "ghk-ak-74mn-gbbr"], ["piezas-ak"], ["a:ab-8-folding-stock-for-lct-cyma-ak-119112", "p:crosse/78599-5ku-crosse-ab-8-type-skeleton-pour-ak-ghk-lct-cyma", "r:5ku-ab-8-with-folding-buttplate-stock-for-ghk-lct-cyma-ak-series"]],
  "5ku-ss-8-stock-lct-cyma-ak": [["ghk-akm-gbbr", "ghk-ak-74mn-gbbr"], ["piezas-ak"], ["a:ss-8-stock-lct-cyma-ak-119301", "p:crosse/78601-5ku-crosse-ss-8-pliable-type-skeleton-pour-ak-ghk-lct-cyma", "r:5ku-ak-ss-8-folding-buttplate-stock-for-ghk-lct-cyma-ak-series"]],
  "5ku-ss-8r-stock-for-lct-cyma-ak": [["ghk-akm-gbbr", "ghk-ak-74mn-gbbr"], ["piezas-ak"], ["a:ss-8r-stock-for-lct-cyma-ak-119303", "p:crosse/78603-5ku-crosse-ss-8r-pliable-type-skeleton-pour-ak-ghk-lct-cyma", "r:5ku-ss-8r-folding-stock-for-ghk-lct-cyma-ak-series"]],
  "5ku-acr-style-stock-for-cyma-mp5k": [[], ["piezas-mp5"], ["a:acr-style-stock-for-cyma-mp5k-128026", "p:crosse/78697-5ku-crosse-reglable-acr-pour-mp5k-cyma-noir", "r:5ku-acr-style-retractable-stock-for-cyma-mp5k"]],
  "ares-super-high-torque-slim-motor-ak-slim-pistol-grip": [[], ["piezas-ak"], ["a:super-high-torque-slim-motor-ak-slim-pistol-grip-107695", "p:moteur-aeg/98063-ares-moteur-pour-ak-super-high-torque-slim-axe-court", "r:accessories-aeg-motors-ares-super-high-torque-slim-ak-aeg-motor"]],
  "ares-high-torque-slim-motor-ak": [[], ["piezas-ak"], ["a:high-torque-slim-motor-ak-107700", "p:moteur-aeg/98064-ares-moteur-pour-ak-high-torque-slim-axe-court", "r:accessories-aeg-motors-ares-ak-slim-pistol-grip-high-torque-slim-aeg-motor"]],
  "5ku-mp5-silencer-for-vfc-and-tm": [[], ["piezas-mp5"], ["a:mp5-silencer-for-vfc-and-tm-128005", "p:silencieux/109380-5ku-silencieux-qd-pour-mp5-vfc-marui-noir", "r:5ku-ryder9-suppressor-for-tokyo-marui-umarex-vfc-mp5-series-bk", "r:5ku-ryder9-suppressor-for-tokyo-marui-umarex-vfc-mp5-series-tan"]],
  "5ku-ak-rear-sight-ris-mount": [[], ["piezas-ak"], ["a:ak-rear-sight-ris-mount-119125", "b:5ku-ak-rear-sight-rail-for-red-dot-optics", "p:autres-rails/78099-5ku-rail-de-visee-arriere-pour-viseurs-a-profil-bas-pour-ak", "r:5ku-ak-rear-sight-rail-mount-for-ak-aeg-gbb-series"]],
  "gate-aster-v2-sx-expert-quantum-trigger-rear-wired": [[], ["piezas-gearbox-v2"], ["a:aster-v2-sx-expert-quantum-trigger-rear-wired-126194", "b:gate-aster-tm-v2-sx-expert-w-quantum-trigger-rear-wired", "p:mosfet-aeg/59571-aster-v2-sx-expert-quantum-trigger-cablage-arriere", "r:gate-aster-v2-se-basic-module-rear-wired-with-quantum-trigger"]],
  "g-g-magazine-mp5-hicap-200rds": [["cyma-cm-041-mp5", "jing-gong-jg-mp5a4"], ["piezas-mp5"], ["a:magazine-mp5-hicap-200rds-101033", "p:chargeur-aeg/12981-gg-chargeur-metal-mp5-200-billes"]],
  "g-g-magazine-m14-hicap-470rds": [["cyma-m14-ebr"], [], ["a:magazine-m14-hicap-470rds-101042", "p:chargeur-aeg/12852-gg-chargeur-hi-cap-470bbs-pour-m14-gr14-gg"]],
  "prometheus-aero-cylinder-head-ver-2": [[], ["piezas-gearbox-v2"], ["a:aero-cylinder-head-ver-2-101328", "r:accessories-aeg-cylinders-pistons-prometheus-aero-cylinder-head-ver-2-for-marui-aeg"]],
  "prometheus-aero-cylinder-head-ver-3": [[], ["piezas-gearbox-v3"], ["a:aero-cylinder-head-ver-3-101329", "r:accessories-aeg-cylinders-pistons-prometheus-aero-cylinder-head-ver-3-for-marui-aeg"]],
  "g-g-magazin-mp5-lowcap-40rds": [["jing-gong-jg-mp5a4", "cyma-cm-041-mp5"], ["piezas-mp5"], ["a:magazin-mp5-lowcap-40rds-101464", "p:chargeur-aeg/13526-gg-chargeur-40-bbs-pour-mp5-aeg"]],
  "action-army-6-01-barrel-300mm-for-marui-vsr-10-g-spec": [["tokyo-marui-vsr-10-g-spec"], ["piezas-vsr-10"], ["a:6.01-barrel-300mm-for-marui-vsr-10-g-spec-101977", "p:canon-interne-sniper/20741-action-army-aac-canon-de-precision-601-pour-vsr-10-300mm"]],
  "we-magazin-we17-we18c-gbb-extended-capacity-50rds": [["tokyo-marui-glock-18c"], ["piezas-glock"], ["a:magazin-we17-we18c-gbb-extended-capacity-50rds-102303", "p:chargeur-gbb/8347-we-chargeur-gaz-extended-50-billes-pour-g17-g18"]],
  "guarder-cylinder-enhancement-set-m4": [[], ["piezas-m4-electrico"], ["a:cylinder-enhancement-set-m4-102808", "p:full-tune-up-kit/14648-guarder-kit-bore-up-pour-m4"]],
  "guarder-enhanced-tappet-plate-v2": [[], ["piezas-gearbox-v2"], ["a:enhanced-tappet-plate-v2-102842", "p:tappet-plate-aeg/7992-guarder-tappet-plate-v2"]],
  "magpul-moe-carbine-stock-mil-spec": [[], ["piezas-m4-electrico"], ["a:moe-carbine-stock-mil-spec-102957", "p:crosse/7159-magpul-crosse-moe-mil-spec-de"]],
  "g-g-magazin-m4-midcap-120rds": [[], ["piezas-m4-electrico"], ["a:magazin-m4-midcap-120rds-103406", "p:chargeur-aeg/7554-gg-chargeur-midcap-120-coups-pour-aeg-m4-noir"]],
  "madbull-vsr-10-sniper-accellerated-hop-up-bucking": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:vsr-10-sniper-accellerated-hop-up-bucking-103489", "p:joint-hop-up-gbb/5029-madbull-sniper-accelerator-hop-up-bucking-pour-vsr-10-lot-de-2", "r:accessories-rifle-parts-madbull-sniper-accelerator-hop-up-bucking-2pcs-for-echo1-m28-tokyo-marui-vsr-10"]],
  "g-g-v2-blow-back-gearbox-shell-8mm": [[], ["piezas-gearbox-v2"], ["a:v2-blow-back-gearbox-shell-8mm-104656", "p:gearbox-aeg/11814-gg-coques-gearbox-blow-back-v2-8mm"]],
  "g-g-magazin-m14-midcap-120rds": [["cyma-m14-ebr"], [], ["a:magazin-m14-midcap-120rds-104658", "p:chargeur-aeg/7994-gg-chargeur-midcap-120-pour-m14-gr14-gg"]],
  "amoeba-magazin-m4-midcap-s-class-140rds": [[], ["piezas-m4-electrico"], ["a:magazin-m4-midcap-s-class-140rds-104708", "p:chargeur-aeg/2367-ares-amoeba-pack-de-10-chargeurs-mid-cap-140-coups-pour-aeg-m4-de"]],
  "amoeba-magazin-m4-midcap-short-120rds": [[], ["piezas-m4-electrico"], ["a:magazin-m4-midcap-short-120rds-105765", "p:chargeur-aeg/3690-ares-amoeba-chargeur-mid-cap-court-120-coups-pour-aeg-m4"]],
  "krytac-complete-switch-assembly-with-mosfet": [[], ["piezas-gearbox-v2"], ["a:complete-switch-assembly-with-mosfet-105873", "b:krytac-complete-switch-assembly-with-mosfet-for-version-2-gearbox"]],
  "krytac-nautilus-v2-gearbox-shell": [[], ["piezas-gearbox-v2"], ["a:nautilus-v2-gearbox-shell-105875", "r:parts-original-parts-krytac-krytac-nautilus-version-2-gearbox-shell"]],
  "krytac-v2-padded-cylinder-head": [[], ["piezas-gearbox-v2"], ["a:v2-padded-cylinder-head-105880", "r:parts-original-parts-krytac-krytac-padded-cylinder-head-for-version-2-gearbox", "b:krytac-aeg-v2-padded-cylinder-head"]],
  "krytac-v2-selector-plate": [[], ["piezas-gearbox-v2"], ["a:v2-selector-plate-105884", "r:parts-original-parts-krytac-krytac-selector-plate-for-version-2-gearbox"]],
  "krytac-v2-air-nozzle": [[], ["piezas-gearbox-v2"], ["a:v2-air-nozzle-105887", "r:parts-original-parts-krytac-krytac-air-nozzle-for-version-2-gearbox"]],
  "krytac-adjustable-battery-stock": [[], ["piezas-m4-electrico"], ["p:crosse/5786-krytac-adjustable-battery-stock-for-trident-m4-series", "b:krytac-m4-ar15-battery-stock"]],
  "amoeba-s1-striker-power-spring-bolt-upgraded-version": [["ares-striker-as01", "amoeba-striker-as-01-bolt-action-sniper-rifle"], ["piezas-striker"], ["a:s1-striker-power-spring-bolt-upgraded-version-106249", "p:cylindre-sniper/5579-ares-bolt-upgrade-pour-ares-striker-s1", "r:accessories-conversion-kits-other-ares-compact-power-spring-bolt-for-ares-amoeba-striker-s1-sniper-rifle-upgraded-version"]],
  "krytac-trident-mk2-upper-receiver-assembly": [[], ["piezas-m4-electrico"], ["a:trident-mk2-upper-receiver-assembly-106574", "p:corps-pieces-aeg/5696-krytac-upper-complet-mk2-trident-pour-m4-aeg"]],
  "krytac-m4-magazine-release": [[], ["piezas-m4-electrico"], ["a:m4-magazine-release-106582", "r:parts-original-parts-krytac-krytac-m4-magazine-release", "b:krytac-150rnd-m4-mid-cap-magazine"]],
  "action-army-magazin-vsr-10-50rds": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:magazin-vsr-10-50rds-106766", "p:chargeur-sniper/7615-action-army-chargeur-vsr-10-50rds"]],
  "g-g-magazin-m4-midcap-metal-125rds-grey": [[], ["piezas-m4-electrico"], ["a:magazin-m4-midcap-metal-125rds-grey-106774", "p:chargeur-aeg/8637-gg-chargeur-metal-125-billes-pour-m4-gris"]],
  "amoeba-striker-cpsb-stainless-piston": [["ares-striker-as01", "amoeba-striker-as-01-bolt-action-sniper-rifle"], ["piezas-striker"], ["a:striker-cpsb-stainless-piston-106792", "p:piston-sniper/5439-ares-piston-cnc-renforce-pour-ares-amoeba-striker"]],
  "prometheus-perfect-tappet-plate-new-ver-2": [[], ["piezas-gearbox-v2"], ["a:perfect-tappet-plate-new-ver-2-106935", "p:tappet-plate-aeg/5922-prometheus-perfect-tappet-plate-pour-gearbox-aeg-version-2", "r:accessories-aeg-misc-gearbox-parts-prometheus-perfect-tappet-plate-for-tokyo-marui-aeg-version-2-gearbox"]],
  "prometheus-perfect-tappet-plate-ver-3": [[], ["piezas-gearbox-v3"], ["a:perfect-tappet-plate-ver-3-106936", "r:accessories-aeg-misc-gearbox-parts-prometheus-perfect-tappet-plate-for-tokyo-marui-aeg-version-3-gearbox", "b:laylax-prometheus-tappet-plate-perfect-ver-3"]],
  "action-army-drum-magazine-aap01-gbb-350rds": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:drum-magazine-aap01-gbb-350rds-120466", "p:chargeur-gbb/36362-aac-chargeur-gaz-drum-350-billes-pour-gbb-aap-01-assassin"]],
  "polarstar-ugs-type-1-hpa-w-r3-buttstock": [[], ["piezas-m4-electrico"], ["a:ugs-type-1-hpa-w-r3-buttstock-110069", "p:alimentation-co2/11357-polarstar-ugs-hpa-version-gp-r3-m4-avec-crosse"]],
  "polarstar-ugs-type-2-12g-co2-milspec": [[], ["piezas-m4-electrico"], ["a:ugs-type-2-12g-co2-milspec-110073", "p:alimentation-co2/12790-polarstar-ugs-type-2-12g-co2-milspec-version-m4-tokyo-marui"]],
  "polarstar-cgs-type-2-12g-co2": [[], ["piezas-m4-electrico"], ["a:cgs-type-2-12g-co2-110076", "p:alimentation-co2/16148-polarstar-cgs-type-2-12g-co2-milspec-version-m4-tokyo-marui"]],
  "g-g-drum-mag-mp5-1500rds": [["jing-gong-jg-mp5a4", "cyma-cm-041-mp5"], ["piezas-mp5"], ["a:drum-mag-mp5-1500rds-109008", "p:chargeur-aeg/11146-gg-chargeur-drum-1500-billes-pour-mp5"]],
  "g-g-drum-mag-m4-2300rds": [[], ["piezas-m4-electrico"], ["a:drum-mag-m4-2300rds-109015", "p:chargeur-aeg/12156-gg-chargeur-drum-hi-cap-2300-billes-pour-m4", "r:g-g-2300rds-drum-magazine-for-m4-m16-series-airsoft-aeg-rifle-black"]],
  "g-g-drum-mag-m4-auto-winding-2300rds": [[], ["piezas-m4-electrico"], ["a:drum-mag-m4-auto-winding-2300rds-109016", "r:g-g-2300rds-auto-winding-drum-magazine-for-m4-m16-series-airsoft-aeg-rifle-black"]],
  "pts-syndicate-pts-enhanced-polymer-magazine-150rds-2023-update": [[], ["piezas-m4-electrico"], ["a:pts-enhanced-polymer-magazine-150rds-2023-update-120727", "p:chargeur-aeg/34148-pts-chargeur-150-coups-epm-pour-aeg-m4-nouvelle-version-noir"]],
  "g-g-v2-gearbox-shell-8mm-g2-enhanced": [[], ["piezas-gearbox-v2"], ["a:v2-gearbox-shell-8mm-g2-enhanced-109097", "p:gearbox-aeg/10423-gg-coques-gearbox-v2-8mm-g2"]],
  "glock-magazine-for-glock-g42-metal-version-gbb": [["umarex-vfc-glock-17-gen-5", "tokyo-marui-glock-17-gen-4"], ["piezas-glock"], ["a:magazine-for-glock-g42-metal-version-gbb-110194", "p:chargeur-gbb/53061-glock-chargeur-10-billes-gaz-pour-glock-42"]],
  "glock-magazine-for-glock-g17-gen-4-metal-version-gbb": [[], ["piezas-glock"], ["a:magazine-for-glock-g17-gen-4-metal-version-gbb-110196", "p:chargeur-gbb/48690-glock-chargeur-23-billes-gaz-pour-glock-17-gen3-gen4"]],
  "maple-leaf-vsr-10-upgrade-cylinder-set-m145-for-zero-trigger-box": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:vsr-10-upgrade-cylinder-set-m145-for-zero-trigger-box-120791", "r:maple-leaf-cylinder-trigger-upgrade-set-for-tokyo-marui-vsr-10-zero-resistance"]],
  "maple-leaf-vsr-10-upgrade-cylinder-set-m165-for-zero-trigger-box": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:vsr-10-upgrade-cylinder-set-m165-for-zero-trigger-box-120792", "r:maple-leaf-cylinder-trigger-upgrade-set-for-tokyo-marui-vsr-10-zero-resistance"]],
  "glock-magazine-for-glock-g17-deluxe-34-gen-4-deluxe-co2-25rds": [["umarex-vfc-glock-17-gen-5", "tokyo-marui-glock-17-gen-4"], ["piezas-glock"], ["a:magazine-for-glock-g17-deluxe-34-gen-4-deluxe-co2-25rds-110210", "p:chargeur-gbb/53066-glock-chargeur-25-billes-co2-pour-glock-17-34-gen4"]],
  "kpp-arm-for-hop-up-flat-vsr-10": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:arm-for-hop-up-flat-vsr-10-121139", "p:bloc-hop-up-snipers/45758-kpp-arm-pour-hop-up-flat-vsr-10"]],
  "kpp-gasket-short-piston-90-for-vsr-10": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:gasket-short-piston-900-for-vsr-10-121158", "p:piston-sniper/39345-kpp-gasket-short-piston-90-degres-pour-vsr-10"]],
  "g-g-magazin-arp-9-hicap-330rds": [["g-g-arp-9", "g-g-arp-9-2-0"], ["piezas-arp9"], ["a:magazin-arp-9-hicap-330rds-107132", "p:chargeur-aeg/6002-gg-chargeur-300-billes-pour-arp9"]],
  "g-g-magazin-arp-9-lowcap-60rds": [["g-g-arp-9", "g-g-arp-9-2-0"], ["piezas-arp9"], ["a:magazin-arp-9-lowcap-60rds-107135", "p:chargeur-aeg/6001-gg-chargeur-60-billes-pour-arp9"]],
  "gate-quantum-trigger-1a1-for-aster-v2": [[], ["piezas-gearbox-v2"], ["a:quantum-trigger-1a1-for-aster-v2-110269", "r:gate-quantum-trigger-1a1-for-aster-v2-red"]],
  "glock-magazine-for-glock-g45-gbb-metal-version-22rds": [["umarex-vfc-glock-17-gen-5"], ["piezas-glock"], ["a:magazine-for-glock-g45-gbb-metal-version-22rds-110357", "p:chargeur-gbb/48957-glock-chargeur-22-billes-gaz-pour-glock-45-gen5"]],
  "pss-vsr-10-re-zero-trigger-with-high-pressure-zero-piston": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:pss-vsr-10-re-zero-trigger-with-high-pressure-zero-piston-121394", "r:laylax-pss-zero-trigger-w-high-pressure-zero-piston-for-tokyo-marui-vsr-10-sniper-rifle"]],
  "krytac-trident-m4-buffer-tube-assembly": [[], ["piezas-m4-electrico"], ["a:trident-m4-buffer-tube-assembly-110383", "p:tube-de-crosse-aeg/22629-krytac-tube-de-crosse-trident-m4", "r:parts-original-parts-krytac-krytac-trident-m4-buffer-tube-assembly"]],
  "krytac-kriss-vector-aeg-battery-extended-cap": [["krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:kriss-vector-aeg-battery-extended-cap-109260", "p:crosse/11463-krytac-extension-de-batterie-pour-kriss-vector"]],
  "krytac-kriss-vector-folding-stock-assembly": [["krytac-kriss-vector-gbb", "krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:kriss-vector-folding-stock-assembly-109261", "p:crosse/10775-krytac-crosse-pliable-pour-kriss-vector", "r:fcw-krytac-kriss-vector-gbb-aeg-tdi-folding-stock"]],
  "krytac-gearbox-screw-kit": [[], ["piezas-gearbox-v2"], ["a:gearbox-screw-kit-109267", "p:gearbox-aeg/10803-krytac-set-de-vis-pour-gearbox-v2-krytac"]],
  "action-army-aap01-rail-set": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:aap01-rail-set-110419", "p:externe-gbb/13191-aac-set-de-deux-rails-pour-aap-01"]],
  "action-army-aap01-ris-rear-mount": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:aap01-ris-rear-mount-110420", "p:externe-gbb/13188-aac-montage-arriere-pour-aap-01"]],
  "laylax-l-a-s-kriss-vector-strike-knuckle-guard-advanced-grip": [["krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:l.a.s.-kriss-vector-strike-knuckle-guard-advanced-grip-109288", "p:poignee-avant/10159-laylax-kit-las-advanced-grip-knuckle-guard-pour-kriss-vector"]],
  "action-army-aap01-thumb-stopper": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:aap01-thumb-stopper-110421", "p:externe-gbb/13194-aac-thumb-stopper-pour-aap-01-noir"]],
  "action-army-aap01-cnc-charging-handle-type-1": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:aap01-cnc-charging-handle-type-1-110422", "p:externe-gbb/13199-aac-charging-handle-type-1-pour-aap-01-rouge", "r:action-army-aap-01-cnc-charging-handle-type-1-red", "p:externe-gbb/13197-aac-charging-handle-type-1-pour-aap-01-noir"]],
  "action-army-aap01-cnc-charging-ring": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:aap01-cnc-charging-ring-110423", "p:externe-gbb/13362-aac-charging-ring-noir-pour-aap-01"]],
  "action-army-6-03-barrel-500mm-for-marui-vsr-10": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:6.03-barrel-500mm-for-marui-vsr-10-108296", "p:canon-interne-sniper/8460-action-army-aac-canon-de-precision-603-pour-vsr-10-500mm"]],
  "amomax-paddle-holster-fur-we-kjw-tm-hi-capa": [["tokyo-marui-hi-capa-5-1", "tokyo-marui-hi-capa-4-3"], ["piezas-hi-capa"], ["a:paddle-holster-fuer-we-kjw-tm-hi-capa-109302", "p:holster/8503-amomax-holster-gen2-pour-hi-capa"]],
  "action-army-6-03-barrel-550mm-for-marui-vsr-10": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:6.03-barrel-550mm-for-marui-vsr-10-108298", "p:canon-interne-sniper/8461-action-army-aac-canon-de-precision-603-pour-vsr-10-550mm"]],
  "ares-345mm-m-lok-handguard-set": [[], ["piezas-m4-electrico"], ["a:345mm-m-lok-handguard-set-108314", "p:gardemain-ris/7187-ares-garde-main-345mm-pour-systeme-m-lok-noir"]],
  "ares-233mm-m-lok-handguard-set": [[], ["piezas-m4-electrico"], ["a:233mm-m-lok-handguard-set-108316", "p:gardemain-ris/7183-ares-garde-main-233mm-pour-systeme-m-lok-noir"]],
  "ares-145mm-m-lok-handguard-set": [[], ["piezas-m4-electrico"], ["a:145mm-m-lok-handguard-set-108318", "p:gardemain-ris/7179-ares-garde-main-145mm-pour-systeme-m-lok-noir"]],
  "maple-leaf-mlc-s1-tactical-stock-for-vsr-10": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:mlc-s1-tactical-stock-for-vsr-10-109396", "r:maple-leaf-mlc-s1-rifle-stock-for-vsr-10-series-tan"]],
  "amoeba-magazin-s2-s3-striker-sniper-rifle-45rds-short": [["ares-striker-as01", "amoeba-striker-as-01-bolt-action-sniper-rifle"], ["piezas-striker"], ["a:magazin-s2-s3-striker-sniper-rifle-45rds-short-109420", "p:chargeur-sniper/11750-ares-amoeba-chargeur-mini-45-billes-pour-striker-s2-s3-noir"]],
  "heckler-koch-magazin-h-k-mp7-gbr-40rds": [["vfc-mp7-gbbr"], ["piezas-mp7"], ["a:magazin-h-k-mp7-gbr-40rds-121674", "p:chargeur-gbbr/3915-umarex-vfc-chargeur-gaz-40bbs-pour-mp7a1-gbbr"]],
  "heckler-koch-magazin-h-k-mp7a1-midcap-120rds": [["vfc-mp7-gbbr"], ["piezas-mp7"], ["a:magazin-h-k-mp7a1-midcap-120rds-121675", "p:chargeur-aeg/9663-umarex-chargeur-120-billes-pour-mp7a1-aeg"]],
  "heckler-koch-magazin-h-k-usp-p8a1-metal-version-gbb": [["tokyo-marui-usp"], [], ["a:magazin-h-k-usp-p8a1-metal-version-gbb-121677", "p:chargeur-gbb/6807-umarex-chargeur-gaz-pour-usp-p8a1"]],
  "heckler-koch-magazin-h-k-usp-compact-metal-version-gbb-22rds": [["tokyo-marui-usp"], [], ["a:magazin-h-k-usp-compact-metal-version-gbb-22rds-121678", "p:chargeur-gbb/4967-umarex-chargeur-gaz-25-bbs-pour-hk-usp-compact"]],
  "aw-custom-drum-mag-ne-series-1911-gbb-350rds": [["we-m1911"], ["piezas-1911"], ["a:drum-mag-ne-series-1911-gbb-350rds-109503", "p:chargeur-gbb/13734-aw-custom-chargeur-gaz-350-billes-noir-pour-1911"]],
  "maple-leaf-vsr-10-upgrade-stainless-steel-cylinder-head-for-vfc-m40a3": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:vsr-10-upgrade-stainless-steel-cylinder-head-for-vfc-m40a3-107425", "r:maple-leaf-cnc-stainless-steel-high-flow-cylinder-head-for-vsr-10-series"]],
  "tti-airsoft-aap01-type-a-compensator-14mm-ccw": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:aap01-type-a-compensator-14mm-ccw-121806", "p:externe-gbb/45771-tti-aap01-compensateur-type-a-14mm-ccw-noir"]],
  "maple-leaf-whisper-vsr-10-bull-barrel-spacer": [["tokyo-marui-vsr-10-g-spec"], ["piezas-vsr-10"], ["a:whisper-vsr-10-bull-barrel-spacer-107429", "r:maple-leaf-tokyo-marui-vsr-10-g-spec-whisper-bull-barrel-spacer"]],
  "maple-leaf-vsr-10-enlarged-magazine-catch-set": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:vsr-10-enlarged-magazine-catch-set-107436", "r:maple-leaf-enlarged-magazine-catch-set-for-vsr-10-snipe-rifle"]],
  "lct-ak-upper-rail-system": [[], ["piezas-ak"], ["a:ak-upper-rail-system-110593", "r:parts-original-parts-lct-lct-ak-upper-rail-system-pk-213"]],
  "maple-leaf-adjustment-lever-gbb-glock-m1911-hi-capa": [["tokyo-marui-hi-capa-5-1", "tokyo-marui-hi-capa-4-3", "umarex-vfc-glock-17-gen-5", "tokyo-marui-glock-17-gen-4"], ["piezas-glock", "piezas-hi-capa"], ["a:adjustment-lever-gbb-glock-m1911-hi-capa-107448", "r:maple-leaf-adjustment-lever-for-glock-m1911-hi-capa-gbb-pistol"]],
  "retro-arms-cnc-gearbox-v2-8mm-qsc": [[], ["piezas-gearbox-v2"], ["a:cnc-gearbox-v2-8mm-qsc-109550", "p:gearbox-aeg/10201-retroarms-gearbox-cnc-v2-qsc-8mm"]],
  "retro-arms-cnc-gearbox-v3-ak-8mm-qsc": [[], ["piezas-ak", "piezas-gearbox-v3"], ["a:cnc-gearbox-v3-ak-8mm-qsc-109552", "p:gearbox-aeg/11156-retroarms-gearbox-cnc-v3-qsc-8mm-pour-ak"]],
  "retro-arms-cnc-gearbox-m249-pkm-8mm-qsc": [[], ["piezas-m249"], ["a:cnc-gearbox-m249-pkm-8mm-qsc-109553", "p:gearbox-aeg/9450-retroarms-gearbox-cnc-m249-pkm-qsc-8mm"]],
  "retro-arms-cnc-trigger-ar15-a": [[], ["piezas-m4-electrico"], ["a:cnc-trigger-ar15-a-109559", "p:detente-aeg/61386-retro-arms-detente-cnc-type-a-pour-m4-aeg-argent"]],
  "action-army-aap01-folding-stock": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:aap01-folding-stock-110611", "p:kit-de-conversion-gbb/13607-aac-crosse-tactique-pliable-pour-aap-01-assassin", "r:action-army-aap-01-folding-stock", "b:action-army-folding-stock-kit-for-aap-01-gbb-pistols"]],
  "retro-arms-cnc-trigger-ak-a": [[], ["piezas-ak"], ["a:cnc-trigger-ak-a-109560", "p:detente-aeg/21894-retroarms-detente-cnc-noire-pour-ak-aeg-8596308064667"]],
  "retro-arms-cnc-hop-up-chamber-ak": [[], ["piezas-ak"], ["a:cnc-hop-up-chamber-ak-109563", "p:bloc-hop-up-aeg/11818-retroarms-chambre-hop-up-cnc-pour-ak"]],
  "airtech-studios-advanced-r-hop-arm-for-prowin": [[], ["piezas-m4-electrico"], ["p:bloc-hop-up-aeg/12659-airtech-studios-bras-dappui-r-hop-pour-bloc-prowin-m4-859188181342", "r:airtech-studios-ara-advanced-r-hop-arm-for-prowin-m4-rotary-hop-up-chamber"]],
  "action-army-amoeba-as02-loading-indicator": [["amoeba-striker-as-02-bolt-action-sniper-rifle"], ["piezas-striker"], ["a:amoeba-as02-loading-indicator-109591", "p:chargeur-sniper/38223-action-army-ares-as02-as03-loading-indicator"]],
  "airtech-studios-ibs-inner-barrel-stabilizer-g-g-arp9-556": [["g-g-arp-9", "g-g-arp-9-2-0"], ["piezas-arp9"], ["a:ibs-inner-barrel-stabilizer-g-g-arp9-556-110645", "p:canon-precision-aeg/12632-airtech-studios-stabilisateur-de-canon-interne-ibs-pour-arp9-556-859188181199"]],
  "airtech-studios-ibs-inner-barrel-stabilizer-g-g-srs-7-inch": [["silverback-srs-a2-m2"], ["piezas-srs-hti"], ["a:ibs-inner-barrel-stabilizer-g-g-srs-7-inch-110649", "p:canon-precision-aeg/12650-airtech-studios-stabilisateur-de-canon-interne-ibs-pour-gg-srs-7inch-cqb-859188181267"]],
  "airtech-studios-ibs-inner-barrel-stabilizer-krytac-kriss-vector": [["krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:ibs-inner-barrel-stabilizer-krytac-kriss-vector-110653", "r:airtech-studios-ibs-inner-barrel-stabilizer-for-krytac-kriss-vector"]],
  "amoeba-s1-striker-fluted-outer-barrel-long": [["ares-striker-as01", "amoeba-striker-as-01-bolt-action-sniper-rifle"], ["piezas-striker"], ["a:s1-striker-fluted-outer-barrel-long-107564", "p:cache-flamme-sniper/7857-ares-outer-barrel-flutte-long-pour-amoeba-striker"]],
  "action-army-vsr-10-t10-twisted-outer-barrel-short": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:vsr-10-t10-twisted-outer-barrel-short-108585", "p:cache-flamme-sniper/15197-action-army-aac-canon-twisted-court-pour-vsr-10"]],
  "g-g-v3-gearbox-shell-8mm": [[], ["piezas-gearbox-v3"], ["a:v3-gearbox-shell-8mm-107575", "p:gearbox-aeg/9035-gg-coques-gearbox-v3-8mm"]],
  "krytac-kriss-vector-selector-board-assembly": [["krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:kriss-vector-selector-board-assembly-107587", "p:mosfet-aeg/8392-krytac-trigger-board-pour-kriss-vector"]],
  "action-army-twisted-cylinder-kit-for-vsr-10-t10": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:twisted-cylinder-kit-for-vsr-10-t10-108603", "p:guide-ressort-sniper/9604-action-army-kit-cylindre-twiste-pour-aac-t10-vsr-10"]],
  "krytac-kriss-vector-trigger-cover": [["krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:kriss-vector-trigger-cover-107589", "p:corps-pieces-aeg/8378-krytac-pontet-pour-detente-kriss-vector", "r:prometheus-custom-adjustable-trigger-for-krytac-kriss-vector-aeg-series-black"]],
  "krytac-kriss-vector-ejection-port-assembly": [["krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:kriss-vector-ejection-port-assembly-107591", "p:corps-pieces-aeg/8394-krytac-trappe-dejection-pour-kriss-vector"]],
  "airtech-studios-ssu-stock-stabilizer-unit-scorpion-evo-3-a1": [["asg-cz-scorpion-evo-3-a1"], ["piezas-scorpion-evo"], ["a:ssu-stock-stabilizer-unit-scorpion-evo-3-a1-108609", "b:airtech-studios-stock-butt-stabilizer-unit-for-asg-scorpion-evo-3-a1"]],
  "krytac-kriss-vector-tappet-plate": [["krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:kriss-vector-tappet-plate-107596", "p:tappet-plate-aeg/7536-krytac-kriss-vector-tappet-plate", "r:krytac-kriss-vector-tappet-plate-aeg"]],
  "amoeba-striker-series-multi-adjust-tactical-stock": [["ares-striker-as01", "amoeba-striker-as-01-bolt-action-sniper-rifle"], ["piezas-striker"], ["a:striker-series-multi-adjust-tactical-stock-109679", "p:crosse/12253-ares-corps-avec-crosse-tactique-integree-pour-ares-striker", "r:ares-striker-multi-adjust-tactical-stock-for-amoeba-striker-series-black"]],
  "krytac-kriss-vector-nozzle": [["krytac-kriss-vector-gbb"], ["piezas-kriss-vector"], ["a:kriss-vector-nozzle-107599", "p:nozzle-aeg/8391-krytac-nozzle-pour-kriss-vector", "r:krytac-kriss-vector-gbb-nozzle-original-part-ktp-ka243-12a", "b:krytac-complete-loading-nozzle-assembly-for-kriss-r-vector-gbb"]],
  "krytac-kriss-vector-disconnector-assembly": [["krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:kriss-vector-disconnector-assembly-107601", "r:krytac-kriss-vector-disconnector-assembly-aeg"]],
  "krytac-kriss-vector-anti-reverse-latch": [["krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:kriss-vector-anti-reverse-latch-107602", "r:krytac-kriss-vector-anit-reverse-latch-aeg"]],
  "krytac-kriss-vector-anti-sector-gear-reverse-lever": [["krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:kriss-vector-anti-sector-gear-reverse-lever-107603", "r:krytac-kriss-vector-anit-sector-gear-reverse-lever-asgpl-assembly-aeg"]],
  "prometheus-6-00-97mm-power-barrel-for-umarex-g17": [["umarex-vfc-glock-17-gen-5"], ["piezas-glock"], ["a:6.00-97mm-power-barrel-for-umarex-g17-109698", "p:canon-precision-gbb/11829-prometheus-canon-600mm-power-barrel-pour-gbb-97mm"]],
  "prometheus-6-00-85mm-power-barrel-for-umarex-g19": [["umarex-vfc-glock-17-gen-5"], ["piezas-glock"], ["a:6.00-85mm-power-barrel-for-umarex-g19-109699", "p:canon-precision-gbb/11828-prometheus-canon-600mm-power-barrel-pour-gbb-85mm"]],
  "krytac-kriss-vector-hopup-assembly": [["krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:kriss-vector-hopup-assembly-107608", "p:bloc-hop-up-aeg/8376-krytac-bloc-hop-up-pour-kriss-vector"]],
  "krytac-kriss-vector-30k-high-torque-motor-short": [["krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:kriss-vector-30k-high-torque-motor-short-107609", "r:krytac-kriss-vector-brushless-motor-30k-cnc-short"]],
  "g-g-drum-mag-arp-9-1500rds": [["g-g-arp-9", "g-g-arp-9-2-0"], ["piezas-arp9"], ["a:drum-mag-arp-9-1500rds-107657", "p:chargeur-aeg/6389-gg-chargeur-drum-1500-billes-pour-arp9"]],
  "g-g-magazin-arp-9-lowcap-60rds-with-dummy-rounds": [["g-g-arp-9", "g-g-arp-9-2-0"], ["piezas-arp9"], ["a:magazin-arp-9-lowcap-60rds-with-dummy-rounds-109765", "p:chargeur-aeg/10903-gg-chargeur-60-billes-effet-balles-pour-arp9"]],
  "g-g-magazin-arp-9-realcap-30rds": [["g-g-arp-9", "g-g-arp-9-2-0"], ["piezas-arp9"], ["a:magazin-arp-9-realcap-30rds-107669", "p:chargeur-aeg/7046-gg-chargeur-30-billes-pour-arp9"]],
  "airtech-studios-beu-battery-extension-unit-arp9-arp556": [["g-g-arp-9", "g-g-arp-9-2-0"], ["piezas-arp9"], ["a:beu-battery-extension-unit-arp9-arp556-107670", "r:accessories-grips-and-stocks-aeg-airtech-studios-beutm-battery-extension-unit-for-g-g-arp9-arp556-series-black", "b:airtech-studios-beu-battery-extension-unit-for-arp9-556"]],
  "ares-super-high-torque-slim-motor-ak": [[], ["piezas-ak"], ["a:super-high-torque-slim-motor-ak-107697", "p:moteur-aeg/98063-ares-moteur-pour-ak-super-high-torque-slim-axe-court", "r:accessories-aeg-motors-ares-super-high-torque-slim-ak-aeg-motor"]],
  "maple-leaf-adjustment-lever-vfc-hk45ct": [["umarex-vfc-hk45-compact-tactical"], [], ["a:adjustment-lever-vfc-hk45ct-108741", "r:maple-leaf-adjustment-lever-w-i-key-for-sig-sauer-p320-vfc-hk45ct-usp-gbb-hop-up-chamber"]],
  "polarstar-fusion-engine-hpa-drop-in-kit-v2-gen-3-m4-m16": [[], ["piezas-m4-electrico"], ["a:fusion-engine-hpa-drop-in-kit-v2-gen-3-m4-m16-107791", "p:systemes-hpa/3839-polarstar-fusion-engine-m4"]],
  "e-c-magazine-m4-hicap-300rds": [[], ["piezas-m4-electrico"], ["a:magazine-m4-hicap-300rds-110909", "r:e-c-300rds-hi-cap-magazine-for-m4-m16-aeg"]],
  "polarstar-f2-hpa-conversion-kit-v2-m4": [[], ["piezas-gearbox-v2", "piezas-m4-electrico"], ["a:f2-hpa-conversion-kit-v2-m4-107794", "p:systemes-hpa/6045-polarstar-f2-m4"]],
  "polarstar-f2-hpa-conversion-kit-m249": [[], ["piezas-m249"], ["a:f2-hpa-conversion-kit-m249-107795", "p:systemes-hpa/6061-polarstar-f2-m249", "b:polarstar-airsoft-f2-tm-hpa-engine-conversion-kit"]],
  "polarstar-fusion-engine-nozzle-mp5": [[], ["piezas-mp5"], ["a:fusion-engine-nozzle-mp5-107798", "p:nozzle-hpa/1811-polarstar-fusion-engine-mp5-nozzle-argent"]],
  "polarstar-fusion-engine-nozzle-g36": [["jing-gong-jg-g36c"], [], ["a:fusion-engine-nozzle-g36-107799", "p:nozzle-hpa/1799-polarstar-fusion-engine-g36-nozzle-or"]],
  "ares-drum-mag-m4-2150rds": [[], ["piezas-m4-electrico"], ["a:drum-mag-m4-2150rds-110920", "r:ares-ar-style-2150rds-drum-magazine-for-ares-m4-m16-aeg-bk"]],
  "polarstar-fusion-engine-nozzle-m249": [[], ["piezas-m249"], ["a:fusion-engine-nozzle-m249-107800", "p:nozzle-hpa/2166-polarstar-fusion-engine-ca-m249-nozzle-rouge"]],
  "maple-leaf-vsr-10-cnc-zero-trigger-box-gen-3": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:vsr-10-cnc-zero-trigger-box-gen-3-109907", "r:maple-leaf-vsr-10-hen-li-hai-90-degree-zero-trigger-w-dual-stage-trigger-set-gen-3-cnc"]],
  "pts-syndicate-pts-epg-c-m4-grip-aeg": [[], ["piezas-m4-electrico"], ["a:pts-epg-c-m4-grip-aeg-107812", "p:poignee-moteur-aeg/4168-pts-poignee-moteur-epg-c-pour-aeg-m4-de", "r:accessories-grips-and-stocks-aeg-pts-epg-c-m4-grip-aeg-bk", "b:pts-syndicate-epg-c-enhanced-polymer-m4-aeg-grip"]],
  "action-army-aap01-tm-g18c-cnc-steel-hammer": [["action-army-aap-01-assassin", "tokyo-marui-glock-18c"], ["piezas-aap-01", "piezas-glock"], ["a:aap01-tm-g18c-cnc-steel-hammer-110939", "p:marteau-gbb/13200-aac-marteau-en-acier-cnc-pour-aap-01-et-g18-marui"]],
  "maple-leaf-vsr-10-twisted-hollow-bolt-handle-with-end-cap-for-right-hand": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:vsr-10-twisted-hollow-bolt-handle-with-end-cap-for-right-hand-109912", "r:maple-leaf-hollow-twisted-bolt-handle-right-handed-for-tokyo-marui-vsr-10"]],
  "maple-leaf-vsr-10-twisted-hollow-bolt-handle-knob-for-right-hand": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:vsr-10-twisted-hollow-bolt-handle-knob-for-right-hand-109916", "r:maple-leaf-hollow-twisted-bolt-handle-right-handed-for-tokyo-marui-vsr-10"]],
  "maple-leaf-vsr-10-bolt-handle-base-for-right-hand": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:vsr-10-bolt-handle-base-for-right-hand-109918", "r:maple-leaf-full-steel-enlarge-bolt-handle-for-vsr-10-series-right-hand-type"]],
  "pts-syndicate-epm-1-enhanced-polymer-magazine-one-250rds": [[], ["piezas-m4-electrico"], ["a:epm-1-enhanced-polymer-magazine-one-250rds-111044", "p:chargeur-aeg/69551-pts-chargeur-epm1-rx-pour-aeg-m4-noir"]],
  "prometheus-wide-use-metal-chamber-g-g-krytac": [[], ["piezas-m4-electrico"], ["p:bloc-hop-up-aeg/6747-prometheus-bloc-hop-up-a-molette-pour-aeg", "r:accessories-aeg-hop-up-related-parts-prometheus-wide-use-metal-chamber-for-g-g-krytac-m4-aeg-series"]],
  "g-g-magazin-m4-ssg-1-midcap-105rds": [[], ["piezas-m4-electrico"], ["a:magazin-m4-ssg-1-midcap-105rds-111106", "p:chargeur-aeg/13702-gg-chargeur-mid-cap-105-billes-ssg-1-m4"]],
  "prometheus-aero-cylinder-head-nozzle-for-krytac-m4": [[], ["piezas-m4-electrico"], ["a:aero-cylinder-head-nozzle-for-krytac-m4-107956", "r:accessories-aeg-cylinders-pistons-prometheus-sealing-nozzle-aero-cylinder-head-for-krytac-m4-series"]],
  "point-hop-up-chamber-for-ak-series-cnc": [[], ["piezas-ak"], ["a:hop-up-chamber-for-ak-series-cnc-108939", "p:bloc-hop-up-aeg/9260-point-bloc-hop-up-cnc-pour-ak-aeg"]],
  "perun-clicker-for-perun-v2-hybrid": [[], ["piezas-gearbox-v2"], ["a:clicker-for-perun-v2-hybrid-123448", "p:mosfet-aeg/47123-perun-v2-hybrid-clicker"]],
  "action-army-aap01-hop-up-chamber": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:aap01-hop-up-chamber-111174", "p:bloc-hop-up-gbb/13606-aac-bloc-hop-up-performance-pour-aap-01-assassin"]],
  "ares-efcs-unit-m4-rear-wire": [[], ["piezas-m4-electrico"], ["a:efcs-unit-m4-rear-wire-111230", "r:accessories-aeg-misc-gearbox-parts-ares-new-electronic-circuit-unit-for-for-ares-m4-series-rear-wire"]],
  "gate-quantum-trigger-1e1-for-aster-v2": [[], ["piezas-gearbox-v2"], ["a:quantum-trigger-1e1-for-aster-v2-111261", "r:gate-quantum-trigger-1e1-for-aster-v2-black"]],
  "blackhawk-t-series-l3d-duty-holster-for-glock-g17-19-22-23-31-32-47-tlr-7-8": [["umarex-vfc-glock-17-gen-5", "tokyo-marui-glock-17-gen-4"], ["piezas-glock"], ["a:t-series-l3d-duty-holster-for-glock-g17-19-22-23-31-32-47-tlr-7-8-111379", "p:holster/73870-blackhawk-holster-t-series-l3d-rds-pour-glock-17-19-22-23-31-32-47-tlr-7-8-gaucher"]],
  "maple-leaf-mr-hop-up-rubber-85-silicone-for-vsr-gbb": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:mr.-hop-up-rubber-850-silicone-for-vsr-gbb-111608", "r:maple-leaf-mr-silicone-hop-bucking-85-degree-for-gbb-pistol-tokyo-marui-vsr-10-series-black"]],
  "action-army-aap01-extended-mag-release": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:aap01-extended-mag-release-111870", "p:externe-gbb/18360-aac-extended-mag-release-pour-aap-01-noir"]],
  "retro-arms-cnc-gearbox-v2-8mm-qsc-for-vfc": [[], ["piezas-gearbox-v2"], ["a:cnc-gearbox-v2-8mm-qsc-for-vfc-111896", "p:gearbox-aeg/10707-retroarms-gearbox-cnc-v2-qsc-8mm-pour-vfc"]],
  "krytac-trident-m4-pdw-outer-barrel-assembly": [[], ["piezas-m4-electrico"], ["a:trident-m4-pdw-outer-barrel-assembly-112299", "p:canon-externe-aeg/24906-krytac-canon-externe-trident-m4-pdw", "r:parts-original-parts-krytac-krytac-trident-m4-pdw-outer-barrel-assembly"]],
  "jefftron-leviathan-m4-bolt-catch": [[], ["piezas-m4-electrico"], ["a:leviathan-m4-bolt-catch-112520", "p:corps-pieces-aeg/21896-jefftron-m4-bolt-catch-micro-switch-0750122152254"]],
  "pdi-6-01mm-vsr-10-barrel-303mm": [["tokyo-marui-vsr-10-g-spec"], ["piezas-vsr-10"], ["a:6.01mm-vsr-10-barrel-303mm-112539", "r:accessories-precision-barrels-sniper-classic-rifle-pdi-01-6-01mm-precision-barrel-for-marui-vsr-10-303mm"]],
  "pdi-6-01mm-vsr-10-barrel-554mm": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:6.01mm-vsr-10-barrel-554mm-112544", "r:accessories-precision-barrels-sniper-classic-rifle-pdi-01-6-01mm-precision-barrel-for-marui-vsr-10-554mm"]],
  "pdi-w-hold-chamber-packing-for-vsr-10-gbb-50-degree": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:w-hold-chamber-packing-for-vsr-10-gbb-50-degree-112572", "p:joint-hop-up-gbb/4641-pdi-joint-hop-up-en-w-50-degree-pour-tm-vsr-10-gbb"]],
  "pdi-w-hold-chamber-packing-for-vsr-10-gbb-70-degree": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:w-hold-chamber-packing-for-vsr-10-gbb-70-degree-112573", "p:joint-hop-up-gbb/24913-pdi-joint-hop-up-en-w-70-degree-pour-tm-vsr-10-gbb"]],
  "retro-arms-cnc-receiver-ar-15-skeletonized-c": [[], ["piezas-m4-electrico"], ["a:cnc-receiver-ar-15-skeletonized-c-112585", "p:corps-pieces-aeg/10799-retroarms-corps-cnc-skeleton-pour-aeg-m4-type-c"]],
  "retro-arms-cnc-tappet-plate-v3-pom": [[], ["piezas-gearbox-v3"], ["a:cnc-tappet-plate-v3-pom-112589", "p:tappet-plate-aeg/10705-retroarms-tappet-plate-cnc-pour-gearbox-v3"]],
  "mancraft-o-ring-set-sdik-vsr-10": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:o-ring-set-sdik-vsr-10-112816", "p:pieces-hpa/11242-mancraft-kit-joints-pour-sdik-vsr"]],
  "mancraft-sdik-srs-silverback-pull-version": [["silverback-srs-a2-m2"], ["piezas-srs-hti"], ["a:sdik-srs-silverback-pull-version-112826", "p:systemes-hpa/10823-mancraft-sdik-conversion-kit-pour-silverback-srs-version-pull"]],
  "mancraft-sdik-l96-well-stardard": [["well-mb4401-l96"], [], ["a:sdik-l96-well-stardard-112830", "p:systemes-hpa/10808-mancraft-sdik-conversion-kit-pour-well-l96"]],
  "mancraft-sdik-vsr-10-tm-standard": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:sdik-vsr-10-tm-standard-112831", "p:systemes-hpa/10809-mancraft-sdik-conversion-kit-pour-tokyo-marui-vsr-10"]],
  "mancraft-pdik-gen-3-v2-with-gearbox-shell": [[], ["piezas-gearbox-v2", "piezas-m4-electrico", "piezas-mp5"], ["a:pdik-gen.3-v2-with-gearbox-shell-112834", "p:systemes-hpa/13558-mancraft-pdik-gen3-v2-avec-coques-gearbox"]],
  "mancraft-pdik-gen-3-v2-long-version-with-gearbox-shell": [[], ["piezas-gearbox-v2"], ["a:pdik-gen.3-v2-long-version-with-gearbox-shell-112835", "p:systemes-hpa/13562-mancraft-pdik-gen3-v2-long-avec-coques-gearbox"]],
  "mancraft-pdik-gen-3-v2": [[], ["piezas-gearbox-v2", "piezas-m4-electrico", "piezas-mp5"], ["a:pdik-gen.3-v2-112836", "p:systemes-hpa/13556-mancraft-pdik-gen3-v2"]],
  "retro-arms-cnc-split-gearbox-v2-8mm-qsc": [[], ["piezas-gearbox-v2"], ["a:cnc-split-gearbox-v2-8mm-qsc-112964", "p:gearbox-aeg/45754-retroarms-gearbox-cnc-v2-split-qsc-8mm"]],
  "silverback-srs-hti-hop-up-unit": [["silverback-srs-a2-m2"], ["piezas-srs-hti"], ["a:srs-hti-hop-up-unit-112990", "p:bloc-hop-up-snipers/8095-silverback-bloc-hop-up-joint-flat-60-degres", "r:silverback-srs-a1-a2-hti-fast-hop-up-unit-left-handed"]],
  "silverback-srs-light-magazine-25rds-5-pack": [["silverback-srs-a2-m2"], ["piezas-srs-hti"], ["a:srs-light-magazine-25rds-5-pack-112995", "p:chargeur-sniper/12767-silverback-pack-de-5-chargeurs-25-billes-polymere-pour-srs-fde"]],
  "silverback-light-bolt-knob": [["silverback-srs-a2-m2"], ["piezas-srs-hti"], ["a:light-bolt-knob-112998", "r:silverback-srs-a1-a2-light-bolt-knob"]],
  "silverback-twisted-bolt-knob": [["silverback-srs-a2-m2"], ["piezas-srs-hti"], ["a:twisted-bolt-knob-113001", "r:silverback-srs-a1-a2-twisted-bolt-knob"]],
  "silverback-hti-replacement-o-ring-set": [[], ["piezas-srs-hti"], ["a:hti-replacement-o-ring-set-113002", "p:externe-sniper/27017-silverback-set-o-ring-de-remplacement-pour-hti"]],
  "silverback-srs-a1-a2-replacement-o-ring-set": [["silverback-srs-a2-m2"], ["piezas-srs-hti"], ["a:srs-a1-a2-replacement-o-ring-set-113003", "p:interne-aeg/12606-silverback-set-de-joints-pour-srs-a1-a2", "r:silverback-srs-a1-a2-replacement-o-ring-set"]],
  "maple-leaf-g17-hop-up-chamber-for-vfc-g17-gen-5-g19-gen-4-g19x-g45": [[], ["piezas-glock"], ["a:g17-hop-up-chamber-for-vfc-g17-gen.5-g19-gen.4-g19x-g45-113020", "p:bloc-hop-up-gbb/41333-maple-leaf-chambre-hop-up-gbb-pour-glock-vfc", "r:maple-leaf-chamber-set-for-umarex-vfc-g17-gen5-g19-gen-4-g19x-g45-gbb-airsoft"]],
  "maple-leaf-ghk-g17-hop-up-chamber": [[], ["piezas-glock"], ["a:ghk-g17-hop-up-chamber-113021", "r:maple-leaf-chamber-set-for-ghk-g17-gbb-airsoft"]],
  "mancraft-cnc-gearbox-v2-8mm-qsc": [[], ["piezas-gearbox-v2"], ["a:cnc-gearbox-v2-8mm-qsc-113112", "p:gearbox-aeg/41620-mancraft-coque-gearbox-qsc-cnc-v2-8mm-rouge"]],
  "tti-airsoft-9mm-spring-guide-for-13mm-vsr10-spring": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:9mm-spring-guide-for-13mm-vsr10-spring-114266", "p:ressort-snipers/49833-tti-guide-ressort-9mm-pour-vsr-10"]],
  "tti-airsoft-45-degree-piston-for-vsr10": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:45-degree-piston-for-vsr10-114267", "p:piston-sniper/49834-tti-piston-renforce-45-degre-pour-vsr-10"]],
  "tti-airsoft-90-degree-piston-for-vsr10": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:90-degree-piston-for-vsr10-114268", "p:piston-sniper/49836-tti-piston-renforce-90-degre-pour-vsr-10"]],
  "tti-airsoft-tdc-cnc-hop-up-set-for-vsr10": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:tdc-cnc-hop-up-set-for-vsr10-114269", "p:bloc-hop-up-snipers/34787-tti-airsoft-cnc-set-chambre-hop-up-tdc-pour-vsr-10"]],
  "tti-airsoft-we-galaxy-1911-cnc-premium-series-hop-up-unit": [["we-galaxy-1911-series"], ["piezas-1911"], ["a:we-galaxy-1911-cnc-premium-series-hop-up-unit-114272", "r:tti-airsoft-cnc-hop-up-chamber-for-we-galaxy-1911-hi-capa-premium-gbb-airsoft-black"]],
  "blackhawk-t-series-l3d-duty-holster-for-glock-g17-19-22-23-31-32-47-tlr-7-8-left-side": [["umarex-vfc-glock-17-gen-5", "tokyo-marui-glock-17-gen-4"], ["piezas-glock"], ["a:t-series-l3d-duty-holster-for-glock-g17-19-22-23-31-32-47-tlr-7-8-left-side-114291", "p:holster/73870-blackhawk-holster-t-series-l3d-rds-pour-glock-17-19-22-23-31-32-47-tlr-7-8-gaucher"]],
  "first-factory-custom-ambi-mag-catch-for-standard-m4-series": [[], ["piezas-m4-electrico"], ["a:custom-ambi-mag-catch-for-standard-m4-series-114303", "r:accessories-metal-receivers-related-parts-aeg-first-factory-m4-custom-ambi-magazine-catch-for-m4-aeg-standard-series-black"]],
  "tti-airsoft-tactical-adjustable-trigger-for-aap01": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:tactical-adjustable-trigger-for-aap01-113309", "p:detente-gbb/45773-tti-detente-tactique-ajustable-pour-aap01-rouge"]],
  "tti-airsoft-extended-charging-handle-with-selector-switch-for-aap01": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:extended-charging-handle-with-selector-switch-for-aap01-113311", "p:externe-gbb/24848-tti-charging-handle-ring-avec-selecteur-switch-pour-aap01-noir", "b:tti-airsoft-extended-charging-handle-w-selector-switch-for-aap01"]],
  "tti-airsoft-charging-ring-for-aap01": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:charging-ring-for-aap01-113314", "p:externe-gbb/24842-tti-levier-darmement-pour-aap01-we-galaxy-g-series-silver"]],
  "tti-airsoft-cnc-drum-magwell-for-aap01": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:cnc-drum-magwell-for-aap01-113316", "p:magwell-gbb/49806-tti-cnc-magwell-drum-pour-aap01-rouge", "r:tti-airsoft-aap01-aw-drum-cnc-magwell-black"]],
  "tti-airsoft-pcc-kit-for-aap01": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:pcc-kit-for-aap01-113318", "p:kit-de-conversion-gbb/24910-tti-aap01-pcc-upper-kit-fde"]],
  "tti-airsoft-aap01-piston-head": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:aap01-piston-head-113327", "p:tete-de-piston-gbb/45770-tti-tete-de-piston-g18c-aap01"]],
  "action-army-aap01-black-mamba-cnc-upper-receiver-kit-a": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:aap01-black-mamba-cnc-upper-receiver-kit-a-113406", "p:externe-gbb/13609-aac-culasse-black-mamba-cnc-kit-a-pour-aap-01"]],
  "action-army-aap01-black-mamba-cnc-upper-receiver-kit-b": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:aap01-black-mamba-cnc-upper-receiver-kit-b-113407", "p:externe-gbb/13608-aac-culasse-black-mamba-cnc-kit-b-pour-aap-01"]],
  "acetech-thor-tracer-unit-with-bifrost-m-for-kriss-vector": [["krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:thor-tracer-unit-with-bifrost-m-for-kriss-vector-113509", "p:silencieux/17907-acetech-silencieux-tracer-thor-bifrost-m-pour-kriss-vector-krytac", "r:acetech-thor-tracer-unit-w-bifrost-m-inside-multi-color-flame-rainbow-effect-for-krytac-kriss-vector"]],
  "gate-eon-v2-gearbox": [[], ["piezas-gearbox-v2"], ["a:eon-v2-gearbox-113504", "p:gearbox-aeg/25450-gate-coque-gearbox-cnc-v2-eon-rev2-silver"]],
  "action-army-vsr10-hop-up-chamber-damping-type": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:vsr10-hop-up-chamber-damping-type-113792", "p:bloc-hop-up-snipers/39373-aac-hop-up-unit-for-vsr-10-damping-type"]],
  "lambda-6-01-97mm-gbb-inner-barrel-for-g17": [["umarex-vfc-glock-17-gen-5", "tokyo-marui-glock-17-gen-4"], ["piezas-glock"], ["a:6.01-97mm-gbb-inner-barrel-for-g17-113846", "p:canon-precision-gbb/63473-lambda-01-canon-de-precision-601-pour-glock-17-gbb-97mm"]],
  "lambda-6-01mm-vsr-barrel-430mm": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:6.01mm-vsr-barrel-430mm-113856", "p:canon-interne-sniper/24902-lambda-01-canon-de-precision-601-pour-vsr-10-430mm"]],
  "lambda-6-03mm-vsr-barrel-430mm": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:6.03mm-vsr-barrel-430mm-113858", "p:canon-interne-sniper/24898-lambda-03-canon-de-precision-603-pour-vsr-10-430mm"]],
  "lambda-6-05mm-vsr-barrel-430mm": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:6.05mm-vsr-barrel-430mm-113860", "p:canon-interne-sniper/24901-lambda-05-canon-de-precision-605-pour-vsr-10-430mm"]],
  "tti-airsoft-6-03-113mm-inner-barrel-for-hi-capa": [["tokyo-marui-hi-capa-5-1", "tokyo-marui-hi-capa-4-3"], ["piezas-hi-capa"], ["a:6.03-113mm-inner-barrel-for-hi-capa-118716", "p:canon-precision-gbb/49661-tti-canon-de-precision-603mm-pour-gbb-tm-hi-capa-113mm"]],
  "tti-airsoft-6-03-129mm-inner-barrel-for-aap01": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:6.03-129mm-inner-barrel-for-aap01-118717", "p:canon-precision-gbb/49662-tti-canon-de-precision-603mm-pour-gbb-aap01-129mm"]],
  "tti-airsoft-6-03-303mm-inner-barrel-for-vsr10-g-spec": [["tokyo-marui-vsr-10-g-spec"], ["piezas-vsr-10"], ["a:6.03-303mm-inner-barrel-for-vsr10-g-spec-118719", "p:canon-interne-sniper/49665-tti-603mm-canon-interne-pour-gbb-vsr-10-303mm"]],
  "tti-airsoft-6-03-430mm-inner-barrel-for-vsr10": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:6.03-430mm-inner-barrel-for-vsr10-118720", "p:canon-interne-sniper/49666-tti-603mm-canon-interne-pour-vsr-10-430mm"]],
  "tti-airsoft-6-03-86mm-inner-barrel-for-g19": [["umarex-vfc-glock-17-gen-5", "tokyo-marui-glock-17-gen-4"], ["piezas-glock"], ["a:6.03-86mm-inner-barrel-for-g19-118721", "p:canon-precision-gbb/49655-tti-canon-de-precision-603mm-pour-g19-86mm"]],
  "tti-airsoft-6-03-97mm-inner-barrel-for-g17-18": [["umarex-vfc-glock-17-gen-5", "tokyo-marui-glock-18c", "tokyo-marui-glock-17-gen-4"], ["piezas-glock"], ["a:6.03-97mm-inner-barrel-for-g17-18-118722", "p:canon-precision-gbb/49660-tti-canon-de-precision-603mm-pour-gbb-g17-g18-97mm"]],
  "silverback-hti-steel-piston-sear": [[], ["piezas-srs-hti"], ["a:hti-steel-piston-sear-118847", "r:silverback-steel-piston-sear-for-hti-50-bmg-rifle"]],
  "5ku-ab-8r-folding-stock-for-lct-cyma-ak": [["ghk-akm-gbbr", "ghk-ak-74mn-gbbr"], ["piezas-ak"], ["a:ab-8r-folding-stock-for-lct-cyma-ak-119114", "p:crosse/53709-5ku-crosse-pliable-type-squelette-curved-pour-ak", "r:5ku-ab-8r-with-folding-buttplate-stock-for-ghk-lct-cyma-ak-series"]],
  "5ku-b-10l-sport-ak-handguard": [[], ["piezas-ak"], ["a:b-10l-sport-ak-handguard-119134", "r:5ku-zenit-b-10l-sport-handguard-for-airsoft-ak-aeg-gbb", "b:5ku-b-10l-zco-style-lower-handguard-for-ak-74-ak-105"]],
  "5ku-b-10u-ak-handguard": [[], ["piezas-ak"], ["a:b-10u-ak-handguard-119136", "r:5ku-ak-lower-handguard-zenitco-b-10u-for-cyma-ak-series-except-aks74u-black"]],
  "5ku-b-11-ak-handguard": [[], ["piezas-ak"], ["a:b-11-ak-handguard-119137", "r:5ku-ak-lower-handguard-zenitco-b-11-for-lct-ghk-aks74u-aeg-gbbr-airsoft-tan"]],
  "5ku-b-18u-aks-74u-rear-sight-ris-mount": [[], ["piezas-ak"], ["a:b-18u-aks-74u-rear-sight-ris-mount-119141", "p:montage-support/16958-5ku-extended-upper-rail-pour-aks-74u"]],
  "5ku-b-33-ris-ak-dust-cover": [[], ["piezas-ak"], ["a:b-33-ris-ak-dust-cover-119155", "r:5ku-b-33-articulating-ak-dust-cover-for-5ku-b-30-b-10-handguard-black"]],
  "5ku-dl-2-sport-ak-handguard-extender": [[], ["piezas-ak"], ["a:dl-2-sport-ak-handguard-extender-119176", "r:5ku-dl-2-sport-ak-airsoft-handguard-extender-black"]],
  "5ku-extended-stock-qd-sling-mount": [[], ["piezas-m4-electrico"], ["p:attache-sangle-aeg/78540-5ku-rallonge-dattache-sangle-qd-pour-m4-aeg", "r:5ku-m4-aeg-extended-stock-qd-sling-mount"]],
  "5ku-m4-aeg-picatinny-rail-stock-base": [[], ["piezas-m4-electrico"], ["a:m4-aeg-picatinny-rail-stock-base-119197", "p:crosse/31806-5ku-adaptateur-de-crosse-ar15-m4-picatinny", "r:5ku-m4-aeg-picatinny-rail-stock-base"]],
  "5ku-ris-rail-dust-cover-for-ak": [[], ["piezas-ak"], ["a:ris-rail-dust-cover-for-ak-119285", "p:autres-rails/78304-5ku-top-cover-pour-ak-avec-rail-picatinny-noir"]],
  "5ku-rp-1-extended-charging-handle-for-ak": [[], ["piezas-ak"], ["a:rp-1-extended-charging-handle-for-ak-119290", "r:5ku-rp-1-charging-handle-for-ak-aeg-gbb-series"]],
  "5ku-sport-4-handguard-kit-for-ak": [["ghk-akm-gbbr", "ghk-ak-74mn-gbbr"], ["piezas-ak"], ["a:sport-4-handguard-kit-for-ak-119299", "p:gardemain-ris/109378-5ku-kit-handguard-sport-4-pour-ak-noir"]],
  "5ku-st-6-folding-stock-for-lct-cyma-ak": [[], ["piezas-ak"], ["a:st-6-folding-stock-for-lct-cyma-ak-119304", "p:tube-de-crosse-aeg/78586-5ku-tube-de-crosse-st-6-skeleton-rabattable-pour-ak-ghk-lct-cyma"]],
  "aw-custom-magazin-1911-single-stack-co2-15rds": [[], ["piezas-1911"], ["a:magazin-1911-single-stack-co2-15rds-122963", "r:aw-custom-1911-single-stack-gas-magazine-15rds-for-aw-we-tokyo-marui-cybergun-1911-series-black"]],
  "aw-custom-magazin-hi-capa-5-1-co2-30rds": [["tokyo-marui-hi-capa-5-1"], ["piezas-hi-capa"], ["a:magazin-hi-capa-5.1-co2-30rds-122973", "p:chargeur-gbb/4861-armorer-works-chargeur-co2-pour-hi-capa"]],
  "amoeba-s1-striker-advanced-butt-pad-cheek-pad": [["ares-striker-as01", "amoeba-striker-as-01-bolt-action-sniper-rifle"], ["piezas-striker"], ["a:s1-striker-advanced-butt-pad-cheek-pad-106572", "r:accessories-rifle-parts-ares-amoeba-striker-tactical-advanced-butt-pad-with-cheek-pad-black"]],
  "tti-airsoft-aap01-mini-mamba-cnc-upper-receiver-kit-with-tdc": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:aap01-mini-mamba-cnc-upper-receiver-kit-with-tdc-121363", "p:externe-gbb/49809-tti-culasse-mini-mamba-cnc-hop-up-tdc-pour-aap-01-noir", "r:tti-airsoft-action-army-aap-01-gbb-mini-mamba-cn-upper-receiver-kit-with-tdc-hop-up-black"]],
  "tti-airsoft-victor-tactical-trigger-for-aap01-tp22-glock": [["action-army-aap-01-assassin", "umarex-vfc-glock-17-gen-5", "tokyo-marui-glock-17-gen-4"], ["piezas-aap-01", "piezas-glock"], ["a:victor-tactical-trigger-for-aap01-tp22-glock-121865", "p:detente-gbb/49535-tti-detente-victor-tactique-ajustable-pour-aap01-noir"]],
  "tti-airsoft-aap01-folding-thumb-rest-left": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:aap01-folding-thumb-rest-left-123439", "p:externe-gbb/49812-tti-repose-pouce-pliable-droitier-pour-aap-01-noir"]],
  "tti-airsoft-aap01-scorpion-upper-receiver-6-kit-with-tdc-hop-up": [["action-army-aap-01-assassin", "asg-cz-scorpion-evo-3-a1"], ["piezas-aap-01", "piezas-scorpion-evo"], ["a:aap01-scorpion-upper-receiver-6-kit-with-tdc-hop-up-123502", "p:externe-gbb/49547-tti-kit-culasse-scorpion-cnc-6-pouces-aap-01-avec-hop-up-tdc-noir", "r:tti-airsoft-action-army-aap01-scorpion-upper-receiver-kit-6-inch-black"]],
  "tti-airsoft-aap01-scorpion-upper-receiver-kit-with-tdc-hop-up": [["action-army-aap-01-assassin", "asg-cz-scorpion-evo-3-a1"], ["piezas-aap-01", "piezas-scorpion-evo"], ["a:aap01-scorpion-upper-receiver-kit-with-tdc-hop-up-123503", "p:externe-gbb/49820-tti-kit-culasse-scorpion-cnc-aap-01-avec-hop-up-tdc-noir", "r:tti-airsoft-action-army-aap01-scorpion-upper-receiver-kit-4-inch-black"]],
  "strike-industries-dovetail-mount-angled-qd-for-cz-evo": [["asg-cz-scorpion-evo-3-a1"], ["piezas-scorpion-evo"], ["a:dovetail-mount-angled-qd-for-cz-evo-121821", "r:strike-industries-cz-scorpion-evo-3-dovetail-mount-angled-quick-detach-black"]],
  "strike-industries-dovetail-mount-flated-qd-for-cz-evo": [["asg-cz-scorpion-evo-3-a1"], ["piezas-scorpion-evo"], ["a:dovetail-mount-flated-qd-for-cz-evo-121822", "r:strike-industries-cz-scorpion-evo-3-dovetail-mount-flated-quick-detach-black"]],
  "retro-arms-cnc-tappet-plate-sr25-pom": [[], ["piezas-sr25-hk417"], ["a:cnc-tappet-plate-sr25-pom-123807", "p:tappet-plate-aeg/10701-retroarms-tappet-plate-cnc-pour-sr25"]],
  "krytac-magazine-m4-midcap-150rds-5pcs": [[], ["piezas-m4-electrico"], ["a:magazine-m4-midcap-150rds-5pcs-109667", "p:chargeur-aeg/22301-krytac-chargeur-midcap-150-billes-pour-m4-aeg-pack-de-5-tan"]],
  "krytac-magazine-kriss-vector-gbb-60rds-3-pack": [["krytac-kriss-vector-gbb"], ["piezas-kriss-vector"], ["a:magazine-kriss-vector-gbb-60rds-3-pack-124881", "p:chargeur-gbb/64074-krytac-pack-de-3-chargeurs-gaz-60-billes-pour-kriss-vector"]],
  "aw-custom-magazin-1911-single-stack-gbb-15rds": [[], ["piezas-1911"], ["a:magazin-1911-single-stack-gbb-15rds-122964", "p:chargeur-gbb/6655-armorer-works-chargeur-single-stack-15bbs-gaz-pour-1911-aw-we", "r:aw-custom-1911-single-stack-gas-magazine-15rds-for-aw-we-tokyo-marui-cybergun-1911-series-black"]],
  "gate-titan-v2-ngrs-expert-module-front-wired": [["tokyo-marui-m4a1-next-gen-ngrs", "tokyo-marui-hk416d-next-gen"], ["piezas-next-gen"], ["a:titan-v2-ngrs-expert-module-front-wired-125076", "p:mosfet-aeg/8583-gate-mosfet-titan-ngrs-expert-pour-marui-next-gen-cablage-avant"]],
  "gate-titan-v2-ngrs-expert-module-rear-wired": [["tokyo-marui-m4a1-next-gen-ngrs", "tokyo-marui-hk416d-next-gen"], ["piezas-next-gen"], ["a:titan-v2-ngrs-expert-module-rear-wired-125075", "p:mosfet-aeg/8584-gate-titan-ngrs-expert-pour-marui-next-gen-cablage-arriere"]],
  "gate-titan-ii-bt-expert-for-v2-gb-hpa-rear-wired": [[], ["piezas-gearbox-v2"], ["a:titan-ii-bt-expert-for-v2-gb-hpa-rear-wired-125071", "p:mosfet-aeg/33154-gate-titan-ii-expert-bluetooth-pour-gb-v2-hpa-cablage-arriere"]],
  "gate-titan-ii-bt-expert-for-v2-gb-aeg-front-wired": [[], ["piezas-gearbox-v2"], ["a:titan-ii-bt-expert-for-v2-gb-aeg-front-wired-125070", "p:mosfet-aeg/33151-gate-titan-ii-expert-bluetooth-pour-gb-v2-aeg-cablage-avant"]],
  "gate-titan-ii-bt-expert-for-v2-gb-aeg-rear-wired": [[], ["piezas-gearbox-v2"], ["a:titan-ii-bt-expert-for-v2-gb-aeg-rear-wired-125069", "p:mosfet-aeg/33144-gate-titan-ii-expert-bluetooth-pour-gb-v2-aeg-cablage-arriere"]],
  "maxx-model-cnc-aluminum-advanced-speed-trigger-for-evo-3-style-e": [["asg-cz-scorpion-evo-3-a1"], ["piezas-scorpion-evo"], ["a:cnc-aluminum-advanced-speed-trigger-for-evo-3-style-e-123837", "p:detente-aeg/39822-maxx-model-detente-cnc-advanced-speed-style-e-pour-scorpion-evo-3-gold"]],
  "maxx-model-cnc-aluminum-advanced-speed-trigger-for-evo-3-style-d": [["asg-cz-scorpion-evo-3-a1"], ["piezas-scorpion-evo"], ["a:cnc-aluminum-advanced-speed-trigger-for-evo-3-style-d-123836", "p:detente-aeg/39815-maxx-model-detente-cnc-advanced-speed-style-d-noire-pour-scorpion-evo-3"]],
  "maxx-model-cnc-aluminum-advanced-speed-trigger-for-evo-3-style-b": [["asg-cz-scorpion-evo-3-a1"], ["piezas-scorpion-evo"], ["a:cnc-aluminum-advanced-speed-trigger-for-evo-3-style-b-123835", "p:detente-aeg/39812-maxx-model-detente-cnc-advanced-speed-style-b-pour-scorpion-evo-3-gold"]],
  "airtech-studios-advanced-ak-r-hop-arm-and-locking-ring": [[], ["piezas-ak"], ["a:advanced-ak-r-hop-arm-and-locking-ring-124840", "r:airtech-studios-ak47-aeg-advanced-r-hop-arm-advanced-hop-up-chamber-inner-barrel-locking-ring"]],
  "maxx-model-cnc-aluminum-hopup-chamber-m4ei": [[], ["piezas-m4-electrico"], ["p:bloc-hop-up-aeg/55890-maxx-model-bloc-hop-up-cnc-m4ei-pour-ics-m4", "r:maxx-model-cnc-aluminum-hopup-chamber-me-pro-for-m4-m16-aeg-except-kwa"]],
  "maxx-model-cnc-aluminum-hopup-chamber-m4gi": [[], ["piezas-m4-electrico"], ["p:bloc-hop-up-aeg/55895-maxx-model-bloc-hop-up-cnc-m4gi-pour-ics-m4", "r:maxx-model-cnc-aluminum-hopup-chamber-me-pro-for-m4-m16-aeg-except-kwa"]],
  "pts-syndicate-pts-epg-c-m4-grip-gbb": [[], ["piezas-m4-electrico"], ["r:accessories-grips-and-stocks-aeg-pts-epg-c-m4-grip-aeg-bk", "b:pts-syndicate-epg-c-enhanced-polymer-m4-aeg-grip"]],
  "krytac-magazine-m4-hicap-400rds": [[], ["piezas-m4-electrico"], ["a:magazine-m4-hicap-400rds-124884", "p:chargeur-aeg/64723-krytac-chargeur-hi-cap-400-billes-pour-m4-aeg-noir"]],
  "krytac-vector-gearbox-shell": [["krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:vector-gearbox-shell-124889", "r:krytac-kriss-vector-gearbox-shell-aeg"]],
  "krytac-vector-motor-bracket-assembly": [["krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:vector-motor-bracket-assembly-124890", "r:krytac-kriss-vector-motor-bracket-assembly-aeg"]],
  "tti-airsoft-g-series-lightweight-magazine-26rds": [["tokyo-marui-glock-17-gen-4"], ["piezas-glock"], ["a:g-series-lightweight-magazine-26rds-125596", "p:chargeur-gbb/52941-tti-chargeur-26-billes-aluminium-lightweight-pour-g-series-aap01"]],
  "tti-airsoft-g-series-cnc-lightweight-magazine-50rds": [["tokyo-marui-glock-17-gen-4"], ["piezas-glock"], ["a:g-series-cnc-lightweight-magazine-50rds-125597", "p:chargeur-gbb/52938-tti-chargeur-extended-50-billes-aluminium-lightweight-pour-g-series-aap01-noir"]],
  "first-factory-kriss-vector-neo-custom-magazine-catch-for-aeg-and-gbb": [["krytac-kriss-vector-gbb", "krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:kriss-vector-neo-custom-magazine-catch-for-aeg-and-gbb-126241", "p:corps-pieces-aeg/64718-laylax-magazine-catch-neo-pour-kriss-vector-aeg-et-gbb", "r:first-factory-krytac-kriss-vector-aeg-gbb-airsoft-custom-magazine-catch-neo-black"]],
  "aw-custom-magazin-hi-capa-5-1-gbb-50rds": [["tokyo-marui-hi-capa-5-1"], ["piezas-hi-capa"], ["a:magazin-hi-capa-5.1-gbb-50rds-122974", "p:chargeur-gbb/5179-armorer-works-chargeur-gaz-50-coups-pour-hi-capa-51-aw"]],
  "madbull-m4-m16-tactical-charging-handle-model-a": [[], ["piezas-m4-electrico"], ["a:m4-m16-tactical-charging-handle-model-a-123852", "r:accessories-metal-bodies-related-parts-aeg-madbull-airsoft-m4-m16-tactical-charging-handle-model-b"]],
  "5ku-m4-stock-adapter-for-lct-cyma-ak": [["ghk-akm-gbbr", "ghk-ak-74mn-gbbr"], ["piezas-ak", "piezas-m4-electrico"], ["a:m4-stock-adapter-for-lct-cyma-ak-119199", "p:tube-de-crosse-aeg/16547-5ku-adaptateur-ak-avec-tube-de-crosse-m4-pour-crosse-type-ar15", "r:5ku-aluminum-folding-stock-pipe-adapter-for-ghk-lct-cyma-ak-series", "b:5ku-pt-1-3-stock-adapter-for-lct-ghk-cyma-side-folding-ak-receiver"]],
  "maple-leaf-srs-a1-hop-up-chamber": [[], ["piezas-srs-hti"], ["a:srs-a1-hop-up-chamber-124813", "r:maple-leaf-the-last-cnc-hop-up-chamber-set-for-silverback-hti-srs-a1-rifle"]],
  "krytac-kriss-vector-gbb-magazine-base-with-pins": [["krytac-kriss-vector-gbb"], ["piezas-kriss-vector"], ["a:kriss-vector-gbb-magazine-base-with-pins-126231", "r:krytac-kriss-vector-gbb-magazine-base-with-pins-original-part-ka-243-42u-ka-243-73u"]],
  "maple-leaf-tactical-folding-stock-for-vsr-10": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:tactical-folding-stock-for-vsr-10-126932", "r:maple-leaf-mlc-s2-tactical-folding-stock-for-vsr-10-mlc-338-with-hinge-bk"]],
  "lambda-6-01mm-gbb-mws-barrel-250mm": [["tokyo-marui-m4a1-mws-gbbr"], ["piezas-m4-mws"], ["a:6.01mm-gbb-mws-barrel-250mm-127782", "p:canon-precision-gbb/63474-lambda-01-canon-de-precision-601-pour-gbb-mws-250mm"]],
  "lambda-smart-6-03mm-gbb-mws-barrel-250mm": [["tokyo-marui-m4a1-mws-gbbr"], ["piezas-m4-mws"], ["a:smart-6.03mm-gbb-mws-barrel-250mm-127784", "p:canon-precision-gbb/63682-lambda-smart03-canon-de-precision-603-pour-gbb-mws-250mm"]],
  "acetech-thor-tracer-unit-with-brighter-r-for-kriss-vector": [["krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:thor-tracer-unit-with-brighter-r-for-kriss-vector-127906", "p:silencieux/88290-acetech-silencieux-tracer-thor-brighter-r-pour-kriss-vector-krytac", "r:acetech-thor-tracer-unit-w-brighter-r-for-krytac-kriss-vector-compatible-with-green-red-bbs-black"]],
  "heckler-koch-hk-m110-a1-gbr-magazine": [[], ["piezas-sr25-hk417"], ["a:hk-m110-a1-gbr-magazine-126785", "p:chargeur-gbb/67025-umarex-chargeur-gaz-20-billes-pour-hk-m110-a1"]],
  "maple-leaf-vsr-magnum-vortex-high-volume-cylinder": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:vsr-magnum-vortex-high-volume-cylinder-126216", "r:maple-leaf-vsr-magnum-vortex-high-volume-cylinder"]],
  "maple-leaf-vsr-magnum-high-volume-cylinder-head": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:vsr-magnum-high-volume-cylinder-head-126217", "r:maple-leaf-vsr-magnum-vortex-high-volume-cylinder"]],
  "maple-leaf-vsr-upgrade-piston-for-magnum-high-volume-cylinder": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:vsr-upgrade-piston-for-magnum-high-volume-cylinder-126218", "r:maple-leaf-vsr-upgrade-piston-for-magnum-high-volume-cylinder-aluminum-7075"]],
  "glock-g19-6-mm-gbb-magazine-15rds": [["umarex-vfc-glock-17-gen-5", "tokyo-marui-glock-17-gen-4"], ["piezas-glock"], ["a:glock-g19-6-mm-gbb-magazine-15rds-127961", "p:chargeur-gbb/70167-glock-chargeur-gaz-15-billes-pour-glock-19-gen5-noir"]],
  "acetech-blaster-ak-tracer-unit-mod-1": [[], ["piezas-ak"], ["a:blaster-ak-tracer-unit-mod-1-128632", "p:traceur/53050-acetech-blaster-ak-module-tracer"]],
  "5ku-b-31-long-upper-ak-handguard": [[], ["piezas-ak"], ["a:b-31-long-upper-ak-handguard-119151", "r:5ku-aluminum-b-31-upper-handguard-for-ak-series"]],
  "5ku-vs-24-ak-keymod-handguard-for-cyma": [[], ["piezas-ak"], ["a:vs-24-ak-keymod-handguard-for-cyma-119306", "r:5ku-vs-24-aluminum-ak-long-tubular-handguard-for-cyma-ak-aeg-airsoft-series-tan"]],
  "5ku-mk3-monolythic-handguard-set-for-cyma-akm-ak105": [[], ["piezas-ak"], ["a:mk3-monolythic-handguard-set-for-cyma-akm-ak105-128021", "r:5ku-chassis-mk3-1-monolithic-mlok-handguard-for-cyma-akm-ak105-ak74s-aeg-airsoft"]],
  "5ku-rail-with-charging-handle-for-cyma-mp5": [["cyma-cm-041-mp5"], ["piezas-mp5"], ["a:rail-with-charging-handle-for-cyma-mp5-128035", "p:gardemain-ris/78331-5ku-garde-main-m-lok-avec-charging-handle-pour-mp5-cyma-aeg-noir", "r:5ku-cyma-mp5-rail-with-charging-handle"]],
  "5ku-short-handguard-for-cyma-akm-ak74s-ak105": [[], ["piezas-ak"], ["a:short-handguard-for-cyma-akm-ak74s-ak105-128037", "p:gardemain-ris/78328-5ku-garde-main-court-kpyk-m-lok-pour-ak-cyma-noir", "r:5ku-cyma-akm-ak74s-ak105-airsoft-ak-aeg-short-handguard"]],
  "5ku-1913-adapter-for-cyma-mp5": [["cyma-cm-041-mp5"], ["piezas-mp5"], ["a:1913-adapter-for-cyma-mp5-128040", "p:crosse/78322-5ku-adaptateur-de-crosse-picatinny-pour-mp5-aeg-noir", "r:5ku-cyma-mp5-airsoft-aeg-1913-adapter"]],
  "5ku-1913-adapter-for-vfc-mp5-gbb": [["vfc-mp5-gbbr"], ["piezas-mp5"], ["a:1913-adapter-for-vfc-mp5-gbb-128041", "r:5ku-umarex-vfc-mp5-airsoft-gbb-1913-adapter"]],
  "perun-clicker-for-perun-v3-hybrid": [[], ["piezas-gearbox-v3"], ["a:clicker-for-perun-v3-hybrid-126141", "p:mosfet-aeg/62034-perun-v3-hybrid-clicker"]],
  "tti-airsoft-glock-g19x-g19-gen-4-g17-gen-5-g45-hop-up-unit": [[], ["piezas-glock"], ["a:glock-g19x-g19-gen-4-g17-gen-5-g45-hop-up-unit-127264", "p:bloc-hop-up-gbb/59629-tti-chambre-hop-up-cnc-infinity-tdc-pour-vfc-umarex-g-series-noir"]],
  "tti-airsoft-aap01-aap01c-one-piece-full-cnc-tdc-hop-up-unit": [["action-army-aap-01-assassin", "action-army-aap-01c"], ["piezas-aap-01"], ["a:aap01-aap01c-one-piece-full-cnc-tdc-hop-up-unit-127265", "p:bloc-hop-up-gbb/60473-tti-chambre-hop-up-cnc-infinity-tdc-pour-aap-01-c-noir", "r:tti-airsoft-action-army-aap01-aap01c-gbb-series-infinity-one-piece-full-cnc-tdc-hop-up-chamber-red"]],
  "gate-pulsar-h-nozzle-21-15-mm-for-m4-m16": [[], ["piezas-m4-electrico"], ["a:pulsar-h-nozzle-21.15-mm-for-m4-m16-127359", "p:nozzle-hpa/63092-gate-pulsar-h-nozzle-2115mm-m4-m16"]],
  "gate-pulsar-h-nozzle-21-40-mm-for-m4-m16": [[], ["piezas-m4-electrico"], ["a:pulsar-h-nozzle-21.40-mm-for-m4-m16-127360", "p:nozzle-hpa/63093-gate-pulsar-h-nozzle-2140mm-m4-m16"]],
  "gate-pulsar-h-nozzle-24-50-mm-for-sr25": [[], ["piezas-sr25-hk417"], ["a:pulsar-h-nozzle-24.50-mm-for-sr25-127361", "p:nozzle-hpa/63094-gate-pulsar-h-nozzle-2450mm-sr25"]],
  "first-factory-mws-custom-hop-chamber": [["tokyo-marui-m4a1-mws-gbbr"], ["piezas-m4-mws"], ["a:mws-custom-hop-chamber-128996", "r:first-factory-custom-hop-up-chamber-for-tokyo-marui-mws-m4a1-gbbr"]],
  "first-factory-6-03-m4a1-mws-inner-barrel-250mm": [["tokyo-marui-m4a1-mws-gbbr"], ["piezas-m4-mws"], ["a:6.03-m4a1-mws-inner-barrel-250mm-129001", "p:canon-precision-gbb/60205-first-factory-laylax-canon-603-pour-mws-gbb-250mm"]],
  "nineball-6-03-aap01-tight-bore-inner-barrel-129mm": [["action-army-aap-01-assassin"], ["piezas-aap-01"], ["a:6.03-aap01-tight-bore-inner-barrel-129mm-129006", "p:canon-precision-gbb/94955-nine-ball-canon-de-precision-603mm-pour-gbb-aap01-129mm"]],
  "gate-pulsar-d-kit-v3-with-aster-ii-bluetooth-for-v3-with-v3-tappet-plate": [[], ["piezas-gearbox-v3"], ["a:pulsar-d-kit-v3-with-aster-ii-bluetooth-for-v3-with-v3-tappet-plate-127285", "p:tappet-plate-aeg/71230-gate-tappet-plate-pour-pulsar-d-aster-ii-bluetooth-v3"]],
  "perun-v2-lightning-back-wiring": [[], ["piezas-gearbox-v2"], ["a:perun-v2-lightning-back-wiring-129593", "p:mosfet-aeg/100543-perun-mosfet-v2-lightning-cablage-arriere"]],
  "perun-v2-lightning-front-wiring": [[], ["piezas-gearbox-v2"], ["a:perun-v2-lightning-front-wiring-129596", "p:mosfet-aeg/100542-perun-mosfet-v2-lightning-cablage-avant"]],
  "perun-for-krytac-kriss-vector": [["krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:perun-for-krytac-kriss-vector-129597", "p:mosfet-aeg/16321-perun-mosfet-pour-krytac-kriss-vector-5907622628245"]],
  "perun-for-g28-hk417": [[], ["piezas-sr25-hk417"], ["a:perun-for-g28-hk417-129598", "p:mosfet-aeg/79135-perun-mosfet-pour-g28-hk417-vfc"]],
  "perun-hpa-trigger-board-v2": [[], ["piezas-gearbox-v2"], ["a:hpa-trigger-board-v2-129599", "p:pieces-hpa/79442-perun-trigger-board-hpa-v2"]],
  "perun-hpa-trigger-board-v3": [[], ["piezas-gearbox-v3"], ["a:hpa-trigger-board-v3-129600", "p:pieces-hpa/79444-perun-trigger-board-hpa-v3"]],
  "perun-clicker-v2-pro-for-perun-v2-and-hpa-boards": [[], ["piezas-gearbox-v2"], ["a:clicker-v2-pro-for-perun-v2-and-hpa-boards-129612", "p:mosfet-aeg/71827-perun-clicker-v2-pro-pour-perun-v2-hybrid"]],
  "polarstar-f2-hpa-conversion-kit-v3-ak": [[], ["piezas-ak", "piezas-gearbox-v3"], ["a:f2-hpa-conversion-kit-v3-ak-126130", "p:systemes-hpa/6876-polarstar-f2-ak"]],
  "maple-leaf-vsr-10-hop-up-adjustment-lever": [["tokyo-marui-vsr-10-pro-sniper"], ["piezas-vsr-10"], ["a:vsr-10-hop-up-adjustment-lever-128882", "r:maple-leaf-vsr-10-zinc-alloy-hop-up-adjustment-lever"]],
  "mancraft-cnc-ehpa-shell-v2": [[], ["piezas-gearbox-v2"], ["a:cnc-ehpa-shell-v2-129632", "p:pieces-hpa/41540-mancraft-cnc-ehpa-coque-gearbox-v2-argent"]],
  "mancraft-cnc-ar15-ambidex-charging-handle": [[], ["piezas-m4-electrico"], ["a:cnc-ar15-ambidex-charging-handle-129637", "p:corps-pieces-aeg/88063-mancraft-charging-handle-ambidextre-pour-m4-aeg-noir"]],
  "mancraft-cnc-ar15-dust-cover": [[], ["piezas-m4-electrico"], ["a:cnc-ar15-dust-cover-129643", "p:corps-pieces-aeg/42701-mancraft-dust-cover-m4-pour-aeg-noir"]],
  "mancraft-cnc-ar15-drop-stock-base-1-inch": [[], ["piezas-m4-electrico"], ["a:cnc-ar15-drop-stock-base-1-inch-129649", "p:drop-stock-aeg/55400-mancraft-cnc-dropstock-m4"]],
  "maxx-model-cnc-aluminum-nitelite-selector-set-for-mtw-style-a": [["wolverine-airsoft-mtw-billet-tactical-14-5"], ["piezas-mtw-9"], ["a:cnc-aluminum-nitelite-selector-set-for-mtw-style-a-129818", "p:selecteur-tir-mtw/35682-maxx-model-set-de-selecteurs-de-tir-nitelite-style-a-pour-mtw"]],
  "maxx-model-cnc-aluminum-nitelite-selector-set-for-mtw-style-b": [["wolverine-airsoft-mtw-billet-tactical-14-5"], ["piezas-mtw-9"], ["a:cnc-aluminum-nitelite-selector-set-for-mtw-style-b-129830", "p:selecteur-tir-mtw/35684-maxx-model-set-de-selecteurs-de-tir-nitelite-style-b-pour-mtw"]],
  "maxx-model-cnc-aluminum-enhanced-bolt-catch-for-mtw-style-b": [["wolverine-airsoft-mtw-billet-tactical-14-5"], ["piezas-mtw-9"], ["a:cnc-aluminum-enhanced-bolt-catch-for-mtw-style-b-129831", "p:bolt-catch-gbbr/32394-maxx-model-bolt-catch-cnc-style-b-pour-mtw-noir"]],
  "maxx-model-cnc-aluminum-enhanced-bolt-catch-for-mtw-style-a": [["wolverine-airsoft-mtw-billet-tactical-14-5"], ["piezas-mtw-9"], ["a:cnc-aluminum-enhanced-bolt-catch-for-mtw-style-a-129832", "p:bolt-catch-gbbr/32397-maxx-model-bolt-catch-cnc-style-a-pour-mtw-noir"]],
  "imi-defense-rd3-level-3-red-dot-sight-holster-for-glock": [["umarex-vfc-glock-17-gen-5", "tokyo-marui-glock-17-gen-4"], ["piezas-glock"], ["a:rd3-level-3-red-dot-sight-holster-for-glock-126398", "p:holster-de-cuisse/99859-imi-defense-holster-rd3-niveau-3-pour-glock-avec-viseur-red-dot"]],
  "maxx-model-cnc-aluminum-advanced-feed-tube-v3-for-mtw-m4": [["wolverine-airsoft-mtw-billet-tactical-14-5"], ["piezas-gearbox-v3", "piezas-mtw-9"], ["a:cnc-aluminum-advanced-feed-tube-v3-for-mtw-m4-129817", "p:hop-up-mtw/71178-maxx-model-advanced-feed-tube-v3-pour-mtw-m4"]],
  "maxx-model-cnc-aluminum-advanced-speed-trigger-for-mtw-style-d": [["wolverine-airsoft-mtw-billet-tactical-14-5"], ["piezas-mtw-9"], ["a:cnc-aluminum-advanced-speed-trigger-for-mtw-style-d-129833", "p:detente-mtw/30522-maxx-model-detente-cnc-advanced-speed-style-d-noir-pour-mtw"]],
  "maxx-model-cnc-aluminum-advanced-speed-trigger-for-mtw-style-b": [["wolverine-airsoft-mtw-billet-tactical-14-5"], ["piezas-mtw-9"], ["a:cnc-aluminum-advanced-speed-trigger-for-mtw-style-b-129835", "p:detente-mtw/30514-maxx-model-detente-cnc-advanced-speed-style-b-noir-pour-mtw"]],
  "maxx-model-cnc-aluminum-advanced-magazine-release-for-mtw": [["wolverine-airsoft-mtw-billet-tactical-14-5"], ["piezas-mtw-9"], ["a:cnc-aluminum-advanced-magazine-release-for-mtw-129836", "p:mag-release-mtw/67510-maxx-model-magazine-catch-advanced-cnc-style-a-pour-mtw-m4-noir"]],
  "glock-magazine-for-glock-g17-gen-5-mos-gbb-18rds": [["umarex-vfc-glock-17-gen-5", "tokyo-marui-glock-17-gen-4"], ["piezas-glock"], ["a:magazine-for-glock-g17-gen-5-mos-gbb-18rds-129318", "p:chargeur-gbb/63757-glock-chargeur-18-billes-gaz-pour-glock17-gen5"]],
  "krytac-kriss-vector-cnc-brushless-short-motor-30k": [["krytac-kriss-vector"], ["piezas-kriss-vector"], ["a:kriss-vector-cnc-brushless-short-motor-30k-130202", "r:krytac-kriss-vector-brushless-motor-30k-cnc-short"]],
  "glock-mos-adapter-plate-set-for-glock": [["umarex-vfc-glock-17-gen-5"], ["piezas-glock"], ["a:mos-adapter-plate-set-for-glock-130305", "r:umarex-vfc-glock-mos-optic-plate"]],
  "g-g-arp9-magazine-coupler": [["g-g-arp-9", "g-g-arp-9-2-0"], ["piezas-arp9"], ["a:arp9-magazine-coupler-127750", "r:g-g-arp9-magazine-coupler", "b:g-and-g-armament-300rnd-arp9-magazine"]]
};
// Las que encajan en una réplica concreta se suman a COMPATIBLES_WEB; las páginas las usa nucleo.js
(function () {
  const url = (w) => { const [a, z] = window.COMPAT_WEBS[w[0]]; return a + w.slice(2) + z; }, T = window.COMPATIBLES_WEB;
  Object.entries(window.COMPATIBLES_FICHAS).forEach(([id, [replicas, , webs]]) => replicas.forEach((r) => {
    const si = (T[r] = T[r] || { si: [] }).si;
    if (!si.some((x) => x[0] === id)) si.push([id, webs.map(url)]);
  }));
})();
