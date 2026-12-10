import * as P2 from 'papercraft/lib/paperkit-2d.js';

/**
 * Hand-inked click target ring on the ground (references/paper-ui.md section 2):
 * 9 hand-inked dashes + small unequal cross, fading in/out smoothly.
 */
function createTargetMark(H) {
  const { THREE } = H;
  const size = 256, c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const cx = size / 2, cy = size / 2, r = size * 0.36;
  const rnd = P2.rng(42);
  g.strokeStyle = 'rgba(60, 39, 24, 0.72)';
  g.lineCap = 'round';
  g.lineJoin = 'round';

  for (let i = 0; i < 9; i++) {
    const seg = (Math.PI * 2) / 9;
    const a0 = i * seg + (rnd() - 0.5) * 0.06;
    const span = seg * (0.5 + rnd() * 0.16);
    g.lineWidth = r * 0.085 * (0.75 + rnd() * 0.5);
    g.beginPath();
    for (let k = 0; k <= 3; k++) {
      const a = a0 + (span * k) / 3;
      const rr = r * (0.96 + rnd() * 0.08);
      const px = cx + Math.cos(a) * rr, py = cy + Math.sin(a) * rr;
      if (k === 0) g.moveTo(px, py); else g.lineTo(px, py);
    }
    g.stroke();
  }
  const cr = r * 0.22;
  g.lineWidth = r * 0.08;
  g.beginPath(); g.moveTo(cx - cr, cy - cr * 0.15); g.lineTo(cx + cr, cy + cr * 0.15); g.stroke();
  g.lineWidth = r * 0.065;
  g.beginPath(); g.moveTo(cx + cr * 0.1, cy - cr); g.lineTo(cx - cr * 0.1, cy + cr); g.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({
    map: tex, transparent: true, opacity: 0, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -2,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 2.3), mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.06;
  mesh.visible = false;
  H.scene.add(mesh);

  let state = 'idle', alpha = 0;
  return {
    show(x, y, z) {
      mesh.position.set(x, y + 0.06, z);
      mesh.rotation.z = ((Math.sin(x * 13.7 + z * 7.3) + 1) * 0.5) * Math.PI * 2;
      mesh.visible = true;
      state = 'in';
    },
    fadeOut() { if (state !== 'idle') state = 'out'; },
    update(dt) {
      if (state === 'in') alpha = Math.min(0.65, alpha + dt * 6.5);
      else if (state === 'out') {
        alpha = Math.max(0, alpha - dt / 0.9);
        if (alpha === 0) { state = 'idle'; mesh.visible = false; }
      }
      mat.opacity = alpha;
    },
  };
}

export function initTouchControls(H, { hitMeshes, isModalOpen, onInteract, onFirstInput }) {
  const { THREE } = H;

  try {
    const sheet = P2.paperSheet({ size: 320, color: '#efe0c2', seed: 19 });
    document.documentElement.style.setProperty('--paper', `url(${sheet.toDataURL()})`);
  } catch { /* fallback to solid cream */ }

  const joyZone = document.getElementById('joystick-zone');
  const joyKnob = document.getElementById('joystick-knob');
  const mark = createTargetMark(H);

  let joyPtrId = null;
  let tapGoal = null;
  let stuckTimer = 0;
  let lastHeroPos = { x: 0, z: 0 };
  let keyHeld = false;

  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const hitPt = new THREE.Vector3();

  function rotateByCamYaw(ix, iz) {
    const rad = (H.view.yaw * Math.PI) / 180;
    const c = Math.cos(rad), s = Math.sin(rad);
    return [ix * c + iz * s, -ix * s + iz * c];
  }

  function clearTapGoal() {
    tapGoal = null;
    stuckTimer = 0;
    mark.fadeOut();
  }

  function walkToTarget(target) {
    if (!H.isOpen() || isModalOpen()) return;
    const hp = window.__papercraft.heroPos;
    const dNow = Math.hypot(hp.x - target.pos[0], hp.z - target.pos[1]);
    if (dNow <= target.radius) {
      clearTapGoal();
      window.__papercraft?.steer(null);
      onInteract(target);
      return;
    }
    const [ax, az] = target.approach || target.pos;
    const surf = H.walk.surface(ax, az);
    tapGoal = { x: ax, z: az, target };
    stuckTimer = 0;
    lastHeroPos = { x: hp.x, z: hp.z };
    mark.show(ax, surf ? surf.y : 0.08, az);
  }

  function updateJoyFromEvent(e) {
    const rect = joyZone.getBoundingClientRect();
    const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
    const maxR = rect.width * 0.36;
    let dx = e.clientX - cx, dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) { dx = (dx / dist) * maxR; dy = (dy / dist) * maxR; }
    joyKnob.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    if (dist < 7) {
      window.__papercraft?.steer(null);
    } else {
      const [vx, vz] = rotateByCamYaw(dx / maxR, dy / maxR);
      window.__papercraft?.steer(vx, vz);
    }
  }

  joyZone.addEventListener('pointerdown', (e) => {
    if (!H.isOpen() || isModalOpen()) return;
    e.preventDefault();
    e.stopPropagation();
    H.unlockSound?.();
    onFirstInput?.();
    clearTapGoal();
    joyPtrId = e.pointerId;
    joyZone.classList.add('active');
    try { joyZone.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    updateJoyFromEvent(e);
  });

  joyZone.addEventListener('pointermove', (e) => {
    if (e.pointerId !== joyPtrId) return;
    e.preventDefault();
    updateJoyFromEvent(e);
  });

  const endJoy = (e) => {
    if (e.pointerId !== joyPtrId) return;
    joyPtrId = null;
    joyZone.classList.remove('active');
    joyKnob.style.transform = 'translate3d(0, 0, 0)';
    window.__papercraft?.steer(null);
  };
  joyZone.addEventListener('pointerup', endJoy);
  joyZone.addEventListener('pointercancel', endJoy);

  addEventListener('keydown', (e) => {
    if (/^(Key[WASD]|Arrow(Up|Down|Left|Right))$/.test(e.code)) {
      keyHeld = true;
      clearTapGoal();
      window.__papercraft?.steer(null);
    }
  });
  addEventListener('keyup', () => { keyHeld = false; });

  H.onCanvasTap = (clientX, clientY) => {
    if (!H.isOpen() || isModalOpen()) return;
    onFirstInput?.();

    const rect = H.renderer.domElement.getBoundingClientRect();
    ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(ndc, H.camera);

    const activeHits = hitMeshes.filter((m) => m.userData.enabled !== false);
    const hits = raycaster.intersectObjects(activeHits, false);
    if (hits.length) {
      const target = hits[0].object.userData.target;
      if (target) {
        walkToTarget(target);
        return;
      }
    }

    if (raycaster.ray.intersectPlane(groundPlane, hitPt)) {
      let tx = hitPt.x, tz = hitPt.z;
      if (H.walkArea) {
        tx = Math.max(H.walkArea.x0 + 0.5, Math.min(H.walkArea.x1 - 0.5, tx));
        tz = Math.max(H.walkArea.z0 + 0.5, Math.min(H.walkArea.z1 - 0.5, tz));
      }
      const surf = H.walk.surface(tx, tz);
      const hp = window.__papercraft.heroPos;
      tapGoal = { x: tx, z: tz, target: null };
      stuckTimer = 0;
      lastHeroPos = { x: hp.x, z: hp.z };
      mark.show(tx, surf ? surf.y : 0.08, tz);
    }
  };

  return {
    clearTapGoal,
    walkToTarget,
    setVisible(open, modalOpen) {
      joyZone.classList.toggle('visible', open);
      joyZone.classList.toggle('hidden-for-card', modalOpen);
      if (!open || modalOpen) {
        clearTapGoal();
        if (joyPtrId === null) window.__papercraft?.steer(null);
      }
    },
    update(dt) {
      mark.update(dt);
      if (!H.isOpen() || isModalOpen() || joyPtrId !== null || keyHeld || !tapGoal) return;
      const hp = window.__papercraft?.heroPos;
      if (!hp) return;

      if (tapGoal.target) {
        const dT = Math.hypot(hp.x - tapGoal.target.pos[0], hp.z - tapGoal.target.pos[1]);
        if (dT <= tapGoal.target.radius * 0.88) {
          const tgt = tapGoal.target;
          clearTapGoal();
          window.__papercraft?.steer(null);
          onInteract(tgt);
          return;
        }
      }

      const dx = tapGoal.x - hp.x, dz = tapGoal.z - hp.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 0.75) {
        const tgt = tapGoal.target;
        clearTapGoal();
        window.__papercraft?.steer(null);
        if (tgt) onInteract(tgt);
        return;
      }

      window.__papercraft?.steer(dx, dz);

      const movedStep = Math.hypot(hp.x - lastHeroPos.x, hp.z - lastHeroPos.z);
      lastHeroPos = { x: hp.x, z: hp.z };
      if (movedStep < 0.025 * Math.max(1, dt * 60)) {
        stuckTimer += dt;
        if (stuckTimer > 0.75) {
          clearTapGoal();
          window.__papercraft?.steer(null);
        }
      } else {
        stuckTimer = 0;
      }
    },
  };
}
