// Read public metadata only. Upstream code and instructions are never executed.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { setTimeout as sleep } from 'node:timers/promises';

const api = 'https://api.github.com/repos/';
const day = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Australia/Melbourne' }).format(new Date());
const safeVersion = /^[a-zA-Z0-9][a-zA-Z0-9._+-]{0,79}$/;
const sha = /^[a-f0-9]{40}$/;
// Only these exact publisher pages can be fetched outside the GitHub API.
const publishers = new Map([
  ['sketchup-releases', [
    'https://help.sketchup.com/en/release-notes'
  ]],
  ['layout-dimensions', [
    'https://help.sketchup.com/en/layout/marking-dimensions'
  ]],
  ['sketchup-glb', [
    'https://help.sketchup.com/en/sketchup/working-gltf-files'
  ]],
  ['antigravity-mcp', [
    'https://antigravity.google/docs/mcp/',
    'https://antigravity.google/docs/mcp.md'
  ]],
  ['meshy-api', [
    'https://docs.meshy.ai/en/api/deprecations'
  ]],
  ['smpl-x', [
    'https://smpl-x.is.tue.mpg.de/',
    'https://smpl-x.is.tue.mpg.de/modellicense.html',
    'https://smpl-x.is.tue.mpg.de/bodylicense.html'
  ]],
  ['sketchup', [
    'https://help.sketchup.com/en/sketchup/controlling-visibility-tags',
    'https://help.sketchup.com/en/sketchup/creating-scenes'
  ]]
]);
const allowedPages = new Set([...publishers.values()].flat());

function requireValue(test, message) {
  if (!test) throw new Error(message);
}

export function validate(sources) {
  const ids = new Set();
  requireValue(Array.isArray(sources) && sources.length, 'Empty catalogue');
  for (const s of sources) {
    requireValue(/^[a-z0-9-]+$/.test(s.id) && !ids.has(s.id), 'Invalid or duplicate source ID');
    ids.add(s.id);
    requireValue(['P1','P2'].includes(s.priority) && s.title && s.reference && s.licenceNote, 'Missing catalogue metadata');
    requireValue(s.links.length && s.links.every(x => new URL(x).protocol === 'https:'), 'Expected HTTPS links');
    const pages = publishers.get(s.id);
    if (pages) {
      requireValue(!s.repo && s.links.length === pages.length && s.links.every((x, i) => x === pages[i]), 'Unexpected vendor URL');
    } else {
      requireValue(/^[\w-]+\/[\w.-]+$/.test(s.repo) && !s.repo.includes('..'), 'Invalid public repository');
      const paths = s.manifest ? [...s.watch, s.manifest] : s.watch;
      requireValue(paths.length && paths.every(p => /^[\w./-]+(?: [\w./-]+)*$/.test(p) && !p.includes('..') && !p.startsWith('/')), 'Invalid path');
    }
  }
}

async function get(url) {
  const github = url.startsWith(api);
  requireValue(github || allowedPages.has(url), 'Unknown destination');
  const headers = { 'User-Agent': 'LEONI-Public-Standards/1.0 (public reference check)' };
  if (github) {
    headers.Accept = 'application/vnd.github+json';
    if (process.env.GH_TOKEN) headers.Authorization = 'Bearer ' + process.env.GH_TOKEN;
  } else {
    headers.Accept = url.endsWith('.md') ? 'text/markdown, text/plain;q=0.9' : 'text/html';
    headers['Accept-Language'] = 'en-AU,en;q=0.9';
  }
  let failure = 'Request failed';
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt) await sleep(1200 * 2 ** attempt);
    try {
      const res = await fetch(url, { headers, redirect: 'error', signal: AbortSignal.timeout(20000) });
      if (github && url.endsWith('/releases/latest') && res.status === 404) return null;
      if (res.ok) {
        const body = await res.text();
        requireValue(body.length <= 12000000, 'Response too large');
        return github ? JSON.parse(body) : body;
      }
      failure = 'HTTP ' + res.status;
      if (res.status < 500 && res.status !== 429) break;
    } catch {
      failure = 'Connection or response error';
    }
  }
  throw new Error(failure);
}

function visibleText(html) {
  return html.replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|noscript|svg|template)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, ' ')
    .replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;|&#xA0;/gi, ' ')
    .replace(/\s+/g, ' ').trim();
}

function desktopReleases(html) {
  // The version list can contain duplicates, nested patch versions and older series.
  const matches = visibleText(html).matchAll(/\bSketchUp\s+Desktop\s+(20\d\d(?:\.\d+){1,3})\b/gi);
  const versions = [...new Set(Array.from(matches, m => m[1]))];
  requireValue(versions.length > 0, 'Check SketchUp release index');
  return versions.sort((a, b) => b.localeCompare(a, 'en', { numeric: true }));
}

function documentDigest(id, body) {
  let text;
  if (id === 'antigravity-mcp') {
    text = body.replace(/\r\n?/g, '\n').trim();
    requireValue(/^#\s+.*\bMCP\b/im.test(text) && /Antigravity/i.test(text) && /MCP server/i.test(text), 'Check Antigravity MCP guide');
  } else {
    const article = body.match(/<(article|main)\b[^>]*>([\s\S]*?)<\/\1\s*>/i)?.[2] ?? body;
    text = visibleText(article.replace(/<(nav|aside|footer|header)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, ' '));
    requireValue(/deprecat/i.test(text) && /retire/i.test(text) && /meshy[-\s]/i.test(text), 'Check Meshy deprecation notices');
  }
  requireValue(text.length > 300, 'Check incomplete document');
  return createHash('sha256').update(text).digest('hex');
}

// Only compare text on the three public pages. The official site also has
// separate, gated downloads. No model, customer data or account is needed.
const smplPages = [
  ['project', 'Project', /Expressive Body Capture/i],
  ['model', 'Model licence', /licen[cs]e grant|software copyright licen[cs]e/i],
  ['body', 'Body licence', /SMPL-X Body (?:Creative Commons|is licensed)/i]
];

async function smplRevisions(urls, request) {
  const pages = {};
  for (const [index, [key, label, marker]] of smplPages.entries()) {
    const text = visibleText(await request(urls[index]));
    requireValue(text.length > 300 && /SMPL-X/i.test(text) && marker.test(text),
      'Check SMPL-X ' + label);
    pages[key] = createHash('sha256').update(text).digest('hex');
  }
  return { pages };
}

export function pageDate(html) {
  // Use the publisher's revision date. Navigation and cookie-banner changes are irrelevant.
  const text = visibleText(html);
  const shown = text.match(/last\s+updated\s*:?\s*([a-z]{3,9}\s+\d{1,2},?\s+\d{4}|\d{4}-\d\d-\d\d)/i);
  const structured = html.match(/"dateModified"\s*:\s*"(\d{4}-\d\d-\d\d)/i)
    || html.match(/(?:article:modified_time|dateModified)["'][^>]*?content=["'](\d{4}-\d\d-\d\d)/i);
  const raw = shown?.[1] || structured?.[1];
  requireValue(raw, 'Update date unavailable');
  const timestamp = Date.parse(raw + ' 00:00:00 UTC');
  requireValue(Number.isFinite(timestamp), 'Invalid update date');
  return new Date(timestamp).toISOString().slice(0,10);
}

async function publicTree(repo, request) {
  const root = api + repo;
  const info = await request(root);
  requireValue(info.full_name === repo && info.private === false && !info.archived, 'Check repository identity, visibility or archive status');
  const branch = await request(root + '/branches/' + encodeURIComponent(info.default_branch));
  const commit = branch.commit.sha;
  requireValue(sha.test(commit), 'Invalid source revision');
  const data = await request(root + '/git/trees/' + commit + '?recursive=1');
  requireValue(!data.truncated && Array.isArray(data.tree), 'Incomplete source tree');
  // The glTF feed points to a legacy draft. Track the specification files directly.
  const release = repo === 'KhronosGroup/glTF' ? null : await request(root + '/releases/latest');
  if (release) requireValue(safeVersion.test(release.tag_name), 'Check release tag format');
  return { commit, paths: new Map(data.tree.map(p => [p.path, p.sha])), release: release?.tag_name ?? null };
}

async function snapshotText(repo, commit, paths, path, request) {
  const blob = await request(api + repo + '/contents/' + path + '?ref=' + commit);
  requireValue(sha.test(blob.sha) && blob.sha === paths.get(path) && blob.encoding === 'base64',
    'Check metadata revision for ' + path);
  return Buffer.from(blob.content, 'base64').toString('utf8');
}

async function observe(s, request, trees) {
  if (s.id === 'smpl-x') return smplRevisions(s.links, request);
  if (s.id === 'sketchup') {
    const tags = pageDate(await request(s.links[0]));
    const scenes = pageDate(await request(s.links[1]));
    return { tags, scenes };
  }
  if (s.id === 'sketchup-releases') {
    return { versions: desktopReleases(await request(s.links[0])) };
  }
  if (s.id === 'layout-dimensions' || s.id === 'sketchup-glb') {
    return { updated: pageDate(await request(s.links[0])) };
  }
  if (s.id === 'antigravity-mcp' || s.id === 'meshy-api') {
    // Prefer the documentation publisher's Markdown representation when available.
    return { digest: documentDigest(s.id, await request(s.links.at(-1))) };
  }
  if (!trees.has(s.repo)) trees.set(s.repo, publicTree(s.repo, request));
  const { commit, paths, release } = await trees.get(s.repo);
  const watch = {};
  for (const path of s.watch) {
    const hash = paths.get(path);
    requireValue(sha.test(hash), 'Check missing or renamed path ' + path);
    watch[path] = hash;
  }
  const result = { commit, watch, release };
  if (s.manifest) {
    const meta = JSON.parse(await snapshotText(s.repo, commit, paths, s.manifest, request));
    const kind = s.manifest === 'package.json' ? 'package' : 'plugin';
    requireValue(typeof meta.version === 'string' && safeVersion.test(meta.version), 'Check ' + kind + ' version');
    requireValue(typeof meta.license === 'string' && safeVersion.test(meta.license), 'Check ' + kind + ' licence');
    result[kind] = meta.version;
    result.licence = meta.license;
  }
  if (s.id === 'anny') {
    const notes = await snapshotText(s.repo, commit, paths, 'CHANGELOG.md', request);
    const heading = notes.match(/^##[ \t]+\[?(v?\d+\.\d+\.\d+)\]?(?=\s|$)/m);
    requireValue(heading && safeVersion.test(heading[1]), 'Check Anny changelog');
    result.changelog = heading[1];
  }
  if (s.id === 'muskemo') {
    // A new top-level licence notice should trigger a review even if the code is unchanged.
    for (const [path, hash] of paths) {
      if (/^licen[cs]e(?:\.[a-z0-9]+)?$/i.test(path)) {
        requireValue(sha.test(hash), 'Check MuSkeMo licence');
        watch[path] = hash;
      }
    }
  }
  return result;
}

export function difference(old, fresh) {
  if (!old) return [];
  const changes = [];
  for (const key of ['release', 'plugin', 'package', 'changelog', 'licence', 'tags', 'scenes', 'updated']) {
    if (old[key] !== fresh[key]) changes.push(key + ' ' + (old[key] ?? 'none') + ' → ' + (fresh[key] ?? 'none'));
  }
  if (fresh.pages) {
    for (const [key, label] of smplPages) {
      if (old.pages?.[key] !== fresh.pages[key]) changes.push(label + ' changed');
    }
  }
  if (old.digest !== fresh.digest) changes.push('Document content changed');
  if (fresh.versions && old.versions) {
    for (const v of fresh.versions) if (!old.versions.includes(v)) changes.push('Listed ' + v);
    for (const v of old.versions) if (!fresh.versions.includes(v)) changes.push('Removed ' + v);
  }
  for (const p of new Set([...Object.keys(old.watch ?? {}), ...Object.keys(fresh.watch ?? {})])) {
    if (old.watch?.[p] !== fresh.watch?.[p]) changes.push(p);
  }
  return changes;
}

const knownError = /^(HTTP \d{3}|Invalid update date|Update date unavailable|Connection or response error|Manifest revision mismatch|Incomplete source tree|Check [\w ,./-]+)$/;

export async function scan(sources, previous = {}, request = get, date = day()) {
  validate(sources);
  const trees = new Map();
  const records = {};
  const updates = [];
  const checks = [];
  for (const s of sources) {
    const old = previous.records?.[s.id];
    try {
      const current = await observe(s, request, trees);
      const differences = difference(old?.value, current);
      const status = !old ? 'Baseline' : differences.length ? 'Changed' : 'Unchanged';
      checks.push({ id: s.id, status });
      records[s.id] = { verified: date, value: current };
      if (differences.length) {
        const change = { date, id: s.id, differences };
        if (s.repo && old.value.commit !== current.commit) {
          change.compare = 'https://github.com/' + s.repo + '/compare/' + old.value.commit + '...' + current.commit;
        }
        updates.push(change);
      }
    } catch (error) {
      // Retain the entire previous observation even if only one part failed.
      if (old) records[s.id] = old;
      const reason = knownError.test(error.message) ? error.message : 'Source could not be verified';
      checks.push({ id: s.id, status: 'Unavailable', reason });
    }
  }
  const changes = [...updates, ...(previous.changes ?? [])].slice(0, 30);
  return { date, checks, records, changes };
}

export function report(sources, result) {
  const { checks, date, records, changes } = result;
  const failed = checks.filter(x => x.reason);
  const lines = [
    '# Daily standards check', '',
    '**' + date + ' · Melbourne**  |  ' + (checks.length - failed.length) + ' of ' + checks.length + ' sources verified',
    '', '[Catalogue](https://github.com/LeoniPham/leoni-public-standards) · [Run history](https://github.com/LeoniPham/leoni-public-standards/actions/workflows/daily.yml) · [Earlier reports](https://github.com/LeoniPham/leoni-public-standards/commits/main/STATUS.md)', '',
    'Changes are compared with the last successful check for each source. A change calls for review and leaves the reference version intact.', '',
    '| Source | Result | Last verified | Observed version or revision |',
    '|---|---|---|---|'
  ];
  for (const s of sources) {
    const check = checks.find(x => x.id === s.id);
    const last = records[s.id];
    const v = last?.value;
    let observed = 'Pending';
    if (v?.commit) {
      const link = '[' + v.commit.slice(0, 8) + '](https://github.com/' + s.repo + '/tree/' + v.commit + ')';
      observed = [
        s.id === 'gltf' && 'Reference ' + s.reference,
        v.plugin && 'Plugin ' + v.plugin,
        v.package && 'Package ' + v.package,
        v.changelog && 'Changelog ' + v.changelog,
        v.release && 'Release ' + v.release,
        link
      ].filter(Boolean).join(' · ');
    } else if (v?.pages) {
      observed = smplPages.map(([key, label], index) =>
        '[' + label + '](' + s.links[index] + ') ' + v.pages[key].slice(0, 12)
      ).join(' · ');
    } else if (v?.versions) {
      observed = 'Desktop ' + v.versions[0] + ' · ' + v.versions.length + ' versions listed';
    } else if (v?.updated) {
      observed = 'Updated ' + v.updated;
    } else if (v?.digest) {
      observed = 'Content ' + v.digest.slice(0, 12);
    } else if (v?.tags && v.scenes) {
      observed = 'Tags ' + v.tags + ' · Scenes ' + v.scenes;
    }
    lines.push('| [' + s.title + '](' + s.links[0] + ') | ' + check.status + ' | ' + (last?.verified ?? '—') + ' | ' + observed + ' |');
  }
  if (failed.length) {
    lines.push('', '## Checks to repeat', '', 'The table retains earlier verified values where available. These entries will be retried on the next run.', '');
    for (const f of failed) lines.push('- **' + f.id + '** — ' + f.reason);
  }
  lines.push('', '## Recent changes', '');
  if (!changes.length) lines.push('No changes detected since the first verified observations.');
  for (const item of changes) {
    const label = sources.find(s => s.id === item.id)?.title ?? item.id;
    const link = item.compare ? ' · [Compare revisions](' + item.compare + ')' : '';
    lines.push('- ' + item.date + ' · **' + label + '** — ' + item.differences.join(', ') + link);
  }
  lines.push('', 'Git revisions identify the snapshots checked. For documentation, the monitor compares the published version list, revision dates or content fingerprints. See [what triggers a review](README.md#what-triggers-a-review).', '');
  return lines.join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const read = file => JSON.parse(readFileSync(file, 'utf8'));
  const sources = read('catalogue.json');
  const before = existsSync('state.json') ? read('state.json') : {};
  const current = await scan(sources, before);
  const md = report(sources, current);
  writeFileSync('STATUS.md', md);
  writeFileSync('state.json', JSON.stringify(current, null, 2) + '\n');
  console.log(md);
  if (current.checks.some(x => x.reason)) process.exitCode = 2;
}
