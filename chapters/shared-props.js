// Gemeinsame Farbpalette, Lichtstimmungen & prozedurale Papercraft-Bausteine (Kapitel 1–3)
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { MOODS } from '../harness.js';

export const C = {
  ground: '#dfd2b8',
  wash: '#d3c2a2',
  washWarm: '#e6d8bc',
  meadow: '#879c63',
  meadowLight: '#a3b576',
  plaza: '#e9dec8',
  path: '#efe4cd',
  river: '#4a7d8c',
  riverDeep: '#2f5c6b',
  foam: '#f4ecd8',
  sandstone: '#d6c19d',
  limestone: '#ede2cb',
  timber: '#6a4024',
  wood: '#945f35',
  terracotta: '#b3543a',
  slate: '#4d5968',
  indigo: '#2c4870',
  gold: '#d6a034',
  foliage: '#5d7c49',
  foliageLight: '#7d995c',
  reed: '#72894f',
  ink: '#362214',
  leak: '#8c5d37',
  lamp: '#ffd26e',
  skin: '#dfb591',
};

export const MAINZ_MOODS = {
  ...MOODS,
  golden: {
    ...MOODS.golden,
    key: '#ffc682', ki: 3.3, dir: [-0.88, 0.44, 0.48], fill: '#b7b3d8', fi: 0.92, leak: '#8c5334',
    glow: 0.95, lamp: 3.2,
    post: { ...MOODS.golden.post, haze: '#e6c28c', hazeStart: 38, hazeEnd: 118, hazeAmount: 0.25 },
  },
  dusk: {
    ...MOODS.dusk,
    key: '#ffab78', ki: 2.9, dir: [-0.9, 0.36, 0.45], fill: '#6b67a4', fi: 1.32, sky: '#9e8cc8', skyG: '#584975', si: 0.98,
    leak: '#5a4480', glow: 1.65, lamp: 9.5,
    post: { ...MOODS.dusk.post, haze: '#b8858a', hazeStart: 38, hazeEnd: 120, hazeAmount: 0.3, vignette: 0.14, vignetteColor: '#1b142c', shadowTint: '#232048' },
  },
};

export const ATLANTIK_MOODS = {
  ...MOODS,
  golden: {
    ...MOODS.golden,
    key: '#ffc480', ki: 3.35, dir: [-0.88, 0.42, 0.48], fill: '#a6b4db', fi: 0.94, leak: '#885334',
    glow: 0.95, lamp: 3.5,
    post: { ...MOODS.golden.post, haze: '#e6c08a', hazeStart: 40, hazeEnd: 125, hazeAmount: 0.24 },
  },
  dusk: {
    ...MOODS.dusk,
    key: '#ffa578', ki: 2.85, dir: [-0.9, 0.34, 0.45], fill: '#6466a3', fi: 1.3, sky: '#9a89c7', skyG: '#534775', si: 0.96,
    leak: '#524482', glow: 1.65, lamp: 9.5,
    post: { ...MOODS.dusk.post, haze: '#b68591', hazeStart: 38, hazeEnd: 125, hazeAmount: 0.3, vignette: 0.14, vignetteColor: '#19142c', shadowTint: '#22214a' },
  },
  night: {
    ...MOODS.night,
    key: '#bfd0ff', ki: 1.85, fill: '#758fd0', fi: 0.78, sky: '#3652a8', skyG: '#1f233b', si: 0.88,
    leak: '#243688', glow: 1.8, lamp: 10.5,
    post: { ...MOODS.night.post, haze: '#101d48', hazeStart: 28, hazeEnd: 108, hazeAmount: 0.55, vignette: 0.13, vignetteColor: '#090c24', shadowTint: '#141c48', shadowLift: 0.05 },
  },
};

export const TENOCHTITLAN_MOODS = {
  ...MOODS,
  golden: {
    ...MOODS.golden,
    key: '#ffc076', ki: 3.35, dir: [-0.88, 0.42, 0.48], fill: '#a9b8cf', fi: 0.92, leak: '#8a5032',
    glow: 1.0, lamp: 3.6,
    post: { ...MOODS.golden.post, haze: '#e5be84', hazeStart: 40, hazeEnd: 125, hazeAmount: 0.24 },
  },
  dusk: {
    ...MOODS.dusk,
    key: '#ffa270', ki: 2.9, dir: [-0.9, 0.34, 0.45], fill: '#6468a2', fi: 1.32, sky: '#9b87c4', skyG: '#524572', si: 0.98,
    leak: '#52407e', glow: 1.7, lamp: 10.0,
    post: { ...MOODS.dusk.post, haze: '#b5848c', hazeStart: 38, hazeEnd: 125, hazeAmount: 0.3, vignette: 0.14, vignetteColor: '#19142c', shadowTint: '#222048' },
  },
};

const D = P2.draw2;

export const plain = (c) => (P) => {
  P.gradient(P2.shade(c, 0.12), P2.shade(c, -0.14), 0.5);
  P.felt(0.45);
  P.innerShade(P2.shade(c, -0.5), { alpha: 0.26, blurPx: 8 });
};

export const sandstonePrint = (accentCol = C.indigo) => (P) => {
  const { box, g } = P;
  P.gradient(P2.shade(C.limestone, 0.08), P2.shade(C.sandstone, -0.1), 0.45);
  P.felt(0.42);
  P.marks('brick', { color: P2.shade(C.sandstone, -0.35), alpha: 0.36, size: 0.1 });
  P.draw(() => {
    g.fillStyle = accentCol;
    g.fillRect(box.x0 - 1, box.y0 + box.h * 0.85, box.w + 2, box.h * 0.06);
    g.fillStyle = C.gold;
    g.fillRect(box.x0 - 1, box.y0 + box.h * 0.82, box.w + 2, box.h * 0.025);
  });
  P.innerShade(P2.shade(C.sandstone, -0.56), { alpha: 0.34, blurPx: 8 });
};

export const woodPrint = (n, vertical = false) => (P) => {
  const { box, g } = P;
  P.gradient(P2.shade(C.wood, 0.1), P2.shade(C.wood, -0.15), 0.5);
  P.felt(0.45);
  P.draw(() => {
    g.fillStyle = P2.rgba(P2.shade(C.wood, -0.38), 0.42);
    const count = Math.max(2, n);
    for (let i = 1; i < count; i++) {
      if (vertical) g.fillRect(box.x0 + (box.w * i) / count, box.y0, 0.04, box.h);
      else g.fillRect(box.x0, box.y0 + (box.h * i) / count, box.w, 0.04);
    }
  });
  P.innerShade('#3b2210', { alpha: 0.32, blurPx: 5 });
};

export const timberGablePrint = ({ wallCol = '#f0e6d2', beamCol = C.timber } = {}) => (P) => {
  const { box, g } = P;
  P.gradient(P2.shade(wallCol, 0.04), P2.shade(wallCol, -0.14), 0.48);
  P.felt(0.42);
  P.draw(() => {
    g.fillStyle = beamCol;
    g.fillRect(box.x0, box.y0, box.w, box.h * 0.09);
    g.fillRect(box.x0 + box.w * 0.46, box.y0, box.w * 0.08, box.h);
    g.fillRect(box.x0 + box.w * 0.16, box.y0 + box.h * 0.44, box.w * 0.68, box.h * 0.07);
    g.strokeStyle = beamCol;
    g.lineWidth = box.w * 0.045;
    g.beginPath();
    g.moveTo(box.x0 + box.w * 0.18, box.y0 + box.h * 0.06);
    g.lineTo(box.x0 + box.w * 0.48, box.y0 + box.h * 0.48);
    g.moveTo(box.x0 + box.w * 0.82, box.y0 + box.h * 0.06);
    g.lineTo(box.x0 + box.w * 0.52, box.y0 + box.h * 0.48);
    g.stroke();
    g.fillStyle = '#53311a';
    g.fillRect(box.x0 + box.w * 0.41, box.y0 + box.h * 0.18, box.w * 0.18, box.h * 0.24);
    g.fillStyle = '#ffe294';
    g.fillRect(box.x0 + box.w * 0.44, box.y0 + box.h * 0.22, box.w * 0.12, box.h * 0.16);
  });
  P.glow((gc, { box: b }) => {
    gc.globalAlpha = 0.72;
    gc.fillRect(b.x0 + b.w * 0.44, b.y0 + b.h * 0.22, b.w * 0.12, b.h * 0.16);
  });
  P.innerShade('#4e3319', { alpha: 0.3, blurPx: 6 });
};

export const halfTimberHousePrint = ({ wallCol = '#f0e6d2', beamCol = C.timber, accentCol = C.terracotta, variant = 'house' } = {}) => (P) => {
  const { box, g } = P;
  P.gradient(P2.shade(wallCol, 0.05), P2.shade(wallCol, -0.12), 0.48);
  P.felt(0.42);
  P.marks('brick', { color: '#b9a684', alpha: 0.2, size: 0.09 });
  P.draw(() => {
    g.fillStyle = '#b9a582';
    g.fillRect(box.x0 - 1, box.y0, box.w + 2, box.h * 0.13);
    g.fillStyle = beamCol;
    g.fillRect(box.x0, box.y0 + box.h * 0.48, box.w, box.h * 0.06);
    g.fillRect(box.x0, box.y0 + box.h * 0.88, box.w, box.h * 0.06);
    for (const vx of [0.04, 0.31, 0.65, 0.92]) {
      g.fillRect(box.x0 + box.w * vx, box.y0 + box.h * 0.1, box.w * 0.042, box.h * 0.82);
    }
    for (let k = 0.08; k <= 0.92; k += 0.14) {
      g.fillStyle = '#4c2c16';
      g.fillRect(box.x0 + box.w * k, box.y0 + box.h * 0.43, box.w * 0.035, box.h * 0.055);
    }
    g.strokeStyle = beamCol;
    g.lineWidth = box.w * 0.032;
    g.beginPath();
    g.moveTo(box.x0 + box.w * 0.06, box.y0 + box.h * 0.52);
    g.lineTo(box.x0 + box.w * 0.33, box.y0 + box.h * 0.89);
    g.moveTo(box.x0 + box.w * 0.33, box.y0 + box.h * 0.52);
    g.lineTo(box.x0 + box.w * 0.06, box.y0 + box.h * 0.89);
    g.moveTo(box.x0 + box.w * 0.94, box.y0 + box.h * 0.52);
    g.lineTo(box.x0 + box.w * 0.67, box.y0 + box.h * 0.89);
    g.moveTo(box.x0 + box.w * 0.67, box.y0 + box.h * 0.52);
    g.lineTo(box.x0 + box.w * 0.94, box.y0 + box.h * 0.89);
    g.stroke();

    g.fillStyle = '#cbb692';
    g.fillRect(box.x0 + box.w * 0.37, box.y0, box.w * 0.26, box.h * 0.44);
    g.fillStyle = '#5a361d';
    g.fillRect(box.x0 + box.w * 0.4, box.y0, box.w * 0.2, box.h * 0.4);
    g.fillStyle = accentCol;
    g.fillRect(box.x0 + box.w * 0.37, box.y0 + box.h * 0.41, box.w * 0.26, box.h * 0.05);

    const wins = variant === 'printshop'
      ? [[0.12, 0.2], [0.76, 0.2], [0.12, 0.61], [0.44, 0.61], [0.76, 0.61]]
      : [[0.12, 0.61], [0.44, 0.61], [0.76, 0.61]];
    for (const [wx, wy] of wins) {
      g.fillStyle = accentCol;
      g.fillRect(box.x0 + box.w * (wx - 0.03), box.y0 + box.h * wy, box.w * 0.03, box.h * 0.19);
      g.fillRect(box.x0 + box.w * (wx + 0.12), box.y0 + box.h * wy, box.w * 0.03, box.h * 0.19);
      g.fillStyle = beamCol;
      g.fillRect(box.x0 + box.w * wx, box.y0 + box.h * wy, box.w * 0.12, box.h * 0.19);
      g.fillStyle = '#ffe294';
      g.fillRect(box.x0 + box.w * (wx + 0.018), box.y0 + box.h * (wy + 0.025), box.w * 0.084, box.h * 0.14);
      g.fillStyle = beamCol;
      g.fillRect(box.x0 + box.w * (wx + 0.055), box.y0 + box.h * wy, box.w * 0.012, box.h * 0.19);
      g.fillRect(box.x0 + box.w * wx, box.y0 + box.h * (wy + 0.09), box.w * 0.12, box.h * 0.015);
    }

    if (variant === 'printshop') {
      g.fillStyle = beamCol;
      g.fillRect(box.x0 + box.w * 0.22, box.y0 + box.h * 0.45, box.w * 0.09, box.h * 0.02);
      g.fillStyle = C.gold;
      D.ell(g, box.x0 + box.w * 0.26, box.y0 + box.h * 0.4, box.w * 0.05, box.h * 0.045);
    }
  });
  P.glow((gc, { box: b }) => {
    gc.globalAlpha = 0.88;
    gc.fillRect(b.x0 + b.w * 0.42, b.y0 + b.h * 0.04, b.w * 0.16, b.h * 0.34);
    for (const wx of [0.13, 0.45, 0.77]) {
      gc.fillRect(b.x0 + b.w * wx, b.y0 + b.h * 0.63, b.w * 0.1, b.h * 0.14);
    }
    if (variant === 'printshop') {
      gc.fillRect(b.x0 + b.w * 0.13, b.y0 + b.h * 0.22, b.w * 0.1, b.h * 0.14);
      gc.fillRect(b.x0 + b.w * 0.77, b.y0 + b.h * 0.22, b.w * 0.1, b.h * 0.14);
    }
  });
  P.innerShade('#4e3319', { alpha: 0.32, blurPx: 8 });
};

export const domCathedralPrint = () => (P) => {
  const { box, g } = P;
  P.gradient('#cf8768', '#a85f44', 0.46);
  P.felt(0.42);
  P.marks('brick', { color: '#783c28', alpha: 0.34, size: 0.11 });
  P.draw(() => {
    g.fillStyle = '#e7d5b8';
    g.fillRect(box.x0 - 1, box.y0, box.w + 2, box.h * 0.11);
    for (const px of [0.06, 0.28, 0.68, 0.9]) {
      g.fillStyle = '#dfb898';
      g.fillRect(box.x0 + box.w * px, box.y0 + box.h * 0.1, box.w * 0.045, box.h * 0.78);
    }
    g.fillStyle = '#e7d5b8';
    g.fillRect(box.x0 - 1, box.y0 + box.h * 0.78, box.w + 2, box.h * 0.12);
    for (let k = 0.09; k <= 0.91; k += 0.09) {
      g.fillStyle = '#4e2b1d';
      g.fillRect(box.x0 + box.w * k, box.y0 + box.h * 0.8, box.w * 0.045, box.h * 0.085);
    }
    const rx = box.x0 + box.w * 0.5, ry = box.y0 + box.h * 0.58;
    g.fillStyle = '#e7d5b8';
    D.ell(g, rx, ry, box.w * 0.11, box.h * 0.13);
    g.fillStyle = '#ffd984';
    D.ell(g, rx, ry, box.w * 0.085, box.h * 0.1);
    g.fillStyle = '#4e2b1d';
    D.ell(g, rx, ry, box.w * 0.025, box.h * 0.03);
    for (const ax of [0.18, 0.82]) {
      g.fillStyle = '#e7d5b8';
      g.fillRect(box.x0 + box.w * (ax - 0.055), box.y0 + box.h * 0.22, box.w * 0.11, box.h * 0.42);
      g.fillStyle = '#ffe094';
      g.fillRect(box.x0 + box.w * (ax - 0.038), box.y0 + box.h * 0.25, box.w * 0.076, box.h * 0.36);
    }
    g.fillStyle = '#e7d5b8';
    D.poly(g, [[box.x0 + box.w * 0.36, box.y0], [box.x0 + box.w * 0.64, box.y0], [box.x0 + box.w * 0.64, box.y0 + box.h * 0.34], [rx, box.y0 + box.h * 0.44], [box.x0 + box.w * 0.36, box.y0 + box.h * 0.34]]);
    g.fillStyle = '#532d1c';
    g.fillRect(box.x0 + box.w * 0.43, box.y0, box.w * 0.14, box.h * 0.3);
    g.fillStyle = C.gold;
    D.ell(g, rx, box.y0 + box.h * 0.34, box.w * 0.04, box.h * 0.035);
  });
  P.glow((gc, { box: b }) => {
    gc.globalAlpha = 0.85;
    gc.fillRect(b.x0 + b.w * 0.43, b.y0 + b.h * 0.5, b.w * 0.14, b.h * 0.16);
    gc.fillRect(b.x0 + b.w * 0.14, b.y0 + b.h * 0.26, b.w * 0.08, b.h * 0.34);
    gc.fillRect(b.x0 + b.w * 0.78, b.y0 + b.h * 0.26, b.w * 0.08, b.h * 0.34);
    gc.fillRect(b.x0 + b.w * 0.44, b.y0 + b.h * 0.03, b.w * 0.12, b.h * 0.25);
  });
  P.innerShade('#4e2719', { alpha: 0.35, blurPx: 8 });
};

export const cloisterWallPrint = () => (P) => {
  const { box, g } = P;
  P.gradient('#ece0c8', '#ccb995', 0.46);
  P.felt(0.42);
  P.marks('brick', { color: '#9c8660', alpha: 0.34, size: 0.11 });
  P.draw(() => {
    g.fillStyle = '#b49f7b';
    g.fillRect(box.x0 - 1, box.y0, box.w + 2, box.h * 0.1);
    for (const px of [0.05, 0.33, 0.65, 0.92]) {
      g.fillStyle = '#c4b08c';
      g.fillRect(box.x0 + box.w * px, box.y0 + box.h * 0.08, box.w * 0.035, box.h * 0.78);
    }
    const ggBox = (cx, y0, w, h, b) => [
      [b.x0 + b.w * (cx - w / 2), b.y0 + b.h * y0],
      [b.x0 + b.w * (cx + w / 2), b.y0 + b.h * y0],
      [b.x0 + b.w * (cx + w / 2), b.y0 + b.h * (y0 + h * 0.72)],
      [b.x0 + b.w * cx, b.y0 + b.h * (y0 + h)],
      [b.x0 + b.w * (cx - w / 2), b.y0 + b.h * (y0 + h * 0.72)],
    ];
    for (const ax of [0.19, 0.5, 0.81]) {
      g.fillStyle = '#5a4330';
      D.poly(g, ggBox(ax, 0.11, 0.17, 0.56, box));
      g.fillStyle = '#f8dea0';
      D.poly(g, ggBox(ax, 0.14, 0.125, 0.48, box));
      g.fillStyle = '#5a4330';
      g.fillRect(box.x0 + box.w * (ax - 0.008), box.y0 + box.h * 0.14, box.w * 0.016, box.h * 0.38);
      D.ell(g, box.x0 + box.w * ax, box.y0 + box.h * 0.5, box.w * 0.025, box.h * 0.03);
    }
    g.fillStyle = C.indigo;
    g.fillRect(box.x0 - 1, box.y0 + box.h * 0.86, box.w + 2, box.h * 0.07);
    g.fillStyle = C.gold;
    g.fillRect(box.x0 - 1, box.y0 + box.h * 0.84, box.w + 2, box.h * 0.02);
  });
  P.glow((gc, { box: b }) => {
    gc.globalAlpha = 0.78;
    for (const ax of [0.14, 0.45, 0.76]) gc.fillRect(b.x0 + b.w * ax, b.y0 + b.h * 0.18, b.w * 0.1, b.h * 0.38);
  });
  P.innerShade('#5b4324', { alpha: 0.34, blurPx: 8 });
};

export const renaissanceLoggiaPrint = (accentCol = C.indigo) => (P) => {
  const { box, g } = P;
  P.gradient('#f6ecd7', '#dfd0b4', 0.45);
  P.felt(0.38);
  P.marks('brick', { color: '#b49a73', alpha: 0.25, size: 0.09 });
  P.draw(() => {
    g.fillStyle = '#c9b48e';
    g.fillRect(box.x0 - 1, box.y0, box.w + 2, box.h * 0.12);
    g.fillStyle = accentCol;
    g.fillRect(box.x0 - 1, box.y0 + box.h * 0.84, box.w + 2, box.h * 0.08);
    g.fillStyle = C.gold;
    D.ell(g, box.x0 + box.w * 0.5, box.y0 + box.h * 0.76, box.w * 0.06, box.h * 0.055);
    for (const cx of [0.12, 0.34, 0.66, 0.88]) {
      g.fillStyle = '#faf2e1';
      g.fillRect(box.x0 + box.w * (cx - 0.032), box.y0 + box.h * 0.12, box.w * 0.064, box.h * 0.72);
      g.fillStyle = C.gold;
      g.fillRect(box.x0 + box.w * (cx - 0.042), box.y0 + box.h * 0.79, box.w * 0.084, box.h * 0.05);
    }
    g.fillStyle = '#402819';
    g.fillRect(box.x0 + box.w * 0.42, box.y0, box.w * 0.16, box.h * 0.54);
    for (const wx of [0.22, 0.73]) {
      g.fillStyle = accentCol;
      D.poly(g, [[box.x0 + box.w * (wx - 0.03), box.y0 + box.h * 0.63], [box.x0 + box.w * (wx + 0.11), box.y0 + box.h * 0.63], [box.x0 + box.w * (wx + 0.04), box.y0 + box.h * 0.72]]);
      g.fillStyle = '#ffe399';
      g.fillRect(box.x0 + box.w * wx, box.y0 + box.h * 0.34, box.w * 0.08, box.h * 0.27);
    }
  });
  P.glow((gc, { box: b }) => {
    gc.globalAlpha = 0.85;
    gc.fillRect(b.x0 + b.w * 0.43, b.y0 + b.h * 0.04, b.w * 0.14, b.h * 0.46);
    gc.fillRect(b.x0 + b.w * 0.22, b.y0 + b.h * 0.34, b.w * 0.08, b.h * 0.27);
    gc.fillRect(b.x0 + b.w * 0.73, b.y0 + b.h * 0.34, b.w * 0.08, b.h * 0.27);
  });
  P.innerShade('#5d4126', { alpha: 0.32, blurPx: 8 });
};

export const observatoryWallPrint = () => (P) => {
  const { box, g } = P;
  P.gradient('#e6dcc6', '#c2b49a', 0.45);
  P.felt(0.4);
  P.marks('brick', { color: '#8f8168', alpha: 0.32, size: 0.1 });
  P.draw(() => {
    g.fillStyle = C.indigo;
    g.fillRect(box.x0 - 1, box.y0 + box.h * 0.81, box.w + 2, box.h * 0.11);
    g.fillStyle = C.gold;
    g.fillRect(box.x0 - 1, box.y0 + box.h * 0.79, box.w + 2, box.h * 0.025);
    D.ell(g, box.x0 + box.w * 0.5, box.y0 + box.h * 0.62, box.w * 0.18, box.h * 0.12);
    g.fillStyle = C.indigo;
    D.ell(g, box.x0 + box.w * 0.5, box.y0 + box.h * 0.62, box.w * 0.11, box.h * 0.07);
    g.fillStyle = '#ffe59c';
    g.fillRect(box.x0 + box.w * 0.4, box.y0 + box.h * 0.1, box.w * 0.2, box.h * 0.35);
    g.fillStyle = '#5d3e23';
    g.fillRect(box.x0 + box.w * 0.49, box.y0 + box.h * 0.1, box.w * 0.02, box.h * 0.35);
  });
  P.glow((gc, { box: b }) => {
    gc.globalAlpha = 0.88;
    gc.fillRect(b.x0 + b.w * 0.4, b.y0 + b.h * 0.1, b.w * 0.2, b.h * 0.35);
  });
  P.innerShade('#453624', { alpha: 0.34, blurPx: 7 });
};

export const balustradePiece = (w = 4.6, col = C.indigo) => P2.drawnPiece((gg, ink) => {
  const n = 5;
  const bw = w / (n * 1.7);
  gg.fillStyle = ink('#ede2cb'); D.rect(gg, -w / 2, 0, w, 0.22, 0.03);
  for (let i = 0; i < n; i++) {
    const bx = -w / 2 + 0.12 + i * (w - 0.24 - bw) / (n - 1);
    gg.fillStyle = ink('#d6c19d'); D.rect(gg, bx, 0.22, bw, 0.34, 0.04);
    gg.fillStyle = ink(col, 'print'); D.rect(gg, bx + 0.03, 0.26, bw - 0.06, 0.09);
  }
}, { w: w + 0.2, h: 0.65, name: 'balustrade' });

export const roofFinialPiece = (col = C.gold, h = 2.4) => P2.drawnPiece((gg, ink) => {
  gg.fillStyle = ink(C.slate); D.rect(gg, -0.45, 0, 0.9, 0.45, 0.05);
  gg.fillStyle = ink(col); D.rect(gg, -0.07, 0.45, 0.14, h - 0.65, 0.03);
  D.ell(gg, 0, h - 0.15, 0.16, 0.16);
  D.rect(gg, -0.28, h - 0.45, 0.56, 0.1, 0.03);
}, { w: 1.0, h: h + 0.15, name: 'roof finial' });

export const marketStallPrint = (stripeCol = C.terracotta) => (P) => {
  const { box, g } = P;
  P.gradient(P2.shade(C.limestone, 0.06), P2.shade(C.sandstone, -0.14), 0.45);
  P.felt(0.42);
  P.draw(() => {
    g.fillStyle = '#4e311d';
    g.fillRect(box.x0 + box.w * 0.1, box.y0 + box.h * 0.34, box.w * 0.8, box.h * 0.4);
    g.fillStyle = C.wood;
    g.fillRect(box.x0 + box.w * 0.06, box.y0, box.w * 0.88, box.h * 0.35);
    for (const [bx, col] of [[0.18, C.terracotta], [0.36, C.indigo], [0.54, '#5d7c49'], [0.72, C.gold]]) {
      g.fillStyle = col;
      g.fillRect(box.x0 + box.w * bx, box.y0 + box.h * 0.35, box.w * 0.11, box.h * 0.08);
    }
    const stripes = 7;
    const sw = box.w / stripes;
    for (let i = 0; i < stripes; i++) {
      g.fillStyle = i % 2 === 0 ? stripeCol : '#f6ebd4';
      g.fillRect(box.x0 + i * sw, box.y0 + box.h * 0.72, sw + 0.5, box.h * 0.28);
    }
    g.fillStyle = C.gold;
    g.fillRect(box.x0, box.y0 + box.h * 0.7, box.w, box.h * 0.04);
  });
  P.glow((gc, { box: b }) => {
    gc.globalAlpha = 0.78;
    gc.fillRect(b.x0 + b.w * 0.2, b.y0 + b.h * 0.46, b.w * 0.6, b.h * 0.2);
  });
  P.innerShade('#4e3319', { alpha: 0.32, blurPx: 7 });
};

export const oakTreePiece = (h = 7.4) => {
  const w = h * 0.78;
  const pts = P2.fromDrawing((gg) => {
    D.rect(gg, -0.26, 0, 0.52, h * 0.5, 0.08);
    D.ell(gg, 0, h * 0.68, w * 0.38, h * 0.24);
    D.ell(gg, -w * 0.2, h * 0.58, w * 0.24, h * 0.18);
    D.ell(gg, w * 0.2, h * 0.58, w * 0.24, h * 0.18);
    D.ell(gg, 0, h * 0.84, w * 0.26, h * 0.17);
  }, { w: w + 0.4, h: h + 0.3, name: 'oak tree' });
  const paint = (P) => {
    const { box, g } = P;
    P.gradient(C.foliageLight, P2.shade(C.foliage, -0.16), 0.46);
    P.felt(0.42);
    P.draw(() => {
      g.fillStyle = C.timber;
      g.fillRect(box.x0 + box.w * 0.42, box.y0, box.w * 0.16, box.h * 0.48);
    });
    P.marks('leaf', { color: P2.shade(C.foliage, -0.28), alpha: 0.42, size: 0.09, region: { ...box, y0: box.y0 + box.h * 0.42 } });
    P.innerShade(P2.shade(C.foliage, -0.55), { alpha: 0.3, blurPx: 8 });
  };
  return [pts, paint];
};

export const cypressTreePiece = (h = 7.0) => {
  const pts = P2.fromDrawing((gg) => {
    D.rect(gg, -0.16, 0, 0.32, h * 0.25, 0.05);
    D.ell(gg, 0, h * 0.58, 0.88, h * 0.41);
  }, { w: 2.1, h: h + 0.25, name: 'cypress tree' });
  const paint = (P) => {
    const { box, g } = P;
    P.gradient('#668854', '#3b5632', 0.45);
    P.felt(0.4);
    P.draw(() => {
      g.fillStyle = C.timber;
      g.fillRect(box.x0 + box.w * 0.42, box.y0, box.w * 0.16, box.h * 0.2);
    });
    P.marks('leaf', { color: '#293e22', alpha: 0.38, size: 0.08, region: { ...box, y0: box.y0 + box.h * 0.18 } });
    P.innerShade('#22331b', { alpha: 0.32, blurPx: 7 });
  };
  return [pts, paint];
};

export const shrubPiece = (rnd, w = 2.8) => [
  P2.roughen(P2.shape.mound(rnd, { w, h: w * 0.55, lobes: 7, depth: 0.15 }), rnd),
  (P) => {
    P.gradient(C.meadowLight, P2.shade(C.foliage, -0.12), 0.5);
    P.felt(0.4);
    P.marks('dot', { color: C.terracotta, alpha: 0.55, size: 0.05, density: 0.4 });
    P.innerShade(P2.shade(C.foliage, -0.55), { alpha: 0.3, blurPx: 6 });
  },
];

export const tuftPiece = (rnd, w = 2.4, h = 1.8) => [
  P2.shape.mound(rnd, { w, h, lobes: 7, depth: 0.36 }),
  plain(C.reed),
];

export const rockPiece = (rnd, w = 2.8) => [
  P2.roughen(P2.shape.mound(rnd, { w, h: w * 0.5, lobes: 5, depth: 0.14 }), rnd),
  (P) => {
    P.gradient('#c8bea9', '#998e7a', 0.45);
    P.felt(0.4);
    P.marks('tick', { color: '#6b6252', alpha: 0.35, size: 0.05, angle: 0.5 });
    P.innerShade('#453e33', { alpha: 0.34, blurPx: 7 });
  },
];

export const rhineBoatPiece = () => {
  const pts = P2.fromDrawing((gg) => {
    D.poly(gg, [[-1.85, 0.72], [-1.35, 0.02], [1.35, 0.02], [1.85, 0.72], [1.22, 0.5], [-1.22, 0.5]]);
    D.rect(gg, -0.07, 0.45, 0.14, 2.2);
    D.rect(gg, -0.95, 2.05, 1.9, 0.13);
    D.poly(gg, [[-0.86, 0.9], [0.86, 0.9], [0.92, 2.04], [-0.92, 2.04]]);
  }, { w: 4.0, h: 2.85, name: 'rhine boat' });
  const paint = (P) => {
    const { box, g } = P;
    P.gradient('#f6ecd4', '#e3d0a9', 0.45);
    P.felt(0.4);
    P.draw(() => {
      g.fillStyle = C.indigo; g.fillRect(box.x0 + box.w * 0.28, box.y0 + box.h * 0.44, box.w * 0.44, box.h * 0.12);
      g.fillStyle = C.gold; g.fillRect(box.x0 + box.w * 0.28, box.y0 + box.h * 0.58, box.w * 0.44, box.h * 0.06);
      g.fillStyle = C.wood; g.fillRect(box.x0 - 1, box.y0 - 1, box.w + 2, box.h * 0.25 + 1);
      g.fillStyle = C.terracotta; g.fillRect(box.x0 - 1, box.y0 + box.h * 0.18, box.w + 2, box.h * 0.04);
    });
    P.innerShade('#4a2d15', { alpha: 0.32, blurPx: 6 });
  };
  return [pts, paint];
};

export const lanternPostPiece = () => {
  const [pts, basePaint] = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink('#44372d');
    D.rect(gg, -0.22, 0, 0.44, 0.2, 0.04);
    D.rect(gg, -0.08, 0.18, 0.16, 2.15);
    D.rect(gg, -0.32, 2.28, 0.64, 0.12, 0.03);
    gg.fillStyle = ink('#ffd87a', 'print');
    D.rect(gg, -0.24, 1.82, 0.48, 0.46, 0.06);
    gg.fillStyle = ink('#44372d');
    D.poly(gg, [[-0.3, 2.4], [0.3, 2.4], [0, 2.7]]);
  }, { w: 0.9, h: 2.8, name: 'lantern post' });
  const paint = (P) => {
    basePaint(P);
    P.glow((gc, { box }) => {
      gc.globalAlpha = 0.92;
      gc.fillRect(box.x0 + box.w * 0.22, box.y0 + box.h * 0.64, box.w * 0.56, box.h * 0.19);
    });
  };
  return [pts, paint];
};

export const waterSwanPiece = () => P2.drawnPiece((gg, ink) => {
  gg.fillStyle = ink('#f8f1e4');
  D.ell(gg, 0, 0.32, 0.52, 0.26);
  D.poly(gg, [[0.3, 0.42], [0.46, 0.94], [0.6, 0.94], [0.46, 0.4]]);
  gg.fillStyle = ink('#d67e32');
  D.poly(gg, [[0.56, 0.94], [0.88, 0.82], [0.56, 0.85]]);
}, { w: 1.5, h: 1.15, name: 'river bird' });

export const npcFigure = (robeCol, sashCol, headWear = 'cap', name = 'npc') => P2.drawnPiece((gg, ink) => {
  gg.fillStyle = ink(robeCol);
  D.rect(gg, -0.34, 0, 0.68, 1.72, 0.12);
  gg.fillStyle = ink(sashCol, 'print');
  D.rect(gg, -0.34, 0.86, 0.68, 0.16);
  gg.fillStyle = ink(C.skin);
  D.ell(gg, 0, 2.0, 0.25, 0.26);
  gg.fillStyle = ink('#2c1d13', 'print');
  D.ell(gg, -0.09, 2.02, 0.03, 0.035);
  D.ell(gg, 0.09, 2.02, 0.03, 0.035);
  if (headWear === 'monk') {
    gg.fillStyle = ink('#6a4a33');
    D.ell(gg, 0, 2.12, 0.27, 0.14);
    gg.fillStyle = ink(C.skin, 'print');
    D.ell(gg, 0, 2.19, 0.16, 0.07);
  } else if (headWear === 'barett') {
    gg.fillStyle = ink(sashCol);
    D.ell(gg, 0, 2.22, 0.38, 0.15);
    gg.fillStyle = ink(C.gold, 'print');
    D.rect(gg, -0.28, 2.12, 0.56, 0.06, 0.02);
  } else if (headWear === 'hood') {
    gg.fillStyle = ink('#efe3cb');
    D.poly(gg, [[-0.36, 1.92], [0.36, 1.92], [0.24, 2.34], [-0.24, 2.34]]);
  } else if (headWear === 'scholar') {
    gg.fillStyle = ink(C.indigo);
    D.rect(gg, -0.32, 2.14, 0.64, 0.22, 0.05);
    gg.fillStyle = ink(C.gold, 'print');
    D.rect(gg, -0.34, 2.11, 0.68, 0.06, 0.02);
  } else if (headWear === 'aztec') {
    gg.fillStyle = ink('#2ea39c');
    D.poly(gg, [[-0.36, 2.12], [0.36, 2.12], [0.24, 2.48], [-0.24, 2.48]]);
    gg.fillStyle = ink(C.gold, 'print');
    D.rect(gg, -0.28, 2.08, 0.56, 0.08, 0.02);
  } else {
    gg.fillStyle = ink('#ede1c6');
    D.ell(gg, 0, 2.16, 0.27, 0.14);
  }
}, { w: 1.0, h: 2.75, name });

export const itemPiece = (kind) => {
  if (kind === 'pergament') {
    return P2.drawnPiece((gg, ink) => {
      gg.fillStyle = ink('#efe0be'); D.rect(gg, -0.44, 0.18, 0.88, 1.02, 0.08);
      gg.fillStyle = ink(C.wood); D.rect(gg, -0.54, 0.16, 0.12, 1.06, 0.04); D.rect(gg, 0.42, 0.16, 0.12, 1.06, 0.04);
      gg.fillStyle = ink(C.terracotta, 'print'); D.rect(gg, -0.26, 0.78, 0.52, 0.12); D.rect(gg, -0.26, 0.5, 0.52, 0.1);
    }, { w: 1.25, h: 1.38, name: 'pergament' });
  }
  if (kind === 'lumpenpapier') {
    return P2.drawnPiece((gg, ink) => {
      gg.fillStyle = ink('#faf2df');
      D.rect(gg, -0.5, 0.08, 1.0, 0.24, 0.04);
      D.rect(gg, -0.46, 0.3, 0.92, 0.24, 0.04);
      D.rect(gg, -0.48, 0.52, 0.96, 0.24, 0.04);
      gg.fillStyle = ink(C.indigo, 'print');
      D.rect(gg, -0.22, 0.06, 0.44, 0.72, 0.03);
    }, { w: 1.2, h: 0.95, name: 'paper stack' });
  }
  if (kind === 'kupferstich') {
    return P2.drawnPiece((gg, ink) => {
      gg.fillStyle = ink('#c87145'); D.rect(gg, -0.52, 0.12, 1.04, 0.98, 0.06);
      gg.fillStyle = ink(C.gold, 'print');
      D.ell(gg, 0, 0.61, 0.34, 0.34);
      gg.fillStyle = ink('#6e3a20', 'print');
      D.rect(gg, -0.32, 0.59, 0.64, 0.05);
      D.rect(gg, -0.025, 0.27, 0.05, 0.68);
    }, { w: 1.25, h: 1.25, name: 'copper plate' });
  }
  if (kind === 'gewuerzliste') {
    return P2.drawnPiece((gg, ink) => {
      gg.fillStyle = ink('#c88a4a'); D.ell(gg, -0.22, 0.36, 0.26, 0.34); D.ell(gg, 0.22, 0.36, 0.26, 0.34);
      gg.fillStyle = ink('#b3543a', 'print'); D.ell(gg, 0, 0.7, 0.3, 0.32);
      gg.fillStyle = ink('#f4e8cd', 'print'); D.rect(gg, -0.18, 0.22, 0.36, 0.56, 0.04);
    }, { w: 1.2, h: 1.15, name: 'spice cargo' });
  }
  if (kind === 'portolankarte') {
    return P2.drawnPiece((gg, ink) => {
      gg.fillStyle = ink('#efe0be'); D.rect(gg, -0.54, 0.16, 1.08, 0.96, 0.06);
      gg.fillStyle = ink('#2d5894', 'print'); D.ell(gg, 0, 0.64, 0.3, 0.3);
      gg.fillStyle = ink(C.gold, 'print');
      D.rect(gg, -0.38, 0.62, 0.76, 0.04); D.rect(gg, -0.02, 0.26, 0.04, 0.76);
      gg.fillStyle = ink(C.terracotta, 'print'); D.rect(gg, -0.58, 0.14, 0.1, 1.0, 0.03);
    }, { w: 1.32, h: 1.25, name: 'portolan chart' });
  }
  if (kind === 'kakaobohnen') {
    return P2.drawnPiece((gg, ink) => {
      gg.fillStyle = ink('#7b4827'); D.ell(gg, 0, 0.45, 0.48, 0.44);
      gg.fillStyle = ink('#b05442', 'print'); D.ell(gg, -0.18, 0.65, 0.22, 0.26); D.ell(gg, 0.18, 0.65, 0.22, 0.26);
      gg.fillStyle = ink('#e0a832', 'print'); D.rect(gg, -0.26, 0.38, 0.52, 0.1);
    }, { w: 1.2, h: 1.05, name: 'cacao basket' });
  }
  if (kind === 'amatepapier') {
    return P2.drawnPiece((gg, ink) => {
      gg.fillStyle = ink('#e8d2a6'); D.rect(gg, -0.52, 0.14, 1.04, 0.96, 0.05);
      gg.fillStyle = ink('#2ea39c', 'print'); D.rect(gg, -0.36, 0.76, 0.72, 0.14);
      gg.fillStyle = ink('#b05442', 'print'); D.ell(gg, -0.16, 0.46, 0.16, 0.18);
      gg.fillStyle = ink('#e0a832', 'print'); D.ell(gg, 0.18, 0.46, 0.16, 0.18);
    }, { w: 1.25, h: 1.2, name: 'amate codex' });
  }
  return P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(C.gold); D.rect(gg, -0.38, 0.1, 0.76, 0.9, 0.08);
    gg.fillStyle = ink(C.indigo, 'print'); D.ell(gg, 0, 0.55, 0.2, 0.2);
  }, { w: 1.0, h: 1.15, name: kind });
};

export const goldLetterPiece = (letter = 'H') => {
  const [pts, basePaint] = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink(C.indigo);
    D.rect(gg, -0.36, 0, 0.72, 0.24, 0.05);
    gg.fillStyle = ink('#e7b63e');
    D.rect(gg, -0.38, 0.24, 0.76, 0.96, 0.1);
    gg.fillStyle = ink('#fff2b2', 'print');
    D.rect(gg, -0.3, 0.32, 0.6, 0.8, 0.06);
  }, { w: 1.0, h: 1.35, name: `gold letter ${letter}` });
  const paint = (P) => {
    const { box, g } = P;
    basePaint(P);
    P.draw(() => {
      g.save();
      g.translate(box.x0 + box.w * 0.5, box.y0 + box.h * 0.56);
      g.scale(1, -1);
      g.fillStyle = C.ink;
      g.font = `700 ${Math.round(box.h * 0.42)}px Georgia, serif`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(letter, 0, 0);
      g.restore();
    });
    P.glow((gc, { box: b }) => {
      gc.globalAlpha = 0.72;
      gc.fillRect(b.x0 + b.w * 0.2, b.y0 + b.h * 0.26, b.w * 0.6, b.h * 0.62);
    });
  };
  return [pts, paint];
};

export const bannerPiece = (col = C.indigo) => P2.drawnPiece((gg, ink) => {
  gg.fillStyle = ink(C.wood); D.rect(gg, -0.06, 0, 0.12, 2.9, 0.03);
  gg.fillStyle = ink(col); D.poly(gg, [[0.06, 2.75], [1.2, 2.35], [0.06, 1.95]]);
  gg.fillStyle = ink(C.gold, 'print'); D.ell(gg, 0.44, 2.35, 0.15, 0.15);
}, { w: 1.45, h: 3.05, name: 'city banner' });

export const bookCratePiece = () => P2.drawnPiece((gg, ink) => {
  gg.fillStyle = ink(C.wood); D.rect(gg, -0.58, 0, 1.16, 0.52, 0.06);
  gg.fillStyle = ink(C.terracotta, 'print'); D.rect(gg, -0.44, 0.52, 0.42, 0.24, 0.03);
  gg.fillStyle = ink(C.indigo, 'print'); D.rect(gg, 0.02, 0.52, 0.42, 0.28, 0.03);
  gg.fillStyle = ink(C.gold, 'print'); D.rect(gg, -0.28, 0.76, 0.54, 0.18, 0.03);
}, { w: 1.35, h: 1.05, name: 'book crate' });

export const sealMarkerPiece = () => {
  const pts = P2.fromDrawing((gg) => {
    D.rect(gg, -0.1, 0, 0.2, 0.52);
    D.ell(gg, 0, 0.98, 0.54, 0.54);
  }, { w: 1.25, h: 1.65, name: 'quest marker' });
  const paint = (P) => {
    const { box, g } = P;
    P.gradient('#f2cc63', '#c88725', 0.45);
    P.felt(0.35);
    P.draw(() => {
      g.fillStyle = C.indigo;
      D.ell(g, box.x0 + box.w * 0.5, box.y0 + box.h * 0.6, box.w * 0.23, box.h * 0.19);
    });
    P.innerShade(C.ink, { alpha: 0.28, blurPx: 4 });
  };
  return [pts, paint];
};

// ---- Kapitel 2 Bausteine: Lissabon (Azulejos), Torre de Belém, Werft, Karavelle, Palmen, Taíno-Bohío ---------------

export const azulejoHousePrint = ({ stripeCol = '#2d5894' } = {}) => (P) => {
  const { box, g } = P;
  P.gradient('#faf2e3', '#e5d6ba', 0.45);
  P.felt(0.38);
  P.marks('brick', { color: '#bfb093', alpha: 0.16, size: 0.08 });
  P.draw(() => {
    g.fillStyle = '#d3c2a4';
    g.fillRect(box.x0, box.y0, box.w * 0.06, box.h);
    g.fillRect(box.x0 + box.w * 0.94, box.y0, box.w * 0.06, box.h);
    g.fillStyle = stripeCol;
    g.fillRect(box.x0 - 1, box.y0, box.w + 2, box.h * 0.28);
    g.fillRect(box.x0 - 1, box.y0 + box.h * 0.83, box.w + 2, box.h * 0.09);
    g.fillStyle = '#faf2e3';
    for (let k = 0.08; k <= 0.92; k += 0.11) {
      const cx = box.x0 + box.w * k, cy = box.y0 + box.h * 0.14;
      D.poly(g, [[cx, cy - box.h * 0.065], [cx + box.w * 0.036, cy], [cx, cy + box.h * 0.065], [cx - box.w * 0.036, cy]]);
      D.ell(g, cx, box.y0 + box.h * 0.875, box.w * 0.022, box.h * 0.028);
    }
    g.fillStyle = '#d3c2a4';
    g.fillRect(box.x0 + box.w * 0.38, box.y0, box.w * 0.24, box.h * 0.46);
    g.fillStyle = '#5d371e';
    g.fillRect(box.x0 + box.w * 0.41, box.y0, box.w * 0.18, box.h * 0.41);
    D.ell(g, box.x0 + box.w * 0.5, box.y0 + box.h * 0.41, box.w * 0.09, box.h * 0.075);
    for (const wx of [0.15, 0.72]) {
      g.fillStyle = stripeCol;
      g.fillRect(box.x0 + box.w * (wx - 0.03), box.y0 + box.h * 0.52, box.w * 0.19, box.h * 0.24);
      g.fillStyle = '#ffe59c';
      g.fillRect(box.x0 + box.w * wx, box.y0 + box.h * 0.54, box.w * 0.13, box.h * 0.2);
      g.fillStyle = '#2c241d';
      g.fillRect(box.x0 + box.w * (wx - 0.02), box.y0 + box.h * 0.47, box.w * 0.17, box.h * 0.05);
    }
  });
  P.glow((gc, { box: b }) => {
    gc.globalAlpha = 0.86;
    gc.fillRect(b.x0 + b.w * 0.42, b.y0 + b.h * 0.04, b.w * 0.16, b.h * 0.38);
    gc.fillRect(b.x0 + b.w * 0.15, b.y0 + b.h * 0.54, b.w * 0.13, b.h * 0.2);
    gc.fillRect(b.x0 + b.w * 0.72, b.y0 + b.h * 0.54, b.w * 0.13, b.h * 0.2);
  });
  P.innerShade('#4e3824', { alpha: 0.3, blurPx: 7 });
};

export const manuelineTowerPrint = () => (P) => {
  const { box, g } = P;
  P.gradient('#f2e6cf', '#d5c2a0', 0.46);
  P.felt(0.4);
  P.marks('brick', { color: '#9c8660', alpha: 0.34, size: 0.1 });
  P.draw(() => {
    g.fillStyle = '#2d5894';
    g.fillRect(box.x0 - 1, box.y0 + box.h * 0.78, box.w + 2, box.h * 0.08);
    g.fillStyle = C.gold;
    g.fillRect(box.x0 - 1, box.y0 + box.h * 0.75, box.w + 2, box.h * 0.03);
    const cx = box.x0 + box.w * 0.5, cy = box.y0 + box.h * 0.63;
    g.fillStyle = '#b34232';
    g.fillRect(cx - box.w * 0.03, cy - box.h * 0.07, box.w * 0.06, box.h * 0.14);
    g.fillRect(cx - box.w * 0.08, cy - box.h * 0.02, box.w * 0.16, box.h * 0.04);
    for (const wx of [0.22, 0.68]) {
      g.fillStyle = '#4e3522';
      g.fillRect(box.x0 + box.w * wx, box.y0 + box.h * 0.34, box.w * 0.1, box.h * 0.2);
      g.fillStyle = '#ffe399';
      g.fillRect(box.x0 + box.w * (wx + 0.015), box.y0 + box.h * 0.36, box.w * 0.07, box.h * 0.16);
    }
    g.fillStyle = '#53341d';
    g.fillRect(box.x0 + box.w * 0.39, box.y0, box.w * 0.22, box.h * 0.28);
  });
  P.glow((gc, { box: b }) => {
    gc.globalAlpha = 0.84;
    gc.fillRect(b.x0 + b.w * 0.23, b.y0 + b.h * 0.36, b.w * 0.07, b.h * 0.16);
    gc.fillRect(b.x0 + b.w * 0.69, b.y0 + b.h * 0.36, b.w * 0.07, b.h * 0.16);
    gc.fillRect(b.x0 + b.w * 0.41, b.y0 + b.h * 0.03, b.w * 0.18, b.h * 0.22);
  });
  P.innerShade('#4e3824', { alpha: 0.34, blurPx: 8 });
};

export const shipyardPrint = () => (P) => {
  const { box, g } = P;
  P.gradient('#e6d4b3', '#caa877', 0.45);
  P.felt(0.42);
  P.marks('brick', { color: '#8f6940', alpha: 0.28, size: 0.1 });
  P.draw(() => {
    g.fillStyle = C.timber;
    g.fillRect(box.x0, box.y0 + box.h * 0.84, box.w, box.h * 0.08);
    for (const vx of [0.08, 0.34, 0.66, 0.92]) {
      g.fillRect(box.x0 + box.w * vx, box.y0, box.w * 0.05, box.h * 0.86);
    }
    g.fillStyle = '#6c4223';
    g.fillRect(box.x0 + box.w * 0.38, box.y0, box.w * 0.24, box.h * 0.62);
    g.fillStyle = '#ffe196';
    g.fillRect(box.x0 + box.w * 0.16, box.y0 + box.h * 0.42, box.w * 0.14, box.h * 0.22);
    g.fillRect(box.x0 + box.w * 0.7, box.y0 + box.h * 0.42, box.w * 0.14, box.h * 0.22);
  });
  P.glow((gc, { box: b }) => {
    gc.globalAlpha = 0.82;
    gc.fillRect(b.x0 + b.w * 0.16, b.y0 + b.h * 0.42, b.w * 0.14, b.h * 0.22);
    gc.fillRect(b.x0 + b.w * 0.7, b.y0 + b.h * 0.42, b.w * 0.14, b.h * 0.22);
  });
  P.innerShade('#4e3218', { alpha: 0.34, blurPx: 7 });
};

export const palmPiece = (h = 7.8) => {
  const w = h * 0.74;
  const pts = P2.fromDrawing((gg) => {
    D.rect(gg, -0.22, 0, 0.44, h * 0.62, 0.1);
    for (let i = 0; i < 6; i++) {
      const a = -2.55 + i * 1.02;
      gg.save(); gg.translate(0, h * 0.63); gg.rotate(a); D.ell(gg, 0, h * 0.19, w * 0.14, h * 0.22); gg.restore();
    }
  }, { w: w + 0.6, h: h + 0.4, name: 'palm' });
  const paint = (P) => {
    const { box, g } = P;
    P.gradient('#789e52', '#4c6d36', 0.45); P.felt(0.42);
    P.draw(() => {
      g.fillStyle = C.timber; g.fillRect(box.x0 + box.w * 0.41, box.y0, box.w * 0.18, box.h * 0.62);
      g.fillStyle = P2.shade(C.timber, -0.3);
      for (let k = 0.06; k < 0.6; k += 0.07) g.fillRect(box.x0 + box.w * 0.41, box.y0 + box.h * k, box.w * 0.18, box.h * 0.02);
      g.fillStyle = '#8b5e34';
      D.ell(g, box.x0 + box.w * 0.45, box.y0 + box.h * 0.59, box.w * 0.06, box.h * 0.04);
      D.ell(g, box.x0 + box.w * 0.55, box.y0 + box.h * 0.59, box.w * 0.06, box.h * 0.04);
    });
    P.marks('leaf', { color: '#3b5929', alpha: 0.42, size: 0.09, region: { ...box, y0: box.y0 + box.h * 0.54 } });
    P.innerShade('#2c441e', { alpha: 0.3, blurPx: 8 });
  };
  return [pts, paint];
};

export const caravelPiece = (scaleLabel = 'caravel') => {
  const pts = P2.fromDrawing((gg) => {
    D.poly(gg, [[-2.0, 0.85], [-1.45, 0.02], [1.45, 0.02], [1.95, 1.05], [1.15, 1.05], [1.0, 0.68], [-1.35, 0.68]]);
    D.rect(gg, -0.18, 0.64, 0.14, 2.75);
    D.rect(gg, -1.1, 2.75, 1.9, 0.12);
    D.poly(gg, [[-1.0, 1.1], [0.74, 1.1], [0.84, 2.74], [-1.06, 2.74]]);
    D.rect(gg, 0.96, 0.95, 0.11, 1.9);
    D.poly(gg, [[0.56, 1.25], [1.75, 1.25], [1.02, 2.72]]);
  }, { w: 4.3, h: 3.6, name: scaleLabel });
  const paint = (P) => {
    const { box, g } = P;
    P.gradient('#faf0da', '#e3cfa7', 0.45);
    P.felt(0.4);
    P.draw(() => {
      g.fillStyle = '#b34232';
      g.fillRect(box.x0 + box.w * 0.4, box.y0 + box.h * 0.4, box.w * 0.055, box.h * 0.28);
      g.fillRect(box.x0 + box.w * 0.31, box.y0 + box.h * 0.51, box.w * 0.23, box.h * 0.055);
      g.fillStyle = C.wood;
      g.fillRect(box.x0 - 1, box.y0 - 1, box.w + 2, box.h * 0.27 + 1);
      g.fillStyle = C.gold;
      g.fillRect(box.x0 - 1, box.y0 + box.h * 0.2, box.w + 2, box.h * 0.045);
      g.fillStyle = '#2d5894';
      g.fillRect(box.x0 + box.w * 0.64, box.y0 + box.h * 0.45, box.w * 0.24, box.h * 0.08);
    });
    P.innerShade('#4a2d15', { alpha: 0.32, blurPx: 6 });
  };
  return [pts, paint];
};

export const tainoHutPrint = () => (P) => {
  const { box, g } = P;
  P.gradient('#dec08c', '#b38953', 0.45);
  P.felt(0.45);
  P.marks('hatch', { color: '#70512c', alpha: 0.38, size: 0.08 });
  P.draw(() => {
    g.fillStyle = '#6c4221';
    for (const px of [0.08, 0.28, 0.72, 0.92]) {
      g.fillRect(box.x0 + box.w * px, box.y0, box.w * 0.05, box.h * 0.85);
    }
    g.fillStyle = '#b34c38';
    g.fillRect(box.x0 - 1, box.y0 + box.h * 0.72, box.w + 2, box.h * 0.09);
    g.fillStyle = '#f2e4c4';
    for (let k = 0.16; k <= 0.84; k += 0.17) {
      D.ell(g, box.x0 + box.w * k, box.y0 + box.h * 0.765, box.w * 0.03, box.h * 0.03);
    }
    g.fillStyle = '#4c2e18';
    g.fillRect(box.x0 + box.w * 0.39, box.y0, box.w * 0.22, box.h * 0.58);
    g.fillStyle = '#e7c98f';
    g.fillRect(box.x0 - 1, box.y0 + box.h * 0.82, box.w + 2, box.h * 0.11);
  });
  P.glow((gc, { box: b }) => {
    gc.globalAlpha = 0.75;
    gc.fillRect(b.x0 + b.w * 0.41, b.y0 + b.h * 0.05, b.w * 0.18, b.h * 0.48);
  });
  P.innerShade('#4a3118', { alpha: 0.34, blurPx: 7 });
};

export const palmThatchPrint = () => (P) => {
  const { box, g } = P;
  P.gradient('#d4b16f', '#a67f43', 0.46);
  P.felt(0.45);
  P.marks('hatch', { color: '#6b4d22', alpha: 0.42, size: 0.09 });
  P.draw(() => {
    g.fillStyle = '#735327';
    g.fillRect(box.x0 - 1, box.y0, box.w + 2, box.h * 0.09);
    g.fillRect(box.x0 - 1, box.y0 + box.h * 0.46, box.w + 2, box.h * 0.06);
  });
  P.innerShade('#4a3118', { alpha: 0.32, blurPx: 6 });
};

export const nauticalInstrumentPiece = (symbol = 'N') => {
  const [pts, basePaint] = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink('#2d5894');
    D.rect(gg, -0.34, 0, 0.68, 0.24, 0.05);
    gg.fillStyle = ink('#e7b63e');
    D.ell(gg, 0, 0.78, 0.48, 0.48);
    gg.fillStyle = ink('#fff4be', 'print');
    D.ell(gg, 0, 0.78, 0.34, 0.34);
  }, { w: 1.15, h: 1.4, name: `nautical ${symbol}` });
  const paint = (P) => {
    const { box, g } = P;
    basePaint(P);
    P.draw(() => {
      g.save();
      g.translate(box.x0 + box.w * 0.5, box.y0 + box.h * 0.56);
      g.scale(1, -1);
      g.fillStyle = '#2d5894';
      g.font = `700 ${Math.round(box.h * 0.3)}px Georgia, serif`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(symbol, 0, 0);
      g.restore();
    });
    P.glow((gc, { box: b }) => {
      gc.globalAlpha = 0.78;
      gc.fillRect(b.x0 + b.w * 0.18, b.y0 + b.h * 0.24, b.w * 0.64, b.h * 0.62);
    });
  };
  return [pts, paint];
};

// ---- Kapitel 3 Bausteine: Tenochtitlán (Azteken-Stuck, Templo Mayor, Markt, Chinampas, Kanu & Jade-Siegel) -----

export const aztecStuccoPrint = (accentCol = '#b05442', { variant = 'temple' } = {}) => (P) => {
  const { box, g } = P;
  P.gradient('#f2e9d6', '#d8cab0', 0.45);
  P.felt(0.4);
  P.marks('brick', { color: '#a89678', alpha: 0.22, size: 0.09 });
  P.draw(() => {
    g.fillStyle = accentCol;
    g.fillRect(box.x0 - 1, box.y0 + box.h * 0.76, box.w + 2, box.h * 0.16);
    g.fillStyle = '#2ea39c';
    g.fillRect(box.x0 - 1, box.y0 + box.h * 0.74, box.w + 2, box.h * 0.03);
    for (let k = 0.14; k <= 0.86; k += 0.18) {
      g.fillStyle = '#e0a832';
      D.ell(g, box.x0 + box.w * k, box.y0 + box.h * 0.84, box.w * 0.045, box.h * 0.05);
      g.fillStyle = '#2ea39c';
      D.ell(g, box.x0 + box.w * k, box.y0 + box.h * 0.84, box.w * 0.022, box.h * 0.025);
    }
    g.fillStyle = '#9e3242';
    g.fillRect(box.x0 - 1, box.y0, box.w + 2, box.h * 0.11);
    if (variant === 'shrine') {
      g.fillStyle = '#2c1e16';
      g.fillRect(box.x0 + box.w * 0.34, box.y0 + box.h * 0.08, box.w * 0.32, box.h * 0.56);
      g.fillStyle = '#e0a832';
      g.fillRect(box.x0 + box.w * 0.3, box.y0 + box.h * 0.62, box.w * 0.4, box.h * 0.06);
    } else {
      g.fillStyle = '#6c3e20';
      g.fillRect(box.x0 + box.w * 0.36, box.y0 + box.h * 0.54, box.w * 0.28, box.h * 0.07);
      g.fillStyle = '#2c1e16';
      g.fillRect(box.x0 + box.w * 0.39, box.y0, box.w * 0.22, box.h * 0.54);
      for (const wx of [0.15, 0.75]) {
        g.fillStyle = '#ffd984';
        g.fillRect(box.x0 + box.w * wx, box.y0 + box.h * 0.36, box.w * 0.1, box.h * 0.22);
      }
    }
  });
  P.glow((gc, { box: b }) => {
    gc.globalAlpha = 0.84;
    if (variant === 'shrine') {
      gc.fillRect(b.x0 + b.w * 0.36, b.y0 + b.h * 0.12, b.w * 0.28, b.h * 0.48);
    } else {
      gc.fillRect(b.x0 + b.w * 0.41, b.y0 + b.h * 0.04, b.w * 0.18, b.h * 0.46);
      gc.fillRect(b.x0 + b.w * 0.15, b.y0 + b.h * 0.36, b.w * 0.1, b.h * 0.22);
      gc.fillRect(b.x0 + b.w * 0.75, b.y0 + b.h * 0.36, b.w * 0.1, b.h * 0.22);
    }
  });
  P.innerShade('#4e3824', { alpha: 0.34, blurPx: 8 });
};

export const aztecAwningPrint = (stripeCol = '#9e3242') => (P) => {
  const { box, g } = P;
  P.gradient('#f2e6cf', '#cfb893', 0.45);
  P.felt(0.42);
  P.draw(() => {
    g.fillStyle = '#4a2d1b';
    g.fillRect(box.x0 + box.w * 0.1, box.y0 + box.h * 0.32, box.w * 0.8, box.h * 0.4);
    g.fillStyle = C.wood;
    g.fillRect(box.x0 + box.w * 0.06, box.y0, box.w * 0.88, box.h * 0.34);
    for (const [cx, col] of [[0.2, '#6c3e20'], [0.4, '#e0a832'], [0.6, '#2ea39c'], [0.78, '#b05442']]) {
      g.fillStyle = col;
      D.ell(g, box.x0 + box.w * cx, box.y0 + box.h * 0.39, box.w * 0.065, box.h * 0.065);
    }
    const stripes = 7, sw = box.w / stripes;
    for (let i = 0; i < stripes; i++) {
      g.fillStyle = i % 2 === 0 ? stripeCol : '#faf0da';
      g.fillRect(box.x0 + i * sw, box.y0 + box.h * 0.72, sw + 0.5, box.h * 0.28);
    }
    g.fillStyle = '#e0a832';
    g.fillRect(box.x0, box.y0 + box.h * 0.7, box.w, box.h * 0.04);
  });
  P.glow((gc, { box: b }) => {
    gc.globalAlpha = 0.78;
    gc.fillRect(b.x0 + b.w * 0.2, b.y0 + b.h * 0.44, b.w * 0.6, b.h * 0.2);
  });
  P.innerShade('#4e3319', { alpha: 0.32, blurPx: 7 });
};

export const aztecCanoePiece = () => {
  const pts = P2.fromDrawing((gg) => {
    D.poly(gg, [[-1.9, 0.62], [-1.35, 0.02], [1.35, 0.02], [1.9, 0.62], [1.25, 0.48], [-1.25, 0.48]]);
    D.rect(gg, -0.55, 0.48, 1.1, 0.36, 0.06);
    D.rect(gg, -0.06, 0.3, 0.12, 1.55, 0.03);
  }, { w: 4.1, h: 2.0, name: 'aztec canoe' });
  const paint = (P) => {
    const { box, g } = P;
    P.gradient('#945f35', '#683f20', 0.45);
    P.felt(0.42);
    P.draw(() => {
      g.fillStyle = '#2ea39c';
      g.fillRect(box.x0 - 1, box.y0 + box.h * 0.22, box.w + 2, box.h * 0.08);
      g.fillStyle = '#e0a832';
      g.fillRect(box.x0 + box.w * 0.35, box.y0 + box.h * 0.3, box.w * 0.3, box.h * 0.16);
      g.fillStyle = '#b05442';
      D.ell(g, box.x0 + box.w * 0.42, box.y0 + box.h * 0.42, box.w * 0.05, box.h * 0.07);
      D.ell(g, box.x0 + box.w * 0.58, box.y0 + box.h * 0.42, box.w * 0.05, box.h * 0.07);
    });
    P.innerShade('#3b2210', { alpha: 0.32, blurPx: 6 });
  };
  return [pts, paint];
};

export const maizeCropPiece = (h = 3.6) => P2.drawnPiece((gg, ink) => {
  gg.fillStyle = ink('#4c7c3e');
  for (const dx of [-0.55, 0, 0.55]) {
    D.rect(gg, dx - 0.1, 0, 0.2, h * 0.88, 0.04);
    D.ell(gg, dx - 0.25, h * 0.48, 0.26, 0.12);
    D.ell(gg, dx + 0.25, h * 0.62, 0.26, 0.12);
  }
  gg.fillStyle = ink('#e8b83c', 'print');
  for (const dx of [-0.55, 0, 0.55]) D.ell(gg, dx, h * 0.68, 0.13, 0.24);
}, { w: 2.0, h: h + 0.2, name: 'maize crop' });

export const jadeSealPiece = (symbol = '☀') => {
  const [pts, basePaint] = P2.drawnPiece((gg, ink) => {
    gg.fillStyle = ink('#b05442'); D.rect(gg, -0.34, 0, 0.68, 0.24, 0.05);
    gg.fillStyle = ink('#2ea39c'); D.ell(gg, 0, 0.78, 0.48, 0.48);
    gg.fillStyle = ink('#e0a832', 'print'); D.ell(gg, 0, 0.78, 0.34, 0.34);
  }, { w: 1.15, h: 1.4, name: `jade seal ${symbol}` });
  const paint = (P) => {
    const { box, g } = P;
    basePaint(P);
    P.draw(() => {
      g.save();
      g.translate(box.x0 + box.w * 0.5, box.y0 + box.h * 0.56);
      g.scale(1, -1);
      g.fillStyle = '#362214';
      g.font = `700 ${Math.round(box.h * 0.28)}px Georgia, serif`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(symbol, 0, 0);
      g.restore();
    });
    P.glow((gc, { box: b }) => {
      gc.globalAlpha = 0.78;
      gc.fillRect(b.x0 + b.w * 0.18, b.y0 + b.h * 0.24, b.w * 0.64, b.h * 0.62);
    });
  };
  return [pts, paint];
};
