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

test('P1 sources have exact destinations and vendor requests carry no GitHub credentials', async t => {
  const ids = ['gltf', 'openpbr', 'sketchup-releases', 'layout-dimensions', 'sketchup-glb', 'antigravity-mcp', 'meshy-api'];
  for (const s of ids.map(item)) {
    assert.equal(s.priority, 'P1');
    if (!s.repo) assert.throws(() => validate([{ ...s, links: [...s.links, 'https://example.org/'] }]));
  }
  const original = process.env.GH_TOKEN;
  process.env.GH_TOKEN = 'test-only';
  t.after(() => {
    if (original === undefined) delete process.env.GH_TOKEN;
    else process.env.GH_TOKEN = original;
  });
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url, opts) => {
    calls.push({ url, auth: opts.headers.Authorization, redirect: opts.redirect });
    return new Response('Last updated: 2026-09-29');
  });
  const pages = [item('layout-dimensions'), item('sketchup-glb')];
  const before = await scan(pages, {}, undefined, date);
  assert.deepEqual(calls, pages.map(s => ({ url: s.links[0], auth: undefined, redirect: 'error' })));
  assert.match(report(pages, before), /Updated 2026-09-29/);
  const after = await scan(pages, before, () => 'Last updated: Jan 1, 2027', date);
  assert.deepEqual(after.checks.map(c => c.status), ['Changed', 'Changed']);
});

test('glTF watches the specification instead of reporting an obsolete draft as current', async () => {
  const s = item('gltf');
  const fixture = hash => async url => {
    if (url.endsWith(s.repo)) return { full_name: s.repo, private: false, default_branch: 'main' };
    if (url.endsWith('/branches/main')) return { commit: { sha: hash } };
    if (url.endsWith('?recursive=1')) return { tree: s.watch.map(path => ({ path, sha: path === 'specification' ? hash : commit })) };
    if (url.endsWith('/releases/latest')) return { tag_name: 'v1.0-draft2' };
    throw Error('Unexpected request');
  };
  const before = await scan([s], {}, fixture(commit), date);
  const after = await scan([s], before, fixture(next), date);
  assert.deepEqual(after.changes[0].differences, ['specification']);
  assert.match(report([s], after), /Reference 2.0/);
  assert.doesNotMatch(report([s], after), /draft/);
});

test('Desktop releases sort numerically, deduplicate links and detect patches to older versions', async () => {
  const pages = [item('sketchup-releases')];
  const html = '<script>SketchUp Desktop 2099.0</script><nav>SketchUp Desktop 2027.0.9 ' +
    '<a>SketchUp <b>Desktop</b> 2027.0.10</a> SketchUp Desktop 2027.0.9</nav>';
  const before = await scan(pages, {}, () => html, date);
  assert.deepEqual(before.records[pages[0].id].value.versions, ['2027.0.10','2027.0.9']);
  const after = await scan(pages, before, () => html + ' SketchUp Desktop 2026.2.1', date);
  assert.deepEqual(after.changes[0].differences, ['Listed 2026.2.1']);
  assert.match(report(pages, after), /Desktop 2027.0.10/);
  const partial = await scan(pages, after, () => '<p>Loading</p>', date);
  assert.equal(partial.checks[0].status, 'Unavailable');
  assert.deepEqual(partial.records, after.records);
});

test('publisher fingerprints ignore navigation, flag edits and retain good data after empty pages', async () => {
  const pages = [item('antigravity-mcp'), item('meshy-api')];
  const docs = (edit, nav) => url => {
    const line = 'Documentation example. '.repeat(20) + edit;
    if (url.endsWith('/mcp.md')) return '# Model Context Protocol (MCP)\nAntigravity MCP server\n' + line;
    return '<main><nav>' + nav + '</nav><h1>Deprecations</h1>Meshy model retirements ' + line + '</main>';
  };
  const before = await scan(pages, {}, docs('A', 'today'), date);
  const same = await scan(pages, before, docs('A', 'tomorrow'), date);
  assert.deepEqual(same.checks.map(c => c.status), ['Unchanged', 'Unchanged']);
  const changed = await scan(pages, same, docs('B', 'today'), date);
  assert.equal(changed.changes.length, 2);
  assert.match(report(pages, changed), /Content [a-f0-9]{12}/);
  assert.doesNotMatch(JSON.stringify(changed), /Documentation example/);
  const partial = await scan(pages, changed, () => '<html>Loading...</html>', '2027-01-02');
  assert.deepEqual(partial.records, changed.records);
  assert.deepEqual(partial.checks.map(c => c.status), ['Unavailable', 'Unavailable']);
  assert.doesNotMatch(report(pages, partial), /undefined/);
});

const modelling = ['humanoit', 'mediapipe', 'opencv', 'muskemo', 'anny', 'mpfb2'].map(item);

function modelSource({ rev = commit, version = '1.0.0', wrongBlob = false, licence = false } = {}) {
  return async url => {
    const s = modelling.find(entry => url.startsWith('https://api.github.com/repos/' + entry.repo));
    if (!s) throw Error('Unexpected source');
    if (url.endsWith(s.repo)) return { full_name: s.repo, private: false, default_branch: 'main' };
    if (url.endsWith('/branches/main')) return { commit: { sha: rev } };
    if (url.endsWith('/git/trees/' + rev + '?recursive=1')) {
      const tree = s.watch.map(path => ({ path, sha: rev }));
      if (s.id === 'muskemo' && licence) tree.push({ path: 'LICENSE.md', sha: rev });
      return { tree, truncated: false };
    }
    if (url.endsWith('/releases/latest')) return null;
    const path = s.id === 'anny' ? 'CHANGELOG.md' : 'package.json';
    if (!url.endsWith('/contents/' + path + '?ref=' + rev)) throw Error('Expected pinned metadata');
    const text = s.id === 'anny' ? '## Unreleased\n## v' + version + ' - 2026-10-01' :
      JSON.stringify({ version, license: 'MIT' });
    return { sha: wrongBlob ? next : rev, encoding: 'base64', content: Buffer.from(text).toString('base64') };
  };
}

test('all seven P1 sources are present and the six repositories detect changes without releases', async () => {
  for (const s of [...modelling, item('smpl-x')]) assert.equal(s.priority, 'P1');
  const first = await scan(modelling, {}, modelSource(), date);
  assert.ok(first.checks.every(c => c.status === 'Baseline'));
  const repeat = await scan(modelling, first, modelSource(), date);
  assert.ok(repeat.checks.every(c => c.status === 'Unchanged'));
  const after = await scan(modelling, first, modelSource({ rev: next, version: '2.0.1' }), date);
  assert.ok(after.checks.every(c => c.status === 'Changed'));
  assert.match(report(modelling, after), /Package 2\.0\.1/);
  assert.match(report(modelling, after), /Changelog v2\.0\.1/);
  assert.doesNotMatch(report(modelling, after), /Plugin 2|undefined/);
});

test('unmatched package and changelog revisions preserve both previous records', async () => {
  const sources = [item('humanoit'), item('anny')];
  const first = await scan(sources, {}, modelSource(), date);
  const bad = await scan(sources, first, modelSource({ wrongBlob: true }), '2027-01-02');
  assert.deepEqual(bad.checks.map(c => c.status), ['Unavailable', 'Unavailable']);
  assert.deepEqual(bad.records, first.records);
});

test('a new MuSkeMo licence file triggers review and manual paths cannot escape the repository', async () => {
  const s = item('muskemo');
  assert.throws(() => validate([{ ...s, watch: ['manual /../invalid'] }]));
  const first = await scan([s], {}, modelSource(), date);
  const after = await scan([s], first, modelSource({ licence: true }), date);
  assert.deepEqual(after.changes[0].differences, ['LICENSE.md']);
});

test('SMPL-X tracks all three public pages separately and retains the last complete reading', async () => {
  const s = item('smpl-x');
  assert.throws(() => validate([{ ...s, links: [...s.links].reverse() }]));
  assert.throws(() => validate([{ ...s, links: [...s.links.slice(0, 2), s.links[0] + 'download'] }]));
  const markers = ['Expressive Body Capture', 'Software Copyright License', 'SMPL-X Body Creative Commons'];
  const pages = (edit = -1, unavailable = -1) => url => {
    const i = s.links.indexOf(url);
    if (i < 0 || i === unavailable) return '<html>Please sign in</html>';
    return '<h1>SMPL-X ' + markers[i] + '</h1><p>' + 'Example document. '.repeat(25) +
      (edit === i ? 'revised' : 'original') + '</p><script>ignore()</script>';
  };
  const first = await scan([s], {}, pages(), date);
  assert.equal(first.checks[0].status, 'Baseline');
  assert.equal(Object.keys(first.records[s.id].value.pages).length, 3);
  const repeat = await scan([s], first, pages(), date);
  assert.equal(repeat.checks[0].status, 'Unchanged');
  for (const [i, label] of ['Project', 'Model licence', 'Body licence'].entries()) {
    const after = await scan([s], first, pages(i), date);
    assert.deepEqual(after.changes[0].differences, [label + ' changed']);
    const partial = await scan([s], first, pages(0, i), '2027-01-02');
    assert.equal(partial.checks[0].status, 'Unavailable');
    assert.deepEqual(partial.records, first.records);
    assert.doesNotMatch(JSON.stringify(after) + report([s], after), /Example document|undefined/);
  }
});
