// One-off comparison. Read only. Never invokes code from monitored projects.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {setTimeout as sleep} from 'node:timers/promises';
import {pathToFileURL} from 'node:url';
import {pageDate} from '../monitor.mjs';

const json = file => JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'));
const manual = json('../manual-references.json');
export const sources = json('sources.json');
const sha = s => createHash('sha256').update(s).digest('hex');
const hash = x => typeof x === 'string' && /^[a-f0-9]{40}$/.test(x);
const need = (ok, why) => { if (!ok) throw Error(why); };
const endpoint = s => 'https://api.github.com/repos/' + s.repo;
const safe = new Set();
const trees = new Set();
for (const s of sources) {
  const record = manual.find(x => x.id === s.id);
  need(record && record.links[0] === (s.repo ? 'https://github.com/' + s.repo : s.url), 'catalogue');
  if (s.mode === 'repository') {
    need(hash(s.baseline) && (!record.reference || s.baseline === record.reference), 'reference');
    const api = endpoint(s);
    [api,api + '/branches/' + s.branch,api + '/releases/latest'].forEach(u => safe.add(u));
    trees.add(api + '/git/trees/');
  } else if (s.mode === 'article') {
    need(['developers.google.com','docs.opencutlist.org'].includes(new URL(s.url).hostname), 'host');
    safe.add(s.url);
  } else need(s.mode === 'offline' && new URL(s.url).hostname === 'help.sketchup.com', 'mode');
}
need(sources.length === 19 && new Set(sources.map(s => s.id)).size === 19, 'source count');
export const allowed = url => safe.has(url) || (trees.has(url.slice(0,-40)) && hash(url.slice(-40)));
const clean = h => h.replace(/<!--[\s\S]*?-->/g,' ').replace(/<(nav|aside|header|footer|script|style|noscript|button|svg|template)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/gi,' ').replace(/\s+/g,' ').trim();
export function article(s, html) {
  need(typeof html === 'string' && /<\/html\s*>/i.test(html),'structure');
  const title = clean(html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '');
  const h1 = clean(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || '');
  need(title === clean(s.title) && h1.startsWith(s.heading), 'identity');
  const raw = html.match(/<(main|article)\b[^>]*>([\s\S]*?)<\/\1>/i)?.[2] || '';
  const content = clean(raw);
  need(content.length > 320 && !/verify you are human|checking your browser|access denied|captcha challenge|before you continue to/i.test(content),'body');
  const updated = pageDate(html.replace(/<(nav|aside|header|footer)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,' '));
  need(updated >= '2000-01-01' && updated <= new Date(Date.now()+86400000).toISOString().slice(0,10),'date');
  return {updated, digest: sha(content)};
}
export async function repository(s, get) {
  const api = endpoint(s);
  const p = await get(api);
  need(p.full_name === s.repo && p.private === false && p.archived === false && p.disabled === false && p.default_branch === s.branch, 'repository');
  const b = await get(api + '/branches/' + s.branch);
  const commit = b.commit?.sha, root = b.commit?.commit?.tree?.sha;
  need(b.name === s.branch && hash(commit) && hash(root), 'revision');
  const t = await get(api + '/git/trees/' + root);
  need(t.sha === root && t.truncated === false && Array.isArray(t.tree), 'tree');
  const watch = {};
  for (const path of s.watch) {
    const matches = t.tree.filter(x => x.path === path);
    const kind = ['src','docs','examples','optuna','lm_eval'].includes(path) ? 'tree' : 'blob';
    need(matches.length === 1 && matches[0].type === kind && hash(matches[0].sha), 'path');
    watch[path] = matches[0].sha;
  }
  const files = t.tree.filter(x => /^(licen[cs]e|notice|copying)/i.test(x.path)).map(x => x.sha);
  need(files.every(hash),'rights');
  const rel = await get(api + '/releases/latest');
  need(rel === null || (rel.draft === false && rel.prerelease === false && /^[a-zA-Z0-9_+./-]{1,100}$/.test(rel.tag_name)), 'tag');
  return {commit, root, watch, release:rel?.tag_name ?? null, rights:files.sort()};
}
export async function request(url, client=fetch) {
  need(allowed(url), 'blocked destination');
  const api = url.startsWith('https://api.github.com/');
  const headers = {'User-Agent':'Public-reference-trial/1.0',Accept:api?'application/vnd.github+json':'text/html','Accept-Language':'en-AU,en;q=0.9'};
  if (api && process.env.GITHUB_ACTIONS === 'true' && process.env.READ_TOKEN) headers.Authorization = 'Bearer ' + process.env.READ_TOKEN;
  const r = await client(url,{redirect:'error',credentials:'omit',headers,signal:AbortSignal.timeout(11000)});
  if (api && r.status === 404 && url.endsWith('/releases/latest')) return null;
  need(r.status === 200,'HTTP ' + r.status);
  need(r.headers.get('content-type')?.includes(api?'json':'text/html'),'media');
  let size=0;
  const blocks=[];
  for await(const block of r.body) {
    size += block.length;
    need(size<=5000000,'length');
    blocks.push(block);
  }
  const raw=Buffer.concat(blocks).toString('utf8');
  return api ? JSON.parse(raw) : raw;
}
export function compare(last, value) {
  // A moving repository head alone is evidence, not a scoped change.
  const fields = last ? Object.keys(value).filter(k => !['commit','root'].includes(k) && JSON.stringify(last[k]) !== JSON.stringify(value[k])) : [];
  return {status:!last ? 'Baseline' : fields.length ? 'Changed' : 'Unchanged',fields,value};
}
export async function observe(s, last, get=request) {
  if (s.mode === 'offline') return {status:'Permission review',value:last ?? null};
  try {
    const value = s.repo ? await repository(s,get) : article(s,await get(s.url));
    return {...compare(last,value), matchesRevision:(value.commit ?? value.updated) === s.baseline};
  } catch (e) {
    const reason = /^(?:HTTP \d{3}|host hold|time limit|identity|structure|body|date|tree|path|revision|tag|rights|repository|media|length|Update date unavailable|Invalid update date)$/.test(e.message) ? e.message : 'read failed';
    return {status:'Unavailable',reason,value:last ?? null};
  }
}
async function trial() {
  const last = new Map(), held = new Set();
  let valid = 0;
  for (const round of [1,2]) {
    if(round === 2) await sleep(30000);
    const start = Date.now();
    for(const s of sources) {
      const host = s.repo ? 'api.github.com' : new URL(s.url).host;
      const get = async url => {
        need(!held.has(host),'host hold');
        need(Date.now()-start < 125000,'time limit');
        await sleep(s.repo ? 400 : 1800);
        return request(url);
      };
      const before = Date.now();
      const result = await observe(s,last.get(s.id),get);
      if(/^HTTP (403|429)/.test(result.reason)) held.add(host);
      if(result.status !== 'Unavailable' && result.status !== 'Permission review') {
        last.set(s.id,result.value);
        valid++;
      }
      console.log('OBS '+JSON.stringify({round,id:s.id,start:new Date(before).toISOString(),ms:Date.now()-before,...result}));
    }
    console.log('ROUND '+JSON.stringify({round,ms:Date.now()-start}));
  }
  console.log('VERIFIED '+valid+' / 26 allowed live observations');
  if (valid !== 26) process.exitCode=2;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await trial();
