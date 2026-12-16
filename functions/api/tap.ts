/**
 * Cloudflare Pages Function — MVP traction tap ledger.
 *
 * Records "Find it nearby" taps so we can measure real intent without sign-up.
 * Bindings: DB (D1, same database as the sign-up ledger).
 */

interface D1Statement {
  bind(...values: unknown[]): D1Statement;
  run(): Promise<{ success?: boolean }>;
  first<T = unknown>(): Promise<T | null>;
}

interface D1Like {
  prepare(query: string): D1Statement;
}

interface Env {
  DB?: D1Like;
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store'
    }
  });
}

function clean(value: unknown, max = 120): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, max);
}

export async function onRequestPost(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context;

  let body: { kind?: unknown; meal?: unknown; goal?: unknown; timeOfDay?: unknown } = {};
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }

  const kind = clean(body.kind, 40) || 'find_nearby';
  const meal = clean(body.meal);
  const goal = clean(body.goal);
  const timeOfDay = clean(body.timeOfDay);

  if (!env.DB) {
    return json({ ok: true, stored: false });
  }

  try {
    await env.DB.prepare(
      `INSERT INTO tap_events (kind, meal, goal, time_of_day, created_at)
       VALUES (?, ?, ?, ?, ?)`
    )
      .bind(kind, meal, goal, timeOfDay, new Date().toISOString())
      .run();
    return json({ ok: true, stored: true });
  } catch (err) {
    console.error('[tap] insert failed', err);
    return json({ ok: true, stored: false });
  }
}

export async function onRequestGet(context: { env: Env }): Promise<Response> {
  const { env } = context;
  if (!env.DB) return json({ ok: true, count: null, stored: false });

  try {
    const row = await env.DB.prepare(
      `SELECT COUNT(*) AS count FROM tap_events WHERE kind = ?`
    )
      .bind('find_nearby')
      .first<{ count: number }>();
    return json({ ok: true, count: row?.count ?? 0, stored: true });
  } catch (err) {
    console.error('[tap] count failed', err);
    return json({ ok: true, count: null, stored: false });
  }
}
