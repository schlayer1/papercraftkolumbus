/*
 * PAPER SPEC — Welt im Aufbruch (Modulares Multi-Kapitel-System · Klasse 7 Geschichte)
 * Kapitel 1: Mainz & der Geist der Renaissance
 */
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { FeltPianoPlayer } from 'papercraft/lib/paper-music.js';
import { createHarness } from './harness.js';
import { createHeroDoll } from './hero-model.js';
import { CHAPTERS } from './chapters/mainz-data.js';
import {
  renderTypesetGame, renderPressScaleGame, renderWorldviewGame,
  renderSeaRoutesGame, renderProvisionsGame, renderCelestialNavGame,
  renderCacaoGame, renderExchangeGame, renderPerspectiveGame,
  renderChapterIntro, renderPrintSheet,
} from './minigames.js';
import { initTouchControls } from './touch-controls.js';
import {
  loadProgress, saveProgress, getHeroProfile, getActiveChapterId,
  isChapterUnlocked, unlockChapterTeacher, navigateToChapter,
} from './chapter-progress.js';
import { MAINZ_MOODS, ATLANTIK_MOODS, TENOCHTITLAN_MOODS, oakTreePiece } from './chapters/shared-props.js';
import { MAINZ_CONFIG } from './chapters/mainz-world.js';
import { ATLANTIK_CONFIG } from './chapters/atlantik-world.js';
import { TENOCHTITLAN_CONFIG } from './chapters/tenochtitlan-world.js';
import { MASTER_DIPLOMA_SUMMARY } from './chapters/tenochtitlan-data.js';

const activeChapterId = getActiveChapterId();
const isAtlantik = activeChapterId === 'atlantik';
const isTenoch = activeChapterId === 'tenochtitlan';
const cfg = isTenoch ? TENOCHTITLAN_CONFIG : isAtlantik ? ATLANTIK_CONFIG : MAINZ_CONFIG;

const H = createHarness({
  ...cfg.harnessOpts,
  moods: isTenoch ? TENOCHTITLAN_MOODS : isAtlantik ? ATLANTIK_MOODS : MAINZ_MOODS,
  play: true,
  autoOpen: false,
  subject: cfg.heroAt,
});

const { walk, flags } = H;
const RES = 1;
const popup = (pts, paint, o = {}) => H.popup(pts, paint, { res: RES, ...o });

if (!flags.TEST) cfg.printGround(H);

const LIFE = { chimneys: [], critters: [], floaters: [], smokeAt: [] };
const hitMeshes = [];
const mechanisms = {};
const itemHandles = {};
const collectibleHandles = {};
const markerHandles = {};
const decreeGroups = {};
const initProg = loadProgress();
const chapterDoneInit = isTenoch ? !!initProg.chapter3Done : isAtlantik ? !!initProg.chapter2Done : !!initProg.chapter1Done;
const state = {
  finaleUnlocked: chapterDoneInit,
  bridgeOpen: chapterDoneInit,
  eastBridgeOpen: chapterDoneInit,
  finaleLitInit: chapterDoneInit,
};

let boatHandle = null;
let finaleFlamePivot = null;
let finaleMechanism = null;
let mooredBoatPos = { ...cfg.initialBoatPos };

function registerHit(targetObj) {
  const geo = new H.THREE.CylinderGeometry(2.6, 2.6, 4.5, 12);
  const mat = new H.THREE.MeshBasicMaterial({ visible: false });
  const mesh = new H.THREE.Mesh(geo, mat);
  mesh.position.set(targetObj.pos[0], 1.8, targetObj.pos[1]);
  mesh.userData.target = targetObj;
  mesh.userData.enabled = true;
  H.scene.add(mesh);
  hitMeshes.push(mesh);
  return mesh;
}

let activeHeroId = initProg.heroId || 'clara';
const heroRoot = new H.THREE.Group();
const dolls = {
  clara: createHeroDoll(H, 'clara'),
  lukas: createHeroDoll(H, 'lukas'),
};
heroRoot.add(dolls[activeHeroId]);
let activeDoll = dolls[activeHeroId];

if (flags.TEST) {
  H.setHero(popup(null, null, { node: heroRoot, height: 3.1, x: 0, z: -2, sway: 0.12, scale: 1.28 }), {
    stride: (w, g) => activeDoll.userData.stride(w, g),
  });
  popup(...oakTreePiece(7.6), { x: -3.5, z: -5, cross: true, sway: 0.7 });
} else {
  const hero = popup(null, null, { node: heroRoot, height: 3.1, x: cfg.heroAt[0], z: cfg.heroAt[1], sway: 0.12, scale: 1.28 });
  H.setHero(hero, {
    stride: (w, g) => activeDoll.userData.stride(w, g),
    surface: (x, z, s) => (s && s.y > 0.12 ? 'wood' : 'grass'),
  });

  cfg.buildWorld({
    H, walk, popup, LIFE, mechanisms, itemHandles, collectibleHandles,
    markerHandles, decreeGroups, registerHit, state,
    setBoatHandle: (h) => { boatHandle = h; },
    setFinaleFlame: (p) => { finaleFlamePivot = p; },
    setFinaleMechanism: (m) => { finaleMechanism = m; },
  });

  const seenPos = new Map();
  for (const q of cfg.quests) {
    for (const step of q.steps) {
      const key = `${step.targetPos[0]},${step.targetPos[1]}`;
      if (!seenPos.has(key)) {
        const tgt = { id: step.id, pos: step.targetPos, approach: step.approach, radius: step.radius, steps: [step] };
        registerHit(tgt);
        seenPos.set(key, tgt);
      } else {
        seenPos.get(key).steps.push(step);
      }
    }
  }
  registerHit({ id: 'finale', pos: cfg.finaleStep.targetPos, approach: cfg.finaleStep.approach, radius: cfg.finaleStep.radius, isFinale: true });
}

// ---- Lebendige Welt & ruhiges Filzklavier -----------------------------------------------------------------------------
let life = null;
if (!flags.TEST) {
  life = createLife({ scene: H.scene, camera: H.camera, heroHeight: H.heroHeight, seed: 94, wind: [0.85, 0.35] });
  life.flock({ size: 7, height: 4.8, colors: ['#faf2e1', '#e8dec7'] });
  life.flyers({ count: 14, colors: ['#ffe7a4', '#e5b84b', '#e58a3c'], anchors: cfg.lifeAnchors, roam: 2.8 });
  life.puffs({ at: LIFE.smokeAt, perEmitter: 3, life: 4.5, rise: 0.45, size: [0.22, 0.45], colors: ['#f3e8d2', '#e8dcc2'] });
  life.cloudShadows({ count: 6 });
  for (const [h, roam] of LIFE.floaters) life.critter(h.group, { behaviour: 'float', roam });
  life.reset(H.target);
  H.onStep((t, dt) => life.update(dt, H.target));
  H.onRestart(() => life.reset(H.target));
}

const music = new FeltPianoPlayer({
  bpm: 74,
  gain: 0.4,
  seed: 31,
  bars: [
    { chord: [48, 55, 60, 64], bass: [[0, 36], [2, 43]], melody: [[0, 67], [1.5, 69], [3, 67]] },
    { chord: [50, 57, 62, 65], bass: [[0, 38], [2, 45]], melody: [[0, 65], [1.5, 64], [2.5, 62]] },
    { chord: [45, 52, 57, 60], bass: [[0, 33], [2, 40]], melody: [[0, 64], [1.5, 67], [3, 69]] },
    { chord: [43, 50, 55, 59], bass: [[0, 31], [2, 38]], melody: [[0, 67], [2, 64], [3, 62]] },
  ],
});

// ---- Quest-Zustandsautomat, Schnellreise, Inventar, Lettern, Chronik & UI ---------------------------------------------
const QUESTS = cfg.quests;
const ITEMS = cfg.items;
const COLLECTIBLES = cfg.collectibles;
const questStepIdx = Object.fromEntries(QUESTS.map((q) => [q.id, 0]));
const completedQuests = new Set();
const visitedDistricts = new Set(isTenoch ? ['damm'] : isAtlantik ? ['lissabon', 'werft'] : ['skriptorium', 'druckerei']);
const inventory = new Set();
const foundCollectibles = new Set(
  isTenoch ? (initProg.chapter3Seals || []) : isAtlantik ? (initProg.chapter2Instruments || []) : (initProg.chapter1Letters || []),
);

let royalDecree = isTenoch ? (initProg.chapter3Decree || null) : isAtlantik ? (initProg.chapter2Decree || null) : (initProg.chapter1Decree || null);
let finaleLit = chapterDoneInit;
let boatMode = false;
let trackedQuestId = QUESTS[0].id;
let modalOpen = false;
let audioMuted = false;
let audioStarted = false;
let activeTarget = null;
let nearDock = null;
let moodMode = 'auto';
let currentMoodMix = 0;
let targetMoodMix = 0;
let toastTimer = null;

const coverOverlay = document.getElementById('cover-overlay');
const heroPicker = document.getElementById('hero-picker');
const coverChapters = document.getElementById('cover-chapters');
const openBookBtn = document.getElementById('open-book-btn');
const topBar = document.getElementById('top-bar');
const btnQuests = document.getElementById('btn-quests');
const questCountBadge = document.getElementById('quest-count-badge');
const btnChronicle = document.getElementById('btn-chronicle');
const letterCountBadge = document.getElementById('letter-count-badge');
const questDrawer = document.getElementById('quest-drawer');
const questList = document.getElementById('quest-list');
const compassPill = document.getElementById('compass-pill');
const compassArrow = document.getElementById('compass-arrow');
const compassLabel = document.getElementById('compass-label');
const invBar = document.getElementById('inv-bar');
const invItemsEl = document.getElementById('inv-items');
const btnMood = document.getElementById('btn-mood');
const moodLabel = document.getElementById('mood-label');
const btnAudio = document.getElementById('btn-audio');
const btnFold = document.getElementById('btn-fold');
const foldLabel = document.getElementById('fold-label');
const iconSoundOn = document.getElementById('icon-sound-on');
const iconSoundOff = document.getElementById('icon-sound-off');
const toastBanner = document.getElementById('toast-banner');
const actionWrap = document.getElementById('action-wrap');
const boatBtn = document.getElementById('boat-btn');
const boatBtnTitle = document.getElementById('boat-btn-title');
const boatBtnSub = document.getElementById('boat-btn-sub');
const actionBtn = document.getElementById('action-btn');
const actionTitle = document.getElementById('action-title');
const actionSub = document.getElementById('action-sub');
const sheetBackdrop = document.getElementById('sheet-backdrop');
const storyBadge = document.getElementById('story-badge');
const storyTitle = document.getElementById('story-title');
const storyBody = document.getElementById('story-body');
const factBox = document.getElementById('fact-box');
const storyFact = document.getElementById('story-fact');
const customPanel = document.getElementById('custom-panel');
const quizBox = document.getElementById('quiz-box');
const quizQ = document.getElementById('quiz-q');
const quizOpts = document.getElementById('quiz-opts');
const quizFeedback = document.getElementById('quiz-feedback');
const storyActions = document.getElementById('story-actions');
const hintEl = document.getElementById('hint');
const printSheetEl = document.getElementById('print-sheet');

const drawerTitle = questDrawer.querySelector('h3');
if (drawerTitle) drawerTitle.textContent = `Kapitel ${isTenoch ? 3 : isAtlantik ? 2 : 1} · Aufgaben & Schnellreise`;
document.getElementById('cover-eyebrow').textContent = cfg.cover.eyebrow;
document.getElementById('cover-title').textContent = cfg.cover.title;
document.getElementById('cover-text').textContent = cfg.cover.subtitle;
openBookBtn.textContent = cfg.cover.button;

// Bereits gesammelte Goldene Lettern beim Start ausblenden
for (const id of foundCollectibles) {
  if (collectibleHandles[id]) collectibleHandles[id].group.visible = false;
}

function showToast(msg) {
  toastBanner.textContent = msg;
  toastBanner.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastBanner.classList.remove('show'), 3600);
}

function selectHero(id) {
  if (id !== 'clara' && id !== 'lukas') return;
  if (id !== activeHeroId) {
    heroRoot.remove(activeDoll);
    activeHeroId = id;
    activeDoll = dolls[id];
    heroRoot.add(activeDoll);
    saveProgress({ heroId: id });
  }
  heroPicker.querySelectorAll('[data-hero]').forEach((b) => {
    b.classList.toggle('selected', b.dataset.hero === id);
  });
}

selectHero(activeHeroId);
heroPicker.querySelectorAll('[data-hero]').forEach((btn) => {
  btn.addEventListener('click', () => selectHero(btn.dataset.hero));
});

function renderChapterStrip(targetEl) {
  const progress = loadProgress();
  targetEl.innerHTML = '';
  for (const ch of CHAPTERS) {
    const unlocked = isChapterUnlocked(ch.id, progress);
    const isCurrent = ch.id === activeChapterId;
    const isDone = (ch.id === 'mainz' && (progress.chapter1Done || (!isAtlantik && !isTenoch && finaleLit)))
      || (ch.id === 'atlantik' && (progress.chapter2Done || (isAtlantik && finaleLit)))
      || (ch.id === 'tenochtitlan' && (progress.chapter3Done || (isTenoch && finaleLit)));
    const playableNow = ch.id === 'mainz' || ch.id === 'atlantik' || ch.id === 'tenochtitlan';

    const row = document.createElement('button');
    row.type = 'button';
    row.className = `chapter-row ${isCurrent ? 'active' : unlocked ? 'clickable' : 'locked'}`;
    row.dataset.chapter = ch.id;

    let tag = 'In Vorbereitung';
    if (!playableNow) tag = 'Folgt in Etappe 3';
    else if (isDone) tag = isCurrent ? 'Vollendet · Aktiv' : 'Vollendet · Öffnen';
    else if (isCurrent) tag = 'Aktiv';
    else if (unlocked) tag = 'Spielbar · Öffnen';
    else tag = `Gesperrt (Kap. ${ch.number - 1}) · 2×Klick: Lehrer`;

    row.innerHTML = `<span>Kapitel ${ch.number} · ${ch.title}</span><span class="chapter-tag">${tag}</span>`;

    row.addEventListener('click', () => {
      if (isCurrent) return;
      if (!playableNow) {
        showToast(`Kapitel ${ch.number} (${ch.title}) folgt im nächsten Ausbauschritt!`);
        return;
      }
      if (unlocked) {
        navigateToChapter(ch.id);
      } else {
        showToast(`Schließe zuerst Kapitel ${ch.number - 1} ab – oder Doppelklick für Lehrer-Freischaltung.`);
      }
    });

    if (!unlocked && playableNow) {
      row.addEventListener('dblclick', (e) => {
        e.preventDefault();
        unlockChapterTeacher();
        showToast(`Lehrer-Freischaltung: Kapitel ${ch.number} wird geöffnet!`);
        setTimeout(() => navigateToChapter(ch.id), 250);
      });
    }

    targetEl.appendChild(row);
  }
}

renderChapterStrip(coverChapters);

function currentStepFor(q) {
  if (completedQuests.has(q.id)) return null;
  return q.steps[questStepIdx[q.id]] || null;
}

function getTrackedGoal() {
  if (completedQuests.size === QUESTS.length) {
    return { title: cfg.finaleNavTitle, pos: cfg.finaleStep.targetPos };
  }
  let q = QUESTS.find((item) => item.id === trackedQuestId && !completedQuests.has(item.id));
  if (!q) {
    q = QUESTS.find((item) => !completedQuests.has(item.id));
    if (q) trackedQuestId = q.id;
  }
  const st = q ? currentStepFor(q) : null;
  return st ? { title: q.shortTitle, pos: st.targetPos } : { title: cfg.finaleNavTitle, pos: cfg.finaleStep.targetPos };
}

function updateMoodTarget() {
  const hasNight = isAtlantik || isTenoch;
  if (moodMode === 'day') targetMoodMix = 0;
  else if (moodMode === 'golden') targetMoodMix = 1;
  else if (moodMode === 'dusk') targetMoodMix = 2;
  else if (moodMode === 'night') targetMoodMix = hasNight ? 3 : 2;
  else {
    const done = completedQuests.size;
    if (finaleLit) targetMoodMix = hasNight ? 2.6 : 2;
    else if (done >= 5) targetMoodMix = hasNight ? 2.2 : 1.65;
    else if (done >= 3) targetMoodMix = 1.15;
    else if (done >= 1) targetMoodMix = 0.5;
    else targetMoodMix = 0;
  }
}

function fastTravelTo(pos, label) {
  if (!H.isOpen() || modalOpen) return;
  if (boatMode) {
    boatMode = false;
    H.setWaterMode(false);
    H.hero.pivot.position.y = 0;
  }
  touch.clearTapGoal();
  window.__papercraft.place(pos[0], pos[1]);
  questDrawer.classList.remove('open');
  showToast(`Schnellreise nach: ${label}`);
}

function refreshQuestUI() {
  const doneCount = completedQuests.size;
  questCountBadge.textContent = doneCount === QUESTS.length ? (finaleLit ? 'Geschafft!' : 'Finale!') : `${doneCount} / ${QUESTS.length}`;
  questCountBadge.classList.toggle('finale', doneCount === QUESTS.length);
  letterCountBadge.textContent = `${foundCollectibles.size} / ${COLLECTIBLES.length}`;

  invItemsEl.innerHTML = '';
  for (const id of inventory) {
    const item = ITEMS[id];
    if (!item) continue;
    const chip = document.createElement('span');
    chip.className = 'inv-chip';
    chip.innerHTML = `<span class="inv-dot" style="background:${item.color}"></span><span>${item.label}</span>`;
    invItemsEl.appendChild(chip);
  }
  invBar.classList.toggle('has-items', inventory.size > 0);

  questList.innerHTML = '';
  for (const q of QUESTS) {
    const isDone = completedQuests.has(q.id);
    const step = currentStepFor(q);
    const wrap = document.createElement('div');
    wrap.className = 'quest-row-wrap';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `quest-item${isDone ? ' done' : ''}${trackedQuestId === q.id && !isDone ? ' tracked' : ''}`;
    btn.innerHTML = `
      <span class="quest-check">${isDone ? '✓' : ''}</span>
      <span>
        <span class="quest-item-title">${q.district}</span>
        <span class="quest-item-sub">${isDone ? 'Abgeschlossen!' : step.trackerText}</span>
      </span>`;
    btn.addEventListener('click', () => {
      trackedQuestId = q.id;
      questDrawer.classList.remove('open');
      refreshQuestUI();
      if (step) showToast(`Kompass zeigt auf: ${step.trackerText}`);
    });
    wrap.appendChild(btn);

    if (q.fastTravelPos && (visitedDistricts.has(q.id) || isDone)) {
      const fBtn = document.createElement('button');
      fBtn.type = 'button';
      fBtn.className = 'fast-btn';
      fBtn.textContent = 'Hinreisen';
      fBtn.addEventListener('click', () => fastTravelTo(q.fastTravelPos, q.shortTitle));
      wrap.appendChild(fBtn);
    }

    questList.appendChild(wrap);
  }

  const phWrap = document.createElement('div');
  phWrap.className = 'quest-row-wrap';
  const phBtn = document.createElement('button');
  phBtn.type = 'button';
  phBtn.className = `quest-item${finaleLit ? ' done' : doneCount === QUESTS.length ? ' tracked' : ''}`;
  phBtn.innerHTML = `
    <span class="quest-check">${finaleLit ? '✓' : ''}</span>
    <span>
      <span class="quest-item-title">${cfg.finaleTrackerTitle}</span>
      <span class="quest-item-sub">${finaleLit ? cfg.finaleTrackerDone : doneCount === QUESTS.length ? cfg.finaleTrackerReady : cfg.finaleTrackerLocked(doneCount, QUESTS.length)}</span>
    </span>`;
  phBtn.addEventListener('click', () => {
    questDrawer.classList.remove('open');
    if (doneCount === QUESTS.length) showToast(cfg.finaleTrackerReady);
  });
  phWrap.appendChild(phBtn);
  if (doneCount === QUESTS.length) {
    const fBtn = document.createElement('button');
    fBtn.type = 'button';
    fBtn.className = 'fast-btn';
    fBtn.textContent = 'Zum Finale';
    fBtn.addEventListener('click', () => fastTravelTo(cfg.finaleStep.approach, cfg.finaleNavTitle));
    phWrap.appendChild(fBtn);
  }
  questList.appendChild(phWrap);

  updateMoodTarget();
}

function ensureMusic() {
  if (audioStarted || audioMuted) return;
  audioStarted = true;
  H.unlockSound?.();
  if (H.sound?.ctx) music.unlock(H.sound.ctx);
  music.start();
}

function closeModal() {
  modalOpen = false;
  customPanel.innerHTML = '';
  sheetBackdrop.classList.remove('open');
  touch.setVisible(H.isOpen(), false);
}

function enterBoat(dock) {
  if (boatMode || !H.hero) return;
  boatMode = true;
  touch.clearTapGoal();
  H.setWaterMode(true, cfg.isNavigableWater);
  window.__papercraft.place(dock.boatPos[0], dock.boatPos[1]);
  H.hero.pivot.position.y = 0.45;
  showToast(isTenoch
    ? `Losgepaddelt! Steuere das ${cfg.boatNoun} zu den Chinampas, Tlatelolco, Calmecac oder zur Ost-Insel.`
    : isAtlantik
      ? `Leinen los! Steuere deine ${cfg.boatNoun} zu den Kanaren, ins Kompass-Atoll oder nach Guanahaní.`
      : `Leinen los! Steuere den ${cfg.boatNoun} zur Papiermühlen-Insel oder ans andere Ufer.`);
}

function exitBoat(dock) {
  if (!boatMode || !H.hero) return;
  boatMode = false;
  mooredBoatPos = { x: dock.boatPos[0], z: dock.boatPos[1], yaw: H.hero.group.rotation.y };
  touch.clearTapGoal();
  H.setWaterMode(false);
  H.hero.pivot.position.y = 0;
  window.__papercraft.place(dock.landPos[0], dock.landPos[1]);
  if (dock.id === 'insel') visitedDistricts.add('papiermuehle');
  else if (dock.id === 'ostkai') visitedDistricts.add('atelier');
  else if (dock.id === 'kanaren') visitedDistricts.add('kanaren');
  else if (dock.id === 'sargasso') visitedDistricts.add('sargasso');
  else if (dock.id === 'guanahani') visitedDistricts.add('guanahani');
  else if (dock.id === 'chinampas') visitedDistricts.add('chinampas');
  else if (dock.id === 'markt') visitedDistricts.add('markt');
  else if (dock.id === 'calmecac') visitedDistricts.add('calmecac');
  else if (dock.id === 'ostinsel') visitedDistricts.add('zweiwelten');
  showToast(`Sicher am ${dock.label} angelegt!`);
}

function finishQuestStep(q, step) {
  visitedDistricts.add(q.id);
  if (step.consumeItem) inventory.delete(step.consumeItem);
  if (step.itemId) {
    inventory.add(step.itemId);
    if (itemHandles[step.itemId]) itemHandles[step.itemId].group.visible = false;
    showToast(`Eingesammelt: ${ITEMS[step.itemId].label}`);
  }
  if (step.rewardItem) {
    inventory.add(step.rewardItem);
    showToast(`Erhalten: ${ITEMS[step.rewardItem].label}`);
  }
  if (step.type === 'mechanism' && mechanisms[step.id]) {
    mechanisms[step.id].locked = false;
    if (step.id === 'rhein-bruecke' || step.id === 'sued-zugbruecke') state.bridgeOpen = true;
    if (step.id === 'ost-bruecke') state.eastBridgeOpen = true;
    H.fold(mechanisms[step.id], true, 0.1);
    showToast(`${step.actionLabel} abgeschlossen!`);
  }

  questStepIdx[q.id]++;
  if (questStepIdx[q.id] >= q.steps.length) {
    completedQuests.add(q.id);
    if (markerHandles[q.id]) markerHandles[q.id].group.visible = false;
    if (!audioMuted) music.chime([69, 74, 76, 81]);
    if (completedQuests.size === QUESTS.length && !state.finaleUnlocked) {
      state.finaleUnlocked = true;
      showToast(cfg.finaleTrackerReady);
    } else {
      showToast(`Bezirk abgeschlossen: ${q.shortTitle}!`);
    }
  } else if (!audioMuted) {
    music.chime([69, 74, 79]);
  }
  refreshQuestUI();
}

function collectItem(col) {
  if (foundCollectibles.has(col.id)) return;
  foundCollectibles.add(col.id);
  saveProgress(
    isTenoch ? { chapter3Seals: [...foundCollectibles] }
      : isAtlantik ? { chapter2Instruments: [...foundCollectibles] }
        : { chapter1Letters: [...foundCollectibles] },
  );
  if (collectibleHandles[col.id]) collectibleHandles[col.id].group.visible = false;
  if (!audioMuted) music.chime([74, 78, 81, 86]);
  refreshQuestUI();

  modalOpen = true;
  questDrawer.classList.remove('open');
  touch.setVisible(H.isOpen(), true);
  customPanel.innerHTML = '';
  quizBox.classList.remove('active');
  storyBadge.textContent = `${cfg.collectibleSingular} (${foundCollectibles.size} / ${COLLECTIBLES.length})`;
  storyTitle.textContent = col.title;
  storyBody.textContent = `Wunderbarer Fund! Dieses Stück (${cfg.collectibleSingular}) wurde in deiner Chronik verzeichnet.`;
  storyFact.textContent = col.fact;
  factBox.style.display = 'block';
  storyActions.innerHTML = '';
  const ok = document.createElement('button');
  ok.type = 'button';
  ok.className = 'paper-btn gold';
  ok.textContent = 'In Chronik speichern';
  ok.addEventListener('click', closeModal);
  storyActions.appendChild(ok);
  sheetBackdrop.classList.add('open');
}

function openIntroModal() {
  if (!cfg.intro) return;
  modalOpen = true;
  questDrawer.classList.remove('open');
  touch.setVisible(H.isOpen(), true);
  customPanel.innerHTML = '';
  quizFeedback.classList.remove('show');
  quizFeedback.textContent = '';

  renderChapterIntro(
    { storyBadge, storyTitle, storyBody, factBox, storyFact, customPanel, storyActions, quizBox },
    cfg.intro,
    closeModal,
  );
  sheetBackdrop.classList.add('open');
}

function triggerPrintMerkblatt() {
  const heroProfile = getHeroProfile(activeHeroId);
  const prog = loadProgress();
  const allThreeDone = !!prog.chapter1Done && !!prog.chapter2Done && (!!prog.chapter3Done || (isTenoch && finaleLit));
  renderPrintSheet(printSheetEl, {
    heroProfile,
    printNotes: cfg.printNotes,
    completedCount: completedQuests.size,
    totalQuests: QUESTS.length,
    foundCollectibles: [...foundCollectibles],
    totalCollectibles: COLLECTIBLES.length,
    collectibleLabel: cfg.collectibleLabel,
    decree: royalDecree,
    finaleLit,
    masterDiploma: allThreeDone ? MASTER_DIPLOMA_SUMMARY : null,
  });
  setTimeout(() => window.print(), 80);
}

function openChronicleModal() {
  modalOpen = true;
  questDrawer.classList.remove('open');
  touch.setVisible(H.isOpen(), true);

  const heroProfile = getHeroProfile(activeHeroId);
  const prog = loadProgress();
  const allThreeDone = !!prog.chapter1Done && !!prog.chapter2Done && (!!prog.chapter3Done || (isTenoch && finaleLit));
  const chNum = isTenoch ? 3 : isAtlantik ? 2 : 1;
  const chTheme = isTenoch ? 'Tenochtitlán & zwei Welten' : isAtlantik ? 'Atlantik & Guanahaní' : 'Mainz & Renaissance';
  const possName = heroProfile.name === 'Lukas' ? 'Lukas’' : `${heroProfile.name}s`;
  storyBadge.textContent = allThreeDone
    ? 'Große Gesamt-Urkunde · Alle 3 Kapitel!'
    : finaleLit ? `Entdecker-Diplom · Kapitel ${chNum}` : `Papier-Chronik · Kapitel ${chNum}`;
  storyTitle.textContent = allThreeDone
    ? `${possName} Meister-Chronik (1455–1519)`
    : finaleLit ? `${possName} Meister-Urkunde: ${chTheme}` : `${possName} Reise · ${cfg.cover.title}`;
  storyBody.textContent = allThreeDone
    ? `Überragend, ${heroProfile.name}! Du hast alle drei Kapitel von „Welt im Aufbruch“ (Mainz, Atlantik & Tenochtitlán) gemeistert!`
    : finaleLit
      ? `Stark gemacht, ${heroProfile.name}! Du hast alle ${QUESTS.length} Stationen in Kapitel ${chNum} gelöst und ${foundCollectibles.size} von ${COLLECTIBLES.length} ${cfg.collectibleLabel} gesammelt.`
      : `Chronist/in: ${heroProfile.name} · Gelöste Bezirke: ${completedQuests.size} / ${QUESTS.length} · ${cfg.collectibleLabel}: ${foundCollectibles.size} / ${COLLECTIBLES.length}.`;

  storyFact.textContent = royalDecree
    ? `Deine Entscheidung im Kapitel: ${royalDecree.chronicle}`
    : 'Triff in Aufgabe 6 deine eigene Entscheidung – dein Beschluss wird hier eingetragen.';
  factBox.style.display = 'block';
  quizBox.classList.remove('active');

  customPanel.innerHTML = `
    <div class="chronicle-grid">
      ${COLLECTIBLES.map((c) => {
        const has = foundCollectibles.has(c.id);
        return `
          <div class="scarab-card ${has ? '' : 'unfound'}">
            <strong>${has ? `★ ${c.title}` : `☆ Verborgener Schatz`}</strong>
            <span>${has ? c.fact : cfg.collectibleEmptyHint}</span>
          </div>
        `;
      }).join('')}
    </div>
    <div class="chapter-strip" id="chronicle-chapters"></div>
  `;
  renderChapterStrip(customPanel.querySelector('#chronicle-chapters'));

  storyActions.innerHTML = '';
  const introBtn = document.createElement('button');
  introBtn.type = 'button';
  introBtn.className = 'paper-btn secondary';
  introBtn.textContent = 'Kapitel-Intro lesen';
  introBtn.addEventListener('click', openIntroModal);

  const printBtn = document.createElement('button');
  printBtn.type = 'button';
  printBtn.className = 'paper-btn';
  printBtn.textContent = 'Chronik-Merkblatt (A4) drucken';
  printBtn.addEventListener('click', triggerPrintMerkblatt);

  if (finaleLit && !isTenoch) {
    const nextCapBtn = document.createElement('button');
    nextCapBtn.type = 'button';
    nextCapBtn.className = 'paper-btn';
    nextCapBtn.textContent = isAtlantik ? 'Weiter zu Kapitel 3 (Tenochtitlán)!' : 'Weiter zu Kapitel 2 (Atlantik)!';
    nextCapBtn.addEventListener('click', () => navigateToChapter(isAtlantik ? 'tenochtitlan' : 'atlantik'));
    storyActions.appendChild(nextCapBtn);
  }

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'paper-btn gold';
  closeBtn.textContent = 'Chronik schließen';
  closeBtn.addEventListener('click', closeModal);

  storyActions.append(introBtn, printBtn, closeBtn);
  sheetBackdrop.classList.add('open');
}

function openStepModal(q, step) {
  modalOpen = true;
  questDrawer.classList.remove('open');
  touch.setVisible(H.isOpen(), true);

  storyBadge.textContent = step.badge;
  storyTitle.textContent = step.title;
  storyBody.textContent = step.text;
  storyFact.textContent = step.fact;
  factBox.style.display = 'block';
  customPanel.innerHTML = '';
  quizFeedback.classList.remove('show');
  quizFeedback.textContent = '';
  storyActions.innerHTML = '';

  const missingItem = step.requiresItem && !inventory.has(step.requiresItem);
  if (missingItem) {
    quizBox.classList.remove('active');
    storyBody.textContent = `Hierfür brauchst du noch: ${ITEMS[step.requiresItem].label}. Schau noch einmal in deine Aufgaben-Liste!`;
    const okBtn = document.createElement('button');
    okBtn.type = 'button';
    okBtn.className = 'paper-btn';
    okBtn.textContent = 'Alles klar';
    okBtn.addEventListener('click', closeModal);
    storyActions.appendChild(okBtn);
    sheetBackdrop.classList.add('open');
    return;
  }

  const addLaterBtn = () => {
    const later = document.createElement('button');
    later.type = 'button';
    later.className = 'paper-btn secondary';
    later.textContent = 'Später';
    later.addEventListener('click', closeModal);
    storyActions.appendChild(later);
  };

  const unlockContinue = () => {
    finishQuestStep(q, step);
    storyActions.innerHTML = '';
    const cont = document.createElement('button');
    cont.type = 'button';
    cont.className = 'paper-btn gold';
    cont.textContent = 'Weiter geht’s!';
    cont.addEventListener('click', closeModal);
    storyActions.appendChild(cont);
  };

  if (step.minigame) {
    quizBox.classList.remove('active');
    const k = step.minigame.kind;
    if (k === 'typeset') renderTypesetGame(customPanel, step.minigame, unlockContinue);
    else if (k === 'pressScale') renderPressScaleGame(customPanel, step.minigame, unlockContinue);
    else if (k === 'worldview') {
      renderWorldviewGame(customPanel, step.minigame, {
        isDusk: () => moodMode === 'dusk' || currentMoodMix > 1.35,
        onSwitchToDusk: () => {
          moodMode = 'dusk';
          moodLabel.textContent = 'Abend';
          updateMoodTarget();
          showToast('Abendlicht aktiviert! Über Mainz funkeln nun die Sterne.');
        },
        onSolve: unlockContinue,
      });
    } else if (k === 'seaRoutes') renderSeaRoutesGame(customPanel, step.minigame, unlockContinue);
    else if (k === 'provisions') renderProvisionsGame(customPanel, step.minigame, unlockContinue);
    else if (k === 'celestialNav') {
      renderCelestialNavGame(customPanel, step.minigame, {
        isNight: () => moodMode === 'night' || currentMoodMix > 2.35,
        onSwitchToNight: () => {
          moodMode = 'night';
          moodLabel.textContent = 'Nacht';
          btnMood.title = 'Tageszeit: Nacht';
          updateMoodTarget();
          showToast('Nachthimmel aktiviert! Der Polarstern leuchtet über der Karavelle.');
        },
        onSolve: unlockContinue,
      });
    } else if (k === 'cacaoTrade') renderCacaoGame(customPanel, step.minigame, unlockContinue);
    else if (k === 'columbianExchange') renderExchangeGame(customPanel, step.minigame, unlockContinue);
    else if (k === 'perspectiveScale') renderPerspectiveGame(customPanel, step.minigame, unlockContinue);
    addLaterBtn();
  } else if (step.decision) {
    quizBox.classList.remove('active');
    const list = document.createElement('div');
    list.className = 'decision-list';
    step.decision.choices.forEach((choice) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'decision-card';
      btn.innerHTML = `<strong>${choice.title}</strong><span>${choice.desc}</span>`;
      btn.addEventListener('click', () => {
        royalDecree = choice;
        saveProgress(isTenoch ? { chapter3Decree: choice } : isAtlantik ? { chapter2Decree: choice } : { chapter1Decree: choice });
        for (const key of Object.keys(decreeGroups)) {
          for (const grp of decreeGroups[key]) grp.visible = (key === choice.id);
        }
        finishQuestStep(q, step);
        showToast(choice.toast);
        closeModal();
      });
      list.appendChild(btn);
    });
    customPanel.appendChild(list);
    addLaterBtn();
  } else if (step.quiz) {
    quizBox.classList.add('active');
    quizQ.textContent = step.quiz.question;
    quizOpts.innerHTML = '';
    let solved = false;
    step.quiz.options.forEach((optText, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'quiz-opt';
      b.textContent = optText;
      b.addEventListener('click', () => {
        if (solved) return;
        if (idx === step.quiz.correctIndex) {
          solved = true;
          b.classList.add('correct');
          quizFeedback.textContent = step.quiz.successText;
          quizFeedback.classList.add('show');
          unlockContinue();
        } else {
          b.classList.add('wrong');
          quizFeedback.textContent = step.quiz.hint;
          quizFeedback.classList.add('show');
        }
      });
      quizOpts.appendChild(b);
    });
    addLaterBtn();
  } else {
    quizBox.classList.remove('active');
    const act = document.createElement('button');
    act.type = 'button';
    act.className = step.type === 'mechanism' ? 'paper-btn gold' : 'paper-btn';
    act.textContent = step.buttonText || 'Weiter';
    act.addEventListener('click', () => {
      finishQuestStep(q, step);
      closeModal();
    });
    storyActions.appendChild(act);
  }

  sheetBackdrop.classList.add('open');
}

function igniteFinale() {
  if (finaleLit) return;
  finaleLit = true;
  if (isTenoch) {
    inventory.delete('vermachtnis');
    saveProgress({ chapter3Done: true });
    showToast('Die goldene Weltchronik-Stele über Tenochtitlán erstrahlt! Alle 3 Kapitel vollendet!');
  } else if (isAtlantik) {
    inventory.delete('chronikBlatt');
    saveProgress({ chapter2Done: true });
    showToast('Die große Atlantik-Seekarte entfaltet sich über Guanahaní! Kapitel 3 ist freigeschaltet!');
  } else {
    inventory.delete('globusPlan');
    saveProgress({ chapter1Done: true });
    showToast('Der große 3D-Weltatlas erhebt sich über Mainz! Kapitel 2 ist freigeschaltet!');
  }
  if (finaleMechanism) {
    finaleMechanism.locked = false;
    H.fold(finaleMechanism, true, 0.15);
  }
  renderChapterStrip(coverChapters);
  refreshQuestUI();
  if (!audioMuted) music.chime([60, 64, 67, 72, 76, 79, 84], { vel: 0.14, step: 0.08 });
  if (life) life.setNight(0.5);
  setTimeout(() => {
    if (!modalOpen) openFinaleModal();
  }, 2200);
}

function openFinaleModal() {
  modalOpen = true;
  questDrawer.classList.remove('open');
  touch.setVisible(H.isOpen(), true);
  customPanel.innerHTML = '';
  quizBox.classList.remove('active');
  quizFeedback.classList.remove('show');
  quizFeedback.textContent = '';

  if (finaleLit) {
    storyBadge.textContent = cfg.celebration.badge;
    storyTitle.textContent = cfg.celebration.title;
    storyBody.textContent = cfg.celebration.text;
    storyFact.textContent = cfg.celebration.fact;
    factBox.style.display = 'block';
    storyActions.innerHTML = '';

    if (!isTenoch) {
      const nextCap = document.createElement('button');
      nextCap.type = 'button';
      nextCap.className = 'paper-btn';
      nextCap.textContent = isAtlantik ? 'Auf nach Kapitel 3 (Tenochtitlán)!' : 'Auf nach Kapitel 2 (Atlantik)!';
      nextCap.addEventListener('click', () => navigateToChapter(isAtlantik ? 'tenochtitlan' : 'atlantik'));
      storyActions.appendChild(nextCap);
    }

    const printBtn = document.createElement('button');
    printBtn.type = 'button';
    printBtn.className = 'paper-btn secondary';
    printBtn.textContent = 'A4-Merkblatt drucken';
    printBtn.addEventListener('click', triggerPrintMerkblatt);

    const stay = document.createElement('button');
    stay.type = 'button';
    stay.className = 'paper-btn gold';
    stay.textContent = isTenoch ? 'In Tenochtitlán weitergehen' : isAtlantik ? 'Auf Guanahaní weitergehen' : 'In Mainz weitergehen';
    stay.addEventListener('click', closeModal);

    const chronBtn = document.createElement('button');
    chronBtn.type = 'button';
    chronBtn.className = 'paper-btn secondary';
    chronBtn.textContent = 'Chronik öffnen';
    chronBtn.addEventListener('click', openChronicleModal);

    storyActions.append(printBtn, stay, chronBtn);
    sheetBackdrop.classList.add('open');
    return;
  }

  const st = cfg.finaleStep;
  storyBadge.textContent = st.badge;
  storyTitle.textContent = st.title;
  storyBody.textContent = st.text;
  storyFact.textContent = st.fact;
  factBox.style.display = 'block';
  storyActions.innerHTML = '';

  const showIgnite = () => {
    storyActions.innerHTML = '';
    const ignite = document.createElement('button');
    ignite.type = 'button';
    ignite.className = 'paper-btn gold';
    ignite.textContent = cfg.finaleActionLabel(false);
    ignite.addEventListener('click', () => {
      closeModal();
      igniteFinale();
    });
    storyActions.appendChild(ignite);
  };

  if (st.quiz) {
    quizBox.classList.add('active');
    quizQ.textContent = st.quiz.question;
    quizOpts.innerHTML = '';
    let solved = false;
    st.quiz.options.forEach((optText, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'quiz-opt';
      b.textContent = optText;
      b.addEventListener('click', () => {
        if (solved) return;
        if (idx === st.quiz.correctIndex) {
          solved = true;
          b.classList.add('correct');
          quizFeedback.textContent = st.quiz.successText;
          quizFeedback.classList.add('show');
          showIgnite();
        } else {
          b.classList.add('wrong');
          quizFeedback.textContent = st.quiz.hint;
          quizFeedback.classList.add('show');
        }
      });
      quizOpts.appendChild(b);
    });
  }

  const later = document.createElement('button');
  later.type = 'button';
  later.className = 'paper-btn secondary';
  later.textContent = 'Später';
  later.addEventListener('click', closeModal);
  storyActions.appendChild(later);

  sheetBackdrop.classList.add('open');
}

function resolveInteractiveAt(tgt) {
  if (tgt.isCollectible) { collectItem(tgt.collectible); return; }
  if (tgt.isFinale) { openFinaleModal(); return; }
  for (const step of tgt.steps || []) {
    const q = QUESTS.find((qq) => qq.steps.includes(step));
    if (q && currentStepFor(q) === step) {
      trackedQuestId = q.id;
      openStepModal(q, step);
      return;
    }
  }
  showToast('Hier gibt es gerade keine neue Aufgabe – schau in deine Aufgaben-Liste!');
}

const touch = initTouchControls(H, {
  hitMeshes,
  isModalOpen: () => modalOpen,
  onInteract: resolveInteractiveAt,
  onFirstInput: () => {
    hintEl?.classList.add('fade');
    ensureMusic();
  },
});

let introShown = false;
function openBook() {
  ensureMusic();
  H.unlockSound?.();
  coverOverlay.classList.add('closed');
  H.setOpen(true);
  topBar.classList.add('visible');
  touch.setVisible(true, false);
  foldLabel.textContent = 'Zuklappen';
  hintEl?.classList.remove('fade');
  if (!introShown && cfg.intro) {
    introShown = true;
    setTimeout(() => {
      if (H.isOpen() && !modalOpen) openIntroModal();
    }, 900);
  }
}

openBookBtn.addEventListener('click', openBook);
coverOverlay.addEventListener('click', (e) => { if (e.target === coverOverlay) openBook(); });

btnQuests.addEventListener('click', () => {
  if (!H.isOpen()) return;
  questDrawer.classList.toggle('open');
});

btnChronicle.addEventListener('click', () => {
  if (!H.isOpen()) return;
  openChronicleModal();
});

boatBtn.addEventListener('click', () => {
  if (modalOpen || !H.isOpen()) return;
  ensureMusic();
  if (boatMode) {
    if (nearDock) exitBoat(nearDock);
    else showToast('Fahre näher an einen Holzsteg zum Anlegen.');
  } else if (nearDock) {
    enterBoat(nearDock);
  }
});

compassPill.addEventListener('click', () => {
  if (!H.isOpen()) return;
  const openList = QUESTS.filter((q) => !completedQuests.has(q.id));
  if (openList.length > 1) {
    const idx = openList.findIndex((q) => q.id === trackedQuestId);
    trackedQuestId = openList[(idx + 1) % openList.length].id;
    refreshQuestUI();
    const g = getTrackedGoal();
    showToast(`Kompass zeigt nun Richtung: ${g.title}`);
  }
});

const MOOD_CYCLE = (isAtlantik || isTenoch)
  ? [
      ['auto', 'Auto'],
      ['day', 'Tag'],
      ['golden', 'Gold'],
      ['dusk', 'Abend'],
      ['night', 'Nacht'],
    ]
  : [
      ['auto', 'Auto'],
      ['day', 'Tag'],
      ['golden', 'Gold'],
      ['dusk', 'Abend'],
    ];
btnMood.addEventListener('click', () => {
  const idx = MOOD_CYCLE.findIndex(([k]) => k === moodMode);
  const [nextK, nextLabel] = MOOD_CYCLE[(idx + 1) % MOOD_CYCLE.length];
  moodMode = nextK;
  moodLabel.textContent = nextLabel;
  btnMood.title = `Tageszeit: ${nextLabel}`;
  updateMoodTarget();
  showToast(`Lichtstimmung: ${nextLabel}`);
});

btnAudio.addEventListener('click', () => {
  audioMuted = !audioMuted;
  iconSoundOn.style.display = audioMuted ? 'none' : 'block';
  iconSoundOff.style.display = audioMuted ? 'block' : 'none';
  if (!audioMuted) ensureMusic();
  music.setMuted(audioMuted);
  H.sound?.setMuted(audioMuted);
});

btnFold.addEventListener('click', () => {
  if (modalOpen) closeModal();
  questDrawer.classList.remove('open');
  const next = !H.isOpen();
  H.setOpen(next);
  foldLabel.textContent = next ? 'Zuklappen' : 'Aufklappen';
  touch.setVisible(next, modalOpen);
  if (!next) {
    actionWrap.classList.remove('visible');
    boatBtn.style.display = 'none';
    actionBtn.style.display = 'none';
  }
});

actionBtn.addEventListener('click', () => {
  if (!activeTarget || modalOpen) return;
  ensureMusic();
  resolveInteractiveAt(activeTarget);
});

addEventListener('keydown', (e) => {
  if (e.code === 'Space' || e.code === 'Enter') {
    if (!H.isOpen() && !coverOverlay.classList.contains('closed')) { openBook(); return; }
    if (modalOpen) { closeModal(); return; }
    if (activeTarget) { actionBtn.click(); e.preventDefault(); }
  }
});

sheetBackdrop.addEventListener('click', (e) => { if (e.target === sheetBackdrop) closeModal(); });

// ---- Frame-Update: Lichtübergang, Wasserrad, Boot, Kompass, Nähe-Check ------------------------------------------------
H.onStep((time, dt) => {
  touch.update(dt);

  if (Math.abs(currentMoodMix - targetMoodMix) > 0.002) {
    const dir = Math.sign(targetMoodMix - currentMoodMix);
    currentMoodMix += dir * Math.min(Math.abs(targetMoodMix - currentMoodMix), dt * 0.45);
    if (currentMoodMix <= 1) H.mixMood('day', 'golden', currentMoodMix);
    else if (currentMoodMix <= 2) H.mixMood('golden', 'dusk', currentMoodMix - 1);
    else H.mixMood('dusk', 'night', currentMoodMix - 2);
  }

  // Ausgeklapptes Papiermühlen-Wasserrad sanft schwingen lassen (Kap. 1)
  const wheel = mechanisms['muehle-rad'];
  if (wheel && !wheel.locked) {
    wheel.pivot.rotation.z = Math.sin(time * 2.4) * 0.14;
  }

  if (finaleFlamePivot && finaleLit) {
    finaleFlamePivot.scale.setScalar((isTenoch ? 1.18 : isAtlantik ? 1.24 : 1.12) + Math.sin(time * 4.5) * 0.04);
  }
  if (H.lampLights?.length) {
    const moodStrength = currentMoodMix <= 1
      ? currentMoodMix * 0.35
      : currentMoodMix <= 2
        ? 0.35 + (currentMoodMix - 1) * 0.65
        : 1.0 + (currentMoodMix - 2) * 0.3;
    for (const l of H.lampLights) {
      const isMainBeacon = isTenoch
        ? (l.position.x > 44 && l.position.z < -19)
        : isAtlantik
          ? (l.position.x < -49 && l.position.z < -26)
          : (l.position.x < -32 && l.position.z < -24);
      const flicker = 0.93 + 0.07 * Math.sin(time * 7.1 + l.position.x);
      if (isMainBeacon) l.intensity = (l.userData.k || 2.2) * (finaleLit ? 6.5 : 0.6 * moodStrength) * flicker;
      else l.intensity = (l.userData.k || 1) * (8.0 * moodStrength) * flicker;
    }
  }

  if (!H.isOpen() || !window.__papercraft?.heroPos) {
    actionWrap.classList.remove('visible');
    boatBtn.style.display = 'none';
    actionBtn.style.display = 'none';
    activeTarget = null;
    nearDock = null;
    return;
  }

  const hp = window.__papercraft.heroPos;

  // Entdeckte Bezirke automatisch für Schnellreise freischalten
  for (const q of QUESTS) {
    if (!visitedDistricts.has(q.id) && q.fastTravelPos) {
      if (Math.hypot(hp.x - q.fastTravelPos[0], hp.z - q.fastTravelPos[1]) < 15.0) {
        visitedDistricts.add(q.id);
      }
    }
  }

  if (boatHandle && H.hero) {
    if (boatMode) {
      H.hero.pivot.position.y = 0.45;
      boatHandle.group.position.set(hp.x, 0.06 + Math.sin(time * 2.5) * 0.04, hp.z);
      boatHandle.group.rotation.y = H.hero.group.rotation.y;
      boatHandle.pivot.rotation.z = Math.sin(time * 2.2) * 0.035;
    } else {
      H.hero.pivot.position.y = 0;
      boatHandle.group.position.set(mooredBoatPos.x, 0.06 + Math.sin(time * 2.0) * 0.04, mooredBoatPos.z);
      boatHandle.group.rotation.y = mooredBoatPos.yaw;
      boatHandle.pivot.rotation.z = Math.sin(time * 1.9) * 0.025;
    }
  }

  const goal = getTrackedGoal();
  const dx = goal.pos[0] - hp.x, dz = goal.pos[1] - hp.z;
  const distM = Math.round(Math.hypot(dx, dz));
  const angleDeg = (Math.atan2(dx, -dz) * 180) / Math.PI - H.view.yaw;
  compassArrow.style.transform = `rotate(${angleDeg.toFixed(1)}deg)`;
  compassLabel.textContent = distM < 4 ? `${goal.title} · Hier!` : `${goal.title} · ${distM}m`;

  if (modalOpen) {
    actionWrap.classList.remove('visible');
    boatBtn.style.display = 'none';
    actionBtn.style.display = 'none';
    return;
  }

  nearDock = null;
  if (boatMode) {
    let bestDockD = Infinity;
    for (const dk of cfg.docks) {
      const dd = Math.hypot(hp.x - dk.boatPos[0], hp.z - dk.boatPos[1]);
      if (dd <= 5.8 && dd < bestDockD) { bestDockD = dd; nearDock = dk; }
    }
  } else {
    let bestDockD = Infinity;
    for (const dk of cfg.docks) {
      const dp = Math.hypot(hp.x - dk.pierPos[0], hp.z - dk.pierPos[1]);
      if (dp <= 5.8 && dp < bestDockD) { bestDockD = dp; nearDock = dk; }
    }
  }

  const showBoatBtn = boatMode || nearDock !== null;
  if (showBoatBtn) {
    boatBtn.style.display = 'flex';
    boatBtnTitle.textContent = boatMode ? (nearDock ? `Anlegen (${nearDock.label})` : `Auf See (${cfg.boatNoun})`) : `Auf ${cfg.boatNoun} steigen`;
    boatBtnSub.textContent = boatMode ? (nearDock ? 'Aussteigen auf Steg' : 'Steuere zum Anleger') : 'Losfahren!';
  } else {
    boatBtn.style.display = 'none';
  }

  let best = null, bestD = Infinity, bestLabel = '', bestSub = '';
  for (const q of QUESTS) {
    const st = currentStepFor(q);
    if (!st) continue;
    const d = Math.hypot(hp.x - st.targetPos[0], hp.z - st.targetPos[1]);
    if (d <= st.radius && d < bestD) {
      best = { id: st.id, pos: st.targetPos, steps: [st] };
      bestD = d;
      bestLabel = st.actionLabel;
      bestSub = q.shortTitle;
    }
  }
  for (const col of COLLECTIBLES) {
    if (foundCollectibles.has(col.id)) continue;
    const ds = Math.hypot(hp.x - col.pos[0], hp.z - col.pos[1]);
    if (ds <= 4.2 && ds < bestD) {
      best = { id: col.id, pos: col.pos, isCollectible: true, collectible: col };
      bestD = ds;
      bestLabel = cfg.collectibleAction;
      bestSub = col.title;
    }
  }
  if (completedQuests.size === QUESTS.length) {
    const dp = Math.hypot(hp.x - cfg.finaleStep.targetPos[0], hp.z - cfg.finaleStep.targetPos[1]);
    if (dp <= cfg.finaleStep.radius && dp < bestD) {
      best = { id: 'finale', pos: cfg.finaleStep.targetPos, isFinale: true };
      bestD = dp;
      bestLabel = cfg.finaleActionLabel(finaleLit);
      bestSub = 'Finale';
    }
  }

  activeTarget = best;
  if (best) {
    actionBtn.style.display = 'flex';
    actionBtn.classList.add('gold');
    actionTitle.textContent = bestLabel;
    actionSub.textContent = bestSub;
  } else {
    actionBtn.style.display = 'none';
  }
  actionWrap.classList.toggle('visible', showBoatBtn || !!best);
});

// Wenn Kapitel 1 bereits in localStorage abgeschlossen wurde, direkt passendes Deko-Banner einblenden
if (royalDecree && decreeGroups[royalDecree.id]) {
  for (const grp of decreeGroups[royalDecree.id]) grp.visible = true;
}

if (flags.TEST || new URLSearchParams(location.search).has('capture')) {
  coverOverlay.classList.add('closed');
  H.start();
  H.setOpen(true);
} else {
  H.start();
}
refreshQuestUI();
