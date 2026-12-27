/* What the engine found, in plain words. Rooms of the examples are translated;
   names that somebody typed stay as they are. */
const exampleNames={
  Reception:['접수처','Reception','受付'],'Waiting room':['대기실','Waiting room','待合室'],Corridor:['복도','Corridor','廊下'],
  'Treatment 1':['처치실 1','Treatment 1','処置室 1'],'Treatment 2':['처치실 2','Treatment 2','処置室 2'],Toilet:['화장실','Toilet','トイレ'],
  'Staff room':['직원실','Staff room','職員室'],Storage:['창고','Storage','倉庫'],
  Lobby:['로비','Lobby','ロビー'],Studio:['스튜디오','Studio','スタジオ'],Gallery:['갤러리','Gallery','ギャラリー'],
  Lounge:['라운지','Lounge','ラウンジ'],Atrium:['아트리움','Atrium','アトリウム'],Lab:['연구실','Lab','研究室']
}
const roomName=name=>{
  const [,base,n]=/^(.*?)( \d+)?$/.exec(String(name??''))
  if(Object.hasOwn(exampleNames,name)) return T(...exampleNames[name])
  return Object.hasOwn(exampleNames,base)?T(...exampleNames[base])+(n??''):String(name??'').trim()||T('이름 없음','No name','名前なし')
}
const quote=name=>T('‘'+roomName(name)+'’','“'+roomName(name)+'”','「'+roomName(name)+'」')
const list=names=>names.map(roomName).join(T(', ',', ','、'))
// Rooms on both sides of a door, or nothing when it is on no shared wall.
function sidesOf(plan,d){
  const rooms=plan.rooms.filter(r=>Number.isFinite(r.x+r.y+r.w+r.h))
  const at=rooms.filter(({x,y,w,h})=>((d.x===x||d.x===x+w)&&d.y>y&&d.y<y+h)||((d.y===y||d.y===y+h)&&d.x>x&&d.x<x+w))
  return at.length===2?at.map(r=>r.name):null
}
const doorNumber=i=>T('문 '+(i+1),'Door '+(i+1),'ドア'+(i+1))
function doorName(plan,i){
  const sides=sidesOf(plan,plan.doors[i])
  return doorNumber(i)+(sides?' · '+sides.map(roomName).join(' – '):'')
}
const blockName=i=>T('가구 '+(i+1),'Furniture '+(i+1),'家具'+(i+1))

function faultText(plan,f){
  const room=plan.rooms[f.room]?.name
  switch(f.code){
    case 'empty': return {text:T('아직 방이 없습니다.','There is no room yet.','まだ部屋がありません。')}
    case 'name': return {text:T((f.room+1)+'번째 방에 이름이 없습니다.','Room number '+(f.room+1)+' has no name.',(f.room+1)+'番目の部屋に名前がありません。'),
      fix:T('이름 붙이기','Name it','名前を付ける')}
    case 'twin': return {text:T(quote(room)+'이라는 방이 두 개입니다.','Two rooms are called '+quote(room)+'.',quote(room)+'という部屋が2つあります。'),
      fix:T('하나를 바꾸기','Rename one','片方を変える')}
    case 'size': return {text:T(quote(room)+'의 위치나 크기가 빠졌습니다.','The position or size of '+quote(room)+' is missing.',quote(room)+'の位置か大きさが抜けています。'),
      enter:T('입력하기','Enter it','入力する')}
    case 'overlap':{
      const a=quote(plan.rooms[f.other].name),b=quote(room),by=width(f.w)+' × '+width(f.h)
      return {text:T(a+'와(과) '+b+'이(가) '+by+' 겹칩니다.',a+' and '+b+' overlap by '+by+'.',a+'と'+b+'が '+by+' 重なっています。'),
        fix:T('벽을 되돌리기','Move the wall back','壁を戻す')}
    }
    case 'point': return {text:T(doorNumber(f.door)+'의 위치가 빠졌습니다.','The position of door '+(f.door+1)+' is missing.',doorNumber(f.door)+'の位置が抜けています。'),
      remove:T('문 지우기','Remove the door','ドアを消す')}
    case 'block': return {text:T(blockName(f.obstacle)+'의 크기가 빠졌습니다.','The size of furniture '+(f.obstacle+1)+' is missing.',blockName(f.obstacle)+'の大きさが抜けています。'),
      remove:T('지우기','Remove it','消す')}
    case 'repeat': return {text:T(doorNumber(f.door)+'이 '+doorNumber(f.other)+'와 같은 자리에 있습니다.','Door '+(f.door+1)+' is in the same place as door '+(f.other+1)+'.',doorNumber(f.door)+'が'+doorNumber(f.other)+'と同じ位置にあります。'),
      fix:T('하나를 지우기','Remove the copy','重複を消す')}
    case 'loose':{
      const wall=nearestWall(plan.rooms,plan.doors[f.door])
      if(f.gap&&!(wall?.distance<f.gap.mm)){
        const a=quote(f.gap.a.name),b=quote(f.gap.b.name),mm=num(f.gap.mm,1)+' mm'
        return {text:T(doorNumber(f.door)+'이 벽에 닿지 않습니다. '+a+'와(과) '+b+' 사이가 '+mm+' 벌어져 있습니다.',
          'Door '+(f.door+1)+' touches no shared wall. There is a gap of '+mm+' between '+a+' and '+b+'.',
          doorNumber(f.door)+'が壁に接していません。'+a+'と'+b+'の間に '+mm+' のすき間があります。'),
          fix:T('틈 메우기','Close the gap','すき間を閉じる')}
      }
      if(!wall) return {text:T(doorNumber(f.door)+'이 맞닿은 벽 위에 있지 않습니다.','Door '+(f.door+1)+' is on no wall between two rooms.',doorNumber(f.door)+'が部屋と部屋の間の壁にありません。'),
        remove:T('문 지우기','Remove the door','ドアを消す')}
      const off=width(Math.round(wall.distance))
      return {text:T(doorNumber(f.door)+'이 벽에서 '+off+' 떨어져 있어 길로 쓰이지 않습니다.','Door '+(f.door+1)+' is '+off+' off the wall, so no route uses it.',doorNumber(f.door)+'が壁から '+off+' ずれているため、経路に使われません。'),
        fix:T('벽에 붙이기','Put it on the wall','壁に合わせる')}
    }
  }
}

// Why a door, a room or a piece of furniture stops this traveller.
function causeText(plan,cause){
  switch(cause.kind){
    case 'width': return T('폭 '+width(cause.have)+', '+width(cause.need)+' 필요',width(cause.have)+' wide, '+width(cause.need)+' needed','幅 '+width(cause.have)+'、'+width(cause.need)+' 必要')
    case 'unknownWidth': return T('폭이 기록되지 않음, '+width(cause.need)+' 필요','width not recorded, '+width(cause.need)+' needed','幅の記録なし、'+width(cause.need)+' 必要')
    case 'step': return T('단차가 있음','has a step','段差あり')
    case 'unknownStep': return T('단차 기록 없음','step not recorded','段差の記録なし')
    case 'slope': return T('경사 '+cause.have+'%, '+cause.need+'%까지 가능','slope '+cause.have+'%, '+cause.need+'% at most','勾配 '+cause.have+'%、'+cause.need+'%まで')
    case 'unknownSlope': return T('경사 기록 없음, '+cause.need+'%까지 가능','slope not recorded, '+cause.need+'% at most','勾配の記録なし、'+cause.need+'%まで')
    case 'closed': return T('닫혀 있음','closed','閉鎖中')
  }
}
function itemText(plan,result,limits,{item,kind}){
  if(kind==='door') return doorName(plan,plan.doors.indexOf(item))+': '+(result.causes.get(item)??[]).map(c=>causeText(plan,c)).join(T(', ',', ','、'))
  if(kind==='turn') return T(quote(item.name)+' 회전 공간: '+width(item.turnMm??Math.min(item.w,item.h))+', '+width(limits.minTurnMm)+' 필요',
    'Turning space in '+quote(item.name)+': '+width(item.turnMm??Math.min(item.w,item.h))+', '+width(limits.minTurnMm)+' needed',
    quote(item.name)+'の回転スペース: '+width(item.turnMm??Math.min(item.w,item.h))+'、'+width(limits.minTurnMm)+' 必要')
  const i=plan.obstacles.indexOf(item)
  const room=plan.rooms.find(r=>item.x<r.x+r.w&&item.x+item.w>r.x&&item.y<r.y+r.h&&item.y+item.h>r.y)
  return blockName(i)+(room?' · '+roomName(room.name):'')+': '+T('옆으로 지나갈 폭이 모자람','too little room beside it','横を通る幅が足りない')
}
const travellerName=who=>({
  foot:T('걸어서','On foot','徒歩'),pram:T('유모차·캐리어','Pram or suitcase','ベビーカー・荷物'),
  wheelchair:T('휠체어','Wheelchair','車いす'),small:T('작은 배송 로봇','Small delivery robot','小型配送ロボット'),
  cart:T('카트 로봇','Cart robot','カートロボット'),large:T('큰 로봇','Large robot','大型ロボット'),
  own:T('직접 정하기','Custom','自分で設定')
})[who]
const doorCount=n=>T('문 '+n+'개',n+(n===1?' door':' doors'),'ドア'+n+'か所')
const turnWord=side=>({left:T('왼쪽으로','Turn left','左へ'),right:T('오른쪽으로','Turn right','右へ'),ahead:T('곧장','Go straight on','まっすぐ')})[side]
