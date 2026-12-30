/* The page about one real apartment. The checks are in door-check.js. */
(()=>{
  const map=$('map'),rooms=Object.keys(apartment.rooms),place=new Map(apartment.doors.map((d,i)=>[d.id,{...d,i}]))
  const roomOf=id=>T(...apartment.rooms[id].name),numberOf=id=>place.get(id).i+1
  const nameOf=door=>doorNumber(place.get(door.id).i)+' · '+roomOf(door.a)+' – '+roomOf(door.b)
  // Widths in this list only: steps and turning space are not in the record.
  const kinds={wheelchair:900,small:travellers.small.limits.minWidthMm,large:travellers.large.limits.minWidthMm}
  const perUnit={m:1000,cm:10,mm:1}
  let record=null,verified='',need=kinds.wheelchair,who='wheelchair',error=0,start='3.00',end='3.06',pick=null,walked=null,timer
  const widened=new Map()
  const edges=()=>record.map(e=>widened.has(e.id)?{...e,width:widened.get(e.id)}:e).sort((a,b)=>numberOf(a.id)-numberOf(b.id))
  const signed=mm=>(mm<0?'−':'+')+width(Math.abs(mm))
  const short=mm=>width(Math.abs(mm))

  /* The record: only an unchanged extract is used. */
  const digestOfExtract='f0e6aca7c0b4b9578ca55b06c370fb3291e394e7c116932877ae87802568ebe1'
  async function digest(bytes){
    const hash=await crypto.subtle.digest('SHA-256',bytes)
    return Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('')
  }
  const unchanged=async list=>await digest(new TextEncoder().encode(JSON.stringify(list)))===digestOfExtract
  let status=()=>'',trouble=null
  async function open(){
    if(typeof storedEdges==='undefined'){
      trouble=()=>T('저장된 자료을 읽지 못했습니다. 아래 버튼을 눌러 원본을 다시 불러오세요.','The stored extract could not be read. You can read the original file with the button below.','保存した抜粋を読み込めませんでした。下のボタンで元のファイルから読み直せます。')
    }else if(!globalThis.crypto?.subtle){
      // Nothing is wrong with the record; this browser just cannot prove it.
      record=storedEdges
      status=()=>T('저장된 자료(2026-12-21)입니다. 이 브라우저에서는 바뀌지 않았는지 확인할 수 없습니다.','Stored extract of 21 December 2026. This browser cannot confirm that it is unchanged.','保存した抜粋（2026-12-21）です。このブラウザでは変更がないことを確認できません。')
    }else if(await unchanged(storedEdges)){
      record=storedEdges
      status=()=>T('저장된 자료(2026-12-21)이며, 바뀌지 않은 것을 확인했습니다.','Stored extract of 21 December 2026, confirmed unchanged.','保存した抜粋（2026-12-21）で、変更がないことを確認しました。')
    }else trouble=()=>T('저장된 자료이 원래와 달라 쓰지 않았습니다. 아래 버튼을 눌러 원본을 다시 불러오세요.','The stored extract has been changed, so it is not used. You can read the original file with the button below.','保存した抜粋が元と異なるため、使っていません。下のボタンで元のファイルから読み直せます。')
    show()
  }
  $('refresh').onclick=async()=>{
    const button=$('refresh'),before=status
    button.disabled=true
    trouble=null
    status=()=>T('원본 파일을 읽는 중입니다…','Reading the original file…','元のファイルを読み込んでいます…')
    show()
    let problem=()=>T('내려받지 못했습니다. 인터넷 연결을 확인해 주세요.','The download failed. Check the connection.','ダウンロードできませんでした。接続を確認してください。')
    try{
      const reply=await fetch(sourceIFC,{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal:AbortSignal.timeout(60000)})
      if(!reply.ok){
        problem=()=>T('원본 파일을 받지 못했습니다. 오류 코드 '+reply.status+'','The source answered with HTTP '+reply.status+'.','配布元がエラー '+reply.status+' を返しました。')
        throw Error()
      }
      const bytes=await reply.arrayBuffer()
      problem=()=>T('받은 파일을 이 브라우저에서 확인할 수 없습니다.','This browser cannot verify the file.','このブラウザではファイルを確認できません。')
      const same=await digest(bytes)===sourceDigest
      problem=()=>T('받은 파일이 지정한 버전과 다릅니다.','The file is not the expected revision.','受け取ったファイルが指定の版と異なります。')
      if(!same) throw Error()
      problem=()=>T('파일에서 이 집의 문을 찾지 못했습니다.','The doors of this apartment were not found in the file.','ファイルからこの住戸のドアを見つけられませんでした。')
      const fresh=extractWing(new TextDecoder().decode(bytes))
      if(!await unchanged(fresh)) throw Error()
      record=fresh
      widened.clear()
      const at=new Date()
      status=()=>T('원본 파일에서 다시 읽었고 저장된 자료과 같습니다. ','Read again from the original file; it matches the stored extract. ','元のファイルから読み直し、保存した抜粋と一致しました。')+at.toLocaleString(lang)
    }catch{
      status=before
      trouble=()=>problem()+(record?' '+T('저장된 자료을 계속 씁니다.','The stored extract stays in use.','保存した抜粋を引き続き使います。'):'')
    }
    button.disabled=false
    show()
  }

  /* Drawing: doors at their recorded place, bands to the middle of the rooms. */
  const box={x:2150,y:13150,w:12400,h:7900}
  // Known before the record is read, so the page keeps its layout when it comes.
  map.setAttribute('viewBox','0 0 '+box.w+' '+box.h)
  map.style.setProperty('--shape',(box.w/box.h).toFixed(3))
  const flip=([x,y])=>[x-box.x,box.y+box.h-y]
  const node=(tag,attrs,...children)=>{
    const n=document.createElementNS('http://www.w3.org/2000/svg',tag)
    for(const [k,v] of Object.entries(attrs)) if(v!=null&&v!==false) n.setAttribute(k,v)
    n.append(...children)
    return n
  }
  const middle=door=>{
    const {from,along}=place.get(door.id),mm=record.find(e=>e.id===door.id).width/2
    return [from[0]+along[0]*mm,from[1]+along[1]*mm]
  }
  // From the door straight into the room, then level with its middle.
  const leg=(door,room)=>{
    const m=middle(door),{at}=apartment.rooms[room],across=place.get(door.id).along[0]!==0
    return [m,across?[m[0],at[1]]:[at[0],m[1]],at]
  }
  const points=list=>list.map(p=>flip(p).map(v=>v.toFixed(1)).join(',')).join(' ')
  function wayPoints(trip){
    const out=[apartment.rooms[start].at]
    let room=start
    for(const door of trip.path){
      out.push(...leg(door,room).reverse().slice(1),...leg(door,door.next).slice(1))
      room=door.next
    }
    return out
  }
  const pen=document.createElement('canvas').getContext('2d')
  function draw(checks,trip,reach){
    const u=Math.max(box.w/(map.clientWidth||700),box.h/(map.clientHeight||440)),phone=box.w/u<520,tiny=box.w/u<330,text=tiny?12:phone?13:14,out=[]
    for(const {door} of checks) for(const room of [door.a,door.b]) out.push(node('polyline',{points:points(leg(door,room)),class:'band','stroke-width':(phone?20:34)*u}))
    if(trip?.path.length){
      const all=wayPoints(trip)
      out.push(node('polyline',{points:points(all),class:'way'+(walked===null?'':' ahead'),'stroke-width':4.5*u}))
      if(walked!==null) out.push(node('polyline',{points:points(partOf(trip)),class:'way','stroke-width':4.5*u}))
    }
    for(const {door,state} of checks){
      const {from,along:[ax,ay]}=place.get(door.id),recorded=record.find(e=>e.id===door.id).width
      const line=(a,b,cls,w,dash)=>{
        const [x1,y1]=flip([from[0]+ax*a,from[1]+ay*a]),[x2,y2]=flip([from[0]+ax*b,from[1]+ay*b])
        return node('line',{x1,y1,x2,y2,class:cls,'stroke-width':w*u,'stroke-dasharray':dash&&3*u+' '+3*u})
      }
      const more=(door.width-recorded)/2,len=(phone?9:13)*u
      out.push(line(-more-len*2,-more,'stub',3,true),line(recorded+more,recorded+more+len*2,'stub',3,true),
        line(-more,recorded+more,'bar '+state,7),line(-more-3*u,-more,'post',13),line(recorded+more,recorded+more+3*u,'post',13))
    }
    for(const {door,state} of checks){
      const [x,y]=flip(middle(door)),r=phone?9:10.5
      if(pick===door.id) out.push(node('circle',{cx:x,cy:y,r:(r+6)*u,class:'halo'}))
      out.push(node('circle',{cx:x,cy:y,r:r*u,class:'door '+state,'stroke-width':2*u}),
        node('text',{x,y:y+4.3*u,'font-size':12*u,class:'door '+state,'text-anchor':'middle'},String(numberOf(door.id))))
    }
    // Names move aside until every door number can be read, along the band of
    // their own room and not onto the band of another.
    const taken=checks.map(({door})=>{
      const [x,y]=flip(middle(door)).map(v=>v/u),r=tiny?10.5:phone?12:14
      return {x:x-r,y:y-r,w:2*r,h:2*r}
    })
    const lanes=checks.flatMap(({door})=>[door.a,door.b].flatMap(room=>{
      const line=leg(door,room).map(p=>flip(p).map(v=>v/u)),dots=[]
      line.slice(1).forEach(([x,y],i)=>{
        const [x0,y0]=line[i],n=Math.ceil(Math.hypot(x-x0,y-y0)/6)
        for(let k=0;k<=n;k++) dots.push({room,x:x0+(x-x0)*k/(n||1),y:y0+(y-y0)*k/(n||1)})
      })
      return dots
    }))
    const shift=[0,4,-4,8,-8,12,-12,16,-16,24,-24,32,-32,40,-40]
    for(const room of rooms){
      const [x,y0]=flip(apartment.rooms[room].at).map(v=>v/u),state=reach.get(room)??'',label=(state==='fail'&&!tiny?'✕ ':'')+roomOf(room)
      pen.font='650 '+text+'px system-ui, sans-serif'
      const w=pen.measureText(label).width+(tiny?8:16),h=tiny?19:phone?22:26
      const own=checks.filter(({door})=>door.a===room||door.b===room),upright=own.length===1&&place.get(own[0].door.id).along[0]!==0
      const others=lanes.filter(d=>d.room!==room)
      let best
      for(const dx of shift) for(const dy of shift){
        const a={x:Math.max(2,Math.min(box.w/u-w-2,x-w/2+dx)),y:Math.max(2,Math.min(box.h/u-h-2,y0-h/2+dy)),w,h}
        const covered=taken.reduce((sum,b)=>sum+Math.max(0,Math.min(a.x+w,b.x+b.w)-Math.max(a.x,b.x))*Math.max(0,Math.min(a.y+h,b.y+b.h)-Math.max(a.y,b.y)),0)
        const crossed=others.filter(d=>d.x>a.x&&d.x<a.x+w&&d.y>a.y&&d.y<a.y+h).length
        const cost=covered*4+crossed*20+Math.hypot(dx*(upright?3:1),dy*(own.length===1&&!upright?3:1))
        if(!best||cost<best.cost) best={...a,cost}
      }
      taken.push(best)
      out.push(node('g',{class:'spot '+state+(room===start||room===end?' end':''),'data-room':room},
        node('rect',{x:best.x*u,y:best.y*u,width:w*u,height:h*u,rx:7*u,'stroke-width':(room===start||room===end?2.5:1.2)*u}),
        node('text',{x:(best.x+w/2)*u,y:(best.y+h/2+text*.35)*u,'font-size':text*u,'text-anchor':'middle'},label)))
    }
    if(walked!==null&&trip?.path.length){
      const [x,y]=flip(partOf(trip).at(-1))
      out.push(node('circle',{cx:x,cy:y,r:9*u,class:'walker'+(walked>=1&&stuckAt(trip)===walked-1?' stuck':''),'stroke-width':3*u}))
    }
    map.replaceChildren(...out)
    map.setAttribute('aria-label',checks.map(c=>nameOf(c.door)+' '+width(c.door.width)).join(', '))
  }

  /* Following the way: one door after the other, until one is too narrow. */
  const stuckAt=trip=>trip.stop
  function partOf(trip,count=walked,limit=stuckAt(trip)){
    const out=[apartment.rooms[start].at]
    let room=start
    trip.path.slice(0,count).forEach((door,i)=>{
      out.push(...leg(door,room).reverse().slice(1))
      if(i===limit){
        // In front of the door, not in it.
        const [a,b]=out.slice(-2),long=Math.hypot(b[0]-a[0],b[1]-a[1])||1,back=Math.min(long,650)
        out[out.length-1]=[b[0]+(a[0]-b[0])*back/long,b[1]+(a[1]-b[1])*back/long]
      }else out.push(...leg(door,door.next).slice(1))
      room=door.next
    })
    return out
  }
  const finished=trip=>walked!==null&&(walked>=trip.path.length||trip.stop>=0&&walked>trip.stop)
  // Orthographic projection of the recorded door axes. Heights are illustrative.
  const scene=$('scene'),view=$('routeView'),seek=$('progress3d')
  let frame,reverse=false
  function pause(){
    cancelAnimationFrame(frame)
    frame=null
    $('run3d').textContent=T('재생','Play','再生')
  }
  scene.onclose=pause
  $('close3d').onclick=()=>scene.close()
  // Front elevation of the narrowest opening, with illustrative depth.
  // All horizontal dimensions on the front plane share the same scale.
  function clearance(trip){
    const c=trip.worst,mm=c.door.width
    const tied=trip.checks.filter(d=>d.low===c.low)
    const ids=tied.map(d=>numberOf(d.door.id)).join(', ')
    const scale=340/Math.max(mm,need),gap=mm*scale/2,body=need*scale/2
    const color={pass:'#56e8ca',fail:'#ff907d',unsure:'#ffcf66'}[c.state]
    const box=(x,y,width,height,fill)=>node('rect',{x,y,width,height,fill})
    const text=(x,y,label,fill='#fff')=>node('text',{x,y,fill,'font-size':21,'font-weight':650,'text-anchor':'middle'},label)
    const ruler=(half,y)=>node('path',{d:'M'+(240-half)+' '+y+'h'+2*half+'m0 -7v14M'+(240-half)+' '+(y-7)+'v14',stroke:'#abc6db','stroke-width':2})
    const out=[ruler(gap,45),text(240,32,mm+' mm')]
    for(const side of [-1,1]){
      const x=240+side*gap
      out.push(node('path',{d:'M'+x+' 223v-147l22 -16v147Z',fill:'#437087'}),
        box(side<0?x-18:x,76,18,147,'#abc6db'))
    }
    out.push(node('path',{d:'M'+(222-gap)+' 76l22 -16h'+(2*gap+36)+'l-22 16Z',fill:'#e5f4ff'}),
      box(222-gap,76,2*gap+36,12,'#abc6db'),
      node('path',{d:'M'+(240-body)+' 158l22 -16h'+2*body+'l-22 16Z',fill:'#538dea'}),
      box(240-body,158,2*body,65,'#2357a9'),
      text(240,199,need+' mm'),ruler(body,242))
    for(const side of [-1,1]){
      const x=240+side*gap
      out.push(box(side<0?240-Math.max(body,gap):240+Math.min(body,gap),158,Math.abs(gap-body),65,color),
        node('path',{d:'M'+x+' 98V232',stroke:'#fff','stroke-dasharray':'4 4','stroke-width':1.5}))
    }
    const delta=n=>(n>0?'+':'')+num(n,1)
    const range=(error?delta(c.low)+' … '+delta(c.high):delta(c.margin))+' mm'
    out.push(text(240,280,range,color))
    $('gate3d').replaceChildren(...out)
    const sources=tied.map(d=>record.find(r=>r.id===d.door.id).width)
    const changed=sources.some(n=>n!==mm)?' → '+T('가정 ','Trial ','仮定 ')+mm+' mm':''
    $('gateInfo').textContent=T('문 ',tied.length>1?'Doors ':'Door ','ドア ')+ids+' · IFC '+[...new Set(sources)].join(', ')+' mm'+changed+' · '+
      T('필요한 폭 ','Assumed width ','想定幅 ')+need+' mm · '+
      (c.state==='fail'?T('부족한 폭 ','Short by ','不足 ')+(error?num(-c.high,1)+'–'+num(-c.low,1):num(-c.high,1))+' mm':
       c.state==='unsure'?T('판단 보류 · 문 폭을 재세요 ','Measure first ','実測が必要 ')+range:
       T('남는 폭 ','Total clearance ','余裕 ')+range)
  }
  function explore(destination,alternative){
    pause()
    const trip=alternative??checkTrip(edges(),start,destination,need,error)
    const stop=trip.first
    const trail=partOf(trip,stop<0?trip.path.length:stop+1,stop)
    const focus=stop<0?trip.worst:trip.checks[stop]
    const label=focus.state==='pass'?T('남는 폭','Least clearance','最小の余裕')+' '+short(focus.low):
      focus.state==='fail'?T('부족','Short by','不足')+' '+short(focus.high):T('측정 필요','Measure first','計測が必要')
    $('routeTitle').textContent=roomOf(start)+' → '+roomOf(destination)
    $('reason3d').textContent=doorNumber(place.get(focus.door.id).i)+' · '+width(focus.door.width)+' / '+T('필요 폭 ','Required ','必要幅 ')+width(need)+' · '+label
    $('reason3d').className=focus.state==='pass'?'good-text':focus.state==='fail'?'bad-text':'warm-text'
    seek.value=0
    const zoom=$('tight3d')
    function detail(on){
      pause()
      zoom.setAttribute('aria-pressed',String(on))
      zoom.textContent=on?T('경로로 돌아가기','Back to route','経路に戻る'):
        T('가장 좁은 문 확대','Inspect narrowest door','最も狭いドアを拡大')+' · '+numberOf(trip.worst.door.id)
      $('gateDetail').hidden=!on
      $('routeNote').hidden=on
      $('angle3d').disabled=on
      for(const n of [view,$('reason3d'),seek.parentElement]) n.style.display=on?'none':''
      if(on){
        clearance(trip)
        const button=$('option3d'),note=$('optionNote')
        button.hidden=true
        note.textContent=''
        if(trip.state==='fail'){
          const option=widthOption(record,start,destination,need,error,end)
          const same=option?.room===destination
          note.textContent=same?'':T('이 목적지로 가는 우회로는 확인되지 않았어요.','No verified detour to this destination.','同じ目的地への迂回路は未確認です。')
          if(option){
            const c=option.trip.worst
            button.hidden=false
            button.textContent=(same?T('우회로','Detour','迂回路'):T('다른 목적지','Other destination','別の目的地'))+' · '+roomOf(option.room)+' · '+c.door.width+' mm · '+T('여유 ','Spare ','余裕 ')+num(c.low,1)+' mm'
            button.onclick=()=>{explore(option.room,option.trip);zoom.focus({preventScroll:true})}
          }
        }
      }
    }
    zoom.onclick=()=>{zoom.focus({preventScroll:true});detail($('gateDetail').hidden)}
    detail(false)
    function render(){
      const project=([x,y],z=0)=>{
        const a=(x-8350)/1000,b=(y-17000)/1000,s=reverse?-1:1
        return [330+39*(a+s*.43*b),220+25*(s*.43*a-b)-z]
      }
      const path=pts=>pts.map(p=>project(p).join(',')).join(' ')
      // Fit the chosen journey, including the gate labels above the floor.
      const projected=wayPoints(trip).map(p=>project(p))
      const xs=projected.map(p=>p[0]),ys=projected.map(p=>p[1])
      const left=Math.min(...xs)-45,top=Math.min(...ys)-110
      view.setAttribute('viewBox',[left,top,Math.max(...xs)-left+45,Math.max(...ys)-top+36].join(' '))
      const out=[]
      const line=(pts,stroke,w,dash)=>out.push(node('polyline',{points:path(pts),fill:'none',stroke,'stroke-width':w,'stroke-dasharray':dash,'stroke-linejoin':'round'}))
      for(let x=3000;x<=14000;x+=1000) line([[x,13500],[x,20500]],'#25455c',1)
      for(let y=14000;y<=20000;y+=1000) line([[2500,y],[14000,y]],'#25455c',1)
      line(wayPoints(trip),'#9db1c3',3,'6 6')
      line(trail,'#44e4d0',5)
      for(const c of [...trip.checks].sort((a,b)=>project(middle(a.door))[1]-project(middle(b.door))[1])){
        const m=middle(c.door),{along}=place.get(c.door.id)
        const color=c.state==='fail'?'#ff816f':c.state==='pass'?'#6ae6d8':'#ffd166'
        const ends=[-1,1].map(sign=>project(m.map((v,i)=>v+sign*along[i]*c.door.width/2)))
        for(const [x,y] of ends){
          out.push(node('ellipse',{cx:x,cy:y,rx:10,ry:5,fill:'#050f20'}),
            node('rect',{x:x-4,y:y-53,width:8,height:53,fill:color}),
            node('rect',{x,y:y-53,width:4,height:53,fill:'#092038',opacity:.4}))
        }
        const [a,b]=ends,[x,y]=project(m,78)
        out.push(node('line',{x1:a[0],y1:a[1]-53,x2:b[0],y2:b[1]-53,stroke:color,'stroke-width':8}),
          node('circle',{cx:x,cy:y,r:17,fill:color}),
          node('text',{x,y:y+7,'font-size':21,'font-weight':700,'text-anchor':'middle',fill:'#07182a'},String(numberOf(c.door.id))))
        if(c===focus&&stop>=0) out.push(node('polygon',{points:[a,b,[b[0],b[1]-50],[a[0],a[1]-50]].join(' '),fill:color,opacity:.5}))
      }
      const track=node('polyline',{points:path(trail),fill:'none',stroke:'white','stroke-width':2})
      const token=node('g',{},node('ellipse',{rx:17,ry:10,fill:'#07182a',stroke:'white','stroke-width':3}),node('circle',{cy:-9,r:10,fill:'#fff'}))
      view.replaceChildren(...out,track,token)
      const length=track.getTotalLength()
      function position(){
        const t=seek.valueAsNumber/100
        const p=track.getPointAtLength(length*t)
        token.setAttribute('transform','translate('+p.x+' '+p.y+')')
        track.setAttribute('stroke-dasharray',[length*t,length+1].join(' '))
        $('location3d').textContent=t===1?(stop>=0?T('정지','Stopped','停止'):T('도착','Arrived','到着')):seek.value+'%'
      }
      seek.oninput=()=>{pause();position()}
      position()
      $('run3d').onclick=()=>{
        if(frame) return pause()
        if(still.matches){seek.value=100;return position()}
        if(seek.valueAsNumber===100) seek.value=0
        const duration=1800*Math.min(trip.path.length,stop<0?Infinity:stop+1)
        const begin=performance.now()-duration*seek.valueAsNumber/100
        $('run3d').textContent=T('일시 정지','Pause','一時停止')
        function tick(now){
          seek.value=still.matches?100:100*(now-begin)/duration
          position()
          if(seek.valueAsNumber===100) pause()
          else frame=requestAnimationFrame(tick)
        }
        frame=requestAnimationFrame(tick)
      }
    }
    $('angle3d').onclick=()=>{pause();reverse=!reverse;render()}
    render()
  }
  $('open3d').onclick=()=>{
    halt()
    $('open3d').focus({preventScroll:true})
    const blocked=reachable(edges(),rooms,start,need,error).find(r=>r.trip?.stop>=0)
    $('block3d').disabled=!blocked
    $('block3d').onclick=()=>explore(blocked.room)
    $('reset3d').onclick=()=>explore(end)
    scene.showModal()
    explore(end)
  }
  function halt(){
    clearInterval(timer)
    timer=null
  }
  function onward(){
    const trip=checkTrip(edges(),start,end,need,error)
    if(!trip?.path.length) return halt()
    if(walked===null||finished(trip)) walked=0
    walked++
    if(finished(trip)) halt()
    show()
  }
  $('next').onclick=()=>{halt();onward()}
  $('play').onclick=()=>{
    halt()
    walked=null
    if(still.matches){
      const trip=checkTrip(edges(),start,end,need,error)
      walked=trip.stop>=0?trip.stop+1:trip.path.length
      return show()
    }
    onward()
    if(!finished(checkTrip(edges(),start,end,need,error))) timer=setInterval(onward,800)
  }

  /* The answer, who, widths, doors */
  const readings=[[0,'3.06'],[5,'3.05'],[17,'3.00'],[19,'3.01'],[21,'3.00']]
  const rows=new Map()
  for(const key of [...Object.keys(kinds),'own']){
    const cells=[el('span'),el('span'),el('span')]
    rows.set(key,{cells,button:el('button',{type:'button',value:key,onclick:()=>{who=key;need=kinds[key]??need;change()}},...cells)})
  }
  const heads=[el('span'),el('span'),el('span')]
  $('who').append(el('div',{className:'title'},...heads),...[...rows.values()].map(r=>r.button))
  function change(){
    halt()
    walked=null
    show()
  }
  function show(){
    $('record').textContent=status()
    $('diagnostic').hidden=!trouble
    $('diagnostic').textContent=trouble?.()??''
    for(const id of ['width','slide','error','start','end','swap','play','next','unit']) $(id).disabled=!record
    showFound()
    document.querySelector('.doors').hidden=!record&&!!trouble
    if(!record){
      showWho()
      $('answer').replaceChildren(el('p',{className:'big',textContent:trouble?T('확인할 자료가 없습니다','There is no record to check','確認する資料がありません'):T('기록을 확인하는 중','Checking the record','記録を確認中')}),...(trouble?[el('p',{textContent:trouble()})]:[]))
      return
    }
    const list=edges(),checks=list.map(d=>checkDoor(d,need,error)),trip=checkTrip(list,start,end,need,error)
    const reach=new Map(reachable(list,rooms,start,need,error).map(({room,trip})=>[room,trip?.state??'fail']))
    showAnswer(checks)
    showWho(list)
    showWidths(list)
    showEnds()
    showTrip(trip)
    showDoors(checks,list)
    showReadings(list)
    draw(checks,trip,reach)
  }
  function showAnswer(checks){
    const n=checks.length,fail=checks.filter(c=>c.state==='fail'),unsure=checks.filter(c=>c.state==='unsure'),pass=n-fail.length-unsure.length
    const worst=[...checks].sort((a,b)=>a.low-b.low)[0],tried=[...widened.keys()]
    const big=fail.length===n?T('아니요, 모두 좁습니다','No, all '+n+' are too narrow','いいえ、すべて狭いです')
      :fail.length&&unsure.length?T('아니요, '+fail.length+'개는 좁고 '+unsure.length+'개는 측정 필요','No: '+fail.length+' too narrow, '+unsure.length+' unclear','いいえ、'+fail.length+'か所は狭く'+unsure.length+'か所は不明')
      :fail.length?T('문 '+n+'개 중 '+pass+'개만 폭 충족','No, only '+pass+' of '+n+' doors','いいえ、'+n+'か所中'+pass+'か所')
      :unsure.length?T('실측 필요: 문 '+unsure.length+'개','Measure first: '+unsure.length+(unsure.length===1?' door':' doors'),'計測が必要: ドア'+unsure.length+'か所')
      :T('문 '+n+'개 모두 폭 충족','Yes, all '+n+' doors','はい、'+n+'か所すべて')
    const target=Number((need+2*error).toFixed(1)),bad=checks.filter(c=>c.low<0)
    const text=bad.length?nameOf(worst.door)+': '+width(worst.door.width)+(worst.state==='fail'
        ?T(', '+short(worst.high)+' 모자랍니다.',', '+short(worst.high)+' too narrow.','、'+short(worst.high)+' 足りません。')
        :T(', 오차에 따라 달라집니다.',', it depends on the error.','、誤差によって変わります。'))
      :tried.length?T(tried.map(id=>doorNumber(place.get(id).i)).join(', ')+' 폭을 넓힌 경우입니다.','If '+tried.map(id=>'door '+numberOf(id)).join(', ')+' were wider than recorded.',tried.map(id=>doorNumber(place.get(id).i)).join('、')+'を広げたと仮定した結果です。')
      :T('가장 좁은 문에서 '+short(worst.low)+' 남습니다.','The narrowest one leaves '+short(worst.low)+'.','最も狭いドアで '+short(worst.low)+' 余ります。')
    const button=bad.length?el('button',{type:'button',className:'primary',onclick:()=>{for(const c of bad) widened.set(c.door.id,target);change();focusAnswer()},
        textContent:bad.length===1?T(width(target)+'로 넓혀 보기','Try it with '+width(target),width(target)+' に広げてみる'):T(bad.length+'개 모두 넓혀 보기','Widen all '+bad.length,bad.length+'か所とも広げてみる')})
      :tried.length?el('button',{type:'button',onclick:()=>{widened.clear();change();focusAnswer()},textContent:T('원래 폭으로','Back to the record','記録の幅に戻す')}):null
    $('answer').replaceChildren(el('p',{className:'big '+(fail.length?'bad-text':unsure.length?'warm-text':'good-text'),textContent:big}),el('p',{textContent:text}),...(button?[button]:[]))
  }
  const focusAnswer=()=>$('answer').querySelector('button')?.focus({preventScroll:true})
  function showWho(list){
    heads.forEach((h,i)=>h.textContent=[T('누가','Who','だれが'),T('문','Doors','ドア'),T('방','Rooms','部屋')][i])
    for(const [key,{button,cells}] of rows){
      const mm=kinds[key]??(who==='own'?need:null)
      button.disabled=!list
      button.setAttribute('aria-pressed',key===who)
      cells[0].textContent=travellerName(key)+(mm?' '+width(mm).replace(' ','\u00a0'):'')
      if(!list){
        cells[1].textContent=cells[2].textContent='–'
        continue
      }
      const doors=mm&&list.filter(d=>checkDoor(d,mm,error).state==='pass').length,reached=mm&&1+reachable(list,rooms,start,mm,error).filter(r=>r.trip?.state==='pass').length
      cells[1].textContent=mm?doors+' / '+list.length:'–'
      cells[2].textContent=mm?reached+' / '+rooms.length:'–'
      cells[1].className=mm&&doors<list.length?'warm-text':''
      cells[2].className=mm&&reached<rooms.length?'warm-text':''
    }
  }
  function showWidths(list){
    const unit=$('unit').value,input=$('width')
    if(document.activeElement!==input||!input.hasAttribute('aria-invalid')&&document.activeElement!==input) input.value=unit==='m'&&Number.isInteger(need/10)?(need/1000).toFixed(2):String(Number((need/perUnit[unit]).toFixed(5)))
    input.removeAttribute('aria-invalid')
    $('slide').value=need
    $('slide').setAttribute('aria-valuetext',width(need))
    $('error').value=String(error)
    const least=500,most=1200,share=mm=>(Math.max(least,Math.min(most,mm))-least)/(most-least)*100,strip=$('steps')
    strip.replaceChildren()
    let left=0
    const add=(right,text,cls)=>{
      if(right-left<.01) return
      strip.append(el('span',{className:cls,textContent:right-left>15?text:'',title:text,style:'left:'+left+'%;width:'+(right-left)+'%'}))
      left=right
    }
    for(const {upTo,doors} of widthLimits(list)) add(share(upTo),doorCount(doors),'open')
    add(100,T('없음','none','なし'),'none')
    const first=measureFirst(list,rooms,start,need,error),note=$('measure')
    note.textContent=!error?T('설계도에 적힌 폭으로 비교합니다.','Recorded widths are compared as they are.','記録された幅をそのまま比べます。')
      :!first.length?T('오차를 반영해도 결과가 같습니다.','This error does not change which rooms can be reached.','この誤差では、行ける部屋は変わりません。')
      :T('먼저 확인할 문: ','Measure first: ','先に測るドア: ')+first.map(f=>nameOf(f.door)).join(', ')+
      T(' (방 '+first[0].rooms.length+'곳이 걸려 있음)',' ('+first[0].rooms.length+(first[0].rooms.length===1?' room depends':' rooms depend')+' on it)','（'+first[0].rooms.length+'部屋に関わる）')
  }
  function showEnds(){
    for(const [id,value] of [['start',start],['end',end]]){
      $(id).replaceChildren(...rooms.map(r=>new Option(roomOf(r),r)))
      $(id).value=value
    }
  }
  function showTrip(trip){
    const box=$('way')
    $('open3d').disabled=$('play').disabled=$('next').disabled=!trip?.path.length
    if(!trip) return box.replaceChildren(el('p',{textContent:T('기록된 문으로는 이어지지 않습니다.','No recorded doors connect these rooms.','記録されたドアではつながりません。')}))
    if(!trip.path.length) return box.replaceChildren(el('p',{textContent:T('같은 방입니다. 지날 문이 없습니다.','The same room: no door to pass.','同じ部屋です。通るドアはありません。')}))
    const {worst,state}=trip,stop=trip.checks[trip.stop],chain=[start,...trip.path.map(d=>d.next)].map(roomOf).join(' → ')
    const text=state==='fail'?T(doorNumber(place.get(stop.door.id).i)+'에서 막힙니다. '+short(stop.high)+' 모자랍니다.','Stops at door '+numberOf(stop.door.id)+', '+short(stop.high)+' too narrow.',doorNumber(place.get(stop.door.id).i)+'で止まります。'+short(stop.high)+' 足りません。')
      :state==='unsure'?T('실측 필요: ','Measure first: ','計測が必要: ')+trip.checks.filter(c=>c.state==='unsure').map(c=>doorNumber(place.get(c.door.id).i)).join(', ')
      :T('가장 좁은 문에서도 '+short(worst.low)+' 남습니다.','It works. The narrowest door leaves '+short(worst.low)+'.','通れます。最も狭いドアで '+short(worst.low)+' 余ります。')
    box.replaceChildren(el('p',{className:state==='fail'?'bad-text':state==='unsure'?'warm-text':'good-text'},el('b',{textContent:text})),
      el('p',{textContent:doorCount(trip.path.length)+': '+chain}))
  }
  function showDoors(checks,list){
    const focused=document.activeElement?.closest?.('#doors button')?.value
    $('doors').replaceChildren(...checks.map(({door,margin,low,high,state})=>el('button',{type:'button',value:door.id,className:state,'aria-pressed':pick===door.id,
      onclick:()=>{pick=pick===door.id?null:door.id;show()}},
      el('i',{textContent:numberOf(door.id)}),el('span',{},roomOf(door.a)+' – '+roomOf(door.b)+' ',el('small',{textContent:'#'+door.id})),
      el('span',{textContent:width(door.width)}),
      el('b',{className:state==='fail'?'bad-text':state==='unsure'?'warm-text':'good-text',textContent:error?signed(low).replace(' m','')+T(' ~ ',' to ','～')+signed(high):signed(margin)}))))
    if(focused) $('doors').querySelector('[value="'+focused+'"]')?.focus({preventScroll:true})
    const {doors,several}=widenOne(list,rooms,start,need,error)
    $('widen').textContent=doors.length?T('하나만 넓힌다면: ','If only one were widened: ','1か所だけ広げるなら: ')+doors.map(d=>nameOf(d.door)+' +'+width(d.by)+' → '+T('방 '+d.rooms.length+'곳 더',d.rooms.length+(d.rooms.length===1?' more room':' more rooms'),'部屋'+d.rooms.length+'か所増')).join(' · ')
      :several?T('문 하나만 넓혀서는 '+roomOf(start)+'에서 더 갈 수 있는 방이 없습니다.','Widening a single door opens no further room from '+roomOf(start)+'.','1か所だけ広げても、'+roomOf(start)+'から行ける部屋は増えません。')
      :T(roomOf(start)+'에서 모든 방에 갈 수 있습니다.','Every room can be reached from '+roomOf(start)+'.',roomOf(start)+'からすべての部屋へ行けます。')
  }
  function showFound(){
    const {doors,both,inferred,open}=apartment.recorded
    const parts=[['known',both,T('양쪽 방이 기록됨','both rooms recorded','両側の部屋を記録')],['guess',inferred,T('위치로 추정함','worked out from positions','位置から推定')],['unknown',open,T('알 수 없음','unknown','不明')]]
    $('found').replaceChildren(...parts.map(([cls,n])=>el('span',{className:cls,style:'flex:'+n,textContent:n})))
    $('found').setAttribute('aria-label',T('문 ','Doors: ','ドア ')+doors)
    $('keys').replaceChildren(...parts.map(([cls,n,text])=>el('li',{},el('i',{className:cls}),n+' '+text)))
  }
  function showReadings(list){
    $('scans').replaceChildren(...checkReadings(list,readings,need,error).map(r=>{
      const notes=[]
      if(!r.trip) notes.push(T('기록된 문으로 이어지지 않음','no recorded doors in between','記録されたドアでつながらない'))
      if(r.narrow) notes.push(nameOf(r.narrow.door)+T(': '+short(r.narrow.high)+' 모자람',': '+short(r.narrow.high)+' too narrow',': '+short(r.narrow.high)+' 不足'))
      else if(r.unsure) notes.push(nameOf(r.unsure.door)+T(': 측정 필요',': to be measured',': 要計測'))
      if(r.skipped.length) notes.push(T('기록에 없는 방을 지남: ','passed a room without a reading: ','記録のない部屋を通過: ')+r.skipped.map(roomOf).join(', '))
      if(r.back) notes.push(T('4초 안에 되돌아옴: 신호가 겹쳤는지 확인','back within 4 seconds: check for overlapping signals','4秒以内に戻る: 電波の重なりを確認'))
      return el('button',{type:'button','aria-pressed':start===r.from&&end===r.to,onclick:()=>{start=r.from;end=r.to;change();$('way').scrollIntoView({block:'center'})}},
        el('b',{textContent:r.since+'–'+r.until+T('초','s','秒')+' · '+roomOf(r.from)+' → '+roomOf(r.to)}),
        el('span',{className:r.narrow?'bad-text':notes.length?'warm-text':'',textContent:notes.join(' · ')||T('이상 없음','nothing unusual','問題なし')}))
    }))
  }

  function set(mm){
    need=mm
    who='own'
    change()
  }
  $('width').oninput=()=>{
    const input=$('width'),mm=Number((Number(input.value)*perUnit[$('unit').value]).toFixed(4))
    // A tenth of a millimetre is as fine as the record is compared.
    const good=input.value.trim()!==''&&mm>0&&Number.isInteger(Math.round(mm*1e4)/1e3)
    if(!good) return input.setAttribute('aria-invalid','true')
    set(mm)
  }
  $('width').onchange=$('width').onblur=()=>{if($('width').hasAttribute('aria-invalid')){$('width').blur();show()}}
  $('unit').onchange=()=>show()
  $('slide').oninput=()=>set(+$('slide').value)
  $('error').onchange=()=>{error=+$('error').value;change()}
  $('start').onchange=()=>{start=$('start').value;change()}
  $('end').onchange=()=>{end=$('end').value;change()}
  $('swap').onclick=()=>{[start,end]=[end,start];change()}
  map.onclick=e=>{
    const room=e.target.closest('[data-room]')?.dataset.room
    if(room&&room!==start) end=room,change()
  }
  onLang(show)
  let wide=0
  new ResizeObserver(()=>requestAnimationFrame(()=>{
    if(map.clientWidth!==wide){wide=map.clientWidth;show()}
  })).observe(map)
  show()
  open()
})()
