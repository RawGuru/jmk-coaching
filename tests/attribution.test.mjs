import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const source = await readFile(new URL('../app/lib/attribution.js', import.meta.url), 'utf8');
const { captureAttribution, getAttribution } = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
const data = new Map();
const storage = { getItem: k => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) };
function visit(pathname, search = '', referrer = '') {
  globalThis.window = { location: { pathname, search } };
  globalThis.sessionStorage = storage;
  globalThis.document = { referrer };
  captureAttribution();
  return getAttribution();
}
function reset() { data.clear(); }

test('fresh tagged visit records tags and original landing', () => {
  reset();
  const a = visit('/self-defense', '?utm_source=google&utm_medium=cpc&gclid=click-1&gbraid=b&wbraid=w');
  assert.equal(a.utm_source, 'google');
  assert.equal(a.gclid, 'click-1');
  assert.equal(a.gbraid, 'b');
  assert.equal(a.wbraid, 'w');
  assert.equal(a.landing_page, '/self-defense');
});
test('untagged visit then tagged visit captures campaign and preserves first visit context', () => {
  reset();
  const first = visit('/', '', 'https://example.com/');
  const next = visit('/self-defense', '?utm_source=google&utm_campaign=pilot&gclid=late');
  assert.equal(next.utm_source, 'google');
  assert.equal(next.utm_campaign, 'pilot');
  assert.equal(next.gclid, 'late');
  for (const k of ['landing_page', 'referrer', 'captured_at']) assert.equal(next[k], first[k]);
});
test('internal navigation does not erase explicit tags', () => {
  reset();
  const first = visit('/self-defense', '?utm_source=google&gclid=first');
  assert.deepEqual(visit('/apply'), first);
});
test('later tagged visit cannot replace or mix first explicit campaign tags', () => {
  reset();
  const first = visit('/', '?utm_source=craigslist&utm_campaign=local');
  assert.deepEqual(visit('/self-defense', '?utm_source=google&gclid=later'), first);
});
test('untagged internal navigation retains original visit context', () => {
  reset();
  const first = visit('/');
  assert.deepEqual(visit('/apply'), first);
});
test('unavailable storage does not break page', () => {
  globalThis.sessionStorage = { getItem() { throw new Error('denied'); } };
  assert.doesNotThrow(captureAttribution);
  assert.deepEqual(getAttribution(), {});
});
