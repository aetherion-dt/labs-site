/* Who fits through the recorded doors? `edges` are doors {id,a,b,width} in
   millimetres between two rooms. Everything is counted in tenths of a
   millimetre, so that a limit is met exactly or not at all. */
if(typeof require!=='undefined') var {findRoute}=require('./ifc-record')
const tenths=mm=>Math.round(mm*10)
// Each door post may stand `error` mm off, so a width can be off by twice that.
function checkDoor(door,need,error=0){
  const margin=tenths(door.width)-tenths(need),spread=2*tenths(error)
  const low=margin-spread,high=margin+spread
  return {door,margin:margin/10,low:low/10,high:high/10,state:high<0?'fail':low<0?'unsure':'pass'}
}
// One way through the apartment: null when no recorded doors connect the rooms.
function checkTrip(edges,from,to,need,error){
  const path=findRoute(edges,from,to)
  if(!path) return null
  const checks=path.map(door=>checkDoor(door,need,error))
  const worst=checks.reduce((a,b)=>a&&a.low<=b.low?a:b,null)
  return {path,checks,worst,state:worst?.state??'pass',
    // Where somebody of this width stops for certain.
    stop:checks.findIndex(c=>c.state==='fail'),first:checks.findIndex(c=>c.state!=='pass')}
}
// Search recorded openings only. No hypothetical widening or uncertain edges.
function widthOption(record,start,end,need,error,preferred){
  const clear=record.filter(d=>checkDoor(d,need,error).state==='pass')
  const to=room=>checkTrip(clear,start,room,need,error)
  const direct=to(end)
  if(direct?.path.length) return {room:end,trip:direct}
  const other=preferred&&to(preferred)
  if(other?.path.length) return {room:preferred,trip:other}
  const first=clear.find(d=>d.a===start||d.b===start)
  if(!first) return null
  const room=first.a===start?first.b:first.a
  return {room,trip:to(room)}
}
// Every other room, seen from one of them.
function reachable(edges,rooms,from,need,error){
  return rooms.filter(r=>r!==from).map(room=>({room,trip:checkTrip(edges,from,room,need,error)}))
}
// Which single door to widen: only doors that are the last obstacle count.
function widenOne(edges,rooms,from,need,error){
  const gains=new Map()
  let several=0
  for(const {room,trip} of reachable(edges,rooms,from,need,error)){
    const short=trip?.checks.filter(c=>c.low<0)??[]
    if(short.length>1) several++
    if(short.length!==1) continue
    const {door,low}=short[0]
    if(!gains.has(door.id)) gains.set(door.id,{door,by:-low,rooms:[]})
    gains.get(door.id).rooms.push(room)
  }
  return {several,doors:[...gains.values()].sort((a,b)=>b.rooms.length-a.rooms.length||a.by-b.by)}
}
// Which door to measure: the one that leaves most rooms uncertain. A way that
// is too narrow anyway is not worth measuring for.
function measureFirst(edges,rooms,from,need,error){
  const open=new Map()
  for(const {room,trip} of reachable(edges,rooms,from,need,error)){
    if(trip?.state!=='unsure') continue
    for(const {door,state} of trip.checks) if(state==='unsure'){
      if(!open.has(door.id)) open.set(door.id,{door,rooms:[]})
      open.get(door.id).rooms.push(room)
    }
  }
  const most=Math.max(0,...[...open.values()].map(d=>d.rooms.length))
  return [...open.values()].filter(d=>d.rooms.length===most)
}
// The widths at which the number of passable doors changes.
function widthLimits(edges){
  return [...new Set(edges.map(e=>e.width))].sort((a,b)=>a-b).map(upTo=>({upTo,doors:edges.filter(e=>e.width>=upTo).length}))
}
// Readings [second, room] of a location system, compared with the doors.
function checkReadings(edges,readings,need,error){
  return readings.slice(1).map(([until,to],i)=>{
    const [since,from]=readings[i],trip=checkTrip(edges,from,to,need,error),before=readings[i-1]
    return {since,until,from,to,trip,
      narrow:trip?.checks.find(c=>c.state==='fail')??null,
      unsure:trip?.checks.find(c=>c.state==='unsure')??null,
      skipped:trip?trip.path.slice(0,-1).map(d=>d.next):[],
      // Back where it was within four seconds: two overlapping signals?
      back:!!before&&before[1]===to&&from!==to&&until-before[0]<=4}
  })
}
if(typeof module!=='undefined') module.exports={widthOption,checkDoor,checkTrip,reachable,widenOne,measureFirst,widthLimits,checkReadings}
