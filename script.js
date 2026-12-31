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

// Single rulebook passages, cut from the core game and Leeghwater rulebooks
const ruleExcerptDirectory = 'assets/images/rules/excerpts';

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

// Rulebook notes on copying another officer with Mahiri Sekibo's special ability
const mahiriCopyNotes = {
  'Anton Krylov': "you can copy another Technology tile on your Construction Wheel. To do so, you don't need to insert any tile in the Construction Wheel. You still have to insert the required amount of Machineries.",
  'Graziano Del Monte': "your level 3 Dams can collect up to 4 Water Drops for the duration of the current turn and as long as the 4 Water Drops don't leave the Dam.",
  'Leslie Spencer': 'You can copy the special ability without using the corresponding special Technology tile: just put the number of Machineries required by the External Work in the open segment of the Construction Wheel. Then, rotate your Wheel by one segment.',
  'Margot Fouché': "You can copy perform the special action of a Private Building tile you have activated by placing one of your Engineers in the Bank. You don't receive any Credit from the Bank.",
  'Simone Luciani': "If you are performing an action in the Contract Office, you'll be able to acquire new Contracts with a temporary Contract limit of 4. You'll be able to hold 4 Contracts in your personal supply until you fulfill one of them - after the fulfillment, your Contracts personal supply limit will get back to 3. If you are performing an action in the Turbine Station, you'll be able to fulfill multiple Contracts with that production action.",
  'Tommaso Battista': 'You can use one of your Engineer as if it was the Architect.'
};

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
  const title = $('#leeghwaterOptionsTitle');
  const text = $('#leeghwaterOptionsText');

  if(leeghwaterChecked){
    title.textContent = 'Leeghwater Options';
    text.textContent = 'Adds Netherlands, the expanded officer pool, two bonus tiles, the private building tech tile, external works and private buildings.';
    options.classList.remove('hidden');
    return;
  }

  if(additionalChecked){
    title.textContent = 'Base Game Plus';
    text.textContent = 'Adds Netherlands, Simone Luciani and Tommaso Battista.';
    options.classList.remove('hidden');
    return;
  }

  options.classList.add('hidden');
}

$all('input[name="edition"]').forEach(input=>input.addEventListener('change', syncToggleText));
// the browser may restore an earlier choice on reload
syncToggleText();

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

  // Render
  renderBonusTiles('#bonusList', bonus.map(b=>({label:b})));
  renderAdvTechTiles('#advTechList', adv.map(item=>({label:item})));
  renderObjectiveTile('#objective', obj);
  renderStartingDamTiles('#startingDamsList', startingDams);
  renderHeadstreamTiles('#headstreamList', head);
  renderNationalContractTiles('#nationalContracts', nContracts);
  renderPacks(packs, officerPool);
  renderExpansionTiles('#externalWorksList', externalWorks, 'assets/images/externalworks', 'assets/images/officers/placeholder_officer.png');
  renderExpansionTiles('#privateBuildingsList', privateBuildings, 'assets/images/privatbuildings', 'assets/images/officers/placeholder_officer.png', item=>({ file: `building-${item.filename.replace('.jpg', '.webp')}` }));
  $('#leeghwaterExpansion').classList.toggle('hidden', !expansionEnabled);

  // reveal the results after the first draw
  document.body.classList.remove('no-setup');
  $('#exportBtn').disabled = false;

  // store last generated for export
  window.lastSetup = {players, bonus, adv, obj, startingDams, head, nContracts, packs, expansionEnabled, externalWorks, privateBuildings};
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
    img.alt = item.label;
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
    img.alt = item.label;
    setImageWithFallback(img, 'assets/images/advancedtechnologytiles', getAdvTechTileFilename(item.label), 'assets/images/officers/placeholder_officer.png');

    li.appendChild(createExcerptTrigger(img, advTechRules[item.label], `${item.label} Advanced Technology Tile`));
    el.appendChild(li);
  });
}

function renderObjectiveTile(selector, objective){
  const el = $(selector);
  el.innerHTML = '';

  const img = document.createElement('img');
  img.className = 'objective-tile-image';
  img.alt = objective;
  setImageWithFallback(img, 'assets/images/objectivetiles', getObjectiveTileFilename(objective), 'assets/images/officers/placeholder_officer.png');
  const objectiveTrigger = createExcerptTrigger(img, objectiveRules[objective], 'Objective Tile');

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
    img.alt = `Headstream ${index + 1}`;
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
  mImg.alt = 'Starting Dam Top';
  mImg.loading = 'lazy';
  mImg.decoding = 'async';
  setImageWithFallback(mImg, startingDamDirectory, `${items.m}.webp`, 'assets/images/officers/placeholder_officer.png');

  const hImg = document.createElement('img');
  hImg.className = 'starting-dam-tile-image';
  hImg.alt = 'Starting Dam Middle';
  hImg.loading = 'lazy';
  hImg.decoding = 'async';
  setImageWithFallback(hImg, startingDamDirectory, `${items.h}.webp`, 'assets/images/officers/placeholder_officer.png');

  const pImg = document.createElement('img');
  pImg.className = 'starting-dam-tile-image';
  pImg.alt = 'Starting Dam Bottom';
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
    img.alt = item;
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
    img.alt = item.label;
    setImageWithFallback(img, directory, item.filename, fallbackPath);

    if(getExcerpt){
      li.appendChild(createExcerptTrigger(img, getExcerpt(item), item.label));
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
    alert('Image export is not available right now.');
    return;
  }

  const canvas = await window.html2canvas(target, {
    backgroundColor: '#ebe9e8',
    scale: 2,
    useCORS: true,
    // always use the desktop layout, also when saving on a phone
    windowWidth: 1100,
    // frame the exported picture like a rulebook page
    onclone: doc=>doc.querySelector('#results').classList.add('exporting')
  });

  canvas.toBlob(blob=>{
    if(!blob){
      alert('Could not create the JPG download.');
      return;
    }

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'barrage-setup.jpg';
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
      <button type="button" class="image-modal-close" aria-label="Close enlarged image">×</button>
      <div class="image-modal-scroll" tabindex="0">
        <img class="image-modal-image" alt="Enlarged nationboard" />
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
  modal.querySelector('.image-modal-notes').replaceChildren(...((excerpt && excerpt.notes) || []).map(([name, text])=>{
    const note = document.createElement('p');
    const strong = document.createElement('strong');
    strong.textContent = `Effect if you copy ${name}: `;
    note.append(strong, text);
    return note;
  }));
  const image = modal.querySelector('.image-modal-image');
  image.src = src;
  image.alt = alt;
  modal.classList.remove('hidden');
  document.body.classList.add('modal-open');
  modal.querySelector('.image-modal-scroll').scrollTop = 0;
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
    nationName.textContent = p.nation;

    head.appendChild(nationImg);
    head.appendChild(nationName);

    const abilityLabel = document.createElement('span');
    abilityLabel.textContent = 'Special ability';
    const abilityTrigger = createExcerptTrigger(abilityLabel, nationRules[p.nation], `${p.nation} special ability`);
    abilityTrigger.classList.add('pack-ability');
    head.appendChild(abilityTrigger);

    const nationboardImg = document.createElement('img');
    nationboardImg.className = 'pack-nationboard';
    nationboardImg.alt = `${p.nation} nationboard`;
    setImageWithFallback(nationboardImg, getNationboardDirectory(), getNationboardFilename(p.nation), 'assets/images/officers/placeholder_nation.png');

    const boardBtn = document.createElement('button');
    boardBtn.type = 'button';
    boardBtn.className = 'pack-board-btn';
    boardBtn.setAttribute('aria-label', `Enlarge ${p.nation} nationboard`);
    boardBtn.addEventListener('click', ()=>openImageModal(nationboardImg.src, nationboardImg.alt));

    const enlargeHint = document.createElement('span');
    enlargeHint.className = 'pack-enlarge-hint';
    enlargeHint.textContent = 'Click to enlarge';

    boardBtn.appendChild(nationboardImg);
    boardBtn.appendChild(enlargeHint);

    const officerImg = document.createElement('img');
    officerImg.alt = p.officer;
    setImageWithFallback(officerImg, 'assets/images/officers/officers', getOfficerFilename(p.officer), 'assets/images/officers/placeholder_officer.png');
    const officerVisual = createExcerptTrigger(officerImg, getOfficerExcerpt(p.officer, officerPool), `${p.officer} Officer`);

    const startContractImg = document.createElement('img');
    startContractImg.alt = p.startContract;
    setImageWithFallback(startContractImg, 'assets/images/officers/startcontract', getStartContractFilename(p.startContract), 'assets/images/officers/placeholder_officer.png');

    const tiles = document.createElement('div');
    tiles.className = 'pack-tiles';
    tiles.appendChild(createPackTile('Officer', p.officer, officerVisual));
    tiles.appendChild(createPackTile('Starting contract', '', startContractImg));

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
  const notes = Object.entries(mahiriCopyNotes).filter(([name])=>officerPool.includes(name));
  return { ...excerpt, notes };
}

function createExcerptTrigger(content, excerpt, title){
  return createRulesTrigger(content, `${ruleExcerptDirectory}/${excerpt.file}`, `${title} Rules`, excerpt);
}

function createRulesTrigger(content, imagePath, title, excerpt){
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'rules-trigger';
  trigger.setAttribute('aria-label', `Open rules: ${title}`);
  trigger.title = 'Click to view rules';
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
