import test from 'node:test';
import assert from 'node:assert/strict';
import { onRequestGet, onRequestPost } from '../functions/api/tap.ts';
import { mapsSearchUrl } from '../src/utils/taps.ts';

function fakeDb() {
  const rows: any[] = [];
  return {
    rows,
    prepare(sql: string) {
      const stmt = {
        _binds: [] as unknown[],
        bind(...values: unknown[]) { stmt._binds = values; return stmt; },
        async run() { rows.push({ sql, binds: stmt._binds }); return { success: true }; },
        async first<T>() {
          if (sql.includes("kind='visit'")) return { count: rows.filter(r => r.sql.includes('INSERT') && r.binds[0] === 'visit').length } as T;
          if (sql.includes("kind='find_nearby'")) return { count: rows.filter(r => r.sql.includes('INSERT') && r.binds[0] === 'find_nearby').length } as T;
          if (sql.includes("kind='result_view'")) return { count: rows.filter(r => r.sql.includes('INSERT') && r.binds[0] === 'result_view').length } as T;
          return { count: rows.filter(r => r.sql.includes('INSERT')).length } as T;
        },
        async all<T>() { return { results: [] as T[] }; }
      };
      return stmt;
    }
  };
}

test('mapsSearchUrl builds a Google Maps search for the meal near me', () => {
  assert.equal(
    mapsSearchUrl('Grilled chicken & rice'),
    'https://www.google.com/maps/search/?api=1&query=Grilled%20chicken%20%26%20rice%20near%20me'
  );
});

test('POST /api/tap inserts a row when DB is bound', async () => {
  const db = fakeDb();
  const req = new Request('https://x/api/tap', { method: 'POST', body: JSON.stringify({ kind: 'find_nearby', meal: 'Jollof rice', goal: 'lose_weight', timeOfDay: 'afternoon' }) });
  const res = await onRequestPost({ request: req, env: { DB: db as any } });
  const body = await res.json() as any;
  assert.equal(res.status, 200);
  assert.equal(body.ok, true);
  assert.equal(body.stored, true);
  assert.equal(db.rows.length, 1);
  assert.equal(db.rows[0].binds[1], 'Jollof rice');
});

test('GET /api/tap rejects missing key', async () => {
  const db = fakeDb();
  const res = await onRequestGet({ request: new Request('https://x/api/tap'), env: { DB: db as any, ANALYTICS_KEY: 'secret' } });
  assert.equal(res.status, 401);
});

test('GET /api/tap returns stats with valid key', async () => {
  const db = fakeDb();
  const post = new Request('https://x/api/tap', { method: 'POST', body: JSON.stringify({ kind: 'visit', path: '/' }) });
  await onRequestPost({ request: post, env: { DB: db as any } });
  const post2 = new Request('https://x/api/tap', { method: 'POST', body: JSON.stringify({ kind: 'find_nearby', meal: 'Oatmeal', goal: 'maintain_weight', timeOfDay: 'morning' }) });
  await onRequestPost({ request: post2, env: { DB: db as any } });

  const res = await onRequestGet({ request: new Request('https://x/api/tap', { headers: { authorization: 'Bearer secret' } }), env: { DB: db as any, ANALYTICS_KEY: 'secret' } });
  const body = await res.json() as any;
  assert.equal(body.ok, true);
  assert.equal(body.stats.visits, 1);
  assert.equal(body.stats.findNearbyTaps, 1);
});

test('POST /api/tap is tolerant when DB is missing', async () => {
  const req = new Request('https://x/api/tap', { method: 'POST', body: JSON.stringify({ meal: 'Oatmeal' }) });
  const res = await onRequestPost({ request: req, env: {} as any });
  const body = await res.json() as any;
  assert.equal(res.status, 200);
  assert.equal(body.ok, true);
  assert.equal(body.stored, false);
});
