// Hand-drawn SVG visualizations used in lessons and questions.
// Each visual: { html(): string, mount?(rootEl): void }  – all markup here is static/trusted.
import { imageUrl } from './images.js';
import { BIO_VISUALS } from './visuals-bio.js';
import { ENGLISH_VISUALS } from './visuals-english.js';

export const PLANETS = [
  { id: 'mercury', name: 'Mercur', color: '#a8a29e', r: 5, orbit: 62, period: 8, kind: 'telurică', diam: '4 879 km', moons: '0', year: '88 de zile', fact: 'Cea mai mică planetă și cea mai apropiată de Soare.' },
  { id: 'venus', name: 'Venus', color: '#f2c879', r: 8, orbit: 86, period: 12, kind: 'telurică', diam: '12 104 km', moons: '0', year: '225 de zile', fact: 'Cea mai fierbinte planetă (aprox. 465 °C) – o acoperă nori groși.' },
  { id: 'earth', name: 'Pământ', color: '#3b82f6', r: 8.5, orbit: 112, period: 16, kind: 'telurică', diam: '12 742 km', moons: '1 (Luna)', year: '365 de zile', fact: 'Singura planetă cunoscută pe care există viață.' },
  { id: 'mars', name: 'Marte', color: '#e2553b', r: 6.5, orbit: 138, period: 22, kind: 'telurică', diam: '6 779 km', moons: '2', year: '687 de zile', fact: '„Planeta roșie” – solul ei conține mult oxid de fier (rugină).' },
  { id: 'jupiter', name: 'Jupiter', color: '#d9a066', r: 17, orbit: 178, period: 34, kind: 'gigant gazos', diam: '139 820 km', moons: 'peste 90', year: 'aprox. 12 ani', fact: 'Cea mai mare planetă! Are o furtună uriașă: Marea Pată Roșie.' },
  { id: 'saturn', name: 'Saturn', color: '#e8cf8a', r: 14, orbit: 220, period: 44, kind: 'gigant gazos', diam: '116 460 km', moons: 'peste 270', year: 'aprox. 29 de ani', fact: 'Are cele mai spectaculoase inele, din gheață și roci.' },
  { id: 'uranus', name: 'Uranus', color: '#8fd8e0', r: 10.5, orbit: 252, period: 56, kind: 'gigant de gheață', diam: '50 724 km', moons: 'aproape 30', year: 'aprox. 84 de ani', fact: 'Se rotește „culcat” pe o parte.' },
  { id: 'neptune', name: 'Neptun', color: '#3f6fe0', r: 10, orbit: 280, period: 70, kind: 'gigant de gheață', diam: '49 244 km', moons: '16', year: 'aprox. 165 de ani', fact: 'Cea mai îndepărtată planetă, cu cele mai puternice vânturi.' },
];

const T = (x, y, s, o = '') => `<text x="${x}" y="${y}" ${o}>${s}</text>`;

/* ---------- Universe ---------- */
const hierarchy = {
  html: () => `
<svg viewBox="0 0 600 360" class="vis" role="img" aria-label="De la Pământ la Univers">
  <defs>
    <radialGradient id="hu" cx="50%" cy="50%"><stop offset="0" stop-color="#2a1b6b"/><stop offset="1" stop-color="#0a0f2e"/></radialGradient>
  </defs>
  <circle cx="300" cy="180" r="175" fill="url(#hu)" stroke="#a78bfa" stroke-width="2"/>
  <circle cx="300" cy="200" r="130" fill="#1f2a6b" stroke="#60a5fa" stroke-width="2"/>
  <circle cx="300" cy="220" r="88" fill="#1e3a8a" stroke="#38bdf8" stroke-width="2"/>
  <circle cx="300" cy="240" r="50" fill="#334155" stroke="#fbbf24" stroke-width="2"/>
  <circle cx="300" cy="258" r="16" fill="#3b82f6" stroke="#bbf7d0" stroke-width="2"/>
  <g class="vis-label" text-anchor="middle">
    ${T(300, 30, 'UNIVERSUL')}
    ${T(300, 92, 'Galaxii')}
    ${T(300, 150, 'Calea Lactee')}
    ${T(300, 208, 'Sistemul Solar')}
    ${T(300, 300, 'Pământul', 'class="small"')}
  </g>
  <g fill="#fff" opacity=".8">${Array.from({ length: 40 }, (_, i) => {
    const a = i * 2.39996, d = 140 + (i % 5) * 7;
    return `<circle cx="${(300 + Math.cos(a) * d).toFixed(1)}" cy="${(180 + Math.sin(a) * d * 0.95).toFixed(1)}" r="${(i % 3) * 0.6 + 0.6}"/>`;
  }).join('')}</g>
</svg>`,
};

const galaxyShapes = {
  html: () => {
    const spiral = Array.from({ length: 160 }, (_, i) => {
      const arm = i % 2, t = (i / 160) * 3.4 + 0.25;
      const a = t * 2.2 + arm * Math.PI, r = t * 22;
      return `<circle cx="${(100 + Math.cos(a) * r).toFixed(1)}" cy="${(110 + Math.sin(a) * r * 0.75).toFixed(1)}" r="${(1.8 - t * 0.3).toFixed(2)}"/>`;
    }).join('');
    const ell = Array.from({ length: 140 }, (_, i) => {
      const a = i * 2.39996, r = Math.sqrt(i / 140) * 60;
      return `<circle cx="${(300 + Math.cos(a) * r).toFixed(1)}" cy="${(110 + Math.sin(a) * r * 0.6).toFixed(1)}" r="1.3"/>`;
    }).join('');
    const irr = [[470, 80], [500, 95], [490, 130], [520, 120], [460, 120], [540, 90], [480, 150], [510, 70], [450, 100], [530, 140]]
      .flatMap(([x, y], k) => Array.from({ length: 9 }, (_, j) => `<circle cx="${x + Math.cos(j * 2.4 + k) * (j * 2.2)}" cy="${y + Math.sin(j * 2.4 + k) * (j * 1.8)}" r="1.2"/>`)).join('');
    return `
<svg viewBox="0 0 600 230" class="vis" role="img" aria-label="Formele galaxiilor">
  <g fill="#fde68a">${spiral}</g><circle cx="100" cy="110" r="9" fill="#fff7cc"/>
  <g fill="#fecaca">${ell}</g><ellipse cx="300" cy="110" rx="14" ry="9" fill="#fff1f2"/>
  <g fill="#bfdbfe">${irr}</g>
  <g class="vis-label" text-anchor="middle">${T(100, 210, 'spirală')}${T(300, 210, 'eliptică')}${T(495, 210, 'neregulată')}</g>
  <g class="pulse"><circle cx="135" cy="128" r="5" fill="#22d3ee"/></g>
  <path d="M138 132 L160 170" stroke="#22d3ee" stroke-width="2"/>
  <text x="140" y="186" class="vis-label small" fill="#22d3ee">noi suntem aici</text>
</svg>`;
  },
};

const lightTravel = {
  html: () => `
<svg viewBox="0 0 600 220" class="vis" role="img" aria-label="Cât călătorește lumina">
  <g class="vis-label small">
    <circle cx="40" cy="45" r="14" fill="#facc15"/><text x="64" y="50">Soare → Pământ: aprox. 8 minute</text>
    <rect x="40" y="62" width="0" height="10" rx="5" fill="#facc15"><animate attributeName="width" from="0" to="190" dur="2.5s" repeatCount="indefinite"/></rect>
    <circle cx="40" cy="115" r="8" fill="#e5e7eb"/><text x="64" y="120">Lună → Pământ: puțin peste 1 secundă</text>
    <rect x="40" y="132" width="0" height="10" rx="5" fill="#e5e7eb"><animate attributeName="width" from="0" to="20" dur="2.5s" repeatCount="indefinite"/></rect>
    <circle cx="40" cy="180" r="10" fill="#fb7185"/><text x="64" y="185">Cea mai apropiată stea după Soare: aprox. 4 ani!</text>
    <rect x="40" y="197" width="0" height="10" rx="5" fill="#fb7185"><animate attributeName="width" from="0" to="540" dur="2.5s" repeatCount="indefinite"/></rect>
  </g>
</svg>`,
};

/* ---------- Solar system ---------- */
const solarSystem = {
  html: () => `
<div class="solar">
  <svg viewBox="-300 -300 600 600" class="vis solar-svg" role="img" aria-label="Sistemul Solar – apasă pe o planetă">
    <defs>
      <radialGradient id="sunG"><stop offset="0" stop-color="#fff7b0"/><stop offset=".5" stop-color="#ffb627"/><stop offset="1" stop-color="#ff6b00" stop-opacity=".0"/></radialGradient>
      ${PLANETS.map((p) => `<radialGradient id="pg-${p.id}" cx="35%" cy="35%"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".25" stop-color="${p.color}"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient>`).join('')}
    </defs>
    ${PLANETS.map((p) => `<circle r="${p.orbit}" class="orbit-path" data-orbit="${p.id}" fill="none" stroke="#ffffff22" stroke-dasharray="3 5"/>`).join('')}
    <circle r="160" fill="none" stroke="#ffffff10" stroke-width="10" stroke-dasharray="1 4"/>
    <circle r="46" fill="url(#sunG)"/>
    <g class="body" data-body="sun">
      <circle r="40" class="sel-ring" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 5"/>
      <circle r="28" fill="#ffc83d" class="sun" data-planet="sun"/>
    </g>
    ${PLANETS.map((p, i) => {
      const init = (i * 137) % 360;
      const dur = `${p.period * 2}s`;
      const ringR = (p.id === 'saturn' ? p.r * 2.6 : p.r * 1.5) + 7;
      return `
      <g transform="rotate(${init})"><g>
        <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="-360 0 0" dur="${dur}" repeatCount="indefinite"/>
        <g class="planet body" data-planet="${p.id}" data-body="${p.id}" tabindex="0" role="button" aria-label="${p.name}" transform="translate(${p.orbit} 0)">
          <circle r="${p.r * 1.5 + 10}" fill="transparent"/>
          <circle r="${ringR}" class="sel-ring" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="5 4"/>
          ${p.id === 'saturn' ? `<ellipse rx="${p.r * 2.6}" ry="${p.r * 0.75}" fill="none" stroke="#e8d7a8" stroke-width="3" transform="rotate(-20)"/>` : ''}
          <circle r="${p.r * 1.5}" fill="url(#pg-${p.id})"/>
          ${p.id === 'earth' ? '<circle cx="20" r="3" fill="#ddd" class="moonDot"/>' : ''}
          <g transform="rotate(${-init})"><g>
            <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="${dur}" repeatCount="indefinite"/>
            <text class="sel-label" y="${-(ringR + 8)}" text-anchor="middle">${p.name}</text>
          </g></g>
        </g>
      </g></g>`;
    }).join('')}
  </svg>
  <div class="chips solar-chips">
    <button type="button" class="chip-btn pause-btn">⏸ Oprește</button>
    <button type="button" class="chip-btn" data-planet="sun">☀️ Soare</button>
    ${PLANETS.map((p) => `<button type="button" class="chip-btn" data-planet="${p.id}">${p.name}</button>`).join('')}
  </div>
  <div class="solar-info card-soft" aria-live="polite">
    <p class="muted">👆 Apasă pe Soare sau pe o planetă ca să afli mai multe!</p>
  </div>
  <p class="tiny muted">Centura de asteroizi (punctată) se află între Marte și Jupiter. Distanțele și mărimile nu sunt la scară.</p>
</div>`,
  mount(root, state = {}, save = () => {}) {
    const info = root.querySelector('.solar-info');
    const svg = root.querySelector('svg');
    const pause = root.querySelector('.pause-btn');
    pause.addEventListener('click', () => {
      if (svg.animationsPaused()) { svg.unpauseAnimations(); pause.textContent = '⏸ Oprește'; }
      else { svg.pauseAnimations(); pause.textContent = '▶ Pornește'; }
      state.paused = svg.animationsPaused(); save();
    });
    if (state.paused ?? window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { svg.pauseAnimations(); pause.textContent = '▶ Pornește'; }
    const highlight = (id) => {
      svg.classList.add('has-sel');
      root.querySelectorAll('[data-body]').forEach((b) => b.classList.toggle('sel', b.dataset.body === id));
      root.querySelectorAll('[data-orbit]').forEach((o) => o.classList.toggle('sel', o.dataset.orbit === id));
      root.querySelectorAll('.solar-chips [data-planet]').forEach((c) => c.classList.toggle('active', c.dataset.planet === id));
    };
    const show = (id) => {
      state.planet = id; save();
      highlight(id);
      info.textContent = '';
      if (id === 'sun') {
        info.append(card('sun', 'Soarele', 'stea', [
          ['Ce este', 'o stea – o sferă uriașă de gaze fierbinți'],
          ['Masa', 'aprox. 99,8% din masa Sistemului Solar'],
          ['Diametru', 'aprox. 1,4 milioane km (de 109 ori cât Pământul)'],
        ], 'Ne dă lumină și căldură. Fără Soare nu ar exista viață pe Pământ.'));
        return;
      }
      const p = PLANETS.find((x) => x.id === id);
      const idx = PLANETS.indexOf(p) + 1;
      info.append(card(p.id, `${idx}. ${p.name}`, p.kind, [
        ['Diametru', p.diam], ['Sateliți', p.moons], ['Un an durează', p.year],
      ], p.fact));
    };
    root.querySelectorAll('[data-planet]').forEach((el) => {
      el.addEventListener('click', () => show(el.dataset.planet));
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(el.dataset.planet); } });
    });
    if (state.planet === 'sun' || PLANETS.some((p) => p.id === state.planet)) show(state.planet);
  },
};

function card(imgKey, title, kind, rows, fact) {
  const wrap = document.createElement('div');
  wrap.className = 'planet-card';
  const img = document.createElement('img');
  img.src = imageUrl(imgKey, 300); img.alt = title; img.loading = 'lazy';
  img.addEventListener('error', () => img.remove());
  const body = document.createElement('div');
  const h = document.createElement('h4'); h.textContent = title;
  const k = document.createElement('span'); k.className = 'chip'; k.textContent = kind;
  const dl = document.createElement('dl');
  for (const [a, b] of rows) {
    const dt = document.createElement('dt'); dt.textContent = a;
    const dd = document.createElement('dd'); dd.textContent = b;
    dl.append(dt, dd);
  }
  const f = document.createElement('p'); f.textContent = '💡 ' + fact;
  body.append(h, k, dl, f);
  wrap.append(img, body);
  return wrap;
}

const planetSizes = {
  html: () => {
    const scale = 0.0011;
    let x = 10;
    const items = PLANETS.map((p) => {
      const d = parseInt(p.diam.replace(/\s/g, ''), 10) * scale;
      const r = Math.max(d / 2, 2.5);
      const cx = x + r; x += r * 2 + 14;
      return { p, r, cx };
    });
    const w = x;
    return `
<svg viewBox="0 0 ${w} 200" class="vis" role="img" aria-label="Mărimea planetelor comparată">
  ${items.map(({ p, r, cx }) => `
    <circle cx="${cx}" cy="100" r="${r}" fill="${p.color}"/>
    ${p.id === 'saturn' ? `<ellipse cx="${cx}" cy="100" rx="${r * 1.7}" ry="${r * 0.35}" fill="none" stroke="#e8d7a8" stroke-width="3"/>` : ''}
    <text x="${cx}" y="${100 + Math.max(r, 10) + 22}" text-anchor="middle" class="vis-label small">${p.name}</text>`).join('')}
</svg>
<p class="tiny muted center">Mărimile planetelor la aceeași scară: Jupiter e de 11 ori mai lat decât Pământul!</p>`;
  },
};

/* ---------- Earth ---------- */
const earthShape = {
  html: () => `
<svg viewBox="0 0 600 340" class="vis" role="img" aria-label="Forma și dimensiunile Pământului">
  <defs><radialGradient id="eg" cx="40%" cy="35%"><stop offset="0" stop-color="#93c5fd"/><stop offset=".6" stop-color="#2563eb"/><stop offset="1" stop-color="#1e3a8a"/></radialGradient></defs>
  <ellipse cx="300" cy="170" rx="160" ry="135" fill="url(#eg)"/>
  <path d="M220 110c25-20 50 8 70-6s20-30 46-22 30 30 18 44-40 4-48 24 6 38-18 46-34-10-44-30-40-30-24-56z" fill="#22c55e" opacity=".85"/>
  <line x1="300" y1="22" x2="300" y2="318" stroke="#fde68a" stroke-width="2" stroke-dasharray="6 5"/>
  <line x1="130" y1="170" x2="470" y2="170" stroke="#f87171" stroke-width="3"/>
  <line x1="300" y1="170" x2="460" y2="170" stroke="#fff" stroke-width="3" marker-end="url(#arr)"/>
  <line x1="300" y1="170" x2="300" y2="35" stroke="#fff" stroke-width="3"/>
  <circle cx="300" cy="170" r="4" fill="#fff"/>
  <g class="vis-label small">
    <text x="306" y="160">raza ecuatorială ≈ 6 378 km</text>
    <text x="310" y="100" transform="rotate(-90 310 100)" text-anchor="middle" dy="-8">raza polară ≈ 6 357 km</text>
    <text x="478" y="175" fill="#f87171">Ecuator</text>
    <text x="300" y="16" text-anchor="middle">Polul Nord</text>
    <text x="300" y="336" text-anchor="middle">Polul Sud</text>
    <text x="20" y="40" fill="#fde68a">turtit la poli ↓</text>
    <text x="20" y="300" fill="#fde68a">bombat la Ecuator ↔</text>
  </g>
</svg>
<p class="tiny muted center">Turtirea este exagerată în desen ca s-o poți vedea. În realitate diferența dintre raze e doar de aprox. 21 km.</p>`,
};

const axisTilt = {
  html: () => `
<svg viewBox="0 0 600 340" class="vis" role="img" aria-label="Axa Pământului înclinată cu 23,5 grade">
  <defs><radialGradient id="eg2" cx="40%" cy="35%"><stop offset="0" stop-color="#93c5fd"/><stop offset=".6" stop-color="#2563eb"/><stop offset="1" stop-color="#1e3a8a"/></radialGradient></defs>
  <line x1="40" y1="170" x2="560" y2="170" stroke="#ffffff55" stroke-dasharray="4 6"/>
  <text x="44" y="190" class="vis-label small muted-fill">planul orbitei</text>
  <g transform="rotate(23.5 300 170)">
    <circle cx="300" cy="170" r="110" fill="url(#eg2)"/>
    <ellipse cx="300" cy="170" rx="110" ry="18" fill="none" stroke="#f87171" stroke-width="3"/>
    <line x1="300" y1="20" x2="300" y2="320" stroke="#fde68a" stroke-width="4"/>
    <circle cx="300" cy="60" r="5" fill="#fff"/><circle cx="300" cy="280" r="5" fill="#fff"/>
  </g>
  <line x1="300" y1="20" x2="300" y2="320" stroke="#ffffff88" stroke-width="2" stroke-dasharray="6 5"/>
  <path d="M300 60 A110 110 0 0 1 343.9 69.1" fill="none" stroke="#fde68a" stroke-width="3"/>
  <g class="vis-label">
    <text x="352" y="66" fill="#fde68a">23,5° (23°27′)</text>
    <text x="420" y="100" class="small">axa Pământului</text>
    <text x="180" y="30" class="small">verticala</text>
  </g>
</svg>`,
};

const motions = {
  html: () => `
<svg viewBox="0 0 600 300" class="vis" role="img" aria-label="Mișcarea de rotație și de revoluție">
  <ellipse cx="300" cy="150" rx="230" ry="100" fill="none" stroke="#ffffff44" stroke-dasharray="4 6"/>
  <circle cx="300" cy="150" r="34" fill="#fbbf24"/><text x="300" y="155" text-anchor="middle" class="vis-label small" fill="#7c2d12">Soare</text>
  <g>
    <animateMotion dur="14s" repeatCount="indefinite" path="M530 150 A230 100 0 1 0 70 150 A230 100 0 1 0 530 150"/>
    <circle r="18" fill="#2563eb"/>
    <g class="spin-fast"><path d="M-8 -6c4-4 9 0 12-3M-10 6c5-2 8 3 14 0" stroke="#22c55e" stroke-width="4" fill="none" stroke-linecap="round"/></g>
  </g>
  <text x="300" y="80" text-anchor="middle" class="vis-label small" fill="#fde68a">orbita Pământului</text>
  <g class="vis-label small">
    <text x="20" y="30">🔄 Rotația: în jurul axei – 24 de ore → zi și noapte</text>
    <text x="20" y="285">🔁 Revoluția: în jurul Soarelui – 365 de zile și 6 ore → anotimpurile</text>
  </g>
</svg>`,
};

/* ---------- Globe & map ---------- */
const globeGrid = {
  html: () => {
    const R = 140, cx = 300, cy = 165;
    const parallels = [-60, -30, 30, 60].map((lat) => {
      const y = cy - R * Math.sin((lat * Math.PI) / 180), rx = R * Math.cos((lat * Math.PI) / 180);
      return `<ellipse cx="${cx}" cy="${y.toFixed(1)}" rx="${rx.toFixed(1)}" ry="${(rx * 0.18).toFixed(1)}" fill="none" stroke="#bae6fd" stroke-width="1.5"/>`;
    }).join('');
    const meridians = [30, 60].map((lon) => {
      const rx = R * Math.sin((lon * Math.PI) / 180);
      return `<ellipse cx="${cx}" cy="${cy}" rx="${rx.toFixed(1)}" ry="${R}" fill="none" stroke="#bae6fd" stroke-width="1.5"/>`;
    }).join('');
    return `
<svg viewBox="0 0 600 340" class="vis" role="img" aria-label="Globul cu paralele și meridiane">
  <defs><radialGradient id="gg" cx="40%" cy="35%"><stop offset="0" stop-color="#7dd3fc"/><stop offset=".7" stop-color="#0369a1"/><stop offset="1" stop-color="#0c2a4a"/></radialGradient></defs>
  <circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#gg)"/>
  ${parallels}${meridians}
  <line x1="${cx}" y1="${cy - R}" x2="${cx}" y2="${cy + R}" stroke="#fb923c" stroke-width="3.5"/>
  <ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="${R * 0.18}" fill="none" stroke="#f87171" stroke-width="3.5"/>
  <circle cx="${cx}" cy="${cy - R}" r="5" fill="#fff"/><circle cx="${cx}" cy="${cy + R}" r="5" fill="#fff"/>
  <g class="vis-label small">
    <text x="${cx}" y="${cy - R - 10}" text-anchor="middle">Polul Nord (90° N)</text>
    <text x="${cx}" y="${cy + R + 20}" text-anchor="middle">Polul Sud (90° S)</text>
    <text x="${cx + R + 8}" y="${cy + 5}" fill="#f87171">Ecuatorul (0°)</text>
    <text x="${cx + 6}" y="${cy - 60}" fill="#fb923c">meridianul 0°</text>
    <text x="20" y="${cy - 105}" fill="#bae6fd">paralele →</text>
    <text x="20" y="60">Paralelele: cercuri paralele</text>
    <text x="20" y="78">cu Ecuatorul, tot mai mici spre poli.</text>
    <text x="440" y="285">Meridianele: semicercuri</text>
    <text x="440" y="303">de la pol la pol, toate egale.</text>
  </g>
</svg>`;
  },
};

const hemispheres = {
  html: () => `
<svg viewBox="0 0 600 260" class="vis" role="img" aria-label="Emisferele Pământului">
  <g>
    <clipPath id="c1"><circle cx="150" cy="125" r="95"/></clipPath>
    <g clip-path="url(#c1)"><rect x="50" y="20" width="200" height="105" fill="#2563eb"/><rect x="50" y="125" width="200" height="110" fill="#0891b2"/></g>
    <line x1="50" y1="125" x2="250" y2="125" stroke="#f87171" stroke-width="4"/>
    <g class="vis-label small" text-anchor="middle"><text x="150" y="90">Emisfera</text><text x="150" y="108">NORDICĂ</text><text x="150" y="155">Emisfera</text><text x="150" y="173">SUDICĂ</text><text x="150" y="250" fill="#f87171">împărțite de Ecuator</text></g>
  </g>
  <g>
    <clipPath id="c2"><circle cx="450" cy="125" r="95"/></clipPath>
    <g clip-path="url(#c2)"><rect x="350" y="20" width="100" height="220" fill="#7c3aed"/><rect x="450" y="20" width="100" height="220" fill="#db2777"/></g>
    <line x1="450" y1="30" x2="450" y2="220" stroke="#fb923c" stroke-width="4"/>
    <g class="vis-label small" text-anchor="middle"><text x="405" y="120">VESTICĂ</text><text x="497" y="120">ESTICĂ</text><text x="450" y="250" fill="#fb923c">împărțite de meridianele 0° și 180°</text></g>
  </g>
</svg>`,
};

const mapElements = {
  html: () => `
<svg viewBox="0 0 600 380" class="vis" role="img" aria-label="Elementele unei hărți">
  <rect x="20" y="20" width="560" height="340" rx="10" fill="#e0f2fe"/>
  <rect x="40" y="58" width="520" height="284" fill="#7dd3fc"/>
  <path d="M90 300 C80 230 130 190 170 150 S260 90 330 110 S440 120 470 170 S500 270 430 300 S300 330 220 320 S110 330 90 300Z" fill="#86efac"/>
  <path d="M190 260 C220 220 280 200 320 210 S390 240 360 280 S240 300 190 260Z" fill="#facc15"/>
  <path d="M260 160 l14 -26 l14 26 Z M285 165 l12 -22 l12 22 Z" fill="#a16207"/>
  <path d="M120 280 C170 250 200 200 250 200 S330 170 380 150" fill="none" stroke="#2563eb" stroke-width="4"/>
  <circle cx="330" cy="240" r="6" fill="#dc2626"/><circle cx="410" cy="200" r="4" fill="#111"/>
  <!-- title -->
  <rect x="190" y="26" width="220" height="26" rx="6" fill="#fff"/><text x="300" y="45" text-anchor="middle" class="map-t">Insula Comorilor – hartă fizică</text>
  <!-- legend -->
  <g transform="translate(440 228)"><rect width="112" height="104" rx="6" fill="#fff"/><text x="10" y="17" class="map-s b">Legenda</text>
    <rect x="10" y="26" width="14" height="10" fill="#86efac"/><text x="30" y="35" class="map-s">câmpie</text>
    <rect x="10" y="42" width="14" height="10" fill="#facc15"/><text x="30" y="51" class="map-s">deal</text>
    <path d="M10 70 l7 -12 l7 12z" fill="#a16207"/><text x="30" y="68" class="map-s">munte</text>
    <line x1="10" y1="80" x2="24" y2="80" stroke="#2563eb" stroke-width="3"/><text x="30" y="84" class="map-s">râu</text>
    <circle cx="17" cy="95" r="4" fill="#dc2626"/><text x="30" y="99" class="map-s">oraș</text></g>
  <!-- scale -->
  <g transform="translate(54 318)"><rect width="120" height="18" rx="4" fill="#fff"/><rect x="8" y="5" width="25" height="5" fill="#111"/><rect x="33" y="5" width="25" height="5" fill="#fff" stroke="#111"/><rect x="58" y="5" width="25" height="5" fill="#111"/><text x="88" y="12" class="map-s">0–30 km</text></g>
  <!-- north -->
  <g transform="translate(520 100)"><circle r="22" fill="#fff"/><path d="M0 -18 L7 4 L0 0 L-7 4Z" fill="#dc2626"/><path d="M0 18 L7 -4 L0 0 L-7 -4Z" fill="#64748b"/><text y="-24" text-anchor="middle" class="map-s b">N</text></g>
  <!-- callouts -->
  <g class="callout"><circle cx="190" cy="39" r="11"/><text x="190" y="44" text-anchor="middle">1</text></g>
  <g class="callout"><circle cx="54" cy="310" r="11"/><text x="54" y="315" text-anchor="middle">2</text></g>
  <g class="callout"><circle cx="440" cy="228" r="11"/><text x="440" y="233" text-anchor="middle">3</text></g>
  <g class="callout"><circle cx="545" cy="80" r="11"/><text x="545" y="85" text-anchor="middle">4</text></g>
</svg>
<ol class="legend-list"><li><b>Titlul</b> – ce arată harta</li><li><b>Scara</b> – de câte ori e micșorată realitatea</li><li><b>Legenda</b> – explică semnele și culorile</li><li><b>Orientarea</b> – săgeata spre Nord (roza vânturilor)</li></ol>`,
};

const mapScale = {
  html: () => `
<svg viewBox="0 0 600 180" class="vis" role="img" aria-label="Scara hărții">
  <g class="vis-label">
    <text x="20" y="34">Scara numerică:</text><text x="200" y="34" fill="#fde68a" class="b">1 : 100 000</text>
    <text x="20" y="70" class="small">înseamnă: 1 cm pe hartă = 100 000 cm în realitate = 1 km</text>
  </g>
  <g transform="translate(20 100)">
    <text y="-6" class="vis-label small">Scara grafică:</text>
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="${i * 80}" y="0" width="80" height="14" fill="${i % 2 ? '#fff' : '#111'}" stroke="#fff"/>`).join('')}
    ${[0, 1, 2, 3, 4, 5].map((i) => `<text x="${i * 80}" y="38" text-anchor="middle" class="vis-label small">${i} km</text>`).join('')}
    <text x="420" y="12" class="vis-label small">fiecare pătrățel = 1 cm</text>
  </g>
</svg>`,
};

/* ---------- Interactive world grid (used by lesson + "point" questions) ---------- */
const CONTINENTS = [
  [[-168, 66], [-140, 70], [-95, 72], [-80, 63], [-60, 55], [-55, 48], [-67, 45], [-75, 35], [-80, 25], [-97, 26], [-97, 18], [-87, 15], [-80, 8], [-85, 10], [-105, 20], [-115, 30], [-125, 40], [-125, 49], [-135, 58], [-150, 60], [-165, 60]],
  [[-55, 60], [-45, 60], [-20, 70], [-20, 82], [-60, 82], [-70, 76], [-55, 68]],
  [[-80, 8], [-72, 12], [-60, 10], [-50, 0], [-35, -6], [-40, -22], [-48, -28], [-58, -38], [-65, -42], [-68, -55], [-75, -50], [-72, -30], [-70, -18], [-81, -5]],
  [[-10, 36], [-9, 43], [-2, 44], [-5, 48], [2, 51], [8, 54], [5, 58], [10, 63], [20, 70], [30, 71], [40, 67], [45, 55], [40, 45], [30, 45], [28, 41], [23, 37], [15, 40], [12, 44], [8, 44], [3, 42], [-5, 36]],
  [[-17, 21], [-10, 30], [-5, 35], [10, 37], [20, 32], [32, 31], [35, 27], [43, 12], [51, 12], [40, -2], [40, -15], [33, -26], [20, -35], [17, -29], [12, -17], [13, -5], [9, 4], [-8, 4], [-17, 14]],
  [[28, 41], [40, 45], [45, 55], [40, 67], [60, 70], [80, 73], [105, 78], [140, 72], [180, 68], [170, 60], [160, 58], [140, 52], [130, 42], [121, 31], [120, 22], [108, 20], [105, 10], [100, 13], [98, 8], [92, 22], [80, 15], [77, 8], [72, 20], [65, 25], [57, 25], [58, 22], [52, 16], [43, 12], [35, 27], [36, 36]],
  [[114, -22], [130, -12], [137, -12], [142, -10], [146, -19], [153, -26], [150, -37], [140, -38], [132, -32], [115, -34]],
  [[-180, -70], [-90, -72], [-60, -65], [0, -70], [90, -66], [180, -70], [180, -90], [-180, -90]],
];
const X = (lon) => (lon + 180) * 2;
const Y = (lat) => (90 - lat) * 2;

export function fmtCoord(lat, lon) {
  const la = lat === 0 ? '0°' : `${Math.abs(lat)}° ${lat > 0 ? 'N' : 'S'}`;
  const lo = lon === 0 || Math.abs(lon) === 180 ? `${Math.abs(lon)}°` : `${Math.abs(lon)}° ${lon > 0 ? 'E' : 'V'}`;
  return `${la}, ${lo}`;
}

export function worldGridSvg() {
  const lines = [];
  for (let lon = -150; lon <= 150; lon += 30) lines.push(`<line x1="${X(lon)}" y1="0" x2="${X(lon)}" y2="360" class="${lon === 0 ? 'g0' : 'gl'}"/>`);
  for (let lat = -60; lat <= 60; lat += 30) lines.push(`<line x1="0" y1="${Y(lat)}" x2="720" y2="${Y(lat)}" class="${lat === 0 ? 'geq' : 'gl'}"/>`);
  const labels = [];
  for (let lon = -150; lon <= 150; lon += 30) labels.push(`<text x="${X(lon) + 3}" y="354" class="gt">${lon === 0 ? '0°' : Math.abs(lon) + '°' + (lon > 0 ? 'E' : 'V')}</text>`);
  for (let lat = -60; lat <= 60; lat += 30) labels.push(`<text x="3" y="${Y(lat) - 3}" class="gt">${lat === 0 ? '0° Ecuator' : Math.abs(lat) + '°' + (lat > 0 ? 'N' : 'S')}</text>`);
  return `
<svg viewBox="0 0 720 360" class="worldgrid" role="img" aria-label="Harta lumii cu rețeaua de grade – apasă ca să alegi un punct">
  <rect width="720" height="360" fill="#1d4ed8"/>
  ${CONTINENTS.map((c) => `<polygon points="${c.map(([lo, la]) => `${X(lo)},${Y(la)}`).join(' ')}" fill="#4ade80" stroke="#166534" stroke-width="1"/>`).join('')}
  <image href="${imageUrl('worldMap', 1200)}" x="0" y="0" width="720" height="360" preserveAspectRatio="none" class="wg-img"/>
  ${lines.join('')}${labels.join('')}
  <g class="wg-hover" style="display:none"><circle r="5"/><text class="wg-tip" x="8" y="-8"></text></g>
  <g class="wg-pick" style="display:none"><circle r="9" class="ring"/><circle r="4"/></g>
  <g class="wg-goal" style="display:none"><circle r="10"/><path d="M-6 0H6M0 -6V6"/></g>
</svg>`;
}

// Attaches pointer handling. onPick(lat, lon) when clicked. Coordinates snapped to 5°.
export function mountWorldGrid(svg, { onPick, showHover = true } = {}) {
  const hover = svg.querySelector('.wg-hover');
  const tip = svg.querySelector('.wg-tip');
  const pick = svg.querySelector('.wg-pick');
  const img = svg.querySelector('.wg-img');
  img?.addEventListener('error', () => img.remove());
  const toCoord = (e) => {
    const pt = svg.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    const p = pt.matrixTransform(svg.getScreenCTM().inverse());
    const lon = Math.max(-180, Math.min(180, Math.round((p.x / 2 - 180) / 5) * 5));
    const lat = Math.max(-90, Math.min(90, Math.round((90 - p.y / 2) / 5) * 5));
    return { lat, lon };
  };
  if (showHover) {
    svg.addEventListener('pointermove', (e) => {
      const { lat, lon } = toCoord(e);
      hover.style.display = '';
      hover.setAttribute('transform', `translate(${X(lon)} ${Y(lat)})`);
      tip.textContent = fmtCoord(lat, lon);
      tip.setAttribute('x', lon > 90 ? -8 : 8);
      tip.setAttribute('text-anchor', lon > 90 ? 'end' : 'start');
      tip.setAttribute('y', lat < -60 ? 18 : -8);
    });
    svg.addEventListener('pointerleave', () => { hover.style.display = 'none'; });
  }
  svg.addEventListener('click', (e) => {
    if (svg.closest('.locked')) return;
    const { lat, lon } = toCoord(e);
    pick.style.display = '';
    pick.setAttribute('transform', `translate(${X(lon)} ${Y(lat)})`);
    onPick?.(lat, lon);
  });
  return {
    showGoal(lat, lon) {
      const g = svg.querySelector('.wg-goal');
      g.style.display = '';
      g.setAttribute('transform', `translate(${X(lon)} ${Y(lat)})`);
    },
  };
}

const coordExplorer = {
  html: () => `
<div class="explorer">
  ${worldGridSvg()}
  <p class="explorer-out card-soft">🧭 Mișcă degetul sau mouse-ul pe hartă. Apasă ca să afli coordonatele unui loc!</p>
  <p class="tiny muted">Exemplu: București se află la aproximativ <b>44° N, 26° E</b>.</p>
</div>`,
  mount(root, state = {}, save = () => {}) {
    const out = root.querySelector('.explorer-out');
    const show = (lat, lon) => {
      state.picked = { lat, lon }; save();
      const ns = lat > 0 ? 'emisfera nordică' : lat < 0 ? 'emisfera sudică' : 'chiar pe Ecuator';
      const ev = lon > 0 && lon < 180 ? 'emisfera estică' : lon < 0 && lon > -180 ? 'emisfera vestică' : 'pe meridianul 0° sau 180°';
      out.textContent = `📍 ${fmtCoord(lat, lon)} — ${ns}, ${ev}`;
    };
    mountWorldGrid(root.querySelector('svg'), {
      onPick: show,
    });
    if (state.picked) {
      const { lat, lon } = state.picked;
      const pick = root.querySelector('.wg-pick');
      pick.style.display = '';
      pick.setAttribute('transform', `translate(${X(lon)} ${Y(lat)})`);
      show(lat, lon);
    }
  },
};

export const VISUALS = {
  hierarchy, galaxyShapes, lightTravel, solarSystem, planetSizes,
  earthShape, axisTilt, motions, globeGrid, hemispheres, mapElements, mapScale, coordExplorer,
  ...BIO_VISUALS,
  ...ENGLISH_VISUALS,
};
