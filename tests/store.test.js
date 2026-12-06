import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

const mem = new Map();
globalThis.localStorage = {
  getItem: (k) => (mem.has(k) ? mem.get(k) : null),
  setItem: (k, v) => mem.set(k, String(v)),
  removeItem: (k) => mem.delete(k),
};

const S = await import('../src/store.js');
const { GEOGRAPHY } = await import('../src/geography.js');
const { BIOLOGY } = await import('../src/biology.js');

beforeEach(() => { mem.clear(); S._resetMemory(); });

test('profiles are created, persisted and sanitized', () => {
  const p = S.createProfile('  <b>Ana</b>  ', '🦊');
  assert.equal(p.name, 'bAna/b');
  assert.equal(S.current().id, p.id);
  S._resetMemory();
  assert.equal(S.current().name, 'bAna/b');
  assert.equal(S.createProfile('   '), null);
});

test('corrupt storage does not crash', () => {
  mem.set('geoaventura:v1', '{not json');
  S._resetMemory();
  assert.deepEqual(S.profiles(), []);
});

test('unlock chain: levels, areas, final', () => {
  const p = S.createProfile('Ion', '🐼');
  assert.ok(S.levelUnlocked(p, GEOGRAPHY, 0, 0));
  assert.ok(!S.levelUnlocked(p, GEOGRAPHY, 0, 1));
  assert.ok(!S.areaUnlocked(p, GEOGRAPHY, 1));
  S.recordLevel(p, 'univers-0', 50, 0.5); // fail
  assert.ok(!S.levelUnlocked(p, GEOGRAPHY, 0, 1));
  S.recordLevel(p, 'univers-0', 60, 1);
  assert.ok(S.levelUnlocked(p, GEOGRAPHY, 0, 1));
  for (const a of GEOGRAPHY.areas) a.levels.forEach((_, i) => S.recordLevel(p, `${a.id}-${i}`, 80, 0.8));
  assert.ok(S.areaUnlocked(p, GEOGRAPHY, 3));
  assert.ok(S.finalUnlocked(p, GEOGRAPHY));
});

test('courses unlock independently and their progress survives reload', () => {
  const p = S.createProfile('Ana', '🦊');
  for (const a of GEOGRAPHY.areas) a.levels.forEach((_, i) => S.recordLevel(p, `${a.id}-${i}`, 80, 0.8));
  assert.ok(!S.finalUnlocked(p, BIOLOGY));
  assert.ok(!S.areaUnlocked(p, BIOLOGY, 1));
  const bio = BIOLOGY.areas[0];
  bio.levels.forEach((_, i) => S.recordLevel(p, `${bio.id}-${i}`, 70, 0.7));
  S.recordLevel(p, BIOLOGY.final.id, 90, 1);
  S._resetMemory();
  const loaded = S.current();
  assert.ok(S.areaUnlocked(loaded, BIOLOGY, 1));
  assert.ok(loaded.levels[BIOLOGY.final.id].passed);
  assert.equal(loaded.levels[`${bio.id}-0`].stars, 1.5, 'half stars survive reload');
  assert.ok(S.finalUnlocked(loaded, GEOGRAPHY));
});

test('points use best score only, reset clears progress', () => {
  const p = S.createProfile('Maria', '🐱');
  S.recordLevel(p, 'univers-0', 60, 1);
  S.recordLevel(p, 'univers-0', 30, 0.5);
  assert.equal(S.points(p), 60);
  S.markLesson(p, 'univers');
  S.awardBadge(p, 'first');
  assert.equal(S.points(p), 60 + 20 + 25);
  S.resetProfile(p.id);
  assert.equal(S.points(p), 0);
  assert.ok(!S.levelUnlocked(p, GEOGRAPHY, 0, 1));
});

test('stars go up in halves between the pass mark and a perfect score', () => {
  assert.equal(S.starsFor(0.5), 0);
  assert.equal(S.starsFor(4 / 7), 0);
  assert.equal(S.starsFor(0.6), 1);
  assert.equal(S.starsFor(0.7), 1.5);
  assert.equal(S.starsFor(0.75), 1.5);
  assert.equal(S.starsFor(0.8), 2);
  assert.equal(S.starsFor(7 / 8), 2);
  assert.equal(S.starsFor(0.9), 2.5);
  assert.equal(S.starsFor(19 / 20), 2.5);
  assert.equal(S.starsFor(1), 3);
});
