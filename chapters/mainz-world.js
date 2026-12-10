// Kapitel 1 · 3D-Pop-up-Welt: Mainz & der Geist der Renaissance (128×86 Großwelt, 6 Bezirke)
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { layeredCard, prismFold, boxFold, platform, clusterLayout } from 'papercraft/lib/paperkit-3d.js';
import {
  ITEMS, GOLD_LETTERS, MAINZ_QUESTS, MAINZ_FINALE_STEP,
  MAINZ_COVER, MAINZ_INTRO, MAINZ_CELEBRATION, MAINZ_PRINT_NOTES,
} from './mainz-data.js';
import {
  C, plain, sandstonePrint, woodPrint,
  timberGablePrint, halfTimberHousePrint, domCathedralPrint, cloisterWallPrint,
  renaissanceLoggiaPrint, observatoryWallPrint, marketStallPrint,
  balustradePiece, roofFinialPiece,
  oakTreePiece, cypressTreePiece, shrubPiece, tuftPiece, rockPiece, rhineBoatPiece,
  lanternPostPiece, waterSwanPiece, npcFigure, itemPiece, goldLetterPiece,
  bannerPiece, bookCratePiece, sealMarkerPiece,
} from './shared-props.js';

const D = P2.draw2;

const riverX = (z) => 1.5 + Math.sin(z * 0.055) * 2.5;
const riverHalf = (z) => 5.4 + Math.max(0, 8.8 * Math.exp(-((z - 19.0) ** 2) / 98));
const riverDist = (x, z) => {
  let d = 1e9;
  for (let s = -7; s <= 7; s += 0.4) d = Math.min(d, Math.hypot(x - riverX(z + s), s));
  return d;
};

const inPapierInsel = (x, z) => ((x - 3.6) / 6.7) ** 2 + ((z - 19.0) / 4.9) ** 2 < 1;

const inselPts = (k = 1) => Array.from({ length: 34 }, (_, i) => {
  const a = (i / 34) * Math.PI * 2;
  const w = 1 + 0.04 * Math.sin(a * 3 + 0.5) + 0.03 * Math.cos(a * 5);
  return [3.6 + Math.cos(a) * 6.7 * k * w, 19.0 + Math.sin(a) * 4.9 * k * w];
});

const isNavigableWater = (x, z) => (
  !inPapierInsel(x, z)
  && !(x > -12.8 && x < -7.6 && z > 11.6 && z < 14.8)
  && !(x > -4.6 && x < -0.2 && z > 17.1 && z < 20.1)
  && !(x > 13.9 && x < 19.1 && z > 13.6 && z < 16.8)
  && riverDist(x, z) < riverHalf(z) - 0.55
);

const waterWheelPiece = () => P2.drawnPiece((gg, ink) => {
  gg.fillStyle = ink(C.timber);
  D.ell(gg, 0, 1.85, 1.55, 1.55);
  gg.fillStyle = ink('#dfd2b8', 'print');
  D.ell(gg, 0, 1.85, 1.1, 1.1);
  gg.fillStyle = ink(C.wood, 'print');
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    gg.save();
    gg.translate(0, 1.85);
    gg.rotate(a);
    D.rect(gg, -0.1, 0, 0.2, 1.62, 0.03);
    D.rect(gg, -0.24, 1.45, 0.48, 0.24, 0.04);
    gg.restore();
  }
  gg.fillStyle = ink(C.gold, 'print');
  D.ell(gg, 0, 1.85, 0.28, 0.28);
}, { w: 3.6, h: 3.7, name: 'water wheel' });

const printingPressPiece = () => P2.drawnPiece((gg, ink) => {
  // Hölzerne Gutenberg-Spindelpresse
  gg.fillStyle = ink(C.timber);
  D.rect(gg, -1.25, 0, 0.34, 3.1, 0.05);
  D.rect(gg, 0.91, 0, 0.34, 3.1, 0.05);
  D.rect(gg, -1.35, 2.75, 2.7, 0.38, 0.06);
  D.rect(gg, -1.1, 0.92, 2.2, 0.32, 0.05);
  // Metallspindel & Pressbengel
  gg.fillStyle = ink(C.slate, 'print');
  D.rect(gg, -0.14, 1.32, 0.28, 1.55, 0.04);
  D.rect(gg, -0.78, 1.46, 1.56, 0.22, 0.04);
  gg.fillStyle = ink(C.gold, 'print');
  D.rect(gg, -0.08, 2.02, 1.25, 0.14, 0.04);
  D.ell(gg, 1.18, 2.09, 0.16, 0.16);
  // Druckbogen auf dem Karren
  gg.fillStyle = ink('#faf1dc', 'print');
  D.rect(gg, -0.68, 1.24, 1.36, 0.18, 0.03);
}, { w: 3.0, h: 3.3, name: 'gutenberg press' });

const cranePiece = () => P2.drawnPiece((gg, ink) => {
  gg.fillStyle = ink(C.wood);
  D.rect(gg, -0.9, 0, 1.8, 0.34, 0.05);
  D.rect(gg, -0.22, 0.34, 0.44, 2.95, 0.06);
  // Schräger Ausleger
  D.poly(gg, [[-0.2, 2.85], [1.95, 4.15], [1.8, 4.45], [-0.3, 3.18]]);
  D.poly(gg, [[-0.1, 1.6], [1.1, 3.55], [0.9, 3.68], [-0.25, 1.76]]);
  // Tretrad & Seilzug
  gg.fillStyle = ink(C.timber, 'print');
  D.ell(gg, -0.55, 1.4, 0.52, 0.52);
  gg.fillStyle = ink('#efe2c6', 'print');
  D.ell(gg, -0.55, 1.4, 0.3, 0.3);
  gg.fillStyle = ink(C.gold, 'print');
  D.rect(gg, 1.7, 2.45, 0.1, 1.7);
  D.rect(gg, 1.45, 2.1, 0.6, 0.42, 0.05);
}, { w: 3.3, h: 4.6, name: 'renaissance crane' });

const behaimGlobePiece = () => {
  const [pts, basePaint] = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(C.timber);
    D.rect(gg, -0.75, 0, 1.5, 0.36, 0.06);
    D.rect(gg, -0.18, 0.36, 0.36, 0.85, 0.05);
    // Messing-Meridianring
    gg.fillStyle = ink(C.gold);
    D.ell(gg, 0, 2.1, 1.18, 1.18);
    // Ozean-Kugel
    gg.fillStyle = ink('#3b7391', 'print');
    D.ell(gg, 0, 2.1, 0.96, 0.96);
    // Kontinente (Europa, Afrika, Asien – noch ohne Amerika!)
    gg.fillStyle = ink('#dfbe86', 'print');
    D.ell(gg, -0.22, 2.42, 0.32, 0.22);
    D.ell(gg, -0.12, 1.94, 0.24, 0.34);
    D.ell(gg, 0.38, 2.25, 0.36, 0.28);
  }, { w: 2.6, h: 3.45, name: 'behaim globe' });
  const paint = (P) => {
    basePaint(P);
    P.glow((gc, { box }) => {
      gc.globalAlpha = 0.45;
      gc.fillRect(box.x0 + box.w * 0.2, box.y0 + box.h * 0.36, box.w * 0.6, box.h * 0.5);
    });
  };
  return [pts, paint];
};

const bigAtlasPiece = () => {
  const [pts, basePaint] = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(C.timber);
    D.rect(gg, -1.6, 0, 3.2, 0.5, 0.06);
    // Aufgeschlagene Buchseiten
    gg.fillStyle = ink(C.terracotta);
    D.poly(gg, [[-1.9, 0.5], [1.9, 0.5], [1.65, 1.15], [-1.65, 1.15]]);
    gg.fillStyle = ink('#fbf1da', 'print');
    D.poly(gg, [[-1.75, 0.72], [-0.08, 0.58], [-0.08, 2.55], [-1.75, 2.42]]);
    D.poly(gg, [[0.08, 0.58], [1.75, 0.72], [1.75, 2.42], [0.08, 2.55]]);
    // Weltkarten-Kugeln auf den Seiten
    gg.fillStyle = ink('#4a7d8c', 'print');
    D.ell(gg, -0.92, 1.56, 0.56, 0.56);
    D.ell(gg, 0.92, 1.56, 0.56, 0.56);
    gg.fillStyle = ink(C.gold, 'print');
    D.ell(gg, -0.92, 1.56, 0.24, 0.28);
    D.ell(gg, 0.92, 1.56, 0.26, 0.24);
  }, { w: 4.1, h: 2.8, name: 'world atlas' });
  const paint = (P) => {
    basePaint(P);
    P.glow((gc, { box }) => {
      gc.globalAlpha = 0.85;
      gc.fillRect(box.x0 + box.w * 0.14, box.y0 + box.h * 0.28, box.w * 0.72, box.h * 0.58);
    });
  };
  return [pts, paint];
};

const fountainBasePiece = () => P2.drawnPiece((gg, ink) => {
  gg.fillStyle = ink(C.sandstone);
  D.rect(gg, -2.1, 0, 4.2, 0.72, 0.1);
  gg.fillStyle = ink(C.river, 'print');
  D.rect(gg, -1.75, 0.52, 3.5, 0.26, 0.05);
  gg.fillStyle = ink(C.limestone);
  D.rect(gg, -0.65, 0.72, 1.3, 0.95, 0.08);
  gg.fillStyle = ink(C.gold, 'print');
  D.rect(gg, -0.75, 1.58, 1.5, 0.16, 0.04);
}, { w: 4.5, h: 1.85, name: 'market fountain' });

export const MAINZ_CONFIG = {
  id: 'mainz',
  heroAt: [-22.0, 10.0],
  boatNoun: 'Rhein-Kahn',
  harnessOpts: {
    ground: C.ground,
    stock: '#f6efe0',
    bounds: { x0: -122, x1: 122, z0: -102, z1: 90 },
    view: { pitch: 46, dist: 58, target: [-18.0, 1.5, 2.0] },
    focus: [-18.0, 1.5, 2.0],
    testView: { dist: 38, target: [-18, 1.5, 2] },
    light: { key: '#ffe4c0', keyIntensity: 2.95, fill: '#f2dec8', fillIntensity: 0.96, leak: C.leak, mapSize: 2048 },
    lens: { focusBand: 0.56, ramp: 0.34, maxBlur: 6.0, depthWeight: 0.0, nearGain: 1.15, farGain: 0.85, sharpen: 0.55, taps: 24, ao: 0.9 },
    walkArea: { x0: -64, x1: 64, z0: -48, z1: 36 },
    camBox: { x0: -51, x1: 51, z0: -38, z1: 28 },
  },
  docks: [
    { id: 'westkai', label: 'Mainzer Rheinkai', pierPos: [-9.2, 13.2], boatPos: [-6.4, 13.2], landPos: [-11.4, 13.2] },
    { id: 'insel', label: 'Papiermühlen-Steg', pierPos: [-2.6, 18.6], boatPos: [-5.6, 18.6], landPos: [-1.1, 18.6] },
    { id: 'ostkai', label: 'Ostufer-Anleger', pierPos: [15.8, 15.2], boatPos: [12.5, 15.2], landPos: [17.8, 15.2] },
  ],
  initialBoatPos: { x: -6.4, z: 13.2, yaw: 0.25 },
  isNavigableWater,
  quests: MAINZ_QUESTS,
  items: ITEMS,
  collectibles: GOLD_LETTERS,
  collectibleLabel: 'Goldene Lettern',
  collectibleSingular: 'Goldene Letter',
  collectibleAction: 'Goldene Letter bergen',
  collectibleEmptyHint: 'Erkunde Kloster, Papiermühle, Druckerei, Markt, Atelier & Sternwarte!',
  finaleStep: MAINZ_FINALE_STEP,
  finaleNavTitle: 'Marktbrunnen · Weltatlas',
  finaleTrackerTitle: 'Finale · Erster Weltatlas',
  finaleTrackerLocked: (done, total) => `Schließe alle ${total} Aufgaben ab (${done}/${total})`,
  finaleTrackerReady: 'Klappe auf dem Marktplatz den großen 3D-Weltatlas auf!',
  finaleTrackerDone: 'Der erste Weltatlas erstrahlt über Mainz!',
  finaleActionLabel: (lit) => (lit ? 'Weltatlas ansehen' : 'Weltatlas aufklappen!'),
  cover: MAINZ_COVER,
  intro: MAINZ_INTRO,
  celebration: MAINZ_CELEBRATION,
  printNotes: MAINZ_PRINT_NOTES,
  lifeAnchors: [[-45, 18], [3, 19], [-22, 2], [-34, -23], [38, 14], [40, -24]],

  printGround(H) {
    H.printGround(({ g, ppu, X, Z, rnd, washes, torn, band, ribbon, drifts }) => {
      washes([C.wash, C.washWarm, C.ground, '#cab795', '#d7caa9']);

      // Wiesen-Flecken (Kloster-Garten & Ostufer-Hügel)
      for (const [gx, gz, rx, rz] of [[-48, 18, 15, 12], [41, 14, 16, 13], [41, -22, 16, 14], [-22, 10, 12, 8]]) {
        const pts = Array.from({ length: 28 }, (_, i) => {
          const a = (i / 28) * Math.PI * 2;
          return [gx + Math.cos(a) * rx, gz + Math.sin(a) * rz];
        });
        torn(pts, P2.rgba(C.meadow, 0.34), 'rgba(246,238,218,0.45)');
      }

      // Gepflasterte Plätze (Klosterhof, Gutenbergs Hof, Großer Marktplatz, Atelier, Sternwarte)
      for (const [px, pz, rx, rz] of [
        [-45, 18, 8.5, 7.2],
        [-22, 2, 8.8, 7.6],
        [-35, -24, 11.5, 9.2],
        [39, 14, 8.6, 7.0],
        [41, -24, 10.2, 8.4],
      ]) {
        const pts = Array.from({ length: 26 }, (_, i) => {
          const a = (i / 26) * Math.PI * 2;
          return [px + Math.cos(a) * rx, pz + Math.sin(a) * rz];
        });
        torn(pts, P2.rgba(C.plaza, 0.86), 'rgba(250,242,226,0.55)');
      }

      // Pflasterwege zwischen allen 6 Bezirken
      const routes = [
        [[-45, 18], [-34, 15], [-22, 10], [-22, 2]],
        [[-22, 10], [-14, 13], [-10.5, 13.2]],
        [[-22, 2], [-27, -10], [-34, -22]],
        [[-34, -22], [-20, -19], [-7.5, -18]],
        [[6.2, -18], [19, -19], [31, -22], [38, -22]],
        [[18, 15.2], [28, 14.5], [38, 14]],
        [[39, 14], [38, -2], [39, -18]],
      ];
      for (const ctrl of routes) {
        const pts = P2.pathLine(ctrl, { step: 0.55 }).pts;
        const L = [], R = [];
        pts.forEach(([x, z], i) => {
          const [ax, az] = pts[Math.max(0, i - 1)], [bx, bz] = pts[Math.min(pts.length - 1, i + 1)];
          const tx = bx - ax, tz = bz - az, n = Math.hypot(tx, tz) || 1;
          L.push([x - (tz / n) * 1.65, z + (tx / n) * 1.65]);
          R.push([x + (tz / n) * 1.65, z - (tx / n) * 1.65]);
        });
        torn([...L, ...R.reverse()], C.path, 'rgba(252,245,228,0.52)');
      }

      // Schiffbarer Rhein von Nord nach Süd
      torn(band(riverX, (z) => riverHalf(z) + 0.65), '#efe2c6');
      torn(band(riverX, (z) => riverHalf(z)), C.river, 'rgba(248,240,220,0.42)');
      ribbon(riverX, 3.2, P2.rgba(C.riverDeep, 0.52), undefined, undefined, 0.45);
      for (let k = 0, n = Math.round(2.5 * (H.bounds.z1 - H.bounds.z0)); k < n; k++) {
        const z = H.bounds.z0 + rnd() * (H.bounds.z1 - H.bounds.z0);
        const x = riverX(z) + (rnd() - 0.5) * (riverHalf(z) * 1.35);
        if (inPapierInsel(x, z)) continue;
        const l = (0.7 + rnd() * 1.3) * ppu, pale = k % 3 !== 0;
        g.strokeStyle = pale ? P2.rgba(C.foam, 0.78) : P2.rgba(C.riverDeep, 0.6);
        g.lineWidth = (pale ? 0.12 : 0.09) * ppu;
        g.beginPath(); g.moveTo(X(x) - l / 2, Z(z)); g.quadraticCurveTo(X(x), Z(z) - 0.12 * ppu, X(x) + l / 2, Z(z)); g.stroke();
      }

      // Papiermühlen-Insel mitten im Rhein
      torn(inselPts(1.09), '#efe2c6');
      torn(inselPts(1.0), '#d9cca9', 'rgba(246,238,218,0.55)');
      torn(inselPts(0.75), P2.rgba(C.meadow, 0.42), 'rgba(0,0,0,0)');

      drifts((x, y) => {
        if (rnd() < 0.66) {
          g.fillStyle = P2.rgba(rnd() < 0.5 ? '#a99a74' : '#f7ecd3', 0.5);
          g.beginPath(); g.arc(x, y, 1.3 + rnd() * 1.1, 0, Math.PI * 2); g.fill();
        } else {
          g.strokeStyle = P2.rgba('#627b44', 0.6);
          g.lineWidth = 1.4;
          g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 3, y - 5 - rnd() * 4); g.stroke();
        }
      });
    }, { ppu: 14 });
  },

  buildWorld(ctx) {
    const {
      H, walk, popup, LIFE, mechanisms, itemHandles, collectibleHandles,
      markerHandles, decreeGroups, registerHit, setBoatHandle, setFinaleFlame, state,
    } = ctx;
    let rnd = P2.rng(521);
    const between = (a, b) => a + rnd() * (b - a);
    const keepOut = [];
    const mark = (x, z, r) => keepOut.push([x, z, r]);
    const free = (x, z, m = 0) => (
      riverDist(x, z) > riverHalf(z) + 1.2 + m
      && !(Math.abs(x + 0.6) < 9.5 && Math.abs(z + 18.0) < 4.5)
      && keepOut.every(([hx, hz, r]) => Math.hypot(x - hx, z - hz) > r + m)
    );
    mark(-22.0, 10.0, 3.6);

    // ------------------------------------------------------------------
    // Bezirk 1: Kloster-Skriptorium (Westen)
    // ------------------------------------------------------------------
    {
      const cloister = boxFold({
        w: 9.2, d: 5.4, wallH: 3.9, roofH: 2.3, paper: H.paper, seed: 103,
        paints: { front: cloisterWallPrint(), gable: sandstonePrint(C.indigo), roof: plain(C.terracotta) },
        print: H.cardOpts(-48.5, 13.5),
      });
      const ch = popup(null, null, { node: cloister, height: 6.2, x: -48.5, z: 13.5, yaw: 0.22, solid: 4.2 });
      H.glowing(ch.group);
      LIFE.smokeAt.push([-48.5, 6.4, 13.5]);

      // Westliches Bibliotheks-Seitenschiff mit Schieferdach
      const scriptoriumWing = boxFold({
        w: 4.2, d: 3.6, wallH: 3.1, roofH: 1.7, paper: H.paper, seed: 105,
        paints: { front: cloisterWallPrint(), gable: sandstonePrint(C.gold), roof: plain(C.slate) },
        print: H.cardOpts(-42.8, 15.2),
      });
      const sw = popup(null, null, { node: scriptoriumWing, height: 4.8, x: -42.8, z: 15.2, yaw: 0.22, solid: 2.0 });
      H.glowing(sw.group);

      // Gestufter Glockenturm mit Balustrade & Dach-Laterne
      const tower = prismFold([[-1.35, 1.35], [1.35, 1.35], [1.35, -1.35], [-1.35, -1.35]], {
        h: 5.8, roof: 'flat', paper: H.paper, seed: 109, center: true,
        paints: { wall: sandstonePrint(C.indigo), roof: plain(C.slate) },
        print: H.cardOpts(-54.0, 14.5),
      });
      const tTop = tower.userData.top;
      const belfry = prismFold(P2.shape.ngon(8, 0.95), {
        h: 2.0, roof: 'pyramid', roofH: 2.5, paper: H.paper, seed: 111, center: true,
        paints: { wall: cloisterWallPrint(), roof: plain(C.slate) },
        print: H.cardOpts(-54.0, 14.5),
      });
      popup(null, null, { node: belfry, height: 4.5, parent: tTop, order: 40 });
      popup(...balustradePiece(2.5, C.indigo), { parent: tTop, z: 1.15, order: 41 });
      popup(null, null, { node: tower, height: 8.5, x: -54.0, z: 14.5, yaw: 0.15, solid: 1.9 });

      popup(...npcFigure('#6a4a33', C.gold, 'monk', 'brother anselm'), { x: -47.5, z: 17.5, yaw: 0.35, scale: 1.18, solid: 0.75 });
      itemHandles.pergament = popup(...itemPiece('pergament'), { x: -42.5, z: 22.8, sway: 0.4, scale: 1.15 });
      mark(-48.0, 17.5, 8.2);
    }

    // ------------------------------------------------------------------
    // Bezirk 2: Papiermühlen-Insel & 3 Rhein-Anleger
    // ------------------------------------------------------------------
    {
      const makePier = (x, z, w, d, seed) => {
        const h = 0.45;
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

      makePier(-10.2, 14.5, 4.6, 2.6, 131);
      makePier(-2.4, 19.8, 3.8, 2.4, 137);
      makePier(16.5, 16.5, 4.6, 2.6, 141);

      setBoatHandle(popup(...rhineBoatPiece(), { x: -6.4, z: 13.2, yaw: 0.25, scale: 1.32, sway: 0.35 }));

      // Papiermühlen-Fachwerkhaus auf der Insel mit Fachwerkgiebel & Nebenschuppen
      const mill = boxFold({
        w: 4.8, d: 3.4, wallH: 3.1, roofH: 2.0, paper: H.paper, seed: 151,
        paints: { front: halfTimberHousePrint({ accentCol: C.indigo }), gable: timberGablePrint(), roof: plain(C.terracotta) },
        print: H.cardOpts(4.5, 17.5),
      });
      const mh = popup(null, null, { node: mill, height: 5.1, x: 4.5, z: 17.5, yaw: -0.15, solid: 2.5 });
      H.glowing(mh.group);
      LIFE.smokeAt.push([4.5, 5.3, 17.5]);

      const millShed = boxFold({
        w: 2.4, d: 2.4, wallH: 2.1, roofH: 1.2, paper: H.paper, seed: 155,
        paints: { front: marketStallPrint(C.terracotta), gable: timberGablePrint({ wallCol: '#e4d6bb' }), roof: plain(C.slate) },
        print: H.cardOpts(1.4, 18.2),
      });
      popup(null, null, { node: millShed, height: 3.3, x: 1.4, z: 18.2, yaw: -0.15, solid: 1.3 });

      const hWheel = popup(...waterWheelPiece(), { x: 7.8, z: 20.6, yaw: 0.35, scale: 1.05, solid: 1.1 });
      hWheel.locked = true;
      mechanisms['muehle-rad'] = hWheel;

      popup(...npcFigure('#e7dac0', C.wood, 'cap', 'miller konrad'), { x: 2.8, z: 17.5, yaw: -0.25, scale: 1.15, solid: 0.7 });
      itemHandles.lumpenpapier = popup(...itemPiece('lumpenpapier'), { x: 0.6, z: 21.8, sway: 0.35, scale: 1.2 });
      mark(3.6, 19.0, 6.2);
    }

    // ------------------------------------------------------------------
    // Bezirk 3: Gutenbergs Hof zum Humbrecht (Zentrum-West)
    // ------------------------------------------------------------------
    {
      const printHouse = boxFold({
        w: 7.4, d: 4.6, wallH: 3.9, roofH: 2.5, paper: H.paper, seed: 173,
        paints: { front: halfTimberHousePrint({ accentCol: C.indigo, variant: 'printshop' }), gable: timberGablePrint(), roof: plain(C.terracotta) },
        print: H.cardOpts(-22.5, -3.2),
      });
      const ph = popup(null, null, { node: printHouse, height: 6.4, x: -22.5, z: -3.2, yaw: 0.08, solid: 3.6 });
      H.glowing(ph.group);
      H.lamp(-22.5, 2.4, -0.5, 1.3, 15);
      LIFE.smokeAt.push([-22.5, 6.6, -3.2]);

      // Angebaute Schriftgießerei mit Fachwerkgiebel
      const foundryWing = boxFold({
        w: 3.6, d: 3.2, wallH: 2.8, roofH: 1.6, paper: H.paper, seed: 177,
        paints: { front: halfTimberHousePrint({ accentCol: C.terracotta }), gable: timberGablePrint(), roof: plain(C.slate) },
        print: H.cardOpts(-17.4, -2.8),
      });
      const fw = popup(null, null, { node: foundryWing, height: 4.4, x: -17.4, z: -2.8, yaw: 0.08, solid: 1.8 });
      H.glowing(fw.group);

      const hPress = popup(...printingPressPiece(), { x: -25.0, z: 0.2, yaw: 0.18, scale: 1.1, solid: 1.2 });
      hPress.locked = true;
      mechanisms['gutenberg-presse'] = hPress;

      popup(...npcFigure('#2c3c58', C.terracotta, 'barett', 'gutenberg'), { x: -21.5, z: 2.2, yaw: 0.12, scale: 1.2, solid: 0.75 });
      popup(...bookCratePiece(), { x: -18.5, z: 0.4, yaw: -0.25, scale: 1.1, solid: 0.65 });
      mark(-22.0, -0.5, 6.5);
    }

    // ------------------------------------------------------------------
    // Bezirk 4: Dom, Marktplatz & Steinerne Rheinbrücke (Nordwest)
    // ------------------------------------------------------------------
    {
      // Mainzer Dom-Ensemble am nördlichen Rand des Platzes (Buntsandstein, Vierungskuppel, Doppeltürme)
      const domMain = boxFold({
        w: 10.2, d: 4.8, wallH: 5.2, roofH: 2.5, paper: H.paper, seed: 193,
        paints: { front: domCathedralPrint(), gable: sandstonePrint(C.terracotta), roof: plain(C.slate) },
        print: H.cardOpts(-36.5, -33.0),
      });
      const dh = popup(null, null, { node: domMain, height: 7.7, x: -36.5, z: -33.0, yaw: 0.04, solid: 4.5 });
      H.glowing(dh.group);

      // Achteckiger Vierungsturm in der Mitte hinter dem Langhaus
      const domVierung = prismFold(P2.shape.ngon(8, 2.0), {
        h: 7.2, roof: 'pyramid', roofH: 3.4, paper: H.paper, seed: 195, center: true,
        paints: { wall: domCathedralPrint(), roof: plain(C.slate) },
        print: H.cardOpts(-36.5, -35.8),
      });
      const vh = popup(null, null, { node: domVierung, height: 10.6, x: -36.5, z: -35.8, yaw: 0.04, solid: 2.1 });
      H.glowing(vh.group);

      // Symmetrische West- & Ost-Flankentürme mit Balustrade und achteckiger Spitze
      for (const [tx, tz, yaw, sd] of [[-42.6, -32.2, 0.06, 199], [-30.4, -32.2, -0.04, 203]]) {
        const flank = prismFold([[-1.35, 1.35], [1.35, 1.35], [1.35, -1.35], [-1.35, -1.35]], {
          h: 6.2, roof: 'flat', paper: H.paper, seed: sd, center: true,
          paints: { wall: domCathedralPrint(), roof: plain(C.slate) },
          print: H.cardOpts(tx, tz),
        });
        const fTop = flank.userData.top;
        const spire = prismFold(P2.shape.ngon(8, 0.92), {
          h: 1.8, roof: 'pyramid', roofH: 2.6, paper: H.paper, seed: sd + 2, center: true,
          paints: { wall: sandstonePrint(C.terracotta), roof: plain(C.slate) },
          print: H.cardOpts(tx, tz),
        });
        popup(null, null, { node: spire, height: 4.4, parent: fTop, order: 65 });
        popup(...balustradePiece(2.5, C.terracotta), { parent: fTop, z: 1.15, order: 66 });
        const fh = popup(null, null, { node: flank, height: 8.8, x: tx, z: tz, yaw, solid: 1.8 });
        H.glowing(fh.group);
      }

      // Zwei gestreifte Markt- und Buchstände
      for (const [mx, mz, yaw, stripe, sd] of [
        [-41.5, -23.0, 0.35, C.terracotta, 211],
        [-28.0, -25.0, -0.28, C.indigo, 217],
      ]) {
        const stall = boxFold({
          w: 4.4, d: 3.0, wallH: 2.5, roofH: 1.4, paper: H.paper, seed: sd,
          paints: { front: marketStallPrint(stripe), gable: plain(C.sandstone), roof: plain(stripe) },
          print: H.cardOpts(mx, mz),
        });
        const sh = popup(null, null, { node: stall, height: 3.9, x: mx, z: mz, yaw, solid: 2.2 });
        H.glowing(sh.group);
        mark(mx, mz, 3.6);
      }

      // Zentraler Marktbrunnen + verdecktes Finale-Buch (Weltatlas direkt dahinter)
      const fountain = popup(...fountainBasePiece(), { x: -35.5, z: -27.2, yaw: 0, scale: 1.05, solid: 2.0 });
      H.glowing(fountain.group);
      const atlasH = popup(...bigAtlasPiece(), { x: -35.5, z: -28.8, yaw: 0.04, scale: 1.32 });
      atlasH.locked = !state.finaleLitInit;
      H.glowing(atlasH.group);
      ctx.setFinaleFlame(atlasH.pivot);
      ctx.setFinaleMechanism(atlasH);
      H.lamp(-35.5, 4.5, -27.5, 2.2, 26);

      popup(...npcFigure('#a84d37', C.gold, 'hood', 'margarete'), { x: -31.0, z: -22.5, yaw: -0.22, scale: 1.15, solid: 0.7 });
      mark(-35.5, -26.5, 7.0);

      // Ausklappbare Steinerne Rheinbrücke (x: -7.5..+6.3, z: -20.2..-15.8)
      const bx = -0.6, bz = -15.8, bw = 14.6, bd = 4.4, bh = 0.48;
      const archHole = [[[-3.6, 0], [-1.2, 0], [-1.5, 0.3], [-3.3, 0.3]], [[1.2, 0], [3.6, 0], [3.3, 0.3], [1.5, 0.3]]];
      const stoneDeck = (P) => {
        P.gradient(C.limestone, C.sandstone, 0.45);
        P.felt(0.4);
        P.marks('brick', { color: P2.shade(C.sandstone, -0.32), alpha: 0.42, size: 0.14 });
        P.innerShade('#5b3f20', { alpha: 0.3, blurPx: 5 });
      };
      const rhineBridge = platform({
        w: bw, d: bd, h: bh, paper: H.paper, seed: 229,
        holes: { face: archHole, support: archHole },
        paints: { face: sandstonePrint(C.indigo), deck: stoneDeck, support: sandstonePrint(C.indigo) },
        print: H.cardOpts(bx, bz),
      });
      const origWalk = rhineBridge.userData.walk;
      rhineBridge.userData.walk = {
        frame: origWalk.frame,
        heightAt: (x, z) => (state.bridgeOpen ? origWalk.heightAt(x, z) : null),
      };
      const bridgeH = popup(null, null, { node: rhineBridge, height: bh, x: bx, z: bz, level: true });
      bridgeH.locked = !state.bridgeOpen;
      mechanisms['rhein-bruecke'] = bridgeH;
      walk.add(rhineBridge);

      // Brückenturm am Westkopf
      const bTower = prismFold([[-1.1, 1.1], [1.1, 1.1], [1.1, -1.1], [-1.1, -1.1]], {
        h: 4.2, roof: 'pyramid', roofH: 2.0, paper: H.paper, seed: 233, center: true,
        paints: { wall: sandstonePrint(C.terracotta), roof: plain(C.slate) },
        print: H.cardOpts(-8.8, -14.2),
      });
      popup(null, null, { node: bTower, height: 6.2, x: -8.8, z: -14.2, yaw: 0.1, solid: 1.4 });
      mark(-0.6, -18.0, 5.5);
      mark(-8.8, -14.2, 2.8);
    }

    // ------------------------------------------------------------------
    // Bezirk 5: Renaissance-Atelier (Ostufer-Süd)
    // ------------------------------------------------------------------
    {
      const loggia = boxFold({
        w: 7.4, d: 4.4, wallH: 3.9, roofH: 1.9, paper: H.paper, seed: 251,
        paints: { front: renaissanceLoggiaPrint(C.indigo), gable: sandstonePrint(C.gold), roof: plain(C.terracotta) },
        print: H.cardOpts(42.0, 9.5),
      });
      const lh = popup(null, null, { node: loggia, height: 5.8, x: 42.0, z: 9.5, yaw: -0.22, solid: 3.5 });
      H.glowing(lh.group);

      // Flankierendes Skizzen-Pavillonhaus mit Dachterrasse & Balustrade
      const pavilion = prismFold([[-1.8, 1.4], [1.8, 1.4], [1.8, -1.4], [-1.8, -1.4]], {
        h: 3.2, roof: 'flat', paper: H.paper, seed: 255, center: true,
        paints: { wall: renaissanceLoggiaPrint(C.terracotta), roof: plain(C.sandstone) },
        print: H.cardOpts(46.8, 11.2),
      });
      popup(...balustradePiece(3.4, C.terracotta), { parent: pavilion.userData.top, z: 1.25, order: 22 });
      popup(...roofFinialPiece(C.gold, 1.5), { parent: pavilion.userData.top, z: 0, order: 23 });
      const ph2 = popup(null, null, { node: pavilion, height: 4.5, x: 46.8, z: 11.2, yaw: -0.22, solid: 1.8 });
      H.glowing(ph2.group);

      const hCrane = popup(...cranePiece(), { x: 33.5, z: 18.2, yaw: 0.25, scale: 1.05, solid: 1.2 });
      hCrane.locked = true;
      mechanisms['atelier-kran'] = hCrane;

      popup(...npcFigure('#8f3d2e', C.gold, 'barett', 'meisterin sofia'), { x: 39.5, z: 13.5, yaw: -0.25, scale: 1.18, solid: 0.75 });
      itemHandles.kupferstich = popup(...itemPiece('kupferstich'), { x: 44.2, z: 18.2, sway: 0.35, scale: 1.15 });
      mark(40.5, 13.5, 7.5);
    }

    // ------------------------------------------------------------------
    // Bezirk 6: Sternwarte & Behaim-Globus (Ostufer-Nord, Stufen-Terrasse)
    // ------------------------------------------------------------------
    {
      const stoneDeck = (P) => {
        P.gradient(C.limestone, C.sandstone, 0.45);
        P.felt(0.4);
        P.marks('brick', { color: '#9c8660', alpha: 0.36, size: 0.14 });
        P.innerShade('#5b3f20', { alpha: 0.28, blurPx: 5 });
      };
      // Zweistufige begehbare Steinterrasse (je 0.42 m <= step 0.75 m)
      const t1 = platform({
        w: 16.0, d: 14.0, h: 0.42, paper: H.paper, seed: 269,
        paints: { face: sandstonePrint(C.indigo), deck: stoneDeck, support: sandstonePrint(C.indigo) },
        print: H.cardOpts(40.0, -17.0),
      });
      const hT1 = popup(null, null, { node: t1, height: 0.42, x: 40.0, z: -17.0, level: true });
      walk.add(t1);

      const t2 = platform({
        w: 11.4, d: 10.2, h: 0.84, paper: H.paper, seed: 277,
        paints: { face: sandstonePrint(C.gold), deck: stoneDeck, support: sandstonePrint(C.gold) },
        print: H.cardOpts(41.2, -19.0),
      });
      const hT2 = popup(null, null, { node: t2, height: 0.84, x: 41.2, z: -19.0, level: true });
      walk.add(t2);

      // Steinbalustrade auf Tier 2 vorne links & Finial auf der Sternwarte
      popup(...balustradePiece(6.6, C.gold), {
        parent: t2.userData.deck, x: -2.0, z: -0.35, order: hT2.order + 0.35,
      });

      // Achteckiger Sternwarten-Turm auf Tier 2
      const obsTower = prismFold(P2.shape.ngon(8, 2.2), {
        h: 5.1, roof: 'pyramid', roofH: 2.5, paper: H.paper, seed: 283, center: true,
        paints: { wall: observatoryWallPrint(), roof: plain(C.indigo) },
        print: H.cardOpts(44.2, -26.2),
      });
      const hObs = popup(null, null, {
        node: obsTower, height: 7.3, parent: t2.userData.deck,
        x: 44.2 - 41.2, z: -26.2 - (-19.0), order: hT2.order + 0.4, solid: 2.1,
      });
      walk.solid(44.2, -26.2, 2.1, { base: 0.84, top: 8.5 });
      H.glowing(hObs.group);

      // Ausklappbarer Behaim-Globus („Erdapfel“) auf Tier 2
      const hGlobe = popup(...behaimGlobePiece(), {
        parent: t2.userData.deck, x: 42.0 - 41.2, z: -24.0 - (-19.0),
        order: hT2.order + 0.55, scale: 1.15,
      });
      hGlobe.locked = true;
      H.glowing(hGlobe.group);
      mechanisms['stern-kuppel'] = hGlobe;
      walk.solid(42.0, -24.0, 1.1, { base: 0.84, top: 5.0 });

      // Astronom Dr. Martin auf Tier 2
      popup(...npcFigure('#2c4870', C.gold, 'scholar', 'dr martin'), {
        parent: t2.userData.deck, x: 37.5 - 41.2, z: -23.5 - (-19.0),
        yaw: -0.2, order: hT2.order + 0.5, scale: 1.18,
      });
      walk.solid(37.5, -23.5, 0.75, { base: 0.84, top: 4.5 });

      H.lamp(40.5, 3.0, -22.5, 1.4, 18);
      mark(40.5, -24.0, 9.5);
    }

    // ------------------------------------------------------------------
    // Entscheidungs-Gruppen (Marktplatz-Deko nach Wahl in Aufgabe 6)
    // ------------------------------------------------------------------
    {
      decreeGroups.bibles = [];
      decreeGroups.atlases = [];
      decreeGroups.pamphlets = [];
      for (const [bx, bz] of [[-38.5, -21.0], [-32.0, -28.0], [-25.5, 1.5]]) {
        const bn = popup(...bannerPiece(C.indigo), { x: bx, z: bz, yaw: 0.2, scale: 1.15, sway: 0.8 });
        bn.group.visible = false;
        decreeGroups.bibles.push(bn.group);
      }
      for (const [bx, bz] of [[-38.5, -21.0], [-12.5, 12.2], [38.0, -16.2]]) {
        const bn = popup(...bannerPiece(C.gold), { x: bx, z: bz, yaw: -0.15, scale: 1.15, sway: 0.8 });
        bn.group.visible = false;
        decreeGroups.atlases.push(bn.group);
      }
      for (const [bx, bz] of [[-38.5, -21.0], [-24.5, 4.5], [-29.0, -21.0]]) {
        const bn = popup(...bannerPiece(C.terracotta), { x: bx, z: bz, yaw: 0.15, scale: 1.15, sway: 0.8 });
        bn.group.visible = false;
        decreeGroups.pamphlets.push(bn.group);
      }
    }

    // ------------------------------------------------------------------
    // Laternen entlang der Wege & Plätze
    // ------------------------------------------------------------------
    for (const [lx, lz, pow] of [
      [-41.0, 15.5, 1.1], [-27.0, 6.0, 1.0], [-14.0, 12.0, 1.1],
      [-28.5, -18.5, 1.2], [-10.0, -16.5, 1.2], [18.5, 12.5, 1.1],
      [34.5, 10.5, 1.2], [32.0, -19.5, 1.2],
    ]) {
      const lp = popup(...lanternPostPiece(), { x: lx, z: lz, cross: true, scale: 1.1, solid: 0.45 });
      H.glowing(lp.group);
      H.lamp(lx, 2.4, lz, pow, 15);
      mark(lx, lz, 1.4);
    }

    // ------------------------------------------------------------------
    // 8 Goldene Drucklettern (H-U-M-A-N-I-S-M)
    // ------------------------------------------------------------------
    for (const gl of GOLD_LETTERS) {
      const [gPts, gPaint] = goldLetterPiece(gl.letter);
      const gh = popup(gPts, gPaint, { x: gl.pos[0], z: gl.pos[1], cross: true, sway: 0.45, scale: 1.08 });
      H.glowing(gh.group);
      collectibleHandles[gl.id] = gh;
      registerHit({ id: gl.id, pos: gl.pos, approach: gl.approach, radius: 4.0, isCollectible: true, collectible: gl });
      mark(gl.pos[0], gl.pos[1], 1.8);
    }

    // Wasser-Kollision (Rhein, aber Papiermühlen-Insel frei!)
    walk.block((x, z) => !inPapierInsel(x, z) && riverDist(x, z) < riverHalf(z) - 0.45);

    // Flussvögel auf dem Rhein
    for (const [z, dx, yaw, sc] of [[-28.0, 0.8, 0.35, 1.0], [-5.0, -0.6, -0.4, 0.95], [6.5, 0.4, 0.25, 0.9]]) {
      const bird = popup(...waterSwanPiece(), { x: riverX(z) + dx, z, yaw, scale: sc });
      LIFE.floaters.push([bird, 0.45]);
    }

    // Quest-Marker über den Bezirksstarts
    const [mPts, mPaint] = sealMarkerPiece();
    const sharedMarkerMat = H.printed(mPts, mPaint);
    for (const q of MAINZ_QUESTS) {
      const first = q.steps[0];
      markerHandles[q.id] = popup(mPts, null, {
        materials: sharedMarkerMat,
        x: first.approach[0] + 0.9, z: first.approach[1] - 0.6,
        scale: 0.88, sway: 0.85,
      });
    }

    // ------------------------------------------------------------------
    // Dichte Papercraft-Landschaft über Shared Materials (H.printed)
    // ------------------------------------------------------------------
    const stampPool = (makeFn, count, { cross = false } = {}) => Array.from({ length: count }, () => {
      const [pts, paint] = makeFn();
      return { pts, materials: H.printed(pts, paint, { cross, res: 0.78 }) };
    });
    const oakPool = stampPool(() => oakTreePiece(7.6), 3, { cross: true });
    const cypressPool = stampPool(() => cypressTreePiece(6.8), 2, { cross: true });
    const shrubPool = stampPool(() => shrubPiece(rnd, 2.8), 3);
    const tuftPool = stampPool(() => tuftPiece(rnd, 2.5, 1.9), 3);
    const rockPool = stampPool(() => rockPiece(rnd, 2.7), 3);
    const cratePool = stampPool(() => bookCratePiece(), 2);
    const pick = (pool) => pool[Math.floor(rnd() * pool.length)];

    // Einige Fachwerk-Bürgerhäuser als Stadt-Kulisse in Mainz
    for (const [hx, hz, yaw, roofCol, sd] of [
      [-15.5, -5.5, -0.25, C.slate, 301],
      [-29.5, 6.5, 0.22, C.terracotta, 307],
      [-46.5, -24.5, 0.35, C.slate, 311],
      [-23.5, -31.5, -0.2, C.terracotta, 317],
      [28.5, 22.0, -0.25, C.terracotta, 323],
      [48.5, 4.5, -0.35, C.slate, 331],
    ]) {
      const hNode = boxFold({
        w: 4.6, d: 3.4, wallH: 3.1, roofH: 2.0, paper: H.paper, seed: sd,
        paints: { front: halfTimberHousePrint({ accentCol: roofCol }), gable: timberGablePrint(), roof: plain(roofCol) },
        print: H.cardOpts(hx, hz),
      });
      const hh = popup(null, null, { node: hNode, height: 5.0, x: hx, z: hz, yaw, solid: 2.3 });
      H.glowing(hh.group);
      LIFE.smokeAt.push([hx, 5.1, hz]);
      mark(hx, hz, 3.8);
    }

    // Markante Eichen & Zypressen in der Welt
    for (const [tx, tz, isCypress] of [
      [-54, 24, false], [-36, 24, false], [-18, 22, false], [-14, 4, false],
      [-52, -8, false], [-18, -14, false], [-52, -36, false], [-18, -36, false],
      [20, 24, false], [26, 4, true], [48, 22, true], [52, 12, true],
      [22, -6, true], [24, -26, true], [54, -14, true], [52, -32, false],
    ]) {
      if (!free(tx, tz, 1.0)) continue;
      const v = isCypress ? pick(cypressPool) : pick(oakPool);
      popup(v.pts, null, {
        materials: v.materials, x: tx, z: tz, cross: true,
        scale: between(0.86, 1.14), sway: 0.68, solid: 0.78,
      });
      mark(tx, tz, 2.8);
    }

    // Gefaltete Hügelketten am fernen Nord-/Randbereich
    for (const [hx, hz] of [[-58, -42], [-8, -42], [22, -40], [56, -38], [58, 28], [-58, 30]]) {
      const hillPts = Array.from({ length: 19 }, (_, s) => {
        const a = (Math.PI * s) / 18;
        return [-Math.cos(a) * 6.5, Math.sin(a) * 3.8];
      });
      const hillPtsMid = Array.from({ length: 19 }, (_, s) => {
        const a = (Math.PI * s) / 18;
        return [-Math.cos(a) * 5.2, Math.sin(a) * 2.9];
      });
      const hillPtsFront = Array.from({ length: 19 }, (_, s) => {
        const a = (Math.PI * s) / 18;
        return [-Math.cos(a) * 4.0, Math.sin(a) * 2.1];
      });
      H.stack(hx, hz, [
        { pts: hillPts, paint: plain('#738956'), d: -1.4 },
        { pts: hillPtsMid, paint: plain('#859b65'), d: 0 },
        { pts: hillPtsFront, paint: plain('#98ae76'), d: 1.4 },
      ]);
      mark(hx, hz, 5.5);
    }

    // Dichte Cluster-Füllung innerhalb des Kamera-Korridors
    rnd = P2.rng(809);
    const KINDS = [
      { pool: shrubPool, sway: 0.58, cross: false },
      { pool: tuftPool, sway: 0.58, cross: false },
      { pool: rockPool, sway: 0, cross: false },
      { pool: oakPool, sway: 0.65, cross: true },
      { pool: cratePool, sway: 0, cross: false },
    ];
    for (let gz = -42; gz <= 32; gz += 6.2) {
      for (let gx = -56; gx <= 56; gx += 6.4) {
        const x = gx + (rnd() - 0.5) * 3.2, z = gz + (rnd() - 0.5) * 3.2;
        if (!H.inReach(x, z, 0.05, 3) || !free(x, z, 1.0)) continue;
        // Sternwarte-Terrasse und Brückenkopf freihalten
        if (x > 29 && x < 51 && z > -33 && z < -14) continue;
        if (rnd() < 0.46) {
          const subset = KINDS.slice().sort(() => rnd() - 0.5).slice(0, 3);
          clusterLayout(x, z, { n: subset.length, size: 4.8, seed: Math.round(x * 11 + z * 7) & 1023 }).forEach((c, i) => {
            if (!free(c.x, c.z, 0.35)) return;
            const spec = subset[i], v = pick(spec.pool);
            popup(v.pts, null, {
              materials: v.materials, x: c.x, z: c.z,
              yaw: spec.cross ? null : c.yaw, cross: spec.cross,
              scale: c.scale * 0.92, sway: spec.sway,
            });
          });
        }
      }
    }
  },
};
