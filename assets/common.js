(function(){
const TOPICS={AP:{n:'Aktywa pieniężne',h:'aktywa'},RZ:{n:'Rozrachunki',h:'rozrachunki'},OB:{n:'Obrót materiałowy i towarowy',h:'obrot'},ST:{n:'Środki trwałe',h:'srodki'}};
const KEYS=Object.keys(TOPICS);
function num(s){s=String(s||'').replace(/zł|%/gi,'').replace(/[\s ]/g,'');if(!s)return null;
 if(s.includes(',')&&s.includes('.'))s=s.replace(/\./g,'').replace(',','.');else if(s.includes(','))s=s.replace(',','.');else if(/^\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');
 const n=Number(s);return isNaN(n)?NaN:n}
function norm(s){return String(s||'').toLowerCase().replace(/[\s ]/g,'').replace(/[–—]/g,'-')}
const store={get(k){try{return JSON.parse(localStorage.getItem('k1:'+k))}catch(e){return null}},
 set(k,v){try{localStorage.setItem('k1:'+k,JSON.stringify(v))}catch(e){}}};
const tag=t=>`<span class="tag t-${t}">${TOPICS[t].n}</span>`;
const fmt=x=>x.toLocaleString('pl-PL',{minimumFractionDigits:x%1?2:0,maximumFractionDigits:2});
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function topicFromHash(){const h=decodeURIComponent(location.hash.slice(1));return KEYS.find(k=>TOPICS[k].h===h)||'all'}
function chips(el,items,active,onPick){
 const all=items.length;
 el.innerHTML=`<button type="button" class="chip" data-t="all" aria-pressed="${active==='all'}">Wszystkie <b>${all}</b></button>`+
  KEYS.map(k=>`<button type="button" class="chip" data-t="${k}" aria-pressed="${active===k}">${TOPICS[k].n} <b>${items.filter(x=>x.t===k).length}</b></button>`).join('');
 el.onclick=e=>{const b=e.target.closest('.chip');if(!b)return;const t=b.dataset.t;
  history.replaceState(null,'',t==='all'?location.pathname:'#'+TOPICS[t].h);onPick(t);
  el.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',c.dataset.t===t))}}
function meters(byTopic){return KEYS.filter(k=>byTopic[k]&&byTopic[k].n).map(k=>{const r=byTopic[k],p=Math.round(r.s/r.n*100);
 return `<div class="meter"><span>${TOPICS[k].n}</span><div class="track"><div class="fill" style="width:${p}%"></div></div><span class="v">${r.s}/${r.n}</span></div>`}).join('')}
function when(ts){try{return new Date(ts).toLocaleString('pl-PL',{day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'})}catch(e){return ''}}
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true});
window.K1={TOPICS,KEYS,num,norm,store,tag,fmt,shuffle,topicFromHash,chips,meters,when};
})();
