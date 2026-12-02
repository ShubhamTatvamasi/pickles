import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateSaltBrine, calculateVinegarBrine } from '../src/lib/brine.ts';

test('wet brine uses water weight, not the total batch weight', () => {
  const result = calculateSaltBrine(1000, 1500, 3.5);
  assert.equal(result.valid, true);
  assert.equal(result.drySalting, false);
  assert.equal(result.saltBasis, 1500);
  assert.equal(result.saltGrams, 53);
  assert.equal(result.total, 2500);
});

test('salt presets match their recipe weights and bases', () => {
  const presets = [
    { name: 'sauerkraut', values: [1000, 0, 2], grams: 20, dry: true },
    { name: 'half-sour', values: [1000, 1500, 3.5], grams: 53, dry: false },
    { name: 'dill', values: [1800, 2000, 7.25], grams: 145, dry: false },
    { name: 'kimchi', values: [2000, 0, 5], grams: 100, dry: true },
  ];

  for (const preset of presets) {
    const result = calculateSaltBrine(...preset.values);
    assert.equal(result.valid, true, preset.name);
    assert.equal(result.saltGrams, preset.grams, preset.name);
    assert.equal(result.drySalting, preset.dry, preset.name);
  }
});

test('invalid salt inputs never validate or produce negative salt', () => {
  for (const values of [
    [-1000, 1500, 3.5],
    [1000, -1500, 3.5],
    [1000, 1500, -3.5],
    [1000, undefined, 3.5],
    [1000, 1500, Number.NaN],
    [1000, 1500, Number.POSITIVE_INFINITY],
  ]) {
    const result = calculateSaltBrine(...values);
    assert.equal(result.valid, false);
    assert.ok(result.saltGrams >= 0);
  }
  assert.equal(calculateSaltBrine(0, 0, 3.5).valid, false);
});

test('vinegar results describe the diluted liquid', () => {
  const result = calculateVinegarBrine(240, 240, 12, 10, 5);
  assert.equal(result.valid, true);
  assert.equal(result.total, 480);
  assert.equal(result.vinegarShare, 50);
  assert.equal(result.brineAcidity, 2.5);
  assert.equal(result.saltPct, '2.5');
  assert.equal(result.sugarPct, '2.1');
  assert.equal(result.waterExceeds, false);
});

test('vinegar dilution and water guidance use normalized amounts', () => {
  const result = calculateVinegarBrine(120, 360, 0, 0, 5);
  assert.equal(result.vinegarShare, 25);
  assert.equal(result.brineAcidity, 1.25);
  assert.equal(result.waterExceeds, true);
});

test('invalid vinegar inputs fail closed', () => {
  for (const values of [
    [-240, 240, 12, 10, 5],
    [240, -240, 12, 10, 5],
    [240, 240, -12, 10, 5],
    [240, 240, 12, -10, 5],
    [240, 240, 12, 10, -5],
    [240, 240, 12, 10, 0],
    [240, 240, 12, 10, 11],
    [240, undefined, 12, 10, 5],
    [0, 0, 0, 0, 5],
  ]) {
    assert.equal(calculateVinegarBrine(...values).valid, false);
  }
});
