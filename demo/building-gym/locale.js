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
 "가상 건물 한 곳 · 실제 장비와 연결되지 않음": [
  "가상 건물 한 곳 · 실제 장비와 연결되지 않음",
  "One virtual building · No devices connected",
  "仮想の建物1棟 · 実機への接続なし"
 ],
 "실제 BIM · 4개 층, 공간 115곳": [
  "실제 BIM · 4개 층, 공간 115곳",
  "Real BIM · 4 floors, 115 spaces",
  "実在建物のBIM · 4階層115空間"
 ],
 "모의 화면입니다. 실제 조명이나 건물 제어망에는 명령을 보내지 않습니다. 역할을 선택해도 실제 접근 권한은 바뀌지 않습니다.": [
  "모의 화면입니다. 실제 조명이나 건물 제어망에는 명령을 보내지 않습니다. 역할을 선택해도 실제 접근 권한은 바뀌지 않습니다.",
  "Simulated inputs only · No commands are sent to lights or building networks. The views do not represent real access rights.",
  "仮想入力専用 · 照明機器や建物制御網には指令を送りません。画面の区分は実際のアクセス権ではありません。"
 ],
 "자연광 연동 켬": [
  "자연광 연동 켬",
  "Daylight dimming on",
  "昼光連動オン"
 ],
 "자연광 연동 끔": [
  "자연광 연동 끔",
  "Daylight dimming off",
  "昼光連動オフ"
 ],
 "공간이나 규모를 이전과 같게 맞추고 장애와 훈련을 해제하세요.": [
  "공간이나 규모를 이전과 같게 맞추고 장애와 훈련을 해제하세요.",
  "Use the same space or scale and disable faults and drills to compare.",
  "同じ空間または規模で障害と訓練を解除すると比較できます。"
 ],
 "시각이 달라 현재 전력은 비교하지 않았습니다": [
  "시각이 달라 현재 전력은 비교하지 않았습니다",
  "Current power comparison skipped because times differ",
  "時刻が異なるため現在電力の比較を省略"
 ],
 "‘동쪽 창의 아침’을 누르세요. 창가와 안쪽의 조명 출력을 비교합니다.": [
  "‘동쪽 창의 아침’을 누르세요. 창가와 안쪽의 조명 출력을 비교합니다.",
  "Select “East-facing morning” to compare window and interior lighting output.",
  "「東向きの朝」を押して窓際と室内側の照明出力を比較します。"
 ],
 "‘이 공간의 재실 상태’를 ‘공실’로 바꿔 보세요.": [
  "‘이 공간의 재실 상태’를 ‘공실’로 바꿔 보세요.",
  "Set “Selected room occupancy” to “Vacant”.",
  "「選択空間の在室状況」を「空室」にしてください。"
 ],
 "이 공간의 전력": [
  "이 공간의 전력",
  "Selected room power",
  "選択空間の電力"
 ],
 "다시 해보기": [
  "다시 해보기",
  "Try again",
  "もう一度試す"
 ],
 "가상 건물 · 실제 장비와 연결되지 않음": [
  "가상 건물 · 실제 장비와 연결되지 않음",
  "Virtual building · No devices connected",
  "仮想建物 · 機器未接続"
 ],
 "따라 해보기": [
  "따라 해보기",
  "Start guided tour",
  "ガイドを開始"
 ],
 "계산에 쓸 예시 값 바꾸기": [
  "계산에 쓸 예시 값 바꾸기",
  "Edit assumptions · Example values",
  "計算条件の変更 · 設定例"
 ],
 "세계 9개 건물": [
  "세계 9개 건물",
  "Nine buildings worldwide",
  "世界の建物9か所"
 ],
 "네 가지 화면 한눈에 보기 →": [
  "네 가지 화면 한눈에 보기 →",
  "See all four in one place →",
  "4画面をまとめて見る →"
 ],
 "모의 화면입니다. 실제 조명이나 건물 제어망에는 명령을 보내지 않습니다.": [
  "모의 화면입니다. 실제 조명이나 건물 제어망에는 명령을 보내지 않습니다.",
  "Simulated inputs only · No commands are sent to lights or building networks.",
  "仮想入力専用 · 照明機器や建物制御網には指令を送りません。"
 ],
 "켜진 조명 없음": [
  "켜진 조명 없음",
  "No lights on",
  "点灯なし"
 ],
 "동쪽 창이 있는 사무실의 하루": [
  "동쪽 창이 있는 사무실의 하루",
  "East-facing office · Day demo",
  "東向きオフィスの1日を実演"
 ],
 "창가와 안쪽 조명은 왜 다를까요? 약 1분 동안 5단계로 살펴보세요.": [
  "창가와 안쪽 조명은 왜 다를까요? 약 1분 동안 5단계로 살펴보세요.",
  "Why do lights near the window differ from those deeper inside? Five steps, about a minute",
  "窓側と奥の照明はなぜ違うのでしょうか？5ステップ、約1分"
 ],
 "모든 방을 자동으로 전환": [
  "모든 방을 자동으로 전환",
  "Whole building back to automatic",
  "建物全体を自動に戻す"
 ],
 "동쪽 창의 아침": [
  "동쪽 창의 아침",
  "East-facing morning",
  "東向きの朝"
 ],
 "한 팀만 야근": [
  "한 팀만 야근",
  "One team working late",
  "1チームが残業"
 ],
 "센서 신호 없음": [
  "센서 신호 없음",
  "Unknown sensor state",
  "センサー状態不明"
 ],
 "이 공간의 재실 상태": [
  "이 공간의 재실 상태",
  "Selected room occupancy",
  "選択した部屋の在室状況"
 ],
 "차가운 5000 K": [
  "차가운 5000 K",
  "Cool · 5000 K",
  "涼しげな光 5000 K"
 ],
 "선택한 공간에서 재실 조건은 그대로 두고 자연광 연동 전후를 비교했습니다.": [
  "선택한 공간에서 재실 조건은 그대로 두고 자연광 연동 전후를 비교했습니다.",
  "A simulated comparison of the selected room with and without daylight control, under the same occupancy.",
  "選択した部屋を同じ在室条件で、昼光連動の前後で比べた模擬計算です。"
 ],
 "해가 지평선 아래에 있음": [
  "해가 지평선 아래에 있음",
  "Sun below horizon",
  "太陽が出ていません"
 ],
 "창 위치 미확인": [
  "창 위치 미확인",
  "Window unknown",
  "窓未確認"
 ],
 "설정이 바뀌어 예보를 적용하지 않았습니다.": [
  "설정이 바뀌어 예보를 적용하지 않았습니다.",
  "Settings changed. Forecast not applied.",
  "設定が変わったため予報を適用しませんでした。"
 ],
 "세계 10곳 · 3D 조명 스튜디오 / Lighting Studio": [
  "세계 10곳 · 3D 조명 스튜디오 / Lighting Studio",
  "Lighting Studio · 10 sites worldwide",
  "世界10か所の3D照明スタジオ"
 ],
 "SYNTHETIC · 168 HOURS": [
  "합성 데이터 · 168시간",
  "SYNTHETIC · 168 HOURS",
  "合成データ · 168時間"
 ],
 "HVAC energy and comfort": [
  "냉난방 에너지와 쾌적성",
  "HVAC energy and comfort",
  "冷暖房のエネルギー消費と快適性"
 ],
 "Compare operating conditions": [
  "운전 조건 비교",
  "Compare operating conditions",
  "運転条件を比較"
 ],
 "Summer": [
  "여름",
  "Summer",
  "夏"
 ],
 "Winter · 2 kW": [
  "겨울 · 2 kW",
  "Winter · 2 kW",
  "冬 · 2 kW"
 ],
 "Sensor outage": [
  "센서 장애",
  "Sensor outage",
  "センサー障害"
 ],
 "POLICY": [
  "제어 정책",
  "POLICY",
  "制御方式"
 ],
 "ENERGY · kWh": [
  "전력량 · kWh",
  "ENERGY · kWh",
  "電力量 · kWh"
 ],
 "DISCOMFORT · h": [
  "불편 시간 · h",
  "DISCOMFORT · h",
  "不快時間 · h"
 ],
 "Simulated room temperature · °C": [
  "모의 실내 온도 · °C",
  "Simulated room temperature · °C",
  "室温のシミュレーション · °C"
 ],
 "COMFORT BAND · 20–24 °C": [
  "쾌적 범위 · 20–24 °C",
  "COMFORT BAND · 20–24 °C",
  "快適範囲 · 20–24 °C"
 ],
 "Simulated hourly room temperatures from Monday to Sunday": [
  "월요일부터 일요일까지 시간별 모의 실내 온도",
  "Simulated hourly room temperatures from Monday to Sunday",
  "月曜から日曜までの1時間ごとの室温シミュレーション"
 ],
 "Always on": [
  "상시 운전",
  "Always on",
  "常時運転"
 ],
 "Occupancy": [
  "재실 기반",
  "Occupancy",
  "在室連動"
 ],
 "Occupied hours": [
  "재실 시간",
  "Occupied hours",
  "在室時間"
 ],
 "WEATHER": [
  "날씨",
  "WEATHER",
  "天候"
 ],
 "Winter": [
  "겨울",
  "Winter",
  "冬"
 ],
 "PRESENCE SIGNAL": [
  "재실 신호",
  "PRESENCE SIGNAL",
  "在室信号"
 ],
 "Online": [
  "정상 연결",
  "Online",
  "接続中"
 ],
 "Lost 05–11 daily": [
  "매일 05–11시 누락",
  "Lost 05–11 daily",
  "毎日5〜11時に欠測"
 ],
 "Offline": [
  "연결 끊김",
  "Offline",
  "オフライン"
 ],
 "TEMP SIGNAL": [
  "온도 신호",
  "TEMP SIGNAL",
  "温度信号"
 ],
 "SEED": [
  "난수 시드",
  "SEED",
  "乱数シード"
 ],
 "THERMAL LIMIT · kW": [
  "냉난방 출력 한도 · kW",
  "THERMAL LIMIT · kW",
  "冷暖房能力の上限 · kW"
 ],
 "Always on targets 21–23 °C. Occupancy widens the range to 16–29 °C while empty. Discomfort counts occupied hours ending outside 20–24 °C. Try winter at 2 kW to see insufficient heating capacity.": [
  "상시 운전은 21–23°C를 유지하도록 제어합니다. 재실 기반 운전은 빈방에서 16–29°C까지 허용합니다. 재실 중 매시간 말 온도가 20–24°C를 벗어나면 불편 시간으로 셉니다. 겨울 2kW 조건에서 난방 능력 부족을 확인하세요.",
  "Always on targets 21–23 °C. Occupancy widens the range to 16–29 °C while empty. Discomfort counts occupied hours ending outside 20–24 °C. Try winter at 2 kW to see insufficient heating capacity.",
  "常時運転の目標は21〜23°Cです。在室連動では無人時に16〜29°Cまで許容します。在室中の各時間帯の終了時に20〜24°Cを外れた時間を不快時間として集計します。冬の2 kW設定で暖房能力の不足を確認できます。"
 ],
 "동별 조명 비교 · Aetherion": [
  "동별 조명 비교 · Aetherion",
  "Lighting by building · Aetherion",
  "棟別照明比較 · Aetherion"
 ],
 "Aetherion / 조명 운영": [
  "Aetherion / 조명 운영",
  "Aetherion / Lighting operations",
  "Aetherion / 照明管理"
 ],
 "가상 단지 · A / B / C": [
  "가상 단지 · A / B / C",
  "Virtual campus · A / B / C",
  "仮想施設群 · A / B / C"
 ],
 "조명 실험 이동": [
  "조명 실험 이동",
  "Lighting experiments",
  "照明実験に移動"
 ],
 "조명 관리실 →": [
  "조명 관리실 →",
  "Lighting control room →",
  "照明管理室 →"
 ],
 "가상 단일 건물": [
  "가상 단일 건물",
  "Single virtual building",
  "仮想の単一建物"
 ],
 "실건물 형상 · 가상 조명": [
  "실건물 형상 · 가상 조명",
  "Real building geometry · simulated lighting",
  "実在建物の形状 · 仮想照明"
 ],
 "조명 전력 비교": [
  "조명 전력 비교",
  "Compare lighting power",
  "照明電力の比較"
 ],
 "가상 단지 · 실제 조명은 바뀌지 않습니다": [
  "가상 단지 · 실제 조명은 바뀌지 않습니다",
  "Virtual campus · No actual lights will change",
  "仮想施設群 · 実際の照明は変わりません"
 ],
 "적용 범위": [
  "적용 범위",
  "Scope",
  "適用範囲"
 ],
 "전체 동": [
  "전체 동",
  "All buildings",
  "全棟"
 ],
 "비교 정책": [
  "비교 정책",
  "Policy to compare",
  "比較する制御方式"
 ],
 "재실 + 일광": [
  "재실 + 일광",
  "Occupancy + daylight",
  "在室＋昼光"
 ],
 "재실만": [
  "재실만",
  "Occupancy only",
  "在室のみ"
 ],
 "세부 조건": [
  "세부 조건",
  "Advanced settings",
  "詳細条件"
 ],
 "구역 용도": [
  "구역 용도",
  "Zone use",
  "区画の用途"
 ],
 "전체 구역": [
  "전체 구역",
  "All zones",
  "全区画"
 ],
 "업무 공간": [
  "업무 공간",
  "Workspace",
  "執務スペース"
 ],
 "회의실": [
  "회의실",
  "Meeting room",
  "会議室"
 ],
 "날씨": [
  "날씨",
  "Weather",
  "天候"
 ],
 "맑음": [
  "맑음",
  "Sunny",
  "晴れ"
 ],
 "흐림": [
  "흐림",
  "Cloudy",
  "曇り"
 ],
 "시각": [
  "시각",
  "Time",
  "時刻"
 ],
 "재실 신호": [
  "재실 신호",
  "Occupancy signal",
  "在室信号"
 ],
 "일부 누락": [
  "일부 누락",
  "Partially missing",
  "一部欠測"
 ],
 "모두 정상": [
  "모두 정상",
  "All available",
  "すべて正常"
 ],
 "모의 적용": [
  "모의 적용",
  "Simulate change",
  "模擬適用"
 ],
 "비교 초기화": [
  "비교 초기화",
  "Reset comparison",
  "比較をリセット"
 ],
 "구역별 장애 추적": [
  "구역별 장애 추적",
  "Track faults by zone",
  "区画別の障害追跡"
 ],
 "동·층·구역 검색": [
  "동·층·구역 검색",
  "Search building, floor or zone",
  "棟・階・区画を検索"
 ],
 "예: C-48 또는 A-01-03": [
  "예: C-48 또는 A-01-03",
  "e.g. C-48 or A-01-03",
  "例：C-48 または A-01-03"
 ],
 "점검 대상": [
  "점검 대상",
  "Items to inspect",
  "点検対象"
 ],
 "미해결 전체": [
  "미해결 전체",
  "All unresolved",
  "未解決すべて"
 ],
 "미확인 장애": [
  "미확인 장애",
  "Unacknowledged faults",
  "未確認の障害"
 ],
 "통신 장애": [
  "통신 장애",
  "Communication failure",
  "通信障害"
 ],
 "재실 누락": [
  "재실 누락",
  "Missing occupancy data",
  "在室データ欠測"
 ],
 "이전": [
  "이전",
  "Previous",
  "前へ"
 ],
 "다음": [
  "다음",
  "Next",
  "次へ"
 ],
 "합성 조건 및 계산 기준": [
  "합성 조건 및 계산 기준",
  "Synthetic inputs and calculation method",
  "合成データと計算条件"
 ],
 "Aetherion · 무선 조명 운영실": [
  "Aetherion · 무선 조명 운영실",
  "Aetherion · Wireless lighting control room",
  "Aetherion · 無線照明管理室"
 ],
 "Aetherion / 조명 운영실": [
  "Aetherion / 조명 운영실",
  "Aetherion / Lighting control room",
  "Aetherion / 照明管理室"
 ],
 "이용자 화면": [
  "이용자 화면",
  "Occupant view",
  "利用者画面"
 ],
 "모의 단지 비교 →": [
  "모의 단지 비교 →",
  "Compare virtual buildings →",
  "仮想施設群の比較 →"
 ],
 "가상 3개 동 · 조명 2만 개": [
  "가상 3개 동 · 조명 2만 개",
  "3 virtual buildings · 20,000 lights",
  "仮想3棟 · 2万灯"
 ],
 "업무층 무선 조명": [
  "업무층 무선 조명",
  "Wireless office lighting",
  "オフィス階の無線照明"
 ],
 "가상 단일 건물 · 장비 연결 없음": [
  "가상 단일 건물 · 장비 연결 없음",
  "Single virtual building · No devices connected",
  "仮想建物1棟 · 機器未接続"
 ],
 "조명 수": [
  "조명 수",
  "Lights",
  "照明数"
 ],
 "조명 수를 48,000개로 바꾸세요.": [
  "조명 수를 48,000개로 바꾸세요.",
  "Select 48,000 lights.",
  "照明数を48,000台に変更してください。"
 ],
 "1,920개": [
  "1,920개",
  "1,920 lights",
  "1,920台"
 ],
 "1,920개 · 2층": [
  "1,920개 · 2층",
  "1,920 lights · 2 floors",
  "1,920台 · 2フロア"
 ],
 "19,200개": [
  "19,200개",
  "19,200 lights",
  "19,200台"
 ],
 "19,200개 · 20층": [
  "19,200개 · 20층",
  "19,200 lights · 20 floors",
  "19,200台 · 20フロア"
 ],
 "48,000개": [
  "48,000개",
  "48,000 lights",
  "48,000台"
 ],
 "48,000개 · 50층": [
  "48,000개 · 50층",
  "48,000 lights · 50 floors",
  "48,000台 · 50フロア"
 ],
 "규모": [
  "규모",
  "Scale",
  "規模"
 ],
 "1,920등": [
  "1,920등",
  "1,920 lights",
  "1,920灯"
 ],
 "19,200등": [
  "19,200등",
  "19,200 lights",
  "19,200灯"
 ],
 "48,000등": [
  "조명 48,000개",
  "48,000 lights",
  "48,000灯"
 ],
 "장비": [
  "장비",
  "Equipment",
  "機器"
 ],
 "밝기 조절": [
  "밝기 조절",
  "Dimmable",
  "調光対応"
 ],
 "켜기·끄기 전용": [
  "켜기·끄기 전용",
  "On/off only",
  "点灯・消灯のみ"
 ],
 "정책": [
  "정책",
  "Control policy",
  "制御方式"
 ],
 "시간 예약": [
  "시간 예약",
  "Schedule",
  "時間指定"
 ],
 "집중 업무": [
  "집중 업무",
  "Focus work",
  "集中作業"
 ],
 "회의": [
  "회의",
  "Meeting",
  "会議"
 ],
 "청소": [
  "청소",
  "Cleaning",
  "清掃"
 ],
 "건물 전체 전력": [
  "건물 전체 전력",
  "Whole-building power",
  "建物全体の電力"
 ],
 "하루 전력량": [
  "하루 전력량",
  "Daily energy",
  "1日の電力量"
 ],
 "시간 예약 대비": [
  "시간 예약 대비",
  "Compared with schedule",
  "時間指定との比較"
 ],
 "통신 장애 / 재실 미상": [
  "통신 장애 / 재실 미상",
  "Communication failure / unknown occupancy",
  "通信障害／在室不明"
 ],
 "각 조건의 영향 등 수 · 중복 가능": [
  "각 조건의 영향 등 수 · 중복 가능",
  "Lights affected by each condition · May overlap",
  "各条件の対象灯数 · 重複あり"
 ],
 "층별 점등 분포": [
  "층별 점등 분포",
  "Lighting by floor",
  "階別の点灯状況"
 ],
 "층": [
  "층",
  "Floor",
  "階"
 ],
 "재실 미상": [
  "재실 미상",
  "Unknown occupancy",
  "在室不明"
 ],
 "창가 / 일광 유입 방향 ↓": [
  "창가 / 일광 유입 방향 ↓",
  "Windows / daylight direction ↓",
  "窓側／昼光の入射方向 ↓"
 ],
 "선택 구역은 진한 테두리로 표시합니다. 노란색이 진할수록 출력이 높습니다. ◆ 개별 고정등": [
  "선택 구역은 진한 테두리로 표시합니다. 노란색이 진할수록 출력이 높습니다. ◆ 개별 고정등",
  "A bold outline marks the selected zone. Deeper yellow means higher output. ◆ Fixed-output light",
  "太枠は選択区画、濃い黄色ほど高出力です。◆ 個別固定灯"
 ],
 "× 통신 끊김": [
  "× 통신 끊김",
  "× Disconnected",
  "× 通信断"
 ],
 "구역": [
  "구역",
  "Zone",
  "区画"
 ],
 "구역마다 조명 48개": [
  "구역마다 조명 48개",
  "48 lights per zone",
  "1区画48灯"
 ],
 "구역 밝기 미리보기": [
  "구역 밝기 미리보기",
  "Preview zone brightness",
  "区画の明るさをプレビュー"
 ],
 "집중": [
  "집중",
  "Focus",
  "集中"
 ],
 "발표": [
  "발표",
  "Presentation",
  "プレゼン"
 ],
 "희망 밝기 (%)": [
  "희망 밝기 (%)",
  "Desired brightness (%)",
  "希望の明るさ（%）"
 ],
 "유지 시간": [
  "유지 시간",
  "Duration",
  "継続時間"
 ],
 "15분": [
  "15분",
  "15 min",
  "15分"
 ],
 "30분": [
  "30분",
  "30 min",
  "30分"
 ],
 "60분": [
  "60분",
  "60 min",
  "60分"
 ],
 "요청 모의 적용": [
  "요청 모의 적용",
  "Simulate request",
  "リクエストを模擬適用"
 ],
 "기본 정책으로 복귀": [
  "기본 정책으로 복귀",
  "Restore default policy",
  "標準設定に戻す"
 ],
 "요청 취소": [
  "요청 취소",
  "Cancel request",
  "リクエストを取り消す"
 ],
 "운영자 검토": [
  "운영자 검토",
  "Operator review",
  "管理者による確認"
 ],
 "이 탭에서만 동작하며 새로고침하면 기록이 사라집니다. 구역 전체에 적용됩니다. 위치나 정책, 시각을 바꾸면 가상 요청을 초기화합니다.": [
  "이 탭에서만 동작하며 새로고침하면 기록이 사라집니다. 구역 전체에 적용됩니다. 위치나 정책, 시각을 바꾸면 가상 요청을 초기화합니다.",
  "Applies to the whole zone in this tab only. Reloading clears history. Changing location, policy or time resets the simulated request.",
  "このタブ内で区画全体に適用されます。再読み込みで履歴が消え、場所・制御方式・時刻の変更で模擬リクエストがリセットされます。"
 ],
 "절감 효과와 점검 시점": [
  "절감 효과와 점검 시점",
  "Savings and inspection timing",
  "削減効果と点検時期"
 ],
 "건물 전체 · 시간 예약 대비 · 수명은 선택 구역의 제어 가능 등 기준 · 모의 계산": [
  "건물 전체 · 시간 예약 대비 · 수명은 선택 구역의 제어 가능 등 기준 · 모의 계산",
  "Whole building vs schedule · Lifetime covers controllable lights in the selected zone · Simulation",
  "建物全体の時間指定との比較 · 寿命は選択区画の制御可能な照明が対象 · 模擬計算"
 ],
 "계산 조건 변경 · 예시 값": [
  "계산 조건 변경 · 예시 값",
  "Edit assumptions · Example values",
  "計算条件の変更 · 設定例"
 ],
 "원/kWh": [
  "원/kWh",
  "KRW/kWh",
  "ウォン/kWh"
 ],
 "L70 기준 시간": [
  "L70 기준 시간",
  "L70 rated hours",
  "L70定格時間"
 ],
 "누적 점등 시간": [
  "누적 점등 시간",
  "Cumulative operating hours",
  "累積点灯時間"
 ],
 "현재 시점의 전력과 하루 전체의 전력량을 비교합니다. 비용은 단일 단가 기준입니다. 배출권 발급량은 미확인 상태이며 별도 인증과 발급 기록이 필요합니다. L70은 초기 광속 70% 기준입니다. 밝기와 무관하게 점등 시간을 합산한 참고치로 고장 시점을 예측할 수 없습니다.": [
  "현재 시점의 전력과 하루 전체의 전력량을 비교합니다. 비용은 단일 단가 기준입니다. 배출권 발급량은 미확인 상태이며 별도 인증과 발급 기록이 필요합니다. L70은 초기 광속 70% 기준입니다. 밝기와 무관하게 점등 시간을 합산한 참고치로 고장 시점을 예측할 수 없습니다.",
  "Compare current power and daily energy. Costs use a flat rate. Carbon credits are unverified and require certification and issuance records. L70 means 70% of initial luminous flux. Operating hours ignore brightness and cannot predict failure.",
  "現在の電力と1日の電力量を比較します。料金は一律単価です。排出枠の発行量は未確認で、別途認証と発行記録が必要です。L70は初期光束の70%を指します。明るさに関係なく点灯時間を積算した参考値で、故障時期は予測できません。"
 ],
 "하루 전력 곡선": [
  "하루 전력 곡선",
  "Daily power profile",
  "1日の電力推移"
 ],
 "회색 점선 시간 예약 청록 막대 선택 정책 · 한시 요청 포함, 시간당 평균": [
  "회색 점선 시간 예약 청록 막대 선택 정책 · 한시 요청 포함, 시간당 평균",
  "Dashed gray: schedule. Teal bars: selected policy including temporary requests, hourly average.",
  "灰色の破線は時間指定、青緑の棒は一時リクエストを含む選択方式の時間平均です。"
 ],
 "같은 날의 장비·정책 조합 비교": [
  "같은 날의 장비·정책 조합 비교",
  "Compare equipment and policies on the same day",
  "同日の機器と制御方式を比較"
 ],
 "제어 조건": [
  "제어 조건",
  "Control settings",
  "制御条件"
 ],
 "일 전력량": [
  "일 전력량",
  "Daily energy",
  "日間電力量"
 ],
 "차이": [
  "차이",
  "Difference",
  "差"
 ],
 "현재 전력": [
  "현재 전력",
  "Current power",
  "現在の電力"
 ],
 "24시간 비교표 저장": [
  "24시간 비교표 저장",
  "Save 24-hour comparison",
  "24時間比較表を保存"
 ],
 "실험의 가정과 제어 범위": [
  "실험의 가정과 제어 범위",
  "Assumptions and control scope",
  "実験の前提と制御範囲"
 ],
 "한 층에 20구역, 조명 960개를 배치했습니다. 조명 하나의 정격은 30W이며 밝기에 비례하는 전력으로 가정합니다. 구역마다 독립 고정등 1개는 명령에서 제외합니다. 시간 예약은 매일 07시부터 22시까지입니다. 비교 기준은 모든 제어 대상이 정상인 예약 운전입니다.": [
  "한 층에 20구역, 조명 960개를 배치했습니다. 조명 하나의 정격은 30W이며 밝기에 비례하는 전력으로 가정합니다. 구역마다 독립 고정등 1개는 명령에서 제외합니다. 시간 예약은 매일 07시부터 22시까지입니다. 비교 기준은 모든 제어 대상이 정상인 예약 운전입니다.",
  "Each floor has 20 zones and 960 lights rated at 30 W each. Power scales with brightness. One fixed light per zone ignores commands. The schedule runs daily from 07:00 to 22:00. The baseline assumes all scheduled lights operate normally.",
  "各階20区画、960灯です。1灯30 Wで明るさに比例して電力を消費すると仮定します。各区画の固定灯1灯は制御対象外です。毎日7〜22時の時間指定運転で制御対象がすべて正常な場合を基準とします。"
 ],
 "일광 보정값은 모의 출력 감소분이며 실측 조도가 아닙니다. 자동 정책에서 인원 미상 시 일괄 소등을 보류합니다. 장애 주입은 각 층 A1에서 발생합니다. 통신이 끊긴 조명은 선택 시각부터 직전 출력을 유지하며, 이때의 전력 감소는 제어 성과로 볼 수 없습니다. 집중·회의·발표는 밝기 선호 예시입니다. 생산성이나 건강 개선을 측정하지 않습니다.": [
  "일광 보정값은 모의 출력 감소분이며 실측 조도가 아닙니다. 자동 정책에서 인원 미상 시 일괄 소등을 보류합니다. 장애 주입은 각 층 A1에서 발생합니다. 통신이 끊긴 조명은 선택 시각부터 직전 출력을 유지하며, 이때의 전력 감소는 제어 성과로 볼 수 없습니다. 집중·회의·발표는 밝기 선호 예시입니다. 생산성이나 건강 개선을 측정하지 않습니다.",
  "Daylight correction simulates output reduction, not measured illuminance. Automatic control avoids switching all lights off when occupancy is unknown. Faults occur in A1 on every floor. Disconnected lights hold their previous output from the selected time. Any resulting power drop cannot be credited to control. Focus, meeting and presentation are example preferences. Productivity and health effects are not measured.",
  "昼光補正は出力低減の模擬値で、実測照度ではありません。在室不明時は自動一括消灯を保留します。障害は各階A1で発生します。通信断の灯具は選択時刻から直前の出力を保持し、その際の電力低下は制御効果に含められません。集中・会議・プレゼンは好みの例で、生産性や健康への効果は測定しません。"
 ],
 "요청은 선택 시각 정시부터 지정한 시간만 하루 계산에 반영됩니다. 요청 유지 중 시간 선택을 바꾸면 별도 실험으로 전환합니다. 무선 전달·게이트웨이 용량·현장 전기 특성은 모사하지 않습니다.": [
  "요청은 선택 시각 정시부터 지정한 시간만 하루 계산에 반영됩니다. 요청 유지 중 시간 선택을 바꾸면 별도 실험으로 전환합니다. 무선 전달·게이트웨이 용량·현장 전기 특성은 모사하지 않습니다.",
  "Requests count only for the specified duration from the selected hour. Changing the hour starts a separate experiment. Radio delivery, gateway capacity and site electrical characteristics are omitted.",
  "選択した正時から指定時間のみ日計に反映します。時刻を変えると別の実験になります。無線伝送、ゲートウェイ容量、現場の電気特性は模擬しません。"
 ],
 "가상 입력 전용 · 조명 장치나 건물 제어망으로 명령을 전송하지 않습니다.": [
  "가상 입력 전용 · 조명 장치나 건물 제어망으로 명령을 전송하지 않습니다.",
  "Simulated inputs only · No commands are sent to lights or building networks.",
  "仮想入力専用 · 照明機器や建物制御網には指令を送りません。"
 ],
 "BLE 조명 수신망 · Aetherion": [
  "BLE 조명 수신망 · Aetherion",
  "BLE lighting receiver network · Aetherion",
  "BLE照明受信網 · Aetherion"
 ],
 "탈린공대 · 조명 수신망": [
  "탈린공대 · 조명 수신망",
  "TalTech · Lighting receivers",
  "タリン工科大学 · 照明受信網"
 ],
 "공간": [
  "공간",
  "Space",
  "空間"
 ],
 "가상 기기에서 천장 조명을 거쳐 게이트웨이로 전달되는 BLE 관측": [
  "가상 기기에서 천장 조명을 거쳐 게이트웨이로 전달되는 BLE 관측",
  "BLE observations from a virtual device via ceiling lights to a gateway",
  "仮想機器から天井照明を経てゲートウェイに届くBLE観測データ"
 ],
 "수신": [
  "수신",
  "Receiving",
  "受信"
 ],
 "대기": [
  "대기",
  "Waiting",
  "待機"
 ],
 "지연": [
  "지연",
  "Delayed",
  "遅延"
 ],
 "회전 ↻": [
  "회전 ↻",
  "Rotate ↻",
  "回転 ↻"
 ],
 "정지 Ⅱ": [
  "정지 Ⅱ",
  "Pause Ⅱ",
  "一時停止 Ⅱ"
 ],
 "실제 BIM · 가상 조명 배치 / 조명을 눌러 신호 확인": [
  "실제 BIM · 가상 조명 배치 / 조명을 눌러 신호 확인",
  "Real BIM · Virtual lights / Select a light to inspect its signal",
  "実在建物のBIM · 仮想照明／照明を押して信号を確認"
 ],
 "조명이 센서가 되는 과정": [
  "조명이 센서가 되는 과정",
  "How lights act as sensors",
  "照明がセンサーとして働く仕組み"
 ],
 "입실": [
  "입실",
  "Enter",
  "入室"
 ],
 "기기 방치": [
  "기기 방치",
  "Device left behind",
  "機器の置き忘れ"
 ],
 "수신 장애": [
  "수신 장애",
  "Reception failure",
  "受信障害"
 ],
 "퇴실": [
  "퇴실",
  "Leave",
  "退室"
 ],
 "정상 수신기": [
  "정상 수신기",
  "Working receivers",
  "正常な受信機"
 ],
 "인원 센서": [
  "인원 센서",
  "Occupancy sensor",
  "在室センサー"
 ],
 "조명 제안": [
  "조명 제안",
  "Suggested lighting",
  "照明の提案"
 ],
 "기기 이동 →": [
  "기기 이동 →",
  "Move device →",
  "機器を移動 →"
 ],
 "조명 수신기": [
  "조명 수신기",
  "Lighting receiver",
  "照明受信機"
 ],
 "이 수신기 끄기": [
  "이 수신기 끄기",
  "Turn off this receiver",
  "この受信機をオフにする"
 ],
 "게이트웨이 기록 불러오기": [
  "게이트웨이 기록 불러오기",
  "Load gateway log",
  "ゲートウェイ記録を読み込む"
 ],
 "현재 공간의 수신기별 집계 JSON을 이 탭에서만 재생합니다. 기기 식별자를 넣지 마세요. 시간은 초 단위이며 30초가 지난 관측은 보류합니다.": [
  "현재 공간의 수신기별 집계 JSON을 이 탭에서만 재생합니다. 기기 식별자를 넣지 마세요. 시간은 초 단위이며 30초가 지난 관측은 보류합니다.",
  "Replay JSON totals per receiver in this space and tab only. Omit device identifiers. Time is in seconds. Observations older than 30 seconds are withheld.",
  "このタブのみで現在の空間の受信機別集計JSONを再生します。機器識別子を含めないでください。時間は秒単位で、30秒を過ぎた観測は保留します。"
 ],
 "현재 예시 저장": [
  "현재 예시 저장",
  "Save current example",
  "現在の例を保存"
 ],
 "JSON 기록": [
  "JSON 기록",
  "JSON log",
  "JSON記録"
 ],
 "모의 신호 · 장비 제어 없음 ·": [
  "모의 신호 · 장비 제어 없음 ·",
  "Simulated signals · No hardware control ·",
  "模擬信号 · 機器制御なし ·"
 ],
 "출처 CC BY 4.0": [
  "출처 CC BY 4.0",
  "Source CC BY 4.0",
  "出典 CC BY 4.0"
 ],
 "조명 데모 선택": [
  "조명 데모 선택",
  "Select lighting demo",
  "照明デモを選択"
 ],
 "현재 화면": [
  "현재 화면",
  "Current view",
  "現在の画面"
 ],
 "조명 운영실": [
  "조명 운영실",
  "Lighting control room",
  "照明管理室"
 ],
 "가상 조명 최대 48,000개": [
  "가상 조명 최대 48,000개",
  "Virtual building · Up to 48,000 lights",
  "仮想建物 · 最大48,000灯"
 ],
 "입체도 열기 →": [
  "입체도 열기 →",
  "Open 3D view →",
  "立体図を開く →"
 ],
 "3D 조명 트윈": [
  "3D 조명 트윈",
  "3D lighting twin",
  "3D照明ツイン"
 ],
 "실제 BIM · 4개 층 115공간": [
  "실제 BIM · 4개 층 115공간",
  "Real BIM · 4 floors, 115 spaces",
  "実在建物のBIM · 4階層115空間"
 ],
 "세계 10곳 3D · 한 화면에서 비교하기 →": [
  "세계 10곳 3D · 한 화면에서 비교하기 →",
  "Compare 10 sites worldwide in 3D →",
  "世界10か所を3Dで一覧比較 →"
 ],
 "2만 등 단지 운영 ↗": [
  "조명 2만 개가 있는 단지 운영 ↗",
  "Manage 20,000 campus lights ↗",
  "2万灯の施設群を管理 ↗"
 ],
 "두 데모는 서로 다른 건물을 사용합니다. 조명 제어는 모의 실험입니다.": [
  "두 데모는 서로 다른 건물을 사용합니다. 조명 제어는 모의 실험입니다.",
  "The two demos use different buildings. Lighting control is simulated.",
  "2つのデモでは別々の建物を使用します。照明制御はシミュレーションです。"
 ],
 "48,000등을 어떻게 운영할까요?": [
  "조명 48,000개를 어떻게 운영할까요?",
  "How do you manage 48,000 lights?",
  "48,000灯をどう管理しますか？"
 ],
 "예약과 자동 제어 비교부터 통신 장애까지 6단계 · 약 1분": [
  "예약과 자동 제어 비교부터 통신 장애까지 6단계 · 약 1분",
  "From scheduled vs automatic control to outages · 6 steps, about 1 minute",
  "時間指定と自動制御の比較から通信障害まで · 6ステップ、約1分"
 ],
 "시작하면 예시 조건으로 전환됩니다. 바로 아래에서 자유롭게 조작해도 됩니다.": [
  "시작하면 예시 조건으로 전환됩니다. 바로 아래에서 자유롭게 조작해도 됩니다.",
  "Starting loads example settings. You can also explore the controls below directly.",
  "開始すると設定例に切り替わります。下の操作パネルから自由に試すこともできます。"
 ],
 "안내 따라 체험하기": [
  "안내 따라 체험하기",
  "Start guided tour",
  "ガイドを開始"
 ],
 "절감 효과 보기 ↓": [
  "절감 효과 보기 ↓",
  "See savings ↓",
  "削減効果を見る ↓"
 ],
 "조명 체험 안내": [
  "조명 체험 안내",
  "Lighting tour",
  "照明体験ガイド"
 ],
 "직접 해보기": [
  "직접 해보기",
  "Try it",
  "試してみる"
 ],
 "위치 보기": [
  "위치 보기",
  "Show location",
  "位置を表示"
 ],
 "종료": [
  "종료",
  "Finish",
  "終了"
 ],
 "가상 건물 · 장비 연결 없음": [
  "가상 건물 · 장비 연결 없음",
  "Virtual building · No devices connected",
  "仮想建物 · 機器未接続"
 ],
 "한시적 밝기 요청": [
  "한시적 밝기 요청",
  "Temporary brightness request",
  "一時的な明るさのリクエスト"
 ],
 "선택한 구역만 바뀝니다. 위치나 정책, 시각을 바꾸면 가상 요청을 초기화합니다.": [
  "선택한 구역만 바뀝니다. 위치나 정책, 시각을 바꾸면 가상 요청을 초기화합니다.",
  "Only the selected zone changes. Changing location, policy or time resets the simulated request.",
  "選択区画のみ変更します。場所・制御方式・時刻を変えると模擬リクエストはリセットされます。"
 ],
 "하루 전력량 비교": [
  "하루 전력량 비교",
  "Compare daily energy",
  "1日の電力量を比較"
 ],
 "현재 설정을 A로 저장": [
  "현재 설정을 A로 저장",
  "Save current settings as A",
  "現在の設定をAとして保存"
 ],
 "지우기": [
  "지우기",
  "Clear",
  "消去"
 ],
 "Aetherion · 일조와 창가 조명": [
  "Aetherion · 일조와 창가 조명",
  "Aetherion · Sunlight and window lighting",
  "Aetherion · 日射と窓際照明"
 ],
 "비교할 건물 선택": [
  "비교할 건물 선택",
  "Choose buildings to compare",
  "比較する建物を選択"
 ],
 "탐페레": [
  "탐페레",
  "Tampere",
  "タンペレ"
 ],
 "몬차": [
  "몬차",
  "Monza",
  "モンツァ"
 ],
 "호주프": [
  "호주프",
  "Chorzów",
  "ホジュフ"
 ],
 "실제 BIM · 모의 조명": [
  "실제 BIM · 모의 조명",
  "Real BIM · Simulated lighting",
  "実在建物のBIM · 模擬照明"
 ],
 "회전 가능한 건물 외벽 입체도": [
  "회전 가능한 건물 외벽 입체도",
  "Rotatable 3D building exterior",
  "回転可能な建物外観の立体図"
 ],
 "낮은 출력": [
  "낮은 출력",
  "Low output",
  "低出力"
 ],
 "높은 출력": [
  "높은 출력",
  "High output",
  "高出力"
 ],
 "확대": [
  "확대",
  "Zoom in",
  "拡大"
 ],
 "원위치": [
  "원위치",
  "Reset view",
  "元の位置"
 ],
 "창가 조명 비교": [
  "창가 조명 밝기 비교",
  "Compare lighting near windows",
  "窓際の照明の明るさを比較"
 ],
 "평균 출력": [
  "평균 출력",
  "Average output",
  "平均出力"
 ],
 "일광 지수": [
  "일광 지수",
  "Daylight index",
  "昼光指数"
 ],
 "태양 고도": [
  "태양 고도",
  "Solar elevation",
  "太陽高度"
 ],
 "하루 재생 ▶": [
  "하루 재생 ▶",
  "Play day ▶",
  "1日を再生 ▶"
 ],
 "현지 태양시": [
  "현지 태양시",
  "Local solar time",
  "現地太陽時"
 ],
 "현지 태양시 조절": [
  "현지 태양시 조절",
  "Adjust local solar time",
  "現地太陽時を調整"
 ],
 "00시": [
  "00시",
  "00:00",
  "0時"
 ],
 "06시": [
  "06시",
  "06:00",
  "6時"
 ],
 "12시": [
  "12시",
  "12:00",
  "12時"
 ],
 "18시": [
  "18시",
  "18:00",
  "18時"
 ],
 "23시": [
  "23시",
  "23:00",
  "23時"
 ],
 "층 선택": [
  "층 선택",
  "Select floor",
  "階を選択"
 ],
 "계절": [
  "계절",
  "Season",
  "季節"
 ],
 "춘분·추분": [
  "춘분·추분",
  "Equinox",
  "春分・秋分"
 ],
 "하지": [
  "하지",
  "June solstice",
  "夏至"
 ],
 "동지": [
  "동지",
  "December solstice",
  "冬至"
 ],
 "하늘": [
  "하늘",
  "Sky",
  "空模様"
 ],
 "재실 가정": [
  "재실 가정",
  "Assumed occupancy",
  "在室の想定"
 ],
 "재실": [
  "재실",
  "Occupied",
  "在室"
 ],
 "비어 있음": [
  "비어 있음",
  "Vacant",
  "空室"
 ],
 "주황 화살표는 햇빛 방향, 창 색은 모의 조명 출력입니다. 드래그 회전 · 휠/두 손가락 확대 · Shift+드래그 이동": [
  "주황색 화살표는 햇빛 방향, 창문 색은 모의 조명 출력입니다. 나침반을 누르면 북쪽이 위로 옵니다. 드래그로 회전하고 휠이나 두 손가락으로 확대하세요. Shift를 누르고 드래그하면 이동합니다.",
  "The arrow shows incoming sunlight. Window colors show simulated light output. Tap the compass to put north at the top. Drag to rotate, pinch or scroll to zoom, and Shift-drag to pan.",
  "矢印は日光の向き、窓の色は照明出力のシミュレーション結果です。コンパスを押すと北が上になります。ドラッグで回転、ピンチやホイールで拡大・縮小、Shift＋ドラッグで移動できます。"
 ],
 "출처와 계산 한계": [
  "출처와 계산 한계",
  "Sources and limitations",
  "出典と計算上の制約"
 ],
 "일본·미국·싱가포르는": [
  "일본·미국·싱가포르는",
  "For Japan, the US and Singapore,",
  "日本・米国・シンガポールでは"
 ],
 "© OpenStreetMap contributors · 원본 추출 데이터": [
  "© OpenStreetMap contributors · 원본 추출 데이터",
  "© OpenStreetMap contributors · Source extract",
  "© OpenStreetMap contributors · 元の抽出データ"
 ],
 "Aetherion · 조명 스튜디오": [
  "Aetherion · 조명 스튜디오",
  "Aetherion · Lighting Studio",
  "Aetherion · 照明スタジオ"
 ],
 "조명 화면": [
  "조명 화면",
  "Lighting views",
  "照明画面"
 ],
 "AETHERION / 조명": [
  "AETHERION / 조명",
  "AETHERION / Lighting",
  "AETHERION / 照明"
 ],
 "탈린공대 3D": [
  "탈린공대 3D",
  "TalTech 3D",
  "タリン工科大学 3D"
 ],
 "세계 9곳 3D": [
  "세계 9곳 3D",
  "9 sites in 3D",
  "世界9か所 3D"
 ],
 "BLE 센서망": [
  "BLE 센서망",
  "BLE sensors",
  "BLEセンサー"
 ],
 "Aetherion · TalTech 조명 디지털 트윈": [
  "Aetherion · TalTech 조명 디지털 트윈",
  "Aetherion · TalTech lighting digital twin",
  "Aetherion · タリン工科大学照明デジタルツイン"
 ],
 "Aetherion / 공간 조명": [
  "Aetherion / 공간 조명",
  "Aetherion / Room lighting",
  "Aetherion / 空間照明"
 ],
 "TalTech · IFC4 / 가상 제어": [
  "TalTech · IFC4 / 가상 제어",
  "TalTech · IFC4 / Simulated control",
  "TalTech · IFC4／仮想制御"
 ],
 "운영실 열기 →": [
  "운영실 열기 →",
  "Open control room →",
  "管理室を開く →"
 ],
 "창가와 안쪽 조명은 왜 다를까요?": [
  "창가와 안쪽 조명은 왜 다를까요?",
  "Why does lighting differ near windows and deeper inside?",
  "窓際と室内の奥で明るさが違うのはなぜ？"
 ],
 "자연광 지도부터 빈 방의 밝기까지 5단계 · 약 1분": [
  "자연광 지도부터 빈 방의 밝기까지 5단계 · 약 1분",
  "From daylight maps to vacant rooms · 5 steps, about 1 minute",
  "昼光分布から空室の明るさまで · 5ステップ、約1分"
 ],
 "탈린공대 업무·실험동 / 지하 1층 – 지상 3층": [
  "탈린공대 업무·실험동 / 지하 1층 – 지상 3층",
  "TalTech offices and labs / B1–3F",
  "タリン工科大学の執務・実験棟／地下1階〜地上3階"
 ],
 "층 분해": [
  "층 분해",
  "Exploded floors",
  "各階を分離"
 ],
 "층 입체도": [
  "층 입체도",
  "3D floor view",
  "階別立体図"
 ],
 "평면도": [
  "평면도",
  "Floor plan",
  "平面図"
 ],
 "창으로 들어오는 햇빛": [
  "창으로 들어오는 햇빛",
  "Sunlight through windows",
  "窓から差し込む日光"
 ],
 "탈린 예보 불러오기": [
  "탈린 예보 불러오기",
  "Load Tallinn forecast",
  "タリンの予報を取得"
 ],
 "MET Norway · 요청 시 갱신 · 예보 적용 시 수동 조명 초기화": [
  "MET Norway · 요청 시 갱신 · 예보 적용 시 수동 조명 초기화",
  "MET Norway · Refresh on request · Applying forecast clears manual settings",
  "MET Norway · 手動更新 · 予報適用時に手動設定をリセット"
 ],
 "예시 날씨": [
  "예시 날씨",
  "Sample weather",
  "天候例"
 ],
 "북": [
  "북",
  "North",
  "北"
 ],
 "남": [
  "남",
  "South",
  "南"
 ],
 "동": [
  "동",
  "East",
  "東"
 ],
 "서": [
  "서",
  "West",
  "西"
 ],
 "청록선은 가장 가까운 창의 방향 · 주황점은 태양 경로": [
  "청록선은 가장 가까운 창의 방향 · 주황점은 태양 경로",
  "Teal line: nearest window direction · Orange dots: sun path",
  "青緑の線は最寄りの窓の方向 · 橙の点は太陽の軌道"
 ],
 "예보 출처와 계산 방법": [
  "예보 출처와 계산 방법",
  "Forecast source and method",
  "予報の出典と計算方法"
 ],
 "· 시간별 데이터 선별 및 변환.": [
  "· 시간별 데이터 선별 및 변환.",
  "· Selected and transformed hourly data.",
  "· 時間別データを抽出・変換。"
 ],
 "하루의 빛": [
  "하루의 빛",
  "Light throughout the day",
  "1日の光"
 ],
 "동향 아침": [
  "동향 아침",
  "East-facing morning",
  "東向きの朝"
 ],
 "오후 비구름": [
  "오후 비구름",
  "Afternoon rain clouds",
  "午後の雨雲"
 ],
 "야근 한 팀": [
  "야근 한 팀",
  "One team working late",
  "1チームが残業"
 ],
 "센서 미상": [
  "센서 미상",
  "Unknown sensor state",
  "センサー状態不明"
 ],
 "대피 훈련": [
  "대피 훈련",
  "Evacuation drill",
  "避難訓練"
 ],
 "춘분": [
  "춘분",
  "March equinox",
  "春分"
 ],
 "추분": [
  "추분",
  "September equinox",
  "秋分"
 ],
 "방위": [
  "방위",
  "Orientation",
  "方位"
 ],
 "IFC 창 방향": [
  "IFC 창 방향",
  "From the IFC file",
  "IFCの窓方位"
 ],
 "동향 가정": [
  "동향 가정",
  "Assume east",
  "東向きと仮定"
 ],
 "남향 가정": [
  "남향 가정",
  "Assume south",
  "南向きと仮定"
 ],
 "서향 가정": [
  "서향 가정",
  "Assume west",
  "西向きと仮定"
 ],
 "북향 가정": [
  "북향 가정",
  "Assume north",
  "北向きと仮定"
 ],
 "예보 시나리오": [
  "예보 시나리오",
  "Forecast scenario",
  "予報シナリオ"
 ],
 "오후 흐림": [
  "오후 흐림",
  "Cloudy afternoon",
  "午後は曇り"
 ],
 "비": [
  "비",
  "Rain",
  "雨"
 ],
 "종일 흐림": [
  "종일 흐림",
  "Cloudy all day",
  "終日曇り"
 ],
 "근무 시간": [
  "근무 시간",
  "Working hours",
  "勤務時間"
 ],
 "08–18시": [
  "08–18시",
  "08:00–18:00",
  "8〜18時"
 ],
 "10–20시": [
  "10–20시",
  "10:00–20:00",
  "10〜20時"
 ],
 "20–06시": [
  "20–06시",
  "20:00–06:00",
  "20〜翌6時"
 ],
 "선택 공간 재실": [
  "선택 공간 재실",
  "Selected room occupancy",
  "選択空間の在室状況"
 ],
 "공실": [
  "공실",
  "Vacant",
  "空室"
 ],
 "가상 센서": [
  "가상 센서",
  "Virtual sensor",
  "仮想センサー"
 ],
 "공실 최소 출력": [
  "공실 최소 출력",
  "Minimum vacant output",
  "空室時の最低出力"
 ],
 "블라인드": [
  "블라인드",
  "Blinds",
  "ブラインド"
 ],
 "열림": [
  "열림",
  "Open",
  "全開"
 ],
 "반개방": [
  "반개방",
  "Half open",
  "半開"
 ],
 "닫힘": [
  "닫힘",
  "Closed",
  "全閉"
 ],
 "색온도": [
  "색온도",
  "Color temperature",
  "色温度"
 ],
 "시간대별": [
  "시간대별",
  "By time of day",
  "時間帯別"
 ],
 "따뜻한 3000 K": [
  "따뜻한 3000 K",
  "Warm 3000 K",
  "暖色 3000 K"
 ],
 "중간 4000 K": [
  "중간 4000 K",
  "Neutral 4000 K",
  "中間色 4000 K"
 ],
 "집중 선호 5000 K": [
  "집중 선호 5000 K",
  "Focus preference 5000 K",
  "集中作業向け 5000 K"
 ],
 "자연광 연동": [
  "자연광 연동",
  "Daylight control",
  "昼光連動"
 ],
 "하루 재생": [
  "하루 재생",
  "Play day",
  "1日を再生"
 ],
 "훈련 종료 · 일반 제어 복귀": [
  "훈련 종료 · 일반 제어 복귀",
  "End drill · Restore normal control",
  "訓練終了 · 通常制御に戻す"
 ],
 "훈련 상태 · 재실·일광·수동 절전 명령 중단. 화면은 마지막 일반 조명 모의값을 고정합니다. 비상 조명·유도등·예비전원은 독립 설비이며 연동 상태 미확인입니다. 현장 비상 계획과 설비 담당자 확인이 필요합니다. 실제 피난 안내에 사용할 수 없습니다.": [
  "훈련 상태 · 재실·일광·수동 절전 명령 중단. 화면은 마지막 일반 조명 모의값을 고정합니다. 비상 조명·유도등·예비전원은 독립 설비이며 연동 상태 미확인입니다. 현장 비상 계획과 설비 담당자 확인이 필요합니다. 실제 피난 안내에 사용할 수 없습니다.",
  "Drill active · Occupancy, daylight and manual energy-saving commands are suspended. The display holds the last simulated normal lighting state. Emergency lights, exit signs and backup power are independent systems with unverified connectivity. Check the site emergency plan and consult facilities staff. Do not use for evacuation guidance.",
  "訓練中 · 在室・昼光・手動の省エネ指令を停止し、直前の通常照明の模擬値を表示します。非常灯・誘導灯・予備電源は独立設備で連動状態は未確認です。現場の緊急計画と設備担当者に確認してください。実際の避難誘導には使用できません。"
 ],
 "IFC에서 재구성한 건물 단면. 방을 누르거나 오른쪽 목록에서 선택하세요.": [
  "IFC에서 재구성한 건물 단면. 방을 누르거나 오른쪽 목록에서 선택하세요.",
  "Building section reconstructed from IFC. Select a room here or in the list on the right.",
  "IFCから復元した建物断面です。部屋を押すか右の一覧から選択してください。"
 ],
 "축소": [
  "축소",
  "Zoom out",
  "縮小"
 ],
 "회전": [
  "회전",
  "Rotate",
  "回転"
 ],
 "초기 시점": [
  "초기 시점",
  "Initial view",
  "初期視点"
 ],
 "드래그로 회전 · 공간 선택 · 확대 후 드래그로 이동": [
  "드래그로 회전 · 공간 선택 · 확대 후 드래그로 이동",
  "Drag to rotate · Select a space · Drag to pan when zoomed",
  "ドラッグで回転 · 空間を選択 · 拡大後はドラッグで移動"
 ],
 "자연광 분포 보기": [
  "자연광 분포 보기",
  "Show daylight distribution",
  "昼光分布を表示"
 ],
 "선택 공간": [
  "선택 공간",
  "Selected space",
  "選択空間"
 ],
 "점등": [
  "점등",
  "Lights on",
  "点灯"
 ],
 "소등": [
  "소등",
  "Lights off",
  "消灯"
 ],
 "창호": [
  "창호",
  "Windows",
  "窓"
 ],
 "선택 공간 · 24시간 조명 출력": [
  "선택 공간 · 24시간 조명 출력",
  "Selected space · 24-hour lighting output",
  "選択空間 · 24時間の照明出力"
 ],
 "회색은 일광 보정 전, 초록은 보정 후입니다. 막대를 눌러 시간을 바꿉니다. 현재 재실 선택을 하루에 적용한 비교이며 수동 설정은 제외합니다.": [
  "회색은 일광 보정 전, 초록은 보정 후입니다. 막대를 눌러 시간을 바꿉니다. 현재 재실 선택을 하루에 적용한 비교이며 수동 설정은 제외합니다.",
  "Gray shows output before daylight correction, green after. Select a bar to change the hour. Current occupancy applies all day. Manual settings are excluded.",
  "灰色は昼光補正前、緑は補正後です。棒を押して時刻を変更できます。現在の在室条件を終日適用し、手動設定は除外します。"
 ],
 "운량 예보 CSV": [
  "운량 예보 CSV",
  "Cloud cover forecast CSV",
  "雲量予報CSV"
 ],
 "hour,cloud_percent 두 열 · 0~23시 순서 · 정수 0~100": [
  "hour,cloud_percent 두 열 · 0~23시 순서 · 정수 0~100",
  "Two columns: hour,cloud_percent · Hours 0–23 in order · Integers 0–100",
  "hour,cloud_percent の2列 · 0〜23時順 · 0〜100の整数"
 ],
 "공간별 점등 계획": [
  "공간별 점등 계획",
  "Lighting plan by space",
  "空間別点灯計画"
 ],
 "공간 선택": [
  "공간 선택",
  "Select space",
  "空間を選択"
 ],
 "이 공간 자동 조절": [
  "이 공간 자동 조절",
  "Automate this space",
  "この空間を自動調整"
 ],
 "평균 출력 / 수동 조절": [
  "평균 출력 / 수동 조절",
  "Average output / Manual control",
  "平均出力／手動調整"
 ],
 "밝기": [
  "밝기",
  "Brightness",
  "明るさ"
 ],
 "끄기": [
  "끄기",
  "Turn off",
  "消灯"
 ],
 "공간에 모의 적용": [
  "공간에 모의 적용",
  "Simulate in this space",
  "この空間に模擬適用"
 ],
 "되돌리기": [
  "되돌리기",
  "Undo",
  "元に戻す"
 ],
 "건물 전체": [
  "건물 전체",
  "Entire building",
  "建物全体"
 ],
 "자동으로": [
  "자동으로",
  "Automatic",
  "自動に戻す"
 ],
 "현재 가상 전력": [
  "현재 가상 전력",
  "Current simulated power",
  "現在の仮想電力"
 ],
 "가상 점등 수": [
  "가상 점등 수",
  "Simulated lights on",
  "仮想点灯数"
 ],
 "시나리오 시각": [
  "시나리오 시각",
  "Scenario time",
  "シナリオ時刻"
 ],
 "합성 재실과 일광을 적용합니다. 시각이나 환경 조건을 바꾸면 수동 설정이 만료됩니다. 색온도는 전체 보기의 선호 색상입니다.": [
  "합성 재실과 일광을 적용합니다. 시각이나 환경 조건을 바꾸면 수동 설정이 만료됩니다. 색온도는 전체 보기의 선호 색상입니다.",
  "Occupancy and daylight are simulated. Manual settings expire when time or conditions change. Color temperature is a visual preference for the entire view.",
  "合成した在室・昼光条件を適用します。時刻や環境条件の変更で手動設定が失効します。色温度は表示全体の好みの色です。"
 ],
 "같은 건물의 환경 기록": [
  "같은 건물의 환경 기록",
  "Environmental records from this building",
  "同じ建物の環境記録"
 ],
 "2025. 4. 9. 원본 기록 시각 기준. 센서별 시간 중앙값의 최솟값과 최댓값입니다. 개별 방에 대응시키지 않았습니다.": [
  "2025. 4. 9. 원본 기록 시각 기준. 센서별 시간 중앙값의 최솟값과 최댓값입니다. 개별 방에 대응시키지 않았습니다.",
  "9 April 2025, original timestamps. Range of hourly medians by sensor. Sensors are not mapped to individual rooms.",
  "2025年4月9日、原記録の時刻基準。センサー別の時間中央値の最小値と最大値です。各部屋との対応付けはしていません。"
 ],
 "공개 BIM 기반 연구 시안": [
  "공개 BIM 기반 연구 시안",
  "Research prototype based on public BIM",
  "公開BIMに基づく研究用試作"
 ],
 "건물 형상은 공개 IFC를 단순화했습니다. 조명 위치·전력·재실·점등은 가상이며 발광 표현은 조도 계산이 아닙니다. 실제 장비에는 연결되지 않습니다.": [
  "건물 형상은 공개 IFC를 단순화했습니다. 조명 위치·전력·재실·점등은 가상이며 발광 표현은 조도 계산이 아닙니다. 실제 장비에는 연결되지 않습니다.",
  "Simplified public IFC geometry. Lighting locations, power, occupancy and switching are simulated. Glow effects do not represent illuminance calculations. No hardware is connected.",
  "公開IFCの形状を簡略化しています。照明位置・電力・在室・点灯は仮想で、発光表現は照度計算ではありません。実機には接続しません。"
 ],
 "선택 공간 · 동일 재실 조건에서 자연광 보정 전과 비교 · 첫 등 기준 · 모의 계산": [
  "선택 공간 · 동일 재실 조건에서 자연광 보정 전과 비교 · 첫 등 기준 · 모의 계산",
  "Selected space · Same occupancy before daylight correction · First light · Simulation",
  "選択空間 · 同じ在室条件で昼光補正前と比較 · 最初の灯具基準 · 模擬計算"
 ],
 "데이터 출처와 재구성 방법": [
  "데이터 출처와 재구성 방법",
  "Data sources and reconstruction",
  "データ出典と再構成方法"
 ],
 "Angeliki Veliskaki 외 11인 (2025),": [
  "Angeliki Veliskaki 외 11인 (2025),",
  "Angeliki Veliskaki and 11 others (2025),",
  "Angeliki Veliskaki ほか11名（2025年）、"
 ],
 "일사량과 조명 복구 · Aetherion": [
  "일사량과 조명 복구 · Aetherion",
  "Solar irradiance and lighting recovery · Aetherion",
  "日射量と照明復帰 · Aetherion"
 ],
 "일사량과 조명 복구": [
  "일사량과 조명 복구",
  "Solar irradiance and lighting recovery",
  "日射量と照明復帰"
 ],
 "실측 일사량 저장본 · 가상 단지와 창가 구역 48등 · 장비 연결 없음": [
  "실측 일사량 저장본 · 가상 단지와 창가 구역 48등 · 장비 연결 없음",
  "Archived irradiance measurements · Virtual campus and 48 window-zone lights · No devices connected",
  "実測日射量の記録 · 仮想施設群と窓際48灯 · 機器未接続"
 ],
 "가상 단지 · 하루 조광 정책 비교": [
  "가상 단지 · 하루 조광 정책 비교",
  "Virtual campus · Compare daily dimming policies",
  "仮想施設群 · 日別調光方式の比較"
 ],
 "4,800등": [
  "4,800등",
  "4,800 lights",
  "4,800灯"
 ],
 "24,000등": [
  "24,000등",
  "24,000 lights",
  "24,000灯"
 ],
 "저장본 장애 모의": [
  "저장본 장애 모의",
  "Simulate replay faults",
  "記録再生の障害模擬"
 ],
 "정상": [
  "정상",
  "Normal",
  "正常"
 ],
 "60분 지연": [
  "60분 지연",
  "60-minute delay",
  "60分遅延"
 ],
 "일사량 누락": [
  "일사량 누락",
  "Missing irradiance",
  "日射量欠測"
 ],
 "재수신 후 재단절": [
  "재수신 후 재단절",
  "Second outage after recovery",
  "受信復帰後に再断"
 ],
 "재실 신호 10% 누락": [
  "재실 신호 10% 누락",
  "10% missing occupancy signals",
  "在室信号10%欠測"
 ],
 "일사량 장애는 아래 재생과 공유합니다. 재실 누락은 단지에만 적용합니다.": [
  "일사량 장애는 아래 재생과 공유합니다. 재실 누락은 단지에만 적용합니다.",
  "Irradiance faults also affect replay below. Occupancy loss only affects the campus.",
  "日射障害は下の再生にも反映し、在室欠測は施設群のみに適用します。"
 ],
 "정책별 하루 추정 전력량과 재실 중 모의 밝기 부족": [
  "정책별 하루 추정 전력량과 재실 중 모의 밝기 부족",
  "Estimated daily energy and simulated occupied brightness shortfalls by policy",
  "方式別の推定日間電力量と在室中の模擬明るさ不足"
 ],
 "절감률": [
  "절감률",
  "Savings",
  "削減率"
 ],
 "부족¹": [
  "부족¹",
  "Shortfall¹",
  "不足¹"
 ],
 "¹ 재실 중 모의 밝기 점수가 80 미만인 구역·시간. 판정 불가는 제외합니다.": [
  "¹ 재실 중 모의 밝기 점수가 80 미만인 구역·시간. 판정 불가는 제외합니다.",
  "¹ Occupied zone-hours scoring below 80 in simulated brightness. Unassessed samples excluded.",
  "¹ 在室中の模擬明るさスコアが80未満の区画・時間。判定不能は除外します。"
 ],
 "무선 장애 대응과 투자 검토": [
  "무선 장애 대응과 투자 검토",
  "Wireless outage response and investment review",
  "無線障害対応と投資検討"
 ],
 "재실 80%": [
  "재실 80%",
  "80% when occupied",
  "在室時80%"
 ],
 "창가값 일괄": [
  "창가값 일괄",
  "Apply window values to all",
  "窓際の値を一律適用"
 ],
 "구역별 일광": [
  "구역별 일광",
  "Daylight by zone",
  "区画別昼光"
 ],
 "가상 구역 우선순위 · 상위 5곳": [
  "가상 구역 우선순위 · 상위 5곳",
  "Virtual zone priorities · Top 5",
  "仮想区画の優先順位 · 上位5件"
 ],
 "목록": [
  "목록",
  "List",
  "一覧"
 ],
 "예약 대비 절감량": [
  "예약 대비 절감량",
  "Savings vs schedule",
  "時間指定比の削減量"
 ],
 "이상 징후 점검": [
  "이상 징후 점검",
  "Inspect anomalies",
  "異常の兆候を点検"
 ],
 "복구 절감 후보": [
  "복구 절감 후보",
  "Recovery savings candidates",
  "復旧による削減候補"
 ],
 "UTC 정시 · 정상 통신 절감량 기준. 밝기 부족, 입력 불확실성, 통신 단절 중 빈 구역 점등은 점검 목록으로 분리합니다. 가상 48등 구역이며 실제 건물 계량값이나 장치 진단이 아닙니다.": [
  "UTC 정시 · 정상 통신 절감량 기준. 밝기 부족, 입력 불확실성, 통신 단절 중 빈 구역 점등은 점검 목록으로 분리합니다. 가상 48등 구역이며 실제 건물 계량값이나 장치 진단이 아닙니다.",
  "Hourly UTC samples ranked by savings under normal communication. Shortfalls, uncertain inputs and vacant lighting during outages are flagged separately. Simulated 48-light zones, independent of real meters and device diagnostics.",
  "UTC正時の正常通信時の削減量で比較します。明るさ不足、入力の不確かさ、通信断中の空室点灯は点検一覧に分けます。仮想48灯区画であり実測値や機器診断ではありません。"
 ],
 "통신 상태별 하루 모의 결과": [
  "통신 상태별 하루 모의 결과",
  "Daily simulation by connection state",
  "通信状態別の日間シミュレーション"
 ],
 "대응": [
  "대응",
  "Response",
  "対応"
 ],
 "점등 h/등": [
  "점등 h/등",
  "On h/light",
  "点灯 h/灯"
 ],
 "매 10구역 중 한 곳의 제어등이 10시 출력을 유지하거나 자체 설정 80%로 켜집니다. 통신 중단은 가상 시나리오입니다. 점등 시간은 고정등을 제외한 일평균입니다.": [
  "매 10구역 중 한 곳의 제어등이 10시 출력을 유지하거나 자체 설정 80%로 켜집니다. 통신 중단은 가상 시나리오입니다. 점등 시간은 고정등을 제외한 일평균입니다.",
  "In one in ten zones controlled lights hold 10:00 output or use a local 80% setting. Outages are simulated. Average daily hours exclude fixed lights.",
  "10区画に1か所で制御灯が10時の出力を維持するかローカル設定80%で点灯します。通信断は仮想です。点灯時間は固定灯を除く日平均です。"
 ],
 "예시 가정 변경 · 실측 요금 및 장비 사양 아님": [
  "예시 가정 변경 · 실측 요금 및 장비 사양 아님",
  "Edit assumptions · Example rates and specifications",
  "設定例の変更 · 実際の料金・機器仕様ではありません"
 ],
 "전기 단가 (원/kWh)": [
  "전기 단가 (원/kWh)",
  "Electricity rate (KRW/kWh)",
  "電気単価（ウォン/kWh）"
 ],
 "연간 운영일": [
  "연간 운영일",
  "Annual operating days",
  "年間稼働日数"
 ],
 "추가 투자비 (원)": [
  "추가 투자비 (원)",
  "Additional investment (KRW)",
  "追加投資額（ウォン）"
 ],
 "기준 점등 수명 (h)": [
  "기준 점등 수명 (h)",
  "Reference operating life (h)",
  "基準点灯寿命（h）"
 ],
 "누적 점등 (h)": [
  "누적 점등 (h)",
  "Cumulative hours (h)",
  "累積点灯時間（h）"
 ],
 "조명 모의의 실측 입력은 저장 일사량뿐입니다. 예약 대비 정상 통신일의 차이를 운영일만큼 반복하고 나머지 날은 제외합니다. 일사량·재실 결측 설정은 유지합니다. 회수기간은 추가 투자비를 연간 절감액으로 나눈 값으로 금융·유지비는 제외합니다. 점등은 밝기와 무관하게 계산하며 실제 고장 시점이나 보증 수명이 아닙니다.": [
  "조명 모의의 실측 입력은 저장 일사량뿐입니다. 예약 대비 정상 통신일의 차이를 운영일만큼 반복하고 나머지 날은 제외합니다. 일사량·재실 결측 설정은 유지합니다. 회수기간은 추가 투자비를 연간 절감액으로 나눈 값으로 금융·유지비는 제외합니다. 점등은 밝기와 무관하게 계산하며 실제 고장 시점이나 보증 수명이 아닙니다.",
  "Archived irradiance is the only measured lighting input. We repeat normal communication savings vs schedule on operating days only, retaining missing data settings. Simple payback divides extra investment by annual savings and excludes finance and maintenance. Hours count regardless of brightness and predict neither failure nor warranty life.",
  "実測入力は記録日射量のみです。欠測設定を維持し正常通信日の時間指定との差を稼働日数分だけ繰り返します。回収期間は追加投資額を年間削減額で割り、金融・保守費を除きます。明るさに関係なく点灯時間を数え、故障時期や保証寿命は示しません。"
 ],
 "모의 가정과 누락 처리": [
  "모의 가정과 누락 처리",
  "Simulation assumptions and missing data",
  "模擬条件と欠測処理"
 ],
 "UTC 08–18시 예약 대비 비교합니다. 각 정시 표본이 한 시간을 대표한다고 가정합니다. 48등 중 한 등은 항상 켜고 나머지는 출력에 비례해 전력을 계산합니다. 등당 정격은 30 W입니다.": [
  "UTC 08–18시 예약 대비 비교합니다. 각 정시 표본이 한 시간을 대표한다고 가정합니다. 48등 중 한 등은 항상 켜고 나머지는 출력에 비례해 전력을 계산합니다. 등당 정격은 30 W입니다.",
  "Baseline schedule 08:00–18:00 UTC. Each sample represents one hour. One of 48 lights stays on. The rest draw power proportional to output. Each is rated at 30 W.",
  "UTC 8〜18時の時間指定と比較します。正時の標本を1時間分とし、48灯中1灯は常時点灯、残りは出力に比例して消費します。定格は1灯30 Wです。"
 ],
 "재실은 합성값입니다. 재실 입력 누락 시 자동 정책은 80%를 유지하며 일사량 누락·지연 시 일광 보정을 중지합니다. 두 입력 중 하나라도 없으면 해당 재실 표본은 한 번만 판정 불가로 셉니다. 전력량에는 포함합니다.": [
  "재실은 합성값입니다. 재실 입력 누락 시 자동 정책은 80%를 유지하며 일사량 누락·지연 시 일광 보정을 중지합니다. 두 입력 중 하나라도 없으면 해당 재실 표본은 한 번만 판정 불가로 셉니다. 전력량에는 포함합니다.",
  "Occupancy is synthetic. Automatic control holds 80% for missing occupancy and stops daylight correction for missing or delayed irradiance. Each occupied sample missing either input counts once as unassessed and still contributes to energy.",
  "在室は合成値です。在室欠測時は80%を維持し、日射量欠測・遅延時は昼光補正を停止します。どちらかが欠けた在室標本は判定不能として1回だけ数え、電力量には含めます。"
 ],
 "밝기 점수는 출력에 구역별 일광 기여를 더한 가정값입니다. 실제 조도나 쾌적성을 측정하지 않습니다. 판정 가능 범위가 다르면 부족 건수만으로 정책을 비교할 수 없습니다.": [
  "밝기 점수는 출력에 구역별 일광 기여를 더한 가정값입니다. 실제 조도나 쾌적성을 측정하지 않습니다. 판정 가능 범위가 다르면 부족 건수만으로 정책을 비교할 수 없습니다.",
  "Scores add assumed zone daylight to output. Actual illuminance and comfort are not measured. Shortfall counts alone cannot compare policies with different coverage.",
  "明るさスコアは出力に区画別昼光を加えた仮定値です。実照度や快適性は測定しません。判定範囲が異なる場合は不足件数だけで比較できません。"
 ],
 "별도 사무동 · 건물 전체 전력량": [
  "별도 사무동 · 건물 전체 전력량",
  "Separate office building · Total electricity",
  "別のオフィス棟 · 建物全体の電力量"
 ],
 "비교 단위": [
  "비교 단위",
  "Comparison unit",
  "比較単位"
 ],
 "월 합계 kWh": [
  "월 합계 kWh",
  "Monthly total kWh",
  "月合計 kWh"
 ],
 "일평균 kWh/일": [
  "일평균 kWh/일",
  "Daily average kWh/day",
  "日平均 kWh/日"
 ],
 "실제 계량 기록 · 조명 외 부하 포함 · 위 가상 단지와 다른 건물입니다. 조명 절감액과 회수기간 계산에는 쓰지 않습니다.": [
  "실제 계량 기록 · 조명 외 부하 포함 · 위 가상 단지와 다른 건물입니다. 조명 절감액과 회수기간 계산에는 쓰지 않습니다.",
  "Meter readings include other loads. This building is separate from the virtual campus. Readings are excluded from lighting savings and payback.",
  "照明以外の負荷を含む実測です。仮想施設群とは別の建物で照明削減額や回収期間には使いません。"
 ],
 "파랑 2016년 / 주황 2017년 · 같은 눈금 · 월 선택": [
  "파랑 2016년 / 주황 2017년 · 같은 눈금 · 월 선택",
  "Blue 2016 / Orange 2017 · Same scale · Select month",
  "青2016年／橙2017年 · 同一目盛 · 月を選択"
 ],
 "전년 동월 비교": [
  "전년 동월 비교",
  "Same month last year",
  "前年同月比"
 ],
 "월별 자료를 확인할 수 없습니다.": [
  "월별 자료를 확인할 수 없습니다.",
  "Monthly data unavailable.",
  "月別データを確認できません。"
 ],
 "출처 Miller et al. ·": [
  "출처 Miller et al. ·",
  "Source: Miller et al. ·",
  "出典 Miller et al. ·"
 ],
 "· Robin_office_Dina · 월별 재집계": [
  "· Robin_office_Dina · 월별 재집계",
  "· Robin_office_Dina · Monthly aggregation",
  "· Robin_office_Dina · 月別再集計"
 ],
 "창가 한 구역 · 시간별 재생": [
  "창가 한 구역 · 시간별 재생",
  "One window zone · Hourly replay",
  "窓際1区画 · 時間別再生"
 ],
 "장애 모의 시 10–14시 UTC 입력을 제외합니다. 재단절 시나리오는 15시 수신 후 16시에도 누락됩니다. 30분 초과 자료는 제외합니다.": [
  "장애 모의 시 10–14시 UTC 입력을 제외합니다. 재단절 시나리오는 15시 수신 후 16시에도 누락됩니다. 30분 초과 자료는 제외합니다.",
  "Outages exclude 10:00–14:00 UTC samples. In a second outage, data returns at 15:00 and drops again at 16:00. Readings older than 30 minutes are excluded.",
  "障害時はUTC 10〜14時の入力を除きます。再断では15時に復帰し16時に再び欠測します。30分を超えた資料は除外します。"
 ],
 "저장본 재생": [
  "저장본 재생",
  "Replay archive",
  "記録を再生"
 ],
 "정지": [
  "정지",
  "Stop",
  "停止"
 ],
 "정시 표본만으로 중간 시간의 수신 상태나 연속 복구 여부는 확인할 수 없습니다.": [
  "정시 표본만으로 중간 시간의 수신 상태나 연속 복구 여부는 확인할 수 없습니다.",
  "Hourly samples cannot confirm reception between readings or continuous recovery.",
  "毎正時の標本だけでは途中の受信状態や継続的復旧は確認できません。"
 ],
 "저장본 시각 (UTC)": [
  "저장본 시각 (UTC)",
  "Recorded time (UTC)",
  "記録時刻（UTC）"
 ],
 "시각 UTC": [
  "시각 UTC",
  "Hour UTC",
  "時刻 UTC"
 ],
 "정상 %": [
  "정상 %",
  "Normal %",
  "正常 %"
 ],
 "선택 %": [
  "선택 %",
  "Selected %",
  "選択 %"
 ],
 "직전 정시 → 해당 정시의 모의 출력입니다. 행을 누르면 그 시각에 멈춥니다.": [
  "직전 정시 → 해당 정시의 모의 출력입니다. 행을 누르면 그 시각에 멈춥니다.",
  "Simulated output from the previous hour to this hour. Select a row to pause there.",
  "前の正時からこの正時までの模擬出力です。行を押すとその時刻で停止します。"
 ],
 "직전 시각과 달라진 이유": [
  "직전 시각과 달라진 이유",
  "What changed since the previous hour?",
  "前の時刻から変化した理由"
 ],
 "정상 수신 시의 전력 변화에 장애로 인한 추가 전력의 변화를 더하면 직전 시각 대비 모의 전력 변화가 됩니다. 두 효과가 서로 상쇄될 수도 있습니다.": [
  "정상 수신 시의 전력 변화에 장애로 인한 추가 전력의 변화를 더하면 직전 시각 대비 모의 전력 변화가 됩니다. 두 효과가 서로 상쇄될 수도 있습니다.",
  "Simulated power change equals the normal change plus the change in extra power due to the fault. These effects can offset each other.",
  "通常受信時の電力変化と障害による追加電力の変化の和が前時刻からの模擬電力変化です。両者が相殺される場合もあります。"
 ],
 "전력 한도 초과 · 신규와 악화 비교": [
  "전력 한도 초과 · 신규와 악화 비교",
  "Power limit · New vs worsening overruns",
  "電力上限超過 · 新規と悪化を比較"
 ],
 "가상 구역 한도 (W)": [
  "가상 구역 한도 (W)",
  "Virtual zone limit (W)",
  "仮想区画上限（W）"
 ],
 "장애로 추가 초과한 시각 UTC": [
  "장애로 추가 초과한 시각 UTC",
  "New overruns due to outage, UTC",
  "障害で新たに超過した時刻 UTC"
 ],
 "위 시각은 정상 수신 시 한도 이하였습니다.": [
  "위 시각은 정상 수신 시 한도 이하였습니다.",
  "Normal reception stayed within the limit at these times.",
  "上記時刻は正常受信なら上限以内です。"
 ],
 "한도 초과분 · 정상 → 장애 (증가량)": [
  "한도 초과분 · 정상 → 장애 (증가량)",
  "Excess · Normal → outage (increase)",
  "超過分 · 正常 → 障害（増加量）"
 ],
 "기존 초과가 악화된 시각 UTC": [
  "기존 초과가 악화된 시각 UTC",
  "Existing overruns that worsened, UTC",
  "既存の超過が悪化した時刻 UTC"
 ],
 "UTC 정시 표본이며 초과 지속 시간은 알 수 없습니다.": [
  "UTC 정시 표본이며 초과 지속 시간은 알 수 없습니다.",
  "Hourly UTC samples cannot establish overrun duration.",
  "UTC毎正時の標本で超過の継続時間は不明です。"
 ],
 "정상 대비 순간 전력 차이 · 정시 표본 기준": [
  "정상 대비 순간 전력 차이 · 정시 표본 기준",
  "Instantaneous power difference vs normal · Hourly samples",
  "正常時との瞬時電力差 · 正時標本"
 ],
 "전력 증가가 가장 큰 시각으로 이동": [
  "전력 증가가 가장 큰 시각으로 이동",
  "Jump to largest power increase",
  "電力増加が最大の時刻へ"
 ],
 "복구 방식 선택 · 모의 비교": [
  "복구 방식 선택 · 모의 비교",
  "Choose recovery method · Simulation",
  "復帰方式を選択 · 模擬比較"
 ],
 "가상 A1 한 구역 · 15:00–15:10 UTC 고정": [
  "가상 A1 한 구역 · 15:00–15:10 UTC 고정",
  "Virtual zone A1 · Fixed at 15:00–15:10 UTC",
  "仮想A1区画 · UTC 15:00〜15:10固定"
 ],
 "일사량 누락 후 복구 비교하기": [
  "일사량 누락 후 복구 비교하기",
  "Compare recovery after missing irradiance",
  "日射量欠測後の復帰を比較"
 ],
 "분당 최대 출력 감소폭": [
  "분당 최대 출력 감소폭",
  "Maximum output decrease per minute",
  "1分あたりの最大出力低下幅"
 ],
 "작은 변화": [
  "작은 변화",
  "Small step",
  "小幅"
 ],
 "중간 단계": [
  "중간 단계",
  "Medium step",
  "中間段階"
 ],
 "즉시 복구": [
  "즉시 복구",
  "Immediate recovery",
  "即時復帰"
 ],
 "구역 한도 (W) · 정시 비교와 공유": [
  "구역 한도 (W) · 정시 비교와 공유",
  "Zone limit (W) · Shared with hourly comparison",
  "区画上限（W） · 時間別比較と共通"
 ],
 "복구 10분 중 한도 초과 시간": [
  "복구 10분 중 한도 초과 시간",
  "Time above limit during 10-minute recovery",
  "復帰10分間の上限超過時間"
 ],
 "허용 초과 시간": [
  "허용 초과 시간",
  "Allowed overrun duration",
  "許容超過時間"
 ],
 "0분": [
  "0분",
  "0 min",
  "0分"
 ],
 "1분": [
  "1분",
  "1 min",
  "1分"
 ],
 "2분": [
  "2분",
  "2 min",
  "2分"
 ],
 "3분": [
  "3분",
  "3 min",
  "3分"
 ],
 "4분": [
  "4분",
  "4 min",
  "4分"
 ],
 "5분": [
  "5분",
  "5 min",
  "5分"
 ],
 "6분": [
  "6분",
  "6 min",
  "6分"
 ],
 "7분": [
  "7분",
  "7 min",
  "7分"
 ],
 "8분": [
  "8분",
  "8 min",
  "8分"
 ],
 "9분": [
  "9분",
  "9 min",
  "9分"
 ],
 "10분": [
  "10분",
  "10 min",
  "10分"
 ],
 "이 방식으로 모의 비교": [
  "이 방식으로 모의 비교",
  "Simulate with this method",
  "この方式で模擬比較"
 ],
 "허용 시간을 만족하는 최소 모의 한도": [
  "허용 시간을 만족하는 최소 모의 한도",
  "Minimum simulated limit meeting time allowance",
  "許容時間を満たす最小の模擬上限"
 ],
 "차이는 현재 입력값보다 높은 전력입니다. 설정은 바뀌지 않으며 실제 설비 한도 변경을 권장하지 않습니다.": [
  "차이는 현재 입력값보다 높은 전력입니다. 설정은 바뀌지 않으며 실제 설비 한도 변경을 권장하지 않습니다.",
  "Difference above your current input. Settings remain unchanged. No equipment limit change is recommended.",
  "差は現在の入力を上回る電力です。設定は変わりません。実設備の上限変更を推奨するものではありません。"
 ],
 "15시 일사량이 다르면?": [
  "15시 일사량이 다르면?",
  "What if irradiance at 15:00 differs?",
  "15時の日射量が違ったら？"
 ],
 "가정 폭 (W/m²)": [
  "가정 폭 (W/m²)",
  "Assumed variation (W/m²)",
  "仮定する変動幅（W/m²）"
 ],
 "일사량 / 현재 방식 초과 시간 · 가장 완만한 충족 방식": [
  "일사량 / 현재 방식 초과 시간 · 가장 완만한 충족 방식",
  "Irradiance / Current overrun duration · Most gradual qualifying method",
  "日射量／現在の方式の超過時間 · 条件を満たす最も緩やかな方式"
 ],
 "하한은 0으로 제한합니다. 가정 폭은 센서의 측정 오차나 신뢰구간이 아닙니다. 위 선택은 관측값 기준입니다. 즉시 복구는 각 가정의 목표 출력에 한 번에 도달합니다.": [
  "하한은 0으로 제한합니다. 가정 폭은 센서의 측정 오차나 신뢰구간이 아닙니다. 위 선택은 관측값 기준입니다. 즉시 복구는 각 가정의 목표 출력에 한 번에 도달합니다.",
  "Lower bound is zero. Variation is neither sensor error nor a confidence interval. Selection uses observed data. Immediate recovery reaches each assumed target in one step.",
  "下限は0です。変動幅はセンサー誤差や信頼区間ではありません。上の選択は観測値基準です。即時復帰は各仮定の目標に一度で到達します。"
 ],
 "15시 일사량 고정 · 분 단위 모의값 · 한도와 같으면 제외": [
  "15시 일사량 고정 · 분 단위 모의값 · 한도와 같으면 제외",
  "Fixed 15:00 irradiance · Minute simulation · Equality excluded",
  "15時の日射量固定 · 分単位模擬値 · 上限と同値は除外"
 ],
 "선택 기준과 모의 한계": [
  "선택 기준과 모의 한계",
  "Selection criteria and simulation limits",
  "選択基準と模擬の限界"
 ],
 "분당 감소폭이 작으면 첫 출력 변화가 작아지고 높은 출력이 더 오래 유지됩니다. 추가 Wh는 즉시 복구보다 10분 동안 더 쓴 전력량입니다. 위 재생은 즉시 복구 기준이며 선택값은 이 비교에만 쓰입니다.": [
  "분당 감소폭이 작으면 첫 출력 변화가 작아지고 높은 출력이 더 오래 유지됩니다. 추가 Wh는 즉시 복구보다 10분 동안 더 쓴 전력량입니다. 위 재생은 즉시 복구 기준이며 선택값은 이 비교에만 쓰입니다.",
  "Smaller steps soften the first change but keep output high longer. Extra Wh is energy above immediate recovery over 10 minutes. Replay uses immediate recovery. Selection applies only here.",
  "減少幅が小さいほど初回の変化が小さく、高出力が長く続きます。追加Whは即時復帰より10分間に多く使う電力量です。上の再生は即時復帰で、選択はこの比較のみです。"
 ],
 "15시 저장 일사량과 재실을 고정하고 매 분 시작에 출력을 바꿉니다. 출력 비율은 조도나 체감 밝기를 직접 나타내지 않습니다. 실제 기기 응답, 눈부심, 쾌적성은 평가하지 않았습니다. 하루 또는 건물 전체 절감량으로 환산할 수 없습니다.": [
  "15시 저장 일사량과 재실을 고정하고 매 분 시작에 출력을 바꿉니다. 출력 비율은 조도나 체감 밝기를 직접 나타내지 않습니다. 실제 기기 응답, 눈부심, 쾌적성은 평가하지 않았습니다. 하루 또는 건물 전체 절감량으로 환산할 수 없습니다.",
  "Irradiance and occupancy stay at 15:00 values. Output changes at each minute start. Output percentage does not directly indicate illuminance or perceived brightness. Device response, glare and comfort are untested. Do not extrapolate to daily or building savings.",
  "15時の日射量と在室を固定し毎分の開始時に出力を変えます。出力率は照度や体感の明るさを直接示しません。実機応答・まぶしさ・快適性は未評価で、日間や建物全体の削減量には換算できません。"
 ],
 "Source:": [
  "출처:",
  "Source:",
  "出典："
 ],
 "· KLO, 2026-12-20 UTC. 10분 평균 일사량을 매 정시 발췌했습니다. 재실 조건은 고정하며 전력과 장애는 모의값입니다.": [
  "· KLO, 2026-12-20 UTC. 10분 평균 일사량을 매 정시 발췌했습니다. 재실 조건은 고정하며 전력과 장애는 모의값입니다.",
  "· KLO, 2026-12-20 UTC. Hourly extracts of 10-minute mean irradiance. Occupancy is fixed. Power and faults are simulated.",
  "· KLO、2026-12-20 UTC。10分平均日射量を毎正時に抽出しました。在室は固定し電力と障害は模擬値です。"
 ],
 "동별 20·32·48층, 층마다 업무 12구역(13등 2곳, 12등 10곳)과 회의실 6구역(각 9등)입니다. 30 W 등기구의 출력에 비례한 순간 전력을 합산합니다. 예약은 07–22시 점등합니다. 재실 시 일광 정책은 85%에서 창가 거리·날씨·시각에 따른 보정값을 빼고 최소 15%를 유지합니다. 재실만 적용하면 100%입니다. 빈 구역은 소등하고 재실 누락 시 100%, 통신 장애 등은 두 안 모두 60% 고정입니다. 모의 적용은 비교안 선택 상태만 유지하며 실제 권한 확인이나 제어는 없습니다.": [
  "동별 20·32·48층, 층마다 업무 12구역(13등 2곳, 12등 10곳)과 회의실 6구역(각 9등)입니다. 30 W 등기구의 출력에 비례한 순간 전력을 합산합니다. 예약은 07–22시 점등합니다. 재실 시 일광 정책은 85%에서 창가 거리·날씨·시각에 따른 보정값을 빼고 최소 15%를 유지합니다. 재실만 적용하면 100%입니다. 빈 구역은 소등하고 재실 누락 시 100%, 통신 장애 등은 두 안 모두 60% 고정입니다. 모의 적용은 비교안 선택 상태만 유지하며 실제 권한 확인이나 제어는 없습니다.",
  "Buildings have 20, 32 and 48 floors. Each floor has 12 work zones (two with 13 lights, ten with 12) and six meeting rooms with nine each. Power sums proportional outputs of 30 W lights. Scheduled hours are 07:00–22:00. Occupied daylight control starts at 85%, adjusts for window distance, weather and time, and stops at 15%. Occupancy alone uses 100%. Vacant zones switch off. Missing occupancy sets 100%. Disconnected lights stay at 60% in both cases. Simulation retains only the selected comparison, without authorization checks or device control.",
  "各棟20・32・48階で、各階に執務12区画（13灯が2区画、12灯が10区画）と会議室6室（各9灯）があります。30 W照明の出力に比例する瞬時電力を合計します。時間指定は7〜22時です。在室時の昼光制御は85%から窓までの距離・天候・時刻に応じて最低15%まで下げます。在室制御のみでは100%です。空室は消灯、在室欠測は100%、通信断の照明は両案とも60%固定です。模擬適用は比較案の選択のみ保持し、実際の権限確認や制御は行いません。"
 ],
 ")의 윤곽·높이·층수를 단순화했습니다. 창은 약 5m 간격의 가상 구역이며 층 높이는 균등합니다. 돌출부·곡면·주변 건물 그림자와 실제 내부 구조는 반영하지 않습니다. 교토는 호텔 저층부만, 마리나 베이는 세 동과 상부 구조물만 표시합니다. 운영사와 무관한 모의 실험입니다.": [
  ")의 윤곽·높이·층수를 단순화했습니다. 창은 약 5m 간격의 가상 구역이며 층 높이는 균등합니다. 돌출부·곡면·주변 건물 그림자와 실제 내부 구조는 반영하지 않습니다. 교토는 호텔 저층부만, 마리나 베이는 세 동과 상부 구조물만 표시합니다. 운영사와 무관한 모의 실험입니다.",
  ") are simplified to outlines, heights and floor counts. Windows represent virtual zones about 5 m apart with uniform floor heights. Projections, curves, neighboring shadows and interiors are omitted. Kyoto shows only the lower hotel section. Marina Bay shows only three towers and the upper structure. This simulation is independent of the operators.",
  "）の輪郭・高さ・階数を簡略化しました。窓は約5 m間隔の仮想区画で階高は均一です。突起・曲面・周辺建物の影・内部構造は省略しています。京都はホテル低層部のみ、マリーナベイは3棟と上部構造のみ表示します。運営者とは無関係の模擬実験です。"
 ],
 ". IFC 외벽·슬래브·지붕·문을 삼각망으로 변환하고 창을 단순화했습니다. 일부 형상은 생략될 수 있으며 비공개 세대 내부는 추정하지 않습니다.": [
  ". IFC 외벽·슬래브·지붕·문을 삼각망으로 변환하고 창을 단순화했습니다. 일부 형상은 생략될 수 있으며 비공개 세대 내부는 추정하지 않습니다.",
  ". IFC exterior walls, slabs, roofs and doors were triangulated and windows simplified. Some geometry may be omitted. Private residential interiors are not inferred.",
  "。IFCの外壁・床スラブ・屋根・扉を三角形メッシュに変換し、窓を簡略化しました。一部の形状は省略される場合があり、非公開の住戸内部は推定しません。"
 ],
 "현지 태양시와 도시의 근사 위도, 모델의 북쪽, 건물 중심에서 바깥으로 추정한 창 법선을 사용합니다. 일광 지수는 태양 고도·창 입사 방향·가상 구름 감쇠를 반영한 비교값입니다. 창마다 가상 조명 한 개를 두고 재실 시 출력은 100%에서 지수를 뺀 값(최소 10%), 비재실 시 10%입니다. 음영·투과율·실제 설비는 반영하지 않아 실제 조도나 절감률을 의미하지 않습니다. 층은 창 중심 높이 기준입니다.": [
  "현지 태양시와 도시의 근사 위도, 모델의 북쪽, 건물 중심에서 바깥으로 추정한 창 법선을 사용합니다. 일광 지수는 태양 고도·창 입사 방향·가상 구름 감쇠를 반영한 비교값입니다. 창마다 가상 조명 한 개를 두고 재실 시 출력은 100%에서 지수를 뺀 값(최소 10%), 비재실 시 10%입니다. 음영·투과율·실제 설비는 반영하지 않아 실제 조도나 절감률을 의미하지 않습니다. 층은 창 중심 높이 기준입니다.",
  "Uses local solar time, approximate city latitude, model north and outward window normals estimated from the building center. The daylight index combines solar elevation, incidence direction and simulated cloud attenuation. Each window has one virtual light. Occupied output equals 100% minus the index, with a 10% minimum. Vacant output is 10%. Shading, transmittance and real equipment are excluded, so values do not indicate actual illuminance or savings. Floors use window center heights.",
  "現地太陽時、都市の概略緯度、モデルの北、建物中心から外向きに推定した窓の法線を使用します。昼光指数は太陽高度・入射方向・仮想の雲による減衰を反映した比較値です。窓ごとに仮想照明1灯を置き、在室時は100%から指数を引いた出力（最低10%）、空室時は10%です。日影・透過率・実設備は含まず、実際の照度や削減率を示しません。階は窓中心の高さで判定します。"
 ],
 "탈린 건물 인근 고정 좌표의 시간별 기온·운량을 요청 시 가져옵니다. 외부 요청 시 브라우저의 IP가 제공자에게 전달됩니다. 사용자 위치는 수집하지 않습니다. 예보를 적용하면 수동 조명이 초기화됩니다. 외부 모드에서는 계절 선택 대신 각 예보 날짜와 경도를 사용합니다. 가로축은 불러온 시각부터 24시간입니다. 기온은 참고용입니다. 수평면 일사량은 1000 × 태양 고도의 사인(밤에는 0) × (1 − 0.75 × 운량 비율의 3.4제곱)으로 추정합니다. 실내 조도 모형은 같은 고도와 운량에 창 방위·거리·블라인드 투과율을 별도로 적용합니다. 일사량과 출력은 모의값이며 현장 계측과 다를 수 있습니다.": [
  "탈린 건물 인근 고정 좌표의 시간별 기온·운량을 요청 시 가져옵니다. 외부 요청 시 브라우저의 IP가 제공자에게 전달됩니다. 사용자 위치는 수집하지 않습니다. 예보를 적용하면 수동 조명이 초기화됩니다. 외부 모드에서는 계절 선택 대신 각 예보 날짜와 경도를 사용합니다. 가로축은 불러온 시각부터 24시간입니다. 기온은 참고용입니다. 수평면 일사량은 1000 × 태양 고도의 사인(밤에는 0) × (1 − 0.75 × 운량 비율의 3.4제곱)으로 추정합니다. 실내 조도 모형은 같은 고도와 운량에 창 방위·거리·블라인드 투과율을 별도로 적용합니다. 일사량과 출력은 모의값이며 현장 계측과 다를 수 있습니다.",
  "Hourly temperature and cloud cover are fetched on demand for fixed coordinates near the Tallinn building. The provider receives your browser IP address. Your location is not collected. Applying the forecast clears manual lighting. External mode uses forecast dates and longitude instead of season. The chart spans 24 hours from retrieval. Temperature is for reference. Horizontal irradiance is estimated as 1000 × sin(solar elevation), zero at night, multiplied by (1 − 0.75 × cloud fraction³·⁴). Indoor illuminance separately applies window orientation, distance and blind transmittance to the same sun elevation and clouds. Simulated irradiance and output may differ from site readings.",
  "タリンの建物付近の固定座標で時間別気温・雲量を要求時に取得します。提供元にブラウザーのIPアドレスが伝わります。利用者の位置は収集しません。予報適用時は手動照明をリセットします。外部モードは季節の代わりに予報日と経度を使い、取得時刻から24時間を表示します。気温は参考値です。水平面日射量は1000×太陽高度の正弦（夜間0）×（1−0.75×雲量比の3.4乗）で推定します。室内照度には同じ高度・雲量に窓方位・距離・ブラインド透過率を別途適用します。日射量と出力は模擬値で現場計測と異なる場合があります。"
 ],
 ". DS3_TalTech_V4.ifc와 Taltech.zip에서 공간 경계·건축 요소·일부 환경 기록을 추출하고 화면용으로 가공했습니다.": [
  ". DS3_TalTech_V4.ifc와 Taltech.zip에서 공간 경계·건축 요소·일부 환경 기록을 추출하고 화면용으로 가공했습니다.",
  ". Space boundaries, architectural elements and selected environmental records were extracted from DS3_TalTech_V4.ifc and Taltech.zip for display.",
  "。DS3_TalTech_V4.ifcとTaltech.zipから空間境界・建築要素・環境記録の一部を抽出し、表示用に加工しました。"
 ],
 "탈린 위도 59.4°와 태양시 기준 근사 태양 고도·방위를 사용합니다. IFC의 +Y를 북쪽으로 두고 공간 경계 인접 창의 긴 변과 등 위치에서 방향을 추정합니다. 창 폭·거리(제곱 감쇠와 지수 감쇠)·입사각·운량·투과율 0.65와 블라인드 설정을 반영한 간이 조도 모델입니다. 일부 내창과 외창의 오분류, 외부 차폐·반사·눈부심·인공조명 상호 영향 미반영으로 실제 조도 측정이나 설계 인증에 쓸 수 없습니다. 합성 업무 목표 500 lx, 정격 가정 600 lx. 미상은 80% 예시로 유지합니다. 색온도는 장면 미리보기이며 전력이나 집중력 개선으로 환산하지 않습니다. 날씨는 시나리오 또는 사용자 CSV입니다. 자체 시나리오의 시각과 측정 기록의 시계는 별개입니다.": [
  "탈린 위도 59.4°와 태양시 기준 근사 태양 고도·방위를 사용합니다. IFC의 +Y를 북쪽으로 두고 공간 경계 인접 창의 긴 변과 등 위치에서 방향을 추정합니다. 창 폭·거리(제곱 감쇠와 지수 감쇠)·입사각·운량·투과율 0.65와 블라인드 설정을 반영한 간이 조도 모델입니다. 일부 내창과 외창의 오분류, 외부 차폐·반사·눈부심·인공조명 상호 영향 미반영으로 실제 조도 측정이나 설계 인증에 쓸 수 없습니다. 합성 업무 목표 500 lx, 정격 가정 600 lx. 미상은 80% 예시로 유지합니다. 색온도는 장면 미리보기이며 전력이나 집중력 개선으로 환산하지 않습니다. 날씨는 시나리오 또는 사용자 CSV입니다. 자체 시나리오의 시각과 측정 기록의 시계는 별개입니다.",
  "Solar elevation and azimuth use Tallinn latitude 59.4° and solar time. Assuming IFC +Y is north, orientation is estimated from long edges of nearby windows and light positions. The simplified illuminance model uses window width, distance (inverse square and exponential decay), incidence angle, cloud cover, 0.65 transmittance and blinds. Window misclassification and omitted external shading, reflections, glare and lighting interactions preclude actual illuminance measurement or design certification. Assumed work target 500 lx and rated output 600 lx. Unknown states hold 80%. Color temperature is visual only and implies no power or focus benefit. Weather uses scenarios or uploaded CSV. Scenario time is separate from recorded timestamps.",
  "タリンの緯度59.4°と太陽時から太陽高度・方位を概算します。IFCの+Yを北とし、空間境界付近の窓の長辺と灯具位置から方向を推定します。窓幅・距離（逆二乗と指数減衰）・入射角・雲量・透過率0.65・ブラインドを用いた簡易照度モデルです。内窓と外窓の誤分類があり、外部遮蔽・反射・まぶしさ・人工照明の相互作用を含まないため、実測や設計認証には使えません。執務目標500 lx、定格600 lxを仮定し、不明時は例として80%を維持します。色温度は表示用で、電力や集中力の改善には換算しません。天候はシナリオまたは利用者のCSVで、シナリオ時刻と実測記録の時計は別です。"
 ],
 "공간과 벽체의 수평 투영을 사용해 층을 분해했습니다. 실내 경계에서 멀리 떨어진 외벽은 잘라냈습니다. 벽과 기둥 높이, 층 간격은 시인성을 위해 과장 또는 축소했습니다. 문·창은 위치 기호입니다. 원본에 IfcLightFixture 한 개만 있어 각 공간에 약 2.45m 간격의 가상 등기구를 배치했습니다. 하나에 30W와 출력 비례 전력을 가정합니다. 표시 번호는 IFC 공간 이름이며 예약용 회의실 번호와 별개입니다. 원본의 상세 설비 속성과 장치 ID는 포함하지 않았습니다.": [
  "공간과 벽체의 수평 투영을 사용해 층을 분해했습니다. 실내 경계에서 멀리 떨어진 외벽은 잘라냈습니다. 벽과 기둥 높이, 층 간격은 시인성을 위해 과장 또는 축소했습니다. 문·창은 위치 기호입니다. 원본에 IfcLightFixture 한 개만 있어 각 공간에 약 2.45m 간격의 가상 등기구를 배치했습니다. 하나에 30W와 출력 비례 전력을 가정합니다. 표시 번호는 IFC 공간 이름이며 예약용 회의실 번호와 별개입니다. 원본의 상세 설비 속성과 장치 ID는 포함하지 않았습니다.",
  "Floors are separated using horizontal projections of spaces and walls. Distant exterior walls are clipped. Wall and column heights and floor spacing are scaled for visibility. Doors and windows are symbols. The source contains only one IfcLightFixture, so virtual lights are spaced about 2.45 m apart in each space. Each draws 30 W at full output with proportional power. Labels are IFC space names, independent of booking numbers. Detailed equipment properties and device IDs are omitted.",
  "空間と壁の水平投影で階を分離し、室内境界から遠い外壁を切り取りました。壁・柱の高さと階間隔は見やすく調整しています。扉・窓は位置記号です。原本にIfcLightFixtureが1件しかないため、各空間に約2.45 m間隔で仮想照明を配置しました。1灯30 Wで出力に比例する電力を仮定します。番号はIFC空間名で予約用の会議室番号とは別です。詳細な設備属性と機器IDは含みません。"
 ],
 "시": [
  "시",
  ":00",
  "時"
 ],
 "등": [
  "등",
  " lights",
  "灯"
 ],
 "등 · 재실 누락": [
  "등 · 재실 누락",
  " lights · Missing occupancy",
  "灯 · 在室欠測"
 ],
 "모의 적용 중": [
  "모의 적용 중",
  "Simulation active",
  "模擬適用中"
 ],
 "비교안": [
  "비교안",
  "Alternative",
  "比較案"
 ],
 "시간 예약 대비 예상 변화": [
  "시간 예약 대비 예상 변화",
  "Expected change vs schedule",
  "時間指定比の予想変化"
 ],
 "절감": [
  "절감",
  "Saved",
  "削減"
 ],
 "증가": [
  "증가",
  "Increase",
  "増加"
 ],
 "전력 변화 없음": [
  "전력 변화 없음",
  "No power change",
  "電力変化なし"
 ],
 "적용됨": [
  "적용됨",
  "Applied",
  "適用済み"
 ],
 "이 조건으로 모의 적용": [
  "이 조건으로 모의 적용",
  "Simulate these settings",
  "この条件で模擬適用"
 ],
 "적용 취소": [
  "적용 취소",
  "Undo change",
  "適用取消"
 ],
 "하루 예상": [
  "하루 예상",
  "Daily estimate",
  "1日の予測"
 ],
 "시간별 전력이 1시간 유지된다고 가정한 모의 합계입니다. 날씨 조건은 하루 동안 고정됩니다": [
  "시간별 전력이 1시간 유지된다고 가정한 모의 합계입니다. 날씨 조건은 하루 동안 고정됩니다",
  "Simulated total assumes each hourly power level lasts one hour. Weather stays constant all day",
  "各時刻の電力が1時間続くと仮定した模擬合計です。天候は終日固定です"
 ],
 "예약": [
  "예약",
  "Schedule",
  "時間指定"
 ],
 "비교할 시각": [
  "비교할 시각",
  "Comparison time",
  "比較時刻"
 ],
 "선택 용도 전체 · 통신 장애": [
  "선택 용도 전체 · 통신 장애",
  "All selected uses · Communication faults",
  "選択用途全体 · 通信障害"
 ],
 "등 · 재실 미상": [
  "등 · 재실 미상",
  " lights · Occupancy unknown",
  "灯 · 在室不明"
 ],
 "곳": [
  "곳",
  " zones",
  "か所"
 ],
 "재실 범위 ↗": [
  "재실 범위 ↗",
  "Occupancy coverage ↗",
  "在室範囲 ↗"
 ],
 "회의실 예약 ↗": [
  "회의실 예약 ↗",
  "Book meeting room ↗",
  "会議室予約 ↗"
 ],
 "같은 층 열기 · 시각과 모의 데이터는 별도입니다": [
  "같은 층 열기 · 시각과 모의 데이터는 별도입니다",
  "Open same floor · Time and simulation data are independent",
  "同じ階を開く · 時刻と模擬データは別です"
 ],
 "개 구역 · 동-층-구역 순": [
  "개 구역 · 동-층-구역 순",
  " zones · Building, floor, zone order",
  "区画 · 棟・階・区画順"
 ],
 "일치하는 구역이 없습니다. 검색어나 점검 대상을 바꿔 주세요": [
  "일치하는 구역이 없습니다. 검색어나 점검 대상을 바꿔 주세요",
  "No matching zones. Change the search or inspection filter",
  "一致する区画がありません。検索語または点検対象を変えてください"
 ],
 "확인": [
  "확인",
  "Acknowledge",
  "確認"
 ],
 "통신": [
  "통신",
  "Communication",
  "通信"
 ],
 "미상 · 소등 보류": [
  "미상 · 소등 보류",
  "Unknown · Switch-off deferred",
  "不明 · 消灯保留"
 ],
 "명": [
  "명",
  " people",
  "人"
 ],
 "일광": [
  "일광",
  "Daylight",
  "昼光"
 ],
 "명령 대상": [
  "명령 대상",
  "Command targets",
  "制御対象"
 ],
 "등 · 출력": [
  "등 · 출력",
  " lights · Output",
  "灯 · 出力"
 ],
 "예약 →": [
  "예약 →",
  "Schedule →",
  "時間指定 →"
 ],
 "유지": [
  "유지",
  "Hold",
  "維持"
 ],
 "통신 정상": [
  "통신 정상",
  "Connected",
  "通信正常"
 ],
 "확인 취소": [
  "확인 취소",
  "Undo acknowledgment",
  "確認取消"
 ],
 "장애 확인 기록": [
  "장애 확인 기록",
  "Fault acknowledgment log",
  "障害確認記録"
 ],
 "현장 장애 조회 · 14시": [
  "현장 장애 조회 · 14시",
  "Field faults · 14:00",
  "現場障害照会 · 14時"
 ],
 "단건 점검": [
  "단건 점검",
  "Single inspection",
  "個別点検"
 ],
 "합성 모델을 읽지 못했습니다. fleet.js 파일을 확인하세요": [
  "합성 모델을 읽지 못했습니다. fleet.js 파일을 확인하세요",
  "Cannot load simulation. Check fleet.js",
  "合成モデルを読み込めません。fleet.jsを確認してください"
 ],
 "조건을 확인하세요": [
  "조건을 확인하세요",
  "Check the settings",
  "条件を確認してください"
 ],
 "조명 모델을 불러오지 못했습니다. lighting.js 파일을 확인한 뒤 새로고침하세요": [
  "조명 모델을 불러오지 못했습니다. lighting.js 파일을 확인한 뒤 새로고침하세요",
  "Cannot load lighting model. Check lighting.js and refresh",
  "照明モデルを読み込めません。lighting.jsを確認して再読み込みしてください"
 ],
 "훈련 또는 통신 장애 중에는 추정을 보류합니다": [
  "훈련 또는 통신 장애 중에는 추정을 보류합니다",
  "Estimates suspended during drills or communication outages",
  "訓練・通信障害中は推定を保留します"
 ],
 "계산 조건을 확인하세요": [
  "계산 조건을 확인하세요",
  "Check calculation inputs",
  "計算条件を確認してください"
 ],
 "현재 전력 절감률": [
  "현재 전력 절감률",
  "Current power savings",
  "現在の電力削減率"
 ],
 "기준 0 kW": [
  "기준 0 kW",
  "Baseline 0 kW",
  "基準0 kW"
 ],
 "현재 전력 차이": [
  "현재 전력 차이",
  "Current power difference",
  "現在の電力差"
 ],
 "하루 절감량": [
  "하루 절감량",
  "Daily energy savings",
  "1日の削減量"
 ],
 "하루 비용 절감": [
  "하루 비용 절감",
  "Daily cost savings",
  "1日の費用削減"
 ],
 "원": [
  "원",
  " KRW",
  "ウォン"
 ],
 "하루 추정 감축량": [
  "하루 추정 감축량",
  "Estimated daily emissions reduction",
  "1日の推定排出削減量"
 ],
 "하루 점등": [
  "하루 점등",
  "Daily hours on",
  "1日の点灯時間"
 ],
 "까지 남은 시간": [
  "까지 남은 시간",
  " time remaining",
  "までの残り時間"
 ],
 "동일 패턴 반복 시": [
  "동일 패턴 반복 시",
  "If this pattern repeats",
  "同じパターンを繰り返す場合"
 ],
 "점검 권장": [
  "점검 권장",
  "Inspection advised",
  "点検推奨"
 ],
 "일": [
  "일",
  " days",
  "日"
 ],
 "점등 없음": [
  "점등 없음",
  "No lights on",
  "点灯なし"
 ],
 "기준": [
  "기준",
  "Baseline",
  "基準"
 ],
 "감소": [
  "감소",
  "Reduction",
  "減少"
 ],
 "전 층 A1에 가상 장애 적용. 장애에 따른 저전력은 절감 실적으로 계산하지 마세요": [
  "전 층 A1에 가상 장애 적용. 장애에 따른 저전력은 절감 실적으로 계산하지 마세요",
  "Simulated fault in A1 on all floors. Do not count outage-related power drops as savings",
  "全階のA1に仮想障害を適用。障害時の電力低下は削減実績に含めないでください"
 ],
 "각 구역을 눌러 제어 이유와 전력 차이를 확인하세요": [
  "각 구역을 눌러 제어 이유와 전력 차이를 확인하세요",
  "Select a zone to see control reasons and power differences",
  "各区画を押して制御理由と電力差を確認してください"
 ],
 "미상": [
  "미상",
  "Unknown",
  "不明"
 ],
 "일광 보정값": [
  "일광 보정값",
  "Daylight correction",
  "昼光補正値"
 ],
 "설정 출력": [
  "설정 출력",
  "Set output",
  "設定出力"
 ],
 "구역 전력": [
  "구역 전력",
  "Zone power",
  "区画電力"
 ],
 "재실 · 켜기/끄기": [
  "재실 · 켜기/끄기",
  "Occupancy · On/off",
  "在室 · 点灯／消灯"
 ],
 "재실 · 밝기 조절": [
  "재실 · 밝기 조절",
  "Occupancy · Dimming",
  "在室 · 調光"
 ],
 "선택 정책 · 요청 포함": [
  "선택 정책 · 요청 포함",
  "Selected policy · Requests included",
  "選択方式 · リクエスト込み"
 ],
 "켜기/끄기 전용 → 점등 시 100%": [
  "켜기/끄기 전용 → 점등 시 100%",
  "On/off only → 100% when on",
  "点灯・消灯のみ → 点灯時100%"
 ],
 "분 · 기본 정책 대비": [
  "분 · 기본 정책 대비",
  " min · vs default policy",
  "分 · 標準方式比"
 ],
 "통신 불가 8등 제외": [
  "통신 불가 8등 제외",
  "Excludes 8 disconnected lights",
  "通信不能の8灯を除外"
 ],
 "고정등 1개 제외": [
  "고정등 1개 제외",
  "Excludes one fixed light",
  "固定灯1灯を除外"
 ],
 "검토 대기": [
  "검토 대기",
  "Pending review",
  "確認待ち"
 ],
 "대기 요청 없음": [
  "대기 요청 없음",
  "No pending requests",
  "待機中のリクエストなし"
 ],
 "분": [
  "분",
  " min",
  "分"
 ],
 "검토 중에는 위치와 조건이 고정됩니다": [
  "검토 중에는 위치와 조건이 고정됩니다",
  "Location and settings are locked during review",
  "確認中は場所と条件を固定します"
 ],
 "내 자리 밝기 요청 · 구역 공유": [
  "내 자리 밝기 요청 · 구역 공유",
  "Request desk brightness · Shared zone",
  "自席の明るさをリクエスト · 区画共用"
 ],
 "밝기 요청 보내기": [
  "밝기 요청 보내기",
  "Send brightness request",
  "明るさのリクエストを送信"
 ],
 "승인 후 모의 적용": [
  "승인 후 모의 적용",
  "Approve and simulate",
  "承認後に模擬適用"
 ],
 "구역에 모의 적용": [
  "구역에 모의 적용",
  "Simulate in zone",
  "区画に模擬適用"
 ],
 "적용 철회": [
  "적용 철회",
  "Withdraw change",
  "適用撤回"
 ],
 "반려": [
  "반려",
  "Decline",
  "却下"
 ],
 "조건 변경으로 모의 적용을 종료했습니다": [
  "조건 변경으로 모의 적용을 종료했습니다",
  "Simulation ended because settings changed",
  "条件変更のため模擬適用を終了しました"
 ],
 "검토 요청": [
  "검토 요청",
  "Request review",
  "確認依頼"
 ],
 "승인": [
  "승인",
  "Approve",
  "承認"
 ],
 "요청을 취소했습니다": [
  "요청을 취소했습니다",
  "Request canceled",
  "リクエストを取り消しました"
 ],
 "운영자가 요청을 반려했습니다": [
  "운영자가 요청을 반려했습니다",
  "Operator declined the request",
  "管理者がリクエストを却下しました"
 ],
 "기본 정책으로 복귀했습니다": [
  "기본 정책으로 복귀했습니다",
  "Default policy restored",
  "標準設定に戻りました"
 ],
 "기본 정책 복귀": [
  "기본 정책 복귀",
  "Restore defaults",
  "標準設定に戻す"
 ],
 "운영자 화면": [
  "운영자 화면",
  "Operator view",
  "管理者画面"
 ],
 "내 자리 조명": [
  "내 자리 조명",
  "Desk lighting",
  "自席の照明"
 ],
 "일반": [
  "일반",
  "Standard",
  "通常"
 ],
 "재실 미상 · 소등 보류": [
  "재실 미상 · 소등 보류",
  "Unknown occupancy · Switch-off deferred",
  "在室不明 · 消灯保留"
 ],
 "청소 · 예약 시간": [
  "청소 · 예약 시간",
  "Cleaning · Scheduled hours",
  "清掃 · 予約時間"
 ],
 "빈 구역": [
  "빈 구역",
  "Vacant zone",
  "空室区画"
 ],
 "일광 보정": [
  "일광 보정",
  "Daylight correction",
  "昼光補正"
 ],
 "한시 설정": [
  "한시 설정",
  "Temporary setting",
  "一時設定"
 ],
 "통신 장애 유지": [
  "통신 장애 유지",
  "Hold during outage",
  "通信障害時の保持"
 ],
 "합성 데이터 · 화면 구분은 실제 접근 권한이 아닙니다. 장치 연결과 외부 전송이 없습니다": [
  "합성 데이터 · 화면 구분은 실제 접근 권한이 아닙니다. 장치 연결과 외부 전송이 없습니다",
  "Synthetic data · Views do not enforce access rights. No device connection or external transmission",
  "合成データ · 画面の区別は実際のアクセス権限ではありません。機器接続や外部送信はありません"
 ],
 "조명": [
  "조명",
  "Lighting",
  "照明"
 ],
 "모의 화면": [
  "모의 화면",
  "Simulation view",
  "模擬画面"
 ],
 "방문 공간 조명": [
  "방문 공간 조명",
  "Visitor lighting",
  "訪問先の照明"
 ],
 "라운지 · 창가": [
  "라운지 · 창가",
  "Lounge · Window side",
  "ラウンジ · 窓際"
 ],
 "가입 없이 이 공간의 밝기 조정을 요청해 보세요. 다른 이용자와 함께 쓰는 조명입니다": [
  "가입 없이 이 공간의 밝기 조정을 요청해 보세요. 다른 이용자와 함께 쓰는 조명입니다",
  "Request a brightness change without signing up. Lighting is shared with others",
  "登録不要で明るさの変更を依頼できます。他の利用者と共用の照明です"
 ],
 "희망 밝기": [
  "희망 밝기",
  "Desired brightness",
  "希望の明るさ"
 ],
 "조금 더 밝게": [
  "조금 더 밝게",
  "A little brighter",
  "少し明るく"
 ],
 "조금 더 어둡게": [
  "조금 더 어둡게",
  "A little dimmer",
  "少し暗く"
 ],
 "분간 요청 · 개인정보 입력 없음": [
  "분간 요청 · 개인정보 입력 없음",
  " min request · No personal details",
  "分間のリクエスト · 個人情報不要"
 ],
 "밝기 조정 요청": [
  "밝기 조정 요청",
  "Request brightness change",
  "明るさの変更を依頼"
 ],
 "이 페이지에서만 연습할 수 있습니다. 창을 닫으면 기록이 사라집니다": [
  "이 페이지에서만 연습할 수 있습니다. 창을 닫으면 기록이 사라집니다",
  "Practice on this page only. Closing the window clears history",
  "このページ内の練習用です。閉じると履歴が消えます"
 ],
 "현재 55퍼센트와 요청": [
  "현재 55퍼센트와 요청",
  "Current 55% vs requested",
  "現在の55%と希望の"
 ],
 "퍼센트 비교": [
  "퍼센트 비교",
  "% comparison",
  "%の比較"
 ],
 "요청": [
  "요청",
  "Request",
  "リクエスト"
 ],
 "현재": [
  "현재",
  "Current",
  "現在"
 ],
 "모의 접수": [
  "모의 접수",
  "Simulated submission",
  "模擬受付"
 ],
 "조명 에너지 요약": [
  "조명 에너지 요약",
  "Lighting energy summary",
  "照明エネルギー概要"
 ],
 "층 · 19,200등 · 합성 하루 · 읽기 전용": [
  "층 · 19,200등 · 합성 하루 · 읽기 전용",
  " floors · 19,200 lights · Simulated day · Read only",
  "階 · 19,200灯 · 模擬の1日 · 閲覧専用"
 ],
 "하루 추정 전력량": [
  "하루 추정 전력량",
  "Estimated daily energy",
  "推定日間電力量"
 ],
 "시간 예약 기준": [
  "시간 예약 기준",
  "Scheduled baseline",
  "時間指定基準"
 ],
 "시간 평균 전력 비교. 아래 표에서 시간별 수치를 확인하세요": [
  "시간 평균 전력 비교. 아래 표에서 시간별 수치를 확인하세요",
  "Hourly average power comparison. See values in the table below",
  "時間平均電力の比較です。時間別の値は下表をご覧ください"
 ],
 "청록 막대": [
  "청록 막대",
  "Teal bars",
  "青緑の棒"
 ],
 "재실·일광 정책": [
  "재실·일광 정책",
  "Occupancy and daylight control",
  "在室・昼光制御"
 ],
 "갈색 선": [
  "갈색 선",
  "Brown line",
  "茶色の線"
 ],
 "시간 평균 전력 · 눈금 상한": [
  "시간 평균 전력 · 눈금 상한",
  "Hourly average power · Scale maximum",
  "時間平均電力 · 目盛上限"
 ],
 "시간별 전력표 보기": [
  "시간별 전력표 보기",
  "View hourly power table",
  "時間別電力表を見る"
 ],
 "정책 kW": [
  "정책 kW",
  "Policy kW",
  "制御方式 kW"
 ],
 "예약 kW": [
  "예약 kW",
  "Schedule kW",
  "時間指定 kW"
 ],
 "미해결 장애 · 2유형": [
  "미해결 장애 · 2유형",
  "Unresolved faults · Two types",
  "未解決の障害 · 2種類"
 ],
 "시 기준 · 각 층 A1": [
  "시 기준 · 각 층 A1",
  ":00 · A1 on every floor",
  "時時点 · 各階A1"
 ],
 "통신 끊김 · 직전 출력 유지": [
  "통신 끊김 · 직전 출력 유지",
  "Disconnected · Holding previous output",
  "通信断 · 直前出力を保持"
 ],
 "두 범위는 겹칩니다. 장애가 포함된 전력 차이는 절감 실적이 아닙니다": [
  "두 범위는 겹칩니다. 장애가 포함된 전력 차이는 절감 실적이 아닙니다",
  "The two groups overlap. Power differences including outages do not represent savings",
  "対象範囲は重複します。障害を含む電力差は削減実績ではありません"
 ],
 "현장 단건 점검": [
  "현장 단건 점검",
  "Single field inspection",
  "現場の個別点検"
 ],
 "시 · 재실 및 일광 자동 조절": [
  "시 · 재실 및 일광 자동 조절",
  ":00 · Automatic occupancy and daylight control",
  "時 · 在室と昼光の自動制御"
 ],
 "점검 취소": [
  "점검 취소",
  "Cancel inspection",
  "点検取消"
 ],
 "통신 끊김": [
  "통신 끊김",
  "Disconnected",
  "通信断"
 ],
 "등 · 일광": [
  "등 · 일광",
  " lights · Daylight",
  "灯 · 昼光"
 ],
 "점검 전 · 한 구역을 선택하세요": [
  "점검 전 · 한 구역을 선택하세요",
  "Ready · Select a zone",
  "点検前 · 区画を選択してください"
 ],
 "점검 중 · 표시된 상태를 확인하세요": [
  "점검 중 · 표시된 상태를 확인하세요",
  "Inspecting · Check the displayed status",
  "点検中 · 表示状態を確認してください"
 ],
 "확인 기록 완료 · 장애 상태는 변경되지 않습니다": [
  "확인 기록 완료 · 장애 상태는 변경되지 않습니다",
  "Acknowledgment saved · Fault status unchanged",
  "確認記録済み · 障害状態は変わりません"
 ],
 "점검을 취소했습니다": [
  "점검을 취소했습니다",
  "Inspection canceled",
  "点検を取り消しました"
 ],
 "확인 기록 남기기": [
  "확인 기록 남기기",
  "Record acknowledgment",
  "確認を記録"
 ],
 "이 구역 점검 시작": [
  "이 구역 점검 시작",
  "Inspect this zone",
  "この区画を点検"
 ],
 "기록 되돌리기": [
  "기록 되돌리기",
  "Undo record",
  "記録を戻す"
 ],
 "현재 자리와 밝기 기억하기": [
  "현재 자리와 밝기 기억하기",
  "Remember current desk and brightness",
  "現在の席と明るさを記憶"
 ],
 "이 탭에서만 기억합니다": [
  "이 탭에서만 기억합니다",
  "Saved in this tab only",
  "このタブだけで記憶します"
 ],
 "저장한 자리와 밝기 불러오기": [
  "저장한 자리와 밝기 불러오기",
  "Load saved desk and brightness",
  "保存した席と明るさを読み込む"
 ],
 "분 저장됨": [
  "분 저장됨",
  " min saved",
  "分を保存済み"
 ],
 "저장한 설정을 불러왔습니다. 요청 전 확인하세요": [
  "저장한 설정을 불러왔습니다. 요청 전 확인하세요",
  "Saved settings loaded. Check before requesting",
  "保存した設定を読み込みました。依頼前に確認してください"
 ],
 "개 동 장애 조회": [
  "개 동 장애 조회",
  " buildings · View faults",
  "棟の障害照会"
 ],
 "파란 기기에서 가까운 천장 조명이 신호를 듣고, 집계값을 게이트웨이에 보냅니다. 기기를 옮겨 보세요": [
  "파란 기기에서 가까운 천장 조명이 신호를 듣고, 집계값을 게이트웨이에 보냅니다. 기기를 옮겨 보세요",
  "Nearby ceiling lights detect the blue device and send totals to the gateway. Try moving the device",
  "近くの天井照明が青い機器の信号を受信して集計値をゲートウェイへ送ります。機器を移動してください"
 ],
 "인원 센서는 0명이지만 기기 신호가 남았습니다. 자동 소등과 예약 해제를 보류합니다": [
  "인원 센서는 0명이지만 기기 신호가 남았습니다. 자동 소등과 예약 해제를 보류합니다",
  "The sensor reports zero people but a device signal remains. Automatic switch-off and reservation release are deferred",
  "人数は0人ですが機器信号が残っています。自動消灯と予約解除を保留します"
 ],
 "일부 조명이 30초 넘게 보고하지 않았습니다. 다른 수신기가 조용해도 공실로 확정하지 않습니다": [
  "일부 조명이 30초 넘게 보고하지 않았습니다. 다른 수신기가 조용해도 공실로 확정하지 않습니다",
  "Some lights have not reported for over 30 seconds. Silence from other receivers cannot confirm vacancy",
  "一部の照明が30秒以上未報告です。他の受信機が無反応でも空室とは断定しません"
 ],
 "모든 수신기가 정상이고 인원과 신호가 모두 0이면 조도를 낮추도록 제안합니다": [
  "모든 수신기가 정상이고 인원과 신호가 모두 0이면 조도를 낮추도록 제안합니다",
  "Dimming is suggested when all receivers are healthy and both people and signal counts are zero",
  "全受信機が正常で人数と信号がともに0なら減光を提案します"
 ],
 "감지": [
  "감지",
  "Detected",
  "検知"
 ],
 "기록 재생 · 위치 정보가 없는 집계입니다. 실제 기기 경로는 표시하지 않습니다": [
  "기록 재생 · 위치 정보가 없는 집계입니다. 실제 기기 경로는 표시하지 않습니다",
  "Log replay · Aggregates contain no locations. Actual device paths are hidden",
  "記録再生 · 位置を含まない集計です。実際の機器経路は表示しません"
 ],
 "수신기 일부가 꺼졌습니다. 퇴실 후에도 정상 보고가 돌아올 때까지 공실 판단을 보류합니다": [
  "수신기 일부가 꺼졌습니다. 퇴실 후에도 정상 보고가 돌아올 때까지 공실 판단을 보류합니다",
  "Some receivers are off. Vacancy remains unconfirmed until reporting resumes even after exit",
  "一部の受信機が停止中です。退出後も正常な報告が戻るまで空室判定を保留します"
 ],
 "이 수신기 복구": [
  "이 수신기 복구",
  "Restore receiver",
  "この受信機を復旧"
 ],
 "기기 신호 없음": [
  "기기 신호 없음",
  "No device signal",
  "機器信号なし"
 ],
 "보고 없음": [
  "보고 없음",
  "No report",
  "報告なし"
 ],
 "상충": [
  "상충",
  "Conflict",
  "矛盾"
 ],
 "초 전": [
  "초 전",
  " s ago",
  "秒前"
 ],
 "재생": [
  "재생",
  "Play",
  "再生"
 ],
 "게이트웨이": [
  "게이트웨이",
  "Gateway",
  "ゲートウェイ"
 ],
 "불러왔습니다. 시나리오를 누르면 예시로 복귀합니다": [
  "불러왔습니다. 시나리오를 누르면 예시로 복귀합니다",
  "Loaded. Select a scenario to return to the example",
  "読み込みました。シナリオを選ぶと例に戻ります"
 ],
 "현재 방과 일치하는 집계 JSON을 선택하세요. 기존 화면을 유지합니다": [
  "현재 방과 일치하는 집계 JSON을 선택하세요. 기존 화면을 유지합니다",
  "Choose aggregate JSON matching this room. Current view retained",
  "この部屋に合う集計JSONを選択してください。現在の画面を維持します"
 ],
 "판단 보류": [
  "판단 보류",
  "Decision pending",
  "判定保留"
 ],
 "신호 상충": [
  "신호 상충",
  "Conflicting signals",
  "信号の矛盾"
 ],
 "공실 신호 일치": [
  "공실 신호 일치",
  "Vacancy signals agree",
  "空室信号が一致"
 ],
 "상세 설정": [
  "상세 설정",
  "All settings",
  "詳細設定"
 ],
 "한 화면에서 조작하기": [
  "한 화면에서 조작하기",
  "Use single-screen controls",
  "1画面で操作"
 ],
 "탈린공대 · 3D": [
  "탈린공대 · 3D",
  "TalTech · 3D",
  "タリン工科大学 · 3D"
 ],
 "모의 조명 · 층 버튼으로 내부를 보고, 방을 선택해 출력 변화를 확인하세요": [
  "모의 조명 · 층 버튼으로 내부를 보고, 방을 선택해 출력 변화를 확인하세요",
  "Simulated lighting · Select a floor to look inside, then a room to see output changes",
  "模擬照明 · 階ボタンで内部を表示し、部屋を選んで出力変化を確認してください"
 ],
 "모의 전력": [
  "모의 전력",
  "Simulated power",
  "模擬電力"
 ],
 "자연광": [
  "자연광",
  "Daylight",
  "自然光"
 ],
 "집중 90% 적용": [
  "집중 90% 적용",
  "Apply focus 90%",
  "集中90%を適用"
 ],
 "일광 켬": [
  "일광 켬",
  "Daylight on",
  "昼光オン"
 ],
 "일광 끔": [
  "일광 끔",
  "Daylight off",
  "昼光オフ"
 ],
 "현재 설정을 저장한 뒤 조건을 바꿔 보세요. 비교값은 이 화면에서만 유지됩니다": [
  "현재 설정을 저장한 뒤 조건을 바꿔 보세요. 비교값은 이 화면에서만 유지됩니다",
  "Save current settings and try changing conditions. Comparisons remain on this screen only",
  "現在の設定を保存して条件を変えてください。比較値はこの画面のみで保持します"
 ],
 "같은 공간 또는 규모에서 장애와 훈련을 해제하면 비교할 수 있습니다": [
  "같은 공간 또는 규모에서 장애와 훈련을 해제하면 비교할 수 있습니다",
  "Use the same space or scale and disable faults and drills to compare",
  "同じ空間または規模で障害と訓練を解除すると比較できます"
 ],
 "하루 사용량": [
  "하루 사용량",
  "Daily consumption",
  "1日の使用量"
 ],
 "동일": [
  "동일",
  "Same",
  "同じ"
 ],
 "시 전력": [
  "시 전력",
  ":00 power",
  "時の電力"
 ],
 "시각이 달라 현재 전력 비교 생략": [
  "시각이 달라 현재 전력 비교 생략",
  "Current power comparison skipped because times differ",
  "時刻が異なるため現在電力の比較を省略"
 ],
 "빈 방은 최소 출력": [
  "빈 방은 최소 출력",
  "Vacant rooms stay at minimum output",
  "空室時の最低出力は"
 ],
 "로 유지합니다": [
  "로 유지합니다",
  " is maintained",
  "に保ちます"
 ],
 "규모에서": [
  "규모에서",
  "Under scale",
  "規模で"
 ],
 "을 선택하세요": [
  "을 선택하세요",
  " – select this option",
  "を選択してください"
 ],
 "개 층의 하루 예상 사용량은": [
  "개 층의 하루 예상 사용량은",
  " floors · Estimated daily use",
  "階の推定日間使用量は"
 ],
 "입니다": [
  "입니다",
  ".",
  "です"
 ],
 "정책을": [
  "정책을",
  "Set policy to",
  "制御方式を"
 ],
 "으로 바꿔 기준을 확인하세요": [
  "으로 바꿔 기준을 확인하세요",
  " to see the baseline",
  "に変更して基準を確認してください"
 ],
 "예약 시간에 켜는 방식은 하루": [
  "예약 시간에 켜는 방식은 하루",
  "Daily scheduled consumption",
  "時間指定の1日使用量は"
 ],
 "를 사용합니다": [
  "를 사용합니다",
  " consumed",
  "を使用します"
 ],
 "날씨를": [
  "날씨를",
  "Weather",
  "天候"
 ],
 "등의 통신이 끊겨 절감 추정을 보류했습니다": [
  "등의 통신이 끊겨 절감 추정을 보류했습니다",
  " lights disconnected. Savings estimate suspended",
  "灯の通信断により削減推定を保留しました"
 ],
 "절감 효과와 점검 시점이 다시 표시됩니다": [
  "절감 효과와 점검 시점이 다시 표시됩니다",
  "Savings and inspection timing are shown again",
  "削減効果と点検時期を再表示します"
 ],
 "선택 공간 전력": [
  "선택 공간 전력",
  "Selected room power",
  "選択空間の電力"
 ],
 "하루": [
  "하루",
  "Daily",
  "1日"
 ],
 "변화 없음": [
  "변화 없음",
  "No change",
  "変化なし"
 ],
 "결과 보기": [
  "결과 보기",
  "View results",
  "結果を見る"
 ],
 "다시 체험": [
  "다시 체험",
  "Try again",
  "もう一度試す"
 ],
 "체험 완료 · 아래에서 현재 설정을 A로 저장하고 다른 조건과 비교해 보세요": [
  "체험 완료 · 아래에서 현재 설정을 A로 저장하고 다른 조건과 비교해 보세요",
  "Tour complete · Save current settings as A below and compare other conditions",
  "体験完了 · 下で現在の設定をAとして保存し、別の条件と比較してください"
 ],
 "직접 조건을 바꿔 보세요. 가이드는 언제든 다시 시작할 수 있습니다": [
  "직접 조건을 바꿔 보세요. 가이드는 언제든 다시 시작할 수 있습니다",
  "Explore the settings. You can restart the tour anytime",
  "自由に条件を変更してください。ガイドはいつでも再開できます"
 ],
 "아침 햇빛이 깊이 들어와 창가 출력을 줄입니다": [
  "아침 햇빛이 깊이 들어와 창가 출력을 줄입니다",
  "Morning sun reaches deep inside, reducing window-side output",
  "朝日が奥まで届き、窓際の出力が下がります"
 ],
 "정오에는 동쪽 창에 닿는 직사광이 줄어듭니다": [
  "정오에는 동쪽 창에 닿는 직사광이 줄어듭니다",
  "Less direct sun reaches east-facing windows at noon",
  "正午は東窓への直射日光が減ります"
 ],
 "해가 기울면 창가 조명도 밝아집니다": [
  "해가 기울면 창가 조명도 밝아집니다",
  "Window lights brighten as the sun gets lower",
  "日が傾くと窓際の照明も明るくなります"
 ],
 "해가 진 뒤에도 사람이 있어 양쪽 모두 밝힙니다": [
  "해가 진 뒤에도 사람이 있어 양쪽 모두 밝힙니다",
  "Both sides stay lit for occupants after sunset",
  "日没後も人がいるため両側を照らします"
 ],
 "조명 출력 모의 실험": [
  "조명 출력 모의 실험",
  "Lighting output simulation",
  "照明出力シミュレーション"
 ],
 "창가": [
  "창가",
  "Window side",
  "窓際"
 ],
 "안쪽": [
  "안쪽",
  "Interior",
  "室内側"
 ],
 "동향 사무실 하루 시연": [
  "동향 사무실 하루 시연",
  "East-facing office · Day demo",
  "東向きオフィスの1日を実演"
 ],
 "일시 정지": [
  "일시 정지",
  "Pause",
  "一時停止"
 ],
 "선택한 공간의 가상 등기구 두 지점을 비교합니다": [
  "선택한 공간의 가상 등기구 두 지점을 비교합니다",
  "Compare two virtual light locations in the selected space",
  "選択空間内の仮想照明2地点を比較します"
 ],
 "정시 표본 24개가 필요합니다": [
  "정시 표본 24개가 필요합니다",
  "24 hourly samples required",
  "正時標本が24件必要です"
 ],
 "시 UTC 일사량을 확인하세요": [
  "시 UTC 일사량을 확인하세요",
  ":00 UTC · Check irradiance",
  "時UTCの日射量を確認してください"
 ],
 "예약 100%": [
  "예약 100%",
  "Schedule 100%",
  "時間指定100%"
 ],
 "월 · 2016년": [
  "월 · 2016년",
  " month · 2016",
  "月 · 2016年"
 ],
 "년": [
  "년",
  " yr",
  "年"
 ],
 "시간 표본": [
  "시간 표본",
  "Hourly samples",
  "時間別標本"
 ],
 "개 · 두 달 모두 누락 없음": [
  "개 · 두 달 모두 누락 없음",
  " samples · Both months complete",
  "件 · 両月とも欠測なし"
 ],
 "월": [
  "월",
  " month",
  "月"
 ],
 "월별 자료 누락 또는 형식 오류 · 건물 비교 중지": [
  "월별 자료 누락 또는 형식 오류 · 건물 비교 중지",
  "Monthly data missing or malformed · Building comparison stopped",
  "月別データ欠落または形式エラー · 建物比較停止"
 ],
 "저장본 오류": [
  "저장본 오류",
  "Archive error",
  "記録エラー"
 ],
 "원본을 확인할 때까지 비교를 중단합니다": [
  "원본을 확인할 때까지 비교를 중단합니다",
  "Comparison paused pending source verification",
  "原本確認まで比較を停止します"
 ],
 "저장본 검사 · 정시 표본 24/24 · 개수와 값 범위 확인": [
  "저장본 검사 · 정시 표본 24/24 · 개수와 값 범위 확인",
  "Archive check · 24/24 hourly samples · Count and range verified",
  "保存記録の確認 · 正時標本24/24 · 件数と範囲確認済み"
 ],
 "관측": [
  "관측",
  "Observed",
  "観測"
 ],
 "출력 80% →": [
  "출력 80% →",
  "Output 80% →",
  "出力80% →"
 ],
 "구역 1,158 W →": [
  "구역 1,158 W →",
  "Zone 1,158 W →",
  "区画1,158 W →"
 ],
 "시 UTC": [
  "시 UTC",
  ":00 UTC",
  "時 UTC"
 ],
 "정상 수신 중에는 복구가 필요하지 않습니다": [
  "정상 수신 중에는 복구가 필요하지 않습니다",
  "No recovery needed during normal reception",
  "正常受信時は復帰不要です"
 ],
 "시 복구 비교 보류 · 15시에는 수신했지만 16시 표본이 없습니다. 두 정시 표본이 모두 있어야 복구 방식을 비교합니다": [
  "시 복구 비교 보류 · 15시에는 수신했지만 16시 표본이 없습니다. 두 정시 표본이 모두 있어야 복구 방식을 비교합니다",
  ":00 recovery comparison deferred · Data returned at 15:00 but 16:00 is missing. Both samples are required",
  "時の復帰比較を保留 · 15時に受信しましたが16時は欠測です。比較には両方の標本が必要です"
 ],
 "첫 변화폭을 가장 작게 유지합니다": [
  "첫 변화폭을 가장 작게 유지합니다",
  "Minimizes the first change",
  "初回の変化幅を最小にします"
 ],
 "두 번에 나눠 목표 출력에 도달합니다": [
  "두 번에 나눠 목표 출력에 도달합니다",
  "Reaches target output in two steps",
  "2段階で目標出力に到達します"
 ],
 "즉시 목표에 도달해 추가 소비가 없습니다": [
  "즉시 목표에 도달해 추가 소비가 없습니다",
  "Reaches target immediately without extra energy",
  "即時に目標に達し追加消費はありません"
 ],
 "분당 한도": [
  "분당 한도",
  "Limit per minute",
  "分あたりの上限"
 ],
 "첫 감소폭": [
  "첫 감소폭",
  "Initial drop",
  "初回の低下幅"
 ],
 "목표 도달": [
  "목표 도달",
  "Target reached",
  "目標到達"
 ],
 "분 후": [
  "분 후",
  " min later",
  "分後"
 ],
 "분 전력량": [
  "분 전력량",
  " min energy",
  "分間の電力量"
 ],
 "즉시 대비 추가": [
  "즉시 대비 추가",
  "Extra vs immediate",
  "即時比の追加量"
 ],
 "즉시 복구 기준": [
  "즉시 복구 기준",
  "Immediate recovery baseline",
  "即時復帰基準"
 ],
 "장애 중 최대 증가": [
  "장애 중 최대 증가",
  "Peak increase during outage",
  "障害中の最大増加"
 ],
 "개 시점": [
  "개 시점",
  " time points",
  "時点"
 ],
 "전력 증가 없음": [
  "전력 증가 없음",
  "No power increase",
  "電力増加なし"
 ],
 "이상의 전력값을 입력하세요": [
  "이상의 전력값을 입력하세요",
  " or higher required for power",
  "以上の電力値を入力してください"
 ],
 "개 표본 중 정상 초과": [
  "개 표본 중 정상 초과",
  " samples · Normal overruns",
  "標本中の正常時超過"
 ],
 "개 · 장애로 추가 초과": [
  "개 · 장애로 추가 초과",
  " · Additional outage overruns",
  "件 · 障害による追加超過"
 ],
 "개": [
  "개",
  " items",
  "件"
 ],
 "정상 초과 중 장애로 악화된 시각": [
  "정상 초과 중 장애로 악화된 시각",
  "Existing overruns worsened by fault",
  "正常時の超過が障害で悪化した時刻"
 ],
 "이상의 한도를 입력하세요": [
  "이상의 한도를 입력하세요",
  " or higher required for limit",
  "以上の上限を入力してください"
 ],
 "일사량 가정에 따라 조건을 충족하는 방식이 달라집니다": [
  "일사량 가정에 따라 조건을 충족하는 방식이 달라집니다",
  "Qualifying methods vary with assumed irradiance",
  "想定日射量によって条件を満たす方式が変わります"
 ],
 "세 경우 모두 가장 완만한 방식이 같습니다": [
  "세 경우 모두 가장 완만한 방식이 같습니다",
  "Same most gradual method in all three cases",
  "3条件とも最も緩やかな方式は同じです"
 ],
 "세 경우 모두 조건을 충족하지 못합니다": [
  "세 경우 모두 조건을 충족하지 못합니다",
  "No qualifying method in any case",
  "3条件とも該当方式はありません"
 ],
 "하한": [
  "하한",
  "Lower bound",
  "下限"
 ],
 "상한": [
  "상한",
  "Upper bound",
  "上限"
 ],
 "충족 없음": [
  "충족 없음",
  "None qualify",
  "該当なし"
 ],
 "즉시": [
  "즉시",
  "Immediate",
  "即時"
 ],
 "세 방식 모두 허용 시간을 넘습니다. 최소 초과 시간은": [
  "세 방식 모두 허용 시간을 넘습니다. 최소 초과 시간은",
  "All three exceed the allowance. Minimum overrun",
  "3方式とも許容時間を超えます。最短の超過時間は"
 ],
 "분입니다": [
  "분입니다",
  " min",
  "分です"
 ],
 "조건을 충족하는 가장 완만한 방식 · 분당": [
  "조건을 충족하는 가장 완만한 방식 · 분당",
  "Most gradual qualifying method · Per minute",
  "条件を満たす最も緩やかな方式 · 毎分"
 ],
 "분 초과": [
  "분 초과",
  " min over limit",
  "分超過"
 ],
 "현재 선택": [
  "현재 선택",
  "Current choice",
  "現在の選択"
 ],
 "선택": [
  "선택",
  "Selected",
  "選択"
 ],
 "분 · 즉시": [
  "분 · 즉시",
  " min · Immediate",
  "分 · 即時"
 ],
 "분 · 추가": [
  "분 · 추가",
  " min · Extra",
  "分 · 追加"
 ],
 "즉시 복구해도 10분 내내 초과합니다": [
  "즉시 복구해도 10분 내내 초과합니다",
  "Even immediate recovery exceeds the limit for all 10 minutes",
  "即時復帰でも10分間ずっと超過します"
 ],
 "우선 확인 · 재수신 직후 다시 누락": [
  "우선 확인 · 재수신 직후 다시 누락",
  "Check first · Data lost again just after recovery",
  "優先確認 · 再受信直後に再欠測"
 ],
 "우선 확인 · 수신 전환 중 최대 전력 변화폭": [
  "우선 확인 · 수신 전환 중 최대 전력 변화폭",
  "Check first · Largest power change during reception transitions",
  "優先確認 · 受信切替時の最大電力変化"
 ],
 "시 →": [
  "시 →",
  ":00 →",
  "時 →"
 ],
 "시 전환 확인": [
  "시 전환 확인",
  ":00 · Inspect transition",
  "時の切替を確認"
 ],
 "수신 상태 전환": [
  "수신 상태 전환",
  "Reception transitions",
  "受信状態の切替"
 ],
 "회": [
  "회",
  " times",
  "回"
 ],
 "정상 수신 유지 · 장애 모의를 선택하면 전환 시각을 비교합니다": [
  "정상 수신 유지 · 장애 모의를 선택하면 전환 시각을 비교합니다",
  "Reception normal · Select an outage to compare transition times",
  "正常受信を維持 · 障害模擬を選択すると切替時刻を比較できます"
 ],
 "재수신": [
  "재수신",
  "Reception restored",
  "再受信"
 ],
 "누락": [
  "누락",
  "Missing",
  "欠測"
 ],
 "정상 출력": [
  "정상 출력",
  "Normal output",
  "正常出力"
 ],
 "선택 출력": [
  "선택 출력",
  "Selected output",
  "選択出力"
 ],
 "절감 후보": [
  "절감 후보",
  "Savings candidates",
  "削減候補"
 ],
 "곳 · 점검 우선": [
  "곳 · 점검 우선",
  " zones · Inspection priority",
  "か所 · 優先点検"
 ],
 "현재 조건에 점검 대상이 없습니다": [
  "현재 조건에 점검 대상이 없습니다",
  "No inspections needed under these settings",
  "現在の条件で点検対象はありません"
 ],
 "조건을 통과한 후보가 없습니다. 점검 목록에서 원인을 확인하세요": [
  "조건을 통과한 후보가 없습니다. 점검 목록에서 원인을 확인하세요",
  "No qualifying zones. Check the inspection list for reasons",
  "条件を満たす候補がありません。点検一覧で理由を確認してください"
 ],
 "없음": [
  "없음",
  "None",
  "なし"
 ],
 "전력량 변화 없음": [
  "전력량 변화 없음",
  "No energy change",
  "電力量変化なし"
 ],
 "추가 사용": [
  "추가 사용",
  "Extra consumption",
  "追加使用"
 ],
 "모의 조명": [
  "모의 조명",
  "Simulated lighting",
  "模擬照明"
 ],
 "시 직전 출력 유지 → 통신 복구 가정": [
  "시 직전 출력 유지 → 통신 복구 가정",
  ":00 hold previous output → assume communication restored",
  "時の直前出力保持 → 通信復旧を仮定"
 ],
 "통신 장애 대상 외 · 동일 정책 유지": [
  "통신 장애 대상 외 · 동일 정책 유지",
  "Unaffected by outage · Same policy",
  "通信障害対象外 · 同じ方式を維持"
 ],
 "재실 밝기 부족": [
  "재실 밝기 부족",
  "Occupied brightness shortfall",
  "在室中の明るさ不足"
 ],
 "시간": [
  "시간",
  " h",
  "時間"
 ],
 "빈 구역 점등": [
  "빈 구역 점등",
  "Vacant zone lighting",
  "空室点灯"
 ],
 "판정 보류": [
  "판정 보류",
  "Unassessed",
  "判定保留"
 ],
 "시간 · 양쪽 동일": [
  "시간 · 양쪽 동일",
  " h · Same in both runs",
  "時間 · 両条件で同じ"
 ],
 "누락·지연 입력 확인 전 밝기 개선 판단 보류": [
  "누락·지연 입력 확인 전 밝기 개선 판단 보류",
  "Verify missing or delayed inputs before assessing brightness improvement",
  "欠測・遅延入力を確認するまで明るさ改善の判定を保留"
 ],
 "동일 일사·재실 입력, 하루 전체 비교. 전력량은 미상 시 대체 출력 포함": [
  "동일 일사·재실 입력, 하루 전체 비교. 전력량은 미상 시 대체 출력 포함",
  "Same irradiance and occupancy over the full day. Energy includes fallback output for unknown inputs",
  "同じ日射・在室入力で終日比較。電力量は不明時の代替出力を含みます"
 ],
 "부족 전 → 후": [
  "부족 전 → 후",
  "Shortfall before → after",
  "不足 前 → 後"
 ],
 "빈 구역 점등 전 → 후": [
  "빈 구역 점등 전 → 후",
  "Vacant lights before → after",
  "空室点灯 前 → 後"
 ],
 "입력 확인 필요": [
  "입력 확인 필요",
  "Inputs to verify",
  "要確認入力"
 ],
 "전기 단가와 운영일을 확인하세요": [
  "전기 단가와 운영일을 확인하세요",
  "Check electricity rate and operating days",
  "電気単価と稼働日数を確認してください"
 ],
 "구역 전기료": [
  "구역 전기료",
  "Zone electricity cost",
  "区画電気料金"
 ],
 "변동 없음": [
  "변동 없음",
  "Unchanged",
  "変動なし"
 ],
 "복구비 판단 보류 · 입력 또는 잔여 밝기 부족 확인": [
  "복구비 판단 보류 · 입력 또는 잔여 밝기 부족 확인",
  "Repair estimate deferred · Check inputs or remaining brightness shortfalls",
  "復旧費の判断を保留 · 入力または残る明るさ不足を確認"
 ],
 "전기료로 복구비 회수 불가 · 밝기 효과 별도 검토": [
  "전기료로 복구비 회수 불가 · 밝기 효과 별도 검토",
  "Electricity savings cannot cover repairs · Assess brightness separately",
  "電気代では復旧費を回収できません · 明るさの効果は別途検討"
 ],
 "연간 절감 상한": [
  "연간 절감 상한",
  "Annual savings ceiling",
  "年間削減上限"
 ],
 "년 손익분기 복구비": [
  "년 손익분기 복구비",
  " yr break-even repair cost",
  "年の損益分岐復旧費"
 ],
 "매년": [
  "매년",
  "Each year",
  "毎年"
 ],
 "일 모두 같은 장애 가정": [
  "일 모두 같은 장애 가정",
  " days with identical outage assumed",
  "日すべて同じ障害と仮定"
 ],
 "밝기 부족": [
  "밝기 부족",
  "Brightness shortfall",
  "明るさ不足"
 ],
 "입력 확인": [
  "입력 확인",
  "Check inputs",
  "入力確認"
 ],
 "정상 통신": [
  "정상 통신",
  "Normal communication",
  "正常通信"
 ],
 "직전 유지": [
  "직전 유지",
  "Hold last output",
  "直前出力維持"
 ],
 "로컬 80%": [
  "로컬 80%",
  "Local 80%",
  "ローカル80%"
 ],
 "등 통신 중단 · 11–15시 UTC · 15시 정책 복귀": [
  "등 통신 중단 · 11–15시 UTC · 15시 정책 복귀",
  " lights offline · 11:00–15:00 UTC · Policy resumes at 15:00",
  "灯通信断 · UTC 11〜15時 · 15時に制御復帰"
 ],
 "입력 범위를 확인하세요. 연간 운영일은 1–365일, 기준 수명은 1시간 이상입니다": [
  "입력 범위를 확인하세요. 연간 운영일은 1–365일, 기준 수명은 1시간 이상입니다",
  "Check ranges. Operating days must be 1–365 and reference life at least 1 hour",
  "範囲を確認してください。年間稼働日数は1〜365日、基準寿命は1時間以上です"
 ],
 "산정 불가": [
  "산정 불가",
  "Unavailable",
  "算定不可"
 ],
 "년 미만": [
  "년 미만",
  " yr threshold not reached",
  "年未満"
 ],
 "정상 통신 기준 · 제어등 평균": [
  "정상 통신 기준 · 제어등 평균",
  "Normal link · Controlled light average",
  "正常通信時 · 制御灯平均"
 ],
 "시간/일 · 기준까지": [
  "시간/일 · 기준까지",
  " h/day · Remaining to reference",
  "時間/日 · 基準まで"
 ],
 "연간 추정 절감액": [
  "연간 추정 절감액",
  "Estimated annual savings",
  "年間推定削減額"
 ],
 "원 · 단순 회수": [
  "원 · 단순 회수",
  " KRW · Simple payback",
  "ウォン · 単純回収"
 ],
 "구역·시간 중 판정 가능": [
  "구역·시간 중 판정 가능",
  " zone-hours · Assessed",
  "区画・時間のうち判定可能"
 ],
 "판정 불가": [
  "판정 불가",
  "Unassessed",
  "判定不能"
 ],
 "재실 입력 누락": [
  "재실 입력 누락",
  "Missing occupancy inputs",
  "在室入力欠測"
 ],
 "구역·시간": [
  "구역·시간",
  " zone-hours",
  "区画・時間"
 ],
 "창가값을 모든 구역에 쓰면 구역별 보정보다": [
  "창가값을 모든 구역에 쓰면 구역별 보정보다",
  "Applying window values everywhere instead of zone correction saves",
  "全区画に窓際の値を適用すると区画別補正より"
 ],
 "적게 쓰고, 판정 가능한 밝기 부족은": [
  "적게 쓰고, 판정 가능한 밝기 부족은",
  " less energy but increases assessed shortfalls by",
  "少なく、判定可能な明るさ不足は"
 ],
 "구역·시간 늘어납니다": [
  "구역·시간 늘어납니다",
  " additional zone-hours",
  "区画・時間増えます"
 ],
 "시 UTC · 전력 변화": [
  "시 UTC · 전력 변화",
  ":00 UTC · Power change",
  "時 UTC · 電力変化"
 ],
 "시 · 비교할 전날 표본이 없습니다": [
  "시 · 비교할 전날 표본이 없습니다",
  ":00 · No previous-day sample to compare",
  "時 · 比較する前日の標本がありません"
 ],
 "정상 일사량 반영 시": [
  "정상 일사량 반영 시",
  "With normal irradiance",
  "正常日射量を反映した場合"
 ],
 "장애 영향의 변화": [
  "장애 영향의 변화",
  "Change in fault impact",
  "障害影響の変化"
 ],
 "제어 입력": [
  "제어 입력",
  "Control inputs",
  "制御入力"
 ],
 "사용": [
  "사용",
  "Used",
  "使用"
 ],
 "개 제외": [
  "개 제외",
  " excluded",
  "件除外"
 ],
 "개 모의": [
  "개 모의",
  " simulated",
  "件模擬"
 ],
 "첫 재수신 · 이 시점만 확인": [
  "첫 재수신 · 이 시점만 확인",
  "First reception restored · This sample only",
  "初回再受信 · この時点のみ確認"
 ],
 "정상 수신": [
  "정상 수신",
  "Normal reception",
  "正常受信"
 ],
 "제외": [
  "제외",
  "Excluded",
  "除外"
 ],
 "일광 보정 중지": [
  "일광 보정 중지",
  "Daylight correction paused",
  "昼光補正停止"
 ],
 "모의": [
  "모의",
  "Simulated",
  "模擬"
 ],
 "정상 대비": [
  "정상 대비",
  "vs normal",
  "正常比"
 ],
 "저장본 · 시간 슬라이더로 비교": [
  "저장본 · 시간 슬라이더로 비교",
  "Archive · Compare with the time slider",
  "記録 · 時刻スライダーで比較"
 ],
 "동작 줄이기 사용 중 · 슬라이더로 시각을 선택하세요": [
  "동작 줄이기 사용 중 · 슬라이더로 시각을 선택하세요",
  "Reduced motion on · Select time with the slider",
  "動きを抑制中 · スライダーで時刻を選択してください"
 ],
 "저장본 재생 중 · 1초당 1시간": [
  "저장본 재생 중 · 1초당 1시간",
  "Replaying archive · One hour per second",
  "記録再生中 · 1秒あたり1時間"
 ],
 "태양시": [
  "태양시",
  "Solar time",
  "太陽時"
 ],
 "시 · 고도": [
  "시 · 고도",
  ":00 · Elevation",
  "時 · 高度"
 ],
 "일몰 후": [
  "일몰 후",
  "After sunset",
  "日没後"
 ],
 "운량": [
  "운량",
  "Cloud cover",
  "雲量"
 ],
 "훈련 중 · 출력 유지": [
  "훈련 중 · 출력 유지",
  "Drill · Holding output",
  "訓練中 · 出力維持"
 ],
 "창 위치 미확인 · 두 지점의 출력 예시": [
  "창 위치 미확인 · 두 지점의 출력 예시",
  "Window location unknown · Two example outputs",
  "窓位置不明 · 2地点の出力例"
 ],
 "등기구가 하나라 양쪽에 같은 값을 표시합니다": [
  "등기구가 하나라 양쪽에 같은 값을 표시합니다",
  "Only one light. Both sides show the same value",
  "照明が1灯のため両側に同じ値を表示します"
 ],
 "가까운 쪽": [
  "가까운 쪽",
  "Near side",
  "近い側"
 ],
 "먼 쪽": [
  "먼 쪽",
  "Far side",
  "遠い側"
 ],
 "창 미확인": [
  "창 미확인",
  "Window unknown",
  "窓未確認"
 ],
 "미상 · 절전 보류": [
  "미상 · 절전 보류",
  "Unknown · Savings suspended",
  "不明 · 節電保留"
 ],
 "업무 시간": [
  "업무 시간",
  "Working hours",
  "勤務時間"
 ],
 "업무 외": [
  "업무 외",
  "Outside working hours",
  "勤務時間外"
 ],
 "가상 자연광 · 등기구별 출력": [
  "가상 자연광 · 등기구별 출력",
  "Simulated daylight · Output by fixture",
  "仮想自然光 · 灯具別出力"
 ],
 "훈련 중 · 일반 제어 중단": [
  "훈련 중 · 일반 제어 중단",
  "Drill · Normal control suspended",
  "訓練中 · 通常制御停止"
 ],
 "일광 보정 전": [
  "일광 보정 전",
  "Before daylight correction",
  "昼光補正前"
 ],
 "보정 후": [
  "보정 후",
  "After correction",
  "補正後"
 ],
 "불러온 예보": [
  "불러온 예보",
  "Loaded forecast",
  "取得した予報"
 ],
 "시간 운량을 적용했습니다": [
  "시간 운량을 적용했습니다",
  " hours of cloud data applied",
  "時間分の雲量を適用しました"
 ],
 "시 운량을 순서대로 입력하세요. 기존 설정을 유지합니다": [
  "시 운량을 순서대로 입력하세요. 기존 설정을 유지합니다",
  ":00 · Enter cloud cover in order. Previous settings retained",
  "時の雲量を順に入力してください。現在の設定を維持します"
 ],
 "부터 60분을 한 구역의 재실 가정으로 사용합니다. 한 구간이라도 양수면 재실, 나머지 중 결측이 있으면 미상입니다": [
  "부터 60분을 한 구역의 재실 가정으로 사용합니다. 한 구간이라도 양수면 재실, 나머지 중 결측이 있으면 미상입니다",
  " starts a 60-minute zone occupancy window. Any positive interval means occupied. Otherwise missing data means unknown",
  "から60分間を1区画の在室条件とします。正の区間があれば在室、それ以外で欠測があれば不明です"
 ],
 "가상": [
  "가상",
  "Virtual",
  "仮想"
 ],
 "수동": [
  "수동",
  "Manual",
  "手動"
 ],
 "자동": [
  "자동",
  "Automatic",
  "自動"
 ],
 "적용 후": [
  "적용 후",
  "After change",
  "適用後"
 ],
 "시간 차이": [
  "시간 차이",
  " h difference",
  "時間差"
 ],
 "개 층": [
  "개 층",
  " floors",
  "階"
 ],
 "개 공간": [
  "개 공간",
  " spaces",
  "空間"
 ],
 "번 공간": [
  "번 공간",
  " · Space",
  "番の空間"
 ],
 "선택 공간은 적용 전 미리보기": [
  "선택 공간은 적용 전 미리보기",
  "Selected space preview before applying",
  "選択空間は適用前のプレビュー"
 ],
 "장면 또는 밝기를 선택해 비교하세요": [
  "장면 또는 밝기를 선택해 비교하세요",
  "Select a scene or brightness to compare",
  "場面または明るさを選んで比較してください"
 ],
 "결측": [
  "결측",
  "Missing",
  "欠測"
 ],
 "개 센서": [
  "개 센서",
  " sensors",
  "センサー"
 ],
 "조명 출력 보기": [
  "조명 출력 보기",
  "Show lighting output",
  "照明出力を表示"
 ],
 "자연광 추정 · 남색 0 → 금색 500 lx 이상": [
  "자연광 추정 · 남색 0 → 금색 500 lx 이상",
  "Estimated daylight · Navy 0 → Gold 500 lx or more",
  "自然光推定 · 紺0 → 金500 lx以上"
 ],
 "번": [
  "번",
  " No.",
  "番"
 ],
 "적용": [
  "적용",
  "Apply",
  "適用"
 ],
 "설정 복원": [
  "설정 복원",
  "Restore settings",
  "設定を復元"
 ],
 "전체 자동 복귀": [
  "전체 자동 복귀",
  "Restore automatic control everywhere",
  "全体を自動に戻す"
 ],
 "해가 진 시간 · 직사광 없음": [
  "해가 진 시간 · 직사광 없음",
  "After sunset · No direct sunlight",
  "日没後 · 直射日光なし"
 ],
 "태양 방위각": [
  "태양 방위각",
  "Azimuth",
  "太陽方位角"
 ],
 "일시정지": [
  "일시정지",
  "Pause",
  "一時停止"
 ],
 "훈련 중 · 출력 고정": [
  "훈련 중 · 출력 고정",
  "Drill · Output fixed",
  "訓練中 · 出力固定"
 ],
 "연결 중": [
  "연결 중",
  "Connecting",
  "接続中"
 ],
 "이전 예보 · 갱신 필요": [
  "이전 예보 · 갱신 필요",
  "Older forecast · Refresh needed",
  "以前の予報 · 更新が必要"
 ],
 "외부 예보 적용 중": [
  "외부 예보 적용 중",
  "External forecast active",
  "外部予報を適用中"
 ],
 "적용 중": [
  "적용 중",
  "Active",
  "適用中"
 ],
 "예시 날씨 · 외부 예보 미적용": [
  "예시 날씨 · 외부 예보 미적용",
  "Example weather · No external forecast",
  "天候例 · 外部予報未適用"
 ],
 "고정": [
  "고정",
  "Fixed",
  "固定"
 ],
 "고도": [
  "고도",
  "Elevation",
  "高度"
 ],
 "해가 떠 있지 않음": [
  "해가 떠 있지 않음",
  "Sun below horizon",
  "太陽が出ていません"
 ],
 "창": [
  "창",
  "Window",
  "窓"
 ],
 "추정 일사량": [
  "추정 일사량",
  "Estimated irradiance",
  "推定日射量"
 ],
 "훈련 중 비교 보류": [
  "훈련 중 비교 보류",
  "Comparison suspended during drill",
  "訓練中は比較保留"
 ],
 "선택 공간 자동 제어 · 자연광 연동 전": [
  "선택 공간 자동 제어 · 자연광 연동 전",
  "Selected space automatic control · Before daylight control",
  "選択空間の自動制御 · 昼光連動前"
 ],
 "연동 후": [
  "연동 후",
  "After daylight control",
  "連動後"
 ],
 "시 → 23시": [
  "시 → 23시",
  ":00 → 23:00",
  "時 → 23時"
 ],
 "막대를 눌러 시각 선택 · 구간 최고": [
  "막대를 눌러 시각 선택 · 구간 최고",
  "Select a bar to set time · Peak",
  "棒を押して時刻を選択 · 区間最大"
 ],
 "외부 운량 적용 · 불러온 시각부터 24시간 예보를 시각별로 표시합니다. 계절은 예보 날짜로 계산합니다": [
  "외부 운량 적용 · 불러온 시각부터 24시간 예보를 시각별로 표시합니다. 계절은 예보 날짜로 계산합니다",
  "External clouds · Hourly forecast for 24 hours from retrieval. Season follows forecast dates",
  "外部雲量適用 · 取得時刻から24時間の予報を時間別に表示します。季節は予報日から算出します"
 ],
 "설정 변경으로 적용을 보류했습니다": [
  "설정 변경으로 적용을 보류했습니다",
  "Application paused because settings changed",
  "設定変更により適用を保留しました"
 ],
 "탈린 외부 예보": [
  "탈린 외부 예보",
  "Tallinn external forecast",
  "タリン外部予報"
 ],
 "저장된 유효 예보 사용": [
  "저장된 유효 예보 사용",
  "Using valid cached forecast",
  "保存済みの有効な予報を使用"
 ],
 "예보 수신 또는 검증 실패 · 기존 조건 유지": [
  "예보 수신 또는 검증 실패 · 기존 조건 유지",
  "Forecast retrieval or validation failed · Settings preserved",
  "予報取得または検証に失敗 · 現在の条件を維持"
 ],
 "Mon": [
  "월",
  "Mon",
  "月"
 ],
 "Tue": [
  "화",
  "Tue",
  "火"
 ],
 "Wed": [
  "수",
  "Wed",
  "水"
 ],
 "Thu": [
  "목",
  "Thu",
  "木"
 ],
 "Fri": [
  "금",
  "Fri",
  "金"
 ],
 "Sat": [
  "토",
  "Sat",
  "土"
 ],
 "Sun": [
  "일",
  "Sun",
  "日"
 ],
 "Zero baseline": [
  "기준 사용량 0",
  "Zero baseline",
  "基準使用量ゼロ"
 ],
 "less energy": [
  "에너지 감소",
  "less energy",
  "エネルギー削減"
 ],
 "more energy": [
  "에너지 증가",
  "more energy",
  "エネルギー増加"
 ],
 "more discomfort hours": [
  "시간 불편 증가",
  "more discomfort hours",
  "時間の不快時間増加"
 ],
 "fewer discomfort hours": [
  "시간 불편 감소",
  "fewer discomfort hours",
  "時間の不快時間減少"
 ],
 "No change in discomfort": [
  "불편 시간 변동 없음",
  "No change in discomfort",
  "不快時間の変化なし"
 ],
 "Occupancy vs. always on": [
  "재실 기반과 상시 운전 비교",
  "Occupancy vs. always on",
  "在室連動と常時運転の比較"
 ],
 "h discomfort over": [
  "시간 불편 / 총 재실",
  "h discomfort over",
  "時間の不快時間／総在室"
 ],
 "occupied hours.": [
  "시간.",
  "occupied hours.",
  "時間。"
 ],
 "h discomfort": [
  "시간 불편",
  "h discomfort",
  "時間の不快時間"
 ],
 "Presence missing": [
  "재실 신호 누락",
  "Presence missing",
  "在室信号欠測"
 ],
 "h (pink). Occupancy requests 21–23 °C.": [
  "시간(분홍색). 재실 기반 정책은 21–23°C를 요청합니다.",
  "h (pink). Occupancy requests 21–23 °C.",
  "時間（ピンク）。在室連動では21〜23°Cを要求します。"
 ],
 "Temperature unknown": [
  "온도 미상",
  "Temperature unknown",
  "温度不明"
 ],
 "h (blue). Both policies suspend HVAC until the next valid reading.": [
  "시간(파란색). 두 정책 모두 다음 유효 측정까지 냉난방을 중지합니다.",
  "h (blue). Both policies suspend HVAC until the next valid reading.",
  "時間（青）。両方式とも次の有効な測定まで冷暖房を停止します。"
 ],
 "vs both online:": [
  "두 센서 정상 대비",
  "vs both online:",
  "両センサー正常時比"
 ],
 "Lighting studio": [
  "조명 스튜디오",
  "Lighting studio",
  "照明スタジオ"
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
 "도쿄": [
  "도쿄",
  "Tokyo",
  "東京"
 ],
 "일본": [
  "일본",
  "Japan",
  "日本"
 ],
 "마루노우치 빌딩": [
  "마루노우치 빌딩",
  "Marunouchi Building",
  "丸の内ビルディング"
 ],
 "뉴욕": [
  "뉴욕",
  "New York",
  "ニューヨーク"
 ],
 "미국": [
  "미국",
  "United States",
  "米国"
 ],
 "헤럴드 스퀘어 빌딩": [
  "헤럴드 스퀘어 빌딩",
  "Herald Square Building",
  "ヘラルドスクエアビル"
 ],
 "마리나 베이": [
  "마리나 베이",
  "Marina Bay",
  "マリーナベイ"
 ],
 "싱가포르": [
  "싱가포르",
  "Singapore",
  "シンガポール"
 ],
 "마리나 베이 샌즈": [
  "마리나 베이 샌즈",
  "Marina Bay Sands",
  "マリーナベイ・サンズ"
 ],
 "교토": [
  "교토",
  "Kyoto",
  "京都"
 ],
 "교토 타워 호텔": [
  "교토 타워 호텔",
  "Kyoto Tower Hotel",
  "京都タワーホテル"
 ],
 "저층부": [
  "저층부",
  "Lower floors",
  "低層部"
 ],
 "시카고": [
  "시카고",
  "Chicago",
  "シカゴ"
 ],
 "보험거래소 빌딩": [
  "보험거래소 빌딩",
  "Insurance Exchange Building",
  "保険取引所ビル"
 ],
 "래플스 시티": [
  "래플스 시티",
  "Raffles City",
  "ラッフルズシティ"
 ],
 "래플스 시티 쇼핑센터": [
  "래플스 시티 쇼핑센터",
  "Raffles City Shopping Centre",
  "ラッフルズシティ・ショッピングセンター"
 ],
 "핀란드": [
  "핀란드",
  "Finland",
  "フィンランド"
 ],
 "이탈리아": [
  "이탈리아",
  "Italy",
  "イタリア"
 ],
 "폴란드": [
  "폴란드",
  "Poland",
  "ポーランド"
 ],
 "전체 층": [
  "전체 층",
  "All floors",
  "全階"
 ],
 "지하 1층": [
  "지하 1층",
  "B1",
  "地下1階"
 ],
 "실제 윤곽": [
  "실제 윤곽",
  "Real footprint",
  "実際の輪郭"
 ],
 "가상 창": [
  "가상 창",
  "Virtual windows",
  "仮想窓"
 ],
 "실제 BIM": [
  "실제 BIM",
  "Real building BIM",
  "実在建物のBIM"
 ],
 "개 모의 구역": [
  "개 모의 구역",
  " simulated zones",
  "模擬区画"
 ],
 "개 창호 기준": [
  "개 창호 기준",
  " windows modeled",
  "窓を基準"
 ],
 "‘동향 아침’을 누르세요. 창가와 안쪽의 조명 출력을 비교합니다.": [
  "‘동향 아침’을 누르세요. 창가와 안쪽의 조명 출력을 비교합니다.",
  "Select “East-facing morning” to compare window and interior lighting output.",
  "「東向きの朝」を押して窓際と室内側の照明出力を比較します。"
 ],
 "‘자연광 분포 보기’를 눌러 햇빛이 닿는 곳을 찾으세요.": [
  "‘자연광 분포 보기’를 눌러 햇빛이 닿는 곳을 찾으세요.",
  "Select “Show daylight distribution” to locate sunlit areas.",
  "「昼光分布を表示」を押して日光が届く場所を探してください。"
 ],
 "금색은 자연광이 강한 곳입니다. 창가 등은 더 낮은 출력으로 작동합니다.": [
  "금색은 자연광이 강한 곳입니다. 창가 등은 더 낮은 출력으로 작동합니다.",
  "Gold marks strong daylight. Lights near windows run at lower output.",
  "金色は自然光の強い場所です。窓際の照明は低い出力で動作します。"
 ],
 "‘자연광 연동’을 꺼 보세요. 같은 방의 전력이 어떻게 달라질까요?": [
  "‘자연광 연동’을 꺼 보세요. 같은 방의 전력이 어떻게 달라질까요?",
  "Turn off “Daylight control”. How does power change in the same room?",
  "「昼光連動」をオフにしてください。同じ部屋の電力はどう変わるでしょうか？"
 ],
 "‘자연광 연동’을 다시 켜 보세요.": [
  "‘자연광 연동’을 다시 켜 보세요.",
  "Turn “Daylight control” back on.",
  "「昼光連動」を再びオンにしてください。"
 ],
 "‘선택 공간 재실’을 ‘공실’로 바꿔 보세요.": [
  "‘선택 공간 재실’을 ‘공실’로 바꿔 보세요.",
  "Set “Selected room occupancy” to “Vacant”.",
  "「選択空間の在室状況」を「空室」にしてください。"
 ],
 "규모에서 ‘48,000등’을 선택하세요.": [
  "규모에서 ‘조명 48,000개’를 선택하세요.",
  "Under Scale, select “48,000 lights”.",
  "規模で「48,000灯」を選択してください。"
 ],
 "정책을 ‘시간 예약’으로 바꿔 기준을 확인하세요.": [
  "정책을 ‘시간 예약’으로 바꿔 기준을 확인하세요.",
  "Switch the policy to “Schedule” to see the baseline.",
  "制御方式を「時間指定」に変更して基準を確認してください。"
 ],
 "‘재실 + 일광’을 선택해 사용량을 비교하세요.": [
  "‘재실 + 일광’을 선택해 사용량을 비교하세요.",
  "Select “Occupancy + daylight” to compare consumption.",
  "「在室＋昼光」を選択して使用量を比較してください。"
 ],
 "날씨를 ‘흐림’으로 바꾸세요. 햇빛이 줄면 어떻게 될까요?": [
  "날씨를 ‘흐림’으로 바꾸세요. 햇빛이 줄면 어떻게 될까요?",
  "Set weather to “Cloudy”. What happens with less sunlight?",
  "天候を「曇り」にしてください。日光が減るとどうなるでしょうか？"
 ],
 "‘통신 장애’를 켜서 제어할 수 없는 등을 확인하세요.": [
  "‘통신 장애’를 켜서 제어할 수 없는 등을 확인하세요.",
  "Enable “Communication failure” to see which lights cannot be controlled.",
  "「通信障害」をオンにして制御できない照明を確認してください。"
 ],
 "‘통신 장애’를 해제해 정상 운영으로 돌아가세요.": [
  "‘통신 장애’를 해제해 정상 운영으로 돌아가세요.",
  "Disable “Communication failure” to resume normal operation.",
  "「通信障害」を解除して通常運転に戻してください。"
 ],
 "시간별 근거 보기 (UTC)": [
  "시간별 근거 보기 (UTC)",
  "View hourly evidence (UTC)",
  "時間別の根拠を見る（UTC）"
 ],
 "출력": [
  "출력",
  "Output",
  "出力"
 ],
 "kWh/일": [
  "kWh/일",
  "kWh/day",
  "kWh/日"
 ],
 "일사량": [
  "일사량",
  "Irradiance",
  "日射量"
 ],
 "전력 변화": [
  "전력 변화",
  "Power change",
  "電力変化"
 ],
 "기본 정책 대비": [
  "기본 정책 대비",
  "vs default policy",
  "標準設定比"
 ],
 "L70까지 남은 시간": [
  "L70까지 남은 시간",
  "Time remaining to L70",
  "L70までの残り時間"
 ],
 "점검 우선": [
  "점검 우선",
  "Inspect first",
  "優先点検"
 ],
 "기준까지": [
  "기준까지",
  "Until reference",
  "基準まで"
 ],
 "단순 회수": [
  "단순 회수",
  "Simple payback",
  "単純回収"
 ],
 "복구비": [
  "복구비",
  "Repair cost",
  "復旧費"
 ],
 "1년 손익분기 복구비": [
  "1년 손익분기 복구비",
  "One-year break-even repair cost",
  "1年の損益分岐復旧費"
 ],
 "동일 일사·재실 입력, 하루 전체 비교. 전력량은 미상 시 대체 출력 포함.": [
  "동일 일사·재실 입력, 하루 전체 비교. 전력량은 미상 시 대체 출력 포함.",
  "Full day with identical irradiance and occupancy. Energy includes fallback output for unknown inputs.",
  "同じ日射量と在室条件で終日比較します。電力量には不明時の代替出力も含みます。"
 ],
 "정상 통신 기준 · 제어등 평균 6.65시간/일 · 기준까지 38,000시간 (22.86년) · 연간 추정 절감액 252,160,875원 · 단순 회수 1.98년": [
  "정상 통신 기준 · 제어등 평균 6.65시간/일 · 기준까지 38,000시간 (22.86년) · 연간 추정 절감액 252,160,875원 · 단순 회수 1.98년",
  "Normal link · Controlled lights average 6.65 h/day · 38,000 h to reference (22.86 years) · Estimated annual savings KRW 252,160,875 · Simple payback 1.98 years",
  "正常通信時 · 制御灯平均6.65時間/日 · 基準まで38,000時間（22.86年） · 年間推定削減額252,160,875ウォン · 単純回収1.98年"
 ],
 "창가값을 모든 구역에 쓰면 구역별 보정보다 141.0 kWh 적게 쓰고, 판정 가능한 밝기 부족은 3,760구역·시간 늘어납니다.": [
  "창가값을 모든 구역에 쓰면 구역별 보정보다 141.0 kWh 적게 쓰고, 판정 가능한 밝기 부족은 3,760구역·시간 늘어납니다.",
  "Applying window values to all zones saves 141.0 kWh compared with zone correction but adds 3,760 assessed zone-hours of insufficient brightness.",
  "窓際の値を全区画に適用すると区画別補正より141.0 kWh少なくなりますが、判定可能な明るさ不足が3,760区画・時間増えます。"
 ],
 "구역 전력 241.5 → 1,299.0 W · 90% · 30분 · 기본 정책 대비 528.7 Wh. 고정등 1개 제외.": [
  "구역 전력 241.5 → 1,299.0 W · 90% · 30분 · 기본 정책 대비 528.7 Wh. 고정등 1개 제외.",
  "Zone power 241.5 → 1,299.0 W · 90% · 30 min · 528.7 Wh vs default policy. One fixed light excluded.",
  "区画電力241.5 → 1,299.0 W · 90% · 30分 · 標準方式比528.7 Wh。固定灯1灯を除外。"
 ],
 "정상 수신 ｜ 정상 74% · 1073.4 W → 모의 74% · 1073.4 W ｜ 정상 대비 0.0 W": [
  "정상 수신 ｜ 정상 74% · 1073.4 W → 모의 74% · 1073.4 W ｜ 정상 대비 0.0 W",
  "Normal reception ｜ Normal 74% · 1073.4 W → Simulated 74% · 1073.4 W ｜ Difference 0.0 W",
  "正常受信 ｜ 正常74% · 1073.4 W → 模擬74% · 1073.4 W ｜ 正常比0.0 W"
 ],
 "재실 6,650구역·시간 중 판정 가능 6,650 · 판정 불가 0 / 재실 입력 누락 0구역·시간": [
  "재실 6,650구역·시간 중 판정 가능 6,650 · 판정 불가 0 / 재실 입력 누락 0구역·시간",
  "6,650 occupied zone-hours · 6,650 assessed · 0 unassessed / 0 zone-hours missing occupancy",
  "在室6,650区画・時間中、判定可能6,650 · 判定不能0／在室入力欠測0区画・時間"
 ],
 "5월 · 2016년 32,406.9 kWh → 2017년 40,420.67 kWh (+24.7%)": [
  "5월 · 2016년 32,406.9 kWh → 2017년 40,420.67 kWh (+24.7%)",
  "May · 2016 32,406.9 kWh → 2017 40,420.67 kWh (+24.7%)",
  "5月 · 2016年32,406.9 kWh → 2017年40,420.67 kWh（+24.7%）"
 ],
 "선택 공간 자동 제어 · 자연광 연동 전 2091.6 W → 연동 후 1932.9 W": [
  "선택 공간 자동 제어 · 자연광 연동 전 2091.6 W → 연동 후 1932.9 W",
  "Selected space automatic control · Before daylight control 2091.6 W → After 1932.9 W",
  "選択空間の自動制御 · 昼光連動前2091.6 W → 連動後1932.9 W"
 ],
 "1,800구역 · 20,000등 / 통신 장애 88등 · 재실 누락 63구역": [
  "1,800구역 · 20,000등 / 통신 장애 88등 · 재실 누락 63구역",
  "1,800 zones · 20,000 lights / 88 disconnected lights · 63 zones missing occupancy",
  "1,800区画 · 20,000灯／通信障害88灯 · 在室欠測63区画"
 ],
 "90% · 30분 · 기본 정책 대비 528.7 Wh. 고정등 1개 제외.": [
  "90% · 30분 · 기본 정책 대비 528.7 Wh. 고정등 1개 제외.",
  "90% · 30 min · 528.7 Wh vs default policy. One fixed light excluded.",
  "90% · 30分 · 標準方式比528.7 Wh。固定灯1灯を除外。"
 ],
 "00시 → 23시 · 막대를 눌러 시각 선택 · 구간 최고 793 W/m²": [
  "00시 → 23시 · 막대를 눌러 시각 선택 · 구간 최고 793 W/m²",
  "00:00 → 23:00 · Select a bar to change time · Peak 793 W/m²",
  "0時 → 23時 · 棒を押して時刻を選択 · 区間最大793 W/m²"
 ],
 "4,700등 통신 중단 · 11–15시 UTC · 15시 정책 복귀": [
  "4,700등 통신 중단 · 11–15시 UTC · 15시 정책 복귀",
  "4,700 lights offline · 11:00–15:00 UTC · Policy resumes at 15:00",
  "4,700灯通信断 · UTC 11〜15時 · 15時に制御復帰"
 ],
 "정상 일사량 반영 시 -28.2 W / 장애 영향의 변화 0.0 W": [
  "정상 일사량 반영 시 -28.2 W / 장애 영향의 변화 0.0 W",
  "With normal irradiance -28.2 W / Change in outage impact 0.0 W",
  "正常日射量を反映すると-28.2 W／障害影響の変化0.0 W"
 ],
 "현재 전력 1933 W · 장면 또는 밝기를 선택해 비교하세요.": [
  "현재 전력 1933 W · 장면 또는 밝기를 선택해 비교하세요.",
  "Current power 1933 W · Select a scene or brightness to compare.",
  "現在電力1933 W · 場面または明るさを選んで比較してください。"
 ],
 "태양시 14시 · 고도 48° · 방위 224° · 운량 93%": [
  "태양시 14시 · 고도 48° · 방위 224° · 운량 93%",
  "Solar time 14:00 · Elevation 48° · Azimuth 224° · Cloud cover 93%",
  "太陽時14時 · 高度48° · 方位224° · 雲量93%"
 ],
 "14시 · ┄ 예약 598.94 / ━ 비교안 238.19 kW": [
  "14시 · ┄ 예약 598.94 / ━ 비교안 238.19 kW",
  "14:00 · ┄ Schedule 598.94 / ━ Alternative 238.19 kW",
  "14時 · ┄ 時間指定598.94／━ 比較案238.19 kW"
 ],
 "24개 표본 중 정상 초과 19개 · 장애로 추가 초과 0개": [
  "24개 표본 중 정상 초과 19개 · 장애로 추가 초과 0개",
  "24 samples · 19 normal overruns · 0 additional outage overruns",
  "24標本中、通常時超過19件 · 障害による追加超過0件"
 ],
 "2026-12-20 14:00 UTC · 관측 67 W/m²": [
  "2026-12-20 14:00 UTC · 관측 67 W/m²",
  "2026-12-20 14:00 UTC · Observed 67 W/m²",
  "2026-12-20 14:00 UTC · 観測67 W/m²"
 ],
 "일광 보정 전 50.20 → 보정 후 44.97 kWh/일": [
  "일광 보정 전 50.20 → 보정 후 44.97 kWh/일",
  "Before daylight correction 50.20 → After 44.97 kWh/day",
  "昼光補正前50.20 → 補正後44.97 kWh/日"
 ],
 "시간 표본 744 / 744개 · 두 달 모두 누락 없음.": [
  "시간 표본 744 / 744개 · 두 달 모두 누락 없음.",
  "Hourly samples 744 / 744 · Both months complete.",
  "時間別標本744 / 744件 · 両月とも欠測なし。"
 ],
 "공간 45 · 가까운 쪽 127 lx / 먼 쪽 8 lx": [
  "공간 45 · 가까운 쪽 127 lx / 먼 쪽 8 lx",
  "Space 45 · Near side 127 lx / Far side 8 lx",
  "空間45 · 近い側127 lx／遠い側8 lx"
 ],
 "하루 예상 5,480.87 kWh 절감 (60.91%)": [
  "하루 예상 5,480.87 kWh 절감 (60.91%)",
  "Estimated daily savings 5,480.87 kWh (60.91%)",
  "1日の推定削減量5,480.87 kWh（60.91%）"
 ],
 "14시 · 재실 + 일광 · 시간 예약 대비 예상 변화": [
  "14시 · 재실 + 일광 · 시간 예약 대비 예상 변화",
  "14:00 · Occupancy + daylight · Expected change vs schedule",
  "14時 · 在室＋昼光 · 時間指定比の予想変化"
 ],
 "선택 용도 전체 · 통신 장애 1등 · 재실 미상 1곳": [
  "선택 용도 전체 · 통신 장애 1등 · 재실 미상 1곳",
  "All selected uses · 1 disconnected light · 1 zone with unknown occupancy",
  "選択用途全体 · 通信障害1灯 · 在室不明1か所"
 ],
 "예약 8,998.42 → 비교안 3,517.54 kWh": [
  "예약 8,998.42 → 비교안 3,517.54 kWh",
  "Schedule 8,998.42 → Alternative 3,517.54 kWh",
  "時間指定8,998.42 → 比較案3,517.54 kWh"
 ],
 "13시 → 14시 UTC · 전력 변화 -28.2 W": [
  "13시 → 14시 UTC · 전력 변화 -28.2 W",
  "13:00 → 14:00 UTC · Power change -28.2 W",
  "13時 → 14時 UTC · 電力変化-28.2 W"
 ],
 "563.6 m² · 가상 84등 · 자동 77%": [
  "563.6 m² · 가상 84등 · 자동 77%",
  "563.6 m² · 84 virtual lights · Automatic 77%",
  "563.6 m² · 仮想84灯 · 自動77%"
 ],
 "가까운 쪽 2.1m · 127 lx · 62%": [
  "가까운 쪽 2.1m · 127 lx · 62%",
  "Near side 2.1m · 127 lx · 62%",
  "近い側2.1m · 127 lx · 62%"
 ],
 "전체 구역 · 맑음 · 14시 · 일부 누락": [
  "전체 구역 · 맑음 · 14시 · 일부 누락",
  "All zones · Sunny · 14:00 · Partially missing",
  "全区画 · 晴れ · 14時 · 一部欠測"
 ],
 "예약 5,988 → 비교안 2,266.5 W": [
  "예약 5,988 → 비교안 2,266.5 W",
  "Schedule 5,988 → Alternative 2,266.5 W",
  "時間指定5,988 → 比較案2,266.5 W"
 ],
 "절감 후보 900곳 · 점검 우선 100곳": [
  "절감 후보 900곳 · 점검 우선 100곳",
  "900 savings candidates · 100 priority inspections",
  "削減候補900か所 · 優先点検100か所"
 ],
 "고도 48° · 방위 224° · 창 0°": [
  "고도 48° · 방위 224° · 창 0°",
  "Elevation 48° · Azimuth 224° · Window 0°",
  "高度48° · 方位224° · 窓0°"
 ],
 "재실 미상 · 소등 보류 / 일광 56%p": [
  "재실 미상 · 소등 보류 / 일광 56%p",
  "Unknown occupancy · Switch-off deferred / Daylight 56 pp",
  "在室不明 · 消灯保留／昼光56ポイント"
 ],
 "일 전력량 6.191 → 6.191 kWh": [
  "일 전력량 6.191 → 6.191 kWh",
  "Daily energy 6.191 → 6.191 kWh",
  "日間電力量6.191 → 6.191 kWh"
 ],
 "360.75 kW 절감 (60.23%)": [
  "360.75 kW 절감 (60.23%)",
  "360.75 kW saved (60.23%)",
  "360.75 kW削減（60.23%）"
 ],
 "구역 1,158 W → 1073.4 W": [
  "구역 1,158 W → 1073.4 W",
  "Zone 1,158 W → 1073.4 W",
  "区画1,158 W → 1073.4 W"
 ],
 "정상 초과 중 장애로 악화된 시각 0개": [
  "정상 초과 중 장애로 악화된 시각 0개",
  "0 existing overruns worsened by outage",
  "障害で悪化した既存超過0件"
 ],
 "먼 쪽 9.8m · 8 lx · 82%": [
  "먼 쪽 9.8m · 8 lx · 82%",
  "Far side 9.8m · 8 lx · 82%",
  "遠い側9.8m · 8 lx · 82%"
 ],
 "빈 구역 점등 전 → 후 없음 → 없음": [
  "빈 구역 점등 전 → 후 없음 → 없음",
  "Vacant lights before → after: none → none",
  "空室点灯 前 → 後：なし → なし"
 ],
 "명령 대상 12등 · 출력 100%": [
  "명령 대상 12등 · 출력 100%",
  "12 controlled lights · Output 100%",
  "制御対象12灯 · 出力100%"
 ],
 "A동 1층 · 18구역 · 14시": [
  "A동 1층 · 18구역 · 14시",
  "Building A, floor 1 · 18 zones · 14:00",
  "A棟1階 · 18区画 · 14時"
 ],
 "151개 구역 · 동-층-구역 순": [
  "151개 구역 · 동-층-구역 순",
  "151 zones · Sorted by building, floor and zone",
  "151区画 · 棟・階・区画順"
 ],
 "판정 보류 0시간 · 양쪽 동일": [
  "판정 보류 0시간 · 양쪽 동일",
  "0 h unassessed · Same in both runs",
  "判定保留0時間 · 両条件で同じ"
 ],
 "핀란드 · IFC 창호 335개": [
  "핀란드 · IFC 창호 335개",
  "Finland · 335 IFC windows",
  "フィンランド · IFC窓335か所"
 ],
 "태양 방위각 131° · 맑음": [
  "태양 방위각 131° · 맑음",
  "Azimuth 131° · Sunny",
  "太陽方位角131° · 晴れ"
 ],
 "태양시 14시 · 운량 93%": [
  "태양시 14시 · 운량 93%",
  "Solar time 14:00 · Cloud cover 93%",
  "太陽時14時 · 雲量93%"
 ],
 "부족 전 → 후 없음 → 없음": [
  "부족 전 → 후 없음 → 없음",
  "Shortfalls before → after: none → none",
  "不足 前 → 後：なし → なし"
 ],
 "재실 밝기 부족 0 → 0시간": [
  "재실 밝기 부족 0 → 0시간",
  "Occupied brightness shortfall 0 → 0 h",
  "在室中の明るさ不足0 → 0時間"
 ],
 "재실 업무 시간 4000 K": [
  "재실 업무 시간 4000 K",
  "Occupied during work hours 4000 K",
  "勤務時間中の在室4000 K"
 ],
 "추정 일사량 309 W/m²": [
  "추정 일사량 309 W/m²",
  "Estimated irradiance 309 W/m²",
  "推定日射量309 W/m²"
 ],
 "빈 구역 점등 0 → 0시간": [
  "빈 구역 점등 0 → 0시간",
  "Vacant zone lighting 0 → 0 h",
  "空室点灯0 → 0時間"
 ],
 "A-01-10 · 업무 공간": [
  "A-01-10 · 업무 공간",
  "A-01-10 · Workspace",
  "A-01-10 · 執務スペース"
 ],
 "현재 전력 절감률 · 14시": [
  "현재 전력 절감률 · 14시",
  "Current power savings · 14:00",
  "現在の電力削減率 · 14時"
 ],
 "제어 입력 24/24 사용": [
  "제어 입력 24/24 사용",
  "24/24 control inputs used",
  "制御入力24/24使用"
 ],
 "5,769.4 kWh 감소": [
  "5,769.4 kWh 감소",
  "5,769.4 kWh reduction",
  "5,769.4 kWh削減"
 ],
 "동향 사무실 하루 시연 ▶": [
  "동향 사무실 하루 시연 ▶",
  "East-facing office day demo ▶",
  "東向きオフィスの1日を実演 ▶"
 ],
 "6 h discomfort": [
  "불편 6시간",
  "6 h discomfort",
  "不快時間6時間"
 ],
 "-47 dBm · 0초 전": [
  "-47 dBm · 0초 전",
  "-47 dBm · 0 s ago",
  "-47 dBm · 0秒前"
 ],
 "기준 8,748.0 kWh": [
  "기준 8,748.0 kWh",
  "Baseline 8,748.0 kWh",
  "基準8,748.0 kWh"
 ],
 "0 h discomfort": [
  "불편 0시간",
  "0 h discomfort",
  "不快時間0時間"
 ],
 "4개 층 / 115개 공간": [
  "4개 층 / 115개 공간",
  "4 floors / 115 spaces",
  "4階層／115空間"
 ],
 "선택 1F · 45번 공간": [
  "선택 1F · 45번 공간",
  "Selected 1F · Space 45",
  "選択1F · 空間45"
 ],
 "Z0013 · 모의 조명": [
  "Z0013 · 모의 조명",
  "Z0013 · Simulated lighting",
  "Z0013 · 模擬照明"
 ],
 "수신 상태 전환 · 0회": [
  "수신 상태 전환 · 0회",
  "Reception transitions · 0",
  "受信状態の切替 · 0回"
 ],
 "출력 80% → 74%": [
  "출력 80% → 74%",
  "Output 80% → 74%",
  "出力80% → 74%"
 ],
 "입력 확인 필요 없음": [
  "입력 확인 필요 없음",
  "No inputs to verify",
  "要確認入力なし"
 ],
 "335개 창호 기준": [
  "335개 창호 기준",
  "Based on 335 windows",
  "窓335か所が基準"
 ],
 "재실 · 감지 6등": [
  "재실 · 감지 6등",
  "Occupied · 6 lights detecting",
  "在室 · 6灯で検知"
 ],
 "일반 · 일광 보정": [
  "일반 · 일광 보정",
  "Standard · Daylight correction",
  "通常 · 昼光補正"
 ],
 "예약 → 비교안": [
  "예약 → 비교안",
  "Schedule → Alternative",
  "時間指定 → 比較案"
 ],
 "안쪽 82%": [
  "안쪽 82%",
  "Interior 82%",
  "室内側82%"
 ],
 "창가 62%": [
  "창가 62%",
  "Window side 62%",
  "窓際62%"
 ],
 "통신 1등": [
  "통신 1등",
  "1 light with communication fault",
  "通信障害1灯"
 ],
 "7개 센서": [
  "7개 센서",
  "7 sensors",
  "センサー7個"
 ],
 "3개 센서": [
  "3개 센서",
  "3 sensors",
  "センサー3個"
 ],
 "가상 단지 · 실제 조명은 바뀌지 않습니다.": [
  "가상 단지 · 실제 조명은 바뀌지 않습니다.",
  "Virtual campus · No actual lights will change.",
  "仮想施設群 · 実際の照明は変わりません。"
 ],
 "시간별 전력이 1시간 유지된다고 가정한 모의 합계입니다. 날씨 조건은 하루 동안 고정됩니다.": [
  "시간별 전력이 1시간 유지된다고 가정한 모의 합계입니다. 날씨 조건은 하루 동안 고정됩니다.",
  "Simulated total assumes each hourly power level lasts one hour. Weather stays constant all day.",
  "各時刻の電力が1時間続くと仮定した模擬合計です。天候は終日固定です。"
 ],
 "같은 층 열기 · 시각과 모의 데이터는 별도입니다.": [
  "같은 층 열기 · 시각과 모의 데이터는 별도입니다.",
  "Open same floor · Time and simulation data are independent.",
  "同じ階を開く · 時刻と模擬データは別です。"
 ],
 "훈련 또는 통신 장애 중에는 추정을 보류합니다.": [
  "훈련 또는 통신 장애 중에는 추정을 보류합니다.",
  "Estimates suspended during drills or communication outages.",
  "訓練・通信障害中は推定を保留します。"
 ],
 "검토 중에는 위치와 조건이 고정됩니다.": [
  "검토 중에는 위치와 조건이 고정됩니다.",
  "Location and settings are locked during review.",
  "確認中は場所と条件を固定します。"
 ],
 "조건 변경으로 모의 적용을 종료했습니다.": [
  "조건 변경으로 모의 적용을 종료했습니다.",
  "Simulation ended because settings changed.",
  "条件変更のため模擬適用を終了しました。"
 ],
 "요청을 취소했습니다.": [
  "요청을 취소했습니다.",
  "Request canceled.",
  "リクエストを取り消しました。"
 ],
 "운영자가 요청을 반려했습니다.": [
  "운영자가 요청을 반려했습니다.",
  "Operator declined the request.",
  "管理者がリクエストを却下しました。"
 ],
 "기본 정책으로 복귀했습니다.": [
  "기본 정책으로 복귀했습니다.",
  "Default policy restored.",
  "標準設定に戻りました。"
 ],
 "합성 데이터 · 화면 구분은 실제 접근 권한이 아닙니다. 장치 연결과 외부 전송이 없습니다.": [
  "합성 데이터 · 화면 구분은 실제 접근 권한이 아닙니다. 장치 연결과 외부 전송이 없습니다.",
  "Synthetic data · Views do not enforce access rights. No device connection or external transmission.",
  "合成データ · 画面の区別は実際のアクセス権限ではありません。機器接続や外部送信はありません。"
 ],
 "가입 없이 이 공간의 밝기 조정을 요청해 보세요. 다른 이용자와 함께 쓰는 조명입니다.": [
  "가입 없이 이 공간의 밝기 조정을 요청해 보세요. 다른 이용자와 함께 쓰는 조명입니다.",
  "Request a brightness change without signing up. Lighting is shared with others.",
  "登録不要で明るさの変更を依頼できます。他の利用者と共用の照明です。"
 ],
 "이 페이지에서만 연습할 수 있습니다. 창을 닫으면 기록이 사라집니다.": [
  "이 페이지에서만 연습할 수 있습니다. 창을 닫으면 기록이 사라집니다.",
  "Practice on this page only. Closing the window clears history.",
  "このページ内の練習用です。閉じると履歴が消えます。"
 ],
 "두 범위는 겹칩니다. 장애가 포함된 전력 차이는 절감 실적이 아닙니다.": [
  "두 범위는 겹칩니다. 장애가 포함된 전력 차이는 절감 실적이 아닙니다.",
  "The two groups overlap. Power differences including outages do not represent savings.",
  "対象範囲は重複します。障害を含む電力差は削減実績ではありません。"
 ],
 "확인 기록 완료 · 장애 상태는 변경되지 않습니다.": [
  "확인 기록 완료 · 장애 상태는 변경되지 않습니다.",
  "Acknowledgment saved · Fault status unchanged.",
  "確認記録済み · 障害状態は変わりません。"
 ],
 "점검을 취소했습니다.": [
  "점검을 취소했습니다.",
  "Inspection canceled.",
  "点検を取り消しました。"
 ],
 "이 탭에서만 기억합니다.": [
  "이 탭에서만 기억합니다.",
  "Saved in this tab only.",
  "このタブだけで記憶します。"
 ],
 "인원 센서는 0명이지만 기기 신호가 남았습니다. 자동 소등과 예약 해제를 보류합니다.": [
  "인원 센서는 0명이지만 기기 신호가 남았습니다. 자동 소등과 예약 해제를 보류합니다.",
  "The sensor reports zero people but a device signal remains. Automatic switch-off and reservation release are deferred.",
  "人数は0人ですが機器信号が残っています。自動消灯と予約解除を保留します。"
 ],
 "일부 조명이 30초 넘게 보고하지 않았습니다. 다른 수신기가 조용해도 공실로 확정하지 않습니다.": [
  "일부 조명이 30초 넘게 보고하지 않았습니다. 다른 수신기가 조용해도 공실로 확정하지 않습니다.",
  "Some lights have not reported for over 30 seconds. Silence from other receivers cannot confirm vacancy.",
  "一部の照明が30秒以上未報告です。他の受信機が無反応でも空室とは断定しません。"
 ],
 "모든 수신기가 정상이고 인원과 신호가 모두 0이면 조도를 낮추도록 제안합니다.": [
  "모든 수신기가 정상이고 인원과 신호가 모두 0이면 조도를 낮추도록 제안합니다.",
  "Dimming is suggested when all receivers are healthy and both people and signal counts are zero.",
  "全受信機が正常で人数と信号がともに0なら減光を提案します。"
 ],
 "기록 재생 · 위치 정보가 없는 집계입니다. 실제 기기 경로는 표시하지 않습니다.": [
  "기록 재생 · 위치 정보가 없는 집계입니다. 실제 기기 경로는 표시하지 않습니다.",
  "Log replay · Aggregates contain no locations. Actual device paths are hidden.",
  "記録再生 · 位置を含まない集計です。実際の機器経路は表示しません。"
 ],
 "수신기 일부가 꺼졌습니다. 퇴실 후에도 정상 보고가 돌아올 때까지 공실 판단을 보류합니다.": [
  "수신기 일부가 꺼졌습니다. 퇴실 후에도 정상 보고가 돌아올 때까지 공실 판단을 보류합니다.",
  "Some receivers are off. Vacancy remains unconfirmed until reporting resumes even after exit.",
  "一部の受信機が停止中です。退出後も正常な報告が戻るまで空室判定を保留します。"
 ],
 "불러왔습니다. 시나리오를 누르면 예시로 복귀합니다.": [
  "불러왔습니다. 시나리오를 누르면 예시로 복귀합니다.",
  "Loaded. Select a scenario to return to the example.",
  "読み込みました。シナリオを選ぶと例に戻ります。"
 ],
 "현재 방과 일치하는 집계 JSON을 선택하세요. 기존 화면을 유지합니다.": [
  "현재 방과 일치하는 집계 JSON을 선택하세요. 기존 화면을 유지합니다.",
  "Choose aggregate JSON matching this room. Current view retained.",
  "この部屋に合う集計JSONを選択してください。現在の画面を維持します。"
 ],
 "현재 설정을 저장한 뒤 조건을 바꿔 보세요. 비교값은 이 화면에서만 유지됩니다.": [
  "현재 설정을 저장한 뒤 조건을 바꿔 보세요. 비교값은 이 화면에서만 유지됩니다.",
  "Save current settings and try changing conditions. Comparisons remain on this screen only.",
  "現在の設定を保存して条件を変えてください。比較値はこの画面のみで保持します。"
 ],
 "같은 공간 또는 규모에서 장애와 훈련을 해제하면 비교할 수 있습니다.": [
  "같은 공간 또는 규모에서 장애와 훈련을 해제하면 비교할 수 있습니다.",
  "Use the same space or scale and disable faults and drills to compare.",
  "同じ空間または規模で障害と訓練を解除すると比較できます。"
 ],
 "등의 통신이 끊겨 절감 추정을 보류했습니다.": [
  "등의 통신이 끊겨 절감 추정을 보류했습니다.",
  " lights disconnected. Savings estimate suspended.",
  "灯の通信断により削減推定を保留しました。"
 ],
 "절감 효과와 점검 시점이 다시 표시됩니다.": [
  "절감 효과와 점검 시점이 다시 표시됩니다.",
  "Savings and inspection timing are shown again.",
  "削減効果と点検時期を再表示します。"
 ],
 "직접 조건을 바꿔 보세요. 가이드는 언제든 다시 시작할 수 있습니다.": [
  "직접 조건을 바꿔 보세요. 가이드는 언제든 다시 시작할 수 있습니다.",
  "Explore the settings. You can restart the tour anytime.",
  "自由に条件を変更してください。ガイドはいつでも再開できます。"
 ],
 "아침 햇빛이 깊이 들어와 창가 출력을 줄입니다.": [
  "아침 햇빛이 깊이 들어와 창가 출력을 줄입니다.",
  "Morning sun reaches deep inside, reducing window-side output.",
  "朝日が奥まで届き、窓際の出力が下がります。"
 ],
 "정오에는 동쪽 창에 닿는 직사광이 줄어듭니다.": [
  "정오에는 동쪽 창에 닿는 직사광이 줄어듭니다.",
  "Less direct sun reaches east-facing windows at noon.",
  "正午は東窓への直射日光が減ります。"
 ],
 "해가 기울면 창가 조명도 밝아집니다.": [
  "해가 기울면 창가 조명도 밝아집니다.",
  "Window lights brighten as the sun gets lower.",
  "日が傾くと窓際の照明も明るくなります。"
 ],
 "해가 진 뒤에도 사람이 있어 양쪽 모두 밝힙니다.": [
  "해가 진 뒤에도 사람이 있어 양쪽 모두 밝힙니다.",
  "Both sides stay lit for occupants after sunset.",
  "日没後も人がいるため両側を照らします。"
 ],
 "선택한 공간의 가상 등기구 두 지점을 비교합니다.": [
  "선택한 공간의 가상 등기구 두 지점을 비교합니다.",
  "Compare two virtual light locations in the selected space.",
  "選択空間内の仮想照明2地点を比較します。"
 ],
 "정시 표본 24개가 필요합니다.": [
  "정시 표본 24개가 필요합니다.",
  "24 hourly samples required.",
  "正時標本が24件必要です。"
 ],
 "원본을 확인할 때까지 비교를 중단합니다.": [
  "원본을 확인할 때까지 비교를 중단합니다.",
  "Comparison paused pending source verification.",
  "原本確認まで比較を停止します。"
 ],
 "정상 수신 중에는 복구가 필요하지 않습니다.": [
  "정상 수신 중에는 복구가 필요하지 않습니다.",
  "No recovery needed during normal reception.",
  "正常受信時は復帰不要です。"
 ],
 "시 복구 비교 보류 · 15시에는 수신했지만 16시 표본이 없습니다. 두 정시 표본이 모두 있어야 복구 방식을 비교합니다.": [
  "시 복구 비교 보류 · 15시에는 수신했지만 16시 표본이 없습니다. 두 정시 표본이 모두 있어야 복구 방식을 비교합니다.",
  ":00 recovery comparison deferred · Data returned at 15:00 but 16:00 is missing. Both samples are required.",
  "時の復帰比較を保留 · 15時に受信しましたが16時は欠測です。比較には両方の標本が必要です。"
 ],
 "첫 변화폭을 가장 작게 유지합니다.": [
  "첫 변화폭을 가장 작게 유지합니다.",
  "Minimizes the first change.",
  "初回の変化幅を最小にします。"
 ],
 "두 번에 나눠 목표 출력에 도달합니다.": [
  "두 번에 나눠 목표 출력에 도달합니다.",
  "Reaches target output in two steps.",
  "2段階で目標出力に到達します。"
 ],
 "즉시 목표에 도달해 추가 소비가 없습니다.": [
  "즉시 목표에 도달해 추가 소비가 없습니다.",
  "Reaches target immediately without extra energy.",
  "即時に目標に達し追加消費はありません。"
 ],
 "일사량 가정에 따라 조건을 충족하는 방식이 달라집니다.": [
  "일사량 가정에 따라 조건을 충족하는 방식이 달라집니다.",
  "Qualifying methods vary with assumed irradiance.",
  "想定日射量によって条件を満たす方式が変わります。"
 ],
 "세 경우 모두 가장 완만한 방식이 같습니다.": [
  "세 경우 모두 가장 완만한 방식이 같습니다.",
  "Same most gradual method in all three cases.",
  "3条件とも最も緩やかな方式は同じです。"
 ],
 "세 경우 모두 조건을 충족하지 못합니다.": [
  "세 경우 모두 조건을 충족하지 못합니다.",
  "No qualifying method in any case.",
  "3条件とも該当方式はありません。"
 ],
 "즉시 복구해도 10분 내내 초과합니다.": [
  "즉시 복구해도 10분 내내 초과합니다.",
  "Even immediate recovery exceeds the limit for all 10 minutes.",
  "即時復帰でも10分間ずっと超過します。"
 ],
 "정상 수신 유지 · 장애 모의를 선택하면 전환 시각을 비교합니다.": [
  "정상 수신 유지 · 장애 모의를 선택하면 전환 시각을 비교합니다.",
  "Reception normal · Select an outage to compare transition times.",
  "正常受信を維持 · 障害模擬を選択すると切替時刻を比較できます。"
 ],
 "현재 조건에 점검 대상이 없습니다.": [
  "현재 조건에 점검 대상이 없습니다.",
  "No inspections needed under these settings.",
  "現在の条件で点検対象はありません。"
 ],
 "입력 범위를 확인하세요. 연간 운영일은 1–365일, 기준 수명은 1시간 이상입니다.": [
  "입력 범위를 확인하세요. 연간 운영일은 1–365일, 기준 수명은 1시간 이상입니다.",
  "Check ranges. Operating days must be 1–365 and reference life at least 1 hour.",
  "範囲を確認してください。年間稼働日数は1〜365日、基準寿命は1時間以上です。"
 ],
 "창가값을 모든 구역에 쓰면 구역별 보정보다.": [
  "창가값을 모든 구역에 쓰면 구역별 보정보다.",
  "Applying window values everywhere instead of zone correction saves.",
  "全区画に窓際の値を適用すると区画別補正より。"
 ],
 "구역·시간 늘어납니다.": [
  "구역·시간 늘어납니다.",
  " additional zone-hours.",
  "区画・時間増えます。"
 ],
 "시 · 비교할 전날 표본이 없습니다.": [
  "시 · 비교할 전날 표본이 없습니다.",
  ":00 · No previous-day sample to compare.",
  "時 · 比較する前日の標本がありません。"
 ],
 "등기구가 하나라 양쪽에 같은 값을 표시합니다.": [
  "등기구가 하나라 양쪽에 같은 값을 표시합니다.",
  "Only one light. Both sides show the same value.",
  "照明が1灯のため両側に同じ値を表示します。"
 ],
 "시간 운량을 적용했습니다.": [
  "시간 운량을 적용했습니다.",
  " hours of cloud data applied.",
  "時間分の雲量を適用しました。"
 ],
 "시 운량을 순서대로 입력하세요. 기존 설정을 유지합니다.": [
  "시 운량을 순서대로 입력하세요. 기존 설정을 유지합니다.",
  ":00 · Enter cloud cover in order. Previous settings retained.",
  "時の雲量を順に入力してください。現在の設定を維持します。"
 ],
 "부터 60분을 한 구역의 재실 가정으로 사용합니다. 한 구간이라도 양수면 재실, 나머지 중 결측이 있으면 미상입니다.": [
  "부터 60분을 한 구역의 재실 가정으로 사용합니다. 한 구간이라도 양수면 재실, 나머지 중 결측이 있으면 미상입니다.",
  " starts a 60-minute zone occupancy window. Any positive interval means occupied. Otherwise missing data means unknown.",
  "から60分間を1区画の在室条件とします。正の区間があれば在室、それ以外で欠測があれば不明です。"
 ],
 "외부 운량 적용 · 불러온 시각부터 24시간 예보를 시각별로 표시합니다. 계절은 예보 날짜로 계산합니다.": [
  "외부 운량 적용 · 불러온 시각부터 24시간 예보를 시각별로 표시합니다. 계절은 예보 날짜로 계산합니다.",
  "External clouds · Hourly forecast for 24 hours from retrieval. Season follows forecast dates.",
  "外部雲量適用 · 取得時刻から24時間の予報を時間別に表示します。季節は予報日から算出します。"
 ],
 "설정 변경으로 적용을 보류했습니다.": [
  "설정 변경으로 적용을 보류했습니다.",
  "Application paused because settings changed.",
  "設定変更により適用を保留しました。"
 ],
 "Building Gym · Aetherion": [
  "Building Gym · Aetherion",
  "Building Gym · Aetherion",
  "Building Gym · Aetherion"
 ],
 "AETHERION / BUILDING GYM": [
  "AETHERION / BUILDING GYM",
  "AETHERION / BUILDING GYM",
  "AETHERION / BUILDING GYM"
 ],
 "TalTech BIM 3D →": [
  "TalTech BIM 3D →",
  "TalTech BIM 3D →",
  "TalTech BIM 3D →"
 ],
 "A": [
  "A",
  "A",
  "A"
 ],
 "B": [
  "B",
  "B",
  "B"
 ],
 "C": [
  "C",
  "C",
  "C"
 ],
 "kgCO₂e/kWh": [
  "kgCO₂e/kWh",
  "kgCO₂e/kWh",
  "kgCO₂e/kWh"
 ],
 "GitHub ↗": [
  "GitHub ↗",
  "GitHub ↗",
  "GitHub ↗"
 ],
 "© OpenStreetMap contributors": [
  "© OpenStreetMap contributors",
  "© OpenStreetMap contributors",
  "© OpenStreetMap contributors"
 ],
 "ODbL 1.0": [
  "ODbL 1.0",
  "ODbL 1.0",
  "ODbL 1.0"
 ],
 "BIM4EEB Project,": [
  "BIM4EEB Project,",
  "BIM4EEB Project,",
  "BIM4EEB Project,"
 ],
 "BIM4EEB Demonstration building BIM Model": [
  "BIM4EEB Demonstration building BIM Model",
  "BIM4EEB Demonstration building BIM Model",
  "BIM4EEB Demonstration building BIM Model"
 ],
 "CC BY 4.0": [
  "CC BY 4.0",
  "CC BY 4.0",
  "CC BY 4.0"
 ],
 "Ehituse Mäemaja": [
  "Ehituse Mäemaja",
  "Ehituse Mäemaja",
  "Ehituse Mäemaja"
 ],
 "MET Norway Locationforecast": [
  "MET Norway Locationforecast",
  "MET Norway Locationforecast",
  "MET Norway Locationforecast"
 ],
 "SmartlivingEPC public building BIM model and measurements": [
  "SmartlivingEPC public building BIM model and measurements",
  "SmartlivingEPC public building BIM model and measurements",
  "SmartlivingEPC public building BIM model and measurements"
 ],
 ", v1 ·": [
  ", v1 ·",
  ", v1 ·",
  ", v1 ·"
 ],
 "Aetherion / Solar Replay": [
  "Aetherion / Solar Replay",
  "Aetherion / Solar Replay",
  "Aetherion / Solar Replay"
 ],
 "kWh": [
  "kWh",
  "kWh",
  "kWh"
 ],
 "Building Data Genome 2": [
  "Building Data Genome 2",
  "Building Data Genome 2",
  "Building Data Genome 2"
 ],
 "CC BY-SA 4.0": [
  "CC BY-SA 4.0",
  "CC BY-SA 4.0",
  "CC BY-SA 4.0"
 ],
 "1%p": [
  "1%p",
  "1 pp",
  "1ポイント"
 ],
 "2%p": [
  "2%p",
  "2 pp",
  "2ポイント"
 ],
 "3%p": [
  "3%p",
  "3 pp",
  "3ポイント"
 ],
 "MeteoSwiss · CC BY": [
  "MeteoSwiss · CC BY",
  "MeteoSwiss · CC BY",
  "MeteoSwiss · CC BY"
 ],
 "Z0029 · 8.63 kWh/일": [
  "Z0029 · 8.63 kWh/일",
  "Z0029 · 8.63 kWh/day",
  "Z0029 · 8.63 kWh/日"
 ],
 "Z0121 · 8.63 kWh/일": [
  "Z0121 · 8.63 kWh/일",
  "Z0121 · 8.63 kWh/day",
  "Z0121 · 8.63 kWh/日"
 ],
 "Z0021 · 8.63 kWh/일": [
  "Z0021 · 8.63 kWh/일",
  "Z0021 · 8.63 kWh/day",
  "Z0021 · 8.63 kWh/日"
 ],
 "Z0113 · 8.63 kWh/일": [
  "Z0113 · 8.63 kWh/일",
  "Z0113 · 8.63 kWh/day",
  "Z0113 · 8.63 kWh/日"
 ],
 "Z0013 · 8.63 kWh/일": [
  "Z0013 · 8.63 kWh/일",
  "Z0013 · 8.63 kWh/day",
  "Z0013 · 8.63 kWh/日"
 ],
 "2,307.758 kgCO₂e": [
  "2,307.758 kgCO₂e",
  "2,307.758 kgCO₂e",
  "2,307.758 kgCO₂e"
 ],
 "PM₂.₅ · µg/m³": [
  "PM₂.₅ · µg/m³",
  "PM₂.₅ · µg/m³",
  "PM₂.₅ · µg/m³"
 ],
 "5,769.396 kWh": [
  "5,769.396 kWh",
  "5,769.396 kWh",
  "5,769.396 kWh"
 ],
 "-4,056.6 kWh": [
  "-4,056.6 kWh",
  "-4,056.6 kWh",
  "-4,056.6 kWh"
 ],
 "2.091 kgCO₂e": [
  "2.091 kgCO₂e",
  "2.091 kgCO₂e",
  "2.091 kgCO₂e"
 ],
 "-5,769.4 kWh": [
  "-5,769.4 kWh",
  "-5,769.4 kWh",
  "-5,769.4 kWh"
 ],
 "4,691.4 kWh": [
  "4,691.4 kWh",
  "4,691.4 kWh",
  "4,691.4 kWh"
 ],
 "8,748.0 kWh": [
  "8,748.0 kWh",
  "8,748.0 kWh",
  "8,748.0 kWh"
 ],
 "2,978.6 kWh": [
  "2,978.6 kWh",
  "2,978.6 kWh",
  "2,978.6 kWh"
 ],
 "332.915 kW": [
  "332.915 kW",
  "332.915 kW",
  "332.915 kW"
 ],
 "598.94 kW": [
  "598.94 kW",
  "598.94 kW",
  "598.94 kW"
 ],
 "238.19 kW": [
  "238.19 kW",
  "238.19 kW",
  "238.19 kW"
 ],
 "5.228 kWh": [
  "5.228 kWh",
  "5.228 kWh",
  "5.228 kWh"
 ],
 "CO₂ · ppm": [
  "CO₂ · ppm",
  "CO₂ · ppm",
  "CO₂ · ppm"
 ],
 "0.159 kW": [
  "0.159 kW",
  "0.159 kW",
  "0.159 kW"
 ],
 "576.0 kW": [
  "576.0 kW",
  "576.0 kW",
  "576.0 kW"
 ],
 "243.1 kW": [
  "243.1 kW",
  "243.1 kW",
  "243.1 kW"
 ],
 "432.2 kW": [
  "432.2 kW",
  "432.2 kW",
  "432.2 kW"
 ],
 "0.0 kWh": [
  "0.0 kWh",
  "0.0 kWh",
  "0.0 kWh"
 ],
 "7.58 kW": [
  "7.58 kW",
  "7.58 kW",
  "7.58 kW"
 ],
 "일치하는 구역이 없습니다. 검색어나 점검 대상을 바꿔 주세요.": [
  "일치하는 구역이 없습니다. 검색어나 점검 대상을 바꿔 주세요.",
  "No matching zones. Change the search or inspection filter.",
  "一致する区画がありません。検索語または点検対象を変えてください。"
 ],
 "합성 모델을 읽지 못했습니다. fleet.js 파일을 확인하세요.": [
  "합성 모델을 읽지 못했습니다. fleet.js 파일을 확인하세요.",
  "Cannot load simulation. Check fleet.js.",
  "合成モデルを読み込めません。fleet.jsを確認してください。"
 ],
 "조건을 확인하세요.": [
  "조건을 확인하세요.",
  "Check the settings.",
  "条件を確認してください。"
 ],
 "조명 모델을 불러오지 못했습니다. lighting.js 파일을 확인한 뒤 새로고침하세요.": [
  "조명 모델을 불러오지 못했습니다. lighting.js 파일을 확인한 뒤 새로고침하세요.",
  "Cannot load lighting model. Check lighting.js and refresh.",
  "照明モデルを読み込めません。lighting.jsを確認して再読み込みしてください。"
 ],
 "계산 조건을 확인하세요.": [
  "계산 조건을 확인하세요.",
  "Check calculation inputs.",
  "計算条件を確認してください。"
 ],
 "전 층 A1에 가상 장애 적용. 장애에 따른 저전력은 절감 실적으로 계산하지 마세요.": [
  "전 층 A1에 가상 장애 적용. 장애에 따른 저전력은 절감 실적으로 계산하지 마세요.",
  "Simulated fault in A1 on all floors. Do not count outage-related power drops as savings.",
  "全階のA1に仮想障害を適用。障害時の電力低下は削減実績に含めないでください。"
 ],
 "각 구역을 눌러 제어 이유와 전력 차이를 확인하세요.": [
  "각 구역을 눌러 제어 이유와 전력 차이를 확인하세요.",
  "Select a zone to see control reasons and power differences.",
  "各区画を押して制御理由と電力差を確認してください。"
 ],
 "시간 평균 전력 비교. 아래 표에서 시간별 수치를 확인하세요.": [
  "시간 평균 전력 비교. 아래 표에서 시간별 수치를 확인하세요.",
  "Hourly average power comparison. See values in the table below.",
  "時間平均電力の比較です。時間別の値は下表をご覧ください。"
 ],
 "점검 전 · 한 구역을 선택하세요.": [
  "점검 전 · 한 구역을 선택하세요.",
  "Ready · Select a zone.",
  "点検前 · 区画を選択してください。"
 ],
 "점검 중 · 표시된 상태를 확인하세요.": [
  "점검 중 · 표시된 상태를 확인하세요.",
  "Inspecting · Check the displayed status.",
  "点検中 · 表示状態を確認してください。"
 ],
 "저장한 설정을 불러왔습니다. 요청 전 확인하세요.": [
  "저장한 설정을 불러왔습니다. 요청 전 확인하세요.",
  "Saved settings loaded. Check before requesting.",
  "保存した設定を読み込みました。依頼前に確認してください。"
 ],
 "파란 기기에서 가까운 천장 조명이 신호를 듣고, 집계값을 게이트웨이에 보냅니다. 기기를 옮겨 보세요.": [
  "파란 기기에서 가까운 천장 조명이 신호를 듣고, 집계값을 게이트웨이에 보냅니다. 기기를 옮겨 보세요.",
  "Nearby ceiling lights detect the blue device and send totals to the gateway. Try moving the device.",
  "近くの天井照明が青い機器の信号を受信して集計値をゲートウェイへ送ります。機器を移動してください。"
 ],
 "모의 조명 · 층 버튼으로 내부를 보고, 방을 선택해 출력 변화를 확인하세요.": [
  "모의 조명 · 층 버튼으로 내부를 보고, 방을 선택해 출력 변화를 확인하세요.",
  "Simulated lighting · Select a floor to look inside, then a room to see output changes.",
  "模擬照明 · 階ボタンで内部を表示し、部屋を選んで出力変化を確認してください。"
 ],
 "을 선택하세요.": [
  "을 선택하세요.",
  " – select this option.",
  "を選択してください。"
 ],
 "으로 바꿔 기준을 확인하세요.": [
  "으로 바꿔 기준을 확인하세요.",
  " to see the baseline.",
  "に変更して基準を確認してください。"
 ],
 "체험 완료 · 아래에서 현재 설정을 A로 저장하고 다른 조건과 비교해 보세요.": [
  "체험 완료 · 아래에서 현재 설정을 A로 저장하고 다른 조건과 비교해 보세요.",
  "Tour complete · Save current settings as A below and compare other conditions.",
  "体験完了 · 下で現在の設定をAとして保存し、別の条件と比較してください。"
 ],
 "시 UTC 일사량을 확인하세요.": [
  "시 UTC 일사량을 확인하세요.",
  ":00 UTC · Check irradiance.",
  "時UTCの日射量を確認してください。"
 ],
 "이상의 전력값을 입력하세요.": [
  "이상의 전력값을 입력하세요.",
  " or higher required for power.",
  "以上の電力値を入力してください。"
 ],
 "이상의 한도를 입력하세요.": [
  "이상의 한도를 입력하세요.",
  " or higher required for limit.",
  "以上の上限を入力してください。"
 ],
 "조건을 통과한 후보가 없습니다. 점검 목록에서 원인을 확인하세요.": [
  "조건을 통과한 후보가 없습니다. 점검 목록에서 원인을 확인하세요.",
  "No qualifying zones. Check the inspection list for reasons.",
  "条件を満たす候補がありません。点検一覧で理由を確認してください。"
 ],
 "전기 단가와 운영일을 확인하세요.": [
  "전기 단가와 운영일을 확인하세요.",
  "Check electricity rate and operating days.",
  "電気単価と稼働日数を確認してください。"
 ],
 "동작 줄이기 사용 중 · 슬라이더로 시각을 선택하세요.": [
  "동작 줄이기 사용 중 · 슬라이더로 시각을 선택하세요.",
  "Reduced motion on · Select time with the slider.",
  "動きを抑制中 · スライダーで時刻を選択してください。"
 ],
 "장면 또는 밝기를 선택해 비교하세요.": [
  "장면 또는 밝기를 선택해 비교하세요.",
  "Select a scene or brightness to compare.",
  "場面または明るさを選んで比較してください。"
 ],
 "0.01년 미만": [
  "0.01년 미만",
  "Under 0.01 years",
  "0.01年未満"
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
 "실제 IFC 경계 · 선택 공간에 실험값을 대입한 예시입니다. 현장 실측이나 기류 해석이 아닙니다.": [
  "실제 IFC 경계 · 선택 공간에 실험값을 대입한 예시입니다. 현장 실측이나 기류 해석이 아닙니다.",
  "Actual IFC geometry with simulated values assigned to the selected space. No on-site measurements or airflow analysis.",
  "実際のIFC形状に模擬値を適用しています。現地実測や気流解析ではありません。"
 ],
 "Actual IFC geometry with simulated values assigned to the selected space. No on-site measurements or airflow analysis.": [
  "실제 IFC 경계 · 선택 공간에 실험값을 대입한 예시입니다. 현장 실측이나 기류 해석이 아닙니다.",
  "Actual IFC geometry with simulated values assigned to the selected space. No on-site measurements or airflow analysis.",
  "実際のIFC形状に模擬値を適用しています。現地実測や気流解析ではありません。"
 ],
 "공간 확대": [
  "공간 확대",
  "Zoom to room",
  "部屋を拡大"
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
 "층 전체": [
  "층 전체",
  "Full floor",
  "フロア全体"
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
 "드래그 회전 · 방 선택": [
  "드래그 회전 · 방 선택",
  "Drag to orbit · Select a room",
  "ドラッグで回転・部屋を選択"
 ],
 "Drag to orbit · Select a room": [
  "드래그 회전 · 방 선택",
  "Drag to orbit · Select a room",
  "ドラッグで回転・部屋を選択"
 ],
 "현장 확인 필요": [
  "현장 확인 필요",
  "Check on site",
  "現場で確認"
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
 "단일 공간 배치 가정": [
  "단일 공간 배치 가정",
  "Assuming one room",
  "1室に配置した場合"
 ],
 "Assuming one room": [
  "단일 공간 배치 가정",
  "Assuming one room",
  "1室に配置した場合"
 ],
 "BIM 층": [
  "BIM 층",
  "BIM floor",
  "BIMの階"
 ],
 "BIM floor": [
  "BIM 층",
  "BIM floor",
  "BIMの階"
 ],
 "BIM 공간": [
  "BIM 공간",
  "BIM space",
  "BIMの部屋"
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
 "0명 추정 · 공실 확인 필요": [
  "0명 추정 · 공실 확인 필요",
  "Estimated zero · Check vacancy",
  "推定0人・空室確認が必要"
 ],
 "Estimated zero · Check vacancy": [
  "0명 추정 · 공실 확인 필요",
  "Estimated zero · Check vacancy",
  "推定0人・空室確認が必要"
 ],
 "꺼짐": [
  "꺼짐",
  "Off",
  "オフ"
 ],
 "Off": [
  "꺼짐",
  "Off",
  "オフ"
 ],
 "켜짐": [
  "켜짐",
  "On",
  "オン"
 ],
 "On": [
  "켜짐",
  "On",
  "オン"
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
 "Local solar time": [
  "현지 태양시",
  "Local solar time",
  "現地太陽時"
 ],
 "Solar azimuth": [
  "태양 방위각",
  "Azimuth",
  "太陽方位角"
 ],
 "Night · No direct sun": [
  "해가 진 시간 · 직사광 없음",
  "Night · No direct sun",
  "夜間・直射日光なし"
 ],
 "Reset": [
  "원위치",
  "Reset",
  "元の視点"
 ],
 "Orange shows sunlight direction. Window colors show simulated light output. Drag to rotate, scroll or pinch to zoom, and Shift-drag to pan.": [
  "주황 화살표는 햇빛 방향, 창 색은 모의 조명 출력입니다. 드래그 회전 · 휠/두 손가락 확대 · Shift+드래그 이동",
  "Orange shows sunlight direction. Window colors show simulated light output. Drag to rotate, scroll or pinch to zoom, and Shift-drag to pan.",
  "オレンジの矢印は日光の方向、窓の色は模擬照明出力です。ドラッグで回転、ホイールやピンチで拡大、Shift＋ドラッグで移動。"
 ],
 "조리실": [
  "조리실",
  "Kitchen",
  "調理室"
 ],
 "Kitchen": [
  "조리실",
  "Kitchen",
  "調理室"
 ],
 "후드 가동": [
  "후드 가동",
  "Hood on",
  "フード稼働中"
 ],
 "Hood on": [
  "후드 가동",
  "Hood on",
  "フード稼働中"
 ],
 "후드 정지": [
  "후드 정지",
  "Hood off",
  "フード停止"
 ],
 "Hood off": [
  "후드 정지",
  "Hood off",
  "フード停止"
 ],
 "입자 발생 중": [
  "입자 발생 중",
  "Emitting particles",
  "粒子発生中"
 ],
 "Emitting particles": [
  "입자 발생 중",
  "Emitting particles",
  "粒子発生中"
 ],
 "환기 켜짐": [
  "환기 켜짐",
  "Ventilation on",
  "換気オン"
 ],
 "Ventilation on": [
  "환기 켜짐",
  "Ventilation on",
  "換気オン"
 ],
 "환기 꺼짐": [
  "환기 꺼짐",
  "Ventilation off",
  "換気オフ"
 ],
 "Ventilation off": [
  "환기 꺼짐",
  "Ventilation off",
  "換気オフ"
 ],
 "조리 전 보기": [
  "조리 전 보기",
  "Before cooking",
  "調理前を見る"
 ],
 "Before cooking": [
  "조리 전 보기",
  "Before cooking",
  "調理前を見る"
 ],
 "5분 지연": [
  "5분 지연",
  "5-minute delay",
  "5分遅延"
 ],
 "5-minute delay": [
  "5분 지연",
  "5-minute delay",
  "5分遅延"
 ],
 "즉시 가동": [
  "즉시 가동",
  "Start now",
  "即時起動"
 ],
 "Start now": [
  "즉시 가동",
  "Start now",
  "即時起動"
 ],
 "환기 중단": [
  "환기 중단",
  "Stop ventilation",
  "換気停止"
 ],
 "Stop ventilation": [
  "환기 중단",
  "Stop ventilation",
  "換気停止"
 ],
 "다시 보기": [
  "다시 보기",
  "Replay",
  "もう一度"
 ],
 "Replay": [
  "다시 보기",
  "Replay",
  "もう一度"
 ],
 "발생 10–35분 · 입자 표현은 개념도": [
  "발생 10–35분 · 입자 표현은 개념도",
  "Source active at minutes 10–35 · Illustrative particles",
  "発生は10〜35分・粒子は模式図"
 ],
 "Source active at minutes 10–35 · Illustrative particles": [
  "발생 10–35분 · 입자 표현은 개념도",
  "Source active at minutes 10–35 · Illustrative particles",
  "発生は10〜35分・粒子は模式図"
 ],
 "Tokyo": [
  "도쿄",
  "Tokyo",
  "東京"
 ],
 "New York": [
  "뉴욕",
  "New York",
  "ニューヨーク"
 ],
 "Marina Bay": [
  "마리나 베이",
  "Marina Bay",
  "マリーナベイ"
 ],
 "Kyoto": [
  "교토",
  "Kyoto",
  "京都"
 ],
 "Chicago": [
  "시카고",
  "Chicago",
  "シカゴ"
 ],
 "Raffles City": [
  "래플스 시티",
  "Raffles City",
  "ラッフルズシティ"
 ],
 "Tampere": [
  "탐페레",
  "Tampere",
  "タンペレ"
 ],
 "Monza": [
  "몬차",
  "Monza",
  "モンツァ"
 ],
 "Chorzów": [
  "호주프",
  "Chorzów",
  "ホジュフ"
 ],
 "Finland": [
  "핀란드",
  "Finland",
  "フィンランド"
 ],
 "All floors": [
  "전체 층",
  "All floors",
  "全階"
 ],
 "Select a building": [
  "비교할 건물 선택",
  "Select a building",
  "建物を選択"
 ],
 "Lighting console": [
  "조명 운영실",
  "Lighting console",
  "照明管理室"
 ],
 "9 sites in 3D": [
  "세계 9곳 3D",
  "9 sites in 3D",
  "世界9か所の3D"
 ],
 "TalTech 3D": [
  "탈린공대 3D",
  "TalTech 3D",
  "タリン工科大学 3D"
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
 "hours": [
  "시간",
  "hours",
  "時間"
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
 "후드 켜기": [
  "후드 켜기",
  "Start hood",
  "フードをオン"
 ],
 "Start hood": [
  "후드 켜기",
  "Start hood",
  "フードをオン"
 ],
 "후드 끄기": [
  "후드 끄기",
  "Stop hood",
  "フードをオフ"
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
 "0 min": [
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
 "Each hourly power reading is held for one hour. The simulated weather stays fixed for the day.": [
  "시간별 전력이 1시간 유지된다고 가정한 모의 합계입니다. 날씨 조건은 하루 동안 고정됩니다.",
  "Each hourly power reading is held for one hour. The simulated weather stays fixed for the day.",
  "各時刻の電力が1時間続くと仮定した模擬合計です。天候は一日固定です。"
 ],
 "Unassessed 0 h · Same for both": [
  "판정 보류 0시간 · 양쪽 동일",
  "Unassessed 0 h · Same for both",
  "判定保留 0時間・両条件とも同じ"
 ],
 "Normal communication · Controlled lights average 6.65 h/day · 38,000 h remaining (22.86 years) · Estimated annual savings KRW 252,160,875 · Simple payback 1.98 years": [
  "정상 통신 기준 · 제어등 평균 6.65시간/일 · 기준까지 38,000시간 (22.86년) · 연간 추정 절감액 252,160,875원 · 단순 회수 1.98년",
  "Normal communication · Controlled lights average 6.65 h/day · 38,000 h remaining (22.86 years) · Estimated annual savings KRW 252,160,875 · Simple payback 1.98 years",
  "正常通信時・制御対象の平均 6.65時間/日・基準まで 38,000時間（22.86年）・年間削減見込額 252,160,875ウォン・単純回収 1.98年"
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
 "가상 체험": [
  "가상 체험",
  "Simulation",
  "模擬体験"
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
 ],
 "10분 전력량": [
  "10분 전력량",
  "Energy over 10 min",
  "10分間の消費電力量"
 ],
 "2분 후": [
  "2분 후",
  "After 2 min",
  "2分後"
 ],
 "선택 10분 · 즉시 10분 · 추가 0분 — 즉시 복구해도 10분 내내 초과합니다.": [
  "선택 10분 · 즉시 10분 · 추가 0분 — 즉시 복구해도 10분 내내 초과합니다.",
  "Selected 10 min · Immediate 10 min · Extra 0 min — Even immediate recovery exceeds the limit for all 10 minutes.",
  "選択時10分 · 即時10分 · 差は0分 — 即時復帰でも10分間ずっと上限を超えます。"
 ],
 "조건을 충족하는 가장 완만한 방식 · 분당 1%p 감소 · 10분 초과 (현재 선택)": [
  "조건을 충족하는 가장 완만한 방식 · 분당 1%p 감소 · 10분 초과 (현재 선택)",
  "Slowest qualifying rate · Dimming rate (percentage points per minute) 1 · Above limit for 10 min (selected)",
  "条件を満たす最も緩やかな方式 · 毎分1ポイント低下 · 上限超過10分（選択中）"
 ],
 "조건을 충족하는 가장 완만한 방식 · 분당 1%p 감소 · 10분 초과": [
  "조건을 충족하는 가장 완만한 방식 · 분당 1%p 감소 · 10분 초과",
  "Slowest qualifying rate · Dimming rate (percentage points per minute) 1 · Above limit for 10 min",
  "条件を満たす最も緩やかな方式 · 毎分1ポイント低下 · 上限超過10分"
 ],
 "탈린공대 업무·실험동 · 지하 1층 – 지상 3층": [
  "탈린공대 업무·실험동 · 지하 1층 – 지상 3층",
  "TalTech offices and laboratories · basement to level 3",
  "タリン工科大学 事務・実験棟 · 地下1階～地上3階"
 ],
 "창가와 안쪽 조명은 왜 다를까요? 5단계 안내, 약 1분": [
  "창가와 안쪽 조명은 왜 다를까요? 5단계 안내, 약 1분",
  "Why do lights near the window differ from those deeper inside? Five steps, about a minute",
  "窓側と奥の照明はなぜ違うのでしょうか？5ステップ、約1分"
 ],
 "한 층": [
  "한 층",
  "One floor",
  "1フロア"
 ],
 "자연광 0 → 500 lx 이상": [
  "자연광 0 → 500 lx 이상",
  "Daylight 0 → 500 lx or more",
  "昼光 0 → 500 lx以上"
 ],
 "자연광 분포": [
  "자연광 분포",
  "Daylight map",
  "昼光の分布"
 ],
 "훈련 중에는 절전 제어를 멈추고 마지막 밝기를 유지합니다. 비상 조명과 유도등은 별도 설비이며 여기서 상태를 확인하지 않습니다. 실제 피난 안내에 쓸 수 없습니다.": [
  "훈련 중에는 절전 제어를 멈추고 마지막 밝기를 유지합니다. 비상 조명과 유도등은 별도 설비이며 여기서 상태를 확인하지 않습니다. 실제 피난 안내에 쓸 수 없습니다.",
  "Dimming control stops during the drill and the last brightness is held. Emergency and exit lights are separate systems whose status is not checked here. Not for real evacuations.",
  "訓練中は節電制御を止め、直前の明るさを保ちます。非常灯と誘導灯は別設備で、ここでは状態を確認していません。実際の避難誘導には使えません。"
 ],
 "훈련 종료": [
  "훈련 종료",
  "End drill",
  "訓練を終了"
 ],
 "연동 전": [
  "연동 전",
  "Without daylight control",
  "連動前"
 ],
 "자연광 연동 후": [
  "자연광 연동 후",
  "With daylight control",
  "昼光連動後"
 ],
 "이 공간의 시간별 평균 출력": [
  "이 공간의 시간별 평균 출력",
  "Average output of this room, hour by hour",
  "この部屋の時間別平均出力"
 ],
 "햇빛이 드는 만큼 창가 조명을 줄입니다.": [
  "햇빛이 드는 만큼 창가 조명을 줄입니다.",
  "Dims lights near windows as daylight comes in.",
  "日差しに合わせて窓側の照明を暗くします。"
 ],
 "이 공간": [
  "이 공간",
  "This room",
  "この部屋"
 ],
 "날씨·재실 조건": [
  "날씨·재실 조건",
  "Weather and occupancy",
  "天気と在室の条件"
 ],
 "밝기 직접 조절": [
  "밝기 직접 조절",
  "Set brightness by hand",
  "明るさを手動で調整"
 ],
 "자동 조절": [
  "자동 조절",
  "Automatic",
  "自動に戻す"
 ],
 "건물 전체를 자동으로": [
  "건물 전체를 자동으로",
  "Whole building back to automatic",
  "建物全体を自動に戻す"
 ],
 "기본 조건": [
  "기본 조건",
  "Default",
  "初期条件"
 ],
 "창 방향": [
  "창 방향",
  "Window direction",
  "窓の向き"
 ],
 "운량 예보 CSV 불러오기": [
  "운량 예보 CSV 불러오기",
  "Load a cloud forecast (CSV)",
  "雲量予報CSVを読み込む"
 ],
 "CSV 파일 선택": [
  "CSV 파일 선택",
  "Choose a CSV file",
  "CSVファイルを選ぶ"
 ],
 "청록선은 가장 가까운 창의 방향, 주황 점은 태양이 지나는 길입니다.": [
  "청록선은 가장 가까운 창의 방향, 주황 점은 태양이 지나는 길입니다.",
  "The teal line points towards the nearest window. Orange dots trace the sun.",
  "緑の線は最も近い窓の向き、橙の点は太陽の通り道です。"
 ],
 "MET Norway 예보는 버튼을 눌렀을 때만 가져옵니다.": [
  "MET Norway 예보는 버튼을 눌렀을 때만 가져옵니다.",
  "The MET Norway forecast is requested only when you press the button.",
  "MET Norwayの予報はボタンを押したときだけ取得します。"
 ],
 "선택 공간을 같은 재실 조건에서 자연광 연동 전과 비교한 모의 계산입니다.": [
  "선택 공간을 같은 재실 조건에서 자연광 연동 전과 비교한 모의 계산입니다.",
  "A simulated comparison of the selected room with and without daylight control, under the same occupancy.",
  "選択した部屋を同じ在室条件で、昼光連動の前後で比べた模擬計算です。"
 ],
 "조건을 바꿔 비교하기": [
  "조건을 바꿔 비교하기",
  "Compare two settings",
  "条件を変えて比較"
 ],
 "비용은 단일 단가 기준입니다. L70은 처음 밝기의 70%까지 어두워지는 시점이며, 밝기와 무관하게 점등 시간을 더한 참고치라 고장 시점을 예측하지 않습니다. 배출량은 배출권 발급량이 아닙니다.": [
  "비용은 단일 단가 기준입니다. L70은 처음 밝기의 70%까지 어두워지는 시점이며, 밝기와 무관하게 점등 시간을 더한 참고치라 고장 시점을 예측하지 않습니다. 배출량은 배출권 발급량이 아닙니다.",
  "Costs use one flat price. L70 is the point where a lamp falls to 70% of its first brightness. It adds up hours lit at any brightness, so it does not predict failure. Avoided emissions are not carbon credits.",
  "料金は単一単価で計算します。L70は初期の明るさの70%まで低下する時点です。明るさに関係なく点灯時間を合計した参考値で、故障時期は予測しません。排出量は排出権の発行量ではありません。"
 ],
 "Aetherion · 무선 조명 정책 비교": [
  "Aetherion · 무선 조명 정책 비교",
  "Aetherion · Compare wireless lighting policies",
  "Aetherion · 無線照明の制御方式を比較"
 ],
 "조명 정책 비교": [
  "조명 정책 비교",
  "Compare lighting policies",
  "照明の制御方式を比較"
 ],
 "세계 건물 9곳": [
  "세계 건물 9곳",
  "Nine buildings worldwide",
  "世界の建物9か所"
 ],
 "실제 외곽선 · 모의 제어": [
  "실제 외곽선 · 모의 제어",
  "Real outlines · simulated control",
  "実際の外形 · 模擬制御"
 ],
 "무선 감지 범위": [
  "무선 감지 범위",
  "Wireless detection range",
  "無線検知の範囲"
 ],
 "어느 방의 신호가 잡히나요?": [
  "어느 방의 신호가 잡히나요?",
  "Which rooms can the receivers hear?",
  "どの部屋の信号が届く？"
 ],
 "네 화면을 한곳에서 보기 →": [
  "네 화면을 한곳에서 보기 →",
  "See all four in one place →",
  "4画面をまとめて見る →"
 ],
 "조명 2만 개 단지 운영 →": [
  "조명 2만 개 단지 운영 →",
  "Run a campus of 20,000 lights →",
  "2万灯の施設群を運用 →"
 ],
 "건물 모형": [
  "건물 모형",
  "Building model",
  "建物モデル"
 ],
 "보기 방식": [
  "보기 방식",
  "View",
  "表示方法"
 ],
 "IFC에서 재구성한 건물 단면. 방을 누르거나 목록에서 선택하세요.": [
  "IFC에서 재구성한 건물 단면. 방을 누르거나 목록에서 선택하세요.",
  "Cutaway model rebuilt from the IFC file. Select a room here or in the list.",
  "IFCから再構成した建物の断面。部屋を押すか一覧から選択してください。"
 ],
 "시각과 하루 조명 출력": [
  "시각과 하루 조명 출력",
  "Time and light output through the day",
  "時刻と1日の照明出力"
 ],
 "밝기 예시": [
  "밝기 예시",
  "Brightness presets",
  "明るさの例"
 ],
 "예시 상황": [
  "예시 상황",
  "Example situations",
  "状況の例"
 ],
 "‘자연광 분포’를 눌러 햇빛이 닿는 곳을 찾으세요.": [
  "‘자연광 분포’를 눌러 햇빛이 닿는 곳을 찾으세요.",
  "Press ‘Daylight map’ to see where sunlight reaches.",
  "「昼光の分布」を押して日差しが届く場所を確認してください。"
 ],
 "조명 정책": [
  "조명 정책",
  "Lighting policy",
  "照明の制御方式"
 ],
 "이 구역만 잠시 바꾸기": [
  "이 구역만 잠시 바꾸기",
  "Change this zone for a while",
  "この区画だけ一時変更"
 ],
 "운영비와 밝기 요청 →": [
  "운영비와 밝기 요청 →",
  "Running cost and brightness requests →",
  "運用費と明るさの依頼 →"
 ],
 "조명 운영비와 밝기 요청": [
  "조명 운영비와 밝기 요청",
  "Lighting cost and brightness requests",
  "照明の運用費と明るさの依頼"
 ],
 "장비별 하루 전기요금": [
  "장비별 하루 전기요금",
  "Daily electricity cost by equipment",
  "機器別の1日の電気料金"
 ],
 "화면 선택": [
  "화면 선택",
  "Choose a view",
  "画面を選択"
 ],
 "모의 단지 비교": [
  "모의 단지 비교",
  "Compare a simulated campus",
  "模擬の施設群を比較"
 ],
 "통합 3D 운영실": [
  "통합 3D 운영실",
  "3D operations room",
  "3D統合管理室"
 ],
 "재실 · 냉난방 · 조명": [
  "재실 · 냉난방 · 조명",
  "Occupancy · HVAC · lighting",
  "在室 · 空調 · 照明"
 ],
 "방문객 화면 →": [
  "방문객 화면 →",
  "Visitor view →",
  "来訪者の画面 →"
 ],
 "직원 화면 →": [
  "직원 화면 →",
  "Employee view →",
  "社員の画面 →"
 ],
 "건물주 화면 →": [
  "건물주 화면 →",
  "Owner view →",
  "ビルオーナーの画面 →"
 ],
 "현장 점검 화면 →": [
  "현장 점검 화면 →",
  "Field check view →",
  "現場点検の画面 →"
 ],
 "가상 입력 전용 · 조명 장치나 건물 제어망으로 명령을 전송하지 않습니다. 화면 구분은 실제 접근 권한이 아닙니다.": [
  "가상 입력 전용 · 조명 장치나 건물 제어망으로 명령을 전송하지 않습니다. 화면 구분은 실제 접근 권한이 아닙니다.",
  "Simulated inputs only · No commands are sent to lights or building networks. The views do not represent real access rights.",
  "仮想入力専用 · 照明機器や建物制御網には指令を送りません。画面の区分は実際のアクセス権ではありません。"
 ],
 "요금은 단일 단가 기준이며 기본요금과 시간대별 요금은 넣지 않았습니다.": [
  "요금은 단일 단가 기준이며 기본요금과 시간대별 요금은 넣지 않았습니다.",
  "Costs use a single unit price. Demand charges and time-of-use rates are not included.",
  "料金は単一単価で計算し、基本料金や時間帯別料金は含みません。"
 ],
 "비용은 단일 단가 기준입니다. 배출권 발급량은 미확인 상태이며 별도 인증과 발급 기록이 필요합니다. L70은 초기 광속 70% 기준입니다. 밝기와 무관하게 점등 시간을 합산한 참고치로 고장 시점을 예측할 수 없습니다.": [
  "비용은 단일 단가 기준입니다. 배출권 발급량은 미확인 상태이며 별도 인증과 발급 기록이 필요합니다. L70은 초기 광속 70% 기준입니다. 밝기와 무관하게 점등 시간을 합산한 참고치로 고장 시점을 예측할 수 없습니다.",
  "Costs use a single unit price. Carbon credits are unverified and would need separate certification and issuance records. L70 means 70% of initial light output. It adds up lit hours regardless of brightness, so treat it as a reference; it cannot predict when a light will fail.",
  "費用は単一単価で計算します。排出権の発行量は未確認で、別途の認証と発行記録が必要です。L70は初期光束の70%を基準とします。明るさに関係なく点灯時間を合計した参考値で、故障時期は予測できません。"
 ],
 "조명 모델을 불러오지 못했습니다. lighting.js와 floor.js 파일을 확인한 뒤 새로고침하세요.": [
  "조명 모델을 불러오지 못했습니다. lighting.js와 floor.js 파일을 확인한 뒤 새로고침하세요.",
  "The lighting model did not load. Check lighting.js and floor.js, then refresh.",
  "照明モデルを読み込めませんでした。lighting.jsとfloor.jsを確認して再読み込みしてください。"
 ],
 "체험 완료 · 설정을 A로 저장해 비교해 보세요.": [
  "체험 완료 · 설정을 A로 저장해 비교해 보세요.",
  "Tour complete · Save a setting as A and compare.",
  "体験完了 · 設定をAとして保存し、比べてみましょう。"
 ],
 "이제 조건을 직접 바꿔 보세요.": [
  "이제 조건을 직접 바꿔 보세요.",
  "Now change the conditions yourself.",
  "次は自分で条件を変えてみましょう。"
 ],
 "층수": [
  "층수",
  "Floors",
  "階数"
 ],
 "2층 · 1,920개": [
  "2층 · 1,920개",
  "2 floors · 1,920 lights",
  "2階 · 1,920台"
 ],
 "20층 · 19,200개": [
  "20층 · 19,200개",
  "20 floors · 19,200 lights",
  "20階 · 19,200台"
 ],
 "50층 · 48,000개": [
  "50층 · 48,000개",
  "50 floors · 48,000 lights",
  "50階 · 48,000台"
 ],
 "해의 위치와 창가 조명": [
  "해의 위치와 창가 조명",
  "Sunlight and window lights",
  "太陽の位置と窓側の照明"
 ],
 "건물은 공개 자료 · 조명은 모의": [
  "건물은 공개 자료 · 조명은 모의",
  "Public building shapes · simulated lights",
  "建物の形は公開データ · 照明は模擬"
 ],
 "높을수록 창가가 밝음": [
  "높을수록 창가가 밝음",
  "higher is brighter",
  "高いほど窓側が明るい"
 ],
 "주황 화살표는 햇빛 방향, 창 색은 모의 조명 출력입니다.": [
  "주황 화살표는 햇빛 방향, 창 색은 모의 조명 출력입니다.",
  "The orange arrow shows the sun's direction. Window colors show simulated light output.",
  "オレンジの矢印は日光の向き、窓の色は模擬の照明出力です。"
 ],
 "햇빛 기록 끊김": [
  "햇빛 기록 끊김",
  "Sunlight data gap",
  "日射記録の途切れ"
 ],
 "조명을 되돌리는 속도": [
  "조명을 되돌리는 속도",
  "How fast to dim again",
  "照明を戻す速さ"
 ],
 "3개 동 조명 점검": [
  "3개 동 조명 점검",
  "Three buildings to check",
  "3棟の照明点検"
 ],
 "조명 2만 개 · 급한 순": [
  "조명 2만 개 · 급한 순",
  "20,000 lights in order of effect",
  "2万灯を影響の大きい順に"
 ],
 "조명 화면 네 가지": [
  "조명 화면 네 가지",
  "Four lighting views",
  "照明の4つの画面"
 ],
 "정책 비교": [
  "정책 비교",
  "Policies",
  "方式の比較"
 ],
 "해의 위치와 창가 조명 · Aetherion": [
  "해의 위치와 창가 조명 · Aetherion",
  "Sunlight and window lights · Aetherion",
  "太陽の位置と窓側の照明 · Aetherion"
 ],
 "조명 화면 네 가지 · Aetherion": [
  "조명 화면 네 가지 · Aetherion",
  "Four lighting views · Aetherion",
  "照明の4つの画面 · Aetherion"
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
 const weekly=/^Occupancy vs\. always on · ([+-]?[\d.]+) kWh · ([+-]?\d+) h discomfort over (\d+) occupied hours\./.exec(key)
 if(weekly&&lang!=='en'){
  const [,energy,hours,total]=weekly
  const tail=localize(key.slice(weekly[0].length))
  return (lang==='ko'
   ?'상시 가동 대비 재실 연동 · '+energy+' kWh · 재실 '+total+'시간 중 불쾌 시간 변화 '+hours+'시간'
   :'常時稼働と比べた在室連動の差・'+energy+' kWh・在室'+total+'時間のうち不快時間の差 '+hours+'時間')+tail
 }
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
