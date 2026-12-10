// Kapitel 2 · 3D-Pop-up-Welt: Lissabon & der Aufbruch über den Atlantik (128×86 Ozeanwelt)
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { prismFold, boxFold, platform, clusterLayout } from 'papercraft/lib/paperkit-3d.js';
import {
  ATLANTIK_ITEMS, NAUTICAL_INSTRUMENTS, ATLANTIK_QUESTS, ATLANTIK_FINALE_STEP,
  ATLANTIK_COVER, ATLANTIK_INTRO, ATLANTIK_CELEBRATION, ATLANTIK_PRINT_NOTES,
} from './atlantik-data.js';
import {
  C, plain, sandstonePrint, woodPrint, timberGablePrint, marketStallPrint,
  azulejoHousePrint, manuelineTowerPrint, shipyardPrint, palmPiece, caravelPiece,
  tainoHutPrint, palmThatchPrint, balustradePiece,
  nauticalInstrumentPiece, shrubPiece, rockPiece, lanternPostPiece, waterSwanPiece,
  npcFigure, itemPiece, bannerPiece, bookCratePiece, sealMarkerPiece,
} from './shared-props.js';

const D = P2.draw2;

const inLissabon = (x, z) => ((x - 44.0) / 15.5) ** 2 + ((z + 8.0) / 24.0) ** 2 < 1;
const inKapInsel = (x, z) => ((x - 42.0) / 11.5) ** 2 + ((z - 26.5) / 7.5) ** 2 < 1;
const inKanaren = (x, z) => ((x - 4.0) / 12.0) ** 2 + ((z - 24.5) / 8.2) ** 2 < 1;
const inSargasso = (x, z) => ((x + 17.0) / 10.5) ** 2 + ((z + 3.0) / 8.0) ** 2 < 1;
const inGuanahani = (x, z) => ((x + 46.0) / 14.5) ** 2 + ((z + 25.0) / 11.5) ** 2 < 1;
const inAnyLand = (x, z) => inLissabon(x, z) || inKapInsel(x, z) || inKanaren(x, z) || inSargasso(x, z) || inGuanahani(x, z);

const islandOutline = (cx, cz, rx, rz, k = 1, n = 34, seed = 0.5) => Array.from({ length: n }, (_, i) => {
  const a = (i / n) * Math.PI * 2;
  const w = 1 + 0.035 * Math.sin(a * 3 + seed) + 0.02 * Math.cos(a * 5);
  return [cx + Math.cos(a) * rx * k * w, cz + Math.sin(a) * rz * k * w];
});

const isNavigableWater = (x, z) => (
  !inAnyLand(x, z)
  && !(x > 27.0 && x < 32.5 && z > 3.2 && z < 6.6)
  && !(x > 13.2 && x < 18.4 && z > 22.8 && z < 26.2)
  && !(x > -9.4 && x < -4.2 && z > -4.6 && z < -1.4)
  && !(x > -35.8 && x < -30.6 && z > -20.1 && z < -16.9)
  && !(x > 40.3 && x < 45.7 && z > 14.0 && z < 20.2)
);

const kapBeaconPiece = () => {
  const [pts, basePaint] = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink('#ede2cb'); D.rect(gg, -0.75, 0, 1.5, 1.4, 0.08);
    gg.fillStyle = ink(C.gold); D.poly(gg, [[-0.65, 1.4], [0.65, 1.4], [0.45, 1.85], [-0.45, 1.85]]);
    gg.fillStyle = ink('#ffd15c', 'print'); D.poly(gg, [[-0.38, 1.85], [0.38, 1.85], [0.16, 2.8], [0, 3.25], [-0.16, 2.8]]);
  }, { w: 1.75, h: 3.4, name: 'kap beacon' });
  const paint = (P) => {
    basePaint(P);
    P.glow((gc, { box }) => {
      gc.globalAlpha = 0.92;
      gc.fillRect(box.x0 + box.w * 0.22, box.y0 + box.h * 0.54, box.w * 0.56, box.h * 0.42);
    });
  };
  return [pts, paint];
};

const harborCranePiece = () => P2.drawnPiece((gg, ink) => {
  gg.fillStyle = ink(C.wood);
  D.rect(gg, -0.85, 0, 1.7, 0.34, 0.05);
  D.rect(gg, -0.2, 0.34, 0.4, 2.85, 0.06);
  D.poly(gg, [[-0.2, 2.75], [1.85, 3.95], [1.7, 4.25], [-0.28, 3.05]]);
  gg.fillStyle = ink(C.timber, 'print');
  D.ell(gg, -0.5, 1.3, 0.48, 0.48);
  gg.fillStyle = ink(C.gold, 'print');
  D.rect(gg, 1.58, 2.25, 0.1, 1.65);
  D.rect(gg, 1.3, 1.8, 0.66, 0.54, 0.06);
}, { w: 3.1, h: 4.4, name: 'harbor crane' });

const brassAstrolabePiece = () => {
  const [pts, basePaint] = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink('#686159'); D.rect(gg, -0.9, 0, 1.8, 0.55, 0.08);
    gg.fillStyle = ink('#d6a034'); D.ell(gg, 0, 2.25, 1.35, 1.35);
    gg.fillStyle = ink('#225870', 'print'); D.ell(gg, 0, 2.25, 0.98, 0.98);
    gg.fillStyle = ink('#ffe496', 'print');
    D.rect(gg, -1.25, 2.2, 2.5, 0.1, 0.03);
    D.rect(gg, -0.06, 0.95, 0.12, 2.6, 0.03);
    D.ell(gg, 0, 3.72, 0.2, 0.2);
  }, { w: 2.9, h: 4.05, name: 'brass astrolabe' });
  const paint = (P) => {
    basePaint(P);
    P.glow((gc, { box }) => {
      gc.globalAlpha = 0.72;
      gc.fillRect(box.x0 + box.w * 0.2, box.y0 + box.h * 0.35, box.w * 0.6, box.h * 0.52);
    });
  };
  return [pts, paint];
};

const giantSeaChartPiece = () => {
  const [pts, basePaint] = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(C.timber); D.rect(gg, -1.75, 0, 3.5, 0.5, 0.07);
    gg.fillStyle = ink('#2d5894'); D.poly(gg, [[-2.05, 0.5], [2.05, 0.5], [1.8, 1.15], [-1.8, 1.15]]);
    gg.fillStyle = ink('#fbf1da', 'print');
    D.poly(gg, [[-1.9, 0.72], [-0.08, 0.58], [-0.08, 2.7], [-1.9, 2.55]]);
    D.poly(gg, [[0.08, 0.58], [1.9, 0.72], [1.9, 2.55], [0.08, 2.7]]);
    // Kompassrose & Westroute
    gg.fillStyle = ink('#2b6980', 'print');
    D.rect(gg, -1.7, 0.85, 1.45, 1.5, 0.05);
    D.rect(gg, 0.25, 0.85, 1.45, 1.5, 0.05);
    gg.fillStyle = ink(C.gold, 'print');
    D.ell(gg, 0.98, 1.6, 0.42, 0.42);
    gg.fillStyle = ink(C.terracotta, 'print');
    D.poly(gg, [[-1.55, 1.55], [-0.45, 1.85], [-0.45, 1.35]]);
  }, { w: 4.3, h: 2.95, name: 'giant sea chart' });
  const paint = (P) => {
    basePaint(P);
    P.glow((gc, { box }) => {
      gc.globalAlpha = 0.84;
      gc.fillRect(box.x0 + box.w * 0.14, box.y0 + box.h * 0.28, box.w * 0.72, box.h * 0.6);
    });
  };
  return [pts, paint];
};

const volcanoRockPiece = (w = 5.4, h = 2.9) => {
  const pts = [];
  for (let s = 0; s <= 18; s++) {
    const a = (Math.PI * s) / 18;
    pts.push([-Math.cos(a) * (w / 2), Math.sin(a) * h]);
  }
  const paint = (P) => {
    P.gradient('#8c8276', '#5c544c', 0.46);
    P.felt(0.45);
    P.marks('tick', { color: '#3b3530', alpha: 0.34, size: 0.07, angle: 0.5 });
    P.innerShade('#2d2824', { alpha: 0.3, blurPx: 8 });
  };
  return [pts, paint];
};

export const ATLANTIK_CONFIG = {
  id: 'atlantik',
  heroAt: [39.5, -19.0],
  boatNoun: 'Karavelle',
  harnessOpts: {
    ground: '#2b6980',
    stock: '#f4ecd8',
    bounds: { x0: -122, x1: 122, z0: -102, z1: 90 },
    view: { pitch: 46, dist: 58, target: [34.0, 1.5, -14.0] },
    focus: [34.0, 1.5, -14.0],
    testView: { dist: 38, target: [38, 1.5, -18] },
    light: { key: '#ffe4be', keyIntensity: 2.95, fill: '#d6e3f0', fillIntensity: 0.98, leak: '#29506a', mapSize: 2048 },
    lens: { focusBand: 0.56, ramp: 0.34, maxBlur: 6.0, depthWeight: 0.0, nearGain: 1.15, farGain: 0.85, sharpen: 0.55, taps: 24, ao: 0.9 },
    walkArea: { x0: -64, x1: 64, z0: -48, z1: 36 },
    camBox: { x0: -51, x1: 51, z0: -38, z1: 28 },
  },
  docks: [
    { id: 'werft', label: 'Werft-Anleger (Lissabon)', pierPos: [29.8, 4.9], boatPos: [25.2, 4.9], landPos: [31.6, 4.9] },
    { id: 'kanaren', label: 'Kanaren-Steg', pierPos: [15.8, 24.5], boatPos: [20.4, 24.5], landPos: [13.8, 24.5] },
    { id: 'sargasso', label: 'Atoll-Steg', pierPos: [-6.8, -3.0], boatPos: [-2.4, -3.0], landPos: [-9.0, -3.0] },
    { id: 'guanahani', label: 'Guanahaní-Bucht', pierPos: [-33.2, -18.5], boatPos: [-28.8, -18.5], landPos: [-35.2, -18.5] },
  ],
  initialBoatPos: { x: 25.2, z: 4.9, yaw: -1.3 },
  isNavigableWater,
  quests: ATLANTIK_QUESTS,
  items: ATLANTIK_ITEMS,
  collectibles: NAUTICAL_INSTRUMENTS,
  collectibleLabel: 'Nautische Instrumente',
  collectibleSingular: 'Nautisches Instrument',
  collectibleAction: 'Instrument bergen',
  collectibleEmptyHint: 'Erkunde Lissabon, Werft, Kap, Kanaren, Kompass-Atoll & Guanahaní!',
  finaleStep: ATLANTIK_FINALE_STEP,
  finaleNavTitle: 'Aussichtsfelsen · Seekarte',
  finaleTrackerTitle: 'Finale · Große Atlantik-Seekarte',
  finaleTrackerLocked: (done, total) => `Schließe alle ${total} Aufgaben ab (${done}/${total})`,
  finaleTrackerReady: 'Klappe auf dem Aussichtsfelsen von Guanahaní die große Seekarte auf!',
  finaleTrackerDone: 'Die große Atlantik-Seekarte erstrahlt!',
  finaleActionLabel: (lit) => (lit ? 'Seekarte ansehen' : 'Seekarte aufklappen!'),
  cover: ATLANTIK_COVER,
  intro: ATLANTIK_INTRO,
  celebration: ATLANTIK_CELEBRATION,
  printNotes: ATLANTIK_PRINT_NOTES,
  lifeAnchors: [[42, -21], [43, 5], [42, 26], [5, 24], [-17, -3], [-45, -24]],

  printGround(H) {
    H.printGround(({ g, ppu, X, Z, rnd, washes, torn, drifts }) => {
      // Tiefer Atlantik mit Farbverläufen
      washes(['#2b6980', '#1d4b63', '#357b91', '#225870', '#3d899d']);

      // Gedruckte Portolan-Rumbenlinien (historisches Seekarten-Netz!)
      const roseCenters = [[-16, 12], [22, -18], [-38, 12]];
      for (const [rx, rz] of roseCenters) {
        g.strokeStyle = 'rgba(244, 232, 200, 0.17)';
        g.lineWidth = 0.08 * ppu;
        for (let i = 0; i < 16; i++) {
          const a = (i / 16) * Math.PI * 2;
          g.beginPath();
          g.moveTo(X(rx), Z(rz));
          g.lineTo(X(rx + Math.cos(a) * 110), Z(rz + Math.sin(a) * 110));
          g.stroke();
        }
        g.beginPath();
        g.arc(X(rx), Z(rz), 4.2 * ppu, 0, Math.PI * 2);
        g.stroke();
      }

      // Wellenlinien & Sargasso-Seegras-Teppiche
      for (let k = 0; k < 340; k++) {
        const x = -110 + rnd() * 220, z = -90 + rnd() * 170;
        if (inAnyLand(x, z)) continue;
        const l = (0.8 + rnd() * 1.6) * ppu, pale = k % 3 !== 0;
        g.strokeStyle = pale ? 'rgba(244, 236, 216, 0.58)' : 'rgba(22, 58, 78, 0.55)';
        g.lineWidth = (pale ? 0.11 : 0.08) * ppu;
        g.beginPath();
        g.moveTo(X(x) - l / 2, Z(z));
        g.quadraticCurveTo(X(x), Z(z) - 0.13 * ppu, X(x) + l / 2, Z(z));
        g.stroke();
      }
      // Sargasso-Algenteppich rund um das Kompass-Atoll
      for (let k = 0; k < 65; k++) {
        const a = rnd() * Math.PI * 2, d = 9 + rnd() * 11;
        const x = -17 + Math.cos(a) * d, z = -3 + Math.sin(a) * d;
        if (inAnyLand(x, z)) continue;
        g.fillStyle = 'rgba(116, 134, 68, 0.36)';
        g.beginPath();
        g.ellipse(X(x), Z(z), (0.6 + rnd() * 0.9) * ppu, (0.25 + rnd() * 0.35) * ppu, rnd() * 3, 0, Math.PI * 2);
        g.fill();
      }

      // 5 Landmassen & Inseln
      const islands = [
        { cx: 44.0, cz: -8.0, rx: 15.5, rz: 24.0, col: '#e2d2b4', inner: '#ede2cb', seed: 0.4 },
        { cx: 42.0, cz: 26.5, rx: 11.5, rz: 7.5, col: '#ded0b6', inner: '#e9dec8', seed: 1.2 },
        { cx: 4.0, cz: 24.5, rx: 12.0, rz: 8.2, col: '#dfd0ae', inner: '#9aa86c', seed: 2.0 },
        { cx: -17.0, cz: -3.0, rx: 10.5, rz: 8.0, col: '#e8d8b5', inner: '#cab88f', seed: 2.7 },
        { cx: -46.0, cz: -25.0, rx: 14.5, rz: 11.5, col: '#e9dab7', inner: '#89a362', seed: 3.4 },
      ];
      for (const isl of islands) {
        torn(islandOutline(isl.cx, isl.cz, isl.rx, isl.rz, 1.07, 36, isl.seed), '#efe2c6');
        torn(islandOutline(isl.cx, isl.cz, isl.rx, isl.rz, 1.0, 36, isl.seed), isl.col, 'rgba(250,242,226,0.58)');
        torn(islandOutline(isl.cx, isl.cz, isl.rx, isl.rz, 0.72, 28, isl.seed + 0.3), P2.rgba(isl.inner, 0.52), 'rgba(0,0,0,0)');
      }

      // Gepflasterte Plätze & Wege auf den Inseln
      for (const [px, pz, rx, rz] of [
        [43.5, -21.5, 8.2, 6.8],
        [42.0, 5.5, 7.6, 6.2],
        [42.0, 26.0, 6.8, 5.0],
        [6.5, 24.5, 6.2, 4.6],
        [-17.0, -3.0, 5.2, 4.0],
        [-45.0, -24.5, 8.2, 6.4],
      ]) {
        torn(islandOutline(px, pz, rx, rz, 1.0, 24, 0.2), P2.rgba(C.plaza, 0.82), 'rgba(250,242,226,0.55)');
      }

      const routes = [
        [[43.5, -22.0], [40.0, -10.0], [42.0, 4.5], [31.5, 4.9]],
        [[42.0, 5.5], [43.0, 15.0], [43.0, 20.0], [42.0, 25.5]],
        [[14.0, 24.5], [6.5, 24.0], [1.0, 25.0]],
        [[-9.0, -3.0], [-16.5, -3.0], [-20.5, -2.5]],
        [[-35.0, -18.5], [-43.0, -23.5], [-51.5, -28.0]],
      ];
      for (const ctrl of routes) {
        const pts = P2.pathLine(ctrl, { step: 0.55 }).pts;
        const L = [], R = [];
        pts.forEach(([x, z], i) => {
          const [ax, az] = pts[Math.max(0, i - 1)], [bx, bz] = pts[Math.min(pts.length - 1, i + 1)];
          const tx = bx - ax, tz = bz - az, n = Math.hypot(tx, tz) || 1;
          L.push([x - (tz / n) * 1.45, z + (tx / n) * 1.45]);
          R.push([x + (tz / n) * 1.45, z - (tx / n) * 1.45]);
        });
        torn([...L, ...R.reverse()], C.path, 'rgba(252,245,228,0.5)');
      }

      drifts((x, y) => {
        if (rnd() < 0.4) {
          g.fillStyle = 'rgba(247, 236, 211, 0.32)';
          g.beginPath(); g.arc(x, y, 1.2 + rnd() * 1.1, 0, Math.PI * 2); g.fill();
        }
      });
    }, { ppu: 14 });
  },

  buildWorld(ctx) {
    const {
      H, walk, popup, LIFE, mechanisms, itemHandles, collectibleHandles,
      markerHandles, decreeGroups, registerHit, setBoatHandle, setFinaleFlame, state,
    } = ctx;
    let rnd = P2.rng(613);
    const between = (a, b) => a + rnd() * (b - a);
    const keepOut = [];
    const mark = (x, z, r) => keepOut.push([x, z, r]);
    const free = (x, z, m = 0) => (
      inAnyLand(x, z)
      && keepOut.every(([hx, hz, r]) => Math.hypot(x - hx, z - hz) > r + m)
    );
    mark(39.5, -19.0, 3.6);

    // ------------------------------------------------------------------
    // Bezirk 1: Hafen Lissabon & Gewürz-Kontor (Nordost)
    // ------------------------------------------------------------------
    {
      for (const [hx, hz, yaw, col, sd, roofMode] of [
        [44.5, -27.2, -0.15, '#2d5894', 101, 'terrace'],
        [51.5, -22.0, -0.35, C.terracotta, 107, 'gable'],
        [36.5, -24.5, 0.25, '#2d5894', 113, 'gable'],
      ]) {
        if (roofMode === 'terrace') {
          // Zweistöckiges Kaufmanns-Kontor mit Dachterrasse, Azulejo-Balustrade & Dachaufsatz
          const kontor = prismFold([[-2.8, 1.9], [2.8, 1.9], [2.8, -1.9], [-2.8, -1.9]], {
            h: 3.7, roof: 'flat', paper: H.paper, seed: sd, center: true,
            paints: { wall: azulejoHousePrint({ stripeCol: col }), roof: plain('#e9dec8') },
            print: H.cardOpts(hx, hz),
          });
          const kTop = kontor.userData.top;
          popup(...balustradePiece(5.2, col), { parent: kTop, z: 1.72, order: 42 });
          const belvedere = boxFold({
            w: 3.0, d: 2.2, wallH: 1.5, roofH: 1.2, paper: H.paper, seed: sd + 3,
            paints: { front: azulejoHousePrint({ stripeCol: col }), gable: sandstonePrint(col), roof: plain(C.terracotta) },
            print: H.cardOpts(hx, hz),
          });
          popup(null, null, { node: belvedere, height: 2.7, parent: kTop, order: 43 });
          const hh = popup(null, null, { node: kontor, height: 6.4, x: hx, z: hz, yaw, solid: 2.8 });
          H.glowing(hh.group);
          LIFE.smokeAt.push([hx, 6.6, hz]);
        } else {
          const house = boxFold({
            w: 5.2, d: 3.6, wallH: 3.5, roofH: 1.9, paper: H.paper, seed: sd,
            paints: { front: azulejoHousePrint({ stripeCol: col }), gable: sandstonePrint(col), roof: plain(C.terracotta) },
            print: H.cardOpts(hx, hz),
          });
          const hh = popup(null, null, { node: house, height: 5.4, x: hx, z: hz, yaw, solid: 2.6 });
          H.glowing(hh.group);
          LIFE.smokeAt.push([hx, 5.6, hz]);
        }
        mark(hx, hz, 4.2);
      }

      popup(...npcFigure('#2d5894', C.gold, 'barett', 'merchant mateus'), { x: 44.0, z: -23.0, yaw: -0.2, scale: 1.18, solid: 0.75 });
      itemHandles.gewuerzliste = popup(...itemPiece('gewuerzliste'), { x: 49.0, z: -20.5, sway: 0.35, scale: 1.15 });
      popup(...bookCratePiece(), { x: 46.8, z: -23.4, yaw: 0.2, scale: 1.1, solid: 0.65 });
      mark(44.5, -22.5, 6.2);
    }

    // ------------------------------------------------------------------
    // Bezirk 2: Königliche Werft, Kartografie & 4 Hafenstege
    // ------------------------------------------------------------------
    {
      const yard = boxFold({
        w: 6.8, d: 4.2, wallH: 3.7, roofH: 2.2, paper: H.paper, seed: 131,
        paints: { front: shipyardPrint(), gable: timberGablePrint({ wallCol: '#e9dec8' }), roof: plain(C.terracotta) },
        print: H.cardOpts(43.8, 0.5),
      });
      const yh = popup(null, null, { node: yard, height: 5.9, x: 43.8, z: 0.5, yaw: -0.1, solid: 3.4 });
      H.glowing(yh.group);

      // Segelmacher-Anbau neben der Königlichen Werft
      const sailLoft = boxFold({
        w: 3.4, d: 2.8, wallH: 2.6, roofH: 1.4, paper: H.paper, seed: 135,
        paints: { front: marketStallPrint('#2d5894'), gable: timberGablePrint(), roof: plain(C.slate) },
        print: H.cardOpts(49.0, 1.4),
      });
      popup(null, null, { node: sailLoft, height: 4.0, x: 49.0, z: 1.4, yaw: -0.1, solid: 1.6 });

      const hDockShip = popup(...caravelPiece('drydock caravel'), { x: 47.5, z: 6.0, yaw: -0.25, scale: 1.35, solid: 1.6 });
      hDockShip.locked = true;
      mechanisms['werft-karavelle'] = hDockShip;

      popup(...npcFigure('#8f3d2e', C.gold, 'cap', 'shipwright vasco'), { x: 43.5, z: 4.5, yaw: -0.2, scale: 1.18, solid: 0.75 });
      itemHandles.portolankarte = popup(...itemPiece('portolankarte'), { x: 38.5, z: 8.8, sway: 0.35, scale: 1.15 });
      mark(43.5, 5.0, 6.5);

      const makePier = (x, z, w, d, seed) => {
        const h = 0.48;
        const posts = (pw, ph) => P2.fromDrawing((gg) => {
          D.rect(gg, -pw / 2, ph - 0.15, pw, 0.15);
          const n = Math.max(2, Math.round(pw / 0.9));
          for (let i = 0; i <= n; i++) D.rect(gg, -pw / 2 + (i * (pw - 0.16)) / n, 0, 0.16, ph);
        }, { w: pw + 0.1, h: ph + 0.05, name: 'pier' });
        const pier = platform({
          w, d, h, paper: H.paper, seed,
          facePts: posts(w, h),
          supportPts: posts(w * 0.9, h).map(([px, py]) => [px, py - h]),
          paints: { face: woodPrint(1, true), deck: woodPrint(10, true), support: woodPrint(1, true) },
          print: H.cardOpts(x, z),
        });
        popup(null, null, { node: pier, height: h, x, z, level: true });
        walk.add(pier);
        mark(x, z, 3.8);
      };

      makePier(29.8, 6.2, 4.8, 2.6, 141);
      makePier(15.8, 25.8, 4.6, 2.6, 149);
      makePier(-6.8, -1.7, 4.6, 2.6, 157);
      makePier(-33.2, -17.2, 4.6, 2.6, 163);

      setBoatHandle(popup(...caravelPiece('player caravel'), { x: 25.2, z: 4.9, yaw: -1.3, scale: 1.28, sway: 0.32 }));
    }

    // ------------------------------------------------------------------
    // Bezirk 3: Kap-Festung & Hafenbrücke (Südost)
    // ------------------------------------------------------------------
    {
      const stoneDeck = (P) => {
        P.gradient(C.limestone, C.sandstone, 0.45);
        P.felt(0.4);
        P.marks('brick', { color: '#9c8660', alpha: 0.38, size: 0.14 });
        P.innerShade('#5b3f20', { alpha: 0.28, blurPx: 5 });
      };
      const archHole = [[[-1.0, 0], [1.0, 0], [0.8, 0.3], [-0.8, 0.3]]];
      const kapBridge = platform({
        w: 4.6, d: 5.4, h: 0.48, paper: H.paper, seed: 173,
        holes: { face: archHole, support: archHole },
        paints: { face: sandstonePrint('#2d5894'), deck: stoneDeck, support: sandstonePrint('#2d5894') },
        print: H.cardOpts(43.0, 19.8),
      });
      popup(null, null, { node: kapBridge, height: 0.48, x: 43.0, z: 19.8, level: true });
      walk.add(kapBridge);
      mark(43.0, 17.5, 3.2);

      // Mehrstufige Manuelinische Kap-Festung nach Vorbild des Torre de Belém
      const torreBase = prismFold([[-2.4, 1.7], [2.4, 1.7], [2.4, -1.7], [-2.4, -1.7]], {
        h: 3.1, roof: 'flat', paper: H.paper, seed: 179, center: true,
        paints: { wall: manuelineTowerPrint(), roof: stoneDeck },
        print: H.cardOpts(46.2, 24.5),
      });
      const tbTop = torreBase.userData.top;
      popup(...balustradePiece(4.5, '#2d5894'), { parent: tbTop, z: 1.52, order: 18 });

      const torreUpper = prismFold([[-1.35, 1.2], [1.35, 1.2], [1.35, -1.2], [-1.35, -1.2]], {
        h: 4.2, roof: 'flat', paper: H.paper, seed: 181, center: true,
        paints: { wall: manuelineTowerPrint(), roof: stoneDeck },
        print: H.cardOpts(46.2, 24.5),
      });
      const tuTop = torreUpper.userData.top;
      popup(...balustradePiece(2.5, '#2d5894'), { parent: tuTop, z: 1.05, order: 20 });
      const cupola = prismFold(P2.shape.ngon(8, 0.85), {
        h: 1.2, roof: 'pyramid', roofH: 1.4, paper: H.paper, seed: 183, center: true,
        paints: { wall: sandstonePrint(C.terracotta), roof: plain(C.terracotta) },
        print: H.cardOpts(46.2, 24.5),
      });
      popup(null, null, { node: cupola, height: 2.6, parent: tuTop, order: 21 });
      popup(null, null, { node: torreUpper, height: 6.8, parent: tbTop, z: -0.15, order: 19 });

      const th = popup(null, null, { node: torreBase, height: 9.8, x: 46.2, z: 24.5, yaw: -0.15, solid: 2.5 });
      H.glowing(th.group);

      const hBeacon = popup(...kapBeaconPiece(), { x: 44.5, z: 28.0, yaw: 0.1, scale: 1.15, solid: 1.1 });
      hBeacon.locked = true;
      H.glowing(hBeacon.group);
      mechanisms['kap-feuer'] = hBeacon;
      H.lamp(44.5, 3.5, 28.0, 1.8, 20);

      popup(...npcFigure('#2c4870', C.gold, 'scholar', 'cartographer pedro'), { x: 39.5, z: 26.0, yaw: 0.2, scale: 1.18, solid: 0.75 });
      mark(42.5, 26.5, 6.2);
    }

    // ------------------------------------------------------------------
    // Bezirk 4: Kanaren-Proviantinsel (Süd-Mitte)
    // ------------------------------------------------------------------
    {
      const hCrane = popup(...harborCranePiece(), { x: 11.2, z: 26.2, yaw: -0.25, scale: 1.05, solid: 1.2 });
      hCrane.locked = true;
      mechanisms['kanaren-kran'] = hCrane;

      popup(...npcFigure('#5d7c49', C.gold, 'hood', 'proviant elena'), { x: 5.5, z: 23.0, yaw: 0.25, scale: 1.18, solid: 0.75 });
      popup(...bookCratePiece(), { x: 8.2, z: 26.4, yaw: 0.15, scale: 1.1, solid: 0.65 });

      for (const [vx, vz, yaw] of [[-1.5, 20.5, 0.25], [2.5, 29.8, -0.2]]) {
        popup(...volcanoRockPiece(5.2, 2.8), { x: vx, z: vz, cross: 'quarter', angle: 120, yaw, solid: 1.8 });
        mark(vx, vz, 3.2);
      }
      mark(6.5, 24.5, 6.0);
    }

    // ------------------------------------------------------------------
    // Bezirk 5: Sargasso-See & Kompass-Atoll (Mitte-West)
    // ------------------------------------------------------------------
    {
      const hAstro = popup(...brassAstrolabePiece(), { x: -20.5, z: -2.5, yaw: 0.15, scale: 1.12, solid: 1.1 });
      hAstro.locked = true;
      H.glowing(hAstro.group);
      mechanisms['sargasso-astrolabium'] = hAstro;
      H.lamp(-20.5, 3.0, -2.5, 1.5, 18);

      popup(...npcFigure('#b3543a', C.gold, 'barett', 'helmsman miguel'), { x: -16.0, z: -3.5, yaw: 0.2, scale: 1.18, solid: 0.75 });
      mark(-17.5, -3.0, 5.8);
    }

    // ------------------------------------------------------------------
    // Bezirk 6 & Finale: Insel Guanahaní (Taíno-Dorf & Große Seekarte)
    // ------------------------------------------------------------------
    {
      for (const [tx, tz, yaw, sd, rad, hWall, hRoof] of [
        [-47.5, -19.5, 0.25, 211, 2.35, 2.3, 1.9],
        [-40.5, -28.5, -0.2, 217, 2.85, 2.7, 2.4], // Größere Rats-Maloca
        [-52.0, -22.5, 0.35, 223, 2.15, 2.1, 1.7],
      ]) {
        const bohio = prismFold(P2.shape.ngon(10, rad), {
          h: hWall, roof: 'pyramid', roofH: hRoof, paper: H.paper, seed: sd, center: true,
          paints: { wall: tainoHutPrint(), roof: palmThatchPrint() },
          print: H.cardOpts(tx, tz),
        });
        const bh = popup(null, null, { node: bohio, height: hWall + hRoof, x: tx, z: tz, yaw, solid: rad * 0.95 });
        H.glowing(bh.group);
        LIFE.smokeAt.push([tx, hWall + hRoof + 0.2, tz]);
        mark(tx, tz, 3.8);
      }

      popup(...npcFigure('#d6a034', C.terracotta, 'cap', 'elder anacaona'), { x: -45.0, z: -24.0, yaw: 0.28, scale: 1.18, solid: 0.75 });
      mark(-45.0, -24.0, 4.5);

      // Finale: Große Seekarte auf dem Aussichtsfelsen von Guanahaní
      const chartH = popup(...giantSeaChartPiece(), { x: -52.0, z: -28.5, yaw: 0.2, scale: 1.28, solid: 1.6 });
      chartH.locked = !state.finaleLitInit;
      H.glowing(chartH.group);
      ctx.setFinaleFlame(chartH.pivot);
      ctx.setFinaleMechanism(chartH);
      H.lamp(-52.0, 3.8, -28.5, 2.4, 26);
      mark(-52.0, -28.5, 4.8);

      // Entscheidungs-Deko am Strand von Guanahaní
      decreeGroups.exchange = [];
      decreeGroups.mapping = [];
      decreeGroups.warning = [];
      for (const [bx, bz] of [[-41.5, -21.5], [-43.2, -20.5]]) {
        const cr = popup(...bookCratePiece(), { x: bx, z: bz, yaw: 0.2, scale: 1.15 });
        cr.group.visible = false; decreeGroups.exchange.push(cr.group);
      }
      for (const [bx, bz] of [[-41.5, -21.5], [-49.5, -26.5]]) {
        const bn = popup(...bannerPiece('#2d5894'), { x: bx, z: bz, yaw: -0.15, scale: 1.15, sway: 0.8 });
        bn.group.visible = false; decreeGroups.mapping.push(bn.group);
      }
      for (const [bx, bz] of [[-41.5, -21.5], [-47.5, -25.5]]) {
        const bn = popup(...bannerPiece(C.gold), { x: bx, z: bz, yaw: 0.15, scale: 1.15, sway: 0.8 });
        bn.group.visible = false; decreeGroups.warning.push(bn.group);
      }
    }

    // ------------------------------------------------------------------
    // Hafenlaternen auf allen 5 Landmassen
    // ------------------------------------------------------------------
    for (const [lx, lz, pow] of [
      [41.5, -20.0, 1.2], [35.0, 2.5, 1.1], [41.0, 22.5, 1.2],
      [11.5, 23.0, 1.1], [-12.0, -3.5, 1.2], [-38.0, -21.5, 1.2],
    ]) {
      const lp = popup(...lanternPostPiece(), { x: lx, z: lz, cross: true, scale: 1.1, solid: 0.45 });
      H.glowing(lp.group);
      H.lamp(lx, 2.4, lz, pow, 16);
      mark(lx, lz, 1.4);
    }

    // ------------------------------------------------------------------
    // 8 Versteckte Nautische Instrumente
    // ------------------------------------------------------------------
    for (const inst of NAUTICAL_INSTRUMENTS) {
      const [iPts, iPaint] = nauticalInstrumentPiece(inst.symbol);
      const ih = popup(iPts, iPaint, { x: inst.pos[0], z: inst.pos[1], cross: true, sway: 0.45, scale: 1.08 });
      H.glowing(ih.group);
      collectibleHandles[inst.id] = ih;
      registerHit({ id: inst.id, pos: inst.pos, approach: inst.approach, radius: 4.0, isCollectible: true, collectible: inst });
      mark(inst.pos[0], inst.pos[1], 1.8);
    }

    // Wasser-Kollision (alles außerhalb der 5 Inseln – Brücke & Piers liegen als Platforms darüber)
    walk.block((x, z) => !inAnyLand(x, z));

    // Seevögel auf dem Atlantik
    for (const [x, z, yaw, sc] of [[24.0, -14.0, 0.35, 1.0], [22.0, 14.0, -0.4, 0.95], [-10.0, 14.0, 0.3, 0.95], [-34.0, -6.0, -0.35, 0.95]]) {
      const bird = popup(...waterSwanPiece(), { x, z, yaw, scale: sc });
      LIFE.floaters.push([bird, 0.48]);
    }

    // Quest-Marker über den Bezirksstarts
    const [mPts, mPaint] = sealMarkerPiece();
    const sharedMarkerMat = H.printed(mPts, mPaint);
    for (const q of ATLANTIK_QUESTS) {
      const first = q.steps[0];
      markerHandles[q.id] = popup(mPts, null, {
        materials: sharedMarkerMat,
        x: first.approach[0] + 0.9, z: first.approach[1] - 0.6,
        scale: 0.88, sway: 0.85,
      });
    }

    // ------------------------------------------------------------------
    // Palmen, Felsen & Tropen-Büsche via Shared Materials (H.printed)
    // ------------------------------------------------------------------
    const stampPool = (makeFn, count, { cross = false } = {}) => Array.from({ length: count }, () => {
      const [pts, paint] = makeFn();
      return { pts, materials: H.printed(pts, paint, { cross, res: 0.78 }) };
    });
    const palmPool = stampPool(() => palmPiece(7.8), 3, { cross: true });
    const shrubPool = stampPool(() => shrubPiece(rnd, 2.8), 3);
    const rockPool = stampPool(() => rockPiece(rnd, 2.7), 3);
    const pick = (pool) => pool[Math.floor(rnd() * pool.length)];

    for (const [px, pz] of [
      [35, -16], [51, -12], [51, 2], [35, 10],
      [35, 28], [49, 28], [2, 20], [11, 29], [-4, 26],
      [-12, 2], [-22, -6], [-37, -15], [-46, -32], [-56, -24], [-40, -32],
    ]) {
      if (!free(px, pz, 1.0)) continue;
      const v = pick(palmPool);
      popup(v.pts, null, {
        materials: v.materials, x: px, z: pz, cross: true,
        scale: between(0.86, 1.12), sway: 0.72, solid: 0.75,
      });
      mark(px, pz, 2.8);
    }

    rnd = P2.rng(907);
    const KINDS = [
      { pool: shrubPool, sway: 0.58, cross: false },
      { pool: rockPool, sway: 0, cross: false },
      { pool: palmPool, sway: 0.68, cross: true },
    ];
    for (let gz = -36; gz <= 32; gz += 5.8) {
      for (let gx = -58; gx <= 56; gx += 6.0) {
        const x = gx + (rnd() - 0.5) * 3.0, z = gz + (rnd() - 0.5) * 3.0;
        if (!H.inReach(x, z, 0.05, 3) || !free(x, z, 1.0)) continue;
        if (rnd() < 0.45) {
          const subset = KINDS.slice().sort(() => rnd() - 0.5).slice(0, 2);
          clusterLayout(x, z, { n: subset.length, size: 4.4, seed: Math.round(x * 11 + z * 7) & 1023 }).forEach((c, i) => {
            if (!free(c.x, c.z, 0.35)) return;
            const spec = subset[i], v = pick(spec.pool);
            popup(v.pts, null, {
              materials: v.materials, x: c.x, z: c.z,
              yaw: spec.cross ? null : c.yaw, cross: spec.cross,
              scale: c.scale * 0.9, sway: spec.sway,
            });
          });
        }
      }
    }
  },
};
