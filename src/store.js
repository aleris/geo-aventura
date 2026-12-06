// Profiles & progress, persisted in localStorage (no login).
import { BADGES, RANKS, PASS, LEVEL_IDS, levelId } from './courses.js';

const KEY = 'geoaventura:v1';
const AVATARS = ['🧑‍🚀', '👩‍🚀', '🦊', '🐼', '🐱', '🐶', '🦄', '🐸', '🐧', '🦁', '🐙', '🤖'];
export { AVATARS };

const memory = { data: null };

function blank() { return { profiles: {}, current: null, sound: true }; }

function sanitizeProfile(p) {
  if (!p || typeof p !== 'object') return null;
  const name = typeof p.name === 'string' ? p.name.slice(0, 20) : '';
  if (!name.trim()) return null;
  const levels = {};
  if (p.levels && typeof p.levels === 'object') {
    for (const [k, v] of Object.entries(p.levels)) {
      if (!LEVEL_IDS.has(k) || !v || typeof v !== 'object') continue;
      levels[k] = {
        best: Math.max(0, Math.min(10000, Number(v.best) || 0)),
        stars: Math.max(0, Math.min(3, Math.round((Number(v.stars) || 0) * 2) / 2)),
        passed: !!v.passed,
      };
    }
  }
  const arr = (x) => (Array.isArray(x) ? x.filter((s) => typeof s === 'string').slice(0, 100) : []);
  return {
    id: String(p.id || '').slice(0, 40),
    name,
    avatar: AVATARS.includes(p.avatar) ? p.avatar : AVATARS[0],
    levels,
    lessons: arr(p.lessons),
    badges: arr(p.badges).filter((b) => b in BADGES),
    created: Number(p.created) || Date.now(),
  };
}

export function load() {
  if (memory.data) return memory.data;
  let data = blank();
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      data.sound = parsed.sound !== false;
      for (const [id, p] of Object.entries(parsed.profiles || {})) {
        const s = sanitizeProfile({ ...p, id });
        if (s) data.profiles[s.id] = s;
      }
      if (parsed.current && data.profiles[parsed.current]) data.current = parsed.current;
    }
  } catch { data = blank(); }
  memory.data = data;
  return data;
}

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(memory.data)); } catch { /* storage unavailable – keep in memory */ }
}

export function _resetMemory() { memory.data = null; }

export const profiles = () => Object.values(load().profiles).sort((a, b) => a.created - b.created);
export const current = () => load().profiles[load().current] || null;

export function createProfile(name, avatar) {
  const clean = String(name || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 20);
  if (!clean) return null;
  const id = 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const p = sanitizeProfile({ id, name: clean, avatar, created: Date.now() });
  load().profiles[id] = p;
  load().current = id;
  save();
  return p;
}

export function selectProfile(id) { if (load().profiles[id]) { load().current = id; save(); } }
export function deleteProfile(id) { delete load().profiles[id]; if (load().current === id) load().current = null; save(); }

export function resetProfile(id) {
  const p = load().profiles[id];
  if (!p) return;
  p.levels = {}; p.lessons = []; p.badges = [];
  save();
}

export function setSound(on) { load().sound = !!on; save(); }
export const soundOn = () => load().sound;

/* ---------- derived progress ---------- */
export function points(p = current()) {
  if (!p) return 0;
  const lvl = Object.values(p.levels).reduce((s, l) => s + l.best, 0);
  return lvl + p.lessons.length * 20 + p.badges.length * 25;
}

export function rank(pts) {
  let r = RANKS[0], next = null;
  for (const x of RANKS) { if (pts >= x.min) r = x; else { next = x; break; } }
  return { ...r, next };
}

export const levelState = (p, areaId, i) => p?.levels[levelId(areaId, i)] || { best: 0, stars: 0, passed: false };

export function areaComplete(p, area) { return area.levels.every((_, i) => levelState(p, area.id, i).passed); }

export function areaUnlocked(p, course, idx) { return idx === 0 || areaComplete(p, course.areas[idx - 1]); }

export function levelUnlocked(p, course, areaIdx, i) {
  if (!areaUnlocked(p, course, areaIdx)) return false;
  return i === 0 || levelState(p, course.areas[areaIdx].id, i - 1).passed;
}

export const finalUnlocked = (p, course) => course.areas.every((a) => areaComplete(p, a));

export function markLesson(p, key) {
  if (!p.lessons.includes(key)) { p.lessons.push(key); save(); return true; }
  return false;
}

export function awardBadge(p, id) {
  if (id in BADGES && !p.badges.includes(id)) { p.badges.push(id); save(); return true; }
  return false;
}

// Ratings go up in half stars: 1 star at the PASS threshold, 3 for a perfect score, and half a star
// for every quarter of the way in between (with PASS = 60%: 70% → 1.5, 80% → 2, 90% → 2.5).
// Whole percentages keep float noise (0.7 - 0.6 < 0.1) from dropping a half star.
export function starsFor(ratio) {
  const pct = Math.round(ratio * 100), pass = Math.round(PASS * 100);
  return pct < pass ? 0 : 1 + Math.floor(((pct - pass) * 4) / (100 - pass)) / 2;
}

// Records a finished level. Returns { improved, newlyPassed, stars }.
export function recordLevel(p, id, score, ratio) {
  const prev = p.levels[id] || { best: 0, stars: 0, passed: false };
  const stars = starsFor(ratio);
  const passed = ratio >= PASS;
  const next = { best: Math.max(prev.best, score), stars: Math.max(prev.stars, stars), passed: prev.passed || passed };
  p.levels[id] = next;
  save();
  return { improved: score > prev.best, newlyPassed: passed && !prev.passed, stars, gained: Math.max(0, score - prev.best) };
}
