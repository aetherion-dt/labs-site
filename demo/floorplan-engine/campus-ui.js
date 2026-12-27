/* The page about 100 made-up floors. The network is in campus.js. */
(()=>{
  const c=buildCampus(),role=new URLSearchParams(location.search).get('role'),staff=role==='staff'
  const names={'':['모두 열림','All open','すべて開通'],'West lift':['서쪽 승강기','West lift','西エレベーター'],'East lift':['동쪽 승강기','East lift','東エレベーター'],
    'Both lifts':['승강기 두 대 모두','Both lifts','エレベーター2基とも'],Bridge:['다리','Bridges','連絡橋'],Stairs:['계단','Stairs','階段']}
  const name=key=>T(...names[key]),links=key=>key==='Both lifts'?['West lift','East lift']:key?[key]:[]
  let from='A01-Z4',to='C48-M1',closed=staff?'':'Bridge',level=to.slice(0,3),follow=true,target='to',before=null
  const zone=id=>c.search(id)[0]
  const place=z=>T(z.tower+'동 '+z.floor+'층','Tower '+z.tower+', floor '+z.floor,z.tower+'棟 '+z.floor+'階')
  const kind=z=>z.code[0]==='M'?T('회의실 ','Meeting room ','会議室 ')+z.code.slice(1):T('방 ','Room ','部屋 ')+z.code
  const distance=path=>{
    const {metres:m,floors,bridges}=c.measure(path)
    return [num(m)+' m',floors&&T(floors+'개 층','over '+floors+(floors===1?' floor':' floors'),floors+'階分'),bridges&&T('다리 '+bridges+'개',bridges+(bridges===1?' bridge':' bridges'),'橋'+bridges+'本')].filter(Boolean).join(', ')
  }
  const jobs={staff:[['회의실 찾기','Find a meeting room','会議室を探す'],['가상의 건물 세 동에서 회의실까지 가는 길을 봅니다.','The way to a meeting room in three made-up towers.','架空の3棟で、会議室までの行き方を見ます。']],
    field:[['돌아가는 길 확인','Check a detour','迂回路を確認'],['막힌 곳을 고르면 돌아가는 길이 바로 보입니다. 건물은 가상입니다.','Choose what is closed and see the detour. The towers are made up.','止まっている場所を選ぶと迂回路が出ます。建物は架空のものです。']]}

  /* Drawing. Both pictures are in pixels, so text and lines keep their size. */
  const node=(tag,attrs,...children)=>{
    const n=document.createElementNS('http://www.w3.org/2000/svg',tag)
    for(const [k,v] of Object.entries(attrs)) if(v!=null&&v!==false) n.setAttribute(k,v)
    n.append(...children)
    return n
  }
  const hatch=id=>node('defs',{},node('pattern',{id,width:8,height:8,patternUnits:'userSpaceOnUse',patternTransform:'rotate(45)'},
    node('rect',{width:8,height:8,class:'under shut'}),node('rect',{width:2.5,height:8,class:'line shut'})))
  const shafts=[[0,'West lift'],[4,'Stairs'],[8,'East lift']]
  let grid
  function drawTowers(path,usual,impact,shut){
    const svg=$('towers'),w=svg.clientWidth||700,h=svg.clientHeight||260,narrow=w<520,top=16,foot=22,left=narrow?27:30,gap=narrow?22:46
    const high=(h-top-foot)/48,wide=(w-left-10-2*gap)/3,out=[hatch('cut')]
    const x=(tower,col)=>left+'ABC'.indexOf(tower)*(wide+gap)+(col+.5)*wide/9,y=floor=>h-foot-(floor-.5)*high
    grid={left,wide,gap,high,y0:h-foot}
    svg.setAttribute('viewBox','0 0 '+w+' '+h)
    for(let f=10;f<=40;f+=10) out.push(node('line',{x1:left-4,x2:w-8,y1:y(f)+high/2,y2:y(f)+high/2,stroke:'var(--line)'}),
      node('text',{x:left-7,y:y(f)+high/2+4,'font-size':narrow?11:12,'text-anchor':'end',class:'sign'},String(f)))
    for(const [tower,count] of Object.entries(c.towers)){
      const x0=left+'ABC'.indexOf(tower)*(wide+gap),state=f=>{
        const {lost,longer}=impact.get(tower+String(f).padStart(2,'0'))
        return lost?'lost':longer?'longer':''
      }
      // Neighbouring floors with the same result become one block.
      for(let f=1;f<=count;){
        let last=f
        while(last<count&&state(last+1)===state(f)) last++
        out.push(node('rect',{x:x0,y:y(last)-high/2,width:wide,height:(last-f+1)*high,class:'storey '+state(f),style:state(f)==='lost'?'fill:url(#cut)':null}))
        f=last+1
      }
      for(const [col,via] of shafts) out.push(node('line',{x1:x(tower,col),x2:x(tower,col),y1:y(1),y2:y(count),class:'shaft'+(shut.includes(via)?' closed':''),'stroke-width':shut.includes(via)?2.5:2,'stroke-dasharray':via==='Stairs'?'2 3':shut.includes(via)?'5 4':null}))
      out.push(node('rect',{x:x0,y:y(count)-high/2,width:wide,height:count*high,class:'outline','stroke-width':1.5}),
        node('text',{x:x0+wide/2,y:h-6,'font-size':14,'text-anchor':'middle',class:'sign strong'},T(tower+'동','Tower '+tower,tower+'棟')))
    }
    for(const [a,b] of ['AB','BC']){
      const x1=left+'ABC'.indexOf(a)*(wide+gap)+wide,x2=x1+gap,stop=shut.includes('Bridge')
      out.push(node('line',{x1,x2,y1:y(1),y2:y(1),class:'bridge'+(stop?' closed':''),'stroke-width':Math.max(4,high),'stroke-dasharray':stop?'4 4':null}))
      if(stop) out.push(node('text',{x:(x1+x2)/2,y:y(1)-8,'font-size':14,'text-anchor':'middle',class:'sign closed'},'✕'))
    }
    const line=way=>way.map(({zone:z})=>x(z.tower,z.x).toFixed(1)+','+y(z.floor).toFixed(1)).join(' ')
    if(usual&&(!path||line(usual)!==line(path))) out.push(node('polyline',{points:line(usual),class:'usual-way','stroke-width':2.5,'stroke-dasharray':'5 4'}))
    if(path) out.push(node('polyline',{points:line(path),class:'way','stroke-width':4}))
    const a=zone(from),b=zone(to),here=c.floors.get(level)[0]
    out.push(node('rect',{x:left+'ABC'.indexOf(here.tower)*(wide+gap)-3,y:y(here.floor)-Math.max(high,7)/2,width:wide+6,height:Math.max(high,7),rx:2,class:'here','stroke-width':2}))
    out.push(node('circle',{cx:x(a.tower,a.x),cy:y(a.floor),r:6,class:'origin','stroke-width':3.5}))
    if(a!==b) out.push(node('path',{class:'pin'+(path?'':' lost'),'stroke-width':1.5,transform:'translate('+x(b.tower,b.x)+' '+(y(b.floor)+1)+') scale(.8)',d:'M0 3C-8-7-10-11-10-15a10 10 0 0 1 20 0C10-11 8-7 0 3z'}))
    svg.replaceChildren(...out)
    svg.setAttribute('aria-label',[...'ABC'].map(t=>{
      const all=[...impact].filter(([l])=>l[0]===t),lost=all.filter(([,i])=>i.lost).length,longer=all.filter(([,i])=>!i.lost&&i.longer).length
      return T(t+'동: 끊긴 층 '+lost+', 멀어진 층 '+longer,'Tower '+t+': '+lost+' floors cut off, '+longer+' with a longer way',t+'棟: 行けない階 '+lost+'、遠くなる階 '+longer)
    }).join('. '))
  }
  function drawFloor(path,usual,shut,after,normal){
    const svg=$('floor'),w=svg.clientWidth||700,size=(w-8)/9,under=4+size*2,h=under+42,out=[hatch('cut2')],{tower,floor}=c.floors.get(level)[0]
    svg.style.setProperty('--floor',(w/h).toFixed(3))
    svg.setAttribute('viewBox','0 0 '+w+' '+h)
    // Doors and the way run below the room numbers.
    const mid=z=>[4+(z.x+.5)*size,4+(z.y+.68)*size],small=size<60,pin=size<34?.5:small?.8:1
    const mark=z=>small?[4+(z.x+1)*size-(pin<.7?7:11),mid(z)[1]]:mid(z)
    const change=z=>after[z.n]<0&&normal[z.n]>=0?' lost':after[z.n]>normal[z.n]?' longer':''
    for(const z of c.floors.get(level)){
      const state=z.id===from?'start':z.id===to?'goal':change(z).trim()
      out.push(node('rect',{x:4+z.x*size,y:4+z.y*size,width:size,height:size,class:'cell '+state,'stroke-width':2,'data-zone':z.id,
        style:change(z)===' lost'?'fill:url(#cut2)':null}))
    }
    // Doors between neighbouring rooms.
    for(const z of c.floors.get(level)){
      const [x,y]=mid(z),d=size*.16,wall=4+(z.y+1)*size
      if(z.x<8) out.push(node('line',{x1:x+size/2,x2:x+size/2,y1:y-d,y2:y+d,class:'gap'+change(z),'stroke-width':4}))
      if(!z.y) out.push(node('line',{x1:x-d,x2:x+d,y1:wall,y2:wall,class:'gap'+change(z),'stroke-width':4}))
    }
    // The bridges leave from the ends of the ground floor.
    const sides=floor>1?[]:[tower>'A'&&[0,'ABC'['ABC'.indexOf(tower)-1]],tower<'C'&&[8,'ABC'['ABC'.indexOf(tower)+1]]].filter(Boolean),off=shut.includes('Bridge')
    for(const [col] of sides){
      const x=col?4+9*size:4,y=4+1.68*size,d=size*.16
      out.push(node('line',{x1:x,x2:x,y1:y-d,y2:y+d,class:'bridge'+(off?' closed':''),'stroke-width':7}))
    }
    // The way on this floor, in the stretches between two rides.
    const stretches=way=>{
      const all=[]
      let part=[]
      const flush=()=>{
        // In small rooms the marks stand beside the number, so the way ends there.
        const spots=part.map(mid)
        if(part[0]?.id===from) spots.unshift(mark(part[0]))
        if(part.at(-1)?.id===to) spots.push(mark(part.at(-1)))
        if(part.length>1) all.push(spots.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' '))
        part=[]
      }
      for(const {zone:z,via} of way??[]){
        if(z.level!==level||via) flush()
        if(z.level===level) part.push(z)
      }
      flush()
      return all
    }
    const now=stretches(path)
    for(const points of stretches(usual)) if(!now.includes(points)) out.push(node('polyline',{points,class:'usual-way','stroke-width':3,'stroke-dasharray':'6 5'}))
    for(const points of now) out.push(node('polyline',{points,class:'way','stroke-width':4.5}))
    for(const z of c.floors.get(level)){
      const aside=small&&(z.id===from||z.id===to)
      out.push(node('text',{x:aside?4+z.x*size+(pin<.7?2:4):mid(z)[0],y:4+z.y*size+17,'font-size':w<520?13:14,'text-anchor':aside?'start':'middle',class:'name'+(change(z)===' lost'?' stop':''),'stroke-width':3},z.code))
    }
    const a=zone(from),b=zone(to)
    if(a.level===level) out.push(node('circle',{cx:mark(a)[0],cy:mark(a)[1],r:pin<.7?5.5:7,class:'origin','stroke-width':4}))
    if(b.level===level&&a!==b) out.push(node('path',{class:'pin'+(path?'':' lost'),'stroke-width':1.5,transform:'translate('+mark(b)[0]+' '+(mark(b)[1]+size*.2)+') scale('+pin+')',d:'M0 3C-8-7-10-11-10-15a10 10 0 0 1 20 0C10-11 8-7 0 3z'}))
    for(const [col,via] of shafts){
      const stop=shut.includes(via),anchor=col===0?'start':col===8?'end':'middle'
      out.push(node('text',{x:col===0?5:col===8?w-5:w/2,y:under+17,'font-size':w<520?13:14,'text-anchor':anchor,class:'sign'+(stop?' closed':'')},(stop?'✕ ':'')+name(via)))
    }
    for(const [col,other] of sides){
      const words=T(other+'동 다리','Bridge to '+other,other+'棟への橋')
      out.push(node('text',{x:col?w-5:5,y:under+36,'font-size':w<520?13:14,'text-anchor':col?'end':'start',class:'sign'+(off?' closed':'')},(off?'✕ ':'')+(col?words+' →':'← '+words)))
    }
    out.push(node('path',{d:'M'+(w/2-size/2-14)+' '+(under+27)+'v8h'+size+'v-8',class:'scale','stroke-width':1.5}),
      node('text',{x:w/2+size/2-9,y:under+36,'font-size':w<520?13:14,class:'sign'},'10 m'))
    svg.replaceChildren(...out)
    svg.setAttribute('aria-label',place(c.floors.get(level)[0]))
  }

  /* The answer, the closures and the trip */
  const rows=new Map()
  for(const key of ['','West lift','East lift','Both lifts','Bridge']){
    const cells=[el('span'),el('span'),el('span')]
    rows.set(key,{cells,button:el('button',{type:'button',value:key,onclick:()=>{closed=key;show()}},...cells)})
  }
  const heads=[el('span'),el('span'),el('span')]
  $('closures').append(el('div',{className:'title'},...heads),...[...rows.values()].map(r=>r.button))
  function show(){
    const flat=$('flat').checked,shut=links(closed),path=c.route(from,to,{closed:shut,flat}),usual=c.route(from,to,{flat})
    // Where the usual way meets the closure.
    const stop=path?null:usual[usual.findIndex(s=>shut.includes(s.via))-1].zone
    if(follow) level=(stop??zone(to)).level
    showAnswer(flat)
    showStatus(path,usual,stop,shut,flat)
    showEnds()
    showLevels()
    drawTowers(path,shut.length?usual:null,c.floorImpact(from,flat,shut),shut)
    drawFloor(path,shut.length?usual:null,shut,distances(shut,flat),distances([],flat))
    showRoute(path)
  }
  const distances=(closed,flat)=>c.walk(from,{closed,flat}).distance
  function showAnswer(flat){
    const ranked=c.closureImpact(from,flat),total=c.zones.length-1,single=ranked.find(r=>r.name!=='Both lifts')
    $('answer').hidden=staff
    const start=place(zone(from)),both=ranked.find(r=>r.name==='Both lifts')
    $('answer').replaceChildren(el('p',{className:'big',textContent:T(name(single.name)+': '+num(total)+'곳 중 '+num(single.lost)+'곳',name(single.name)+': '+num(single.lost)+' of '+num(total)+' rooms',name(single.name)+': '+num(total)+'部屋中'+num(single.lost)+'部屋')}),
      el('p',{textContent:flat?T(start+'에서 계단 없이 갈 때입니다. 승강기 두 대가 함께 멈추면 '+num(both.lost)+'곳입니다.','From '+start.replace('T','t')+', without stairs. With both lifts closed: '+num(both.lost)+'.',start+'から階段なしの場合です。エレベーターが2基とも止まると'+num(both.lost)+'部屋です。')
        :T(start+'에서 갈 때입니다. 승강기가 모두 멈춰도 계단으로 갈 수 있습니다.','From '+start.replace('T','t')+'. With both lifts closed, the stairs still work.',start+'からの場合です。エレベーターが2基とも止まっても階段で行けます。')}))
    heads.forEach((h,i)=>h.textContent=[T('막힌 곳','Closed','止まる場所'),T('끊긴 방','Cut off','行けない'),T('멀어진 방','Longer way','遠くなる')][i])
    for(const [key,{button,cells}] of rows){
      const r=key?ranked.find(r=>r.name===key):{lost:0,longer:0}
      button.setAttribute('aria-pressed',key===closed)
      cells[0].textContent=name(key)
      cells[1].textContent=num(r.lost)
      cells[1].className=r.lost?'bad-text':''
      cells[2].textContent=num(r.longer)
      cells[2].className=r.longer?'warm-text':''
    }
    $('closures').hidden=staff
  }
  function showStatus(path,usual,stop,shut,flat){
    const box=$('status'),trip=[from,to,flat].join(),back=before?.trip===trip&&c.recovery(from,flat,before.shut,shut)
    before={trip,shut}
    let head,text='',bad=false
    if(from===to) head=T('같은 방입니다','The same room','同じ部屋です')
    else if(!path){
      bad=true
      head=T(place(stop)+'에서 막힙니다','Blocked in '+place(stop).replace('T','t'),place(stop)+'で止まります')
      const open=c.reopeningOptions(from,to,{closed:shut,flat})
      if(open.length) text=(open.length>1?T('다시 열면 ','If reopened: ','再開すれば: '):T('다시 열면 가는 길은 ','The way if reopened: ','再開後の経路: '))+open.map(o=>num(c.measure(c.route(from,to,{closed:shut.filter(s=>!o.reopen.includes(s)),flat})).metres)+' m ('+o.reopen.map(name).join(' + ')+')').join(' · ')
    }else{
      const now=c.measure(path).metres,then=c.measure(usual).metres
      head=now>then?num(then)+' m → '+num(now)+' m':distance(path)
      text=now>then?T(name(closed)+'가 막혀 '+num(now-then)+' m 돌아갑니다',num(now-then)+' m more with the '+name(closed).toLowerCase()+' closed',name(closed)+'が止まり '+num(now-then)+' m 遠回りです')
        :closed?T('이 길은 달라지지 않습니다','This trip stays the same','この経路は変わりません'):T('평소의 길입니다','The usual way','ふだんの経路です')
    }
    // After reopening something: what has become possible again.
    if(path&&back?.restored) text=T('방 '+num(back.restored)+'곳에 다시 갈 수 있습니다',num(back.restored)+' rooms can be reached again',num(back.restored)+'部屋へまた行けるようになりました')
    else if(path&&back?.shorter) text=T('방 '+num(back.shorter)+'곳이 다시 가까워졌습니다',num(back.shorter)+' rooms are closer again',num(back.shorter)+'部屋がまた近くなりました')
    box.replaceChildren(el('b',{className:bad?'bad-text':'',textContent:head}),el('span',{textContent:text}))
  }
  function showEnds(){
    for(const [id,value,label] of [['from',from,T('출발','From','出発')],['to',to,T('도착','To','到着')]])
      $(id).replaceChildren(el('small',{textContent:label+' · '+place(zone(value))}),el('span',{textContent:kind(zone(value))}))
  }
  function showLevels(){
    const select=$('level')
    select.replaceChildren(...[...'ABC'].map(t=>el('optgroup',{label:T(t+'동','Tower '+t,t+'棟')},...[...c.floors.keys()].filter(l=>l[0]===t).reverse().map(l=>new Option(place(c.floors.get(l)[0]),l)))))
    select.value=level
    const {tower,floor}=c.floors.get(level)[0]
    $('up').disabled=floor===c.towers[tower]
    $('down').disabled=floor===1
  }
  function showRoute(path){
    $('directions').hidden=!path||path.length<2
    if(!path) return $('route').replaceChildren()
    const items=[]
    for(let i=1;i<path.length;){
      const via=path[i].via,first=path[i-1].zone
      let last=path[i++].zone,n=1
      while(i<path.length&&path[i].via===via) last=path[i++].zone,n++
      items.push(el('li',{textContent:via==='Bridge'?T(first.tower+'동에서 '+last.tower+'동으로 다리 건너기','Cross the bridge from tower '+first.tower+' to '+last.tower,first.tower+'棟から'+last.tower+'棟へ橋を渡る')
        :via?T(name(via)+'로 '+first.floor+'층에서 '+last.floor+'층으로',name(via)+' from floor '+first.floor+' to '+last.floor,name(via)+'で'+first.floor+'階から'+last.floor+'階へ')
        :T(first.code+'에서 '+last.code+'까지 '+n*10+' m 걷기','Walk '+n*10+' m from '+first.code+' to '+last.code,first.code+'から'+last.code+'まで '+n*10+' m 歩く')}))
    }
    $('route').replaceChildren(...items)
  }

  /* Choosing rooms and floors */
  function choose(id){
    if(target==='from') from=id
    else to=id
    follow=true
    $('picker').close()
    show()
  }
  function results(){
    const q=$('query').value.trim(),hits=q?c.search(q):[]
    $('count').textContent=!q?T('예: C48, C48-M1','For example C48 or C48-M1','例: C48、C48-M1'):!hits.length?T('없는 방입니다. A는 20층, B는 32층, C는 48층까지 있습니다.','No such room. Tower A has 20 floors, B 32 and C 48.','該当する部屋がありません。A棟は20階、B棟は32階、C棟は48階までです。')
      :hits.length>8?T(num(hits.length)+'곳 중 처음 8곳','First 8 of '+num(hits.length),num(hits.length)+'部屋のうち最初の8部屋'):T(hits.length+'곳',hits.length+(hits.length===1?' room':' rooms'),hits.length+'部屋')
    $('matches').replaceChildren(...hits.slice(0,8).map(z=>el('button',{type:'button',onclick:()=>choose(z.id)},el('b',{textContent:kind(z)}),el('span',{textContent:place(z)}))))
  }
  $('query').oninput=results
  $('query').onkeydown=e=>{
    if(e.key!=='Enter') return
    e.preventDefault()
    $('matches').firstElementChild?.click()
  }
  for(const id of ['from','to']) $(id).onclick=()=>{
    target=id
    $('query').value=''
    $('pickTitle').textContent=id==='from'?T('어디서 출발하나요','Where do you start?','どこから出発しますか'):T('어디로 가나요','Where do you want to go?','どこへ行きますか')
    results()
    $('picker').showModal()
    $('query').focus()
  }
  $('picker').onclose=()=>$(target).focus({preventScroll:true})
  $('picker').onclick=e=>{if(e.target===$('picker')) $('picker').close()}
  $('cancel').onclick=()=>$('picker').close()
  $('swap').onclick=()=>{[from,to]=[to,from];follow=true;show()}
  $('flat').onchange=show
  // A floor chosen by hand stays until the trip changes.
  const look=(tower,floor)=>{
    level=tower+String(floor).padStart(2,'0')
    follow=false
    show()
  }
  $('level').onchange=()=>look($('level').value[0],+$('level').value.slice(1))
  const step=by=>{
    const {tower,floor}=c.floors.get(level)[0]
    look(tower,floor+by)
  }
  $('up').onclick=()=>step(1)
  $('down').onclick=()=>step(-1)
  $('towers').onclick=e=>{
    const r=$('towers').getBoundingClientRect(),{left,wide,gap,high,y0}=grid,i=Math.max(0,Math.min(2,Math.floor((e.clientX-r.left-left+gap/2)/(wide+gap)))),tower='ABC'[i]
    look(tower,Math.max(1,Math.min(c.towers[tower],Math.ceil((y0-(e.clientY-r.top))/high))))
  }
  $('floor').onclick=e=>{
    const id=e.target.closest('[data-zone]')?.dataset.zone
    if(id&&id!==from){to=id;follow=false;show()}
  }
  if(jobs[role]){
    const [title,lead]=jobs[role]
    for(const [n,words] of [[$('title'),title],[document.querySelector('.lead'),lead],[document.querySelector('title'),title.map(t=>t+' · Floorplan Engine')]]) Object.assign(n.dataset,{ko:words[0],en:words[1],ja:words[2]})
    setLang(lang)
  }
  $('directions').open=innerWidth>1000
  onLang(show)
  let wide=''
  const watch=new ResizeObserver(()=>requestAnimationFrame(()=>{
    const now=$('towers').clientWidth+' '+$('towers').clientHeight
    if(now!==wide){wide=now;show()}
  }))
  watch.observe($('towers'))
  show()
})()
