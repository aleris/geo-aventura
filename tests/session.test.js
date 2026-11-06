import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

const storage = new Map();
globalThis.sessionStorage = {
  getItem: (key) => storage.get(key) ?? null,
  setItem: (key, value) => storage.set(key, String(value)),
};
let revision = 0;
const reload = () => import(`../src/session.js?test=${revision++}`);
beforeEach(() => storage.clear());

test('refresh restores an answered attempt and partial answers without reshuffling', async () => {
  const session = await reload();
  const attempt = {
    id: 'univers-0', qs: [{ t: 'mc', q: 'Universul?', o: ['Tot', 'Terra'], a: 0 }],
    i: 0, score: 5, hints: 0,
    response: { options: [1, 0], hidden: [1], selected: 0, usedHint: true },
    answer: { ok: true, gain: 5, message: 'Bravo!' },
  };
  session.savePage('ana/quiz/univers-0', attempt);
  const refreshed = await reload();
  assert.deepEqual(refreshed.readPage('ana/quiz/univers-0'), attempt);
  assert.equal(refreshed.readPage('ion/quiz/univers-0'), null);
});

test('reset removes only the chosen profile state, including completed results', async () => {
  const session = await reload();
  session.savePage('ana/quiz/univers-0', { result: { res: { gained: 60 } } });
  session.savePage('ana/lesson/univers/0', { picked: { lat: 45, lon: 25 } });
  session.savePage('ana2/quiz/univers-0', { score: 10 });
  session.savePage('profiles/draft', { name: 'Ion' });
  session.clearProfile('ana');
  const refreshed = await reload();
  assert.equal(refreshed.readPage('ana/quiz/univers-0'), null);
  assert.equal(refreshed.readPage('ana/lesson/univers/0'), null);
  assert.deepEqual(refreshed.readPage('ana2/quiz/univers-0'), { score: 10 });
  assert.deepEqual(refreshed.readPage('profiles/draft'), { name: 'Ion' });
});

test('unavailable storage retains edits for navigation within the current page', async () => {
  const original = globalThis.sessionStorage;
  globalThis.sessionStorage = {
    getItem() { throw new Error('unavailable'); },
    setItem() { throw new Error('unavailable'); },
  };
  try {
    const session = await reload();
    session.savePage('ana/quiz/univers-0', { score: 10 });
    assert.deepEqual(session.readPage('ana/quiz/univers-0'), { score: 10 });
    session.clearProfile('ana');
    assert.equal(session.readPage('ana/quiz/univers-0'), null);
  } finally { globalThis.sessionStorage = original; }
});
