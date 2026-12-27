// Language choice shared by every page. Plain script, so the pages also open
// from a folder without a server.
const languages={ko:'한국어',en:'English',ja:'日本語'}
const languageKey='labs-language'
const store={
  get(key){try{return localStorage.getItem(key)}catch{return null}},
  set(key,value){try{localStorage.setItem(key,value);return true}catch{return false}},
  remove(key){try{localStorage.removeItem(key)}catch{}}
}
const known=v=>Object.hasOwn(languages,v)
let lang=(()=>{
  const asked=new URLSearchParams(location.search).get('lang'),kept=store.get(languageKey)
  if(known(asked)) return asked
  if(known(kept)) return kept
  return (navigator.languages??[navigator.language]).map(l=>String(l).toLowerCase().split('-')[0]).find(known)??'en'
})()
const T=(ko,en,ja)=>({ko,en,ja})[lang]
const languageListeners=[]
const onLang=fn=>languageListeners.push(fn)
function setLang(next){
  if(!known(next)) return
  lang=next
  store.set(languageKey,next)
  languageListeners.forEach(fn=>fn())
}
// Numbers read the same in all three languages.
const num=(value,digits=0)=>Number(value).toLocaleString('en-US',{minimumFractionDigits:0,maximumFractionDigits:digits})
const metres=mm=>num(mm/1000,1)+' m'
const width=mm=>Number.isInteger(mm/10)?(mm/1000).toFixed(2)+' m':num(mm/1000,4)+' m'
