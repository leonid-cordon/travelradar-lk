import { shareCodePattern, sharedPlanData } from '../../../modules/my-journey/share-data.js';
import { requestLodgingQuote } from '../../../modules/my-journey/lodging-provider.js';
import { isLodgingPreview, isLodgingQuoteSite, lodgingPreviewEndpoint, lodgingQuoteEndpoint } from '../../../modules/my-journey/lodging-query.js';

const dayMs = 24 * 60 * 60 * 1000;
const maxBytes = 32 * 1024;
const hexToken = /^Bearer ([0-9a-f]{64})$/;
const validRevision = revision => Number.isSafeInteger(revision) && revision >= 1;
const toHex = bytes => Array.from(bytes, value => value.toString(16).padStart(2, '0')).join('');

function reply(data, status = 200) {
  return Response.json(data, { status, headers: {
    'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer', 'X-Robots-Tag': 'noindex, nofollow',
    'X-Content-Type-Options': 'nosniff',
  } });
}

async function readJson(request) {
  if (!request.headers.get('Content-Type')?.toLowerCase().startsWith('application/json') || !request.body) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let text = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > maxBytes) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
  try { return JSON.parse(text + decoder.decode()); } catch { return null; }
}

const metadata = row => ({ code: row.code, revision: row.revision, expiresAt: row.expires_at });

async function getShared(db, code, now) {
  const row = await db.prepare(`SELECT code, revision, expires_at, payload FROM journey_plans
    WHERE code = ? AND revoked_at IS NULL AND expires_at > ?`).bind(code, now).first();
  if (!row) return reply({ error: 'not-found' }, 404);
  const plan = sharedPlanData(JSON.parse(row.payload));
  return plan ? reply({ ...metadata(row), plan }) : reply({ error: 'unavailable' }, 503);
}

async function create(db, owner, body, now) {
  const plan = sharedPlanData(body?.plan);
  if (!plan || typeof body.creationId !== 'string' || !shareCodePattern.test(body.creationId)) return reply({ error: 'invalid-plan' }, 400);
  const payload = JSON.stringify(plan);
  const code = toHex(crypto.getRandomValues(new Uint8Array(16)));
  const expires = new Date(Date.parse(now) + 30 * dayMs).toISOString();
  const row = await db.prepare(`INSERT INTO journey_plans
    (code, owner_hash, creation_id, payload, revision, created_at, updated_at, expires_at)
    VALUES (?, ?, ?, ?, 1, ?, ?, ?) ON CONFLICT(owner_hash, creation_id) DO NOTHING
    RETURNING code, revision, expires_at`).bind(code, owner, body.creationId, payload, now, now, expires).first();
  if (row) return reply(metadata(row), 201);
  const existing = await db.prepare(`SELECT code, revision, expires_at, payload FROM journey_plans
    WHERE owner_hash = ? AND creation_id = ? AND revoked_at IS NULL AND expires_at > ?`).bind(owner, body.creationId, now).first();
  return existing?.payload === payload ? reply(metadata(existing)) : reply({ error: 'conflict' }, 409);
}

async function change(db, method, code, owner, body, now) {
  if (!validRevision(body?.revision)) return reply({ error: 'invalid-revision' }, 400);
  const plan = method === 'PUT' ? sharedPlanData(body.plan) : null;
  if (method === 'PUT' && !plan) return reply({ error: 'invalid-plan' }, 400);
  const payload = JSON.stringify(plan);
  const revoked = method === 'DELETE' ? now : null;
  const row = await db.prepare(`UPDATE journey_plans
    SET payload = ?, revision = revision + 1, updated_at = ?, revoked_at = ?
    WHERE code = ? AND owner_hash = ? AND revision = ? AND revoked_at IS NULL AND expires_at > ?
    RETURNING code, revision, expires_at`).bind(payload, now, revoked, code, owner, body.revision, now).first();
  if (row) return reply(metadata(row));
  const owned = await db.prepare(`SELECT code, revision, expires_at, payload, revoked_at FROM journey_plans
    WHERE code = ? AND owner_hash = ? AND expires_at > ?`).bind(code, owner, now).first();
  if (!owned) return reply({ error: 'not-found' }, 404);
  if (method === 'DELETE' && owned.revoked_at) return reply(metadata(owned));
  if (!owned.revoked_at && owned.payload === payload) return reply(metadata(owned));
  return reply({ error: owned.revoked_at ? 'not-found' : 'conflict' }, owned.revoked_at ? 404 : 409);
}

export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  if (url.pathname === lodgingPreviewEndpoint) {
    if (env.MY_JOURNEY_PREVIEW_PRICES !== '1' || !isLodgingPreview(url)) return reply({ error: 'not-found' }, 404);
    if (request.method !== 'GET') return reply({ error: 'method' }, 405);
    const hotel = url.searchParams.get('hotel');
    if (!/^[a-z0-9-]{1,60}$/.test(hotel || '')) return reply({ error: 'not-found' }, 404);
    if (!env.MY_JOURNEY_PREVIEW_LODGING) return reply({ error: 'not-found' }, 404);
    let catalogue;
    try {
      const bytes = Uint8Array.from(atob(env.MY_JOURNEY_PREVIEW_LODGING), char => char.charCodeAt(0));
      catalogue = JSON.parse(new TextDecoder().decode(bytes));
    } catch { return reply({ error: 'unavailable' }, 503); }
    const dataset = catalogue && Object.hasOwn(catalogue, hotel) ? catalogue[hotel] : null;
    return dataset?.scope === 'internal-preview' ? reply(dataset) : reply({ error: 'not-found' }, 404);
  }
  if (url.pathname === lodgingQuoteEndpoint) {
    const enabled = isLodgingPreview(url) ? env.MY_JOURNEY_PREVIEW_PRICES === '1'
      : isLodgingQuoteSite(url) && env.MY_JOURNEY_LIVE_PRICES !== '0';
    if (request.method === 'GET') return reply({ enabled });
    if (!enabled) return reply({ error: 'not-found' }, 404);
    const origin = request.headers.get('Origin');
    if (request.method !== 'POST') return reply({ error: 'method' }, 405);
    if (origin && origin !== url.origin) return reply({ error: 'forbidden' }, 403);
    const input = await readJson(request).catch(() => null);
    if (!input) return reply({ error: 'invalid-query' }, 400);
    return reply(await requestLodgingQuote(input));
  }
  const route = /^\/api\/my-journey\/plans(?:\/([0-9a-f]{32}))?\/?$/.exec(url.pathname);
  if (!route) return reply({ error: 'not-found' }, 404);
  if (!env.MY_JOURNEY_DB) return reply({ error: 'storage-not-configured' }, 503);
  const [, code] = route;
  const method = request.method;
  const now = new Date().toISOString();
  try {
    if (method === 'GET' && !code) {
      await env.MY_JOURNEY_DB.prepare('SELECT 1 FROM journey_plans LIMIT 1').first();
      return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
    }
    if (method === 'GET' && code) return await getShared(env.MY_JOURNEY_DB, code, now);
    if (!(method === 'POST' && !code) && !(['PUT', 'DELETE'].includes(method) && code)) return reply({ error: 'method' }, 405);
    const origin = request.headers.get('Origin');
    const token = hexToken.exec(request.headers.get('Authorization') || '')?.[1];
    if (!token || (origin && origin !== url.origin)) return reply({ error: 'forbidden' }, 403);
    const body = await readJson(request);
    if (!body) return reply({ error: 'invalid-plan' }, 400);
    const owner = toHex(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token))));
    return method === 'POST' ? await create(env.MY_JOURNEY_DB, owner, body, now)
      : await change(env.MY_JOURNEY_DB, method, code, owner, body, now);
  } catch {
    return reply({ error: 'unavailable' }, 503);
  }
}
