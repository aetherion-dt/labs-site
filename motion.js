(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const tr=(a,b,c)=>document.documentElement.lang==='ko'?b:document.documentElement.lang==='ja'?c:a
 const control=document.getElementById('motion')
 let enabled=!reduce.matches,request=0,last=0,time=0
 const visible=new Set()
 function draw(canvas,t){
  const c=canvas.getContext('2d'),k=canvas.dataset.kind
  const {sin,cos,PI}=Math, tau=2*PI, mint='#75f6d1',amber='#ffd880',blue='#69c6ed',ink='#0d2631'
  c.setTransform(canvas.width/600,0,0,canvas.height/360,0,0)
  function rect(x,y,w,h,color,r=0){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill()}
  function line(a,color,width=2){c.beginPath();a.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=color;c.lineWidth=width;c.stroke()}
  function dot(x,y,r,col){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=col;c.fill()}
  function glow(x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');dot(x,y,r,g)}
  function fan(x,y,r,angle,col){
   dot(x,y,r+4,'#385867');dot(x,y,r,ink)
   for(let i=0;i<5;i++){c.save();c.translate(x,y);c.rotate(angle+tau*i/5);c.beginPath();c.ellipse(0,-r*.51,r*.21,r*.4,.31,0,tau);c.fillStyle=col;c.fill();c.restore()}
   dot(x,y,r*.17,'#dff8f1')
  }
  rect(0,0,600,360,'#081b26')
  for(let i=0;i<600;i+=24)line([[i,0],[i,360]],'#102c39',1)
  for(let i=0;i<360;i+=24)line([[0,i],[600,i]],'#102c39',1)
  if(k==='building-gym'){
   const sun=.5+.5*cos(t*.74),x=65+80*sin(t*.74)
   rect(27,48,546,266,'#1f4351',12)
   for(let i=0;i<3;i++)rect(43+i*42,73,37,164,blue)
   c.save();c.beginPath();c.rect(43,73,121,164);c.clip()
   glow(x,170-65*sun,99,'#ffed9b');dot(x,170-65*sun,22,'#fff6c6')
   for(let i=0;i<6;i++)rect(43+i*22,209-15*sin(i*5),18,60,'#417c91')
   c.restore()
   for(let i=1;i<3;i++)rect(39+i*42,72,5,165,ink)
   rect(27,274,546,40,'#142e3b')
   c.fillStyle='rgba(255,222,141,'+sun*.36+')';c.beginPath();c.moveTo(164,73);c.lineTo(200+290*sun,294);c.lineTo(179,294);c.lineTo(164,237);c.fill()
   for(let i=0;i<2;i++){
    let a=246+i*218,v=.91-sun*(i?.24:.8)
    glow(a,152,115,'#ffde89'+Math.floor(195*v).toString(16).padStart(2,'0'))
    rect(a-48,79,96,9,'#fff4bb',4)
    rect(a-72,225,144,10,'#deb68a',3)
    for(let u of [-62,58])rect(a+u,235,6,41,'#92b3ba')
    rect(a-31,172,62,40,ink,4);rect(a-27,176,54,31,'#8ac5ca',2);rect(a-3,209,6,16,ink)
    rect(a-60,292,120,6,'#36535e',3);rect(a-60,292,120*v,6,amber,3)
   }
   rect(322,18,102,66,'#b7d7dd',9);fan(373,51,26,t*2.5,blue)
   for(let j=0;j<4;j++)for(let i=0;i<7;i++){let s=(i/7+t*.65)%1;dot(349+j*16+(j-1.5)*s*s*43,89+s*116,3,'rgba(119,225,255,'+(1-s)+')')}
  }else if(k==='building-failure-lab'){
   for(let j=0;j<2;j++){
    const y=64+154*j,active=!j||sin(t*.85)>0,col=active?mint:'#ff946e'
    fan(66,y+28,36,active?t*3:0,col)
    line([[106,y+28],[130,y+28],[130,y-10],[510,y-10]],'#507380',9)
    for(let i=0;i<3;i++){
     let x=195+148*i
     rect(x-56,y+20,112,85,'#153846',5);rect(x-53,y+87,106,15,'#345568')
     line([[x,y-10],[x,y+25]],'#507380',9)
     rect(x-21,y+18,42,7,col)
     glow(x,y+57,48,active?'#4be4ce42':'#ff946e85')
     for(let n=0;n<10;n++){
      let p=(n/10+(active?t*.55:0))%1
      dot(x+(n%3-1)*p*34,y+32+50*p,2.6,col)
     }
    }
    if(active)for(let i=0;i<15;i++)rect(134+(i*24+t*90)%364,y-12,11,4,col)
   }
  }else if(k==='elevator-lab'){
   for(let j=0;j<6;j++){
    let y=40+j*55
    line([[40,y],[560,y]],'#386170')
    for(let i=0;i<(j===5?9:j%4+2);i++)dot(65+i*12,y-11,4,j===5?amber:mint)
   }
   for(let i=0;i<3;i++){
    const x=206+110*i,v=(1-cos(t*.82+i*2.1))*.5,y=270-220*v
    rect(x,26,78,294,'#152f40',5)
    line([[x+39,27],[x+39,y]],'#89abba')
    rect(x+5,y,68,45,i===1?blue:mint,4);rect(x+10,y+5,58,35,ink,2)
    for(let j=0;j<3+i;j++)dot(x+18+j*10,y+22,4,amber)
   }
  }else if(['room-intelligence','occupancy-engine','hood'].includes(k)){
   const img=canvas.previousElementSibling
   if(!img.naturalWidth)return
   c.drawImage(img,0,0,600,360)
   const x= k==='hood'?26+545*(t%9)/9:k==='room-intelligence'?115+415*(t%9)/9:151+387*(t%9)/9
   const y=k==='hood'?238:47
   rect(x-10,y,20,310-y,'#138e8a25')
   line([[x,y],[x,310]],'#00766c',3)
   dot(x,y,6,'#00766c')
  }else if(k==='acoustic'){
   for(let i=0;i<34;i++){
    let a=[]
    for(let j=0;j<=140;j++){
     let x=j/140,u=x-.44-.12*sin(t+i*.045)
     a.push([30+430*x+i*3.6,146+i*5.1-76*x-Math.exp(-u*u*25)*(49+49*sin(x*26-t*3+i*.21))])
    }
    line(a,i===15||i===16?amber:'hsl('+(198-i)+',65%,'+(40+i*.9)+'%)',1.7)
   }
  }else if(k==='vision'){
   for(let i=0;i<5;i++){
    let x=84+i*108,y=196-i*8,a=sin(t*3-i*1.35),col=i===Math.floor(t*1.3)%5?amber:mint
    c.strokeStyle=col;c.lineWidth=1.6;c.strokeRect(x-46,y-104,92,196)
    dot(x+9,y-76,14,col);line([[x+6,y-54],[x,y+5]],col,5)
    for(let s of [-1,1]){
     let pts=[[x+6,y-54],[x-13+s*16*a,y-23],[x+4+s*34*a,y-9]]
     let legs=[[x,y+5],[x+9-s*18*a,y+40],[x-s*34*a,y+76-13*Math.max(0,s*cos(t*3-i*1.35))]]
     for(let path of [pts,legs]){line(path,col,4);for(let [u,v] of path)dot(u,v,5,col)}
    }
   }
  }else{
   const img=canvas.previousElementSibling
   if(!img.naturalWidth)return
   c.drawImage(img,0,0,600,360)
   for(let j=0;j<3;j++){
    let u=(t*.093+j/3)%1*28.56
    const a=-12+Math.min(u,14.27)+Math.max(0,u-16.83),b=2.29+Math.min(2.56,Math.max(0,u-14.27))
    const x=300+23.5*(a-b),y=222+11.25*(a+b)
    glow(x,y,21,'#ffdd70');dot(x,y,5,'#fff7d2')
   }
  }
 }
 function tick(now){
  request=0
  if(!enabled||document.hidden||!visible.size)return
  if(now-last>=65){time+=Math.min(100,now-last)/1000;last=now;visible.forEach(el=>draw(el,time))}
  request=requestAnimationFrame(tick)
 }
 function start(){if(!request&&enabled&&!document.hidden&&visible.size)request=requestAnimationFrame(tick)}
 const observer=new IntersectionObserver(entries=>{
  for(const e of entries){
   if(e.isIntersecting){visible.add(e.target);draw(e.target,time)}
   else visible.delete(e.target)
  }
  start()
 })
 for(const img of document.querySelectorAll('img[data-kind]')){
  const wrap=document.createElement('span'),canvas=document.createElement('canvas')
  wrap.className='plate';canvas.dataset.kind=img.dataset.kind;canvas.width=900;canvas.height=540
  canvas.setAttribute('aria-hidden','true')
  img.before(wrap);wrap.append(img,canvas)
  observer.observe(canvas)
  img.addEventListener('load',()=>draw(canvas,time))
 }
 function update(){
  control.textContent=enabled?tr('Pause motion','모션 정지','動きを止める'):tr('Play motion','모션 재생','再生')
  control.setAttribute('aria-pressed',String(enabled));start()
 }
 control.onclick=()=>{enabled=!enabled;update()}
 reduce.addEventListener('change',()=>{enabled=!reduce.matches;update()})
 document.addEventListener('visibilitychange',start)
 update()
})()
