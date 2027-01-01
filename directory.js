;(()=>{
 const panel=document.getElementById('demoDirectory')
 const opener=document.getElementById('browseDemos')
 const input=panel.querySelector('input')
 const topic=panel.querySelector('select')
 const list=panel.querySelector('.dirScroll')
 const empty=panel.querySelector('#dirEmpty')
 const sections=[...list.querySelectorAll('section')]
 const close=panel.querySelector('#dirClose')
 const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
 const index=sections.map(s=>[s,[...s.querySelectorAll('a')].map(a=>
  [a,norm(a.dataset.tags+' '+a.textContent+' '+a.pathname),a.dataset.tags.split(/\s+/)])])
 // A word of one Korean syllable is part of many others, so 비 (rain) must stand alone where some demo has it alone.
 const alone=t=>/^\p{sc=Hang}$/u.test(t)&&index.some(([,links])=>links.some(([,,words])=>words.includes(t)))
 const match=t=>{
  if(alone(t))return ([,,words])=>words.includes(t)
  const forms=[t]
  if(/^[a-z]{4,}s$/.test(t))forms.push(t.slice(0,-1))
  if(/^[a-z]+(s|x|z|ch|sh)es$/.test(t))forms.push(t.slice(0,-2))
  if(/^[a-z]{3,}ies$/.test(t))forms.push(t.slice(0,-3)+'y')
  return ([,text])=>forms.some(form=>text.includes(form))
 }
 function filter(){
  const terms=input.value.trim().split(/\s+/).map(norm).filter(Boolean).map(match)
  let count=0
  for(const [section,links] of index){
   const before=count
   for(const link of links){
    const a=link[0]
    a.hidden=!!(topic.value&&topic.value!==section.dataset.group)||!terms.every(fits=>fits(link))
    if(!a.hidden)count++
   }
   section.hidden=before===count
  }
  panel.querySelector('output').textContent=String(count)
  empty.hidden=!!count
  list.scrollTop=0
 }
 function show(saved){
  input.value=saved?.term||''
  topic.value=saved?.group||''
  filter()
  panel.querySelectorAll('[data-last]').forEach(a=>a.removeAttribute('data-last'))
  if(!panel.open)panel.showModal()
  if(saved?.url){
   const prior=[...list.querySelectorAll('a')].find(a=>a.href===saved.url)
   if(prior&&!prior.hidden){
    prior.setAttribute('data-last',panel.dataset.again)
    prior.focus({preventScroll:true})
    prior.scrollIntoView({block:'center'})
    return
   }
  }
  if(matchMedia('(hover:hover) and (pointer:fine)').matches)input.focus()
  else close.focus()
 }
 let leaving=false
 // The open finder has its own history entry, so Back closes it.
 opener.onclick=()=>{history.pushState({...history.state,finder:true},'');show()}
 close.onclick=()=>panel.close()
 panel.onclose=()=>{
  const {demoSearch,...other}=history.state||{}
  if(other.finder){leaving=true;history.back()}
  else history.replaceState(other,'',location.hash==='#demos'?location.pathname+location.search:location.href)
  opener.focus({preventScroll:true})
 }
 panel.onclick=e=>{
  const a=e.target.closest('a')
  if(a)history.replaceState({...history.state,demoSearch:{term:input.value,group:topic.value,url:a.href}},'',location.href)
  if(e.target===panel){
   const r=panel.getBoundingClientRect()
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()
  }
 }
 empty.querySelector('button').onclick=()=>{input.value='';topic.value='';filter();input.focus()}
 input.oninput=filter
 input.onkeydown=e=>{
  if(e.key==='Enter'&&!e.isComposing){
   const matches=list.querySelectorAll('a:not([hidden])')
   if(matches.length===1)matches[0].click()
   else matches[0]?.focus()
  }
 }
 topic.onchange=filter
 addEventListener('pageshow',()=>{
  if(history.state?.finder||history.state?.demoSearch||location.hash==='#demos')show(history.state?.demoSearch)
 })
 addEventListener('popstate',()=>{
  if(history.state?.finder)show(history.state.demoSearch)
  else if(panel.open&&location.hash!=='#demos')panel.close()
  else if(leaving)setTimeout(()=>opener.focus({preventScroll:true}))
  leaving=false
 })
 addEventListener('hashchange',()=>{if(location.hash==='#demos')show()})
})()

// Remember the selected set when returning from a replay. Without JS both
// lists stay accessible as ordinary links.
;(()=>{
 function init(){
  const root=document.getElementById('replays')
  const nav=root?.querySelector('.studyOptions')
  if(!nav)return
  const options=[...nav.querySelectorAll('button[aria-controls]')]
  function show(key){
   for(const button of options){
    const id=button.getAttribute('aria-controls')
    const selected=key===id
    button.setAttribute('aria-pressed',String(selected))
    document.getElementById(id).hidden=!selected
   }
  }
  function read(){
   let saved
   try{saved=sessionStorage.getItem('recordings')}catch{}
   const path=location.hash.slice(1)
   if(['experiments','observations'].includes(path))show(path)
   else show(saved==='experiments'?saved:'observations')
  }
  nav.hidden=false
  read()
  for(const b of options)b.addEventListener('click',()=>{
   const key=b.getAttribute('aria-controls')
   show(key)
   try{sessionStorage.setItem('recordings',key)}catch{}
  })
  addEventListener('hashchange',read)
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true})
 else init()
})()
