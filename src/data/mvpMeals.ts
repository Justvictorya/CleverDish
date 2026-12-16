export type Goal = 'lose_weight' | 'maintain_weight' | 'gain_weight';
export type TimeOfDay = 'morning' | 'afternoon' | 'evening';

export type MvpMeal = {
  name: string;
  goals: Goal[];
  times: TimeOfDay[];
  why: string;
  cue: string;
  calories: number;
};

type BaseMeal = { name: string };

const MORNING: BaseMeal[] = [
  { name: 'Oatmeal with berries' },
  { name: 'Greek yogurt with fruit' },
  { name: 'Egg white omelette with spinach' },
  { name: 'Avocado toast with eggs' },
  { name: 'Peanut butter banana toast' },
  { name: 'Fruit smoothie bowl' },
  { name: 'Pancakes with peanut butter and banana' },
  { name: 'Breakfast burrito with eggs' },
  { name: 'Chia pudding with mango' },
  { name: 'Scrambled eggs with tomatoes' },
  { name: 'Cottage cheese with pineapple' },
  { name: 'Whole grain cereal with milk' },
  { name: 'Banana protein smoothie' },
  { name: 'Poached eggs on toast' },
  { name: 'Apple and almond butter oats' },
  { name: 'Vegetable egg muffin cups' },
  { name: 'Yogurt parfait with granola' },
  { name: 'Smoked salmon on whole grain toast' },
  { name: 'French toast with berries' },
  { name: 'Muesli with milk and fruit' },
  { name: 'Spinach and mushroom omelette' },
  { name: 'Papaya bowl with yogurt' },
  { name: 'Breakfast quinoa bowl' },
  { name: 'Egg and avocado wrap' },
  { name: 'Porridge with honey and nuts' },
  { name: 'Turkey and egg breakfast sandwich' },
  { name: 'Mango smoothie with oats' },
  { name: 'Akara and pap' },
  { name: 'Moi moi with oats' },
  { name: 'Plantain and eggs' },
  { name: 'Shakshuka with bread' },
  { name: 'Waffles with fruit and yogurt' },
  { name: 'Bagel with cream cheese and tomato' },
  { name: 'Rice porridge with egg' },
  { name: 'Peanut butter oatmeal smoothie' },
  { name: 'Boiled eggs with sweet potato' }
];

const AFTERNOON: BaseMeal[] = [
  { name: 'Grilled chicken salad' },
  { name: 'Lentil soup with vegetables' },
  { name: 'Tuna salad wrap' },
  { name: 'Chicken stir fry with rice' },
  { name: 'Turkey sandwich with salad' },
  { name: 'Rice and beans bowl' },
  { name: 'Beef burrito bowl' },
  { name: 'Chicken pasta' },
  { name: 'Salmon rice bowl' },
  { name: 'Grilled fish tacos' },
  { name: 'Quinoa and black bean bowl' },
  { name: 'Chicken Caesar salad' },
  { name: 'Vegetable fried rice with egg' },
  { name: 'Hummus wrap with veggies' },
  { name: 'Jollof rice with grilled chicken' },
  { name: 'Spaghetti bolognese' },
  { name: 'Sushi rice bowl with salmon' },
  { name: 'Chicken shawarma wrap' },
  { name: 'Baked potato with tuna' },
  { name: 'Tomato soup with grilled cheese' },
  { name: 'Poke bowl with chicken' },
  { name: 'Couscous with roasted vegetables' },
  { name: 'Shrimp stir fry with noodles' },
  { name: 'Bean and cheese quesadilla' },
  { name: 'Chicken noodle soup' },
  { name: 'Greek salad with grilled chicken' },
  { name: 'Teriyaki chicken bowl' },
  { name: 'Falafel bowl with hummus' },
  { name: 'Beef burger with side salad' },
  { name: 'Vegetable curry with rice' },
  { name: 'Fish and chips (light portion)' },
  { name: 'Chicken burrito' },
  { name: 'Egusi soup with swallow (small portion)' },
  { name: 'Yam porridge with vegetables' },
  { name: 'Pho noodle soup with beef' },
  { name: 'Caprese sandwich with chicken' }
];

const EVENING: BaseMeal[] = [
  { name: 'Grilled fish with vegetables' },
  { name: 'Vegetable soup with chicken' },
  { name: 'Chicken lettuce wraps' },
  { name: 'Grilled salmon with rice and vegetables' },
  { name: 'Chicken fajita bowl' },
  { name: 'Tofu stir fry noodles' },
  { name: 'Beef and rice bowl' },
  { name: 'Chicken shawarma plate' },
  { name: 'Pasta with meat sauce' },
  { name: 'Roast chicken with sweet potato' },
  { name: 'Shrimp and vegetable skewers' },
  { name: 'Turkey chili with beans' },
  { name: 'Baked cod with lemon and greens' },
  { name: 'Mushroom risotto' },
  { name: 'Grilled steak with salad' },
  { name: 'Chicken curry with rice' },
  { name: 'Stir fried noodles with vegetables' },
  { name: 'Stuffed bell peppers with beef' },
  { name: 'Lemon herb chicken with quinoa' },
  { name: 'Ramen bowl with egg and chicken' },
  { name: 'Baked salmon with potatoes' },
  { name: 'Vegetable lasagna' },
  { name: 'Chicken tikka with rice' },
  { name: 'Black bean tacos' },
  { name: 'Prawn pasta with garlic' },
  { name: 'Beef stir fry with broccoli' },
  { name: 'Okra soup with fish' },
  { name: 'Grilled chicken with plantain' },
  { name: 'Miso soup with tofu and rice' },
  { name: 'Lamb kebab with couscous' },
  { name: 'Jollof rice with fish' },
  { name: 'Chicken and vegetable stew' },
  { name: 'Sweet potato and chickpea curry' },
  { name: 'Spaghetti with grilled shrimp' },
  { name: 'Roasted turkey with vegetables' },
  { name: 'Efo riro with fish' }
];

const GOAL_TONE: Record<Goal, { why: (name: string, time: TimeOfDay) => string; cue: (base: number) => string; kcal: (base: number) => number }> = {
  lose_weight: {
    why: (name, time) => {
      const when = time === 'morning' ? 'start' : time === 'afternoon' ? 'midday' : 'evening';
      return `A lighter ${when} take on ${name.toLowerCase()} that keeps you full without a heavy calorie load.`;
    },
    cue: (base) => `Lighter portion (about ${base} kcal) · add extra veggies if you like`,
    kcal: (base) => base
  },
  maintain_weight: {
    why: (name, time) => {
      const when = time === 'morning' ? 'morning' : time === 'afternoon' ? 'afternoon' : 'evening';
      return `A balanced ${when} plate of ${name.toLowerCase()} to keep your energy steady.`;
    },
    cue: (base) => `Balanced portion (about ${base} kcal) · protein + carbs + color`,
    kcal: (base) => base
  },
  gain_weight: {
    why: (name, time) => {
      const when = time === 'morning' ? 'morning' : time === 'afternoon' ? 'midday' : 'evening';
      return `A hearty ${when} serving of ${name.toLowerCase()} to help you add fuel and build up.`;
    },
    cue: (base) => `Hearty portion (about ${base} kcal) · add an extra side if needed`,
    kcal: (base) => base
  }
};

const BASE_KCAL: Record<TimeOfDay, number> = {
  morning: 320,
  afternoon: 480,
  evening: 500
};

const GOAL_KCAL_MULT: Record<Goal, number> = {
  lose_weight: 0.85,
  maintain_weight: 1,
  gain_weight: 1.3
};

// Small deterministic per-name nudge so calories aren't identical.
function nudge(name: string): number {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 90;
  return h - 45; // -45..44
}

function buildMeals(bases: BaseMeal[], time: TimeOfDay): MvpMeal[] {
  const out: MvpMeal[] = [];
  const goals: Goal[] = ['lose_weight', 'maintain_weight', 'gain_weight'];
  for (const base of bases) {
    for (const goal of goals) {
      const raw = Math.round((BASE_KCAL[time] + nudge(base.name)) * GOAL_KCAL_MULT[goal]);
      const calories = Math.max(220, Math.min(980, Math.round(raw / 10) * 10));
      out.push({
        name: base.name,
        goals: [goal],
        times: [time],
        why: GOAL_TONE[goal].why(base.name, time),
        cue: GOAL_TONE[goal].cue(calories),
        calories
      });
    }
  }
  return out;
}

export const MVP_MEALS: MvpMeal[] = [
  ...buildMeals(MORNING, 'morning'),
  ...buildMeals(AFTERNOON, 'afternoon'),
  ...buildMeals(EVENING, 'evening')
];

export function pickMeal(goal: Goal, time: TimeOfDay, excludeName?: string): MvpMeal {
  const matches = MVP_MEALS.filter((m) => m.goals.includes(goal) && m.times.includes(time));
  let pool = matches;
  if (excludeName && matches.length > 1) {
    const without = matches.filter((m) => m.name !== excludeName);
    if (without.length > 0) pool = without;
  }
  return pool[Math.floor(Math.random() * pool.length)];
}
