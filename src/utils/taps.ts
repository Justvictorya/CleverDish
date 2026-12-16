export function mapsSearchUrl(mealName: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mealName + ' near me')}`;
}

function postTap(payload: Record<string, unknown>): void {
  try {
    void fetch('/api/tap', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true
    }).catch(() => { /* static preview / offline / no function */ });
  } catch {
    /* nothing to do */
  }
}

export function reportFindNearbyTap(input: { meal: string; goal: string; timeOfDay: string }): void {
  postTap({ kind: 'find_nearby', meal: input.meal, goal: input.goal, timeOfDay: input.timeOfDay });
}

export function reportVisit(): void {
  postTap({ kind: 'visit', path: window.location.pathname || '/' });
}

export function reportResultView(input: { meal: string; goal: string; timeOfDay: string }): void {
  postTap({ kind: 'result_view', meal: input.meal, goal: input.goal, timeOfDay: input.timeOfDay });
}
