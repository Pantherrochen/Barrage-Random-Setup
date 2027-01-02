// script.js (updated)
// Data
const data = {
  bonusTiles: ["Bonus A","Bonus B","Bonus C","Bonus D","Bonus E","Bonus F","Bonus G","Bonus H"],
  advTech: ["Base I", "Elevation I", "Conduit I", "Powerhouse I", "Wildcard I", "Private Building 1"],
  externalWorks: [
    { label: "External Work 1", filename: "externalworks1.png" },
    { label: "External Work 2", filename: "externalworks2.png" },
    { label: "External Work 3", filename: "externalworks3.png" },
    { label: "External Work 4", filename: "externalworks4.png" },
    { label: "External Work 5", filename: "externalworks5.png" }
  ],
  privateBuildings: [
    { label: "Cofferdam", filename: "cofferdam.jpg" },
    { label: "Control Station", filename: "controlstation.jpg" },
    { label: "Customer Office", filename: "costumeroffice.jpg" },
    { label: "Development Office", filename: "developmentoffice.jpg" },
    { label: "Energy Relay Field", filename: "energyrelayfield.jpg" },
    { label: "Financial Division", filename: "financialdivision.jpg" },
    { label: "Loan Agency", filename: "loanagency.jpg" },
    { label: "Research Lab", filename: "researchlab.jpg" },
    { label: "Robot Factory", filename: "robotfactory.jpg" },
    { label: "Wind Farm", filename: "windfarm.jpg" }
  ],
  objectives: ["Objective 1","Objective 2","Objective 3","Objective 4","Objective 5","Objective 6"],
  startingDamsM: ["m1", "m2", "m3", "m4"],
  startingDamsH: ["h1", "h2", "h3"],
  startingDamsP: ["p1", "p2", "p3"],
  headstreams: ["Headstream A","Headstream B","Headstream C","Headstream D","Headstream E","Headstream F","Headstream G","Headstream H"],
  nationalContracts: ["Contract 1","Contract 2","Contract 3","Contract 4","Contract 5","Contract 6"],
  nations: ["Germany","France","Italy","USA"],
  additionalNations: ["Netherlands"],
  startContracts: ["Start 1","Start 2","Start 3","Start 4"],
  officers: ["Wilhelm Adler","Graziano Del Monte","Viktor Fiesler","Jill McDowell","Solomon P. Jordan","Anton Krylov","Mahiri Sekibo"],
  additionalOfficers: ["Simone Luciani", "Tommaso Battista"],
  leeghwaterOfficers: ["Simone Luciani", "Tommaso Battista", "Leslie Spencer", "Margot Fouché"]
};

// Single rulebook passages, cut from the core game and Leeghwater rulebooks.
// Both languages use the same file names.
const ruleExcerptDirectories = {
  en: 'assets/images/rules/excerpts',
  de: 'assets/images/rules/excerpts/de'
};

const objectiveRules = {
  'Objective 1': { file: 'objective-1.webp' },
  'Objective 2': { file: 'objective-2.webp' },
  'Objective 3': { file: 'objective-3.webp' },
  'Objective 4': { file: 'objective-4.webp' },
  'Objective 5': { file: 'objective-5.webp' },
  'Objective 6': { file: 'objective-6.webp' }
};

const advTechRules = {
  'Base I': { file: 'tech-base.webp' },
  'Elevation I': { file: 'tech-elevation.webp' },
  'Conduit I': { file: 'tech-conduit.webp' },
  'Powerhouse I': { file: 'tech-powerhouse.webp' },
  'Wildcard I': { file: 'tech-wildcard.webp' },
  'Private Building 1': { file: 'tech-privatebuilding.webp' }
};

const nationRules = {
  'France': { file: 'nation-france.webp' },
  'Germany': { file: 'nation-germany.webp' },
  'Italy': { file: 'nation-italy.webp' },
  'Netherlands': { file: 'nation-netherlands.webp' },
  'USA': { file: 'nation-usa.webp' }
};

const officerRules = {
  'Anton Krylov': { file: 'officer-anton-krylov.webp' },
  'Graziano Del Monte': { file: 'officer-graziano-del-monte.webp' },
  'Jill McDowell': { file: 'officer-jill-mcdowell.webp' },
  'Leslie Spencer': { file: 'officer-leslie-spencer.webp' },
  'Mahiri Sekibo': { file: 'officer-mahiri-sekibo.webp' },
  'Margot Fouché': { file: 'officer-margot-fouche.webp' },
  'Simone Luciani': { file: 'officer-simone-luciani.webp' },
  'Solomon P. Jordan': { file: 'officer-solomon-p-jordan.webp' },
  'Tommaso Battista': { file: 'officer-tommaso-battista.webp' },
  'Viktor Fiesler': { file: 'officer-victor-fiesler.webp' },
  'Wilhelm Adler': { file: 'officer-wilhelm-adler.webp' }
};

// Symbols on each external work: the required machineries and the immediate reward.
// The texts are in externalWorkTexts, the pictures in assets/images/rules/symbols.
const symbolDirectory = 'assets/images/rules/symbols';

const externalWorkRules = {
  'External Work 1': { cost: ['excavator-1'], reward: ['credits-3', 'contract'] },
  'External Work 2': { cost: ['mixer-2'], reward: ['points-4', 'base'] },
  'External Work 3': { cost: ['excavator-2'], reward: ['credits-4', 'technology'] },
  'External Work 4': { cost: ['mixer-1', 'excavator-1'], reward: ['credits-2', 'powerhouse'] },
  'External Work 5': { cost: ['mixer-1'], reward: ['credits-3', 'rotate-2'] }
};

// Interface texts. The German wording follows the German rulebooks
// (Wasserkraft and Das Leeghwater-Projekt), rule texts are quoted from them.
const texts = {
  en: {
    gameName: 'Barrage',
    setupOptions: 'Setup options',
    gameVersion: 'Game version',
    selectPlayers: 'Select players:',
    baseGame: 'Barrage Base Game',
    additionalNations: 'Additional nations and officers',
    leeghwater: 'The Leeghwater Project',
    generate: 'Random Generate',
    save: 'Save setup as .jpg',
    leeghwaterOptions: 'Leeghwater Options',
    leeghwaterOptionsText: 'Adds Netherlands, the expanded officer pool, two bonus tiles, the private building tech tile, external works and private buildings.',
    baseGamePlus: 'Base Game Plus',
    baseGamePlusText: 'Adds Netherlands, Simone Luciani and Tommaso Battista.',
    emptyNote: 'Choose your options, then press Random Generate to draw a setup.',
    rulesHint: 'Hint: click any + symbol to see its rules.',
    generatedSetup: 'Generated Setup',
    bonusTiles: 'Bonus Tiles (I - V)',
    advTechTiles: 'Advanced Technology Tiles',
    advTechTile: 'Advanced Technology Tile',
    nationalContracts: 'National Contract Tiles',
    objectiveTiles: 'Objective Tile',
    objectiveTile: 'Objective Tile',
    startingDams: 'Starting Dams',
    startingDamTop: 'Starting Dam Top',
    startingDamMiddle: 'Starting Dam Middle',
    startingDamBottom: 'Starting Dam Bottom',
    headstreamTiles: 'Headstream Tiles',
    headstream: 'Headstream',
    externalWorks: 'External Works',
    privateBuildings: 'Private Buildings',
    playerPicks: 'Player Picks',
    specialAbility: 'Special ability',
    nationboard: 'Nationboard',
    enlarge: 'Click to enlarge',
    officer: 'Officer',
    startingContract: 'Starting contract',
    openRules: 'Open rules',
    viewRules: 'Click to view rules',
    closeImage: 'Close enlarged image',
    exportUnavailable: 'Image export is not available right now.',
    exportFailed: 'Could not create the JPG download.',
    exportFilename: 'barrage-setup.jpg',
    noticeButton: 'Creator and rights information',
    credit: 'Barrage Helper, created by Pantherrochen. Private, non-commercial fan project without ads or income. Not an official product and not affiliated with the publisher.',
    rightsNote: 'The rights to the game, names and images belong to Cranio Creations, Feuerland Spiele and the respective authors. No infringement of rights is intended. Rights holders can get in touch at',
    rightsNoteEnd: ', and any content objected to will be removed promptly. The rule excerpts come from the Barrage rulebook.',
    // the English company passages already contain the introduction
    companyIntro: [],
    copyEffect: name=>`Effect if you copy ${name}:`,
    // Rulebook notes on copying another officer with Mahiri Sekibo's special ability
    mahiriCopyNotes: {
      'Anton Krylov': "you can copy another Technology tile on your Construction Wheel. To do so, you don't need to insert any tile in the Construction Wheel. You still have to insert the required amount of Machineries.",
      'Graziano Del Monte': "your level 3 Dams can collect up to 4 Water Drops for the duration of the current turn and as long as the 4 Water Drops don't leave the Dam.",
      'Leslie Spencer': 'You can copy the special ability without using the corresponding special Technology tile: just put the number of Machineries required by the External Work in the open segment of the Construction Wheel. Then, rotate your Wheel by one segment.',
      'Margot Fouché': "You can copy perform the special action of a Private Building tile you have activated by placing one of your Engineers in the Bank. You don't receive any Credit from the Bank.",
      'Simone Luciani': "If you are performing an action in the Contract Office, you'll be able to acquire new Contracts with a temporary Contract limit of 4. You'll be able to hold 4 Contracts in your personal supply until you fulfill one of them - after the fulfillment, your Contracts personal supply limit will get back to 3. If you are performing an action in the Turbine Station, you'll be able to fulfill multiple Contracts with that production action.",
      'Tommaso Battista': 'You can use one of your Engineer as if it was the Architect.'
    },
    requiredMachineries: 'Required Machineries',
    immediateReward: 'Immediate Reward',
    // Leeghwater rulebook (External Works) and core game rulebook (Basic Symbols, Workshop)
    externalWorkTexts: {
      'excavator-1': 'Take 1 Excavator from your personal supply and put it in the general supply.',
      'excavator-2': 'Take 2 Excavators from your personal supply and put them in the general supply.',
      'mixer-1': 'Take 1 Concrete Mixer from your personal supply and put it in the general supply.',
      'mixer-2': 'Take 2 Concrete Mixers from your personal supply and put them in the general supply.',
      'credits-2': 'Gain 2 Credits. Take them from the general supply.',
      'credits-3': 'Gain 3 Credits. Take them from the general supply.',
      'credits-4': 'Gain 4 Credits. Take them from the general supply.',
      'points-4': 'Score 4 Victory points. Move your VP marker accordingly.',
      'contract': "Fulfill one face up Contract in your personal supply requiring 4 Energy Units (or less). You don't need to produce energy to get the reward.",
      'technology': "Take one available Advanced Technology tile. You don't need to place Engineers or pay the Credits to take the tile.",
      'powerhouse': "Build a Powerhouse. You don't need to place Engineers, to insert the Technology tile or the Machineries. However, if you decide to build the Powerhouse in a construction space with a red-bordered icon, you still have to pay 3 Credits.",
      'base': "Build a Base in a building space in the Plains area. You don't need to place Engineers, to insert the Technology tile or the Machineries. However, if you decide to build the Base in a construction space with a red-bordered icon, you still have to pay 3 Credits.",
      'rotate-2': 'Rotate your Construction Wheel by 2 segments. After each rotation of the wheel (each segment) you must immediately take back any Machineries or Technology tiles that are back in the open segment.'
    },
    items: {}
  },
  de: {
    // \u00ad marks where a long heading may break on a phone
    gameName: 'Wasserkraft',
    setupOptions: 'Optionen für den Aufbau',
    gameVersion: 'Spielversion',
    selectPlayers: 'Anzahl der Spieler:',
    baseGame: 'Wasserkraft Grundspiel',
    additionalNations: 'Weitere Unternehmen und Chefingenieure',
    leeghwater: 'Das Leeghwater-Projekt',
    generate: 'Zufälliger Aufbau',
    save: 'Aufbau als .jpg speichern',
    leeghwaterOptions: 'Das Leeghwater-Projekt',
    leeghwaterOptionsText: 'Ergänzt die Niederlande, 4 neue Chefingenieure, 2 neue Bonusplättchen, das fortgeschrittene Technologieplättchen „Gebäude“, Auftragsarbeiten und private Gebäude.',
    baseGamePlus: 'Grundspiel Plus',
    baseGamePlusText: 'Ergänzt die Niederlande, Simone Luciani und Tommaso Battista.',
    emptyNote: 'Wählt eure Optionen und drückt dann auf „Zufälliger Aufbau“.',
    rulesHint: 'Tipp: Klickt auf ein +, um die passende Regel zu sehen.',
    generatedSetup: 'Allgemeiner Aufbau',
    bonusTiles: 'Bonusplättchen (I – V)',
    advTechTiles: 'Fortgeschrittene Technologie\u00adplättchen',
    advTechTile: 'Fortgeschrittenes Technologieplättchen',
    nationalContracts: 'Staatliche Vertrags\u00adplättchen',
    objectiveTiles: 'Ziel\u00adplättchen',
    objectiveTile: 'Zielplättchen',
    startingDams: 'Startauf\u00adstellungs\u00adplättchen',
    startingDamTop: 'Startaufstellungsplättchen Berge',
    startingDamMiddle: 'Startaufstellungsplättchen Hügel',
    startingDamBottom: 'Startaufstellungsplättchen Vorland',
    headstreamTiles: 'Quellen\u00adplättchen',
    headstream: 'Quelle',
    externalWorks: 'Auftragsarbeiten',
    privateBuildings: 'Private Gebäude',
    playerPicks: 'Auswahl der Unternehmen',
    specialAbility: 'Spezialfähigkeit',
    nationboard: 'Unternehmensplan',
    enlarge: 'Zum Vergrößern klicken',
    officer: 'Chefingenieur',
    startingContract: 'Startvertrag',
    openRules: 'Regel öffnen',
    viewRules: 'Klicken, um die Regel zu sehen',
    closeImage: 'Vergrößertes Bild schließen',
    exportUnavailable: 'Das Bild kann gerade nicht gespeichert werden.',
    exportFailed: 'Die JPG-Datei konnte nicht erstellt werden.',
    exportFilename: 'wasserkraft-aufbau.jpg',
    noticeButton: 'Hinweise zu Ersteller und Rechtehinweisen',
    credit: 'Wasserkraft Helfer, erstellt von Pantherrochen. Privates, nicht kommerzielles Fanprojekt ohne Werbung und Einnahmen. Kein offizielles Produkt und keine Verbindung zum Verlag.',
    rightsNote: 'Die Rechte an Spiel, Namen und Abbildungen liegen bei Cranio Creations, Feuerland Spiele und den jeweiligen Urhebern. Eine Verletzung von Rechten ist nicht beabsichtigt. Rechteinhaber können sich unter',
    rightsNoteEnd: ' melden, beanstandete Inhalte werden umgehend entfernt. Die Regelausschnitte stammen aus der Wasserkraft-Anleitung.',
    companyIntro: [['Unternehmenspläne', 'Das Einkommen für den Bau gewisser Bauteile ist auf allen Unternehmensplänen unterschiedlich. Außerdem hat jedes Unternehmen eine einzigartige Spezialfähigkeit, die jedoch erst aktiviert wird, wenn ihr euer drittes Turbinenhaus gebaut habt. Sobald ihr euer zweites Turbinenhaus gebaut habt, erhaltet ihr einen permanenten Bonus von +1 bei jeder Energieproduktion. Sobald ihr euer viertes Turbinenhaus gebaut habt, erhaltet ihr einen zusätzlichen permanenten Bonus von +2 bei jeder Energieproduktion, insgesamt also +3.']],
    copyEffect: name=>`Wenn du ${name} kopierst:`,
    mahiriCopyNotes: {
      'Anton Krylov': 'Du darfst 1 Technologieplättchen auf deiner Bauscheibe kopieren. Baue, ohne ein Technologieplättchen in das obere Segment deiner Bauscheibe zu platzieren. Platziere ganz normal die benötigten Maschinen.',
      'Graziano Del Monte': 'Die Fähigkeit, 4 Wasser zu stauen, gilt für deine weitere Aktion und danach so lange, bis du mit den zusätzlichen Wassereinheiten Energie produzierst.',
      'Leslie Spencer': 'Du kannst die Sonderfähigkeit kopieren, ohne das Sondertechnologieplättchen zu nutzen. Lege die benötigten Maschinen in das oberste Segment deiner Bauscheibe und drehe sie danach um 1 Schritt.',
      'Margot Fouché': 'Du kannst die Aktion eines von dir aktivierten privaten Gebäudeplättchens nutzen, indem du 1 deiner Arbeiter auf der Bank platzierst. Du erhältst dafür kein Geld.',
      'Simone Luciani': 'Wenn du mit deiner weiteren Aktion im Patentamt Verträge nimmst, darfst du nach der Aktion bis zu 4 Verträge behalten, so lange, bis du 1 davon erfüllst. Danach gilt für dich wieder das normale Limit von 3 Verträgen. Wenn du mit deiner weiteren Aktion in der Kraftwerkssteuerung Energie produzierst, darfst du mit dieser Energieproduktion mehrere Verträge erfüllen.',
      'Tommaso Battista': 'Du kannst einen der Arbeiter einsetzen, als wäre es der Architekt.'
    },
    requiredMachineries: 'Benötigte Maschinen',
    immediateReward: 'Sofortige Erträge',
    externalWorkTexts: {
      'excavator-1': 'Legt 1 Bagger aus eurem persönlichen Vorrat in den allgemeinen Vorrat.',
      'excavator-2': 'Legt 2 Bagger aus eurem persönlichen Vorrat in den allgemeinen Vorrat.',
      'mixer-1': 'Legt 1 Betonmischer aus eurem persönlichen Vorrat in den allgemeinen Vorrat.',
      'mixer-2': 'Legt 2 Betonmischer aus eurem persönlichen Vorrat in den allgemeinen Vorrat.',
      'credits-2': 'Erhaltet 2 Hydro aus dem allgemeinen Vorrat.',
      'credits-3': 'Erhaltet 3 Hydro aus dem allgemeinen Vorrat.',
      'credits-4': 'Erhaltet 4 Hydro aus dem allgemeinen Vorrat.',
      'points-4': 'Erhaltet 4 SP und bewegt euren Siegpunktmarker entsprechend.',
      'contract': 'Erfüllt einen offen vor euch ausliegenden Vertrag, der 4 oder weniger Energie erfordert. Ihr müsst keine Energie produzieren, um die Erträge zu erhalten.',
      'technology': 'Nehmt euch eines der auf dem Patentamtsplan ausliegenden fortgeschrittenen Technologieplättchen. Ihr müsst dafür keine Arbeiter platzieren oder Geld zahlen.',
      'powerhouse': 'Baut ein Turbinenhaus. Ihr müsst dafür keine Arbeiter einsetzen, kein Technologieplättchen nutzen und keine Maschinen ausgeben. Wenn ihr allerdings das Turbinenhaus auf einem Baufeld mit rotem Rahmen einsetzt, müsst ihr dafür 3 Hydro zahlen.',
      'base': 'Baut eine Grundmauer auf einem Bauplatz im Vorland. Ihr müsst dafür keine Arbeiter einsetzen, kein Technologieplättchen nutzen und keine Maschinen ausgeben. Wenn ihr allerdings die Grundmauer auf einem Baufeld mit rotem Rahmen einsetzt, müsst ihr dafür 3 Hydro zahlen.',
      'rotate-2': 'Dreht eure Bauscheibe um 2 Segmente. Nehmt nach jeder Drehung alle Maschinen und Technologieplättchen aus dem oberen Segment in euren Vorrat zurück.'
    },
    // German names of the tiles and companies in data
    items: {
      'Base I': 'Grundmauer I',
      'Elevation I': 'Erhöhung I',
      'Conduit I': 'Rohrwerk I',
      'Powerhouse I': 'Turbinenhaus I',
      'Wildcard I': 'Joker I',
      'Private Building 1': 'Gebäude I',
      'Cofferdam': 'Fangedamm',
      'Control Station': 'Kontrollstation',
      'Customer Office': 'Vermittlungsagentur',
      'Development Office': 'Entwicklungsbüro',
      'Energy Relay Field': 'Teslaspulen',
      'Financial Division': 'Finanzabteilung',
      'Loan Agency': 'Kreditbüro',
      'Research Lab': 'Forschungslabor',
      'Robot Factory': 'Roboterfabrik',
      'Wind Farm': 'Windpark',
      'Germany': 'Deutschland',
      'France': 'Frankreich',
      'Italy': 'Italien',
      'Netherlands': 'Niederlande'
    },
    // for numbered tiles such as "Contract 3"
    itemTypes: {
      'Bonus': 'Bonusplättchen',
      'External Work': 'Auftragsarbeit',
      'Objective': 'Zielplättchen',
      'Contract': 'Staatlicher Vertrag',
      'Start': 'Startvertrag'
    }
  }
};

const languageStorageKey = 'barrage-language';
let language = readStoredLanguage();

function readStoredLanguage(){
  try{
    return localStorage.getItem(languageStorageKey) === 'de' ? 'de' : 'en';
  }catch(error){
    // storage can be blocked by the browser
    return 'en';
  }
}

function t(key){
  return texts[language][key];
}

function itemName(name){
  const { items, itemTypes } = texts[language];
  if(items[name] || !itemTypes){
    return items[name] || name;
  }

  const numbered = name.match(/^(.+) (\w)$/);
  return numbered && itemTypes[numbered[1]] ? `${itemTypes[numbered[1]]} ${numbered[2]}` : name;
}

function setLanguage(newLanguage){
  language = newLanguage;
  try{
    localStorage.setItem(languageStorageKey, language);
  }catch(error){
    // the choice then only lasts until the page is closed
  }
  applyLanguage();
}

function applyLanguage(){
  document.documentElement.lang = language;
  document.title = `${t('gameName')} Random Setup`;
  $all('[data-i18n]').forEach(el=>{ el.textContent = t(el.dataset.i18n); });
  $all('[data-i18n-label]').forEach(el=>el.setAttribute('aria-label', t(el.dataset.i18nLabel)));
  $all('.language-btn').forEach(btn=>btn.setAttribute('aria-pressed', String(btn.dataset.lang === language)));
  syncToggleText();

  // keep the drawn setup, only its texts change
  if(window.lastSetup){
    renderSetup(window.lastSetup);
  }
}

function shuffle(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]] = [a[j],a[i]];
  }
  return a;
}

function pickN(arr,n){
  return shuffle(arr).slice(0,n);
}

function isPhoneScreen(){
  return window.matchMedia('(max-width: 720px)').matches;
}

function getStartingDamDirectory(){
  return 'assets/images-mobile/startingdams';
}

function getNationboardDirectory(){
  return 'assets/images-mobile/officers/nationboards';
}

function $(sel){return document.querySelector(sel)}
function $all(sel){return Array.from(document.querySelectorAll(sel))}

let players = 4;

// player buttons
$all('.player-btn').forEach(btn=>{
  btn.addEventListener('click',()=>{
    $all('.player-btn').forEach(b=>{
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-pressed', String(b === btn));
    });
    players = parseInt(btn.dataset.players,10);
  });
});

// game version: base game, additional nations or Leeghwater
function syncToggleText(){
  const leeghwaterChecked = $('#leeghwaterToggle').checked;
  const additionalChecked = $('#additionalNationsToggle').checked;
  const options = $('#leeghwaterOptions');
  const key = leeghwaterChecked ? 'leeghwaterOptions' : 'baseGamePlus';

  $('#leeghwaterOptionsTitle').textContent = t(key);
  $('#leeghwaterOptionsText').textContent = t(`${key}Text`);
  options.classList.toggle('hidden', !leeghwaterChecked && !additionalChecked);
}

$all('input[name="edition"]').forEach(input=>input.addEventListener('change', syncToggleText));
// the browser may restore an earlier choice on reload
applyLanguage();

$all('.language-btn').forEach(btn=>btn.addEventListener('click', ()=>setLanguage(btn.dataset.lang)));

$('#randomBtn').addEventListener('click', generateAll);
$('#exportBtn').addEventListener('click', saveSetupAsJpg);

function generateAll(){
  const expansionEnabled = $('#leeghwaterToggle').checked;
  const includeAdditionalNations = expansionEnabled || $('#additionalNationsToggle').checked;

  // Bonus Tiles: pick 5 of 6, order I-V
  const bonusPool = expansionEnabled ? data.bonusTiles : data.bonusTiles.slice(0, 6);
  const bonus = pickN(bonusPool,5);

  // Advanced Tech: pick 3 of 5, or 3 of 6 with Leeghwater
  const advPool = expansionEnabled ? data.advTech : data.advTech.slice(0, 5);
  const adv = pickN(advPool,3);

  // Objective: pick 1 of 6
  const obj = pickN(data.objectives,1)[0];

  // Starting Dams: exactly 3 tiles total (M top, H middle, P bottom)
  const startingDams = buildStartingDams();

  // Headstream: pick 4 of 8, order Basin I-IV
  const head = pickN(data.headstreams,4);

  // National Contracts: players - 1 out of 6
  const nContracts = pickN(data.nationalContracts, Math.max(0, players-1));

  // Player Packs: ALWAYS create 4 packs (nation + startContract + officer)
  // Nations: default 4 of 4, or 4 of 5 when additional nations are enabled
  const nationPool = includeAdditionalNations ? data.nations.concat(data.additionalNations) : data.nations;
  const nations = pickN(nationPool, 4);
  // Start contracts: pick 4 (there are 4 available)
  const starts = pickN(data.startContracts, Math.min(4, data.startContracts.length));
  // If there are fewer than 4 startContracts in data, allow repeats to fill to 4
  while(starts.length < 4){
    starts.push(...pickN(data.startContracts, 4 - starts.length));
  }
  // Officers: pick 4 distinct officers. Leeghwater adds all 4 new officers,
  // the additional nations option on its own adds only 2 of them.
  const extraOfficers = expansionEnabled
    ? data.leeghwaterOfficers
    : (includeAdditionalNations ? data.additionalOfficers : []);
  const officerPool = data.officers.concat(extraOfficers);
  const officers = pickN(officerPool,4);

  const externalWorks = expansionEnabled ? pickN(data.externalWorks,3) : [];
  const privateBuildings = expansionEnabled ? pickN(data.privateBuildings,5) : [];

  // Build exactly 4 packs
  const packs = [];
  for(let i=0;i<4;i++){
    packs.push({
      slot: i+1,                 // slot number 1..4 (available combinations)
      nation: nations[i],
      startContract: starts[i],
      officer: officers[i],
      assignedToPlayer: (i < players) ? (i+1) : null // if players<4, only first N slots are assigned
    });
  }

  // store last generated for export and for switching the language
  window.lastSetup = {players, bonus, adv, obj, startingDams, head, nContracts, packs, officerPool, expansionEnabled, externalWorks, privateBuildings};
  renderSetup(window.lastSetup);

  // reveal the results after the first draw
  document.body.classList.remove('no-setup');
  $('#exportBtn').disabled = false;
}

function renderSetup(setup){
  renderBonusTiles('#bonusList', setup.bonus.map(b=>({label:b})));
  renderAdvTechTiles('#advTechList', setup.adv.map(item=>({label:item})));
  renderObjectiveTile('#objective', setup.obj);
  renderStartingDamTiles('#startingDamsList', setup.startingDams);
  renderHeadstreamTiles('#headstreamList', setup.head);
  renderNationalContractTiles('#nationalContracts', setup.nContracts);
  renderPacks(setup.packs, setup.officerPool);
  renderExpansionTiles('#externalWorksList', setup.externalWorks, 'assets/images/externalworks', 'assets/images/officers/placeholder_officer.png', item=>getExternalWorkExcerpt(item.label));
  renderExpansionTiles('#privateBuildingsList', setup.privateBuildings, 'assets/images/privatbuildings', 'assets/images/officers/placeholder_officer.png', item=>({ file: `building-${item.filename.replace('.jpg', '.webp')}` }));
  $('#leeghwaterExpansion').classList.toggle('hidden', !setup.expansionEnabled);
}

function renderList(selector, items){
  const el = $(selector);
  el.innerHTML = '';
  items.forEach(it=>{
    const li = document.createElement('li');
    li.textContent = it;
    el.appendChild(li);
  });
}

function renderBonusTiles(selector, items){
  const el = $(selector);
  el.innerHTML = '';
  items.forEach((item, index)=>{
    const li = document.createElement('li');
    li.className = 'bonus-tile-item';

    const numeral = document.createElement('span');
    numeral.className = 'bonus-tile-number';
    numeral.textContent = roman(index + 1);

    const img = document.createElement('img');
    img.className = 'bonus-tile-image';
    img.alt = itemName(item.label);
    setImageWithFallback(img, 'assets/images/bonustiles', getBonusTileFilename(item.label), 'assets/images/officers/placeholder_officer.png');

    li.appendChild(numeral);
    li.appendChild(img);
    el.appendChild(li);
  });
}

function renderAdvTechTiles(selector, items){
  const el = $(selector);
  el.innerHTML = '';
  items.forEach(item=>{
    const li = document.createElement('li');
    li.className = 'adv-tech-tile-item';

    const img = document.createElement('img');
    img.className = 'adv-tech-tile-image';
    img.alt = itemName(item.label);
    setImageWithFallback(img, 'assets/images/advancedtechnologytiles', getAdvTechTileFilename(item.label), 'assets/images/officers/placeholder_officer.png');

    li.appendChild(createExcerptTrigger(img, advTechRules[item.label], `${itemName(item.label)}, ${t('advTechTile')}`));
    el.appendChild(li);
  });
}

function renderObjectiveTile(selector, objective){
  const el = $(selector);
  el.innerHTML = '';

  const img = document.createElement('img');
  img.className = 'objective-tile-image';
  img.alt = itemName(objective);
  setImageWithFallback(img, 'assets/images/objectivetiles', getObjectiveTileFilename(objective), 'assets/images/officers/placeholder_officer.png');
  const objectiveTrigger = createExcerptTrigger(img, objectiveRules[objective], t('objectiveTile'));

  el.appendChild(objectiveTrigger);
}

function renderHeadstreamTiles(selector, items){
  const el = $(selector);
  el.innerHTML = '';

  items.forEach((item, index)=>{
    const li = document.createElement('li');
    li.className = 'headstream-tile-item';

    const numeral = document.createElement('span');
    numeral.className = 'headstream-tile-number';
    numeral.textContent = roman(index + 1);

    const img = document.createElement('img');
    img.className = 'headstream-tile-image';
    img.alt = `${t('headstream')} ${index + 1}`;
    setImageWithFallback(img, 'assets/images/headstream', getHeadstreamTileFilename(item), 'assets/images/officers/placeholder_officer.png');

    li.appendChild(numeral);
    li.appendChild(img);
    el.appendChild(li);
  });
}

function renderStartingDamTiles(selector, items){
  const el = $(selector);
  el.innerHTML = '';
  const startingDamDirectory = getStartingDamDirectory();

  const li = document.createElement('li');
  li.className = 'starting-dam-tile-item';

  const mImg = document.createElement('img');
  mImg.className = 'starting-dam-tile-image';
  mImg.alt = t('startingDamTop');
  mImg.loading = 'lazy';
  mImg.decoding = 'async';
  setImageWithFallback(mImg, startingDamDirectory, `${items.m}.webp`, 'assets/images/officers/placeholder_officer.png');

  const hImg = document.createElement('img');
  hImg.className = 'starting-dam-tile-image';
  hImg.alt = t('startingDamMiddle');
  hImg.loading = 'lazy';
  hImg.decoding = 'async';
  setImageWithFallback(hImg, startingDamDirectory, `${items.h}.webp`, 'assets/images/officers/placeholder_officer.png');

  const pImg = document.createElement('img');
  pImg.className = 'starting-dam-tile-image';
  pImg.alt = t('startingDamBottom');
  pImg.loading = 'lazy';
  pImg.decoding = 'async';
  setImageWithFallback(pImg, startingDamDirectory, `${items.p}.webp`, 'assets/images/officers/placeholder_officer.png');

  li.appendChild(mImg);
  li.appendChild(hImg);
  li.appendChild(pImg);
  el.appendChild(li);
}

function buildStartingDams(){
  return {
    m: pickN(data.startingDamsM, 1)[0],
    h: pickN(data.startingDamsH, 1)[0],
    p: pickN(data.startingDamsP, 1)[0]
  };
}

function renderNationalContractTiles(selector, items){
  const el = $(selector);
  el.innerHTML = '';

  items.forEach(item=>{
    const li = document.createElement('li');
    li.className = 'national-contract-item';

    const img = document.createElement('img');
    img.className = 'national-contract-image';
    img.alt = itemName(item);
    setImageWithFallback(img, 'assets/images/nationalcontracts', getNationalContractFilename(item), 'assets/images/officers/placeholder_officer.png');

    li.appendChild(img);
    el.appendChild(li);
  });
}

function renderExpansionTiles(selector, items, directory, fallbackPath, getExcerpt){
  const el = $(selector);
  el.innerHTML = '';

  items.forEach(item=>{
    const li = document.createElement('li');
    li.className = 'expansion-tile-item';

    const img = document.createElement('img');
    img.className = 'expansion-tile-image';
    img.alt = itemName(item.label);
    setImageWithFallback(img, directory, item.filename, fallbackPath);

    if(getExcerpt){
      li.appendChild(createExcerptTrigger(img, getExcerpt(item), itemName(item.label)));
    }else{
      li.appendChild(img);
    }

    el.appendChild(li);
  });
}

function roman(num){
  const values = [1000,900,500,400,100,90,50,40,10,9,5,4,1];
  const symbols = ['M','CM','D','CD','C','XC','L','XL','X','IX','V','IV','I'];
  let result = '';
  let remaining = num;

  for(let i=0;i<values.length;i++){
    while(remaining >= values[i]){
      result += symbols[i];
      remaining -= values[i];
    }
  }

  return result;
}

async function saveSetupAsJpg(){
  const target = document.querySelector('#results');

  if(!target || typeof window.html2canvas !== 'function'){
    alert(t('exportUnavailable'));
    return;
  }

  const canvas = await window.html2canvas(target, {
    backgroundColor: '#ebe9e8',
    scale: 2,
    useCORS: true,
    // always use the desktop layout, also when saving on a phone
    windowWidth: 1100,
    // frame the exported picture like a rulebook page
    onclone: doc=>{
      doc.querySelector('#results').classList.add('exporting');
      // html2canvas ignores soft hyphens and would break words without a hyphen
      doc.querySelectorAll('#results h3').forEach(h3=>{ h3.textContent = h3.textContent.replaceAll('\u00ad', ''); });
    }
  });

  canvas.toBlob(blob=>{
    if(!blob){
      alert(t('exportFailed'));
      return;
    }

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = t('exportFilename');
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }, 'image/jpeg', 0.95);
}

function setImageWithFallback(img, directory, filename, fallbackPath){
  img.onerror = ()=>{
    img.onerror = null;
    img.src = fallbackPath;
  };
  img.src = `${directory}/${encodeURIComponent(filename)}`;
}

function getFlagFilename(nation){
  const flagMap = {
    'France': 'flagfrance.svg',
    'Germany': 'flaggermany.svg',
    'Italy': 'flagitaly.svg',
    'Netherlands': 'flagnetherlands.png',
    'USA': 'flagusa.svg'
  };
  return flagMap[nation] || nation;
}

function getBonusTileFilename(tileName){
  const map = {
    'Bonus A': 'bonustile1.jpg',
    'Bonus B': 'bonustile2.jpg',
    'Bonus C': 'bonustile3.jpg',
    'Bonus D': 'bonustile4.jpg',
    'Bonus E': 'bonustile5.jpg',
    'Bonus F': 'bonustile6.jpg',
    'Bonus G': 'bonustile7.jpg',
    'Bonus H': 'bonustile8.jpg'
  };
  return map[tileName] || `bonustile${tileName}`;
}

function getAdvTechTileFilename(tileName){
  const map = {
    'Base I': 'base1.jpg',
    'Elevation I': 'elevation1.jpg',
    'Conduit I': 'conduit1.jpg',
    'Powerhouse I': 'powerhouse1.jpg',
    'Wildcard I': 'wildcard1.jpg',
    'Private Building 1': 'privatebuilding1.jpg'
  };
  return map[tileName] || `tile${tileName}`;
}

function getHeadstreamTileFilename(tileName){
  const map = {
    'Headstream A': 'headstream1.png',
    'Headstream B': 'headstream2.png',
    'Headstream C': 'headstream3.png',
    'Headstream D': 'headstream4.png',
    'Headstream E': 'headstream5.png',
    'Headstream F': 'headstream6.png',
    'Headstream G': 'headstream7.png',
    'Headstream H': 'headstream8.png'
  };
  return map[tileName] || `headstream${tileName}`;
}

function getNationalContractFilename(tileName){
  const map = {
    'Contract 1': 'nationalcontract1.png',
    'Contract 2': 'nationalcontract2.png',
    'Contract 3': 'nationalcontract3.png',
    'Contract 4': 'nationalcontract4.png',
    'Contract 5': 'nationalcontract5.png',
    'Contract 6': 'nationalcontract6.png'
  };
  return map[tileName] || `nationalcontract${tileName}`;
}

function getObjectiveTileFilename(tileName){
  const map = {
    'Objective 1': 'objective1.jpg',
    'Objective 2': 'objective2.jpg',
    'Objective 3': 'objective3.jpg',
    'Objective 4': 'objective4.jpg',
    'Objective 5': 'objective5.jpg',
    'Objective 6': 'objective6.jpg'
  };
  return map[tileName] || `objective${tileName}`;
}

function getNationboardFilename(nation){
  const nationboardMap = {
    'France': 'france.webp',
    'Germany': 'germany.webp',
    'Italy': 'italy.webp',
    'Netherlands': 'netherlands.webp',
    'USA': 'usa.webp'
  };
  return nationboardMap[nation] || nation;
}

function getOfficerFilename(officerName){
  const officerMap = {
    'Anton Krylov': 'Anton_Krylov.jpg',
    'Graziano Del Monte': 'Graziano_Del_Monte.jpg',
    'Jill McDowell': 'Jill_McDowell.jpg',
    'Mahiri Sekibo': 'Mahiri_Sekibo.jpg',
    'Leslie Spencer': 'leslie_spencer.png',
    'Margot Fouché': 'margot_fouche.png',
    'Simone Luciani': 'simone_luciani.png',
    'Solomon P. Jordan': 'Solomon_P_Jordan.jpg',
    'Tommaso Battista': 'tommaso_battista.png',
    'Viktor Fiesler': 'Victor_Fiesler.jpg',
    'Wilhelm Adler': 'Wilhelm_Adler.jpg'
  };
  return officerMap[officerName] || officerName;
}

function getStartContractFilename(contractName){
  const match = contractName.match(/\d+/);
  return match ? `startcontract${match[0]}.png` : contractName;
}

function ensureImageModal(){
  let modal = document.getElementById('imageModal');
  if(modal){
    return modal;
  }

  modal = document.createElement('div');
  modal.id = 'imageModal';
  modal.className = 'image-modal hidden';
  modal.innerHTML = `
    <div class="image-modal-backdrop"></div>
    <div class="image-modal-content">
      <button type="button" class="image-modal-close" >×</button>
      <div class="image-modal-scroll" tabindex="0">
        <div class="image-modal-intro"></div>
        <img class="image-modal-image" alt="" />
        <div class="image-modal-symbols"></div>
        <div class="image-modal-notes"></div>
      </div>
    </div>
  `;

  modal.querySelector('.image-modal-backdrop').addEventListener('click', closeImageModal);
  modal.querySelector('.image-modal-close').addEventListener('click', closeImageModal);
  document.addEventListener('keydown', event=>{
    if(event.key === 'Escape' && !modal.classList.contains('hidden')){
      closeImageModal();
    }
  });

  document.body.appendChild(modal);
  return modal;
}

function openImageModal(src, alt, excerpt){
  const modal = ensureImageModal();
  // excerpts are shown at reading size and scroll, full pages are fitted to the screen
  modal.classList.toggle('is-excerpt', Boolean(excerpt));
  modal.querySelector('.image-modal-close').setAttribute('aria-label', t('closeImage'));
  modal.querySelector('.image-modal-intro').replaceChildren(...((excerpt && excerpt.intro) || []).map(([heading, text])=>{
    const intro = document.createElement('p');
    const strong = document.createElement('strong');
    strong.textContent = heading;
    intro.append(strong, text);
    return intro;
  }));
  modal.querySelector('.image-modal-notes').replaceChildren(...((excerpt && excerpt.notes) || []).map(([name, text])=>{
    const note = document.createElement('p');
    const strong = document.createElement('strong');
    strong.textContent = `${t('copyEffect')(name)} `;
    note.append(strong, text);
    return note;
  }));
  modal.querySelector('.image-modal-symbols').replaceChildren(...((excerpt && excerpt.symbols) || []).flatMap(createSymbolSection));
  const image = modal.querySelector('.image-modal-image');
  // external works are explained with symbols and text only
  image.classList.toggle('hidden', !src);
  if(src){
    image.src = src;
  }
  image.alt = alt;
  modal.classList.remove('hidden');
  document.body.classList.add('modal-open');
  modal.querySelector('.image-modal-scroll').scrollTop = 0;
}

function createSymbolSection([title, symbols]){
  const heading = document.createElement('h3');
  heading.textContent = title;
  const rows = symbols.map(symbol=>{
    const row = document.createElement('p');
    const icon = document.createElement('img');
    icon.src = `${symbolDirectory}/${symbol}.webp`;
    icon.alt = '';
    const text = document.createElement('span');
    text.textContent = t('externalWorkTexts')[symbol];
    row.append(icon, text);
    return row;
  });
  return [heading, ...rows];
}

function closeImageModal(){
  const modal = document.getElementById('imageModal');
  if(!modal){
    return;
  }

  modal.classList.add('hidden');
  document.body.classList.remove('modal-open');
}

function renderPacks(packs, officerPool){
  const container = $('#playerPacks');
  container.innerHTML = '';

  packs.forEach(p=>{
    const div = document.createElement('div');
    div.className = 'pack';

    const head = document.createElement('div');
    head.className = 'pack-head';

    const nationImg = document.createElement('img');
    nationImg.className = 'pack-flag';
    nationImg.alt = '';
    setImageWithFallback(nationImg, 'assets/images/officers/nations', getFlagFilename(p.nation), 'assets/images/officers/placeholder_nation.png');

    const nationName = document.createElement('h3');
    nationName.textContent = itemName(p.nation);

    head.appendChild(nationImg);
    head.appendChild(nationName);

    const abilityLabel = document.createElement('span');
    abilityLabel.textContent = t('specialAbility');
    const abilityTrigger = createExcerptTrigger(abilityLabel, { ...nationRules[p.nation], intro: t('companyIntro') }, `${itemName(p.nation)}, ${t('specialAbility')}`);
    abilityTrigger.classList.add('pack-ability');
    head.appendChild(abilityTrigger);

    const nationboardImg = document.createElement('img');
    nationboardImg.className = 'pack-nationboard';
    nationboardImg.alt = `${t('nationboard')} ${itemName(p.nation)}`;
    setImageWithFallback(nationboardImg, getNationboardDirectory(), getNationboardFilename(p.nation), 'assets/images/officers/placeholder_nation.png');

    const boardBtn = document.createElement('button');
    boardBtn.type = 'button';
    boardBtn.className = 'pack-board-btn';
    boardBtn.setAttribute('aria-label', `${nationboardImg.alt}: ${t('enlarge')}`);
    boardBtn.addEventListener('click', ()=>openImageModal(nationboardImg.src, nationboardImg.alt));

    const enlargeHint = document.createElement('span');
    enlargeHint.className = 'pack-enlarge-hint';
    enlargeHint.textContent = t('enlarge');

    boardBtn.appendChild(nationboardImg);
    boardBtn.appendChild(enlargeHint);

    const officerImg = document.createElement('img');
    officerImg.alt = p.officer;
    setImageWithFallback(officerImg, 'assets/images/officers/officers', getOfficerFilename(p.officer), 'assets/images/officers/placeholder_officer.png');
    const officerVisual = createExcerptTrigger(officerImg, getOfficerExcerpt(p.officer, officerPool), `${p.officer}, ${t('officer')}`);

    const startContractImg = document.createElement('img');
    startContractImg.alt = itemName(p.startContract);
    setImageWithFallback(startContractImg, 'assets/images/officers/startcontract', getStartContractFilename(p.startContract), 'assets/images/officers/placeholder_officer.png');

    const tiles = document.createElement('div');
    tiles.className = 'pack-tiles';
    tiles.appendChild(createPackTile(t('officer'), p.officer, officerVisual));
    tiles.appendChild(createPackTile(t('startingContract'), '', startContractImg));

    div.appendChild(head);
    div.appendChild(boardBtn);
    div.appendChild(tiles);
    container.appendChild(div);
  });
}

function createPackTile(label, value, visual){
  const tile = document.createElement('div');
  tile.className = 'pack-tile';

  const caption = document.createElement('p');
  caption.className = 'pack-caption';
  caption.textContent = label;
  if(value){
    const strong = document.createElement('strong');
    strong.textContent = value;
    caption.appendChild(strong);
  }

  tile.appendChild(caption);
  tile.appendChild(visual);
  return tile;
}

function getOfficerExcerpt(officer, officerPool){
  const excerpt = officerRules[officer];
  if(officer !== 'Mahiri Sekibo'){
    return excerpt;
  }

  // only list officers that belong to the chosen game version
  const notes = Object.entries(t('mahiriCopyNotes')).filter(([name])=>officerPool.includes(name));
  return { ...excerpt, notes };
}

function getExternalWorkExcerpt(label){
  const { cost, reward } = externalWorkRules[label];
  return { symbols: [[t('requiredMachineries'), cost], [t('immediateReward'), reward]] };
}

function createExcerptTrigger(content, excerpt, title){
  const imagePath = excerpt.file ? `${ruleExcerptDirectories[language]}/${excerpt.file}` : '';
  return createRulesTrigger(content, imagePath, title, excerpt);
}

function createRulesTrigger(content, imagePath, title, excerpt){
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'rules-trigger';
  trigger.setAttribute('aria-label', `${t('openRules')}: ${title}`);
  trigger.title = t('viewRules');
  trigger.appendChild(content);

  const badge = document.createElement('span');
  badge.className = 'rules-plus-badge';
  badge.setAttribute('aria-hidden', 'true');
  badge.textContent = '+';
  trigger.appendChild(badge);

  trigger.addEventListener('click', ()=>{
    openImageModal(imagePath, title, excerpt);
  });

  return trigger;
}
