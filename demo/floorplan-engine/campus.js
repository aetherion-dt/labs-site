// Indexed synthetic topology. Every cell is a 10 m square with shared-wall doors.
function buildCampus(){
  const towers={A:20,B:32,C:48},zones=[],byId=new Map(),floors=new Map(),prefix=new Map(),links=[]
  const key=(tower,floor)=>tower+String(floor).padStart(2,'0')
  const norm=q=>q.toUpperCase().replace(/[\s-]/g,'')
  function connect(a,b,via=''){
    links[a].push({to:b,via})
    links[b].push({to:a,via})
  }
  for(const [tower,height] of Object.entries(towers)){
    for(let floor=1;floor<=height;floor++){
      const level=key(tower,floor),cells=[]
      floors.set(level,cells)
      for(let i=0;i<18;i++){
        const code=i<6?'M'+(i+1):'Z'+(i-5)
        const id=level+'-'+code,n=zones.length
        const zone={id,n,level,tower,floor,code,x:i%9,y:Math.floor(i/9)}
        cells.push(zone)
        zones.push(zone)
        links.push([])
        byId.set(norm(id),zone)
        for(const token of [norm(id),code,i<6?'MEETING'+(i+1):'ZONE'+(i-5)]){
          for(let j=1;j<=token.length;j++){
            const k=token.slice(0,j)
            if(!prefix.has(k)) prefix.set(k,[])
            prefix.get(k).push(zone)
          }
        }
        if(zone.x) connect(n,n-1)
        if(zone.y) connect(n,n-9)
        if(floor>1&&i===9) connect(n,n-18,'West lift')
        if(floor>1&&i===17) connect(n,n-18,'East lift')
        if(floor>1&&i===13) connect(n,n-18,'Stairs')
      }
    }
  }
  for(const [a,b] of [['A01','B01'],['B01','C01']])
    connect(floors.get(a)[17].n,floors.get(b)[9].n,'Bridge')
  function search(q){
    const k=norm(q)
    return k?(prefix.get(k)||[]):zones
  }
  function walk(start,{closed=[],flat=true}={},stop){
    const a=byId.get(norm(start))
    if(!a) throw RangeError('Unknown zone')
    const distance=new Int32Array(zones.length).fill(-1)
    distance[a.n]=0
    const prev=new Int32Array(zones.length).fill(-1),via=[],queue=[a.n]
    prev[a.n]=a.n
    for(const n of queue){
      if(n===stop) break
      for(const e of links[n]){
        if(prev[e.to]>=0||closed.includes(e.via)||(flat&&e.via==='Stairs')) continue
        distance[e.to]=distance[n]+1
        prev[e.to]=n
        via[e.to]=e.via
        queue.push(e.to)
      }
    }
    return {a,prev,via,distance}
  }
  function reopeningOptions(start,end,{closed=[],flat=true}={}){
    // Test only the four modeled link types. Never relax the step preference.
    const types=['West lift','East lift','Bridge','Stairs'].filter(t=>closed.includes(t))
    if(route(start,end,{closed,flat})) return []
    const options=[]
    for(let mask=1;mask<2**types.length;mask++){
      const reopen=types.filter((_,i)=>mask&(1<<i))
      if(options.some(o=>o.reopen.every(t=>reopen.includes(t)))) continue
      const remaining=closed.filter(t=>!reopen.includes(t))
      const trial=route(start,end,{closed:remaining,flat})
      if(trial) options.push({reopen,edges:trial.length-1})
    }
    return options.sort((a,b)=>a.reopen.length-b.reopen.length||a.edges-b.edges)
  }
  function recovery(start,flat,before,after){
    // Compare only genuine reopenings, never a swap of unrelated closures.
    if(after.some(link=>!before.includes(link))||!before.some(link=>!after.includes(link))) return null
    const old=walk(start,{flat,closed:before}).distance
    const now=walk(start,{flat,closed:after}).distance
    let restored=0,shorter=0,stillLost=0
    now.forEach((distance,i)=>{
      if(distance<0) stillLost++
      else if(old[i]<0) restored++
      else if(distance<old[i]) shorter++
    })
    return {restored,shorter,stillLost}
  }
  function closureImpact(start,flat=true){
    const normal=walk(start,{flat}).distance
    const scenarios=['West lift','East lift','Both lifts','Bridge']
    return scenarios.map(name=>{
      const closed=name==='Both lifts'?scenarios.slice(0,2):[name]
      const current=walk(start,{flat,closed}).distance
      let lost=0,longer=0,extra=0
      normal.forEach((before,i)=>{
        if(before<=0) return
        if(current[i]<0) lost++
        else if(current[i]>before){
          longer++
          extra+=current[i]-before
        }
      })
      return {name,lost,longer,extra}
    }).sort((a,b)=>b.lost-a.lost||b.longer-a.longer||b.extra-a.extra)
  }
  function route(start,end,options){
    const b=byId.get(norm(end))
    if(!b) throw RangeError('Unknown zone')
    const {a,prev,via}=walk(start,options,b.n)
    if(prev[b.n]<0) return null
    const path=[]
    for(let n=b.n;;n=prev[n]){
      path.push({zone:zones[n],via:via[n]||''})
      if(n===a.n) break
    }
    return path.reverse()
  }
  // What a closure does to every floor, seen from one room.
  function floorImpact(start,flat,closed){
    const before=walk(start,{flat}).distance,after=walk(start,{flat,closed}).distance,out=new Map()
    for(const [level,cells] of floors){
      const lost=cells.filter(({n})=>before[n]>=0&&after[n]<0).length
      out.set(level,{lost,longer:cells.filter(({n})=>after[n]>before[n]).length})
    }
    return out
  }
  // A step to the next room is 10 m; lifts, stairs and bridges are counted.
  function measure(path){
    const count=test=>path.slice(1).filter(s=>test(s.via)).length
    return {metres:10*count(via=>!via),floors:count(via=>via&&via!=='Bridge'),bridges:count(via=>via==='Bridge')}
  }
  // Validate the fixed fixture once before serving any routes.
  function validate(){
    const bridges=new Map([['A01-Z12','B01-Z4'],['B01-Z12','C01-Z4']])
    const shafts=new Map([['Z4','West lift'],['Z8','Stairs'],['Z12','East lift']])
    const expectedFloors=Object.values(towers).reduce((a,b)=>a+b,0)
    if(floors.size!==expectedFloors||zones.length!==expectedFloors*18||links.length!==zones.length)
      throw Error('Incomplete campus index')
    for(const [tower,height] of Object.entries(towers)){
      for(let n=1;n<=height;n++){
        const level=key(tower,n),cells=floors.get(level)
        if(cells?.length!==18) throw Error('Missing floor or zone at '+level)
        const occupied=new Set()
        for(const z of cells){
          const slot=z.y*9+z.x
          if(!Number.isInteger(z.x)||z.x<0||z.x>8||![0,1].includes(z.y)||occupied.has(slot))
            throw Error('Invalid grid cell at '+level)
          occupied.add(slot)
          const code=slot<6?'M'+(slot+1):'Z'+(slot-5)
          if(z.level!==level||z.floor!==n||z.tower!==tower||z.code!==code||z.id!==level+'-'+code||
             zones[z.n]!==z||byId.get(norm(z.id))!==z) throw Error('Zone index mismatch at '+level)
        }
        for(const z of cells){
          const code=z.code
          const expected=new Map()
          for(const other of cells)
            if(Math.abs(z.x-other.x)+Math.abs(z.y-other.y)===1) expected.set(other.id,'')
          if(shafts.has(code)) for(const next of [n-1,n+1])
            if(next>=1&&next<=height) expected.set(key(tower,next)+'-'+code,shafts.get(code))
          for(const [a,b] of bridges){
            if(a===z.id) expected.set(b,'Bridge')
            if(b===z.id) expected.set(a,'Bridge')
          }
          for(const {to,via} of links[z.n]){
            const dest=zones[to]?.id
            if(!expected.has(dest)||expected.get(dest)!==via)
              throw Error('Unexpected or duplicate link '+z.id+' → '+dest)
            expected.delete(dest)
          }
          if(expected.size) throw Error('Missing link '+z.id+' → '+expected.keys().next().value)
        }
      }
    }
    return true
  }
  validate()
  return {towers,zones,floors,links,search,walk,route,closureImpact,floorImpact,measure,recovery,reopeningOptions,validate}
}
if(typeof module!=='undefined') module.exports=buildCampus
