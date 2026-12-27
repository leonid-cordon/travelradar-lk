// Страница остаётся читаемой без сценария. Сайт сам загружает шапку, рубрики и тему.
(() => {
'use strict';
if (document.body.dataset.design !== 'journal-v2') return;
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),root=document.documentElement;
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let sections=[],lastIndex=-2,scheduled=false;
function symbol(id,size){
 const ns='http://www.w3.org/2000/svg';
 const svg=document.createElementNS(ns,'svg'),use=document.createElementNS(ns,'use');
 svg.setAttribute('class','symbol');svg.setAttribute('aria-hidden','true');
 for(const attr of ['width','height'])svg.setAttribute(attr,String(size));
 use.setAttribute('href','#i-'+id);svg.append(use);return svg;
}
// Общая шапка приходит асинхронно и при смене темы заново пишет эмодзи.
// Сохраняем её кнопку, доступное имя, обработчик и запись выбора в localStorage.
function themeIcon(){
 const toggle=$('#site-header #themeToggle');
 if(!toggle)return;
 const icon=root.dataset.theme==='light'?'moon':'sun';
 if(toggle.querySelector('use')?.getAttribute('href')!=='#i-'+icon)
  toggle.replaceChildren(symbol(icon,22));
}
const headerObserver=new MutationObserver(themeIcon);
headerObserver.observe($('#site-header'),{childList:true,subtree:true});
headerObserver.observe(root,{attributes:true,attributeFilter:['data-theme']});
themeIcon();
function navigate(id,smooth=true){
 if(id==='top')$('.rail').scrollTop=0;
 const el=document.getElementById(id);
 if(!el)return;
 $('.compact details').open=false;
 const gap=headerHeight()+$('.compact').offsetHeight+20;
 window.scrollTo({top:id==='top'?0:scrollY+el.getBoundingClientRect().top-gap,behavior:smooth&&!motion.matches?'smooth':'instant'});
 if(id==='top')$('.brand')?.focus({preventScroll:true});
 else{el.setAttribute('tabindex','-1');el.focus({preventScroll:true})}
}
function sectionCount(n){
 const form=new Intl.PluralRules(root.lang).select(n);
 const endings=T({one:'раздел',few:'раздела',many:'разделов'},{one:'section',other:'sections'},{one:'розділ',few:'розділи',many:'розділів'});
 return n+' '+(endings[form]||endings.other);
}
function update(){

 scheduled=false;
 const active=sections.indexOf(readingSection());
 const end=$('article').getBoundingClientRect().bottom+scrollY;
 const start=$('article').getBoundingClientRect().top+scrollY;
 const progress=Math.max(0,Math.min(1,(scrollY+innerHeight-start)/Math.max(1,end-start)));
 $('#track i').style.transform='scaleX('+(scrollY>10?progress:0)+')';
 $('.round').classList.toggle('show',scrollY>innerHeight*.68);
 if(lastIndex===active)return;
 lastIndex=active;
 const links=all('.rail nav a');
 for(const a of all('.rail nav a,.compact nav a')){
  if(a.hash==='#'+sections[active]?.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
 }
 $('.where').textContent=active<0?sectionCount(sections.length):links[active].textContent.replace(/^(\d\d)\s*/,'$1  /  ');
 const rail=$('.rail');
 if(active>=0&&rail.clientHeight>0){
 const a=links[active];if(a.offsetTop<rail.scrollTop||a.offsetTop+a.offsetHeight>rail.scrollTop+rail.clientHeight)rail.scrollTop=Math.max(0,a.offsetTop-rail.clientHeight/2)
 }
}
function queue(){if(!scheduled){scheduled=true;requestAnimationFrame(update)}}
function edges(){
 const s=$('.strips');s.classList.toggle('left-edge',s.scrollLeft>2);s.classList.toggle('last-edge',s.scrollLeft+s.clientWidth>=s.scrollWidth-2)
}
const lang=root.lang==='uk'?'ua':root.lang;
const T=(...v)=>v[['ru','en','ua'].indexOf(lang)];
const make=(tag,cls,txt)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(txt)el.textContent=txt;return el};
const restoreTables=new WeakMap();
function setUpTables(){
 for(const el of all('.bc-unit'))if(el.textContent.trim()==='%')el.classList.add('percent');
 for(const table of all('article .table-wrap[data-matrix]')){
 const tools=make('div','table-tools'), msg=make('span'),toggle=make('button'),sm=matchMedia('(max-width:820px)');
 table.before(tools);tools.append(msg,toggle);
 function display(cards){
  table.dataset.view=cards?'cards':'wide';
  msg.textContent=cards?T('По одной строке','One row at a time','По одному рядку'):T('Сравнение по столбцам · прокрутка вправо →','Compare columns · scroll right →','Порівняння за стовпцями · гортайте →');
  toggle.textContent=cards?T('Вся таблица','View table','Уся таблиця'):T('По карточкам','Read as cards','Картками');
  table.tabIndex=cards?-1:0;table.scrollLeft=0;if(!cards&&table.scrollWidth<=table.clientWidth+1)msg.textContent=T('Сравнение по столбцам','Compare columns','Порівняння за стовпцями');
 }
 restoreTables.set(table,display);
 toggle.onclick=()=>display(table.dataset.view!=='cards');display(sm.matches);
 sm.onchange=()=>{if(table.isConnected)display(sm.matches)};
 }
}
let restoreDay;
function initWeek(){
 const block=$('article .days22');if(!block)return;
 const panels=[...block.children],area=make('div','day-pages'),strip=make('nav','day-index'),head=make('div','day-controls'),expand=make('button'),caption=make('span','eyeline'),bottom=make('div','day-move'),prev=make('button','',T('← Назад','← Back','← Назад')),next=make('button');
 strip.setAttribute('aria-label',T('Дни маршрута','Itinerary days','Дні маршруту'));caption.setAttribute('aria-live','polite');block.replaceChildren(head,strip,area);head.append(caption,expand);bottom.append(prev,next);
 let current=0,both=false;
 function choose(i,manual=false){
 current=i;
 panels.forEach((p,j)=>{p.hidden=!both&&i!==j;strip.children[j].setAttribute('aria-pressed',i===j)});
 caption.textContent=both?T('Вся неделя','Full week','Увесь тиждень'):i===7?T('Запасной вариант','Spare day','Запасний варіант'):T('День ','Day ','День ')+(i+1)+T(' из 7',' of 7',' із 7');
 prev.disabled=i===0;next.textContent=i===7?T('К первому дню ↑','First day ↑','До першого дня ↑'):i===6?T('Если есть время →','Spare day →','Якщо є час →'):T('Далее →','Next →','Далі →');
 if(manual){
  history.replaceState(null,'','#'+panels[i].id);
  if(block.getBoundingClientRect().top<parseFloat(getComputedStyle(root).scrollPaddingTop)||innerWidth<=820)block.scrollIntoView({block:'start'});
 }
 }
 panels.forEach((p,j)=>{
  p.querySelector('.scenario-tag').textContent=j===7?T('Запасной вариант','Spare day','Запасний варіант'):T('День ','Day ','День ')+(j+1);
  p.id=j===7?'spare-day':'day-'+(j+1);area.append(p);
  const name=p.querySelector('h3').textContent,b=make('button');b.setAttribute('aria-label',(j===7?'+':j+1)+' · '+name);b.setAttribute('aria-controls',p.id);
  b.append(make('b','',j===7?'+':'0'+(j+1)),make('span','',name));strip.append(b);b.onclick=()=>choose(j,true);
 });
 area.append(bottom);prev.onclick=()=>choose(Math.max(current-1,0),true);next.onclick=()=>choose((current+1)%8,true);
 function order(){
  block.classList.toggle('expanded',both);strip.hidden=both;bottom.hidden=both;
  expand.textContent=both?T('По одному дню','One day at a time','По одному дню'):T('Все дни сразу','Show all days','Усі дні одразу');
  expand.setAttribute('aria-expanded',both);choose(current);
 }
 expand.onclick=()=>{both=!both;order()};order();
 restoreDay=(id,expanded)=>{
  const i=panels.findIndex(p=>p.id===id);
  if(i<0)return;
  current=i;both=!!expanded;order();
 };
 function openDay(){
  const start=panels.findIndex(p=>p.id===location.hash.slice(1));
  if(start>=0){choose(start);block.scrollIntoView({block:'start'})}
 }
 openDay();addEventListener('hashchange',openDay);
}

function initChoice(){
 for(const box of all('[data-priority-widget]')){
  const data=JSON.parse(box.querySelector('[data-priority-copy]').textContent);
  const buttons=[...box.querySelectorAll('[data-choice]')], result=box.querySelector('[data-priority-result]');
  for(const button of buttons)button.onclick=()=>{
   const {title,body,meta}=data[button.dataset.choice];
   for(const b of buttons){
    b.setAttribute('aria-pressed',String(b===button));
    b.classList.toggle('is-active',b===button);
   }
   result.replaceChildren(make('h3','',title),make('p','',body),make('div','priority-result-meta',meta));
   if(result.getBoundingClientRect().top>innerHeight-60)result.scrollIntoView({block:'center'});
  };
 }
 for(const box of all('.todo22')){
  const count=()=>box.querySelector('output').textContent=box.querySelectorAll('input:checked').length+' / '+box.querySelectorAll('input').length;
  box.addEventListener('change',count); count();
 }
}
function initPhotos(){
 const dialog=make('dialog','journal-photo'), img=make('img'), close=make('button','','×'), desc=make('p');
 close.setAttribute('aria-label',T('Закрыть','Close','Закрити'));
 dialog.setAttribute('aria-label',T('Фотография','Photograph','Фотографія'));
 dialog.append(close,img,desc);document.body.append(dialog);
 dialog.onclick=e=>{if(e.target===close||e.target===dialog)dialog.close()};
 for(const btn of all('article button.zoom'))btn.onclick=()=>{
  const photo=btn.querySelector('img');
  img.src=photo.currentSrc||photo.src;img.alt=photo.alt;
  desc.textContent=btn.closest('figure')?.querySelector('figcaption')?.textContent||photo.alt;
  dialog.showModal();
 };
}
function initTopics(){
 const strip=$('.article-nav-wrap .site-nav-inner');
 if(!strip)return;
 strip.classList.add('bound','strips');
 const links=all('nav.crumbs > ol.pathway a');
 const current=links.at(-1);
 for(const a of strip.querySelectorAll('a')){
  a.classList.add('topic');
  if(a.pathname===current?.pathname)a.setAttribute('aria-current','page');
 }
 const active=strip.querySelector('[aria-current]');
 if(active&&strip.scrollWidth>strip.clientWidth)strip.scrollLeft=Math.max(0,(active.previousElementSibling||active).offsetLeft-strip.clientWidth*.05);
 strip.addEventListener('scroll',edges,{passive:true}); edges();
}
function headerHeight(){return $('#header')?.offsetHeight||parseFloat(getComputedStyle(root).getPropertyValue('--header-height'))}
function readingEdge(){return headerHeight()+$('.compact').offsetHeight}
function readingSection(){
 // Оглавление и смена языка используют один ориентир. Между разделами
 // читатель уже видит следующий заголовок.
 const line=readingEdge()+60;
 const intro=$('article > .intro');
 const start=intro?intro.getBoundingClientRect().bottom:sections[0]?.getBoundingClientRect().top;
 if(line<start)return;
 return sections.find(item=>item.getBoundingClientRect().bottom>=line);
}
// При смене языка адрес ведёт в раздел, а одноразовая запись в этой
// вкладке уточняет место внутри него. Прокрутка не меняет URL и историю.
function initReadingPosition(){
 const key='travelradar:journal:reading';
 const article=$('article');
 const tables=()=>all('article .table-wrap[data-matrix]');
 const questions=()=>all('article .faq details');
 // Порядок элементов одного вида внутри раздела одинаков в EN, RU и UA.
 // Уровень строки, остановки или вопроса важнее положения контейнера.
 const selector=[
  ':scope > :not(.section,.divider,.table-tools)',':scope > ul > li',':scope > ol > li',
  '.table-wrap thead','.table-wrap tbody tr','.route-stop','.faq details',
  '.related-link','.scenario-card','.hotel-card','[data-priority-widget]'
 ].join(',');
 function blocks(section){
  const list=[...section.querySelectorAll(selector)].filter(el=>
   section!==article||!el.closest('.section'));
  if(section===article)list.unshift($('.cover'),$('.article-nav-wrap'));
  return list;
 }
 function kind(el){return el.localName+':'+(el.classList[0]||'')}
 function capture(section){
  if(scrollY<=0)return null;
  const edge=readingEdge(),line=edge+60;
  const list=blocks(section||article);
  let el=list.findLast(item=>{
   const box=item.getBoundingClientRect();
   return box.height>0&&box.top<=line&&box.bottom>=edge;
  });
  el??=list.find(item=>{
   const box=item.getBoundingClientRect();
   return box.height>0&&box.top>line;
  });
  // Если виден только подвал, сохраняем расстояние от конца материала.
  if(!el&&!section)el=article;
  if(!el)return null;
  const box=el.getBoundingClientRect();
  return {index:list.indexOf(el),count:list.length,kind:kind(el),offset:box.top-edge,end:el===article?box.bottom-edge:null,
   fraction:Math.max(0,(edge-box.top)/box.height)};
 }
 function prepare(event){
  const link=event.target.closest('#site-header a.lang-link[data-lang]');
  if(!link||event.defaultPrevented)return;
  const dest=new URL(link.href);
  if(dest.origin!==location.origin||dest.pathname!==location.pathname.replace(/^\/(en|ru|ua)\//,'/'+link.dataset.lang+'/'))return;
  const section=readingSection();
  dest.search=location.search;
  dest.hash=section?.id||'';
  link.href=dest.href;
  if(event.type!=='click'||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||
     link.target==='_blank')return;
  if(link.dataset.lang===lang){event.preventDefault();return}
  const block=capture(section);
  const state={to:dest.href,time:Date.now(),section:section?.id,block,
   open:questions().map(el=>el.open),
   tables:tables().map(el=>({view:el.dataset.view,left:el.scrollLeft})),
   day:$('.day-index [aria-pressed=true]')?.getAttribute('aria-controls'),
   expanded:!!$('.days22.expanded')};
  try{sessionStorage.setItem(key,JSON.stringify(state))}catch{/* Остаётся обычная ссылка на раздел. */}
 }
 for(const type of ['focusin','pointerover','pointerdown','contextmenu','click'])document.addEventListener(type,prepare,true);

 let saved;
 try{
  const raw=sessionStorage.getItem(key);
  if(!raw)return;
  sessionStorage.removeItem(key);
  saved=JSON.parse(raw);
 }catch{return}
 if(saved?.to!==location.href||Date.now()-saved.time>30000||
    ['reload','back_forward'].includes(performance.getEntriesByType('navigation')[0]?.type))return;
 const section=sections.find(el=>el.id===saved.section);
 if(saved.section&&!section)return;
 questions().forEach((el,i)=>{el.open=!!saved.open?.[i]});
 tables().forEach((el,i)=>{
  const table=saved.tables?.[i];
  if(!table)return;
  if(table.view!==el.dataset.view)restoreTables.get(el)?.(table.view==='cards');
  el.scrollLeft=table.left;
 });
 if(saved.day)restoreDay?.(saved.day,saved.expanded);
 const point=saved.block;
 const list=blocks(section||article);
 const el=point?.count===list.length&&(point.end!=null?article:list[point.index]);
 const match=el&&kind(el)===point.kind&&el.getClientRects().length;
 if(!match&&!section)return;
 // Разметка может сместиться после подгрузки общей шапки, меню и шрифтов.
 // Первое действие читателя немедленно прекращает коррекцию.
 const controller=new AbortController();
 const signal=controller.signal;
 function align(){
  if(signal.aborted)return;
  const box=(match?el:section).getBoundingClientRect();
  let offset=20;
  if(match)offset=point.end!=null?point.end-box.height:
   point.offset>=0?point.offset:-point.fraction*box.height;
  scrollTo({top:scrollY+box.top-readingEdge()-offset,behavior:'instant'});
 }
 const sizes=new ResizeObserver(align);
 for(const node of [article,$('#site-header'),$('.article-nav-wrap'),$('.cover')])sizes.observe(node);
 const stop=()=>{sizes.disconnect();controller.abort()};
 for(const type of ['pointerdown','wheel','touchstart','keydown','hashchange','popstate'])
  addEventListener(type,stop,{passive:true,capture:true,signal});
 addEventListener('pageshow',()=>requestAnimationFrame(align),{once:true,signal});
 document.fonts?.ready.then(align);
 align();
 setTimeout(stop,3000);
}
sections=all('article .section[id]');
const nav=$('.rail nav');
[...nav.querySelectorAll('a')].forEach((a,i)=>{
 const num=String(i+1).padStart(2,'0');
 const index=make('span','',num);index.setAttribute('aria-hidden','true');a.prepend(index);
 const title=sections[i].querySelector('h2');
 if(!sections[i].querySelector('.number'))title.before(make('div','number',num));
});
const bar=make('div','compact'),details=make('details'),label=make('summary','',T('Разделы','Contents','Розділи'));
label.prepend(symbol('list',19));label.append(make('i'));details.append(label,nav.cloneNode(true));bar.append(details,make('span','where'));
$('.layout').before(bar);
const up=make('button','round');up.type='button';up.append(symbol('up',23));up.setAttribute('aria-label',$('.rail .up').textContent);
up.onclick=()=>{history.pushState(null,'','#top');navigate('top')};$('#journal').append(up);
root.classList.add('reading22');
document.addEventListener('click',e=>{
 if(!details.contains(e.target))details.open=false;
 const a=e.target.closest('.rail a,.compact a,.meta a[href^="#"]');
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!a.hash)return;
 e.preventDefault();
 if(a.hash!==location.hash)history.pushState(null,'',a.hash);
 navigate(a.hash.slice(1));
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&details.open){details.open=false;label.focus()}
});
new MutationObserver(initTopics).observe($('.article-nav-wrap'),{childList:true});
initTopics();initChoice();initWeek();initPhotos();setUpTables();
initReadingPosition();
addEventListener('scroll',queue,{passive:true});
addEventListener('resize',()=>{queue();if($('.strips'))edges()});
addEventListener('load',queue);
update();
})();
