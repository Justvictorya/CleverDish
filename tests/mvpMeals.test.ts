import test from 'node:test';
import assert from 'node:assert/strict';
import { MVP_MEALS, pickMeal } from '../src/data/mvpMeals';
import type { Goal, TimeOfDay } from '../src/data/mvpMeals';

const goals: Goal[] = ['lose_weight', 'maintain_weight', 'gain_weight'];
const times: TimeOfDay[] = ['morning', 'afternoon', 'evening'];

test('every goal+time has at least 30 meal options', () => {
  for (const goal of goals) {
    for (const time of times) {
      const matches = MVP_MEALS.filter((m) => m.goals.includes(goal) && m.times.includes(time));
      assert.ok(matches.length >= 30, `${goal}/${time} has ${matches.length} meal(s)`);
    }
  }
});

test('pickMeal returns a meal that matches the goal and time', () => {
  for (const goal of goals) {
    for (const time of times) {
      const meal = pickMeal(goal, time);
      assert.ok(meal.goals.includes(goal), `${meal.name} missing goal ${goal}`);
      assert.ok(meal.times.includes(time), `${meal.name} missing time ${time}`);
    }
  }
});

test('pickMeal avoids the excluded name when alternatives exist', () => {
  for (let i = 0; i < 40; i++) {
    const first = pickMeal('lose_weight', 'afternoon');
    const second = pickMeal('lose_weight', 'afternoon', first.name);
    const pool = MVP_MEALS.filter((m) => m.goals.includes('lose_weight') && m.times.includes('afternoon'));
    if (pool.length > 1) {
      assert.notEqual(second.name, first.name);
    }
  }
});

test('every meal has the display fields needed by the result card', () => {
  for (const meal of MVP_MEALS) {
    assert.ok(meal.name.length > 2);
    assert.ok(meal.why.length > 10);
    assert.ok(meal.cue.length > 5);
    assert.ok(meal.calories > 100 && meal.calories < 1200);
  }
});
