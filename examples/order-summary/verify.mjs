import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { summarize as before } from './before.mjs';
import { summarize as after } from './after.mjs';

const sample = [
  { key: ' B ', amount: -3 }, { key: 'A', amount: 3 },
  { key: 'B', amount: 3 }, { key: 'x', amount: '4' },
  { key: ' ', amount: 10 }, { key: 'a', amount: 0 }, null,
];
const expected = [
  { key: 'B', amount: 0, count: 2 }, { key: 'A', amount: 3, count: 1 },
  { key: 'a', amount: 0, count: 1 },
];
for (const run of [before, after]) {
  assert.deepEqual(run(sample), expected);
  assert.throws(() => run(null), { name: 'TypeError', message: 'rows must be an array' });
  assert.deepEqual(run([{ key: 'a', amount: -0 }]), [{ key: 'a', amount: -0, count: 1 }]);
  const blank = { key: ' ', get amount() { assert.fail('blank keys must short-circuit'); } };
  assert.deepEqual(run([blank]), []);
  run(sample)[0].amount = 99;
  assert.deepEqual(run(sample), expected, 'output from last call must not leak into next call');
}

const alphabet = [
  null, {}, { key: '' }, { key: ' A ', amount: 2 }, { key: 'A', amount: -2 },
  { key: '2', amount: 0 }, { key: '1', amount: -0 }, { key: 'a', amount: 2.5 },
  { key: 'A', amount: '2' },
].map(v => v && Object.freeze(v));
let checked = 0;
function compare(rows, remaining) {
  const input = Object.freeze(rows);
  assert.deepEqual(after(input), before(input));
  checked++;
  if (remaining > 0) {
    for (const row of alphabet) compare([...rows, row], remaining - 1);
  }
}
compare([], 4);
function counts(name) {
  const lines = readFileSync(new URL(name, import.meta.url), 'utf8').trimEnd().split(/\r?\n/);
  return { entry: lines.indexOf('}') + 1, total: lines.length };
}
console.log(JSON.stringify({ compared: checked, before: counts('./before.mjs'), after: counts('./after.mjs') }));
