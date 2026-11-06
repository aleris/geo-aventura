import { AREAS, FINAL, BADGES, RANKS, PASS, levelId } from './content.js';
import { IMAGES, imageUrl, commonsPage } from './images.js';
import { VISUALS, worldGridSvg, mountWorldGrid, fmtCoord } from './visuals.js';
import * as S from './store.js';
import { startStars, confetti, sfx } from './fx.js';
import { readPage, savePage, clearProfile } from './session.js';

const app = document.getElementById('app');

/* ---------- tiny DOM helpers (user text always via textContent) ---------- */
function el(tag, attrs = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (k === 'class') n.className = v;
    else if (k === 'html') n.innerHTML = v; // only for static, trusted content from content.js / visuals.js
    else n.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat()) if (c != null && c !== false) n.append(c instanceof Node ? c : document.createTextNode(String(c)));
  return n;
}
const shuffle = (a) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

function render(...nodes) {
  app.textContent = '';
  app.append(...nodes.flat().filter((n) => n != null && n !== false));
  window.scrollTo({ top: 0, behavior: 'instant' });
  app.querySelector('h1, h2')?.focus?.({ preventScroll: true });
}

/* ---------- hash routes work on static hosts without rewrite rules ---------- */
function pageKey(path) { return `${S.current().id}/${path}`; }

function setRoute(path, replace = false) {
  const hash = path === 'profiles' ? '#/profiles' : `#/player/${S.current().id}/${path}`;
  if (location.hash !== hash) history[replace ? 'replaceState' : 'pushState'](null, '', hash);
}

function showRoute() {
  document.querySelectorAll('dialog').forEach((dialog) => dialog.remove());
  const parts = location.hash.slice(1).split('/').filter(Boolean);
  if (parts.length === 1 && parts[0] === 'profiles') return screenProfiles();
  if (!parts.length) {
    setRoute(S.current() ? 'home' : 'profiles', true);
    return showRoute();
  }
  const [prefix, profileId, page, id, step] = parts;
  if (prefix !== 'player' || !S.profiles().some((p) => p.id === profileId)) {
    setRoute(S.current() ? 'home' : 'profiles', true);
    return showRoute();
  }
  S.selectProfile(profileId);
  if (parts.length === 3 && page === 'home') return screenHome();
  const idx = AREAS.findIndex((a) => a.id === id);
  if (idx >= 0 && S.areaUnlocked(S.current(), idx)) {
    if (parts.length === 4 && page === 'area') return screenArea(idx);
    if (parts.length === 5 && page === 'lesson' && /^\d+$/.test(step) && Number(step) < AREAS[idx].lessons.length) return screenLesson(idx, Number(step));
  }
  if (parts.length === 4 && (page === 'quiz' || page === 'results')) {
    const levelParts = id.split('-');
    const [aid, level] = levelParts;
    const ai = AREAS.findIndex((a) => a.id === aid);
    const allowed = id === 'final' ? S.finalUnlocked(S.current()) : levelParts.length === 2 && ai >= 0 && /^(0|[1-9]\d*)$/.test(level) && Number(level) < AREAS[ai].levels.length && S.levelUnlocked(S.current(), ai, Number(level));
    if (allowed) {
      const st = readPage(pageKey(`quiz/${id}`));
      if (st && st.id === id && Array.isArray(st.qs) && st.qs.length && Number.isInteger(st.i) && st.i >= 0 && st.i <= st.qs.length) {
        if (st.result) return renderResults(st);
        if (page === 'quiz' && st.i < st.qs.length) return renderQuestion(st);
      }
      if (page === 'quiz') return startQuiz(id);
    }
  }
  setRoute('home', true);
  screenHome();
}

// In quizzes the caption (which may name the answer) stays hidden until the question is answered.
function figure(key, { small = false, quiz = false } = {}) {
  const meta = IMAGES[key];
  if (!meta) return null;
  const fallback = () => el('div', { class: 'img-fallback' }, el('span', { class: 'big-emoji' }, meta.emoji), quiz ? null : el('span', {}, meta.alt));
  const img = el('img', { src: imageUrl(key, small ? 500 : 900), alt: quiz ? 'Imagine ajutătoare pentru întrebare' : meta.alt, loading: 'lazy', decoding: 'async', referrerpolicy: 'no-referrer' });
  const fig = el('figure', { class: 'photo' + (small ? ' small' : '') }, img,
    el('figcaption', {}, el('span', { class: 'cap-alt' }, meta.alt, ' · '), el('a', { href: commonsPage(key), target: '_blank', rel: 'noopener noreferrer' }, meta.credit)));
  img.addEventListener('error', () => img.replaceWith(fallback()), { once: true });
  return fig;
}

function visual(key) {
  const v = VISUALS[key];
  if (!v) return null;
  const box = el('div', { class: 'visual', html: v.html() });
  if (v.mount) {
    const stateKey = pageKey(`${location.hash}/visual/${key}`);
    const state = readPage(stateKey) || {};
    queueMicrotask(() => v.mount(box, state, () => savePage(stateKey, state)));
  }
  return box;
}

function stars(n, total = 3) {
  return el('span', { class: 'stars', 'aria-label': `${n} din ${total} stele` }, ...Array.from({ length: total }, (_, i) => el('span', { class: i < n ? 'on' : 'off' }, '★')));
}

function topBar(back) {
  const p = S.current();
  const pts = S.points(p);
  const r = S.rank(pts);
  const pct = r.next ? Math.round(((pts - r.min) / (r.next.min - r.min)) * 100) : 100;
  return el('header', { class: 'topbar' },
    back ? el('button', { class: 'icon-btn', onclick: back, 'aria-label': 'Înapoi' }, '←') : el('span', { class: 'logo' }, '🌍 GeoAventura'),
    el('div', { class: 'who' },
      el('span', { class: 'avatar' }, p.avatar),
      el('div', {},
        el('div', { class: 'name' }, p.name),
        el('div', { class: 'rank' }, `${r.icon} ${r.name}`),
        el('div', { class: 'xpbar', title: r.next ? `Încă ${r.next.min - pts} XP până la ${r.next.name}` : 'Rang maxim!' }, el('i', { style: `width:${pct}%` })))),
    el('div', { class: 'xp' }, el('b', {}, pts), ' XP'),
    el('button', { class: 'icon-btn', 'aria-label': 'Sunet', title: 'Sunet', onclick: (e) => { S.setSound(!S.soundOn()); e.currentTarget.textContent = S.soundOn() ? '🔊' : '🔇'; } }, S.soundOn() ? '🔊' : '🔇'),
  );
}

/* ================= PROFILES ================= */
function screenProfiles() {
  setRoute('profiles');
  const draft = readPage('profiles/draft') || { name: '', avatar: S.AVATARS[0] };
  const list = S.profiles();
  let avatar = S.AVATARS.includes(draft.avatar) ? draft.avatar : S.AVATARS[0];
  const input = el('input', { type: 'text', maxlength: 20, placeholder: 'Numele tău', 'aria-label': 'Numele tău', autocomplete: 'off', oninput: () => savePage('profiles/draft', { name: input.value, avatar }) });
  input.value = draft.name || '';
  const pick = el('div', { class: 'avatar-pick', role: 'radiogroup', 'aria-label': 'Alege un avatar' },
    S.AVATARS.map((a) => el('button', {
      type: 'button', class: 'av' + (a === avatar ? ' sel' : ''), role: 'radio', 'aria-checked': a === avatar ? 'true' : 'false',
      onclick: (e) => { avatar = a; savePage('profiles/draft', { name: input.value, avatar }); pick.querySelectorAll('.av').forEach((b) => { b.classList.remove('sel'); b.setAttribute('aria-checked', 'false'); }); e.currentTarget.classList.add('sel'); e.currentTarget.setAttribute('aria-checked', 'true'); },
    }, a)));
  const form = el('form', { class: 'card new-profile', onsubmit: (e) => {
    e.preventDefault();
    const p = S.createProfile(input.value, avatar);
    if (!p) { input.classList.add('shake'); input.focus(); setTimeout(() => input.classList.remove('shake'), 500); return; }
    savePage('profiles/draft', null);
    sfx('level'); screenHome();
  } },
  el('h3', {}, '✨ Jucător nou'), input, pick, el('button', { class: 'btn primary', type: 'submit' }, 'Începe aventura! 🚀'));

  render(
    el('section', { class: 'hero' },
      el('div', { class: 'hero-planet', 'aria-hidden': 'true' }, '🌍'),
      el('h1', { tabindex: '-1' }, 'GeoAventura'),
      el('p', { class: 'lead' }, 'Călătorește prin Univers, Sistemul Solar, pe Terra și pe hartă. Răspunde la întrebări, adună XP și deblochează noi zone!')),
    list.length ? el('section', {},
      el('h2', { class: 'section-t' }, 'Cine joacă?'),
      el('div', { class: 'profile-grid' }, list.map((p) => {
        const pts = S.points(p); const r = S.rank(pts);
        return el('div', { class: 'card profile' },
          el('button', { class: 'profile-main', onclick: () => { S.selectProfile(p.id); sfx('click'); screenHome(); } },
            el('span', { class: 'avatar big' }, p.avatar),
            el('span', { class: 'name' }, p.name),
            el('span', { class: 'muted small' }, `${r.icon} ${r.name} · ${pts} XP`)),
          el('button', { class: 'link danger', onclick: () => confirmBox(`Ștergi profilul „${p.name}”? Tot progresul lui se pierde.`, () => { clearProfile(p.id); S.deleteProfile(p.id); screenProfiles(); }) }, 'Șterge'));
      }))) : null,
    form,
  );
}

function confirmBox(text, ok) {
  const dlg = el('dialog', { class: 'card dialog' },
    el('p', {}, text),
    el('div', { class: 'row' },
      el('button', { class: 'btn', onclick: () => dlg.close() }, 'Nu'),
      el('button', { class: 'btn danger', onclick: () => { dlg.close(); ok(); } }, 'Da')));
  dlg.addEventListener('close', () => dlg.remove());
  document.body.append(dlg);
  dlg.showModal();
}

/* ================= HOME / MAP ================= */
function screenHome() {
  const p = S.current();
  if (!p) return screenProfiles();
  setRoute('home');
  const nodes = AREAS.map((a, idx) => {
    const unlocked = S.areaUnlocked(p, idx);
    const done = S.areaComplete(p, a);
    const st = a.levels.reduce((s, _, i) => s + S.levelState(p, a.id, i).stars, 0);
    return el('button', {
      class: `area-node ${unlocked ? '' : 'locked'} ${done ? 'done' : ''}`,
      style: `--c:${a.color}`,
      disabled: !unlocked,
      onclick: () => { sfx('click'); screenArea(idx); },
      'aria-label': `${a.title}${unlocked ? '' : ' (blocat)'}`,
    },
    el('span', { class: 'area-img', style: `background-image:url("${imageUrl(a.cover, 500)}")` }, el('span', { class: 'area-emoji' }, unlocked ? a.emoji : '🔒')),
    el('span', { class: 'area-txt' },
      el('span', { class: 'area-n' }, `Zona ${idx + 1}`),
      el('b', {}, a.title),
      el('span', { class: 'small muted' }, unlocked ? a.tagline : `Termină „${AREAS[idx - 1].title}” ca să deblochezi`),
      stars(st, 9)));
  });
  const fu = S.finalUnlocked(p);
  const fin = p.levels.final;
  nodes.push(el('button', {
    class: `area-node final ${fu ? '' : 'locked'} ${fin?.passed ? 'done' : ''}`, style: `--c:${FINAL.color}`, disabled: !fu,
    onclick: () => { sfx('click'); startQuiz('final'); },
  },
  el('span', { class: 'area-img trophy' }, el('span', { class: 'area-emoji' }, fu ? FINAL.emoji : '🔒')),
  el('span', { class: 'area-txt' }, el('span', { class: 'area-n' }, 'Boss final'), el('b', {}, FINAL.title),
    el('span', { class: 'small muted' }, fu ? `${FINAL.count} întrebări amestecate din toate zonele` : 'Se deblochează după toate cele 4 zone'),
    stars(fin?.stars || 0))));

  render(
    topBar(),
    el('h1', { class: 'page-t', tabindex: '-1' }, `Salut, ${p.name}! 👋`),
    el('p', { class: 'muted center' }, 'Alege o zonă. Treci un nivel cu cel puțin 60% răspunsuri corecte ca să-l deblochezi pe următorul.'),
    el('div', { class: 'space-path' }, nodes),
    badgesSection(p),
    el('section', { class: 'card settings' },
      el('h3', {}, '⚙️ Setări'),
      el('div', { class: 'row wrap' },
        el('button', { class: 'btn', onclick: () => { sfx('click'); screenProfiles(); } }, '👥 Schimbă jucătorul'),
        el('button', { class: 'btn danger', onclick: () => confirmBox(`Resetezi tot progresul lui ${p.name}? Vei putea juca totul din nou de la început.`, () => { clearProfile(p.id); S.resetProfile(p.id); screenHome(); }) }, '🔄 Resetează progresul'))),
    el('footer', { class: 'foot tiny muted' }, 'Imagini: NASA, ESA, ESO și autori de pe Wikimedia Commons (vezi sursa sub fiecare imagine).'),
  );
}

function badgesSection(p) {
  return el('section', { class: 'card' },
    el('h3', {}, `🏅 Insigne (${p.badges.length}/${Object.keys(BADGES).length})`),
    el('div', { class: 'badges' }, Object.entries(BADGES).map(([id, b]) => {
      const has = p.badges.includes(id);
      return el('div', { class: 'badge' + (has ? ' has' : ''), title: b.desc }, el('span', { class: 'b-icon' }, has ? b.icon : '❔'), el('span', { class: 'b-name' }, b.name), el('span', { class: 'tiny muted' }, b.desc));
    })),
    el('details', { class: 'ranks' }, el('summary', {}, 'Ranguri'),
      el('ul', {}, RANKS.map((r) => el('li', {}, `${r.icon} ${r.name} – de la ${r.min} XP`)))));
}

/* ================= AREA ================= */
function screenArea(idx) {
  const p = S.current();
  const a = AREAS[idx];
  setRoute(`area/${a.id}`);
  const read = p.lessons.includes(a.id);
  render(
    topBar(screenHome),
    el('section', { class: 'area-hero', style: `--c:${a.color}` },
      figure(a.cover),
      el('div', { class: 'area-hero-txt' }, el('h1', { tabindex: '-1' }, `${a.emoji} ${a.title}`), el('p', {}, a.tagline))),
    el('button', { class: 'card lesson-btn' + (read ? ' read' : ''), onclick: () => { sfx('click'); screenLesson(idx, 0); } },
      el('span', { class: 'big-emoji' }, '📖'),
      el('span', {}, el('b', {}, 'Lecția'), el('br'), el('span', { class: 'small muted' }, read ? 'Citită ✓ – o poți reciti oricând' : `${a.lessons.length} pagini cu imagini · +20 XP`))),
    el('div', { class: 'levels' }, a.levels.map((lv, i) => {
      const st = S.levelState(p, a.id, i);
      const un = S.levelUnlocked(p, idx, i);
      return el('button', { class: `card level ${un ? '' : 'locked'} ${st.passed ? 'done' : ''}`, disabled: !un, onclick: () => { sfx('click'); startQuiz(levelId(a.id, i)); } },
        el('span', { class: 'lvl-n' }, un ? i + 1 : '🔒'),
        el('span', { class: 'lvl-txt' }, el('b', {}, lv.title), el('span', { class: 'small muted' }, `${lv.questions.length} întrebări${st.best ? ` · record ${st.best} XP` : ''}`)),
        stars(st.stars));
    })),
  );
}

/* ================= LESSON ================= */
function screenLesson(idx, step) {
  const a = AREAS[idx];
  const L = a.lessons[step];
  setRoute(`lesson/${a.id}/${step}`);
  const last = step === a.lessons.length - 1;
  const finish = () => {
    const p = S.current();
    const first = S.markLesson(p, a.id);
    if (AREAS.every((x) => p.lessons.includes(x.id))) S.awardBadge(p, 'reader') && toast(`${BADGES.reader.icon} Insignă nouă: ${BADGES.reader.name}`);
    if (first) { sfx('level'); toast('📖 Lecție terminată: +20 XP'); }
    screenArea(idx);
  };
  render(
    topBar(() => screenArea(idx)),
    el('div', { class: 'lesson-progress' }, a.lessons.map((_, i) => el('i', { class: i <= step ? 'on' : '' }))),
    el('article', { class: 'card lesson' },
      el('h2', { tabindex: '-1' }, `${a.emoji} ${L.title}`),
      el('p', { class: 'lesson-text', html: L.text }),
      L.vis ? visual(L.vis) : null,
      L.img ? figure(L.img) : null),
    el('div', { class: 'row between' },
      el('button', { class: 'btn', disabled: step === 0, onclick: () => screenLesson(idx, step - 1) }, '← Înapoi'),
      el('span', { class: 'muted' }, `${step + 1} / ${a.lessons.length}`),
      last ? el('button', { class: 'btn primary', onclick: finish }, 'Gata! ✓') : el('button', { class: 'btn primary', onclick: () => { sfx('click'); screenLesson(idx, step + 1); } }, 'Înainte →')),
  );
}

/* ================= QUIZ ================= */
function questionsFor(id) {
  if (id === 'final') {
    const all = AREAS.flatMap((a) => a.levels.flatMap((l) => l.questions));
    return shuffle(all).slice(0, FINAL.count);
  }
  const [areaId, i] = id.split('-');
  const a = AREAS.find((x) => x.id === areaId);
  return shuffle(a.levels[Number(i)].questions);
}

function startQuiz(id, restart = false) {
  const saved = readPage(pageKey(`quiz/${id}`));
  if (!restart && saved && !saved.result && saved.i < saved.qs.length) return renderQuestion(saved);
  const qs = questionsFor(id);
  const st = { id, qs, i: 0, score: 0, correct: 0, streak: 0, bestStreak: 0, hints: 1 };
  renderQuestion(st);
}

function quizBack(st) {
  if (st.id === 'final') return screenHome;
  const idx = AREAS.findIndex((a) => a.id === st.id.split('-')[0]);
  return () => screenArea(idx);
}


function saveQuiz(st) { savePage(pageKey(`quiz/${st.id}`), st); }
function renderQuestion(st) {
  setRoute(`quiz/${st.id}`);
  st.response ||= {};
  const q = st.qs[st.i];
  const body = el('div', { class: 'q-body' });
  const feedback = el('div', { class: 'feedback', 'aria-live': 'assertive' });
  const showFeedback = () => {
    const { ok, gain, message } = st.answer;
    feedback.closest('.question')?.classList.add('answered');
    feedback.append(ok
      ? el('div', { class: 'fb ok' }, el('b', {}, message), el('span', { class: 'gain' }, `+${gain} XP${gain === 15 ? ` 🔥 serie de ${st.streak}` : ''}`))
      : el('div', { class: 'fb bad' }, el('b', {}, 'Nu chiar… 🤔'), correctAnswerText(q)));
    if (q.ex) feedback.append(el('p', { class: 'ex' }, '💡 ', q.ex));
    const last = st.i === st.qs.length - 1;
    const next = el('button', { class: 'btn primary', onclick: () => {
      st.i++; st.response = {}; st.answer = null;
      last ? renderResults(st) : renderQuestion(st);
    } }, last ? 'Vezi rezultatul 🏁' : 'Următoarea →');
    feedback.append(next);
    hintBtn.disabled = true;
    return next;
  };
  const finish = (ok, usedHint = false) => {
    if (st.answer) return;
    let gain = 0;
    if (ok) {
      st.correct++; st.streak++; st.bestStreak = Math.max(st.bestStreak, st.streak);
      gain = usedHint ? 5 : st.streak >= 3 ? 15 : 10;
      st.score += gain;
    } else st.streak = 0;
    st.answer = { ok, gain, message: ['Corect! 🎉', 'Bravo! ⭐', 'Super! 🚀', 'Excelent! 🌟'][Math.floor(Math.random() * 4)] };
    saveQuiz(st);
    app.querySelector('.quiz-head > span:last-child').replaceChildren(`⭐ ${st.score} XP`, ...(st.streak >= 2 ? [el('span', { class: 'streak' }, ` 🔥${st.streak}`)] : []));
    sfx(ok ? 'ok' : 'bad');
    showFeedback().focus({ preventScroll: false });
    feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const hintBtn = el('button', { class: 'btn small hint', disabled: st.hints < 1 || q.t !== 'mc', title: 'Elimină două variante greșite (o dată pe nivel)' }, `🪄 50/50 (${st.hints})`);

  const builders = { mc: buildMC, tf: buildTF, order: buildOrder, match: buildMatch, point: buildPoint };
  builders[q.t](q, body, finish, hintBtn, st);
  if (st.answer) showFeedback();
  saveQuiz(st);

  const title = st.id === 'final' ? FINAL.title : (() => { const [aid, i] = st.id.split('-'); const a = AREAS.find((x) => x.id === aid); return `${a.emoji} ${a.levels[i].title}`; })();
  render(
    topBar(() => confirmBox('Ieși din nivel? Progresul se păstrează în această filă.', quizBack(st))),
    el('div', { class: 'quiz-head' },
      el('span', { class: 'muted' }, title),
      el('span', {}, `⭐ ${st.score} XP`, st.streak >= 2 ? el('span', { class: 'streak' }, ` 🔥${st.streak}`) : null)),
    el('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': st.qs.length, 'aria-valuenow': st.i },
      el('i', { style: `width:${(st.i / st.qs.length) * 100}%` })),
    el('article', { class: 'card question' },
      el('div', { class: 'q-meta' }, el('span', { class: 'chip' }, `Întrebarea ${st.i + 1} din ${st.qs.length}`), q.t === 'mc' ? hintBtn : null),
      el('h2', { class: 'q-text', tabindex: '-1' }, q.q),
      q.img ? figure(q.img, { small: true, quiz: true }) : null,
      q.vis && q.vis !== 'coordExplorer' ? visual(q.vis) : null,
      body,
      feedback),
  );
  if (st.answer) feedback.closest('.question').classList.add('answered');
}

function correctAnswerText(q) {
  if (q.t === 'mc') return el('span', {}, 'Răspunsul corect: ', el('b', {}, q.o[q.a]));
  if (q.t === 'tf') return el('span', {}, 'Afirmația este ', el('b', {}, q.a ? 'ADEVĂRATĂ' : 'FALSĂ'));
  if (q.t === 'order') return el('span', {}, 'Ordinea corectă: ', el('b', {}, q.items.join(' → ')));
  if (q.t === 'match') return el('span', {}, 'Perechile corecte sunt marcate cu verde mai sus.');
  if (q.t === 'point') return el('span', {}, 'Punctul corect este marcat pe hartă: ', el('b', {}, fmtCoord(q.lat, q.lon)));
  return '';
}

function buildMC(q, body, finish, hintBtn, st) {
  const r = st.response;
  r.options ||= shuffle(q.o.map((_, i) => i));
  r.hidden ||= [];
  const buttons = r.options.map((index, k) => el('button', { class: 'opt', onclick: () => {
    if (st.answer) return;
    r.selected = index;
    finish(index === q.a, r.usedHint);
    draw();
  } }, el('span', { class: 'opt-k' }, 'ABCD'[k]), q.o[index]));
  const draw = () => {
    buttons.forEach((button, k) => {
      const index = r.options[k];
      button.disabled = !!st.answer || r.hidden.includes(index);
      button.classList.toggle('gone', r.hidden.includes(index));
      button.classList.toggle('right', !!st.answer && index === q.a);
      button.classList.toggle('wrong', !!st.answer && index === r.selected && index !== q.a);
    });
    hintBtn.disabled = !!st.answer || st.hints < 1;
  };
  hintBtn.addEventListener('click', () => {
    if (st.answer || st.hints < 1) return;
    st.hints--; r.usedHint = true;
    r.hidden = shuffle(r.options.filter((index) => index !== q.a)).slice(0, 2);
    hintBtn.textContent = `🪄 50/50 (${st.hints})`;
    saveQuiz(st); draw(); sfx('click');
  });
  draw();
  body.append(el('div', { class: 'options' }, ...buttons));
}

function buildTF(q, body, finish, hintBtn, st) {
  const r = st.response;
  const draw = () => body.querySelectorAll('button').forEach((button) => {
    const value = button.dataset.v === 'true';
    button.disabled = !!st.answer;
    button.classList.toggle('right', !!st.answer && value === q.a);
    button.classList.toggle('wrong', !!st.answer && value === r.selected && value !== q.a);
  });
  const mk = (val, label) => el('button', { class: 'opt tf', 'data-v': String(val), onclick: () => {
    if (st.answer) return;
    r.selected = val; finish(val === q.a); draw();
  } }, label);
  body.append(el('div', { class: 'options two' }, mk(true, '✅ Adevărat'), mk(false, '❌ Fals')));
  draw();
}

function buildOrder(q, body, finish, hintBtn, st) {
  const r = st.response;
  if (!r.pool) {
    r.pool = shuffle(q.items);
    if (r.pool.every((x, i) => x === q.items[i])) r.pool = [...r.pool.slice(1), r.pool[0]];
  }
  r.chosen ||= [];
  const slots = el('ol', { class: 'order-slots' });
  const chips = el('div', { class: 'chips' });
  const check = el('button', { class: 'btn primary', onclick: () => {
    finish(r.chosen.every((x, i) => x === q.items[i])); draw();
  } }, 'Verifică ✓');
  const undo = el('button', { class: 'btn', onclick: () => { r.chosen.pop(); saveQuiz(st); draw(); } }, '↩ Anulează');
  const draw = () => {
    slots.textContent = '';
    q.items.forEach((_, i) => slots.append(el('li', { class: (r.chosen[i] ? 'filled' : '') + (st.answer ? r.chosen[i] === q.items[i] ? ' right' : ' wrong' : '') }, r.chosen[i] || '…')));
    chips.textContent = '';
    r.pool.filter((x) => !r.chosen.includes(x)).forEach((x) => chips.append(el('button', { class: 'chip-btn', onclick: () => { r.chosen.push(x); saveQuiz(st); sfx('click'); draw(); } }, x)));
    check.disabled = r.chosen.length !== q.items.length;
    undo.disabled = r.chosen.length === 0;
    if (st.answer) { chips.remove(); check.remove(); undo.remove(); }
  };
  body.append(el('p', { class: 'small muted' }, 'Apasă pe rând elementele, în ordinea corectă:'), slots, chips, el('div', { class: 'row' }, undo, check));
  draw();
}

function buildMatch(q, body, finish, hintBtn, st) {
  const r = st.response;
  r.lefts ||= shuffle(q.pairs.map((p) => p[0]));
  r.rights ||= shuffle(q.pairs.map((p) => p[1]));
  r.pairs ||= {};
  const answer = Object.fromEntries(q.pairs);
  const colors = ['#f472b6', '#60a5fa', '#fbbf24', '#34d399', '#a78bfa', '#fb923c'];
  const L = el('div', { class: 'match-col' });
  const R = el('div', { class: 'match-col' });
  const check = el('button', { class: 'btn primary', onclick: () => {
    finish(q.pairs.every(([left, right]) => r.pairs[left] === right)); draw();
  } }, 'Verifică ✓');
  const draw = () => {
    const leftOf = Object.fromEntries(Object.entries(r.pairs).map(([left, right]) => [right, left]));
    L.querySelectorAll('button').forEach((button) => {
      const key = button.dataset.k;
      button.classList.toggle('sel', r.sel === key);
      button.style.setProperty('--pc', r.pairs[key] ? colors[r.lefts.indexOf(key) % colors.length] : 'transparent');
      button.classList.toggle('paired', !!r.pairs[key]);
      button.disabled = !!st.answer;
      if (st.answer) button.classList.add(r.pairs[key] === answer[key] ? 'right' : 'wrong');
    });
    R.querySelectorAll('button').forEach((button) => {
      const left = leftOf[button.dataset.k];
      button.style.setProperty('--pc', left ? colors[r.lefts.indexOf(left) % colors.length] : 'transparent');
      button.classList.toggle('paired', !!left);
      button.disabled = !!st.answer;
    });
    check.disabled = Object.keys(r.pairs).length !== q.pairs.length;
    if (st.answer && check.parentNode) check.replaceWith(el('ul', { class: 'solution' }, q.pairs.map(([a, b]) => el('li', {}, el('b', {}, a), ' → ', b))));
  };
  r.lefts.forEach((key) => L.append(el('button', { class: 'match-btn', 'data-k': key, onclick: () => {
    r.sel = r.sel === key ? null : key;
    delete r.pairs[key]; saveQuiz(st); sfx('click'); draw();
  } }, key)));
  r.rights.forEach((key) => R.append(el('button', { class: 'match-btn', 'data-k': key, onclick: () => {
    if (!r.sel) return;
    for (const [left, right] of Object.entries(r.pairs)) if (right === key) delete r.pairs[left];
    r.pairs[r.sel] = key; r.sel = null; saveQuiz(st); sfx('click'); draw();
  } }, key)));
  body.append(el('p', { class: 'small muted' }, 'Apasă un termen din stânga, apoi explicația potrivită din dreapta.'), el('div', { class: 'match' }, L, R), check);
  draw();
}

function buildPoint(q, body, finish, hintBtn, st) {
  const r = st.response;
  const tol = q.tol ?? 10;
  const wrap = el('div', { class: 'visual', html: worldGridSvg() });
  const info = el('p', { class: 'small muted' });
  const check = el('button', { class: 'btn primary', onclick: () => {
    finish(Math.abs(r.picked.lat - q.lat) <= tol && Math.abs(r.picked.lon - q.lon) <= tol); draw();
  } }, 'Verifică ✓');
  const grid = mountWorldGrid(wrap.querySelector('svg'), {
    showHover: false,
    onPick(lat, lon) {
      if (st.answer) return;
      r.picked = { lat, lon }; saveQuiz(st); draw(); sfx('click');
    },
  });
  const draw = () => {
    info.textContent = r.picked ? `Ai ales: ${fmtCoord(r.picked.lat, r.picked.lon)}` : 'Apasă pe hartă ca să pui steagul 🚩, apoi verifică.';
    check.disabled = !r.picked;
    if (r.picked) {
      const pick = wrap.querySelector('.wg-pick');
      pick.style.display = '';
      pick.setAttribute('transform', `translate(${(r.picked.lon + 180) * 2} ${(90 - r.picked.lat) * 2})`);
    }
    if (st.answer) { grid.showGoal(q.lat, q.lon); wrap.classList.add('locked'); check.remove(); }
  };
  body.append(wrap, info, check);
  draw();
}

/* ================= RESULTS ================= */
function renderResults(st) {
  const p = S.current();
  const ratio = st.correct / st.qs.length;
  const fresh = !st.result;
  const res = st.result?.res || S.recordLevel(p, st.id, st.score, ratio);
  const newBadges = st.result?.newBadges || [];
  const give = (b) => { if (fresh && S.awardBadge(p, b)) newBadges.push(b); };
  if (ratio >= PASS) give('first');
  if (ratio === 1) give('perfect');
  if (st.bestStreak >= 5) give('streak5');
  if (st.id === 'final' && ratio >= PASS) give('final');
  let nextAction = null;
  if (st.id !== 'final') {
    const [aid, iStr] = st.id.split('-'); const i = Number(iStr);
    const idx = AREAS.findIndex((a) => a.id === aid);
    const a = AREAS[idx];
    if (S.areaComplete(p, a)) give(a.id);
    if (ratio >= PASS) {
      if (i < a.levels.length - 1) nextAction = el('button', { class: 'btn primary', onclick: () => startQuiz(levelId(aid, i + 1)) }, `Nivelul următor: ${a.levels[i + 1].title} →`);
      else if (idx < AREAS.length - 1) nextAction = el('button', { class: 'btn primary', onclick: () => screenArea(idx + 1) }, `🔓 Zonă nouă: ${AREAS[idx + 1].emoji} ${AREAS[idx + 1].title} →`);
      else nextAction = el('button', { class: 'btn primary', onclick: screenHome }, '🏆 Marele Test e deblocat!');
    }
  }
  const passed = ratio >= PASS;
  st.result = { res, newBadges };
  saveQuiz(st);
  setRoute(`results/${st.id}`, !fresh);
  if (fresh) { if (passed) { sfx('level'); confetti(ratio === 1 ? 260 : 140); } else sfx('bad'); }

  render(
    topBar(),
    el('section', { class: 'card results' + (passed ? ' win' : '') },
      el('div', { class: 'res-emoji' }, passed ? (ratio === 1 ? '🏆' : '🎉') : '💪'),
      el('h1', { tabindex: '-1' }, passed ? (ratio === 1 ? 'Perfect!' : 'Nivel trecut!') : 'Mai încearcă!'),
      stars(res.stars),
      el('p', { class: 'big' }, `${st.correct} din ${st.qs.length} corecte · ${st.score} XP`),
      res.gained > 0 ? el('p', { class: 'gain' }, `+${res.gained} XP adăugați la total (record nou!)`) : el('p', { class: 'muted small' }, 'XP-ul se adaugă doar când îți bați recordul la nivel.'),
      passed ? null : el('p', {}, `Ai nevoie de cel puțin ${Math.ceil(PASS * st.qs.length)} răspunsuri corecte. Recitește lecția și încearcă din nou – poți!`),
      newBadges.length ? el('div', { class: 'new-badges' }, el('h3', {}, 'Insigne noi!'), newBadges.map((b) => el('div', { class: 'badge has pop' }, el('span', { class: 'b-icon' }, BADGES[b].icon), el('span', { class: 'b-name' }, BADGES[b].name)))) : null,
      el('div', { class: 'row wrap center' },
        nextAction,
        el('button', { class: 'btn', onclick: () => startQuiz(st.id, true) }, '🔁 Joacă din nou'),
        el('button', { class: 'btn', onclick: quizBack(st) }, st.id === 'final' ? '🗺️ Harta' : '← Înapoi la zonă'))),
  );
}

/* ================= misc ================= */
function toast(text) {
  const t = el('div', { class: 'toast', role: 'status' }, text);
  document.body.append(t);
  setTimeout(() => t.classList.add('out'), 2200);
  setTimeout(() => t.remove(), 2800);
}

// Shared SVG defs (arrow marker) for visuals.
document.body.prepend(el('div', { class: 'sr-only', 'aria-hidden': 'true', html: '<svg width="0" height="0"><defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="#fff"/></marker></defs></svg>' }));

startStars(document.getElementById('stars'));
window.addEventListener('hashchange', showRoute);
showRoute();
