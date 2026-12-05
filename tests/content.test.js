import { test } from 'node:test';
import assert from 'node:assert/strict';
import { COURSES, BADGES, LEVEL_IDS, findLevel } from '../src/courses.js';
import { DOMAINS } from '../src/domains.js';
import { IMAGES } from '../src/images.js';
import { VISUALS } from '../src/visuals.js';

const areas = COURSES.flatMap((c) => c.areas);

function assertQuestion(q, where) {
  assert.ok(q.q && typeof q.q === 'string', where);
  if (q.img) assert.ok(q.img in IMAGES, `${where}: img ${q.img}`);
  if (q.vis) assert.ok(q.vis in VISUALS, `${where}: vis ${q.vis}`);
  switch (q.t) {
    case 'mc':
      assert.equal(q.o.length, 4, `${where}: ${q.q}`);
      assert.ok(Number.isInteger(q.a) && q.a >= 0 && q.a < q.o.length, `${where}: ${q.q}`);
      assert.equal(new Set(q.o).size, q.o.length, `duplicate options: ${q.q}`);
      break;
    case 'tf': assert.equal(typeof q.a, 'boolean', q.q); break;
    case 'order': assert.ok(q.items.length >= 3, q.q); assert.equal(new Set(q.items).size, q.items.length, q.q); break;
    case 'match':
      assert.ok(q.pairs.length >= 3, q.q);
      assert.equal(new Set(q.pairs.map((p) => p[0])).size, q.pairs.length, q.q);
      assert.equal(new Set(q.pairs.map((p) => p[1])).size, q.pairs.length, q.q);
      break;
    case 'point': assert.ok(Math.abs(q.lat) <= 90 && Math.abs(q.lon) <= 180, q.q); break;
    default: assert.fail(`unknown type ${q.t}`);
  }
}

test('every course belongs to a listed milestone and has its badges', () => {
  for (const c of COURSES) {
    assert.ok(DOMAINS.find((d) => d.id === c.domain)?.milestones.some((m) => m.id === c.milestone), `${c.domain}/${c.milestone}`);
    assert.ok(c.reader in c.badges, `${c.domain} reader badge`);
    assert.ok(c.final.id in c.badges, `${c.domain} final badge`);
    for (const a of c.areas) assert.ok(a.id in c.badges, `badge for ${a.id}`);
  }
});

test('progress ids never collide between courses', () => {
  const ids = areas.map((a) => a.id);
  assert.equal(new Set(ids).size, ids.length, 'area ids');
  for (const id of ids) assert.match(id, /^[a-z]+$/, `area id ${id} must not contain "-"`);
  const finals = COURSES.map((c) => c.final.id);
  assert.equal(new Set([...ids, ...finals]).size, ids.length + finals.length, 'final ids');
  const badgeCount = COURSES.reduce((n, c) => n + Object.keys(c.badges).length, 3);
  assert.equal(Object.keys(BADGES).length, badgeCount, 'badge ids');
  for (const id of LEVEL_IDS) assert.ok(findLevel(id), id);
});

test('every area has lessons and 3 levels', () => {
  for (const a of areas) {
    assert.ok(a.lessons.length >= 4, a.id);
    assert.equal(a.levels.length, 3, a.id);
    assert.ok(a.cover in IMAGES, `cover ${a.cover}`);
  }
});

test('all questions are well-formed', () => {
  for (const c of COURSES) {
    let total = 0;
    for (const a of c.areas) for (const l of a.levels) for (const q of l.questions) { total++; assertQuestion(q, a.id); }
    assert.ok(total >= c.final.count, c.domain);
  }
});

test('lessons reference existing images & visuals, and checks can be passed', () => {
  for (const a of areas) a.lessons.forEach((l, i) => {
    if (l.img) assert.ok(l.img in IMAGES, l.img);
    if (l.vis) assert.ok(l.vis in VISUALS, l.vis);
    for (const q of l.check || []) {
      assertQuestion(q, `${a.id} page ${i + 1}`);
      assert.ok(['mc', 'tf', 'order', 'match'].includes(q.t), `${a.id} page ${i + 1}: check type ${q.t}`);
      assert.ok(q.hint && typeof q.hint === 'string', `${a.id} page ${i + 1}: hint for ${q.q}`);
    }
  });
});
