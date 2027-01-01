// Small renderer for the same template the Claude Design canvas uses.
class DCLogic { constructor(p) { this.props = p || {}; this.state = {}; } setState(o) { const b = this.state; this.state = { ...b, ...o }; draw(this); this.componentDidUpdate && this.componentDidUpdate(this.props, b); } }
const look = (p, s) => { p = p.trim(); if (p === 'true') return true; if (p === 'false') return false; return p.split('.').reduce((o, k) => (o == null ? o : o[k]), s); };
const fill = (t, s) => { const m = t.match(/^\{\{([^}]*)\}\}$/); return m ? look(m[1], s) : t.replace(/\{\{([^}]*)\}\}/g, (_, p) => look(p, s) ?? ''); };
const SVG = 'http://www.w3.org/2000/svg';
function build(n, s, out) {
  if (n.nodeType === 3) return void out.push(document.createTextNode(fill(n.data, s) ?? ''));
  if (n.nodeType !== 1) return;
  const g = n.localName;
  if (g === 'sc-for') return (fill(n.getAttribute('list'), s) || []).forEach((x) => n.childNodes.forEach((c) => build(c, { ...s, [n.getAttribute('as')]: x }, out)));
  if (g === 'sc-if') return void (fill(n.getAttribute('value'), s) && n.childNodes.forEach((c) => build(c, s, out)));
  const e = n.namespaceURI === SVG ? document.createElementNS(SVG, g) : document.createElement(g); e._on = {};
  for (const a of n.attributes) {
    const v = fill(a.value, s);
    if (a.name.startsWith('on')) e._on[a.name.slice(2)] = v;
    else if (a.name === 'style' && typeof v === 'object') for (const k in v) k.startsWith('--') ? e.style.setProperty(k, v[k]) : (e.style[k] = v[k]);
    else if (v !== undefined && v !== false && v !== '') e.setAttribute(a.name, v); else if (a.value === '') e.setAttribute(a.name, '');
  }
  const kids = []; n.childNodes.forEach((c) => build(c, s, kids)); e.append(...kids); out.push(e);
}
const bind = (e) => { for (const t in e._on || {}) if (!(e._b ||= {})[t]) { e._b[t] = 1; e.addEventListener(t, (x) => e._on[t] && e._on[t](x)); } };
const all = (e) => { bind(e); e.childNodes.forEach(all); };
function morph(a, b) {
  if (a.nodeType === 3) { if (a.data !== b.data) a.data = b.data; return; }
  for (const x of [...a.attributes]) if (!b.hasAttribute(x.name)) a.removeAttribute(x.name);
  for (const x of b.attributes) if (a.getAttribute(x.name) !== x.value) a.setAttribute(x.name, x.value);
  a._on = b._on; bind(a); kids(a, [...b.childNodes]);
}
function kids(a, n) {
  const o = [...a.childNodes];
  n.forEach((b, i) => { const c = o[i]; if (!c) { a.append(b); all(b); } else if (c.nodeName !== b.nodeName || c.nodeName === 'IFRAME' && c.src !== b.src) { c.replaceWith(b); all(b); } else morph(c, b); });
  o.slice(n.length).forEach((c) => c.remove());
}
function draw(c) { const o = []; build(document.getElementById('tpl').content.firstElementChild, c.renderVals(), o); kids(document.getElementById('app'), o); }
const VIDEOS=[{"id":"akropolis","c":"Akropolis","t":"JAMAM savaitgalis su princese"},{"id":"cartelis","c":"Cartelis Barbershop","t":"Dovanų kuponas GTA stiliumi"},{"id":"fomo-rausva","c":"FOMO Padel Cup","t":"Kompensuojam tavo aikštelės dalį"},{"id":"rv","c":"RV Transport","t":"Vilkikai ir bazė iš oro"},{"id":"ruta","c":"Rūta","t":"Lobių skrynia iš saldainių fabriko"},{"id":"pietinia","c":"Šiaulify","t":"Pietinia Kronikas"},{"id":"kolje","c":"Kolje","t":"Šventinis konkursas"},{"id":"utma","c":"UTMA","t":"UTMA Rising Klaipėdoje"},{"id":"aforce-kimono","c":"A-Force","t":"Kova iš arti"},{"id":"gym","c":"GYM+","t":"Trečiojo klubo atidarymas Šiauliuose"},{"id":"teetailor","c":"Tee & Tailor","t":"Golfo pirštinė su inicialais"},{"id":"vilmers-naujokai","c":"Vilmers Padel Namai","t":"Padelis naujokams"},{"id":"fomo-trofejus","c":"FOMO Padel Cup","t":"Reitingas, statistika ir prizai"},{"id":"dnl-bmw","c":"DNL Detailing","t":"Juodas BMW po poliravimo"},{"id":"kolje-ziedas","c":"Kolje","t":"Žiedas raudonoje dėžutėje"},{"id":"suncity","c":"Suncity Hotel","t":"Renginių alėja"},{"id":"kaledos","c":"Šiauliai","t":"Eglutės įžiebimas"},{"id":"vilmers-nuotykis","c":"Vilmers Padel Namai","t":"Kas laukia padelio namuose"},{"id":"aforce-treniruote","c":"A-Force","t":"Rytas ant tatamio"},{"id":"mes","c":"MES Moderni estetika","t":"Raumenų stimuliavimo procedūra"},{"id":"vilmers-zaidimas","c":"Vilmers Padel Namai","t":"Žaidimas aikštelėje"},{"id":"berrify","c":"Berrify","t":"Kalėdinė dovana"},{"id":"fomo-1","c":"FOMO Padel Cup","t":"Pirmas mėnuo nemokamas"},{"id":"loftas-6","c":"Senvagės Loftai","t":"Loftas su antresole"},{"id":"anteja","c":"Antėja","t":"Laboratorija iš vidaus"},{"id":"asmenybiu","c":"Šiaulify","t":"Asmenybių rubrika"},{"id":"dnl-paslaugos","c":"DNL Detailing","t":"Visos studijos paslaugos"},{"id":"fomo-2","c":"FOMO Padel Cup","t":"Ne žodžiai, o reitingas"},{"id":"loftas-5","c":"Senvagės Loftai","t":"Komercinės patalpos Panevėžyje"},{"id":"beautyroom","c":"Beauty Room by Vaida","t":"Limfodrenažinis masažas"},{"id":"openpace","c":"Open Pace Club","t":"Lapkričio 29 dienos iššūkis"},{"id":"juma","c":"Juma Therapy","t":"Kineziterapijos užsiėmimas"},{"id":"aforce-kvietimas","c":"A-Force","t":"Brazilian jiu-jitsu Šiauliuose ir Panevėžyje"},{"id":"kvapnios","c":"Kvapnios dalybos","t":"Kvepalų salono pristatymas","w":1},{"id":"smalla","c":"Smalla","t":"Modulinių namelių filmas, koncepcija","w":1},{"id":"fomo-app","c":"FOMO Padel Cup","t":"Programėlės reklama ekranui","w":1}];
const IG=[["DQ9dTfAiAjM","Akropolis","JAMAM savaitgalis"],["DdE7v9eotnL","FOMO Padel Cup","Pirmas etapas baigtas"],["DXzOkDxkYgn","Maxas","Legendinės istorijos"],["DLINZuwNT6O","Pietinia Kronikas","Miesto serialas"],["DdjUz1foXoZ","Šypsenos akademija","Nauja klinika Klaipėdoje"],["DGn7tfzM67B","Lazerinių šaudynių arena","Šiauliai"],["DdjD__sIMiI","FOMO Padel Cup","Shoot & Win"],["DOOgvR8jC-A","Tattie Shack","Maistas"],["DDFNiAlsb1k","Akropolio ledo arena","Čiuožykla"],["DfkdfviuUCc","ThrowHouse","Šiauliai"],["DSaaLphDTGh","Kolje","Juvelyrika"],["DDe1RZEMWyM","Rūta","Saldainiai iš Šiaulių"],["DdovUJ4oohy","FOMO Padel Cup","Žinios iš Times Square"],["DfZXPCPIQi9","FOMO Padel Cup","III etapas Šiauliuose"],["DWoMjrHDSQe","Bestogo","Šiauliai"],["Ddo8wStO1PZ","UTMA ir Suncity","MMA"],["DSF1GskDUkh","Cartelis Barbershop","Kirpykla"],["DeR8T6-MOc-","AN grožio namai","Grožis"],["DeGyp4tIHoX","Šypsenos akademija","Gydymas vienoje vietoje"],["DP6B9naDGDS","Suncity Hotel","Viešbutis"],["DGLhadFMEa0","Švarūnė","Šiauliai"],["DPmOdIfjDrg","Iskanda","Šiauliai"],["DTiYA7pDDbf","Bollywood","Restoranas"],["DLP38xPsZgj","Gymplius","Sporto klubas"],["DSDHUdYDMw5","GYM+","Sporto klubas"],["DTIqgqkjOqw","Antėja","Laboratorija"],["DfnI3yroTPg","FOMO Padel Cup","FOMO atkeliauja į Kauną"],["DgLG1w0oa6K","Red Bull Padel Dash","Kvalifikacija Vilniuje"],["DgIhf_doezA","Pro X Padel lyga","II etapas, vyrų A"],["DeKZEgiow3W","FOMO Padel Cup","II etapas"],["DCO0yfIs5cP","Flexi Skins","Šiauliai"],["DEfmbJLMWGE","Drift kartingai","Pramogos"],["DI38STYsznQ","Kavos Draugas","Kava"],["DDovCTmMk4Y","Katpėdėlė","Restoranas"],["DQKJjxwjO7K","Greenz","Maistas"],["Ddb26y6M-rj","Ballzy","Parduotuvė"],["DUn4SvGjBba","GLAM Studio","Grožis"],["DPBX8JAjMZF","Gintra FA","Futbolas"],["DYVLELmuYR0","Šiauliai Bėga","Bėgimas"],["DffPRC_uVVH","Open Pace Club","Su Kvapniomis dalybomis"],["DgAsI_dOqh3","Tavo PIN kodas","Šiauliai"],["DZ4Mc3sMEEy","Šypsenos akademija","Pirmoji klinika Šiauliuose"],["DHwmm1cM2Y-","Rūta","Saldainių fabrikas"],["DVbew8TjDAA","Tichė vandens namai","Poilsis"],["DENNvpsie-s","Suncity","Atidarymas"],["DJ1AHoECEWz","Suncity","Šiauliai"],["DHY4SOAMh2v","JAGO","Šiauliai"],["DCRYWowt1eB","UTMA","Kovotojas tinklalaidėje"],["De-J0_wOoVU","Lietuvos kovotojai","Japonijoje"],["DKZyKJnshHd","Vilius Gaubas","Tenisas"],["DNYfTcqM-U5","SEL","Koncertas"],["DX3IpnQI6ep","Automobilių susitikimas","Šiauliai"],["DKwzupAMckx","Drift Fest","Renginys"],["DMLL2F3sHZ_","Pumpėnai","Renginio aftermovie"],["DQrngiajNqo","Helovynas","Renginio aftermovie"],["DPwbpSADF3G","Helovyno parkas","Šiauliai"],["DPg8Lq3jGEO","Vampyrė","Helovynas"],["DDmWzSusgH3","Santa Fun Run","Bėgimas"],["DRhsE2-jKGW","Geriatrijos centras","Šiauliai"],["DF5maKnsj-a","Tenisas","Šiauliai"],["Df4cHOAIkge","FOMO Padel Cup","Lapkričio etapas"],["DfC_yR-oveo","FOMO Padel Cup","FOMO žinios, III etapas"],["Dhf3n0DAMtX","CUPRA PalaHouse","Atidarymas su FOMO"],["Dhns96mgnt7","FOMO Padel Cup","Metai skaičiais"]];
const ADS=[["skoda-new.webp","Škoda"],["bellalab-rayon.webp","BellaLab"],["kaluma-keramidai.webp","Kaluma"],["bonus-tonus-matcha.webp","Bonus Tonus"],["saltalankiu-aliejus.webp","Berrify"],["smileta-v4.webp","Smileta"],["inhale-nosies.webp","WeInhale"],["gn-vitaminas.webp","RealSport"],["wacademy-new.webp","WAcademy"],["du-procentai.webp","Du procentai"],["kvapnios-ruduo.webp","Kvapnios dalybos"],["kolje-new.webp","Trys uogos"],["bellalab-kaukes.webp","BellaLab"],["kvapnios-naujienos.webp","Kvapnios dalybos"],["bonus-tonus-akcija.webp","Bonus Tonus"],["lk-renovation.webp","LK Renovation"],["smileta-v3.webp","Smileta"],["vilniuslab.webp","VilniusLab"]];
const WALL=[[["skoda-new","a"],["rv","l"],["bonus-tonus-matcha","a"],["pietinia","v"]],[["gym","v"],["bellalab-rayon","a"],["cartelis","l"],["kvapnios-naujienos","a"]],[["kaluma-keramidai","a"],["kolje","v"],["gn-vitaminas","a"],["kaledos","v"]],[["aforce-kimono","l"],["saltalankiu-aliejus","a"],["ruta","v"],["smileta-v4","a"]],[["wacademy-new","a"],["teetailor","v"],["bellalab-kaukes","a"],["vilmers-zaidimas","v"]],[["dnl-bmw","l"],["du-procentai","a"],["berrify","v"],["inhale-nosies","a"]],[["bonus-tonus-akcija","a"],["fomo-1","v"],["kolje-new","a"],["mes","v"]]];
const LOGOS=[["skoda.webp","Škoda",80,80],["akropolis.webp","Akropolis",150,31],["fomo.webp","FOMO Padel Cup",140,46],["sypsenos.webp","Šypsenos akademija",150,24],["utma.webp","UTMA",150,41],["suncity.webp","Suncity Hotel",133,48],["rv.webp","RV Transport",150,37],["gymplius.webp","GYM+",150,35],["kolje.webp","Kolje",150,38],["anteja.webp","Antėja",146,44],["vilmers.webp","Vilmers Padel Namai",79,81],["kavosdraugas.webp","Kavos Draugas",150,42],["ballzy.webp","Ballzy",137,47],["senvages.webp","Senvagės Loftai",124,52],["aforce.webp","A-Force",150,36],["kvapnios.webp","Kvapnios dalybos",150,34],["tiche.webp","Tichė vandens namai",74,86],["smileta.webp","Smileta",136,47],["gintra.webp","Gintra FA",80,80],["katp.webp","Katpėdėlė",85,76],["proxpadel.webp","Pro X Padel",150,22],["wacademy.webp","WAcademy",80,80],["bellalab.webp","BellaLab",130,49],["duproc.webp","Du procentai",150,35],["bonustonus.webp","Bonus Tonus",85,75],["vidus.webp","Tavo Vidus",145,44],["kaluma.webp","Kaluma",150,26],["tt.webp","Tee & Tailor",108,60],["juma.webp","Juma Therapy",80,80],["weinhale.webp","WeInhale",83,77],["berrify.webp","Berrify",80,80]];
const WEBS=[["kaluma","KaLuma","Japoniškos kosmetikos parduotuvė","kaluma.lt"]];
const CLIPS=[["akropolis",250],["cartelis",190],["fomo-rausva",230],["rv",170],["ruta",260],["pietinia",210],["kolje",240],["utma",180],["aforce-kimono",220],["gym",200]];
const RING=["akropolis","cartelis","fomo-rausva","rv","ruta","utma","pietinia","aforce-kimono","kolje","teetailor"];
const PANELS=[["I","-7 -7 39 138","M-7 -7h39v138h-39zM0 0h25v124H0z",["utma","ruta","cartelis"]],["F","-4 -7 59 138","M-4 -7h59v138h-59zM0 0h48l3 23H26v30h20v21H26v50H0z",["fomo-rausva","rv","aforce-kimono"]],["Y","-3 -7 79 138","M-3 -7h79v138h-79zM0 0h25l11.5 57L48 0h25L49 93v31H23V93z",["akropolis","pietinia","kolje"]]];
const PILE=[["kaledos","v"],["bonus-tonus-matcha","a"],["gym","v"],["skoda-new","a"],["ruta","l"],["bellalab-rayon","a"],["rv","v"],["kolje","v"],["kaluma-keramidai","a"],["utma","v"],["gn-vitaminas","a"],["cartelis","l"],["fomo-rausva","v"],["akropolis","l"]];
const SPOTS=[[49,1,6],[31,3,-9],[77,12,8],[7,16,7],[92,20,-10],[21,84,5],[59,87,-5],[6,62,-12],[40,90,10],[94,66,9],[77,82,-7],[17,42,-6],[86,46,6],[76,50,-9]];
const SPOTSM=[[50,7,6],[20,5,-9],[80,6,8],[5,13,7],[96,14,-10],[16,68,5],[62,80,-5],[6,84,-12],[38,83,10],[94,82,9],[84,68,-7],[50,68,-6],[30,74,6],[70,71,-9]];
const WAVE="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 48' preserveAspectRatio='none'%3E%3Cpath stroke='%2395c9dc' stroke-width='2' d='M2 19v10M6 16v16M10 21v6M14 4v40M18 12v24M22 12v24M26 19v10M30 21v6M34 21v6M38 21v6M42 12v24M46 7v34M50 16v16M54 21v6M58 19v10M62 7v34M66 7v34M70 16v16M74 16v16M78 19v10M82 21v6M86 16v16M90 19v10M94 21v6M98 4v40M102 16v16M106 16v16M110 19v10M114 19v10M118 16v16M122 16v16M126 4v40M130 4v40M134 16v16M138 21v6M142 7v34M146 16v16M150 4v40M154 12v24M158 7v34'/%3E%3C/svg%3E\")";
const D2C=[["bellalab-rayon","BellaLab"],["kaluma-keramidai","KaLuma"],["bonus-tonus-matcha","Bonus Tonus"],["saltalankiu-aliejus","Berrify"],["inhale-nosies","WeInhale"],["gn-vitaminas","RealSport"],["kvapnios-naujienos","Kvapnios dalybos"],["curology","Curology"],["bellalab-kaukes","BellaLab"],["bonus-tonus-akcija","Bonus Tonus"],["liemeneles","Liemenėlių"],["kvapnios-ruduo","Kvapnios dalybos"]];
const B2B=[["skoda-new","Škoda"],["borgwarner","BorgWarner"],["kolje-new","Verslo dovanų"],["smileta-v4","Smileta"],["wacademy-new","WAcademy"],["du-procentai","Du procentai"],["vilniuslab","VilniusLab"],["smileta-v3","Smileta"],["lk-renovation","LK Renovation"]];
const SITES=[["siaulify","Šiaulify","Miesto renginių, bendruomenių ir vietų platforma","siaulify.lt"],["kaluma","KaLuma","Japoniškos kosmetikos parduotuvė","kaluma.lt"],["revocelo","Revocelo","Maisto papildų parduotuvė","revocelo.com"]];
const CLIENTS=[{"s":"fomo-padel-cup","n":"FOMO Padel Cup","k":"sportas","l":"fomo.webp","ig":["FOMO Padel Cup"]},{"s":"akropolis","n":"Akropolis","k":"pramogos","l":"akropolis.webp","ig":["Akropolis"]},{"s":"skoda","n":"Škoda","k":"auto","l":"skoda.webp","ig":["Škoda"]},{"s":"utma","n":"UTMA","k":"sportas","l":"utma.webp","ig":["UTMA","UTMA ir Suncity"]},{"s":"ruta","n":"Rūta","k":"maistas","l":"","ig":["Rūta"]},{"s":"cartelis-barbershop","n":"Cartelis Barbershop","k":"grozis","l":"","ig":["Cartelis Barbershop"]},{"s":"rv-transport","n":"RV Transport","k":"auto","l":"rv.webp","ig":["RV Transport"]},{"s":"siaulify","n":"Šiaulify","k":"pramogos","l":"","ig":["Šiaulify","Pietinia Kronikas"]},{"s":"kolje","n":"Kolje","k":"prekyba","l":"kolje.webp","ig":["Kolje"]},{"s":"gym-plius","n":"GYM+","k":"sportas","l":"gymplius.webp","ig":["GYM+","Gymplius"]},{"s":"a-force","n":"A-Force","k":"sportas","l":"aforce.webp","ig":["A-Force"]},{"s":"suncity-hotel","n":"Suncity Hotel","k":"pramogos","l":"suncity.webp","ig":["Suncity Hotel","Suncity","UTMA ir Suncity"]},{"s":"sypsenos-akademija","n":"Šypsenos akademija","k":"grozis","l":"sypsenos.webp","ig":["Šypsenos akademija"]},{"s":"smileta","n":"Smileta","k":"grozis","l":"smileta.webp","ig":["Smileta"]},{"s":"kaluma","n":"KaLuma","k":"prekyba","l":"kaluma.webp","ig":["KaLuma"]},{"s":"vilmers-padel-namai","n":"Vilmers Padel Namai","k":"sportas","l":"vilmers.webp","ig":["Vilmers Padel Namai"]},{"s":"tee-and-tailor","n":"Tee & Tailor","k":"prekyba","l":"tt.webp","ig":["Tee & Tailor"]},{"s":"dnl-detailing","n":"DNL Detailing","k":"auto","l":"","ig":["DNL Detailing"]},{"s":"kvapnios-dalybos","n":"Kvapnios dalybos","k":"prekyba","l":"kvapnios.webp","ig":["Kvapnios dalybos"]},{"s":"berrify","n":"Berrify","k":"maistas","l":"berrify.webp","ig":["Berrify"]},{"s":"bellalab","n":"BellaLab","k":"prekyba","l":"bellalab.webp","ig":["BellaLab"]},{"s":"bonus-tonus","n":"Bonus Tonus","k":"maistas","l":"bonustonus.webp","ig":["Bonus Tonus"]},{"s":"mes-moderni-estetika","n":"MES Moderni estetika","k":"grozis","l":"","ig":["MES Moderni estetika"]},{"s":"senvages-loftai","n":"Senvagės Loftai","k":"nt","l":"senvages.webp","ig":["Senvagės Loftai"]},{"s":"anteja","n":"Antėja","k":"grozis","l":"anteja.webp","ig":["Antėja"]},{"s":"revocelo","n":"Revocelo","k":"maistas","l":"","ig":["Revocelo"]},{"s":"weinhale","n":"WeInhale","k":"prekyba","l":"weinhale.webp","ig":["WeInhale"]},{"s":"realsport","n":"RealSport","k":"maistas","l":"","ig":["RealSport"]},{"s":"du-procentai","n":"Du procentai","k":"nt","l":"duproc.webp","ig":["Du procentai"]},{"s":"lk-renovation","n":"LK Renovation","k":"nt","l":"","ig":["LK Renovation"]},{"s":"wacademy","n":"WAcademy","k":"prekyba","l":"wacademy.webp","ig":["WAcademy"]},{"s":"vilniuslab","n":"VilniusLab","k":"grozis","l":"","ig":["VilniusLab"]},{"s":"open-pace-club","n":"Open Pace Club","k":"sportas","l":"","ig":["Open Pace Club"]},{"s":"beauty-room-by-vaida","n":"Beauty Room by Vaida","k":"grozis","l":"","ig":["Beauty Room by Vaida"]},{"s":"juma-therapy","n":"Juma Therapy","k":"grozis","l":"juma.webp","ig":["Juma Therapy"]},{"s":"smalla","n":"Smalla","k":"nt","l":"","ig":["Smalla"]},{"s":"pro-x-padel","n":"Pro X Padel","k":"sportas","l":"proxpadel.webp","ig":["Pro X Padel","Pro X Padel lyga"]},{"s":"gintra-fa","n":"Gintra FA","k":"sportas","l":"gintra.webp","ig":["Gintra FA"]},{"s":"tiche-vandens-namai","n":"Tichė vandens namai","k":"pramogos","l":"tiche.webp","ig":["Tichė vandens namai"]},{"s":"ballzy","n":"Ballzy","k":"prekyba","l":"ballzy.webp","ig":["Ballzy"]},{"s":"kavos-draugas","n":"Kavos Draugas","k":"maistas","l":"kavosdraugas.webp","ig":["Kavos Draugas"]},{"s":"katpedele","n":"Katpėdėlė","k":"maistas","l":"katp.webp","ig":["Katpėdėlė"]}];const KIND={"akropolis":"pramogos","cartelis":"grozis","fomo-rausva":"sportas","rv":"auto","ruta":"maistas","pietinia":"pramogos","kolje":"prekyba","utma":"sportas","aforce-kimono":"sportas","gym":"sportas","teetailor":"prekyba","vilmers-naujokai":"sportas","fomo-trofejus":"sportas","dnl-bmw":"auto","kolje-ziedas":"prekyba","suncity":"pramogos","kaledos":"pramogos","vilmers-nuotykis":"sportas","aforce-treniruote":"sportas","mes":"grozis","vilmers-zaidimas":"sportas","berrify":"maistas","fomo-1":"sportas","loftas-6":"nt","anteja":"grozis","asmenybiu":"pramogos","dnl-paslaugos":"auto","fomo-2":"sportas","loftas-5":"nt","beautyroom":"grozis","openpace":"sportas","juma":"grozis","aforce-kvietimas":"sportas","kvapnios":"prekyba","smalla":"nt","fomo-app":"sportas"};const AN={"liemeneles":"Liemenėlės","kolje-new":"Verslo dovanos"};
const SP = () => (typeof innerWidth === 'number' && innerWidth <= 700 ? SPOTSM : SPOTS);
class Base extends DCLogic {
  constructor(p) { super(p); this.state = { open: '', clip: 0, pn: [0, 0, 0], pz: CFG.hero === 'h' ? SP().map(([x, y, r], i) => ({ x, y, r, z: i + 1 })) : [], nr: CFG.reels, nd: 4, nb: 4, nw: 1, na: CFG.ads, ig: false, hov: '', cop: false, still: typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches }; }
  componentDidMount() {
    if (typeof IntersectionObserver === 'function') this.io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && !e.target._in && e.target.dataset.site) { e.target.currentTime = 0; this.arrive(e.target); } e.target._in = e.isIntersecting; this.run(e.target); }), { threshold: 0.35 });
    this.scan(); this.tp = 90; this.ry = 0; this.vel = 0;
    if (!CFG.hero) return;
    let last = 0; const loop = (now) => { const dt = Math.min(0.05, (now - last) / 1000); last = now; this.tick(dt); requestAnimationFrame(loop); }; requestAnimationFrame(loop);
    if (CFG.hero === 'g') setInterval(() => { if (this.idle()) { const k = this.turn = ((this.turn ?? -1) + 1) % 3, pn = [...this.state.pn]; pn[k] += 1; this.setState({ pn }); } }, 1500);
    if (CFG.hero === 'h') setInterval(() => { if (this.idle() && !this.drag) this.toss(); }, 2300);
  }
  // hero runs only while it is on screen, no film is open and motion is allowed
  idle() { const h = document.querySelector('.hero'), b = h && h.getBoundingClientRect(); return !this.state.still && !this.state.open && !document.hidden && b && b.bottom > 120; }
  toss() { const pz = this.state.pz.map((p) => ({ ...p })), low = pz.reduce((a, p) => (p.z < a.z ? p : a)), top = Math.max(...pz.map((p) => p.z)), s = SP()[(this.sp = ((this.sp ?? 2) + 5) % SP().length)]; low.x = s[0] + (Math.random() - 0.5) * 7; low.y = s[1] + (Math.random() - 0.5) * 7; low.r = (Math.random() - 0.5) * 30; low.z = top + 1; this.setState({ pz }); }
  tick(dt) {
    const go = this.idle() && !this.drag;
    if ('dei'.includes(CFG.hero)) {
      if (go) this.tp += 78 * dt + this.vel * dt; this.vel *= 0.94;
      const W = CLIPS.reduce((a, c) => a + c[1], 0), t = ((this.tp % W) + W) % W;
      let x = 0, k = 0; while (t >= x + CLIPS[k][1]) x += CLIPS[k++][1];
      this.ps = [];
      this.ps.push(['[data-trk]', 'transform', 'translate3d(' + -(t + W) + 'px,0,0)']);
      if (CFG.hero === 'i') this.ps.push(['[data-ring]', '--ry', -(k + (t - x) / CLIPS[k][1] - 0.5) * (360 / CLIPS.length) + 'deg']);
      this.paint();
      if (k !== this.state.clip) this.setState({ clip: k });
    }
    if (CFG.hero === 'f') { if (go) this.ry += 11 * dt + this.vel * dt * 0.2; this.vel *= 0.95; document.querySelectorAll('[data-ring]').forEach((r) => r.style.setProperty('--ry', this.ry * Number(r.dataset.ring) + 'deg')); }
  }
  // drag the timeline or the ring sideways
  grab(e) {
    let x = e.clientX, t = e.timeStamp; const x0 = x; this.drag = true; this.moved = false; this.vel = 0;
    const mv = (m) => { const d = m.clientX - x; if (Math.abs(m.clientX - x0) > 6) this.moved = true; this.vel = (d / Math.max(1, m.timeStamp - t)) * 1000 * (CFG.hero === 'f' ? 1 : -1); x = m.clientX; t = m.timeStamp; if (CFG.hero !== 'f') this.tp -= d; else this.ry += d * 0.2; };
    const up = () => { this.drag = false; removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); };
    addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  }
  lift(e, i, open) {
    const el = e.currentTarget, h = el.parentNode.getBoundingClientRect(), p = this.state.pz[i], x0 = e.clientX, y0 = e.clientY; let x = p.x, y = p.y, far = false; this.drag = true;
    const top = Math.max(...this.state.pz.map((q) => q.z)) + 1; el.classList.add('gr'); el.style.zIndex = top;
    const mv = (m) => { if (Math.hypot(m.clientX - x0, m.clientY - y0) > 6) far = true; x = p.x + ((m.clientX - x0) / h.width) * 100; y = p.y + ((m.clientY - y0) / h.height) * 100; el.style.left = x + '%'; el.style.top = y + '%'; };
    const end = (m) => { this.drag = false; el.classList.remove('gr'); removeEventListener('pointermove', mv); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); this.setState({ pz: this.state.pz.map((q, j) => (j === i ? { ...q, x, y, z: top } : q)) }); if (!far && m.type === 'pointerup' && open) open(); };
    addEventListener('pointermove', mv); addEventListener('pointerup', end); addEventListener('pointercancel', end);
  }
  // a re-render clears styles set by script, so put the timeline and ring back in the same frame
  paint() { (this.ps || []).forEach(([s, k, v]) => { const n = document.querySelector(s); if (n) n.style.setProperty(k, v); }); }
  // a website shows up: the laptop lid opens and the phone slides in next to it, once
  arrive(v) {
    const n = v.parentElement; if (v._ok || this.state.still || !n.animate) return; v._ok = true;
    if (n.className === 'scr') { n.style.transformOrigin = '50% 100%'; n.animate([{ transform: 'perspective(1600px) rotateX(-82deg)' }, { transform: 'perspective(1600px) rotateX(5deg)', offset: 0.75 }, { transform: 'perspective(1600px) rotateX(0)' }], { duration: 1100, easing: 'cubic-bezier(.2,.8,.2,1)' }); }
    else n.animate([{ transform: 'translate(60%,40%) rotate(24deg)', opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: 'translate(0,-5%) rotate(-3deg)', offset: 0.75 }, { transform: 'none' }], { duration: 900, delay: 450, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
  }
  // new cards fly out of the button that was pressed
  fling() {
    const z = this.bz; this.bz = null; if (!z || this.state.still) return;
    [...document.querySelectorAll(z.sel)].slice(z.from).forEach((n, i) => { const q = n.getBoundingClientRect(), dx = z.x - q.left - q.width / 2, dy = z.y - q.top - q.height / 2, a = ((i * 37) % 50) - 25; if (n.animate) n.animate([{ transform: `translate(${dx}px,${dy}px) rotate(${a}deg) scale(.18)`, opacity: 0 }, { opacity: 1, offset: 0.2 }, { transform: `translate(0,0) rotate(${-a / 8}deg) scale(1.05)`, offset: 0.72 }, { transform: 'none', opacity: 1 }], { duration: 820, delay: i * 60, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }); });
  }
  run(v) { v.muted = true; if (v._in && v.dataset.off !== '1' && !this.state.still && !this.state.open) v.play().catch(() => {}); else v.pause(); }
  scan() { document.querySelectorAll('video[data-auto]').forEach((v) => { if (this.io && !v._ob) { v._ob = 1; this.io.observe(v); } this.run(v); }); }
  componentDidUpdate(a, b) {
    const S = this.state, q = (s) => document.querySelector(s), h = q('video[data-pre]');
    if (h && S.hov !== b.hov) { h.muted = true; h.play().catch(() => {}); }
    this.paint(); this.scan(); this.fling();
    if (S.open !== b.open) {
      const d = q('[data-dlg]'), m = q('video[data-main]');
      if (d) { if (!b.open) this.from = document.activeElement; d.focus({ preventScroll: true }); if (m) m.play().catch(() => {}); }
      else if (this.from) this.from.focus({ preventScroll: true });
      document.documentElement.style.overflow = d ? 'hidden' : '';
    }
  }
  renderVals() {
    const S = this.state, set = (o) => this.setState(o), nav = {};
    ['virsus', 'reels', 'maketai', 'websaitai', 'kontaktai'].forEach((id) => { nav[id] = (e) => { e.preventDefault(); const t = document.getElementById(id); if (t) t.scrollIntoView({ behavior: S.still ? 'auto' : 'smooth' }); }; });
    const mk = (v, i) => ({ ...v, n: i, src: ASSET.media(v.id + '.mp4'), prev: ASSET.prev(v.id + '.mp4'), poster: ASSET.media(v.id + '.jpg'), bg: { backgroundImage: 'url(' + ASSET.media(v.id + '.jpg') + ')' }, box: v.w ? 'bx ls' : 'bx', band: 'band c' + (i % 4) + (i % 2 ? ' flip' : ''), auto: i < CFG.auto, hov: i >= CFG.auto && S.hov === v.id, label: v.c + ', ' + v.t + ', paleisti video', open: () => set({ open: v.id, hov: '' }), over: () => { if (!S.still) set({ hov: v.id }); }, out: () => set({ hov: '' }) });
    const all = VIDEOS.filter((v) => !v.w).map(mk), vids = all.slice(0, S.nr), wide = VIDEOS.filter((v) => v.w).map((v) => ({ ...mk(v, 99) }));
    const letters = [['utma', 'I'], ['fomo-rausva', 'F'], ['akropolis', 'Y']].map(([id, n]) => { const v = mk(VIDEOS.find((x) => x.id === id), 0); return { ...v, cls: 'lt ' + n, label: 'Raidė ' + n + ': ' + v.c + ', ' + v.t + ', paleisti video' }; });
    const cols = WALL.map((w, i) => ({ cls: 'dc ' + (i % 2 ? 'up' : 'dn') + (S.still ? ' stop' : ''), cards: w.concat(w).map(([id, kind], j) => ({ cls: 'card' + (kind === 'a' ? ' sq' : ''), src: ASSET.tile(id + '.webp'), vid: kind === 'l' && j < w.length ? ASSET.prev(id + '.mp4') : '', st: { '--l': ((i * 5 + (j % w.length) * 11) % 32) + 's' } })) }));
    const par = (e) => { if (S.still) return; const h = e.currentTarget, b = h.getBoundingClientRect(), d = h.querySelector('.drift'); if (d) { d.style.setProperty('--mx', ((e.clientX - b.left) / b.width - 0.5) * -46 + 'px'); d.style.setProperty('--my', ((e.clientY - b.top) / b.height - 0.5) * -34 + 'px'); } };
    const by = (id) => mk(VIDEOS.find((x) => x.id === id), 0), H = CFG.hero, hero = { grab: (e) => this.grab(e) };
    const burst = (key, step, sel) => (e) => { const q = e.currentTarget.getBoundingClientRect(); this.bz = { sel, from: document.querySelectorAll(sel).length, x: q.left + q.width / 2, y: q.top + q.height / 2 }; set({ [key]: S[key] + step }); };
    const fan = (L) => L.slice(0, 5).map((src, i, A) => ({ src, st: { '--i': String(i - (A.length - 1) / 2) } }));
    if ('di'.includes(H)) {
      const N = CLIPS.length, ad = (L, n) => L.slice(0, n).map(([f, c]) => ({ src: ASSET.img(f + '.webp'), alt: c + ' reklamos maketas' })), fa = (L, n) => fan(L.slice(n).map(([f]) => ASSET.img(f + '.webp')));
      hero.trio = ['I', 'F', 'Y'].map((n, o) => ({ cls: 'lt ' + n, vs: CLIPS.map(([id], i) => { const on = i === (S.clip + o - 1 + N) % N; return { ...by(id), off: on ? '0' : '1', vis: on ? 'on' : '' }; }) }));
      hero.orbit = CLIPS.map(([id], i) => { const v = by(id); return { ...v, cls: 'rc' + (i === S.clip ? ' now' : ''), pl: i % 3 === 1, st: { '--i': String(i) }, tap: () => { if (!this.moved) v.open(); this.moved = false; } }; });
      Object.assign(hero, { d2c: ad(D2C, S.nd), b2b: ad(B2B, S.nb), moreD: S.nd < D2C.length, moreB: S.nb < B2B.length, deckD: fa(D2C, S.nd), deckB: fa(B2B, S.nb), deckR: fan(all.slice(S.nr).map((v) => v.poster)), burstR: burst('nr', CFG.step, '#reels .wall .vid'), burstD: burst('nd', 8, '.d2c .ads img'), burstB: burst('nb', 8, '.b2b .ads img'), burstW: burst('nw', 9, '.st'), moreW: S.nw < SITES.length,
        webs: SITES.slice(0, S.nw).map(([f, n, t, dom]) => ({ n, t, dom, url: 'https://' + dom, dv: ASSET.web(f + '-d.mp4'), mv: ASSET.web(f + '-m.mp4'), dp: ASSET.web(f + '-dv.jpg'), mp: ASSET.web(f + '-mv.jpg'), da: n + ' svetainė kompiuteryje', ma: n + ' svetainė telefone' })) });
    }
    if ('dei'.includes(H)) {
      hero.clips = CLIPS.map(([id], i) => ({ ...by(id), off: i === S.clip ? '0' : '1', vis: i === S.clip ? 'on' : '' })); hero.clip = hero.clips[S.clip];
      hero.strip = [0, 1, 2].flatMap(() => CLIPS.map(([id, w], i) => ({ c: by(id).c, w: { width: w + 'px' }, bg: { backgroundImage: 'url(' + ASSET.tile(id + '.webp') + ')' }, au: { backgroundImage: WAVE, backgroundPosition: -i * 47 + 'px 0' } })));
    }
    if (H === 'f') hero.rings = [RING, [...RING].reverse()].map((L, k) => ({ cls: 'tilt' + (k ? ' two' : ''), dir: k ? '-1' : '1', cards: L.map((id, i) => { const v = by(id); return { ...v, pl: i % 3 === 0, st: { '--i': String(i) }, tap: () => { if (!this.moved) v.open(); this.moved = false; } }; }) }));
    if (H === 'g') hero.panels = PANELS.map(([n, vb, d, ids], k) => { const at = S.pn[k] % ids.length, vs = ids.map((id, i) => ({ ...by(id), off: i === at ? '0' : '1', vis: i === at ? 'on' : '' })); return { cls: 'pl ' + n + ' s' + ((k * 2 + S.pn[k]) % 5), vb, d, vs, c: vs[at].c, open: vs[at].open, label: 'Raidė ' + n + ': ' + vs[at].label }; });
    if (H === 'h') hero.pile = PILE.map(([id, kind], i) => { const p = S.pz[i], v = kind === 'a' ? null : by(id); return { cls: 'pc' + (v ? '' : ' sq'), src: v ? v.poster : ASSET.img(id + '.webp'), alt: v ? v.c : 'Reklamos maketas', vid: kind === 'l' ? v.prev : '', st: { left: p.x + '%', top: p.y + '%', rotate: p.r + 'deg', zIndex: String(p.z), '--i': String(i) }, down: (e) => { if (!e.button) this.lift(e, i, v && v.open); } }; });
    const igs = IG.map(([id, c, t]) => ({ id, c, t, url: 'https://www.instagram.com/reel/' + id + '/', frame: 'https://www.instagram.com/reel/' + id + '/embed/', box: 'bx', open: (e) => { if (ASSET.frames) { e.preventDefault(); set({ open: id }); } } }));
    const list = igs.some((x) => x.id === S.open) ? igs : wide.some((x) => x.id === S.open) ? wide : all, at = list.findIndex((x) => x.id === S.open);
    const go = (n) => set({ open: list[(at + n + list.length) % list.length].id });
    return { ...hero, nav, letters, cols, par, vids, wide, igs: S.ig ? igs : [], ig: S.ig, moreR: S.nr < all.length, moreIg: S.nr >= all.length && !S.ig, showIg: () => set({ ig: true }), addR: () => set({ nr: S.nr + CFG.step }),
      ads: ADS.slice(0, S.na).map(([f, c]) => ({ src: ASSET.img(f), c, alt: c + ' reklamos maketas' })), moreA: S.na < ADS.length, addA: () => set({ na: S.na + CFG.astep }),
      logos: LOGOS.map(([f, n, w]) => ({ n, src: ASSET.logo(f), st: { width: w + 'px' } })),
      sites: WEBS.map(([f, n, t, dom]) => ({ n, t, dom, url: 'https://' + dom, d: ASSET.web(f + '-d.webp'), m: ASSET.web(f + '-m.webp'), da: n + ' svetainė kompiuteryje', ma: n + ' svetainė telefone' })),
      toggle: () => set({ still: !S.still }), toggleText: S.still ? 'Paleisti judantį vaizdą' : 'Sustabdyti judantį vaizdą',
      dlg: at >= 0, cur: at >= 0 ? { frame: '', src: '', poster: '', ...list[at] } : {}, next: () => go(1), prev: () => go(-1), close: () => set({ open: '' }), back: (e) => { if (e.target === e.currentTarget) set({ open: '' }); },
      keys: (e) => { if (e.key === 'Escape') set({ open: '' }); else if (e.key === 'ArrowRight' && e.target.tagName !== 'VIDEO') go(1); else if (e.key === 'ArrowLeft' && e.target.tagName !== 'VIDEO') go(-1); else if (e.key === 'Tab') { const f = [...e.currentTarget.querySelectorAll('button,video,iframe')], i = f.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } } },
      copied: S.cop ? 'Nukopijuota' : 'Kopijuoti adresą', copy: () => { if (navigator.clipboard) navigator.clipboard.writeText('projektai@ify.lt').then(() => set({ cop: true }), () => {}); } };
  }
}
// Full site built on variant 8: pages and client pages share this one component. CFG.page picks the page, CFG.client the client.
const KINDS = [['', 'Viskas'], ['sportas', 'Sportas'], ['pramogos', 'Pramogos'], ['grozis', 'Grožis ir sveikata'], ['prekyba', 'Prekyba'], ['maistas', 'Maistas'], ['auto', 'Auto'], ['nt', 'Būstas']];
const PL = (n, a) => n + ' ' + (n % 10 === 1 && n % 100 !== 11 ? a[0] : n % 10 === 0 || (n % 100 > 10 && n % 100 < 20) ? a[2] : a[1]);
const W_R = ['reelsas', 'reelsai', 'reelsų'], W_A = ['maketas', 'maketai', 'maketų'];
class Component extends Base {
  constructor(p) { super(p); Object.assign(this.state, { f: '', pick: [], nw: CFG.page === 'home' ? 1 : 9 }); }
  renderVals() {
    const o = super.renderVals(), S = this.state, set = (x) => this.setState(x), P = CFG.page, me = CFG.client;
    const cli = (n) => CLIENTS.find((c) => c.n === n), url = (n) => { const c = cli(n); return c ? URL_(c.s) : ''; };
    const film = (v) => ({ id: v.id, c: v.c, t: v.t, k: KIND[v.id], w: !!v.w, src: ASSET.media(v.id + '.mp4'), prev: ASSET.prev(v.id + '.mp4'), poster: ASSET.media(v.id + '.jpg'), bg: { backgroundImage: 'url(' + ASSET.media(v.id + '.jpg') + ')' }, box: v.w ? 'bx ls' : 'bx', label: v.c + ', ' + v.t + ', paleisti video', frame: '', img: '', open: () => set({ open: v.id }) });
    const ad = ([f, c], g) => ({ id: 'm-' + f, c: AN[f] || c, t: 'Reklamos maketas', g, src: '', frame: '', img: ASSET.img(f + '.webp'), alt: c + ' reklamos maketas', label: c + ' reklamos maketas, padidinti', box: 'bx pic', open: () => set({ open: 'm-' + f }) });
    const films = VIDEOS.map(film), ads = [...D2C.map((a) => ad(a, 'd2c')), ...B2B.map((a) => ad(a, 'b2b'))];
    const igs = IG.map(([id, c, t]) => ({ id, c, t, src: '', img: '', url: 'https://www.instagram.com/reel/' + id + '/', frame: 'https://www.instagram.com/reel/' + id + '/embed/', box: 'bx', open: (e) => { if (ASSET.frames) { e.preventDefault(); set({ open: id }); } } }));
    const webs = SITES.map(([f, n, t, dom]) => ({ n, t, dom, url: 'https://' + dom, page: url(n), dv: ASSET.web(f + '-d.mp4'), mv: ASSET.web(f + '-m.mp4'), dp: ASSET.web(f + '-dv.jpg'), mp: ASSET.web(f + '-mv.jpg'), da: n + ' svetainė kompiuteryje', ma: n + ' svetainė telefone' }));
    const work = (c) => ({ films: films.filter((v) => v.c === c.n), ads: ads.filter((a) => a.c === c.n), igs: igs.filter((g) => c.ig.includes(g.c)), webs: webs.filter((w) => w.n === c.n) });
    // filters look like clips on the timeline: the wider the clip, the more work in it
    const filt = (L, sel, ks, of) => ks.map(([k, n]) => ({ k, n, q: k ? L.filter((x) => of(x) === k).length : L.length })).filter((x) => x.q).map((x) => ({ ...x, cls: 'fc' + (S.f === x.k ? ' on' : ''), on: S.f === x.k ? 'true' : 'false', st: { flexGrow: String(Math.max(3, x.k ? x.q : 7)) }, go: (e) => { const q = e.currentTarget.getBoundingClientRect(); this.bz = { sel, from: 0, x: q.left + q.width / 2, y: q.top + q.height / 2 }; set({ f: x.k }); } }));
    const x = { url: { home: URL_(''), reelsai: URL_('reelsai'), maketai: URL_('maketai'), websaitai: URL_('websaitai'), klientai: URL_('klientai'), kontaktai: URL_('kontaktai') }, cur_: {}, filters: [] };
    ['reelsai', 'maketai', 'websaitai', 'klientai', 'kontaktai'].forEach((k) => { x.cur_[k] = P === k || (k === 'klientai' && P === 'client') ? 'page' : ''; });
    let list = [];
    if (P === 'home') {
      list = films.some((v) => v.id === S.open && v.w) ? films.filter((v) => v.w) : films.filter((v) => !v.w);
      x.moreR = S.nr === CFG.reels; x.allR = !x.moreR; x.webs = webs.slice(0, S.nw);
      x.d2c = ads.filter((a) => a.g === 'd2c').slice(0, S.nd); x.b2b = ads.filter((a) => a.g === 'b2b').slice(0, S.nb); if (ads.some((a) => a.id === S.open)) list = ads;
    }
    if (P === 'reelsai') {
      const fit = (v) => !S.f || v.k === S.f; x.filters = filt(films, '#sarasas .vid', KINDS, (v) => v.k);
      x.tall = films.filter((v) => !v.w && fit(v)); x.wides = films.filter((v) => v.w && fit(v)); x.hasW = x.wides.length > 0; x.igAll = igs;
      list = igs.some((g) => g.id === S.open) ? igs : [...x.tall, ...x.wides];
    }
    if (P === 'maketai') { x.filters = filt(ads, '#sarasas .ad', [['', 'Visi maketai'], ['d2c', 'D2C'], ['b2b', 'B2B ir paslaugos']], (a) => a.g); list = x.ads = ads.filter((a) => !S.f || a.g === S.f); }
    if (P === 'websaitai') x.webs = webs;
    const cards = CLIENTS.map((c) => { const w = work(c), a = w.films[0], r = w.films.length + w.igs.length, im = a ? a.poster : w.webs[0] ? w.webs[0].dp : w.ads[0] ? w.ads[0].img : ''; return { ...c, w, url: URL_(c.s), im, hasIm: !!im, lg: im || !c.l ? '' : ASSET.logo(c.l), noIm: !im, sum: [r && PL(r, W_R), w.ads.length && PL(w.ads.length, W_A), w.webs.length && 'websaitas'].filter(Boolean).join(', ') }; });
    if (P === 'klientai') { x.filters = filt(cards, '#sarasas .cc', KINDS, (c) => c.k); x.cards = cards.filter((c) => !S.f || c.k === S.f); }
    if (P === 'client') {
      const i = cards.findIndex((c) => c.s === me), c = cards[i], w = c.w, nx = cards[(i + 1) % cards.length], em = ASSET.frames && !w.films.length ? w.igs.slice(0, 4) : []; // no own film file: play the Instagram posts on the page
      x.me = { n: c.n, k: KINDS.find((k) => k[0] === c.k)[1], sum: c.sum, hasF: w.films.length > 0, hasA: w.ads.length > 0, hasW: w.webs.length > 0, hasI: w.igs.length > em.length, hasE: em.length > 0, ems: em, ecls: 'ems n' + Math.min(2, em.length), tall: w.films.filter((v) => !v.w), wides: w.films.filter((v) => v.w), hasWide: w.films.some((v) => v.w), ads: w.ads, igs: w.igs.slice(em.length), fcls: 'cw n' + Math.min(3, w.films.filter((v) => !v.w).length), acls: 'ca n' + Math.min(3, w.ads.length), hasT: w.films.some((v) => !v.w) }; x.webs = w.webs; x.nx = { n: nx.n, url: nx.url };
      list = [w.films, w.ads, w.igs].find((L) => L.some((v) => v.id === S.open)) || [];
    }
    if (P === 'kontaktai') {
      const need = ['Reelsai', 'Reklamos maketai', 'Websaitas'];
      x.needs = need.map((n) => ({ n, cls: 'fc' + (S.pick.includes(n) ? ' on' : ''), on: S.pick.includes(n) ? 'true' : 'false', go: () => set({ pick: S.pick.includes(n) ? S.pick.filter((p) => p !== n) : [...S.pick, n] }) }));
      const p = need.filter((n) => S.pick.includes(n)).join(', ');
      x.mailto = 'mailto:projektai@ify.lt?subject=' + encodeURIComponent('Užklausa' + (p ? ': ' + p.toLowerCase() : '')) + '&body=' + encodeURIComponent('Sveiki,\n\n' + (p ? 'mums reikia: ' + p.toLowerCase() + '.\n\n' : '') + 'Įmonė:\nKą norim pasiekti:\nTelefonas:\n');
    }
    x.logos = LOGOS.map(([f, n, w]) => ({ n, src: ASSET.logo(f), st: { width: w + 'px' }, url: url(n === 'Kaluma' ? 'KaLuma' : n) || URL_('klientai') }));
    const at = list.findIndex((v) => v.id === S.open), go = (n) => set({ open: list[(at + n + list.length) % list.length].id }), c = at >= 0 ? list[at] : null, pu = c ? url(c.c) : '';
    return { ...o, ...x, dlg: !!c, many: list.length > 1, cur: c ? { poster: '', ...c, page: pu, hasPage: !!pu && P !== 'client' } : {}, next: () => go(1), prev: () => go(-1),
      keys: (e) => { if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && list.length < 2) return; if (e.key === 'Escape') set({ open: '' }); else if (e.key === 'ArrowRight' && e.target.tagName !== 'VIDEO') go(1); else if (e.key === 'ArrowLeft' && e.target.tagName !== 'VIDEO') go(-1); else if (e.key === 'Tab') { const f = [...e.currentTarget.querySelectorAll('button,a,video,iframe')], i = f.indexOf(document.activeElement); if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } } } };
  }
}
