/**
 * Cloudflare Pages Function — MVP analytics/tap ledger.
 *
 * Records visit + "Find it nearby" events so traction can be measured.
 * Bindings:
 *   DB             (D1, same database as the sign-up ledger)
 *   ANALYTICS_KEY  (secret) required to read stats
 */

interface D1Statement {
  bind(...values: unknown[]): D1Statement;
  run(): Promise<{ success?: boolean }>;
  first<T = unknown>(): Promise<T | null>;
  all<T = unknown>(): Promise<{ results?: T[] }>;
}

interface D1Like {
  prepare(query: string): D1Statement;
}

interface Env {
  DB?: D1Like;
  ANALYTICS_KEY?: string;
}

const ALLOWED_KINDS = new Set(['find_nearby', 'visit', 'result_view']);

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

// Best-effort per-isolate rate limit (not perfect globally, but blocks simple spam).
const hits = new Map<string, { count: number; resetAt: number }>();
function limited(ip: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const b = hits.get(ip);
  if (!b || b.resetAt <= now) {
    hits.set(ip, { count: 1, resetAt: now + windowMs });
    return false;
  }
  b.count += 1;
  return b.count > limit;
}

function clientIp(request: Request): string {
  return request.headers.get('cf-connecting-ip') || request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
}

function authorized(request: Request, env: Env): boolean {
  const key = env.ANALYTICS_KEY;
  if (!key) return false;
  const header = request.headers.get('authorization') || '';
  const bearer = header.startsWith('Bearer ') ? header.slice(7) : '';
  const url = new URL(request.url);
  const q = url.searchParams.get('key') || '';
  // Constant-length compare best-effort.
  const a = bearer || q;
  if (a.length !== key.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ key.charCodeAt(i);
  return diff === 0;
}

export async function onRequestPost(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context;

  if (limited(`post:${clientIp(request)}`, 60, 60 * 60 * 1000)) {
    return json({ ok: false, error: 'rate_limited' }, 429);
  }

  let body: { kind?: unknown; meal?: unknown; goal?: unknown; timeOfDay?: unknown; path?: unknown; ref?: unknown } = {};
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400);
  }

  const rawKind = clean(body.kind, 40) || 'find_nearby';
  const kind = ALLOWED_KINDS.has(rawKind) ? rawKind : 'find_nearby';
  const meal = clean(body.meal);
  const goal = clean(body.goal);
  const timeOfDay = clean(body.timeOfDay);
  // Store ref/path in meal-adjacent context by packing into meal only when empty? No.
  // Keep schema simple: use meal field for page/path on visits.
  const detail = kind === 'visit' ? clean(body.path || body.ref || '/', 120) : meal;
  const cf = (request as unknown as { cf?: { country?: string } }).cf;
  const country = clean(cf?.country, 8).toUpperCase();

  if (!env.DB) {
    return json({ ok: true, stored: false });
  }

  try {
    await env.DB.prepare(
      `INSERT INTO tap_events (kind, meal, goal, time_of_day, created_at, country)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
      .bind(kind, detail, goal, timeOfDay, new Date().toISOString(), country)
      .run();
    return json({ ok: true, stored: true });
  } catch (err) {
    console.error('[tap] insert failed', err);
    return json({ ok: true, stored: false });
  }
}

export async function onRequestGet(context: { request: Request; env: Env }): Promise<Response> {
  const { request, env } = context;
  if (!authorized(request, env)) {
    return json({ ok: false, error: 'unauthorized' }, 401);
  }
  if (!env.DB) return json({ ok: true, stored: false, stats: null });

  try {
    const total = await env.DB.prepare(`SELECT COUNT(*) AS count FROM tap_events`).first<{ count: number }>();
    const visits = await env.DB.prepare(`SELECT COUNT(*) AS count FROM tap_events WHERE kind='visit'`).first<{ count: number }>();
    const taps = await env.DB.prepare(`SELECT COUNT(*) AS count FROM tap_events WHERE kind='find_nearby'`).first<{ count: number }>();
    const results = await env.DB.prepare(`SELECT COUNT(*) AS count FROM tap_events WHERE kind='result_view'`).first<{ count: number }>();
    const byCountry = await env.DB.prepare(
      `SELECT COALESCE(NULLIF(country, ''), 'Unknown') AS country, COUNT(*) AS count
       FROM tap_events GROUP BY COALESCE(NULLIF(country, ''), 'Unknown') ORDER BY count DESC LIMIT 10`
    ).all<{ country: string; count: number }>();
    const recent = await env.DB.prepare(
      `SELECT kind, meal, goal, time_of_day, created_at, country FROM tap_events ORDER BY id DESC LIMIT 30`
    ).all<{ kind: string; meal: string; goal: string; time_of_day: string; created_at: string; country: string }>();

    return json({
      ok: true,
      stored: true,
      stats: {
        visits: visits?.count ?? 0,
        findNearbyTaps: taps?.count ?? 0,
        resultViews: results?.count ?? 0,
        totalEvents: total?.count ?? 0,
        byCountry: byCountry.results ?? [],
        recent: recent.results ?? []
      }
    });
  } catch (err) {
    console.error('[tap] stats failed', err);
    return json({ ok: true, stored: false, stats: null });
  }
}
