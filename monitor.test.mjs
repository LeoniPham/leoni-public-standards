import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { scan, validate, report, difference, pageDate } from './monitor.mjs';

const catalogue = JSON.parse(readFileSync('catalogue.json', 'utf8'));
const item = id => catalogue.find(s => s.id === id);
const commit = 'a'.repeat(40);
const next = 'b'.repeat(40);
const name = 'sample/source';
const example = { id: 'sample', priority: 'P1', title: 'Example', links: ['https://example.org/'],
  reference: '1', licenceNote: 'Example', repo: name, watch: ['rules'] };
const date = '2027-01-01';

function remote({ head = commit, hash = commit, release = 'v1', incomplete = false, privateRepo = false } = {}) {
  return async url => {
    if (url.endsWith(name)) return { full_name: name, private: privateRepo, default_branch: 'main' };
    if (url.endsWith('/branches/main')) return { commit: { sha: head } };
    if (url.endsWith('?recursive=1')) return { tree: [{ path: 'rules', sha: hash }], truncated: incomplete };
    if (url.endsWith('/releases/latest')) return { tag_name: release };
    throw Error('Unexpected fixture request');
  };
}

test('catalogue has unique identifiers, public links and scoped paths', () => {
  validate(catalogue);
  assert.throws(() => validate([example, example]));
  assert.throws(() => validate([{ ...example, repo: '../bad' }]));
  assert.throws(() => validate([{ ...item('sketchup'), links: ['https://example.org/'] }]));
});

test('ignore head movement outside scope, flag release and file changes', async () => {
  const baseline = await scan([example], {}, remote(), date);
  assert.equal(baseline.checks[0].status, 'Baseline');
  const other = await scan([example], baseline, remote({ head: next }), date);
  assert.equal(other.checks[0].status, 'Unchanged');
  const changed = await scan([example], baseline, remote({ head: next, hash: next, release: 'v2' }), date);
  assert.deepEqual(changed.changes[0].differences, ['release v1 → v2', 'rules']);
  assert.match(report([example], changed), /Compare revisions/);
  const repeat = await scan([example], changed, remote({ head: next, hash: next, release: 'v2' }), date);
  assert.equal(repeat.changes.length, 1);
});

test('an incomplete tree, a private source or an HTTP error preserves the last good revision', async () => {
  const baseline = await scan([example], {}, remote(), date);
  for (const request of [remote({ incomplete: true }), remote({ privateRepo: true }), async () => { throw Error('bad response with private data'); }]) {
    const failed = await scan([example], baseline, request, '2027-01-02');
    assert.deepEqual(failed.records, baseline.records);
    assert.equal(failed.checks[0].status, 'Unavailable');
    assert.doesNotMatch(report([example], failed), /private data/);
  }
});

test('plugin version and licence differences are visible', () => {
  const before = { plugin: '1.0', licence: 'MIT' };
  assert.equal(difference(before, { plugin: '2.0', licence: 'Apache-2.0' }).length, 2);
});

test('vendor dates tolerate markup, but never a blank or challenge page', async () => {
  assert.equal(pageDate('<p>Last updated: <time>Nov 10, 2026</time></p>'), '2026-11-10');
  assert.equal(pageDate('<script>{"dateModified":"2026-10-29T02:00:00Z"}</script>'), '2026-10-29');
  assert.throws(() => pageDate('Try again later'));
  const sources = [example, item('sketchup')];
  const incomplete = await scan(sources, {}, remote(), date);
  assert.equal(incomplete.checks[0].status, 'Baseline');
  assert.equal(incomplete.checks[1].status, 'Unavailable');
  assert.equal(incomplete.records.sketchup, undefined);
  const recovered = await scan(sources, incomplete, url => url.startsWith('https://help.sketchup.com/') ?
    'Last updated: Jan 1, 2027' : remote()(url), date);
  assert.equal(recovered.records.sketchup.value.tags, date);
  assert.equal(recovered.checks[1].status, 'Baseline');
});
