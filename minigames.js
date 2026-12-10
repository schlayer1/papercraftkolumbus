// Taktile Papercraft-Mini-Spiele (Setzkasten, Zeit-Waage, Weltbild-Drehscheibe), Bilderbuch-Intro & A4-Chronik-Druckblatt

// Mini-Spiel 1: Spiegelverkehrter Letternsatz im Winkelhaken
export function renderTypesetGame(container, spec, onSolve) {
  const target = spec.targetWord || 'WISSEN';
  const neededReversed = target.split('').reverse().join(''); // NESSIW
  const uniqueLetters = [...new Set(target.split(''))];
  let typed = '';
  let solved = false;

  const draw = (errMsg = '') => {
    const printedPreview = typed.split('').reverse().join('');
    container.innerHTML = `
      <div class="mg-box">
        <div class="typeset-grid">
          <div class="typeset-tray">
            <span class="typeset-lbl">Winkelhaken (spiegelverkehrt von links setzen)</span>
            <div class="typeset-slots">
              ${neededReversed.split('').map((_, i) => {
                const ch = typed[i];
                return `<div class="typeset-slot ${ch ? 'filled' : ''}">${ch || `${i + 1}`}</div>`;
              }).join('')}
            </div>
          </div>
          <div class="typeset-tray">
            <span class="typeset-lbl">Vorschau auf dem Druckbogen</span>
            <div class="typeset-preview">${printedPreview || '…'}</div>
          </div>
        </div>
        <div class="mg-chips" id="typeset-bank">
          ${uniqueLetters.map((ch) => `<button type="button" class="mg-chip" data-ch="${ch}" ${solved ? 'disabled' : ''}>Letter „${ch}“</button>`).join('')}
          <button type="button" class="mg-mini-btn" id="typeset-reset" ${solved ? 'disabled' : ''}>Neu setzen</button>
        </div>
        <p class="quiz-feedback ${errMsg || solved ? 'show' : ''}" id="mg-feedback">${solved ? spec.successText : errMsg}</p>
      </div>
    `;

    container.querySelectorAll('[data-ch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (solved) return;
        const ch = btn.dataset.ch;
        const nextIdx = typed.length;
        if (ch !== neededReversed[nextIdx]) {
          draw(`${spec.hintText} (Nächste Letter wäre „${neededReversed[nextIdx]}“!)`);
          return;
        }
        typed += ch;
        if (typed === neededReversed) {
          solved = true;
          draw();
          onSolve();
        } else {
          draw();
        }
      });
    });

    const resetBtn = container.querySelector('#typeset-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (solved) return;
        typed = '';
        draw();
      });
    }
  };

  draw();
}

// Mini-Spiel 2: Zeit- & Kostenwaage (100 Handschriften vs. 100 Drucke)
export function renderPressScaleGame(container, spec, onSolve) {
  const chosen = new Set();
  const target = spec.targetDays;

  container.innerHTML = `
    <div class="mg-box">
      <div class="scale-stage">
        <svg class="scale-svg" viewBox="0 0 260 120">
          <rect x="125" y="22" width="10" height="86" rx="2" fill="#6a4024" stroke="#362214" stroke-width="2"/>
          <rect x="92" y="102" width="76" height="10" rx="3" fill="#945f35" stroke="#362214" stroke-width="2"/>
          <g id="scale-beam" style="transform-origin:130px 26px;transition:transform .35s cubic-bezier(.22,1.2,.36,1)">
            <line x1="40" y1="26" x2="220" y2="26" stroke="#362214" stroke-width="4" stroke-linecap="round"/>
            <circle cx="130" cy="26" r="6" fill="#d6a034" stroke="#362214" stroke-width="2"/>
            <path d="M40 26 L26 66 L54 66 Z" fill="none" stroke="#362214" stroke-width="1.6"/>
            <rect x="20" y="66" width="40" height="10" rx="3" fill="#2c4870" stroke="#362214" stroke-width="2"/>
            <text x="40" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#362214" id="scale-left-txt">0 Tage</text>
            <path d="M220 26 L206 66 L234 66 Z" fill="none" stroke="#362214" stroke-width="1.6"/>
            <rect x="200" y="66" width="40" height="10" rx="3" fill="#b3543a" stroke="#362214" stroke-width="2"/>
            <text x="220" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#362214">${target} Tage</text>
          </g>
        </svg>
        <div class="scale-sub">Links: Deine Arbeitsschritte · Rechts: Zeitlimit für 100 gedruckte Bücher (${target} Tage)</div>
      </div>
      <div class="mg-chips" id="scale-weights"></div>
      <p class="quiz-feedback" id="mg-feedback"></p>
    </div>
  `;

  const beam = container.querySelector('#scale-beam');
  const leftTxt = container.querySelector('#scale-left-txt');
  const wrap = container.querySelector('#scale-weights');
  const fb = container.querySelector('#mg-feedback');
  let solved = false;

  const updateBeam = () => {
    const sum = [...chosen].reduce((a, id) => {
      const opt = spec.options.find((o) => o.id === id);
      return a + (opt ? opt.days : 0);
    }, 0);
    leftTxt.textContent = `${sum} Tage`;
    const diff = target - sum;
    const deg = Math.max(-16, Math.min(16, diff * 0.65));
    beam.style.transform = `rotate(${deg}deg)`;

    if (sum === target && !solved) {
      solved = true;
      fb.textContent = spec.successText;
      fb.classList.add('show');
      onSolve();
    } else if (sum > target) {
      fb.textContent = `Viel zu lang (${sum} Tage)! Handabschriften sprengen den Zeitrahmen – nimm den langsamen Schritt wieder herunter.`;
      fb.classList.add('show');
    } else {
      fb.classList.remove('show');
    }
  };

  spec.options.forEach((opt) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mg-chip';
    btn.textContent = `${opt.label} (${opt.days} T.)`;
    btn.addEventListener('click', () => {
      if (solved) return;
      if (chosen.has(opt.id)) chosen.delete(opt.id);
      else chosen.add(opt.id);
      btn.classList.toggle('active', chosen.has(opt.id));
      updateBeam();
    });
    wrap.appendChild(btn);
  });
  updateBeam();
}

// Mini-Spiel 3: Weltbild-Drehscheibe im Abendlicht
export function renderWorldviewGame(container, spec, { isDusk, onSwitchToDusk, onSolve }) {
  const picks = Object.fromEntries(spec.pairs.map((p) => [p.id, 0]));
  let solved = false;

  const draw = (msg = '') => {
    const duskOn = isDusk();
    container.innerHTML = `
      <div class="mg-box">
        <div class="cartouche-light-row">
          <span>${duskOn
            ? 'Abendlicht aktiv! Im Schein der Sternwarte leuchten die drei Fragen der Neuzeit.'
            : 'Tipp: Schalte auf <b>Abendlicht</b>, damit die Sterne über der Sternwarte aufgehen!'}</span>
          ${duskOn ? '' : '<button type="button" class="mg-mini-btn" id="mg-dusk-btn">Auf Abend schalten</button>'}
        </div>
        <div class="seasons-list">
          ${spec.pairs.map((p) => {
            const idx = picks[p.id];
            const ok = solved && idx === p.correct;
            return `
              <div class="season-row">
                <span class="season-head">${p.label}</span>
                <button type="button" class="season-pick ${ok ? 'ok' : ''}" data-pid="${p.id}">
                  <span>${p.choices[idx]}</span>
                  <span class="season-cycle">Wechseln ↻</span>
                </button>
              </div>
            `;
          }).join('')}
        </div>
        <div style="text-align:right;margin-top:6px">
          <button type="button" class="paper-btn gold" id="wv-check" ${solved ? 'disabled' : ''}>Weltbild prüfen</button>
        </div>
        <p class="quiz-feedback ${msg || solved ? 'show' : ''}" id="mg-feedback">${solved ? spec.successText : msg}</p>
      </div>
    `;

    const duskBtn = container.querySelector('#mg-dusk-btn');
    if (duskBtn) {
      duskBtn.addEventListener('click', () => {
        onSwitchToDusk();
        draw();
      });
    }

    container.querySelectorAll('[data-pid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (solved) return;
        const pid = btn.dataset.pid;
        const pair = spec.pairs.find((x) => x.id === pid);
        picks[pid] = (picks[pid] + 1) % pair.choices.length;
        draw();
      });
    });

    const chk = container.querySelector('#wv-check');
    if (chk) {
      chk.addEventListener('click', () => {
        if (solved) return;
        const allOk = spec.pairs.every((p) => picks[p.id] === p.correct);
        if (allOk) {
          solved = true;
          draw();
          onSolve();
        } else {
          draw('Noch nicht ganz stimmig! Prüfe, wo im neuen Weltbild die Sonne steht, welche Form die Erde hat und wie Humanisten den Menschen sehen.');
        }
      });
    }
  };

  draw();
}

// Kapitel 2 · Mini-Spiel 1: Seewege der Entdecker zuordnen
export function renderSeaRoutesGame(container, spec, onSolve) {
  const picks = Object.fromEntries(spec.items.map((it) => [it.id, 0]));
  let solved = false;

  const draw = (msg = '') => {
    container.innerHTML = `
      <div class="mg-box">
        <div class="seasons-list">
          ${spec.items.map((it) => {
            const idx = picks[it.id];
            const ok = solved && idx === it.correct;
            return `
              <div class="season-row">
                <span class="season-head">${it.label}</span>
                <button type="button" class="season-pick ${ok ? 'ok' : ''}" data-rid="${it.id}">
                  <span>${it.choices[idx]}</span>
                  <span class="season-cycle">Wechseln ↻</span>
                </button>
              </div>
            `;
          }).join('')}
        </div>
        <div style="text-align:right;margin-top:6px">
          <button type="button" class="paper-btn gold" id="routes-check" ${solved ? 'disabled' : ''}>Routen prüfen</button>
        </div>
        <p class="quiz-feedback ${msg || solved ? 'show' : ''}" id="mg-feedback">${solved ? spec.successText : msg}</p>
      </div>
    `;

    container.querySelectorAll('[data-rid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (solved) return;
        const rid = btn.dataset.rid;
        const it = spec.items.find((x) => x.id === rid);
        picks[rid] = (picks[rid] + 1) % it.choices.length;
        draw();
      });
    });

    const chk = container.querySelector('#routes-check');
    if (chk) {
      chk.addEventListener('click', () => {
        if (solved) return;
        if (spec.items.every((it) => picks[it.id] === it.correct)) {
          solved = true;
          draw();
          onSolve();
        } else {
          draw('Noch nicht alle Routen stimmen! Merke: Kolumbus fuhr nach Westen, Da Gama um Afrika, Magellan um die ganze Erde.');
        }
      });
    }
  };

  draw();
}

// Kapitel 2 · Mini-Spiel 2: Proviant & Skorbut-Balance (80 Einheiten)
export function renderProvisionsGame(container, spec, onSolve) {
  const chosen = new Set();
  const target = spec.targetLoad || 80;

  container.innerHTML = `
    <div class="mg-box">
      <div class="scale-stage">
        <svg class="scale-svg" viewBox="0 0 260 120">
          <rect x="125" y="22" width="10" height="86" rx="2" fill="#6a4024" stroke="#362214" stroke-width="2"/>
          <rect x="92" y="102" width="76" height="10" rx="3" fill="#945f35" stroke="#362214" stroke-width="2"/>
          <g id="scale-beam" style="transform-origin:130px 26px;transition:transform .35s cubic-bezier(.22,1.2,.36,1)">
            <line x1="40" y1="26" x2="220" y2="26" stroke="#362214" stroke-width="4" stroke-linecap="round"/>
            <circle cx="130" cy="26" r="6" fill="#d6a034" stroke="#362214" stroke-width="2"/>
            <path d="M40 26 L26 66 L54 66 Z" fill="none" stroke="#362214" stroke-width="1.6"/>
            <rect x="20" y="66" width="40" height="10" rx="3" fill="#2d5894" stroke="#362214" stroke-width="2"/>
            <text x="40" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#362214" id="scale-left-txt">0 Einh.</text>
            <path d="M220 26 L206 66 L234 66 Z" fill="none" stroke="#362214" stroke-width="1.6"/>
            <rect x="200" y="66" width="40" height="10" rx="3" fill="#5d7c49" stroke="#362214" stroke-width="2"/>
            <text x="220" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#362214">${target} Einh.</text>
          </g>
        </svg>
        <div class="scale-sub">Links: Deine Schiffsladung · Rechts: Tragkraft der Karavelle (${target} Einheiten)</div>
      </div>
      <div class="mg-chips" id="scale-weights"></div>
      <p class="quiz-feedback" id="mg-feedback"></p>
    </div>
  `;

  const beam = container.querySelector('#scale-beam');
  const leftTxt = container.querySelector('#scale-left-txt');
  const wrap = container.querySelector('#scale-weights');
  const fb = container.querySelector('#mg-feedback');
  let solved = false;

  const updateBeam = () => {
    const sum = [...chosen].reduce((a, id) => {
      const it = spec.items.find((o) => o.id === id);
      return a + (it ? it.weight : 0);
    }, 0);
    leftTxt.textContent = `${sum} Einh.`;
    const diff = target - sum;
    beam.style.transform = `rotate(${Math.max(-16, Math.min(16, diff * 0.4))}deg)`;

    if (sum === target && !chosen.has('cannons') && !solved) {
      solved = true;
      fb.textContent = spec.successText;
      fb.classList.add('show');
      onSolve();
    } else if (sum > target) {
      fb.textContent = `Überladen (${sum} Einheiten)! Schwere Kanonen nehmen Platz für Wasser & Obst weg.`;
      fb.classList.add('show');
    } else if (sum === target && chosen.has('cannons')) {
      fb.textContent = 'Du hast zwar 80 Einheiten erreicht, aber mit Eisen-Kanonen statt gesundem Proviant!';
      fb.classList.add('show');
    } else {
      fb.classList.remove('show');
    }
  };

  spec.items.forEach((it) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mg-chip';
    btn.textContent = `${it.label} (${it.weight})`;
    btn.addEventListener('click', () => {
      if (solved) return;
      if (chosen.has(it.id)) chosen.delete(it.id);
      else chosen.add(it.id);
      btn.classList.toggle('active', chosen.has(it.id));
      updateBeam();
    });
    wrap.appendChild(btn);
  });
  updateBeam();
}

// Kapitel 2 · Mini-Spiel 3: Jakobsstab & Kompass bei Nacht
export function renderCelestialNavGame(container, spec, { isNight, onSwitchToNight, onSolve }) {
  const picks = Object.fromEntries(spec.checks.map((c) => [c.id, 0]));
  let solved = false;

  const draw = (msg = '') => {
    const nightOn = isNight();
    container.innerHTML = `
      <div class="mg-box">
        <div class="cartouche-light-row">
          <span>${nightOn
            ? 'Nachthimmel aktiv! Über dem Atlantik glänzen der Polarstern und die Schiffslaterne.'
            : 'Hinweis: Schalte auf <b>Nachtlicht</b>, um den Polarstern über dem Mast zu sehen!'}</span>
          ${nightOn ? '' : '<button type="button" class="mg-mini-btn" id="mg-night-btn">Auf Nacht schalten</button>'}
        </div>
        <div class="seasons-list">
          ${spec.checks.map((c) => {
            const idx = picks[c.id];
            const ok = solved && idx === c.correct;
            return `
              <div class="season-row">
                <span class="season-head">${c.label}</span>
                <button type="button" class="season-pick ${ok ? 'ok' : ''}" data-nid="${c.id}">
                  <span>${c.choices[idx]}</span>
                  <span class="season-cycle">Wechseln ↻</span>
                </button>
              </div>
            `;
          }).join('')}
        </div>
        <div style="text-align:right;margin-top:6px">
          <button type="button" class="paper-btn gold" id="nav-check" ${solved ? 'disabled' : ''}>Kurs bestätigen</button>
        </div>
        <p class="quiz-feedback ${msg || solved ? 'show' : ''}" id="mg-feedback">${solved ? spec.successText : msg}</p>
      </div>
    `;

    const nightBtn = container.querySelector('#mg-night-btn');
    if (nightBtn) {
      nightBtn.addEventListener('click', () => {
        onSwitchToNight();
        draw();
      });
    }

    container.querySelectorAll('[data-nid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (solved) return;
        const nid = btn.dataset.nid;
        const ch = spec.checks.find((x) => x.id === nid);
        picks[nid] = (picks[nid] + 1) % ch.choices.length;
        draw();
      });
    });

    const chk = container.querySelector('#nav-check');
    if (chk) {
      chk.addEventListener('click', () => {
        if (solved) return;
        if (spec.checks.every((c) => picks[c.id] === c.correct)) {
          solved = true;
          draw();
          onSolve();
        } else {
          draw('Prüfe noch einmal Polarstern, Magnetkompass und Nordost-Passatwind!');
        }
      });
    }
  };

  draw();
}

// Kapitel 3 · Mini-Spiel 1: Kakaobohnen- & Quachtli-Handel auf Tlatelolco
export function renderCacaoGame(container, spec, onSolve) {
  const chosen = new Set();
  const target = spec.targetValue || 85;

  container.innerHTML = `
    <div class="mg-box">
      <div class="scale-stage">
        <svg class="scale-svg" viewBox="0 0 260 120">
          <rect x="125" y="22" width="10" height="86" rx="2" fill="#6a4024" stroke="#362214" stroke-width="2"/>
          <rect x="92" y="102" width="76" height="10" rx="3" fill="#945f35" stroke="#362214" stroke-width="2"/>
          <g id="scale-beam" style="transform-origin:130px 26px;transition:transform .35s cubic-bezier(.22,1.2,.36,1)">
            <line x1="40" y1="26" x2="220" y2="26" stroke="#362214" stroke-width="4" stroke-linecap="round"/>
            <circle cx="130" cy="26" r="6" fill="#d6a034" stroke="#362214" stroke-width="2"/>
            <path d="M40 26 L26 66 L54 66 Z" fill="none" stroke="#362214" stroke-width="1.6"/>
            <rect x="20" y="66" width="40" height="10" rx="3" fill="#2a7882" stroke="#362214" stroke-width="2"/>
            <text x="40" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#362214" id="scale-left-txt">0 B.</text>
            <path d="M220 26 L206 66 L234 66 Z" fill="none" stroke="#362214" stroke-width="1.6"/>
            <rect x="200" y="66" width="40" height="10" rx="3" fill="#b34c38" stroke="#362214" stroke-width="2"/>
            <text x="220" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#362214">${target} B.</text>
          </g>
        </svg>
        <div class="scale-sub">Links: Deine aztekischen Tauschmittel · Rechts: Preis für Amatepapier, Mais &amp; Federn (${target} Bohnen-Einheiten)</div>
      </div>
      <div class="mg-chips" id="scale-weights"></div>
      <p class="quiz-feedback" id="mg-feedback"></p>
    </div>
  `;

  const beam = container.querySelector('#scale-beam');
  const leftTxt = container.querySelector('#scale-left-txt');
  const wrap = container.querySelector('#scale-weights');
  const fb = container.querySelector('#mg-feedback');
  let solved = false;

  const updateBeam = () => {
    const sum = [...chosen].reduce((a, id) => {
      const it = spec.items.find((o) => o.id === id);
      return a + (it ? it.value : 0);
    }, 0);
    leftTxt.textContent = `${sum} B.`;
    const diff = target - sum;
    beam.style.transform = `rotate(${Math.max(-16, Math.min(16, diff * 0.45))}deg)`;

    if (chosen.has('coin')) {
      fb.textContent = 'Auf dem Markt von Tlatelolco gelten keine europäischen Münzen – zahle mit Kakaobohnen, Quachtli-Tüchern oder Tauschwaren!';
      fb.classList.add('show');
    } else if (sum === target && !solved) {
      solved = true;
      fb.textContent = spec.successText;
      fb.classList.add('show');
      onSolve();
    } else if (sum > target) {
      fb.textContent = `Zu viel bezahlt (${sum} Bohnen-Einheiten)! Wähle genau ${target}.`;
      fb.classList.add('show');
    } else {
      fb.classList.remove('show');
    }
  };

  spec.items.forEach((it) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mg-chip';
    btn.textContent = it.value ? `${it.label} (${it.value})` : it.label;
    btn.addEventListener('click', () => {
      if (solved) return;
      if (chosen.has(it.id)) chosen.delete(it.id);
      else chosen.add(it.id);
      btn.classList.toggle('active', chosen.has(it.id));
      updateBeam();
    });
    wrap.appendChild(btn);
  });
  updateBeam();
}

// Kapitel 3 · Mini-Spiel 2: Columbian Exchange (Alte Welt ↔ Neue Welt)
export function renderExchangeGame(container, spec, onSolve) {
  const picks = Object.fromEntries(spec.goods.map((g) => [g.id, 0]));
  let solved = false;

  const draw = (msg = '') => {
    container.innerHTML = `
      <div class="mg-box">
        <div class="seasons-list">
          ${spec.goods.map((g) => {
            const idx = picks[g.id];
            const ok = solved && idx === g.correct;
            return `
              <div class="season-row">
                <span class="season-head">${g.label}</span>
                <button type="button" class="season-pick ${ok ? 'ok' : ''}" data-eid="${g.id}">
                  <span>${g.choices[idx]}</span>
                  <span class="season-cycle">Wechseln ↻</span>
                </button>
              </div>
            `;
          }).join('')}
        </div>
        <div style="text-align:right;margin-top:6px">
          <button type="button" class="paper-btn gold" id="exch-check" ${solved ? 'disabled' : ''}>Austausch prüfen</button>
        </div>
        <p class="quiz-feedback ${msg || solved ? 'show' : ''}" id="mg-feedback">${solved ? spec.successText : msg}</p>
      </div>
    `;

    container.querySelectorAll('[data-eid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (solved) return;
        const eid = btn.dataset.eid;
        const item = spec.goods.find((x) => x.id === eid);
        picks[eid] = (picks[eid] + 1) % item.choices.length;
        draw();
      });
    });

    const chk = container.querySelector('#exch-check');
    if (chk) {
      chk.addEventListener('click', () => {
        if (solved) return;
        if (spec.goods.every((g) => picks[g.id] === g.correct)) {
          solved = true;
          draw();
          onSolve();
        } else {
          draw('Noch nicht ganz richtig! Tipp: Kartoffel, Tomate, Mais & Kakao kommen aus Amerika (Neue Welt); Pferde, Weizen & Pocken aus der Alten Welt.');
        }
      });
    }
  };

  draw();
}

// Kapitel 3 · Mini-Spiel 3: Multiperspektivische Quellenanalyse (1519–1552)
export function renderPerspectiveGame(container, spec, onSolve) {
  const picks = Object.fromEntries(spec.sources.map((s) => [s.id, 0]));
  let solved = false;

  const draw = (msg = '') => {
    container.innerHTML = `
      <div class="mg-box">
        <div class="seasons-list">
          ${spec.sources.map((s) => {
            const idx = picks[s.id];
            const ok = solved && idx === s.correct;
            return `
              <div class="season-row">
                <span class="season-head" style="font-size:.82rem;line-height:1.3">${s.quote}</span>
                <button type="button" class="season-pick ${ok ? 'ok' : ''}" data-pid="${s.id}">
                  <span>${s.choices[idx]}</span>
                  <span class="season-cycle">Wechseln ↻</span>
                </button>
              </div>
            `;
          }).join('')}
        </div>
        <div style="text-align:right;margin-top:6px">
          <button type="button" class="paper-btn gold" id="persp-check" ${solved ? 'disabled' : ''}>Quellen zuordnen</button>
        </div>
        <p class="quiz-feedback ${msg || solved ? 'show' : ''}" id="mg-feedback">${solved ? spec.successText : msg}</p>
      </div>
    `;

    container.querySelectorAll('[data-pid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (solved) return;
        const pid = btn.dataset.pid;
        const src = spec.sources.find((x) => x.id === pid);
        picks[pid] = (picks[pid] + 1) % src.choices.length;
        draw();
      });
    });

    const chk = container.querySelector('#persp-check');
    if (chk) {
      chk.addEventListener('click', () => {
        if (solved) return;
        if (spec.sources.every((s) => picks[s.id] === s.correct)) {
          solved = true;
          draw();
          onSolve();
        } else {
          draw('Vergleiche den Tonfall der Quellen genau: Eroberer-Stolz, Trauer über die zerstörte Stadt oder Anklage gegen Unrecht.');
        }
      });
    }
  };

  draw();
}

const INTRO_VIGNETTES = {
  mainz: `<svg viewBox="0 0 320 112" class="intro-svg">
    <rect x="0" y="76" width="320" height="36" fill="#4a7d8c" opacity="0.48"/>
    <path d="M0 80 Q90 70 175 78 Q250 86 320 74 L320 112 L0 112 Z" fill="#2f5c6b" opacity="0.32"/>
    <rect x="26" y="34" width="44" height="44" fill="#efe3ca" stroke="#362214" stroke-width="2"/>
    <polygon points="22,34 48,14 74,34" fill="#b3543a" stroke="#362214" stroke-width="2"/>
    <line x1="26" y1="54" x2="70" y2="54" stroke="#6a4024" stroke-width="2"/>
    <line x1="48" y1="34" x2="48" y2="78" stroke="#6a4024" stroke-width="2"/>
    <circle cx="158" cy="48" r="24" fill="#d6a034" stroke="#362214" stroke-width="2"/>
    <circle cx="158" cy="48" r="17" fill="#4a7d8c" stroke="#362214" stroke-width="1.6"/>
    <ellipse cx="154" cy="44" rx="7" ry="5" fill="#e9dec8"/>
    <rect x="234" y="28" width="52" height="50" fill="#d6c19d" stroke="#362214" stroke-width="2"/>
    <polygon points="228,28 260,8 292,28" fill="#4d5968" stroke="#362214" stroke-width="2"/>
    <rect x="252" y="50" width="16" height="28" fill="#6a4024"/>
  </svg>`,
  atlantik: `<svg viewBox="0 0 320 112" class="intro-svg">
    <rect x="0" y="70" width="320" height="42" fill="#2b6980" opacity="0.58"/>
    <path d="M0 76 Q80 66 160 76 Q240 86 320 72 L320 112 L0 112 Z" fill="#1d4b63" opacity="0.45"/>
    <path d="M100 78 L215 78 L195 96 L118 96 Z" fill="#945f35" stroke="#362214" stroke-width="2"/>
    <line x1="152" y1="78" x2="152" y2="16" stroke="#362214" stroke-width="2.8"/>
    <rect x="118" y="24" width="66" height="38" rx="3" fill="#faf0da" stroke="#362214" stroke-width="1.8"/>
    <path d="M151 31v24M140 43h22" stroke="#b34232" stroke-width="3.2"/>
    <polygon points="184,74 212,74 192,26" fill="#f2e4c4" stroke="#362214" stroke-width="1.8"/>
    <circle cx="52" cy="38" r="16" fill="#d6a034" stroke="#362214" stroke-width="1.8"/>
    <polygon points="52,24 56,38 52,52 48,38" fill="#2d5894"/>
    <ellipse cx="272" cy="68" rx="28" ry="12" fill="#89a362" stroke="#362214" stroke-width="1.8"/>
  </svg>`,
  tenochtitlan: `<svg viewBox="0 0 320 112" class="intro-svg">
    <rect x="0" y="76" width="320" height="36" fill="#468b92" opacity="0.52"/>
    <path d="M0 84 Q95 74 175 82 Q250 88 320 76 L320 112 L0 112 Z" fill="#285d64" opacity="0.38"/>
    <rect x="108" y="60" width="104" height="18" fill="#ddd0b4" stroke="#362214" stroke-width="1.8"/>
    <rect x="122" y="45" width="76" height="16" fill="#cfc09c" stroke="#362214" stroke-width="1.8"/>
    <rect x="136" y="31" width="48" height="15" fill="#e5d9bd" stroke="#362214" stroke-width="1.8"/>
    <rect x="140" y="16" width="16" height="16" fill="#2a7882" stroke="#362214" stroke-width="1.6"/>
    <rect x="164" y="16" width="16" height="16" fill="#b34c38" stroke="#362214" stroke-width="1.6"/>
    <circle cx="52" cy="34" r="15" fill="#d6a034" stroke="#362214" stroke-width="1.8"/>
    <path d="M24 88 L82 88 L74 96 L32 96 Z" fill="#8d5c34" stroke="#362214" stroke-width="1.6"/>
    <ellipse cx="268" cy="74" rx="34" ry="11" fill="#6d9252" stroke="#362214" stroke-width="1.8"/>
  </svg>`,
};

const MISSION_ICONS = {
  scroll: `<svg viewBox="0 0 28 28" width="24" height="24"><rect x="6" y="4" width="16" height="20" rx="2" fill="#e7d3aa" stroke="#362214" stroke-width="1.8"/><path d="M10 10h8M10 15h8M10 19h5" stroke="#b3543a" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  boat: `<svg viewBox="0 0 28 28" width="24" height="24"><path d="M4 18h20l-3 5H7l-3-5z" fill="#945f35" stroke="#362214" stroke-width="1.8"/><path d="M14 5v13M14 6l8 9h-8" fill="#faf0da" stroke="#362214" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  scale: `<svg viewBox="0 0 28 28" width="24" height="24"><path d="M14 4v19M8 23h12M6 9h16" stroke="#362214" stroke-width="2" stroke-linecap="round"/><path d="M6 9l-3 8h6l-3-8zm16 0l-3 8h6l-3-8z" fill="#d6a034" stroke="#362214" stroke-width="1.4"/></svg>`,
  temple: `<svg viewBox="0 0 28 28" width="24" height="24"><circle cx="14" cy="14" r="9" fill="#4a7d8c" stroke="#362214" stroke-width="1.8"/><ellipse cx="14" cy="14" rx="4" ry="9" fill="none" stroke="#d6a034" stroke-width="1.4"/><line x1="5" y1="14" x2="23" y2="14" stroke="#d6a034" stroke-width="1.4"/></svg>`,
};

export function renderChapterIntro(refs, intro, onStart) {
  const {
    storyBadge, storyTitle, storyBody, factBox, storyFact, customPanel, storyActions, quizBox,
  } = refs;
  let page = 1;

  const draw = () => {
    quizBox.classList.remove('active');
    storyBadge.textContent = `${intro.badge} · Seite ${page}/2`;
    storyTitle.textContent = intro.title;
    storyActions.innerHTML = '';

    if (page === 1) {
      factBox.style.display = 'none';
      storyBody.textContent = intro.text;
      customPanel.innerHTML = `
        <div class="intro-era-row">
          <span class="intro-era-pill">${intro.eraBadge || ''}</span>
        </div>
        <div class="intro-vignette">${INTRO_VIGNETTES[intro.vignette] || ''}</div>
        <div class="intro-speech">
          <strong>${intro.speaker || 'Johannes Gutenberg'}:</strong>
          <span>${intro.quote || ''}</span>
        </div>
      `;

      const skipBtn = document.createElement('button');
      skipBtn.type = 'button';
      skipBtn.className = 'paper-btn secondary';
      skipBtn.textContent = 'Direkt loslegen';
      skipBtn.addEventListener('click', onStart);

      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'paper-btn gold';
      nextBtn.textContent = 'Deine Missionen →';
      nextBtn.addEventListener('click', () => { page = 2; draw(); });

      storyActions.append(skipBtn, nextBtn);
    } else {
      storyBody.textContent = 'Das erwartet dich auf dieser Pop-up-Buchseite:';
      storyFact.textContent = intro.fact;
      factBox.style.display = 'block';
      customPanel.innerHTML = `
        <div class="intro-missions">
          ${(intro.missions || []).map((m) => `
            <div class="intro-mission-card">
              <div class="intro-m-ico">${MISSION_ICONS[m.icon] || MISSION_ICONS.scroll}</div>
              <div>
                <strong>${m.title}</strong>
                <span>${m.desc}</span>
              </div>
            </div>
          `).join('')}
        </div>
      `;

      const backBtn = document.createElement('button');
      backBtn.type = 'button';
      backBtn.className = 'paper-btn secondary';
      backBtn.textContent = '← Zurück';
      backBtn.addEventListener('click', () => { page = 1; draw(); });

      const startBtn = document.createElement('button');
      startBtn.type = 'button';
      startBtn.className = 'paper-btn gold';
      startBtn.textContent = intro.button || 'Kapitel starten!';
      startBtn.addEventListener('click', onStart);

      storyActions.append(backBtn, startBtn);
    }
  };

  draw();
}

// 1-Klick A4-Chronik-Merkblatt für den Geschichtshefter (druckfreundlich auf Weiß)
export function renderPrintSheet(targetEl, {
  heroProfile, printNotes, completedCount, totalQuests,
  foundCollectibles, totalCollectibles, collectibleLabel = 'Goldene Lettern', decree, finaleLit,
  masterDiploma = null,
}) {
  if (!targetEl || !printNotes) return;
  const dateStr = new Date().toLocaleDateString('de-DE');
  targetEl.innerHTML = `
    <div class="a4-sheet">
      <div class="a4-head">
        <div>
          <div class="a4-eyebrow">Geschichtsunterricht · Jahrgang 7 · Merkblatt &amp; Urkunde</div>
          <h1>${printNotes.chapterTitle}</h1>
        </div>
        <div class="a4-meta">
          <div><strong>Chronist/in:</strong> ${heroProfile.name} (${heroProfile.role})</div>
          <div><strong>Datum:</strong> ${dateStr} · <strong>Status:</strong> ${finaleLit ? 'Kapitel vollendet' : `${completedCount}/${totalQuests} Stationen`}</div>
          <div><strong>${collectibleLabel}:</strong> ${foundCollectibles.length} / ${totalCollectibles}</div>
        </div>
      </div>

      <section class="a4-box">
        <h2>Wichtige Merksätze für deinen Hefter</h2>
        <ul>
          ${printNotes.merksaetze.map((m) => `<li>${m}</li>`).join('')}
        </ul>
      </section>

      <section class="a4-box">
        <h2>Historische Fachbegriffe im Überblick</h2>
        <table class="a4-table">
          <tbody>
            ${printNotes.begriffe.map(([term, def]) => `
              <tr><th>${term}</th><td>${def}</td></tr>
            `).join('')}
          </tbody>
        </table>
      </section>

      <section class="a4-box a4-decision">
        <h2>Deine eigene Entscheidung im Kapitel</h2>
        <p>${decree ? `<strong>${decree.title}:</strong> ${decree.chronicle}` : 'Noch offen – schließe die Entscheidungs-Aufgabe in Bezirk 6 ab.'}</p>
      </section>

      ${masterDiploma ? `
        <section class="a4-box" style="border-color:#b8860b;background:#fffaf0">
          <h2>${masterDiploma.title}</h2>
          <ul>
            ${masterDiploma.pillars.map((p) => `<li><strong>${p.nr} (${p.place}):</strong> ${p.takeaway}</li>`).join('')}
          </ul>
        </section>
      ` : ''}

      <div class="a4-footer">
        <span>Welt im Aufbruch · Papercraft-Lernspiel (HBS Kahla)</span>
        <span>Abgeheftet von: ___________________________</span>
      </div>
    </div>
  `;
}
