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

export const MVP_MEALS: MvpMeal[] = [
  // Morning — lose weight
  {
    name: 'Oatmeal with berries',
    goals: ['lose_weight'],
    times: ['morning'],
    why: 'High-fiber and filling, so you start the day satisfied without a heavy calorie load.',
    cue: '1 bowl (about 300 kcal) · add a handful of berries',
    calories: 300
  },
  {
    name: 'Greek yogurt with fruit',
    goals: ['lose_weight'],
    times: ['morning'],
    why: 'Protein-rich and light, which helps curb mid-morning cravings.',
    cue: '1 cup yogurt + fruit (about 280 kcal)',
    calories: 280
  },
  {
    name: 'Egg white omelette with spinach',
    goals: ['lose_weight'],
    times: ['morning'],
    why: 'Lean protein and greens give you a strong start with few calories.',
    cue: '2–3 egg whites + veggies (about 260 kcal)',
    calories: 260
  },

  // Morning — maintain weight
  {
    name: 'Avocado toast with eggs',
    goals: ['maintain_weight'],
    times: ['morning'],
    why: 'A balanced mix of carbs, healthy fats, and protein to keep your morning steady.',
    cue: '2 slices + 1–2 eggs (about 420 kcal)',
    calories: 420
  },
  {
    name: 'Peanut butter banana toast',
    goals: ['maintain_weight'],
    times: ['morning'],
    why: 'Carbs and healthy fats for steady energy through the morning.',
    cue: '2 slices + 1 tbsp peanut butter (about 430 kcal)',
    calories: 430
  },
  {
    name: 'Fruit smoothie bowl',
    goals: ['maintain_weight'],
    times: ['morning'],
    why: 'A balanced, refreshing breakfast with fruit, yogurt, and a bit of crunch.',
    cue: '1 medium bowl (about 400 kcal)',
    calories: 400
  },

  // Morning — gain weight
  {
    name: 'Pancakes with peanut butter and banana',
    goals: ['gain_weight'],
    times: ['morning'],
    why: 'Calorie-dense and satisfying, a solid start when you need more fuel.',
    cue: '3 pancakes + topping (about 650 kcal)',
    calories: 650
  },
  {
    name: 'Oatmeal with banana and nuts',
    goals: ['gain_weight'],
    times: ['morning'],
    why: 'Hearty carbs plus healthy fats to push your morning calories up.',
    cue: '1 large bowl + nuts (about 600 kcal)',
    calories: 600
  },
  {
    name: 'Breakfast burrito with eggs',
    goals: ['gain_weight'],
    times: ['morning'],
    why: 'Packed with protein and carbs to fuel muscle and energy from the morning.',
    cue: '1 large burrito (about 680 kcal)',
    calories: 680
  },

  // Afternoon — lose weight
  {
    name: 'Grilled chicken salad',
    goals: ['lose_weight'],
    times: ['afternoon'],
    why: 'Lean protein and lots of volume to keep you full through the afternoon.',
    cue: '1 big bowl (about 380 kcal) · go easy on dressing',
    calories: 380
  },
  {
    name: 'Lentil soup with vegetables',
    goals: ['lose_weight'],
    times: ['afternoon'],
    why: 'Fiber-rich and warming, with plenty of fullness for few calories.',
    cue: '1 large bowl (about 350 kcal)',
    calories: 350
  },
  {
    name: 'Tuna salad wrap',
    goals: ['lose_weight'],
    times: ['afternoon'],
    why: 'Protein-packed and portable, without the heaviness of a big lunch.',
    cue: '1 wrap (about 360 kcal)',
    calories: 360
  },

  // Afternoon — maintain weight
  {
    name: 'Chicken stir fry with rice',
    goals: ['maintain_weight'],
    times: ['afternoon'],
    why: 'A balanced plate of protein, veggies, and carbs for steady afternoon energy.',
    cue: '1 plate (about 550 kcal) · half rice, half stir fry',
    calories: 550
  },
  {
    name: 'Turkey sandwich with salad',
    goals: ['maintain_weight'],
    times: ['afternoon'],
    why: 'Easy, balanced lunch that keeps you going without weighing you down.',
    cue: '1 sandwich + side salad (about 500 kcal)',
    calories: 500
  },
  {
    name: 'Rice and beans bowl',
    goals: ['maintain_weight'],
    times: ['afternoon'],
    why: 'A hearty, balanced combo of plant protein and carbs that travels well worldwide.',
    cue: '1 medium bowl (about 520 kcal)',
    calories: 520
  },

  // Afternoon — gain weight
  {
    name: 'Beef burrito bowl',
    goals: ['gain_weight'],
    times: ['afternoon'],
    why: 'Dense in protein and carbs, great for adding calories without feeling stuffed.',
    cue: '1 hearty bowl (about 750 kcal)',
    calories: 750
  },
  {
    name: 'Chicken pasta',
    goals: ['gain_weight'],
    times: ['afternoon'],
    why: 'Carb-heavy with solid protein — a classic fuel-up meal.',
    cue: '1 large plate (about 720 kcal)',
    calories: 720
  },
  {
    name: 'Salmon rice bowl',
    goals: ['gain_weight'],
    times: ['afternoon'],
    why: 'Protein and healthy fats with rice for a clean, calorie-rich lunch.',
    cue: '1 large bowl (about 700 kcal)',
    calories: 700
  },

  // Evening — lose weight
  {
    name: 'Grilled fish with vegetables',
    goals: ['lose_weight'],
    times: ['evening'],
    why: 'Light but satisfying protein so you finish the day without overeating.',
    cue: '1 fillet + vegetables (about 380 kcal)',
    calories: 380
  },
  {
    name: 'Vegetable soup with chicken',
    goals: ['lose_weight'],
    times: ['evening'],
    why: 'Warm, filling, and light — a calm way to close the day.',
    cue: '1 large bowl (about 340 kcal)',
    calories: 340
  },
  {
    name: 'Chicken lettuce wraps',
    goals: ['lose_weight'],
    times: ['evening'],
    why: 'Crunchy, protein-forward, and low on carbs for an easy evening meal.',
    cue: '3–4 wraps (about 320 kcal)',
    calories: 320
  },

  // Evening — maintain weight
  {
    name: 'Grilled salmon with rice and vegetables',
    goals: ['maintain_weight'],
    times: ['evening'],
    why: 'Balanced protein, carbs, and fats for a satisfying dinner that feels just right.',
    cue: '1 plate (about 560 kcal)',
    calories: 560
  },
  {
    name: 'Chicken fajita bowl',
    goals: ['maintain_weight'],
    times: ['evening'],
    why: 'A colourful, balanced bowl with protein and fiber to end the day well.',
    cue: '1 medium bowl (about 540 kcal)',
    calories: 540
  },
  {
    name: 'Tofu stir fry noodles',
    goals: ['maintain_weight'],
    times: ['evening'],
    why: 'Plant protein and noodles for a balanced, comforting evening meal.',
    cue: '1 plate (about 530 kcal)',
    calories: 530
  },

  // Evening — gain weight
  {
    name: 'Beef and rice bowl',
    goals: ['gain_weight'],
    times: ['evening'],
    why: 'A hearty protein-and-carb dinner to finish the day with enough fuel.',
    cue: '1 large bowl (about 760 kcal)',
    calories: 760
  },
  {
    name: 'Chicken shawarma plate',
    goals: ['gain_weight'],
    times: ['evening'],
    why: 'Rich, filling, and packed with protein and carbs for a strong evening meal.',
    cue: '1 plate with rice/bread (about 730 kcal)',
    calories: 730
  },
  {
    name: 'Pasta with meat sauce',
    goals: ['gain_weight'],
    times: ['evening'],
    why: 'Comforting, calorie-dense, and easy to eat when you need extra fuel.',
    cue: '1 large plate (about 740 kcal)',
    calories: 740
  }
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
