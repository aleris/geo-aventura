// Biology drawings (static, trusted SVG). Labeled drawings come in two variants:
//   <key>      – lesson: part names; a button hides them so the child can test itself (tap a label to reveal it)
//   <key>Quiz  – questions: the same drawing with numbered labels, used by "match" questions
// Numbers follow the order of the PARTS lists below, so quiz pairs use ['1', 'nucleu'] etc.

// parts: [name, [x, y] of the pointed part, [x, y] of the label, 'l' | 'r' side of the text]
function labels(parts) {
  return parts.map(([name, [px, py], [lx, ly], side], i) => `
  <g class="lbl" data-i="${i}">
    <line x1="${px}" y1="${py}" x2="${lx}" y2="${ly}" class="lbl-line"/>
    <circle cx="${px}" cy="${py}" r="3" class="lbl-pt"/>
    <g transform="translate(${lx} ${ly})">
      <circle r="12" class="lbl-badge"/><text y="5" text-anchor="middle" class="lbl-num">${i + 1}</text>
      <text x="${side === 'l' ? -8 : 8}" y="5" text-anchor="${side === 'l' ? 'end' : 'start'}" class="lbl-name">${name}</text>
      <text x="${side === 'l' ? -8 : 8}" y="5" text-anchor="${side === 'l' ? 'end' : 'start'}" class="lbl-q">?</text>
    </g>
  </g>`).join('');
}

function drawing({ title, viewBox, art, parts }) {
  const svg = (mode) => `
<div class="drawing ${mode}">
  <svg viewBox="${viewBox}" class="vis" role="img" aria-label="${title}">${art}${labels(parts)}</svg>
  ${mode === 'quiz' ? '' : '<div class="row center drawing-tools"><button type="button" class="btn small" data-act="toggle">🙈 Ascunde denumirile</button></div><p class="tiny muted center drawing-tip"></p>'}
</div>`;
  return {
    lesson: {
      html: () => svg('names'),
      // state: { hidden: bool, shown: [label index…] }
      mount(root, state = {}, save = () => {}) {
        const box = root.querySelector('.drawing');
        const btn = box.querySelector('[data-act="toggle"]');
        const tip = box.querySelector('.drawing-tip');
        state.shown ||= [];
        const draw = () => {
          box.classList.toggle('names', !state.hidden);
          box.classList.toggle('hide', !!state.hidden);
          btn.textContent = state.hidden ? '👀 Arată denumirile' : '🙈 Ascunde denumirile';
          tip.textContent = state.hidden ? 'Spune cu voce tare denumirea fiecărei părți, apoi apasă pe „?” ca să verifici.' : 'Ascunde denumirile și verifică dacă le știi pe toate.';
          box.querySelectorAll('.lbl').forEach((g) => g.classList.toggle('shown', state.shown.includes(Number(g.dataset.i))));
        };
        btn.addEventListener('click', () => { state.hidden = !state.hidden; state.shown = []; save(); draw(); });
        box.querySelectorAll('.lbl').forEach((g) => g.addEventListener('click', () => {
          if (!state.hidden) return;
          const i = Number(g.dataset.i);
          state.shown = state.shown.includes(i) ? state.shown.filter((x) => x !== i) : [...state.shown, i];
          save(); draw();
        }));
        draw();
      },
    },
    quiz: { html: () => svg('quiz') },
  };
}

/* ---------- Microscope ---------- */
const microscope = drawing({
  title: 'Microscopul optic și părțile lui',
  viewBox: '0 0 640 430',
  art: `
  <g stroke="#0f172a" stroke-width="2" stroke-linejoin="round">
    <path d="M250 324 l-14 -24 h88 l-14 24z" fill="#64748b"/>
    <ellipse cx="280" cy="324" rx="26" ry="9" fill="#e0f2fe"/>
    <path d="M268 300 V282 M292 300 V282" stroke="#94a3b8" stroke-width="4"/>
    <rect x="196" y="370" width="232" height="30" rx="12" fill="#475569"/>
    <path d="M352 372 L398 372 C410 300 414 214 362 142 L336 162 C378 222 372 300 352 372 Z" fill="#7c3aed"/>
    <rect x="286" y="132" width="66" height="44" rx="8" fill="#6d28d9"/>
    <rect x="262" y="82" width="36" height="96" rx="4" fill="#cbd5e1"/>
    <rect x="268" y="40" width="24" height="44" rx="3" fill="#e2e8f0"/>
    <ellipse cx="280" cy="40" rx="14" ry="5" fill="#94a3b8"/>
    <ellipse cx="280" cy="186" rx="36" ry="11" fill="#a78bfa"/>
    <rect x="273" y="196" width="14" height="40" rx="3" fill="#e2e8f0"/>
    <rect x="256" y="194" width="12" height="30" rx="3" fill="#e2e8f0" transform="rotate(25 262 194)"/>
    <rect x="292" y="194" width="12" height="30" rx="3" fill="#e2e8f0" transform="rotate(-25 298 194)"/>
    <rect x="186" y="250" width="196" height="14" rx="4" fill="#334155"/>
    <rect x="236" y="244" width="88" height="6" fill="#bae6fd"/>
    <path d="M212 249 L250 243 M314 243 L352 249" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round"/>
    <circle cx="212" cy="249" r="4" fill="#e2e8f0"/><circle cx="352" cy="249" r="4" fill="#e2e8f0"/>
    <rect x="258" y="264" width="44" height="14" rx="3" fill="#94a3b8"/>
    <circle cx="398" cy="232" r="19" fill="#1e293b"/><circle cx="398" cy="232" r="9" fill="#475569"/>
    <circle cx="402" cy="290" r="11" fill="#1e293b"/><circle cx="402" cy="290" r="4" fill="#475569"/>
  </g>
  <path d="M280 316 V282" stroke="#fde68a" stroke-width="3" stroke-dasharray="5 4" class="beam"/>`,
  parts: [
    ['ocular', [268, 58], [170, 50], 'l'],
    ['tub', [262, 128], [170, 110], 'l'],
    ['revolver', [246, 186], [170, 165], 'l'],
    ['obiective', [262, 222], [170, 215], 'l'],
    ['cleme', [222, 248], [170, 252], 'l'],
    ['platină (masa)', [196, 262], [170, 290], 'l'],
    ['diafragmă', [258, 272], [170, 325], 'l'],
    ['oglindă', [256, 326], [170, 360], 'l'],
    ['picior', [206, 396], [170, 400], 'l'],
    ['braț', [372, 175], [450, 140], 'r'],
    ['macroșurub', [414, 232], [450, 220], 'r'],
    ['microșurub', [412, 292], [450, 295], 'r'],
  ],
});

/* ---------- Bacterium ---------- */
const bacterium = drawing({
  title: 'Structura unei bacterii',
  viewBox: '0 0 680 330',
  art: `
  <rect x="200" y="96" width="290" height="132" rx="66" fill="#fef9c3" fill-opacity=".15" stroke="#fde68a" stroke-width="2" stroke-dasharray="6 5"/>
  <path d="M487 176 C520 170 530 210 560 200 S600 160 630 182" fill="none" stroke="#fdba74" stroke-width="3"/>
  <rect x="214" y="110" width="262" height="104" rx="52" fill="#fb923c"/>
  <rect x="222" y="118" width="246" height="88" rx="44" fill="#fdba74" stroke="#9a3412" stroke-width="2"/>
  <rect x="226" y="122" width="238" height="80" rx="40" fill="#ffedd5"/>
  <path d="M300 160 C310 135 340 140 345 155 S380 185 395 160 S360 128 340 170 S300 185 318 150 S370 150 380 175" fill="none" stroke="#7c3aed" stroke-width="3"/>
  <g fill="#9a3412">${[[255, 140], [262, 180], [420, 140], [430, 182], [450, 160], [290, 192], [410, 196], [250, 160], [330, 130], [372, 192]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>`,
  parts: [
    ['capsulă', [235, 108], [170, 60], 'l'],
    ['perete celular', [218, 150], [170, 130], 'l'],
    ['membrană', [226, 172], [170, 200], 'l'],
    ['citoplasmă', [255, 170], [170, 270], 'l'],
    ['material genetic', [340, 150], [500, 50], 'r'],
    ['ribozomi', [430, 182], [520, 250], 'r'],
    ['flagel', [592, 175], [560, 120], 'r'],
  ],
});

/* ---------- Euglena ---------- */
const euglena = drawing({
  title: 'Euglena verde',
  viewBox: '0 0 700 330',
  art: `
  <path d="M256 168 C238 148 222 188 204 168 S170 148 150 170 S118 190 96 164" fill="none" stroke="#bbf7d0" stroke-width="3"/>
  <path d="M250 168 C250 133 285 120 330 120 C400 120 475 143 520 168 C475 193 400 216 330 216 C285 216 250 203 250 168 Z" fill="#14532d" fill-opacity=".55" stroke="#86efac" stroke-width="3"/>
  <g fill="#22c55e" stroke="#15803d">${[[318, 142, -15], [352, 136, 5], [432, 146, 12], [470, 158, 8], [462, 184, -12], [430, 196, -5], [346, 200, 10], [322, 186, -25], [494, 168, 0]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="5" transform="rotate(${r} ${x} ${y})"/>`).join('')}</g>
  <ellipse cx="266" cy="168" rx="11" ry="7" fill="#e0f2fe" stroke="#0284c7"/>
  <circle cx="284" cy="150" r="6" fill="#ef4444"/>
  <circle cx="286" cy="188" r="8" fill="#bae6fd" stroke="#0284c7"/>
  <circle cx="398" cy="170" r="20" fill="#c4b5fd" stroke="#7c3aed" stroke-width="2"/><circle cx="398" cy="170" r="6" fill="#7c3aed"/>`,
  parts: [
    ['flagel', [150, 170], [205, 60], 'l'],
    ['stigmă (pata roșie)', [284, 150], [235, 30], 'l'],
    ['vacuolă contractilă', [286, 188], [205, 270], 'l'],
    ['cloroplaste', [352, 136], [545, 40], 'r'],
    ['nucleu', [410, 170], [545, 100], 'r'],
    ['citoplasmă', [380, 205], [545, 300], 'r'],
    ['membrană', [500, 158], [545, 160], 'r'],
  ],
});

/* ---------- Amoeba ---------- */
const amoeba = drawing({
  title: 'Amiba',
  viewBox: '0 0 700 340',
  art: `
  <path d="M300 152 C282 112 326 92 350 120 C356 76 414 66 424 110 C452 98 506 112 484 146 C534 146 546 192 498 200 C506 242 452 258 426 230 C402 268 340 262 346 226 C298 242 262 214 290 190 C246 186 252 148 300 152 Z" fill="#a5b4fc" fill-opacity=".35" stroke="#c7d2fe" stroke-width="3"/>
  <path d="M312 160 C302 128 336 116 354 136 C364 102 406 96 414 128 C440 120 476 132 462 156 C500 160 506 186 476 194 C480 226 444 236 424 214 C404 244 360 240 362 214 C324 226 296 206 316 188 C288 184 292 160 312 160 Z" fill="#818cf8" fill-opacity=".45"/>
  <g fill="#e0e7ff" opacity=".7">${Array.from({ length: 26 }, (_, i) => { const a = i * 2.4, d = 18 + (i % 6) * 10; return `<circle cx="${(395 + Math.cos(a) * d * 1.4).toFixed(0)}" cy="${(175 + Math.sin(a) * d * 0.8).toFixed(0)}" r="1.6"/>`; }).join('')}</g>
  <ellipse cx="390" cy="176" rx="20" ry="15" fill="#c4b5fd" stroke="#6d28d9" stroke-width="2"/><circle cx="390" cy="176" r="5" fill="#6d28d9"/>
  <circle cx="440" cy="198" r="12" fill="#fde68a" fill-opacity=".5" stroke="#d97706"/><circle cx="440" cy="198" r="4" fill="#65a30d"/>
  <circle cx="344" cy="194" r="9" fill="#fde68a" fill-opacity=".5" stroke="#d97706"/><circle cx="344" cy="194" r="3" fill="#65a30d"/>
  <circle cx="424" cy="136" r="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>`,
  parts: [
    ['pseudopode', [534, 184], [552, 250], 'r'],
    ['nucleu', [400, 180], [552, 300], 'r'],
    ['vacuolă digestivă', [344, 194], [215, 260], 'l'],
    ['vacuolă contractilă', [424, 136], [520, 50], 'r'],
    ['citoplasmă', [330, 150], [215, 50], 'l'],
    ['membrană', [262, 180], [215, 170], 'l'],
  ],
});

/* ---------- Paramecium ---------- */
// Slipper outline: an ellipse that narrows at the back (right) with the oral groove pressed into the lower side.
function slipper(cx, cy, a, b, n = 90) {
  return Array.from({ length: n }, (_, i) => {
    const t = (i / n) * Math.PI * 2;
    const groove = 14 * Math.exp(-(((t - 2.1) / 0.45) ** 2));
    const x = cx + a * Math.cos(t);
    const y = cy + b * Math.sin(t) * (1 - 0.22 * Math.max(0, Math.cos(t))) - groove;
    return [x, y];
  });
}
const SLIP = slipper(365, 170, 155, 60);
const star = (x, y) => `<g stroke="#38bdf8" stroke-width="2.5">${Array.from({ length: 6 }, (_, i) => { const a = (i * Math.PI) / 3; return `<line x1="${x}" y1="${y}" x2="${(x + Math.cos(a) * 17).toFixed(1)}" y2="${(y + Math.sin(a) * 17).toFixed(1)}"/>`; }).join('')}</g><circle cx="${x}" cy="${y}" r="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>`;
const paramecium = drawing({
  title: 'Parameciul',
  viewBox: '0 0 700 340',
  art: `
  <g stroke="#fbcfe8" stroke-width="1.6">${SLIP.map(([x, y]) => { const dx = x - 365, dy = (y - 170) * 6.7, l = Math.hypot(dx, dy) || 1; return `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x + (dx / l) * 10).toFixed(1)}" y2="${(y + (dy / l) * 10).toFixed(1)}"/>`; }).join('')}</g>
  <polygon points="${SLIP.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')}" fill="#9d174d" fill-opacity=".35" stroke="#f9a8d4" stroke-width="3"/>
  <path d="M260 214 C290 204 318 198 342 192" fill="none" stroke="#f472b6" stroke-width="8" stroke-linecap="round" opacity=".7"/>
  <path d="M342 192 C352 184 358 176 360 166" fill="none" stroke="#f472b6" stroke-width="3"/>
  ${star(268, 152)}${star(466, 160)}
  <path d="M370 172 C372 150 410 146 420 160 C432 176 412 192 392 188 C378 186 368 184 370 172 Z" fill="#c4b5fd" stroke="#6d28d9" stroke-width="2"/>
  <circle cx="430" cy="146" r="6" fill="#7c3aed"/>
  ${[[322, 160, 8], [316, 132, 6], [450, 196, 7], [500, 178, 6], [360, 140, 5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fde68a" fill-opacity=".45" stroke="#d97706"/><circle cx="${x}" cy="${y}" r="2" fill="#65a30d"/>`).join('')}
  <circle cx="486" cy="203" r="4" fill="#fca5a5"/>`,
  parts: [
    ['cili', [300, 112], [215, 40], 'l'],
    ['membrană', [215, 175], [180, 175], 'l'],
    ['cavitate bucală (peristom)', [292, 205], [215, 300], 'l'],
    ['vacuolă contractilă', [268, 152], [215, 105], 'l'],
    ['macronucleu', [396, 168], [540, 40], 'r'],
    ['micronucleu', [430, 146], [550, 90], 'r'],
    ['vacuolă digestivă', [450, 196], [550, 290], 'r'],
    ['por anal', [486, 203], [550, 240], 'r'],
    ['citoplasmă', [405, 208], [550, 140], 'r'],
  ],
});

/* ---------- Bacteria shapes ---------- */
const bacteriaShapes = {
  html: () => {
    const cell = (x, y, name, art) => `<g transform="translate(${x} ${y})"><g fill="#fdba74" stroke="#9a3412" stroke-width="2">${art}</g><text x="70" y="104" text-anchor="middle" class="vis-label small">${name}</text></g>`;
    const c = (x, y, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}"/>`;
    return `
<svg viewBox="0 0 600 250" class="vis bact-shapes" role="img" aria-label="Formele bacteriilor">
  <g>
    ${cell(0, 0, 'coci', c(70, 50, 16))}
    ${cell(150, 0, 'diplococi', c(57, 50) + c(83, 50))}
    ${cell(300, 0, 'streptococi', [20, 43, 66, 89, 112].map((x, i) => c(x + 4, 42 + (i % 2) * 14, 10)).join(''))}
    ${cell(450, 0, 'stafilococi', [[50, 34], [72, 32], [94, 38], [42, 56], [64, 54], [86, 58], [56, 76], [78, 76]].map(([x, y]) => c(x, y, 10)).join(''))}
    ${cell(40, 125, 'bacili', '<rect x="28" y="38" width="84" height="26" rx="13"/>')}
    ${cell(230, 125, 'vibrioni', '<path d="M30 70 C40 30 90 22 110 40 L100 52 C86 40 52 44 46 74 Z"/>')}
    ${cell(420, 125, 'spirili', '<path d="M14 50 C28 20 42 20 56 50 S84 80 98 50 S126 20 132 34" fill="none" stroke-width="10" stroke="#fdba74"/><path d="M14 50 C28 20 42 20 56 50 S84 80 98 50 S126 20 132 34" fill="none" stroke-width="2" stroke="#9a3412"/>')}
  </g>
</svg>`;
  },
};

/* ---------- Microscope magnification ---------- */
const magnification = {
  html: () => `
<div class="magnify card-soft">
  <p class="b">🔬 Calculează mărirea microscopului</p>
  <div class="row wrap"><span class="small muted">Ocular:</span>${[5, 10, 15].map((v) => `<button type="button" class="chip-btn" data-oc="${v}">${v}×</button>`).join('')}</div>
  <div class="row wrap"><span class="small muted">Obiectiv:</span>${[4, 10, 40, 100].map((v) => `<button type="button" class="chip-btn" data-ob="${v}">${v}×</button>`).join('')}</div>
  <p class="magnify-out big"></p>
</div>`,
  mount(root, state = {}, save = () => {}) {
    state.oc ||= 10; state.ob ||= 40;
    const out = root.querySelector('.magnify-out');
    const draw = () => {
      root.querySelectorAll('[data-oc]').forEach((b) => b.classList.toggle('active', Number(b.dataset.oc) === state.oc));
      root.querySelectorAll('[data-ob]').forEach((b) => b.classList.toggle('active', Number(b.dataset.ob) === state.ob));
      out.textContent = `Mărirea = ${state.oc} × ${state.ob} = ${state.oc * state.ob}×`;
    };
    root.querySelectorAll('[data-oc]').forEach((b) => b.addEventListener('click', () => { state.oc = Number(b.dataset.oc); save(); draw(); }));
    root.querySelectorAll('[data-ob]').forEach((b) => b.addEventListener('click', () => { state.ob = Number(b.dataset.ob); save(); draw(); }));
    draw();
  },
};

/* ---------- Tool cards ---------- */
const cards = (items) => `<div class="tool-grid">${items.map(([icon, name, use]) => `<div class="tool card-soft"><span class="tool-i">${icon}</span><b>${name}</b><span class="small muted">${use}</span></div>`).join('')}</div>`;

const labGlassware = {
  html: () => cards([
    ['🧪', 'Eprubeta', 'tub de sticlă pentru experimente cu cantități mici'],
    ['🥛', 'Paharul Berzelius', 'pahar cu cioc, pentru lichide'],
    ['📏', 'Cilindrul gradat', 'măsoară volumul lichidelor'],
    ['🔻', 'Pâlnia', 'ajută la turnare și filtrare'],
    ['🫙', 'Cristalizorul', 'vas larg și jos, pentru culturi și observații'],
    ['🧫', 'Placa Petri', 'vas rotund, plat, cu capac – pentru culturi de microorganisme'],
    ['💧', 'Pipeta', 'ia și picură cantități mici de lichid'],
    ['🔥', 'Spirtiera', 'încălzește (doar sub supravegherea profesorului!)'],
  ]),
};

const labInstruments = {
  html: () => cards([
    ['🔍', 'Lupa', 'mărește de câteva ori (2×–20×); bună pentru frunze, insecte, flori'],
    ['🔬', 'Microscopul', 'mărește de sute de ori; vedem celule și organisme microscopice'],
    ['🪡', 'Acul spatulat', 'întinde și mută materialul pe lamă'],
    ['🥢', 'Penseta', 'prinde fragmente mici'],
    ['🔪', 'Bisturiul', 'taie secțiuni subțiri (doar cu profesorul)'],
    ['✂️', 'Foarfeca', 'taie fragmente de plante'],
    ['🔲', 'Lama', 'plăcuță dreptunghiulară de sticlă pe care punem materialul'],
    ['▫️', 'Lamela', 'plăcuță foarte subțire care acoperă materialul'],
  ]),
};

const fieldTools = {
  html: () => cards([
    ['🔍', 'Lupa', 'observăm detalii ale plantelor și animalelor mici'],
    ['🔭', 'Binoclul', 'observăm de la distanță păsări și animale, fără să le deranjăm'],
    ['🦋', 'Fileul (plasa) entomologic', 'prindem insecte, apoi le eliberăm'],
    ['🫙', 'Borcane și cutii', 'adunăm temporar probe (apă, sol, frunze)'],
    ['🧤', 'Mănuși și lopățică', 'luăm probe de sol fără să ne murdărim sau rănim'],
    ['🌡️', 'Termometrul', 'măsurăm temperatura aerului, apei, solului'],
    ['🧭', 'Busola', 'ne orientăm în teren'],
    ['📏', 'Ruleta / rigla', 'măsurăm lungimi și înălțimi'],
    ['📷', 'Aparatul foto', 'înregistrăm ce observăm'],
    ['📓', 'Caietul de observații', 'notăm data, locul și ce am observat'],
  ]),
};

const protistCompare = {
  html: () => `
<div class="table-wrap"><table class="compare">
  <thead><tr><th></th><th>🟢 Euglena verde</th><th>🫧 Amiba</th><th>🥿 Parameciul</th></tr></thead>
  <tbody>
    <tr><th>Formă</th><td>alungită, ca un fus</td><td>schimbătoare (nu are formă fixă)</td><td>de talpă de pantof (papuc)</td></tr>
    <tr><th>Deplasare</th><td>cu un <b>flagel</b></td><td>cu <b>pseudopode</b> („picioare false”)</td><td>cu <b>cili</b></td></tr>
    <tr><th>Hrănire</th><td><b>mixotrofă</b>: la lumină își face hrana (cloroplaste), la întuneric se hrănește ca un animal</td><td><b>heterotrofă</b>: înghite hrana cu pseudopodele</td><td><b>heterotrofă</b>: hrana intră prin cavitatea bucală</td></tr>
    <tr><th>Nuclei</th><td>1</td><td>1</td><td>2 (macronucleu + micronucleu)</td></tr>
    <tr><th>Particularități</th><td>stigma (pata roșie) – simte lumina</td><td>vacuole digestive formate în jurul hranei</td><td>2 vacuole contractile în formă de stea</td></tr>
  </tbody>
</table></div>`,
};

export const BIO_VISUALS = {
  microscope: microscope.lesson, microscopeQuiz: microscope.quiz,
  bacterium: bacterium.lesson, bacteriumQuiz: bacterium.quiz,
  euglena: euglena.lesson, euglenaQuiz: euglena.quiz,
  amoeba: amoeba.lesson, amoebaQuiz: amoeba.quiz,
  paramecium: paramecium.lesson, parameciumQuiz: paramecium.quiz,
  bacteriaShapes, magnification, labGlassware, labInstruments, fieldTools, protistCompare,
};
