import { useEffect, useState } from 'react';
import { pickMeal, type Goal, type TimeOfDay, type MvpMeal } from '../data/mvpMeals';
import { mapsSearchUrl, reportFindNearbyTap, reportResultView, reportVisit } from '../utils/taps';

type Step = 'goal' | 'time' | 'result';

const GOALS: { id: Goal; label: string; emoji: string; color: string; text: string; float: string }[] = [
  { id: 'lose_weight', label: 'Lose weight', emoji: '🥗', color: '#2ECC71', text: '#FFFFFF', float: 'bubble-float' },
  { id: 'maintain_weight', label: 'Maintain weight', emoji: '⚖️', color: '#F4A623', text: '#3D2600', float: 'bubble-float-delay' },
  { id: 'gain_weight', label: 'Gain weight', emoji: '💪', color: '#8E3B8C', text: '#FFFFFF', float: 'bubble-float-delay-2' }
];

const TIMES: { id: TimeOfDay; label: string; emoji: string; hint: string; float: string }[] = [
  { id: 'morning', label: 'Morning', emoji: '🌅', hint: 'Breakfast vibes', float: 'bubble-float' },
  { id: 'afternoon', label: 'Afternoon', emoji: '☀️', hint: 'Lunch o’clock', float: 'bubble-float-delay' },
  { id: 'evening', label: 'Evening', emoji: '🌙', hint: 'Dinner time', float: 'bubble-float-delay-2' }
];

function goalLabel(goal: Goal): string {
  return GOALS.find((g) => g.id === goal)?.label ?? 'Your goal';
}

function timeLabel(time: TimeOfDay): string {
  return TIMES.find((t) => t.id === time)?.label ?? 'Now';
}

export function PlayfulMVP() {
  const [step, setStep] = useState<Step>('goal');
  const [goal, setGoal] = useState<Goal | null>(null);
  const [time, setTime] = useState<TimeOfDay | null>(null);
  const [meal, setMeal] = useState<MvpMeal | null>(null);

  useEffect(() => {
    reportVisit();
  }, []);

  useEffect(() => {
    if (step === 'result' && meal && goal && time) {
      reportResultView({ meal: meal.name, goal, timeOfDay: time });
    }
  }, [step, meal, goal, time]);

  const chooseGoal = (next: Goal) => {
    setGoal(next);
    setStep('time');
  };

  const chooseTime = (next: TimeOfDay) => {
    if (!goal) return;
    setTime(next);
    setMeal(pickMeal(goal, next));
    setStep('result');
  };

  const anotherIdea = () => {
    if (!goal || !time) return;
    setMeal((current) => pickMeal(goal, time, current?.name));
  };

  const startOver = () => {
    setGoal(null);
    setTime(null);
    setMeal(null);
    setStep('goal');
  };

  const back = () => {
    if (step === 'time') setStep('goal');
    if (step === 'result') setStep('time');
  };

  return (
    <main className="min-h-screen bg-[#FFF9F3] text-stone-800 flex flex-col items-center px-5 py-8 sm:py-12 overflow-x-hidden">
      <div className="w-full max-w-xl flex flex-col items-center">
        <header className="flex items-center gap-3 mb-8 sm:mb-10">
          <div className="w-11 h-11 rounded-2xl bg-white shadow-sm ring-1 ring-black/5 overflow-hidden shrink-0">
            <img src="/cleverdish-logo-white-bg.png" alt="CleverDish" className="w-full h-full object-cover" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-[#7A1C2C]">CleverDish</span>
        </header>

        {step !== 'goal' && (
          <div className="w-full flex items-center justify-between mb-6">
            <button
              type="button"
              onClick={back}
              className="text-sm font-semibold text-stone-500 hover:text-[#7A1C2C] transition-colors px-2 py-1 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A1C2C]/40"
            >
              ← Back
            </button>
            <div className="flex items-center gap-2 text-xs font-semibold">
              {goal && (
                <span className="px-3 py-1 rounded-full bg-white text-stone-600 ring-1 ring-black/5">
                  {goalLabel(goal)}
                </span>
              )}
              {step === 'result' && time && (
                <span className="px-3 py-1 rounded-full bg-white text-stone-600 ring-1 ring-black/5">
                  {timeLabel(time)}
                </span>
              )}
            </div>
          </div>
        )}

        {step === 'goal' && (
          <section className="w-full flex flex-col items-center text-center animate-[fadeIn_300ms_ease-out]">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#7A1C2C]/70 mb-3">Find your next meal</p>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-stone-900 mb-3">
              What&apos;s your goal?
            </h1>
            <p className="text-base sm:text-lg text-stone-500 mb-10 max-w-sm">
              Pick one. We&apos;ll handle the rest.
            </p>

            <div className="flex flex-wrap justify-center gap-5 sm:gap-7 w-full">
              {GOALS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => chooseGoal(g.id)}
                  className={`${g.float} w-36 h-36 sm:w-40 sm:h-40 rounded-full shadow-lg hover:shadow-xl active:scale-95 transition-transform duration-150 flex flex-col items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#7A1C2C]/25`}
                  style={{ backgroundColor: g.color, color: g.text }}
                  aria-label={g.label}
                >
                  <span className="text-3xl sm:text-4xl" aria-hidden="true">{g.emoji}</span>
                  <span className="text-sm sm:text-base font-extrabold leading-tight px-4 text-center">{g.label}</span>
                </button>
              ))}
            </div>

            <p className="mt-12 text-xs text-stone-400">3 taps. No sign-up. Just food.</p>
          </section>
        )}

        {step === 'time' && (
          <section className="w-full flex flex-col items-center text-center animate-[fadeIn_300ms_ease-out]">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#7A1C2C]/70 mb-3">One more tap</p>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-stone-900 mb-3">
              When are you eating?
            </h1>
            <p className="text-base sm:text-lg text-stone-500 mb-10 max-w-sm">
              We&apos;ll match the vibe.
            </p>

            <div className="flex flex-wrap justify-center gap-5 sm:gap-7 w-full">
              {TIMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => chooseTime(t.id)}
                  className={`${t.float} w-36 h-36 sm:w-40 sm:h-40 rounded-full bg-white shadow-lg hover:shadow-xl active:scale-95 transition-transform duration-150 flex flex-col items-center justify-center gap-1.5 ring-2 ring-[#7A1C2C]/10 hover:ring-[#7A1C2C]/25 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#7A1C2C]/25`}
                  aria-label={t.label}
                >
                  <span className="text-3xl sm:text-4xl" aria-hidden="true">{t.emoji}</span>
                  <span className="text-sm sm:text-base font-extrabold leading-tight text-stone-800">{t.label}</span>
                  <span className="text-[11px] font-medium text-stone-400">{t.hint}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {step === 'result' && meal && goal && time && (
          <section className="w-full flex flex-col items-center text-center animate-[fadeIn_300ms_ease-out]">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#7A1C2C]/70 mb-3">Your meal idea</p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-stone-900 mb-6 max-w-md">
              {meal.name}
            </h1>

            <div className="w-full bg-white rounded-3xl shadow-lg ring-1 ring-black/5 p-6 sm:p-8 text-left mb-6">
              <div className="flex items-start gap-3 mb-4">
                <span className="text-2xl" aria-hidden="true">🍽️</span>
                <p className="text-base sm:text-lg text-stone-700 leading-relaxed">{meal.why}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#FFF9F3] text-stone-600 text-xs font-semibold ring-1 ring-black/5">
                  {meal.cue}
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#7A1C2C]/6 text-[#7A1C2C] text-xs font-semibold">
                  ~{meal.calories} kcal
                </span>
              </div>
            </div>

            <a
              href={mapsSearchUrl(meal.name)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => reportFindNearbyTap({ meal: meal.name, goal, timeOfDay: time })}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#7A1C2C] text-white text-base font-extrabold shadow-lg hover:brightness-110 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#7A1C2C]/30"
            >
              Find it nearby
              <span aria-hidden="true">↗</span>
            </a>
            <p className="mt-2 text-xs text-stone-400">Opens Google Maps near you</p>

            <div className="mt-6 flex items-center gap-4">
              <button
                type="button"
                onClick={anotherIdea}
                className="text-sm font-bold text-[#7A1C2C] hover:underline underline-offset-4 px-2 py-1 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A1C2C]/30"
              >
                Another idea
              </button>
              <span className="text-stone-300" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={startOver}
                className="text-sm font-semibold text-stone-500 hover:text-stone-700 px-2 py-1 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7A1C2C]/20"
              >
                Start over
              </button>
            </div>
          </section>
        )}
      </div>

      <footer className="mt-auto pt-12 text-center text-[11px] text-stone-400">
        Made for real-life eating. No sign-up needed.
      </footer>
    </main>
  );
}
