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
  const W = { r: ["https://www.redwolfairsoft.com/", ".html"], p: ["https://www.powair6.com/fr/", ".html"], b: ["https://www.patrolbase.co.uk/", ""], a: ["https://www.airsoftzone.com/en/p/", "/"] };
  const T = window.COMPATIBLES_WEB;
  Object.entries(window.COMPATIBLES_PIEZAS).forEach(([replica, piezas]) => {
    const si = (T[replica] = T[replica] || { si: [] }).si;
    Object.entries(piezas).forEach(([id, webs]) => { if (!si.some((x) => x[0] === id)) si.push([id, webs.map((w) => W[w[0]][0] + w.slice(2) + W[w[0]][1])]); });
  });
})();
