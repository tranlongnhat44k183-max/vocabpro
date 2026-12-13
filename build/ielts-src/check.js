const f=process.argv.slice(2);
for(const x of f){ for(const r of require(require('path').resolve(x))){
  const w=r.paras.reduce((s,p)=>s+p[0].split(/\s+/).length,0);
  const nq=r.q.reduce((s,g)=>s+g.items.length,0);
  let bad=[]; r.q.forEach(g=>{ if(g.type==='headings'){ const used=g.items.map(i=>i.a); if(new Set(used).size!==used.length) bad.push('dup heading'); g.items.forEach(i=>{if(!g.opts[i.a]||!r.paras[i.p]) bad.push('idx')}) } else g.items.forEach(i=>{ const ok=g.type==='tfng'?['TRUE','FALSE','NOT GIVEN']:g.type==='ynng'?['YES','NO','NOT GIVEN']:null; if(ok&&!ok.includes(i.a)) bad.push('ans '+i.a); if(g.type==='mcq'&&!(i.o&&i.o[i.a])) bad.push('mcq') }) });
  r.paras.forEach((p,i)=>{if(p.length!==2||!p[1]) bad.push('vi missing '+i)});
  console.log(`T${r.test}P${r.p} ${w}w ${r.paras.length}para ${nq}q ${bad.join(',')} | ${r.title}`);
}}
