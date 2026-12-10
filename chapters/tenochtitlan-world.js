// Kapitel 3 · 3D-Pop-up-Welt: Tenochtitlán & zwei Welten (128×86 Texcoco-See-Welt)
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { prismFold, boxFold, platform, clusterLayout } from 'papercraft/lib/paperkit-3d.js';
import {
  TENOCHTITLAN_ITEMS, JADE_SEALS, TENOCHTITLAN_QUESTS, TENOCHTITLAN_FINALE_STEP,
  TENOCHTITLAN_COVER, TENOCHTITLAN_INTRO, TENOCHTITLAN_CELEBRATION, TENOCHTITLAN_PRINT_NOTES,
} from './tenochtitlan-data.js';
import {
  C, plain, sandstonePrint, woodPrint,
  aztecStuccoPrint, aztecAwningPrint, balustradePiece, roofFinialPiece,
  aztecCanoePiece, maizeCropPiece, jadeSealPiece,
  palmPiece, cypressTreePiece, shrubPiece, rockPiece, lanternPostPiece, waterSwanPiece,
  npcFigure, itemPiece, bannerPiece, bookCratePiece, sealMarkerPiece,
} from './shared-props.js';

const D = P2.draw2;

const inSuedUfer = (x, z) => ((x - 2.0) / 14.0) ** 2 + ((z - 26.5) / 8.0) ** 2 < 1;
const inChinampas = (x, z) => ((x + 38.0) / 16.5) ** 2 + ((z - 19.0) / 10.5) ** 2 < 1;
const inMarkt = (x, z) => ((x + 40.0) / 15.5) ** 2 + ((z + 14.0) / 12.5) ** 2 < 1;
const inTenochtitlan = (x, z) => (x / 22.5) ** 2 + ((z + 12.0) / 25.5) ** 2 < 1;
const inOstInsel = (x, z) => ((x - 44.0) / 14.5) ** 2 + ((z + 14.0) / 15.0) ** 2 < 1;
const inAnyLand = (x, z) => (
  inSuedUfer(x, z) || inChinampas(x, z) || inMarkt(x, z) || inTenochtitlan(x, z) || inOstInsel(x, z)
);

const islandOutline = (cx, cz, rx, rz, k = 1, n = 34, seed = 0.5) => Array.from({ length: n }, (_, i) => {
  const a = (i / n) * Math.PI * 2;
  const w = 1 + 0.03 * Math.sin(a * 4 + seed) + 0.02 * Math.cos(a * 5);
  return [cx + Math.cos(a) * rx * k * w, cz + Math.sin(a) * rz * k * w];
});

const isNavigableWater = (x, z) => (
  x > -59 && x < 59 && z > -43 && z < 34
  && !inAnyLand(x, z)
  && !(x > -0.8 && x < 4.8 && z > 11.2 && z < 19.8)
  && !(x > -26.5 && x < -19.5 && z > -14.2 && z < -9.8)
  && !(x > 20.7 && x < 31.7 && z > -16.4 && z < -11.8)
);

const chinampaSluicePiece = () => P2.drawnPiece((gg, ink) => {
  gg.fillStyle = ink(C.limestone);
  D.rect(gg, -1.25, 0, 0.36, 2.45, 0.04);
  D.rect(gg, 0.89, 0, 0.36, 2.45, 0.04);
  gg.fillStyle = ink(C.terracotta);
  D.rect(gg, -1.35, 2.15, 2.7, 0.36, 0.04);
  gg.fillStyle = ink(C.wood, 'print');
  D.rect(gg, -0.88, 0.35, 1.76, 1.55, 0.04);
  gg.fillStyle = ink('#2a7882', 'print');
  D.rect(gg, -0.78, 0.05, 1.56, 0.38, 0.03);
  gg.fillStyle = ink(C.gold, 'print');
  D.ell(gg, 0, 1.25, 0.36, 0.36);
}, { w: 2.9, h: 2.7, name: 'chinampa sluice' });

const sunStonePiece = () => {
  const [pts, basePaint] = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink('#c8b896');
    D.poly(gg, [[-1.35, 0], [1.35, 0], [1.25, 0.72], [-1.25, 0.72]]);
    gg.fillStyle = ink('#2a7882', 'print');
    D.rect(gg, -1.1, 0.14, 2.2, 0.22, 0.03);
    gg.fillStyle = ink('#d6c39c');
    D.ell(gg, 0, 1.95, 1.55, 1.55);
    gg.fillStyle = ink('#c6af82', 'print');
    D.ell(gg, 0, 1.95, 1.25, 1.25);
    gg.fillStyle = ink(C.terracotta, 'print');
    D.ell(gg, 0, 1.95, 0.9, 0.9);
    gg.fillStyle = ink(C.gold, 'print');
    D.ell(gg, 0, 1.95, 0.52, 0.52);
    gg.fillStyle = ink('#4c3818', 'print');
    D.ell(gg, 0, 1.95, 0.14, 0.14);
  }, { w: 3.3, h: 3.6, name: 'aztec sun stone' });
  const paint = (P) => {
    basePaint(P);
    P.glow((gc, { box }) => {
      gc.globalAlpha = 0.8;
      gc.fillRect(box.x0 + box.w * 0.34, box.y0 + box.h * 0.38, box.w * 0.32, box.h * 0.32);
    });
  };
  return [pts, paint];
};

const templeBrazierPiece = () => {
  const [pts, basePaint] = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(C.limestone);
    D.poly(gg, [[-1.32, 0], [1.32, 0], [1.08, 0.65], [-1.08, 0.65]]);
    gg.fillStyle = ink(C.terracotta);
    D.poly(gg, [[-0.95, 0.65], [0.95, 0.65], [0.82, 1.22], [-0.82, 1.22]]);
    gg.fillStyle = ink(C.gold, 'print');
    D.ell(gg, 0, 0.94, 0.24, 0.24);
    gg.fillStyle = ink('#eb8c32', 'print');
    D.poly(gg, [[-0.55, 1.22], [0.55, 1.22], [0.22, 2.18], [0, 2.45], [-0.22, 2.18]]);
    gg.fillStyle = ink('#fce588', 'print');
    D.poly(gg, [[-0.25, 1.26], [0.25, 1.26], [0, 1.95]]);
  }, { w: 2.8, h: 2.6, name: 'temple brazier' });
  const paint = (P) => {
    basePaint(P);
    P.glow((gc, { box }) => {
      gc.globalAlpha = 0.92;
      gc.fillRect(box.x0 + box.w * 0.28, box.y0 + box.h * 0.48, box.w * 0.44, box.h * 0.44);
    });
  };
  return [pts, paint];
};

const worldChronicleStelePiece = () => {
  const [pts, basePaint] = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink('#cec1a5');
    D.poly(gg, [[-2.38, 0], [2.38, 0], [2.15, 0.92], [-2.15, 0.92]]);
    gg.fillStyle = ink('#2a7882', 'print');
    D.rect(gg, -1.8, 0.22, 3.6, 0.28, 0.04);
    gg.fillStyle = ink('#f3ebd8');
    D.poly(gg, [[-1.72, 0.92], [1.72, 0.92], [1.65, 4.3], [0, 5.15], [-1.65, 4.3]]);
    gg.fillStyle = ink('#2c4870', 'print');
    D.rect(gg, -1.35, 1.25, 2.7, 2.85, 0.08);
    gg.fillStyle = ink('#6b9464', 'print');
    D.ell(gg, -0.58, 2.85, 0.54, 0.54);
    gg.fillStyle = ink('#c87a42', 'print');
    D.ell(gg, 0.58, 2.85, 0.54, 0.54);
    gg.fillStyle = ink(C.gold, 'print');
    D.rect(gg, -0.58, 2.81, 1.16, 0.08);
    D.ell(gg, 0, 4.45, 0.42, 0.42);
    gg.fillStyle = ink('#efe3c6', 'print');
    D.rect(gg, -1.1, 1.48, 2.2, 0.5, 0.04);
  }, { w: 4.9, h: 5.3, name: 'world chronicle stele' });
  const paint = (P) => {
    basePaint(P);
    P.glow((gc, { box }) => {
      gc.globalAlpha = 0.85;
      gc.fillRect(box.x0 + box.w * 0.22, box.y0 + box.h * 0.28, box.w * 0.56, box.h * 0.56);
    });
  };
  return [pts, paint];
};

export const TENOCHTITLAN_CONFIG = {
  id: 'tenochtitlan',
  heroAt: [2.0, 29.0],
  boatNoun: 'Azteken-Kanu',
  harnessOpts: {
    ground: '#336c76',
    stock: '#f4ecd8',
    bounds: { x0: -122, x1: 122, z0: -102, z1: 90 },
    view: { pitch: 46, dist: 58, target: [2.0, 1.5, 16.0] },
    focus: [2.0, 1.5, 16.0],
    testView: { dist: 38, target: [0, 1.5, -18] },
    light: { key: '#ffe6c0', keyIntensity: 3.0, fill: '#d8e7e4', fillIntensity: 0.96, leak: '#28565e', mapSize: 2048 },
    lens: { focusBand: 0.56, ramp: 0.34, maxBlur: 6.0, depthWeight: 0.0, nearGain: 1.15, farGain: 0.85, sharpen: 0.55, taps: 24, ao: 0.9 },
    walkArea: { x0: -64, x1: 64, z0: -48, z1: 36 },
    camBox: { x0: -51, x1: 51, z0: -38, z1: 28 },
  },
  docks: [
    { id: 'suedufer', label: 'Südufer West-Anleger', pierPos: [-8.5, 22.0], boatPos: [-13.2, 21.8], landPos: [-6.8, 23.6] },
    { id: 'chinampas', label: 'Chinampas-Anleger', pierPos: [-22.8, 17.5], boatPos: [-18.0, 18.5], landPos: [-25.5, 18.5] },
    { id: 'markt', label: 'Markt Tlatelolco-Anleger', pierPos: [-34.0, -5.5], boatPos: [-33.2, -1.8], landPos: [-34.5, -6.2] },
    { id: 'calmecac', label: 'Calmecac Ost-Anleger', pierPos: [18.5, -5.5], boatPos: [23.2, -4.5], landPos: [16.5, -4.5] },
    { id: 'ostinsel', label: 'Ost-Insel-Anleger', pierPos: [33.8, -7.5], boatPos: [28.8, -6.5], landPos: [35.5, -6.8] },
  ],
  initialBoatPos: { x: -13.2, z: 21.8, yaw: 0.25 },
  isNavigableWater,
  quests: TENOCHTITLAN_QUESTS,
  items: TENOCHTITLAN_ITEMS,
  collectibles: JADE_SEALS,
  collectibleLabel: 'Jade-Siegel',
  collectibleSingular: 'Jade-Siegel',
  collectibleAction: 'Jade-Siegel bergen',
  collectibleEmptyHint: 'Erkunde Südufer, Chinampas, Tlatelolco, Calmecac, Templo Mayor & Ost-Insel!',
  finaleStep: TENOCHTITLAN_FINALE_STEP,
  finaleNavTitle: 'Ost-Insel · Weltchronik',
  finaleTrackerTitle: 'Finale · Weltchronik-Stele',
  finaleTrackerLocked: (done, total) => `Schließe alle ${total} Aufgaben ab (${done}/${total})`,
  finaleTrackerReady: 'Entfalte auf der Ost-Insel die Weltchronik-Stele!',
  finaleTrackerDone: 'Die Weltchronik-Stele der zwei Welten erstrahlt!',
  finaleActionLabel: (lit) => (lit ? 'Weltchronik ansehen' : 'Weltchronik entfalten!'),
  cover: TENOCHTITLAN_COVER,
  intro: TENOCHTITLAN_INTRO,
  celebration: TENOCHTITLAN_CELEBRATION,
  printNotes: TENOCHTITLAN_PRINT_NOTES,
  lifeAnchors: [[2, 24], [-38, 18], [-40, -14], [12, 2], [0, -21], [44, -18]],

  printGround(H) {
    H.printGround(({ g, ppu, X, Z, rnd, washes, torn, drifts, water }) => {
      washes(['#2f6d76', '#44848c', '#255c64', '#397b84']);

      // Texcoco-See (füllt den begehbaren Rahmen komplett vor den Inseln)
      water(
        [[-64, -48], [64, -48], [64, 36], [-64, 36]],
        {
          colors: ['#56949b', '#2c646d'],
          rim: '#c7b896',
          edge: 'cut',
          flow: 0.15,
          markColor: 'rgba(235,248,248,0.42)',
          density: 0.72,
        },
      );

      // Fünf Inseln / Uferbereiche (flache Vulkanerde, Kalkstein-Plazas & Schilfufer)
      const landSpecs = [
        [2.0, 26.5, 14.0, 8.0, '#729258', '#617f48', 0.3],
        [-38.0, 19.0, 16.5, 10.5, '#688f4c', '#577b3d', 1.1],
        [-40.0, -14.0, 15.5, 12.5, '#cfc09d', '#b8a57f', 2.0],
        [0.0, -12.0, 22.5, 25.5, '#d6c8a8', '#c3b28c', 2.8],
        [44.0, -14.0, 14.5, 15.0, '#8ba168', '#758b55', 3.6],
      ];
      for (const [cx, cz, rx, rz, cBase, cCore, sd] of landSpecs) {
        torn(islandOutline(cx, cz, rx * 1.07, rz * 1.07, 1, 34, sd), '#d2be96', 'rgba(248,240,220,0.45)');
        torn(islandOutline(cx, cz, rx, rz, 1, 34, sd), cBase);
        torn(islandOutline(cx, cz, rx * 0.72, rz * 0.72, 1, 28, sd + 1), cCore);
      }

      // Chinampas-Kanäle (dekorative Wassergräben zwischen den Beet-Inseln im Südwesten)
      for (const czCanal of [13.5, 18.2, 23.0]) {
        g.fillStyle = '#4f8f96';
        g.fillRect(X(-48.5), Z(czCanal - 0.55), 20.5 * ppu, 1.1 * ppu);
        g.strokeStyle = 'rgba(232,246,244,0.45)';
        g.lineWidth = 0.08 * ppu;
        g.strokeRect(X(-48.5), Z(czCanal - 0.55), 20.5 * ppu, 1.1 * ppu);
      }

      // Heiliger Bezirk & Tlatelolco Kalkstein-Pflaster
      g.fillStyle = 'rgba(225, 212, 182, 0.72)';
      g.fillRect(X(-14.5), Z(-30.5), 29.0 * ppu, 33.0 * ppu);
      g.strokeStyle = '#9c8a66';
      g.lineWidth = 0.14 * ppu;
      g.strokeRect(X(-14.5), Z(-30.5), 29.0 * ppu, 33.0 * ppu);

      // Dammstraßen & Verbindungswege
      const roads = [
        [[2.0, 32.0], [2.0, 19.0]],
        [[-7.5, 23.2], [2.0, 26.5], [10.0, 25.0]],
        [[-38.0, 19.0], [-25.5, 18.5]],
        [[-46.0, -14.0], [-36.0, -14.0], [-25.0, -12.0]],
        [[-20.5, -12.0], [0.0, -9.5], [13.5, 2.5]],
        [[0.0, -9.5], [0.0, 11.5]],
        [[0.0, -13.5], [20.5, -14.0]],
        [[31.5, -14.0], [44.0, -15.5], [47.5, -21.5]],
      ];
      for (const ctrl of roads) {
        const pts = P2.pathLine(ctrl, { step: 0.55 }).pts;
        const L = [], R = [];
        pts.forEach(([x, z], i) => {
          const [ax, az] = pts[Math.max(0, i - 1)], [bx, bz] = pts[Math.min(pts.length - 1, i + 1)];
          const tx = bx - ax, tz = bz - az, n = Math.hypot(tx, tz) || 1;
          L.push([x - (tz / n) * 1.45, z + (tx / n) * 1.45]);
          R.push([x + (tz / n) * 1.45, z - (tx / n) * 1.45]);
        });
        torn([...L, ...R.reverse()], '#dfd1b4', 'rgba(255,248,232,0.52)');
      }

      drifts((x, y) => {
        if (rnd() < 0.45) {
          g.fillStyle = 'rgba(240, 229, 200, 0.25)';
          g.beginPath(); g.arc(x, y, 1.1 + rnd() * 1.1, 0, Math.PI * 2); g.fill();
        }
      });
    }, { ppu: 14 });
  },

  buildWorld(ctx) {
    const {
      H, walk, popup, LIFE, mechanisms, itemHandles, collectibleHandles,
      markerHandles, decreeGroups, registerHit, setBoatHandle, setFinaleFlame, state,
    } = ctx;
    let rnd = P2.rng(709);
    const between = (a, b) => a + rnd() * (b - a);
    const keepOut = [];
    const mark = (x, z, r) => keepOut.push([x, z, r]);
    const free = (x, z, m = 0) => (
      inAnyLand(x, z)
      && keepOut.every(([hx, hz, r]) => Math.hypot(x - hx, z - hz) > r + m)
    );
    mark(2.0, 29.0, 3.6);

    const stoneDeck = (P) => {
      P.gradient('#dcd0b4', '#c5b38d', 0.45);
      P.felt(0.4);
      P.marks('brick', { color: '#9c8964', alpha: 0.42, size: 0.14 });
      P.innerShade('#4c3d28', { alpha: 0.3, blurPx: 5 });
    };

    // ------------------------------------------------------------------
    // Bezirk 1: Südufer, See-Tor & ausklappbare Süd-Zugbrücke
    // ------------------------------------------------------------------
    {
      // Damm-Wachturm mit Dachterrasse & Aztekischer Zinnenbalustrade
      const gateTower = prismFold([[-2.4, 1.6], [2.4, 1.6], [2.4, -1.6], [-2.4, -1.6]], {
        h: 3.4, roof: 'flat', paper: H.paper, seed: 103, center: true,
        paints: { wall: aztecStuccoPrint(C.terracotta), roof: stoneDeck },
        print: H.cardOpts(7.2, 22.8),
      });
      const gtTop = gateTower.userData.top;
      popup(...balustradePiece(4.4, C.terracotta), { parent: gtTop, z: 1.4, order: 18 });
      const upperGate = boxFold({
        w: 2.8, d: 2.0, wallH: 1.8, roofH: 1.0, paper: H.paper, seed: 105,
        paints: { front: aztecStuccoPrint('#2a7882'), gable: sandstonePrint(C.terracotta), roof: plain(C.terracotta) },
        print: H.cardOpts(7.2, 22.8),
      });
      popup(null, null, { node: upperGate, height: 2.8, parent: gtTop, order: 19 });
      const gh = popup(null, null, { node: gateTower, height: 6.2, x: 7.2, z: 22.8, yaw: -0.15, solid: 2.5 });
      H.glowing(gh.group);

      popup(...npcFigure('#d69e36', C.terracotta, 'aztec', 'torwaechterin xochitl'), { x: 4.2, z: 23.8, yaw: -0.2, scale: 1.18, solid: 0.75 });
      itemHandles.kakaobohnen = popup(...itemPiece('kakaobohnen'), { x: -2.8, z: 25.4, sway: 0.35, scale: 1.15 });
      popup(...bookCratePiece(), { x: 9.8, z: 24.5, yaw: 0.25, scale: 1.1, solid: 0.65 });

      // Ausklappbare Süd-Zugbrücke (x: 2.0, z: 11.4..19.6)
      const archS = [[[-1.3, 0], [-0.2, 0], [-0.35, 0.3], [-1.15, 0.3]], [[0.2, 0], [1.3, 0], [1.15, 0.3], [0.35, 0.3]]];
      const suedBridge = platform({
        w: 4.8, d: 8.2, h: 0.48, paper: H.paper, seed: 113,
        holes: { face: archS, support: archS },
        paints: { face: woodPrint(1, true), deck: woodPrint(12, true), support: sandstonePrint(C.terracotta) },
        print: H.cardOpts(2.0, 19.6),
      });
      const origSWalk = suedBridge.userData.walk;
      suedBridge.userData.walk = {
        frame: origSWalk.frame,
        heightAt: (x, z) => (state.bridgeOpen ? origSWalk.heightAt(x, z) : null),
      };
      const sbH = popup(null, null, { node: suedBridge, height: 0.48, x: 2.0, z: 19.6, level: true });
      sbH.locked = !state.bridgeOpen;
      mechanisms['sued-zugbruecke'] = sbH;
      walk.add(suedBridge);
      mark(5.5, 24.0, 6.2);
    }

    // ------------------------------------------------------------------
    // Bezirk 2: Schwimmende Chinampas & 5 Kanu-Anleger
    // ------------------------------------------------------------------
    {
      const makePier = (x, z, w, d, seed) => {
        const h = 0.46;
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
        mark(x, z, 3.6);
      };

      makePier(-8.5, 23.2, 4.4, 2.5, 131);
      makePier(-22.8, 18.5, 4.4, 2.5, 137);
      makePier(-34.0, -4.5, 4.4, 2.5, 141);
      makePier(18.5, -4.5, 4.4, 2.5, 149);
      makePier(33.8, -6.5, 4.4, 2.5, 157);

      setBoatHandle(popup(...aztecCanoePiece(), { x: -13.2, z: 21.8, yaw: 0.25, scale: 1.32, sway: 0.35 }));

      // Nezahualcóyotl-Schleuse auf den Chinampas
      const hSluice = popup(...chinampaSluicePiece(), { x: -38.5, z: 19.8, yaw: 0.12, scale: 1.18, solid: 1.2 });
      hSluice.locked = true;
      mechanisms['chinampa-schleuse'] = hSluice;

      // Gärtner-Schilfhütte am Rand der Chinampas
      const gardenHut = boxFold({
        w: 4.0, d: 3.0, wallH: 2.3, roofH: 1.5, paper: H.paper, seed: 163,
        paints: { front: aztecStuccoPrint('#5a8646'), gable: sandstonePrint('#5a8646'), roof: plain('#b38b4e') },
        print: H.cardOpts(-45.5, 14.5),
      });
      popup(null, null, { node: gardenHut, height: 3.8, x: -45.5, z: 14.5, yaw: 0.22, solid: 2.0 });

      popup(...npcFigure('#4a7b44', C.gold, 'aztec', 'gaertner tonalli'), { x: -42.5, z: 18.2, yaw: 0.18, scale: 1.18, solid: 0.75 });
      mark(-40.5, 18.5, 6.2);
    }

    // ------------------------------------------------------------------
    // Bezirk 3: Großer Markt von Tlatelolco & Permanente Marktbrücke
    // ------------------------------------------------------------------
    {
      const marktBridge = platform({
        w: 6.5, d: 4.0, h: 0.48, paper: H.paper, seed: 173,
        paints: { face: sandstonePrint(C.terracotta), deck: stoneDeck, support: sandstonePrint(C.terracotta) },
        print: H.cardOpts(-23.1, -10.0),
      });
      popup(null, null, { node: marktBridge, height: 0.48, x: -23.1, z: -10.0, level: true });
      walk.add(marktBridge);
      mark(-23.1, -12.0, 3.8);

      // Vier gestreifte aztekische Marktstände auf Tlatelolco
      for (const [mx, mz, yaw, col, sd] of [
        [-32.5, -20.5, 0.28, '#2a7882', 181],
        [-41.5, -18.5, 0.08, C.terracotta, 187],
        [-48.5, -12.0, 0.35, '#d69e36', 193],
        [-36.5, -8.5, -0.25, '#6a468c', 197],
      ]) {
        const stall = boxFold({
          w: 4.4, d: 3.0, wallH: 2.5, roofH: 1.3, paper: H.paper, seed: sd,
          paints: { front: aztecAwningPrint(col), gable: sandstonePrint(col), roof: plain(col) },
          print: H.cardOpts(mx, mz),
        });
        const sh = popup(null, null, { node: stall, height: 3.8, x: mx, z: mz, yaw, solid: 2.1 });
        H.glowing(sh.group);
        mark(mx, mz, 3.4);
      }

      // Markt-Richterhaus mit Balustrade
      const courtHouse = prismFold([[-2.3, 1.5], [2.3, 1.5], [2.3, -1.5], [-2.3, -1.5]], {
        h: 3.4, roof: 'flat', paper: H.paper, seed: 201, center: true,
        paints: { wall: aztecStuccoPrint(C.terracotta, { variant: 'temple' }), roof: stoneDeck },
        print: H.cardOpts(-44.0, -23.5),
      });
      popup(...balustradePiece(4.3, C.terracotta), { parent: courtHouse.userData.top, z: 1.32, order: 28 });
      const ch = popup(null, null, { node: courtHouse, height: 4.2, x: -44.0, z: -23.5, yaw: 0.1, solid: 2.3 });
      H.glowing(ch.group);

      popup(...npcFigure('#a43e2d', C.gold, 'aztec', 'kauffrau tzitzitlini'), { x: -44.0, z: -10.5, yaw: 0.22, scale: 1.18, solid: 0.75 });
      itemHandles.amatepapier = popup(...itemPiece('amatepapier'), { x: -32.5, z: -18.5, sway: 0.35, scale: 1.15 });
      popup(...bookCratePiece(), { x: -39.5, z: -13.2, yaw: -0.2, scale: 1.1, solid: 0.65 });
      mark(-41.0, -14.0, 5.5);
    }

    // ------------------------------------------------------------------
    // Bezirk 4: Calmecac-Schule, Haus der Codices & Sonnenstein-Kalender
    // ------------------------------------------------------------------
    {
      const calmecac = prismFold([[-3.5, 2.1], [3.5, 2.1], [3.5, -2.1], [-3.5, -2.1]], {
        h: 3.8, roof: 'flat', paper: H.paper, seed: 211, center: true,
        paints: { wall: aztecStuccoPrint('#2a7882', { variant: 'temple' }), roof: stoneDeck },
        print: H.cardOpts(13.5, 8.2),
      });
      const cmTop = calmecac.userData.top;
      popup(...balustradePiece(6.6, '#2a7882'), { parent: cmTop, z: 1.88, order: 34 });
      const upperSchool = boxFold({
        w: 4.0, d: 2.4, wallH: 1.6, roofH: 0.9, paper: H.paper, seed: 215,
        paints: { front: aztecStuccoPrint(C.gold), gable: sandstonePrint('#2a7882'), roof: plain(C.terracotta) },
        print: H.cardOpts(13.5, 8.2),
      });
      popup(null, null, { node: upperSchool, height: 2.5, parent: cmTop, order: 35 });
      const cmh = popup(null, null, { node: calmecac, height: 6.3, x: 13.5, z: 8.2, yaw: -0.18, solid: 3.2 });
      H.glowing(cmh.group);

      const hSunStone = popup(...sunStonePiece(), { x: 11.5, z: -2.5, yaw: -0.15, scale: 1.25, solid: 1.4 });
      hSunStone.locked = true;
      H.glowing(hSunStone.group);
      mechanisms['sonnenstein-rad'] = hSunStone;
      H.lamp(11.5, 2.8, -2.5, 1.5, 16);

      itemHandles.codexBericht = popup(...itemPiece('codexBericht'), { x: 14.5, z: 4.5, sway: 0.35, scale: 1.15 });
      popup(...npcFigure('#2a7882', C.gold, 'aztec', 'lehrer cuauhtli'), { x: 9.5, z: 3.2, yaw: -0.25, scale: 1.18, solid: 0.75 });
      mark(12.0, 2.5, 6.2);
    }

    // ------------------------------------------------------------------
    // Bezirk 5: Heiliger Bezirk & 3-stufiger Templo Mayor
    // ------------------------------------------------------------------
    {
      const pyrTier1 = (P) => { P.gradient('#dcd0b5', '#c3b28e', 0.4); P.felt(0.4); P.marks('brick', { color: '#94805c', alpha: 0.45, size: 0.14 }); };
      const tp1 = platform({
        w: 19.0, d: 16.0, h: 0.48, paper: H.paper, seed: 229,
        paints: { face: aztecStuccoPrint(C.terracotta), deck: pyrTier1, support: aztecStuccoPrint(C.terracotta) },
        print: H.cardOpts(0.0, -13.0),
      });
      const hTp1 = popup(null, null, { node: tp1, height: 0.48, x: 0.0, z: -13.0, level: true });
      walk.add(tp1);

      const tp2 = platform({
        w: 14.0, d: 11.5, h: 0.96, paper: H.paper, seed: 233,
        paints: { face: aztecStuccoPrint('#2a7882'), deck: pyrTier1, support: aztecStuccoPrint('#2a7882') },
        print: H.cardOpts(0.0, -15.5),
      });
      const hTp2 = popup(null, null, { node: tp2, height: 0.96, x: 0.0, z: -15.5, level: true });
      walk.add(tp2);

      const tp3 = platform({
        w: 9.8, d: 7.6, h: 1.44, paper: H.paper, seed: 239,
        paints: { face: aztecStuccoPrint(C.gold), deck: pyrTier1, support: aztecStuccoPrint(C.gold) },
        print: H.cardOpts(0.0, -18.2),
      });
      const hTp3 = popup(null, null, { node: tp3, height: 1.44, x: 0.0, z: -18.2, level: true });
      walk.add(tp3);

      // Balustrade an den Seiten des Tempel-Podiums auf Tier 3
      popup(...balustradePiece(3.2, C.terracotta), { parent: tp3.userData.deck, x: -3.2, z: -0.3, order: hTp3.order + 0.32 });
      popup(...balustradePiece(3.2, '#2a7882'), { parent: tp3.userData.deck, x: 3.2, z: -0.3, order: hTp3.order + 0.32 });

      // Links: Tlaloc-Schrein (Regen & Ernte, Türkis) auf Tier 3
      const tlalocShrine = boxFold({
        w: 3.4, d: 2.8, wallH: 3.6, roofH: 1.9, paper: H.paper, seed: 241,
        paints: { front: aztecStuccoPrint('#2a7882', { variant: 'temple' }), gable: sandstonePrint('#2a7882'), roof: plain('#24626a') },
        print: H.cardOpts(-2.5, -23.4),
      });
      const tsh = popup(null, null, {
        node: tlalocShrine, height: 5.5, parent: tp3.userData.deck,
        x: -2.5, z: -23.4 - (-18.2), order: hTp3.order + 0.45,
      });
      H.glowing(tsh.group);
      walk.solid(-2.5, -23.4, 1.85, { base: 1.44, top: 8.0 });

      // Rechts: Huitzilopochtli-Schrein (Sonne & Ordnung, Terrakotta/Gold) auf Tier 3
      const sunShrine = boxFold({
        w: 3.4, d: 2.8, wallH: 3.6, roofH: 1.9, paper: H.paper, seed: 245,
        paints: { front: aztecStuccoPrint(C.terracotta, { variant: 'temple' }), gable: sandstonePrint(C.terracotta), roof: plain('#8f3827') },
        print: H.cardOpts(2.5, -23.4),
      });
      const ssh = popup(null, null, {
        node: sunShrine, height: 5.5, parent: tp3.userData.deck,
        x: 2.5, z: -23.4 - (-18.2), order: hTp3.order + 0.45,
      });
      H.glowing(ssh.group);
      walk.solid(2.5, -23.4, 1.85, { base: 1.44, top: 8.0 });

      // Zeremonieller Feuer-Altar / Mechanismus in der Mitte auf Tier 3
      const hTempleAltar = popup(...templeBrazierPiece(), {
        parent: tp3.userData.deck, x: 0.0, z: -22.2 - (-18.2),
        order: hTp3.order + 0.52, scale: 1.1,
      });
      hTempleAltar.locked = true;
      H.glowing(hTempleAltar.group);
      mechanisms['tempel-schreine'] = hTempleAltar;
      walk.solid(0.0, -22.2, 1.0, { base: 1.44, top: 6.0 });

      // Gelehrte Tlacaelel oben auf Tier 3
      popup(...npcFigure('#b34c38', C.gold, 'aztec', 'gelehrte tlacaelel'), {
        parent: tp3.userData.deck, x: -2.4, z: -20.2 - (-18.2),
        yaw: 0.15, order: hTp3.order + 0.5, scale: 1.15,
      });
      walk.solid(-2.4, -20.2, 0.72, { base: 1.44, top: 5.0 });

      H.lamp(0.0, 4.2, -22.2, 1.8, 22);
      mark(0.0, -20.5, 11.5);

      // Moctezuma-Palastflügel westlich der Pyramide als monumentale Kulisse
      const palace = prismFold([[-3.2, 1.8], [3.2, 1.8], [3.2, -1.8], [-3.2, -1.8]], {
        h: 3.5, roof: 'flat', paper: H.paper, seed: 251, center: true,
        paints: { wall: aztecStuccoPrint(C.terracotta, { variant: 'temple' }), roof: stoneDeck },
        print: H.cardOpts(-12.8, -16.5),
      });
      popup(...balustradePiece(6.0, C.terracotta), { parent: palace.userData.top, z: 1.6, order: 40 });
      popup(...roofFinialPiece(C.gold, 1.6), { parent: palace.userData.top, z: 0, order: 41 });
      const palH = popup(null, null, { node: palace, height: 4.8, x: -12.8, z: -16.5, yaw: 0.25, solid: 2.8 });
      H.glowing(palH.group);
      mark(-12.8, -16.5, 4.5);
    }

    // ------------------------------------------------------------------
    // Bezirk 6 & Finale: Ost-Brücke & Halle der zwei Welten
    // ------------------------------------------------------------------
    {
      // Ausklappbare Ost-Friedensbrücke (x: 20.95..31.45, z: -16.2..-12.0)
      const ostBridge = platform({
        w: 10.5, d: 4.2, h: 0.48, paper: H.paper, seed: 263,
        paints: { face: sandstonePrint('#2a7882'), deck: stoneDeck, support: sandstonePrint('#2a7882') },
        print: H.cardOpts(26.2, -12.0),
      });
      const origOWalk = ostBridge.userData.walk;
      ostBridge.userData.walk = {
        frame: origOWalk.frame,
        heightAt: (x, z) => (state.eastBridgeOpen ? origOWalk.heightAt(x, z) : null),
      };
      const obH = popup(null, null, { node: ostBridge, height: 0.48, x: 26.2, z: -12.0, level: true });
      obH.locked = !state.eastBridgeOpen;
      mechanisms['ost-bruecke'] = obH;
      walk.add(ostBridge);
      mark(26.2, -14.0, 4.8);

      // Halle der zwei Welten (aztekisch-spanische Begegnungsarchitektur)
      const hallTwoWorlds = boxFold({
        w: 7.4, d: 4.4, wallH: 3.9, roofH: 1.9, paper: H.paper, seed: 271,
        paints: { front: aztecStuccoPrint(C.gold, { variant: 'temple' }), gable: sandstonePrint('#2a7882'), roof: plain(C.terracotta) },
        print: H.cardOpts(40.5, -21.5),
      });
      const hwh = popup(null, null, { node: hallTwoWorlds, height: 5.8, x: 40.5, z: -21.5, yaw: -0.18, solid: 3.5 });
      H.glowing(hwh.group);

      popup(...npcFigure('#3b3a36', C.gold, 'monk', 'chronist las casas'), { x: 40.5, z: -14.0, yaw: -0.15, scale: 1.18, solid: 0.75 });

      // Finale: Monumentale Weltchronik-Stele
      const steleH = popup(...worldChronicleStelePiece(), { x: 46.5, z: -21.5, yaw: -0.18, scale: 1.24, solid: 1.6 });
      steleH.locked = !state.finaleLitInit;
      H.glowing(steleH.group);
      ctx.setFinaleFlame(steleH.pivot);
      ctx.setFinaleMechanism(steleH);
      H.lamp(46.5, 4.0, -21.5, 2.2, 24);
      mark(43.5, -18.5, 8.2);
    }

    // ------------------------------------------------------------------
    // Entscheidungs-Banner auf der Ost-Insel (Aufgabe 6)
    // ------------------------------------------------------------------
    {
      decreeGroups.austausch = [];
      decreeGroups.stimmen = [];
      decreeGroups.schutz = [];
      for (const [bx, bz] of [[37.5, -16.0], [43.5, -10.5], [49.5, -16.5]]) {
        const b1 = popup(...bannerPiece(C.gold), { x: bx, z: bz, yaw: -0.1, scale: 1.15, sway: 0.8 });
        b1.group.visible = false;
        decreeGroups.austausch.push(b1.group);
        const b2 = popup(...bannerPiece(C.terracotta), { x: bx, z: bz, yaw: -0.1, scale: 1.15, sway: 0.8 });
        b2.group.visible = false;
        decreeGroups.stimmen.push(b2.group);
        const b3 = popup(...bannerPiece('#2a7882'), { x: bx, z: bz, yaw: -0.1, scale: 1.15, sway: 0.8 });
        b3.group.visible = false;
        decreeGroups.schutz.push(b3.group);
      }
    }

    // ------------------------------------------------------------------
    // Fackel-Laternen & 8 Jade-Siegel
    // ------------------------------------------------------------------
    for (const [lx, lz, pow] of [
      [1.5, 21.8, 1.1], [-33.0, 17.5, 1.1], [-37.0, -14.0, 1.2],
      [-7.5, 2.5, 1.1], [10.0, 6.0, 1.2], [-4.5, -11.0, 1.2],
      [4.5, -11.0, 1.2], [37.0, -14.5, 1.2],
    ]) {
      const lp = popup(...lanternPostPiece(), { x: lx, z: lz, cross: true, scale: 1.08, solid: 0.45 });
      H.glowing(lp.group);
      H.lamp(lx, 2.4, lz, pow, 15);
      mark(lx, lz, 1.4);
    }

    for (const js of JADE_SEALS) {
      const [jPts, jPaint] = jadeSealPiece(js.symbol);
      const jh = popup(jPts, jPaint, { x: js.pos[0], z: js.pos[1], cross: true, sway: 0.42, scale: 1.1 });
      H.glowing(jh.group);
      collectibleHandles[js.id] = jh;
      registerHit({ id: js.id, pos: js.pos, approach: js.approach, radius: 4.0, isCollectible: true, collectible: js });
      mark(js.pos[0], js.pos[1], 1.8);
    }

    // Wasser-Kollision
    walk.block((x, z) => !inAnyLand(x, z));

    // Schwimmende Enten / Reiher auf dem Texcoco-See
    for (const [wx, wz, yaw, sc] of [[-17.0, 11.0, 0.3, 1.0], [16.5, 15.0, -0.4, 0.95], [27.0, 6.0, 0.2, 1.0]]) {
      const bird = popup(...waterSwanPiece(), { x: wx, z: wz, yaw, scale: sc });
      LIFE.floaters.push([bird, 0.45]);
    }

    // Quest-Marker über den Bezirksstarts
    const [mPts, mPaint] = sealMarkerPiece();
    const sharedMarkerMat = H.printed(mPts, mPaint);
    for (const q of TENOCHTITLAN_QUESTS) {
      const first = q.steps[0];
      markerHandles[q.id] = popup(mPts, null, {
        materials: sharedMarkerMat,
        x: first.approach[0] + 0.9, z: first.approach[1] - 0.6,
        scale: 0.88, sway: 0.85,
      });
    }

    // ------------------------------------------------------------------
    // Gepoolte Papercraft-Pflanzen & Mais-Chinampas (H.printed)
    // ------------------------------------------------------------------
    const stampPool = (makeFn, count, { cross = false } = {}) => Array.from({ length: count }, () => {
      const [pts, paint] = makeFn();
      return { pts, materials: H.printed(pts, paint, { cross, res: 0.78 }) };
    });
    const maizePool = stampPool(() => maizeCropPiece(3.1), 3, { cross: true });
    const palmPool = stampPool(() => palmPiece(6.2), 2, { cross: true });
    const cypressPool = stampPool(() => cypressTreePiece(6.6), 2, { cross: true });
    const shrubPool = stampPool(() => shrubPiece(rnd, 2.7), 3);
    const rockPool = stampPool(() => rockPiece(rnd, 2.7), 3);
    const pick = (pool) => pool[Math.floor(rnd() * pool.length)];

    // Mais- & Kürbis-Beete auf den Chinampas
    for (const [mx, mz] of [
      [-48.0, 21.5], [-43.5, 22.0], [-36.0, 23.0], [-31.0, 21.0],
      [-47.0, 15.5], [-34.5, 15.5], [-29.5, 15.5], [-40.5, 13.0],
    ]) {
      const m = pick(maizePool);
      popup(m.pts, null, {
        materials: m.materials, x: mx, z: mz, cross: true,
        scale: between(0.92, 1.15), sway: 0.55, solid: 0.6,
      });
      mark(mx, mz, 1.8);
    }

    // Weiden/Zypressen & Palmen auf den Ufern
    for (const [tx, tz, isPalm] of [
      [11.5, 29.0, true], [-10.0, 27.5, false], [-49.5, 24.5, false], [-27.5, 23.5, false],
      [-51.0, -7.0, true], [-50.5, -22.5, false], [-17.5, 5.5, false], [15.5, -18.5, false],
      [-16.0, -30.5, true], [14.0, -31.0, false], [51.5, -24.5, true], [52.0, -10.5, false],
    ]) {
      if (!free(tx, tz, 1.0)) continue;
      const v = isPalm ? pick(palmPool) : pick(cypressPool);
      popup(v.pts, null, {
        materials: v.materials, x: tx, z: tz, cross: true,
        scale: between(0.86, 1.12), sway: 0.65, solid: 0.78,
      });
      mark(tx, tz, 2.6);
    }

    // Ferne Vulkangipfel (Popocatépetl / Iztaccíhuatl Kulisse im Norden & Hintergrund)
    for (const [hx, hz, col] of [[-54, -42, '#7d8a7a'], [-20, -44, '#8d9689'], [18, -44, '#7d8a7a'], [52, -40, '#8d9689']]) {
      const volcanoPts = [[-7.2, 0], [-3.4, 3.2], [-1.3, 4.9], [0, 5.1], [1.3, 4.9], [3.6, 3.1], [7.2, 0]];
      const snowPts = [[-1.6, 3.8], [0, 5.2], [1.6, 3.8]];
      H.stack(hx, hz, [
        { pts: volcanoPts, paint: plain(col), d: -0.9 },
        { pts: snowPts, paint: plain('#f2efe6'), d: 0.2 },
      ]);
      mark(hx, hz, 5.5);
    }

    rnd = P2.rng(881);
    const KINDS = [
      { pool: shrubPool, sway: 0.52, cross: false },
      { pool: rockPool, sway: 0, cross: false },
    ];
    for (let gz = -36; gz <= 32; gz += 5.8) {
      for (let gx = -56; gx <= 56; gx += 6.0) {
        const x = gx + (rnd() - 0.5) * 3.0, z = gz + (rnd() - 0.5) * 3.0;
        if (!H.inReach(x, z, 0.05, 3) || !free(x, z, 1.0)) continue;
        if (rnd() < 0.45) {
          const subset = KINDS.slice().sort(() => rnd() - 0.5).slice(0, 2);
          clusterLayout(x, z, { n: subset.length, size: 4.2, seed: Math.round(x * 11 + z * 7) & 1023 }).forEach((c, i) => {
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
