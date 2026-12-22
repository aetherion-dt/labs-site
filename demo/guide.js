;(()=>{
 if(self!==top){
  // Studio tabs share their parent preference without a second header.
  if(location.pathname.startsWith('/demo/building-gym/lighting/')){
   try{
    const parentRoot=window.parent.document.documentElement
    if(window.parent.location.pathname.endsWith('/lighting/studio.html')){
     document.documentElement.dataset.labsSkin='building-gym'
     document.documentElement.dataset.labsFrame=location.pathname.split('/').pop().split('.')[0]
     document.documentElement.dataset.theme=parentRoot.dataset.theme||'light'
     const css=document.createElement('link')
     css.rel='stylesheet';css.href='/demo/compact.css'
     document.head.append(css)
    }
   }catch{}
  }
  return
 }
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
  "2D 분석에서 입자 경로를 보고, 후드를 5분 늦추면 어떻게 달라지는지 비교하세요.",
  "15분의 PM₂.₅ 농도를 비교하세요. 초록색은 후드 포집, 주황색은 실내 확산, 파란색은 환기입니다.",
  "flatView",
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
  "관리자와 이용자를 번갈아 선택하세요.",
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
  "여름과 겨울을 번갈아 선택해 일주일간의 전력 사용량을 비교하세요.",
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
  "방 찾기에서 시작 시간을 정하고 예약 가능한 방을 확인하세요.",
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
 const lang=window.labLocale?.lang||document.documentElement.lang,en=lang==='en',ja=lang==='ja'
 const ui=(ko,en,jp)=>lang==='ko'?ko:lang==='ja'?jp:en
 const rows=[
 [
  "Acoustics",
  "How clear is speech at the back of the room?",
  "Play the recording and compare 0 m with 5 m.",
  "Read clarity (C50) alongside reverberation time.",
  "音響設計",
  "席を移ると声の明瞭さはどう変わる？",
  "記録を再生し、0 mと5 mの地点を比べます。",
  "明瞭度（C50）と残響時間を併せて確認します。"
 ],
 [
  "Kitchen manager",
  "Why start the hood when cooking begins?",
  "Open 2D analysis to trace particles and compare a five-minute delay with an immediate start.",
  "Compare PM₂.₅ at minute 15. Green shows hood capture, orange shows room dispersion and blue shows ventilation.",
  "給食室の管理者",
  "なぜ調理開始と同時にフードを動かすのか",
  "2D分析で粒子の流れを追い、すぐに起動した場合と5分遅らせた場合を比べてください。",
  "15分時点のPM₂.₅を比べます。緑はフードによる捕集、オレンジは室内への拡散、青は換気です。"
 ],
 [
  "Facilities",
  "When should ventilation resume?",
  "Load an example and go to the last hour.",
  "Compare indoor particles after an hour with and without ventilation.",
  "設備管理者",
  "換気を再開するタイミングは？",
  "例を読み込み、最後の時刻に進みます。",
  "換気を再開した場合と停止を続けた場合の1時間後の濃度を比較します。"
 ],
 [
  "Field operator",
  "Which ventilation fault needs attention first?",
  "Search for a zone and select an incident.",
  "Compare affected areas and recovery status. No actual work order is sent.",
  "現場担当者",
  "どの換気障害から対応する？",
  "区画を検索して障害を選びます。",
  "影響範囲と復旧状況を確認します。作業依頼は送信されません。"
 ],
 [
  "Building manager",
  "How does a fault affect tenants?",
  "Switch between manager and occupant views.",
  "Check what occupants see during recovery.",
  "建物管理者",
  "設備障害は利用者にどう見える？",
  "管理者と利用者の画面を切り替えます。",
  "復旧時に利用者に届く情報を確認します。"
 ],
 [
  "Facilities",
  "Can one backup fan cover two failures?",
  "Both branches start offline. Select North to restore it.",
  "Watch the standby fan switch to South and compare airflow and CO₂.",
  "設備管理者",
  "予備ファン1台で2系統の故障に対応できる？",
  "両系統が停止中です。北系統を選んで復旧させます。",
  "予備ファンが南系統へ切り替わる様子と、各室の風量・CO₂の変化を確認します。"
 ],
 [
  "Lighting operator",
  "Which lights need inspection first?",
  "Switch buildings and compare policies in the same weather.",
  "Look for occupied areas with insufficient light alongside energy savings.",
  "照明管理者",
  "どの照明から点検する？",
  "棟を切り替え、同じ天候で制御方法を比べます。",
  "節電量と、在室中に明るさが不足する区画を確認します。"
 ],
 [
  "Owner",
  "How do equipment and scale affect costs?",
  "Change the floor count and equipment separately.",
  "Compare energy and cost in the same operating mode.",
  "建物所有者",
  "設備と規模で運用費はどう変わる？",
  "階数と設備を一つずつ変更します。",
  "同じ運転モードで消費量と費用を比べます。"
 ],
 [
  "Energy manager",
  "Balance comfort and energy",
  "Compare summer and winter over 168 hours.",
  "Check discomfort hours alongside energy use.",
  "エネルギー管理者",
  "快適さと空調電力のバランスは？",
  "夏と冬の168時間を比較します。",
  "電力の少ない制御で不快な時間が増えないか確認します。"
 ],
 [
  "Engineer",
  "Can receivers distinguish people from unattended devices?",
  "Compare arrival and a device left behind.",
  "Inspect simulated signal changes and decisions.",
  "設備技術者",
  "人と置き忘れた端末を区別できる？",
  "入室と端末の置き忘れを切り替えます。",
  "模擬信号と判定が変わる瞬間を確認します。"
 ],
 [
  "Lighting operator",
  "Dim lights in vacant and sunlit areas",
  "Compare a fixed schedule with automatic control.",
  "The tour loads example settings. Check power and lighting adequacy together.",
  "照明管理者",
  "空室や日当たりのよい場所の照明を抑える",
  "時刻指定と自動制御の消費電力を比較します。",
  "体験用の条件を読み込みます。消費電力と在室中の明るさを併せて確認します。"
 ],
 [
  "Lighting designer",
  "How does daylight change near windows?",
  "Pick a city and move the time slider.",
  "Compare simulated output at different windows on the building model.",
  "照明設計者",
  "窓や季節で日当たりはどう変わる？",
  "都市を選び、時刻を動かします。",
  "建物モデル上で窓ごとの模擬出力を比較します。"
 ],
 [
  "Owner",
  "Is repairing lighting communication worth it?",
  "Choose a zone to compare before and after recovery.",
  "Check the repair budget and hours of insufficient light.",
  "設備投資担当者",
  "照明通信の復旧にいくらかけられる？",
  "区画を選び、復旧前後を比較します。",
  "修理費の上限と明るさが不足する時間を確認します。"
 ],
 [
  "Lighting designer",
  "Compare lighting controls in 3D",
  "Select TalTech or the international sites.",
  "Compare the building geometry with simulated lighting and receiver behavior.",
  "照明設計者",
  "照明制御を立体的に比べる",
  "タリン工科大学または世界の建物を選びます。",
  "実際の形状と照明・受信のシミュレーションを区別して確認します。"
 ],
 [
  "Lighting operator",
  "Which rooms can use less light?",
  "Start the tour and select a floor and room.",
  "Compare virtual light output near windows and deeper indoors.",
  "照明管理者",
  "どの部屋で照明を減らせる？",
  "ガイドを開始し、階と部屋を選びます。",
  "窓際と室内奥の模擬出力を比較します。"
 ],
 [
  "City operator",
  "Does rainfall vary across the city?",
  "Change station and time.",
  "Distinguish missing measurements from dry intervals.",
  "都市管理者",
  "同じ時刻でも場所によって雨量は違う？",
  "観測所と時刻を変えます。",
  "欠測と降雨なしを区別します。"
 ],
 [
  "Transit operator",
  "Which stations are affected by closures?",
  "Select a saved notice and inspect the station.",
  "Check the notice timestamp before inferring current conditions.",
  "交通担当者",
  "エレベーター停止の影響を受ける駅は？",
  "保存済みの通知を選びます。",
  "記録日時と現在の状況を区別します。"
 ],
 [
  "Building manager",
  "Find the morning queues",
  "Compare operator and rider views.",
  "Contrast lobby congestion with passenger waiting times.",
  "建物管理者",
  "朝の混雑は何階に集中する？",
  "管理者と利用者を切り替えます。",
  "ロビーの混雑と利用者の待ち時間を比較します。"
 ],
 [
  "Planner",
  "How does building height affect waits?",
  "Compare the same floor in 20- and 48-storey buildings.",
  "Check long waits as well as the average.",
  "施設計画担当者",
  "高層化でどの階の待ち時間が延びる？",
  "20階建てと48階建ての同じ階を比較します。",
  "平均と長時間待った人の両方を確認します。"
 ],
 [
  "Dispatcher",
  "Can robots share morning elevator capacity?",
  "Change demand and compare dispatch rules.",
  "P95 shows the time by which 95% of passengers have boarded.",
  "配車担当者",
  "通勤時間帯にロボットと人は共存できる？",
  "需要を変えて配車方法を比較します。",
  "乗車P95は95%の人が乗車するまでの待ち時間です。"
 ],
 [
  "Operator",
  "Did recovery help those who waited longest?",
  "Compare policies before and after recovery.",
  "Inspect the longest 5% of simulated waits.",
  "管理室",
  "復旧後に長い待ち時間は減った？",
  "配車方法を変更し、復旧前後を比べます。",
  "待ち時間が長い上位5%の乗客を確認します。"
 ],
 [
  "Facilities",
  "Where are people and which signals are missing?",
  "Select a floor, then play the day.",
  "Check the occupancy estimate against missing sensor signals.",
  "施設管理者",
  "人の動きと信号の欠落を確認する",
  "階を選んで一日の推移を再生します。",
  "在室推定とセンサーの欠測を比較します。"
 ],
 [
  "Operator",
  "Find signal gaps across 100 floors",
  "Select a building and change the time.",
  "A missing signal does not establish that a room is empty.",
  "監視担当者",
  "100階の中から欠測を探す",
  "建物と時間帯を変えます。",
  "欠測を空室と混同しないようにします。"
 ],
 [
  "Facilities",
  "Find occupants the sensors missed",
  "Inspect a false zero and try withholding the decision.",
  "Compare the same floor and check how often the estimate becomes unknown.",
  "設備管理者",
  "センサーが見落とした人を見つける",
  "誤った0人判定を確認し、判定保留を試します。",
  "同じ階で誤判定と不明の件数を比較します。"
 ],
 [
  "Energy manager",
  "Could lights switch off while people remain?",
  "Replay the record and compare the estimate with the reference.",
  "Check how gaps affect vacant hours and savings estimates.",
  "エネルギー管理者",
  "在室中の誤消灯を見つける",
  "記録を再生し、推定と基準を比較します。",
  "欠測が空室時間と節電量に与える影響を確認します。"
 ],
 [
  "Tenant employee",
  "Find an available room among 600",
  "Set the start time, duration and party size.",
  "Try another time if no room matches. Reservations are simulated.",
  "入居企業の社員",
  "600室から空きを探す",
  "開始時刻、利用時間、人数を選びます。",
  "候補がなければ時刻を変えます。実際の予約は作成されません。"
 ],
 [
  "Room manager",
  "Is a booked room actually in use?",
  "Select a floor and room, then replay a suspected no-show.",
  "Compare simulated occupancy and bookings on a real BIM model.",
  "会議室管理者",
  "予約された部屋は使用中？",
  "階と部屋を選び、未使用の疑いがある時間を再生します。",
  "実際のBIM上で模擬の在室状況と予約を比較します。"
 ],
 [
  "Visitor",
  "Find a room for a short meeting",
  "Choose your role and browse available times.",
  "Advance the simulated clock to check booking status.",
  "来訪者・社員",
  "短時間使える会議室を探す",
  "役割を選んで空き時間を探します。",
  "時刻を進め、予約の変化を確認します。"
 ],
 [
  "Room manager",
  "Avoid releasing a late arrival’s room",
  "Compare the release grace period with room B’s delay.",
  "Check reused time and mistaken releases together.",
  "会議室管理者",
  "遅刻した人の予約を守るには？",
  "自動解除の猶予時間とB室の到着遅れを比較します。",
  "再利用できた時間と誤解除の件数を確認します。"
 ],
 [
  "Tenant employee",
  "Can I still use the room after a delay?",
  "Find a room, advance 15 minutes and check your bookings.",
  "Compare status by role and arrival time.",
  "入居企業の社員",
  "開始が遅れても部屋を使える？",
  "部屋を探し、15分進めて予約を確認します。",
  "役割と到着時刻による違いを比べます。"
 ],
 [
  "Lighting operator",
  "How does sunlight change window lighting?",
  "Play the day and compare sunny and cloudy conditions.",
  "Watch the sun and window colors. Output is a simulated brightness setting, not a savings percentage.",
  "照明管理者",
  "日差しで窓際の照明はどう変わる？",
  "一日を再生し、晴れと曇りを比較します。",
  "太陽と窓の色に注目します。出力は模擬の明るさで、節電率ではありません。"
 ],
 [
  "Visitor",
  "Which floor has space?",
  "Select a candidate to see the lounge route.",
  "Unknown floors are excluded. Check seats on arrival.",
  "来訪者",
  "空いている階はどこ？",
  "候補を選び、ラウンジへの経路を確認します。",
  "不明な階は除外されます。空席は現地で確認してください。"
 ]
]
 const at=Object.keys(pages).indexOf(key)
 const line=record[4]==='dayPlay'?30:at===21&&record[4]==='options'?31:at
 if(lighting)record.splice(0,5,'조명 관리자','사람이 없는 곳과 햇빛이 드는 곳에서 조명 줄이기','예약 제어와 자동 제어의 전력 사용량을 비교해 보세요.','같은 시간대에 전력이 얼마나 줄었는지, 사람이 있는 곳의 밝기는 충분한지 확인하세요. 시작하면 예시 설정이 적용됩니다.','startWalk')

 if(en||ja)record.splice(0,4,...rows[line].slice(ja?4:0,ja?8:4))
 const interactiveFault=failure&&document.getElementById('vent')
 if(failure&&!interactiveFault)record.splice(2,3,'두 계통이 멈춘 상태입니다. 북측을 눌러 복구해 보세요.','예비 팬이 남쪽으로 전환되는지 확인하고 각 방의 풍량과 CO₂ 변화를 비교하세요.','faults')
 if(interactiveFault)record.splice(1,4,
  ui('팬 두 대가 멈추면 어느 방부터 복구될까요?','Which rooms regain air first?','ファンが2台止まると、どの部屋から復旧する？'),
  ui('재생한 뒤, 예비 팬 기동에 실패하면 몇 명이 영향을 받는지 비교하세요.','Press play, then try a failed start and compare how many people lose air.','再生してから起動失敗に切り替え、影響を受ける人数を比べます。'),
  ui('10분에 고장, 20분에 예비 팬 요청, 45분에 수리를 진행합니다. 방을 눌러 같은 시각의 CO₂를 비교하세요.','The fans trip at minute 10. Standby is requested at 20 and repair begins at 45. Select a room to compare CO₂.','10分に停止、20分に予備機へ指令、45分に修理を開始します。部屋を選んでCO₂を比較してください。'),
  'play')
 const entry=document.querySelector('[data-campus-entry] span')
 if(entry&&failure)entry.textContent=ui('100층 환기 장애 대응','Explore ventilation across 100 floors','100階の換気障害対応')
 if(entry&&key==='/demo/room-intelligence/visitor.html')entry.textContent=ui('회의실 600개 검색','Search 600 meeting rooms','会議室600室から検索')
 if(entry&&at===8)entry.textContent=ui('조명 스튜디오','Lighting studio','照明スタジオ')
 const [role,topic,action,result,id,up,source]=record
 const home=ui('/ko/','/','/ja/'),parent=up.replace('/ko/',home),project=source.replace('/ko/',home)
 const root=document.documentElement
 const delegated=!!interactiveFault||['/demo/elevator-lab/index.html','/demo/occupancy-engine/index.html'].includes(key)
 const system=matchMedia('(prefers-color-scheme: dark)')
 const valid=value=>value==='light'||value==='dark'
 const loadTheme=()=>{try{return localStorage.getItem('labs-theme')}catch{return null}}
 let preference=loadTheme()
 const current=()=>valid(preference)?preference:system.matches?'dark':'light'
 const compact=document.createElement('link');compact.rel='stylesheet';compact.href='/demo/compact.css'

 if(failure||lighting){
  const accents=document.createElement('style');accents.textContent=`
 body>main{padding-top:12px}
 .ls-note{display:flex;align-items:center;flex-wrap:wrap;gap:6px 16px;margin:8px 0 14px;font-size:13px}
 .ls-note a:first-child{margin:0!important;font-size:13px!important;padding:8px 12px!important}
 .ls-note .context{order:3;flex-basis:100%}
 body>[data-campus-entry]{margin:8px auto 0!important;width:92%;max-width:1028px;min-height:34px!important;padding:0!important;font-size:13px!important;background:transparent!important;color:#87e0c0!important;justify-content:flex-start!important}
 `
 document.head.append(accents)}
 if(lighting){
  const n=document.querySelector('.ls-note')
  for(const c of [...n.childNodes])if(c.nodeType===3&&c.textContent.trim()){
   const span=document.createElement('span');span.className='context';span.textContent=c.textContent.trim();c.replaceWith(span)
  }
 }
 if(!document.getElementById('guideSkin'))document.head.append(compact)

 const host=document.createElement('div')
 host.id='labsPath'
 host.style.cssText='display:block;position:relative;grid-column:1/-1;width:100%;box-sizing:border-box;flex:none;z-index:10'
 document.body.prepend(host)
 const shadow=host.attachShadow({mode:'open'})
 host.lang=lang
 host.toggleAttribute('data-console',delegated)
 host.toggleAttribute('data-night',current()==='dark')
 host.style.setProperty('--rail',failure&&!interactiveFault?'1120px':lighting?'1440px':'1240px')
 host.style.setProperty('--gutter',failure&&!interactiveFault?'4%':lighting?'3%':'clamp(12px,3vw,36px)')
 const arrow='<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M13 8H3m5-5L3 8l5 5"/></svg>'
 const icons={
  'building-gym':'M12 2v3M4 5l2 2M20 5l-2 2M9 18h6m-5 3h4M8 15a6 6 0 1 1 8 0',
  'room-intelligence':'M3 5h18v16H3zM3 10h18M8 3v4m8-4v4M9 15l2 2 4-4',
  'occupancy-engine':'M15 20v-2a6 6 0 0 0-12 0v2M9 3a4 4 0 1 0 .1 0M16 4a4 4 0 0 1 0 7M18 13q4 2 3 7',
  'building-failure-lab':'M2 9h12a3 3 0 1 0-3-3M3 13h16a2 2 0 1 0-2-2M5 17h8a2 2 0 1 1-2 2',
  'elevator-lab':'M3 3h18v18H3zM8 16V8l-3 3m3-3 3 3m5-3v8l-3-3m3 3 3-3',
  acoustic:'M2 10v4m4-7v10m4-14v18m4-15v12m4-9v6m4-5v4',
  city:'M2 20h20M4 20V8h6v12m0-16h8v16M7 11v1m7-4v1m0 4v1'
 }
 const group=key.split('/')[2]
 const symbol='<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[group]+'"/></svg>'
 const book='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" stroke="currentColor" fill="none" stroke-width="1.5" stroke-linejoin="round"><path d="M10 5Q6 2 2 4v12q4-2 8 1 4-3 8-1V4q-4-2-8 1v12"/></svg>'
 shadow.innerHTML=`${document.getElementById('guideSkin')?.innerHTML||'<link rel="stylesheet" href="/demo/guide.css">'}<section aria-label="${ui('데모 안내','Demo guide','デモガイド')}"><div class="inner">
 <div class="anchor"><nav aria-label="${ui('페이지 이동','Navigation','ナビゲーション')}"><div class="crumbs"><a href="${home}">${arrow}${ui('에테리온 오픈소스', 'Aetherion Open Source', 'エテリオンのオープンソース')}</a><i class="sep"></i><a class="up" href="${parent}">${parent===project?(ui('프로젝트 소개','Project','概要')):(ui(lighting?'빌딩 에너지':'상위 데모','Parent demo','親デモ'))}</a></div>
 <div class="langtools"><select aria-label="Language / 언어 / 言語" id="language"><option value="ko">한국어</option><option value="en">English</option><option value="ja">日本語</option></select><button id="toggle" aria-expanded="false" aria-controls="more">${book}${ui('체험 가이드','Guide','ガイド')}</button></div></nav></div>
 <div class="intro"><div class="lead"><span class="mark">${symbol}</span><div><strong>${topic}</strong><p>${action}</p></div></div>${lighting?'<button id="launch">'+ui('1분 체험 시작 →','Start 1-minute tour →','1分で体験 →')+'</button>':''}</div>
 <div id="more" hidden><b>${role} · ${ui('확인할 점','What to look for','確認すること')}</b><p>${result}</p><div class="actions"><button id="go">${ui(lighting?'제어 설정 보기 ↓':'첫 조작 위치 보기 ↓','Show controls ↓','操作箇所を表示 ↓')}</button><a href="${project}">${ui('기술과 소스 보기 ↗','Technology & source ↗','技術とソース ↗')}</a></div></div>
 </div></section><button hidden id="float">↑ ${ui('가이드','Guide','ガイド')}</button>`
 const more=shadow.getElementById('more')
 if(['building-gym','room-intelligence','occupancy-engine','building-failure-lab'].includes(group)){
  const link=document.createElement('a')
  link.href='/demo/building-gym/operations/?lang='+lang
  link.textContent=ui('통합 3D 운영실 →','3D operations room →','3D統合管理室 →')
  more.querySelector('.actions').append(link)
 }
 shadow.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!more.hidden){expand(false);get('toggle').focus()}
 })
 const get=k=>shadow.getElementById(k),bar=shadow.querySelector('section')
 // The two standalone controls own their pages. Mirror their state only.
 let themeButton,autoButton
 const themeName=value=>value==='dark'?ui('다크','Dark','ダーク'):ui('라이트','Light','ライト')
 function paint(){
  const value=delegated&&valid(root.dataset.theme)?root.dataset.theme:current()
  const night=value==='dark'
  host.toggleAttribute('data-night',night)
  if(delegated)return
  root.dataset.theme=value
  const next=themeName(night?'light':'dark')
  const label=ui(next+' 테마로 전환','Switch to '+next.toLowerCase()+' theme',next+'テーマに切り替える')
  themeButton.title=label
  themeButton.setAttribute('aria-label',label)
  themeButton.textContent=night?'☀':'☾'
  autoButton.setAttribute('aria-pressed',String(!valid(preference)))
  autoButton.textContent=ui('시스템 테마','Use system theme','端末の設定に従う')+(!valid(preference)?' ✓':'')
  if(key.endsWith('/studio.html')){
   for(const frame of document.querySelectorAll('iframe')){
    const child=frame.contentDocument?.documentElement
    if(child)child.dataset.theme=value
   }
  }
 }
 function choose(value){
  preference=value
  try{if(value)localStorage.setItem('labs-theme',value);else localStorage.removeItem('labs-theme')}catch{}
  paint()
 }
 if(delegated){
  new MutationObserver(paint).observe(root,{attributes:true,attributeFilter:['data-theme']})
 }else{
  root.dataset.labsPage=key.split('/').at(-2)
  root.dataset.labsSkin=failure?'fault':key==='/demo/elevator-lab/campus/index.html'?'lift':group
  themeButton=document.createElement('button')
  themeButton.id='theme'
  themeButton.type='button'
  themeButton.onclick=()=>choose(current()==='dark'?'light':'dark')
  get('language').after(themeButton)
  autoButton=document.createElement('button')
  autoButton.id='systemTheme'
  autoButton.type='button'
  autoButton.onclick=()=>choose(null)
  more.querySelector('.actions').append(autoButton)
  for(const frame of document.querySelectorAll('iframe'))frame.addEventListener('load',paint)
 }
 system.addEventListener('change',paint)
 addEventListener('storage',event=>{
  if(event.key===null||event.key==='labs-theme'){preference=loadTheme();paint()}
 })
 paint()

 // Match the guide to the visible content column, including nested campus pages.
 function alignGuide(){
  if(interactiveFault||document.getElementById('console'))return
  const frame=host.getBoundingClientRect()
  const lead=[...document.querySelectorAll('body>header,body>main>header,body>main,body>nav,body>h1')].find(e=>e.offsetWidth>=Math.min(frame.width*.5,640))
  if(!lead||!frame.width)return
  const box=lead.getBoundingClientRect()
  const pad=parseFloat(getComputedStyle(lead).paddingLeft)
  const edge=Math.max(0,box.left-frame.left+pad)
  if(frame.width-2*edge<Math.min(240,frame.width*.7))return
  const space=Math.min(edge,36)
  host.style.setProperty('--rail',Math.round(frame.width-2*(edge-space))+'px')
  host.style.setProperty('--gutter',space+'px')
 }
 addEventListener('load',alignGuide,{once:true})
 document.fonts?.ready.then(alignGuide)
 addEventListener('resize',alignGuide)
 alignGuide()

 // Pin just the navigation row. Keep the original slot in the layout.
 const slot=shadow.querySelector('.anchor'),nav=slot.firstElementChild
 let scheduled=false
 function positionNav(){
  scheduled=false
  const box=slot.getBoundingClientRect()
  const height=nav.offsetHeight
  const pin=box.top<0&&innerHeight>=360&&height<innerHeight/3
  const offset=innerHeight>=360?height+6:0
  root.style.setProperty('--labs-clearance',offset+'px')
  if(pin){
   slot.style.height=height+'px'
   nav.style.left=box.left+'px'
   nav.style.width=box.width+'px'
  }else if(nav.hasAttribute('data-pinned')){
   slot.style.removeProperty('height')
   nav.style.removeProperty('left')
   nav.style.removeProperty('width')
  }
  nav.toggleAttribute('data-pinned',pin)
 }
 function queueNav(){
  if(!scheduled){scheduled=true;requestAnimationFrame(positionNav)}
 }
 new ResizeObserver(queueNav).observe(nav)
 addEventListener('load',queueNav,{once:true})
 addEventListener('resize',queueNav)
 addEventListener('scroll',queueNav,{passive:true})
 positionNav()
 get('language').value=lang
 get('language').onchange=()=>{
  const value=get('language').value
  try{localStorage.setItem('labs-language',value)}catch{}
  const url=new URL(location.href);url.searchParams.set('lang',value)
  location.assign(url)
 }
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
 get('toggle').onclick=()=>{
  const opening=more.hidden
  expand(opening)
  if(opening&&nav.hasAttribute('data-pinned'))bar.scrollIntoView({block:'start',behavior:'instant'})
 }
 get('float').onclick=()=>{expand(true);bar.scrollIntoView({block:'start'});get('toggle').focus({preventScroll:true})}
 const floating=get('float')
 let pending=0
 function checkOverlap(){
  if(floating.hidden||pending)return
  pending=requestAnimationFrame(()=>{
   pending=0
   if(floating.hidden)return
   const r=floating.getBoundingClientRect()
   const covered=[.06,.5,.94].some(x=>[.08,.5,.92].some(y=>
    document.elementsFromPoint(r.left+r.width*x,r.top+r.height*y).some(n=>
     n!==host&&n.closest('summary,button,a,input,select,textarea,canvas,iframe,[role="button"],[role="slider"]'))))
   floating.style.visibility=covered?'hidden':'visible'
  })
 }
 new IntersectionObserver(([e])=>{floating.hidden=e.isIntersecting||innerHeight>=360;checkOverlap()}).observe(bar)
 addEventListener('scroll',checkOverlap,{passive:true})
 addEventListener('resize',checkOverlap)
 get('go').onclick=()=>{
  let node=lighting?document.getElementById('mode'):document.getElementById(id)
  if(key.endsWith('/room-intelligence/campus/twin/index.html'))node=document.getElementById('room')
  if(key.endsWith('/lighting/studio.html'))node=document.querySelector('button[onclick="showView(1)"]')
  if(key.includes('/room-intelligence/')&&key.endsWith('/visitor.html')){
   node=document.querySelector('#view [data-key="start"]')||document.querySelector('#tabs button')||node
  }
  if(node){
   const details=node.closest('details:not([open])')
   if(details)details.open=true
  }
  if(failure&&!interactiveFault&&node)node=[...node.querySelectorAll('button')].find(b=>(window.labLocale?.original(b)??b.textContent)==='North')
  if(interactiveFault&&!node?.offsetWidth)node=document.getElementById('timed')
  if(id==='levels'||id==='options')node=node?.querySelector('button')
  if(id==='dayPlay'&&!node)node=document.querySelector('iframe:not([hidden])')?.contentDocument?.getElementById(id)
  if(!node?.offsetWidth||node.disabled)node=[...document.querySelectorAll('button,select,input')].find(e=>e.offsetWidth&&!e.disabled)
  if(!node)return
  expand(false);node.scrollIntoView({block:'center'});node.focus({preventScroll:true})
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)node.animate([{outline:'3px solid #008775',outlineOffset:'3px',boxShadow:'0 0 0 5px #00ae9055'},{outline:'3px solid #008775',outlineOffset:'3px',boxShadow:'0 0 0 11px #00ae9000',offset:.6},{outline:'3px solid transparent',outlineOffset:'1px'}],{duration:2300})
 }
 if(key.endsWith('/studio.html')){
  document.body.style.overflow='auto'
  let pending
  const fit=()=>{
   cancelAnimationFrame(pending)
   pending=requestAnimationFrame(()=>{
    const height='max(450px, calc(100dvh - '+(host.offsetHeight+document.querySelector('nav').offsetHeight)+'px))'
    for(const frame of document.querySelectorAll('iframe'))if(frame.style.height!==height)frame.style.height=height
   })
  }
  new ResizeObserver(fit).observe(host)
  fit()
 }
})()
