import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AREAS, FINAL, BADGES } from '../src/content.js';
import { IMAGES } from '../src/images.js';

const VIS = ['hierarchy', 'galaxyShapes', 'lightTravel', 'solarSystem', 'planetSizes', 'earthShape', 'axisTilt', 'motions', 'globeGrid', 'hemispheres', 'mapElements', 'mapScale', 'coordExplorer'];

test('every area has lessons and 3 levels', () => {
  assert.equal(AREAS.length, 4);
  for (const a of AREAS) {
    assert.ok(a.lessons.length >= 4, a.id);
    assert.equal(a.levels.length, 3, a.id);
    assert.ok(a.id in BADGES, `badge for ${a.id}`);
    assert.ok(a.cover in IMAGES, `cover ${a.cover}`);
  }
});

test('all questions are well-formed', () => {
  let total = 0;
  for (const a of AREAS) for (const l of a.levels) for (const q of l.questions) {
    total++;
    assert.ok(q.q && typeof q.q === 'string');
    if (q.img) assert.ok(q.img in IMAGES, `img ${q.img}`);
    if (q.vis) assert.ok(VIS.includes(q.vis), `vis ${q.vis}`);
    switch (q.t) {
      case 'mc':
        assert.equal(q.o.length, 4, q.q);
        assert.ok(q.a >= 0 && q.a < q.o.length, q.q);
        assert.equal(new Set(q.o).size, q.o.length, `duplicate options: ${q.q}`);
        break;
      case 'tf': assert.equal(typeof q.a, 'boolean'); break;
      case 'order': assert.ok(q.items.length >= 3); assert.equal(new Set(q.items).size, q.items.length); break;
      case 'match':
        assert.ok(q.pairs.length >= 3);
        assert.equal(new Set(q.pairs.map((p) => p[0])).size, q.pairs.length);
        assert.equal(new Set(q.pairs.map((p) => p[1])).size, q.pairs.length);
        break;
      case 'point': assert.ok(Math.abs(q.lat) <= 90 && Math.abs(q.lon) <= 180); break;
      default: assert.fail(`unknown type ${q.t}`);
    }
  }
  assert.ok(total >= FINAL.count);
});

test('lessons reference existing images & visuals', () => {
  for (const a of AREAS) for (const l of a.lessons) {
    if (l.img) assert.ok(l.img in IMAGES, l.img);
    if (l.vis) assert.ok(VIS.includes(l.vis), l.vis);
  }
});
