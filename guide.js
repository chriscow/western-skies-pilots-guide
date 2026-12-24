'use strict';

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const num = value => Math.round(value).toLocaleString('en-US');
const cash = value => (value < 0 ? '−$' : '$') + num(Math.abs(value));
const symbols = {
  menu:'M3 6h18M3 12h18M3 18h18',
  search:'M17 10.5a6.8 6.8 0 1 1-13.6 0 6.8 6.8 0 1 1 13.6 0M15 15l6 6',
  moon:'M21 14A9 9 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z',
  sun:'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1',
  out:'M14 4h6v6M20 4 10 14M10 5H4v15h15v-6',
  arrow:'M3 12h17m-6-6 6 6-6 6',
  go:'m9 6 6 6-6 6',
  home:'m3 10 9-7 9 7v10H3ZM10 20v-7h4v7',
  plane:'M20 3c-1-1-3 0-4 1l-4 4-8-1-2 2 7 4-3 4-3-.2-1 1 4 2 2 3 1-1-.3-3 4-3 4 6 2-2-1-8 4-5q2-3-2-4Z',
  compass:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM17 7l-3 7-7 3 3-7Z',
  chart:'M3 4v16h18M6 15l5-6 4 3 6-8m-5 0h5v5',
  badge:'M18 9a6 6 0 1 1-12 0 6 6 0 1 1 12 0ZM8 14l-2 7 6-3 6 3-2-7',
  people:'M13 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM2 20v-1a6 5 0 0 1 6-5h3a6 5 0 0 1 6 5v1M17 5a3.5 3.5 0 0 1 0 6.5M19 15q3 1 3 5',
  hangar:'M2 20V9l10-6 10 6v11H2ZM6 20v-9h12v9M6 14h12M6 17h12',
  network:'M6 7a2 2 0 1 0-4 0 2 2 0 1 0 4 0M21 5a2 2 0 1 0-4 0 2 2 0 1 0 4 0M14 18a3 3 0 1 0-6 0 3 3 0 1 0 6 0M5 9l4.5 6.5M18 7l-5.5 8.5M6 6.7l11-1.5',
  wallet:'M19 8V4l-14 2Q3 6 3 8v10q0 2 2 2h15V8H3M20 12h-5v4h5',
  flag:'M5 22V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0',
  list:'M3 4h18v16H3zM3 9h18M3 14.5h18M9 9v11',
  calc:'M5 2h14v20H5ZM8 6h8v3H8ZM8 13h.1M12 13h.1M16 13h.1M8 17h.1M12 17h.1M16 17h.1',
  map:'m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2Zm6-2v16m6-14v16',
  log:'M5 3h15v18H5zM3 7h4M3 12h4M3 17h4M11 8h5M11 12h5',
  book:'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1Zm0 0v15',
};
const icon = name => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+symbols[name]+'"/></svg>';

const chapters = $$('article');
const nav = $('#nav');
let group;
for (const page of chapters) {
  const {title, group: current, icon: symbol} = page.dataset;
  if (current !== group) {
    nav.insertAdjacentHTML('beforeend','<div class="label">'+current+'</div>');
    group = current;
  }
  nav.insertAdjacentHTML('beforeend','<a href="#'+page.id+'">'+icon(symbol)+title+'</a>');
  if (!current) continue;
  const local = [...page.querySelectorAll('h3')];
  page.insertAdjacentHTML('afterbegin','<div class="crumb"><a href="#overview">Overview</a>'+icon('go')+current+'</div>');
  if (local.length > 1) {
    const links = local.map(h => '<a href="#'+h.id+'">'+(h.dataset.short || h.textContent)+'</a>').join('');
    page.querySelector('h3').insertAdjacentHTML('beforebegin','<nav class="jump" aria-label="On this page">'+links+'</nav>');
  }
  const next = chapters[chapters.indexOf(page)+1] || chapters[0];
  page.insertAdjacentHTML('beforeend','<a class="next" href="#'+next.id+'">Next · '+next.dataset.title+icon('arrow')+'</a>');
}
$$('i[data-icon],button[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
$$('.planes a:not(:last-child)').forEach(el=>el.insertAdjacentHTML('beforeend','<i>'+icon('go')+'</i>'));
$$('a[href^="https:"]').forEach(a=>{a.target='_blank'; a.rel='noopener noreferrer';});
function menu(open) {
  document.body.classList.toggle('show-menu',open);
  $('#menu').setAttribute('aria-expanded', String(open));
  $('#menu').setAttribute('aria-label',open?'Close navigation':'Open navigation');
  $('#contents').inert = matchMedia('(max-width: 880px)').matches && !open;
}
$('#menu').onclick = () => menu(!document.body.classList.contains('show-menu'));
$('.shade').onclick = () => menu(false);
matchMedia('(max-width: 880px)').addEventListener('change',()=>menu(false));
function theme(dark) {
  document.documentElement.classList.toggle('dark',dark);
  $('#theme').innerHTML = icon(dark?'sun':'moon');
  $('#theme').setAttribute('aria-label',dark?'Use light theme':'Use dark theme');
  try {localStorage.setItem('western-skies-theme',dark?'dark':'light');} catch {}
}
$('#theme').onclick=()=>theme(!document.documentElement.classList.contains('dark'));
try {theme(localStorage.getItem('western-skies-theme')==='dark');} catch {}

function showPage() {
  const dest = document.getElementById(location.hash.slice(1));
  const page = dest?.closest('article') || chapters[0];
  chapters.forEach(p=>p.hidden=p!==page);
  $$('#nav a').forEach(a=>{
    if (a.hash === '#'+page.id) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  document.title=(page.id==='overview'?'':page.dataset.title+' · ')+'Western Skies Pilot’s Guide · Pocket Pilots';
  menu(false);
  $('#content').focus({preventScroll:true});
  if (dest?.matches('h3, #glossary dt')) dest.scrollIntoView();
  else window.scrollTo(0,0);
}
window.addEventListener('hashchange',showPage);
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  if (a.hash==='#content') {
    e.preventDefault();
    $('#content').focus();
  } else if (a.hash===location.hash) {
    e.preventDefault();
    showPage();
  }
});

function wrapTables() {
  $$('table').forEach(t=>{
    let wrap = t.parentNode;
    if (!wrap.classList.contains('scroll')) {
      wrap = document.createElement('div');
      wrap.className='scroll';
      t.replaceWith(wrap);
      wrap.append(t);
    }
    wrap.tabIndex=0;
  });
}
const filters=$('#filters');
const fares={
  25: {1:1400,3:1920,9:2930,36:5650},
  50: {1:1900,3:2610,9:3980,36:7670},
  100:{1:2900,3:3980,9:6080,36:11700}
};
const runways=new Map();
for (const row of $$('#fields tr[data-airport]')){
  const code=row.dataset.airport;
  runways.set(code, Number(row.cells[1].textContent.replace(/,/g,'')));
  filters.elements.airport.add(new Option(row.cells[0].textContent,code));
}
// Replay the same landings for each model. This is only a runway comparison,
// independent of the hypothetical passenger trip selected in the form.
const sampleLengths=sample.map(r=>Math.min(runways.get(r.from),runways.get(r.to)));
const coverage=new Map(fleet.map(p=>[p.id,sampleLengths.filter(ft=>ft>=p.runway).length]));
for (const link of $$('a[data-example]')){
  link.addEventListener('click',()=>{
    const f=filters.elements;
    filters.reset();
    f.airport.value=link.dataset.example;
    f.strip.value=runways.get(f.airport.value);
    f.distance.value='25';
    f.load.value='3';
    f.earner.value='company';
    f.sort.value='rate';
    drawFleet();
  });
}
function drawFleet(){
  const f=filters.elements;
  const seats=Number(f.load.value);
  const distance=f.distance.value;
  const fare=fares[distance][seats]||0;
  const sorting=f.sort.value;
  const view=f.earner.value;
  const trip=p=>p.trips[distance];
  const share=Math.round(fare*.30);
  const net=p=>view==='pilot' ? fare-share : (view==='company' ? share : fare)-trip(p).cost;
  const rate=p=>net(p)*60/trip(p).minutes;
  const fits=p=>p.name.toLowerCase().includes(f.model.value.trim().toLowerCase()) &&
    (!f.strip.value || p.runway<=f.strip.valueAsNumber) &&
    (!f.budget.value || p.price<=f.budget.valueAsNumber) &&
    (!f.twin.checked || p.engine.startsWith('Twin')) &&
    (!f.sar.checked || (p.seats<=60 && !p.engine.includes('jet'))) && p.seats>=seats;
  const rows=fleet.filter(fits).sort((a,b)=>sorting==='rate'?rate(b)-rate(a):
    (a[sorting]-b[sorting]) * (['price','runway'].includes(sorting)?1:-1));
  const basis={owner:'Owner pays costs',company:'Western Sky gets '+cash(share)+' before costs',pilot:'Pilot keeps 70% before fees'};
  $('#fleet-count').textContent=rows.length+' of '+fleet.length+' planes · '+distance+' nm · '+
    (fare?cash(fare)+' fare · '+basis[view]:'Choose a passenger count to compare earnings.');
  $('#catalog tbody').innerHTML=rows.map(p=>'<tr><td><a target="_blank" rel="noopener noreferrer" href="https://pilots.nimblebit.com/wiki/plane-'+p.id+'.html">'+p.name+'</a><small>'+p.engine+'</small></td>'+
    [p.license,cash(p.price),fare?cash(net(p)):'',fare?cash(rate(p)):'',coverage.get(p.id)+'/'+sample.length,trip(p).minutes,cash(trip(p).cost),num(p.runway),p.seats,num(p.cargo),p.speed,num(p.range)].map(s=>'<td>'+s+'</td>').join('')+'</tr>').join('') ||
    '<tr><td colspan="13">No aircraft match these filters. Reset them or try a smaller passenger group.</td></tr>';
}
filters.oninput=e=>{
  const f=filters.elements;
  if(e.target===f.airport) f.strip.value=runways.get(f.airport.value)??'';
  if(e.target===f.strip) f.airport.value='';
  if(e.target===f.earner && !Number(f.load.value)) f.load.value='3';
  if (!Number(f.load.value) && f.sort.value==='rate'){
    if (e.target===f.sort) f.load.value='3';
    else f.sort.value='price';
  }
  drawFleet();
};
filters.onreset=()=>setTimeout(drawFleet,0);
filters.onsubmit=e=>e.preventDefault();

function study(){
  const rows=[...new Set(sample.map(r=>r.type))].map(type=>{
    const jobs=sample.filter(r=>r.type===type);
    const total=key=>jobs.reduce((n,r)=>n+r[key],0);
    return {type,count:jobs.length,minutes:total('minutes'),pilot:total('pilot'),share:total('share'),rate:total('pilot')*60/total('minutes')};
  }).sort((a,b)=>b.rate-a.rate);
  const table=(titles,data)=>'<table><thead><tr>'+titles.map(t=>'<th>'+t+'</th>').join('')+'</tr></thead><tbody>'+
    data.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
  $('#study-summary').innerHTML=table(['Job','Flights','Minutes','Pilot pay','Company share','Pilot pay per hour'],rows.map(r=>[
    r.type,r.count,r.minutes,cash(r.pilot),cash(r.share),'<b>'+cash(r.rate)+'</b><div class="rate" style="width:'+r.rate/rows[0].rate*100+'%"></div>']));
  $('#receipts').innerHTML=table(['Flight','From','To','Job','Minutes on clock','Pilot pay','Company share'],sample.map((r,i)=>[i+1,r.from,r.to,r.type,r.minutes,cash(r.pilot),cash(r.share)]));
}

// Index each subsection separately, so a search lands on the relevant paragraph.
const index=[];
for (const p of chapters){
  let item={id:p.id,title:p.dataset.title,context:p.dataset.group||'Field guide',body:''};
  index.push(item);
  for(const node of p.children){
    if(node.matches('h3')){
      item={id:node.id,title:node.textContent,context:p.dataset.title,body:''};
      index.push(item);
    }else if(node.matches('#glossary dl')){
      for(const term of node.querySelectorAll('dt')){
        index.push({id:term.id,title:term.textContent,context:p.dataset.title,body:term.nextElementSibling.textContent});
      }
    }else if(!node.matches('nav,.refs,.next,.crumb')) item.body+=' '+node.textContent;
  }
}
for (const p of fleet) index.push({id:'fleet',title:p.name,context:'Aircraft explorer',body:p.engine+' '+p.license,model:p.name});
const dialog=$('#search'), query=$('#term'), results=$('#results');
function search(){
  const q=query.value.toLowerCase().trim();
  const hits=index.map(item=>{
    const t=item.title.toLowerCase(), b=item.body.toLowerCase();
    const score=q?q.split(/\s+/).reduce((s,w)=>s+(t.includes(w)?5:b.includes(w)?1:-100),0)
      : ['start','first-job','glossary','spending','materials','outstations','buy','jobs','member','fleet'].includes(item.id)&&!item.model&&item.context!=='Aircraft explorer'?1:0;
    return {...item,score};
  }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,10);
  results.replaceChildren();
  for(const h of hits){
    const a=document.createElement('a');
    a.href='#'+h.id;
    a.innerHTML='<strong>'+h.title+'</strong><span>'+h.context+'</span>';
    a.onclick=()=>{
      dialog.close();
      if(h.model){
        filters.reset();
        filters.elements.model.value=h.model;
        drawFleet();
      }
    };
    results.append(a);
  }
  if(!hits.length) results.textContent='No matching topics. Try Puffin, fees or gates.';
}
query.oninput=search;
$('#open-search').onclick=()=>{
  menu(false); query.value=''; search(); dialog.showModal(); query.focus();
};
$('#close-search').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close();};
dialog.onkeydown=e=>{
  const links=$$('#results a');
  if(e.key==='Enter' && e.target===query) links[0]?.click();
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
    e.preventDefault();
    const i=links.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1);
    (links[i]||query).focus();
  }
};
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!dialog.open)menu(false);
  if(dialog.open||e.target.matches('input,select,textarea'))return;
  if(e.key==='/'||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k')){
    e.preventDefault(); $('#open-search').click();
  }
});
study();
drawFleet();
wrapTables();
showPage();
