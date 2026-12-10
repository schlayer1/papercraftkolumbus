import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard } from 'papercraft/lib/paperkit-3d.js';

/**
 * 3D-Papierfigur für „Welt im Aufbruch“: wahlweise Clara oder Lukas
 * (Renaissance-Druckergesellin / -geselle & Kartograf/in aus Mainz).
 * Alle Ebenen sind sauber in Z getrennt, sodass cardClips() 0 Kollisionen meldet.
 */
export function createHeroDoll(H, heroId = 'clara') {
  const { THREE, paper } = H;
  const D = P2.draw2;
  const g = new THREE.Group();
  const body = new THREE.Group();
  g.add(body);

  const isLukas = heroId === 'lukas';
  const PROFILE = -Math.PI / 2;
  const T = 0.05;
  const GAP = 0.034;
  const SIDE = 0.014;

  const PAL = isLukas
    ? {
        skin: '#deb490',
        skinShade: '#c69974',
        hair: '#4d311d',
        hairSheen: '#6f4b30',
        tunic: '#f2e6ce',
        tunicShade: '#dfd0b0',
        indigo: '#2c4870',
        apron: '#8d5730',
        leather: '#5c361d',
        gold: '#d6a034',
        hat: '#2c4870',
        feather: '#c94c38',
        eye: '#2c1d13',
        lip: '#a85346',
      }
    : {
        skin: '#e5bc98',
        skinShade: '#cca07b',
        hair: '#5e351e',
        hairSheen: '#865031',
        tunic: '#f4ead4',
        tunicShade: '#e1d3b5',
        indigo: '#2c4870',
        apron: '#b3543a',
        leather: '#693f22',
        gold: '#d6a034',
        hat: '#b3543a',
        feather: '#f4ead4',
        eye: '#2c1d13',
        lip: '#c0554f',
      };

  const card = ([pts, paint], seed, { x = 0, y = 0, z = 0, ry = 0, rx = 0, parent = body, back = 'mirror', name = '', cut = null } = {}) => {
    const m = makeCard(pts, { paint, paper, thickness: T, edgeWidth: 0.038, pxPerUnit: 68, seed, back, folds: [], geomPts: cut });
    m.position.set(x, y, z);
    m.rotation.y = ry;
    m.rotation.x = rx;
    m.name = name;
    parent.add(m);
    return m;
  };

  const ext = ([pts]) => pts.reduce((e, [x, y]) => ({
    x0: Math.min(e.x0, x), x1: Math.max(e.x1, x), y0: Math.min(e.y0, y), y1: Math.max(e.y1, y),
  }), { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity });

  const behind = (piece, z0) => z0 - T / 2 - GAP - ext(piece).x1;

  const band = (pts, lo, hi, k = 1) => [[lo, 1], [hi, -1]].reduce((poly, [v, s]) => {
    const out = [];
    const ok = (p) => s * (p[k] - v) >= 0;
    poly.forEach((a, i) => {
      const b = poly[(i + 1) % poly.length];
      if (ok(a)) out.push(a);
      if (ok(a) !== ok(b)) {
        const t = (v - a[k]) / (b[k] - a[k]);
        out.push(k ? [a[0] + (b[0] - a[0]) * t, v] : [v, a[1] + (b[1] - a[1]) * t]);
      }
    });
    return out;
  }, pts);

  const plain = (c) => (P) => {
    P.gradient(P2.shade(c, 0.1), P2.shade(c, -0.12), 0.5);
    P.felt(0.45);
    P.innerShade(P2.shade(c, -0.5), { alpha: 0.25, blurPx: 8 });
  };

  const Z = { crown: 0.18, face: 0.09, torso: 0, legs: -0.18 };

  // 1. Torso: Renaissance-Tunika / Mieder + Lederschürze + Umhängetasche
  const torsoFront = P2.drawnPiece((gg, ink) => {
    if (isLukas) {
      // Knie-Wams + Lederschürze
      gg.fillStyle = ink(PAL.tunic);
      D.poly(gg, [[-0.36, 0.2], [0.36, 0.2], [0.34, 1.26], [-0.34, 1.26]]);
      gg.fillStyle = ink(PAL.indigo, 'print');
      D.poly(gg, [[-0.34, 0.58], [0.34, 0.58], [0.36, 1.26], [-0.36, 1.26]]);
      // Lederschürze des Druckergesellen
      gg.fillStyle = ink(PAL.apron, 'print');
      D.poly(gg, [[-0.26, 0.04], [0.26, 0.04], [0.24, 0.98], [-0.24, 0.98]]);
      // Weißer Kragen + Schnürung
      gg.fillStyle = ink(PAL.tunic, 'print');
      D.poly(gg, [[-0.14, 1.26], [0.14, 1.26], [0, 1.04]]);
      // Ledergürtel mit Messingschnalle
      gg.fillStyle = ink(PAL.leather, 'print');
      D.rect(gg, -0.35, 0.54, 0.7, 0.13, 0.03);
      gg.fillStyle = ink(PAL.gold, 'print');
      D.rect(gg, -0.07, 0.55, 0.14, 0.11, 0.02);
      // Umhängeriemen
      gg.fillStyle = ink(PAL.leather, 'print');
      D.poly(gg, [[-0.28, 1.24], [-0.18, 1.24], [0.26, 0.62], [0.16, 0.62]]);
    } else {
      // Gestufter Renaissance-Rock + Schürze
      gg.fillStyle = ink(PAL.indigo);
      D.poly(gg, [[-0.44, 0], [0.44, 0], [0.32, 0.74], [-0.32, 0.74]]);
      gg.fillStyle = ink(PAL.tunic, 'print');
      D.poly(gg, [[-0.24, 0.03], [0.24, 0.03], [0.2, 0.7], [-0.2, 0.7]]);
      // Oberteil (Bluse + geschnürtes Mieder)
      gg.fillStyle = ink(PAL.tunic);
      D.poly(gg, [[-0.3, 0.72], [0.3, 0.72], [0.34, 1.26], [-0.34, 1.26]]);
      gg.fillStyle = ink(PAL.apron, 'print');
      D.poly(gg, [[-0.25, 0.72], [0.25, 0.72], [0.28, 1.1], [-0.28, 1.1]]);
      // Gürtel + Goldschnalle + Taschengurt
      gg.fillStyle = ink(PAL.leather, 'print');
      D.rect(gg, -0.31, 0.68, 0.62, 0.12, 0.03);
      gg.fillStyle = ink(PAL.gold, 'print');
      D.rect(gg, -0.07, 0.69, 0.14, 0.1, 0.02);
    }
  }, { w: 0.96, h: 1.4, name: 'hero torso' });

  const torsoY = 0.64;
  const tx = ext(torsoFront);
  const torsoTop = torsoY + tx.y1;
  card(torsoFront, 601, { y: torsoY, z: Z.torso, back: plain(PAL.tunicShade), name: 'hero torso' });

  const torsoSidePiece = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(isLukas ? PAL.indigo : PAL.indigo);
    D.poly(gg, [[-0.23, 0], [0.23, 0], [0.18, 0.72], [-0.18, 0.72]]);
    gg.fillStyle = ink(isLukas ? PAL.apron : PAL.tunicShade);
    D.rect(gg, -0.16, 0.7, 0.32, 0.56, 0.07);
    gg.fillStyle = ink(PAL.leather, 'print');
    D.rect(gg, -0.19, 0.66, 0.38, 0.12, 0.03);
  }, { w: 0.52, h: 1.34, name: 'hero torso side' });
  const torsoSideZ = behind(torsoSidePiece, Z.torso);
  const torsoBack = Z.torso - T / 2 - GAP - 0.3;
  card(torsoSidePiece, 602, {
    y: torsoY, z: torsoSideZ, ry: PROFILE, name: 'hero torso side',
    cut: band(torsoSidePiece[0], torsoBack - torsoSideZ, 9, 0),
  });

  // 2. Beine & Lederstiefel
  const legFront = (i) => P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(isLukas ? PAL.indigo : PAL.tunicShade);
    D.rect(gg, -0.095, 0.3, 0.19, 0.58, 0.05);
    gg.fillStyle = ink(PAL.leather, 'print');
    D.rect(gg, -0.1, 0.08, 0.2, 0.28, 0.04);
    D.rect(gg, -0.12, 0, 0.24, 0.13, 0.05);
  }, { w: 0.3, h: 0.94, name: `hero leg ${i}` });

  const legSide = (i) => P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(isLukas ? PAL.indigo : PAL.tunicShade);
    D.rect(gg, -0.095, 0.3, 0.19, 0.58, 0.05);
    gg.fillStyle = ink(PAL.leather, 'print');
    D.rect(gg, -0.1, 0.08, 0.2, 0.28, 0.04);
    D.rect(gg, -0.1, 0, 0.29, 0.13, 0.05);
  }, { w: 0.42, h: 0.94, name: `hero leg ${i} side` });

  const hipX = ext(legFront(0)).x1 + T / 2 + SIDE;
  const legs = [-hipX, hipX].map((x, i) => {
    const hip = new THREE.Group();
    hip.position.set(x, 0.88, Z.legs);
    body.add(hip);
    const side = legSide(i);
    card(legFront(i), 610 + i, { y: -0.88, parent: hip, name: `hero leg ${i}` });
    card(side, 620 + i, { y: -0.88, z: behind(side, 0), ry: PROFILE, parent: hip, name: `hero leg ${i} side` });
    return hip;
  });

  // 3. Kopf & Gesicht (Clara mit halblangem Haar / Lukas mit kürzerem Scheitelhaar)
  const headY = 1.92;
  const crownY = 2.64;
  const face = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(PAL.hair);
    if (isLukas) {
      D.ell(gg, 0, 0.54, 0.39, 0.32);
      D.rect(gg, -0.38, 0.28, 0.76, 0.32, 0.12);
    } else {
      D.poly(gg, [[-0.5, 0.06], [0.5, 0.06], [0.42, 0.74], [-0.42, 0.74]]);
      D.ell(gg, 0, 0.62, 0.42, 0.26);
    }
    gg.fillStyle = ink(PAL.hairSheen, 'print');
    D.ell(gg, -0.22, 0.6, 0.1, 0.16);
    D.ell(gg, 0.22, 0.6, 0.1, 0.16);
    // Gesicht
    gg.fillStyle = ink(PAL.skin, 'print');
    D.ell(gg, 0, 0.42, 0.32, 0.31);
    // Pony / Stirnlocken
    gg.fillStyle = ink(PAL.hair, 'print');
    D.poly(gg, [[-0.33, 0.58], [0, 0.64], [0.33, 0.58], [0.28, 0.74], [-0.28, 0.74]]);
    // Augen
    gg.fillStyle = ink('#fbf6ea', 'print');
    D.ell(gg, -0.12, 0.43, 0.075, 0.055);
    D.ell(gg, 0.12, 0.43, 0.075, 0.055);
    gg.fillStyle = ink('#2c4870', 'print');
    D.ell(gg, -0.115, 0.43, 0.042, 0.044);
    D.ell(gg, 0.115, 0.43, 0.042, 0.044);
    gg.fillStyle = ink(PAL.eye, 'print');
    D.ell(gg, -0.115, 0.43, 0.022, 0.024);
    D.ell(gg, 0.115, 0.43, 0.022, 0.024);
    // Freundliches Lächeln
    gg.fillStyle = ink(PAL.lip, 'print');
    D.ell(gg, 0, 0.24, 0.09, 0.036);
  }, { w: 1.12, h: 0.94, name: 'hero face' });
  card(face, 604, { y: headY, z: Z.face, back: plain(PAL.hair), name: 'hero face' });

  const headSide = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(PAL.skin);
    D.ell(gg, 0.04, 0.42, 0.24, 0.29);
    gg.fillStyle = ink(PAL.hair);
    D.poly(gg, [[-0.14, isLukas ? 0.22 : 0.06], [0.06, isLukas ? 0.22 : 0.06], [0.12, 0.72], [-0.14, 0.72]]);
    gg.fillStyle = ink(PAL.eye, 'print');
    D.ell(gg, 0.18, 0.43, 0.03, 0.038);
  }, { w: 0.46, h: 0.84, name: 'hero head side' });
  const headSideZ = behind(headSide, Z.face);
  card(headSide, 605, {
    y: headY, z: headSideZ, ry: PROFILE, name: 'hero head side',
    cut: band(headSide[0], torsoTop + GAP - headY, crownY - GAP - headY),
  });

  // 4. Renaissance-Barett mit Feder
  const barettFront = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(PAL.hat);
    D.ell(gg, 0, 0.14, 0.46, 0.18);
    D.rect(gg, -0.36, 0, 0.72, 0.1, 0.03);
    gg.fillStyle = ink(PAL.gold, 'print');
    D.rect(gg, -0.34, 0.02, 0.68, 0.04, 0.01);
    gg.fillStyle = ink(PAL.feather, 'print');
    D.poly(gg, [[0.2, 0.18], [0.5, 0.44], [0.36, 0.12]]);
  }, { w: 1.04, h: 0.5, name: 'hero barett' });
  card(barettFront, 606, { y: crownY, z: Z.crown, name: 'hero barett' });

  // 5. Arme + gerollte Kartografie-Rolle in der rechten Hand
  const armArt = (c, name) => P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(c);
    D.rect(gg, -0.09, 0.18, 0.18, 0.58, 0.07);
    gg.fillStyle = ink(PAL.skin, 'print');
    D.ell(gg, 0, 0.1, 0.085, 0.085);
    gg.fillStyle = ink(PAL.gold, 'print');
    D.rect(gg, -0.09, 0.2, 0.18, 0.05, 0.015);
  }, { w: 0.28, h: 0.82, name });

  const shoulderX = tx.x1 + ext(armArt(PAL.tunic, 'arm')).x1 + SIDE;
  const arms = [-shoulderX, shoulderX].map((x, i) => {
    const sh = new THREE.Group();
    sh.position.set(x, 1.88, Z.torso);
    body.add(sh);
    const side = armArt(PAL.tunicShade, `hero arm ${i} side`);
    card(armArt(PAL.tunic, `hero arm ${i}`), 630 + i, { y: -0.76, parent: sh, name: `hero arm ${i}` });
    card(side, 640 + i, { y: -0.76, z: behind(side, 0), ry: PROFILE, parent: sh, name: `hero arm ${i} side` });
    return sh;
  });

  // Gerollte Landkarte / Druckbogen in der rechten Hand
  const mapRoll = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink('#f4e4c0');
    D.rect(gg, -0.09, 0, 0.18, 0.92, 0.04);
    gg.fillStyle = ink(PAL.apron, 'print');
    D.rect(gg, -0.1, 0.4, 0.2, 0.12, 0.02);
    gg.fillStyle = ink(PAL.gold, 'print');
    D.rect(gg, -0.1, 0.04, 0.2, 0.06, 0.02);
    D.rect(gg, -0.1, 0.82, 0.2, 0.06, 0.02);
  }, { w: 0.28, h: 0.98, name: 'map roll' });
  const rollCard = card(mapRoll, 650, {
    x: 0.02, y: -0.74, z: 0.18, ry: -0.35, rx: 0.24, parent: arms[1], name: 'map roll',
  });
  rollCard.rotation.z = -0.18;

  const legLen = 0.88 * 1.25;
  const stepLen = 1.2;
  const R = stepLen / (2 * legLen);
  const leg = (ph, gait) => {
    const u = (ph / Math.PI) % 2;
    const A = gait * R;
    if (u >= 1) return A * (3 - 2 * u);
    const e = u * u * (3 - 2 * u);
    return A * (2 * e - 1);
  };

  g.userData.stride = (walked, gait) => {
    const ph = (walked / stepLen) * Math.PI;
    const l0 = leg(ph, gait);
    const l1 = leg(ph + Math.PI, gait);
    legs[0].rotation.x = -l0;
    legs[1].rotation.x = -l1;
    arms[0].rotation.x = l0 * 0.62;
    arms[1].rotation.x = l1 * 0.26;
    body.position.y = Math.abs(Math.sin(ph)) * 0.045 * gait;
  };

  return g;
}
