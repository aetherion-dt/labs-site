// Convert source widths once, before assigning widthMm or minWidthMm.
// Shift the decimal exponent to avoid e.g. 1.001 * 1000 < 1001.
function widthToMm(value,unit){
  const shift=unit==='m'?3:unit==='cm'?1:unit==='mm'?0:null
  if(shift===null||!Number.isFinite(value)||value<0) throw RangeError('Invalid width or unit')
  const [digits,power='0']=String(value).split('e')
  const mm=Number(digits+'e'+(Number(power)+shift))
  if(!Number.isFinite(mm)) throw RangeError('Width overflow')
  return mm
}

// Six equal rooms, 40 mm to a drawing unit. Used by the tests and as the
// "tight turn" example. Every door sits in the middle of its wall.
function sample(mode='ok'){
  const rooms=['Lobby','Studio','Gallery','Lounge','Atrium','Lab'].map((name,i)=>({
    name,turnMm:i===2?1300:1700,x:20+i%3*180,y:20+Math.floor(i/3)*150,w:180,h:150
  }))
  const doors=[[200,95],[380,95],[470,170],[110,170],[200,245],[380,245]]
    .map(([x,y],i)=>({x,y,step:i===2,widthMm:i===1?850:1000,slopePct:i===1?8:4}))
  const obstacles=[]
  if(mode==='cut') doors.splice(5,1),doors.splice(2,1)
  if(mode==='repeat') doors.push({...doors[1]})
  if(mode==='step') doors[5].step=true
  if(mode==='offset') doors[1].x+=12
  if(mode==='names') rooms[1].name=rooms[0].name
  if(mode==='overlap') rooms[1].x-=1
  if(mode==='coords') rooms[1].x=NaN
  // A cupboard across the lounge that leaves 20 units, or 800 mm.
  if(mode==='block') obstacles.push({x:150,y:190,w:20,h:130})
  return {rooms,doors,obstacles,mmPerUnit:40}
}

class PlanError extends Error {
  constructor(message,fault){
    super(message)
    this.fault=fault
  }
}

// Formatting is diagnostic only. Geometry comparisons remain exact.
function measure(value,scale){
  return Number((value*(scale??1)).toPrecision(10))+(scale?' mm':' units')
}
const scaleOf=plan=>Number.isFinite(plan.mmPerUnit)&&plan.mmPerUnit>0?plan.mmPerUnit:undefined
const validPoint=p=>Number.isFinite(p?.x)&&Number.isFinite(p?.y)
const validRect=r=>validPoint(r)&&Number.isFinite(r.w)&&Number.isFinite(r.h)&&
  Number.isFinite(r.x+r.w)&&Number.isFinite(r.y+r.h)&&r.x+r.w>r.x&&r.y+r.h>r.y
// Rooms whose wall holds the point, corners excluded.
const roomsAt=(rooms,d)=>rooms.filter(({x,y,w,h})=>
  ((d.x===x||d.x===x+w)&&d.y>y&&d.y<y+h)||
  ((d.y===y||d.y===y+h)&&d.x>x&&d.x<x+w))

// Two rooms that face each other across a gap with the door in it.
function wallGap(rooms,d,scale){
  for(const [axis,span,cross,size] of [['x','w','y','h'],['y','h','x','w']]){
    let left,right
    for(const r of rooms){
      if(d[cross]<=r[cross]||d[cross]>=r[cross]+r[size]) continue
      if(r[axis]<d[axis]&&r[axis]+r[span]>d[axis]) return
      if(r[axis]+r[span]<=d[axis]&&(!left||r[axis]+r[span]>left[axis]+left[span])) left=r
      if(r[axis]>=d[axis]&&(!right||r[axis]<right[axis])) right=r
    }
    if(left&&right){
      const from=left[axis]+left[span],to=right[axis]
      if(to>from) return {a:left,b:right,axis,from,to,mm:(to-from)*(scale??1),
        text:'Gap '+measure(to-from,scale)+' between '+left.name+' and '+right.name+
          ' at '+axis+' = '+from+' to '+to+', '+cross+' = '+d[cross]}
    }
  }
}

// Every fault in the drawing. With `stops` nothing can be routed; the other
// faults concern one door, which is left out. Numbers count from zero.
function inspect(plan){
  const {rooms,doors,obstacles=[]}=plan??{},faults=[]
  const stop=(code,message,data)=>faults.push({code,stops:true,message,...data})
  if(!Array.isArray(rooms)||!rooms.length||!Array.isArray(doors)||!Array.isArray(obstacles)){
    stop('empty','Expected room, door and obstacle lists with at least one room.')
    return faults
  }
  const scale=scaleOf(plan),names=new Map(),drawn=[]
  rooms.forEach((r,i)=>{
    const name=typeof r?.name==='string'?r.name.trim():''
    if(!name) stop('name','Invalid room name at position '+(i+1)+'. Enter a nonblank name.',{room:i})
    else if(names.has(name)) stop('twin','Duplicate room name at positions '+(names.get(name)+1)+
      ' and '+(i+1)+'. Use unique names.',{room:i,other:names.get(name)})
    else names.set(name,i)
    if(!validRect(r)){
      stop('size','Invalid room rectangle at position '+(i+1)+'. Use finite coordinates and positive dimensions.',{room:i})
      return
    }
    for(const j of drawn){
      const q=rooms[j]
      // Strict interval intersection permits shared walls and corners.
      if(r.x<q.x+q.w&&q.x<r.x+r.w&&r.y<q.y+q.h&&q.y<r.y+r.h){
        const x=Math.max(r.x,q.x),y=Math.max(r.y,q.y)
        const w=Math.min(r.x+r.w,q.x+q.w)-x,h=Math.min(r.y+r.h,q.y+q.h)-y
        stop('overlap','Rooms '+(j+1)+' and '+(i+1)+' overlap ('+q.name+' / '+r.name+
          ') at x = '+x+', y = '+y+'. Width '+measure(w,scale)+', height '+measure(h,scale)+
          '. Shared walls are allowed.',{room:i,other:j,x,y,w,h})
      }
    }
    drawn.push(i)
  })
  const sound=!faults.some(f=>f.code==='size'||f.code==='overlap'),at=new Map()
  doors.forEach((d,i)=>{
    if(!validPoint(d)) return stop('point','Invalid door coordinates at position '+(i+1)+'.',{door:i})
    const key=d.x+','+d.y
    if(at.has(key)) faults.push({code:'repeat',message:'Duplicate door',door:i,other:at.get(key)})
    else if(roomsAt(rooms,d).length===2) at.set(key,i)
    else if(sound) faults.push({code:'loose',message:'Off shared wall',door:i,gap:wallGap(rooms,d,scale)})
  })
  obstacles.forEach((o,i)=>{
    if(!validRect(o)) stop('block','Invalid obstacle rectangle at position '+(i+1)+'.',{obstacle:i})
  })
  return faults
}

// The nearest point on a wall that two rooms share, `clear` away from its ends
// where the wall is long enough for that.
function nearestWall(rooms,{x,y},clear=0){
  let best=null
  rooms.forEach((a,i)=>{
    for(const b of rooms.slice(i+1)) for(const [p,q] of [[a,b],[b,a]]){
      for(const [axis,span,cross,size] of [['x','w','y','h'],['y','h','x','w']]){
        if(p[axis]+p[span]!==q[axis]) continue
        const from=Math.max(p[cross],q[cross]),to=Math.min(p[cross]+p[size],q[cross]+q[size])
        if(to<=from) continue
        const room=Math.min(clear,(to-from)/2)
        const point={[axis]:q[axis],[cross]:Math.min(to-room,Math.max(from+room,axis==='x'?y:x))}
        // Never on the very end of a wall, where three rooms can meet.
        if(point[cross]<=from||point[cross]>=to) point[cross]=(from+to)/2
        const distance=Math.hypot(point.x-x,point.y-y)
        if(!best||distance<best.distance) best={x:point.x,y:point.y,a:p,b:q,axis,distance}
      }
    }
  })
  return best
}

const blocksIn=(blocks,r)=>blocks.filter(b=>b.x<r.x+r.w&&b.x+b.w>r.x&&b.y<r.y+r.h&&b.y+b.h>r.y)

// Movement inside one room. A body `w` wide keeps half its width from walls
// and blocks, so its centre moves in a smaller rectangle around larger blocks.
function roomSpace(r,blocks,w){
  const m=w/2,x0=r.x+m,y0=r.y+m,x1=r.x+r.w-m,y1=r.y+r.h-m
  if(x0>x1||y0>y1) return null
  const boxes=blocksIn(blocks,r)
    .map(b=>({x0:b.x-m,y0:b.y-m,x1:b.x+b.w+m,y1:b.y+b.h+m}))
  const free=p=>p.x>=x0&&p.x<=x1&&p.y>=y0&&p.y<=y1&&
    boxes.every(b=>p.x<=b.x0||p.x>=b.x1||p.y<=b.y0||p.y>=b.y1)
  const inside=p=>({x:Math.min(x1,Math.max(x0,p.x)),y:Math.min(y1,Math.max(y0,p.y))})
  const corners=boxes.flatMap(b=>[[b.x0,b.y0],[b.x1,b.y0],[b.x0,b.y1],[b.x1,b.y1]])
    .map(([x,y])=>({x,y})).filter(free)
  const apart=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y)
  // Clip the segment against the inside of each box. Touching is allowed.
  const open=(p,q)=>boxes.every(b=>{
    let lo=0,hi=1
    for(const [o,d,min,max] of [[p.x,q.x-p.x,b.x0,b.x1],[p.y,q.y-p.y,b.y0,b.y1]]){
      if(d===0){
        if(o<=min||o>=max) return true
      }else{
        const s=(min-o)/d,t=(max-o)/d
        lo=Math.max(lo,Math.min(s,t))
        hi=Math.min(hi,Math.max(s,t))
      }
    }
    return hi-lo<1e-9
  })
  // The middle of the room, or the free point nearest to it.
  function middle(){
    const c={x:r.x+r.w/2,y:r.y+r.h/2}
    if(free(c)) return c
    const near=[...corners,...boxes.flatMap(b=>[{x:b.x0,y:c.y},{x:b.x1,y:c.y},{x:c.x,y:b.y0},{x:c.x,y:b.y1}])]
      .filter(free).sort((p,q)=>apart(p,c)-apart(q,c))
    return near[0]??null
  }
  // Shortest way between two points of the room. It bends only at box corners.
  function way(p,q){
    const from=inside(p),to=inside(q)
    if(!free(from)||!free(to)) return null
    const nodes=[from,to,...corners],mm=nodes.map((_,i)=>i?Infinity:0),prev=[],done=new Set()
    while(!done.has(1)){
      let i=-1
      nodes.forEach((_,j)=>{if(!done.has(j)&&mm[j]<Infinity&&(i<0||mm[j]<mm[i])) i=j})
      if(i<0) return null
      done.add(i)
      nodes.forEach((n,j)=>{
        const next=mm[i]+apart(nodes[i],n)
        if(!done.has(j)&&next<mm[j]&&open(nodes[i],n)) mm[j]=next,prev[j]=i
      })
    }
    const points=[]
    for(let i=1;i!==undefined;i=prev[i]) points.unshift(nodes[i])
    if(apart(p,from)) points.unshift(p)
    if(apart(q,to)) points.push(q)
    return {points,length:apart(p,from)+mm[1]+apart(to,q)}
  }
  // From the middle of the room to a door. Where a block keeps the two apart,
  // the way starts just inside that door: whoever gets in has reached the room.
  function fromMiddle(d){
    const c=middle(),full=c&&way(c,d)
    if(full) return full
    const p=inside(d)
    return free(p)?{points:[p,d],length:apart(p,d)}:null
  }
  return {way,fromMiddle}
}

// Straight on means out through the opposite wall, at most 45° to the side.
function turnIn(r,entry,exit){
  const out=d=>d.x===r.x?[-1,0]:d.x===r.x+r.w?[1,0]:d.y===r.y?[0,-1]:[0,1]
  const [ix,iy]=out(entry),[ox,oy]=out(exit)
  const vx=exit.x-entry.x,vy=exit.y-entry.y
  // Heading into the room is the reverse of the way out. y points down, so a
  // positive cross product is a turn to the right.
  const ahead=-(ix*vx+iy*vy),side=-ix*vy+iy*vx
  const bend=ix!==-ox||iy!==-oy||Math.abs(side)>ahead
  return {bend,side:Math.abs(side)<=ahead*Math.tan(Math.PI/6)?'ahead':side>0?'right':'left'}
}

// Routes from one room. Limits are in mm and percent; a door without the value
// a limit asks for is never passed. `exempt` holds doors, rooms or obstacles to
// treat as if they met every limit, for "what if this one were fixed".
function analyze(plan,start,end,flat,{minWidthMm,maxSlopePct,minTurnMm,requireStepFlag=false,exempt=new Set()}={}){
  const faults=inspect(plan),stopped=faults.find(f=>f.stops)
  if(stopped) throw new PlanError(stopped.message,stopped)
  for(const n of [minWidthMm,maxSlopePct,minTurnMm]){
    if(n!==undefined&&(!Number.isFinite(n)||n<0)) throw RangeError('Invalid route limit')
  }
  const {rooms,doors}=plan,scale=scaleOf(plan)
  const byName=new Map(rooms.map(r=>[r.name,r]))
  if(!byName.has(start)||!byName.has(end)) throw Error('Invalid room IDs')
  const blocks=(plan.obstacles??[]).filter(o=>!exempt.has(o))
  const errors=faults.map(f=>({...doors[f.door],door:f.door,code:f.code,reason:f.message,
    ...(f.gap&&{gap:f.gap.text,between:f.gap})}))
  const bad=new Set(faults.map(f=>f.door))
  const exclusions=new Map(),causes=new Map(),widthGaps=new Map()
  function restrict(d){
    const why=[]
    const add=(kind,text,data)=>why.push({kind,text,...data})
    if(d.closed) add('closed','closed')
    if(requireStepFlag&&typeof d.step!=='boolean') add('unknownStep','unknown step status')
    else if(flat&&d.step) add('step','steps')
    if(minWidthMm!==undefined){
      if(!Number.isFinite(d.widthMm)||d.widthMm<=0) add('unknownWidth','unknown width',{need:minWidthMm})
      else if(d.widthMm<minWidthMm){
        widthGaps.set(d,minWidthMm-d.widthMm)
        add('width',d.widthMm+' mm < '+minWidthMm+' mm',{have:d.widthMm,need:minWidthMm})
      }
    }
    if(maxSlopePct!==undefined){
      if(!Number.isFinite(d.slopePct)||d.slopePct<0) add('unknownSlope','unknown slope',{need:maxSlopePct})
      else if(d.slopePct>maxSlopePct) add('slope',d.slopePct+'% > '+maxSlopePct+'%',{have:d.slopePct,need:maxSlopePct})
    }
    if(why.length&&!exempt.has(d)){
      exclusions.set(d,why.map(w=>w.text))
      causes.set(d,why)
    }
  }
  const graph=new Map(rooms.map(r=>[r.name,[]])),edges=[]
  doors.forEach((d,i)=>{
    if(bad.has(i)) return
    const [a,b]=roomsAt(rooms,d).map(r=>r.name)
    restrict(d)
    edges.push({a,b,d})
    graph.get(a).push({to:b,d})
    graph.get(b).push({to:a,d})
  })
  // Without a recorded turning circle the short side of the room is the limit.
  const circle=r=>Number.isFinite(r.turnMm)&&r.turnMm>=0?r.turnMm:scale?Math.min(r.w,r.h)*scale:Infinity
  const turnGap=r=>minTurnMm===undefined||exempt.has(r)?0:Math.max(0,minTurnMm-circle(r))
  const turns=new Set(),tight=new Set()
  // Shortest way to every room. A state is one door in one direction, because
  // where you come in decides whether you must turn. With `repair` a limit may
  // be broken at the price of one fix, and the fewest fixes win over length.
  function search(limited,{allowance=0,repair=false}={}){
    const note=limited&&!allowance&&!repair
    // Anyone needs some room: a gap under 1 mm counts as closed.
    const need=limited&&minWidthMm!==undefined?Math.max(minWidthMm-allowance,1):1
    const spaceIn=(r,list)=>roomSpace(r,list,scale?need/scale:1e-6)
    const spaces=new Map(rooms.map(r=>[r.name,spaceIn(r,blocks)]))
    const found=new Map(),open=[],closed=new Map()
    const better=(a,b)=>a.fixes.length-b.fixes.length||a.length-b.length||a.path.length-b.path.length
    const reach=(name,state)=>{
      if(!found.has(name)||better(state,found.get(name))<0) found.set(name,state)
    }
    // A way inside one room, or the same way with its blocks out of the way.
    function cross(r,find,fixes){
      const step=spaces.get(r.name)&&find(spaces.get(r.name))
      if(step) return {step,fixes}
      if(note) tight.add(r)
      const empty=repair&&spaceIn(r,[])
      return empty?{step:find(empty),fixes:[...new Set([...fixes,...blocksIn(blocks,r)])]}:null
    }
    function leave(name,entry,state){
      const r=byName.get(name)
      for(const {to,d} of graph.get(name)){
        if(d===entry) continue
        let fixes=state.fixes
        if(limited&&exclusions.has(d)){
          // Only a measured width deficit can be relaxed in a diagnostic pass.
          const relaxed=exclusions.get(d).length===1&&widthGaps.has(d)&&widthGaps.get(d)<=allowance
          if(repair) fixes=[...new Set([...fixes,d])]
          else if(!relaxed) continue
        }
        if(limited&&entry&&turnGap(r)>allowance&&turnIn(r,entry,d).bend){
          if(note) turns.add(r)
          if(!repair) continue
          fixes=[...new Set([...fixes,r])]
        }
        const crossed=cross(r,space=>entry?space.way(entry,d):space.fromMiddle(d),fixes)
        if(crossed?.step) open.push({to,d,fixes:crossed.fixes,length:state.length+crossed.step.length,
          path:[...state.path,{to,d,way:crossed.step.points}]})
      }
    }
    if(!spaces.get(start)){
      if(note) tight.add(byName.get(start))
      return found
    }
    const origin={fixes:[],length:0,path:[]}
    found.set(start,origin)
    leave(start,null,origin)
    while(open.length){
      let k=0
      open.forEach((s,i)=>{if(better(s,open[k])<0) k=i})
      const [state]=open.splice(k,1),{to,d}=state
      if(closed.get(d)?.has(to)) continue
      closed.set(d,(closed.get(d)??new Set()).add(to))
      const last=cross(byName.get(to),space=>space.fromMiddle(d),state.fixes)
      if(last?.step) reach(to,{...state,fixes:last.fixes,length:state.length+last.step.length,
        tail:last.step.points.toReversed()})
      leave(to,d,state)
    }
    return found
  }
  const all=search(false),ways=search(true)
  // Free widths beside and between blocks, where a body may get stuck.
  function passages(r){
    const near=blocksIn(blocks,r),gaps=[r.w,r.h]
    for(const b of near){
      gaps.push(b.x-r.x,r.x+r.w-b.x-b.w,b.y-r.y,r.y+r.h-b.y-b.h)
      for(const c of near) gaps.push(c.x-b.x-b.w,c.y-b.y-b.h)
    }
    return gaps.filter(n=>n>0).map(n=>n*(scale??1))
  }
  // Reachability changes only at observed deficits, so the first bound that
  // opens a way is the smallest possible worst shortfall.
  function diagnose(){
    if(ways.has(end)||!all.has(end)||(minWidthMm===undefined&&minTurnMm===undefined)) return
    const need=minWidthMm??0
    const inRoom=scale?rooms.flatMap(passages).map(n=>need-n):[]
    const bounds=new Set([...widthGaps.values(),...rooms.map(turnGap),...inRoom])
    for(const mm of [...bounds].filter(n=>n>0&&Number.isFinite(n)).sort((a,b)=>a-b)){
      const route=search(true,{allowance:mm}).get(end)
      if(!route) continue
      const locations=[]
      let from=start,entry
      const short=[...new Set(inRoom)].filter(n=>n>0).sort((a,b)=>a-b)
      const stuck=(room,entry,d)=>{
        const fits=n=>{
          const space=roomSpace(room,blocks,(need-n)/scale)
          return entry?space?.way(entry,d):space?.fromMiddle(d)
        }
        if(!scale||!need||fits(0)) return
        const n=short.find(fits)
        if(n) locations.push({kind:'passage',label:room.name+' passage',mm:n,room})
      }
      for(const {to,d} of route.path){
        const room=byName.get(from)
        if(entry&&turnGap(room)>0&&turnIn(room,entry,d).bend)
          locations.push({label:from+' turn diameter',mm:turnGap(room),room})
        stuck(room,entry,d)
        if(widthGaps.has(d))
          locations.push({label:from+' – '+to+' door ('+d.x+', '+d.y+')',mm:widthGaps.get(d),door:d})
        from=to
        entry=d
      }
      if(entry) stuck(byName.get(from),null,entry)
      return {mm,locations}
    }
  }
  const best=ways.get(end)
  return {path:best?.path,tail:best?.tail,length:best?.length,baseline:all.get(end)?.path,baselineTail:all.get(end)?.tail,turnDiameter:circle,shortest:all.get(end)?.length,
    edges,errors,exclusions,causes,turns,tight,passages,bottleneck:diagnose(),
    repairs:()=>search(true,{repair:true}),
    isolated:rooms.filter(r=>!all.has(r.name)),
    blocked:rooms.filter(r=>all.has(r.name)&&!ways.has(r.name))}
}

// Doors that stop this traveller only because something was never recorded, and
// what would be open if they turned out to be good enough: unknown is not "no".
const unrecorded=result=>new Set([...result.causes].filter(([,why])=>why.every(c=>c.kind.startsWith('unknown'))).map(([d])=>d))
function openQuestions(plan,start,end,flat,limits,result=analyze(plan,start,end,flat,limits)){
  const exempt=unrecorded(result)
  if(!exempt.size) return {path:null,doors:[],rooms:[]}
  const hope=analyze(plan,start,end,flat,{...limits,exempt}),path=result.path?null:hope.path??null
  return {path,doors:(path??[]).map(({d})=>d).filter(d=>exempt.has(d)),rooms:result.blocked.filter(r=>!hope.blocked.includes(r))}
}

const doorKey=d=>d.x+','+d.y
const without=(plan,keys)=>({...plan,doors:plan.doors.filter(d=>!keys.has(doorKey(d)))})
// Another way that shares no door with the first. Duplicate records of a used
// door are left out too, so they cannot pose as a second way.
const secondWay=(plan,start,end,flat,limits,path)=>
  analyze(without(plan,new Set(path.map(({d})=>doorKey(d)))),start,end,flat,limits)

const closedTo=(result,plan)=>plan.rooms.filter(r=>result.blocked.includes(r)||result.isolated.includes(r))
const kindOf=(plan,item)=>plan.doors.includes(item)?'door':plan.rooms.includes(item)?'turn':'block'

// Every single change that opens a room or shortens the trip, best first.
function improvements(plan,start,end,flat,limits={}){
  const now=analyze(plan,start,end,flat,limits),shut=closedTo(now,plan)
  const items=new Set([...now.exclusions.keys(),...now.turns,
    ...[...now.tight].flatMap(r=>blocksIn(plan.obstacles??[],r))])
  return [...items].map(item=>{
    const then=analyze(plan,start,end,flat,{...limits,exempt:new Set([item])}),still=closedTo(then,plan)
    return {item,kind:kindOf(plan,item),opened:shut.filter(r=>!still.includes(r)).map(r=>r.name),
      saved:now.path&&then.path?now.length-then.length:0}
  }).filter(({opened,saved})=>opened.length||saved>1e-6)
    .sort((a,b)=>b.opened.length-a.opened.length||b.saved-a.saved)
}

// The work in order until every room that can be opened is open. Each step is
// the smallest set of changes that opens another room, given the steps before.
function repairPlan(plan,start,flat,limits={}){
  const exempt=new Set(limits.exempt),steps=[]
  const look=extra=>analyze(plan,start,start,flat,{...limits,exempt:new Set([...exempt,...extra])})
  for(;;){
    const now=look([]),shut=closedTo(now,plan),ways=now.repairs()
    const sets=shut.map(r=>ways.get(r.name)?.fixes).filter(f=>f?.length)
    if(!sets.length) return steps
    const size=Math.min(...sets.map(f=>f.length))
    const same=(a,b)=>a.length===b.length&&a.every(f=>b.includes(f))
    let best=null
    for(const items of sets.filter((f,i)=>f.length===size&&sets.findIndex(g=>same(f,g))===i)){
      const still=closedTo(look(items),plan)
      const opened=shut.filter(r=>!still.includes(r)).map(r=>r.name)
      if(!best||opened.length>best.opened.length) best={items,opened}
    }
    if(!best.opened.length) return steps
    best.items.forEach(item=>exempt.add(item))
    steps.push({opened:best.opened,items:best.items.map(item=>({item,kind:kindOf(plan,item)}))})
  }
}

// How the way changes as the traveller gets wider. Each row holds for widths
// above the previous row's `upTo`; wider than the last row there is no way.
function widthSteps(plan,start,end,flat,limits={}){
  const run=minWidthMm=>analyze(plan,start,end,flat,{...limits,minWidthMm})
  const {passages}=run(undefined),scale=scaleOf(plan)
  const widths=new Set([...plan.doors.map(d=>d.widthMm),...(scale?plan.rooms.flatMap(passages):[])])
  const rows=[]
  for(const upTo of [...widths].filter(n=>Number.isFinite(n)&&n>0).sort((a,b)=>a-b)){
    const {path,length}=run(upTo)
    if(!path) break
    const doors=path.map(({d})=>doorKey(d)).join(' '),last=rows.at(-1)
    if(last?.doors===doors) Object.assign(last,{upTo,length})
    else rows.push({upTo,doors,count:path.length,length})
  }
  return rows
}

// Room by room: which way to turn after coming in, and the door to leave by.
function directions(plan,start,path){
  const byName=new Map(plan.rooms.map(r=>[r.name,r]))
  let from=start,entry
  const steps=path.map(({to,d})=>{
    const step={room:from,turn:entry?turnIn(byName.get(from),entry,d).side:null,door:plan.doors.indexOf(d),to}
    from=to
    entry=d
    return step
  })
  return [...steps,{room:from,turn:null,door:null,to:null}]
}

// One robot: its width plus a gap on both sides, turning circle, slope, steps.
function robotLimits({widthMm,sideGapMm,turnMm,maxSlopePct,allowSteps}){
  if(![widthMm,sideGapMm,turnMm,maxSlopePct].every(Number.isFinite)||
     widthMm<=0||sideGapMm<0||turnMm<=0||maxSlopePct<0||typeof allowSteps!=='boolean')
    throw RangeError('Invalid robot profile')
  return {minWidthMm:widthMm+2*sideGapMm,minTurnMm:turnMm,maxSlopePct,requireStepFlag:true}
}
function robotRoutes(plan,start,end,profile){
  const limits=robotLimits(profile),flat=!profile.allowSteps
  const {path,baseline,bottleneck}=analyze(plan,start,end,flat,limits)
  const result={minWidthMm:limits.minWidthMm,path,bottleneck,closures:[],detour:path?path.length-baseline.length:undefined}
  if(path?.length){
    result.backup=secondWay(plan,start,end,flat,limits,path).path
    // Close one door at a time. The other doors on the way stay usable.
    let from=start
    for(const {d,to} of path){
      const test=analyze(without(plan,new Set([doorKey(d)])),start,end,flat,limits)
      result.closures.push({from,to,d,path:test.path,connected:Boolean(test.baseline)})
      from=to
    }
  }
  return result
}

// A single simple room outline, with optional repeated closing vertex.
// Keep this drawing anchor separate from routing and clearance geometry.
function roomLabelPoint(ring){
  if(!Array.isArray(ring)||ring.length<3||
     !ring.every(p=>Number.isFinite(p?.x)&&Number.isFinite(p?.y)))
    throw new PlanError('Invalid room outline')
  const origin=ring[0]
  const points=ring.map(p=>({x:p.x-origin.x,y:p.y-origin.y}))
  const edges=points.map((a,i)=>[a,points[(i+1)%points.length]])
  let area2=0,sx=0,sy=0
  for(const [a,b] of edges){
    const cross=a.x*b.y-a.y*b.x
    area2+=cross
    sx+=(a.x+b.x)*cross
    sy+=(a.y+b.y)*cross
  }
  if(!Number.isFinite(area2)||!area2) throw new PlanError('Invalid room area')

  function interior(x,y){
    // Check the actual returned coordinates after rounding back to drawing units.
    const result={x:x+origin.x,y:y+origin.y}
    x=result.x-origin.x
    y=result.y-origin.y
    let inside=false
    for(const [a,b] of edges){
      const side=(b.x-a.x)*(y-a.y)-(b.y-a.y)*(x-a.x)
      if(side===0&&x>=Math.min(a.x,b.x)&&x<=Math.max(a.x,b.x)&&
          y>=Math.min(a.y,b.y)&&y<=Math.max(a.y,b.y)) return null
      if((a.y>y)!==(b.y>y)&&(side>0)===(b.y>a.y)) inside=!inside
    }
    return inside?result:null
  }
  const centroid=interior(sx/(3*area2),sy/(3*area2))
  if(centroid) return centroid

  // Scan between vertex heights so horizontal edges never count as crossings.
  const levels=[...new Set(points.map(p=>p.y))].sort((a,b)=>a-b)
  let best=null,width=0
  for(let i=1;i<levels.length;i++){
    const y=(levels[i-1]+levels[i])/2
    const xs=[]
    for(const [a,b] of edges){
      if((a.y>y)!==(b.y>y)) xs.push(a.x+(y-a.y)*(b.x-a.x)/(b.y-a.y))
    }
    xs.sort((a,b)=>a-b)
    for(let j=1;j<xs.length;j+=2){
      const span=xs[j]-xs[j-1]
      if(span<=width) continue
      const candidate=interior(xs[j-1]+span/2,y)
      if(candidate){best=candidate;width=span}
    }
  }
  if(!best) throw new PlanError('No representable interior label point')
  return best
}
if(typeof module!=='undefined') module.exports={PlanError,sample,inspect,nearestWall,roomSpace,turnIn,analyze,unrecorded,openQuestions,secondWay,
  improvements,repairPlan,widthSteps,directions,robotLimits,robotRoutes,roomLabelPoint,widthToMm}
