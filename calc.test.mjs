import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateDepthMetrics, OCEAN_ZONES } from './calc.mjs';

test('OCEAN_ZONES covers 0m to 7000m contiguously', () => {
  assert.equal(OCEAN_ZONES.length, 5);
  assert.equal(OCEAN_ZONES[0].minM, 0);
  assert.equal(OCEAN_ZONES[OCEAN_ZONES.length - 1].maxM, 7000);
  for (let i = 1; i < OCEAN_ZONES.length; i++) {
    assert.equal(OCEAN_ZONES[i].minM, OCEAN_ZONES[i - 1].maxM);
  }
});

test('calculateDepthMetrics converts units and clamps bounds', () => {
  const surface = calculateDepthMetrics(-50);
  assert.equal(surface.meters, 0);
  assert.equal(surface.pressureAtm, 1);
  assert.equal(surface.zone.id, 'sunlit-reef');

  const titanic = calculateDepthMetrics(3800);
  assert.equal(titanic.meters, 3800);
  assert.equal(titanic.triviaPoints, 380);
  assert.equal(titanic.zone.id, 'midnight-seamount');
  assert.equal(titanic.nearestLandmark.label, 'RMS Titanic wreck');
  assert.ok(titanic.pressureAtm > 370 && titanic.pressureAtm < 385);

  const trench = calculateDepthMetrics(9999);
  assert.equal(trench.meters, 7000);
  assert.equal(trench.triviaPoints, 700);
  assert.equal(trench.zone.id, 'hadal-trench');
});
