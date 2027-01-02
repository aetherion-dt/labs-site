/* The plan page: change a plan and see at once who can get where. */
function startEditor(first='clinic',traveller='wheelchair'){
  const map=$('map'),board=sheet(map),kept='floorplan-plan'
  let plan,source,picture=null,from=0,to=0
  let who=traveller,own=null
  let tool='pick',pick=null,marks=[],draft=null,newWidth=null
  let past=[],future=[],result=null,faults=[],asks=null

  const examples=()=>[
    [T('예시','Examples','サンプル'),[
      ['clinic',T('작은 의원','Small clinic','小さな診療所')],
      ['six',T('방 6개 · 회전 공간 부족','Six rooms: a tight turn','6部屋: 曲がりにくい部屋')],
      ['six-block',T('방 6개 · 가구가 막는 길','Six rooms: furniture in the way','6部屋: 道をふさぐ家具')],
      ['six-step',T('방 6개 · 문턱이 있는 길','Six rooms: a step on every way','6部屋: どの道にも段差')]]],
    [T('잘못 그린 의원','Clinic with a fault','誤りのある診療所'),[
      ['clinic-offset',T('벽에서 떨어진 문','A door beside its wall','壁からずれたドア')],
      ['clinic-repeat',T('두 번 그린 문','A door entered twice','二重に描いたドア')],
      ['clinic-cut',T('빠진 문','A missing door','抜けているドア')],
      ['clinic-names',T('이름이 같은 방','Two rooms with one name','同じ名前の部屋')],
      ['clinic-overlap',T('4 cm 겹친 방','Rooms that overlap by 4 cm','4 cm 重なった部屋')],
      ['clinic-gap',T('1 mm 벌어진 벽','A gap of 1 mm in a wall','1 mm すき間のある壁')],
      ['clinic-coords',T('숫자가 빠진 방','A room with a missing number','数値が抜けた部屋')]]]
  ]
  const exampleKeys=examples().flatMap(([,rows])=>rows.map(([key])=>key))
  const current=()=>who==='own'?own:travellers[who]
  const nameAt=i=>plan.rooms[i]?.name
  const items=()=>[...plan.rooms.map((r,i)=>({kind:'room',i})),...plan.doors.map((d,i)=>({kind:'door',i})),...plan.obstacles.map((o,i)=>({kind:'block',i}))]
  const itemName=({kind,i})=>kind==='room'?roomName(plan.rooms[i].name):kind==='door'?doorName(plan,i):blockName(i)
  const snapshot=()=>JSON.stringify({plan,from,to})

  /* Loading, saving and undo */
  function begin(next,key,trip){
    plan=next
    source=key
    past=[]
    future=[]
    pick=trip?.pick??null
    marks=[]
    draft=null
    from=Math.min(trip?.from??0,Math.max(0,plan.rooms.length-1))
    to=Math.min(trip?.to??plan.rooms.length-1,Math.max(0,plan.rooms.length-1))
    board.fit(plan,picture)
    use('pick')
    const url=new URL(location.href)
    url.hash=''
    if(key===first) url.searchParams.delete('plan')
    else url.searchParams.set('plan',key)
    try{history.replaceState(null,'',url)}catch{}
  }
  function load(key){
    picture=null
    say()
    if(key==='own'){
      const mine=stored()
      if(mine) return begin(mine.plan,'own',mine)
      key=first
    }
    if(key.startsWith('six')) return begin(inMm(sample(key.slice(4)||'ok')),key,{from:1,to:5})
    const mode=key.slice(7)||'ok'
    begin(clinic(mode),key,{from:0,to:['cut','repeat','names'].includes(mode)?2:mode==='coords'?6:5,
      // The sample opens on the door that is in the way.
      pick:mode==='ok'||mode==='offset'?{kind:'door',i:5}:null})
  }
  function stored(){
    try{
      const {plan:text,from,to}=JSON.parse(store.get(kept))
      return {plan:fromFile(text),from,to}
    }catch{return null}
  }
  // A new plan of one's own takes the place of the one kept in this browser,
  // so that one stays an undo away.
  function startMine(next,trip){
    const old=stored()
    begin(next,'own',trip)
    if(!old?.plan.rooms.length||JSON.stringify(old.plan.rooms)===JSON.stringify(next.rooms)) return
    past=[JSON.stringify(old)]
    showBar()
    say(T('전에 그린 내 도면은 ‘되돌리기’를 누르면 돌아옵니다.','Undo brings back the plan you drew before.','前に描いた図面は「元に戻す」で戻せます。'))
  }
  function change(next,before=snapshot()){
    past.push(before)
    if(past.length>200) past.shift()
    future=[]
    plan=next
    refresh()
  }
  function travel(back){
    const [here,there]=back?[past,future]:[future,past]
    if(!here.length) return
    there.push(snapshot());
    ({plan,from,to}=JSON.parse(here.pop()))
    if(pick&&!items().some(x=>x.kind===pick.kind&&x.i===pick.i)) pick=null
    refresh()
  }
  // What a press answers lies over the page, so the drawing stays where it is.
  let pressed=false
  for(const type of ['pointerdown','keydown']) addEventListener(type,e=>{
    pressed=true
    const note=$('note')
    if(note.classList.contains('over')&&(type==='keydown'?e.key==='Escape':!note.contains(e.target))) note.hidden=true
  },true)
  function say(text,...more){
    const note=$('note')
    note.classList.toggle('over',pressed)
    note.hidden=!text
    note.replaceChildren(...(text?[text,...more]:[]))
  }

  /* Everything the page shows follows from the plan, the trip and the traveller. */
  function refresh(){
    faults=inspect(plan)
    from=Math.max(0,Math.min(from,plan.rooms.length-1))
    to=Math.max(0,Math.min(to,plan.rooms.length-1))
    const {flat,limits}=current(),ready=!faults.some(f=>f.stops)
    result=ready?analyze(plan,nameAt(from),nameAt(to),flat,limits):null
    asks=result&&openQuestions(plan,nameAt(from),nameAt(to),flat,limits,result)
    if(result) result.open=asks.rooms
    if(source==='own') store.set(kept,JSON.stringify({plan:toFile(plan),from,to}))
    showBar()
    showMap()
    showEnds()
    showWho(ready)
    showLimits()
    showAnswer()
    showLens()
    showSteps()
    showClosures()
    showFixes()
    showItem()
  }
  function showBar(){
    const select=$('plan'),rows=examples()
    if(source==='own'||store.get(kept)) rows.push([T('내 도면','My plan','自分の図面'),[['own',T('내 도면','My plan','自分の図面')]]])
    select.replaceChildren(...rows.map(([label,options])=>el('optgroup',{label},...options.map(([key,text])=>new Option(text,key)))))
    select.value=source
    $('undo').disabled=!past.length
    $('redo').disabled=!future.length
    $('share').disabled=!result
  }
  function showMap(){
    board.draw({plan,result,from:plan.rooms[from],to:plan.rooms[to],faults,pick,draft,marks,picture})
    map.classList.toggle('draw',tool!=='pick')
    map.classList.toggle('zoomed',board.zoomed())
    $('farther').disabled=!board.zoomed()
    map.setAttribute('aria-label',T('도면, 방 '+plan.rooms.length+'개와 문 '+plan.doors.length+'개. 방향키로 고른 것을 옮깁니다.',
      'Floor plan with '+plan.rooms.length+' rooms and '+plan.doors.length+' doors. Arrow keys move the selected item.',
      '図面、部屋'+plan.rooms.length+'室とドア'+plan.doors.length+'か所。矢印キーで選んだものを動かします。'))
  }
  function showEnds(){
    for(const [id,i] of [['src',from],['dst',to]]){
      const select=$(id)
      select.replaceChildren(...plan.rooms.map((r,k)=>new Option(roomName(r.name),k)))
      select.value=i
      select.disabled=!plan.rooms.length
    }
  }

  /* Who gets how far */
  const rows=new Map()
  for(const key of [...Object.keys(travellers),'own']){
    const name=el('span'),rooms=el('span'),way=el('span')
    const button=el('button',{type:'button',value:key,onclick:()=>{if(key==='own') own??=structuredClone(current());who=key;refresh()}},name,rooms,way)
    rows.set(key,{button,name,rooms,way})
  }
  const heads=[el('span'),el('span'),el('span')]
  $('who').append(el('div',{className:'title'},...heads),...[...rows.values()].map(r=>r.button))
  function showWho(ready){
    heads.forEach((h,i)=>h.textContent=[T('누가','Who','だれが'),T('방','Rooms','部屋'),T('이 길','This way','この経路')][i])
    for(const [key,{button,name,rooms,way}] of rows){
      const {flat,limits}=(key==='own'?own:travellers[key])??{}
      button.setAttribute('aria-pressed',key===who)
      name.textContent=travellerName(key)+(limits?.minWidthMm?' '+width(limits.minWidthMm).replace(' ','\u00a0'):'')
      const r=ready&&limits&&analyze(plan,nameAt(from),nameAt(to),flat,limits),n=plan.rooms.length
      const reached=r?n-r.blocked.length-r.isolated.length:0,open=r&&openQuestions(plan,nameAt(from),nameAt(to),flat,limits,r)
      rooms.textContent=r?reached+(open.rooms.length?'+':'')+' / '+n:'–'
      rooms.title=open&&open.rooms.length?T('적어도 '+reached+'곳, 나머지는 실측 필요','At least '+reached+'. The rest must be measured.','少なくとも'+reached+'室、残りは計測が必要です'):''
      rooms.className=r&&reached<n?'warm-text':''
      way.textContent=r?(r.path?metres(r.length):open.path?T('모름','unsure','不明'):T('없음','none','なし')):'–'
      way.className=r&&!r.path?open.path?'warm-text':'bad-text':''
    }
  }
  const quiet=node=>document.activeElement===node
  // In one column the answer belongs to the drawing. Both stay in sight, only
  // the tools above them scroll away. Not on a screen that is low and too narrow
  // for two columns, where that would leave no room for anything else.
  function seat(){
    const box=$('answer'),over=innerWidth<=1000&&(innerHeight>=500||innerWidth>=780)
    if(over!==(box.nextElementSibling===map)) over?map.before(box):document.querySelector('.ends').after(box)
    map.parentNode.style.setProperty('--off',6-(over?box:map).offsetTop+'px')
  }
  // Metres with two decimals, or as many as the value has.
  const shownAs=(value,by)=>by===1?String(value):Number.isInteger(Math.round(value*1e4)/100)?value.toFixed(2):String(value)
  function showLimits(){
    const {flat,limits}=current()
    const put=(id,value)=>{if(!quiet($(id))) $(id).value=value===undefined?'':shownAs(value,id==='slope'?1:1000);$(id).placeholder=T('없음','none','なし');$(id).removeAttribute('aria-invalid')}
    put('width',limits.minWidthMm&&limits.minWidthMm/1000)
    put('turn',limits.minTurnMm&&limits.minTurnMm/1000)
    put('slope',limits.maxSlopePct)
    $('slide').value=limits.minWidthMm??500
    $('slide').setAttribute('aria-valuetext',limits.minWidthMm?width(limits.minWidthMm):T('제한 없음','no limit','制限なし'))
    $('flat').checked=flat
  }
  // For every width: how long this trip is, and from where on there is none.
  function showSteps(){
    const box=$('steps')
    box.replaceChildren()
    if(!result) return
    const {flat,limits}=current(),{minWidthMm,...rest}=limits,least=500,most=1400
    const share=mm=>(Math.max(least,Math.min(most,mm))-least)/(most-least)*100
    let left=0,narrower=0
    const add=(right,text,cls)=>{
      if(right-left<.01) return
      box.append(el('span',{className:cls,textContent:right-left>13?text:'',title:text,style:'left:'+left+'%;width:'+(right-left)+'%'}))
      left=right
    }
    if(from!==to) for(const {upTo,length} of widthSteps(plan,nameAt(from),nameAt(to),flat,rest)){
      // A wider body keeps farther from corners. The row in use shows the way of the chosen width.
      const mine=result.path&&minWidthMm>narrower&&minWidthMm<=upTo
      add(share(upTo),metres(mine?result.length:length),'open')
      narrower=upTo
    }
    else add(100,'0 m','open')
    // Wider than that nobody knows, as long as a door on the way is not measured.
    const exempt=unrecorded(analyze(plan,nameAt(from),nameAt(to),flat,{...rest,minWidthMm:most}))
    const hope=exempt.size?widthSteps(plan,nameAt(from),nameAt(to),flat,{...rest,exempt}).at(-1):null
    if(hope) add(share(hope.upTo),T('측정 필요','measure first','要計測'),'ask')
    add(100,T('길 없음','no way','経路なし'),'none')
  }
  // Try a set of repairs. Positions stay while values change; furniture goes
  // last and from the end, so the numbers found before still fit.
  function applyAll(items){
    const lists={door:'doors',turn:'rooms',block:'obstacles'}
    const at=items.map(({item,kind})=>({kind,i:plan[lists[kind]].indexOf(item)}))
    let next=plan
    for(const {kind,i} of at.sort((a,b)=>(a.kind==='block')-(b.kind==='block')||b.i-a.i)) next=meet(next,{kind,item:next[lists[kind]][i]},current())
    change(next)
  }
  // Something was never recorded: the next step is to enter it, not to guess it.
  const unsure=({item})=>unrecorded(result).has(item)
  const askText=({item})=>result.causes.get(item).some(c=>c.kind==='unknownWidth')?T('폭 입력','Enter the width','幅を入れる'):T('입력하기','Enter it','入力する')
  function enter({item}){
    const wide=result.causes.get(item).some(c=>c.kind==='unknownWidth')
    choose({kind:'door',i:plan.doors.indexOf(item)})
    $('item').querySelector(wide?'.unit input':'label.field select')?.focus()
  }
  function tryText(items){
    const [{item,kind}]=items,causes=result.causes.get(item)??[]
    if(items.length===1&&kind==='door'&&causes.length===1&&causes[0].kind==='width'){
      const to=width(causes[0].need)
      return T(to+'로 넓혀 보기','Try it with '+to,to+' に広げてみる')
    }
    return T('고쳐 보기','Try it','直してみる')
  }
  // Inspect the original plan without editing it or the door-width trial.
  const lens=el('dialog',{id:'lens','aria-labelledby':'lensTitle'})
  const inspectRoute=el('button',{id:'inspectRoute',type:'button'})
  document.body.append(lens)
  function showLens(){
    inspectRoute.remove()
    const {minWidthMm,minTurnMm}=current().limits
    if(!result?.baseline?.length||(!minWidthMm&&!minTurnMm)||document.body.dataset.role) return
    const rows=[]
    function collect(path,alt){
      let room=plan.rooms[from],entry
      for(const {to,d} of path){
        if(entry&&minTurnMm&&turnIn(room,entry,d).bend){
          const diameter=result.turnDiameter(room)
          rows.push({alt,turn:true,label:roomName(room.name),x:room.x+room.w/2,y:room.y+room.h/2,
            have:Number.isFinite(diameter)?diameter:null,need:minTurnMm,estimate:room.turnMm==null})
        }
        if(minWidthMm) rows.push({alt,label:doorNumber(plan.doors.indexOf(d)),x:d.x,y:d.y,
          have:d.widthMm||null,need:minWidthMm,door:d})
        room=plan.rooms.find(r=>r.name===to)
        entry=d
      }
    }
    for(const location of result.bottleneck?.locations??[]){
      if(location.kind!=='passage') continue
      const room=location.room
      rows.push({passage:room,label:roomName(room.name),x:room.x+room.w/2,y:room.y+room.h/2,
        have:minWidthMm-location.mm,need:minWidthMm})
    }
    collect(result.baseline,false)
    const detour=result.path&&result.length>result.shortest+1e-6
    if(detour) collect(result.path,true)
    if(!rows.length) return
    const trial=!$('compareDoor').hidden
    inspectRoute.textContent=trial?T('원래 도면에서 확인','Inspect original plan','元の図面で確認'):T('문과 코너 확대','Inspect doors and turns','ドアと曲がり角を拡大')
    if(trial) $('trial').append(inspectRoute)
    else $('planHint').before(inspectRoute)
    inspectRoute.onclick=()=>{
      inspectRoute.focus({preventScroll:true})
      const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
      svg.id='lensMap'
      svg.setAttribute('aria-hidden','true')
      const drawing=sheet(svg),list=el('div',{id:'lensList'}),status=el('div',{id:'lensStatus',role:'status'})
      const overview=el('button',{id:'overview',textContent:T('전체','Overview','全体'),onclick:()=>draw()})
      const base=T('최단','Shortest','最短'),other=T('우회','Detour','迂回')
      const title=el('strong',{id:'lensTitle',textContent:travellerName(who)})
      const summary=el('div',{id:'lensKey'},el('span',{textContent:base+' '+metres(result.shortest)}),
        el('span',{textContent:detour?other+' '+metres(result.length):asks.path?T('확인 필요','Unverified','要確認'):result.path?T('같은 경로','Same route','同じ経路'):T('조건에 맞는 길 없음','No matching route','条件に合う経路なし')}))
      const mm=n=>num(n,3)+' mm'
      const buttons=rows.map((r,i)=>el('button',{type:'button','data-kind':r.passage?'passage':r.turn?'turn':'door','data-route':r.alt?'alt':'base',
        textContent:(r.passage?T('통로','Gap','通路'):r.alt?other:base)+' · '+r.label+' '+(r.have==null?'?':(r.have>=r.need?'+':'')+mm(r.have-r.need)),onclick:()=>draw(i)}))
      list.append(...buttons)
      lens.replaceChildren(el('div',{className:'row'},title,overview,el('button',{className:'quiet',textContent:T('닫기','Close','閉じる'),onclick:()=>lens.close()})),
        summary,svg,list,status,el('small',{textContent:T('도면 기준 예시입니다. 회전 원의 위치는 예시이며 실제 유효폭과 회전 공간은 현장에서 확인하세요.',
        'Plan values only. Circle locations are illustrative. Verify clear openings and turning space on site.',
        '図面上の比較です。円の位置は例です。有効幅と旋回スペースは現地で確認してください。')}))
      function draw(index){
        const r=rows[index]
        drawing.fit(plan,picture)
        if(r){
          drawing.zoom(3,r)
          drawing.focusAt(r)
        }
        drawing.draw({plan,result,from:plan.rooms[from],to:plan.rooms[to],picture})
        const u=drawing.unit()
        function shape(tag,attrs){
          const n=document.createElementNS(svg.namespaceURI,tag)
          for(const [k,v] of Object.entries(attrs)) n.setAttribute(k,v)
          svg.append(n)
          return n
        }
        const original=[...result.baseline.flatMap(p=>p.way),...result.baselineTail]
        shape('polyline',{points:original.map(p=>p.x+','+p.y).join(' '),fill:'none',stroke:'var(--bad)','stroke-width':3*u,'stroke-dasharray':7*u+' '+5*u})
        buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)))
        if(!r){
          status.textContent=T('원이나 아래 항목을 눌러 확대하세요.','Select a ring or a stop below to zoom in.','円か下の項目を押すと拡大します。')
          rows.forEach((p,i)=>{
            if(rows.slice(0,i).some(q=>q.x===p.x&&q.y===p.y)) return
            const ring=shape('circle',{cx:p.x,cy:p.y,r:20*u,fill:'transparent','data-stop':i,stroke:p.have==null||p.have<p.need?'var(--bad)':'var(--blue)','stroke-width':2*u})
            ring.style.cursor='pointer'
            ring.onclick=()=>{buttons[i].focus({preventScroll:true});draw(i)}
          })
          return
        }
        const deficit=r.need-r.have
        const metric=r.passage?T('통로 추정 폭','Estimated gap','推定通路幅'):r.turn?T('회전 지름','Turn diameter','旋回直径'):T('문 폭','Door width','ドア幅')
        const value=r.have==null?T('미확인','Unknown','不明'):(r.estimate?T('미확인 · 짧은 변으로 추정 ','Unverified · short-side estimate ','未確認・短辺から推定 '):'')+mm(r.have)
        const diff=r.have==null?T('판단 보류','Unverified','判定保留'):(deficit>0?T('부족 ','Short by ','不足 '):T('여유 ','Spare ','余裕 '))+mm(Math.abs(deficit))
        status.replaceChildren(el('strong',{textContent:r.label+' · '+metric+' '+value}),el('div',{textContent:T('필요 ','Required ','必要 ')+mm(r.need)+' · '+diff}))
        if(r.turn||r.door) status.append(el('small',{textContent:T('진한 선은 도면 값, 색 선은 필요한 크기입니다.','Ink shows the plan value. Color shows the requirement.','濃い線は図面の値、色付きの線は必要な寸法です。')}))
        if(r.door) for(const cause of result.causes.get(r.door)??[]) if(cause.kind!=='width') status.append(' '+causeText(plan,cause))
        const color=deficit>0?'var(--bad)':'var(--blue)'
        if(r.passage){
          const {x,y,w,h}=r.passage
          shape('rect',{x,y,width:w,height:h,fill:'none',stroke:color,'stroke-width':4*u})
        }else if(r.turn){
          for(const [diameter,dash] of [[r.have,false],[r.need,true]]) if(diameter)
            shape('circle',{cx:r.x,cy:r.y,r:diameter/2,fill:'none',stroke:dash?color:'var(--ink)','stroke-width':3*u,'stroke-dasharray':dash?6*u+' '+4*u:'none'})
        }else{
          const vertical=plan.rooms.some(a=>(a.x===r.x||a.x+a.w===r.x)&&r.y>a.y&&r.y<a.y+a.h)
          for(const [length,offset] of [[r.have,-1],[r.need,1]]) if(length)
            shape('line',{x1:-length/2,x2:length/2,y1:offset*22*u,y2:offset*22*u,transform:'translate('+r.x+' '+r.y+') rotate('+(vertical?90:0)+')',stroke:offset<0?'var(--ink)':color,'stroke-width':5*u})
        }
      }
      lens.showModal()
      draw()
    }
  }
  function compareDoor(item,need){
    const i=plan.doors.indexOf(item),before=item.widthMm
    const dialog=$('trial'),slider=$('trialWidth'),preview=sheet($('trialMap'))
    const {flat,limits}=current()
    $('trialTitle').textContent=doorName(plan,i)
    slider.min=before
    slider.max=need
    slider.value=need
    function draw(){
      const next=copy(plan),mm=slider.valueAsNumber
      next.doors[i].widthMm=mm
      const issues=inspect(next)
      const route=issues.some(f=>f.stops)?null:analyze(next,nameAt(from),nameAt(to),flat,limits)
      const unknown=route&&openQuestions(next,nameAt(from),nameAt(to),flat,limits,route)
      if(route) route.open=unknown.rooms
      preview.fit(next,picture)
      preview.draw({plan:next,result:route,from:next.rooms[from],to:next.rooms[to],faults:issues,picture,pick:{kind:'door',i}})
      const outcome=!route?T('도면 오류','Invalid plan','図面エラー'):route.path?
        T('연결됨','Connected','通行可能')+' · '+metres(route.length):
        unknown.path?T('측정 필요','Measure first','計測が必要です'):T('여전히 막힘','Still blocked','通行不可')
      $('trialStatus').replaceChildren(el('div',{textContent:width(before)+' → '+width(mm)+' (+'+num(mm-before,3)+' mm)'}),
        el('strong',{className:route?.path?'':'bad-text',textContent:T('막힘','Blocked','通行不可')+' → '+outcome}))
      slider.setAttribute('aria-valuetext',width(mm))
      $('narrow').disabled=mm<=before
      $('widen').disabled=mm>=need
    }
    slider.oninput=draw
    for(const [id,delta] of [['narrow',-10],['widen',10]]) $(id).onclick=()=>{
      slider.value=slider.valueAsNumber+delta
      draw()
      if($(id).disabled) slider.focus()
    }
    $('trialClose').onclick=()=>dialog.close()
    $('compareDoor').focus({preventScroll:true})
    dialog.showModal()
    draw()
  }
  function showAnswer(){
    const compare=$('compareDoor')
    compare.hidden=true
    const box=$('answer'),big=(text,bad,small)=>el('p',{className:'big'+(bad?' '+bad:'')},el('span',{textContent:text}),small&&el('small',{textContent:small}))
    const show=(...parts)=>box.replaceChildren(...(plan.rooms.length?[el('p',{className:'asked',textContent:roomName(nameAt(from))+' → '+roomName(nameAt(to))+' · '+travellerName(who)})]:[]),...parts)
    if(!plan.rooms.length) return show(big(tool==='scale'?T('사진의 크기부터 맞춰 주세요','Set the scale of the picture','まず画像の縮尺を合わせてください'):T('방을 그려 주세요','Draw a room first','まず部屋を描いてください')))
    if(!result){
      const stop=faults.find(f=>f.stops)
      return show(big(T('도면을 먼저 고쳐 주세요','Fix the drawing first','先に図面を直してください'),'bad-text'),el('p',{textContent:faultText(plan,stop).text}))
    }
    const chain=result.path&&[nameAt(from),...result.path.map(p=>p.to)].map(roomName).join(' → ')
    if(result.path){
      const more=result.length-result.shortest
      show(...(from===to?[big('0 m'),el('p',{textContent:T('출발과 도착이 같은 방입니다.','Start and destination are the same room.','出発と到着が同じ部屋です。')})]:
        [big(metres(result.length),false,doorCount(result.path.length)),el('p',{textContent:chain}),
          more>50&&el('p',{className:'warm-text',textContent:T('가장 짧은 길보다 '+metres(more)+' 돌아갑니다.',metres(more)+' longer than the shortest way.','最短の経路より '+metres(more)+' 遠回りです。')})].filter(Boolean)))
      return
    }
    if(asks.path){
      const [first]=asks.doors.map(item=>({item,kind:'door'})),more=asks.doors.length-1
      return show(big(T('실측 필요','Measure first','計測が必要です'),'warm-text'),
        el('p',{textContent:itemText(plan,result,current().limits,first)+(more?T(' 외 '+more+'곳',' and '+more+' more','、ほか'+more+'か所'):'')}),
        el('button',{type:'button',className:'primary',textContent:askText(first),onclick:()=>enter(first)}))
    }
    const apart=result.isolated.includes(plan.rooms[to])||result.isolated.includes(plan.rooms[from])
    const items=apart?[]:(result.repairs().get(nameAt(to))?.fixes??[]).map(item=>({item,kind:kindOf(plan,item)})).sort((a,b)=>unsure(a)-unsure(b)),sure=items.filter(i=>!unsure(i))
    const door=sure.find(({kind,item})=>kind==='door'&&item.widthMm&&result.causes.get(item)?.some(c=>c.kind==='width'))
    if(door){
      const {item}=door,need=result.causes.get(item).find(c=>c.kind==='width').need
      compare.hidden=false
      compare.textContent=doorNumber(plan.doors.indexOf(item))+' · '+T('문 폭 비교','Compare widths','幅を比較')+' (+'+num(need-item.widthMm,3)+' mm)'
      compare.onclick=()=>compareDoor(item,need)
    }
    const fault=apart&&faults.length?faultText(plan,faults[0]):null,mended=fault?.fix&&repair(plan,faults[0])
    const why=fault?[fault.text]:apart?[T(quote(nameAt(to))+'까지 이어지는 문이 없습니다.','No door leads to '+quote(nameAt(to))+' from here.',quote(nameAt(to))+'へつながるドアがありません。')]:items.length?[itemText(plan,result,current().limits,items[0])+(items.length>1?T(' 외 '+(items.length-1)+'곳',' and '+(items.length-1)+' more','、ほか'+(items.length-1)+'か所'):'')]:[]
    show(big(T('갈 수 없습니다','No way through','通れません'),'bad-text'),...why.map(text=>el('p',{textContent:text})),
      ...(mended?[el('button',{type:'button',className:'primary',textContent:fault.fix,onclick:()=>{change(mended);$('swap').focus({preventScroll:true})}})]:[]),
      ...(sure.length?[el('button',{type:'button',className:'primary',textContent:tryText(sure),onclick:()=>{applyAll(sure);$('swap').focus({preventScroll:true})}})]:[]))
  }
  function showClosures(){
    const box=$('closures')
    box.hidden=!result?.path?.length
    if(box.hidden) return
    const {flat,limits}=current()
    box.lastElementChild.replaceChildren(...result.path.map(({d})=>{
      const shut={...plan,doors:plan.doors.map(x=>x===d?{...x,closed:true}:x)}
      const next=analyze(shut,nameAt(from),nameAt(to),flat,limits),more=next.path&&next.length-result.length
      return el('li',{},el('span',{textContent:doorName(plan,plan.doors.indexOf(d))}),
        next.path?el('b',{textContent:metres(next.length)+' (+'+metres(more)+')'})
          :openQuestions(shut,nameAt(from),nameAt(to),flat,limits,next).path?el('b',{className:'warm-text',textContent:T('측정 필요','measure first','要計測')}):el('b',{className:'bad-text',textContent:T('다른 길 없음','no other way','ほかの経路なし')}))
    }))
  }

  /* What to fix: faults in the drawing, then the work in order, then shortcuts. */
  function showFixes(){
    const box=$('fixes'),focused=box.contains(document.activeElement),list_=[]
    const row=(title,detail,label,act,cls,open)=>list_.push({title,detail,label,act,cls,open})
    for(const f of faults){
      const {text,fix,enter,remove}=faultText(plan,f)
      if(f.code==='empty') continue
      if(fix&&repair(plan,f)) row(text,'',fix,()=>change(repair(plan,f)),'bad-text')
      else if(enter) row(text,'',enter,()=>{choose({kind:'room',i:f.room});$('item').querySelector('input[aria-invalid],input:not([value])')?.focus()},'bad-text')
      else row(text,'',remove??T('지우기','Remove it','消す'),()=>{
        const next=copy(plan)
        if(f.obstacle!==undefined) next.obstacles.splice(f.obstacle,1)
        else if(f.door!==undefined) next.doors.splice(f.door,1)
        else next.rooms.splice(f.room,1)
        change(next)
      },'bad-text')
    }
    if(result){
      const {flat,limits}=current(),opens=names=>T(list(names)+'에 갈 수 있게 됩니다','opens '+list(names),list(names)+'へ行けるようになる')
      // A room without a door is often only the other half of a fault above.
      if(!faults.length) for(const r of result.isolated) row(T(quote(r.name)+'까지 이어지는 문이 없습니다.','No door leads to '+quote(r.name)+'.',quote(r.name)+'へつながるドアがありません。'),'',
        T('문 놓기','Place a door','ドアを置く'),()=>{use('door');map.scrollIntoView({block:'nearest'})},'bad-text')
      const seen=new Set()
      for(const {items,opened} of repairPlan(plan,nameAt(from),flat,limits)){
        items.forEach(({item})=>seen.add(item))
        const open=items.find(unsure),known=items.some(i=>!unsure(i)),text=items.map(i=>itemText(plan,result,limits,i)).join('\n')
        row(text,open?T(list(opened)+'에 갈 수 있는지는 실측 필요','measure to know about '+list(opened),list(opened)+'へ行けるかは計測が必要'):opens(opened),
          known?T('고쳐 보기','Try it','直してみる'):askText(open),()=>known?applyAll(items):enter(open),'',!known)
      }
      for(const i of improvements(plan,nameAt(from),nameAt(to),flat,limits)){
        if(seen.has(i.item)||i.saved<100) continue
        const open=unsure(i),by=metres(i.saved)
        row(itemText(plan,result,limits,i),open?T('지나갈 수 있으면 이 길이 '+by+' 짧아집니다','if it can be passed, this way gets '+by+' shorter','通れれば、この経路が '+by+' 短くなる')
          :T('이 길이 '+by+' 짧아집니다','this way gets '+by+' shorter','この経路が '+by+' 短くなる'),open?askText(i):T('고쳐 보기','Try it','直してみる'),()=>open?enter(i):applyAll([i]),'',open)
      }
    }
    $('all').hidden=list_.filter(r=>r.act&&!r.open).length<2||!result&&!faults.every(f=>repair(plan,f))
    box.replaceChildren(...list_.map(({title,detail,label,act,cls,open})=>el('li',{},
      el('div',{},...title.split('\n').map(t=>el('div',{className:cls??'',textContent:t})),detail&&el('small',{className:open?'warm-text':'good-text',textContent:'→ '+detail})),
      el('button',{type:'button',textContent:label,onclick:act}))))
    if(!list_.length&&plan.rooms.length) box.append(el('li',{},el('span',{className:'good-text',textContent:
      T('도면 오류가 없고 모든 방이 연결됩니다.','The drawing has no fault and every room can be reached.','図面に誤りはなく、すべての部屋へ行けます。')})))
    if(focused) (box.querySelector('button')??map).focus({preventScroll:true})
  }
  $('all').onclick=()=>{
    const before=snapshot(),{flat,limits}=current()
    let next=plan
    for(let i=0;i<50;i++){
      const f=inspect(next)[0],mended=f&&repair(next,f)
      if(f&&!mended) break
      if(mended){next=mended;continue}
      const unknown=unrecorded(analyze(next,next.rooms[from].name,next.rooms[to].name,flat,limits))
      const step=repairPlan(next,next.rooms[from].name,flat,limits).find(({items})=>items.some(({item})=>!unknown.has(item)))
      if(!step) break
      for(const {item,kind} of step.items){
        // Each repair returns a new plan, so find the item again by its place.
        const now=(kind==='door'?next.doors:kind==='turn'?next.rooms:next.obstacles).find(o=>o.x===item.x&&o.y===item.y)
        next=meet(next,{item:now,kind},{flat,limits})
      }
    }
    change(next,before)
  }

  /* The selected thing, in numbers */
  let shown='',sync=[]
  function showItem(){
    const box=$('item'),key=[lang,tool,pick?.kind,pick?.i,marks.length,source==='own',plan.rooms.length,plan.doors.length,plan.obstacles.length].join()
    if(key===shown){
      sync.forEach(fn=>fn())
      return
    }
    shown=key
    sync=[]
    const thing=pick&&(pick.kind==='room'?plan.rooms:pick.kind==='door'?plan.doors:plan.obstacles)[pick.i]
    const get=()=>(pick.kind==='room'?plan.rooms:pick.kind==='door'?plan.doors:plan.obstacles)[pick.i]
    const set=(key,value)=>{
      const next=copy(plan),target=(pick.kind==='room'?next.rooms:pick.kind==='door'?next.doors:next.obstacles)[pick.i]
      if(value===undefined) delete target[key]
      else target[key]=value
      change(next)
    }
    // Lengths are typed in metres and kept in millimetres.
    function number(label,key,{by=1000,unit='m',empty=false,hint,min=0,after}={}){
      const input=el('input',{type:'number',step:'any',inputMode:'decimal'})
      input.onchange=()=>{
        const text=input.value.trim(),value=by===1000?Math.round(Number(text)*10000)/10:Number(text)
        const good=text!==''&&Number.isFinite(value)&&value>=min
        input.toggleAttribute('aria-invalid',false)
        if(text===''&&empty) set(key,undefined)
        else if(good){set(key,value);after?.(value)}
        else input.setAttribute('aria-invalid','true')
      }
      const show=()=>{
        const value=get()?.[key]
        if(!quiet(input)) input.value=Number.isFinite(value)?shownAs(value/by,by):''
        input.placeholder=hint?.()??''
        if(!empty&&!Number.isFinite(value)) input.setAttribute('aria-invalid','true')
        else input.removeAttribute('aria-invalid')
      }
      show()
      sync.push(show)
      return el('label',{className:'field'},el('span',{textContent:label}),el('span',{className:'unit'},input,unit))
    }
    const place=()=>[number('x','x',{min:-1e9}),number('y','y',{min:-1e9})]
    const size=()=>[number(T('가로','Width','横'),'w',{min:1}),number(T('세로','Depth','縦'),'h',{min:1})]
    const select=el('select',{'aria-label':T('고른 것','Selected item','選んだもの')})
    const fill=()=>{
      const groups=[['room',T('방','Rooms','部屋')],['door',T('문','Doors','ドア')],['block',T('가구','Furniture','家具')]]
      select.replaceChildren(new Option(T('문이나 방 고르기','Choose a door or a room','ドアか部屋を選ぶ'),''),...groups.map(([kind,label])=>
        el('optgroup',{label},...items().filter(x=>x.kind===kind).map(x=>new Option(itemName(x),x.kind+' '+x.i)))).filter(g=>g.children.length))
      select.value=pick?pick.kind+' '+pick.i:''
    }
    fill()
    sync.push(()=>quiet(select)||fill())
    select.onchange=()=>{
      const [kind,i]=select.value.split(' ')
      choose(kind?{kind,i:+i}:null)
      $('item').querySelector('select').focus({preventScroll:true})
    }
    const remove=el('button',{type:'button',textContent:T('지우기','Delete','削除'),onclick:erase})
    const head=el('div',{className:'head'},select,thing&&remove)
    const hint=text=>el('p',{className:'hint',textContent:text})
    if(tool==='scale'){
      const input=el('input',{type:'number',step:'any',min:0,inputMode:'decimal'})
      const words=hint(marks.length<2?T('1/3 · 길이를 아는 곳의 양 끝을 누르세요. 긴 벽일수록 정확합니다.','1/3 · Mark both ends of a length you know. A long wall works best.','1/3 · 長さが分かる場所の両端を押してください。長い壁ほど正確です。')
        :T('1/3 · 두 점 사이의 실제 길이를 넣으세요.','1/3 · Enter the real length between the two points.','1/3 · 2点間の実際の長さを入力してください。'))
      const done=()=>{
        if(Number(input.value)>0) return scalePicture(Number(input.value)*1000)
        input.setAttribute('aria-invalid','true')
        words.setAttribute('role','alert')
        words.className='hint bad-text'
        words.textContent=T('0보다 큰 길이를 미터로 넣어 주세요.','Enter a length in metres, more than 0.','0より大きい長さをメートルで入力してください。')
        input.focus({preventScroll:true})
      }
      input.onkeydown=e=>{if(e.key==='Enter') done()}
      box.replaceChildren(...[words,
        marks.length===2&&el('label',{className:'field'},el('span',{textContent:T('실제 길이','Real length','実際の長さ')}),el('span',{className:'unit'},input,'m')),
        marks.length===2&&el('button',{type:'button',className:'primary',textContent:T('맞추기','Set the scale','合わせる'),onclick:done}),
        el('button',{type:'button',className:'quiet',textContent:T('건너뛰기','Skip','とばす'),onclick:()=>{marks=[];use('room')}})].filter(Boolean))
      if(marks.length===2) input.focus({preventScroll:true})
      return
    }
    if(!thing){
      const step=picture?{room:'2/3 · ',door:'3/3 · '}[tool]??'':''
      box.replaceChildren(...(tool==='pick'?[head]:[]),hint(step+{
        pick:plan.rooms.length?T('문을 끌어 옮기세요. 문을 누르면 폭을 바꿀 수 있습니다.','Drag a door to move it, or press it to change its width.','ドアをドラッグして動かすか、押して幅を変えてみてください。')
          :T('‘방’을 고르고 도면 위에서 끌어 그리세요.','Choose “Room” and drag on the sheet.','「部屋」を選び、図面の上でドラッグしてください。'),
        room:T('방의 한쪽 모서리에서 반대쪽까지 끄세요. 벽 두께의 가운데까지 그리면 이웃한 방과 저절로 붙습니다.','Drag from one corner of a room to the opposite one, up to the middle of its walls. Neighbours snap together.','部屋の角から反対の角までドラッグしてください。壁の中心まで描くと、隣の部屋と自動でつながります。'),
        door:T('두 방 사이의 벽을 누르면 문이 놓입니다.','Press a wall between two rooms to place a door.','2つの部屋の間の壁を押すとドアを置けます。'),
        block:T('길을 좁히는 가구가 있는 자리를 끌어서 그리세요.','Drag where furniture narrows the way.','道を狭める家具の場所をドラッグして描いてください。')
      }[tool]),...(tool!=='pick'?[el('p',{className:'hint keys',textContent:T('키보드: 도면에서 Enter를 누르면 하나가 놓이고, 자리와 크기는 숫자로 넣습니다.','Keyboard: press Enter on the drawing to place one, then type its place and size.','キーボード: 図面でEnterを押すと1つ置かれ、位置と大きさは数字で入れます。')})]:[]),...(tool!=='pick'?[el('button',{type:'button',textContent:T('다 그렸어요','Done','描き終わった'),onclick:()=>use(tool==='room'&&plan.doors.length===0?'door':'pick')})]:[]))
      return
    }
    if(pick.kind==='door'){
      const floor=el('select')
      const slope=number(T('경사','Slope','勾配'),'slopePct',{by:1,unit:'%',empty:true})
      const state=()=>get()?.step?'step':get()?.slopePct>0?'slope':get()?.step===false&&get()?.slopePct===0?'level':'unknown'
      const show=()=>{
        floor.replaceChildren(...[['level',T('평평함','Level','平ら')],['step',T('단차 있음','A step','段差あり')],['slope',T('경사 있음','A slope','勾配あり')],['unknown',T('기록 없음','Not recorded','記録なし')]].map(([v,t])=>new Option(t,v)))
        floor.value=state()
        slope.hidden=state()!=='slope'
      }
      show()
      sync.push(()=>quiet(floor)?slope.hidden=state()!=='slope':show())
      floor.onchange=()=>{
        const next=copy(plan),d=next.doors[pick.i],v=floor.value
        if(v==='unknown') delete d.step,delete d.slopePct
        else d.step=v==='step',d.slopePct=v==='slope'?d.slopePct||5:0
        change(next)
      }
      const shut=el('input',{type:'checkbox',onchange:()=>set('closed',shut.checked||undefined)})
      const showShut=()=>{shut.checked=!!get()?.closed}
      showShut()
      sync.push(showShut)
      box.replaceChildren(head,number(T('폭','Width','幅'),'widthMm',{empty:true,min:1,hint:()=>'?',after:mm=>{if(tool==='door') newWidth=mm}}),
        el('label',{className:'field'},el('span',{textContent:T('바닥','Floor','床')}),floor),slope,el('i',{className:'break'}),...place(),
        el('label',{className:'check'},shut,el('span',{textContent:T('닫힘','Closed','閉鎖')})))
    }else if(pick.kind==='room'){
      const name=el('input',{type:'text',maxLength:40,onchange:()=>set('name',name.value)})
      const showName=()=>{if(!quiet(name)) name.value=get()?.name in exampleNames?roomName(get().name):get()?.name??''}
      showName()
      sync.push(showName)
      box.replaceChildren(head,el('label',{className:'field name'},el('span',{textContent:T('이름','Name','名前')}),name),...place(),...size(),
        number(T('회전 공간','Turning space','回転スペース'),'turnMm',{empty:true,hint:()=>get()?num(Math.min(get().w,get().h)/1000,2):''}))
      head.lastElementChild.before(el('button',{type:'button',textContent:T('여기서 출발','Start here','ここから出発'),onclick:()=>{from=pick.i;refresh()}}),
        el('button',{type:'button',textContent:T('여기로 도착','Go here','ここへ到着'),onclick:()=>{to=pick.i;refresh()}}))
    }else box.replaceChildren(head,...place(),...size())
  }
  function choose(next){
    pick=next
    showMap()
    showItem()
  }
  function use(next){
    tool=next
    if(tool!=='pick') pick=null
    if(tool!=='scale') marks=[]
    for(const b of $('tools').children) b.setAttribute('aria-pressed',b.dataset.tool===tool)
    refresh()
  }
  // A drawing begins with a step to read: on a phone it starts below the screen.
  function begun(next){
    use(next)
    if($('item').getBoundingClientRect().bottom>innerHeight) map.parentNode.scrollIntoView()
  }
  function erase(){
    if(!pick) return
    const next=copy(plan),{kind,i}=pick
    next[{room:'rooms',door:'doors',block:'obstacles'}[kind]].splice(i,1)
    const before=snapshot()
    if(kind==='room'){
      if(from>i) from--
      if(to>i) to--
    }
    pick=null
    change(next,before)
    map.focus({preventScroll:true})
  }

  /* Drawing and dragging */
  const reach=touch=>(touch?24:14)*board.unit()
  function grab(p,touch){
    if(tool!=='pick') return null
    const near=(q,r=reach(touch))=>Math.hypot(q.x-p.x,q.y-p.y)<=r
    const handle=board.handles(plan,pick).filter(h=>near(h)).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0]
    if(handle) return {what:'handle',side:handle.side,...pick}
    const doors=plan.doors.map((d,i)=>({i,mm:Math.hypot(d.x-p.x,d.y-p.y)})).filter(d=>d.mm<=reach(touch)).sort((a,b)=>a.mm-b.mm)
    if(doors.length) return {what:'move',kind:'door',i:doors[0].i}
    const i=plan.obstacles.findLastIndex(b=>p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h)
    return i<0?null:{what:'move',kind:'block',i}
  }
  const roomAt=p=>plan.rooms.findLastIndex(r=>p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h)
  // Walls that are already there attract, otherwise round to a handy step.
  function snap(value,axis,skip){
    const span=axis==='x'?'w':'h',step=board.unit()<25?50:100
    const lines=plan.rooms.filter(r=>r!==skip).flatMap(r=>[r[axis],r[axis]+r[span]]).filter(Number.isFinite)
    const near=lines.sort((a,b)=>Math.abs(a-value)-Math.abs(b-value))[0]
    return near!==undefined&&Math.abs(near-value)<11*board.unit()?near:Math.round(value/step)*step
  }
  function moved(first,g,p,start){
    const next=copy(first)
    if(g.what==='handle'&&g.kind==='room') return moveWall(first,g.i,g.side,g.side==='left'||g.side==='right'?snap(p.x,'x',first.rooms[g.i]):snap(p.y,'y',first.rooms[g.i]))
    if(g.what==='handle'){
      const b=next.obstacles[g.i]
      b.w=Math.max(100,snap(p.x,'x')-b.x)
      b.h=Math.max(100,snap(p.y,'y')-b.y)
    }else if(g.kind==='block'){
      const b=next.obstacles[g.i],old=first.obstacles[g.i],x=old.x+p.x-start.x,y=old.y+p.y-start.y
      // Either side of the furniture may stick to a wall.
      const stick=(v,size,axis)=>{
        const low=snap(v,axis),high=snap(v+size,axis)-size
        return Math.abs(low-v)<=Math.abs(high-v)?low:high
      }
      b.x=stick(x,b.w,'x')
      b.y=stick(y,b.h,'y')
    }else{
      const d=next.doors[g.i],wall=nearestWall(next.rooms.filter(r=>Number.isFinite(r.x+r.y+r.w+r.h)),p,(d.widthMm||900)/2)
      if(wall&&wall.distance<26*board.unit()) Object.assign(d,{x:Math.round(wall.x),y:Math.round(wall.y)})
      else Object.assign(d,{x:Math.round(p.x/10)*10,y:Math.round(p.y/10)*10})
    }
    return next
  }
  const box=(a,b)=>{
    const x=[snap(a.x,'x'),snap(b.x,'x')].sort((p,q)=>p-q),y=[snap(a.y,'y'),snap(b.y,'y')].sort((p,q)=>p-q)
    return {x:x[0],y:y[0],w:x[1]-x[0],h:y[1]-y[0]}
  }
  let press=null
  // A touch on something that can be dragged must not scroll the page.
  map.addEventListener('touchstart',e=>{if(e.touches.length===1&&(tool!=='pick'||grab(board.at(e.touches[0]),true))) e.preventDefault()},{passive:false})
  map.onpointerdown=e=>{
    if(e.button||press) return
    const p=board.at(e)
    press={id:e.pointerId,p,x:e.clientX,y:e.clientY,g:grab(p,e.pointerType!=='mouse'),first:plan,before:snapshot(),moved:false}
    map.setPointerCapture(e.pointerId)
  }
  map.onpointermove=e=>{
    if(!press||press.id!==e.pointerId){
      if(!press&&tool==='pick') map.style.cursor=grab(board.at(e),false)?'grab':''
      return
    }
    if(!press.moved&&Math.hypot(e.clientX-press.x,e.clientY-press.y)<5) return
    press.moved=true
    const p=board.at(e)
    if(tool==='room'||tool==='block') draft=box(press.p,p),showMap()
    else if(press.g){
      if(press.g.what==='move') pick={kind:press.g.kind,i:press.g.i}
      plan=moved(press.first,press.g,p,press.p)
      refresh()
    }else if(tool==='pick'&&board.zoomed()) board.pan(p.x-press.p.x,p.y-press.p.y),showMap()
  }
  map.onpointerup=e=>{
    if(!press||press.id!==e.pointerId) return
    const {p,g,first,before,moved:did}=press
    press=null
    map.focus({preventScroll:true})
    if(did&&g&&tool==='pick'){
      const next=plan
      plan=first
      return change(next,before)
    }
    if(tool==='scale'&&!did){
      // Two marks in one place measure nothing: the second press moves the first.
      marks=marks.length===1&&Math.hypot(p.x-marks[0].x,p.y-marks[0].y)>reach(false)?[...marks,p]:[p]
      showMap()
      return showItem()
    }
    if((tool==='room'||tool==='block')&&draft) return add(draft,e.pointerType==='mouse')
    if(tool==='door'&&!did) return addDoor(p)
    if(tool==='pick'&&!did){
      const i=roomAt(p)
      choose(g&&g.what==='move'?{kind:g.kind,i:g.i}:g?pick:i>=0?{kind:'room',i}:null)
    }
  }
  map.onpointercancel=()=>{
    if(!press) return
    plan=press.first
    press=draft=null
    refresh()
  }
  function add(shape,typing){
    draft=null
    if(shape.w<300&&tool==='room'||shape.w<100||shape.h<(tool==='room'?300:100)) return showMap()
    const next=copy(plan)
    if(tool==='block'){
      next.obstacles.push(shape)
      const i=next.obstacles.length-1
      tool='pick'
      pick={kind:'block',i}
      change(next)
      return use2()
    }
    let n=next.rooms.length+1
    const label=()=>T('방 ','Room ','部屋 ')+n
    while(next.rooms.some(r=>r.name===label())) n++
    next.rooms.push({name:label(),...shape})
    pick={kind:'room',i:next.rooms.length-1}
    if(next.rooms.length===2) to=1
    change(next)
    // The next thing anybody does is to give it a name.
    if(typing) $('item').querySelector('.name input')?.select()
  }
  // Mark the tool as chosen without dropping the selection.
  function use2(){
    for(const b of $('tools').children) b.setAttribute('aria-pressed',b.dataset.tool===tool)
    showMap()
    showItem()
  }
  function addDoor(p){
    const good=plan.rooms.filter(r=>Number.isFinite(r.x+r.y+r.w+r.h))
    const wall=nearestWall(good,p,(newWidth??900)/2)
    if(!wall||wall.distance>30*board.unit()) return say(T('두 방이 맞닿은 벽 가까이를 눌러 주세요.','Press closer to a wall between two rooms.','2つの部屋が接する壁の近くを押してください。'))
    say()
    const next=copy(plan)
    next.doors.push({x:Math.round(wall.x),y:Math.round(wall.y),...(newWidth&&{widthMm:newWidth}),step:false,slopePct:0})
    pick={kind:'door',i:next.doors.length-1}
    change(next)
    $('item').querySelector('input')?.focus({preventScroll:true})
  }
  // Without a pointer: a room beside the newest one, a door in a wall that has
  // none, furniture in the middle of the newest room. The fields do the rest.
  function placeOne(){
    const rooms=plan.rooms.filter(r=>Number.isFinite(r.x+r.y+r.w+r.h)).reverse()
    if(tool==='room'){
      const w=4000,h=3000,{x,y,width:vw,height:vh}=map.viewBox.baseVal
      const spots=rooms.flatMap(r=>[{x:r.x+r.w,y:r.y,w,h:r.h},{x:r.x,y:r.y+r.h,w:r.w,h},{x:r.x-w,y:r.y,w,h:r.h},{x:r.x,y:r.y-h,w:r.w,h}])
        .filter(s=>!rooms.some(r=>s.x<r.x+r.w&&s.x+s.w>r.x&&s.y<r.y+r.h&&s.y+s.h>r.y))
      const seen=spots.find(s=>s.x>=x&&s.y>=y&&s.x+s.w<=x+vw&&s.y+s.h<=y+vh)
      add(seen??spots[0]??{x:1000,y:1000,w,h},true)
      if(spots.length&&!seen){
        board.fit(plan,picture)
        showMap()
      }
    }else if(tool==='door'){
      const on=(a,b,d)=>{const wall=nearestWall([a,b],d);return wall&&wall.distance<1}
      for(const [i,a] of rooms.entries()) for(const b of rooms.slice(i+1)){
        const wall=nearestWall([a,b],{x:a.x+a.w/2,y:a.y+a.h/2},(newWidth??900)/2)
        if(wall&&!plan.doors.some(d=>on(a,b,d))) return addDoor(wall)
      }
      say(T('문이 없는 벽이 더 없습니다. 방을 맞붙여 그리면 그 사이에 문을 놓을 수 있습니다.','No wall is left without a door. A door goes between two rooms that touch.','ドアのない壁はもうありません。隣り合う部屋の間にドアを置けます。'))
    }else if(rooms.length){
      const r=rooms[0],w=Math.min(800,r.w/2),h=Math.min(600,r.h/2)
      add({x:Math.round(r.x+(r.w-w)/2),y:Math.round(r.y+(r.h-h)/2),w:Math.round(w),h:Math.round(h)})
    }
  }
  const inField=e=>e.target.closest?.('input,select,textarea,dialog')
  map.onkeydown=e=>{
    const step=e.shiftKey?10:100,by={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
    if(by&&pick&&pick.kind!=='room'){
      e.preventDefault()
      const next=copy(plan)
      if(pick.kind==='block'){
        const b=next.obstacles[pick.i]
        b.x+=by[0]*step
        b.y+=by[1]*step
      }else{
        const d=next.doors[pick.i],wall=nearestWall(next.rooms,{x:d.x+by[0]*step,y:d.y+by[1]*step},(d.widthMm||900)/2)
        if(wall) Object.assign(d,{x:Math.round(wall.x),y:Math.round(wall.y)})
      }
      change(next)
    }else if((e.key==='Enter'||e.key===' ')&&['room','door','block'].includes(tool)){
      e.preventDefault()
      placeOne()
    }else if(e.key==='Delete'||e.key==='Backspace') pick&&(e.preventDefault(),erase())
    else if(e.key==='Escape') tool==='pick'?choose(null):use('pick')
  }
  addEventListener('keydown',e=>{
    if(lens.open||$('trial').open||!(e.ctrlKey||e.metaKey)||inField(e)) return
    const key=e.key.toLowerCase()
    if(key==='z'||key==='y'){
      e.preventDefault()
      travel(key==='z'&&!e.shiftKey)
    }
  })

  /* My own plan: a picture to trace, an empty sheet or a saved file */
  const dialog=$('begin')
  $('mine').onclick=()=>dialog.showModal()
  $('notNow').onclick=()=>dialog.close()
  dialog.onclick=e=>{if(e.target===dialog) dialog.close()}
  $('byHand').onclick=()=>{
    dialog.close()
    picture=null
    say()
    startMine({mmPerUnit:1,rooms:[],doors:[],obstacles:[]})
    begun('room')
  }
  const askFile=kind=>{
    $('file').accept=kind
    $('file').value=''
    $('file').click()
  }
  $('byPicture').onclick=()=>askFile('image/*')
  $('byFile').onclick=()=>askFile('.json,application/json')
  $('file').onchange=()=>open($('file').files[0])
  function open(file){
    if(!file) return
    if(dialog.open) dialog.close()
    if(file.type.startsWith('image/')) return openPicture(file)
    if(file.type==='application/pdf') return say(T('PDF는 읽지 못합니다. 화면을 캡처해서 붙여넣어 주세요.','PDF files cannot be read. Take a screenshot and paste it here.','PDFは読み込めません。スクリーンショットを貼り付けてください。'))
    file.text().then(text=>{
      const next=fromFile(text)
      picture=null
      say()
      startMine(next)
    }).catch(problem)
  }
  function problem(error){
    say({large:T('도면이 너무 큽니다. 방 200개, 문 600개까지 엽니다.','The plan is too large: 200 rooms and 600 doors at most.','図面が大きすぎます。部屋200室、ドア600か所まで開けます。'),
      link:T('링크에 든 도면을 읽지 못했습니다. 주소가 끝까지 복사됐는지 확인해 주세요.','The plan in this link could not be read. Check that the whole address was copied.','リンクの図面を読み取れませんでした。アドレス全体がコピーされているか確認してください。')
    }[error.code]??T('이 화면에서 저장한 도면 파일이 아닙니다.','This is not a plan saved on this page.','この画面で保存した図面ファイルではありません。'))
  }
  function openPicture(file){
    const image=new Image()
    image.onload=()=>{
      if(picture) URL.revokeObjectURL(picture.href)
      const size={w:image.naturalWidth,h:image.naturalHeight}
      const long=Math.max(size.w,size.h)
      // Going on with an own plan keeps it, for whoever reopens the picture.
      const mine=source==='own'&&plan.rooms.length?plan:null
      picture={href:image.src,...size,k:mine?Math.max(...mine.rooms.map(r=>Math.max(r.x+r.w,r.y+r.h)))/long:20000/long}
      say()
      startMine(mine??{mmPerUnit:1,rooms:[],doors:[],obstacles:[]})
      begun('scale')
    }
    image.onerror=()=>{
      URL.revokeObjectURL(image.src)
      say(T('이 그림을 열 수 없습니다. PNG나 JPG로 바꿔 보세요.','This picture cannot be opened. Try PNG or JPG.','この画像は開けません。PNGかJPGでお試しください。'))
    }
    image.src=URL.createObjectURL(file)
  }
  function scalePicture(mm){
    const k=picture.k*mm/Math.hypot(marks[0].x-marks[1].x,marks[0].y-marks[1].y),by=k/picture.k
    if(!(k>0)||!Number.isFinite(k)) return
    picture={...picture,k}
    const grow=o=>({...o,x:Math.round(o.x*by),y:Math.round(o.y*by),...(o.w&&{w:Math.round((o.x+o.w)*by)-Math.round(o.x*by),h:Math.round((o.y+o.h)*by)-Math.round(o.y*by)})})
    if(plan.rooms.length) change({...plan,rooms:plan.rooms.map(grow),doors:plan.doors.map(grow),obstacles:plan.obstacles.map(grow)})
    marks=[]
    board.fit(plan,picture)
    use('room')
  }
  addEventListener('paste',e=>{
    const file=[...e.clipboardData?.files??[]].find(f=>f.type.startsWith('image/'))
    if(file){e.preventDefault();open(file)}
  })
  addEventListener('dragover',e=>{e.preventDefault();document.body.classList.add('drop')})
  addEventListener('dragleave',e=>{if(!e.relatedTarget) document.body.classList.remove('drop')})
  addEventListener('drop',e=>{
    e.preventDefault()
    document.body.classList.remove('drop')
    open(e.dataTransfer.files[0])
  })

  $('save').onclick=()=>{
    download('floorplan.json',toFile(plan))
    const address=$('save').dataset.wayfinding
    if(address) say(T('저장했습니다. ','Saved. In ','保存しました。'),
      el('a',{href:address,target:'_blank',rel:'noopener',textContent:'Wayfinding'}),
      T('의 ‘내 도면 열기’로 이 파일을 열면 차례대로 따라가는 길 안내와 로봇 일정이 나옵니다.',', “Open my plan” turns this file into directions step by step and a timetable for robots.','の「自分の図面を開く」でこのファイルを開くと、順を追った道案内とロボットの予定が出ます。'))
  }
  $('share').onclick=async()=>{
    const {flat,limits}=current(),url=new URL(location.pathname,location.href),hash=new URLSearchParams({from,to,who})
    if(who==='own') hash.set('limits',[limits.minWidthMm??'',limits.minTurnMm??'',limits.maxSlopePct??'',flat?1:''].join('_'))
    url.search='?role=guest'
    try{url.hash='plan='+await pack(plan)+'&'+hash}
    catch{return say(T('이 브라우저에서는 링크를 만들 수 없습니다. ‘저장’으로 파일을 보내 주세요.','This browser cannot make the link. Use Save and send the file.','このブラウザではリンクを作れません。「保存」でファイルを送ってください。'))}
    const open=el('a',{href:url.href,target:'_blank',rel:'noopener',textContent:T('열어 보기','Open it','開いてみる')})
    let copied=true
    try{await navigator.clipboard.writeText(url.href)}catch{copied=false}
    const address=el('input',{type:'text',readOnly:true,value:url.href,'aria-label':T('링크','Link','リンク'),onfocus:()=>address.select()})
    // An address on this computer opens nowhere else.
    if(location.protocol==='file:') return say(T('이 링크는 이 컴퓨터에서만 열립니다. 다른 사람에게 보내려면 이 폴더를 웹에 올린 뒤 다시 만드세요.','This link works on this computer only. To send one, put this folder on a web site first.','このリンクはこのパソコンでだけ開けます。送るには、このフォルダーをウェブに置いてから作り直してください。')+' ',open)
    say((copied?T('링크를 복사했습니다.','Link copied.','リンクをコピーしました。'):T('이 링크를 복사해 보내세요.','Copy this link and send it.','このリンクをコピーして送ってください。'))+' '+
      T('도면은 링크 안에 들어 있고 서버에 올라가지 않습니다.','The plan is inside the link and is not uploaded.','図面はリンクの中に入っていて、サーバーには送られません。')+' ',open,copied?'':address)
  }

  /* Controls */
  for(const b of $('tools').children) b.onclick=()=>use(b.dataset.tool)
  $('plan').onchange=()=>load($('plan').value)
  $('undo').onclick=()=>travel(true)
  $('redo').onclick=()=>travel(false)
  $('closer').onclick=()=>{
    const d=pick&&(pick.kind==='door'?plan.doors[pick.i]:pick.kind==='room'?plan.rooms[pick.i]:plan.obstacles[pick.i])
    board.zoom(1.6,d&&Number.isFinite(d.x+d.y)?{x:d.x+(d.w??0)/2,y:d.y+(d.h??0)/2}:undefined)
    showMap()
  }
  $('farther').onclick=()=>{board.zoom(1/1.6);showMap()}
  $('src').onchange=()=>{from=+$('src').value;refresh()}
  $('dst').onchange=()=>{to=+$('dst').value;refresh()}
  $('swap').onclick=()=>{[from,to]=[to,from];refresh()}
  // Any change of a limit starts from the traveller that was chosen.
  function limit(key,value){
    const {flat,limits}=current(),next={...limits}
    if(value===undefined) delete next[key]
    else next[key]=value
    own={flat,limits:next}
    who='own'
    refresh()
  }
  $('slide').oninput=()=>limit('minWidthMm',+$('slide').value>500?+$('slide').value:undefined)
  for(const [id,key,by] of [['width','minWidthMm',1000],['turn','minTurnMm',1000],['slope','maxSlopePct',1]]) $(id).onchange=()=>{
    const text=$(id).value.trim(),value=by===1000?Math.round(Number(text)*10000)/10:Number(text)
    if(text!==''&&!(value>0||by===1&&value===0)) return $(id).setAttribute('aria-invalid','true')
    limit(key,text===''?undefined:value)
  }
  $('flat').onchange=()=>{
    own={flat:$('flat').checked,limits:current().limits}
    who='own'
    refresh()
  }
  onLang(()=>{shown='';say();refresh();seat()})
  let wide=0
  new ResizeObserver(()=>requestAnimationFrame(()=>{
    // Text keeps its size, so the drawing is made again for a new width. The
    // height does not count: the bars of a phone browser come and go.
    if(map.clientWidth!==wide){
      wide=map.clientWidth
      seat()
      if(!board.zoomed()) board.fit(plan,picture)
      showMap()
    }
  })).observe(map)

  seat()
  const asked=new URLSearchParams(location.search).get('plan'),hash=new URLSearchParams(location.hash.slice(1))
  if(hash.has('plan')){
    load('clinic')
    unpack(hash.get('plan')).then(next=>startMine(next,{from:+hash.get('from')||0,to:+hash.get('to')||0})).catch(problem)
  }else{
    load(asked==='own'||exampleKeys.includes(asked)?asked:first)
    if(source!=='own'&&stored()?.plan.rooms.length) say(T('전에 그린 내 도면이 이 브라우저에 있습니다. ','The plan you drew before is kept in this browser. ','前に描いた図面がこのブラウザに残っています。'),
      el('button',{type:'button',textContent:T('이어서 하기','Open it','続ける'),onclick:()=>load('own')}))
  }
}
