/* Header, language and theme for every page. Fixed text is in the markup in
   English, with data-ko and data-ja beside it; data-label="ko|en|ja" does the
   same for names that only assistive technology reads. */
const root=document.documentElement
const $=id=>document.getElementById(id)
const pages=[
  ['index.html','도면','Plan','図面'],
  ['ifc.html','실제 집','Apartment','実際の住戸'],
  ['campus.html','100개 층','100 floors','100階']
]
const themeKey='labs-theme'
const system=matchMedia('(prefers-color-scheme: dark)')
const still=matchMedia('(prefers-reduced-motion: reduce)')

function el(tag,props={},...children){
  const node=document.createElement(tag)
  for(const [key,value] of Object.entries(props)){
    if(key in node&&key!=='list') node[key]=value
    else if(value!=null&&value!==false) node.setAttribute(key,value)
  }
  node.append(...children.filter(c=>c!=null&&c!==false))
  return node
}
function download(name,data){
  const a=el('a',{download:name,href:URL.createObjectURL(new Blob([data],{type:'application/json'}))})
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}

// Icons drawn with one stroke width, so they match each other.
const shapes={
  swap:'M8 20V5M4 9l4-4 4 4M16 4v15M12 15l4 4 4-4',
  undo:'M9 6L4 11l5 5M4 11h10a5 5 0 0 1 0 10h-3',redo:'M15 6l5 5-5 5M20 11H10a5 5 0 0 0 0 10h3',
  plus:'M12 5v14M5 12h14',minus:'M5 12h14',fit:'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
  ahead:'M12 20V5M6 11l6-6 6 6',left:'M18 20v-9H5M10 6l-5 5 5 5',right:'M6 20v-9h13M14 6l5 5-5 5',
  start:'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10z',goal:'M12 21s-6-6.2-6-11a6 6 0 0 1 12 0c0 4.8-6 11-6 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  close:'M6 6l12 12M18 6L6 18',lift:'M5 3h14v18H5zM9 10l3-3 3 3M9 14l3 3 3-3',
  stairs:'M3 20h5v-5h5v-5h5V5h3',bridge:'M3 9h18M5 9v8M19 9v8M3 9c4 6 14 6 18 0'
}
function icon(name){
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path')
  svg.setAttribute('viewBox','0 0 24 24')
  svg.setAttribute('aria-hidden','true')
  svg.setAttribute('class','icon')
  path.setAttribute('d',shapes[name])
  svg.append(path)
  return svg
}

const brand=el('a',{className:'brand',textContent:'AETHERION　/　FLOORPLAN'}),nav=el('nav')
const language=el('select',{id:'language'}),theme=el('button',{id:'theme',type:'button'})
for(const [code,name] of Object.entries(languages)) language.add(new Option(name,code))
document.querySelector('.mast').append(brand,nav,language,theme)
// Keep the language in links only when this page was opened with one.
function link(page){
  const asked=new URLSearchParams(location.search),keep=new URLSearchParams()
  if(page==='campus.html'&&['desk','field','staff'].includes(asked.get('role'))) keep.set('role',asked.get('role'))
  if(asked.has('lang')) keep.set('lang',lang)
  const query=String(keep)
  return page+(query&&'?'+query)
}
const here=location.pathname.split('/').pop()||'index.html'
const links=pages.map(([page,...names])=>{
  const a=el('a')
  if(here===page||here+'.html'===page) a.setAttribute('aria-current','page')
  nav.append(a)
  return {a,page,names}
})
function labelTheme(){
  const dark=root.dataset.theme==='dark'
  theme.textContent=dark?'☀':'☾'
  theme.setAttribute('aria-label',dark?T('밝은 화면으로','Switch to light','明るい画面にする'):T('어두운 화면으로','Switch to dark','暗い画面にする'))
}
function paint(){
  const kept=store.get(themeKey)
  root.dataset.theme=(kept?kept==='dark':system.matches)?'dark':'light'
  labelTheme()
}
function words(){
  root.lang=lang
  language.value=lang
  language.setAttribute('aria-label',T('언어','Language','言語'))
  nav.setAttribute('aria-label',T('페이지','Pages','ページ'))
  brand.href=link('index.html')
  for(const {a,page,names} of links){
    a.href=link(page)
    a.textContent=T(...names)
  }
  for(const node of document.querySelectorAll('[data-ko]')){
    node.dataset.en??=node.textContent.trim().replace(/\s+/g,' ')
    node.textContent=node.dataset[lang]
  }
  for(const node of document.querySelectorAll('[data-label]')){
    const text=T(...node.dataset.label.split('|'))
    node.setAttribute('aria-label',text)
    if(node.matches('button')) node.title=text
  }
  labelTheme()
}
onLang(words)
language.onchange=()=>{
  setLang(language.value)
  const url=new URL(location.href)
  if(!url.searchParams.has('lang')) return
  url.searchParams.set('lang',lang)
  try{history.replaceState(null,'',url)}catch{}
  words()
}
theme.onclick=()=>{
  const next=root.dataset.theme==='dark'?'light':'dark'
  store.set(themeKey,next)
  root.dataset.theme=next
  labelTheme()
}
system.addEventListener('change',paint)
addEventListener('storage',e=>{if(e.key===themeKey||e.key===null) paint()})
for(const node of document.querySelectorAll('[data-icon]')) node.append(icon(node.dataset.icon))
paint()
words()
// Language and theme are known: the title can be read. A role changes the title,
// so there it waits like the rest.
root.classList.toggle('titled',!new URLSearchParams(location.search).has('role'))
// The scripts stand at the end of the page, so by then all of them have run.
document.addEventListener('DOMContentLoaded',()=>root.classList.add('ready'))
