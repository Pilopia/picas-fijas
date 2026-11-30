import test from 'node:test';
import assert from 'node:assert/strict';
import timer from './.compiled/game-timer.js';

test('el cronómetro formatea minutos y horas de forma legible', () => {
  assert.equal(timer.formatGameTime(0), '00:00');
  assert.equal(timer.formatGameTime(65), '01:05');
  assert.equal(timer.formatGameTime(3661), '01:01:01');
  assert.equal(timer.formatFriendlyDuration(45), '45 s');
  assert.equal(timer.formatFriendlyDuration(125), '2 min 5 s');
  assert.equal(timer.formatFriendlyDuration(3661), '1 h 1 min 1 s');
});

test('el adaptador calcula el tiempo desde startedAt sin depender de intentos', () => {
  const values = [];
  const subscription = timer.createGameTimer(1_000, () => 4_500).subscribe((value) => values.push(value));
  subscription.unsubscribe();
  assert.deepEqual(values, [3]);
});
