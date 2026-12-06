// English visuals (static, trusted HTML/SVG): timelines, form tables and the reading text of lesson 2.
// Explanations are in Romanian; English examples stay in English.

const AXIS = `
  <line x1="24" y1="100" x2="572" y2="100" stroke="#94a3b8" stroke-width="3" marker-end="url(#arr)"/>
  <text x="30" y="132" class="vis-label small muted-fill">TRECUT</text>
  <line x1="470" y1="78" x2="470" y2="122" stroke="#fbbf24" stroke-width="4"/>
  <text x="470" y="144" text-anchor="middle" class="vis-label" fill="#fbbf24">ACUM</text>`;

const wave = (x1, x2, y, amp = 7, step = 8) => {
  const pts = [];
  for (let x = x1; x <= x2; x += 2) pts.push(`${x},${(y + amp * Math.sin(((x - x1) / step) * Math.PI)).toFixed(1)}`);
  return `<polyline points="${pts.join(' ')}" fill="none" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>`;
};

const ppsTimeline = {
  html: () => `
<svg class="vis" viewBox="0 0 600 190" role="img" aria-label="Linia timpului pentru Present Perfect Simple: o acțiune din trecut, fără moment precis, cu rezultat acum">
  ${AXIS}
  <circle cx="220" cy="100" r="11" fill="#60a5fa" stroke="#fff" stroke-width="2"/>
  <text x="220" y="132" text-anchor="middle" class="vis-label small">acțiunea – nu spunem când</text>
  <path d="M232 90 Q 350 20 462 88" fill="none" stroke="#34d399" stroke-width="3" stroke-dasharray="7 6" marker-end="url(#arr)"/>
  <text x="520" y="62" text-anchor="middle" class="vis-label" fill="#34d399">rezultat ✓</text>
  <text x="300" y="176" text-anchor="middle" class="vis-label">I have lost my keys. → Acum nu am cheile.</text>
</svg>`,
};

const ppcTimeline = {
  html: () => `
<svg class="vis" viewBox="0 0 600 190" role="img" aria-label="Linia timpului pentru Present Perfect Continuous: o acțiune care a început în trecut și durează până acum">
  ${AXIS}
  <line x1="200" y1="84" x2="200" y2="116" stroke="#f59e0b" stroke-width="3"/>
  <text x="200" y="132" text-anchor="middle" class="vis-label small">începe (since 8 o’clock)</text>
  ${wave(200, 470, 100)}
  <line x1="476" y1="100" x2="540" y2="100" stroke="#f59e0b" stroke-width="4" stroke-dasharray="4 7" stroke-linecap="round"/>
  <text x="335" y="64" text-anchor="middle" class="vis-label" fill="#f59e0b">durata ⏳ (for two hours)</text>
  <text x="592" y="82" text-anchor="end" class="vis-label small muted-fill">poate continua</text>
  <text x="300" y="176" text-anchor="middle" class="vis-label">It has been snowing since 8 o’clock (for two hours).</text>
</svg>`,
};

const ppsForm = {
  html: () => `
<div class="table-wrap"><table class="compare">
  <thead><tr><th></th><th>I / you / we / they</th><th>he / she / it</th></tr></thead>
  <tbody>
    <tr><th>Afirmativ</th><td>They <b>have finished</b> the project.<br><span class="small muted">They’ve finished…</span></td><td>She <b>has finished</b> the project.<br><span class="small muted">She’s finished…</span></td></tr>
    <tr><th>Negativ</th><td>We <b>haven’t called</b> Grandma.</td><td>He <b>hasn’t called</b> Grandma.</td></tr>
    <tr><th>Întrebare</th><td><b>Have</b> you <b>fed</b> the cat?</td><td><b>Has</b> she <b>fed</b> the cat?</td></tr>
    <tr><th>Răspuns scurt</th><td>Yes, I <b>have</b>. / No, I <b>haven’t</b>.</td><td>Yes, she <b>has</b>. / No, she <b>hasn’t</b>.</td></tr>
  </tbody>
</table></div>`,
};

const ppcForm = {
  html: () => `
<div class="table-wrap"><table class="compare">
  <thead><tr><th></th><th>I / you / we / they</th><th>he / she / it</th></tr></thead>
  <tbody>
    <tr><th>Afirmativ</th><td>We <b>have been practising</b> for an hour.<br><span class="small muted">We’ve been practising…</span></td><td>He <b>has been practising</b> for an hour.<br><span class="small muted">He’s been practising…</span></td></tr>
    <tr><th>Negativ</th><td>They <b>haven’t been sleeping</b> well.</td><td>She <b>hasn’t been sleeping</b> well.</td></tr>
    <tr><th>Întrebare</th><td><b>Have</b> you <b>been waiting</b> long?</td><td><b>Has</b> it <b>been raining</b>?</td></tr>
    <tr><th>Răspuns scurt</th><td>Yes, I <b>have</b>. / No, I <b>haven’t</b>.</td><td>Yes, it <b>has</b>. / No, it <b>hasn’t</b>.</td></tr>
  </tbody>
</table></div>`,
};

const IRREGULAR = [
  ['be', 'was / were', 'been', 'a fi'], ['go', 'went', 'gone', 'a merge'], ['see', 'saw', 'seen', 'a vedea'],
  ['eat', 'ate', 'eaten', 'a mânca'], ['write', 'wrote', 'written', 'a scrie'], ['take', 'took', 'taken', 'a lua'],
  ['break', 'broke', 'broken', 'a sparge, a rupe'], ['fly', 'flew', 'flown', 'a zbura'], ['swim', 'swam', 'swum', 'a înota'],
  ['do', 'did', 'done', 'a face'], ['make', 'made', 'made', 'a face, a construi'], ['buy', 'bought', 'bought', 'a cumpăra'],
  ['lose', 'lost', 'lost', 'a pierde'], ['read', 'read', 'read', 'a citi'], ['forget', 'forgot', 'forgotten', 'a uita'],
];

const irregularVerbs = {
  html: () => `
<div class="table-wrap"><table class="compare">
  <thead><tr><th>Forma I (infinitiv)</th><th>Forma a II-a (Past Simple)</th><th>Forma a III-a (participiu)</th><th>Traducere</th></tr></thead>
  <tbody>${IRREGULAR.map(([v1, v2, v3, ro]) => `<tr><td>${v1}</td><td>${v2}</td><td><b>${v3}</b></td><td class="small muted">${ro}</td></tr>`).join('')}</tbody>
</table></div>`,
};

const ppCompare = {
  html: () => `
<div class="table-wrap"><table class="compare">
  <thead><tr><th></th><th>✅ Present Perfect Simple</th><th>⏳ Present Perfect Continuous</th></tr></thead>
  <tbody>
    <tr><th>Formă</th><td>have / has + forma a III-a</td><td>have / has + been + verb-ing</td></tr>
    <tr><th>Accent pe</th><td><b>rezultat</b>: ce s-a terminat, ce avem acum</td><td><b>durată</b>, activitatea în desfășurare</td></tr>
    <tr><th>Întrebare tipică</th><td><b>How many? How much?</b></td><td><b>How long?</b></td></tr>
    <tr><th>Exemplu</th><td>I <b>have read</b> three chapters.</td><td>I <b>have been reading</b> for two hours.</td></tr>
    <tr><th>Exemplu</th><td>Someone <b>has eaten</b> my sandwich! (nu mai e)</td><td>Someone <b>has been eating</b> my sandwich! (lipsește o bucată)</td></tr>
    <tr><th>Verbe de stare</th><td>I <b>have known</b> her for years. ✓</td><td><s>I have been knowing</s> ✗</td></tr>
  </tbody>
</table></div>`,
};

// The reading text of lesson 2, also shown with the questions that ask about it.
const schoolGarden = {
  html: () => `
<div class="story card-soft" lang="en">
  <p class="b">📖 The School Garden</p>
  <p>Hi! My name is Mara and I’m in the fifth grade. Our class has been working on a school garden since March. We have planted tomatoes, carrots and sunflowers, and we have built a small wooden fence around them.</p>
  <p>Every morning, my friend Radu waters the plants. Today it is very hot, so he has been carrying buckets of water for half an hour. Look at him – his T-shirt is all wet!</p>
  <p>Our teacher, Mrs. Ionescu, has taken a lot of photos of the garden. She has already sent them to the local newspaper. We haven’t seen the article yet, but we are very excited.</p>
  <p>I have been writing a garden diary for two months. So far, I have filled forty pages. Have you ever grown your own vegetables? It’s harder than it looks, but it’s great fun!</p>
</div>`,
};

export const ENGLISH_VISUALS = { ppsTimeline, ppcTimeline, ppsForm, ppcForm, irregularVerbs, ppCompare, schoolGarden };
