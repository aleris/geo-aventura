import { COMMON_BADGES, BADGES, RANKS, PASS, levelId, courseFor, findArea, findLevel } from './courses.js';
import { IMAGES, imageUrl, commonsPage } from './images.js';
import { VISUALS, worldGridSvg, mountWorldGrid, fmtCoord } from './visuals.js';
import * as S from './store.js';
import { startStars, confetti, sfx } from './fx.js';
import { readPage, savePage, clearProfile } from './session.js';
import { DOMAINS, milestoneLabel } from './domains.js';

const app = document.getElementById('app');

/* ---------- tiny DOM helpers (user text always via textContent) ---------- */
function el(tag, attrs = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (k === 'class') n.className = v;
    else if (k === 'html') n.innerHTML = v; // only for static, trusted content from the course modules / visuals.js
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
  if (page === 'domain') {
    const d = DOMAINS.find((x) => x.id === id);
    if (d && parts.length === 4) return screenDomain(d);
    const m = d?.milestones.find((x) => x.id === step);
    if (m && parts.length === 5) return openMilestone(d, m);
  }
  const area = findArea(id);
  if (area && S.areaUnlocked(S.current(), area.course, area.idx)) {
    const { course, idx } = area;
    if (parts.length === 4 && page === 'area') return screenArea(course, idx);
    if (parts.length === 5 && page === 'lesson' && /^\d+$/.test(step) && lessonStepOpen(course.areas[idx], Number(step))) return screenLesson(course, idx, Number(step));
  }
  if (parts.length === 4 && (page === 'quiz' || page === 'results')) {
    const lv = findLevel(id);
    const allowed = lv && (lv.final ? S.finalUnlocked(S.current(), lv.course) : S.levelUnlocked(S.current(), lv.course, lv.idx, lv.level));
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

// `n` comes in half steps; a half star shows its left half lit.
function stars(n, total = 3) {
  const fill = (i) => (n >= i + 1 ? 'on' : n >= i + 0.5 ? 'half' : 'off');
  return el('span', { class: 'stars', 'aria-label': `${String(n).replace('.', ',')} din ${total} stele` }, ...Array.from({ length: total }, (_, i) => el('span', { class: fill(i) }, '★')));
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

/* ================= HOME / SUBJECTS ================= */
function screenHome() {
  const p = S.current();
  if (!p) return screenProfiles();
  setRoute('home');
  render(
    topBar(),
    el('h1', { class: 'page-t', tabindex: '-1' }, `Salut, ${p.name}! 👋`),
    el('p', { class: 'muted center' }, 'Alege materia pe care vrei s-o explorezi.'),
    el('div', { class: 'domain-grid' }, DOMAINS.map((d) => el('button', {
      class: 'area-node', style: `--c:${d.color}`, onclick: () => { sfx('click'); screenDomain(d); },
    },
    el('span', { class: 'area-img domain' }, el('span', { class: 'area-emoji' }, d.emoji)),
    el('span', { class: 'area-txt' },
      el('span', { class: 'area-n' }, 'Materie'),
      el('b', {}, d.title),
      el('span', { class: 'small muted' }, d.tagline),
      el('span', { class: 'small muted' }, `📅 Actualizat: ${milestoneLabel(d.milestones.at(-1).id)}`))))),
    el('section', { class: 'card settings' },
      el('h3', {}, '⚙️ Setări'),
      el('div', { class: 'row wrap' },
        el('button', { class: 'btn', onclick: () => { sfx('click'); screenProfiles(); } }, '👥 Schimbă jucătorul'),
        el('button', { class: 'btn danger', onclick: () => confirmBox(`Resetezi tot progresul lui ${p.name}? Vei putea juca totul din nou de la început.`, () => { clearProfile(p.id); S.resetProfile(p.id); screenHome(); }) }, '🔄 Resetează progresul'))),
  );
}

function screenDomain(d) {
  setRoute(`domain/${d.id}`);
  render(
    topBar(screenHome),
    el('h1', { class: 'page-t', tabindex: '-1' }, `${d.emoji} ${d.title}`),
    el('p', { class: 'muted center' }, 'Alege etapa. Fiecare etapă conține materialele adăugate în luna respectivă.'),
    el('div', { class: 'levels' }, d.milestones.map((m, i) => el('button', { class: 'card level', onclick: () => { sfx('click'); openMilestone(d, m); } },
      el('span', { class: 'lvl-n' }, i + 1),
      el('span', { class: 'lvl-txt' }, el('b', {}, milestoneLabel(m.id)), el('span', { class: 'small muted' }, m.summary ?? 'Materialele vor fi adăugate în curând.'))))),
  );
}

// Milestones with a course open its map; any other milestone shows an empty page until its content is added.
function openMilestone(d, m) {
  const course = courseFor(d.id, m.id);
  return course ? screenCourse(course) : screenMilestone(d, m);
}

function screenMilestone(d, m) {
  setRoute(`domain/${d.id}/${m.id}`);
  render(
    topBar(() => screenDomain(d)),
    el('h1', { class: 'page-t', tabindex: '-1' }, `${d.emoji} ${d.title}`),
    el('p', { class: 'muted center' }, milestoneLabel(m.id)),
  );
}

/* ================= COURSE MAP ================= */
function screenCourse(course) {
  const p = S.current();
  const d = DOMAINS.find((x) => x.id === course.domain);
  const { areas, final } = course;
  setRoute(`domain/${course.domain}/${course.milestone}`);
  const nodes = areas.map((a, idx) => {
    const unlocked = S.areaUnlocked(p, course, idx);
    const done = S.areaComplete(p, a);
    const st = a.levels.reduce((s, _, i) => s + S.levelState(p, a.id, i).stars, 0);
    return el('button', {
      class: `area-node ${unlocked ? '' : 'locked'} ${done ? 'done' : ''}`,
      style: `--c:${a.color}`,
      disabled: !unlocked,
      onclick: () => { sfx('click'); screenArea(course, idx); },
      'aria-label': `${a.title}${unlocked ? '' : ' (blocat)'}`,
    },
    el('span', { class: 'area-img', style: `background-image:url("${imageUrl(a.cover, 500)}")` }, el('span', { class: 'area-emoji' }, unlocked ? a.emoji : '🔒')),
    el('span', { class: 'area-txt' },
      el('span', { class: 'area-n' }, `Zona ${idx + 1}`),
      el('b', {}, a.title),
      el('span', { class: 'small muted' }, unlocked ? a.tagline : `Termină „${areas[idx - 1].title}” ca să deblochezi`),
      stars(st, a.levels.length * 3)));
  });
  const fu = S.finalUnlocked(p, course);
  const fin = p.levels[final.id];
  nodes.push(el('button', {
    class: `area-node final ${fu ? '' : 'locked'} ${fin?.passed ? 'done' : ''}`, style: `--c:${final.color}`, disabled: !fu,
    onclick: () => { sfx('click'); startQuiz(final.id); },
  },
  el('span', { class: 'area-img trophy' }, el('span', { class: 'area-emoji' }, fu ? final.emoji : '🔒')),
  el('span', { class: 'area-txt' }, el('span', { class: 'area-n' }, 'Boss final'), el('b', {}, final.title),
    el('span', { class: 'small muted' }, fu ? `${final.count} întrebări amestecate din toate zonele` : `Se deblochează după toate cele ${areas.length} zone`),
    stars(fin?.stars || 0))));

  render(
    topBar(() => screenDomain(d)),
    el('h1', { class: 'page-t', tabindex: '-1' }, `${d.emoji} ${d.title} · ${milestoneLabel(course.milestone)}`),
    el('p', { class: 'muted center' }, 'Alege o zonă. Treci un nivel cu cel puțin 60% răspunsuri corecte ca să-l deblochezi pe următorul.'),
    el('div', { class: 'space-path' }, nodes),
    badgesSection(p, course),
    el('footer', { class: 'foot tiny muted' }, course.credits),
  );
}

function badgesSection(p, course) {
  const badges = Object.entries({ ...COMMON_BADGES, ...course.badges });
  return el('section', { class: 'card' },
    el('h3', {}, `🏅 Insigne (${badges.filter(([id]) => p.badges.includes(id)).length}/${badges.length})`),
    el('div', { class: 'badges' }, badges.map(([id, b]) => {
      const has = p.badges.includes(id);
      return el('div', { class: 'badge' + (has ? ' has' : ''), title: b.desc }, el('span', { class: 'b-icon' }, has ? b.icon : '❔'), el('span', { class: 'b-name' }, b.name), el('span', { class: 'tiny muted' }, b.desc));
    })),
    el('details', { class: 'ranks' }, el('summary', {}, 'Ranguri'),
      el('ul', {}, RANKS.map((r) => el('li', {}, `${r.icon} ${r.name} – de la ${r.min} XP`)))));
}

/* ================= AREA ================= */
function screenArea(course, idx) {
  const p = S.current();
  const a = course.areas[idx];
  setRoute(`area/${a.id}`);
  const read = p.lessons.includes(a.id);
  const checked = a.lessons.some((L) => L.check);
  render(
    topBar(() => screenCourse(course)),
    el('section', { class: 'area-hero', style: `--c:${a.color}` },
      figure(a.cover),
      el('div', { class: 'area-hero-txt' }, el('h1', { tabindex: '-1' }, `${a.emoji} ${a.title}`), el('p', {}, a.tagline))),
    el('button', { class: 'card lesson-btn' + (read ? ' read' : ''), onclick: () => { sfx('click'); screenLesson(course, idx, 0); } },
      el('span', { class: 'big-emoji' }, '📖'),
      el('span', {}, el('b', {}, 'Lecția'), el('br'), el('span', { class: 'small muted' }, read ? 'Citită ✓ – o poți reciti oricând' : `${a.lessons.length} pagini cu imagini${checked ? ' și întrebări de verificare' : ''} · +20 XP`))),
    el('div', { class: 'levels' }, a.levels.map((lv, i) => {
      const st = S.levelState(p, a.id, i);
      const un = S.levelUnlocked(p, course, idx, i);
      return el('button', { class: `card level ${un ? '' : 'locked'} ${st.passed ? 'done' : ''}`, disabled: !un, onclick: () => { sfx('click'); startQuiz(levelId(a.id, i)); } },
        el('span', { class: 'lvl-n' }, un ? i + 1 : '🔒'),
        el('span', { class: 'lvl-txt' }, el('b', {}, lv.title), el('span', { class: 'small muted' }, `${lv.questions.length} întrebări${st.best ? ` · record ${st.best} XP` : ''}`)),
        stars(st.stars));
    })),
  );
}

/* ================= LESSON ================= */
// Pages with `check` questions open the next page only after every one is answered correctly.
// A wrong answer hides the question behind a hint and a short pause, then it comes back reshuffled.
// Finished lessons can be reread freely. Answers live in the tab session, like quiz attempts.
const RETRY_SECONDS = 5;
const checkKey = (a, step) => pageKey(`lesson/${a.id}/${step}/check`);

function pageSolved(a, step) {
  const solved = readPage(checkKey(a, step))?.solved || [];
  return (a.lessons[step].check || []).every((_, k) => solved[k] === true);
}

function lessonStepOpen(a, step) {
  if (step >= a.lessons.length) return false;
  if (S.current().lessons.includes(a.id)) return true;
  for (let i = 0; i < step; i++) if (!pageSolved(a, i)) return false;
  return true;
}

function screenLesson(course, idx, step) {
  const a = course.areas[idx];
  const L = a.lessons[step];
  setRoute(`lesson/${a.id}/${step}`);
  const last = step === a.lessons.length - 1;
  const reviewing = S.current().lessons.includes(a.id);
  const finish = () => {
    const p = S.current();
    const first = S.markLesson(p, a.id);
    const reader = course.badges[course.reader];
    if (course.areas.every((x) => p.lessons.includes(x.id)) && S.awardBadge(p, course.reader)) toast(`${reader.icon} Insignă nouă: ${reader.name}`);
    if (first) { sfx('level'); toast('📖 Lecție terminată: +20 XP'); }
    screenArea(course, idx);
  };
  const next = last
    ? el('button', { class: 'btn primary', onclick: finish }, 'Gata! ✓')
    : el('button', { class: 'btn primary', onclick: () => { sfx('click'); screenLesson(course, idx, step + 1); } }, 'Înainte →');
  const updateNext = () => {
    const open = reviewing || pageSolved(a, step);
    next.disabled = !open;
    next.title = open ? '' : 'Răspunde corect la întrebările de verificare';
  };
  updateNext();
  render(
    topBar(() => screenArea(course, idx)),
    el('div', { class: 'lesson-progress' }, a.lessons.map((_, i) => el('i', { class: i <= step ? 'on' : '' }))),
    el('article', { class: 'card lesson' },
      el('h2', { tabindex: '-1' }, `${a.emoji} ${L.title}`),
      el('div', { class: 'lesson-text', html: L.text }),
      L.vis ? visual(L.vis) : null,
      L.img ? figure(L.img) : null),
    L.check ? lessonChecks(a, step, reviewing, updateNext) : null,
    el('div', { class: 'row between' },
      el('button', { class: 'btn', disabled: step === 0, onclick: () => screenLesson(course, idx, step - 1) }, '← Înapoi'),
      el('span', { class: 'muted' }, `${step + 1} / ${a.lessons.length}`),
      next),
  );
}

function lessonChecks(a, step, reviewing, onSolved) {
  const key = checkKey(a, step);
  const gate = readPage(key) || {};
  gate.solved ||= []; gate.tries ||= []; gate.wait ||= [];
  const save = () => savePage(key, gate);
  const checks = a.lessons[step].check;
  return el('section', { class: 'card checks' },
    el('h3', {}, '🧠 Verifică-ți atenția'),
    el('p', { class: 'small muted' }, reviewing
      ? 'Ai terminat lecția – întrebările te ajută să recapitulezi.'
      : `Răspunde corect ${checks.length > 1 ? `la toate cele ${checks.length} întrebări` : 'la întrebare'} ca să mergi mai departe.`),
    checks.map((q, k) => checkQuestion(q, k, gate, save, onSolved)));
}

function checkQuestion(q, k, gate, save, onSolved) {
  const wrap = el('div', { class: 'check' });
  const head = () => [el('p', { class: 'check-q' }, q.q), q.img ? figure(q.img, { small: true, quiz: true }) : null, q.vis ? visual(q.vis) : null];

  const showLocked = () => {
    const retry = el('button', { class: 'btn', disabled: true, onclick: () => { gate.wait[k] = 0; gate.tries[k] = null; save(); sfx('click'); show(); } });
    wrap.replaceChildren(el('p', { class: 'check-q' }, q.q),
      el('div', { class: 'fb bad' }, el('b', {}, 'Nu chiar… 🤔'), el('span', {}, 'Recitește lecția de mai sus și încearcă din nou.')),
      el('p', { class: 'ex' }, '💡 Indiciu: ', q.hint),
      retry);
    const tick = () => {
      const left = Math.ceil((gate.wait[k] - Date.now()) / 1000);
      retry.disabled = left > 0;
      retry.textContent = left > 0 ? `🔁 Încearcă din nou (${left})` : '🔁 Încearcă din nou';
      if (left > 0) setTimeout(tick, 250);
    };
    tick();
  };

  const show = () => {
    if (gate.wait[k]) return showLocked();
    const st = gate.tries[k] ||= { response: {}, answer: null, hints: 0 };
    const body = el('div', { class: 'q-body' });
    const feedback = el('div', { class: 'feedback', 'aria-live': 'polite' });
    const solved = () => feedback.replaceChildren(el('div', { class: 'fb ok' }, el('b', {}, 'Corect! ✅')), q.ex ? el('p', { class: 'ex' }, '💡 ', q.ex) : '');
    const finish = (ok) => {
      if (st.answer || gate.wait[k]) return;
      if (ok) {
        st.answer = { ok: true };
        gate.solved[k] = true;
        save(); sfx('ok'); solved(); onSolved();
      } else {
        gate.wait[k] = Date.now() + RETRY_SECONDS * 1000;
        gate.tries[k] = null;
        save(); sfx('bad'); showLocked();
      }
    };
    if (gate.solved[k]) st.answer ||= { ok: true };
    BUILDERS[q.t](q, body, finish, el('button'), st, save);
    wrap.replaceChildren(...head().filter(Boolean), body, feedback);
    if (st.answer) solved();
  };
  show();
  return wrap;
}

/* ================= QUIZ ================= */
function questionsFor(id) {
  const lv = findLevel(id);
  if (lv.final) {
    const all = lv.course.areas.flatMap((a) => a.levels.flatMap((l) => l.questions));
    return shuffle(all).slice(0, lv.course.final.count);
  }
  return shuffle(lv.course.areas[lv.idx].levels[lv.level].questions);
}

function startQuiz(id, restart = false) {
  const saved = readPage(pageKey(`quiz/${id}`));
  if (!restart && saved && !saved.result && saved.i < saved.qs.length) return renderQuestion(saved);
  const qs = questionsFor(id);
  const st = { id, qs, i: 0, score: 0, correct: 0, streak: 0, bestStreak: 0, hints: 1 };
  renderQuestion(st);
}

function quizBack(st) {
  const lv = findLevel(st.id);
  return lv.final ? () => screenCourse(lv.course) : () => screenArea(lv.course, lv.idx);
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

  BUILDERS[q.t](q, body, finish, hintBtn, st, () => saveQuiz(st));
  if (st.answer) showFeedback();
  saveQuiz(st);

  const lv = findLevel(st.id);
  const title = lv.final ? lv.course.final.title : `${lv.course.areas[lv.idx].emoji} ${lv.course.areas[lv.idx].levels[lv.level].title}`;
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

function buildMC(q, body, finish, hintBtn, st, save) {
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
    save(); draw(); sfx('click');
  });
  draw();
  body.append(el('div', { class: 'options' }, ...buttons));
}

function buildTF(q, body, finish, hintBtn, st, save) {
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

function buildOrder(q, body, finish, hintBtn, st, save) {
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
  const undo = el('button', { class: 'btn', onclick: () => { r.chosen.pop(); save(); draw(); } }, '↩ Anulează');
  const draw = () => {
    slots.textContent = '';
    q.items.forEach((_, i) => slots.append(el('li', { class: (r.chosen[i] ? 'filled' : '') + (st.answer ? r.chosen[i] === q.items[i] ? ' right' : ' wrong' : '') }, r.chosen[i] || '…')));
    chips.textContent = '';
    r.pool.filter((x) => !r.chosen.includes(x)).forEach((x) => chips.append(el('button', { class: 'chip-btn', onclick: () => { r.chosen.push(x); save(); sfx('click'); draw(); } }, x)));
    check.disabled = r.chosen.length !== q.items.length;
    undo.disabled = r.chosen.length === 0;
    if (st.answer) { chips.remove(); check.remove(); undo.remove(); }
  };
  body.append(el('p', { class: 'small muted' }, 'Apasă pe rând elementele, în ordinea corectă:'), slots, chips, el('div', { class: 'row' }, undo, check));
  draw();
}

function buildMatch(q, body, finish, hintBtn, st, save) {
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
    delete r.pairs[key]; save(); sfx('click'); draw();
  } }, key)));
  r.rights.forEach((key) => R.append(el('button', { class: 'match-btn', 'data-k': key, onclick: () => {
    if (!r.sel) return;
    for (const [left, right] of Object.entries(r.pairs)) if (right === key) delete r.pairs[left];
    r.pairs[r.sel] = key; r.sel = null; save(); sfx('click'); draw();
  } }, key)));
  body.append(el('p', { class: 'small muted' }, q.vis ? 'Apasă un număr din stânga, apoi denumirea potrivită din dreapta.' : 'Apasă un termen din stânga, apoi explicația potrivită din dreapta.'), el('div', { class: 'match' }, L, R), check);
  draw();
}

function buildPoint(q, body, finish, hintBtn, st, save) {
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
      r.picked = { lat, lon }; save(); draw(); sfx('click');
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

// Each builder renders one question type into `body`, calls finish(ok, usedHint?) once answered and save() after partial input.
const BUILDERS = { mc: buildMC, tf: buildTF, order: buildOrder, match: buildMatch, point: buildPoint };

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
  const lv = findLevel(st.id);
  const { course } = lv;
  if (lv.final && ratio >= PASS) give(course.final.id);
  let nextAction = null;
  if (!lv.final) {
    const { idx, level: i } = lv;
    const a = course.areas[idx];
    if (S.areaComplete(p, a)) give(a.id);
    if (ratio >= PASS) {
      const nextArea = course.areas[idx + 1];
      if (i < a.levels.length - 1) nextAction = el('button', { class: 'btn primary', onclick: () => startQuiz(levelId(a.id, i + 1)) }, `Nivelul următor: ${a.levels[i + 1].title} →`);
      else if (nextArea) nextAction = el('button', { class: 'btn primary', onclick: () => screenArea(course, idx + 1) }, `🔓 Zonă nouă: ${nextArea.emoji} ${nextArea.title} →`);
      else nextAction = el('button', { class: 'btn primary', onclick: () => screenCourse(course) }, `${course.final.emoji} ${course.final.title} e deblocat!`);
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
        el('button', { class: 'btn', onclick: quizBack(st) }, lv.final ? '🗺️ Harta' : '← Înapoi la zonă'))),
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
