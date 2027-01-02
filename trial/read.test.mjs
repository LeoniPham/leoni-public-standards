import {test} from 'node:test';
import assert from 'node:assert/strict';
import {sources,article,compare,observe,request,allowed} from './read.mjs';
const A = 'a'.repeat(40), B = 'b'.repeat(40);
const page = s => '<html><title>'+s.title+'</title><nav>Menu</nav><main><h1>'+s.heading+'</h1><p>'+'Fictional example. '.repeat(25)+'</p><p>Last updated: '+s.baseline+'</p></main></html>';
function api(s, change) {
  const root = ['noise','edit','rights'].includes(change) ? B : A;
  return async url => {
    assert.ok(allowed(url));
    if (url.endsWith('/'+s.repo)) return {full_name:change==='owner'?'unknown':s.repo,private:false,archived:false,disabled:false,default_branch:s.branch};
    if (url.includes('/branches/')) return {name:s.branch,commit:{sha:root===B ? B : s.baseline,commit:{tree:{sha:root}}}};
    if (url.includes('/git/trees/')) {
      const tree=s.watch.map(path=>({path,type:['src','examples','docs','lm_eval','optuna'].includes(path)?'tree':'blob',sha:path==='README.md' && change==='edit'?B:A}));
      if(change==='missing') tree.shift();
      if(change==='noise') tree.push({path:'other',type:'blob',sha:B});
      if(change==='rights') tree.push({path:'NOTICE.extra',type:'blob',sha:B});
      return {sha:root,truncated:change==='partial',tree};
    }
    return change==='release'?{tag_name:'v2.0.0',draft:false,prerelease:false}:null;
  };
}
for (const s of sources) test('controlled comparison '+s.id,async () => {
  const restricted = s.mode==='offline';
  const x = restricted ? {...s,mode:'article'} : s;
  const fixture = flag => s.repo ? api(s,flag) : async () => {
    const html=page(s);
    return ({edit:html.replace('Fictional','Revised'),noise:html.replace('Menu','New navigation'),owner:html.replace(s.title,'Other page'),missing:html.replace('Last updated','unknown'),partial:html.slice(0,-9),challenge:html.replace('Fictional','Access denied')})[flag] ?? html;
  };
  const a = await observe(x,null,fixture());
  assert.equal(a.status,'Baseline');
  assert.equal(a.matchesRevision,true);
  const run = f => observe(x,a.value,fixture(f));
  assert.equal((await run()).status,'Unchanged');
  assert.equal((await run('noise')).status,'Unchanged');
  assert.equal((await run('edit')).status,'Changed');
  for (const f of ['owner','missing','partial',...(s.repo?[]:['challenge'])]) {
    const fail=await run(f);
    assert.equal(fail.status,'Unavailable');
    assert.deepEqual(fail.value,a.value);
  }
  if (s.repo) {
    assert.equal((await run('noise')).value.commit,B);
    assert.equal((await run('noise')).value.root,B);
    assert.deepEqual((await run('edit')).fields,['watch']);
    assert.deepEqual((await run('release')).fields,['release']);
    assert.deepEqual((await run('rights')).fields,['rights']);
  } else {
    assert.ok(compare(a.value,article(s,page(s).replace(s.baseline,'2024-01-01'))).fields.includes('updated'));
  }
  const failed=await observe(x,a.value,async () => {throw Error('HTTP 403')});
  assert.equal(failed.status,'Unavailable');
  assert.deepEqual(failed.value,a.value);
  assert.equal((await observe(x,failed.value,fixture())).status,'Unchanged');
  if (restricted) {
    let calls=0;
    const held=await observe(s,a.value,async () => { calls++; });
    assert.equal(calls,0);
    assert.equal(held.status,'Permission review');
    assert.equal(allowed(s.url),false);
  }
});
test('restricted destinations and credentials', async () => {
  for(const u of ['https://example.org/','http://developers.google.com/','https://api.github.com/repos/unknown','https://api.github.com/repos/optuna/optuna/git/trees/'+A+'?other']) {
    await assert.rejects(request(u,()=>assert.fail()),/blocked destination/);
  }
  await request(sources[0].url,async (url,opts) => {
    assert.equal(opts.redirect,'error');
    assert.equal(opts.credentials,'omit');
    assert.equal(opts.headers.Authorization,undefined);
    return new Response('sample',{headers:{'content-type':'text/html'}});
  });
  await assert.rejects(request(sources[0].url,async()=>new Response('partial',{status:206})),/HTTP 206/);
});
