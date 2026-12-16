export function mapsSearchUrl(mealName: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mealName + ' near me')}`;
}

export function reportFindNearbyTap(input: { meal: string; goal: string; timeOfDay: string }): void {
  try {
    void fetch('/api/tap', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind: 'find_nearby', meal: input.meal, goal: input.goal, timeOfDay: input.timeOfDay }),
      keepalive: true
    }).catch(() => { /* static preview / offline / no function */ });
  } catch {
    /* nothing to do */
  }
}
