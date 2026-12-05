import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DOMAINS, milestoneLabel } from '../src/domains.js';

test('milestones are unique year-months in chronological order', () => {
  assert.equal(new Set(DOMAINS.map((d) => d.id)).size, DOMAINS.length);
  for (const d of DOMAINS) {
    const ids = d.milestones.map((m) => m.id);
    assert.ok(ids.length, d.id);
    for (const id of ids) assert.match(id, /^\d{4}-(0[1-9]|1[0-2])$/, `${d.id}/${id}`);
    assert.deepEqual(ids, [...new Set(ids)].sort(), d.id);
  }
});

test('milestone labels name the stored month regardless of time zone', () => {
  assert.equal(milestoneLabel('2026-12'), 'Decembrie 2026');
  assert.equal(milestoneLabel('2027-01'), 'Ianuarie 2027');
});
