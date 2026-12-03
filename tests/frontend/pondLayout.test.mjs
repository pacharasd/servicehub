import test from 'node:test';
import assert from 'node:assert/strict';
import { pitPositions, liquidLevel, corridorSide, ROW_Z, PITCH, FLOOR_Y, RIM_Y, FULL_VOLUME } from '../../src/components/pond3d/layout.js';

const ponds = Array.from({ length: 31 }, (_, i) => {
  const number = i + 1;
  return { id: 100 + number, number, row: number <= 16 ? 1 : 2, position: number <= 16 ? number : number - 16 };
});

test('3D layout keeps all 31 pits, rows 1–16 and 17–31, in position order', () => {
  const positions = pitPositions(ponds);
  assert.equal(positions.size, 31);
  const row = r => ponds.filter(p => p.row === r).map(p => positions.get(p.id));
  assert.equal(row(1).length, 16);
  assert.equal(row(2).length, 15);
  assert.ok(row(1).every(p => p.z === ROW_Z[1] && p.row === 1));
  assert.ok(row(2).every(p => p.z === ROW_Z[2] && p.row === 2));
  for (const r of [1, 2]) {
    const xs = row(r).map(p => p.x);
    xs.slice(1).forEach((x, i) => assert.equal(Number((x - xs[i]).toFixed(6)), PITCH));
    assert.ok(Math.abs(xs[0] + xs[xs.length - 1]) < 1e-9, 'each row is centred');
  }
  // Shuffled input still comes out in position order.
  const shuffled = pitPositions([...ponds].reverse());
  assert.ok(shuffled.get(101).x < shuffled.get(102).x);
  assert.equal(corridorSide(ROW_Z[1]), 1);
  assert.equal(corridorSide(ROW_Z[2]), -1);
});

test('liquid height follows the recorded volume and stays inside the pit', () => {
  assert.equal(liquidLevel({ status: 'empty', volume: 0 }), null);
  const at = volume => liquidLevel({ status: 'fermenting', volume });
  assert.ok(at(1) > FLOOR_Y, 'a thin layer always shows');
  assert.equal(at(1), at(0.5), 'small volumes share the minimum visible layer');
  assert.ok(at(6) < at(12));
  assert.equal(at(FULL_VOLUME), at(100000), 'over-full records cap at the working level');
  assert.ok(at(100000) < RIM_Y);
  assert.ok(liquidLevel({ status: 'ready', volume: 9 }) > FLOOR_Y);
});
