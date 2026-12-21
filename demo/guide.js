;(()=>{
 if(self!==top)return
 const pages={
 "/demo/acoustic/room-decay/replay.html": [
  "음향 설계자",
  "자리를 바꾸면 말소리가 얼마나 또렷할까요?",
  "기록 재생을 눌러 0 m와 5 m를 비교하세요.",
  "C50은 초기와 후기 소리 에너지의 비율입니다. 잔향이 긴 위치와 함께 확인하세요.",
  "play",
  "/ko/acoustic/",
  "/ko/acoustic/"
 ],
 "/demo/building-failure-lab/air-replay/index.html": [
  "급식실 관리자",
  "조리 시작과 동시에 후드를 켜야 하는 이유",
  "BIM 3D에서 후드를 5분 늦춘 뒤 즉시 가동과 비교하세요.",
  "같은 15분 시점의 PM₂.₅ 차이를 보세요. 2D에서는 시간별 곡선을 비교할 수 있습니다.",
  "spaceView",
  "/demo/building-failure-lab/",
  "/ko/building-failure-lab/"
 ],
 "/demo/building-failure-lab/air-replay/outdoor.html": [
  "시설 관리자",
  "외기 상태에 따라 환기 재개 결과가 어떻게 달라질까요?",
  "예시 자료를 선택하고 마지막 시점으로 이동하세요.",
  "같은 초기 조건에서 환기 재개와 중단 유지의 한 시간 후 실내 농도를 비교합니다.",
  "example",
  "/demo/building-failure-lab/air-replay/",
  "/ko/building-failure-lab/"
 ],
 "/demo/building-failure-lab/campus/campus.html": [
  "현장 담당자",
  "여러 층의 환기 장애 중 어디부터 확인할까요?",
  "검색창에 구역을 입력하고 장애 목록에서 하나를 고르세요.",
  "영향받는 구역과 처리 상태를 확인하세요. 실제 작업 요청은 발송되지 않습니다.",
  "query",
  "/demo/building-failure-lab/campus/",
  "/ko/building-failure-lab/"
 ],
 "/demo/building-failure-lab/campus/index.html": [
  "건물 관리자",
  "같은 환기 문제를 관리자와 이용자는 어떻게 볼까요?",
  "Manager와 Occupant를 번갈아 선택하세요.",
  "모의 운영에서 관리자가 확인할 정보와 입주자가 받는 정보를 비교하세요.",
  "manager",
  "/demo/building-failure-lab/",
  "/ko/building-failure-lab/"
 ],
 "/demo/building-failure-lab/index.html": [
  "설비 관리자",
  "예비 팬 한 대로 두 구역 장애를 처리할 수 있을까요?",
  "North와 South를 차례로 눌러 장애를 겹쳐 보세요.",
  "북쪽에 먼저 투입된 예비 팬과 복구되지 않은 구역을 찾으세요.",
  "",
  "/ko/building-failure-lab/",
  "/ko/building-failure-lab/"
 ],
 "/demo/building-gym/campus/fleet.html": [
  "조명 운영자",
  "여러 동에서 어떤 조명을 먼저 점검할까요?",
  "건물을 바꾸고 같은 날씨에서 정책을 비교하세요.",
  "절감량과 함께 재실 중 밝기가 부족한 구역을 확인하세요.",
  "building",
  "/demo/building-gym/campus/",
  "/ko/building-gym/"
 ],
 "/demo/building-gym/campus/index.html": [
  "건물주",
  "조명 규모와 장비를 바꾸면 운영비가 얼마나 달라질까요?",
  "층수와 장비를 한 번에 하나씩 바꾸세요.",
  "같은 운영 모드에서 소비량과 비용을 비교하세요. 가상 단지 기준입니다.",
  "floors",
  "/demo/building-gym/",
  "/ko/building-gym/"
 ],
 "/demo/building-gym/index.html": [
  "에너지 관리자",
  "냉난방 전력과 실내 쾌적성의 균형 찾기",
  "Summer와 Winter를 바꿔 168시간의 운전을 비교하세요.",
  "에너지 사용량이 가장 낮은 정책에서 불쾌 시간이 늘지 않았는지 확인하세요.",
  "weather",
  "/ko/building-gym/",
  "/ko/building-gym/"
 ],
 "/demo/building-gym/lighting/ble.html": [
  "설비 엔지니어",
  "조명 수신기로 사람과 남겨진 기기를 구분할 수 있을까요?",
  "입실과 기기 방치를 번갈아 실행하세요.",
  "수신 상태와 판단이 달라지는 지점을 보세요. 실제 기기 신호가 아닌 모의 입력입니다.",
  "room",
  "/demo/building-gym/lighting/",
  "/ko/building-gym/"
 ],
 "/demo/building-gym/lighting/index.html": [
  "조명 관리자",
  "재실과 자연광에 맞춰 조명을 얼마나 줄일까요?",
  "역할을 정하고 입체도를 열어 공간을 확인하세요.",
  "소비전력 감소와 필요한 밝기 유지 여부를 함께 보세요.",
  "role",
  "/demo/building-gym/",
  "/ko/building-gym/"
 ],
 "/demo/building-gym/lighting/sites.html": [
  "조명 설계자",
  "창 위치와 계절에 따라 채광은 어떻게 변할까요?",
  "도시를 선택하고 시간을 움직여 햇빛 방향을 바꾸세요.",
  "창가와 안쪽의 조명 차이를 비교하세요. 건물 형상에 모의 조명을 적용합니다.",
  "city",
  "/demo/building-gym/lighting/",
  "/ko/building-gym/"
 ],
 "/demo/building-gym/lighting/solar-replay/index.html": [
  "시설 투자 담당자",
  "고장 난 조명 통신을 복구할 가치가 있을까요?",
  "구역별 점검에서 한 구역을 선택하고 통신 복원 전후를 비교하세요.",
  "연간 복구비 한도와 재실 중 밝기 부족을 함께 확인하세요.",
  "viewZones",
  "/demo/building-gym/lighting/",
  "/ko/building-gym/"
 ],
 "/demo/building-gym/lighting/studio.html": [
  "조명 설계자",
  "공간별 조명 정책을 입체적으로 비교하기",
  "탈린공대 3D나 세계 9곳 3D를 선택하세요.",
  "건물 형상과 모의 조명 반응을 구분해 보고, 센서망에서 감지 조건을 확인하세요.",
  "",
  "/demo/building-gym/lighting/",
  "/ko/building-gym/"
 ],
 "/demo/building-gym/lighting/twin.html": [
  "조명 관리자",
  "어느 방이 조명을 줄이기 좋은 곳일까요?",
  "안내를 시작하고 층과 방을 선택하세요.",
  "실제 건물 형상에서 창가와 안쪽의 모의 조명 출력을 비교하세요.",
  "startWalk",
  "/demo/building-gym/lighting/",
  "/ko/building-gym/"
 ],
 "/demo/city/rain/rain.html": [
  "도시 운영자",
  "같은 시간에도 지역별 강수량이 다를까요?",
  "관측소를 바꾸고 시간 막대를 이동하세요.",
  "관측 누락과 비가 오지 않은 시각을 구분하세요.",
  "station",
  "/ko/city/",
  "/ko/city/"
 ],
 "/demo/elevator-lab/alerts.html": [
  "교통 운영자",
  "승강기 폐쇄가 어느 역에 영향을 주나요?",
  "저장된 공지를 선택하고 역별 영향을 살펴보세요.",
  "공지가 기록된 시점과 현재 상태를 구분하세요.",
  "saved",
  "/demo/elevator-lab/",
  "/ko/elevator-lab/"
 ],
 "/demo/elevator-lab/campus/index.html": [
  "건물 관리자",
  "출근 시간대에 대기가 몰리는 층 찾기",
  "관리자와 이용자 화면을 번갈아 열어 보세요.",
  "로비 혼잡과 이용자가 체감하는 대기 차이를 확인하세요.",
  "rider",
  "/demo/elevator-lab/",
  "/ko/elevator-lab/"
 ],
 "/demo/elevator-lab/campus/peak.html": [
  "시설 기획자",
  "건물이 높아질수록 어느 층의 대기가 길어질까요?",
  "20층과 48층 건물을 선택하고 같은 층을 조회하세요.",
  "평균과 오래 기다리는 승객의 대기시간을 함께 비교하세요.",
  "floor",
  "/demo/elevator-lab/campus/",
  "/ko/elevator-lab/"
 ],
 "/demo/elevator-lab/index.html": [
  "배차 담당자",
  "출근 시간에 로봇과 승객을 같이 태워도 될까요?",
  "수요를 바꾸고 같은 조건에서 배차 정책을 비교하세요.",
  "탑승 P95는 승객 95%가 탑승하기까지의 대기시간 기준입니다.",
  "demand",
  "/ko/elevator-lab/",
  "/ko/elevator-lab/"
 ],
 "/demo/elevator-lab/recovery.html": [
  "관리실 담당자",
  "복구 후 가장 오래 기다리는 승객도 줄었을까요?",
  "배차 정책을 바꿔 복구 전후를 비교하세요.",
  "가장 오래 기다린 5%의 대기시간을 확인하세요. 합성 운행 실험입니다.",
  "policy",
  "/demo/elevator-lab/",
  "/ko/elevator-lab/"
 ],
 "/demo/occupancy-engine/campus/index.html": [
  "시설 관리자",
  "재실 정보가 관리자와 방문객에게 어떻게 보일까요?",
  "층별 점을 눌러 재실 추정과 센서 누락을 비교하세요.",
  "층별 현황과 각 역할에 필요한 안내를 비교하세요.",
  "levels",
  "/demo/occupancy-engine/",
  "/ko/occupancy-engine/"
 ],
 "/demo/occupancy-engine/campus/scale.html": [
  "관제 담당자",
  "100개 층 중 관측이 끊긴 곳 찾기",
  "건물을 선택한 뒤 시간대를 바꿔 보세요.",
  "신호가 없는 구역을 비어 있는 구역으로 처리하지 마세요.",
  "building",
  "/demo/occupancy-engine/campus/",
  "/ko/occupancy-engine/"
 ],
 "/demo/occupancy-engine/index.html": [
  "조명·청소 관리자",
  "센서가 놓친 재실자를 발견하는 법",
  "0명 오판 확인을 누르고 판정 보류를 적용하세요.",
  "같은 3층을 두 방식으로 비교합니다. 미상이 늘어나는 대가도 확인하세요.",
  "stNext",
  "/ko/occupancy-engine/",
  "/ko/occupancy-engine/"
 ],
 "/demo/occupancy-engine/room.html": [
  "에너지 관리자",
  "사람이 남아 있는데 조명을 끄는 오류 찾기",
  "기록을 재생하고 추정 인원과 기준 인원이 다른 순간을 찾으세요.",
  "관측 누락이 있을 때 빈 방으로 간주한 시간과 절감량을 비교하세요.",
  "play",
  "/demo/occupancy-engine/",
  "/ko/occupancy-engine/"
 ],
 "/demo/room-intelligence/campus/campus.html": [
  "입주사 직원",
  "600개 회의실 중 지금 쓸 수 있는 방 찾기",
  "시작 시각과 이용 시간, 인원을 정하세요.",
  "후보가 없으면 시간을 바꿔 보세요. 실제 예약은 생성되지 않습니다.",
  "start",
  "/demo/room-intelligence/",
  "/ko/room-intelligence/"
 ],
 "/demo/room-intelligence/campus/twin/index.html": [
  "회의실 관리자",
  "예약된 방이 실제로 사용 중일까요?",
  "층과 방을 선택하고 미사용 의심 시점을 재생하세요.",
  "실제 BIM 위에서 모의 재실 추정과 예약 상태를 비교하세요.",
  "",
  "/demo/room-intelligence/",
  "/ko/room-intelligence/"
 ],
 "/demo/room-intelligence/campus/visitor.html": [
  "방문객·입주사 직원",
  "잠깐 쓸 회의실을 어떻게 찾을까요?",
  "역할을 고르고 방 찾기에서 가능한 시간대를 확인하세요.",
  "가상 시각을 앞당겨 예약 상태가 어떻게 바뀌는지 보세요.",
  "role",
  "/demo/room-intelligence/",
  "/ko/room-intelligence/"
 ],
 "/demo/room-intelligence/index.html": [
  "회의실 관리자",
  "늦게 온 사람의 방을 잘못 해제하지 않으려면?",
  "자동 해제 유예 시간을 바꾸고 B실의 도착 지연과 비교하세요.",
  "다시 쓴 시간과 잘못 해제한 예약을 함께 확인하세요.",
  "g",
  "/ko/room-intelligence/",
  "/ko/room-intelligence/"
 ],
 "/demo/room-intelligence/visitor.html": [
  "입주사 직원",
  "회의 시작 시간이 바뀌어도 방을 쓸 수 있을까요?",
  "방을 찾은 뒤 15분을 진행하고 내 예약을 확인하세요.",
  "역할과 도착 시각에 따라 예약 상태가 어떻게 바뀌는지 비교하세요.",
  "role",
  "/demo/room-intelligence/",
  "/ko/room-intelligence/"
 ]
}
 const key=location.pathname.replace(/\/$/,'/index.html'),record=pages[key]
 if(!record)return
 if(key.endsWith('/occupancy-engine/campus/index.html')){
  const r=new URLSearchParams(location.search).get('role')
  if(['staff','guest'].includes(r))record.splice(0,5,r==='staff'?'입주사 직원':'방문객','어느 층에 여유가 있을까요?','후보 층을 선택해 라운지까지 경로를 확인하세요.','미상인 층은 제외됩니다. 현장에서 좌석을 확인하세요.','options')
  else if(r==='owner')record.splice(0,2,'건물주','어느 층의 운영 상태를 확인해야 할까요?')
 }
 if(key.endsWith('/studio.html')&&location.search.includes('site=')||key.endsWith('/sites.html')){
  record.splice(0,5,'조명 운영자','햇빛이 강해지면 창가 조명은 얼마나 줄어들까요?','하루 재생을 눌러 태양과 창 색을 따라가세요. 맑음과 흐림도 비교해 보세요.','평균 출력은 가상 조명의 밝기 비율입니다. 일광 지수와 반대로 움직이는지 보세요. 전력 절감률은 아닙니다.','dayPlay')
 }
 const lighting=key==='/demo/building-gym/lighting/index.html'
 const failure=key==='/demo/building-failure-lab/index.html'
 const english={
 '/demo/building-failure-lab/index.html':['Facilities teams','Can one backup fan cover two failures?','Both branches have failed. Select North to restore it and watch the fan switch to South.','The standby fan serves one branch at a time. Compare airflow and CO₂ in the rooms before and after the switch.','faults'],
 '/demo/building-failure-lab/campus/campus.html':['Field teams','Which ventilation fault needs attention first?','Find a zone and select an open fault to inspect its impact.','Compare affected rooms and recovery status. Actions only change the simulation.','query'],
 '/demo/building-failure-lab/campus/index.html':['Building operators','How does a ventilation fault affect occupants?','Switch between Manager and Occupant to compare their views.','Check what occupants see while the operator investigates the fault.','manager'],
 '/demo/building-failure-lab/air-replay/outdoor.html':['Facilities teams','When should ventilation resume?','Select Simulate gaps, then Last hour to inspect missing readings.','Compare indoor PM₂.₅ after one hour with and without ventilation under the same initial conditions.','example'],
 '/demo/building-gym/index.html':['Energy managers','How much comfort does an energy saving cost?','Compare Summer and Winter over the same 168 hours.','Read energy use alongside hours of discomfort before choosing a policy.','weather']
 }
 const en=!!english[key]
 if(en)record.splice(0,5,...english[key])
 if(lighting)record.splice(0,5,'조명 관리자','사람이 없는 곳과 햇빛이 드는 곳에서 조명 줄이기','예약 제어와 자동 제어의 전력 사용량을 비교해 보세요.','같은 시간대에 전력이 얼마나 줄었는지, 사람이 있는 곳의 밝기는 충분한지 확인하세요. 시작하면 예시 설정이 적용됩니다.','startWalk')
 if(key.endsWith('/air-replay/index.html'))record[4]='stNext'
 const entry=document.querySelector('[data-campus-entry]')
 if(entry&&en)entry.firstElementChild.textContent=failure?'Explore all 100 floors':'Lighting studio'
 const [role,topic,action,result,id,up,source]=record
 const parent=en?up.replace('/ko/','/'):up,project=en?source.replace('/ko/','/'):source
 const {backgroundColor:bg}=getComputedStyle(document.body)
 const [r,g,b,a=1]=(bg.match(/[\d.]+/g)||[]).map(Number)
 const dark=a>0&&(.2126*r+.7152*g+.0722*b)<125

 const compact=document.createElement('style')
 compact.textContent=`
 @media(min-width:900px){
 body:not(:has(iframe)){font-size:15px}
 body h1:not([class]){font-size:clamp(23px,2.15vw,32px);line-height:1.2;margin-block:12px 8px;letter-spacing:-.6px}
 body h2:not([class]){font-size:18px;line-height:1.35;margin-block:8px}
 body :is(button,select):not([class]):not([role=tab]):not(:has(svg,img,canvas)){font-size:13px;min-height:34px;padding-block:6px}
 body :is(th,td){font-size:13px;padding-block:6px}
 body main>section:not([class]){padding-block:14px}
 }
 @media(max-width:600px){
 body h1:not([class]){font-size:23px;line-height:1.22;margin-block:9px}
 body h2:not([class]){font-size:17px}
 }
 `
 if(failure||lighting)compact.textContent+=`
 body>main{padding-top:12px}
 .ls-note{display:flex;align-items:center;flex-wrap:wrap;gap:6px 16px;margin:8px 0 14px;font-size:13px}
 .ls-note a:first-child{margin:0!important;font-size:13px!important;padding:8px 12px!important}
 .ls-note .context{order:3;flex-basis:100%}
 body>[data-campus-entry]{margin:8px auto 0!important;width:92%;max-width:1028px;min-height:34px!important;padding:0!important;font-size:13px!important;background:transparent!important;color:#87e0c0!important;justify-content:flex-start!important}
 `
 if(lighting){
  const n=document.querySelector('.ls-note')
  for(const c of [...n.childNodes])if(c.nodeType===3&&c.textContent.trim()){
   const span=document.createElement('span');span.className='context';span.textContent=c.textContent.trim();c.replaceWith(span)
  }
 }
 document.head.append(compact)

 const host=document.createElement('div')
 host.id='labsPath'
 host.style.cssText='display:block;position:relative;grid-column:1/-1;width:100%;box-sizing:border-box;flex:none;z-index:10'
 document.body.prepend(host)
 const shadow=host.attachShadow({mode:'open'})
 host.lang=en?'en':'ko'
 host.toggleAttribute('data-night',dark)
 host.style.setProperty('--rail',failure?'1120px':lighting?'1440px':'1240px')
 host.style.setProperty('--gutter',failure?'4%':lighting?'3%':'clamp(12px,3vw,36px)')
 const arrow='<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M13 8H3m5-5L3 8l5 5"/></svg>'
 const book='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" stroke="currentColor" fill="none" stroke-width="1.5" stroke-linejoin="round"><path d="M10 5Q6 2 2 4v12q4-2 8 1 4-3 8-1V4q-4-2-8 1v12"/></svg>'
 shadow.innerHTML=`<style>
 :host{--ink:#142f38;--muted:#49616b;--accent:#066b60;--line:#cedddc;--wash:#eaf3f1;--button:#08675d;--label:#fff}
 :host([data-night]){--ink:#edf5f3;--muted:#b3c6c6;--accent:#87e0c0;--line:#344b4b;--wash:#1c2e2f;--button:#95e2c9;--label:#102523}
 *{box-sizing:border-box}
 section{font:14px/1.5 system-ui,sans-serif;color:var(--ink);text-align:left;letter-spacing:0;word-break:keep-all;overflow-wrap:anywhere;max-width:var(--rail);margin:auto;padding:0 var(--gutter);container-type:inline-size}
 nav,.actions,a,button,.crumbs,.intro{display:flex;align-items:center}
 nav{justify-content:space-between;gap:8px;padding:6px 0}
 .crumbs{gap:12px}
 a,button{font:600 13px/1.35 system-ui;gap:6px;color:var(--accent);cursor:pointer;text-decoration:none;min-height:36px;padding:0;background:none;border:0}
 .up{font-weight:500;color:var(--muted)}
 .sep{width:6px;height:6px;border-right:1px solid var(--muted);border-top:1px solid var(--muted);transform:rotate(45deg);opacity:.65}
 #toggle{border:1px solid var(--line);border-radius:9px;padding:0 11px;color:var(--ink)}
 #toggle:after{content:'';width:6px;height:6px;border:solid currentColor;border-width:0 1.5px 1.5px 0;transform:rotate(45deg);margin:-3px 2px 0 5px}
 #toggle[aria-expanded=true]:after{transform:rotate(225deg);margin-top:3px}
 #toggle:hover,#toggle[aria-expanded=true]{background:var(--wash)}
 a:hover{text-decoration:underline}
 button:focus-visible,a:focus-visible{outline:3px solid #da962d;outline-offset:3px}
 .intro{justify-content:space-between;gap:18px;padding:5px 0 16px}
 strong{display:block;font-size:clamp(17px,2.1cqw,22px);line-height:1.35;font-weight:700;letter-spacing:-.025em;text-wrap:balance}
 p{margin:4px 0 0;color:var(--muted);line-height:1.5}
 .inner{border-bottom:1px solid var(--line)}
 #more{padding:15px 18px;background:var(--wash);border-radius:12px;margin:0 0 14px}
 #more b{font-size:13px;color:var(--accent)}
 #more p{max-width:78ch}
 .actions{gap:20px;flex-wrap:wrap;margin-top:10px}
 #go,#launch,#float{background:var(--button);color:var(--label);border-radius:9px;padding:0 15px;min-height:40px;flex:none}
 #float{position:fixed;bottom:max(14px,env(safe-area-inset-bottom));right:14px;box-shadow:0 3px 12px #102c3924}
 [hidden]{display:none!important}
 @container(max-width:680px){nav{padding:6px 0}.intro{align-items:start;flex-direction:column;gap:9px;padding:4px 0 12px}p{font-size:13px}a,button{font-size:12px;min-height:40px}#toggle{padding:0 9px}.crumbs{gap:9px}#more{padding:12px}.actions{gap:6px 14px}#launch{min-height:40px}}
 @container(max-width:350px){#toggle svg{display:none}.crumbs{gap:6px}#toggle{padding:0 6px}}
 </style><section aria-label="${en?'Demo guide':'데모 안내'}"><div class="inner">
 <nav aria-label="${en?'Navigation':'페이지 이동'}"><div class="crumbs"><a href="${en?'/':'/ko/'}">${arrow}Labs</a><i class="sep"></i><a class="up" href="${parent}">${parent===project?(en?'Project':'프로젝트 소개'):(en?'Parent demo':lighting?'빌딩 에너지':'상위 데모')}</a></div>
 <button id="toggle" aria-expanded="false" aria-controls="more">${book}${en?'Guide':'체험 가이드'}</button></nav>
 <div class="intro"><div><strong>${topic}</strong><p>${action}</p></div>${lighting?'<button id="launch">1분 체험 시작　→</button>':''}</div>
 <div id="more" hidden><b>${role} · ${en?'What to look for':'확인할 점'}</b><p>${result}</p><div class="actions"><button id="go">${en?'Show first control ↓':lighting?'제어 설정 보기 ↓':'첫 조작 위치 보기 ↓'}</button><a href="${project}">${en?'Technology & source ↗':'기술과 소스 보기 ↗'}</a></div></div>
 </div></section><button hidden id="float">↑ ${en?'Guide':'가이드'}</button>`
 const get=k=>shadow.getElementById(k),bar=shadow.querySelector('section')
 function expand(on){
  get('more').hidden=!on;get('toggle').setAttribute('aria-expanded',on)

 }
 if(lighting){
  get('launch').onclick=()=>{
   expand(false)
   if(document.getElementById('walk').hidden)document.getElementById('startWalk').click()
   document.getElementById('walk').scrollIntoView({block:'start'})
   document.querySelector('#walk button:not([hidden])')?.focus({preventScroll:true})
  }
 }
 get('toggle').onclick=()=>expand(get('more').hidden)
 get('float').onclick=()=>{expand(true);bar.scrollIntoView({block:'start'});get('toggle').focus({preventScroll:true})}
 new IntersectionObserver(([e])=>get('float').hidden=e.isIntersecting).observe(bar)
 get('go').onclick=()=>{
  let node=lighting?document.getElementById('mode'):document.getElementById(id)
  if(failure)node=[...node.querySelectorAll('button')].find(b=>b.textContent==='North')
  if(id==='levels'||id==='options')node=node?.querySelector('button')
  if(id==='dayPlay'&&!node)node=document.querySelector('iframe:not([hidden])')?.contentDocument?.getElementById(id)
  if(!node?.offsetWidth||node.disabled)node=[...document.querySelectorAll('button,select,input')].find(e=>e.offsetWidth&&!e.disabled)
  if(!node)return
  expand(false);node.scrollIntoView({block:'center'});node.focus({preventScroll:true})
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)node.animate([{outline:'3px solid #009e87',outlineOffset:'5px'},{outline:'3px solid transparent',outlineOffset:'1px'}],{duration:2000})
 }
 if(key.endsWith('/studio.html')){
  document.body.style.overflow='auto'
  new ResizeObserver(()=>document.querySelectorAll('iframe').forEach(e=>e.style.height='max(450px,calc(100dvh - '+(host.offsetHeight+document.querySelector('nav').offsetHeight)+'px))')).observe(host)
 }
})()
