;(()=>{
'use strict'
const supported=['ko','en','ja'],root=document.documentElement
let stored,embedded
try{stored=localStorage.getItem('labs-language')}catch{}
try{if(parent!==window)embedded=parent.document.documentElement.lang}catch{}
const request=new URLSearchParams(location.search).get('lang')
const lang=[request,embedded,stored,...(navigator.languages||[]),navigator.language].map(s=>s?.toLowerCase().split('-')[0]).find(s=>supported.includes(s))||'en'
const index=supported.indexOf(lang)
root.lang=lang
const entries={
 "Building Failure Lab · Aetherion": [
  "건물 고장 실험실 · Aetherion",
  "Building Failure Lab · Aetherion",
  "建物故障シミュレーター · Aetherion"
 ],
 "100층 환기 장애 대응 · Ventilation across 100 floors": [
  "100층 환기 장애 대응",
  "Ventilation across 100 floors",
  "100フロアの換気障害対応"
 ],
 "Aetherion": [
  "Aetherion",
  "Aetherion",
  "Aetherion"
 ],
 "SYNTHETIC DATA": [
  "합성 데이터",
  "SYNTHETIC DATA",
  "合成データ"
 ],
 "Building Failure Lab": [
  "건물 고장 실험실",
  "Building Failure Lab",
  "建物故障シミュレーター"
 ],
 "Toggle multiple faults. One shared standby fan covers one branch, with North first.": [
  "고장을 여러 곳에 설정해 보세요. 예비 팬 한 대가 한쪽에만 공기를 공급하며, 양쪽이 고장 나면 북측을 우선합니다.",
  "Select one or more faults. The backup fan can supply only one branch. If both fail, the north branch takes priority.",
  "複数の故障を選べます。予備ファンが給気できるのは1系統だけです。両方が故障すると北側を優先します。"
 ],
 "INJECT FAULTS · SELECT ALL THAT APPLY": [
  "고장 주입 · 복수 선택 가능",
  "INJECT FAULTS · SELECT ALL THAT APPLY",
  "故障を設定 · 複数選択可"
 ],
 "Duration": [
  "지속 시간",
  "Duration",
  "継続時間"
 ],
 "Restore supply ↺": [
  "급기 복구 ↺",
  "Restore supply ↺",
  "給気を復旧 ↺"
 ],
 "Instant transfer": [
  "즉시 전환",
  "Instant transfer",
  "即時切替"
 ],
 "Timeline": [
  "시간 흐름",
  "Timeline",
  "時系列"
 ],
 "Start succeeds": [
  "기동 성공",
  "Start succeeds",
  "起動成功"
 ],
 "Start fails": [
  "기동 실패",
  "Start fails",
  "起動失敗"
 ],
 "Fan start": [
  "팬 기동",
  "Fan start",
  "ファン起動"
 ],
 "Duct transit": [
  "공기가 덕트를 지나는 시간",
  "Air travel time through ducts",
  "空気がダクトを通る時間"
 ],
 "Elapsed minutes": [
  "경과 시간(분)",
  "Elapsed minutes",
  "経過時間（分）"
 ],
 "Play": [
  "재생",
  "Play",
  "再生"
 ],
 "0′ Base": [
  "0분 기준",
  "0′ Base",
  "0分 初期状態"
 ],
 "10′ Fault": [
  "10분 고장",
  "10′ Fault",
  "10分 故障"
 ],
 "20′ Start": [
  "20분 기동",
  "20′ Start",
  "20分 起動"
 ],
 "45′ Repair": [
  "45분 수리",
  "45′ Repair",
  "45分 修理"
 ],
 "90′ End": [
  "90분 종료",
  "90′ End",
  "90分 終了"
 ],
 "Building cutaway": [
  "건물 단면도",
  "Building cutaway",
  "建物断面図"
 ],
 "View angle": [
  "보기 각도",
  "View angle",
  "表示角度"
 ],
 "Two floors with room carbon dioxide concentrations and supply paths": [
  "두 층의 방별 이산화탄소 농도와 급기 경로",
  "Two floors with room carbon dioxide concentrations and supply paths",
  "2フロアの各室の二酸化炭素濃度と給気経路"
 ],
 "● Primary": [
  "● 주 팬",
  "● Primary",
  "● 主ファン"
 ],
 "● Standby": [
  "● 예비 팬",
  "● Standby",
  "● 予備ファン"
 ],
 "┄ Offline": [
  "┄ 급기 중단",
  "┄ Offline",
  "┄ 給気停止"
 ],
 "CO₂ in ppm": [
  "CO₂ 농도(ppm)",
  "CO₂ in ppm",
  "CO₂濃度（ppm）"
 ],
 "Transfer comparison": [
  "전환 결과 비교",
  "Transfer comparison",
  "切替結果の比較"
 ],
 "Supply network": [
  "급기망",
  "Supply network",
  "給気ネットワーク"
 ],
 "● Online": [
  "● 가동 중",
  "● Online",
  "● 稼働中"
 ],
 "Ventilation dependencies": [
  "환기 설비 의존 관계",
  "Ventilation dependencies",
  "換気設備の依存関係"
 ],
 "Select nodes to toggle faults. Thick borders mark injected faults. Each room shows occupants and current CO₂ in ppm.": [
  "노드를 선택해 고장을 켜거나 끄세요. 굵은 테두리는 주입한 고장입니다. 각 방에 재실 인원과 현재 CO₂ 농도(ppm)가 표시됩니다.",
  "Select nodes to toggle faults. Thick borders mark injected faults. Each room shows occupants and current CO₂ in ppm.",
  "ノードを選ぶと故障を設定・解除できます。太枠は設定した故障です。各室に在室人数と現在のCO₂濃度（ppm）を表示します。"
 ],
 "Simulation only · Fixed occupancy, ideal mixing, 3 air changes/hour when online. Idle fan energy assumes empty rooms need no airflow. An outage can lower this estimate while interrupting service.": [
  "모의 실험 전용 · 재실 인원 고정, 완전 혼합, 가동 시 시간당 3회 환기를 가정합니다. 빈방에는 급기가 필요 없다고 보고 팬의 낭비 에너지를 추정합니다. 고장으로 급기가 중단되면 이 추정치도 낮아질 수 있습니다.",
  "Simulation only · Fixed occupancy, ideal mixing, 3 air changes/hour when online. Idle fan energy assumes empty rooms need no airflow. An outage can lower this estimate while interrupting service.",
  "シミュレーション専用 · 在室人数は一定、完全混合、稼働時の換気回数は毎時3回と仮定します。無人の部屋には給気が不要とみなし、ファンの余分な消費電力を推定します。故障で給気が止まると推定値も下がる場合があります。"
 ],
 "Outdoor PM₂.₅ · Aetherion": [
  "외기 PM₂.₅ · Aetherion",
  "Outdoor PM₂.₅ · Aetherion",
  "外気のPM₂.₅ · Aetherion"
 ],
 "AETHERION": [
  "AETHERION",
  "AETHERION",
  "AETHERION"
 ],
 "Indoor replay": [
  "실내 기록 재생",
  "Indoor replay",
  "室内記録の再生"
 ],
 "Outdoor air → indoor response": [
  "외기 변화 → 실내 반응",
  "Outdoor air → indoor response",
  "外気の変化 → 室内の応答"
 ],
 "Central Singapore · Hourly outdoor PM₂.₅ readings and a simulated room. No indoor sensor.": [
  "싱가포르 중부 · 시간별 외기 PM₂.₅ 관측값과 모의 실내 환경입니다. 실내 센서는 사용하지 않습니다.",
  "Central Singapore · Hourly outdoor PM₂.₅ readings and a simulated room. No indoor sensor.",
  "シンガポール中部 · 1時間ごとの外気PM₂.₅観測値と室内シミュレーションです。室内センサーは使用していません。"
 ],
 "Fetch latest": [
  "최신 자료 조회",
  "Fetch latest",
  "最新データを取得"
 ],
 "Saved day": [
  "저장된 하루",
  "Saved day",
  "保存済みの1日"
 ],
 "Simulate gaps": [
  "결측·지연 모의",
  "Simulate gaps",
  "欠測・遅延を再現"
 ],
 "Intermittent loss": [
  "간헐적 누락",
  "Intermittent loss",
  "断続的な欠測"
 ],
 "Changes since last fetch": [
  "직전 조회 이후 변경 사항",
  "Changes since last fetch",
  "前回の取得からの変更"
 ],
 "Full API window · PM₂.₅ in µg/m³ · SGT. Select a changed hour to inspect its current readings.": [
  "API 전체 구간 · PM₂.₅ 단위 µg/m³ · 싱가포르 시간. 변경된 시각을 선택해 현재 기록을 확인하세요.",
  "Full API window · PM₂.₅ in µg/m³ · SGT. Select a changed hour to inspect its current readings.",
  "APIの全期間 · PM₂.₅の単位はµg/m³ · シンガポール時間。変更のあった時刻を選ぶと現在の記録を確認できます。"
 ],
 "━ Outdoor reading": [
  "━ 외기 관측값",
  "━ Outdoor reading",
  "━ 外気観測値"
 ],
 "┄ Indoor model": [
  "┄ 실내 모형",
  "┄ Indoor model",
  "┄ 室内モデル"
 ],
 "PM₂.₅ · µg/m³": [
  "PM₂.₅ · µg/m³",
  "PM₂.₅ · µg/m³",
  "PM₂.₅ · µg/m³"
 ],
 "Hourly outdoor measurements and simulated indoor PM2.5": [
  "시간별 외기 관측값과 실내 PM2.5 모의 농도",
  "Hourly outdoor measurements and simulated indoor PM2.5",
  "1時間ごとの外気観測値と室内PM2.5の推定濃度"
 ],
 "Last hour": [
  "마지막 시간대",
  "Last hour",
  "最後の時間帯"
 ],
 "Observation index": [
  "관측 순번",
  "Observation index",
  "観測番号"
 ],
 "Air exchange": [
  "환기 횟수",
  "Air exchange",
  "換気回数"
 ],
 "0.3 / h": [
  "시간당 0.3회",
  "0.3 / h",
  "毎時0.3回"
 ],
 "1 / h": [
  "시간당 1회",
  "1 / h",
  "毎時1回"
 ],
 "3 / h": [
  "시간당 3회",
  "3 / h",
  "毎時3回"
 ],
 "Reduce motion": [
  "동작 줄이기",
  "Reduce motion",
  "動きを減らす"
 ],
 "Current observation · updates in SGT": [
  "현재 관측 · 갱신 시각은 싱가포르 기준",
  "Current observation · updates in SGT",
  "現在の観測 · 更新時刻はシンガポール時間"
 ],
 "Query": [
  "조회",
  "Query",
  "照会"
 ],
 "Updated": [
  "갱신 시각",
  "Updated",
  "更新時刻"
 ],
 "µg/m³": [
  "µg/m³",
  "µg/m³",
  "µg/m³"
 ],
 "Decision": [
  "판단",
  "Decision",
  "判定"
 ],
 "Ventilation restart · simulation": [
  "환기 재개 · 모의 실험",
  "Ventilation restart · simulation",
  "換気再開 · シミュレーション"
 ],
 "Confirm": [
  "확인 조건",
  "Confirm",
  "確認条件"
 ],
 "2 normal hours": [
  "2시간 연속 정상",
  "2 normal hours",
  "2時間連続で正常"
 ],
 "3 normal hours": [
  "3시간 연속 정상",
  "3 normal hours",
  "3時間連続で正常"
 ],
 "Restart rules compared through current hour": [
  "현재 시각까지의 재개 규칙 비교",
  "Restart rules compared through current hour",
  "現在時刻までの再開条件の比較"
 ],
 "Samples": [
  "관측 횟수",
  "Samples",
  "観測回数"
 ],
 "State": [
  "상태",
  "State",
  "状態"
 ],
 "Switches": [
  "전환 횟수",
  "Switches",
  "切替回数"
 ],
 "Wait h": [
  "대기(h)",
  "Wait h",
  "待機(h)"
 ],
 "Max h": [
  "최장(h)",
  "Max h",
  "最長(h)"
 ],
 "Last start": [
  "최근 기동",
  "Last start",
  "直近の起動"
 ],
 "What if one hour were verified?": [
  "한 시간의 기록을 확인한다면?",
  "What if one hour were verified?",
  "1時間分の記録を確認できたら？"
 ],
 "Starts": [
  "기동 횟수",
  "Starts",
  "起動回数"
 ],
 "Avoided": [
  "억제 횟수",
  "Avoided",
  "回避回数"
 ],
 "h / avoided": [
  "억제당 시간",
  "h / avoided",
  "回避1回当たりの時間"
 ],
 "Mode changes": [
  "상태 전환",
  "Mode changes",
  "状態遷移"
 ],
 "Immediate": [
  "즉시 재개",
  "Immediate",
  "即時再開"
 ],
 "Selected": [
  "선택 규칙",
  "Selected",
  "選択中の条件"
 ],
 "Compare three rooms · synthetic faults": [
  "세 공간 비교 · 합성 장애",
  "Compare three rooms · synthetic faults",
  "3室を比較 · 模擬障害"
 ],
 "Equipment scenario": [
  "설비 시나리오",
  "Equipment scenario",
  "設備シナリオ"
 ],
 "Shared fan + branch": [
  "공용 팬 + 지선",
  "Shared fan + branch",
  "共用ファン＋分岐"
 ],
 "Shared fan only": [
  "공용 팬만",
  "Shared fan only",
  "共用ファンのみ"
 ],
 "No equipment faults": [
  "설비 고장 없음",
  "No equipment faults",
  "設備故障なし"
 ],
 "Rank": [
  "순위",
  "Rank",
  "順位"
 ],
 "Room": [
  "공간",
  "Room",
  "部屋"
 ],
 "Streak h": [
  "연속(h)",
  "Streak h",
  "連続(h)"
 ],
 "Total h": [
  "누적(h)",
  "Total h",
  "累計(h)"
 ],
 "Block / mode": [
  "차단 원인 / 상태",
  "Block / mode",
  "停止要因 / 状態"
 ],
 "Paused h": [
  "중단(h)",
  "Paused h",
  "停止(h)"
 ],
 "Latest incident": [
  "최근 장애",
  "Latest incident",
  "直近の障害"
 ],
 "Before": [
  "조치 전",
  "Before",
  "実施前"
 ],
 "Run": [
  "가동",
  "Run",
  "稼働"
 ],
 "Paused": [
  "일시 정지",
  "Paused",
  "一時停止"
 ],
 "Effect": [
  "효과",
  "Effect",
  "効果"
 ],
 "Restart follow-up": [
  "재가동 후 확인",
  "Restart follow-up",
  "再起動後の確認"
 ],
 "First hold": [
  "최초 보류",
  "First hold",
  "最初の保留"
 ],
 "Restart": [
  "재가동",
  "Restart",
  "再起動"
 ],
 "Follow-up": [
  "후속 확인",
  "Follow-up",
  "事後確認"
 ],
 "Next wait": [
  "다음 대기",
  "Next wait",
  "次の待機"
 ],
 "Full window": [
  "전체 구간",
  "Full window",
  "全期間"
 ],
 "How restart works": [
  "재개 규칙 설명",
  "How restart works",
  "再開条件の仕組み"
 ],
 "Hourly mean": [
  "시간당 환기 횟수",
  "Hourly mean",
  "毎時換気回数"
 ],
 "Peak": [
  "시간 평균",
  "Peak",
  "時間平均"
 ],
 "Only normal hours count. Each new segment starts at 6 µg/m³. Shading follows the selected air exchange rate.": [
  "정상 시간만 집계합니다. 새 구간은 6 µg/m³에서 시작합니다. 음영은 선택한 환기 횟수입니다.",
  "Only normal hours count. Each new segment starts at 6 µg/m³. Shading follows the selected air exchange rate.",
  "正常な時間だけを集計します。各区間の初期値は6 µg/m³です。網掛けは選択した換気回数です。"
 ],
 "Model assumptions": [
  "모형 가정",
  "Model assumptions",
  "モデルの前提"
 ],
 "Air replay · Aetherion": [
  "공기질 기록 재생 · Aetherion",
  "Air replay · Aetherion",
  "空気質の記録再生 · Aetherion"
 ],
 "SYNTHETIC DATA ONLY": [
  "합성 데이터 전용",
  "SYNTHETIC DATA ONLY",
  "合成データのみ"
 ],
 "실내 공기질 실험실": [
  "실내 공기질 실험실",
  "Indoor air quality lab",
  "室内空気質ラボ"
 ],
 "실내 수치는 가상 모형입니다. 외부 관측 자료는 아래에서 별도로 확인하세요.": [
  "실내 수치는 가상 모형입니다. 외부 관측 자료는 아래에서 별도로 확인하세요.",
  "Indoor values are simulated. View outdoor observations separately below.",
  "室内の値はシミュレーションです。外気の観測データは以下で別途ご確認ください。"
 ],
 "외기 PM₂.₅ 관측과 환기 재개 조건 비교 →": [
  "외기 PM₂.₅ 관측과 환기 재개 조건 비교 →",
  "Compare outdoor PM₂.₅ observations and restart rules →",
  "外気PM₂.₅観測値と換気再開条件を比較 →"
 ],
 "Space": [
  "공간",
  "Space",
  "空間"
 ],
 "Source hood": [
  "발생원 후드",
  "Source hood",
  "局所排気フード"
 ],
 "Ventilation": [
  "환기",
  "Ventilation",
  "換気"
 ],
 "Occupancy": [
  "재실 인원",
  "Occupancy",
  "在室人数"
 ],
 "Use example": [
  "예시 적용",
  "Use example",
  "例を適用"
 ],
 "Example JSON": [
  "예시 JSON",
  "Example JSON",
  "サンプルJSON"
 ],
 "Reset occupancy": [
  "재실 인원 초기화",
  "Reset occupancy",
  "在室人数をリセット"
 ],
 "Rewind": [
  "되감기",
  "Rewind",
  "巻き戻し"
 ],
 "━ Simulation": [
  "━ 모의 계산",
  "━ Simulation",
  "━ シミュレーション"
 ],
 "● Synthetic sample": [
  "● 합성 관측값",
  "● Synthetic sample",
  "● 模擬観測値"
 ],
 "◇ Late": [
  "◇ 지연",
  "◇ Late",
  "◇ 遅延"
 ],
 "× Missing": [
  "× 결측",
  "× Missing",
  "× 欠測"
 ],
 "… Pending": [
  "… 수신 대기",
  "… Pending",
  "… 受信待ち"
 ],
 "▼ Action note": [
  "▼ 조치 메모",
  "▼ Action note",
  "▼ 対応メモ"
 ],
 "▧ Particle release": [
  "▧ 입자 발생",
  "▧ Particle release",
  "▧ 粒子発生"
 ],
 "Export CSV": [
  "CSV 내보내기",
  "Export CSV",
  "CSV出力"
 ],
 "Vent / hood": [
  "환기 / 후드",
  "Vent / hood",
  "換気 / フード"
 ],
 "Series": [
  "계열",
  "Series",
  "系列"
 ],
 "Integral": [
  "누적 농도",
  "Integral",
  "濃度積分"
 ],
 "Recov. min": [
  "회복(분)",
  "Recov. min",
  "回復（分）"
 ],
 "Cooking particles · hood start experiment": [
  "조리 입자 · 후드 기동 실험",
  "Cooking particles · hood start experiment",
  "調理粒子 · フード起動実験"
 ],
 "Delay": [
  "지연",
  "Delay",
  "遅延"
 ],
 "Start minute": [
  "기동 시점(분)",
  "Start minute",
  "起動時刻（分）"
 ],
 "Record review": [
  "기록 검토",
  "Record review",
  "記録の確認"
 ],
 "Record anomaly": [
  "기록 이상",
  "Record anomaly",
  "記録の異常"
 ],
 "Action note · synthetic exercise": [
  "조치 메모 · 모의 훈련",
  "Action note · synthetic exercise",
  "対応メモ · 模擬訓練"
 ],
 "Action note": [
  "조치 메모",
  "Action note",
  "対応メモ"
 ],
 "Confirm & log note": [
  "확인 후 메모 저장",
  "Confirm & log note",
  "確認してメモを保存"
 ],
 "In memory · cleared on reload": [
  "메모리 저장 · 새로고침 시 삭제",
  "In memory · cleared on reload",
  "メモリ内に保存 · 再読み込みで消去"
 ],
 "Synthetic log": [
  "합성 기록",
  "Synthetic log",
  "模擬記録"
 ],
 "Sample": [
  "관측",
  "Sample",
  "観測"
 ],
 "Arrival": [
  "수신",
  "Arrival",
  "受信"
 ],
 "Status": [
  "상태",
  "Status",
  "状態"
 ],
 "Workspace": [
  "작업 화면",
  "Workspace",
  "作業画面"
 ],
 "Replay": [
  "기록 재생",
  "Replay",
  "記録再生"
 ],
 "Occupant": [
  "이용자",
  "Occupant",
  "利用者"
 ],
 "Manager": [
  "관리자",
  "Manager",
  "管理者"
 ],
 "Choose a space": [
  "공간 선택",
  "Choose a space",
  "場所を選択"
 ],
 "How does this space feel?": [
  "이 공간은 어떠신가요?",
  "How does this space feel?",
  "この場所の快適さはいかがですか？"
 ],
 "Comfort feedback": [
  "쾌적도 의견",
  "Comfort feedback",
  "快適さの感想"
 ],
 "Choose a response": [
  "응답 선택",
  "Choose a response",
  "回答を選択"
 ],
 "Stuffy": [
  "답답함",
  "Stuffy",
  "空気がこもる"
 ],
 "Odor noticeable": [
  "냄새가 남",
  "Odor noticeable",
  "においが気になる"
 ],
 "Comfortable": [
  "쾌적함",
  "Comfortable",
  "快適"
 ],
 "Unsure": [
  "잘 모르겠음",
  "Unsure",
  "わからない"
 ],
 "I reviewed this space and its trend": [
  "이 공간과 추세를 확인했습니다",
  "I reviewed this space and its trend",
  "この場所と推移を確認しました"
 ],
 "Cancel": [
  "취소",
  "Cancel",
  "キャンセル"
 ],
 "Undo review": [
  "점검 취소",
  "Undo review",
  "確認を取り消す"
 ],
 "Open a separate local demo": [
  "별도 로컬 데모 열기",
  "Open a separate local demo",
  "別のローカルデモを開く"
 ],
 "Campus impact": [
  "단지 영향 범위",
  "Campus impact",
  "施設全体への影響"
 ],
 "Control room": [
  "관리실",
  "Control room",
  "中央監視室"
 ],
 "Field check": [
  "현장 점검",
  "Field check",
  "現場点検"
 ],
 "Owner": [
  "소유주",
  "Owner",
  "所有者"
 ],
 "Staff": [
  "상주 직원",
  "Staff",
  "常駐スタッフ"
 ],
 "Visitor": [
  "방문객",
  "Visitor",
  "来訪者"
 ],
 "Air quality replay": [
  "공기질 기록 재생",
  "Air quality replay",
  "空気質の記録再生"
 ],
 "Air handling · Aetherion": [
  "공조 설비 · Aetherion",
  "Air handling · Aetherion",
  "空調設備 · Aetherion"
 ],
 "AETHERION · SYNTHETIC": [
  "AETHERION · 합성 데이터",
  "AETHERION · SYNTHETIC",
  "AETHERION · 合成データ"
 ],
 "Back to replay": [
  "기록 재생으로 돌아가기",
  "Back to replay",
  "記録再生に戻る"
 ],
 "Air handling impact": [
  "공조기 영향 범위",
  "Air handling impact",
  "空調機の影響範囲"
 ],
 "100 floors · 1,800 zones · 75 air handlers. No live data, real permissions or equipment control.": [
  "100층 · 1,800구역 · 공조기 75대. 실시간 데이터, 실제 권한 또는 설비 제어를 사용하지 않습니다.",
  "100 floors · 1,800 zones · 75 air handlers. No live data, real permissions or equipment control.",
  "100フロア · 1,800区画 · 空調機75台。リアルタイムデータ、実際の権限や設備制御は使用しません。"
 ],
 "Find a unit or zone": [
  "설비 또는 구역 찾기",
  "Find a unit or zone",
  "設備または区画を検索"
 ],
 "AHU or zone · C-F48-Z18": [
  "공조기 또는 구역 · C-F48-Z18",
  "AHU or zone · C-F48-Z18",
  "空調機または区画 · C-F48-Z18"
 ],
 "Reset": [
  "초기화",
  "Reset",
  "リセット"
 ],
 "Matches": [
  "검색 결과",
  "Matches",
  "検索結果"
 ],
 "Air handler": [
  "공조기",
  "Air handler",
  "空調機"
 ],
 "Open faults first. Search includes all units.": [
  "미해결 장애를 먼저 표시합니다. 모든 설비를 검색할 수 있습니다.",
  "Open faults first. Search includes all units.",
  "未解決の障害を優先表示します。全設備を検索できます。"
 ],
 "W workspace · M meeting · ! over 5 min · × missing": [
  "W 업무 공간 · M 회의실 · ! 5분 초과 · × 결측",
  "W workspace · M meeting · ! over 5 min · × missing",
  "W 執務室 · M 会議室 · ! 5分超 · × 欠測"
 ],
 "Inspect zone readings": [
  "구역 관측값 점검",
  "Inspect zone readings",
  "区画の観測値を確認"
 ],
 "Zone": [
  "구역",
  "Zone",
  "区画"
 ],
 "Age": [
  "경과 시간",
  "Age",
  "経過時間"
 ],
 "Model and limits": [
  "모형과 한계",
  "Model and limits",
  "モデルと制約"
 ],
 "Pause": [
  "일시 정지",
  "Pause",
  "一時停止"
 ],
 "Elapsed comparison": [
  "경과 시간별 비교",
  "Elapsed comparison",
  "経過時間別の比較"
 ],
 "Clear faults ↺": [
  "고장 해제 ↺",
  "Clear faults ↺",
  "故障を解除 ↺"
 ],
 "Standby air": [
  "예비 급기 도달",
  "Standby air",
  "予備給気の到達"
 ],
 "All rooms online": [
  "전 공간 급기 복구",
  "All rooms online",
  "全室の給気復旧"
 ],
 "N/A": [
  "해당 없음",
  "N/A",
  "該当なし"
 ],
 "min": [
  "분",
  "min",
  "分"
 ],
 "Standby fan": [
  "예비 팬",
  "Standby fan",
  "予備ファン"
 ],
 "offline": [
  "공간 급기 중단",
  "offline",
  "室で給気停止"
 ],
 "affected": [
  "명 영향",
  "affected",
  "人に影響"
 ],
 "ppm max": [
  "ppm 최고",
  "ppm max",
  "ppm 最大"
 ],
 "Offline rooms": [
  "급기 중단 공간",
  "Offline rooms",
  "給気停止室数"
 ],
 "People affected": [
  "영향 인원",
  "People affected",
  "影響人数"
 ],
 "Peak CO₂ (ppm)": [
  "최고 CO₂(ppm)",
  "Peak CO₂ (ppm)",
  "最大CO₂（ppm）"
 ],
 "Fan (kWh)": [
  "팬 소비량(kWh)",
  "Fan (kWh)",
  "ファン消費量（kWh）"
 ],
 "Idle (kWh)": [
  "불필요한 급기(kWh)",
  "Idle (kWh)",
  "不要な給気（kWh）"
 ],
 "Supply lost": [
  "급기 중단",
  "Supply lost",
  "給気停止"
 ],
 "None": [
  "없음",
  "None",
  "なし"
 ],
 "Metric": [
  "지표",
  "Metric",
  "指標"
 ],
 "Healthy": [
  "정상",
  "Healthy",
  "正常"
 ],
 "Success": [
  "성공",
  "Success",
  "成功"
 ],
 "Failure": [
  "실패",
  "Failure",
  "失敗"
 ],
 "Supply lost in": [
  "급기 중단 공간",
  "Supply lost in",
  "給気停止室"
 ],
 "All spaces have supply.": [
  "모든 공간에 급기 중입니다.",
  "All spaces have supply.",
  "全室に給気しています。"
 ],
 "ppl": [
  "명",
  "ppl",
  "人"
 ],
 "OFFLINE": [
  "중단",
  "OFFLINE",
  "停止"
 ],
 "ON SPARE": [
  "예비 팬 가동",
  "ON SPARE",
  "予備運転"
 ],
 "ONLINE": [
  "가동",
  "ONLINE",
  "稼働"
 ],
 "OFF": [
  "꺼짐",
  "OFF",
  "停止"
 ],
 "ON": [
  "켜짐",
  "ON",
  "稼働"
 ],
 "SPARE": [
  "예비",
  "SPARE",
  "予備"
 ],
 "Studio": [
  "스튜디오",
  "Studio",
  "スタジオ"
 ],
 "Forum": [
  "강당",
  "Forum",
  "ホール"
 ],
 "Archive": [
  "기록실",
  "Archive",
  "資料室"
 ],
 "Lab": [
  "실험실",
  "Lab",
  "実験室"
 ],
 "Office": [
  "사무실",
  "Office",
  "オフィス"
 ],
 "Gallery": [
  "전시실",
  "Gallery",
  "展示室"
 ],
 "Meeting": [
  "회의실",
  "Meeting",
  "会議室"
 ],
 "Factory": [
  "공장",
  "Factory",
  "工場"
 ],
 "School kitchen": [
  "학교 조리실",
  "School kitchen",
  "学校給食室"
 ],
 "Intake": [
  "외기 흡입구",
  "Intake",
  "外気取入口"
 ],
 "North": [
  "북측",
  "North",
  "北側"
 ],
 "South": [
  "남측",
  "South",
  "南側"
 ],
 "Unknown equipment": [
  "알 수 없는 설비",
  "Unknown equipment",
  "不明な設備"
 ],
 "Invalid duration": [
  "지속 시간이 올바르지 않습니다",
  "Invalid duration",
  "継続時間が正しくありません"
 ],
 "Blocked by intake": [
  "외기 흡입구 차단",
  "Blocked by intake",
  "外気取入口で遮断"
 ],
 "Idle": [
  "대기 중",
  "Idle",
  "待機中"
 ],
 "Serving North": [
  "북측 급기 중",
  "Serving North",
  "北側に給気中"
 ],
 "Serving South": [
  "남측 급기 중",
  "Serving South",
  "南側に給気中"
 ],
 "Serving": [
  "급기 중",
  "Serving",
  "給気中"
 ],
 "Start failed": [
  "기동 실패",
  "Start failed",
  "起動失敗"
 ],
 "Invalid time": [
  "시각이 올바르지 않습니다",
  "Invalid time",
  "時刻が正しくありません"
 ],
 "Delay must be 0–10 whole minutes": [
  "지연 시간은 0~10분 사이의 정수로 입력하세요",
  "Delay must be 0–10 whole minutes",
  "遅延は0～10分の整数で指定してください"
 ],
 "Early primary must become ready within the standby start window": [
  "주 팬 조기 복구는 예비 팬 기동 구간 안에 완료해야 합니다",
  "Early primary must become ready within the standby start window",
  "主ファンの早期復旧は予備ファンの起動時間内に完了する必要があります"
 ],
 "Normal supply": [
  "정상 급기",
  "Normal supply",
  "正常給気"
 ],
 "Fault window": [
  "고장 구간",
  "Fault window",
  "故障期間"
 ],
 "Transfer window": [
  "전환 구간",
  "Transfer window",
  "切替期間"
 ],
 "Standby air in transit": [
  "예비 팬 급기 이동 중",
  "Standby air in transit",
  "予備ファンの給気が到達中"
 ],
 "Standby supply": [
  "예비 팬 급기",
  "Standby supply",
  "予備ファンで給気"
 ],
 "Supply in transit": [
  "급기 이동 중",
  "Supply in transit",
  "給気がダクトを通過中"
 ],
 "Primary restored": [
  "주 팬 복구 완료",
  "Primary restored",
  "主ファン復旧"
 ],
 "Primary restart": [
  "주 팬 재기동",
  "Primary restart",
  "主ファン再起動"
 ],
 "Waiting for start": [
  "기동 대기 중",
  "Waiting for start",
  "起動待ち"
 ],
 "Starting": [
  "기동 중",
  "Starting",
  "起動中"
 ],
 "Running · air in transit": [
  "가동 중 · 급기 이동 중",
  "Running · air in transit",
  "稼働中 · 給気がダクトを通過中"
 ],
 "Field inspection": [
  "현장 점검",
  "Field inspection",
  "現場点検"
 ],
 "Building overview": [
  "건물 현황",
  "Building overview",
  "建物の概要"
 ],
 "My spaces": [
  "내 공간",
  "My spaces",
  "利用する場所"
 ],
 "Visitor feedback": [
  "방문객 의견",
  "Visitor feedback",
  "来訪者の感想"
 ],
 "Synthetic demo · This tab only. No live devices or messages.": [
  "모의 데모 · 이 탭에서만 작동합니다. 실제 장치 연결이나 메시지 발송은 없습니다.",
  "Synthetic demo · This tab only. No live devices or messages.",
  "模擬デモ · このタブ内のみで動作します。実機接続やメッセージ送信はありません。"
 ],
 "Simulated view only. No identity or access checks. Reload resets this exercise.": [
  "모의 화면입니다. 본인 인증이나 접근 권한 확인은 없습니다. 새로고침하면 초기화됩니다.",
  "Simulated view only. No identity or access checks. Reload resets this exercise.",
  "模擬画面です。本人確認や権限確認は行いません。再読み込みでリセットされます。"
 ],
 "Find a unit to inspect →": [
  "점검할 공조기 찾기 →",
  "Find a unit to inspect →",
  "点検する空調機を検索 →"
 ],
 "Compare campus faults →": [
  "단지 내 장애 비교 →",
  "Compare campus faults →",
  "施設内の障害を比較 →"
 ],
 "View campus impact →": [
  "단지 영향 범위 보기 →",
  "View campus impact →",
  "施設への影響を見る →"
 ],
 "Synthetic visit · No sign-in or installation. Your choice stays in this tab.": [
  "모의 방문 · 로그인이나 설치 없이 이용합니다. 선택 내용은 이 탭에만 남습니다.",
  "Synthetic visit · No sign-in or installation. Your choice stays in this tab.",
  "模擬訪問 · ログインやインストールは不要です。選択内容はこのタブ内だけに残ります。"
 ],
 "At minute 30 · Simulated · Read only": [
  "30분 시점 · 모의 데이터 · 읽기 전용",
  "At minute 30 · Simulated · Read only",
  "30分時点 · 模擬データ · 閲覧専用"
 ],
 "All readings and review history": [
  "전체 공간 수치와 검토 이력",
  "All readings and review history",
  "全室の値と確認履歴"
 ],
 "spaces awaiting review": [
  "개 공간 점검 대기",
  "spaces awaiting review",
  "室が確認待ち"
 ],
 "Reduced ventilation from minute": [
  "환기 저하 시작 시점(분)",
  "Reduced ventilation from minute",
  "換気低下の開始時刻（分）"
 ],
 "unresolved": [
  "건 미해결",
  "unresolved",
  "件未解決"
 ],
 "All reviewed": [
  "전체 점검 완료",
  "All reviewed",
  "全件確認済み"
 ],
 "Review": [
  "점검",
  "Review",
  "確認"
 ],
 "Next": [
  "다음 점검",
  "Next",
  "次の点検"
 ],
 "At 30 min": [
  "30분 시점",
  "At 30 min",
  "30分時点"
 ],
 "remaining": [
  "건 남음",
  "remaining",
  "件残り"
 ],
 "Reviewed": [
  "점검 완료",
  "Reviewed",
  "確認済み"
 ],
 "Practice only · No equipment changes.": [
  "모의 점검 · 실제 설비는 바뀌지 않습니다.",
  "Practice only · No equipment changes.",
  "訓練用 · 実際の設備には影響しません。"
 ],
 "Finish check": [
  "점검 완료",
  "Finish check",
  "点検を完了"
 ],
 "Start check": [
  "점검 시작",
  "Start check",
  "点検を開始"
 ],
 "I checked the space and its readings": [
  "공간과 관측값을 확인했습니다",
  "I checked the space and its readings",
  "場所と観測値を確認しました"
 ],
 "What if ventilation resumes at 30 min?": [
  "30분에 환기를 복구한다면?",
  "What if ventilation resumes at 30 min?",
  "30分時点で換気を復旧すると？"
 ],
 "lower": [
  "감소",
  "lower",
  "低下"
 ],
 "higher": [
  "증가",
  "higher",
  "上昇"
 ],
 "difference": [
  "차이",
  "difference",
  "差"
 ],
 "Reduced": [
  "환기 저하",
  "Reduced",
  "換気低下"
 ],
 "Restored": [
  "환기 복구",
  "Restored",
  "換気復旧"
 ],
 "Ventilation review": [
  "환기 점검",
  "Ventilation review",
  "換気の点検"
 ],
 "Space comfort": [
  "공간 쾌적도",
  "Space comfort",
  "室内の快適さ"
 ],
 "Minute 30": [
  "30분 시점",
  "Minute 30",
  "30分時点"
 ],
 "Compare all spaces": [
  "전체 공간 비교",
  "Compare all spaces",
  "全室を比較"
 ],
 "Requested": [
  "요청됨",
  "Requested",
  "依頼済み"
 ],
 "No request": [
  "요청 없음",
  "No request",
  "依頼なし"
 ],
 "No feedback": [
  "의견 없음",
  "No feedback",
  "回答なし"
 ],
 "pending": [
  "대기 중",
  "pending",
  "対応待ち"
 ],
 "Compare simulated recovery": [
  "모의 복구 비교",
  "Compare simulated recovery",
  "復旧シミュレーションを比較"
 ],
 "Withdraw request": [
  "요청 철회",
  "Withdraw request",
  "依頼を取り消す"
 ],
 "Request ventilation": [
  "환기 요청",
  "Request ventilation",
  "換気を依頼"
 ],
 "Simulated follow-up": [
  "모의 후속 확인",
  "Simulated follow-up",
  "対応後のシミュレーション"
 ],
 "Scenario": [
  "시나리오",
  "Scenario",
  "シナリオ"
 ],
 "Checking": [
  "점검 중",
  "Checking",
  "点検中"
 ],
 "New check-in": [
  "새 의견 등록",
  "New check-in",
  "新たに回答"
 ],
 "Your response is remembered per space until reload.": [
  "새로고침 전까지 공간별 응답을 기억합니다.",
  "Your response is remembered per space until reload.",
  "再読み込みまで場所ごとに回答を保持します。"
 ],
 "Office · CO₂ trend": [
  "사무실 · CO₂ 추세",
  "Office · CO₂ trend",
  "オフィス · CO₂の推移"
 ],
 "Simulated CO₂ trend": [
  "모의 CO₂ 추세",
  "Simulated CO₂ trend",
  "CO₂の推定推移"
 ],
 "Saved locally": [
  "로컬에 저장됨",
  "Saved locally",
  "端末内に保存済み"
 ],
 "No personal details needed.": [
  "개인정보가 필요하지 않습니다.",
  "No personal details needed.",
  "個人情報は不要です。"
 ],
 "Remove feedback": [
  "의견 삭제",
  "Remove feedback",
  "回答を削除"
 ],
 "Save feedback": [
  "의견 저장",
  "Save feedback",
  "回答を保存"
 ],
 "Confirm the room review or cancel.": [
  "공간 점검을 확인하거나 취소하세요.",
  "Confirm the room review or cancel.",
  "室内の確認を完了するか、キャンセルしてください。"
 ],
 "Choose a comfort response first.": [
  "먼저 쾌적도 응답을 선택하세요.",
  "Choose a comfort response first.",
  "先に快適さを選択してください。"
 ],
 "Back to overview": [
  "개요로 돌아가기",
  "Back to overview",
  "概要に戻る"
 ],
 "Unresolved air handling faults": [
  "미해결 공조 장애",
  "Unresolved air handling faults",
  "未解決の空調障害"
 ],
 "Check one air handler": [
  "공조기 한 대 점검",
  "Check one air handler",
  "空調機を1台点検"
 ],
 "open faults": [
  "건 미해결 장애",
  "open faults",
  "件の未解決障害"
 ],
 "affected zones": [
  "개 영향 구역",
  "affected zones",
  "区画に影響"
 ],
 "excluded": [
  "개 제외",
  "excluded",
  "件除外"
 ],
 "open": [
  "건 미해결",
  "open",
  "件未解決"
 ],
 "matches": [
  "건 일치",
  "matches",
  "件該当"
 ],
 "No matching unit": [
  "일치하는 공조기가 없습니다",
  "No matching unit",
  "該当する空調機がありません"
 ],
 "Try A-AHU-01 or reset the search.": [
  "A-AHU-01을 입력하거나 검색을 초기화하세요.",
  "Try A-AHU-01 or reset the search.",
  "A-AHU-01を入力するか、検索をリセットしてください。"
 ],
 "Floors": [
  "층 범위",
  "Floors",
  "対象階"
 ],
 "zones": [
  "개 구역",
  "zones",
  "区画"
 ],
 "meeting": [
  "개 회의실",
  "meeting",
  "会議室"
 ],
 "current": [
  "개 유효",
  "current",
  "件有効"
 ],
 "stale": [
  "개 오래됨",
  "stale",
  "件期限切れ"
 ],
 "missing": [
  "개 결측",
  "missing",
  "件欠測"
 ],
 "Zone mean": [
  "구역 평균",
  "Zone mean",
  "区画平均"
 ],
 "Δ vs reduced": [
  "환기 저하 대비 차이",
  "Δ vs reduced",
  "換気低下時との差"
 ],
 "Roll back simulation": [
  "모의 조치 되돌리기",
  "Roll back simulation",
  "シミュレーションを元に戻す"
 ],
 "No open fault": [
  "미해결 장애 없음",
  "No open fault",
  "未解決の障害なし"
 ],
 "Await fresh readings": [
  "새 관측값 대기",
  "Await fresh readings",
  "新しい観測値待ち"
 ],
 "Confirm simulated check": [
  "모의 점검 확인",
  "Confirm simulated check",
  "模擬点検を確定"
 ],
 "Simulate recovery": [
  "복구 모의 실험",
  "Simulate recovery",
  "復旧をシミュレート"
 ],
 "Indoor PM₂.₅ (µg/m³). Both paths start at Before with identical outdoor data and indoor emissions. Run (2 ACH) and Paused (0.3 ACH) show one hour later. Effect = Run minus Paused. Negative means lower with restart. Times can differ by room.": [
  "실내 PM₂.₅(µg/m³). 두 경우 모두 조치 전 농도와 외기 자료, 실내 배출량이 같습니다. 가동(시간당 2회 환기)과 정지(시간당 0.3회 환기)는 1시간 뒤의 값입니다. 효과는 가동값에서 정지값을 뺀 값으로 음수이면 재가동 시 농도가 더 낮습니다. 시각은 공간마다 다를 수 있습니다.",
  "Indoor PM₂.₅ (µg/m³). Both paths start at Before with identical outdoor data and indoor emissions. Run (2 ACH) and Paused (0.3 ACH) show one hour later. Effect = Run minus Paused. Negative means lower with restart. Times can differ by room.",
  "室内PM₂.₅（µg/m³）。両条件で開始前の濃度、外気データ、室内排出量をそろえています。稼働（毎時2回換気）と停止（毎時0.3回換気）は1時間後の値です。効果は稼働時から停止時を引いた値で、負なら再起動時の濃度が低いことを示します。時刻は部屋によって異なります。"
 ],
 "For duplicate hours, the latest valid update timestamp wins. Conflicting values at the same latest timestamp are excluded from every scenario. The indoor model starts at 6 µg/m³. Each outdoor reading represents the preceding hour, held constant for a one-hour mass balance. The room is well mixed, with full outdoor penetration, no indoor sources and particle removal of 0.6/h. Changing air exchange recomputes the entire displayed window. The 24 slots end at the latest observation. Delay is measured from observation to the provider’s update timestamp, not first delivery. The 60-minute cutoff is a demo assumption. Simulate gaps removes 08:00 and assigns a 90-minute update lag to 16:00 on the saved day. Neither issue occurred in the original archive. No assessment of safety or actual building performance.": [
  "같은 시간대는 유효한 최신 갱신 기록을 우선하고 최신 시각이 같은데 값이 다르면 모든 시나리오에서 제외합니다. 실내 초기값은 6 µg/m³입니다. 외기 관측값은 직전 한 시간을 대표하며 한 시간 질량수지 계산 동안 일정하다고 봅니다. 실내 완전 혼합, 외기 입자 전량 유입, 실내 발생원 없음, 시간당 입자 제거율 0.6을 가정합니다. 환기 횟수를 바꾸면 표시 기간 전체를 다시 계산합니다. 최신 관측까지 24시간을 표시합니다. 지연은 관측부터 제공자의 갱신까지이며 최초 수신 시각을 쓰지 않습니다. 60분 기준은 데모용입니다. 결측·지연 모의는 저장 자료에서 08시를 지우고 16시의 갱신 지연을 90분으로 설정합니다. 원본에는 두 문제 모두 없습니다. 안전이나 실제 건물 성능을 평가하지 않습니다.",
  "For duplicate hours, the latest valid update timestamp wins. Conflicting values at the same latest timestamp are excluded from every scenario. The indoor model starts at 6 µg/m³. Each outdoor reading represents the preceding hour, held constant for a one-hour mass balance. The room is well mixed, with full outdoor penetration, no indoor sources and particle removal of 0.6/h. Changing air exchange recomputes the entire displayed window. The 24 slots end at the latest observation. Delay is measured from observation to the provider’s update timestamp, not first delivery. The 60-minute cutoff is a demo assumption. Simulate gaps removes 08:00 and assigns a 90-minute update lag to 16:00 on the saved day. Neither issue occurred in the original archive. No assessment of safety or actual building performance.",
  "同じ時間帯では有効な最新更新を優先し、最新時刻が同じで値が異なる場合は全シナリオから除外します。室内初期値は6 µg/m³です。外気観測値は直前1時間を代表し、1時間の物質収支計算中は一定とします。室内は完全混合、外気粒子は全量流入、室内発生源はなく、粒子除去率は毎時0.6と仮定します。換気回数を変えると表示期間全体を再計算します。最新観測までの24時間を表示します。遅延は観測から提供元の更新までで、初回受信時刻は使いません。60分の基準はデモ用です。欠測・遅延の再現では保存日の8時を削除し、16時の更新遅延を90分に設定します。元の記録にはどちらの問題もありません。安全性や実際の建物性能は評価しません。"
 ],
 "Synthetic only. No real permissions or equipment control. 100 floors · 1,800 zones · 75 air handlers. Readings older than 5 minutes or missing either pollutant are excluded. Each unit supplies six zones per floor across four floors. Each 100 m² zone has a 3 m ceiling. Counts and measurement ages are deterministic synthetic examples. Fresh observations are used as starting values. Means weight each included zone equally. A reduced unit supplies 0.3 air changes/h. Recovery assumes 3 air changes/h, constant occupancy, 0.005 L/s CO₂ per person and no new particle release. PM₂.₅ deposition is 0.01/min. These projections are not measured results or health ratings. Rollback restores the scenario state in this tab. Reload resets all actions.": [
  "합성 자료 전용이며 실제 권한이나 설비 제어는 없습니다. 100층 · 1,800구역 · 공조기 75대입니다. 5분이 지난 값이나 오염물질 하나라도 빠진 값은 제외합니다. 공조기 한 대는 4개 층에 걸쳐 층마다 6구역에 급기합니다. 구역당 면적은 100 m², 천장 높이는 3 m입니다. 인원과 관측 경과 시간은 고정 규칙으로 생성한 예시입니다. 최신 관측값을 초기값으로 쓰고 각 구역에 같은 가중치를 줍니다. 저하 시 시간당 0.3회 환기합니다. 복구 시 시간당 3회 환기, 일정한 인원, 1인당 CO₂ 발생량 0.005 L/s, 추가 입자 발생 없음으로 가정합니다. PM₂.₅ 침착률은 분당 0.01입니다. 예측은 실측이나 건강 평가가 아닙니다. 되돌리기는 이 탭의 시나리오 상태를 복원합니다. 새로고침하면 모든 조치가 초기화됩니다.",
  "Synthetic only. No real permissions or equipment control. 100 floors · 1,800 zones · 75 air handlers. Readings older than 5 minutes or missing either pollutant are excluded. Each unit supplies six zones per floor across four floors. Each 100 m² zone has a 3 m ceiling. Counts and measurement ages are deterministic synthetic examples. Fresh observations are used as starting values. Means weight each included zone equally. A reduced unit supplies 0.3 air changes/h. Recovery assumes 3 air changes/h, constant occupancy, 0.005 L/s CO₂ per person and no new particle release. PM₂.₅ deposition is 0.01/min. These projections are not measured results or health ratings. Rollback restores the scenario state in this tab. Reload resets all actions.",
  "合成データのみで、実際の権限や設備操作はありません。100フロア、1,800区画、空調機75台です。5分を超えた値や一方の汚染物質が欠測の記録は除外します。空調機1台が4フロアにわたり各階6区画に給気します。各区画は100 m²、天井高3 mです。人数と観測からの経過時間は固定規則による模擬例です。新しい観測を初期値とし、対象区画は等しい重みで平均します。低下時の換気は毎時0.3回です。復旧時は毎時3回換気、在室人数一定、1人当たりCO₂発生量0.005 L/s、粒子の追加発生なしと仮定します。PM₂.₅の沈着率は毎分0.01です。予測値は実測結果や健康評価ではありません。元に戻すとこのタブの状態を復元し、再読み込みで全操作をリセットします。"
 ],
 "Shading marks particle release from minute 10 to 35. The hood captures 75% of particles at the source. Ventilation dilutes both pollutants. The log samples every five minutes and stays fixed when you change the simulation. Late readings appear at their sample time only after receipt. Missing readings are never filled. Repeat deliveries are ignored. The chart header shows the newest sample by collection time. Notes compare the last available sample at confirmation with the first later sample received. Differences do not establish cause. No equipment connection or safety assessment.": [
  "음영은 10~35분 입자 발생 구간입니다. 후드는 발생원에서 입자의 75%를 포집하고 환기는 두 오염물질을 희석합니다. 기록은 5분마다 수집하며 모의 조건을 바꿔도 유지됩니다. 지연 기록은 수신한 뒤 원래 관측 시각에 표시합니다. 결측은 채우지 않고 중복 수신은 무시합니다. 그래프 상단에는 관측 시각 기준 최신값이 표시됩니다. 메모는 확인 당시 마지막으로 이용 가능한 기록과 이후 처음 수신한 후속 기록을 비교합니다. 차이만으로 원인을 확인할 수 없습니다. 설비 연결이나 안전 평가는 하지 않습니다.",
  "Shading marks particle release from minute 10 to 35. The hood captures 75% of particles at the source. Ventilation dilutes both pollutants. The log samples every five minutes and stays fixed when you change the simulation. Late readings appear at their sample time only after receipt. Missing readings are never filled. Repeat deliveries are ignored. The chart header shows the newest sample by collection time. Notes compare the last available sample at confirmation with the first later sample received. Differences do not establish cause. No equipment connection or safety assessment.",
  "網掛けは10～35分の粒子発生期間です。フードは発生源で粒子の75%を捕集し、換気は両汚染物質を希釈します。記録は5分ごとで模擬条件を変更しても変わりません。遅延記録は受信後に元の観測時刻に表示します。欠測は補完せず重複受信は無視します。グラフ上部には観測時刻が最新の値を表示します。メモでは確認時の最後の記録とその後最初に受信した後続記録を比較します。差だけで原因は特定できません。設備接続や安全評価は行いません。"
 ],
 "Any missing, delayed or unknown update puts the simulated mode on hold and resets confirmation. Restart after consecutive normal hourly slots. Count both directions, excluding the initial state. Wait counts only normal slots spent confirming. Intermittent loss also removes 10:00 and 12:00 from Simulate gaps. These are retrospective data-quality decisions, separate from the fixed-ACH model. No physical fan commands or safety judgments.": [
  "갱신이 누락·지연되거나 시각을 알 수 없으면 모의 가동을 보류하고 확인 횟수를 초기화합니다. 시간별 정상 관측이 연속되면 재개합니다. 초기 상태를 제외하고 양방향 전환을 셉니다. 대기는 정상 관측을 확인하며 기다린 시간만 셉니다. 간헐적 누락은 결측·지연 모의에서 10시와 12시를 추가로 제거합니다. 고정 환기 횟수 모형과 별도로 자료 품질을 사후 평가합니다. 실제 팬을 제어하거나 안전을 판정하지 않습니다.",
  "Any missing, delayed or unknown update puts the simulated mode on hold and resets confirmation. Restart after consecutive normal hourly slots. Count both directions, excluding the initial state. Wait counts only normal slots spent confirming. Intermittent loss also removes 10:00 and 12:00 from Simulate gaps. These are retrospective data-quality decisions, separate from the fixed-ACH model. No physical fan commands or safety judgments.",
  "更新の欠落・遅延や時刻不明があれば模擬運転を保留し、確認回数をリセットします。正常な時間別観測が続くと再開します。初期状態を除いて両方向の切替を数え、待機は正常観測の確認中だけを集計します。断続的な欠測では欠測・遅延の例からさらに10時と12時を除きます。固定換気回数モデルとは別にデータ品質を事後評価します。実際のファン操作や安全判定は行いません。"
 ],
 "From replay start, Office and Meeting lose their fan at +4 h until +6 h. Meeting also loses its branch at +5 h until +9 h in the combined case. Studio has independent equipment. All share the outdoor record and confirmation rule. Other panels exclude these faults.": [
  "재생 시작 4~6시간 후 사무실과 회의실의 팬이 멈춥니다. 복합 장애에서는 5~9시간 후 회의실 지선도 차단됩니다. 스튜디오는 독립 설비를 사용합니다. 외기 기록과 확인 규칙은 모두 같습니다. 다른 화면에는 이 장애를 적용하지 않습니다.",
  "From replay start, Office and Meeting lose their fan at +4 h until +6 h. Meeting also loses its branch at +5 h until +9 h in the combined case. Studio has independent equipment. All share the outdoor record and confirmation rule. Other panels exclude these faults.",
  "再生開始から4～6時間後にオフィスと会議室のファンが停止します。複合障害では5～9時間後に会議室の分岐も停止します。スタジオは独立設備です。外気記録と確認条件は全室共通です。他のパネルにはこの障害を適用しません。"
 ],
 "Starts counts restarts after a pause. Avoided counts completed brief runs skipped versus immediate restart. All normal hours spent waiting count, including a pending wait. A dash means no confirmed avoidance yet. No costs or equipment wear are estimated.": [
  "기동은 정지 후 다시 가동한 횟수입니다. 억제는 즉시 재개 시 발생했을 짧은 가동을 피한 횟수로, 종료가 확인된 구간만 셉니다. 대기시간에는 아직 대기 중인 정상 관측 시간도 포함합니다. 대시는 확인된 억제 사례가 없다는 뜻입니다. 비용과 설비 마모는 추정하지 않습니다.",
  "Starts counts restarts after a pause. Avoided counts completed brief runs skipped versus immediate restart. All normal hours spent waiting count, including a pending wait. A dash means no confirmed avoidance yet. No costs or equipment wear are estimated.",
  "起動は停止後の再起動回数です。回避は即時再開なら生じた短時間の稼働を避けた回数で、終了した区間だけを数えます。待機時間には現在待機中の正常観測時間も含めます。横線は回避がまだ確認されていないことを示します。費用や設備の摩耗は推定しません。"
 ],
 "공기질": [
  "공기질",
  "Air quality",
  "空気質"
 ],
 "공기질 / 가상 체험": [
  "공기질 / 가상 체험",
  "Air quality / Interactive simulation",
  "空気質 / 模擬体験"
 ],
 "공기질 모의 시각화": [
  "공기질 모의 시각화",
  "Air quality simulation",
  "空気質シミュレーション"
 ],
 "가상 체험": [
  "가상 체험",
  "Interactive simulation",
  "模擬体験"
 ],
 "후드를 5분 늦게 켜면 어떻게 될까요?": [
  "후드를 5분 늦게 켜면 어떻게 될까요?",
  "What happens if the hood starts five minutes late?",
  "フードの起動が5分遅れるとどうなる？"
 ],
 "싱가포르 NEA · 실외 PM₂.₅": [
  "싱가포르 NEA · 실외 PM₂.₅",
  "Singapore NEA · Outdoor PM₂.₅",
  "シンガポールNEA · 外気PM₂.₅"
 ],
 "실외 1시간 평균 · 실내 모의실험의 입력으로 사용하지 않습니다.": [
  "실외 1시간 평균 · 실내 모의실험의 입력으로 사용하지 않습니다.",
  "Hourly outdoor average · Not used as input to the indoor simulation.",
  "外気の1時間平均 · 室内シミュレーションの入力には使用しません。"
 ],
 "이전": [
  "이전",
  "Previous",
  "前へ"
 ],
 "조리 전 보기": [
  "조리 전 보기",
  "Before cooking",
  "調理前を見る"
 ],
 "자동 시연": [
  "자동 시연",
  "Auto demo",
  "自動デモ"
 ],
 "외부 자료": [
  "외부 자료",
  "External data",
  "外部データ"
 ],
 "원본 출처 ↗": [
  "원본 출처 ↗",
  "Original source ↗",
  "出典 ↗"
 ],
 "다시 확인": [
  "다시 확인",
  "Check again",
  "再確認"
 ],
 "2D 분석": [
  "2D 분석",
  "2D analysis",
  "2D分析"
 ],
 "3D 공간": [
  "3D 공간",
  "3D space",
  "3D空間"
 ],
 "회전 ↻": [
  "회전 ↻",
  "Rotate ↻",
  "回転 ↻"
 ],
 "모의 3D": [
  "모의 3D",
  "3D simulation",
  "3Dシミュレーション"
 ],
 "드래그 회전 · 방 선택": [
  "드래그 회전 · 방 선택",
  "Drag to rotate · Select a room",
  "ドラッグで回転 · 部屋を選択"
 ],
 "가상 공간 · 좌우로 회전": [
  "가상 공간 · 좌우로 회전",
  "Virtual space · Rotate left or right",
  "仮想空間 · 左右に回転"
 ],
 "3D 모의 공간": [
  "3D 모의 공간",
  "Simulated 3D space",
  "3D模擬空間"
 ],
 "주황 · 입자 농도 표현 청록 · 환기 실제 기류 해석 아님": [
  "주황 · 입자 농도 표현 청록 · 환기 실제 기류 해석 아님",
  "Orange · Particles   Teal · Ventilation   Illustrative airflow only",
  "オレンジ · 粒子濃度　青緑 · 換気　実際の気流解析ではありません"
 ],
 "미상": [
  "미상",
  "Unknown",
  "不明"
 ],
 "층 선택": [
  "층 선택",
  "Select floor",
  "階を選択"
 ],
 "5분 지연": [
  "5분 지연",
  "5 min delay",
  "5分遅延"
 ],
 "즉시 가동": [
  "즉시 가동",
  "Start immediately",
  "即時起動"
 ],
 "환기 중단": [
  "환기 중단",
  "Stop ventilation",
  "換気停止"
 ],
 "다시 보기": [
  "다시 보기",
  "Replay",
  "もう一度見る"
 ],
 "가이드": [
  "가이드",
  "Guide",
  "ガイド"
 ],
 "조리 직전부터 15분까지 두 조건을 비교합니다.": [
  "조리 직전부터 15분까지 두 조건을 비교합니다.",
  "Compare both settings from just before cooking through minute 15.",
  "調理直前から15分までの2条件を比較します。"
 ],
 "시연 정지": [
  "시연 정지",
  "Stop demo",
  "デモを停止"
 ],
 "직접 체험": [
  "직접 체험",
  "Try it yourself",
  "自分で試す"
 ],
 "조건이 바뀌었습니다. 현재 결과를 확인하거나 안내를 다시 시작하세요.": [
  "조건이 바뀌었습니다. 현재 결과를 확인하거나 안내를 다시 시작하세요.",
  "Settings changed. Review the results or restart the guide.",
  "条件が変わりました。結果を確認するかガイドを再開してください。"
 ],
 "다시 시작": [
  "다시 시작",
  "Restart",
  "最初から"
 ],
 "원본 보기": [
  "원본 보기",
  "View source",
  "原資料を見る"
 ],
 "AirGradient 실내 관측": [
  "AirGradient 실내 관측",
  "AirGradient indoor observations",
  "AirGradient 室内観測"
 ],
 "· 최근 공개 표본의 중앙값은 소스에 포함된 reference.py로 확인할 수 있습니다.": [
  "· 최근 공개 표본의 중앙값은 소스에 포함된 reference.py로 확인할 수 있습니다.",
  "· Use the included reference.py to check the median of recent public samples.",
  "· 最近の公開サンプルの中央値は同梱のreference.pyで確認できます。"
 ],
 "외부 조회 시 브라우저에서 싱가포르 NEA 공개 API에 연결합니다.": [
  "외부 조회 시 브라우저에서 싱가포르 NEA 공개 API에 연결합니다.",
  "Fetching external data connects your browser to Singapore NEA’s public API.",
  "外部データ取得時にブラウザからシンガポールNEAの公開APIに接続します。"
 ],
 "실외 관측 조회": [
  "실외 관측 조회",
  "Fetch outdoor readings",
  "外気観測値を取得"
 ],
 "조회 중": [
  "조회 중",
  "Fetching",
  "取得中"
 ],
 "북부": [
  "북부",
  "North",
  "北部"
 ],
 "동부": [
  "동부",
  "East",
  "東部"
 ],
 "중부": [
  "중부",
  "Central",
  "中部"
 ],
 "서부": [
  "서부",
  "West",
  "西部"
 ],
 "남부": [
  "남부",
  "South",
  "南部"
 ],
 "이전 관측": [
  "이전 관측",
  "Older observation",
  "過去の観測"
 ],
 "관측 수신": [
  "관측 수신",
  "Readings received",
  "観測値を受信"
 ],
 "관측": [
  "관측",
  "Observed",
  "観測"
 ],
 "수신": [
  "수신",
  "Received",
  "受信"
 ],
 "수신 실패": [
  "수신 실패",
  "Failed to receive data",
  "受信失敗"
 ],
 "실내 표본 조회": [
  "실내 표본 조회",
  "Fetch indoor samples",
  "室内サンプルを取得"
 ],
 "공개 일정 조회": [
  "공개 일정 조회",
  "Fetch public schedule",
  "公開日程を取得"
 ],
 "모의 시작값으로 사용": [
  "모의 시작값으로 사용",
  "Use as initial value",
  "初期値として使用"
 ],
 "기본값으로 복원": [
  "기본값으로 복원",
  "Restore defaults",
  "既定値に戻す"
 ],
 "자료 수신 실패": [
  "자료 수신 실패",
  "Data retrieval failed",
  "データ取得失敗"
 ],
 "시간 이동": [
  "실험 경과 시간",
  "Elapsed simulation time",
  "シミュレーションの経過時間"
 ],
 "실험 시각(분)": [
  "실험 시각(분)",
  "Simulation time (min)",
  "実験時刻（分）"
 ],
 "후드 지연": [
  "후드 지연",
  "Hood delay",
  "フード遅延"
 ],
 "재생": [
  "재생",
  "Play",
  "再生"
 ],
 "정지": [
  "정지",
  "Stop",
  "停止"
 ],
 "가동": [
  "가동",
  "Running",
  "稼働"
 ],
 "후드 끄기": [
  "후드 끄기",
  "Turn hood off",
  "フードを止める"
 ],
 "후드 켜기": [
  "후드 켜기",
  "Turn hood on",
  "フードを動かす"
 ],
 "환기 끄기": [
  "환기 끄기",
  "Turn ventilation off",
  "換気を止める"
 ],
 "환기 켜기": [
  "환기 켜기",
  "Turn ventilation on",
  "換気を開始"
 ],
 "분 · PM₂.₅": [
  "분 · PM₂.₅",
  "min · PM₂.₅",
  "分 · PM₂.₅"
 ],
 "분 PM₂.₅": [
  "분 PM₂.₅",
  "min PM₂.₅",
  "分 PM₂.₅"
 ],
 "후드": [
  "후드",
  "Hood",
  "フード"
 ],
 "환기": [
  "환기",
  "Ventilation",
  "換気"
 ],
 "관측 중앙값으로 시작한 모의 예측 ·": [
  "관측 중앙값으로 시작한 모의 예측 ·",
  "Simulation initialized from the observed median ·",
  "観測中央値を初期値とした試算 ·"
 ],
 "KST 기준.": [
  "KST 기준.",
  "Times in KST.",
  "韓国標準時。"
 ],
 "조리실": [
  "조리실",
  "Kitchen",
  "調理室"
 ],
 "사무실": [
  "사무실",
  "Office",
  "オフィス"
 ],
 "공장": [
  "공장",
  "Factory",
  "工場"
 ],
 "학교 조리실": [
  "학교 조리실",
  "School kitchen",
  "学校給食室"
 ],
 "입자 발생 중": [
  "입자 발생 중",
  "Particles being released",
  "粒子発生中"
 ],
 "발생 전": [
  "발생 전",
  "Before release",
  "発生前"
 ],
 "발생 종료": [
  "발생 종료",
  "Release ended",
  "発生終了"
 ],
 "후드 가동": [
  "후드 가동",
  "Hood running",
  "フード稼働"
 ],
 "후드 대기": [
  "후드 대기",
  "Hood on standby",
  "フード待機"
 ],
 "후드 꺼짐": [
  "후드 꺼짐",
  "Hood off",
  "フード停止"
 ],
 "환기 켜짐": [
  "환기 켜짐",
  "Ventilation on",
  "換気中"
 ],
 "환기 가동": [
  "환기 가동",
  "Ventilation running",
  "換気運転中"
 ],
 "환기 정지": [
  "환기 정지",
  "Ventilation off",
  "換気停止"
 ],
 "기본 환기만": [
  "기본 환기만",
  "Background ventilation only",
  "基本換気のみ"
 ],
 ". 60분 피크는 즉시 가동 시": [
  ". 60분 피크는 즉시 가동 시",
  ". 60-minute peak with immediate startup",
  "。60分間のピークは即時起動で"
 ],
 ", 선택 조건에서": [
  ", 선택 조건에서",
  ", with selected settings",
  "、選択条件で"
 ],
 "µg/m³입니다. 아래 기본 그래프는 원래 초기값과 즉시 가동 조건을 따릅니다.": [
  "µg/m³입니다. 아래 기본 그래프는 원래 초기값과 즉시 가동 조건을 따릅니다.",
  "µg/m³. The chart below uses the original initial values and immediate startup.",
  "µg/m³です。下のグラフは元の初期値と即時起動条件を使用します。"
 ],
 "발생 10–35분 · 입자 표현은 개념도": [
  "발생 10–35분 · 입자 표현은 개념도",
  "Release 10–35 min · Illustrative particles",
  "発生10～35分 · 粒子は模式表示"
 ],
 "선택 조건": [
  "선택 조건",
  "Selected settings",
  "選択条件"
 ],
 "60분 예측": [
  "60분 예측",
  "60-minute forecast",
  "60分予測"
 ],
 "발생 전입니다. 10분부터 입자가 발생합니다. 5분 지연을 눌러 조리 중 농도를 확인하세요.": [
  "발생 전입니다. 10분부터 입자가 발생합니다. 5분 지연을 눌러 조리 중 농도를 확인하세요.",
  "Release starts at minute 10. Select 5 min delay to see concentrations during cooking.",
  "粒子は10分から発生します。「5分遅延」で調理中の濃度を確認してください。"
 ],
 "발생 후 5분 동안 후드가 늦게 켜집니다. 현재 농도를 기억하고 즉시 가동과 비교해 보세요.": [
  "발생 후 5분 동안 후드가 늦게 켜집니다. 현재 농도를 기억하고 즉시 가동과 비교해 보세요.",
  "The hood starts five minutes after release begins. Compare this concentration with immediate startup.",
  "発生開始から5分後にフードが起動します。今の濃度を即時起動時と比べてください。"
 ],
 "같은 시각에 후드를 즉시 켰을 때의 농도와 비교하세요. 2D 분석에서 두 선이 겹칩니다.": [
  "같은 시각에 후드를 즉시 켰을 때의 농도와 비교하세요. 2D 분석에서 두 선이 겹칩니다.",
  "Compare the same moment with immediate startup. The two lines overlap in 2D analysis.",
  "同じ時刻の即時起動時の濃度と比較してください。2D分析では2本の線が重なります。"
 ],
 "발생이 끝나도 입자는 남습니다. 환기 켜기를 눌러 회복 속도를 비교해 보세요.": [
  "발생이 끝나도 입자는 남습니다. 환기 켜기를 눌러 회복 속도를 비교해 보세요.",
  "Particles remain after release ends. Turn ventilation on to compare recovery rates.",
  "発生終了後も粒子は残ります。換気を開始して回復速度を比べてください。"
 ],
 "BIM 층": [
  "BIM 층",
  "BIM floor",
  "BIM階"
 ],
 "BIM 공간": [
  "BIM 공간",
  "BIM space",
  "BIM空間"
 ],
 "전체 4개 층": [
  "전체 4개 층",
  "All four floors",
  "全4フロア"
 ],
 "공간 확대": [
  "공간 확대",
  "Zoom into room",
  "部屋を拡大"
 ],
 "층 전체": [
  "층 전체",
  "Entire floor",
  "フロア全体"
 ],
 "초기 시점": [
  "초기 시점",
  "Reset view",
  "初期視点"
 ],
 "실제 IFC 경계 · 선택 공간에 실험값을 대입한 예시입니다. 현장 실측이나 기류 해석이 아닙니다.": [
  "실제 IFC 경계 · 선택 공간에 실험값을 대입한 예시입니다. 현장 실측이나 기류 해석이 아닙니다.",
  "Actual IFC boundaries · Example simulation values applied to the selected room. No on-site measurements or airflow analysis.",
  "実際のIFC境界 · 選択した部屋に実験値を当てはめた例です。現地実測や気流解析ではありません。"
 ],
 "명 추정": [
  "명 추정",
  "estimated occupants",
  "人と推定"
 ],
 "가상 층의 추정값 ·": [
  "가상 층의 추정값 ·",
  "Simulated floor estimate ·",
  "仮想フロアの推定値 ·"
 ],
 "현장 확인 필요": [
  "현장 확인 필요",
  "On-site check needed",
  "現地確認が必要"
 ],
 "단일 공간 배치 가정": [
  "단일 공간 배치 가정",
  "Assuming one room",
  "単一室への配置を仮定"
 ],
 "0명 추정 · 공실 확인 필요": [
  "0명 추정 · 공실 확인 필요",
  "Estimated 0 occupants · Verify vacancy",
  "推定0人 · 空室確認が必要"
 ],
 "Latest and Daily are overlapping queries to one provider. This snapshot shows only candidates for the selected hour.": [
  "최신·일별 조회에는 같은 제공자의 자료가 겹칩니다. 선택한 시간의 후보만 표시합니다.",
  "Latest and Daily are overlapping queries to one provider. This snapshot shows only candidates for the selected hour.",
  "最新取得と日別取得には同じ提供元の重複があります。選択時間の候補だけを表示します。"
 ],
 "× Missing · D Update over 60 min · ? Unknown timing · ! Conflicting values": [
  "× 결측 · D 갱신 60분 초과 · ? 시각 미상 · ! 값 충돌",
  "× Missing · D Update over 60 min · ? Unknown timing · ! Conflicting values",
  "× 欠測 · D 更新60分超 · ? 時刻不明 · ! 値の不一致"
 ],
 "Max h is the longest uninterrupted wait on normal readings. The shaded row is the selected rule.": [
  "최장은 정상 관측 중 가장 긴 연속 대기시간입니다. 선택한 규칙은 음영으로 표시합니다.",
  "Max h is the longest uninterrupted wait on normal readings. The shaded row is the selected rule.",
  "最長は正常観測中の最長連続待機時間です。網掛けは選択中の条件です。"
 ],
 "Each trial counts one uncertain hour as normal for restart only. Ranked by extra Run hours. No PM₂.₅ values are filled in. Trials overlap and cannot be added.": [
  "불확실한 한 시간만 재개 판단에서 정상으로 간주하고 추가 가동시간 순으로 표시합니다. PM₂.₅는 보간하지 않습니다. 효과가 겹치므로 합산할 수 없습니다.",
  "Each trial counts one uncertain hour as normal for restart only. Ranked by extra Run hours. No PM₂.₅ values are filled in. Trials overlap and cannot be added.",
  "不確かな1時間だけを再開判定で正常とみなし、追加稼働時間順に表示します。PM₂.₅は補完しません。効果が重なるため合算できません。"
 ],
 "Top 1 sample · Bottom selected rule · ● Run × Hold · Wait": [
  "위 1회 관측 · 아래 선택 규칙 · ● 가동 × 보류 · 대기",
  "Top 1 sample · Bottom selected rule · ● Run × Hold · Wait",
  "上段は観測1回、下段は選択条件 · ● 稼働 × 保留 · 待機"
 ],
 "Restart workload · hours per avoided start": [
  "재가동 부담 · 억제 1회당 대기시간",
  "Restart workload · hours per avoided start",
  "再起動の負担 · 回避1回当たりの待機時間"
 ],
 "Simulated restart workload through cursor": [
  "선택 시점까지의 모의 재가동 부담",
  "Simulated restart workload through cursor",
  "選択時点までの再起動負担の試算"
 ],
 "No changes between consecutive hours yet.": [
  "아직 연속된 시간 사이에 상태 변화가 없습니다.",
  "No changes between consecutive hours yet.",
  "隣接する時間帯での変化はまだありません。"
 ],
 "Hourly simulated mode changes": [
  "시간별 모의 상태 전환",
  "Hourly simulated mode changes",
  "時間ごとの模擬状態の変化"
 ],
 "SGT": [
  "SGT",
  "SGT",
  "SGT"
 ],
 "Arrows show changes since the previous hour. A single state stayed unchanged. Hold ↔ Wait keeps ventilation paused and adds no switch.": [
  "화살표는 직전 시간 대비 변화입니다. 상태가 하나면 변화가 없습니다. 보류 ↔ 대기는 계속 정지 상태여서 전환 횟수에 포함하지 않습니다.",
  "Arrows show changes since the previous hour. A single state stayed unchanged. Hold ↔ Wait keeps ventilation paused and adds no switch.",
  "矢印は前の時間からの変化を示します。状態が1つなら変化なしです。保留 ↔ 待機では停止が続くため切替回数に含めません。"
 ],
 "Normal hours held back": [
  "정상 관측 후 대기한 시간",
  "Normal hours held back",
  "正常観測後の待機時間"
 ],
 "Jump to an hour when only the immediate rule would run. SGT through the cursor.": [
  "즉시 재개 규칙에서만 가동하는 시각으로 이동합니다. 선택 시점까지 싱가포르 시간으로 표시합니다.",
  "Jump to an hour when only the immediate rule would run. SGT through the cursor.",
  "即時再開の場合だけ稼働する時刻に移動します。選択時点までをシンガポール時間で表示します。"
 ],
 "Waiting hours": [
  "대기 시간대",
  "Waiting hours",
  "待機時間帯"
 ],
 "Synthetic indoor particle inspection order": [
  "모의 실내 입자 농도 점검 순위",
  "Synthetic indoor particle inspection order",
  "室内粒子濃度の模擬点検順位"
 ],
 "Δ PM₂.₅": [
  "Δ PM₂.₅",
  "Δ PM₂.₅",
  "Δ PM₂.₅"
 ],
 "Simulated excess over continuous ventilation (µg/m³). Review hours at +3 or more, longest current streak first. Missing or unreliable hours break streaks. This scenario marker is not a safety limit.": [
  "연속 환기 대비 모의 초과 농도(µg/m³)입니다. +3 이상인 시간이 연속으로 가장 긴 공간부터 점검합니다. 결측이나 신뢰하기 어려운 관측은 연속 기록을 끊습니다. 안전 기준이 아닌 실험용 지표입니다.",
  "Simulated excess over continuous ventilation (µg/m³). Review hours at +3 or more, longest current streak first. Missing or unreliable hours break streaks. This scenario marker is not a safety limit.",
  "連続換気に対する推定超過濃度（µg/m³）です。+3以上の状態が長く続く部屋から確認します。欠測や信頼性の低い観測で連続時間をリセットします。実験用の目安であり、安全基準ではありません。"
 ],
 "Synthetic room recovery": [
  "공간별 모의 복구",
  "Synthetic room recovery",
  "各室の復旧シミュレーション"
 ],
 "Restart effect · matched one-hour comparison": [
  "재가동 효과 · 동일 조건 1시간 비교",
  "Restart effect · matched one-hour comparison",
  "再起動の効果 · 同一条件での1時間比較"
 ],
 "Simulated indoor PM2.5 at latest restart": [
  "최근 재가동 시 실내 PM2.5 모의 농도",
  "Simulated indoor PM2.5 at latest restart",
  "直近の再起動時の室内PM2.5推定濃度"
 ],
 "Simulated PM₂.₅ target (µg/m³)": [
  "모의 PM₂.₅ 목표 농도(µg/m³)",
  "Simulated PM₂.₅ target (µg/m³)",
  "PM₂.₅の模擬目標濃度（µg/m³）"
 ],
 "Time to first modeled target after latest restart": [
  "최근 재가동 후 모의 목표 최초 도달시간",
  "Time to first modeled target after latest restart",
  "直近の再起動から模擬目標への初回到達までの時間"
 ],
 "Start SGT": [
  "기동 시각(SGT)",
  "Start SGT",
  "起動時刻（SGT）"
 ],
 "First endpoint ≤ target": [
  "최초 목표 이하 시점",
  "First endpoint ≤ target",
  "初めて目標以下となる時点"
 ],
 "Latest simulated restart, even if a later hold is open. Checks stop at the cursor, a data gap or interruption. First attainment does not imply sustained recovery. Illustrative targets only.": [
  "이후 다시 보류됐어도 최근 모의 재가동을 기준으로 합니다. 선택 시점, 자료 공백 또는 중단 시 확인을 멈춥니다. 최초 도달만으로 회복 유지를 판단할 수 없습니다. 목표는 예시입니다.",
  "Latest simulated restart, even if a later hold is open. Checks stop at the cursor, a data gap or interruption. First attainment does not imply sustained recovery. Illustrative targets only.",
  "その後に保留が続いても直近の模擬再起動を基準にします。選択時点、記録の空白、または中断で確認を終えます。初回到達だけで回復の持続は判断できません。目標は例示です。"
 ],
 "Simulated restart follow-up in SGT": [
  "모의 재가동 후속 확인(싱가포르 시간)",
  "Simulated restart follow-up in SGT",
  "模擬再起動の事後確認（シンガポール時間）"
 ],
 "Check the flagged observation first. Run confirmed requires one more hourly Run after the simulated restart. This checks data continuity only. Fan operation is not measured.": [
  "표시된 관측값부터 점검하세요. 모의 재가동 다음 시간에도 가동 상태여야 유지가 확인됩니다. 자료의 연속성만 확인하며 실제 팬 작동은 측정하지 않습니다.",
  "Check the flagged observation first. Run confirmed requires one more hourly Run after the simulated restart. This checks data continuity only. Fan operation is not measured.",
  "まず印の付いた観測値を確認してください。模擬再起動の次の時間も稼働していれば継続確認となります。データの連続性のみを確認し、実機の運転は測定しません。"
 ],
 "Modeled indoor PM₂.₅ through cursor · µg/m³": [
  "선택 시점까지의 실내 PM₂.₅ 모의 농도 · µg/m³",
  "Modeled indoor PM₂.₅ through cursor · µg/m³",
  "選択時点までの室内PM₂.₅推定濃度 · µg/m³"
 ],
 "ACH": [
  "ACH",
  "ACH",
  "ACH"
 ],
 "Outdoor data · National Environment Agency, Singapore ·": [
  "외기 자료 · 싱가포르 환경청 ·",
  "Outdoor data · National Environment Agency, Singapore ·",
  "外気データ · シンガポール国家環境庁 ·"
 ],
 "PM₂.₅ via data.gov.sg": [
  "data.gov.sg 제공 PM₂.₅",
  "PM₂.₅ via data.gov.sg",
  "data.gov.sg 提供のPM₂.₅"
 ],
 "· Accessed": [
  "· 조회일",
  "· Accessed",
  "· 参照日"
 ],
 "Singapore Open Data Licence v1.0": [
  "싱가포르 공공데이터 라이선스 v1.0",
  "Singapore Open Data Licence v1.0",
  "シンガポールオープンデータライセンス v1.0"
 ],
 "Fetch latest requests public regional values only. No automatic polling. Play advances through downloaded or saved hours. All times are Singapore time (UTC+8).": [
  "최신 조회는 공개 지역별 값만 요청합니다. 자동 반복 조회는 없습니다. 재생하면 내려받거나 저장한 기록을 시간순으로 보여 줍니다. 모든 시각은 싱가포르 시간(UTC+8)입니다.",
  "Fetch latest requests public regional values only. No automatic polling. Play advances through downloaded or saved hours. All times are Singapore time (UTC+8).",
  "最新取得では地域別の公開値だけを取得します。自動更新はありません。再生すると取得済みまたは保存済みの記録を時間順に表示します。すべてシンガポール時間（UTC+8）です。"
 ],
 "Local synthetic JSON only · Counts affect simulated CO₂. The preset log stays fixed.": [
  "로컬 합성 JSON 전용 · 인원은 모의 CO₂에 반영되며 기존 기록은 그대로 유지됩니다.",
  "Local synthetic JSON only · Counts affect simulated CO₂. The preset log stays fixed.",
  "ローカルの合成JSON専用 · 人数はCO₂の試算に反映し、既定の記録は変更しません。"
 ],
 "Blue band · CO₂ lower and upper bounds with 0 and 40 people in unknown blocks": [
  "파란 띠 · 재실 미상 구간을 0명과 40명으로 가정한 CO₂ 하한과 상한",
  "Blue band · CO₂ lower and upper bounds with 0 and 40 people in unknown blocks",
  "青い帯 · 在室人数不明の区間を0人と40人としたCO₂の下限と上限"
 ],
 "60-minute simulation · selected pair shaded": [
  "60분 모의 실험 · 선택 조합은 음영 표시",
  "60-minute simulation · selected pair shaded",
  "60分間のシミュレーション · 選択した組み合わせを網掛け表示"
 ],
 "CO₂ in ppm · PM₂.₅ in µg/m³ · Integral in concentration × minutes · Low / high use 0 / 40 for unknowns.": [
  "CO₂ 단위 ppm · PM₂.₅ 단위 µg/m³ · 누적값은 농도 × 분 · 재실 미상은 하한 0명, 상한 40명으로 계산합니다.",
  "CO₂ in ppm · PM₂.₅ in µg/m³ · Integral in concentration × minutes · Low / high use 0 / 40 for unknowns.",
  "CO₂はppm、PM₂.₅はµg/m³、積分値は濃度×分です。在室人数不明時は下限0人、上限40人で計算します。"
 ],
 "Peak gap = upper peak minus lower peak. We rank unknown blocks by the mean gap reduction if one count is learned, weighting 0–40 equally. Ties share priority. The hood affects particles only.": [
  "최고 농도 차이는 상한 최고값에서 하한 최고값을 뺀 값입니다. 미상 구간 한 곳의 인원이 확인될 때 평균 차이가 많이 줄어드는 순서입니다. 0~40명에 같은 가중치를 주며 동률은 같은 순위입니다. 후드는 입자에만 영향을 줍니다.",
  "Peak gap = upper peak minus lower peak. We rank unknown blocks by the mean gap reduction if one count is learned, weighting 0–40 equally. Ties share priority. The hood affects particles only.",
  "ピーク差は上限の最大値から下限の最大値を引いた値です。人数不明の1区間が判明した場合の平均縮小幅で順位を付けます。0～40人を等しく重み付けし、同点は同順位です。フードは粒子だけに作用します。"
 ],
 "Recovery is additional time after minute 60 to reach 10% of peak excess above background (420 ppm, 6 µg/m³). Sources stop and air exchange stays fixed. Zero means already reached. Recovery times describe each run separately.": [
  "회복은 60분 이후 배경 농도(420 ppm, 6 µg/m³)를 초과한 양이 최대 초과량의 10%까지 줄어드는 데 걸리는 추가 시간입니다. 발생은 멈추고 환기 횟수는 유지합니다. 0은 이미 도달한 상태입니다. 각 실험의 회복 시간을 따로 계산합니다.",
  "Recovery is additional time after minute 60 to reach 10% of peak excess above background (420 ppm, 6 µg/m³). Sources stop and air exchange stays fixed. Zero means already reached. Recovery times describe each run separately.",
  "回復は60分経過後、背景濃度（420 ppm、6 µg/m³）を超える分が最大超過量の10%に下がるまでの追加時間です。発生は止まり、換気回数は一定です。0は到達済みを意味します。試行ごとに回復時間を求めます。"
 ],
 "µg·min/m³": [
  "µg·min/m³",
  "µg·min/m³",
  "µg·min/m³"
 ],
 "Synthetic PM₂.₅ only. Capture jumps from 0 to 75% at startup. The 60-minute integral includes background and represents room concentration over time, not personal dose. This comparison leaves the replay, hood switch and CSV unchanged.": [
  "합성 PM₂.₅만 사용합니다. 후드 기동 시 포집률은 0에서 75%로 바뀝니다. 60분 누적값은 배경 농도를 포함한 실내 농도의 시간 적분이며 개인 노출량을 뜻하지 않습니다. 이 비교는 재생, 후드 스위치, CSV를 변경하지 않습니다.",
  "Synthetic PM₂.₅ only. Capture jumps from 0 to 75% at startup. The 60-minute integral includes background and represents room concentration over time, not personal dose. This comparison leaves the replay, hood switch and CSV unchanged.",
  "合成PM₂.₅のみ使用します。起動時に捕集率は0から75%になります。60分積分値は背景を含む室内濃度の時間積分で、個人の曝露量ではありません。記録再生、フード設定、CSVは変更しません。"
 ],
 "Sample time and arrival in minutes · Hood off, ventilation on": [
  "관측·수신 시각(분) · 후드 꺼짐, 환기 켜짐",
  "Sample time and arrival in minutes · Hood off, ventilation on",
  "観測・受信時刻（分） · フード停止、換気運転"
 ],
 "ppm": [
  "ppm",
  "ppm",
  "ppm"
 ],
 "30-minute synthetic exercise · Local to this tab. No sensors, messages or device commands.": [
  "30분 모의 훈련 · 이 탭 전용입니다. 실제 센서 연결, 메시지 전송, 장치 제어는 없습니다.",
  "30-minute synthetic exercise · Local to this tab. No sensors, messages or device commands.",
  "30分間の模擬訓練 · このタブ内のみです。センサー接続、メッセージ送信、機器操作はありません。"
 ],
 "Separate exercise using preset occupancy and hood capture. Comfort is self-reported. Concentrations are simulated, with no health rating. Reload clears requests.": [
  "기본 재실 인원과 후드 포집률을 사용한 별도 훈련입니다. 쾌적도는 직접 응답하며 농도는 모의값입니다. 건강 등급은 제공하지 않습니다. 새로고침하면 요청이 지워집니다.",
  "Separate exercise using preset occupancy and hood capture. Comfort is self-reported. Concentrations are simulated, with no health rating. Reload clears requests.",
  "既定の在室人数とフード捕集率による別の訓練です。快適さは自己申告、濃度は模擬値です。健康評価は行いません。再読み込みで依頼は消去されます。"
 ],
 "Compare simulated air quality with a fixed synthetic log. No live sensor data.": [
  "모의 공기질과 고정된 합성 기록을 비교합니다. 실시간 센서 자료는 사용하지 않습니다.",
  "Compare simulated air quality with a fixed synthetic log. No live sensor data.",
  "空気質の試算と固定の模擬記録を比較します。リアルタイムのセンサーデータは使用しません。"
 ],
 "Normal": [
  "정상",
  "Normal",
  "正常"
 ],
 "Missing": [
  "결측",
  "Missing",
  "欠測"
 ],
 "Stale": [
  "유효시간 초과",
  "Stale",
  "期限切れ"
 ],
 "Current": [
  "최신",
  "Current",
  "最新"
 ],
 "Conflict": [
  "값 충돌",
  "Conflict",
  "値の不一致"
 ],
 "Unknown": [
  "미상",
  "Unknown",
  "不明"
 ],
 "Delayed": [
  "갱신 지연",
  "Delayed",
  "更新遅延"
 ],
 "Simulated": [
  "모의",
  "Simulated",
  "模擬"
 ],
 "Superseded": [
  "최신 기록으로 대체됨",
  "Superseded",
  "新しい記録に更新済み"
 ],
 "Accepted": [
  "채택",
  "Accepted",
  "採用"
 ],
 "Saved": [
  "저장됨",
  "Saved",
  "保存済み"
 ],
 "Excluded": [
  "제외",
  "Excluded",
  "除外"
 ],
 "Hold": [
  "보류",
  "Hold",
  "保留"
 ],
 "Wait": [
  "대기",
  "Wait",
  "待機"
 ],
 "History gap": [
  "기록 공백",
  "History gap",
  "記録の空白"
 ],
 "Run confirmed": [
  "가동 유지 확인",
  "Run confirmed",
  "稼働継続を確認"
 ],
 "Interrupted again": [
  "재중단",
  "Interrupted again",
  "再停止"
 ],
 "On hold": [
  "보류 중",
  "On hold",
  "保留中"
 ],
 "Follow-up pending": [
  "후속 확인 대기",
  "Follow-up pending",
  "事後確認待ち"
 ],
 "Confirming": [
  "확인 중",
  "Confirming",
  "確認中"
 ],
 "No restart": [
  "재가동 없음",
  "No restart",
  "再起動なし"
 ],
 "Data gap": [
  "자료 공백",
  "Data gap",
  "データの空白"
 ],
 "Already met · 0 h": [
  "이미 도달 · 0시간",
  "Already met · 0 h",
  "到達済み · 0時間"
 ],
 "Interrupted": [
  "중단됨",
  "Interrupted",
  "中断"
 ],
 "Met ·": [
  "도달 ·",
  "Met ·",
  "到達 ·"
 ],
 "Not reached ·": [
  "미도달 ·",
  "Not reached ·",
  "未到達 ·"
 ],
 "h checked": [
  "시간 확인",
  "h checked",
  "時間確認済み"
 ],
 "Fan": [
  "팬",
  "Fan",
  "ファン"
 ],
 "Branch": [
  "지선",
  "Branch",
  "分岐"
 ],
 "No hold": [
  "보류 없음",
  "No hold",
  "保留なし"
 ],
 "Fan + Branch": [
  "팬 + 지선",
  "Fan + Branch",
  "ファン＋分岐"
 ],
 "Invalid API response": [
  "API 응답이 올바르지 않습니다",
  "Invalid API response",
  "API応答が不正です"
 ],
 "Invalid timestamp": [
  "시각이 올바르지 않습니다",
  "Invalid timestamp",
  "時刻が正しくありません"
 ],
 "Baseline saved in this tab. Fetch again to compare.": [
  "이 탭에 기준 자료를 저장했습니다. 다시 조회해 비교하세요.",
  "Baseline saved in this tab. Fetch again to compare.",
  "このタブに基準データを保存しました。再取得すると比較できます。"
 ],
 "hrs with different modes ·": [
  "시간 상태 불일치 ·",
  "hrs with different modes ·",
  "時間で状態が異なります ·"
 ],
 "normal hours to restart. Both runs start in Run before the first shared hour.": [
  "시간 연속 정상일 때 재개합니다. 두 경우 모두 첫 공통 시간 직전 가동 상태로 시작합니다.",
  "normal hours to restart. Both runs start in Run before the first shared hour.",
  "時間連続で正常なら再開します。両条件とも最初の共通時間の直前は稼働中とします。"
 ],
 "Simulated Run ·": [
  "모의 가동 ·",
  "Simulated Run ·",
  "模擬稼働 ·"
 ],
 "h gained ·": [
  "시간 증가 ·",
  "h gained ·",
  "時間増 ·"
 ],
 "h lost · net": [
  "시간 감소 · 순변화",
  "h lost · net",
  "時間減 · 差し引き"
 ],
 "h. Hold ↔ Wait only ·": [
  "시간. 보류 ↔ 대기만 ·",
  "h. Hold ↔ Wait only ·",
  "時間。保留 ↔ 待機のみ ·"
 ],
 "Inspect longest Run loss ·": [
  "최장 가동 손실 구간 점검 ·",
  "Inspect longest Run loss ·",
  "最長の稼働損失区間を確認 ·"
 ],
 "h from": [
  "시간 · 시작",
  "h from",
  "時間 · 開始"
 ],
 "changed of": [
  "개 변경 / 전체",
  "changed of",
  "件変更 / 全"
 ],
 "shared hours since": [
  "개 공통 시간대 · 기준",
  "shared hours since",
  "共通時間帯 · 基準"
 ],
 "new slots": [
  "개 신규 시간대",
  "new slots",
  "件の新しい時間帯"
 ],
 "No shared hours with the previous snapshot.": [
  "직전 조회와 겹치는 시간대가 없습니다.",
  "No shared hours with the previous snapshot.",
  "前回の記録と重なる時間帯がありません。"
 ],
 "Follow-on": [
  "후속 영향",
  "Follow-on",
  "後続への影響"
 ],
 "· Same mode": [
  "· 동일 상태",
  "· Same mode",
  "· 同じ状態"
 ],
 "↳ Inspect reset at": [
  "↳ 초기화 시점 확인",
  "↳ Inspect reset at",
  "↳ リセット時刻を確認"
 ],
 "Saved observations": [
  "저장된 관측 기록",
  "Saved observations",
  "保存済み観測記録"
 ],
 "Step": [
  "한 단계 진행",
  "Step",
  "1ステップ進む"
 ],
 "No later wait in this snapshot.": [
  "이 기록에 이후 대기 구간이 없습니다.",
  "No later wait in this snapshot.",
  "この記録に後続の待機時間はありません。"
 ],
 "No waiting hours so far.": [
  "현재까지 대기 구간이 없습니다.",
  "No waiting hours so far.",
  "ここまで待機時間はありません。"
 ],
 "Outdoor": [
  "외기",
  "Outdoor",
  "外気"
 ],
 "Indoor": [
  "실내",
  "Indoor",
  "室内"
 ],
 "reset the count. Immediate: run. Selected: wait (": [
  "관측으로 횟수 초기화. 즉시 재개는 가동, 선택 규칙은 대기 (",
  "reset the count. Immediate: run. Selected: wait (",
  "で確認回数をリセット。即時再開は稼働、選択条件は待機（"
 ],
 "Both rules run.": [
  "두 규칙 모두 가동합니다.",
  "Both rules run.",
  "両条件とも稼働します。"
 ],
 "No interruption so far.": [
  "현재까지 중단이 없습니다.",
  "No interruption so far.",
  "ここまで停止はありません。"
 ],
 "Confirmed": [
  "확인 완료",
  "Confirmed",
  "確認済み"
 ],
 "consecutive normal hours at": [
  "시간 연속 정상 · 확인 시각",
  "consecutive normal hours at",
  "時間連続で正常 · 確認時刻"
 ],
 "Simulated Run +": [
  "모의 가동 +",
  "Simulated Run +",
  "模擬稼働 +"
 ],
 "h through cursor · current state": [
  "시간(선택 시점까지) · 현재 상태",
  "h through cursor · current state",
  "時間（選択時点まで） · 現在の状態"
 ],
 "No uncertain hours through the cursor.": [
  "선택 시점까지 불확실한 시간대가 없습니다.",
  "No uncertain hours through the cursor.",
  "選択時点まで不確かな時間帯はありません。"
 ],
 "No valid observations through the cursor. Verification ranking unavailable.": [
  "선택 시점까지 유효한 관측이 없어 점검 순위를 산정할 수 없습니다.",
  "No valid observations through the cursor. Verification ranking unavailable.",
  "選択時点まで有効な観測がないため確認順位を算出できません。"
 ],
 "Mode changes through cursor ·": [
  "선택 시점까지의 상태 전환 ·",
  "Mode changes through cursor ·",
  "選択時点までの状態変化 ·"
 ],
 "hours": [
  "시간",
  "hours",
  "時間"
 ],
 "samples": [
  "회 관측",
  "samples",
  "回観測"
 ],
 "sample rule": [
  "회 확인 규칙",
  "sample rule",
  "回確認の条件"
 ],
 "of 3 paused ·": [
  "개 중단 / 총 3개 ·",
  "of 3 paused ·",
  "室停止 / 全3室 ·"
 ],
 "No restart in latest incident": [
  "최근 장애 이후 재가동 없음",
  "No restart in latest incident",
  "直近の障害後に再起動なし"
 ],
 "Missing adjacent data": [
  "인접 시각 자료 없음",
  "Missing adjacent data",
  "隣接する時間のデータなし"
 ],
 "Check outdoor data first · ranking unavailable": [
  "외기 자료부터 확인하세요 · 순위 산정 불가",
  "Check outdoor data first · ranking unavailable",
  "先に外気データを確認 · 順位算出不可"
 ],
 "Inspect first ·": [
  "우선 점검 ·",
  "Inspect first ·",
  "優先点検 ·"
 ],
 "No active deviations": [
  "현재 기준 초과 없음",
  "No active deviations",
  "現在の超過なし"
 ],
 "Restart follow-up ·": [
  "재가동 후 확인 ·",
  "Restart follow-up ·",
  "再起動後の確認 ·"
 ],
 "No hold observed": [
  "보류 기록 없음",
  "No hold observed",
  "保留記録なし"
 ],
 "Inspect latest avoided restart ·": [
  "최근 재가동 억제 사례 확인 ·",
  "Inspect latest avoided restart ·",
  "直近の再起動回避を確認 ·"
 ],
 "Immediate ran from": [
  "즉시 재개 가동 시작",
  "Immediate ran from",
  "即時再開の稼働開始"
 ],
 ". Selected stayed paused.": [
  ". 선택 규칙은 정지를 유지했습니다.",
  ". Selected stayed paused.",
  "。選択条件では停止を維持しました。"
 ],
 "fewer transitions ·": [
  "회 전환 감소 ·",
  "fewer transitions ·",
  "回切替減 ·"
 ],
 "extra normal hours held through": [
  "시간 추가 대기 · 기준 시각",
  "extra normal hours held through",
  "時間の追加待機 · 集計時刻"
 ],
 "Reading history ·": [
  "관측 이력 ·",
  "Reading history ·",
  "観測履歴 ·"
 ],
 "candidate ·": [
  "개 후보 ·",
  "candidate ·",
  "件の候補 ·"
 ],
 "candidates ·": [
  "개 후보 ·",
  "candidates ·",
  "件の候補 ·"
 ],
 "No usable value for this hour. No zero substituted.": [
  "이 시간에 쓸 수 있는 값이 없습니다. 0으로 대체하지 않았습니다.",
  "No usable value for this hour. No zero substituted.",
  "この時間に利用できる値はありません。0では補完していません。"
 ],
 "Newest updates disagree. All values withheld until the conflict clears.": [
  "최신 갱신값이 일치하지 않습니다. 충돌이 해소될 때까지 모든 값을 제외합니다.",
  "Newest updates disagree. All values withheld until the conflict clears.",
  "最新の更新値が一致しません。解消まで全値を除外します。"
 ],
 "Update time is absent or earlier than collection. Excluded.": [
  "갱신 시각이 없거나 관측보다 빨라 제외했습니다.",
  "Update time is absent or earlier than collection. Excluded.",
  "更新時刻がないか観測より早いため除外しました。"
 ],
 "Update lag exceeds 60 minutes. Excluded.": [
  "갱신 지연이 60분을 초과해 제외했습니다.",
  "Update lag exceeds 60 minutes. Excluded.",
  "更新遅延が60分を超えたため除外しました。"
 ],
 "Newest valid update within 60 minutes. Identical repeats count once.": [
  "60분 이내 최신 유효 갱신입니다. 같은 기록은 한 번만 셉니다.",
  "Newest valid update within 60 minutes. Identical repeats count once.",
  "60分以内の最新の有効な更新です。同一記録は1回だけ数えます。"
 ],
 "· Update +": [
  "· 갱신 +",
  "· Update +",
  "· 更新 +"
 ],
 "· Indoor Δ": [
  "· 실내 변화량",
  "· Indoor Δ",
  "· 室内変化量"
 ],
 "· Starts at 6": [
  "· 초기값 6",
  "· Starts at 6",
  "· 初期値6"
 ],
 "· Excluded from every scenario": [
  "· 모든 시나리오에서 제외",
  "· Excluded from every scenario",
  "· 全シナリオから除外"
 ],
 "hours compared": [
  "시간 비교",
  "hours compared",
  "時間を比較"
 ],
 "hourly slots · Last observation": [
  "개 시간대 · 최종 관측",
  "hourly slots · Last observation",
  "時間帯 · 最終観測"
 ],
 "SGT · Retrieved": [
  "SGT · 조회",
  "SGT · Retrieved",
  "SGT · 取得"
 ],
 "Latest": [
  "최신",
  "Latest",
  "最新"
 ],
 "Daily": [
  "일별",
  "Daily",
  "日別"
 ],
 "Fetching public readings… Showing": [
  "공개 관측 조회 중… 현재 표시 자료",
  "Fetching public readings… Showing",
  "公開観測値を取得中… 表示中のデータ"
 ],
 "API snapshot": [
  "API 조회 기록",
  "API snapshot",
  "API取得記録"
 ],
 "Fetch failed · Still showing": [
  "조회 실패 · 기존 표시 유지",
  "Fetch failed · Still showing",
  "取得失敗 · 表示を維持"
 ],
 "Saved observations · SIMULATED intermittent loss": [
  "저장된 관측 · 간헐적 누락 모의",
  "Saved observations · SIMULATED intermittent loss",
  "保存済み観測 · 断続的欠測の再現"
 ],
 "Saved observations · SIMULATED gap and delay": [
  "저장된 관측 · 결측·지연 모의",
  "Saved observations · SIMULATED gap and delay",
  "保存済み観測 · 欠測・遅延の再現"
 ],
 "Invalid hood delay": [
  "후드 지연 시간이 올바르지 않습니다",
  "Invalid hood delay",
  "フード遅延時間が正しくありません"
 ],
 "Invalid synthetic occupancy window": [
  "합성 재실 구간이 올바르지 않습니다",
  "Invalid synthetic occupancy window",
  "模擬在室区間が正しくありません"
 ],
 "Rejected. Expected a synthetic occupancy-window-v1 JSON file up to 16 KiB. Current input unchanged.": [
  "파일을 거부했습니다. 16 KiB 이하의 합성 occupancy-window-v1 JSON이 필요합니다. 기존 입력은 유지됩니다.",
  "Rejected. Expected a synthetic occupancy-window-v1 JSON file up to 16 KiB. Current input unchanged.",
  "読み込みを拒否しました。16 KiB以下の合成occupancy-window-v1 JSONが必要です。現在の入力は保持されます。"
 ],
 "Export JSON": [
  "JSON 내보내기",
  "Export JSON",
  "JSON出力"
 ],
 "· 15 min blocks ·": [
  "· 15분 구간 ·",
  "· 15 min blocks ·",
  "· 15分区間 ·"
 ],
 "Unknown (0–40)": [
  "미상(0~40명)",
  "Unknown (0–40)",
  "不明（0～40人）"
 ],
 "Preset occupancy ·": [
  "기본 재실 인원 ·",
  "Preset occupancy ·",
  "既定の在室人数 ·"
 ],
 "people": [
  "명",
  "people",
  "人"
 ],
 "Received": [
  "수신",
  "Received",
  "受信"
 ],
 "Pending": [
  "수신 대기",
  "Pending",
  "受信待ち"
 ],
 "Late": [
  "지연",
  "Late",
  "遅延"
 ],
 "On time": [
  "정시",
  "On time",
  "定刻"
 ],
 "· Repeats": [
  "· 중복",
  "· Repeats",
  "· 重複"
 ],
 "Last two received samples by collection time ·": [
  "관측 시각 기준 최근 수신 기록 2건 ·",
  "Last two received samples by collection time ·",
  "観測時刻順で直近の受信記録2件 ·"
 ],
 "On": [
  "켜짐",
  "On",
  "オン"
 ],
 "Off": [
  "꺼짐",
  "Off",
  "オフ"
 ],
 "Off / Off": [
  "꺼짐 / 꺼짐",
  "Off / Off",
  "オフ / オフ"
 ],
 "Off / On": [
  "꺼짐 / 켜짐",
  "Off / On",
  "オフ / オン"
 ],
 "On / Off": [
  "켜짐 / 꺼짐",
  "On / Off",
  "オン / オフ"
 ],
 "On / On": [
  "켜짐 / 켜짐",
  "On / On",
  "オン / オン"
 ],
 "Vent": [
  "환기",
  "Vent",
  "換気"
 ],
 "· Either hood setting · CO₂ peak gap": [
  "· 후드 설정 공통 · CO₂ 최고 농도 차이",
  "· Either hood setting · CO₂ peak gap",
  "· フード設定共通 · CO₂ピーク差"
 ],
 "Observe": [
  "추가 관측",
  "Observe",
  "追加観測"
 ],
 "· Mean gap reduction": [
  "· 평균 차이 감소량",
  "· Mean gap reduction",
  "· 平均縮小幅"
 ],
 "No single observation narrows the peak gap.": [
  "한 번의 추가 관측으로 최고 농도 차이가 줄어들지 않습니다.",
  "No single observation narrows the peak gap.",
  "1回の追加観測ではピーク差は縮まりません。"
 ],
 "· Same occupancy and release (minutes 10–35) · Both runs use a hood.": [
  "· 재실 인원과 발생 조건 동일(10~35분) · 두 경우 모두 후드 사용",
  "· Same occupancy and release (minutes 10–35) · Both runs use a hood.",
  "· 在室人数と発生条件は同一（10～35分） · 両方ともフード使用"
 ],
 "10 · Immediate": [
  "10분 · 즉시 가동",
  "10 · Immediate",
  "10分 · 即時起動"
 ],
 "· Selected": [
  "· 선택 조건",
  "· Selected",
  "· 選択条件"
 ],
 "Change": [
  "변화량",
  "Change",
  "変化量"
 ],
 "No record anomalies at this time.": [
  "이 시점에는 기록 이상이 없습니다.",
  "No record anomalies at this time.",
  "この時点では記録の異常はありません。"
 ],
 "Received at": [
  "수신 시점",
  "Received at",
  "受信時刻"
 ],
 "min late": [
  "분 지연",
  "min late",
  "分遅延"
 ],
 "Awaiting arrival. No reading available.": [
  "수신 대기 중입니다. 관측값이 없습니다.",
  "Awaiting arrival. No reading available.",
  "受信待ちのため観測値はありません。"
 ],
 "Missing sample. No value substituted.": [
  "결측입니다. 대체값을 넣지 않았습니다.",
  "Missing sample. No value substituted.",
  "欠測です。代替値は使っていません。"
 ],
 "No baseline available": [
  "기준값 없음",
  "No baseline available",
  "基準値なし"
 ],
 "Reference": [
  "기준값",
  "Reference",
  "基準値"
 ],
 "min · No later sample received yet": [
  "분 · 후속 관측은 아직 수신되지 않았습니다",
  "min · No later sample received yet",
  "分 · 後続観測はまだ受信していません"
 ],
 "late (arrived": [
  "지연(수신",
  "late (arrived",
  "遅延（受信"
 ],
 "′ duplicate at": [
  "분 기록 중복 수신",
  "′ duplicate at",
  "分の記録を重複受信"
 ],
 "′ ignored": [
  "분 무시",
  "′ ignored",
  "分を無視"
 ],
 "Time in minutes": [
  "시간(분)",
  "Time in minutes",
  "時間（分）"
 ],
 "′ action note": [
  "분 조치 메모",
  "′ action note",
  "分の対応メモ"
 ],
 "Sample at": [
  "관측 시점",
  "Sample at",
  "観測時刻"
 ],
 "air changes/h": [
  "회 환기/시간",
  "air changes/h",
  "回換気/時"
 ],
 "mg/min source": [
  "mg/분 발생",
  "mg/min source",
  "mg/分発生"
 ],
 "Ventilation on": [
  "환기 켜짐",
  "Ventilation on",
  "換気オン"
 ],
 "Ventilation off": [
  "환기 꺼짐",
  "Ventilation off",
  "換気オフ"
 ],
 "CO2 high": [
  "CO₂ 상한",
  "CO2 high",
  "CO₂上限"
 ],
 "CO2 low": [
  "CO₂ 하한",
  "CO2 low",
  "CO₂下限"
 ],
 "Now": [
  "현재",
  "Now",
  "現在"
 ],
 "What changes in 15 minutes if restored now?": [
  "지금 복구하면 15분 뒤에는?",
  "What changes in 15 minutes if restored now?",
  "今復旧すると15分後にどう変わる？"
 ],
 "Simulated with equal sources. A completed review does not confirm equipment recovery.": [
  "같은 오염원 조건에서 비교한 모의 농도입니다. 검토 완료는 설비 복구를 의미하지 않습니다.",
  "Simulated with equal sources. A completed review does not confirm equipment recovery.",
  "同じ発生源条件の模擬濃度です。確認完了は設備の復旧を意味しません。"
 ],
 "Find a unit to inspect": [
  "점검할 설비 찾기",
  "Find a unit to inspect",
  "点検する設備を検索"
 ],
 "Compare campus faults": [
  "건물 전체 장애 비교",
  "Compare campus faults",
  "施設全体の障害を比較"
 ],
 "View campus impact": [
  "건물 전체 영향 보기",
  "View campus impact",
  "施設全体への影響を見る"
 ],
 "Read-only": [
  "조회 전용",
  "Read-only",
  "閲覧専用"
 ],
 "Minutes 0 → 30 · CO₂ in ppm · PM₂.₅ in µg/m³. Review status is separate from modeled air conditions.": [
  "0분 → 30분 · CO₂(ppm) · PM₂.₅(µg/m³). 검토 상태와 모의 공기질은 별개입니다.",
  "Minutes 0 → 30 · CO₂ in ppm · PM₂.₅ in µg/m³. Review status is separate from modeled air conditions.",
  "0分 → 30分 · CO₂はppm、PM₂.₅はµg/m³。確認状況と模擬空気質は別です。"
 ],
 "Review complete": [
  "검토 완료",
  "Review complete",
  "確認完了"
 ],
 "Review undone. The request is pending.": [
  "검토를 취소해 다시 대기 중입니다.",
  "Review undone. The request is pending.",
  "確認を取り消しました。依頼は対応待ちです。"
 ],
 "Done": [
  "완료",
  "Done",
  "完了"
 ],
 "Open": [
  "미해결",
  "Open",
  "未対応"
 ],
 "Open reviews over time": [
  "미검토 요청 추이",
  "Open reviews over time",
  "未確認の依頼数の推移"
 ],
 "Three synthetic requests opened at 10′, 12′ and 18′. Factory reviewed at 30′.": [
  "10분, 12분, 18분에 접수된 모의 요청 중 공장은 30분에 검토했습니다.",
  "Three synthetic requests opened at 10′, 12′ and 18′. Factory reviewed at 30′.",
  "10分、12分、18分に模擬依頼を受け付け、工場は30分に確認しました。"
 ],
 "No request for this space.": [
  "이 공간에 요청이 없습니다.",
  "No request for this space.",
  "この場所の依頼はありません。"
 ],
 "air changes/h at": [
  "회/h · 시점",
  "air changes/h at",
  "回換気/時 · 時点"
 ],
 "Reduced at": [
  "환기 저하",
  "Reduced at",
  "換気低下"
 ],
 "Minutes 0–30 · Shading marks reduced ventilation from minute": [
  "0~30분 · 음영은 환기 저하 구간입니다. 시작 시점(분)",
  "Minutes 0–30 · Shading marks reduced ventilation from minute",
  "0～30分 · 網掛けは換気低下区間です。開始時刻（分）"
 ],
 "since": [
  "기준 시점",
  "since",
  "開始時点"
 ],
 "Ventilation requested": [
  "환기 요청함",
  "Ventilation requested",
  "換気依頼済み"
 ],
 "Restore": [
  "복구 환기량",
  "Restore",
  "復旧時の換気量"
 ],
 ". Same sources in both paths.": [
  ". 오염원 조건은 동일합니다.",
  ". Same sources in both paths.",
  "。発生源条件は同じです。"
 ],
 "CO₂ trend": [
  "CO₂ 추이",
  "CO₂ trend",
  "CO₂の推移"
 ],
 "min ·": [
  "분 ·",
  "min ·",
  "分 ·"
 ],
 "Check the selected room before finishing.": [
  "완료 전에 선택한 공간을 확인하세요.",
  "Check the selected room before finishing.",
  "完了前に選択した部屋を確認してください。"
 ],
 "Simulation complete. No device was changed.": [
  "모의 실험 완료. 실제 설비는 변경되지 않았습니다.",
  "Simulation complete. No device was changed.",
  "シミュレーション完了。実機は変更していません。"
 ],
 "Feedback removed.": [
  "의견을 삭제했습니다.",
  "Feedback removed.",
  "回答を削除しました。"
 ],
 "Ready for another check-in.": [
  "새 의견을 남겨 주세요.",
  "Ready for another check-in.",
  "新しい回答を入力できます。"
 ],
 "Request withdrawn.": [
  "요청을 철회했습니다.",
  "Request withdrawn.",
  "依頼を取り消しました。"
 ],
 "Saved in this demo only.": [
  "이 데모에만 저장했습니다.",
  "Saved in this demo only.",
  "このデモ内だけに保存しました。"
 ],
 "Check cancelled. Request still pending.": [
  "점검 취소. 요청은 대기 중입니다.",
  "Check cancelled. Request still pending.",
  "点検を中止しました。依頼は対応待ちです。"
 ],
 "Review recorded. Equipment unchanged.": [
  "점검을 기록했습니다. 실제 설비는 바뀌지 않습니다.",
  "Review recorded. Equipment unchanged.",
  "点検を記録しました。実機は変更していません。"
 ],
 "Saved locally. Open Manager to review.": [
  "로컬에 저장했습니다. 관리자 화면에서 확인하세요.",
  "Saved locally. Open Manager to review.",
  "ローカルに保存しました。管理者画面で確認してください。"
 ],
 "Pollutant": [
  "오염물질",
  "Pollutant",
  "汚染物質"
 ],
 "Snapshot": [
  "현재 관측값",
  "Snapshot",
  "現在の観測値"
 ],
 "Reduced · +15 min": [
  "환기 저하 · 15분 후",
  "Reduced · +15 min",
  "換気低下 · 15分後"
 ],
 "Normal · +15 min": [
  "정상 · 15분 후",
  "Normal · +15 min",
  "正常 · 15分後"
 ],
 "Recovered · +15 min": [
  "복구 · 15분 후",
  "Recovered · +15 min",
  "復旧 · 15分後"
 ],
 "Preview · +15 min": [
  "예측 · 15분 후",
  "Preview · +15 min",
  "予測 · 15分後"
 ],
 "No current readings. Comparison unavailable. Check data coverage.": [
  "최신 관측값이 없어 비교할 수 없습니다. 자료 수집 범위를 확인하세요.",
  "No current readings. Comparison unavailable. Check data coverage.",
  "最新の観測値がなく比較できません。データの取得範囲を確認してください。"
 ],
 "Prior state restored.": [
  "이전 상태로 복원했습니다.",
  "Prior state restored.",
  "前の状態に戻しました。"
 ],
 "Model updated only. No command sent.": [
  "모형만 갱신했습니다. 제어 명령은 보내지 않았습니다.",
  "Model updated only. No command sent.",
  "モデルのみ更新しました。制御指令は送信していません。"
 ],
 "Modeled recovery": [
  "모의 복구",
  "Modeled recovery",
  "復旧試算"
 ],
 "meeting room": [
  "회의실",
  "meeting room",
  "会議室"
 ],
 "workspace": [
  "업무 공간",
  "workspace",
  "執務室"
 ],
 "Same": [
  "동일",
  "Same",
  "同一"
 ],
 "zones · +15 min modeled": [
  "개 구역 · 15분 후 모의값",
  "zones · +15 min modeled",
  "区画 · 15分後の試算"
 ],
 "Explore all 100 floors": [
  "100개 층 전체 보기",
  "Explore all 100 floors",
  "全100フロアを見る"
 ],
 "Lab, Office, Gallery": [
  "실험실, 사무실, 전시실",
  "Lab, Office, Gallery",
  "実験室、オフィス、展示室"
 ],
 "Studio, Forum, Archive, Lab, Office, Gallery": [
  "스튜디오, 강당, 기록실, 실험실, 사무실, 전시실",
  "Studio, Forum, Archive, Lab, Office, Gallery",
  "スタジオ、ホール、資料室、実験室、オフィス、展示室"
 ],
 "Supply lost in Lab, Office, Gallery.": [
  "실험실, 사무실, 전시실 급기 중단.",
  "Supply lost in Lab, Office, Gallery.",
  "実験室、オフィス、展示室で給気停止。"
 ],
 "Ventilation on · Same occupancy and release (minutes 10–35) · Both runs use a hood.": [
  "환기 켜짐 · 재실 인원과 발생 조건 동일(10~35분) · 두 경우 모두 후드 사용",
  "Ventilation on · Same occupancy and release (minutes 10–35) · Both runs use a hood.",
  "換気オン · 在室人数と発生条件は同一（10～35分） · 両方ともフード使用"
 ],
 "Standby fan · Serving North": [
  "예비 팬 · 북측 급기 중",
  "Standby fan · Serving North",
  "予備ファン · 北側給気中"
 ],
 "Standby fan · Serving South": [
  "예비 팬 · 남측 급기 중",
  "Standby fan · Serving South",
  "予備ファン · 南側給気中"
 ],
 "Restart follow-up · No hold observed": [
  "재가동 후 확인 · 보류 기록 없음",
  "Restart follow-up · No hold observed",
  "再起動後の確認 · 保留記録なし"
 ],
 "조리실 · 입자 발생 중 · 후드 가동 · 환기 켜짐. 60분 피크는 즉시 가동 시 187.4, 선택 조건에서 305.7 µg/m³입니다. 아래 기본 그래프는 원래 초기값과 즉시 가동 조건을 따릅니다.": [
  "조리실 · 입자 발생 중 · 후드 가동 · 환기 켜짐. 60분 피크는 즉시 가동 시 187.4, 선택 조건에서 305.7 µg/m³입니다. 아래 기본 그래프는 원래 초기값과 즉시 가동 조건을 따릅니다.",
  "Kitchen · Particle release active · Hood and ventilation on. The 60-minute peak is 187.4 µg/m³ with immediate startup and 305.7 µg/m³ with the selected settings. The chart below uses the original initial values and immediate startup.",
  "調理室 · 粒子発生中 · フードと換気が稼働中。60分間のピークは即時起動で187.4、選択条件で305.7 µg/m³です。下のグラフは元の初期値と即時起動条件を使用します。"
 ],
 "Before · 30′": [
  "복구 직전 · 30분",
  "Before · 30′",
  "復旧直前 · 30分"
 ],
 "Reduced · 45′": [
  "저하 유지 · 45분",
  "Reduced · 45′",
  "換気低下継続 · 45分"
 ],
 "Restored · 45′": [
  "복구 · 45분",
  "Restored · 45′",
  "復旧 · 45分"
 ],
 "Last two received samples by collection time · 5–10 min · CO₂ 5.60 ppm/min · PM₂.₅ -0.02 µg/m³/min": [
  "관측 시각 기준 최근 수신 2건 · 5~10분 · CO₂ 5.60 ppm/분 · PM₂.₅ -0.02 µg/m³/분",
  "Last two received samples by collection time · 5–10 min · CO₂ 5.60 ppm/min · PM₂.₅ -0.02 µg/m³/min",
  "観測時刻順の直近2件 · 5～10分 · CO₂ 5.60 ppm/分 · PM₂.₅ -0.02 µg/m³/分"
 ],
 "24 hourly slots · Last observation 2026-12-20 23:00 SGT · Retrieved 2026-12-21": [
  "24시간대 · 최종 관측 2026-12-20 23:00 SGT · 조회일 2026-12-21",
  "24 hourly slots · Last observation 2026-12-20 23:00 SGT · Retrieved 2026-12-21",
  "24時間分 · 最終観測 2026-12-20 23:00 SGT · 取得日 2026-12-21"
 ],
 "0 fewer transitions · 0 extra normal hours held through 23:00 SGT": [
  "23:00 SGT까지 전환 감소 0회 · 정상 관측 중 추가 대기 0시간",
  "0 fewer transitions · 0 extra normal hours held through 23:00 SGT",
  "23:00 SGTまでの切替削減0回 · 正常観測中の追加待機0時間"
 ],
 "2026-12-20 23:00 SGT · Both rules run. No interruption so far.": [
  "2026-12-20 23:00 SGT · 두 규칙 모두 가동 중입니다. 현재까지 중단이 없습니다.",
  "2026-12-20 23:00 SGT · Both rules run. No interruption so far.",
  "2026-12-20 23:00 SGT · 両条件とも稼働中です。ここまで停止はありません。"
 ],
 "Received 3/4 · Late 0 · Pending 1 · Missing 0 · Repeats 0": [
  "수신 3/4 · 지연 0 · 대기 1 · 결측 0 · 중복 0",
  "Received 3/4 · Late 0 · Pending 1 · Missing 0 · Repeats 0",
  "受信 3/4 · 遅延 0 · 待機 1 · 欠測 0 · 重複 0"
 ],
 "3 offline · 32 affected · 2220 ppm max · 0.6750 kWh": [
  "급기 중단 3곳 · 영향 32명 · 최고 2220 ppm · 0.6750 kWh",
  "3 offline · 32 affected · 2220 ppm max · 0.6750 kWh",
  "給気停止3室 · 影響32人 · 最大2220 ppm · 0.6750 kWh"
 ],
 "Normal · Update +45.5 min · Indoor Δ +2.52 µg/m³": [
  "정상 · 갱신 +45.5분 · 실내 변화량 +2.52 µg/m³",
  "Normal · Update +45.5 min · Indoor Δ +2.52 µg/m³",
  "正常 · 更新 +45.5分 · 室内変化量 +2.52 µg/m³"
 ],
 "6 open faults · 144 affected zones · 39 excluded": [
  "미해결 장애 6건 · 영향 구역 144개 · 제외 39개",
  "6 open faults · 144 affected zones · 39 excluded",
  "未解決障害6件 · 影響144区画 · 除外39区画"
 ],
 "240 m³ · 5 air changes/h · 18 mg/min source": [
  "240 m³ · 시간당 5회 환기 · 발생량 18 mg/분",
  "240 m³ · 5 air changes/h · 18 mg/min source",
  "240 m³ · 毎時5回換気 · 発生量18 mg/分"
 ],
 "Reading history · 1 candidate · Normal": [
  "관측 이력 · 후보 1건 · 정상",
  "Reading history · 1 candidate · Normal",
  "観測履歴 · 候補1件 · 正常"
 ],
 "Mode changes through cursor · 0 hours": [
  "선택 시점까지 상태가 바뀐 시간대 0개",
  "Mode changes through cursor · 0 hours",
  "選択時点までに状態が変化した時間帯は0件"
 ],
 "0 of 3 paused · 2026-12-20 23:00 SGT": [
  "3곳 중 0곳 중단 · 2026-12-20 23:00 SGT",
  "0 of 3 paused · 2026-12-20 23:00 SGT",
  "3室中0室停止 · 2026-12-20 23:00 SGT"
 ],
 "A · 2 open / B · 2 open / C · 2 open": [
  "A · 미해결 2건 / B · 미해결 2건 / C · 미해결 2건",
  "A · 2 open / B · 2 open / C · 2 open",
  "A · 未解決2件 / B · 未解決2件 / C · 未解決2件"
 ],
 "Floors 1–4 · 24 zones · 8 meeting": [
  "1~4층 · 24구역 · 회의실 8개",
  "Floors 1–4 · 24 zones · 8 meeting",
  "1～4階 · 24区画 · 会議室8室"
 ],
 "21 current · 2 stale · 1 missing": [
  "유효 21개 · 유효시간 초과 2개 · 결측 1개",
  "21 current · 2 stale · 1 missing",
  "有効21件 · 期限切れ2件 · 欠測1件"
 ],
 "Same 21 zones · +15 min modeled": [
  "동일한 21구역 · 15분 후 예측",
  "Same 21 zones · +15 min modeled",
  "同じ21区画 · 15分後の試算"
 ],
 "Time in minutes · 15′ pending": [
  "시간(분) · 15분 기록 수신 대기",
  "Time in minutes · 15′ pending",
  "時間（分） · 15分の記録を受信待ち"
 ],
 "Preset occupancy · 8 people": [
  "기본 재실 인원 · 8명",
  "Preset occupancy · 8 people",
  "既定の在室人数 · 8人"
 ],
 "Sample at 10 min · 6 µg/m³": [
  "10분 관측 · 6 µg/m³",
  "Sample at 10 min · 6 µg/m³",
  "10分の観測 · 6 µg/m³"
 ],
 "Sample at 10 min · 491 ppm": [
  "10분 관측 · 491 ppm",
  "Sample at 10 min · 491 ppm",
  "10分の観測 · 491 ppm"
 ],
 "Instant transfer · 60 min": [
  "즉시 전환 · 60분",
  "Instant transfer · 60 min",
  "即時切替 · 60分"
 ],
 "24 of 24 hours compared": [
  "전체 24시간 중 24시간 비교",
  "24 of 24 hours compared",
  "24時間中24時間を比較"
 ],
 "17분 · PM₂.₅ 288.8 µg/m³": [
  "17분 · PM₂.₅ 288.8 µg/m³",
  "17 min · PM₂.₅ 288.8 µg/m³",
  "17分 · PM₂.₅ 288.8 µg/m³"
 ],
 "49.4㎡ · 후드 가동 · 환기 가동": [
  "49.4㎡ · 후드 가동 · 환기 가동",
  "49.4㎡ · Hood running · Ventilation running",
  "49.4㎡ · フード稼働 · 換気運転中"
 ],
 "10:00 Run confirmed": [
  "10:00 가동 유지 확인",
  "10:00 Run confirmed",
  "10:00 稼働継続を確認"
 ],
 "07:00 Run confirmed": [
  "07:00 가동 유지 확인",
  "07:00 Run confirmed",
  "07:00 稼働継続を確認"
 ],
 "Pending 15–17 min": [
  "15~17분 수신 대기",
  "Pending 15–17 min",
  "15～17分 受信待ち"
 ],
 "15 · Selected": [
  "15분 · 선택 조건",
  "15 · Selected",
  "15分 · 選択条件"
 ],
 "17 / 60 min": [
  "17 / 60분",
  "17 / 60 min",
  "17 / 60分"
 ],
 "75 matches": [
  "일치 75건",
  "75 matches",
  "75件該当"
 ],
 "Met · 1 h": [
  "도달 · 1시간",
  "Met · 1 h",
  "到達 · 1時間"
 ],
 "update. Both rules hold. Confirmation reset to 0/": [
  "갱신. 두 규칙 모두 보류. 확인 횟수 초기화 0/",
  "update. Both rules hold. Confirmation reset to 0/",
  "更新。両条件とも保留。確認回数をリセット 0/"
 ],
 "normal). Need": [
  "정상). 추가 필요 횟수",
  "normal). Need",
  "正常）。残り"
 ],
 "more.": [
  "회.",
  "more.",
  "回。"
 ],
 "Trend requires two samples.": [
  "추세를 보려면 관측값이 두 개 필요합니다.",
  "Trend requires two samples.",
  "推移の表示には観測値が2件必要です。"
 ],
 "· gap spanned": [
  "· 결측 구간 포함",
  "· gap spanned",
  "· 欠測区間を含む"
 ],
 "Vent on": [
  "환기 켜짐",
  "Vent on",
  "換気オン"
 ],
 "Vent off": [
  "환기 꺼짐",
  "Vent off",
  "換気オフ"
 ],
 "CO₂ ppm": [
  "CO₂ ppm",
  "CO₂ ppm",
  "CO₂ ppm"
 ],
 "PM₂.₅ µg/m³": [
  "PM₂.₅ µg/m³",
  "PM₂.₅ µg/m³",
  "PM₂.₅ µg/m³"
 ],
 "BIM 3D": [
  "BIM 3D",
  "BIM 3D",
  "BIM 3D"
 ],
 "PM2.5": [
  "PM2.5",
  "PM2.5",
  "PM2.5"
 ],
 "PM₂.₅": [
  "PM₂.₅",
  "PM₂.₅",
  "PM₂.₅"
 ],
 "CO₂": [
  "CO₂",
  "CO₂",
  "CO₂"
 ],
 "CO2": [
  "CO2",
  "CO2",
  "CO2"
 ],
 "TalTech · CC BY 4.0": [
  "TalTech · CC BY 4.0",
  "TalTech · CC BY 4.0",
  "TalTech · CC BY 4.0"
 ],
 "CC BY-SA 4.0": [
  "CC BY-SA 4.0",
  "CC BY-SA 4.0",
  "CC BY-SA 4.0"
 ],
 "분": [
  "분",
  "min",
  "分"
 ],
 "조리실 ·": [
  "조리실 ·",
  "Kitchen ·",
  "調理室 ·"
 ],
 "후드 정지": [
  "후드 정지",
  "Hood off",
  "フード停止"
 ],
 "· 수신": [
  "· 수신",
  "· Received",
  "· 受信"
 ],
 "· 환기": [
  "· 환기",
  "· Ventilation",
  "· 換気"
 ],
 "전체 공간 수치와 검토 이력": [
  "전체 공간 수치와 검토 이력",
  "All readings and review history",
  "全室の値と確認履歴"
 ],
 "검토가 남은 공간": [
  "검토가 남은 공간",
  "Spaces awaiting review",
  "確認待ちの部屋"
 ],
 "현재": [
  "현재",
  "Now",
  "現在"
 ],
 "분부터 환기 저하": [
  "분부터 환기 저하",
  "min · Ventilation reduced",
  "分から換気低下"
 ],
 "지금 복구하면 15분 뒤에는?": [
  "지금 복구하면 15분 뒤에는?",
  "What changes in 15 minutes if restored now?",
  "今復旧すると15分後にどう変わる？"
 ],
 "다음 점검 ·": [
  "다음 점검 ·",
  "Next check ·",
  "次の点検 ·"
 ],
 "남은 점검": [
  "남은 점검",
  "Remaining checks",
  "残りの点検"
 ],
 "이 공간 점검하기": [
  "이 공간 점검하기",
  "Check this space",
  "この場所を点検"
 ],
 "공간과 농도 추이를 확인했습니다": [
  "공간과 농도 추이를 확인했습니다",
  "I checked the space and concentration trends",
  "場所と濃度の推移を確認しました"
 ],
 "점검 되돌리기": [
  "점검 되돌리기",
  "Undo inspection",
  "点検を取り消す"
 ],
 "30분에 환기를 복구한다면?": [
  "30분에 환기를 복구한다면?",
  "What if ventilation resumes at 30 min?",
  "30分で換気を復旧すると？"
 ],
 "오염물질": [
  "오염물질",
  "Pollutant",
  "汚染物質"
 ],
 "경과 시간(분)": [
  "경과 시간(분)",
  "Elapsed minutes",
  "経過時間（分）"
 ],
 "환기 저하 유지": [
  "환기 저하 유지",
  "Reduced ventilation",
  "換気低下継続"
 ],
 "환기 복구": [
  "환기 복구",
  "Ventilation restored",
  "換気復旧"
 ],
 "감소": [
  "감소",
  "lower",
  "低下"
 ],
 "증가": [
  "증가",
  "higher",
  "上昇"
 ],
 "차이": [
  "차이",
  "difference",
  "差"
 ],
 "전체 공간 비교": [
  "전체 공간 비교",
  "Compare all spaces",
  "全室を比較"
 ],
 "분부터": [
  "분부터",
  "min onward",
  "分から"
 ],
 "공기질 관제실": [
  "공기질 관제실",
  "Control room",
  "中央監視室"
 ],
 "환기 현장 점검": [
  "환기 현장 점검",
  "Field inspection",
  "現場点検"
 ],
 "건물 공기질 요약": [
  "건물 공기질 요약",
  "Building overview",
  "建物の概要"
 ],
 "내 공간": [
  "내 공간",
  "My spaces",
  "利用する場所"
 ],
 "방문 공간 의견": [
  "방문 공간 의견",
  "Visitor feedback",
  "来訪者の感想"
 ],
 "모의 데이터": [
  "모의 데이터",
  "SYNTHETIC DATA ONLY",
  "合成データのみ"
 ],
 "모의 실험입니다. 실제 설비를 제어하거나 메시지를 보내지 않습니다.": [
  "모의 실험입니다. 실제 설비를 제어하거나 메시지를 보내지 않습니다.",
  "Synthetic demo · This tab only. No live devices or messages.",
  "模擬デモ · このタブ内のみで動作します。実機接続やメッセージ送信はありません。"
 ],
 "로그인이나 설치 없이 체험하세요. 응답은 이 탭에만 남습니다.": [
  "로그인이나 설치 없이 체험하세요. 응답은 이 탭에만 남습니다.",
  "Synthetic visit · No sign-in or installation. Your choice stays in this tab.",
  "模擬訪問 · ログインやインストールは不要です。選択内容はこのタブ内だけに残ります。"
 ],
 "인증 없는 모의 화면입니다. 새로고침하면 초기화됩니다.": [
  "인증 없는 모의 화면입니다. 새로고침하면 초기화됩니다.",
  "Simulated view only. No identity or access checks. Reload resets this exercise.",
  "模擬画面です。本人確認や権限確認は行いません。再読み込みでリセットされます。"
 ],
 "점검할 설비 찾기": [
  "점검할 설비 찾기",
  "Find a unit to inspect",
  "点検する設備を検索"
 ],
 "건물 전체 장애 비교": [
  "건물 전체 장애 비교",
  "Compare campus faults",
  "施設全体の障害を比較"
 ],
 "건물 전체 영향 보기": [
  "건물 전체 영향 보기",
  "View campus impact",
  "施設全体への影響を見る"
 ],
 "조회 전용": [
  "조회 전용",
  "Read-only",
  "閲覧専用"
 ],
 "건 미검토": [
  "건 미검토",
  "unresolved",
  "件未解決"
 ],
 "모두 검토함": [
  "모두 검토함",
  "All reviewed",
  "全件確認済み"
 ],
 "0분 → 30분 · CO₂ (ppm) · PM₂.₅ (µg/m³). 검토 완료는 공기질 회복을 뜻하지 않습니다.": [
  "0분 → 30분 · CO₂ (ppm) · PM₂.₅ (µg/m³). 검토 완료는 공기질 회복을 뜻하지 않습니다.",
  "Minutes 0 → 30 · CO₂ in ppm · PM₂.₅ in µg/m³. Review status is separate from modeled air conditions.",
  "0分 → 30分 · CO₂はppm、PM₂.₅はµg/m³。確認状況と模擬空気質は別です。"
 ],
 "공간": [
  "공간",
  "Space",
  "空間"
 ],
 "검토 완료": [
  "검토 완료",
  "Review complete",
  "確認完了"
 ],
 "검토함": [
  "검토함",
  "Reviewed",
  "確認済み"
 ],
 "검토를 취소해 다시 대기 중입니다.": [
  "검토를 취소해 다시 대기 중입니다.",
  "Review undone. The request is pending.",
  "確認を取り消しました。依頼は対応待ちです。"
 ],
 "검토": [
  "검토",
  "Review",
  "確認"
 ],
 "완료": [
  "완료",
  "Done",
  "完了"
 ],
 "미검토 요청 추이": [
  "미검토 요청 추이",
  "Open reviews over time",
  "未確認の依頼数の推移"
 ],
 "대기": [
  "대기",
  "Open",
  "未対応"
 ],
 "10분, 12분, 18분에 접수된 모의 요청 중 공장은 30분에 검토했습니다.": [
  "10분, 12분, 18분에 접수된 모의 요청 중 공장은 30분에 검토했습니다.",
  "Three synthetic requests opened at 10′, 12′ and 18′. Factory reviewed at 30′.",
  "10分、12分、18分に模擬依頼を受け付け、工場は30分に確認しました。"
 ],
 "요청함": [
  "요청함",
  "Requested",
  "依頼済み"
 ],
 "이 공간에 요청이 없습니다.": [
  "이 공간에 요청이 없습니다.",
  "No request for this space.",
  "この場所の依頼はありません。"
 ],
 "요청 없음": [
  "요청 없음",
  "No request",
  "依頼なし"
 ],
 "의견 없음": [
  "의견 없음",
  "No feedback",
  "回答なし"
 ],
 "30분 시점": [
  "30분 시점",
  "Minute 30",
  "30分時点"
 ],
 "회/h · 시점": [
  "회/h · 시점",
  "air changes/h at",
  "回換気/時 · 時点"
 ],
 "환기 저하": [
  "환기 저하",
  "Reduced at",
  "換気低下"
 ],
 "0~30분 · 음영은 환기 저하 구간입니다. 시작 시점(분)": [
  "0~30분 · 음영은 환기 저하 구간입니다. 시작 시점(분)",
  "Minutes 0–30 · Shading marks reduced ventilation from minute",
  "0～30分 · 網掛けは換気低下区間です。開始時刻（分）"
 ],
 "· 기준 시점": [
  "· 기준 시점",
  "since",
  "開始時点"
 ],
 "건 대기": [
  "건 대기",
  "pending",
  "対応待ち"
 ],
 "답답해요": [
  "답답해요",
  "Stuffy",
  "空気がこもる"
 ],
 "냄새가 나요": [
  "냄새가 나요",
  "Odor noticeable",
  "においが気になる"
 ],
 "쾌적해요": [
  "쾌적해요",
  "Comfortable",
  "快適"
 ],
 "잘 모르겠어요": [
  "잘 모르겠어요",
  "Unsure",
  "わからない"
 ],
 "환기 요청함": [
  "환기 요청함",
  "Ventilation requested",
  "換気依頼済み"
 ],
 "공간이 어떻게 느껴지나요?": [
  "공간이 어떻게 느껴지나요?",
  "How does this space feel?",
  "この場所の快適さはいかがですか？"
 ],
 "응답 선택": [
  "응답 선택",
  "Choose a response",
  "回答を選択"
 ],
 "공간과 변화 추이를 확인했습니다": [
  "공간과 변화 추이를 확인했습니다",
  "I reviewed this space and its trend",
  "この場所と推移を確認しました"
 ],
 "복구 결과 검토 완료": [
  "복구 결과 검토 완료",
  "Compare simulated recovery",
  "復旧シミュレーションを比較"
 ],
 "요청 철회": [
  "요청 철회",
  "Withdraw request",
  "依頼を取り消す"
 ],
 "환기 요청": [
  "환기 요청",
  "Request ventilation",
  "換気を依頼"
 ],
 "검토 되돌리기": [
  "검토 되돌리기",
  "Undo review",
  "確認を取り消す"
 ],
 "취소": [
  "취소",
  "Cancel",
  "キャンセル"
 ],
 "모의 복구 결과": [
  "모의 복구 결과",
  "Simulated follow-up",
  "対応後のシミュレーション"
 ],
 "복구 환기량": [
  "복구 환기량",
  "Restore",
  "復旧時の換気量"
 ],
 ". 오염원 조건은 동일합니다.": [
  ". 오염원 조건은 동일합니다.",
  ". Same sources in both paths.",
  "。発生源条件は同じです。"
 ],
 "조건": [
  "조건",
  "Scenario",
  "シナリオ"
 ],
 "복구 직전": [
  "복구 직전",
  "Before",
  "実施前"
 ],
 "저하 유지": [
  "저하 유지",
  "Reduced",
  "換気低下"
 ],
 "복구": [
  "복구",
  "Restored",
  "換気復旧"
 ],
 "점검 완료": [
  "점검 완료",
  "Finish check",
  "点検を完了"
 ],
 "점검 시작": [
  "점검 시작",
  "Start check",
  "点検を開始"
 ],
 "점검 중": [
  "점검 중",
  "Checking",
  "点検中"
 ],
 "새 의견 남기기": [
  "새 의견 남기기",
  "New check-in",
  "新たに回答"
 ],
 "응답은 새로고침 전까지 공간별로 저장됩니다.": [
  "응답은 새로고침 전까지 공간별로 저장됩니다.",
  "Your response is remembered per space until reload.",
  "再読み込みまで場所ごとに回答を保持します。"
 ],
 "CO₂ 추이": [
  "CO₂ 추이",
  "CO₂ trend",
  "CO₂の推移"
 ],
 "분 ·": [
  "분 ·",
  "min ·",
  "分 ·"
 ],
 "이 탭에 저장함": [
  "이 탭에 저장함",
  "Saved locally",
  "端末内に保存済み"
 ],
 "개인정보는 필요하지 않습니다.": [
  "개인정보는 필요하지 않습니다.",
  "No personal details needed.",
  "個人情報は不要です。"
 ],
 "의견 삭제": [
  "의견 삭제",
  "Remove feedback",
  "回答を削除"
 ],
 "의견 저장": [
  "의견 저장",
  "Save feedback",
  "回答を保存"
 ],
 "완료 전에 선택한 공간을 확인하세요.": [
  "완료 전에 선택한 공간을 확인하세요.",
  "Check the selected room before finishing.",
  "完了前に選択した部屋を確認してください。"
 ],
 "점검 확인란을 선택하거나 취소하세요.": [
  "점검 확인란을 선택하거나 취소하세요.",
  "Confirm the room review or cancel.",
  "室内の確認を完了するか、キャンセルしてください。"
 ],
 "모의 실험 완료. 실제 설비는 변경되지 않았습니다.": [
  "모의 실험 완료. 실제 설비는 변경되지 않았습니다.",
  "Simulation complete. No device was changed.",
  "シミュレーション完了。実機は変更していません。"
 ],
 "의견을 삭제했습니다.": [
  "의견을 삭제했습니다.",
  "Feedback removed.",
  "回答を削除しました。"
 ],
 "새 의견을 남겨 주세요.": [
  "새 의견을 남겨 주세요.",
  "Ready for another check-in.",
  "新しい回答を入力できます。"
 ],
 "요청을 철회했습니다.": [
  "요청을 철회했습니다.",
  "Request withdrawn.",
  "依頼を取り消しました。"
 ],
 "먼저 응답을 선택하세요.": [
  "먼저 응답을 선택하세요.",
  "Choose a comfort response first.",
  "先に快適さを選択してください。"
 ],
 "이 데모에만 저장했습니다.": [
  "이 데모에만 저장했습니다.",
  "Saved in this demo only.",
  "このデモ内だけに保存しました。"
 ],
 "점검 취소. 요청은 대기 중입니다.": [
  "점검 취소. 요청은 대기 중입니다.",
  "Check cancelled. Request still pending.",
  "点検を中止しました。依頼は対応待ちです。"
 ],
 "100층 환기 장애 대응": [
  "100층 환기 장애 대응",
  "Ventilation across 100 floors",
  "100フロアの換気障害対応"
 ],
 "조회": [
  "조회",
  "Query",
  "照会"
 ],
 "시간 평균": [
  "시간 평균",
  "Peak",
  "時間平均"
 ],
 "지연": [
  "지연",
  "Delay",
  "遅延"
 ],
 "점검 취소": [
  "점검 취소",
  "Undo review",
  "確認を取り消す"
 ],
 "현장 점검": [
  "현장 점검",
  "Field check",
  "現場点検"
 ],
 "초기화": [
  "초기화",
  "Reset",
  "リセット"
 ],
 "경과 시간": [
  "경과 시간",
  "Age",
  "経過時間"
 ],
 "없음": [
  "없음",
  "None",
  "なし"
 ],
 "실패": [
  "실패",
  "Failure",
  "失敗"
 ],
 "명": [
  "명",
  "ppl",
  "人"
 ],
 "중단": [
  "중단",
  "OFFLINE",
  "停止"
 ],
 "꺼짐": [
  "꺼짐",
  "OFF",
  "停止"
 ],
 "켜짐": [
  "켜짐",
  "ON",
  "稼働"
 ],
 "실험실": [
  "실험실",
  "Lab",
  "実験室"
 ],
 "대기 중": [
  "대기 중",
  "Idle",
  "待機中"
 ],
 "점검": [
  "점검",
  "Review",
  "確認"
 ],
 "다음 점검": [
  "다음 점검",
  "Next",
  "次の点検"
 ],
 "모의 점검 · 실제 설비는 바뀌지 않습니다.": [
  "모의 점검 · 실제 설비는 바뀌지 않습니다.",
  "Practice only · No equipment changes.",
  "訓練用 · 実際の設備には影響しません。"
 ],
 "모의": [
  "모의",
  "Simulated",
  "模擬"
 ],
 "외기": [
  "외기",
  "Outdoor",
  "外気"
 ],
 "실내": [
  "실내",
  "Indoor",
  "室内"
 ],
 "시간": [
  "시간",
  "hours",
  "時間"
 ],
 "분 지연": [
  "분 지연",
  "min late",
  "分遅延"
 ],
 "시간(분)": [
  "시간(분)",
  "Time in minutes",
  "時間（分）"
 ],
 "같은 오염원 조건에서 비교한 모의 농도입니다. 검토 완료는 설비 복구를 의미하지 않습니다.": [
  "같은 오염원 조건에서 비교한 모의 농도입니다. 검토 완료는 설비 복구를 의미하지 않습니다.",
  "Simulated with equal sources. A completed review does not confirm equipment recovery.",
  "同じ発生源条件の模擬濃度です。確認完了は設備の復旧を意味しません。"
 ],
 "기준 시점": [
  "기준 시점",
  "since",
  "開始時点"
 ],
 "점검을 기록했습니다. 실제 설비는 바뀌지 않습니다.": [
  "점검을 기록했습니다. 실제 설비는 바뀌지 않습니다.",
  "Review recorded. Equipment unchanged.",
  "点検を記録しました。実機は変更していません。"
 ],
 "모의 복구": [
  "모의 복구",
  "Modeled recovery",
  "復旧試算"
 ],
 "동일": [
  "동일",
  "Same",
  "同一"
 ],
 "2026-12-20 23:00 SGT": [
  "2026-12-20 23:00 SGT",
  "2026-12-20 23:00 SGT",
  "2026-12-20 23:00 SGT"
 ],
 "24 ppl · 1180": [
  "24명 · 1180",
  "24 ppl · 1180",
  "24人 · 1180"
 ],
 "20 ppl · 2220": [
  "20명 · 2220",
  "20 ppl · 2220",
  "20人 · 2220"
 ],
 "12 ppl · 1860": [
  "12명 · 1860",
  "12 ppl · 1860",
  "12人 · 1860"
 ],
 "16 ppl · 800": [
  "16명 · 800",
  "16 ppl · 800",
  "16人 · 800"
 ],
 "0 ppl · 420": [
  "0명 · 420",
  "0 ppl · 420",
  "0人 · 420"
 ],
 "A-AHU-01": [
  "A-AHU-01",
  "A-AHU-01",
  "A-AHU-01"
 ],
 "1180 ppm": [
  "1180 ppm",
  "1180 ppm",
  "1180 ppm"
 ],
 "1860 ppm": [
  "1860 ppm",
  "1860 ppm",
  "1860 ppm"
 ],
 "2220 ppm": [
  "2220 ppm",
  "2220 ppm",
  "2220 ppm"
 ],
 "511 ppm": [
  "511 ppm",
  "511 ppm",
  "511 ppm"
 ],
 "800 ppm": [
  "800 ppm",
  "800 ppm",
  "800 ppm"
 ],
 "420 ppm": [
  "420 ppm",
  "420 ppm",
  "420 ppm"
 ],
 "60 min": [
  "60분",
  "60 min",
  "60分"
 ],
 "3 min": [
  "3분",
  "3 min",
  "3分"
 ],
 "2 min": [
  "2분",
  "2 min",
  "2分"
 ],
 "0 min": [
  "0분",
  "0 min",
  "0分"
 ],
 "5 min": [
  "5분",
  "5 min",
  "5分"
 ],
 "4 min": [
  "4분",
  "4 min",
  "4分"
 ],
 "1 min": [
  "1분",
  "1 min",
  "1分"
 ],
 "9 min": [
  "9분",
  "9 min",
  "9分"
 ],
 "10 min": [
  "10분",
  "10 min",
  "10分"
 ],
 "15 min": [
  "15분",
  "15 min",
  "15分"
 ],
 "20 min": [
  "20분",
  "20 min",
  "20分"
 ],
 "30 min": [
  "30분",
  "30 min",
  "30分"
 ],
 "45 min": [
  "45분",
  "45 min",
  "45分"
 ],
 "90 min": [
  "90분",
  "90 min",
  "90分"
 ],
 "1 sample rule": [
  "1회 확인 규칙",
  "1 sample rule",
  "1回確認の条件"
 ],
 "2 sample rule": [
  "2회 확인 규칙",
  "2 sample rule",
  "2回確認の条件"
 ],
 "3 sample rule": [
  "3회 확인 규칙",
  "3 sample rule",
  "3回確認の条件"
 ],
 "초과 · 점수와 무관하게 제외": [
  "초과 · 점수와 무관하게 제외",
  "exceeded · excluded regardless of score",
  "超過 · 得点にかかわらず除外"
 ],
 "exceeded · excluded regardless of score": [
  "초과 · 점수와 무관하게 제외",
  "exceeded · excluded regardless of score",
  "超過 · 得点にかかわらず除外"
 ],
 "중복 차감": [
  "중복 차감",
  "Overlap removed",
  "重複分の控除"
 ],
 "Overlap removed": [
  "중복 차감",
  "Overlap removed",
  "重複分の控除"
 ],
 "고층 출근 피크 · Morning elevator demand": [
  "고층 출근 피크",
  "Morning elevator demand",
  "高層ビルの通勤ピーク"
 ],
 "Actual IFC geometry with simulated values assigned to the selected space. No on-site measurements or airflow analysis.": [
  "실제 IFC 경계 · 선택 공간에 실험값을 대입한 예시입니다. 현장 실측이나 기류 해석이 아닙니다.",
  "Actual IFC geometry with simulated values assigned to the selected space. No on-site measurements or airflow analysis.",
  "実際のIFC形状に模擬値を適用しています。現地実測や気流解析ではありません。"
 ],
 "Zoom to room": [
  "공간 확대",
  "Zoom to room",
  "部屋を拡大"
 ],
 "Reset view": [
  "초기 시점",
  "Reset view",
  "視点を戻す"
 ],
 "Full floor": [
  "층 전체",
  "Full floor",
  "フロア全体"
 ],
 "좌우로 회전": [
  "좌우로 회전",
  "Drag to rotate",
  "左右に回転"
 ],
 "Drag to rotate": [
  "좌우로 회전",
  "Drag to rotate",
  "左右に回転"
 ],
 "Drag to orbit · Select a room": [
  "드래그 회전 · 방 선택",
  "Drag to orbit · Select a room",
  "ドラッグで回転・部屋を選択"
 ],
 "Check on site": [
  "현장 확인 필요",
  "Check on site",
  "現場で確認"
 ],
 "가상 층의 추정값": [
  "가상 층의 추정값",
  "Simulated floor estimate",
  "仮想階の推定値"
 ],
 "Simulated floor estimate": [
  "가상 층의 추정값",
  "Simulated floor estimate",
  "仮想階の推定値"
 ],
 "Assuming one room": [
  "단일 공간 배치 가정",
  "Assuming one room",
  "1室に配置した場合"
 ],
 "BIM floor": [
  "BIM 층",
  "BIM floor",
  "BIMの階"
 ],
 "BIM space": [
  "BIM 공간",
  "BIM space",
  "BIMの部屋"
 ],
 "가상 공간": [
  "가상 공간",
  "Simulated space",
  "仮想空間"
 ],
 "Simulated space": [
  "가상 공간",
  "Simulated space",
  "仮想空間"
 ],
 "재실 관측실": [
  "재실 관측실",
  "Occupancy monitor",
  "在室モニター"
 ],
 "Occupancy monitor": [
  "재실 관측실",
  "Occupancy monitor",
  "在室モニター"
 ],
 "실제 건물": [
  "실제 건물",
  "Actual building",
  "実際の建物"
 ],
 "Actual building": [
  "실제 건물",
  "Actual building",
  "実際の建物"
 ],
 "Estimated zero · Check vacancy": [
  "0명 추정 · 공실 확인 필요",
  "Estimated zero · Check vacancy",
  "推定0人・空室確認が必要"
 ],
 "하루 재생 ▶": [
  "하루 재생 ▶",
  "Play day ▶",
  "一日を再生 ▶"
 ],
 "Play day ▶": [
  "하루 재생 ▶",
  "Play day ▶",
  "一日を再生 ▶"
 ],
 "일시정지 Ⅱ": [
  "일시정지 Ⅱ",
  "Pause Ⅱ",
  "一時停止 Ⅱ"
 ],
 "Pause Ⅱ": [
  "일시정지 Ⅱ",
  "Pause Ⅱ",
  "一時停止 Ⅱ"
 ],
 "현지 태양시": [
  "현지 태양시",
  "Local solar time",
  "現地太陽時"
 ],
 "Local solar time": [
  "현지 태양시",
  "Local solar time",
  "現地太陽時"
 ],
 "태양 방위각": [
  "태양 방위각",
  "Solar azimuth",
  "太陽方位角"
 ],
 "Solar azimuth": [
  "태양 방위각",
  "Solar azimuth",
  "太陽方位角"
 ],
 "해가 진 시간 · 직사광 없음": [
  "해가 진 시간 · 직사광 없음",
  "Night · No direct sun",
  "夜間・直射日光なし"
 ],
 "Night · No direct sun": [
  "해가 진 시간 · 직사광 없음",
  "Night · No direct sun",
  "夜間・直射日光なし"
 ],
 "원위치": [
  "원위치",
  "Reset",
  "元の視点"
 ],
 "주황 화살표는 햇빛 방향, 창 색은 모의 조명 출력입니다. 드래그 회전 · 휠/두 손가락 확대 · Shift+드래그 이동": [
  "주황 화살표는 햇빛 방향, 창 색은 모의 조명 출력입니다. 드래그 회전 · 휠/두 손가락 확대 · Shift+드래그 이동",
  "Orange shows sunlight direction. Window colors show simulated light output. Drag to rotate, scroll or pinch to zoom, and Shift-drag to pan.",
  "オレンジの矢印は日光の方向、窓の色は模擬照明出力です。ドラッグで回転、ホイールやピンチで拡大、Shift＋ドラッグで移動。"
 ],
 "Orange shows sunlight direction. Window colors show simulated light output. Drag to rotate, scroll or pinch to zoom, and Shift-drag to pan.": [
  "주황 화살표는 햇빛 방향, 창 색은 모의 조명 출력입니다. 드래그 회전 · 휠/두 손가락 확대 · Shift+드래그 이동",
  "Orange shows sunlight direction. Window colors show simulated light output. Drag to rotate, scroll or pinch to zoom, and Shift-drag to pan.",
  "オレンジの矢印は日光の方向、窓の色は模擬照明出力です。ドラッグで回転、ホイールやピンチで拡大、Shift＋ドラッグで移動。"
 ],
 "Kitchen": [
  "조리실",
  "Kitchen",
  "調理室"
 ],
 "Hood on": [
  "후드 가동",
  "Hood on",
  "フード稼働中"
 ],
 "Hood off": [
  "후드 정지",
  "Hood off",
  "フード停止"
 ],
 "Emitting particles": [
  "입자 발생 중",
  "Emitting particles",
  "粒子発生中"
 ],
 "환기 꺼짐": [
  "환기 꺼짐",
  "Ventilation off",
  "換気オフ"
 ],
 "Before cooking": [
  "조리 전 보기",
  "Before cooking",
  "調理前を見る"
 ],
 "5-minute delay": [
  "5분 지연",
  "5-minute delay",
  "5分遅延"
 ],
 "Start now": [
  "즉시 가동",
  "Start now",
  "即時起動"
 ],
 "Stop ventilation": [
  "환기 중단",
  "Stop ventilation",
  "換気停止"
 ],
 "Source active at minutes 10–35 · Illustrative particles": [
  "발생 10–35분 · 입자 표현은 개념도",
  "Source active at minutes 10–35 · Illustrative particles",
  "発生は10〜35分・粒子は模式図"
 ],
 "도쿄": [
  "도쿄",
  "Tokyo",
  "東京"
 ],
 "Tokyo": [
  "도쿄",
  "Tokyo",
  "東京"
 ],
 "뉴욕": [
  "뉴욕",
  "New York",
  "ニューヨーク"
 ],
 "New York": [
  "뉴욕",
  "New York",
  "ニューヨーク"
 ],
 "마리나 베이": [
  "마리나 베이",
  "Marina Bay",
  "マリーナベイ"
 ],
 "Marina Bay": [
  "마리나 베이",
  "Marina Bay",
  "マリーナベイ"
 ],
 "교토": [
  "교토",
  "Kyoto",
  "京都"
 ],
 "Kyoto": [
  "교토",
  "Kyoto",
  "京都"
 ],
 "시카고": [
  "시카고",
  "Chicago",
  "シカゴ"
 ],
 "Chicago": [
  "시카고",
  "Chicago",
  "シカゴ"
 ],
 "래플스 시티": [
  "래플스 시티",
  "Raffles City",
  "ラッフルズシティ"
 ],
 "Raffles City": [
  "래플스 시티",
  "Raffles City",
  "ラッフルズシティ"
 ],
 "탐페레": [
  "탐페레",
  "Tampere",
  "タンペレ"
 ],
 "Tampere": [
  "탐페레",
  "Tampere",
  "タンペレ"
 ],
 "몬차": [
  "몬차",
  "Monza",
  "モンツァ"
 ],
 "Monza": [
  "몬차",
  "Monza",
  "モンツァ"
 ],
 "호주프": [
  "호주프",
  "Chorzów",
  "ホジュフ"
 ],
 "Chorzów": [
  "호주프",
  "Chorzów",
  "ホジュフ"
 ],
 "핀란드": [
  "핀란드",
  "Finland",
  "フィンランド"
 ],
 "Finland": [
  "핀란드",
  "Finland",
  "フィンランド"
 ],
 "전체 층": [
  "전체 층",
  "All floors",
  "全階"
 ],
 "All floors": [
  "전체 층",
  "All floors",
  "全階"
 ],
 "비교할 건물 선택": [
  "비교할 건물 선택",
  "Select a building",
  "建物を選択"
 ],
 "Select a building": [
  "비교할 건물 선택",
  "Select a building",
  "建物を選択"
 ],
 "조명 운영실": [
  "조명 운영실",
  "Lighting console",
  "照明管理室"
 ],
 "Lighting console": [
  "조명 운영실",
  "Lighting console",
  "照明管理室"
 ],
 "세계 9곳 3D": [
  "세계 9곳 3D",
  "9 sites in 3D",
  "世界9か所の3D"
 ],
 "9 sites in 3D": [
  "세계 9곳 3D",
  "9 sites in 3D",
  "世界9か所の3D"
 ],
 "탈린공대 3D": [
  "탈린공대 3D",
  "TalTech 3D",
  "タリン工科大学 3D"
 ],
 "TalTech 3D": [
  "탈린공대 3D",
  "TalTech 3D",
  "タリン工科大学 3D"
 ],
 "BLE 센서망": [
  "BLE 센서망",
  "BLE network",
  "BLEセンサー網"
 ],
 "BLE network": [
  "BLE 센서망",
  "BLE network",
  "BLEセンサー網"
 ],
 "마지막 움직임": [
  "마지막 움직임",
  "Last motion",
  "最後の動き"
 ],
 "Last motion": [
  "마지막 움직임",
  "Last motion",
  "最後の動き"
 ],
 "기본 정책 대비": [
  "기본 정책 대비",
  "vs. baseline",
  "基本設定比"
 ],
 "vs. baseline": [
  "기본 정책 대비",
  "vs. baseline",
  "基本設定比"
 ],
 "기본 제어 정책 대비": [
  "기본 제어 정책 대비",
  "vs. baseline",
  "基本設定比"
 ],
 "기본 제어정책 대비": [
  "기본 제어정책 대비",
  "vs. baseline",
  "基本設定比"
 ],
 "기본 제어 대비": [
  "기본 제어 대비",
  "vs. baseline",
  "基本設定比"
 ],
 "기본 제어 방식 대비": [
  "기본 제어 방식 대비",
  "vs. baseline",
  "基本設定比"
 ],
 "‘동향 아침’을 누르세요. 창가와 안쪽의 조명 출력을 비교합니다.": [
  "‘동향 아침’을 누르세요. 창가와 안쪽의 조명 출력을 비교합니다.",
  "Select East-facing morning and compare light output at the window and inside.",
  "「東向きの朝」を選び、窓際と室内奥の照明出力を比較します。"
 ],
 "Select East-facing morning and compare light output at the window and inside.": [
  "‘동향 아침’을 누르세요. 창가와 안쪽의 조명 출력을 비교합니다.",
  "Select East-facing morning and compare light output at the window and inside.",
  "「東向きの朝」を選び、窓際と室内奥の照明出力を比較します。"
 ],
 "조건을 만족하면서 남는 좌석이 가장 적습니다.": [
  "조건을 만족하면서 남는 좌석이 가장 적습니다.",
  "This match leaves the fewest spare seats.",
  "条件を満たし、余る席が最も少ない候補です。"
 ],
 "This match leaves the fewest spare seats.": [
  "조건을 만족하면서 남는 좌석이 가장 적습니다.",
  "This match leaves the fewest spare seats.",
  "条件を満たし、余る席が最も少ない候補です。"
 ],
 "출발 후보가 있는 설비": [
  "출발 후보가 있는 설비",
  "Units with departure options",
  "出発候補のある設備"
 ],
 "Units with departure options": [
  "출발 후보가 있는 설비",
  "Units with departure options",
  "出発候補のある設備"
 ],
 "식별 불가 공지": [
  "식별 불가 공지",
  "Unidentified notices",
  "識別できない通知"
 ],
 "Unidentified notices": [
  "식별 불가 공지",
  "Unidentified notices",
  "識別できない通知"
 ],
 "제어등 평균": [
  "제어등 평균",
  "Average per controlled light",
  "制御対象の照明の平均"
 ],
 "Average per controlled light": [
  "제어등 평균",
  "Average per controlled light",
  "制御対象の照明の平均"
 ],
 "재실 기반": [
  "재실 기반",
  "Occupancy-based",
  "在室連動"
 ],
 "Occupancy-based": [
  "재실 기반",
  "Occupancy-based",
  "在室連動"
 ],
 "블라인드": [
  "블라인드",
  "Blinds",
  "ブラインド"
 ],
 "Blinds": [
  "블라인드",
  "Blinds",
  "ブラインド"
 ],
 "실제 윤곽 · 가상 창": [
  "실제 건물 외곽선 · 가상 창문",
  "Mapped footprint · Simulated windows",
  "実際の建物外形・仮想の窓"
 ],
 "Real outline · Simulated windows": [
  "실제 건물 외곽선 · 가상 창문",
  "Mapped footprint · Simulated windows",
  "実際の建物外形・仮想の窓"
 ],
 "Start hood": [
  "후드 켜기",
  "Start hood",
  "フードをオン"
 ],
 "Stop hood": [
  "후드 끄기",
  "Stop hood",
  "フードをオフ"
 ],
 "가상 제어": [
  "가상 제어",
  "Simulated controls",
  "模擬制御"
 ],
 "Simulated controls": [
  "가상 제어",
  "Simulated controls",
  "模擬制御"
 ],
 "Rotate ↻": [
  "회전 ↻",
  "Rotate ↻",
  "回転 ↻"
 ],
 "가상 운영": [
  "가상 운영",
  "Simulated operation",
  "模擬運用"
 ],
 "Simulated operation": [
  "가상 운영",
  "Simulated operation",
  "模擬運用"
 ],
 "0분": [
  "0분",
  "0 min",
  "0分"
 ],
 "0분 전": [
  "0분 전",
  "0 min ago",
  "0分前"
 ],
 "0 min ago": [
  "0분 전",
  "0 min ago",
  "0分前"
 ],
 "0시": [
  "0시",
  "0:00",
  "0時"
 ],
 "0:00": [
  "0시",
  "0:00",
  "0時"
 ],
 "0층 선택": [
  "0층 선택",
  "Floor 0 selected",
  "0階を選択"
 ],
 "Floor 0 selected": [
  "0층 선택",
  "Floor 0 selected",
  "0階を選択"
 ],
 "0시간": [
  "0시간",
  "0 hours",
  "0時間"
 ],
 "0 hours": [
  "0시간",
  "0 hours",
  "0時間"
 ],
 "0층": [
  "0층",
  "Floor 0",
  "0階"
 ],
 "Floor 0": [
  "0층",
  "Floor 0",
  "0階"
 ],
 "0건": [
  "0건",
  "0 cases",
  "0件"
 ],
 "0 cases": [
  "0건",
  "0 cases",
  "0件"
 ],
 "0명": [
  "0명",
  "0 people",
  "0人"
 ],
 "0 people": [
  "0명",
  "0 people",
  "0人"
 ],
 "0대": [
  "0대",
  "0 units",
  "0台"
 ],
 "0 units": [
  "0대",
  "0 units",
  "0台"
 ],
 "0개": [
  "0개",
  "0 units",
  "0個"
 ],
 "0실": [
  "0실",
  "0 rooms",
  "0室"
 ],
 "0 rooms": [
  "0실",
  "0 rooms",
  "0室"
 ],
 "0시간/일": [
  "0시간/일",
  "0 h/day",
  "0時間/日"
 ],
 "0 h/day": [
  "0시간/일",
  "0 h/day",
  "0時間/日"
 ],
 "출발 후보가 있는 설비 0 / 8대 · 식별 불가 공지 0건 제외": [
  "출발 후보가 있는 설비 0 / 8대 · 식별 불가 공지 0건 제외",
  "Units with departure options 0 / 8 · Excluded 0 unidentified notices",
  "出発候補のある設備 0 / 8台・識別不能な通知0件を除外"
 ],
 "Units with departure options 0 / 8 · Excluded 0 unidentified notices": [
  "출발 후보가 있는 설비 0 / 8대 · 식별 불가 공지 0건 제외",
  "Units with departure options 0 / 8 · Excluded 0 unidentified notices",
  "出発候補のある設備 0 / 8台・識別不能な通知0件を除外"
 ],
 "1층 선택": [
  "1층 선택",
  "Floor 1 selected",
  "1階を選択"
 ],
 "Floor 1 selected": [
  "1층 선택",
  "Floor 1 selected",
  "1階を選択"
 ],
 "0F 선택": [
  "0F 선택",
  "0F selected",
  "0Fを選択"
 ],
 "0F selected": [
  "0F 선택",
  "0F selected",
  "0Fを選択"
 ],
 "시간별 전력이 1시간 유지된다고 가정한 모의 합계입니다. 날씨 조건은 하루 동안 고정됩니다.": [
  "시간별 전력이 1시간 유지된다고 가정한 모의 합계입니다. 날씨 조건은 하루 동안 고정됩니다.",
  "Each hourly power reading is held for one hour. The simulated weather stays fixed for the day.",
  "各時刻の電力が1時間続くと仮定した模擬合計です。天候は一日固定です。"
 ],
 "Each hourly power reading is held for one hour. The simulated weather stays fixed for the day.": [
  "시간별 전력이 1시간 유지된다고 가정한 모의 합계입니다. 날씨 조건은 하루 동안 고정됩니다.",
  "Each hourly power reading is held for one hour. The simulated weather stays fixed for the day.",
  "各時刻の電力が1時間続くと仮定した模擬合計です。天候は一日固定です。"
 ],
 "판정 보류 0시간 · 양쪽 동일": [
  "판정 보류 0시간 · 양쪽 동일",
  "Unassessed 0 h · Same for both",
  "判定保留 0時間・両条件とも同じ"
 ],
 "Unassessed 0 h · Same for both": [
  "판정 보류 0시간 · 양쪽 동일",
  "Unassessed 0 h · Same for both",
  "判定保留 0時間・両条件とも同じ"
 ],
 "정상 통신 기준 · 제어등 평균 6.65시간/일 · 기준까지 38,000시간 (22.86년) · 연간 추정 절감액 252,160,875원 · 단순 회수 1.98년": [
  "정상 통신 기준 · 제어등 평균 6.65시간/일 · 기준까지 38,000시간 (22.86년) · 연간 추정 절감액 252,160,875원 · 단순 회수 1.98년",
  "Normal communication · Controlled lights average 6.65 h/day · 38,000 h remaining (22.86 years) · Estimated annual savings KRW 252,160,875 · Simple payback 1.98 years",
  "正常通信時・制御対象の平均 6.65時間/日・基準まで 38,000時間（22.86年）・年間削減見込額 252,160,875ウォン・単純回収 1.98年"
 ],
 "Normal communication · Controlled lights average 6.65 h/day · 38,000 h remaining (22.86 years) · Estimated annual savings KRW 252,160,875 · Simple payback 1.98 years": [
  "정상 통신 기준 · 제어등 평균 6.65시간/일 · 기준까지 38,000시간 (22.86년) · 연간 추정 절감액 252,160,875원 · 단순 회수 1.98년",
  "Normal communication · Controlled lights average 6.65 h/day · 38,000 h remaining (22.86 years) · Estimated annual savings KRW 252,160,875 · Simple payback 1.98 years",
  "正常通信時・制御対象の平均 6.65時間/日・基準まで 38,000時間（22.86年）・年間削減見込額 252,160,875ウォン・単純回収 1.98年"
 ],
 "33.6% less energy · 6 more discomfort hours": [
  "에너지 33.6% 감소 · 불쾌 시간 6시간 증가",
  "33.6% less energy · 6 more discomfort hours",
  "エネルギー33.6%削減・不快時間は6時間増加"
 ],
 "Occupancy vs. always on · -35.71 kWh · +6 h discomfort over 44 occupied hours.": [
  "재실 연동과 상시 가동 비교 · -35.71 kWh · 재실 44시간 중 불쾌 시간 +6시간",
  "Occupancy vs. always on · -35.71 kWh · +6 h discomfort over 44 occupied hours.",
  "在室連動と常時稼働の比較・-35.71 kWh・在室44時間のうち不快時間 +6時間"
 ],
 "15분 전 대비 +5명": [
  "15분 전 대비 +5명",
  "Change since 15 min ago +5 people",
  "15分前比 +5人"
 ],
 "Change since 15 min ago +5 people": [
  "15분 전 대비 +5명",
  "Change since 15 min ago +5 people",
  "15分前比 +5人"
 ],
 "15분 전 대비 0명": [
  "15분 전 대비 0명",
  "Change since 15 min ago 0 people",
  "15分前比 0人"
 ],
 "Change since 15 min ago 0 people": [
  "15분 전 대비 0명",
  "Change since 15 min ago 0 people",
  "15分前比 0人"
 ],
 "15분 전보다": [
  "15분 전보다",
  "Compared with 15 minutes ago",
  "15分前より"
 ],
 "Compared with 15 minutes ago": [
  "15분 전보다",
  "Compared with 15 minutes ago",
  "15分前より"
 ],
 "60분 피크는 즉시 가동 시": [
  "60분 피크는 즉시 가동 시",
  "60-minute peak with immediate start",
  "60分間のピークは即時起動で"
 ],
 "60-minute peak with immediate start": [
  "60분 피크는 즉시 가동 시",
  "60-minute peak with immediate start",
  "60分間のピークは即時起動で"
 ],
 "Simulation": [
  "가상 체험",
  "Simulation",
  "模擬体験"
 ],
 "모의 체험": [
  "모의 체험",
  "Simulation",
  "模擬体験"
 ],
 "직전과 비교 보류": [
  "직전과 비교 보류",
  "Prior comparison unavailable",
  "前回との比較を保留"
 ],
 "Prior comparison unavailable": [
  "직전과 비교 보류",
  "Prior comparison unavailable",
  "前回との比較を保留"
 ],
 "직전과 동일": [
  "직전과 동일",
  "No change",
  "前回と同じ"
 ],
 "No change": [
  "직전과 동일",
  "No change",
  "前回と同じ"
 ]
}
const original=new WeakMap(),known=new Map(),memo=new Map()
const tidy=s=>s.trim().replace(/\s+/g,' ')
for(const [key,line] of Object.entries(entries)){
 if(line[index]&&key.trim())known.set(tidy(key),line[index])
}
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
const fragments=[...known.keys()].filter(k=>/[가-힣a-zA-Z]/.test(k)&&k.length<230&&(k.length>1||/[가-힣]/.test(k)))
 .sort((a,b)=>b.length-a.length)
const patterns=new Map()
const number=/[+-]?\d+(?:[.,]\d+)*/g
function pattern(k){return k.replace(number,'#')}
for(const [k,v] of known){
 if(!/\d/.test(k)||!/[가-힣A-Za-z]/.test(k))continue
 const a=k.match(number),b=v.match(number)
 if(a&&b&&a.length===b.length&&a.every((x,i)=>x===b[i]))patterns.set(pattern(k),v)
}
const matcher=new RegExp(fragments.map(s=>(/^[a-z]/i.test(s)?'(?<![a-zA-Z])':'')+esc(s)+(/[a-z]$/i.test(s)?'(?![a-zA-Z])':'')).join('|'),'gu')
function localize(raw){
 if(typeof raw!=='string'||!/[가-힣A-Za-z]/.test(raw))return raw
 if(memo.has(raw))return memo.get(raw)
 const key=tidy(raw)
 let value=known.get(key)
 if(!value&&/\d/.test(key)){
  const tmp=patterns.get(pattern(key))
  if(tmp){let i=0;const nums=key.match(number);value=tmp.replace(number,()=>nums[i++])}
 }
 if(!value&&key.length<4096&&!/^(https?:|data:|www\.)/.test(key)){
  let input=raw.trim()
  if(lang!=='ko')input=input.replace(/15분 전보다 (\d+)명 (증가|감소)/g,(_,n,sign)=>lang==='en'?n+' '+(n==='1'?'person':'people')+(sign==='증가'?' more':' fewer')+' than 15 minutes ago':'15分前より'+n+'人'+(sign==='증가'?'増加':'減少')).replace(/60분 피크는 즉시 가동 시/g,lang==='en'?'60-minute peak with immediate start':'60分間のピークは即時起動で').replace(/([\d,.]+)시간/g,lang==='en'?'$1 h':'$1時間').replace(/(\d+)분 전/g,lang==='en'?'$1 min ago':'$1分前').replace(/(\d+)(?:층|F) 선택/g,lang==='en'?'Floor $1 selected':'$1階を選択').replace(/(\d+)분(?![가-힣])/g,lang==='en'?'$1 min':'$1分')
  value=input.replace(matcher,(hit,i,str)=>{
   const out=known.get(hit)
   if(hit===out||lang==='en'&&!/[가-힣]/.test(hit)||lang==='ko'&&/[가-힣]/.test(hit))return hit
   if(hit.length===1&&/[가-힣]/.test(hit)&&(/[가-힣]/.test(str[i-1]||'')||/[가-힣]/.test(str[i+1]||'')))return hit
   const prev=str[i-1]||'',next=str[i+hit.length]||''
   return (lang==='en'&&/[가-힣0-9]/.test(prev)&&/^[A-Za-z]/.test(out)?' ':'')+out+(lang==='en'&&/[가-힣0-9]/.test(next)&&/[A-Za-z]$/.test(out)?' ':'')
  })
 }
 const text=value?raw.slice(0,raw.length-raw.trimStart().length)+value+raw.slice(raw.trimEnd().length):raw
 if(memo.size>5000)memo.clear()
 memo.set(raw,text)
 return text
}
window.labLocale={lang,text:localize,original(el){return original.get(el.firstChild)?.source??el.textContent}}
for(const method of ['fillText','strokeText','measureText']){
 const proto=CanvasRenderingContext2D.prototype,draw=proto[method]
 proto[method]=function(value,...args){return draw.call(this,localize(value),...args)}
}
const attrs=['aria-label','aria-description','placeholder','title','alt','aria-valuetext']
const converted=new WeakMap()
function attr(e){
 if(e.closest('script,style,code,pre,[translate=no]'))return
 for(const k of attrs){
  const v=e.getAttribute(k)
  if(!v||converted.get(e)?.[k]===v)continue
  const s=localize(v)
  if(s!==v){converted.set(e,{...converted.get(e),[k]:s});e.setAttribute(k,s)}
 }
}
function text(n){
 const e=n.parentElement
 if(!e||e.closest('script,style,noscript,textarea,code,pre,template,[translate=no],[contenteditable=true]'))return
 const source=n.nodeValue
 if(original.get(n)?.out===source)return
 const out=localize(source)
 if(out===source)return
 if(e.tagName==='OPTION'&&!e.hasAttribute('value'))e.value=e.text
 original.set(n,{source,out})
 n.nodeValue=out
}
const selector=attrs.map(k=>'['+k+']').join(',')
function scan(n){
 if(!n.isConnected)return
 if(n.nodeType===3)return text(n)
 if(n.nodeType!==1)return
 if(n.matches(selector))attr(n)
 n.querySelectorAll(selector).forEach(attr)
 const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT)
 while(w.nextNode())text(w.currentNode)
}
function begin(){
 document.querySelectorAll("#story[lang]").forEach(e=>e.lang=lang)
 scan(root)
 new MutationObserver(list=>{
  const nodes=new Set()
  for(const item of list){
   if(item.type==='attributes')attr(item.target)
   else if(item.type==='characterData')nodes.add(item.target)
   else item.addedNodes.forEach(n=>nodes.add(n))
  }
  nodes.forEach(scan)
 }).observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs})
}
document.addEventListener('DOMContentLoaded',begin,{once:true})
})()
