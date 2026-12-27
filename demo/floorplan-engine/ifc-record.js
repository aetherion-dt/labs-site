// Schependomlaan design model, ROOT bv, © original owners, CC BY 4.0.
// https://creativecommons.org/licenses/by/4.0/ — selected space and door relationships.
const sourceIFC='https://raw.githubusercontent.com/openBIMstandards/Archive-DataSetSchependomlaan/e6971d897b60f04ea28b4e3f2acf80d05f269197/Design%20model%20IFC/IFC%20Schependomlaan.ifc'
const sourceDigest='2c3565ca1904f2aa61adab92024cf3755b2c5b21a498144d3094d7cb58cebec7'
// Read the flat STEP fields used by this specific IFC2x3 export.
function extractGraph(text){
  if(!text.includes('IFCSIUNIT(*,.LENGTHUNIT.,.MILLI.,.METRE.)')) throw Error('Unexpected units')
  const spaces=new Map(),doors=new Map(),bounds=new Map()
  for(const [,id,type,fields] of text.matchAll(/#(\d+)= IFC(SPACE|DOOR|RELSPACEBOUNDARY)\(([^;]+)\);/g)){
    const v=fields.replace(/[\r\n]/g,'').split(/,(?=(?:[^']*'[^']*')*[^']*$)/).map(x=>x.trim())
    if(type==='SPACE') spaces.set(id,{id,code:v[2].slice(1,-1)})
    if(type==='DOOR'){
      const width=Number(v.at(-1))
      doors.set(id,Number.isFinite(width)&&width>0?width:null)
    }
    if(type==='RELSPACEBOUNDARY'){
      const [room,door]=v.slice(4,6).map(x=>x.slice(1))
      if(!bounds.has(door)) bounds.set(door,new Set())
      bounds.get(door).add(room)
    }
  }
  const edges=[],unresolved=[]
  for(const [id,widthMm] of doors){
    const rooms=[...(bounds.get(id)||[])]
    if(rooms.length===2&&rooms.every(r=>spaces.has(r))){
      edges.push({id,a:rooms[0],b:rooms[1],widthMm})
    }else{
      const reason=['no-boundary','one-sided','unknown-space'][rooms.length]||'ambiguous'
      unresolved.push({id,rooms,widthMm,reason})
    }
  }
  return {nodes:[...spaces.values()],edges,unresolved}
}
function extractWing(text){
  const graph=extractGraph(text)
  const codes=new Map(graph.nodes.map(n=>[n.id,n.code]))
  const edges=graph.edges.map(({id,a,b,widthMm})=>({id,a:codes.get(a),b:codes.get(b),width:widthMm}))
    .filter(e=>/^3\.\d\d$/.test(e.a)&&/^3\.\d\d$/.test(e.b)&&e.width>0)
    .sort((a,b)=>Number(a.id)-Number(b.id))
  if(edges.length!==7) throw Error('Unexpected relationship count')
  return edges
}
function findRoute(edges,start,end){
  const queue=[[start,[]]],seen=new Set([start])
  for(const [room,path] of queue){
    if(room===end) return path
    for(const e of edges){
      const next=e.a===room?e.b:e.b===room?e.a:null
      if(!next||seen.has(next)) continue
      seen.add(next)
      queue.push([next,[...path,{...e,next}]])
    }
  }
  return null
}
if(typeof module!=='undefined'){
  module.exports={extractGraph,extractWing,findRoute,sourceIFC,sourceDigest}
  if(require.main===module){
    const bytes=require('node:fs').readFileSync(process.argv[2])
    if(require('node:crypto').createHash('sha256').update(bytes).digest('hex')!==sourceDigest)
      throw Error('Expected the pinned Schependomlaan IFC file')
    const source={url:sourceIFC,sha256:sourceDigest,credit:'Schependomlaan IFC by ROOT bv, © original owners',
      license:'https://creativecommons.org/licenses/by/4.0/',adaptation:'Space codes, undirected door boundaries and overall widths'}
    console.log(JSON.stringify({source,...extractGraph(bytes.toString('utf8'))},null,2))
  }
}
