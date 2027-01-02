/* Draws a plan in an <svg>. The drawing is in millimetres; whatever the eye has
   to read (text, badges, handles) is set in pixels and keeps its size. */
function sheet(svg){
  const ns='http://www.w3.org/2000/svg',pen=document.createElement('canvas').getContext('2d')
  let view={x:0,y:0,w:20000,h:14000},home={...view}
  // The box can be lower than the drawing is wide, so both sides count.
  const unit=()=>Math.max(view.w/(svg.clientWidth||600),view.h/(svg.clientHeight||420))
  const node=(tag,attrs,...children)=>{
    const n=document.createElementNS(ns,tag)
    for(const [k,v] of Object.entries(attrs)) if(v!=null&&v!==false) n.setAttribute(k,v)
    n.append(...children)
    return n
  }
  function look(next){
    view=next
    svg.setAttribute('viewBox',[view.x,view.y,view.w,view.h].join(' '))
  }
  // Show everything drawn, with room for the scale bar below.
  function fit(plan,picture){
    const boxes=[...plan.rooms,...plan.obstacles].filter(r=>Number.isFinite(r.x+r.y+r.w+r.h))
    if(picture) boxes.push({x:0,y:0,w:picture.w*picture.k,h:picture.h*picture.k})
    if(!boxes.length) boxes.push({x:0,y:0,w:20000,h:14000})
    const x0=Math.min(...boxes.map(b=>b.x)),y0=Math.min(...boxes.map(b=>b.y))
    const w=Math.max(...boxes.map(b=>b.x+b.w))-x0,h=Math.max(...boxes.map(b=>b.y+b.h))-y0
    const pad=Math.max(w,h)*.028
    const foot=Math.max(pad*1.6,30*(w+2*pad)/(svg.clientWidth||600))
    home={x:x0-pad,y:y0-pad,w:w+2*pad,h:h+pad+foot}
    svg.style.setProperty('--shape',(home.w/home.h).toFixed(4))
    look({...home})
  }
  function zoom(by,at={x:view.x+view.w/2,y:view.y+view.h/2}){
    const k=Math.max(home.w/12,Math.min(home.w,view.w/by))/view.w
    const w=view.w*k,h=view.h*k
    look({w,h,x:Math.max(home.x,Math.min(home.x+home.w-w,at.x-(at.x-view.x)*k)),y:Math.max(home.y,Math.min(home.y+home.h-h,at.y-(at.y-view.y)*k))})
  }
  function focusAt(point){
    look({...view,x:point.x-view.w/2,y:point.y-view.h/2})
  }
  const pan=(dx,dy)=>look({...view,x:Math.max(home.x,Math.min(home.x+home.w-view.w,view.x-dx)),y:Math.max(home.y,Math.min(home.y+home.h-view.h,view.y-dy))})
  function at(event){
    const {x,y}=new DOMPoint(event.clientX,event.clientY).matrixTransform(svg.getScreenCTM().inverse())
    return {x,y}
  }
  function clip(text,px,size){
    pen.font='700 '+size+'px system-ui, sans-serif'
    if(pen.measureText(text).width<=px) return text
    while(text.length>1&&pen.measureText(text+'…').width>px) text=text.slice(0,-1)
    return text.trim()+'…'
  }
  // Handles in the middle of each wall of a room, or the corner of a block.
  const handles=(plan,pick)=>{
    const r=pick?.kind==='room'?plan.rooms[pick.i]:pick?.kind==='block'?plan.obstacles[pick.i]:null
    if(!r||!Number.isFinite(r.x+r.y+r.w+r.h)) return []
    if(pick.kind==='block') return [{side:'corner',x:r.x+r.w,y:r.y+r.h}]
    // Keep clear of doors, which sit on the same walls and are dragged too.
    const free=p=>plan.doors.every(d=>Math.hypot(d.x-p.x,d.y-p.y)>28*unit())
    return ['left','right','top','bottom'].map(side=>{
      const spots=[1/2,1/4,3/4].map(k=>side==='left'||side==='right'
        ?{side,x:side==='left'?r.x:r.x+r.w,y:r.y+r.h*k}:{side,x:r.x+r.w*k,y:side==='top'?r.y:r.y+r.h})
      return spots.find(free)??spots[0]
    })
  }

  function draw({plan,result,from,to,faults=[],pick,draft,marks=[],picture,plain=false,ghost}){
    const u=unit(),phone=svg.clientWidth<520,text=phone?13:14,out=[]
    const good=r=>Number.isFinite(r.x+r.y+r.w+r.h)&&r.w>0&&r.h>0
    const at=r=>({x:r.x,y:r.y,width:r.w,height:r.h})
    const inFault=new Set(faults.flatMap(f=>[f.room,f.code==='overlap'||f.code==='twin'?f.other:undefined]).filter(i=>i!==undefined))
    const open=r=>result?.open?.includes(r),shut=r=>result?.blocked.includes(r)&&!open(r),apart=r=>result?.isolated.includes(r)
    const prefix=(svg.id||'sheet')+'-hatch-'
    const hatch=id=>node('pattern',{id:prefix+id,width:9*u,height:9*u,patternUnits:'userSpaceOnUse',patternTransform:'rotate(45)'},
      node('rect',{width:9*u,height:9*u,class:'under '+id}),node('rect',{width:2.5*u,height:9*u,class:'line '+id}))
    out.push(node('defs',{},hatch('shut'),hatch('apart'),hatch('open')))
    if(picture) out.push(node('image',{href:picture.href,x:0,y:0,width:picture.w*picture.k,height:picture.h*picture.k,preserveAspectRatio:'none',class:'picture'}))
    plan.rooms.forEach((r,i)=>{
      if(!good(r)) return
      const state=inFault.has(i)?'fault':apart(r)?'apart':shut(r)?'shut':open(r)?'open':r===to?'goal':r===from?'start':''
      out.push(node('rect',{...at(r),class:'room '+state+(picture?' over':''),style:['shut','apart','open'].includes(state)?'fill:url(#'+prefix+state+')':null}))
    })
    for(const b of plan.obstacles) if(good(b)) out.push(node('rect',{...at(b),rx:3*u,class:'block'}))
    for(const r of plan.rooms) if(good(r)) out.push(node('rect',{...at(r),class:'wall','stroke-width':3.5*u}))
    const bad=new Set(faults.filter(f=>f.door!==undefined).map(f=>f.door)),onWay=new Set(result?.path?.map(p=>p.d))
    const upright=d=>plan.rooms.some(r=>good(r)&&(d.x===r.x||d.x===r.x+r.w)&&d.y>r.y&&d.y<r.y+r.h)
    plan.doors.forEach((d,i)=>{
      if(!Number.isFinite(d.x+d.y)||d.closed) return
      const half=(d.widthMm||900)/2,[x,y]=upright(d)?[0,half]:[half,0]
      const line=(cls,w)=>node('line',{x1:d.x-x,y1:d.y-y,x2:d.x+x,y2:d.y+y,class:cls,'stroke-width':w*u})
      if(!bad.has(i)) out.push(line('gap',6),d.widthMm?'':line('gap unsure',3))
    })
    if(result?.path?.length){
      const points=[...result.path.flatMap(p=>p.way),...result.tail]
      if(points.length>1) out.push(node('polyline',{points:points.map(p=>p.x+','+p.y).join(' '),class:'way','stroke-width':4.5*u}))
    }
    const middle=r=>{
      const way=result?.path?.length?(r===from?result.path[0].way[0]:result.tail.at(-1)):null
      return way??{x:r.x+r.w/2,y:r.y+r.h/2}
    }
    if(from&&good(from)) out.push(node('circle',{cx:middle(from).x,cy:middle(from).y,r:7*u,class:'origin','stroke-width':4*u}))
    if(to&&to!==from&&good(to)){
      const {x,y}=middle(to)
      out.push(node('path',{class:'pin'+(result?.path||open(to)?'':' lost'),'stroke-width':1.5,transform:'translate('+x+' '+y+') scale('+u+')',
        d:'M0 3C-8-7-10-11-10-15a10 10 0 0 1 20 0C10-11 8-7 0 3z'}),node('circle',{cx:x,cy:y-15*u,r:3.6*u,class:'eye'}))
    }
    const chosen=pick?.kind==='room'?plan.rooms[pick.i]:pick?.kind==='block'?plan.obstacles[pick.i]:null
    if(chosen&&good(chosen)) out.push(node('rect',{...at(chosen),class:'pick','stroke-width':3*u}))
    if(!plain) plan.doors.forEach((d,i)=>{
      if(!Number.isFinite(d.x+d.y)) return
      const causes=result?.causes.get(d)??[],unsure=causes.length&&causes.every(c=>c.kind.startsWith('unknown'))
      const state=bad.has(i)?'bad':d.closed?'closed':unsure?'unsure':causes.length?'bad':onWay.has(d)?'used':''
      if(bad.has(i)){
        const wall=nearestWall(plan.rooms.filter(good),d)
        if(wall&&wall.distance>0) out.push(node('line',{x1:d.x,y1:d.y,x2:wall.x,y2:wall.y,class:'stray','stroke-width':2.5*u,'stroke-dasharray':5*u+' '+4*u}))
      }
      const r=phone?9:10.5
      if(pick?.kind==='door'&&pick.i===i) out.push(node('circle',{cx:d.x,cy:d.y,r:(r+5)*u,class:'halo'}))
      out.push(node('circle',{cx:d.x,cy:d.y,r:r*u,class:'door '+state,'stroke-width':2*u}),
        node('text',{x:d.x,y:d.y+4.3*u,'font-size':12*u,class:'door '+state,'text-anchor':'middle'},String(i+1)))
    })
    if(ghost) out.push(node('circle',{cx:ghost.x,cy:ghost.y,r:11*u,class:'ghost','stroke-width':2*u,'stroke-dasharray':4*u+' '+3*u}))
    for(const f of faults) if(f.code==='overlap'){
      const w=Math.max(f.w,5*u),h=Math.max(f.h,5*u)
      out.push(node('rect',{x:f.x-(w-f.w)/2,y:f.y-(h-f.h)/2,width:w,height:h,class:'clash'}))
    }
    for(const r of plan.rooms){
      if(!good(r)) continue
      const stop=shut(r)||apart(r),room=r.w/u-14
      if(room<16||r.h/u<20) continue
      const full=roomName(r.name),cross=clip((stop?'✕ ':open(r)?'? ':'')+full,room,text)
      let label=(stop||open(r))&&cross.endsWith('…')?clip(full,room,text):cross,second
      // "Treatment 2" on two lines rather than "Treatmen…".
      const space=full.lastIndexOf(' ')
      if(label.endsWith('…')&&space>0&&r.h/u>80) label=clip(full.slice(0,space),room,text),second=clip(full.slice(space+1),room,text)
      const long=pen.measureText(label).width
      // One line lower where the badge of a door in the wall above would cover it.
      const low=!plain&&plan.doors.some(d=>Math.abs(d.y-r.y)<4*u&&d.x>r.x-6*u&&d.x<r.x+(long+22)*u)&&r.h/u>44
      const under=r===to&&r!==from&&middle(r).y-r.y<64*u&&middle(r).x-r.x<(long+20)*u&&r.h/u>64
      const line=(words,n)=>node('text',{x:r.x+8*u,y:(under?r.y+r.h-(second&&!n?10+text*1.2:10)*u:r.y+((phone?20:23)+(low?9:0)+n*text*1.2)*u),'font-size':text*u,
        class:'name'+(stop?' stop':open(r)?' open':''),'stroke-width':(stop||open(r)||under?4:0)*u},words)
      out.push(line(label,0),second&&line(second,1))
    }
    for(const h of handles(plan,pick)) out.push(node('circle',{cx:h.x,cy:h.y,r:7*u,class:'handle','stroke-width':2.5*u}))
    if(draft) out.push(node('rect',{...at(draft),class:'draft','stroke-width':2*u,'stroke-dasharray':6*u+' '+4*u}),
      node('text',{x:draft.x+draft.w/2,y:draft.y+draft.h/2+5*u,'font-size':14*u,class:'name','text-anchor':'middle'},metres(draft.w)+' × '+metres(draft.h)))
    if(marks.length){
      if(marks.length>1) out.push(node('line',{x1:marks[0].x,y1:marks[0].y,x2:marks[1].x,y2:marks[1].y,class:'ruler','stroke-width':3*u}))
      for(const p of marks) out.push(node('circle',{cx:p.x,cy:p.y,r:6*u,class:'handle','stroke-width':2.5*u}))
    }
    // Scale bar: the longest round length that fits a fifth of the width.
    const bar=[50000,20000,10000,5000,2000,1000,500].find(n=>n<=view.w/4)??200
    const x=view.x+view.w-bar-10*u,y=view.y+view.h-8*u
    out.push(node('path',{d:'M'+x+' '+(y-6*u)+'V'+y+'H'+(x+bar)+'V'+(y-6*u),class:'scale','stroke-width':1.5*u}),
      node('text',{x:x-6*u,y:y,'font-size':text*u,class:'scale','text-anchor':'end'},num(bar/1000,1)+' m'))
    svg.replaceChildren(...out.filter(Boolean))
  }
  return {draw,fit,zoom,focusAt,pan,at,unit,handles,zoomed:()=>view.w<home.w*.999}
}
