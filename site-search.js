// Search uses the same editable content as the portfolio; no external service is needed.
(()=>{
 const input=document.querySelector('#site-search');
 const results=document.querySelector('#site-search-results');
 const params=new URLSearchParams(location.search);
 const query=(params.get('q')||'').trim();
 if(results&&input)input.value=query;
 if(!results)return;
 const data=JSON.parse(document.querySelector('#portfolio-content').textContent);
 const page=(name)=>name+'.html?v=nav-20261203-4';
 const entries=[
  {title:'About Jacob',url:page('about'),category:'About',text:['education biography background',data.name,data.intro,data.education,data.location].filter(Boolean).join(' ')},
  {title:'Skills & tools',url:page('skills'),category:'Skills',text:[data.languages,...(data.skills||[]),data.highlights].filter(Boolean).join(' ')},
  {title:'Resume',url:page('resume'),category:'Resume',text:[data.education,data.languages,...(data.skills||[]),data.highlights,...(data.projects||[]).map(p=>[p.title,p.role,p.resumeSummary||p.summary,p.institution,p.year].join(' '))].join(' ')},
  {title:'Contact Jacob',url:page('contact'),category:'Contact',text:[data.email,data.linkedin,data.location,'email get in touch connect'].filter(Boolean).join(' ')},
  ...(data.projects||[]).map(p=>({title:p.title,url:page('projects')+'&project='+encodeURIComponent(p.title.toLowerCase().replace(/[^a-z0-9]+/g,'-')),category:'Project',text:[p.category,p.role,p.tools,p.institution,p.summary,p.problem,p.approach,p.outcome,p.awardTitle,p.awardEvent,p.year].filter(Boolean).join(' ')}))
 ];
 const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const terms=normalize(query).split(/\s+/).filter(Boolean);
 const matches=entries.filter(e=>terms.every(t=>normalize(e.title+' '+e.category+' '+e.text).includes(t))).sort((a,b)=>{
  const score=e=>terms.reduce((n,t)=>n+(normalize(e.title).includes(t)?3:0)+(normalize(e.category).includes(t)?1:0),0);
  return score(b)-score(a);
 });
 const status=document.querySelector('#site-search-status');
 status.textContent=query?matches.length+' '+(matches.length===1?'result':'results')+' for “'+query+'”':'Browse pages and projects, or enter a search above.';
 document.querySelector('#site-search-empty').hidden=matches.length>0;
 for(const entry of matches){
  const article=document.createElement('article');article.className='site-search-result';
  const category=document.createElement('p');category.className='section-kicker';category.textContent=entry.category;
  const heading=document.createElement('h2');const a=document.createElement('a');a.href=entry.url;a.textContent=entry.title;heading.append(a);
  const snippet=document.createElement('p');const text=entry.text.replace(/\s+/g,' ');const position=terms.length?normalize(text).indexOf(terms[0]):-1;const start=Math.max(0,position-55);snippet.textContent=(start?'…':'')+text.slice(start,start+220)+(text.length>start+220?'…':'');
  article.append(category,heading,snippet);results.append(article);
 }
})();
