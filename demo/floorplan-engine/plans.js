if(typeof module!=='undefined') Object.assign(globalThis,require('./engine'))

/* The example building: a small clinic, drawn for this project. Millimetres.
   Each fault is one that comes up when a plan is typed in or exported. */
const clinicFaults={
  offset:p=>{p.doors[5].y-=300},
  repeat:p=>{p.doors.push({...p.doors[3]})},
  cut:p=>{p.doors.splice(3,1)},
  names:p=>{p.rooms[4].name=p.rooms[2].name},
  overlap:p=>{p.rooms[5].x-=40;p.rooms[5].w+=40},
  coords:p=>{p.rooms[6].x=null},
  gap:p=>{p.rooms[5].y+=1;p.rooms[5].h-=1}
}
function clinic(mode='ok'){
  const plan={mmPerUnit:1,rooms:[
    ['Reception',0,0,6000,5000],['Waiting room',6000,0,6000,5000],['Treatment 1',12000,0,6000,5000],
    ['Corridor',0,5000,18000,2000],['Treatment 2',0,7000,5000,5000],['Toilet',5000,7000,3000,5000],
    ['Staff room',8000,7000,5000,5000],['Storage',13000,7000,5000,5000]
  ].map(([name,x,y,w,h])=>({name,x,y,w,h})),doors:[
    [3000,5000,1000],[6000,2500,1400],[9000,5000,900],[15000,5000,900,5],[2500,7000,900],[6500,7000,800],
    [10500,7000,900],[15500,7000,1200,0,true],[13000,9500,850]
  ].map(([x,y,widthMm,slopePct=0,step=false])=>({x,y,widthMm,slopePct,step})),
  // A cabinet in the corridor that leaves 1.00 m.
  obstacles:[{x:12000,y:5000,w:1400,h:1000}]}
  clinicFaults[mode]?.(plan)
  return plan
}
// Four checks of the clinic, one after the other. The number of open faults is
// always counted by the engine.
const rounds=[
  p=>{clinicFaults.offset(p);clinicFaults.repeat(p);p.doors[8].x+=400},
  p=>{clinicFaults.offset(p);p.doors[8].x+=400},
  p=>{clinicFaults.offset(p);clinicFaults.repeat(p)},
  p=>{clinicFaults.offset(p)}
].map(change=>{
  const plan=clinic()
  change(plan)
  return plan
})
// The same plan with every length in millimetres.
function inMm(plan){
  const k=plan.mmPerUnit??1,by=n=>typeof n==='number'?n*k:n
  const box=({x,y,w,h,...rest})=>({...rest,x:by(x),y:by(y),w:by(w),h:by(h)})
  return {mmPerUnit:1,rooms:plan.rooms.map(box),doors:plan.doors.map(({x,y,...rest})=>({...rest,x:by(x),y:by(y)})),
    obstacles:(plan.obstacles??[]).map(box)}
}

// Example limits, not a standard. The robots are invented for this page.
const robot=(widthMm,turnMm,maxSlopePct)=>
  ({flat:true,limits:robotLimits({widthMm,sideGapMm:50,turnMm,maxSlopePct,allowSteps:false})})
const travellers={
  foot:{flat:false,limits:{}},
  pram:{flat:true,limits:{}},
  wheelchair:{flat:true,limits:{minWidthMm:900,minTurnMm:1500}},
  small:robot(750,1300,8),
  cart:robot(800,1500,6),
  large:robot(920,1700,4)
}

const copy=plan=>structuredClone(plan)
/* What the "fix" button of a fault does. Returns a new plan, or null when only
   a person can know the answer, such as a missing coordinate. */
function repair(plan,fault){
  const next=copy(plan),room=next.rooms[fault.room],door=next.doors[fault.door]
  if(fault.code==='twin'||fault.code==='name'){
    const base=fault.code==='twin'?room.name.trim():'Room',taken=new Set(next.rooms.map(r=>String(r.name??'').trim()))
    let n=2
    while(taken.has(base+' '+n)) n++
    room.name=base+' '+n
  }else if(fault.code==='repeat') next.doors.splice(fault.door,1)
  else if(fault.code==='overlap'){
    // Pull back the wall that reaches the least far into the other room.
    const other=next.rooms[fault.other],{x,y,w,h}=fault
    if(w<=h) room.x<other.x?room.w=x-room.x:(room.w-=x+w-room.x,room.x=x+w)
    else room.y<other.y?room.h=y-room.y:(room.h-=y+h-room.y,room.y=y+h)
    if(room.w<=0||room.h<=0) return null
  }else if(fault.code==='loose'){
    const wall=nearestWall(next.rooms,door,(door.widthMm||0)/2)
    const near=wall&&(!fault.gap||wall.distance<fault.gap.mm)
    if(near) Object.assign(door,{x:wall.x,y:wall.y})
    else{
      // The rooms do not touch. Move the wall of the smaller one across.
      const {axis,from,to}=fault.gap,span=axis==='x'?'w':'h'
      const a=next.rooms[plan.rooms.indexOf(fault.gap.a)],b=next.rooms[plan.rooms.indexOf(fault.gap.b)]
      const grow=a.w*a.h<b.w*b.h
      if(grow) a[span]+=to-from
      else b[axis]=from,b[span]+=to-from
      door[axis]=grow?to:from
      if(inspect(next).some(f=>f.code==='overlap')) return null
    }
  }else return null
  return next
}
// What "try it" does for a door, a room or a block that a limit rejects.
function meet(plan,{item,kind},{flat,limits}){
  const next=copy(plan)
  if(kind==='block') next.obstacles.splice(plan.obstacles.indexOf(item),1)
  if(kind==='turn') next.rooms[plan.rooms.indexOf(item)].turnMm=limits.minTurnMm
  if(kind==='door'){
    const d=next.doors[plan.doors.indexOf(item)],{minWidthMm,maxSlopePct,requireStepFlag}=limits
    delete d.closed
    if(d.step&&flat) d.step=false
    // What was never recorded stays open: a guess must not look like a reading.
    if(d.widthMm<minWidthMm) d.widthMm=minWidthMm
    if(d.slopePct>maxSlopePct) d.slopePct=maxSlopePct
  }
  return next
}

/* Move one wall of a room together with every room that shares it and the doors
   in it, so that no gap opens. `side` is left, right, top or bottom. */
function moveWall(plan,index,side,to,least=300){
  const next=copy(plan),axis=side==='left'||side==='right'?'x':'y'
  const [span,cross,size]=axis==='x'?['w','y','h']:['h','x','w']
  const low=side==='left'||side==='top',r=next.rooms[index],at=low?r[axis]:r[axis]+r[span]
  const parts=[{r,low}]
  for(const {r:p,low:far} of parts){
    // Neighbours across the wall that lie beside this part of it.
    for(const q of next.rooms){
      const edge=far?q[axis]+q[span]:q[axis]
      if(q===p||edge!==at||q[cross]>=p[cross]+p[size]||q[cross]+q[size]<=p[cross]) continue
      if(!parts.some(e=>e.r===q)) parts.push({r:q,low:!far})
    }
  }
  const room=Math.min(...parts.filter(e=>e.low).map(e=>e.r[axis]+e.r[span]-least))
  const back=Math.max(...parts.filter(e=>!e.low).map(e=>e.r[axis]+least))
  to=Math.round(Math.max(back,Math.min(room,to)))
  for(const d of next.doors)
    if(d[axis]===at&&parts.some(({r:p})=>d[cross]>p[cross]&&d[cross]<p[cross]+p[size])) d[axis]=to
  for(const {r:p,low:near} of parts){
    if(near) p[span]+=p[axis]-to,p[axis]=to
    else p[span]=to-p[axis]
  }
  return next
}

/* Files. Own plans are saved in millimetres together with the graph that the
   engine derives, so other tools can read the result without this engine. */
const planLimits={rooms:200,doors:600,obstacles:200,bytes:1e6}
function toFile(plan,name=''){
  const usable=!inspect(plan).some(f=>f.stops)&&plan.rooms.length>0
  const edges=usable?analyze(plan,plan.rooms[0].name,plan.rooms[0].name,false).edges:[]
  return JSON.stringify({schema:'floorplan/1',name,unit:'mm',rooms:plan.rooms,doors:plan.doors,obstacles:plan.obstacles,
    graph:{nodes:plan.rooms.map(r=>r.name),edges:edges.map(({a,b,d})=>({a,b,door:plan.doors.indexOf(d),widthMm:d.widthMm??null}))}},null,1)
}
class FileError extends Error {
  constructor(code){
    super(code)
    this.code=code
  }
}
function fromFile(text){
  if(text.length>planLimits.bytes) throw new FileError('large')
  let data
  try{data=JSON.parse(text)}catch{throw new FileError('json')}
  if((data?.schema??'floorplan/1')!=='floorplan/1') throw new FileError('shape')
  const list=(key,need)=>{
    const rows=data?.[key]??(need?null:[])
    if(!Array.isArray(rows)||rows.some(r=>typeof r!=='object'||!r)) throw new FileError('shape')
    if(rows.length>planLimits[key]) throw new FileError('large')
    return rows
  }
  // Keep only fields the engine knows. A missing value stays missing.
  const only=(row,keys)=>Object.fromEntries(keys.filter(k=>row[k]!==undefined&&row[k]!==null).map(k=>[k,row[k]]))
  const plan={mmPerUnit:data?.mmPerUnit??1,
    rooms:list('rooms',true).map(r=>({x:null,y:null,w:null,h:null,...only(r,['name','x','y','w','h','turnMm'])})),
    doors:list('doors').map(d=>({x:null,y:null,...only(d,['x','y','widthMm','slopePct','step','closed'])})),
    obstacles:list('obstacles').map(o=>only(o,['x','y','w','h']))}
  if(!(plan.mmPerUnit>0)||!plan.rooms.length) throw new FileError('shape')
  return inMm(plan)
}

/* The part of an address after # never reaches a server, so a whole plan can
   travel in a link. Short lists, compressed where the browser can. */
const toBase64=bytes=>btoa(Array.from(bytes,b=>String.fromCharCode(b)).join('')).replaceAll('+','-').replaceAll('/','_').replaceAll('=','')
const fromBase64=text=>Uint8Array.from(atob(text.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))
async function through(bytes,stream){
  return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer())
}
async function pack(plan){
  const rows={r:plan.rooms.map(r=>[r.name,r.x,r.y,r.w,r.h,r.turnMm??null]),
    d:plan.doors.map(d=>[d.x,d.y,d.widthMm??null,d.slopePct??null,d.step??null,d.closed?1:0]),
    o:plan.obstacles.map(o=>[o.x,o.y,o.w,o.h])}
  const bytes=new TextEncoder().encode(JSON.stringify(rows))
  if(typeof CompressionStream==='undefined') return '0'+toBase64(bytes)
  return '1'+toBase64(await through(bytes,new CompressionStream('deflate-raw')))
}
async function unpack(text){
  let rows
  try{
    const bytes=fromBase64(text.slice(1))
    rows=JSON.parse(new TextDecoder().decode(text[0]==='1'?await through(bytes,new DecompressionStream('deflate-raw')):bytes))
    return fromFile(JSON.stringify({
      rooms:rows.r.map(([name,x,y,w,h,turnMm])=>({name,x,y,w,h,turnMm})),
      doors:rows.d.map(([x,y,widthMm,slopePct,step,closed])=>({x,y,widthMm,slopePct,step,...(closed&&{closed:true})})),
      obstacles:rows.o.map(([x,y,w,h])=>({x,y,w,h}))}))
  }catch(error){
    throw error instanceof FileError?error:new FileError('link')
  }
}
if(typeof module!=='undefined') module.exports={clinic,clinicFaults,rounds,inMm,travellers,repair,meet,moveWall,toFile,fromFile,pack,unpack,FileError}
