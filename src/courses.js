// Every milestone with learning material is a course:
//   { domain, milestone, areas, final, reader, badges, credits }
// domain/milestone match an entry in domains.js. Area ids double as their completion badge ids;
// `reader` is the badge for reading every lesson; `final.id` is also its badge id.
// Area ids, final ids and badge ids are unique across all courses because progress is stored by id.
//
// Area: { id, title, emoji, color, tagline, cover, lessons:[...], levels:[{ title, questions:[...] }] }
// Lesson page: { title, text (trusted HTML), img?, vis?, check?:[question...] }
//   `check` questions must be answered correctly before the next page opens.
//   Each also has `hint`: shown after a wrong answer, it points back to the text without giving the answer away.
//
// Question types:
//  mc    { q, o:[...], a:index, img?, vis?, ex }
//  tf    { q, a:true|false, img?, ex }
//  order { q, items:[...in correct order], ex }
//  match { q, pairs:[[left,right],...], vis?, ex }
//  point { q, lat, lon, tol?, ex }   – click on the world grid
import { GEOGRAPHY } from './geography.js';
import { BIOLOGY } from './biology.js';
import { ENGLISH } from './english.js';

export const COURSES = [GEOGRAPHY, BIOLOGY, ENGLISH];

export const RANKS = [
  { min: 0, name: 'Cadet spațial', icon: '🧑‍🚀' },
  { min: 150, name: 'Explorator', icon: '🔭' },
  { min: 400, name: 'Astronaut', icon: '🚀' },
  { min: 700, name: 'Comandant', icon: '🛸' },
  { min: 1000, name: 'Maestru Geograf', icon: '👑' },
];

// Earned in any subject.
export const COMMON_BADGES = {
  first: { icon: '🌟', name: 'Prima misiune', desc: 'Ai terminat primul nivel' },
  perfect: { icon: '💯', name: 'Perfect!', desc: 'Toate răspunsurile corecte la un nivel' },
  streak5: { icon: '🔥', name: 'În flăcări', desc: '5 răspunsuri corecte la rând' },
};

export const BADGES = Object.assign({ ...COMMON_BADGES }, ...COURSES.map((c) => c.badges));

export const PASS = 0.6; // 60% correct to pass a level & unlock the next one
export const levelId = (areaId, i) => `${areaId}-${i}`;

export const LEVEL_IDS = new Set(COURSES.flatMap((c) => [c.final.id, ...c.areas.flatMap((a) => a.levels.map((_, i) => levelId(a.id, i)))]));

export const courseFor = (domainId, milestoneId) => COURSES.find((c) => c.domain === domainId && c.milestone === milestoneId) || null;

// → { course, idx } or null
export function findArea(areaId) {
  for (const course of COURSES) {
    const idx = course.areas.findIndex((a) => a.id === areaId);
    if (idx >= 0) return { course, idx };
  }
  return null;
}

// Quiz ids are a final id or `<area>-<level>`. → { course, final: true } | { course, idx, level } | null
export function findLevel(id) {
  if (!LEVEL_IDS.has(id)) return null;
  const course = COURSES.find((c) => c.final.id === id);
  if (course) return { course, final: true };
  const [areaId, level] = id.split('-');
  return { ...findArea(areaId), level: Number(level) };
}
