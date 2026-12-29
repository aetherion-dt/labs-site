/* ?role= opens one job instead of the whole page. These are ways to look at
   the page, not permissions: anyone can change the address. */
const role=new URLSearchParams(location.search).get('role')
const jobs={
  desk:{title:['도면 검토','Plan review','図面の確認'],lead:['지난 점검에서 남은 문제를 고쳐 보고, 길이 어떻게 달라지는지 봅니다.','Repair what the last check left open and see how the ways change.','前回の点検で残った問題を直し、経路の変化を見ます。']},
  field:{title:['현장 문 확인','Check a door on site','現場でドアを確認'],lead:['벽에서 떨어진 문을 맞춰 보고, 아니면 되돌립니다.','Move the stray door onto its wall, or undo it.','壁からずれたドアを合わせ、違えば元に戻します。']},
  owner:{title:['건물 현황','Building overview','建物の状況'],lead:['점검에서 찾은 도면 문제 수입니다. 보기만 하는 화면입니다.','Faults found in the drawing at each check. This page is for reading only.','点検で見つかった図面の問題の数です。見るだけの画面です。']},
  staff:{title:['자주 가는 길','My regular way','いつもの経路'],lead:['고른 길을 이 브라우저가 기억합니다.','This browser remembers the way you choose.','選んだ経路をこのブラウザが覚えます。']},
  guest:{title:['찾아가는 길','How to get there','行き方'],lead:['도면에 그려진 길입니다. 현장 상황과 다를 수 있습니다.','This way comes from a floor plan. Conditions on site may differ.','図面から求めた経路です。現地の状況と異なる場合があります。']}
}

// Now, and again whenever the language changes.
function always(show){
  onLang(show)
  show()
}
function heading({title,lead}){
  for(const [id,words] of [['title',title],['lead',lead]]){
    const node=$(id)
    Object.assign(node.dataset,{ko:words[0],en:words[1],ja:words[2]})
    node.textContent=node.dataset[lang]
  }
  const tab=document.querySelector('title'),[ko,en,ja]=title.map(t=>t+' · Floorplan Engine')
  Object.assign(tab.dataset,{ko,en,ja})
  tab.textContent=tab.dataset[lang]
}
// Open faults at each check, counted by the engine.
function roundsCard(){
  const card=el('section',{className:'card round'}),counts=rounds.map(plan=>inspect(plan).length)
  always(()=>card.replaceChildren(el('h2',{textContent:T('점검별 도면 문제','Faults at each check','点検ごとの図面の問題')}),
    el('div',{className:'bars'},...counts.map((n,i)=>el('div',{},el('b',{textContent:num(n)}),el('i',{style:'height:'+n*24+'px'}),
      el('span',{textContent:T(i+1+'차',(i+1)+['st','nd','rd','th'][i],i+1+'回目')})))),
    el('p',{className:'note',textContent:T('가상의 점검 기록입니다. 화면에서 고쳐 봐도 바뀌지 않습니다.','A made-up record. Repairs tried on this page do not change it.','架空の点検記録です。この画面で直してみても変わりません。')})))
  return card
}
function startOwner(){
  const plan=rounds.at(-1),faults=inspect(plan),board=sheet($('map')),card=el('section',{className:'card trip'})
  $('bar').remove()
  for(const node of document.querySelectorAll('.tools,.item,.trip,.fixes,.legend')) node.remove()
  document.querySelector('.work').append(card)
  document.querySelector('.work').after(roundsCard())
  board.fit(plan)
  const show=()=>{
    board.draw({plan,faults})
    card.replaceChildren(el('h2',{textContent:T('남은 문제','Still open','残っている問題')}),...faults.map(f=>el('p',{textContent:faultText(plan,f).text})))
  }
  always(show)
  new ResizeObserver(()=>requestAnimationFrame(()=>{board.fit(plan);show()})).observe(document.querySelector('.board'))
}

// A way to follow: for visitors as a finished link, for staff with a choice.
function startWay(choose){
  const kept='floorplan-trip',board=sheet($('map')),card=el('section',{className:'card trip'}),hash=new URLSearchParams(location.hash.slice(1))
  let plan=clinic(),from=0,to=2,who='wheelchair',own=null,broken=false
  $('bar').remove()
  for(const node of document.querySelectorAll('.tools,.item,.trip,.fixes,.legend')) node.remove()
  document.querySelector('.work').append(card)
  const room=i=>Math.max(0,Math.min(+i||0,plan.rooms.length-1))
  function show(){
    const {flat,limits}=who==='own'&&own?own:travellers[who]??travellers.wheelchair,name=i=>plan.rooms[i].name
    const stop=broken||!plan.rooms.length||inspect(plan).some(f=>f.stops),result=stop?null:analyze(plan,name(from),name(to),flat,limits)
    board.fit(plan)
    board.draw({plan,result:result?.path&&{...result,blocked:[],isolated:[],causes:new Map()},from:plan.rooms[from],to:plan.rooms[to],plain:true})
    const parts=[]
    if(choose){
      const pick=(label,value,set)=>{
        const select=el('select',{onchange:()=>{set(+select.value);keep()}},...plan.rooms.map((r,i)=>new Option(roomName(r.name),i)))
        select.value=value
        return el('label',{className:'field'},el('span',{textContent:label}),select)
      }
      const kinds=el('select',{onchange:()=>{who=kinds.value;keep()}},...Object.keys(travellers).slice(0,3).map(key=>new Option(travellerName(key),key)))
      kinds.value=who
      parts.push(pick(T('출발','From','出発'),from,i=>from=i),pick(T('도착','To','到着'),to,i=>to=i),
        el('label',{className:'field'},el('span',{textContent:T('누가','Who','だれが')}),kinds))
    }
    if(!result) parts.push(el('p',{className:'big bad-text',textContent:T('길을 표시할 수 없습니다','The way cannot be shown','経路を表示できません')}),
      el('p',{textContent:broken?T('링크가 끝까지 복사되지 않은 것 같습니다. 보낸 사람에게 다시 받아 주세요.','The link seems incomplete. Ask for it again.','リンクが途中で切れているようです。もう一度送ってもらってください。')
        :T('도면에 고칠 곳이 있습니다.','The drawing has a fault.','図面に直すところがあります。')}))
    else if(!result.path&&openQuestions(plan,name(from),name(to),flat,limits,result).path) parts.push(
      el('p',{className:'big warm-text',textContent:T('재 봐야 압니다','Measure first','計測が必要です')}),
      el('p',{textContent:T('이 길에 폭이나 경사가 기록되지 않은 문이 있습니다.','A door on this way has no recorded width or slope.','この経路には、幅や勾配の記録がないドアがあります。')}),
      el('p',{textContent:roomName(name(from))+' → '+roomName(name(to))+' · '+travellerName(who)}))
    else if(!result.path) parts.push(el('p',{className:'big bad-text',textContent:T('갈 수 있는 길이 없습니다','There is no way','行ける経路がありません')}),
      el('p',{textContent:roomName(name(from))+' → '+roomName(name(to))+' · '+travellerName(who)}))
    else{
      const step=(sign,text,more)=>el('li',{},icon(sign),el('span',{},el('b',{textContent:text}),more&&el('span',{textContent:more})))
      const walk=directions(plan,name(from),result.path)
      parts.push(el('p',{className:'big'},el('span',{textContent:metres(result.length)}),' ',el('small',{textContent:travellerName(who)})),
        el('ol',{className:'steps'},...walk.map(({room,turn,to:next},i)=>next===null
          ?step('goal',T(roomName(room)+' 도착','Arrive at '+roomName(room),roomName(room)+'に到着'))
          :step(i?turn:'start',i?turnWord(turn):T(roomName(room)+'에서 출발','Start in '+roomName(room),roomName(room)+'から出発'),
            T(roomName(next)+' 쪽 문으로','through the door to '+roomName(next),roomName(next)+'へのドアを通る')))))
    }
    card.replaceChildren(...parts)
  }
  function keep(){
    const at=[...card.querySelectorAll('select')].indexOf(document.activeElement)
    store.set(kept,JSON.stringify({from,to,who}))
    show()
    card.querySelectorAll('select')[at]?.focus({preventScroll:true})
  }
  if(choose) try{
    const mine=JSON.parse(store.get(kept))
    if(mine&&mine.who in travellers) from=room(mine.from),to=room(mine.to),who=mine.who
  }catch{}
  always(show)
  let wide=0
  new ResizeObserver(()=>requestAnimationFrame(()=>{
    if($('map').clientWidth!==wide) wide=$('map').clientWidth,show()
  })).observe($('map'))
  if(hash.has('plan')) unpack(hash.get('plan')).then(next=>{
    plan=next
    from=room(hash.get('from'))
    to=room(hash.get('to'))
    if(hash.get('who') in travellers) who=hash.get('who')
    const parts=(hash.get('limits')??'').split('_')
    if(hash.get('who')==='own'&&parts.length===4){
      const [minWidthMm,minTurnMm,maxSlopePct]=parts.map(v=>v===''||!Number.isFinite(+v)?undefined:+v)
      own={flat:parts[3]==='1',limits:Object.fromEntries(Object.entries({minWidthMm,minTurnMm,maxSlopePct}).filter(([,v])=>v!==undefined))}
      who='own'
    }
  }).catch(()=>{broken=true}).then(show)
}

if(jobs[role]){
  document.body.dataset.role=role
  always(()=>heading(jobs[role]))
}
if(['owner','guest','staff'].includes(role)){
  $('compareDoor').remove()
  $('trial').remove()
}
if(role==='owner') startOwner()
else if(role==='guest'||role==='staff') startWay(role==='staff')
else{
  if(role==='field') document.querySelector('.tools').prepend($('undo').parentNode)
  startEditor(role==='desk'||role==='field'?'clinic-offset':'clinic',role==='field'?'foot':'wheelchair')
  if(role==='desk') document.querySelector('.work').after(roundsCard())
}
