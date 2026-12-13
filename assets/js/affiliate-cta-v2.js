/* Travel Radar LK: selected thin-outline B interaction. */
(function initializeSiteCtas(){
  'use strict';
  const selector='a.trl-affiliate-link--cta[href],a.mobile-highlight-button[href],a.hotel-card-cta[href],a.related-link[href]';
  const ready=new Set();
  const eligible=a=>/^https:\/\//i.test(a.getAttribute('href')??'')&&a.rel.split(/\s+/).includes('sponsored');
  function surface(a){
    for(let p=a.parentElement;p;p=p.parentElement){
      const c=getComputedStyle(p).backgroundColor.match(/[\d.]+/g)?.map(Number);
      if(c?.length>=3&&(c.length===3||c[3]>=.9))return .2126*c[0]+.7152*c[1]+.0722*c[2]>140?'light':'dark';
    }
    return 'dark';
  }
  function enhance(root){
    const candidates=[...(root.matches?.(selector)?[root]:[]),...root.querySelectorAll(selector)];
    for(const a of candidates){
      if(ready.has(a)||!eligible(a))continue;
      a.dataset.ctaDesign='cta-thin-outline-v2';
      let label=a.querySelector(':scope > .trl-affiliate-link__label');
      if(!label){label=document.createElement('span');label.className='trl-affiliate-link__label';while(a.firstChild)label.append(a.firstChild);a.append(label);}
      const text=document.createElement('span');text.className='trl-cta-text';while(label.firstChild)text.append(label.firstChild);
      const reserve=document.createElement('span');reserve.className='trl-cta-reserve';reserve.setAttribute('aria-hidden','true');reserve.dataset.label=text.textContent.replace(/\s+/g,' ').trim();label.append(text,reserve);
      a.dataset.ctaSurface=surface(a);a.addEventListener('pointerdown',()=>{a.dataset.ctaPressed='true';});ready.add(a);
    }
  }
  const release=()=>{for(const a of ready)delete a.dataset.ctaPressed;};
  for(const event of ['pointerup','pointercancel','blur'])window.addEventListener(event,release);
  const refresh=()=>{for(const a of ready){if(a.isConnected)a.dataset.ctaSurface=surface(a);else ready.delete(a);}};
  let frame,timer;
  const schedule=()=>{cancelAnimationFrame(frame);clearTimeout(timer);frame=requestAnimationFrame(refresh);timer=setTimeout(refresh,350);};
  function start(){
    enhance(document);
    const themeObserver=new MutationObserver(schedule);
    for(const node of [document.documentElement,document.body])themeObserver.observe(node,{attributes:true,attributeFilter:['data-theme','class','style']});
    new MutationObserver(records=>{for(const r of records)for(const n of r.addedNodes)if(n.nodeType===1)enhance(n);}).observe(document.body,{subtree:true,childList:true});
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change',schedule);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
