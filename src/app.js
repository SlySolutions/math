/* SlyMath user interface. A Sly Solutions project (https://slysolutions.nl). Nothing is sent out; the only requests are for the app itself, at its own address. */
(function () {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const root = document.documentElement;
const LS = 'slymath_v1';

/* ---------- Texts ---------- */
const T = {
nl: {
  title: 'SlyMath: rekenen oefenen en rekenspellen, zonder dat er iets je browser verlaat',
  eyebrow: 'Rekenen · privé · in je browser', h1: 'Kies je sommen en speel',
  intro: 'Plus, min, keer en delen op je eigen niveau. Rustig oefenen met hulp, of een spel met tijd en punten. Alles blijft op dit apparaat.',
  thAuto: 'Volg apparaat', thLight: 'Licht', thDark: 'Donker',
  lvTitle: 'Niveau', lvEyebrow: '4 tot 14 jaar', lvN: 'Niveau {n}', lvDown: 'Makkelijker', lvUp: 'Moeilijker',
  lvd: ['', 'Vanaf 4 jaar (groep 1). Sommen tot 5.', 'Vanaf 5 jaar (groep 2). Sommen tot 10.', 'Vanaf 6 jaar (groep 3). Sommen tot 20. Tafels van 1, 2, 5 en 10.',
    'Vanaf 7 jaar (groep 4). Sommen tot 100. Tafels van 2, 3, 4, 5 en 10.', 'Vanaf 8 jaar (groep 5). Sommen tot 1000. Alle tafels tot 10.',
    'Vanaf 9 jaar (groep 6). Sommen tot 10.000. Tafels tot 12 en grotere keersommen.', 'Vanaf 10 jaar (groep 7). Kommagetallen, grote getallen, keer 10, 100 en 1000.',
    'Vanaf 11 jaar (groep 8). Kommagetallen met twee cijfers. Keer en delen met komma.', 'Vanaf 12 jaar (klas 1). Negatieve getallen.',
    'Vanaf 13 jaar (klas 2 en 3). Negatieve getallen en kommagetallen door elkaar.'],
  opTitle: 'Welke sommen?',
  ops: { add: 'Plus', sub: 'Min', addsub: 'Plus en min', mul: 'Keer', div: 'Delen', muldiv: 'Keer en delen', all: 'Alles door elkaar' },
  tabTitle: 'Welke tafels?', tabAuto: 'Past bij niveau',
  howTitle: 'Rustig oefenen', howSub: 'Geen tijd · met hulp', gameTitle: 'Spellen', gameSub: 'Tijd · punten · levens',
  how: { pick: ['Kies het antwoord', 'Tik op het goede getal'], type: ['Typ het antwoord', 'Met de cijfertoetsen'], pics: ['Met plaatjes', 'Tel de stippen'],
    line: ['Getallenlijn', 'Spring met de vos'], fill: ['Welk getal mist?', 'Vul het gat in de som'], tf: ['Waar of niet waar', 'Klopt de som?'],
    sprint: ['Sprint', 'Zo veel mogelijk in 60 tellen'], climb: ['Klimtoren', 'De sommen worden steeds moeilijker'], race: ['Race', 'Wees sneller dan de haas'],
    bal: ['Ballonnen', 'Prik de goede ballon'], mem: ['Memory', 'Zoek som en antwoord'] },
  capNote: 'Tot en met niveau {n}', capToast: 'Dit werkt tot en met niveau {n}. Kies een lager niveau of iets anders.',
  back: 'Terug', help: 'Hulp', next: 'Verder', sayIt: 'Lees de som voor', sndBtn: 'Geluid aan of uit',
  fbGood: ['Goed zo!', 'Knap!', 'Top!', 'Ja, goed!', 'Super!'], fbRetry: ['Bijna. Probeer nog eens.', 'Kijk nog eens goed.', 'Nog niet. Probeer het opnieuw.'], fbReveal: 'Het is: {s}',
  tfYes: 'Waar', tfNo: 'Niet waar', kDel: 'Wis', kOk: 'Klaar', kNeg: 'Plus of min', kDec: 'Komma',
  lnDrag: 'Sleep de vos naar het antwoord. Tel de sprongen.', lnOk: 'Klaar', lnJumps: 'Hoeveel sprongen zie je?', lnAria: 'Getallenlijn. Sleep, of gebruik de pijltjestoetsen.',
  stepHint: 'Typ het getal waar de sprong eindigt.',
  tipNeg: 'Denk aan de getallenlijn. Plus is naar rechts, min is naar links.', tipDec: "Zet de komma's recht onder elkaar. Tel dan op zoals altijd.",
  tipDecMul: 'Reken eerst zonder komma. Zet daarna de komma terug.', tip10: 'Keer 10: elk cijfer schuift een plaats naar links.',
  gSprint: 'Tik zo snel als je kunt op het goede antwoord.', gClimb: 'Elke goede som is een verdieping. Let op de tijd.', gRace: 'Elke goede som is een stap vooruit.',
  gBal: 'Prik de ballon met het goede antwoord.', gMem: 'Draai twee kaarten om. Zoek de som en het antwoord.',
  lives: '{n} levens', hFloor: 'Verdieping', hLevel: 'Niveau {n}', hHare: 'Haas {n}', hTurns: 'Beurten', hOk: 'Goed', hTime: 'Tijd', mCard: 'Kaart {n}', pAria: 'Som {a} van {n}',
  dT3: ['Geweldig!', 'Wat een topper!', 'Alles raak!'], dT2: ['Goed gedaan!', 'Mooi werk!'], dT1: ['Klaar!', 'Goed geoefend!'],
  dFirst: '{a} van de {n} in één keer goed', dTime: 'Tijd: {s}', dStars: '{n} van de 3 sterren',
  dSprint: '{n} sommen goed in 60 tellen', dClimb: 'Je kwam tot verdieping {n}', dClimbSub: 'De sommen gingen tot niveau {l}.', dBal: '{n} ballonnen geprikt', dMem: 'Alle paren gevonden in {n} beurten',
  rWin: 'Gewonnen!', rLose: 'Net niet', dRaceW: 'Jij was er eerder dan de haas.', dRaceL: 'De haas was er eerder. Jij had {n} van de {t}.',
  rUp: 'De haas rent de volgende keer sneller (snelheid {n}).', rDown: 'De haas rent de volgende keer rustiger (snelheid {n}).',
  dBest: 'Jouw record: {n}', hiTile: 'record {n}', dRec: 'Nieuw record!', dMissed: 'Deze oefenen we nog',
  again: 'Nog een keer', other: 'Kies iets anders', lvTry: 'Probeer niveau {n}',
  progTitle: 'Voortgang', pStars: 'sterren', pRounds: 'rondes', pFirst: 'in één keer goed', pOps: 'Per soort som', pTable: 'Tafelkaart',
  pTableNote: 'Elke keersom tot 10 × 10. De kleur laat zien hoe vaak hij in één keer goed ging, ook bij delen.',
  lgG: 'gaat goed', lgY: 'gaat redelijk', lgR: 'nog lastig', lgN: 'nog niet gedaan',
  pHard: 'Deze sommen komen vaker terug', pNone: 'Nog niets. Speel eerst een ronde.', pReset: 'Wis voortgang', sure: 'Zeker?', wiped: 'Voortgang gewist', upd: 'Nieuwe versie laden',
  optTitle: 'Instellingen', oSound: 'Geluid', oRead: 'Sommen voorlezen', oReadNote: 'Alleen met een stem die op dit apparaat zelf staat. Er gaat niets naar buiten.', oLen: 'Sommen per ronde',
  mPick: 'Hoeveel kaarten?', mPickFb: 'Kies hoeveel kaarten je wilt. Het niveau bepaalt alleen de sommen.', nCards: '{n} kaarten', mRec: 'record {n}', mScroll: 'schuiven',
  mScrollNote: 'Schuiven: dit veld past niet in één keer op dit scherm, omdat het scherm te klein is voor zoveel kaarten. Het is bedoeld voor een groot scherm, zoals een computer.', dBestMem: 'Jouw record met {c} kaarten: {n} beurten',
  plTitle: 'Spelers', plAdd: 'Speler erbij', plName: 'Naam (mag leeg blijven)', plN: 'Speler {n}', plDel: 'Verwijder', plCol: 'Andere kleur',
  privTitle: 'Privacy', privText: 'SlyMath verstuurt niets en vraagt niets op bij andere sites. De browser haalt alleen de app zelf op van dit adres, zodat hij ook zonder internet werkt. Niveau, sterren, namen en rondes staan alleen in de opslag van deze browser. Een link of bestand maak je zelf en deel je zelf. Geen account, geen cookies, geen trackers.',
  footA: 'Een <b>Sly Solutions</b>-project · <u>slysolutions.nl</u> ↗',
  footB: 'Alles draait in je browser · er wordt niets verstuurd · geen cookies, geen trackers · <a href="https://github.com/SlySolutions/math" rel="noopener" target="_blank">broncode op GitHub</a> · <a href="https://github.com/SlySolutions/math/issues" rel="noopener" target="_blank">fout of idee melden</a>',
  dShare: 'Kopieer link met je score', dShareNote: 'In de link staan het spel, het niveau, je score en je sommen. Je naam alleen als je die hebt ingevuld.', copied: 'Link gekopieerd',
  histTitle: 'Laatste rondes', hStop: 'gestopt, sommen gemaakt: {n}',
  keepTitle: 'Bewaren en meenemen', keepLink: 'Kopieer link met mijn records', csvDl: 'Download alles als CSV',
  keepLinkNote: 'De link bewaart je naam, niveau, sterren, records en tafelkaart. Open hem op een ander apparaat, of bewaar hem als bladwijzer.',
  csvNote: 'Het bestand bevat elke ronde en elke som van alle spelers. Nu: {r} rondes en {s} sommen. Het opent in Excel of Numbers.',
  dropText: 'Sleep een CSV-bestand van SlyMath hierheen', dropPick: 'of tik om een bestand te kiezen',
  impFound: 'Gevonden. Spelers: {p}. Rondes: {r}. Sommen: {s}. Nieuw op dit apparaat: {n} rondes.', impSkip: 'Overgeslagen regels: {n}.', impFull: 'Er is plek voor 6 spelers. Spelers die niet passen: {n}.',
  impDo: 'Zet terug', impNo: 'Annuleer', impDone: 'Teruggezet: {n} rondes', impBad: 'Dit bestand kan ik niet lezen. Kies een CSV-bestand dat SlyMath zelf maakte.',
  keepPriv: 'De link en het bestand maak je op dit apparaat. Er gaat niets naar een server.',
  shTitleN: 'Uitslag van {n}', shTitle: 'Een gedeelde uitslag', shPlay: 'Speel dit ook', shClose: 'Sluiten', shClimb: 'Verdieping {n} gehaald', shRaceW: 'Sneller dan de haas',
  shRaceL: '{n} van de {t} stappen, de haas won', lgOk: 'in één keer goed', lgMiss: 'niet in één keer goed', shTables: 'Tafels: {s}',
  svTitleN: 'Bewaarde voortgang van {n}', svTitle: 'Bewaarde voortgang', svLine: 'Niveau {l} · sterren: {s} · rondes: {r} · records: {h}',
  svAsk: 'Wil je dit op dit apparaat zetten? Bij samenvoegen blijft van elk getal het hoogste staan.', svMerge: 'Zet bij {n}', svNew: 'Als nieuwe speler', svNo: 'Niet nu', svDone: 'Voortgang gezet bij {n}',
  csvHead: ['datum', 'tijd', 'speler', 'ronde', 'vorm', 'sommen', 'niveau', 'tafels', 'sterren', 'score', 'duur_s', 'nr', 'a', 'bewerking', 'b', 'antwoord', 'eerste_keer', 'seconden', 'som_niveau', 'kaarten'], csvOk: ['goed', 'fout'],
  w_add: 'plus', w_sub: 'min', w_mul: 'keer', w_div: 'gedeeld door', w_is: 'is', w_what: 'hoeveel', w_neg: 'min'
},
en: {
  title: 'SlyMath: maths practice and maths games, and nothing leaves your browser',
  eyebrow: 'Maths · private · in your browser', h1: 'Pick your sums and play',
  intro: 'Add, subtract, multiply and divide at your own level. Practise calmly with help, or play a game with time and points. Everything stays on this device.',
  thAuto: 'Follow device', thLight: 'Light', thDark: 'Dark',
  lvTitle: 'Level', lvEyebrow: 'ages 4 to 14', lvN: 'Level {n}', lvDown: 'Easier', lvUp: 'Harder',
  lvd: ['', 'From age 4. Sums up to 5.', 'From age 5. Sums up to 10.', 'From age 6. Sums up to 20. Tables of 1, 2, 5 and 10.',
    'From age 7. Sums up to 100. Tables of 2, 3, 4, 5 and 10.', 'From age 8. Sums up to 1000. All tables up to 10.',
    'From age 9. Sums up to 10,000. Tables up to 12 and bigger multiplications.', 'From age 10. Decimals, big numbers, times 10, 100 and 1000.',
    'From age 11. Decimals with two places. Multiplying and dividing with decimals.', 'From age 12. Negative numbers.',
    'From age 13. Negative numbers and decimals mixed.'],
  opTitle: 'Which sums?',
  ops: { add: 'Add', sub: 'Subtract', addsub: 'Add and subtract', mul: 'Multiply', div: 'Divide', muldiv: 'Multiply and divide', all: 'Everything mixed' },
  tabTitle: 'Which tables?', tabAuto: 'Fits the level',
  howTitle: 'Calm practice', howSub: 'No timer · with help', gameTitle: 'Games', gameSub: 'Time · points · lives',
  how: { pick: ['Pick the answer', 'Tap the right number'], type: ['Type the answer', 'With the number keys'], pics: ['With pictures', 'Count the dots'],
    line: ['Number line', 'Jump with the fox'], fill: ['Which number is missing?', 'Fill the gap in the sum'], tf: ['True or false', 'Is the sum right?'],
    sprint: ['Sprint', 'As many as you can in 60 seconds'], climb: ['Climbing tower', 'The sums keep getting harder'], race: ['Race', 'Be faster than the hare'],
    bal: ['Balloons', 'Pop the right balloon'], mem: ['Memory', 'Match sum and answer'] },
  capNote: 'Up to level {n}', capToast: 'This works up to level {n}. Pick a lower level or something else.',
  back: 'Back', help: 'Help', next: 'Next', sayIt: 'Read the sum aloud', sndBtn: 'Sound on or off',
  fbGood: ['Well done!', 'Nice!', 'Great!', 'Yes, correct!', 'Super!'], fbRetry: ['Almost. Try again.', 'Look again.', 'Not yet. Have another go.'], fbReveal: 'It is: {s}',
  tfYes: 'True', tfNo: 'False', kDel: 'Delete', kOk: 'Done', kNeg: 'Plus or minus', kDec: 'Decimal point',
  lnDrag: 'Drag the fox to the answer. Count the jumps.', lnOk: 'Done', lnJumps: 'How many jumps do you see?', lnAria: 'Number line. Drag, or use the arrow keys.',
  stepHint: 'Type the number where the jump lands.',
  tipNeg: 'Think of the number line. Plus goes right, minus goes left.', tipDec: 'Line up the decimal points. Then add as usual.',
  tipDecMul: 'Work it out without the point first. Then put the point back.', tip10: 'Times 10: every digit moves one place to the left.',
  gSprint: 'Tap the right answer as fast as you can.', gClimb: 'Every right sum is one floor up. Watch the time.', gRace: 'Every right sum is one step forward.',
  gBal: 'Pop the balloon with the right answer.', gMem: 'Turn over two cards. Find the sum and its answer.',
  lives: '{n} lives', hFloor: 'Floor', hLevel: 'Level {n}', hHare: 'Hare {n}', hTurns: 'Turns', hOk: 'Right', hTime: 'Time', mCard: 'Card {n}', pAria: 'Sum {a} of {n}',
  dT3: ['Brilliant!', 'What a star!', 'All correct!'], dT2: ['Well done!', 'Nice work!'], dT1: ['Done!', 'Good practice!'],
  dFirst: '{a} of {n} right first time', dTime: 'Time: {s}', dStars: '{n} of 3 stars',
  dSprint: '{n} sums right in 60 seconds', dClimb: 'You reached floor {n}', dClimbSub: 'The sums went up to level {l}.', dBal: '{n} balloons popped', dMem: 'All pairs found in {n} turns',
  rWin: 'You won!', rLose: 'So close', dRaceW: 'You got there before the hare.', dRaceL: 'The hare got there first. You had {n} of {t}.',
  rUp: 'The hare will run faster next time (speed {n}).', rDown: 'The hare will run slower next time (speed {n}).',
  dBest: 'Your record: {n}', hiTile: 'best {n}', dRec: 'New record!', dMissed: 'We will practise these again',
  again: 'Play again', other: 'Pick something else', lvTry: 'Try level {n}',
  progTitle: 'Progress', pStars: 'stars', pRounds: 'rounds', pFirst: 'right first time', pOps: 'Per kind of sum', pTable: 'Times table map',
  pTableNote: 'Every multiplication up to 10 × 10. The colour shows how often it was right first time, division included.',
  lgG: 'going well', lgY: 'getting there', lgR: 'still hard', lgN: 'not done yet',
  pHard: 'These sums come back more often', pNone: 'Nothing yet. Play a round first.', pReset: 'Clear progress', sure: 'Sure?', wiped: 'Progress cleared', upd: 'Load new version',
  optTitle: 'Settings', oSound: 'Sound', oRead: 'Read sums aloud', oReadNote: 'Only with a voice that lives on this device. Nothing is sent out.', oLen: 'Sums per round',
  mPick: 'How many cards?', mPickFb: 'Pick how many cards you want. The level only sets the sums.', nCards: '{n} cards', mRec: 'best {n}', mScroll: 'scroll',
  mScrollNote: 'Scroll: this board does not fit on this screen in one go, because the screen is too small for that many cards. It is meant for a large screen, such as a computer.', dBestMem: 'Your record with {c} cards: {n} turns',
  plTitle: 'Players', plAdd: 'Add a player', plName: 'Name (may stay empty)', plN: 'Player {n}', plDel: 'Remove', plCol: 'Other colour',
  privTitle: 'Privacy', privText: 'SlyMath sends nothing out and asks nothing from other sites. The browser only fetches the app itself from this address, so it also works offline. Level, stars, names and rounds live only in the storage of this browser. A link or a file is made by you and shared by you. No account, no cookies, no trackers.',
  footA: 'A <b>Sly Solutions</b> project · <u>slysolutions.nl</u> ↗',
  footB: 'Everything runs in your browser · nothing is sent · no cookies, no trackers · <a href="https://github.com/SlySolutions/math" rel="noopener" target="_blank">source on GitHub</a> · <a href="https://github.com/SlySolutions/math/issues" rel="noopener" target="_blank">report a bug or idea</a>',
  dShare: 'Copy link with your score', dShareNote: 'The link holds the game, the level, your score and your sums. Your name only if you filled it in.', copied: 'Link copied',
  histTitle: 'Latest rounds', hStop: 'stopped, sums done: {n}',
  keepTitle: 'Keep and take along', keepLink: 'Copy link with my records', csvDl: 'Download everything as CSV',
  keepLinkNote: 'The link keeps your name, level, stars, records and times table map. Open it on another device, or save it as a bookmark.',
  csvNote: 'The file holds every round and every sum of all players. Now: {r} rounds and {s} sums. It opens in Excel or Numbers.',
  dropText: 'Drop a SlyMath CSV file here', dropPick: 'or tap to choose a file',
  impFound: 'Found. Players: {p}. Rounds: {r}. Sums: {s}. New on this device: {n} rounds.', impSkip: 'Skipped lines: {n}.', impFull: 'There is room for 6 players. Players that do not fit: {n}.',
  impDo: 'Restore', impNo: 'Cancel', impDone: 'Restored: {n} rounds', impBad: 'I cannot read this file. Choose a CSV file that SlyMath made itself.',
  keepPriv: 'The link and the file are made on this device. Nothing goes to a server.',
  shTitleN: 'Result of {n}', shTitle: 'A shared result', shPlay: 'Play this too', shClose: 'Close', shClimb: 'Reached floor {n}', shRaceW: 'Faster than the hare',
  shRaceL: '{n} of {t} steps, the hare won', lgOk: 'right first time', lgMiss: 'not right first time', shTables: 'Tables: {s}',
  svTitleN: 'Saved progress of {n}', svTitle: 'Saved progress', svLine: 'Level {l} · stars: {s} · rounds: {r} · records: {h}',
  svAsk: 'Put this on this device? When merging, the highest of each number stays.', svMerge: 'Add to {n}', svNew: 'As a new player', svNo: 'Not now', svDone: 'Progress added to {n}',
  csvHead: ['date', 'time', 'player', 'round', 'form', 'sums', 'level', 'tables', 'stars', 'score', 'duration_s', 'no', 'a', 'operation', 'b', 'answer', 'first_try', 'seconds', 'sum_level', 'cards'], csvOk: ['right', 'wrong'],
  w_add: 'plus', w_sub: 'minus', w_mul: 'times', w_div: 'divided by', w_is: 'is', w_what: 'what', w_neg: 'minus'
} };
const tx = k => (T[S.lang] && T[S.lang][k] !== undefined ? T[S.lang][k] : T.nl[k]);
function t(k, v) { let s = tx(k); if (typeof s !== 'string') return k; if (v) for (const x in v) s = s.split('{' + x + '}').join(v[x]); return s; }
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- State ---------- */
const OPS = { add: ['add'], sub: ['sub'], addsub: ['add', 'sub'], mul: ['mul'], div: ['div'], muldiv: ['mul', 'div'], all: ['add', 'sub', 'mul', 'div'] };
const OP1 = ['add', 'sub', 'mul', 'div'];
const COLS = ['#F68712', '#1F6FEB', '#8B3FD9', '#2E8B57', '#C62F3F', '#0E9AA7'];
const PRACT = ['pick', 'type', 'pics', 'line', 'fill', 'tf'], GAMES = ['sprint', 'climb', 'race', 'bal', 'mem'];
const ALLHOW = PRACT.concat(GAMES), OPK = Object.keys(OPS), OPC = { add: 'a', sub: 's', mul: 'm', div: 'd' }, OPD = { a: 'add', s: 'sub', m: 'mul', d: 'div' };
const SCORED = { sprint: 1, climb: 1, bal: 1, mem: 1 }, HMAX = 4000;               // games with a record, and the most rounds kept per player
const MEMN = [8, 12, 16, 20, 24, 30, 36, 48];                                        // the numbers of cards Memory can be played with
const memOld = L => L <= 2 ? 8 : 12;                                                 // rounds from before version 1.3 carry no number of cards: this is what they were played with
/* The key of a record: form, sums and level, and for Memory the number of cards as well. */
const recKey = (how, op, L, c) => how + '|' + op + '|' + L + (how === 'mem' ? '|' + (MEMN.indexOf(+c) >= 0 ? +c : memOld(L)) : '');
const beats = (k, a, b) => a > 0 && (!(b > 0) || (k.slice(0, 4) === 'mem|' ? a < b : a > b));      // is a a better record than b? In Memory the fewest turns win
const dict = () => Object.create(null), has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const newId = () => Math.random().toString(36).slice(2, 10) || 'p0';
/* One played round: [start in seconds, form, sums, level, tables, stars (0 = stopped), score (-1 = none), seconds, sums as text], and for Memory the number of cards after that. */
const okRound = h => Array.isArray(h) && (h.length === 9 || (h.length === 10 && MEMN.indexOf(h[9]) >= 0)) && h[0] > 0 && ALLHOW.indexOf(h[1]) >= 0 && OPK.indexOf(h[2]) >= 0 && h[3] >= 1 && h[3] <= 10 && typeof h[4] === 'string' && h[5] >= 0 && h[5] <= 3 && isFinite(h[6]) && h[7] >= 0 && typeof h[8] === 'string';
function newPlayer(i) { return { id: newId(), name: '', col: i % COLS.length, level: 3, op: 'add', tables: [], stars: 0, rounds: 0, best: {}, hi: {}, hard: [], facts: {}, tot: { add: [0, 0], sub: [0, 0], mul: [0, 0], div: [0, 0] }, race: 3, last: '', mem: 12, hist: [] }; }
const S = { lang: (navigator.language || 'nl').toLowerCase().indexOf('nl') === 0 ? 'nl' : 'en', sound: true, read: false, len: 10, cur: 0, players: [newPlayer(0)] };
const P = () => S.players[S.cur];
function load() {
  let d = null; try { d = JSON.parse(localStorage.getItem(LS) || 'null'); } catch (e) {}
  if (!d || typeof d !== 'object') return;
  if (d.lang === 'nl' || d.lang === 'en') S.lang = d.lang;
  if (typeof d.sound === 'boolean') S.sound = d.sound;
  if (typeof d.read === 'boolean') S.read = d.read;
  if ([5, 10, 20].indexOf(d.len) >= 0) S.len = d.len;
  if (Array.isArray(d.players) && d.players.length) S.players = d.players.slice(0, 6).map((p, i) => {
    const n = newPlayer(i); if (!p || typeof p !== 'object') return n;
    if (typeof p.id === 'string' && /^[a-z0-9]{2,12}$/.test(p.id)) n.id = p.id;
    if (typeof p.name === 'string') n.name = p.name.slice(0, 14);
    if (p.col >= 0 && p.col < COLS.length) n.col = p.col | 0;
    if (p.level >= 1 && p.level <= 10) n.level = p.level | 0;
    if (OPK.indexOf(p.op) >= 0) n.op = p.op;
    if (Array.isArray(p.tables)) n.tables = p.tables.filter(x => x >= 1 && x <= 12 && x === (x | 0));
    if (p.stars >= 0) n.stars = p.stars | 0;
    if (p.rounds >= 0) n.rounds = p.rounds | 0;
    if (p.race >= 1 && p.race <= 12) n.race = p.race | 0;
    ['best', 'hi', 'facts'].forEach(k => { if (p[k] && typeof p[k] === 'object' && !Array.isArray(p[k])) n[k] = p[k]; });
    if (Array.isArray(p.hard)) n.hard = p.hard.filter(h => h && OP1.indexOf(h.op) >= 0 && isFinite(h.a) && isFinite(h.b) && h.L >= 1 && h.L <= 10).slice(0, 24);
    if (p.tot) OP1.forEach(o => { if (Array.isArray(p.tot[o]) && p.tot[o].length === 2) n.tot[o] = [p.tot[o][0] | 0, p.tot[o][1] | 0]; });
    if (typeof p.last === 'string') n.last = p.last;
    if (MEMN.indexOf(p.mem) >= 0) n.mem = p.mem;
    for (const x in n.best) { const a = x.split('|'); if (a[0] === 'mem' && a.length === 3) { const y = recKey('mem', a[1], +a[2]); if (!(n.best[y] >= n.best[x])) n.best[y] = n.best[x]; delete n.best[x]; } }      // Memory stars from before version 1.3
    return n;
  });
  if (d.cur >= 0 && d.cur < S.players.length) S.cur = d.cur | 0;
  const ids = dict(); S.players.forEach(p => { if (ids[p.id]) p.id = newId(); ids[p.id] = 1; });
  let hh = null; try { hh = JSON.parse(localStorage.getItem(LS + '_h') || 'null'); } catch (e) {}
  if (hh && typeof hh === 'object') S.players.forEach(p => { if (has(hh, p.id) && Array.isArray(hh[p.id])) p.hist = hh[p.id].filter(okRound).slice(-HMAX); });
}
/* Settings and totals are small and are saved after every sum. The rounds are bigger and get their own key, saved once per round. */
function save() { try { localStorage.setItem(LS, JSON.stringify(S, (k, v) => k === 'hist' ? undefined : v)); } catch (e) {} }
function saveHist() {
  for (let i = 0; i < 6; i++) {
    const o = {}; S.players.forEach(p => { o[p.id] = p.hist; }); const s = JSON.stringify(o);
    try { localStorage.setItem(LS + '_h', s); return; } catch (e) { if (s.length < 3e5) return; S.players.forEach(p => { p.hist.splice(0, Math.ceil(p.hist.length / 4)); }); }   // storage full: let go of the oldest quarter
  }
}
const plName = (p, i) => p.name || t('plN', { n: i + 1 });

/* ---------- Numbers and sums ---------- */
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[R(0, a.length - 1)];
const r2 = n => Math.round(n * 100) / 100;
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = R(0, i), x = a[i]; a[i] = a[j]; a[j] = x; } return a; };
const decs = n => { const s = String(r2(n)), i = s.indexOf('.'); return i < 0 ? 0 : s.length - i - 1; };
const isInt = v => v === Math.floor(v);
const sym = o => o === 'add' ? '+' : o === 'sub' ? '−' : o === 'mul' ? '×' : (S.lang === 'nl' ? ':' : '÷');
function fmt(n) {
  n = r2(n); const p = String(Math.abs(n)).split('.');
  if (p[0].length > 4) p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return (n < 0 ? '−' : '') + p[0] + (p[1] ? (S.lang === 'nl' ? ',' : '.') + p[1] : '');
}
const dec1 = () => r2(R(0, 9) + R(1, 9) / 10);                    // 0,1 to 9,9 and never a whole number
const signed = (m, n) => { let a, b; do { a = R(-m, m); b = R(-n, n); } while (a === 0 || b === 0 || (a > 0 && b > 0)); return [a, b]; };

/* Each generator returns [a, b] for one level. Levels follow the Dutch school years: 1 = age 4 (groep 1) up to 10 = age 13 and 14. */
function genAdd(L) {
  let a, s, v;
  if (L <= 1) { s = R(2, 5); a = R(1, s - 1); return [a, s - a]; }
  if (L === 2) { s = R(4, 10); a = R(1, s - 1); return [a, s - a]; }
  if (L === 3) { s = R(8, 20); a = R(2, s - 2); return [a, s - a]; }
  if (L === 4) { v = R(0, 3);
    if (v === 0) { a = R(1, 8); return [a * 10, R(1, 9 - a) * 10]; }
    if (v === 1) return [R(11, 89), R(2, 9)];
    if (v === 2) { a = R(11, 79); return [a, R(1, Math.floor((99 - a) / 10)) * 10]; }
    a = R(11, 78); return [a, R(11, 99 - a)]; }
  if (L === 5) { v = R(0, 3);
    if (v === 0) { a = R(1, 8); return [a * 100, R(1, 9 - a) * 100]; }
    if (v === 1) return [R(101, 899), R(11, 99)];
    if (v === 2) return [R(35, 99), R(35, 99)];
    a = R(101, 850); return [a, R(101, 999 - a)]; }
  if (L === 6) { v = R(0, 2);
    if (v === 0) { a = R(1, 8); return [a * 1000, R(1, 9 - a) * 1000]; }
    if (v === 1) return [R(1001, 8999), R(101, 999)];
    a = R(1001, 8000); return [a, R(1001, 9999 - a)]; }
  if (L === 7) { v = R(0, 2);
    if (v === 0) return [dec1(), dec1()];
    if (v === 1) return [R(1, 50), dec1()];
    return [R(11, 80) * 1000, R(1, 19) * 1000]; }
  if (L === 8) return R(0, 1) ? [R(101, 999) / 100, R(101, 999) / 100] : [dec1(), R(101, 999) / 100];
  if (L === 9) return signed(20, 20);
  if (R(0, 1)) return signed(100, 100);
  return R(0, 1) ? [-dec1(), dec1()] : [dec1(), -dec1()];
}
function genSub(L) {
  let a, b, v;
  if (L <= 1) { a = R(1, 5); return [a, R(1, a)]; }
  if (L === 2) { a = R(3, 10); return [a, R(1, a)]; }
  if (L === 3) { a = R(8, 20); return [a, R(2, a - 1)]; }
  if (L === 4) { v = R(0, 3);
    if (v === 0) { a = R(2, 9); return [a * 10, R(1, a - 1) * 10]; }
    if (v === 1) return [R(12, 99), R(2, 9)];
    if (v === 2) { a = R(21, 99); return [a, R(1, Math.floor(a / 10) - 1) * 10]; }
    a = R(25, 99); return [a, R(11, a - 1)]; }
  if (L === 5) { v = R(0, 3);
    if (v === 0) { a = R(2, 10); return [a * 100, R(1, a - 1) * 100]; }
    if (v === 1) return [R(120, 999), R(11, 99)];
    if (v === 2) { a = R(250, 999); return [a, R(101, a - 1)]; }
    return [R(100, 180), R(11, 99)]; }
  if (L === 6) { v = R(0, 2);
    if (v === 0) { a = R(2, 10); return [a * 1000, R(1, a - 1) * 1000]; }
    if (v === 1) return [R(1200, 9999), R(101, 999)];
    a = R(2500, 9999); return [a, R(1001, a - 1)]; }
  if (L === 7) { v = R(0, 2);
    if (v === 0) { a = R(21, 99); return [a / 10, R(1, a - 1) / 10]; }
    if (v === 1) { a = R(2, 50); return [a, R(0, a - 1) + R(1, 9) / 10]; }
    a = R(20, 99); return [a * 1000, R(1, a - 1) * 1000]; }
  if (L === 8) { if (R(0, 1)) { a = R(101, 999); return [a / 100, R(1, a - 1) / 100]; } a = R(11, 99); return [a / 10, R(1, a * 10 - 1) / 100]; }
  if (L === 9 || R(0, 1)) { const m = L === 9 ? 20 : 100; do { a = R(-m, m); b = R(-m, m); } while (b === 0 || a === b || (a >= 0 && b > 0 && a > b)); return [a, b]; }
  a = dec1(); return [a, a + dec1()];
}
function genMul(L, tb) {
  let a, b, v;
  const neg = (m, n) => { do { a = R(-m, m); b = R(-n, n); } while (a * b === 0 || (a > 0 && b > 0) || Math.abs(a) === 1 || Math.abs(b) === 1); };
  if (tb && tb.length) { a = R(1, L >= 6 ? 12 : 10); b = pick(tb); return R(0, 3) ? [a, b] : [b, a]; }
  if (L <= 1) { a = R(1, 5); b = pick([1, 2, 2]); return [a, b]; }
  if (L === 2) { a = R(1, 5); b = pick([1, 2, 2, 10]); return [a, b]; }
  if (L === 3) { a = R(1, 10); b = pick([1, 2, 2, 5, 5, 10, 10]); }
  else if (L === 4) { a = R(1, 10); b = pick([2, 3, 3, 4, 4, 5, 5, 10]); }
  else if (L === 5) { if (R(0, 9) < 6) { a = R(3, 9); b = R(6, 9); } else { a = R(2, 10); b = R(2, 10); } }
  else if (L === 6) { if (R(0, 1)) { a = R(2, 12); b = R(2, 12); } else { a = R(2, 9); b = R(11, 30); } }
  else if (L === 7) { v = R(0, 3);
    if (v === 0) { a = R(2, 99); b = pick([10, 100, 1000]); }
    else if (v === 1) { a = R(3, 9); b = R(12, 99); }
    else if (v === 2) { a = R(2, 9) * 10; b = R(2, 9) * 10; }
    else { a = R(11, 19); b = R(11, 19); } }
  else if (L === 8) { v = R(0, 3);
    if (v === 0) { a = R(2, 9); b = dec1(); }
    else if (v === 1) { a = R(11, 25); b = R(11, 25); }
    else if (v === 2) { a = pick([0.5, 1.5, 2.5]); b = R(2, 20); }
    else { a = R(1, 9) / 10; b = R(1, 9) / 10; } }
  else if (L === 9) neg(12, 12);
  else if (R(0, 1)) neg(20, 12);
  else { a = -R(2, 9); b = dec1(); }
  return R(0, 1) ? [a, b] : [b, a];
}
function genDiv(L, tb) {
  let d, q, v, n;
  const neg = m => { do { d = R(-12, 12); q = R(-m, m); } while (d * q === 0 || (d > 0 && q > 0) || Math.abs(d) === 1); };
  if (tb && tb.length) { d = pick(tb); q = R(1, L >= 6 ? 12 : 10); }
  else if (L <= 2) { d = 2; q = R(1, 5); }
  else if (L === 3) { d = pick([1, 2, 2, 5, 5, 10, 10]); q = R(1, 10); }
  else if (L === 4) { d = pick([2, 3, 3, 4, 4, 5, 5, 10]); q = R(1, 10); }
  else if (L === 5) { d = R(2, 10); q = R(2, 10); }
  else if (L === 6) { if (R(0, 1)) { d = R(2, 12); q = R(2, 12); } else { d = R(2, 9); q = R(11, 30); } }
  else if (L === 7) { v = R(0, 2);
    if (v === 0) { d = pick([10, 100]); q = R(2, 99); }
    else if (v === 1) { d = R(3, 9); q = R(12, 99); }
    else { d = R(2, 9) * 10; q = R(2, 9) * 10; } }
  else if (L === 8) { if (R(0, 1)) { d = pick([2, 4, 5, 10]); do { n = R(1, 60); } while (n % d === 0); return [n, d]; } d = R(2, 9); q = dec1(); }
  else if (L === 9) neg(12);
  else if (R(0, 1)) neg(20);
  else { d = -pick([2, 4, 5]); do { n = R(1, 60); } while (n % d === 0); return [n, d]; }
  return [d * q, d];
}
const calc = (op, a, b) => r2(op === 'add' ? a + b : op === 'sub' ? a - b : op === 'mul' ? a * b : a / b);
function makeQ(op, L, tb) {
  const g = op === 'add' ? genAdd(L) : op === 'sub' ? genSub(L) : op === 'mul' ? genMul(L, tb) : genDiv(L, tb), a = r2(g[0]), b = r2(g[1]);
  return { op, a, b, ans: calc(op, a, b), L };
}
const qKey = q => q.a + q.op + q.b;
const qText = q => fmt(q.a) + ' ' + sym(q.op) + ' ' + fmt(q.b);
const eqText = q => qText(q) + ' = ' + fmt(q.ans);

/* Next sum for the running round: now and then one that went wrong before, never the same sum twice in a row. */
function gen(L) {
  const p = P(), ops = OPS[G.op], tb = p.tables; let q = null, i = 0;
  if (p.hard.length && Math.random() < .3) {
    const c = p.hard.filter(h => ops.indexOf(h.op) >= 0 && h.L === L && G.recent.indexOf(qKey(h)) < 0 &&
      (!tb.length || h.op === 'add' || h.op === 'sub' || tb.indexOf(h.b) >= 0 || (h.op === 'mul' && tb.indexOf(h.a) >= 0)));
    if (c.length) { const h = pick(c); q = { op: h.op, a: h.a, b: h.b, ans: calc(h.op, h.a, h.b), L: h.L }; }
  }
  while (!q && i++ < 14) { const c = makeQ(pick(ops), L, tb); if (i > 12 || G.recent.indexOf(qKey(c)) < 0) q = c; }
  G.recent.push(qKey(q)); if (G.recent.length > 4) G.recent.shift();
  return q;
}
/* Answer buttons: the right one plus mistakes children really make (one more or less, a ten off, the wrong operation, digits swapped). */
function opts(q, correct, n) {
  const dp = decs(correct), u = dp === 2 ? .01 : dp === 1 ? .1 : 1, neg = correct < 0 || q.L >= 9, c = [];
  const add = v => { v = r2(v); if (v !== correct && (neg || v >= 0) && c.indexOf(v) < 0) c.push(v); };
  if (correct === q.ans) {
    if (q.op === 'add') add(Math.abs(q.a - q.b));
    if (q.op === 'sub') add(q.a + q.b);
    if (q.op === 'mul') { add(q.a + q.b); add(q.a * (q.b + 1)); add(q.a * (q.b - 1)); add((q.a + 1) * q.b); }
    if (q.op === 'div') { add(q.ans + 2); add(q.a - q.b); }
    if (neg && correct !== 0) add(-correct);
    if (u === 1 && correct >= 12 && correct <= 98 && correct % 11) add((correct % 10) * 10 + Math.floor(correct / 10));
  }
  shuffle(c); c.length = Math.min(c.length, 2);
  const near = [correct + u, correct - u, correct + 2 * u, correct - 2 * u];
  if (Math.abs(correct) >= 20 * u) near.push(correct + 10 * u, correct - 10 * u);
  shuffle(near).forEach(add);
  let k = 3; while (c.length < n - 1) add(correct + (R(0, 1) ? 1 : -1) * R(3, k++) * u);
  return shuffle(c.slice(0, n - 1).concat([correct]));
}
const perQ = L => [0, 6, 6, 6, 7, 7, 9, 11, 12, 9, 12][L];      // comfortable seconds per sum, used by the games

/* ---------- Drawings ---------- */
const sv = b => '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + b + '</svg>';
const ICON = {
  pick: sv('<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect class="ia" x="13" y="13" width="8" height="8" rx="2"/>'),
  type: sv('<rect x="4" y="2.5" width="16" height="19" rx="3"/><path class="ia" d="M8 7h8"/><path d="M8 12h.01M12 12h.01M16 12h.01M8 16.5h.01M12 16.5h.01M16 16.5h.01"/>'),
  pics: sv('<circle class="ia" cx="5.5" cy="7" r="2.6"/><circle class="ia" cx="12" cy="7" r="2.6"/><circle class="ia" cx="18.5" cy="7" r="2.6"/><circle cx="5.5" cy="16.5" r="2.6"/><circle cx="12" cy="16.5" r="2.6"/>'),
  line: sv('<path d="M2 18h20M5 16v4M12 16v4M19 16v4"/><path class="ia" d="M5 12q3.5-9 7 0q3.5-9 7 0"/>'),
  fill: sv('<rect class="ia" x="2.5" y="6" width="9" height="12" rx="2" stroke-dasharray="3 2.5"/><path d="M15 12h6M18 9v6"/>'),
  tf: sv('<path d="M2 13l3.5 3.5L11.5 9"/><path class="ia" d="M15 8.5l6 7M21 8.5l-6 7"/>'),
  sprint: sv('<circle cx="12" cy="13.5" r="7.5"/><path d="M10 2.5h4M12 2.5V6"/><path class="ia" d="M12 13.5l3.5-3.5"/>'),
  climb: sv('<path d="M2 21h5v-5h5v-5h5V6h5"/><path class="ia" d="M4 12l4-4M8 12V8H4"/>'),
  race: sv('<path d="M5 22V3"/><path class="ia" d="M5 4h14l-3.5 4.5L19 13H5"/>'),
  bal: sv('<path class="ia" d="M12 2.5c4 0 6.5 3 6.5 6.5 0 4-3.5 7-6.5 7s-6.5-3-6.5-7c0-3.500 2.500-6.500 6.500-6.500z"/><path d="M12 16v1.5q-2 2 0 4"/>'),
  mem: sv('<rect x="3" y="6" width="10" height="14" rx="2"/><rect class="ia" x="11" y="3" width="10" height="14" rx="2"/>'),
  back: sv('<path d="M15 5l-7 7 7 7"/>'),
  snd: sv('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>'),
  mute: sv('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M16 9.500l5 5M21 9.500l-5 5"/>'),
  say: sv('<path d="M4 5h16v11h-9l-5 4v-4H4z"/><path d="M8.500 10.500h7"/>'),
  del: sv('<path d="M9 5h11v14H9l-6-7z"/><path d="M12.500 9.500l5 5M17.500 9.500l-5 5"/>'),
  yes: sv('<path d="M4 12.500l5.500 5.500L20 6.500"/>'), no: sv('<path d="M6 6l12 12M18 6L6 18"/>'),
  clock: sv('<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3 2"/>'),
  up: sv('<path d="M3 20h5v-5h5v-5h5V5h3"/>'), cards: sv('<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M9 9h6M9 13h6"/>')
};
const OG = { add: '<path d="M12 4v16M4 12h16"/>', sub: '<path d="M4 12h16"/>', mul: '<path d="M5.500 5.500l13 13M18.500 5.500l-13 13"/>',
  div: '<path d="M4 12h16"/><circle cx="12" cy="5" r="2.200"/><circle cx="12" cy="19" r="2.200"/>', colon: '<circle cx="5" cy="6.500" r="2.500"/><circle cx="5" cy="17.500" r="2.500"/>' };
const og = o => { const c = o === 'div' && S.lang === 'nl'; return '<svg class="og" viewBox="0 0 ' + (c ? 10 : 24) + ' 24" aria-hidden="true">' + OG[c ? 'colon' : o] + '</svg>'; };
const opSpan = o => '<span class="o ' + o + '" role="img" aria-label="' + esc(t('w_' + o)) + '">' + og(o) + '</span>';
const starSVG = on => '<svg class="star' + (on ? ' on' : '') + '" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.500l2.900 6.200 6.600.800-4.900 4.600 1.300 6.600L12 17.400l-5.900 3.300 1.300-6.600L2.500 9.500l6.600-.800z"/></svg>';
const heartSVG = on => '<svg class="heart' + (on ? ' on' : '') + '" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.500s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 8a4.300 4.300 0 0 1 7.500 2.500c0 5.400-7.500 10-7.500 10z"/></svg>';
function foxInner(m) {
  const eyes = m === 'good' || m === 'party' ? '<path class="fs" d="M27 58q8-11 16 0M57 58q8-11 16 0"/>'
    : m === 'retry' ? '<circle class="fe" cx="35" cy="57" r="5"/><circle class="fe" cx="65" cy="57" r="5"/><path class="fs" d="M26 47l15-4M74 47l-15-4"/>'
    : m === 'reveal' ? '<circle class="fe" cx="35" cy="57" r="5"/><circle class="fe" cx="65" cy="57" r="5"/><path class="fs" d="M27 45h14M59 45h14"/>'
    : '<circle class="fe" cx="35" cy="55" r="5.500"/><circle class="fe" cx="65" cy="55" r="5.500"/>';
  return '<path class="fo" d="M12 6l30 26-26 16z"/><path class="fo" d="M88 6L58 32l26 16z"/><path class="fd" d="M19 17l14 13-12 8z"/><path class="fd" d="M81 17L67 30l12 8z"/>' +
    '<path class="fo" d="M50 22c23 0 41 14 41 32 0 7-4 13-10 19L50 96 19 73C13 67 9 61 9 54c0-18 18-32 41-32z"/>' +
    '<path class="fw" d="M9 56c9 1 27 6 41 40L19 73C13 68 9 62 9 56z"/><path class="fw" d="M91 56c-9 1-27 6-41 40l31-23c6-5 10-11 10-17z"/>' +
    '<path class="fd" d="M43 85q7-5 14 0l-7 11z"/>' + eyes +
    (m === 'party' ? '<path class="fst" d="M6 62l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z"/><path class="fst" d="M94 4l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z"/>' : '');
}
const fox = m => '<svg viewBox="0 0 100 100" class="fox" aria-hidden="true">' + foxInner(m) + '</svg>';
const hare = () => '<svg viewBox="0 0 100 100" class="hare" aria-hidden="true"><ellipse class="hb" cx="36" cy="26" rx="9" ry="24" transform="rotate(-10 36 26)"/><ellipse class="hb" cx="64" cy="26" rx="9" ry="24" transform="rotate(10 64 26)"/>' +
  '<ellipse class="hi" cx="36" cy="28" rx="4" ry="16" transform="rotate(-10 36 28)"/><ellipse class="hi" cx="64" cy="28" rx="4" ry="16" transform="rotate(10 64 28)"/><ellipse class="hb" cx="50" cy="68" rx="30" ry="27"/>' +
  '<circle class="he" cx="39" cy="62" r="4.500"/><circle class="he" cx="61" cy="62" r="4.500"/><path class="hn" d="M45 74h10l-5 6z"/></svg>';

/* Dots in rows of ten with a gap after five, like the rekenrek used in Dutch schools. */
const rep = (n, c) => Array(Math.max(0, n)).fill(c);
function fieldHTML(cells) {
  const n = cells.length; let h = '<div class="field' + (n > 50 ? ' sm' : n > 20 ? ' md' : '') + '">';
  for (let i = 0; i < n; i += 10) { h += '<div class="fr">'; for (let j = i; j < Math.min(i + 10, n); j++) h += (j % 10 === 5 ? '<s></s>' : '') + '<i class="d ' + cells[j] + '"></i>'; h += '</div>'; }
  return h + '</div>';
}
function canPic(q) {
  const { a, b, op, ans } = q;
  if (!isInt(a) || !isInt(b) || !isInt(ans) || a < 0 || b < 0 || ans < 0) return false;
  if (op === 'add') return ans <= 100 && a > 0 && b > 0;
  if (op === 'sub') return a <= 100;
  if (op === 'mul') return a >= 1 && b >= 1 && a <= 12 && b <= 12;
  return b >= 1 && b <= 12 && ans >= 1 && ans <= 12;
}
function picHTML(q) {
  const { a, b, op, ans } = q; let h, i, j;
  if (op === 'add') return fieldHTML(rep(a, 'a').concat(rep(b, 'b')));
  if (op === 'sub') return fieldHTML(rep(a - b, 'a').concat(rep(b, 'x')));
  if (op === 'mul') {
    h = '<div class="field arr' + (a * b > 50 ? ' sm' : a * b > 20 ? ' md' : '') + '">';
    for (i = 0; i < a; i++) { h += '<div class="fr">'; for (j = 0; j < b; j++) h += (j === 5 ? '<s></s>' : '') + '<i class="d m"></i>'; h += '</div>'; }
    return h + '</div>';
  }
  h = '<div class="grps">';
  for (i = 0; i < b; i++) h += '<div class="grp" style="--gc:' + (ans > 6 ? Math.ceil(ans / 2) : Math.min(ans, 5)) + '">' + rep(ans, '<i class="d v"></i>').join('') + '</div>';
  return h + '</div>';
}
/* Hops for the empty number line: tens first, then ones, and over a ten in two steps (47 + 6 = 47 + 3 + 3). */
function splitPV(n) { const out = []; let m = 1; while (n > 0) { const d = n % 10; if (d) out.unshift(d * m); n = Math.floor(n / 10); m *= 10; } return out; }
function hops(q) {
  const out = [], sg = q.op === 'add' ? 1 : -1; let s = q.a;
  splitPV(q.b).forEach(p => {
    const r = s % 10;
    if (p < 10 && sg > 0 && r && r + p > 10) out.push(10 - r, p - (10 - r));
    else if (p < 10 && sg < 0 && r && r < p) out.push(r, p - r);
    else out.push(p);
    s += sg * p;
  });
  return out;
}
function helpFor(q, miss) {
  if (canPic(q)) return picHTML(q);
  const { a, b, op, ans } = q, L = [], st = x => '<div class="steps">' + x.map(y => '<div>' + y + '</div>').join('') + '</div>', tip = k => '<p class="tip">' + esc(t(k)) + '</p>';
  if (miss) {
    const k = miss === 'a' ? b : a;
    return st([(op === 'add' ? fmt(ans) + ' − ' + fmt(k) : op === 'sub' ? (miss === 'a' ? fmt(ans) + ' + ' + fmt(b) : fmt(a) + ' − ' + fmt(ans))
      : op === 'mul' ? fmt(ans) + ' ' + sym('div') + ' ' + fmt(k) : (miss === 'a' ? fmt(ans) + ' × ' + fmt(b) : fmt(a) + ' ' + sym('div') + ' ' + fmt(ans))) + ' = ?']);
  }
  const whole = isInt(a) && isInt(b) && a > 0 && b > 0;
  if ((op === 'add' || op === 'sub') && whole && (op === 'add' || a >= b)) {
    const h = hops(q), sg = op === 'add' ? 1 : -1; let s = a;
    if (h.length < 2) return '';
    h.forEach((p, i) => { const n = s + sg * p; L.push(fmt(s) + ' ' + sym(op) + ' ' + fmt(p) + ' = ' + (i === h.length - 1 ? '?' : fmt(n))); s = n; });
    return st(L);
  }
  if (op === 'add' || op === 'sub') return tip(a < 0 || b < 0 || ans < 0 ? 'tipNeg' : 'tipDec');
  if (op === 'mul' && whole) {
    const x = Math.min(a, b), y = Math.max(a, b), pv = splitPV(y);
    if (pv.length === 1) return y >= 10 ? tip('tip10') : '';
    if (x > 99) return '';
    pv.forEach(p => L.push(fmt(x) + ' × ' + fmt(p) + ' = ' + fmt(x * p)));
    L.push(pv.map(p => fmt(x * p)).join(' + ') + ' = ?');
    return st(L);
  }
  if (op === 'mul') return tip(a < 0 || b < 0 ? 'tipNeg' : 'tipDecMul');
  return st(['? × ' + fmt(b) + ' = ' + fmt(a)]);
}

/* ---------- Sound and voice ---------- */
let ac = null;
function tone(f, at, d, type, v) {
  const o = ac.createOscillator(), g = ac.createGain(); o.type = type || 'sine'; o.frequency.value = f;
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v || .12, at + .012); g.gain.exponentialRampToValueAtTime(.0001, at + d);
  o.connect(g); g.connect(ac.destination); o.start(at); o.stop(at + d + .03);
}
function sfx(k) {
  if (!S.sound) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
    const n = ac.currentTime;
    if (k === 'ok') { tone(660, n, .12); tone(880, n + .1, .18); }
    else if (k === 'no') tone(196, n, .24, 'triangle', .15);
    else if (k === 'pop') { tone(540, n, .06, 'square', .07); tone(270, n + .04, .09, 'square', .05); }
    else if (k === 'win') [523, 659, 784, 1047].forEach((f, i) => tone(f, n + i * .11, .22));
    else if (k === 'tick') tone(900, n, .03, 'square', .03);
    else if (k === 'flip') tone(440, n, .05, 'sine', .07);
  } catch (e) {}
}
/* Reading aloud uses a voice only when the browser says it lives on the device (localService), so no text is sent to a speech server. */
let voice = null;
function findVoice() {
  try { const vs = speechSynthesis.getVoices().filter(v => v.localService && v.lang && v.lang.toLowerCase().indexOf(S.lang) === 0); voice = vs.filter(v => v.default)[0] || vs[0] || null; }
  catch (e) { voice = null; }
  $('#readWrap').hidden = !voice;
}
function say(s) { if (!voice) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(s); u.voice = voice; u.lang = voice.lang; u.rate = .9; speechSynthesis.speak(u); } catch (e) {} }
const numWord = n => (n < 0 ? t('w_neg') + ' ' : '') + String(Math.abs(n)).replace('.', S.lang === 'nl' ? ',' : '.');
function sayQ() {
  if (!G || !G.q) return; const q = G.q, m = G.miss;
  let s = (m === 'a' ? t('w_what') : numWord(q.a)) + ' ' + t('w_' + q.op) + ' ' + (m === 'b' ? t('w_what') : numWord(q.b));
  if (m) s += ' ' + t('w_is') + ' ' + numWord(q.ans); else if (G.shown != null) s += ' ' + t('w_is') + ' ' + numWord(G.shown);
  say(s);
}

/* ---------- Small helpers ---------- */
const LOG = [];
function log(s) { LOG.push(new Date().toTimeString().slice(0, 8) + ' ' + s); if (LOG.length > 80) LOG.shift(); const e = $('#term'); if (e) { e.textContent = LOG.join('\n'); e.scrollTop = e.scrollHeight; } }
let toastT = 0;
/* The service worker shows the saved page at once and fetches a new one in the background; when that one is different, a button offers to load it. */
try { if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => {
  if (!e.data || e.data.type !== 'updated' || $('#updbtn')) return;
  const b = document.createElement('button'); b.id = 'updbtn'; b.type = 'button'; b.className = 'btn primary'; b.dataset.i18n = 'upd'; b.textContent = t('upd');
  b.addEventListener('click', () => location.reload()); document.body.appendChild(b); log('sw: new version fetched, button shown');
}); } catch (e) {}
function toast(s) { let e = $('.toast'); if (!e) { e = document.createElement('div'); e.className = 'toast'; e.setAttribute('role', 'status'); document.body.appendChild(e); } e.textContent = s; e.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { e.hidden = true; }, 2600); }
function sure(b, fn) {
  if (b.dataset.sure) { delete b.dataset.sure; b.textContent = b.dataset.old; fn(); return; }
  b.dataset.old = b.textContent; b.dataset.sure = '1'; b.textContent = t('sure');
  setTimeout(() => { if (b.isConnected && b.dataset.sure) { delete b.dataset.sure; b.textContent = b.dataset.old; } }, 3000);
}
function show(v) { ['home', 'play', 'done'].forEach(x => { $('#' + x).hidden = x !== v; }); document.body.className = 'v-' + v; window.scrollTo(0, 0); }

/* ---------- Home ---------- */
function capOf(how) {
  const c = HOW[how].cap; if (!c) return 10;
  const p = P(), ops = OPS[p.op];
  if (p.tables.length && ops.every(o => o === 'mul' || o === 'div')) return 10;
  return Math.min.apply(null, ops.map(o => c[o]));
}
function tileHTML(k) {
  const p = P(), cap = capOf(k), off = p.level > cap, nm = tx('how')[k], key = k + '|' + p.op + '|' + p.level, mem = k === 'mem', st = mem ? Math.max.apply(null, MEMN.map(c => p.best[key + '|' + c] | 0)) : p.best[key] | 0, hi = mem ? 0 : p.hi[key];
  return '<button type="button" class="tile act' + (off ? ' off' : '') + (p.last === k ? ' last' : '') + '" data-how="' + k + '"' + (off ? ' aria-disabled="true"' : '') + '><span class="ico">' + ICON[k] + '</span><b>' + esc(nm[0]) + '</b><small>' + esc(off ? t('capNote', { n: cap }) : nm[1]) + '</small>' +
    (st ? '<span class="st" role="img" aria-label="' + esc(t('dStars', { n: st })) + '">' + [1, 2, 3].map(i => starSVG(i <= st)).join('') + '</span>' : '') + (hi > 0 ? '<span class="hi">' + esc(t('hiTile', { n: hi })) + '</span>' : '') + '</button>';
}
function renderChips() {
  const w = $('#players'); w.hidden = S.players.length < 2;
  w.innerHTML = S.players.map((p, i) => '<button type="button" class="pl" data-pl="' + i + '" aria-pressed="' + (i === S.cur) + '" style="--c:' + COLS[p.col] + '"><i></i>' + esc(plName(p, i)) + '<small>' + starSVG(true) + p.stars + '</small></button>').join('');
  $('#starPill').innerHTML = starSVG(true) + '<b>' + P().stars + '</b>';
}
function renderPlEdit() {
  $('#plEdit').innerHTML = S.players.map((p, i) => '<div class="pled"><button type="button" class="sw" data-plc="' + i + '" style="--c:' + COLS[p.col] + '" aria-label="' + esc(t('plCol')) + '"></button>' +
    '<input type="text" data-pln="' + i + '" maxlength="14" value="' + esc(p.name) + '" placeholder="' + esc(t('plN', { n: i + 1 })) + '" aria-label="' + esc(t('plName')) + '" autocomplete="off" spellcheck="false">' +
    (S.players.length > 1 ? '<button type="button" class="btn" data-pld="' + i + '">' + esc(t('plDel')) + '</button>' : '<span></span>') + '</div>').join('');
  $('#bAddPl').disabled = S.players.length >= 6;
}
function renderStats() {
  const p = P(); let r = 0, w = 0; OP1.forEach(o => { r += p.tot[o][0]; w += p.tot[o][1]; });
  $('#statNums').innerHTML = '<div><b>' + p.stars + '</b><span>' + esc(t('pStars')) + '</span></div><div><b>' + p.rounds + '</b><span>' + esc(t('pRounds')) + '</span></div><div><b>' + (r + w ? Math.round(r / (r + w) * 100) + '%' : '-') + '</b><span>' + esc(t('pFirst')) + '</span></div>';
  $('#statBars').innerHTML = OP1.map(o => { const a = p.tot[o][0], n = a + p.tot[o][1], pc = n ? Math.round(a / n * 100) : 0; return '<div class="b"><b>' + esc(tx('ops')[o]) + '</b><i><u style="width:' + pc + '%"></u></i><span>' + (n ? pc + '% · ' + n : '-') + '</span></div>'; }).join('');
  let h = '<span class="h">×</span>'; for (let c = 1; c <= 10; c++) h += '<span class="h">' + c + '</span>';
  for (let a = 1; a <= 10; a++) { h += '<span class="h">' + a + '</span>'; for (let b = 1; b <= 10; b++) { const e = p.facts[Math.min(a, b) + 'x' + Math.max(a, b)], n = Array.isArray(e) ? e[0] + e[1] : 0, pc = n ? e[0] / n : 0; h += '<span class="' + (!n ? '' : pc >= .85 ? 'g' : pc >= .6 ? 'y' : 'r') + '">' + a * b + '</span>'; } }
  $('#statTable').innerHTML = h;
  $('#statHist').innerHTML = p.hist.length ? p.hist.slice(-8).reverse().map(h => {
    const qs = sumsOf(h);
    return '<div class="hrow"><div><b>' + esc(tx('how')[h[1]][0]) + '</b><span>' + esc(tx('ops')[h[2]] + ' · ' + t('lvN', { n: h[3] }) + (h[9] ? ' · ' + t('nCards', { n: h[9] }) : '')) + '</span><small>' + esc(dateText(h[0], true) + ' · ' + (h[5] ? resLine(h[1], h[5], h[6], qs.filter(q => q.ok).length, qs.length, true) : t('hStop', { n: qs.length }))) + '</small></div>' + (h[5] ? starRow(h[5]) : '') + '</div>';
  }).join('') : '<span class="hint" style="margin:0">' + esc(t('pNone')) + '</span>';
  let nr = 0, ns = 0; S.players.forEach(x => x.hist.forEach(h => { nr++; if (h[8]) ns += h[8].split(';').length; }));
  $('#csvNote').textContent = t('csvNote', { r: nr, s: ns }); renderImp(false);
  $('#statHard').innerHTML = p.hard.length ? p.hard.slice(0, 14).map(q => '<span class="eq">' + qText(q) + ' = ' + fmt(calc(q.op, q.a, q.b)) + '</span>').join('') : '<span class="hint" style="margin:0">' + esc(t('pNone')) + '</span>';
}
function renderHome() {
  const p = P();
  $('#homeFox').innerHTML = fox('idle');
  renderChips(); renderPlEdit(); renderShare();
  $('#lvOut').textContent = t('lvN', { n: p.level }); $('#lvDesc').textContent = tx('lvd')[p.level];
  $('#lvPips').innerHTML = rep(10, 0).map((_, i) => '<i class="' + (i < p.level ? 'on' : '') + '"></i>').join('');
  $('#lvDown').disabled = p.level <= 1; $('#lvUp').disabled = p.level >= 10;
  $('#opTiles').innerHTML = Object.keys(OPS).map(k => '<button type="button" class="tile op n' + OPS[k].length + '" data-op="' + k + '" aria-pressed="' + (p.op === k) + '"><span class="ico">' + OPS[k].map(o => '<i class="o ' + o + '">' + og(o) + '</i>').join('') + '</span><b>' + esc(tx('ops')[k]) + '</b></button>').join('');
  $('#tabWrap').hidden = !OPS[p.op].some(o => o === 'mul' || o === 'div');
  $('#tabChips').innerHTML = '<button type="button" class="chip" data-tab="0" aria-pressed="' + !p.tables.length + '">' + esc(t('tabAuto')) + '</button>' + rep(12, 0).map((_, i) => '<button type="button" class="chip" data-tab="' + (i + 1) + '" aria-pressed="' + (p.tables.indexOf(i + 1) >= 0) + '">' + (i + 1) + '</button>').join('');
  $('#howTiles').innerHTML = PRACT.map(tileHTML).join('');
  $('#gameTiles').innerHTML = GAMES.map(tileHTML).join('');
  $('#oSound').checked = S.sound; $('#oRead').checked = S.read;
  $$('#segLen button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === S.len));
  renderStats();
}

/* ---------- Play: shared parts ---------- */
let G = null, pushed = false;
const stage = $('#stage'), below = $('#below');      // below: pictures and help, under the fox bar, so nothing above it ever moves
function clearTimers() { if (!G) return; G.to.forEach(clearTimeout); G.to = []; if (G.iv) { clearInterval(G.iv); G.iv = 0; } }
function later(fn, ms) { const g = G; g.to.push(setTimeout(() => { if (G === g && !g.over) fn(); }, ms)); }
function setFb(mood, text) { $('#fb').className = 'fb ' + mood; $('#fbFox').innerHTML = fox(mood); $('#fbText').textContent = text || ''; }
function drawSnd() { const b = $('#bSnd'); b.innerHTML = S.sound ? ICON.snd : ICON.mute; b.classList.toggle('off', !S.sound); b.setAttribute('aria-pressed', S.sound); }
function bar(f) { const i = $('#tbar').firstElementChild; f = Math.max(0, Math.min(1, f)); i.style.width = f * 100 + '%'; i.classList.toggle('low', f < .25); }
const pill = (ic, v, label) => '<span class="pill" role="img" aria-label="' + esc(label + ' ' + v) + '">' + ic + '<b>' + v + '</b></span>';
const hearts = n => '<span class="pill" role="img" aria-label="' + esc(t('lives', { n })) + '">' + [0, 1, 2].map(i => heartSVG(i < n)).join('') + '</span>';
const QM = '<span class="qm" id="qm">?</span>';
function sumHTML(q, miss, shown, small) {
  const part = (v, k) => miss === k ? QM : '<span>' + fmt(v) + '</span>';
  G.miss = miss || null; G.shown = shown == null ? null : shown;
  const ls = shown != null ? fmt(shown).length : 0, len = fmt(q.a).length + fmt(q.b).length + Math.max(fmt(q.ans).length, ls) + (ls ? ls * .7 + .5 : 0);     // the letters shrink for a long sum, so it always fits on one line, also when true or false shows the right answer next to the wrong one
  return '<div class="sum' + (small ? ' sm' : '') + '" id="sum" style="--len:' + Math.max(4, len).toFixed(1) + '">' + part(q.a, 'a') + opSpan(q.op) + part(q.b, 'b') +
    '<span class="o">=</span>' + (miss ? '<span>' + fmt(q.ans) + '</span>' : shown != null ? '<span id="shown">' + fmt(shown) + '</span>' : QM) + '</div>';
}
function fillQM(v) { const e = $('#qm'); if (e) { e.textContent = fmt(v); e.className = 'qm ok'; } }
const optsHTML = o => '<div class="opts n' + o.length + '">' + o.map(v => '<button type="button" class="opt" data-v="' + v + '">' + fmt(v) + '</button>').join('') + '</div>';
function markRight() { $$('.opt', stage).forEach(x => { x.disabled = true; if (+x.dataset.v === G.target) x.classList.add('ok'); }); }
function padHTML(q) {
  const lv = Math.max(q.L, G.L), dec = lv >= 7, neg = lv >= 9; let h = '<div class="pad">';
  '123456789'.split('').forEach(k => { h += '<button type="button" class="key" data-k="' + k + '">' + k + '</button>'; });
  h += '<button type="button" class="key fn" data-k="del" aria-label="' + esc(t('kDel')) + '">' + ICON.del + '</button><button type="button" class="key" data-k="0">0</button><button type="button" class="key go" data-k="ok" aria-label="' + esc(t('kOk')) + '">OK</button>';
  if (dec || neg) h += (neg ? '<button type="button" class="key fn" data-k="neg" aria-label="' + esc(t('kNeg')) + '">+/−</button>' : '<span></span>') + (dec ? '<button type="button" class="key fn" data-k="dec" aria-label="' + esc(t('kDec')) + '">' + (S.lang === 'nl' ? ',' : '.') + '</button>' : '<span></span>') + '<span></span>';
  return h + '</div>';
}
const bufText = () => G.buf === '' ? '?' : G.buf.replace('-', '−').replace(',', S.lang === 'nl' ? ',' : '.');
function showBuf() { if (G.showBuf) return G.showBuf(); const e = $('#qm'); if (!e) return; e.className = 'qm' + (G.buf !== '' ? ' typing' : ''); e.textContent = bufText(); }
function padKey(k) {
  if (!G || G.over || G.lock || !G.pad) return;
  if (k === 'ok') { const v = parseFloat(G.buf.replace(',', '.')); if (isNaN(v)) return; G.onSubmit(r2(v)); return; }
  if (k === 'del') G.buf = G.buf.slice(0, -1);
  else if (k === 'neg') G.buf = G.buf[0] === '-' ? G.buf.slice(1) : '-' + G.buf;
  else if (k === 'dec') { if (G.buf.indexOf(',') < 0) G.buf += (G.buf === '' || G.buf === '-' ? '0' : '') + ','; }
  else if (G.buf.replace(/\D/g, '').length < 7) G.buf += k;
  sfx('tick'); showBuf();
}
function showHelp() { const b = $('#helpBox'); if (!b || !G.help || b.firstChild) return; b.innerHTML = '<div class="help">' + G.help + '</div>'; $('#bHelp').hidden = true; }
/* What a first try at a sum did: totals per operation, the times table map, and the list of sums that come back. */
function tally(p, q, ok) {
  let f = null; p.tot[q.op][ok ? 0 : 1]++;
  if (q.op === 'mul') f = [q.a, q.b]; else if (q.op === 'div') f = [q.b, q.ans];
  if (f && isInt(f[0]) && isInt(f[1]) && f[0] >= 1 && f[0] <= 10 && f[1] >= 1 && f[1] <= 10) { const k = Math.min(f[0], f[1]) + 'x' + Math.max(f[0], f[1]); if (!Array.isArray(p.facts[k])) p.facts[k] = [0, 0]; p.facts[k][ok ? 0 : 1]++; }
  const k = qKey(q), i = p.hard.findIndex(h => qKey(h) === k);
  if (ok) { if (i >= 0) p.hard.splice(i, 1); }
  else if (i < 0) { p.hard.unshift({ op: q.op, a: q.a, b: q.b, L: q.L }); if (p.hard.length > 24) p.hard.length = 24; }
}
function noteFirst(q, ok) {
  const ms = Date.now() - G.qT;
  tally(P(), q, ok);
  G.hist.push(OPC[q.op] + r2(q.a) + ',' + r2(q.b) + ',' + (ok ? 1 : 0) + ',' + Math.min(9999, Math.round(ms / 100)) + (q.L !== G.L ? ',' + q.L : ''));
  if (!ok) { G.wrong++; G.missed.push(q); }
  log(G.how + ' L' + q.L + '  ' + eqText(q) + '  ' + (ok ? 'ok  ' : 'miss') + ' ' + (ms / 1000).toFixed(1) + 's');
  save();
}
/* The sums of a round, read back from its text: operation letter, a, b, right first time, tenths of a second, and the level when it differs. */
function sumsOf(h) {
  if (!h[8]) return [];
  return h[8].split(';').map(x => {
    const c = x.slice(1).split(','), op = OPD[x[0]], a = +c[0], b = +c[1], L = +c[4] || h[3];
    if (!op || c[0] === '' || c[1] == null || c[1] === '' || !isFinite(a) || !isFinite(b) || (op === 'div' && b === 0) || !(L >= 1 && L <= 10)) return null;
    return { op, a, b, ans: calc(op, a, b), L, ok: c[2] === '1', ds: Math.max(0, Math.min(9999, +c[3] || 0)) };
  }).filter(Boolean);
}
function logRound(st, sc) {
  const p = P(), h = [Math.round(G.t0 / 1000), G.how, G.op, G.L, OPS[G.op].some(o => o === 'mul' || o === 'div') ? p.tables.slice().sort((a, b) => a - b).join(' ') : '', st, sc, Math.round((Date.now() - G.t0) / 1000), G.hist.join(';')];
  if (G.how === 'mem' && G.c) h.push(G.c);
  p.hist.push(h); if (p.hist.length > HMAX) p.hist.splice(0, p.hist.length - HMAX);
  saveHist(); return h;
}
function start(how, c) {
  const p = P(), h = HOW[how], cap = capOf(how);
  if (p.level > cap) { toast(t('capToast', { n: cap })); return; }
  if (G) clearTimers();
  p.last = how; save();
  G = { how, op: p.op, L: p.level, n: 0, total: h.game ? 0 : S.len, first: 0, wrong: 0, marks: [], missed: [], hist: [], recent: [], to: [], iv: 0, t0: Date.now(), over: false, lock: false, buf: '', pad: false, c: how === 'mem' && MEMN.indexOf(c) >= 0 ? c : 0 };
  $('#pTitle').textContent = tx('how')[how][0]; $('#pSub').textContent = tx('ops')[p.op] + ' · ' + t('lvN', { n: p.level });
  $('#play').classList.remove('wide'); $('#hud').innerHTML = ''; below.innerHTML = ''; $('#prog').innerHTML = ''; $('#prog').hidden = !!h.game; $('#tbar').hidden = true; bar(1);
  $('#bHelp').hidden = true; $('#bNext').hidden = true; $('#bSay').hidden = !voice || !!h.game; drawSnd();
  show('play');
  if (!pushed) try { history.pushState({ slymath: 1 }, ''); pushed = true; } catch (e) {}
  log('start ' + how + ' · ' + p.op + ' · L' + p.level + (p.tables.length ? ' · tables ' + p.tables.join(',') : ''));
  if (h.game) h.start(); else nextQ();
}
function goHome() { if (G) { clearTimers(); if (!G.over && G.hist.length) logRound(0, -1); G.over = true; } try { speechSynthesis.cancel(); } catch (e) {} G = null; renderHome(); show('home'); }
function leave() { if (pushed) { try { history.back(); return; } catch (e) {} } goHome(); }

/* ---------- Play: calm practice ---------- */
function drawDots() {
  let s = ''; for (let i = 0; i < G.total; i++) { const m = G.marks[i]; s += '<i class="' + (m === 2 ? 's2' : m === 1 ? 's1' : m === 0 ? 's0' : i === G.n - 1 ? 'cur' : '') + '"></i>'; }
  const e = $('#prog'); e.innerHTML = s; e.setAttribute('aria-label', t('pAria', { a: Math.min(G.n, G.total), n: G.total }));
}
function nextQ() {
  if (G.n >= G.total) { const pc = G.first / G.total, s = pc >= .9 ? 3 : pc >= .6 ? 2 : 1; return done({ stars: s, line: t('dFirst', { a: G.first, n: G.total }), sub: timeText(), lv: true }); }
  G.n++; G.q = gen(G.L); G.tries = 0; G.lock = false; G.buf = ''; G.pad = false; G.st = G.ln = G.showBuf = G.onOpt = G.onSubmit = null; G.help = ''; G.qT = Date.now();
  drawDots(); $('#bNext').hidden = true; below.innerHTML = '';
  const msg = HOW[G.how].ask(G.q) || '';
  setFb('idle', msg); $('#bHelp').hidden = !G.help;
  if (S.read) sayQ();
}
function good() {
  const q = G.q, first = G.tries === 0;
  if (first) { G.first++; noteFirst(q, true); }
  G.marks.push(first ? 2 : 1); G.lock = true; drawDots(); $('#bHelp').hidden = true;
  sfx('ok'); setFb('good', pick(tx('fbGood')) + (G.how === 'tf' && G.shown !== q.ans ? ' ' + eqText(q) : ''));
  later(nextQ, G.L <= 2 ? 1300 : 950);
}
function bad() {
  const q = G.q; G.tries++;
  if (G.tries === 1) noteFirst(q, false);
  sfx('no');
  if (G.tries >= (HOW[G.how].shots || 2)) {
    G.marks.push(0); G.lock = true; drawDots(); HOW[G.how].reveal(q);
    setFb('reveal', t('fbReveal', { s: eqText(q) })); $('#bHelp').hidden = true; $('#bNext').hidden = false; $('#bNext').focus();
  } else { setFb('retry', pick(tx('fbRetry'))); showHelp(); }
}
function askPick(q, miss, pic) {
  const target = miss ? q[miss] : q.ans, o = opts(q, target, G.L <= 2 ? 3 : 4).sort((x, y) => x - y);
  G.target = target; G.help = pic ? '' : helpFor(q, miss);
  stage.innerHTML = sumHTML(q, miss) + optsHTML(o);
  below.innerHTML = pic ? '<div class="pic">' + pic + '</div>' : '<div id="helpBox"></div>';
  G.onOpt = b => { if (+b.dataset.v === G.target) { b.classList.add('ok'); fillQM(G.target); good(); } else { b.classList.add('no'); b.disabled = true; bad(); } };
}
function revealPick() { markRight(); fillQM(G.target); }
function askType(q, miss) {
  G.target = miss ? q[miss] : q.ans; G.pad = true; G.help = helpFor(q, miss);
  stage.innerHTML = sumHTML(q, miss) + '<div id="helpBox"></div>' + padHTML(q);
  G.onSubmit = v => {
    if (v === G.target) { fillQM(G.target); good(); return; }
    const e = $('#qm'); e.className = 'qm'; void e.offsetWidth; e.className = 'qm no'; G.buf = ''; bad();
    if (!G.lock) later(() => { if (!G.lock && G.buf === '') showBuf(); }, 600);
  };
}
function revealType() { fillQM(G.target); }
function askTF(q) {
  const truth = R(0, 1) === 1, shown = truth ? q.ans : opts(q, q.ans, 2).filter(v => v !== q.ans)[0];
  G.help = helpFor(q);
  below.innerHTML = '<div id="helpBox"></div>';
  stage.innerHTML = sumHTML(q, null, shown) + '<div class="opts tf"><button type="button" class="opt yes" data-v="1">' + ICON.yes + '<span>' + esc(t('tfYes')) + '</span></button><button type="button" class="opt nay" data-v="0">' + ICON.no + '<span>' + esc(t('tfNo')) + '</span></button></div>';
  G.onOpt = b => { if ((b.dataset.v === '1') === truth) { b.classList.add('ok'); good(); } else { b.classList.add('no'); bad(); } };
}
function revealTF(q) {
  $$('.opt', stage).forEach(b => { b.disabled = true; });
  const s = $('#shown'); if (s && G.shown !== q.ans) s.outerHTML = '<span class="was">' + fmt(G.shown) + '</span><span class="fix">' + fmt(q.ans) + '</span>';
}

/* Number line. Three forms: drag the fox (small sums and tables), hop by hop on an empty line (bigger sums), count the jumps (dividing). */
function lineSVG(ln) {
  const W = ln.W, M = 36, n = Math.round((ln.max - ln.min) / ln.step), dx = (W - 2 * M) / n, y = 168, X = v => M + (v - ln.min) / ln.step * dx;
  let nl = 0, ml = 1; for (let i = 0; i <= n; i++) { const v = ln.min + i * ln.step; if (ln.lab(v)) { nl++; ml = Math.max(ml, fmt(v).length); } }
  const fs = Math.max(11, Math.min(24, (W - 2 * M) / Math.max(1, nl - 1) / (ml * .62 + .5)));
  let s = '<svg class="nl" viewBox="0 0 ' + W + ' 222" aria-hidden="true"><line class="ax" x1="' + (M - 18) + '" y1="' + y + '" x2="' + (W - M + 18) + '" y2="' + y + '"/>';
  for (let i = 0; i <= n; i++) {
    const v = ln.min + i * ln.step, x = X(v), big = ln.lab(v);
    s += '<line class="tk' + (big ? ' b' : '') + '" x1="' + x + '" y1="' + (y - (big ? 12 : 7)) + '" x2="' + x + '" y2="' + (y + (big ? 12 : 7)) + '"/>';
    if (big) s += '<text class="tl" font-size="' + fs + '" x="' + x + '" y="' + (y + 38) + '">' + fmt(v) + '</text>';
  }
  const k = Math.round(Math.abs(ln.cur - ln.start) / ln.step), dir = ln.cur >= ln.start ? 1 : -1, h = Math.max(30, Math.min(56, dx));
  for (let i = 0; i < k; i++) { const x1 = X(ln.start + dir * i * ln.step), x2 = X(ln.start + dir * (i + 1) * ln.step); s += '<path class="arc" d="M' + x1 + ' ' + (y - 16) + ' Q' + (x1 + x2) / 2 + ' ' + (y - 16 - h * 1.5) + ' ' + x2 + ' ' + (y - 16) + '"/>'; }
  s += '<circle class="sp" cx="' + X(ln.start) + '" cy="' + y + '" r="8"/>';
  if (ln.flag != null) { const x = X(ln.flag); s += '<path class="fp" d="M' + x + ' ' + (y - 14) + 'V' + (y - 100) + '"/><path class="fl" d="M' + x + ' ' + (y - 100) + 'l30 11-30 11z"/>'; }
  else { const x = X(ln.cur); s += '<text class="cv" x="' + x + '" y="26">' + fmt(ln.cur) + '</text><svg x="' + (x - 28) + '" y="34" width="56" height="56" viewBox="0 0 100 100" class="fox">' + foxInner('idle') + '</svg>'; }
  return s + '</svg>';
}
function drawLine() { const w = $('#nlw'); w.innerHTML = lineSVG(G.ln); w.setAttribute('aria-valuenow', G.ln.cur); w.setAttribute('aria-valuetext', fmt(G.ln.cur)); }
function lineOk() {
  if (G.lock || !G.ln) return;
  if (G.ln.cur === G.target) { fillQM(G.target); good(); return; }
  const w = $('#nlw'); w.classList.remove('no'); void w.offsetWidth; w.classList.add('no'); bad();
}
function bindLine() {
  const w = $('#nlw'), ln = G.ln; let down = false;
  const set = v => { v = Math.max(ln.min, Math.min(ln.max, v)); if (v !== ln.cur) { ln.cur = v; sfx('tick'); drawLine(); } };
  const at = e => { const r = w.getBoundingClientRect(), n = (ln.max - ln.min) / ln.step; set(ln.min + Math.round(((e.clientX - r.left) / r.width * ln.W - 36) / ((ln.W - 72) / n)) * ln.step); };
  w.addEventListener('pointerdown', e => { if (G.lock) return; down = true; try { w.setPointerCapture(e.pointerId); } catch (x) {} at(e); });
  w.addEventListener('pointermove', e => { if (down && !G.lock) at(e); });
  w.addEventListener('pointerup', () => { down = false; }); w.addEventListener('pointercancel', () => { down = false; });
  w.addEventListener('keydown', e => {
    if (G.lock) return;
    const d = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -1 : 0;
    if (d) { e.preventDefault(); set(ln.cur + d * ln.step); } else if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); lineOk(); }
  });
}
function drawSteps() {
  const st = G.st, w = $('#nlw'), W = (w.clientWidth || 600) < 500 ? 460 : 640, m = 56, n = st.pts.length - 1, y = 136, dx = (W - 2 * m) / Math.max(n, 1), X = i => st.sg > 0 ? m + i * dx : W - m - i * dx;
  let s = '<svg class="nl" viewBox="0 0 ' + W + ' 200" aria-hidden="true"><line class="ax" x1="16" y1="' + y + '" x2="' + (W - 16) + '" y2="' + y + '"/>';
  for (let i = 0; i < n; i++) { const x1 = X(i), x2 = X(i + 1), mx = (x1 + x2) / 2; s += '<path class="arc' + (i + 1 > st.i ? ' dim' : '') + '" d="M' + x1 + ' ' + (y - 12) + ' Q' + mx + ' ' + (y - 104) + ' ' + x2 + ' ' + (y - 12) + '"/><text class="hl" x="' + mx + '" y="' + (y - 68) + '">' + (st.sg > 0 ? '+' : '−') + fmt(st.h[i]) + '</text>'; }
  for (let i = 0; i <= n; i++) {
    const x = X(i); s += '<circle class="pt" cx="' + x + '" cy="' + y + '" r="8"/>';
    if (i < st.i) s += '<text class="pv" x="' + x + '" y="' + (y + 44) + '">' + fmt(st.pts[i]) + '</text>';
    else if (i === st.i) s += '<g class="pq"><rect x="' + (x - 44) + '" y="' + (y + 15) + '" width="88" height="40" rx="10"/><text class="pv" x="' + x + '" y="' + (y + 44) + '">' + bufText() + '</text></g>';
  }
  w.innerHTML = s + '</svg>';
}
function askSteps(q) {
  const h = hops(q), sg = q.op === 'add' ? 1 : -1, pts = [q.a]; h.forEach(p => pts.push(pts[pts.length - 1] + sg * p));
  G.st = { pts, h, sg, i: 1 }; G.pad = true; G.target = q.ans; G.showBuf = drawSteps;
  stage.innerHTML = sumHTML(q, null, null, true) + '<div class="nlw st" id="nlw"></div>' + padHTML(q);
  drawSteps();
  G.onSubmit = v => {
    const st = G.st; G.buf = '';
    if (v !== st.pts[st.i]) { drawSteps(); const w = $('#nlw'); w.classList.remove('no'); void w.offsetWidth; w.classList.add('no'); bad(); return; }
    st.i++; drawSteps();
    if (st.i >= st.pts.length) { fillQM(q.ans); good(); } else sfx('flip');
  };
  return t('stepHint');
}
function askLine(q) {
  const { a, b, op, ans } = q, W = (stage.clientWidth || 600) < 500 ? 440 : 640;
  if (op === 'div') {
    const o = opts(q, ans, G.L <= 2 ? 3 : 4).sort((x, y) => x - y); G.target = ans;
    stage.innerHTML = sumHTML(q, null, null, true) + '<div class="nlw st">' + lineSVG({ W, min: 0, step: b, max: b * Math.max(10, ans), start: 0, cur: a, lab: () => true, flag: a }) + '</div>' + optsHTML(o);
    G.onOpt = c => { if (+c.dataset.v === G.target) { c.classList.add('ok'); fillQM(G.target); good(); } else { c.classList.add('no'); c.disabled = true; bad(); } };
    return t('lnJumps');
  }
  if (op !== 'mul' && q.L >= 4) return askSteps(q);
  if (op === 'mul') G.ln = { W, min: 0, step: b, max: b * Math.max(10, a), start: 0, cur: 0, lab: () => true };
  else { const mx = Math.max(a, ans) <= 5 ? 5 : Math.max(a, ans) <= 10 ? 10 : 20; G.ln = { W, min: 0, step: 1, max: mx, start: a, cur: a, lab: v => mx <= 10 || v % 5 === 0 }; }
  G.target = ans;
  stage.innerHTML = sumHTML(q, null, null, true) + '<div class="nlw" id="nlw" tabindex="0" role="slider" aria-label="' + esc(t('lnAria')) + '" aria-valuemin="' + G.ln.min + '" aria-valuemax="' + G.ln.max + '"></div><div class="row c"><button type="button" class="btn primary big" id="bLineOk">' + esc(t('lnOk')) + '</button></div>';
  drawLine(); bindLine();
  return t('lnDrag');
}
function revealLine(q) {
  if (G.st) { G.st.i = G.st.pts.length; G.buf = ''; drawSteps(); fillQM(q.ans); }
  else if (G.ln) { G.ln.cur = G.target; drawLine(); fillQM(q.ans); }
  else revealPick();
}

/* ---------- Play: games ---------- */
function askArc(L) {
  const q = gen(L); G.q = q; G.qT = Date.now(); G.lock = false; G.target = q.ans;
  $('#gq').innerHTML = sumHTML(q) + optsHTML(opts(q, q.ans, G.L <= 2 ? 3 : 4));
}
function startSprint() {
  G.end = Date.now() + 60000; G.ok = 0;
  stage.innerHTML = '<div id="gq"></div>'; $('#tbar').hidden = false;
  const hud = () => { $('#hud').innerHTML = pill(ICON.yes, G.ok, t('hOk')) + pill(ICON.clock, Math.max(0, Math.ceil((G.end - Date.now()) / 1000)), t('hTime')); };
  const next = () => askArc(G.L);
  G.onOpt = b => {
    G.lock = true; const ok = +b.dataset.v === G.target; noteFirst(G.q, ok);
    if (ok) { G.ok++; b.classList.add('ok'); sfx('ok'); later(next, 220); } else { b.classList.add('no'); markRight(); sfx('no'); later(next, 900); }
    hud();
  };
  G.iv = setInterval(() => {
    const left = G.end - Date.now(); bar(left / 60000); hud();
    if (left <= 0) { const thr = Math.round(60 / (perQ(G.L) * .5)); done({ stars: G.ok >= thr ? 3 : G.ok >= thr / 2 ? 2 : 1, score: G.ok, line: t('dSprint', { n: G.ok }) }); }
  }, 200);
  hud(); next(); setFb('idle', t('gSprint'));
}
function startClimb() {
  G.lives = 3; G.floor = 0;
  stage.innerHTML = '<div class="tower" id="tower"></div><div id="gq"></div>'; $('#tbar').hidden = false;
  const lvOf = f => Math.min(10, Math.max(1, G.L - 2) + Math.floor(f / 4));
  const hud = () => { $('#hud').innerHTML = hearts(G.lives) + pill(ICON.up, G.floor, t('hFloor')); };
  const tower = () => {
    const f = G.floor, from = Math.max(0, f - 3); let h = '<div class="stk"><span class="foxw">' + fox(G.lives < 3 && G.lock ? 'retry' : 'idle') + '</span>';
    for (let i = f; i > from; i--) h += '<div class="blk" style="--c:var(--c-' + OP1[lvOf(i - 1) % 4] + ')">' + i + '</div>';
    $('#tower').innerHTML = h + (from > 0 ? '<div class="blk more">· · ·</div>' : '') + '<div class="blk gnd"></div></div>';
  };
  const next = () => {
    G.cl = lvOf(G.floor); G.qDur = perQ(G.cl) * 2000 * Math.max(.55, 1 - G.floor * .02);
    askArc(G.cl); G.qEnd = Date.now() + G.qDur; bar(1); tower(); hud(); setFb('idle', t('hLevel', { n: G.cl }));
  };
  const ans = (ok, b) => {
    G.lock = true; noteFirst(G.q, ok);
    if (ok) { G.floor++; if (b) b.classList.add('ok'); sfx('ok'); tower(); hud(); later(next, 380); return; }
    G.lives--; if (b) b.classList.add('no'); markRight(); sfx('no'); tower(); hud(); setFb('reveal', t('fbReveal', { s: eqText(G.q) }));
    later(G.lives > 0 ? next : () => done({ stars: G.floor >= 16 ? 3 : G.floor >= 8 ? 2 : 1, score: G.floor, line: t('dClimb', { n: G.floor }), sub: t('dClimbSub', { l: G.cl }) }), 1600);
  };
  G.onOpt = b => ans(+b.dataset.v === G.target, b);
  G.iv = setInterval(() => { if (G.lock) return; const left = G.qEnd - Date.now(); bar(left / G.qDur); if (left <= 0) ans(false, null); }, 100);
  next();
}
function startRace() {
  const p = P(); G.N = 10; G.pos = 0; G.rp = 0; G.tier = p.race; G.dur = G.N * perQ(G.L) * 1000 * (1.75 - G.tier * .1);
  stage.innerHTML = '<div class="track"><div class="lane"><span class="rn foxw" id="rFox">' + fox('idle') + '</span></div><div class="lane"><span class="rn foxw" id="rHare">' + hare() + '</span></div></div><div id="gq"></div>';
  const move = () => {
    $('#rFox').style.left = 'calc(' + Math.min(1, G.pos / G.N) + ' * (100% - 58px))'; $('#rHare').style.left = 'calc(' + Math.min(1, G.rp) + ' * (100% - 58px))';
    $('#hud').innerHTML = pill(ICON.race, G.pos + '/' + G.N, t('hOk')) + pill('', t('hHare', { n: G.tier }), '');
  };
  const end = win => {
    p.race = Math.max(1, Math.min(12, p.race + (win ? 1 : -1)));
    done({ stars: win ? 3 : G.pos >= G.N * .7 ? 2 : 1, pts: G.pos, title: t(win ? 'rWin' : 'rLose'), line: win ? t('dRaceW') : t('dRaceL', { n: G.pos, t: G.N }), sub: t(win ? 'rUp' : 'rDown', { n: p.race }) });
  };
  const next = () => askArc(G.L);
  G.onOpt = b => {
    G.lock = true; const ok = +b.dataset.v === G.target; noteFirst(G.q, ok);
    if (ok) { G.pos++; b.classList.add('ok'); sfx('ok'); move(); if (G.pos >= G.N) return end(true); later(next, 220); }
    else { b.classList.add('no'); markRight(); sfx('no'); later(next, 1200); }
  };
  G.iv = setInterval(() => { G.rp = (Date.now() - G.t0) / G.dur; move(); if (G.rp >= 1) end(false); }, 100);
  move(); next(); setFb('idle', t('gRace'));
}
function startBal() {
  G.lives = 3; G.ok = 0; stage.innerHTML = '<div id="gq"></div>';
  const hud = () => { $('#hud').innerHTML = hearts(G.lives) + pill(ICON.bal, G.ok, t('hOk')); };
  const next = () => {
    const q = gen(G.L); G.q = q; G.qT = Date.now(); G.lock = false; G.target = q.ans; G.tries = 0;
    const n = G.L <= 2 ? 4 : 5, o = opts(q, q.ans, n), base = Math.max(5, 11 - G.ok * .25) * (G.L <= 2 ? 1.35 : 1), slot = 96 / n;
    $('#gq').innerHTML = sumHTML(q, null, null, true) + '<div class="sky">' + o.map((v, i) => {
      const d = base * (.85 + Math.random() * .4);
      return '<button type="button" class="bal" data-v="' + v + '" style="left:' + (2 + i * slot + (slot - 19) / 2).toFixed(1) + '%;--t:' + d.toFixed(2) + 's;--dl:-' + (Math.random() * d * .55).toFixed(2) + 's;--c:var(--c-' + OP1[(i + G.ok) % 4] + ')"><span>' + fmt(v) + '</span></button>';
    }).join('') + '</div>';
  };
  G.onBal = b => {
    if (G.lock || b.disabled) return;
    if (+b.dataset.v === G.target) { G.lock = true; if (G.tries === 0) noteFirst(G.q, true); G.ok++; b.classList.add('pop'); sfx('pop'); hud(); later(next, 420); return; }
    b.disabled = true; b.classList.add('no'); if (G.tries++ === 0) noteFirst(G.q, false); G.lives--; sfx('no'); hud();
    if (G.lives <= 0) {
      G.lock = true; $$('.bal', stage).forEach(x => { if (+x.dataset.v !== G.target) { x.disabled = true; x.classList.add('no'); } });
      setFb('reveal', t('fbReveal', { s: eqText(G.q) })); const m = G.L <= 2 ? .6 : 1;
      later(() => done({ stars: G.ok >= 20 * m ? 3 : G.ok >= 10 * m ? 2 : 1, score: G.ok, line: t('dBal', { n: G.ok }) }), 1600);
    }
  };
  hud(); next(); setFb('idle', t('gBal'));
}
/* Memory first asks how many cards. The level sets the sums; the number of cards sets how much there is to remember. */
function memCols(c) { const k = c <= 16 ? 4 : c <= 20 ? 5 : c <= 36 ? 6 : 8; return innerWidth < 560 ? 4 : innerWidth < 720 ? Math.min(k, 6) : k; }
function pickMem() {
  const p = P(), top = stage.getBoundingClientRect().top + window.scrollY, gap = innerWidth < 560 ? 6 : 8; let any = false;
  const fits = c => { const k = memCols(c), w = Math.min(k * 140, innerWidth - 32, k === 8 ? 856 : 680), rows = Math.ceil(c / k); return top + 8 + rows * ((w - (k - 1) * gap) / k * .8 + gap) - gap <= innerHeight; };      // does the whole board fit on this screen?
  const h = MEMN.map(c => {
    const key = recKey('mem', G.op, G.L, c), st = p.best[key] | 0, hi = p.hi[key], ok = fits(c); if (!ok) any = true;
    return '<button type="button" class="mp' + (c === p.mem ? ' last' : '') + '" data-mem="' + c + '" aria-label="' + esc(t('nCards', { n: c }) + (ok ? '' : ', ' + t('mScroll'))) + '"><b>' + c + '</b><span class="mg" style="--c:' + memCols(c) + '">' + rep(c, '<i></i>').join('') + '</span>' +
      (st ? starRow(st) : '') + (hi > 0 ? '<small>' + esc(t('mRec', { n: hi })) + '</small>' : '') + (ok ? '' : '<small class="w">' + esc(t('mScroll')) + '</small>') + '</button>';
  }).join('');
  stage.innerHTML = '<h2 class="mq">' + esc(t('mPick')) + '</h2><div class="mpick">' + h + '</div>' + (any ? '<p class="hint mnote">' + esc(t('mScrollNote')) + '</p>' : '');
  setFb('idle', t('mPickFb'));
}
function startMem() {
  if (!G.c) { pickMem(); return; }
  const np = G.c / 2, qs = [], seen = dict();
  /* First different sums with different answers. When the level has too few of those, an answer and then a sum may come twice: a sum matches every card that shows its answer. */
  for (let pass = 0; pass < 3 && qs.length < np; pass++) { let guard = 0; while (qs.length < np && guard++ < 500) { const q = gen(G.L), a = 'a' + fmt(q.ans), s = 'q' + qKey(q); if ((pass < 2 && seen[s]) || (!pass && seen[a])) continue; seen[a] = seen[s] = 1; qs.push(q); } }
  const two = q => qText(q).length > 8 ? fmt(q.a) + ' ' + sym(q.op) + '\n' + fmt(q.b) : qText(q);      // a long sum goes on two lines, split after its sign
  G.cards = shuffle(qs.reduce((a, q) => a.concat([{ k: 0, v: fmt(q.ans), t: qText(q), d: two(q), q }, { k: 1, v: fmt(q.ans), t: fmt(q.ans), d: fmt(q.ans), q }]), []));
  G.open = []; G.found = 0; G.turns = 0; G.np = qs.length; G.t0 = Date.now();
  $('#pSub').textContent = tx('ops')[G.op] + ' · ' + t('lvN', { n: G.L }) + ' · ' + t('nCards', { n: G.c });
  const back = '<span class="bk">' + fox('idle') + '</span>';
  /* Columns follow the number of cards; one letter size for all cards, set by the longest line, so every card fits its text. */
  const nc = G.cards.length, len = Math.max.apply(null, G.cards.map(c => Math.max.apply(null, c.d.split('\n').map(x => x.length))).concat(5)), cols = nc <= 16 ? 4 : nc <= 20 ? 5 : nc <= 36 ? 6 : 8;
  $('#play').classList.toggle('wide', cols === 8);      // the largest board may use a wider page
  stage.innerHTML = '<div class="mem" style="--cols:' + cols + ';--colm:' + Math.min(cols, 6) + ';--cap:' + (cols === 8 ? 856 : 680) + 'px;--n:' + len + '">' + G.cards.map((c, i) => '<button type="button" class="mc" data-i="' + i + '" aria-label="' + esc(t('mCard', { n: i + 1 })) + '">' + back + '</button>').join('') + '</div>';
  const hud = () => { $('#hud').innerHTML = pill(ICON.yes, G.found + '/' + G.np, t('hOk')) + pill(ICON.cards, G.turns, t('hTurns')); };
  G.onCard = b => {
    const i = +b.dataset.i, c = G.cards[i]; if (G.lock || c.up || c.done) return;
    c.up = true; b.classList.add('up'); b.textContent = c.d; b.setAttribute('aria-label', c.t); sfx('flip'); G.open.push(i);
    if (G.open.length < 2) return;
    G.turns++; const pair = G.open.map(k => [G.cards[k], $('.mc[data-i="' + k + '"]', stage), k]), A = pair[0][0], B = pair[1][0]; G.open = [];
    if (A.k !== B.k && A.v === B.v) {
      pair.forEach(x => { x[0].done = true; x[1].classList.add('done'); x[1].disabled = true; }); G.found++; sfx('ok'); setFb('good', eqText((A.k ? B : A).q)); hud();
      if (G.found >= G.np) later(() => { const r = G.turns / G.np, lim = G.np <= 6 ? [1.7, 2.5] : G.np <= 12 ? [1.9, 2.8] : [2.1, 3.1]; done({ stars: r <= lim[0] ? 3 : r <= lim[1] ? 2 : 1, score: G.turns, line: t('dMem', { n: G.turns }), sub: timeText() }); }, 900);
    } else {
      G.lock = true; hud();
      later(() => { pair.forEach(x => { x[0].up = false; x[1].classList.remove('up'); x[1].innerHTML = back; x[1].setAttribute('aria-label', t('mCard', { n: x[2] + 1 })); }); G.lock = false; setFb('idle', t('gMem')); }, 1200);
    }
  };
  hud(); setFb('idle', t('gMem'));
}
const HOW = {
  pick: { ask(q) { askPick(q); }, reveal: revealPick },
  type: { ask(q) { askType(q); }, reveal: revealType },
  pics: { cap: { add: 4, sub: 4, mul: 5, div: 5 }, ask(q) { askPick(q, null, picHTML(q)); }, reveal: revealPick },
  line: { cap: { add: 5, sub: 5, mul: 5, div: 5 }, ask: askLine, reveal: revealLine },
  fill: { ask(q) { const m = R(0, 1) ? 'a' : 'b'; if (G.L <= 2) askPick(q, m); else askType(q, m); }, reveal() { if (G.pad) revealType(); else revealPick(); } },
  tf: { shots: 1, ask: askTF, reveal: revealTF },
  sprint: { game: 1, start: startSprint }, climb: { game: 1, start: startClimb }, race: { game: 1, start: startRace }, bal: { game: 1, start: startBal }, mem: { game: 1, start: startMem }
};

/* ---------- Result ---------- */
function timeText() { const s = Math.round((Date.now() - G.t0) / 1000); return t('dTime', { s: Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2) }); }
function done(o) {
  clearTimers(); G.over = true;
  const p = P(), key = recKey(G.how, G.op, G.L, G.c), rec = $('#dRec');
  p.stars += o.stars; p.rounds++; if (!(p.best[key] >= o.stars)) p.best[key] = o.stars;
  rec.hidden = true;
  if (o.score != null) { const old = p.hi[key]; if (beats(key, o.score, old)) { p.hi[key] = o.score; if (old > 0) { rec.hidden = false; rec.textContent = t('dRec'); } } }
  save();
  G.link = roundLink(p, logRound(o.stars, o.score != null ? o.score : o.pts != null ? o.pts : -1));
  $('#dFox').innerHTML = fox(o.stars === 3 ? 'party' : o.stars === 2 ? 'good' : 'idle');
  $('#dStars').innerHTML = [1, 2, 3].map(i => starSVG(i <= o.stars)).join(''); $('#dStars').setAttribute('aria-label', t('dStars', { n: o.stars }));
  $('#dTitle').textContent = o.title || pick(tx('dT' + o.stars)); $('#dLine').textContent = o.line;
  $('#dSub').textContent = (o.sub || '') + (o.score != null && p.hi[key] > 0 ? (o.sub ? ' ' : '') + (G.how === 'mem' ? t('dBestMem', { c: G.c, n: p.hi[key] }) : t('dBest', { n: p.hi[key] })) : '');
  const bl = $('#bLv'); let to = 0;
  if (o.lv && o.stars === 3 && G.L < 10 && capOf(G.how) > G.L) to = G.L + 1; else if (o.lv && G.first / G.total < .4 && G.L > 1) to = G.L - 1;
  bl.hidden = !to; if (to) { bl.textContent = t('lvTry', { n: to }); bl.dataset.l = to; }
  const m = G.missed.filter((q, i, a) => a.findIndex(x => qKey(x) === qKey(q)) === i).slice(0, 8);
  $('#dMissed').innerHTML = m.length ? '<p class="eyebrow">' + esc(t('dMissed')) + '</p><div class="chips c">' + m.map(q => '<span class="eq">' + eqText(q) + '</span>').join('') + '</div>' : '';
  log('done ' + G.how + ' · ' + o.stars + ' stars · ' + o.line);
  show('done'); sfx(o.stars >= 2 ? 'win' : 'ok'); $('#bAgain').focus();
}

/* ---------- Keep and share: links and CSV ---------- */
/* Everything here is made on the device. A link carries its data after the #, and a browser never sends that part to a server. */
const mask = a => a.reduce((m, x) => m | (1 << (x - 1)), 0);
const unmask = m => { const a = []; for (let i = 1; i <= 12; i++) if (m & (1 << (i - 1))) a.push(i); return a; };
const base = () => location.href.split('#')[0];
const dateText = (sec, time) => { try { return new Date(sec * 1000).toLocaleString(S.lang === 'nl' ? 'nl-NL' : 'en-GB', time ? { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' } : { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return ''; } };
const starRow = n => '<span class="s3" role="img" aria-label="' + esc(t('dStars', { n })) + '">' + [1, 2, 3].map(i => starSVG(i <= n)).join('') + '</span>';
function resLine(how, st, sc, ok, n, own) {
  return how === 'sprint' ? t('dSprint', { n: sc }) : how === 'bal' ? t('dBal', { n: sc }) : how === 'mem' ? t('dMem', { n: sc }) : how === 'climb' ? t(own ? 'dClimb' : 'shClimb', { n: sc }) :
    how === 'race' ? (st === 3 ? t(own ? 'dRaceW' : 'shRaceW') : t(own ? 'dRaceL' : 'shRaceL', { n: Math.max(0, sc), t: 10 })) : t('dFirst', { a: ok, n });
}
function copy(text, msg) {
  const ok = () => toast(msg);
  const fb = () => { const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); ok(); } catch (e) {} ta.remove(); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fb); else fb();
}
function download(name, text, type) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
function clearHash() { try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {} }

/* Link with one result: the round, the score and, up to 60 sums, the sums themselves. A capital letter marks a sum that was not right first time. */
function roundLink(p, h) {
  const qs = sumsOf(h);
  return base() + '#r=' + [1, ALLHOW.indexOf(h[1]), OPK.indexOf(h[2]), h[3], mask(h[4] ? h[4].split(' ').map(Number) : []), h[5], h[6], qs.filter(q => q.ok).length, qs.length, h[7], h[0]].concat(h[9] ? [h[9]] : []).join('.') +
    (p.name ? '&n=' + encodeURIComponent(p.name) : '') +
    (qs.length && qs.length <= 60 ? '&q=' + qs.map(q => (q.ok ? OPC[q.op] : OPC[q.op].toUpperCase()) + r2(q.a) + 'x' + r2(q.b)).join('_') : '');
}
/* Link with a player: level, stars, totals, the times table map and every record. The whole link stays under 2000 characters. */
function saveLink(p) {
  const ks = dict(); ['best', 'hi'].forEach(k => { for (const x in p[k]) ks[x] = 1; });
  const ent = Object.keys(ks).map(k => {
    const a = k.split('|'), h = ALLHOW.indexOf(a[0]), o = OPK.indexOf(a[1]), L = +a[2], hi = p.hi[k] > 0 ? Math.min(p.hi[k] | 0, 46655) : 0, m = a[0] === 'mem' && MEMN.indexOf(+a[3]) >= 0;      // Memory: m and half the number of cards in place of the form
    return h < 0 || o < 0 || !(L >= 1 && L <= 10) || (a[0] === 'mem' && !m) ? null : { s: (m ? 'm' + (a[3] / 2).toString(36) : h.toString(36)) + o + (L - 1) + Math.max(0, Math.min(3, p.best[k] | 0)) + (hi ? hi.toString(36) : ''), w: (hi ? 100 : 0) + L };
  }).filter(Boolean).sort((a, b) => b.w - a.w).map(e => e.s);
  let f = '';
  for (let a = 1; a <= 10; a++) for (let b = a; b <= 10; b++) { const e = p.facts[a + 'x' + b], on = Array.isArray(e), m = on ? Math.max(e[0], e[1], 35) / 35 : 1; f += on ? Math.round(e[0] / m).toString(36) + Math.round(e[1] / m).toString(36) : '00'; }
  f = f.replace(/(00)+$/, '');
  const head = base() + '#s=' + [1, p.level, OPK.indexOf(p.op), mask(p.tables), p.stars, p.rounds, p.race, p.col].join('.') + '&t=' + OP1.map(o => p.tot[o][0].toString(36) + '-' + p.tot[o][1].toString(36)).join('.') +
    (p.name ? '&n=' + encodeURIComponent(p.name) : '') + (f ? '&f=' + f : '') + '&b=';
  while (ent.length && head.length + ent.join('_').length > 1900) ent.pop();
  return head + ent.join('_');
}
/* Read a link. Every value is checked, and anything odd makes the whole link count as no link. */
function readLink(hash) {
  if (!hash || hash.length < 5 || hash.length > 8000) return null;
  let q; try { q = new URLSearchParams(hash.replace(/^#/, '')); } catch (e) { return null; }
  const name = (q.get('n') || '').replace(/[\u0000-\u001f]/g, '').trim().slice(0, 14), int = (v, a, b) => v === Math.floor(v) && v >= a && v <= b;
  const r = (q.get('r') || '').split('.').map(Number), v = (q.get('s') || '').split('.').map(Number);
  if ((r.length === 11 || r.length === 12) && r[0] === 1 && r.every(isFinite)) {
    if (!int(r[1], 0, ALLHOW.length - 1) || !int(r[2], 0, OPK.length - 1) || !int(r[3], 1, 10) || !int(r[4], 0, 4095) || !int(r[5], 1, 3) || !int(r[6], -1, 99999) || !int(r[7], 0, 999) || !int(r[8], 0, 999) || !int(r[9], 0, 86400) || !int(r[10], 0, 4.2e9) || (r.length === 12 && (ALLHOW[r[1]] !== 'mem' || MEMN.indexOf(r[11]) < 0))) return null;
    let qs = (q.get('q') || '').split('_').slice(0, 60).map(x => {
      const m = /^([asmd])(-?\d{1,8}(?:\.\d{1,2})?)x(-?\d{1,8}(?:\.\d{1,2})?)$/i.exec(x); if (!m) return null;
      const op = OPD[m[1].toLowerCase()], a = +m[2], b = +m[3];
      return op === 'div' && b === 0 ? null : { op, a, b, ans: calc(op, a, b), L: r[3], ok: m[1] === m[1].toLowerCase() };
    });
    if (qs.some(x => !x)) qs = [];
    return { kind: 'r', name, how: ALLHOW[r[1]], op: OPK[r[2]], L: r[3], tb: unmask(r[4]), st: r[5], sc: r[6], ok: r[7], n: r[8], s: r[9], t: r[10], c: r[11] || 0, qs };
  }
  if (v.length === 8 && v[0] === 1 && v.every(isFinite)) {
    if (!int(v[1], 1, 10) || !int(v[2], 0, OPK.length - 1) || !int(v[3], 0, 4095) || !int(v[4], 0, 9999999) || !int(v[5], 0, 9999999) || !int(v[6], 1, 12) || !int(v[7], 0, COLS.length - 1)) return null;
    const n = newPlayer(0); n.name = name; n.level = v[1]; n.op = OPK[v[2]]; n.tables = unmask(v[3]); n.stars = v[4]; n.rounds = v[5]; n.race = v[6]; n.col = v[7];
    const tt = (q.get('t') || '').split('.');
    if (tt.length === 4) OP1.forEach((o, i) => { const c = tt[i].split('-').map(x => parseInt(x, 36)); if (c.length === 2 && c[0] >= 0 && c[1] >= 0) n.tot[o] = [Math.min(c[0], 9999999), Math.min(c[1], 9999999)]; });
    (q.get('b') || '').split('_').slice(0, 800).forEach(x => {
      let c = 0; if (x[0] === 'm') { c = parseInt(x[1], 36) * 2; if (MEMN.indexOf(c) < 0) return; x = ALLHOW.indexOf('mem').toString(36) + x.slice(2); }
      if (!/^[0-9a][0-6][0-9][0-3][0-9a-z]{0,3}$/.test(x)) return;
      const how = ALLHOW[parseInt(x[0], 36)], k = recKey(how, OPK[+x[1]], +x[2] + 1, c), st = +x[3], hi = x.length > 4 ? parseInt(x.slice(4), 36) : 0;
      if (st && !(n.best[k] >= st)) n.best[k] = st; if (SCORED[how] && beats(k, hi, n.hi[k])) n.hi[k] = hi;
    });
    const f = q.get('f') || '';
    if (/^[0-9a-z]{0,110}$/.test(f)) { let i = 0; for (let a = 1; a <= 10; a++) for (let b = a; b <= 10; b++, i += 2) { const o = parseInt(f[i] || '0', 36), w = parseInt(f[i + 1] || '0', 36); if (o || w) n.facts[a + 'x' + b] = [o, w]; } }
    return { kind: 's', pl: n };
  }
  return null;
}
/* Work out stars, records, totals, the table map and the hard sums again from a list of rounds. */
function rebuild(hist) {
  const n = newPlayer(0);
  hist.forEach(h => {
    const k = recKey(h[1], h[2], h[3], h[9]);
    if (h[5] > 0) {
      n.stars += h[5]; n.rounds++; if (!(n.best[k] >= h[5])) n.best[k] = h[5];
      if (SCORED[h[1]] && beats(k, h[6], n.hi[k])) n.hi[k] = h[6];
      if (h[1] === 'race') n.race = Math.max(1, Math.min(12, n.race + (h[5] === 3 ? 1 : -1)));
    }
    sumsOf(h).forEach(q => tally(n, q, q.ok));
  });
  return n;
}
/* Put numbers from a link or a file into a player. The best of each number stays, so nothing ever gets worse. */
function mergeMax(p, n) {
  p.stars = Math.max(p.stars, n.stars); p.rounds = Math.max(p.rounds, n.rounds);
  for (const x in n.best) if (!(p.best[x] >= n.best[x])) p.best[x] = n.best[x];
  for (const x in n.hi) if (beats(x, n.hi[x], p.hi[x])) p.hi[x] = n.hi[x];
  OP1.forEach(o => { p.tot[o] = [Math.max(p.tot[o][0], n.tot[o][0]), Math.max(p.tot[o][1], n.tot[o][1])]; });
  for (const x in n.facts) { const a = p.facts[x], b = n.facts[x]; p.facts[x] = Array.isArray(a) ? [Math.max(a[0] | 0, b[0]), Math.max(a[1] | 0, b[1])] : b; }
}
function findPl(name) {
  const l = name.toLowerCase(), m = /^(?:speler|player) (\d)$/.exec(l);
  let i = l ? S.players.findIndex(p => p.name && p.name.toLowerCase() === l) : -1;
  if (i < 0 && m && S.players[m[1] - 1] && !S.players[m[1] - 1].name) i = m[1] - 1;
  return i;
}

/* The box at the top of the start page that shows what an opened link holds. Nothing changes until a button is pressed. */
let LINK = null;
function renderShare() {
  const box = $('#shareBox'), d = LINK; box.hidden = !d; if (!d) return;
  const head = (mood, eyebrow, title, line) => '<div class="shead"><span class="foxw">' + fox(mood) + '</span><div><p class="eyebrow">' + esc(eyebrow) + '</p><h2>' + esc(title) + '</h2><p class="big">' + esc(line) + '</p></div></div>';
  let h;
  if (d.kind === 'r') {
    const s = d.s, more = [d.t > 1.5e9 ? dateText(d.t) : '', d.tb.length ? t('shTables', { s: d.tb.join(', ') }) : '', s ? t('dTime', { s: Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2) }) : ''].filter(Boolean).join(' · ');
    h = head(d.st === 3 ? 'party' : 'good', tx('how')[d.how][0] + ' · ' + tx('ops')[d.op] + ' · ' + t('lvN', { n: d.L }) + (d.c ? ' · ' + t('nCards', { n: d.c }) : ''), d.name ? t('shTitleN', { n: d.name }) : t('shTitle'), resLine(d.how, d.st, d.sc, d.ok, d.n, false)) +
      '<div class="srow">' + starRow(d.st) + '<span class="hint">' + esc(more) + '</span></div>' +
      (d.qs.length ? '<div class="chips">' + d.qs.map(q => '<span class="eq' + (q.ok ? '' : ' miss') + '">' + eqText(q) + '</span>').join('') + '</div><div class="legend"><span><i class="n"></i>' + esc(t('lgOk')) + '</span><span><i class="r"></i>' + esc(t('lgMiss')) + '</span></div>' : '') +
      '<div class="row"><button type="button" class="btn primary" data-sh="play">' + esc(t('shPlay')) + '</button><button type="button" class="btn" data-sh="close">' + esc(t('shClose')) + '</button></div>';
  } else {
    const n = d.pl, i = findPl(n.name), to = i >= 0 ? i : S.cur;
    h = head('idle', t('keepTitle'), n.name ? t('svTitleN', { n: n.name }) : t('svTitle'), t('svLine', { l: n.level, s: n.stars, r: n.rounds, h: Object.keys(n.hi).length })) +
      '<p class="hint">' + esc(t('svAsk')) + '</p>' +
      '<div class="row"><button type="button" class="btn primary" data-sh="merge" data-i="' + to + '">' + esc(t('svMerge', { n: plName(S.players[to], to) })) + '</button><button type="button" class="btn" data-sh="new"' + (S.players.length >= 6 ? ' disabled' : '') + '>' + esc(t('svNew')) + '</button><button type="button" class="btn" data-sh="close">' + esc(t('svNo')) + '</button></div>';
  }
  box.innerHTML = h;
}
function shareAct(act, b) {
  const d = LINK; if (!d) return; LINK = null;
  if (act === 'play' && d.kind === 'r') { const p = P(); p.op = d.op; p.tables = OPS[d.op].some(o => o === 'mul' || o === 'div') ? d.tb.slice() : []; p.level = Math.min(d.L, capOf(d.how)); save(); start(d.how, d.how === 'mem' ? d.c || memOld(d.L) : 0); return; }
  if (act === 'merge' && d.kind === 's') {
    const i = +b.dataset.i, p = S.players[i], n = d.pl; if (!p) return;
    if (!p.rounds && !p.stars) { p.level = n.level; p.op = n.op; p.tables = n.tables; p.race = n.race; if (!p.name) p.col = n.col; }
    if (!p.name) p.name = n.name;
    mergeMax(p, n); S.cur = i; save(); renderHome(); toast(t('svDone', { n: plName(p, i) })); return;
  }
  if (act === 'new' && d.kind === 's' && S.players.length < 6) { S.players.push(d.pl); S.cur = S.players.length - 1; save(); saveHist(); renderHome(); toast(t('svDone', { n: plName(P(), S.cur) })); return; }
  renderShare();
}

/* CSV: one line per sum, with the round it belongs to in front. Dutch files use ; and a decimal comma, English files use , and a point. */
function csvText() {
  const nl = S.lang === 'nl', sep = nl ? ';' : ',', num = x => String(r2(x)).replace('.', nl ? ',' : '.'), okw = tx('csvOk'), pad = x => ('0' + x).slice(-2);
  const cell = x => { x = String(x); return x.indexOf(sep) >= 0 || /["\n\r\t]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; };
  const safe = x => /^[=+\-@\t]/.test(x) ? "'" + x : x;                              // a name must never be read as a formula by a spreadsheet
  const rows = [tx('csvHead')];
  S.players.forEach((p, i) => p.hist.forEach((h, r) => {
    const d = new Date(h[0] * 1000), qs = sumsOf(h);
    const hd = [d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()), pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()), safe(plName(p, i)), r + 1, tx('how')[h[1]][0], tx('ops')[h[2]], h[3], h[4], h[5], h[6] < 0 ? '' : h[6], h[7]];
    const cd = h[9] || '';
    if (!qs.length) rows.push(hd.concat(['', '', '', '', '', '', '', '', cd]));
    qs.forEach((q, j) => rows.push(hd.concat([j + 1, num(q.a), tx('ops')[q.op], num(q.b), num(q.ans), okw[q.ok ? 0 : 1], num(q.ds / 10), q.L, cd])));
  }));
  return '﻿' + rows.map(r => r.map(cell).join(sep)).join('\r\n') + '\r\n';
}
function parseCSV(text) {
  text = text.replace(/^﻿/, '').replace(/^sep=.\r?\n/i, '');
  const first = text.split(/\r?\n/, 1)[0], cnt = c => first.split(c).length, sep = [';', ',', '\t'].sort((a, b) => cnt(b) - cnt(a))[0];
  const rows = []; let row = [], cur = '', inq = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inq) { if (c !== '"') cur += c; else if (text[i + 1] === '"') { cur += '"'; i++; } else inq = false; }
    else if (c === '"' && cur === '') inq = true;
    else if (c === sep) { row.push(cur); cur = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cur); cur = ''; if (row.length > 1 || row[0] !== '') rows.push(row); row = []; }
    else cur += c;
  }
  if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
  return rows;
}
function stamp(d, tm) {
  let m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(d.trim()), y, mo, da;
  if (m) { y = +m[1]; mo = +m[2]; da = +m[3]; } else { m = /^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})$/.exec(d.trim()); if (!m) return 0; y = +m[3]; mo = +m[2]; da = +m[1]; }
  const x = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(tm.trim()); if (!x) return 0;
  const v = new Date(y, mo - 1, da, +x[1], +x[2], +(x[3] || 0)).getTime() / 1000;
  return v > 1.5e9 && v < 4.2e9 ? Math.round(v) : 0;
}
/* Read a CSV file back into rounds per player. Names of forms and sums are known in both languages. Lines that do not fit are skipped and counted. */
function readCSV(text) {
  const rows = parseCSV(text), low = x => String(x).trim().toLowerCase();
  if (rows.length < 2 || rows[0].length < 18 || ['datum', 'date'].indexOf(low(rows[0][0])) < 0) return null;
  const RH = dict(), RO = dict(), R1 = dict(); [['+', 'add'], ['-', 'sub'], ['−', 'sub'], ['×', 'mul'], ['x', 'mul'], ['*', 'mul'], [':', 'div'], ['÷', 'div'], ['/', 'div']].forEach(x => { R1[x[0]] = x[1]; });
  ['nl', 'en'].forEach(l => { ALLHOW.forEach(k => { RH[low(T[l].how[k][0])] = k; RH[k] = k; }); OPK.forEach(k => { RO[low(T[l].ops[k])] = k; RO[k] = k; }); });
  const num = x => { x = String(x).replace(/\s/g, '').replace('−', '-').replace(',', '.'); return /^-?\d+(\.\d+)?$/.test(x) ? +x : NaN; };
  const out = { pl: dict(), rounds: 0, sums: 0, skip: 0 }, seen = dict();
  for (let i = 1; i < rows.length; i++) {
    const c = rows[i]; if (c.length < 18) { out.skip++; continue; }
    const tm = stamp(c[0], c[1]), how = RH[low(c[4])], op = RO[low(c[5])], L = num(c[6]), st = num(c[8]), sc = c[9].trim() === '' ? -1 : num(c[9]), secs = num(c[10]);
    const name = c[2].trim().replace(/^'(?=[=+\-@])/, '').slice(0, 14), nk = name.toLowerCase();
    if (!tm || !how || !op || !(L >= 1 && L <= 10 && L === Math.floor(L)) || !(st >= 0 && st <= 3) || !(sc >= -1 && sc <= 99999) || !(secs >= 0) || !name) { out.skip++; continue; }
    const key = nk + '|' + tm + '|' + how; let h = seen[key];
    if (!h) {
      h = seen[key] = [tm, how, op, L, c[7].split(/[^0-9]+/).filter(Boolean).map(Number).filter(x => x >= 1 && x <= 12).join(' '), Math.floor(st), Math.floor(sc), Math.min(86400, Math.floor(secs)), []];
      if (how === 'mem' && c.length > 19 && MEMN.indexOf(num(c[19])) >= 0) h.push(num(c[19]));
      if (!out.pl[nk]) out.pl[nk] = { name, hist: [] };
      out.pl[nk].hist.push(h); out.rounds++;
    }
    if (c[12].trim() === '') continue;
    const a = num(c[12]), b = num(c[14]), o = R1[c[13].trim()] || RO[low(c[13])], ds = num(c[17]), sl = c.length > 18 && num(c[18]) >= 1 && num(c[18]) <= 10 ? Math.floor(num(c[18])) : L;
    if (OP1.indexOf(o) < 0 || !isFinite(a) || !isFinite(b) || Math.abs(a) > 1e8 || Math.abs(b) > 1e8 || (o === 'div' && b === 0)) { out.skip++; continue; }
    h[8].push(OPC[o] + r2(a) + ',' + r2(b) + ',' + (/^(goed|right|1|ja|yes|true|ok)$/.test(low(c[16])) ? 1 : 0) + ',' + Math.max(0, Math.min(9999, Math.round((isFinite(ds) ? ds : 0) * 10))) + (sl !== L ? ',' + sl : '')); out.sums++;
  }
  Object.keys(out.pl).forEach(k => { const p = out.pl[k]; p.hist.forEach(h => { h[8] = h[8].join(';'); }); p.hist.sort((a, b) => a[0] - b[0]); if (p.hist.length > HMAX) p.hist = p.hist.slice(-HMAX); });
  return out.rounds ? out : null;
}
/* Put the rounds of a file back. A round that is already here is not added twice. A player with the same name gets the rounds, an unknown name becomes a new player. */
let IMP = null;
function importPlan(data, go) {
  const idle = p => !p.name && !p.rounds && !p.stars && !p.hist.length;
  let neu = 0, full = 0, room = 6 - S.players.filter(p => !idle(p)).length;
  Object.keys(data.pl).forEach(k => {
    const d = data.pl[k], i = findPl(d.name);
    if (i >= 0) {
      const p = S.players[i], have = dict(); p.hist.forEach(h => { have[h[0] + h[1]] = 1; });
      const add = d.hist.filter(h => !have[h[0] + h[1]]); neu += add.length; if (!go || !add.length) return;
      p.hist = p.hist.concat(add).sort((a, b) => a[0] - b[0]).slice(-HMAX);
      const n = rebuild(p.hist); mergeMax(p, n); p.hard = n.hard;
    } else if (room > 0) {
      room--; neu += d.hist.length; if (!go) return;
      const p = newPlayer(S.players.length), n = rebuild(d.hist), l = d.hist[d.hist.length - 1];
      p.name = d.name; p.hist = d.hist; ['stars', 'rounds', 'best', 'hi', 'hard', 'facts', 'tot', 'race'].forEach(x => { p[x] = n[x]; });
      p.level = l[3]; p.op = l[2]; p.tables = l[4] ? l[4].split(' ').map(Number) : []; p.last = l[1];
      const j = S.players.findIndex(idle); if (j >= 0) { p.col = S.players[j].col; S.players[j] = p; } else S.players.push(p);
    } else full++;
  });
  return { neu, full };
}
function renderImp(jump) {
  const b = $('#impBox'); b.hidden = !IMP; if (!IMP) { b.innerHTML = ''; return; }
  const pl = importPlan(IMP, false);
  b.innerHTML = '<p>' + esc(t('impFound', { p: Object.keys(IMP.pl).length, r: IMP.rounds, s: IMP.sums, n: pl.neu }) + (IMP.skip ? ' ' + t('impSkip', { n: IMP.skip }) : '') + (pl.full ? ' ' + t('impFull', { n: pl.full }) : '')) + '</p>' +
    '<div class="row"><button type="button" class="btn primary" id="impDo"' + (pl.neu ? '' : ' disabled') + '>' + esc(t('impDo')) + '</button><button type="button" class="btn" id="impNo">' + esc(t('impNo')) + '</button></div>';
  if (jump) { $('#cardProg').open = true; b.scrollIntoView({ block: 'center' }); const f = $('#impDo'); (f.disabled ? $('#impNo') : f).focus(); }
}
function takeFile(f) {
  if (!f) return;
  if (f.size > 3e7) { toast(t('impBad')); return; }
  const rd = new FileReader();
  rd.onload = () => { let d = null; try { d = readCSV(String(rd.result)); } catch (e) {} if (!d) { toast(t('impBad')); return; } IMP = d; renderImp(true); };
  rd.onerror = () => toast(t('impBad'));
  rd.readAsText(f);
}

/* ---------- Events ---------- */
stage.addEventListener('click', e => {
  if (!G || G.over) return;
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  if (b.classList.contains('opt')) { if (!G.lock && G.onOpt) G.onOpt(b); }
  else if (b.classList.contains('key')) padKey(b.dataset.k);
  else if (b.classList.contains('mc')) { if (G.onCard) G.onCard(b); }
  else if (b.classList.contains('bal')) { if (e.detail === 0 && G.onBal) G.onBal(b); }       // keyboard only: touch and mouse pop on pointerdown
  else if (b.dataset.mem) { const c = +b.dataset.mem; if (G.how === 'mem' && !G.c && MEMN.indexOf(c) >= 0) { P().mem = c; save(); G.c = c; startMem(); } }
  else if (b.id === 'bLineOk') lineOk();
});
stage.addEventListener('pointerdown', e => { const b = e.target.closest('.bal'); if (b && G && !G.over && G.onBal) G.onBal(b); });
$('#bBack').onclick = leave;
$('#bHelp').onclick = showHelp;
$('#bNext').onclick = () => { if (G && !G.over) nextQ(); };
$('#bSay').onclick = sayQ;
$('#bSnd').onclick = () => { S.sound = !S.sound; save(); drawSnd(); if (S.sound) sfx('ok'); };
$('#bAgain').onclick = () => { if (G) start(G.how, G.c); };
$('#bOther').onclick = leave;
$('#bShare').onclick = () => { if (G && G.link) copy(G.link, t('copied')); };
$('#bLv').onclick = e => { if (!G) return; P().level = +e.currentTarget.dataset.l; save(); start(G.how, G.c); };
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
  if (!G || $('#play').hidden) return;
  if (e.key === 'Escape') { e.preventDefault(); leave(); return; }
  if (!$('#bNext').hidden) { if (e.key === 'Enter') { e.preventDefault(); $('#bNext').click(); } return; }
  if (!G.pad || G.lock) return;
  if (/^[0-9]$/.test(e.key)) { e.preventDefault(); padKey(e.key); }
  else if (e.key === 'Backspace') { e.preventDefault(); padKey('del'); }
  else if (e.key === 'Enter') { e.preventDefault(); padKey('ok'); }
  else if ((e.key === ',' || e.key === '.') && Math.max(G.q.L, G.L) >= 7) padKey('dec');
  else if (e.key === '-' && Math.max(G.q.L, G.L) >= 9) padKey('neg');
});
window.addEventListener('popstate', () => { pushed = false; if ($('#home').hidden) goHome(); });

$('#home').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const p = P(), d = b.dataset;
  if (d.op) { p.op = d.op; save(); renderHome(); }
  else if (d.tab != null) { const n = +d.tab, i = p.tables.indexOf(n); if (!n) p.tables = []; else if (i >= 0) p.tables.splice(i, 1); else p.tables.push(n); save(); renderHome(); }
  else if (d.how) start(d.how);
  else if (d.pl != null) { S.cur = +d.pl; save(); renderHome(); }
  else if (d.plc != null) { const q = S.players[+d.plc]; q.col = (q.col + 1) % COLS.length; save(); renderChips(); renderPlEdit(); }
  else if (d.pld != null) sure(b, () => { S.players.splice(+d.pld, 1); if (S.cur >= S.players.length) S.cur = S.players.length - 1; else if (S.cur > +d.pld) S.cur--; save(); saveHist(); renderHome(); });
  else if (d.sh) shareAct(d.sh, b);
  else if (b.id === 'bSaveLink') copy(saveLink(p), t('copied'));
  else if (b.id === 'bCsv') { if (!S.players.some(x => x.hist.length)) toast(t('pNone')); else { const n = new Date(); download('slymath-' + n.getFullYear() + '-' + ('0' + (n.getMonth() + 1)).slice(-2) + '-' + ('0' + n.getDate()).slice(-2) + '.csv', csvText(), 'text/csv;charset=utf-8'); } }
  else if (b.id === 'impDo') { const x = IMP; IMP = null; if (x) { const r = importPlan(x, true); save(); saveHist(); renderHome(); toast(t('impDone', { n: r.neu })); } }
  else if (b.id === 'impNo') { IMP = null; renderImp(false); }
  else if (b.id === 'lvDown' || b.id === 'lvUp') { p.level = Math.max(1, Math.min(10, p.level + (b.id === 'lvUp' ? 1 : -1))); save(); renderHome(); $('#' + b.id).focus(); }
  else if (b.id === 'bAddPl') { if (S.players.length < 6) { S.players.push(newPlayer(S.players.length)); S.cur = S.players.length - 1; save(); renderHome(); } }
  else if (b.id === 'bReset') sure(b, () => { const o = P(), n = newPlayer(S.cur); ['stars', 'rounds', 'best', 'hi', 'hard', 'facts', 'tot', 'race', 'hist'].forEach(k => { o[k] = n[k]; }); save(); saveHist(); renderHome(); toast(t('wiped')); });
  else if (b.parentNode.id === 'segLen') { S.len = +d.v; save(); renderHome(); }
});
$('#plEdit').addEventListener('input', e => { const i = e.target.dataset.pln; if (i == null) return; S.players[+i].name = e.target.value.slice(0, 14); save(); renderChips(); });
$('#fCsv').onchange = e => { takeFile(e.target.files[0]); e.target.value = ''; };
const hasFiles = e => !!e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') >= 0;
document.addEventListener('dragover', e => { if (!hasFiles(e)) return; e.preventDefault(); if (!$('#home').hidden) { $('#cardProg').open = true; $('#drop').classList.add('over'); } });
document.addEventListener('dragleave', e => { if (!e.relatedTarget) $('#drop').classList.remove('over'); });
document.addEventListener('drop', e => { if (!hasFiles(e)) return; e.preventDefault(); $('#drop').classList.remove('over'); if (!$('#home').hidden) takeFile(e.dataTransfer.files[0]); });
window.addEventListener('hashchange', () => { const l = readLink(location.hash); if (!l) return; LINK = l; clearHash(); if (!$('#home').hidden) { renderShare(); window.scrollTo(0, 0); } });
$('#oSound').onchange = e => { S.sound = e.target.checked; save(); if (S.sound) sfx('ok'); };
$('#oRead').onchange = e => { S.read = e.target.checked; save(); };
function applyLang() {
  root.lang = S.lang; document.title = t('title');
  $$('[data-i18n]').forEach(e => { e.textContent = t(e.dataset.i18n); });
  $$('[data-i18n-html]').forEach(e => { e.innerHTML = t(e.dataset.i18nHtml); });
  $$('[data-i18n-title]').forEach(e => { e.title = t(e.dataset.i18nTitle); e.setAttribute('aria-label', t(e.dataset.i18nTitle)); });
  $$('[data-i18n-aria]').forEach(e => { e.setAttribute('aria-label', t(e.dataset.i18nAria)); });
  $$('[data-lang-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.langSet === S.lang));
  findVoice(); renderHome();
}
$$('[data-lang-set]').forEach(b => b.addEventListener('click', () => { S.lang = b.dataset.langSet; save(); applyLang(); }));
const themeBtns = $$('[data-theme-set]');
function setTheme(th, store) {
  if (th === 'auto') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', th);
  themeBtns.forEach(b => b.setAttribute('aria-pressed', b.dataset.themeSet === th));
  if (store) try { localStorage.setItem('bb_theme', JSON.stringify(th)); } catch (e) {}
}
themeBtns.forEach(b => b.addEventListener('click', () => setTheme(b.dataset.themeSet, true)));

/* ---------- Start ---------- */
load();
LINK = readLink(location.hash); if (LINK) clearHash();
setTheme(root.getAttribute('data-theme') || 'auto', false);
$('#bBack').innerHTML = ICON.back; $('#bSay').innerHTML = ICON.say; drawSnd();
try { speechSynthesis.addEventListener('voiceschanged', findVoice); } catch (e) {}
applyLang();
log('SlyMath ready · own code, no libraries'); log('net: own address only (page, manifest, icons, service worker) · CSP default-src \'none\' · storage: localStorage only');
window.SlyMathDebug = { S, get G() { return G; }, makeQ, opts, hops, helpFor, start, fmt, readLink, roundLink, saveLink, csvText, readCSV, rebuild, importPlan, takeFile };
})();
