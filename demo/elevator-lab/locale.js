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
 "출근 시간에 900명이 몰리면 도착순과 구역 우선 배차의 대기시간이 어떻게 달라지는지 비교합니다.": [
  "출근 시간에 900명이 몰리면 도착순과 구역 우선 배차의 대기시간이 어떻게 달라지는지 비교합니다.",
  "Compare FIFO and zone priority waits when 900 people arrive during the morning rush.",
  "朝のピークに900人が集中した場合の待ち時間を、先着順とゾーン優先で比較します。"
 ],
 "5분 유입 인원": [
  "5분 유입 인원",
  "Arrivals in 5 minutes",
  "5分間の到着人数"
 ],
 "시작부터 계산 상한": [
  "시작부터 계산 상한",
  "Time limit from start",
  "開始からの計算時間上限"
 ],
 "경과 초": [
  "경과 초",
  "Elapsed seconds",
  "経過秒数"
 ],
 "재생 속도": [
  "재생 속도",
  "Playback speed",
  "再生速度"
 ],
 "고층 출근 피크 · Morning elevator demand": [
  "고층 출근 피크",
  "Morning elevator demand",
  "高層ビルの通勤ピーク"
 ],
 "합성 입력 · SEED 42": [
  "합성 입력 · SEED 42",
  "Synthetic data · Seed 42",
  "合成データ · シード42"
 ],
 "출근 피크 배차 비교": [
  "출근 피크 배차 비교",
  "Morning rush dispatch comparison",
  "朝のピーク時の配車比較"
 ],
 "출근 180명": [
  "출근 180명",
  "Morning rush · 180",
  "通勤時 180人"
 ],
 "혼잡 450명": [
  "혼잡 450명",
  "Crowded · 450",
  "混雑時 450人"
 ],
 "과부하 900명": [
  "과부하 900명",
  "Overload · 900",
  "過負荷 900人"
 ],
 "로봇 08:01 · 화물 08:02:30": [
  "로봇 08:01 · 화물 08:02:30",
  "Robot 08:01 · Freight 08:02:30",
  "ロボット 08:01 · 貨物 08:02:30"
 ],
 "저층 집중": [
  "저층 집중",
  "Lower floors only",
  "低層階のみ"
 ],
 "잔여 승객 처리": [
  "잔여 승객 처리",
  "Continue until all riders exit",
  "全員が降りるまで続行"
 ],
 "상한 60분": [
  "상한 60분",
  "60 min limit",
  "上限60分"
 ],
 "상한 20분": [
  "상한 20분",
  "20 min limit",
  "上限20分"
 ],
 "재생": [
  "재생",
  "Play",
  "再生"
 ],
 "배": [
  "배",
  "×",
  "倍"
 ],
 "10분 시점": [
  "10분 시점",
  "10 min mark",
  "10分時点"
 ],
 "계산 끝": [
  "계산 끝",
  "End of run",
  "計算終了時点"
 ],
 "08:05부터 신규 도착 없음 · 먼저 끝난 쪽은 마지막 하차 화면 유지": [
  "08:05부터 신규 도착 없음 · 먼저 끝난 쪽은 마지막 하차 화면 유지",
  "No arrivals after 08:05. The first run to finish holds its final frame.",
  "08:05以降は新規到着なし。先に終了した側は最後の降車時点を表示します。"
 ],
 "탑승": [
  "탑승",
  "Boarding",
  "乗車"
 ],
 "하차": [
  "하차",
  "Exiting",
  "降車"
 ],
 "로봇 하역": [
  "로봇 하역",
  "Robot unloading",
  "ロボット荷下ろし"
 ],
 "화물 하역": [
  "화물 하역",
  "Freight unloading",
  "貨物荷下ろし"
 ],
 "층별 도착은 누계이며 하차 중에는 해당 인원을 +로 표시합니다. 로비 아이콘은 최대 10명까지 표시합니다. 보라색은 전용 운행입니다.": [
  "층별 도착은 누계이며 하차 중에는 해당 인원을 +로 표시합니다. 로비 아이콘은 최대 10명까지 표시합니다. 보라색은 전용 운행입니다.",
  "Floor totals are cumulative. A plus sign shows how many are exiting now. The lobby shows up to 10 icons. Purple marks dedicated trips.",
  "各階の到着人数は累計です。降車中は＋でその人数を示します。ロビーの表示は最大10人分で、紫は専用運転です。"
 ],
 "08:00부터 5분간 1층 유입 · 08:10 기본 종료 · 각 10인승 3대 · 왼쪽부터 A/B/C": [
  "08:00부터 5분간 1층 유입 · 08:10 기본 종료 · 각 10인승 3대 · 왼쪽부터 A/B/C",
  "Lobby arrivals from 08:00 to 08:05 · Default end 08:10 · Three 10-person cars, A/B/C from left",
  "08:00から5分間に1階に到着 · 標準終了08:10 · 定員10人の3台、左からA/B/C"
 ],
 "전체 P95 하한은 현재까지 도착한 사람 전원을 대상으로 미탑승자의 경과 대기를 포함합니다. 탑승 P95와 분포는 현재까지 탑승한 사람의 대기시간 기준입니다. 미탑승은 도착 후 아직 대기 중인 인원입니다. 막대를 전체 설정 인원에 대한 비율로 표시합니다.": [
  "전체 P95 하한은 현재까지 도착한 사람 전원을 대상으로 미탑승자의 경과 대기를 포함합니다. 탑승 P95와 분포는 현재까지 탑승한 사람의 대기시간 기준입니다. 미탑승은 도착 후 아직 대기 중인 인원입니다. 막대를 전체 설정 인원에 대한 비율로 표시합니다.",
  "The overall P95 lower bound includes elapsed waits for everyone still in line. Boarded P95 and the histogram cover only those who have boarded. Waiting counts people still in line. Bars show shares of total demand.",
  "全体のP95下限には、まだ乗車していない人の経過待ち時間も含みます。乗車済みP95と分布は乗車済みの人のみが対象です。未乗車は現在の待ち人数で、棒は設定した総人数に対する割合です。"
 ],
 "대안은 A 저층, B 고층, C 최장 대기자 구역을 우선합니다. 75초 이상 대기자는 구역보다 먼저 탑니다. 로봇과 화물은 예약 시각 이후 해당 차량이 로비에서 비는 즉시 전용 운행합니다.": [
  "대안은 A 저층, B 고층, C 최장 대기자 구역을 우선합니다. 75초 이상 대기자는 구역보다 먼저 탑니다. 로봇과 화물은 예약 시각 이후 해당 차량이 로비에서 비는 즉시 전용 운행합니다.",
  "A favors lower floors, B upper floors and C the zone of the longest-waiting rider. Anyone waiting at least 75 seconds takes priority. Robot and freight trips start when the assigned car is free in the lobby at or after the scheduled time.",
  "Aは低層階、Bは高層階、Cは最も長く待つ人のゾーンを優先します。75秒以上待つ人はゾーンに関係なく優先します。ロボットと貨物は予約時刻以降、担当車がロビーで空き次第、専用運転を開始します。"
 ],
 "01 도착순": [
  "01 도착순",
  "01 FIFO",
  "01 先着順"
 ],
 "02 구역 우선": [
  "02 구역 우선",
  "02 Zone priority",
  "02 ゾーン優先"
 ],
 "탑승 P95": [
  "탑승 P95",
  "P95 wait of boarded riders",
  "乗車済みの人の待ち時間P95"
 ],
 "탑승 누계": [
  "탑승 누계",
  "Boarded",
  "乗車累計"
 ],
 "미탑승": [
  "미탑승",
  "Waiting",
  "未乗車"
 ],
 "전체 P95 하한": [
  "전체 P95 하한",
  "Overall P95 floor",
  "全体P95下限"
 ],
 "탑승 대기시간 분포 · 명": [
  "탑승 대기시간 분포 · 명",
  "Wait to board · people",
  "乗車待ち時間の分布 · 人"
 ],
 "0–29초": [
  "0–29초",
  "0–29 s",
  "0～29秒"
 ],
 "30–59초": [
  "30–59초",
  "30–59 s",
  "30～59秒"
 ],
 "60–89초": [
  "60–89초",
  "60–89 s",
  "60～89秒"
 ],
 "90초 이상": [
  "90초 이상",
  "90+ s",
  "90秒以上"
 ],
 "초": [
  "초",
  "s",
  "秒"
 ],
 "대기": [
  "대기",
  "Waiting",
  "待機"
 ],
 "차내": [
  "차내",
  "On board",
  "乗車中"
 ],
 "명 · 하차": [
  "명 · 하차",
  " riders · Exited",
  "人 · 降車"
 ],
 "명": [
  "명",
  " people",
  "人"
 ],
 "하차 완료 ·": [
  "하차 완료 ·",
  "All riders exited ·",
  "全員降車 ·"
 ],
 "초 경과": [
  "초 경과",
  "s elapsed",
  "秒経過"
 ],
 "상한 도달 · 미완료": [
  "상한 도달 · 미완료",
  "Time limit · Incomplete",
  "上限到達 · 未完了"
 ],
 "명 · 차내": [
  "명 · 차내",
  " people · On board",
  "人 · 乗車中"
 ],
 "10분 하한": [
  "10분 하한",
  "10 min lower bound",
  "10分時点の下限"
 ],
 "최종 P95": [
  "최종 P95",
  "Final P95",
  "最終P95"
 ],
 "미확정": [
  "미확정",
  "Pending",
  "未確定"
 ],
 "정지": [
  "정지",
  "Pause",
  "停止"
 ],
 "← 폐쇄 공지": [
  "← 폐쇄 공지",
  "← Closure notices",
  "← 休止情報"
 ],
 "복구 전후 · 가장 오래 기다린 5%": [
  "복구 전후 · 가장 오래 기다린 5%",
  "Longest 5% of waits before and after service resumes",
  "運転再開前後の待ち時間上位5%"
 ],
 "합성 실험 · 180명 · 시드 42 · 16층 3대": [
  "합성 실험 · 180명 · 시드 42 · 16층 3대",
  "Simulation · 180 riders · Seed 42 · 3 cars, 16 floors",
  "シミュレーション · 180人 · シード42 · 16階建て、3台"
 ],
 "A호기는 기존 운행을 마치고 08:01부터 신규 배차를 중단하며 08:03에 재개합니다. 공개 공지나 실제 승객 기록은 사용하지 않습니다.": [
  "A호기는 기존 운행을 마치고 08:01부터 신규 배차를 중단하며 08:03에 재개합니다. 공개 공지나 실제 승객 기록은 사용하지 않습니다.",
  "Car A finishes its current trip, takes no new assignments from 08:01 and resumes at 08:03. No public notices or actual passenger records are used.",
  "A号機は運行中の便を終え、08:01から新規配車を休止し、08:03に再開します。公開情報や実際の乗客記録は使いません。"
 ],
 "배차 방식": [
  "배차 방식",
  "Dispatch policy",
  "配車方式"
 ],
 "도착순": [
  "도착순",
  "FIFO",
  "先着順"
 ],
 "구역 우선": [
  "구역 우선",
  "Zone priority",
  "ゾーン優先"
 ],
 "각 1분간 로비에 도착한 승객 중 가장 오래 기다린 5%의 평균입니다. 막대는 두 실험에 같은 척도를 적용합니다.": [
  "각 1분간 로비에 도착한 승객 중 가장 오래 기다린 5%의 평균입니다. 막대는 두 실험에 같은 척도를 적용합니다.",
  "Each bar shows the mean of the longest 5% of waits among lobby arrivals in a one-minute window. Both runs use the same scale.",
  "各1分間にロビーに到着した人のうち、待ち時間が長い上位5%の平均です。両条件で棒の目盛りは共通です。"
 ],
 "복구 시각에 도착한 승객은 복구 후로 분류합니다. 각 집단 인원의 5%를 올림해 탑승까지의 대기시간을 평균합니다. P95는 전체 집단의 95백분위입니다. 미탑승자가 남으면 확정값을 표시하지 않습니다. 로봇과 화물 운행은 두 조건에서 유지합니다.": [
  "복구 시각에 도착한 승객은 복구 후로 분류합니다. 각 집단 인원의 5%를 올림해 탑승까지의 대기시간을 평균합니다. P95는 전체 집단의 95백분위입니다. 미탑승자가 남으면 확정값을 표시하지 않습니다. 로봇과 화물 운행은 두 조건에서 유지합니다.",
  "Arrivals at the restart count in the later group. We round 5% of each group up to a whole person and average their longest waits to board. P95 is the 95th percentile for the full group. Results remain pending until all have boarded. Robot and freight trips run in both cases.",
  "再開時刻の到着者は再開後に含めます。各集団の5%を切り上げた人数について、乗車までの待ち時間が長い順に平均します。P95は集団全体の95パーセンタイルです。未乗車の人がいる間は値を確定しません。両条件でロボット・貨物便を運行します。"
 ],
 "직전 · 08:02": [
  "직전 · 08:02",
  "Before · 08:02",
  "直前 · 08:02"
 ],
 "직후 · 08:03": [
  "직후 · 08:03",
  "After · 08:03",
  "直後 · 08:03"
 ],
 "집계 보류 · 미탑승": [
  "집계 보류 · 미탑승",
  "Pending · Waiting",
  "集計保留 · 未乗車"
 ],
 "명 중": [
  "명 중",
  " riders · Longest waits:",
  "人中"
 ],
 "집계 보류": [
  "집계 보류",
  "Pending",
  "集計保留"
 ],
 "A호기 배차 중단 후 복구": [
  "A호기 배차 중단 후 복구",
  "Car A resumes dispatch",
  "A号機の配車再開"
 ],
 "중단 없음 · 동일 승객": [
  "중단 없음 · 동일 승객",
  "No interruption · Same riders",
  "休止なし · 同じ乗客"
 ],
 "직후 평균 − 직전 평균": [
  "직후 평균 − 직전 평균",
  "Mean after − mean before",
  "直後の平均 − 直前の平均"
 ],
 "보기 선택": [
  "보기 선택",
  "Choose view",
  "表示切替"
 ],
 "출근 시간대 경과 초": [
  "출근 시간대 경과 초",
  "Seconds since morning rush began",
  "朝のピーク開始からの経過秒数"
 ],
 "예약 시각": [
  "예약 시각",
  "Booking time",
  "予約時刻"
 ],
 "B호기 위치": [
  "B호기 위치",
  "Car B position",
  "B号機の位置"
 ],
 "관리자": [
  "관리자",
  "Operator",
  "管理者"
 ],
 "이용자": [
  "이용자",
  "Rider",
  "利用者"
 ],
 "합성 데이터 시뮬레이션 · 실제 장치·예약과 연결되지 않으며 역할 구분은 접근 권한 인증이 아닙니다.": [
  "합성 데이터 시뮬레이션 · 실제 장치·예약과 연결되지 않으며 역할 구분은 접근 권한 인증이 아닙니다.",
  "Synthetic simulation · No equipment or booking connections. Roles change the view only.",
  "合成データによるシミュレーションです。実機や予約システムとは接続していません。役割は表示切替用で、権限認証ではありません。"
 ],
 "1층 로비 혼잡 추이": [
  "1층 로비 혼잡 추이",
  "Lobby queue on floor 1",
  "1階ロビーの待ち人数の推移"
 ],
 "B호기 로봇": [
  "B호기 로봇",
  "Robot · Car B",
  "B号機のロボット便"
 ],
 "모의 적용": [
  "모의 적용",
  "Simulate",
  "模擬適用"
 ],
 "되돌리기": [
  "되돌리기",
  "Undo",
  "元に戻す"
 ],
 "1층에서 출발": [
  "1층에서 출발",
  "Depart from floor 1",
  "1階から出発"
 ],
 "목적층": [
  "목적층",
  "Destination floor",
  "目的階"
 ],
 "08:10 기준 목적층별 평균 대기 · 미탑승자의 경과 시간 포함": [
  "08:10 기준 목적층별 평균 대기 · 미탑승자의 경과 시간 포함",
  "Mean wait by floor at 08:10, including elapsed waits for people still in line",
  "08:10時点の目的階別平均待ち時間。未乗車の経過時間を含みます"
 ],
 "두 배차 방식의 모의 비교입니다. 승객이 실제 배차를 선택할 수는 없습니다.": [
  "두 배차 방식의 모의 비교입니다. 승객이 실제 배차를 선택할 수는 없습니다.",
  "This compares two simulated dispatch policies. Riders cannot select the actual policy.",
  "2つの配車方式のシミュレーションです。利用者が実際の配車方式を選ぶことはできません。"
 ],
 "로봇 08:01": [
  "로봇 08:01",
  "Robot 08:01",
  "ロボット 08:01"
 ],
 "· 화물 08:02:30": [
  "· 화물 08:02:30",
  "· Freight 08:02:30",
  "· 貨物 08:02:30"
 ],
 "승객 평균은 탑승자 기준이며 화물은 예약부터 상차 시작까지입니다. 차이는 상차 시작 후 표시합니다. 승객 최장은 미탑승자의 현재 대기도 포함합니다.": [
  "승객 평균은 탑승자 기준이며 화물은 예약부터 상차 시작까지입니다. 차이는 상차 시작 후 표시합니다. 승객 최장은 미탑승자의 현재 대기도 포함합니다.",
  "Passenger averages include only those who boarded. Freight wait runs from booking time to loading. The difference appears once loading starts. The longest passenger wait includes those still in line.",
  "乗客の平均は乗車済みの人が対象です。貨物は予約時刻から積み込み開始までを計測し、その時点で差を表示します。最長待ち時間には未乗車の人も含みます。"
 ],
 "층": [
  "층",
  "F",
  "階"
 ],
 "이상": [
  "이상",
  " or more",
  "以上"
 ],
 "이 층으로 가는 승객이 없습니다. 다른 층을 선택하세요.": [
  "이 층으로 가는 승객이 없습니다. 다른 층을 선택하세요.",
  "No riders for this floor. Choose another.",
  "この階に向かう人はいません。別の階を選んでください。"
 ],
 "대기 중인 승객이 있어 최종 평균 순위는 미정입니다.": [
  "대기 중인 승객이 있어 최종 평균 순위는 미정입니다.",
  "Some riders are still waiting. The final averages cannot yet be ranked.",
  "まだ待っている人がいるため、最終平均の順位は未確定です。"
 ],
 "두 방식의 평균 대기가 같습니다.": [
  "두 방식의 평균 대기가 같습니다.",
  "Both policies have the same mean wait.",
  "両方式の平均待ち時間は同じです。"
 ],
 "에서 평균": [
  "에서 평균",
  " cuts the mean wait by",
  "では平均"
 ],
 "초 덜 기다렸습니다.": [
  "초 덜 기다렸습니다.",
  "s.",
  "秒短くなりました。"
 ],
 "최대 대기 · 도착순 실선": [
  "최대 대기 · 도착순 실선",
  "Peak queue · FIFO, solid",
  "最大待ち人数 · 先着順（実線）"
 ],
 "명 / 구역 우선 점선": [
  "명 / 구역 우선 점선",
  " people / Zone priority, dashed",
  "人 / ゾーン優先（破線）"
 ],
 "로봇": [
  "로봇",
  "Robot",
  "ロボット"
 ],
 "전용 운행 꺼짐 · 아래에서 로봇과 화물을 켜세요.": [
  "전용 운행 꺼짐 · 아래에서 로봇과 화물을 켜세요.",
  "Dedicated trips are off. Enable robot and freight trips below.",
  "専用運転はオフです。下でロボット・貨物便を有効にしてください。"
 ],
 "예약": [
  "예약",
  "Booking",
  "予約"
 ],
 "· 모의 상차 시작": [
  "· 모의 상차 시작",
  "· Simulated loading starts",
  "· 模擬積み込み開始"
 ],
 "이미 적용된 시각입니다.": [
  "이미 적용된 시각입니다.",
  "This time is already in use.",
  "この時刻は適用済みです。"
 ],
 "복원": [
  "복원",
  "Restored",
  "復元"
 ],
 "적용": [
  "적용",
  "Applied",
  "適用"
 ],
 "· 10분 대기": [
  "· 10분 대기",
  "· Queue at 10 min",
  "· 10分時点の待ち人数"
 ],
 "운행 꺼짐": [
  "운행 꺼짐",
  "Service off",
  "運行なし"
 ],
 "예약 전": [
  "예약 전",
  "Before booking",
  "予約時刻前"
 ],
 "대기 중": [
  "대기 중",
  "Waiting",
  "待機中"
 ],
 "탑승자 평균": [
  "탑승자 평균",
  "Mean wait to board",
  "乗車済み平均"
 ],
 "화물 1건 ·": [
  "화물 1건 ·",
  "1 freight trip ·",
  "貨物1件 ·"
 ],
 "승객 − 화물": [
  "승객 − 화물",
  "Riders − freight",
  "乗客 − 貨物"
 ],
 "승객 최장": [
  "승객 최장",
  "Longest wait",
  "最長待ち"
 ],
 "초 ·": [
  "초 ·",
  "s ·",
  "秒 ·"
 ],
 "승객 최장 –": [
  "승객 최장 –",
  "Longest wait –",
  "最長待ち –"
 ],
 "층행 · 시작 후": [
  "층행 · 시작 후",
  "F · Arrived",
  "階行き · 開始"
 ],
 "초 도착": [
  "초 도착",
  "s after start",
  "秒後に到着"
 ],
 "관리실": [
  "관리실",
  "Control room",
  "管理室"
 ],
 "현장 점검": [
  "현장 점검",
  "On-site check",
  "現場点検"
 ],
 "건물 소유주": [
  "건물 소유주",
  "Building owner",
  "ビルオーナー"
 ],
 "입주사 직원": [
  "입주사 직원",
  "Tenant staff",
  "入居企業の従業員"
 ],
 "방문객": [
  "방문객",
  "Visitor",
  "来訪者"
 ],
 "도착": [
  "도착",
  "Arrivals",
  "到着"
 ],
 "화물": [
  "화물",
  "Freight",
  "貨物"
 ],
 "하역": [
  "하역",
  "Unloading",
  "荷下ろし"
 ],
 "복귀": [
  "복귀",
  "Returning",
  "帰還"
 ],
 "상승": [
  "상승",
  "Up",
  "上昇"
 ],
 "Aetherion · Elevator Lab": [
  "Aetherion · Elevator Lab",
  "Aetherion · Elevator Lab",
  "Aetherion · Elevator Lab"
 ],
 "AETHERION / LIFT LAB": [
  "AETHERION / LIFT LAB",
  "AETHERION / LIFT LAB",
  "AETHERION / LIFT LAB"
 ],
 "복구 전후 장기 대기 · Aetherion": [
  "복구 전후 장기 대기 · Aetherion",
  "Long waits around service restoration · Aetherion",
  "運転再開前後の長い待ち時間 · Aetherion"
 ],
 "고층 출근 피크 · Aetherion": [
  "고층 출근 피크 · Aetherion",
  "High-rise morning rush · Aetherion",
  "高層ビルの朝のピーク · Aetherion"
 ],
 "승강기 폐쇄 공지": [
  "승강기 폐쇄 공지",
  "Elevator closure notices",
  "エレベーター休止情報"
 ],
 "합성 데이터 · 실제 호출이나 예약이 없는 모의 화면입니다. 역할별 보기는 접근 권한을 인증하지 않습니다.": [
  "합성 데이터 · 실제 호출이나 예약이 없는 모의 화면입니다. 역할별 보기는 접근 권한을 인증하지 않습니다.",
  "Synthetic data · No actual calls or bookings. Roles change the view without authenticating access.",
  "合成データを使った模擬画面です。実際の呼び出しや予約は行いません。役割別の表示はアクセス認証ではありません。"
 ],
 "출근 시간 승강기 운영": [
  "출근 시간 승강기 운영",
  "Elevator operations during the morning rush",
  "朝の通勤時のエレベーター運行"
 ],
 "08:00–08:10 · 승객 180명 · 모의 운행": [
  "08:00–08:10 · 승객 180명 · 모의 운행",
  "08:00–08:10 · 180 riders · Simulation",
  "08:00～08:10 · 乗客180人 · 模擬運行"
 ],
 "구역 우선 배차 · 도착순 대비": [
  "구역 우선 배차 · 도착순 대비",
  "Zone priority vs. FIFO",
  "ゾーン優先と先着順の比較"
 ],
 "누적 대기": [
  "누적 대기",
  "Total wait",
  "累計待ち時間"
 ],
 "감소": [
  "감소",
  " decrease",
  "減少"
 ],
 "증가": [
  "증가",
  " increase",
  "増加"
 ],
 "10분 동안 승객 전체가 로비에서 기다린 시간이 약": [
  "10분 동안 승객 전체가 로비에서 기다린 시간이 약",
  "Over 10 minutes, total lobby wait across all riders was about",
  "10分間に全乗客がロビーで待った時間は合計で約"
 ],
 "분": [
  "분",
  " min",
  "分"
 ],
 "줄었습니다.": [
  "줄었습니다.",
  " shorter.",
  "短くなりました。"
 ],
 "늘었습니다.": [
  "늘었습니다.",
  " longer.",
  "長くなりました。"
 ],
 "계산 기준과 08:10 미탑승 현황": [
  "계산 기준과 08:10 미탑승 현황",
  "Method and queue at 08:10",
  "計算方法と08:10時点の未乗車状況"
 ],
 "매초 로비 대기 인원을 합산한 뒤 분으로 환산했습니다. 아직 탑승하지 못한 사람도 08:10까지 포함합니다.": [
  "매초 로비 대기 인원을 합산한 뒤 분으로 환산했습니다. 아직 탑승하지 못한 사람도 08:10까지 포함합니다.",
  "We added the lobby headcount for each second and converted the result to minutes. Riders still waiting at 08:10 are included up to that time.",
  "毎秒のロビー待ち人数を合計し、分に換算しました。未乗車の人も08:10までの待ち時間を含みます。"
 ],
 "인·분": [
  "인·분",
  "person-min",
  "人・分"
 ],
 "탑승자 대기 시간 95백분위": [
  "탑승자 대기 시간 95백분위",
  "95th percentile of waits to board",
  "乗車済みの待ち時間の95パーセンタイル"
 ],
 "미탑승 목적층 ·": [
  "미탑승 목적층 ·",
  "Floors requested by waiting riders ·",
  "未乗車の人の目的階 ·"
 ],
 "없음": [
  "없음",
  "None",
  "なし"
 ],
 "· 현재 로비 대기": [
  "· 현재 로비 대기",
  "· Lobby queue now",
  "· 現在のロビー待ち人数"
 ],
 "로봇 배송 점검": [
  "로봇 배송 점검",
  "Robot delivery check",
  "ロボット配送の確認"
 ],
 "모의 운행 · 실제 승강기와 연결되지 않습니다.": [
  "모의 운행 · 실제 승강기와 연결되지 않습니다.",
  "Simulation · No connection to actual elevators.",
  "模擬運行 · 実際のエレベーターとは接続していません。"
 ],
 "로봇 예약을 취소했어요": [
  "로봇 예약을 취소했어요",
  "Robot booking canceled",
  "ロボットの予約を取り消しました"
 ],
 "예약 후": [
  "예약 후",
  "Loading begins",
  "予約時刻の"
 ],
 "초 뒤 상차": [
  "초 뒤 상차",
  "s after booking",
  "秒後に積み込み"
 ],
 "B호기 · 1층 → 9층": [
  "B호기 · 1층 → 9층",
  "Car B · 1F → 9F",
  "B号機 · 1階 → 9階"
 ],
 "승객과 화물만 운행합니다.": [
  "승객과 화물만 운행합니다.",
  "Only passenger and freight trips will run.",
  "乗客と貨物のみを運びます。"
 ],
 "상차": [
  "상차",
  "Loading",
  "積み込み"
 ],
 "· 도착": [
  "· 도착",
  "· Arrival",
  "· 到着"
 ],
 "재생 ×4": [
  "재생 ×4",
  "Play ×4",
  "4倍速再生"
 ],
 "08:10 로비 대기": [
  "08:10 로비 대기",
  "Lobby queue at 08:10",
  "08:10のロビー待ち人数"
 ],
 "명 · 운행 비교": [
  "명 · 운행 비교",
  " people · Compare trips",
  "人 · 運行比較"
 ],
 "같은 승객 180명과 화물 일정으로 계산했습니다. 로봇 예약이 없으면 08:10에": [
  "같은 승객 180명과 화물 일정으로 계산했습니다. 로봇 예약이 없으면 08:10에",
  "Both runs use the same 180 riders and freight schedule. Without a robot booking, the queue at 08:10 would be",
  "同じ乗客180人と貨物日程で計算しました。ロボットの予約がない場合、08:10には"
 ],
 "명이 기다립니다.": [
  "명이 기다립니다.",
  " people.",
  "人が待っています。"
 ],
 "예약 후 B호기가 1층에 복귀해야 상차할 수 있습니다. 예약 시각이 달라도 같은 운행에 배정될 수 있습니다.": [
  "예약 후 B호기가 1층에 복귀해야 상차할 수 있습니다. 예약 시각이 달라도 같은 운행에 배정될 수 있습니다.",
  "Loading starts once car B returns to floor 1 at or after the booked time. Different booking times may use the same trip.",
  "予約時刻以降にB号機が1階に戻ると積み込みが始まります。予約時刻が違っても同じ便になる場合があります。"
 ],
 "점검 완료 · 예약 유지": [
  "점검 완료 · 예약 유지",
  "Checked · Booking retained",
  "点検完了 · 予約を維持"
 ],
 "로봇 예약을 취소할까요? 화물은 그대로 운행합니다.": [
  "로봇 예약을 취소할까요? 화물은 그대로 운행합니다.",
  "Cancel the robot booking? Freight service will continue.",
  "ロボットの予約を取り消しますか？貨物便はそのまま運行します。"
 ],
 "예약 복원": [
  "예약 복원",
  "Restore booking",
  "予約を復元"
 ],
 "돌아가기": [
  "돌아가기",
  "Go back",
  "戻る"
 ],
 "취소 확정": [
  "취소 확정",
  "Confirm cancellation",
  "取り消しを確定"
 ],
 "예약 확인 완료": [
  "예약 확인 완료",
  "Mark as checked",
  "予約確認を完了"
 ],
 "모의 예약 취소": [
  "모의 예약 취소",
  "Cancel simulated booking",
  "模擬予約を取り消す"
 ],
 "08:02에 예약해도 9층 도착은 같아요.": [
  "08:02에 예약해도 9층 도착은 같아요.",
  "Booking at 08:02 gives the same arrival time on floor 9.",
  "08:02に予約しても9階への到着時刻は同じです。"
 ],
 "B호기 ·": [
  "B호기 ·",
  "Car B ·",
  "B号機 ·"
 ],
 "로비 대기": [
  "로비 대기",
  "Lobby wait",
  "ロビー待ち"
 ],
 "예약 없는 기준 운행": [
  "예약 없는 기준 운행",
  "Baseline without booking",
  "予約なしの基準運行"
 ],
 "예약 제외 대비": [
  "예약 제외 대비",
  "Compared with no booking",
  "予約なしと比べて"
 ],
 "많음": [
  "많음",
  "more",
  "多い"
 ],
 "적음": [
  "적음",
  "fewer",
  "少ない"
 ],
 "차이 없음": [
  "차이 없음",
  "No difference",
  "差なし"
 ],
 "일시 정지": [
  "일시 정지",
  "Pause",
  "一時停止"
 ],
 "목적층까지 얼마나 걸릴까요?": [
  "목적층까지 얼마나 걸릴까요?",
  "How long to your floor?",
  "目的階までどのくらい？"
 ],
 "출근 시간 모의 기록 · 실시간 도착 안내가 아닙니다.": [
  "출근 시간 모의 기록 · 실시간 도착 안내가 아닙니다.",
  "Simulated morning trips · No live arrival estimates.",
  "朝の模擬運行記録です。リアルタイムの到着案内ではありません。"
 ],
 "배차 방식별 평균 대기 비교": [
  "배차 방식별 평균 대기 비교",
  "Compare mean waits by dispatch policy",
  "配車方式別の平均待ち時間"
 ],
 "같은 승객이 모두 내릴 때까지 계산했습니다. 평균은 각각 초 단위로 반올림합니다. 배차 방식은 건물에서 정합니다.": [
  "같은 승객이 모두 내릴 때까지 계산했습니다. 평균은 각각 초 단위로 반올림합니다. 배차 방식은 건물에서 정합니다.",
  "Both runs follow the same riders until all have exited. Each average is rounded to the nearest second. The building sets the dispatch policy.",
  "同じ乗客全員が降車するまで計算しました。平均はそれぞれ秒単位で四捨五入します。配車方式は建物側が決めます。"
 ],
 "선택한 층의 모의 기록이 없습니다.": [
  "선택한 층의 모의 기록이 없습니다.",
  "No simulated trips for this floor.",
  "選択した階の模擬記録はありません。"
 ],
 "1층 →": [
  "1층 →",
  "1F →",
  "1階 →"
 ],
 "층 · 구역 우선 배차": [
  "층 · 구역 우선 배차",
  "F · Zone priority",
  "階 · ゾーン優先"
 ],
 "평균": [
  "평균",
  "Average",
  "平均"
 ],
 "탑승 후 이동": [
  "탑승 후 이동",
  "Ride time",
  "乗車後の移動"
 ],
 "모의 승객": [
  "모의 승객",
  "Simulated riders:",
  "模擬乗客"
 ],
 "명 · 총 소요 시간": [
  "명 · 총 소요 시간",
  " people · Total time",
  "人 · 総所要時間"
 ],
 "자주 가는 층": [
  "자주 가는 층",
  "Frequent floor",
  "よく行く階"
 ],
 "방문객 화면 열기 ↗": [
  "방문객 화면 열기 ↗",
  "Open visitor view ↗",
  "来訪者画面を開く ↗"
 ],
 "자주 가는 층 링크를 즐겨찾기에 추가하면 다음에도 같은 층으로 열립니다.": [
  "자주 가는 층 링크를 즐겨찾기에 추가하면 다음에도 같은 층으로 열립니다.",
  "Bookmark the floor link to open the same destination next time.",
  "よく行く階のリンクをブックマークすると、次回も同じ階で開きます。"
 ],
 "층 바로가기": [
  "층 바로가기",
  "F shortcut",
  "階へのショートカット"
 ],
 "고층 대기 비교 · 20 / 32 / 48층 →": [
  "고층 대기 비교 · 20 / 32 / 48층 →",
  "Compare waits · 20, 32 and 48 floors →",
  "高層ビルの待ち時間比較 · 20、32、48階建て →"
 ],
 "건물": [
  "건물",
  "Building",
  "建物"
 ],
 "기본 화면": [
  "기본 화면",
  "Main view",
  "基本画面"
 ],
 "고층 출근 피크": [
  "고층 출근 피크",
  "High-rise morning rush",
  "高層ビルの朝のピーク"
 ],
 "합성 부하 · 실제 운행·예약 연동 없음 · 역할은 모의 보기입니다.": [
  "합성 부하 · 실제 운행·예약 연동 없음 · 역할은 모의 보기입니다.",
  "Synthetic demand · No live equipment or booking connections. Roles are simulated.",
  "合成需要 · 実機や予約との連携はありません。役割別の模擬画面です。"
 ],
 "목적층 대기 확인": [
  "목적층 대기 확인",
  "Wait by destination",
  "目的階別の待ち時間"
 ],
 "조회": [
  "조회",
  "Check",
  "確認"
 ],
 "최장 대기층": [
  "최장 대기층",
  "Longest wait",
  "最長待ち階"
 ],
 "구역 전담 시 층별 P95 · 갈색은 조회 층": [
  "구역 전담 시 층별 P95 · 갈색은 조회 층",
  "P95 by floor with dedicated zones · Selected floor in brown",
  "ゾーン別運行の階別P95 · 選択階は茶色"
 ],
 "부하 기준과 계산 범위": [
  "부하 기준과 계산 범위",
  "Demand and model assumptions",
  "需要条件と計算範囲"
 ],
 "1층 로비에서 출발합니다. 2층부터 층당 업무좌석 120석 중 20%인 24명이 첫 5분 동안 균등 분포로 도착합니다. 시드 42, 군당 16인승 3대, 전 차량은 1층에서 시작합니다.": [
  "1층 로비에서 출발합니다. 2층부터 층당 업무좌석 120석 중 20%인 24명이 첫 5분 동안 균등 분포로 도착합니다. 시드 42, 군당 16인승 3대, 전 차량은 1층에서 시작합니다.",
  "Trips start in the first-floor lobby. For each floor from 2 up, 24 people (20% of 120 desks) arrive uniformly over five minutes. Seed 42. Each bank has three 16-person cars starting on floor 1.",
  "1階ロビーから出発します。2階以上では各階120席の20%にあたる24人が最初の5分間に一様分布で到着します。シードは42で、各群は定員16人の3台、全車1階から開始します。"
 ],
 "기본은 모든 군이 도착순으로 전 층을 운행하고 마지막 호기가 로봇을 맡습니다. 대안은 연속된 목적층 구간을 군별로 전담하고 최고층 담당 군에서 먼저 비는 차가 로봇을 맡습니다. 로봇은 08:01부터 최고층까지 1회 전용 운행합니다.": [
  "기본은 모든 군이 도착순으로 전 층을 운행하고 마지막 호기가 로봇을 맡습니다. 대안은 연속된 목적층 구간을 군별로 전담하고 최고층 담당 군에서 먼저 비는 차가 로봇을 맡습니다. 로봇은 08:01부터 최고층까지 1회 전용 운행합니다.",
  "In shared service, all banks serve all floors in arrival order and the last car handles the robot. With dedicated zones, each bank serves a continuous range of floors. The first free car in the top zone takes the robot. One dedicated trip to the top floor is scheduled from 08:01.",
  "共用運行では全群が先着順で全階を担当し、最後の号機がロボットを運びます。ゾーン別運行では各群が連続する階を担当し、最上階担当群で最初に空いた車両がロボットを運びます。08:01以降に最上階まで専用便を1回運行します。"
 ],
 "층당 2초, 승차 5초, 정차 4초, 로봇 상하차 8초와 12초를 가정합니다. 승객 대기는 탑승 시 종료하며 P95는 전체 대기시간을 정렬한 뒤 95% 순위를 올림합니다. 만차는 16명 탑승 출발 건수입니다. 두 변경을 함께 비교하므로 개별 효과는 분리할 수 없습니다. 화물·하행 수요와 가감속은 제외합니다.": [
  "층당 2초, 승차 5초, 정차 4초, 로봇 상하차 8초와 12초를 가정합니다. 승객 대기는 탑승 시 종료하며 P95는 전체 대기시간을 정렬한 뒤 95% 순위를 올림합니다. 만차는 16명 탑승 출발 건수입니다. 두 변경을 함께 비교하므로 개별 효과는 분리할 수 없습니다. 화물·하행 수요와 가감속은 제외합니다.",
  "Allow 2 seconds per floor, 5 to board, 4 per stop and 8 and 12 for robot loading and unloading. Wait ends at boarding. P95 uses the 95% rank rounded up. Full trips carry 16 people. Both changes are tested together, so their effects cannot be separated. Freight, downward demand, acceleration and braking are excluded.",
  "1階あたり2秒、乗車5秒、停車4秒、ロボットの積み込み8秒、荷下ろし12秒と仮定します。待ち時間は乗車時に終了し、P95は待ち時間を並べて95%の順位を切り上げた値です。満員は16人で出発した便数です。2つの変更を同時に比較するため個別の効果は分離できません。貨物、下り需要、加減速は除外します。"
 ],
 "공동 운행": [
  "공동 운행",
  "Shared",
  "共用運行"
 ],
 "구역 전담": [
  "구역 전담",
  "Dedicated zones",
  "ゾーン別運行"
 ],
 "층 사이의 정수를 입력하세요.": [
  "층 사이의 정수를 입력하세요.",
  "F. Enter a whole number in this range.",
  "階の整数を入力してください。"
 ],
 "층행 24명 · 탑승 대기 P95": [
  "층행 24명 · 탑승 대기 P95",
  "F · 24 riders · Wait P95",
  "階行き24人 · 乗車待ちP95"
 ],
 "최장 대기": [
  "최장 대기",
  "Longest wait",
  "最長待ち時間"
 ],
 "초 →": [
  "초 →",
  "s →",
  "秒 →"
 ],
 "2층": [
  "2층",
  "2F",
  "2階"
 ],
 "동": [
  "동",
  " Tower",
  "棟"
 ],
 "목적층 2~": [
  "목적층 2~",
  "Destination floor 2–",
  "目的階 2～"
 ],
 "층 ·": [
  "층 ·",
  "F ·",
  "階 ·"
 ],
 "개 군 ·": [
  "개 군 ·",
  " banks ·",
  "群 ·"
 ],
 "대 · 5분 유입": [
  "대 · 5분 유입",
  " cars · 5 min arrivals:",
  "台 · 5分間の到着"
 ],
 "최장": [
  "최장",
  "Max",
  "最長"
 ],
 "만차": [
  "만차",
  "Full trips",
  "満員"
 ],
 "회": [
  "회",
  " trips",
  "回"
 ],
 "로봇 지연": [
  "로봇 지연",
  "Robot delay",
  "ロボット遅延"
 ],
 "10분 미탑승": [
  "10분 미탑승",
  "Waiting at 10 min",
  "10分後の未乗車"
 ],
 "전체 승객 탑승 대기 P95": [
  "전체 승객 탑승 대기 P95",
  "Wait P95 · All riders",
  "全乗客の乗車待ちP95"
 ],
 "구역 전담 시 P95": [
  "구역 전담 시 P95",
  "Dedicated zones cut P95 by",
  "ゾーン別運行でP95が"
 ],
 "초 감소 · 최장 대기": [
  "초 감소 · 최장 대기",
  "s · Longest wait",
  "秒短縮 · 最長待ち"
 ],
 "만차 · 로봇 지연 · 미탑승 상세": [
  "만차 · 로봇 지연 · 미탑승 상세",
  "Full trips, robot delay and queue",
  "満員便・ロボット遅延・未乗車の詳細"
 ],
 "고층 목적층 대기": [
  "고층 목적층 대기",
  "High-rise waits by floor",
  "高層ビルの目的階別待ち時間"
 ],
 "고층 혼잡 요약": [
  "고층 혼잡 요약",
  "High-rise congestion summary",
  "高層ビルの混雑概要"
 ],
 "← 합성 배차 실험": [
  "← 합성 배차 실험",
  "← Dispatch simulation",
  "← 配車シミュレーション"
 ],
 "역 승강기 폐쇄 공지": [
  "역 승강기 폐쇄 공지",
  "Station elevator closures",
  "駅のエレベーター休止情報"
 ],
 "미국 매사추세츠 대중교통 · 공개 공지 기준입니다. 건물 센서나 실시간 운행 보증이 아니며 합성 배차 계산에는 반영하지 않습니다.": [
  "미국 매사추세츠 대중교통 · 공개 공지 기준입니다. 건물 센서나 실시간 운행 보증이 아니며 합성 배차 계산에는 반영하지 않습니다.",
  "Based on public transit notices in Massachusetts, USA. These are not building sensor readings or a guarantee of live service. They do not affect the dispatch simulation.",
  "米国マサチューセッツ州の公共交通機関の公開情報に基づきます。建物のセンサー値ではなく、現在の運行を保証するものでもありません。配車シミュレーションには反映されません。"
 ],
 "최신 조회": [
  "최신 조회",
  "Refresh",
  "最新情報を取得"
 ],
 "저장본 보기": [
  "저장본 보기",
  "View snapshot",
  "保存データ"
 ],
 "합성 경계 예시": [
  "합성 경계 예시",
  "Sample timeline",
  "模擬時系列"
 ],
 "목록 이탈은 운행 재개를 의미하지 않습니다. 기간 전환은 제목·일정 수정 없이 조회 사이에 적용이 시작되거나 끝난 공지 수입니다.": [
  "목록 이탈은 운행 재개를 의미하지 않습니다. 기간 전환은 제목·일정 수정 없이 조회 사이에 적용이 시작되거나 끝난 공지 수입니다.",
  "A missing notice does not confirm restored service. Scheduled transitions count notices that started or ended between checks without a title or schedule change.",
  "一覧から消えても運転再開を意味しません。期間切替は、照会の間に件名や日程の変更なしで適用が始まった、または終わったお知らせの件数です。"
 ],
 "기간 분석 시각 · UTC": [
  "기간 분석 시각 · UTC",
  "Analysis time · UTC",
  "分析時刻 · UTC"
 ],
 "같은 역의 적용 설비가 많은 순으로 표시하며 동률이면 종료 미정 설비가 많은 역을 먼저 확인합니다. 역명은 공지 제목에서 추정합니다. 실제 복구 순서나 이동 가능 여부를 판단할 수 없습니다.": [
  "같은 역의 적용 설비가 많은 순으로 표시하며 동률이면 종료 미정 설비가 많은 역을 먼저 확인합니다. 역명은 공지 제목에서 추정합니다. 실제 복구 순서나 이동 가능 여부를 판단할 수 없습니다.",
  "Stations with more affected elevators appear first. Ties favor more open-ended closures. Station names are inferred from notice titles. This cannot determine repair order or route accessibility.",
  "対象台数が多い駅から表示し、同数なら終了未定の台数が多い駅を優先します。駅名は件名から推定します。実際の復旧順や移動の可否は判断できません。"
 ],
 "선택 시각까지 마지막으로 종료된 연속 공지 시간이 긴 순서입니다. 유효 공지가 남은 설비와 식별 불가 공지는 제외합니다.": [
  "선택 시각까지 마지막으로 종료된 연속 공지 시간이 긴 순서입니다. 유효 공지가 남은 설비와 식별 불가 공지는 제외합니다.",
  "Ranked by the length of each elevator’s most recent completed closure at the selected time. Unidentified elevators and those with active notices are excluded.",
  "選択時刻までに終了した直近の連続休止期間が長い順です。適用中のお知らせがある設備と識別できない設備は除きます。"
 ],
 "공지 종료는 복구 증명이 아닙니다. 실제 운행은 별도 확인하세요. 검토 표시는 이 조회본에서만 유지되며 새로 조회하면 초기화됩니다.": [
  "공지 종료는 복구 증명이 아닙니다. 실제 운행은 별도 확인하세요. 검토 표시는 이 조회본에서만 유지되며 새로 조회하면 초기화됩니다.",
  "A notice ending does not confirm restoration. Check actual service separately. Review marks reset when you load another response.",
  "掲載期間の終了は復旧の証明ではありません。実際の運行は別途ご確認ください。確認済みの印は新しいデータを読み込むとリセットされます。"
 ],
 "장애 전후 비교 · 공지 시작 직전과 종료 직후 각 10분 동안 조회본의 식별 설비 전체에서 폐쇄 공지가 없던 설비·시간의 비율입니다. 실제 가동률이나 해당 역의 복구율이 아닙니다.": [
  "장애 전후 비교 · 공지 시작 직전과 종료 직후 각 10분 동안 조회본의 식별 설비 전체에서 폐쇄 공지가 없던 설비·시간의 비율입니다. 실제 가동률이나 해당 역의 복구율이 아닙니다.",
  "Before and after · Share of elevator time without closure notices across all identified units during the 10 minutes before the notice starts and the 10 minutes after it ends. This does not measure uptime or station recovery.",
  "休止前後の比較 · 開始直前と終了直後の各10分間について、識別できた全設備の合計時間のうち、休止情報のない時間の割合を示します。実際の稼働率や駅の復旧率ではありません。"
 ],
 "합성 실험 · 복구 전후 상위 5% 대기 비교": [
  "합성 실험 · 복구 전후 상위 5% 대기 비교",
  "Simulation · Longest 5% of waits before and after service resumes",
  "模擬実験 · 再開前後の待ち時間上位5%を比較"
 ],
 "이동 시간대 비교 · 향후 1시간": [
  "이동 시간대 비교 · 향후 1시간",
  "Compare trip windows · Next hour",
  "移動時間帯の比較 · 今後1時間"
 ],
 "선택 시각부터 1시간 안에 이동을 마칠 수 있도록 폐쇄 공지와 겹치지 않는 출발 시각을 계산합니다. 실제 운행 여부와 설비 간 대체 가능성은 확인되지 않습니다.": [
  "선택 시각부터 1시간 안에 이동을 마칠 수 있도록 폐쇄 공지와 겹치지 않는 출발 시각을 계산합니다. 실제 운행 여부와 설비 간 대체 가능성은 확인되지 않습니다.",
  "Find departures that allow the trip to finish within an hour of the selected time without overlapping a closure notice. Actual service and alternative routes are unverified.",
  "選択時刻から1時間以内に移動を終えられ、休止期間と重ならない出発時刻を計算します。実際の運行や設備間の代替可否は未確認です。"
 ],
 "이동에 필요한 시간": [
  "이동에 필요한 시간",
  "Trip duration",
  "移動に必要な時間"
 ],
 "5분": [
  "5분",
  "5 min",
  "5分"
 ],
 "10분": [
  "10분",
  "10 min",
  "10分"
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
 "우회 경로만 가능한 출발 시각": [
  "우회 경로만 가능한 출발 시각",
  "Departures possible only via the detour",
  "迂回経路のみで出発できる時刻"
 ],
 "두 시각의 설비 변화 비교": [
  "두 시각의 설비 변화 비교",
  "Compare elevators at two times",
  "2時点の設備状況を比較"
 ],
 "비교 시각 · UTC": [
  "비교 시각 · UTC",
  "Comparison time · UTC",
  "比較時刻 · UTC"
 ],
 "위 분석 시각과 비교 시각을 시간순으로 정렬합니다. 같은 설비의 공지는 합쳐서 계산합니다.": [
  "위 분석 시각과 비교 시각을 시간순으로 정렬합니다. 같은 설비의 공지는 합쳐서 계산합니다.",
  "The two selected times are ordered chronologically. Notices for the same elevator are combined.",
  "分析時刻と比較時刻を時系列順に並べ、同じ設備のお知らせをまとめて計算します。"
 ],
 "동시 적용 시작 최다 시점 보기": [
  "동시 적용 시작 최다 시점 보기",
  "Jump to most simultaneous starts",
  "同時に適用が始まる台数が最多の時刻へ"
 ],
 "현재 조회본에 기록된 공지 일정 기준입니다. 적용 종료가 실제 운행 재개를 뜻하지 않습니다.": [
  "현재 조회본에 기록된 공지 일정 기준입니다. 적용 종료가 실제 운행 재개를 뜻하지 않습니다.",
  "Based on the schedules in this response. An end time does not confirm service has resumed.",
  "表示中のデータに記載された日程に基づきます。適用終了は実際の運転再開を意味しません。"
 ],
 "종료 미정 구간을 제외하고 다시 계산한 비교값입니다. 0대여도 정상 운행을 뜻하지 않습니다.": [
  "종료 미정 구간을 제외하고 다시 계산한 비교값입니다. 0대여도 정상 운행을 뜻하지 않습니다.",
  "Recalculated without open-ended periods. Zero does not confirm normal service.",
  "終了未定の期間を除いて再計算した値です。0台でも正常運行を意味しません。"
 ],
 "최대 구간으로 이동": [
  "최대 구간으로 이동",
  "Jump to peak",
  "ピーク時間帯へ"
 ],
 "조회본에서 식별한 설비 기준 · 중복 공지 제외 · 같은 최대치 중 설비 구성이 유지되는 첫 구간입니다. 종료 미정은 분석 범위 끝까지 포함합니다.": [
  "조회본에서 식별한 설비 기준 · 중복 공지 제외 · 같은 최대치 중 설비 구성이 유지되는 첫 구간입니다. 종료 미정은 분석 범위 끝까지 포함합니다.",
  "Identified elevators only. Duplicates count once. For ties, we show the first peak interval with an unchanged set of elevators. Open-ended periods run through the analysis horizon.",
  "識別できた設備のみを重複なく数えます。同じ最大値が複数ある場合は、対象設備の構成が変わらない最初の区間を示します。終了未定の期間は分析範囲の末尾まで含めます。"
 ],
 "다음 전환 보기": [
  "다음 전환 보기",
  "View next transition",
  "次の切替を表示"
 ],
 "시작 포함 · 종료 제외 · 여러 구간이 겹쳐도 공지당 한 건입니다. 다음 구간이 남으면 예정으로 집계합니다.": [
  "시작 포함 · 종료 제외 · 여러 구간이 겹쳐도 공지당 한 건입니다. 다음 구간이 남으면 예정으로 집계합니다.",
  "Start inclusive, end exclusive. Overlapping periods count once per notice. A notice with another period ahead is marked upcoming when inactive.",
  "開始時刻を含み、終了時刻を除きます。期間が重なってもお知らせごとに1件です。適用中でなく次の期間がある場合は予定に含めます。"
 ],
 "유효 설비 찾기": [
  "유효 설비 찾기",
  "Find affected elevators",
  "対象設備を検索"
 ],
 "설비별 순 영향 시간": [
  "설비별 순 영향 시간",
  "Net closure time by elevator",
  "設備別の重複を除いた休止時間"
 ],
 "역명과 승강기 번호가 같은 공지를 묶습니다. 공지별 구간을 먼저 합친 뒤 분석 시각까지 겹치는 시간을 뺍니다. 실제 정지 시간과 다를 수 있습니다.": [
  "역명과 승강기 번호가 같은 공지를 묶습니다. 공지별 구간을 먼저 합친 뒤 분석 시각까지 겹치는 시간을 뺍니다. 실제 정지 시간과 다를 수 있습니다.",
  "Notices are grouped by station and elevator number. Periods are merged within each notice, then overlaps are removed up to the analysis time. Actual downtime may differ.",
  "駅名と号機番号が同じお知らせをまとめます。各お知らせの期間を統合し、分析時刻までの重複分を除きます。実際の停止時間とは異なる場合があります。"
 ],
 "시작 시각순 공지 탐색 · 실제 시간 간격 생략": [
  "시작 시각순 공지 탐색 · 실제 시간 간격 생략",
  "Browse notices by start time · Gaps compressed",
  "開始時刻順に表示 · 実際の時間間隔は省略"
 ],
 "이전": [
  "이전",
  "Previous",
  "前へ"
 ],
 "순차 재생": [
  "순차 재생",
  "Play in order",
  "順次再生"
 ],
 "다음": [
  "다음",
  "Next",
  "次へ"
 ],
 "자료 제공": [
  "자료 제공",
  "Data provided by",
  "データ提供"
 ],
 "공개 API": [
  "공개 API",
  "Public API",
  "公開API"
 ],
 "이용 조건": [
  "이용 조건",
  "Terms of use",
  "利用条件"
 ],
 "휠체어 이용 관련 응답 중 승강기 폐쇄 공지만 표시합니다. 개별 공지의 적용 기간을 조회 시각과 비교합니다. 공지 부재나 기간 종료는 운행 재개 확인을 뜻하지 않습니다. 각 조회본에 포함된 공지만 탐색할 수 있으며 전체 장애 이력은 아닙니다.": [
  "휠체어 이용 관련 응답 중 승강기 폐쇄 공지만 표시합니다. 개별 공지의 적용 기간을 조회 시각과 비교합니다. 공지 부재나 기간 종료는 운행 재개 확인을 뜻하지 않습니다. 각 조회본에 포함된 공지만 탐색할 수 있으며 전체 장애 이력은 아닙니다.",
  "Only elevator closures from wheelchair-related alerts are shown. Each notice period is compared with the check time. Missing or expired notices do not confirm restored service. Only notices in this response are available, so the history is incomplete.",
  "車いす利用に関する情報のうち、エレベーター休止のお知らせのみを表示します。各適用期間と照会時刻を比較します。情報の欠落や期間終了は運転再開を意味しません。取得分のみが対象で、すべての障害履歴ではありません。"
 ],
 "순 영향": [
  "순 영향",
  "Net duration",
  "正味時間"
 ],
 "· 중복 차감": [
  "· 중복 차감",
  "· Overlap removed",
  "· 重複控除"
 ],
 "· 공지 합": [
  "· 공지 합",
  "· Total duration",
  "· 合計"
 ],
 "식별 가능한 설비 없음": [
  "식별 가능한 설비 없음",
  "No identifiable elevators",
  "識別できる設備なし"
 ],
 "분석 시각까지 · 식별 불가": [
  "분석 시각까지 · 식별 불가",
  "Through analysis time · Unidentified:",
  "分析時刻まで · 識別不可"
 ],
 "건 제외": [
  "건 제외",
  " notices excluded",
  "件を除外"
 ],
 "유효": [
  "유효",
  "Active",
  "適用中"
 ],
 "최대 대수 · 미정 포함": [
  "최대 대수 · 미정 포함",
  "Peak units · Including open-ended:",
  "最大台数 · 終了未定を含む"
 ],
 "대 / 제외": [
  "대 / 제외",
  " / Excluding:",
  "台 / 除外"
 ],
 "대": [
  "대",
  " units",
  "台"
 ],
 "종료 명시 구간만 집계한 최대 시간대 ·": [
  "종료 명시 구간만 집계한 최대 시간대 ·",
  "Peak for periods with known ends ·",
  "終了時刻がある期間のピーク ·"
 ],
 "종료가 명시된 식별 설비 구간 없음": [
  "종료가 명시된 식별 설비 구간 없음",
  "No identified elevators with known end times",
  "終了時刻が明記された識別可能な設備なし"
 ],
 "포함 기준 최대 구간 시작 시 미정 공지만 있는 설비": [
  "포함 기준 최대 구간 시작 시 미정 공지만 있는 설비",
  "Units with only open-ended notices at the start of the inclusive peak:",
  "終了未定を含むピーク開始時に終了未定の情報のみの設備"
 ],
 "대 · 기간 내 설비 식별 불가 공지": [
  "대 · 기간 내 설비 식별 불가 공지",
  " units · Unidentified notices in window:",
  "台 · 期間内の設備識別不可"
 ],
 "향후 1시간 · 동시 폐쇄 공지 최대": [
  "향후 1시간 · 동시 폐쇄 공지 최대",
  "Next hour · Peak closures:",
  "今後1時間 · 同時休止の最大"
 ],
 "대 · 미정 제외": [
  "대 · 미정 제외",
  " units · Excluding open-ended:",
  "台 · 終了未定を除く"
 ],
 "향후 1시간 · 해당 식별 설비 없음": [
  "향후 1시간 · 해당 식별 설비 없음",
  "Next hour · No identified elevators affected",
  "今後1時間 · 該当する識別済み設備なし"
 ],
 "운행 가능 여부는 확인할 수 없습니다.": [
  "운행 가능 여부는 확인할 수 없습니다.",
  "Service availability is unconfirmed.",
  "運行可否は確認できません。"
 ],
 "· 종료 미정만 해당": [
  "· 종료 미정만 해당",
  "· Open-ended only",
  "· 終了未定のみ"
 ],
 "선택 시각부터 최대 구간": [
  "선택 시각부터 최대 구간",
  "Peak starts at selected time",
  "選択時刻からピーク"
 ],
 "조회본에 다음 공지 전환 없음": [
  "조회본에 다음 공지 전환 없음",
  "No further transitions in this response",
  "取得データに次の切替なし"
 ],
 "다음 전환으로 이동 ·": [
  "다음 전환으로 이동 ·",
  "Jump to next transition ·",
  "次の切替へ ·"
 ],
 "적용 시작": [
  "적용 시작",
  "Starts",
  "適用開始"
 ],
 "건 · 종료": [
  "건 · 종료",
  " notices · Ends",
  "件 · 終了"
 ],
 "건 · 대상 보기": [
  "건 · 대상 보기",
  " notices · View details",
  "件 · 対象を表示"
 ],
 "시작 ·": [
  "시작 ·",
  "Starts ·",
  "開始 ·"
 ],
 "종료 ·": [
  "종료 ·",
  "Ends ·",
  "終了 ·"
 ],
 "다른 시각을 선택하세요.": [
  "다른 시각을 선택하세요.",
  "Choose a different time.",
  "別の時刻を選んでください。"
 ],
 "· 공지 적용": [
  "· 공지 적용",
  "· Affected",
  "· 対象"
 ],
 "대 →": [
  "대 →",
  " units →",
  "台 →"
 ],
 "대 · 구간 내 전환": [
  "대 · 구간 내 전환",
  " units · Changed in interval:",
  "台 · 区間内の変化"
 ],
 "대 · 식별 불가 공지": [
  "대 · 식별 불가 공지",
  " units · Unidentified notices:",
  "台 · 設備不明の情報"
 ],
 "· 시작": [
  "· 시작",
  "· Starts",
  "· 開始"
 ],
 "대 / 종료": [
  "대 / 종료",
  " units / Ends",
  "台 / 終了"
 ],
 "대 · 시작 설비": [
  "대 · 시작 설비",
  " units · Starting units:",
  "台 · 開始設備"
 ],
 "구간 내 새로 적용된 식별 설비 없음": [
  "구간 내 새로 적용된 식별 설비 없음",
  "No newly affected identified elevators in this interval",
  "区間内で新たに対象となった識別済み設備なし"
 ],
 "중간에만 변화": [
  "중간에만 변화",
  "Changed only between checks",
  "区間内のみ変化"
 ],
 "적용 종료": [
  "적용 종료",
  "Ends",
  "適用終了"
 ],
 "시작": [
  "시작",
  "Start",
  "開始"
 ],
 "종료": [
  "종료",
  "End",
  "終了"
 ],
 "출발 후보가 있는 설비": [
  "출발 후보가 있는 설비",
  "Elevators with departure options:",
  "出発候補のある設備"
 ],
 "합성 A호기": [
  "합성 A호기",
  "Simulated car A",
  "模擬A号機"
 ],
 "합성 B호기": [
  "합성 B호기",
  "Simulated car B",
  "模擬B号機"
 ],
 "공개 공지에서 경로 연결을 확인할 수 없습니다. 합성 예시에서 비교하세요.": [
  "공개 공지에서 경로 연결을 확인할 수 없습니다. 합성 예시에서 비교하세요.",
  "Public notices do not establish route connections. Use the simulated example to compare routes.",
  "公開情報では経路の接続を確認できません。模擬例で比較してください。"
 ],
 "합성 A호기 대신 B호기 · 동일한 이동 시간 · 1초 단위 ·": [
  "합성 A호기 대신 B호기 · 동일한 이동 시간 · 1초 단위 ·",
  "Simulated B instead of A · Same trip duration · 1-second steps ·",
  "模擬A号機の代わりにB号機 · 同じ所要時間 · 1秒単位 ·"
 ],
 "한 시점": [
  "한 시점",
  " only",
  "のみ"
 ],
 "B호기만 가능한 출발 시각 없음": [
  "B호기만 가능한 출발 시각 없음",
  "No departure requires car B alone",
  "B号機だけで出発できる時刻なし"
 ],
 "출발만 해당": [
  "출발만 해당",
  " departure only",
  "出発のみ"
 ],
 "출발": [
  "출발",
  " departure",
  "出発"
 ],
 "선택 시각부터 ·": [
  "선택 시각부터 ·",
  "From selected time ·",
  "選択時刻から ·"
 ],
 "조건에 맞는 출발 시간 없음": [
  "조건에 맞는 출발 시간 없음",
  "No departures meet these conditions",
  "条件に合う出発時刻なし"
 ],
 "우선 확인 ·": [
  "우선 확인 ·",
  "Review first ·",
  "優先確認 ·"
 ],
 "대 · 복수 적용": [
  "대 · 복수 적용",
  " units · Multiple closures at",
  "台 · 複数台が対象の駅"
 ],
 "곳": [
  "곳",
  " stations",
  "駅"
 ],
 "동시 적용 설비 2대 이상인 역이 식별되지 않음": [
  "동시 적용 설비 2대 이상인 역이 식별되지 않음",
  "No identified station with two or more concurrent closures",
  "同時に2台以上が対象となる駅は特定されていません"
 ],
 "역 또는 설비 식별 불가 · 유효 공지": [
  "역 또는 설비 식별 불가 · 유효 공지",
  "Station or elevator unknown · Active notices:",
  "駅または設備が不明 · 適用中"
 ],
 "건 별도 확인": [
  "건 별도 확인",
  " notices to review separately",
  "件を別途確認"
 ],
 "대 · 종료 미정": [
  "대 · 종료 미정",
  " units · Open-ended",
  "台 · 終了未定"
 ],
 "· 종료 미정": [
  "· 종료 미정",
  "· Open-ended",
  "· 終了未定"
 ],
 "공지 보기": [
  "공지 보기",
  "View notice",
  "お知らせを見る"
 ],
 "중복 적용 시간은 한 번만 계산합니다.": [
  "중복 적용 시간은 한 번만 계산합니다.",
  "Overlapping time counts once.",
  "重複する時間は一度だけ数えます。"
 ],
 "종료된 식별 설비가 없어 전후 비교를 할 수 없습니다.": [
  "종료된 식별 설비가 없어 전후 비교를 할 수 없습니다.",
  "No identified elevator has a completed closure to compare.",
  "休止期間が終了した識別済み設備がないため比較できません。"
 ],
 "복구 점검 · 공지 검토 대기": [
  "복구 점검 · 공지 검토 대기",
  "Recovery review · Pending",
  "復旧点検 · 未確認"
 ],
 "복구 점검 · 종료된 식별 설비 없음": [
  "복구 점검 · 종료된 식별 설비 없음",
  "Recovery review · No completed closures identified",
  "復旧点検 · 終了した識別済み設備なし"
 ],
 "공지 검토 표시 취소": [
  "공지 검토 표시 취소",
  "Undo review mark",
  "確認済みを取り消す"
 ],
 "공지 검토 표시": [
  "공지 검토 표시",
  "Mark notice reviewed",
  "確認済みにする"
 ],
 "조회본": [
  "조회본",
  "Snapshot",
  "取得データ"
 ],
 "대 · 공지 없는 비율 · 전": [
  "대 · 공지 없는 비율 · 전",
  " units · Notice-free share · Before",
  "台 · 休止情報なしの割合 · 前"
 ],
 "→ 후": [
  "→ 후",
  "→ After",
  "→ 後"
 ],
 "· 종료 후 10분까지의 분석·조회 시각 필요": [
  "· 종료 후 10분까지의 분석·조회 시각 필요",
  "· Analysis and check times must reach 10 minutes after the end",
  "· 終了10分後までの分析・照会時刻が必要です"
 ],
 "합성 시각을 종료 10분 후로 이동": [
  "합성 시각을 종료 10분 후로 이동",
  "Advance simulation to 10 minutes after closure ends",
  "模擬時刻を終了10分後に進める"
 ],
 "유효 설비 중 누적 영향 최장 보기": [
  "유효 설비 중 누적 영향 최장 보기",
  "View longest cumulative active closure",
  "適用中で累計休止時間が最長の設備を表示"
 ],
 "유효한 식별 설비 없음": [
  "유효한 식별 설비 없음",
  "No identified elevators with active notices",
  "適用中の識別済み設備なし"
 ],
 "건": [
  "건",
  " notices",
  "件"
 ],
 "공지": [
  "공지",
  "Notice",
  "お知らせ"
 ],
 "해당 공지 없음": [
  "해당 공지 없음",
  "No matching notices",
  "該当するお知らせなし"
 ],
 "표시 구간 시작 시점 · 유효 공지": [
  "표시 구간 시작 시점 · 유효 공지",
  "Active notices at the start of this period:",
  "表示期間の開始時点で適用中"
 ],
 "· 종료": [
  "· 종료",
  "· End",
  "· 終了"
 ],
 "미정": [
  "미정",
  "Unknown",
  "未定"
 ],
 "· 공지 수정": [
  "· 공지 수정",
  "· Updated",
  "· 更新"
 ],
 "중간 조회 실패": [
  "중간 조회 실패",
  "Failed checks in between:",
  "途中の照会失敗"
 ],
 "회 ·": [
  "회 ·",
  " attempts ·",
  "回 ·"
 ],
 "조회 시각이 이전보다 늦지 않아 비교를 생략했습니다. 이번 응답을 새 기준으로 사용합니다.": [
  "조회 시각이 이전보다 늦지 않아 비교를 생략했습니다. 이번 응답을 새 기준으로 사용합니다.",
  "Comparison skipped because the check time did not advance. This response is the new baseline.",
  "前回より新しい時刻ではないため比較を省略し、今回の応答を新しい基準にします。"
 ],
 "1초 미만": [
  "1초 미만",
  "Under 1 second",
  "1秒未満"
 ],
 "저장본과의 간격": [
  "저장본과의 간격",
  "Time since snapshot",
  "保存時点からの経過"
 ],
 "성공 조회 간격": [
  "성공 조회 간격",
  "Time between successful checks",
  "取得成功の間隔"
 ],
 "· 두 시점 사이에 발생하고 사라진 공지는 확인할 수 없습니다.": [
  "· 두 시점 사이에 발생하고 사라진 공지는 확인할 수 없습니다.",
  "· Notices that appeared and disappeared between checks may be missing.",
  "· 照会の間に掲載されて消えた情報は確認できません。"
 ],
 "신규": [
  "신규",
  "New",
  "新規"
 ],
 "변경": [
  "변경",
  "Changed",
  "変更"
 ],
 "목록 이탈": [
  "목록 이탈",
  "Removed from list",
  "一覧から消失"
 ],
 "기간 전환": [
  "기간 전환",
  "Scheduled transitions",
  "期間切替"
 ],
 "저장본": [
  "저장본",
  "Snapshot",
  "保存データ"
 ],
 "직전 성공 조회": [
  "직전 성공 조회",
  "Last successful check",
  "前回の取得成功"
 ],
 "대비": [
  "대비",
  " comparison",
  "との比較"
 ],
 "종료 연장": [
  "종료 연장",
  "End extended",
  "終了を延期"
 ],
 "종료 단축": [
  "종료 단축",
  "End moved earlier",
  "終了を前倒し"
 ],
 "종료 미정 전환": [
  "종료 미정 전환",
  "End now unknown",
  "終了未定に変更"
 ],
 "종료 시각 지정": [
  "종료 시각 지정",
  "End now scheduled",
  "終了時刻を設定"
 ],
 "기준": [
  "기준",
  "Reference",
  "基準"
 ],
 "· 기준 시각 유효": [
  "· 기준 시각 유효",
  "· Active at reference time",
  "· 基準時刻に適用中"
 ],
 "종료 직전": [
  "종료 직전",
  "Just before end",
  "終了直前"
 ],
 "합성 예시": [
  "합성 예시",
  "Sample notice",
  "模擬例"
 ],
 "합성 예시 · 실제 공지 아님": [
  "합성 예시 · 실제 공지 아님",
  "Synthetic example · No actual notices",
  "模擬例 · 実際のお知らせではありません"
 ],
 "저장본 · 공개 공지 기록": [
  "저장본 · 공개 공지 기록",
  "Snapshot · Public notices",
  "保存データ · 公開情報"
 ],
 "연결 중 · 이전 조회본 표시": [
  "연결 중 · 이전 조회본 표시",
  "Connecting · Showing previous data",
  "接続中 · 前回のデータを表示"
 ],
 "HTTP 429 · 조회 한도 초과, 잠시 후 재시도": [
  "HTTP 429 · 조회 한도 초과, 잠시 후 재시도",
  "HTTP 429 · Rate limit reached. Try again later.",
  "HTTP 429 · 取得上限に達しました。時間をおいて再試行してください。"
 ],
 "· 요청 실패": [
  "· 요청 실패",
  "· Request failed",
  "· リクエスト失敗"
 ],
 "공개 API 응답 · 수동 조회": [
  "공개 API 응답 · 수동 조회",
  "Public API · Manual refresh",
  "公開API · 手動取得"
 ],
 "조회 성공 · 폐쇄 공지 0건 · 운행 여부 미확인": [
  "조회 성공 · 폐쇄 공지 0건 · 운행 여부 미확인",
  "Check succeeded · No closure notices · Service unconfirmed",
  "取得成功 · 休止情報0件 · 運行状況未確認"
 ],
 "저장본 표시 · 연속 실패": [
  "저장본 표시 · 연속 실패",
  "Showing snapshot · Consecutive failures:",
  "保存データ表示 · 連続失敗"
 ],
 "· 조회 실패": [
  "· 조회 실패",
  "· Check failed",
  "· 照会失敗"
 ],
 "예정": [
  "예정",
  "Upcoming",
  "予定"
 ],
 "만료": [
  "만료",
  "Expired",
  "期間終了"
 ],
 "응답 시간 10초 초과": [
  "응답 시간 10초 초과",
  "Response timed out after 10 seconds",
  "応答が10秒でタイムアウトしました"
 ],
 "JSON 형식 오류": [
  "JSON 형식 오류",
  "Invalid JSON",
  "JSON形式エラー"
 ],
 "연결 또는 응답 처리 실패": [
  "연결 또는 응답 처리 실패",
  "Connection or response processing failed",
  "接続または応答処理に失敗"
 ],
 "제공처 오류 응답": [
  "제공처 오류 응답",
  "Provider returned an error",
  "提供元のエラー応答"
 ],
 "공지 목록 누락": [
  "공지 목록 누락",
  "Notice list missing",
  "お知らせ一覧がありません"
 ],
 "다음 페이지가 있어 목록 불완전": [
  "다음 페이지가 있어 목록 불완전",
  "Incomplete list · More pages available",
  "次のページがあるため一覧は不完全です"
 ],
 "응답": [
  "응답",
  "Response item",
  "応答の"
 ],
 "번째 ·": [
  "번째 ·",
  " ·",
  "件目 ·"
 ],
 "공지 ID 또는 유형 누락": [
  "공지 ID 또는 유형 누락",
  "Missing notice ID or type",
  "お知らせIDまたは種別がありません"
 ],
 "공지 ID 중복": [
  "공지 ID 중복",
  "Duplicate notice ID",
  "お知らせIDが重複"
 ],
 "제목 또는 수정 시각 오류": [
  "제목 또는 수정 시각 오류",
  "Invalid title or update time",
  "件名または更新時刻に誤り"
 ],
 "적용 기간 오류": [
  "적용 기간 오류",
  "Invalid effective period",
  "適用期間に誤り"
 ],
 "합성역": [
  "합성역",
  "Sample station",
  "模擬駅"
 ],
 "승강기 폐쇄 공지 | Aetherion": [
  "승강기 폐쇄 공지 | Aetherion",
  "Elevator closure alerts | Aetherion",
  "エレベーター休止情報 | Aetherion"
 ],
 "Lansdowne Elevator 991": [
  "Lansdowne역 엘리베이터 991호기",
  "Lansdowne Elevator 991",
  "Lansdowne駅 エレベーター991号機"
 ],
 "Lansdowne Elevator 991 · 종료 미정만 해당": [
  "Lansdowne역 엘리베이터 991호기 · 종료 미정만 해당",
  "Lansdowne Elevator 991 · Open-ended alerts only",
  "Lansdowne駅 エレベーター991号機 · 終了未定の通知のみ"
 ],
 "Lansdowne Elevator 991 · 적용 시작": [
  "Lansdowne역 엘리베이터 991호기 · 적용 시작",
  "Lansdowne Elevator 991 · Alert takes effect",
  "Lansdowne駅 エレベーター991号機 · 適用開始"
 ],
 "Lansdowne Elevator 991 (Track 5 (South Station platform) to bridge) is unavailable until further notice.": [
  "Lansdowne역 엘리베이터 991호기(5번 선로(South Station 방면 승강장) ↔ 연결교)는 별도 공지까지 이용할 수 없습니다.",
  "Lansdowne Elevator 991 (Track 5 (South Station platform) to bridge) is unavailable until further notice.",
  "Lansdowne駅 エレベーター991号機（5番線（South Station方面ホーム）～連絡橋）は次のお知らせまで利用できません。"
 ],
 "Natick Center Elevator 751": [
  "Natick Center역 엘리베이터 751호기",
  "Natick Center Elevator 751",
  "Natick Center駅 エレベーター751号機"
 ],
 "Natick Center Elevator 751 · 종료 미정만 해당": [
  "Natick Center역 엘리베이터 751호기 · 종료 미정만 해당",
  "Natick Center Elevator 751 · Open-ended alerts only",
  "Natick Center駅 エレベーター751号機 · 終了未定の通知のみ"
 ],
 "Natick Center Elevator 751 · 적용 시작": [
  "Natick Center역 엘리베이터 751호기 · 적용 시작",
  "Natick Center Elevator 751 · Alert takes effect",
  "Natick Center駅 エレベーター751号機 · 適用開始"
 ],
 "Natick Center Elevator 751 (Track 2 to street) is unavailable until further notice.": [
  "Natick Center역 엘리베이터 751호기(2번 선로 ↔ 지상)는 별도 공지까지 이용할 수 없습니다.",
  "Natick Center Elevator 751 (Track 2 to street) is unavailable until further notice.",
  "Natick Center駅 エレベーター751号機（2番線～地上）は次のお知らせまで利用できません。"
 ],
 "South Acton Elevator 704": [
  "South Acton역 엘리베이터 704호기",
  "South Acton Elevator 704",
  "South Acton駅 エレベーター704号機"
 ],
 "South Acton Elevator 704 · 종료 미정만 해당": [
  "South Acton역 엘리베이터 704호기 · 종료 미정만 해당",
  "South Acton Elevator 704 · Open-ended alerts only",
  "South Acton駅 エレベーター704号機 · 終了未定の通知のみ"
 ],
 "South Acton Elevator 704 · 적용 시작": [
  "South Acton역 엘리베이터 704호기 · 적용 시작",
  "South Acton Elevator 704 · Alert takes effect",
  "South Acton駅 エレベーター704号機 · 適用開始"
 ],
 "South Acton Elevator 704 (Track 1 (outbound platform) to pedestrian bridge) is unavailable.": [
  "South Acton역 엘리베이터 704호기(1번 선로(외곽 방면 승강장) ↔ 보행교)는 이용할 수 없습니다.",
  "South Acton Elevator 704 (Track 1 (outbound platform) to pedestrian bridge) is unavailable.",
  "South Acton駅 エレベーター704号機（1番線（郊外方面ホーム）～歩道橋）は利用できません。"
 ],
 "East Taunton Elevator 779": [
  "East Taunton역 엘리베이터 779호기",
  "East Taunton Elevator 779",
  "East Taunton駅 エレベーター779号機"
 ],
 "East Taunton Elevator 779 · 종료 미정만 해당": [
  "East Taunton역 엘리베이터 779호기 · 종료 미정만 해당",
  "East Taunton Elevator 779 · Open-ended alerts only",
  "East Taunton駅 エレベーター779号機 · 終了未定の通知のみ"
 ],
 "East Taunton Elevator 779 · 적용 시작": [
  "East Taunton역 엘리베이터 779호기 · 적용 시작",
  "East Taunton Elevator 779 · Alert takes effect",
  "East Taunton駅 エレベーター779号機 · 適用開始"
 ],
 "East Taunton Elevator 779 (Platform to pedestrian bridge) is unavailable.": [
  "East Taunton역 엘리베이터 779호기(승강장 ↔ 보행교)는 이용할 수 없습니다.",
  "East Taunton Elevator 779 (Platform to pedestrian bridge) is unavailable.",
  "East Taunton駅 エレベーター779号機（ホーム～歩道橋）は利用できません。"
 ],
 "Kendall/MIT Elevator 777": [
  "Kendall/MIT역 엘리베이터 777호기",
  "Kendall/MIT Elevator 777",
  "Kendall/MIT駅 エレベーター777号機"
 ],
 "Kendall/MIT Elevator 777 · 종료 미정만 해당": [
  "Kendall/MIT역 엘리베이터 777호기 · 종료 미정만 해당",
  "Kendall/MIT Elevator 777 · Open-ended alerts only",
  "Kendall/MIT駅 エレベーター777号機 · 終了未定の通知のみ"
 ],
 "Kendall/MIT Elevator 777 · 적용 시작": [
  "Kendall/MIT역 엘리베이터 777호기 · 적용 시작",
  "Kendall/MIT Elevator 777 · Alert takes effect",
  "Kendall/MIT駅 エレベーター777号機 · 適用開始"
 ],
 "Kendall/MIT Elevator 777 (Alewife platform to Main Street) is unavailable due to maintenance.": [
  "Kendall/MIT역 엘리베이터 777호기(Alewife 방면 승강장 ↔ Main Street)는 정비로 이용할 수 없습니다.",
  "Kendall/MIT Elevator 777 (Alewife platform to Main Street) is unavailable due to maintenance.",
  "Kendall/MIT駅 エレベーター777号機（Alewife方面ホーム～Main Street）は保守作業のため利用できません。"
 ],
 "Salem Elevator 997": [
  "Salem역 엘리베이터 997호기",
  "Salem Elevator 997",
  "Salem駅 エレベーター997号機"
 ],
 "Salem Elevator 997 · 종료 미정만 해당": [
  "Salem역 엘리베이터 997호기 · 종료 미정만 해당",
  "Salem Elevator 997 · Open-ended alerts only",
  "Salem駅 エレベーター997号機 · 終了未定の通知のみ"
 ],
 "Salem Elevator 997 · 적용 시작": [
  "Salem역 엘리베이터 997호기 · 적용 시작",
  "Salem Elevator 997 · Alert takes effect",
  "Salem駅 エレベーター997号機 · 適用開始"
 ],
 "Salem Elevator 997 (Bridge St to parking garage to busway and platforms) is unavailable due to maintenance.": [
  "Salem역 엘리베이터 997호기(Bridge St ↔ 주차장 ↔ 버스 전용도로 및 승강장)는 정비로 이용할 수 없습니다.",
  "Salem Elevator 997 (Bridge St to parking garage to busway and platforms) is unavailable due to maintenance.",
  "Salem駅 エレベーター997号機（Bridge St～駐車場～バス専用道・ホーム）は保守作業のため利用できません。"
 ],
 "Framingham Elevator 51": [
  "Framingham역 엘리베이터 51호기",
  "Framingham Elevator 51",
  "Framingham駅 エレベーター51号機"
 ],
 "Framingham Elevator 51 · 종료 미정만 해당": [
  "Framingham역 엘리베이터 51호기 · 종료 미정만 해당",
  "Framingham Elevator 51 · Open-ended alerts only",
  "Framingham駅 エレベーター51号機 · 終了未定の通知のみ"
 ],
 "Framingham Elevator 51 · 적용 시작": [
  "Framingham역 엘리베이터 51호기 · 적용 시작",
  "Framingham Elevator 51 · Alert takes effect",
  "Framingham駅 エレベーター51号機 · 適用開始"
 ],
 "Framingham Elevator 51 (Waverly Street to pedestrian bridge) is unavailable until further notice.": [
  "Framingham역 엘리베이터 51호기(Waverly Street ↔ 보행교)는 별도 공지까지 이용할 수 없습니다.",
  "Framingham Elevator 51 (Waverly Street to pedestrian bridge) is unavailable until further notice.",
  "Framingham駅 エレベーター51号機（Waverly Street～歩道橋）は次のお知らせまで利用できません。"
 ],
 "Jackson Square Elevator 846": [
  "Jackson Square역 엘리베이터 846호기",
  "Jackson Square Elevator 846",
  "Jackson Square駅 エレベーター846号機"
 ],
 "Jackson Square Elevator 846 · 종료 미정만 해당": [
  "Jackson Square역 엘리베이터 846호기 · 종료 미정만 해당",
  "Jackson Square Elevator 846 · Open-ended alerts only",
  "Jackson Square駅 エレベーター846号機 · 終了未定の通知のみ"
 ],
 "Jackson Square Elevator 846 · 적용 시작": [
  "Jackson Square역 엘리베이터 846호기 · 적용 시작",
  "Jackson Square Elevator 846 · Alert takes effect",
  "Jackson Square駅 エレベーター846号機 · 適用開始"
 ],
 "Jackson Square Elevator 846 (Platform to paid lobby) is unavailable.": [
  "Jackson Square역 엘리베이터 846호기(승강장 ↔ 개찰구 안쪽 로비)는 이용할 수 없습니다.",
  "Jackson Square Elevator 846 (Platform to paid lobby) is unavailable.",
  "Jackson Square駅 エレベーター846号機（ホーム～改札内ロビー）は利用できません。"
 ],
 "2026-12-21 04:56:38 UTC → 2026-12-21 05:56:38 UTC": [
  "2026-12-21 04:56:38 UTC → 2026-12-21 05:56:38 UTC",
  "2026-12-21 04:56:38 UTC → 2026-12-21 05:56:38 UTC",
  "2026-12-21 04:56:38 UTC → 2026-12-21 05:56:38 UTC"
 ],
 "2026-10-01 12:08:00.000 UTC 시작": [
  "2026-10-01 12:08:00.000 UTC 시작",
  "Start 2026-10-01 12:08:00.000 UTC",
  "2026-10-01 12:08:00.000 UTC 開始"
 ],
 "2026-12-08 17:38:18.000 UTC 시작": [
  "2026-12-08 17:38:18.000 UTC 시작",
  "Start 2026-12-08 17:38:18.000 UTC",
  "2026-12-08 17:38:18.000 UTC 開始"
 ],
 "2026-12-08 21:38:19.000 UTC 시작": [
  "2026-12-08 21:38:19.000 UTC 시작",
  "Start 2026-12-08 21:38:19.000 UTC",
  "2026-12-08 21:38:19.000 UTC 開始"
 ],
 "2026-10-19 21:37:39.000 UTC 시작": [
  "2026-10-19 21:37:39.000 UTC 시작",
  "Start 2026-10-19 21:37:39.000 UTC",
  "2026-10-19 21:37:39.000 UTC 開始"
 ],
 "2026-12-08 19:34:43.000 UTC 시작": [
  "2026-12-08 19:34:43.000 UTC 시작",
  "Start 2026-12-08 19:34:43.000 UTC",
  "2026-12-08 19:34:43.000 UTC 開始"
 ],
 "2026-12-04 21:18:34.000 UTC 시작": [
  "2026-12-04 21:18:34.000 UTC 시작",
  "Start 2026-12-04 21:18:34.000 UTC",
  "2026-12-04 21:18:34.000 UTC 開始"
 ],
 "2026-12-17 23:01:25.000 UTC 시작": [
  "2026-12-17 23:01:25.000 UTC 시작",
  "Start 2026-12-17 23:01:25.000 UTC",
  "2026-12-17 23:01:25.000 UTC 開始"
 ],
 "MassDOT": [
  "MassDOT",
  "MassDOT",
  "MassDOT"
 ],
 "출발 후보가 있는 설비 0 / 8대 · 식별 불가 공지 0건 제외": [
  "출발 후보가 있는 설비 0 / 8대 · 식별 불가 공지 0건 제외",
  "Units with departure options 0 / 8 · Excluded 0 unidentified notices",
  "出発候補のある設備 0 / 8台・識別不能な通知0件を除外"
 ],
 "2026-09-17 15:18:04.000 UTC → 2026-12-21 04:56:38.097 UTC · 공지 적용 1대 → 8대 · 구간 내 전환 7대 · 식별 불가 공지 0건 제외": [
  "2026-09-17 15:18:04.000 UTC → 2026-12-21 04:56:38.097 UTC · 공지 적용 1대 → 8대 · 구간 내 전환 7대 · 식별 불가 공지 0건 제외",
  "2026-09-17 15:18:04.000 UTC → 2026-12-21 04:56:38.097 UTC · Alerts affecting 1 → 8 elevators · 7 changed state · 0 unidentified alerts excluded",
  "2026-09-17 15:18:04.000 UTC → 2026-12-21 04:56:38.097 UTC · 対象1台 → 8台 · 状態変化7台 · 設備不明の通知0件を除外"
 ],
 "2026-10-01 12:08:00.000 UTC · 시작 1대 / 종료 0대 · 시작 설비 Natick Center Elevator 751": [
  "2026-10-01 12:08:00.000 UTC · 시작 1대 / 종료 0대 · 시작 설비 Natick Center Elevator 751",
  "2026-10-01 12:08:00.000 UTC · 1 started / 0 ended · New alert for Natick Center Elevator 751",
  "2026-10-01 12:08:00.000 UTC · 開始1台 / 終了0台 · 開始対象 Natick Center駅 エレベーター751号機"
 ],
 "시작 2026-09-17 15:18:04 UTC · 종료 미정 · 공지 수정 2026-10-07 19:56:17 UTC": [
  "시작 2026-09-17 15:18:04 UTC · 종료 미정 · 공지 수정 2026-10-07 19:56:17 UTC",
  "Start 2026-09-17 15:18:04 UTC · End unknown · Updated 2026-10-07 19:56:17 UTC",
  "開始 2026-09-17 15:18:04 UTC · 終了未定 · 更新 2026-10-07 19:56:17 UTC"
 ],
 "포함 기준 최대 구간 시작 시 미정 공지만 있는 설비 8대 · 기간 내 설비 식별 불가 공지 0건 제외": [
  "포함 기준 최대 구간 시작 시 미정 공지만 있는 설비 8대 · 기간 내 설비 식별 불가 공지 0건 제외",
  "At peak onset, 8 elevators had only open-ended alerts · 0 alerts with unknown equipment excluded",
  "終了未定を含めたピーク区間の開始時に、終了未定の通知のみの設備は8台 · 期間内の設備不明の通知0件を除外"
 ],
 "예약 08:01:00 · 모의 상차 시작 도착순 08:02:24 / 구역 우선 08:02:20": [
  "예약 08:01:00 · 모의 상차 시작 도착순 08:02:24 / 구역 우선 08:02:20",
  "Booked 08:01:00 · Simulated loading starts at 08:02:24 in arrival order / 08:02:20 with zone priority",
  "予約 08:01:00 · 模擬積み込み開始 到着順 08:02:24 / ゾーン優先 08:02:20"
 ],
 "순 영향 8,170,714.097초 · 중복 차감 0분 · 공지 합 8,170,714.097초": [
  "순 영향 8,170,714.097초 · 중복 차감 0분 · 공지 합 8,170,714.097초",
  "Net impact 8,170,714.097 s · Overlap removed 0 min · Total alert duration 8,170,714.097 s",
  "正味の影響時間 8,170,714.097秒 · 重複分 0分を控除 · 通知時間の合計 8,170,714.097秒"
 ],
 "기준 2026-12-21 04:56:38 UTC · 기준 시각 유효 8건": [
  "기준 2026-12-21 04:56:38 UTC · 기준 시각 유효 8건",
  "Reference 2026-12-21 04:56:38 UTC · 8 active alerts then",
  "基準 2026-12-21 04:56:38 UTC · 基準時点で有効な通知8件"
 ],
 "유효 8건 · 만료 0건 · 예정 0건": [
  "유효 8건 · 만료 0건 · 예정 0건",
  "Possible departure times for 0 of 8 elevators · 0 unidentified alerts excluded",
  "出発候補がある設備 0 / 8台 · 設備不明の通知0件を除外"
 ],
 "구역 전담 시 P95 241초 감소 · 최장 대기 58초 감소": [
  "구역 전담 시 P95 241초 감소 · 최장 대기 58초 감소",
  "Dedicated zones cut P95 by 241 s and the longest wait by 58 s",
  "ゾーン専用運転でP95が241秒、最長待ち時間が58秒短縮"
 ],
 "최대 대기 · 도착순 실선 97명 / 구역 우선 점선 91명": [
  "최대 대기 · 도착순 실선 97명 / 구역 우선 점선 91명",
  "Peak queue · Arrival order (solid) 97 people / Zone priority (dotted) 91 people",
  "最大待ち人数 · 到着順（実線）97人 / ゾーン優先（点線）91人"
 ],
 "48층 · 4개 군 · 12대 · 5분 유입 1128명": [
  "48층 · 4개 군 · 12대 · 5분 유입 1128명",
  "48 floors · 4 banks · 12 elevators · 1128 arrivals in 5 min",
  "48階建て · 4群 · 12台 · 5分間の到着人数1128人"
 ],
 "역 또는 설비 식별 불가 · 유효 공지 0건 별도 확인": [
  "역 또는 설비 식별 불가 · 유효 공지 0건 별도 확인",
  "Station or elevator unknown · 0 active alerts to review separately",
  "駅または設備が不明 · 別途確認が必要な有効通知0件"
 ],
 "#179 · 10층행 · 시작 후 78초 도착": [
  "#179 · 10층행 · 시작 후 78초 도착",
  "#179 · To floor 10 · Arrived 78 s after start",
  "#179 · 10階行き · 開始78秒後に到着"
 ],
 "#94 · 15층행 · 시작 후 83초 도착": [
  "#94 · 15층행 · 시작 후 83초 도착",
  "#94 · To floor 15 · Arrived 83 s after start",
  "#94 · 15階行き · 開始83秒後に到着"
 ],
 "최대 대수 · 미정 포함 8대 / 제외 0대": [
  "최대 대수 · 미정 포함 8대 / 제외 0대",
  "Peak elevators affected · 8 including open-ended alerts / 0 excluding them",
  "最大対象台数 · 終了未定を含むと8台 / 除くと0台"
 ],
 "표시 구간 시작 시점 · 유효 공지 1건": [
  "표시 구간 시작 시점 · 유효 공지 1건",
  "Start of displayed interval · 1 active alert",
  "表示区間の開始時点 · 有効な通知1件"
 ],
 "분석 시각까지 · 식별 불가 0건 제외": [
  "분석 시각까지 · 식별 불가 0건 제외",
  "Through analysis time · 0 unidentified alerts excluded",
  "分析時点まで · 設備不明の通知0件を除外"
 ],
 "46층행 24명 · 탑승 대기 P95": [
  "46층행 24명 · 탑승 대기 P95",
  "24 people going to floor 46 · P95 wait to board",
  "46階行き24人 · 乗車待ち時間P95"
 ],
 "직후 평균 − 직전 평균 36.3초": [
  "직후 평균 − 직전 평균 36.3초",
  "Mean after − mean before 36.3 s",
  "直後の平均 − 直前の平均 36.3秒"
 ],
 "직후 평균 − 직전 평균 39.7초": [
  "직후 평균 − 직전 평균 39.7초",
  "Mean after − mean before 39.7 s",
  "直後の平均 − 直前の平均 39.7秒"
 ],
 "최장 대기 1089초 → 1037초": [
  "최장 대기 1089초 → 1037초",
  "Longest wait 1089 s → 1037 s",
  "最長待ち時間 1089秒 → 1037秒"
 ],
 "승객 최장 102초 · 대기 중": [
  "승객 최장 102초 · 대기 중",
  "Longest passenger wait 102 s · Still waiting",
  "乗客の最長待ち時間 102秒 · 待機中"
 ],
 "화물 1건 · 30초 대기 중": [
  "화물 1건 · 30초 대기 중",
  "1 freight job · Waiting for 30 s",
  "貨物1件 · 30秒待機中"
 ],
 "차내 10명 · 하차 53명": [
  "차내 10명 · 하차 53명",
  "10 aboard · 53 exited",
  "乗車中10人 · 降車済み53人"
 ],
 "승객 − 화물 +16.7초": [
  "승객 − 화물 +16.7초",
  "Passenger − freight +16.7 s",
  "乗客 − 貨物 +16.7秒"
 ],
 "승객 최장 97초 · 탑승": [
  "승객 최장 97초 · 탑승",
  "Longest passenger wait 97 s · Boarded",
  "乗客の最長待ち時間 97秒 · 乗車済み"
 ],
 "차내 3명 · 하차 40명": [
  "차내 3명 · 하차 40명",
  "3 aboard · 40 exited",
  "乗車中3人 · 降車済み40人"
 ],
 "공지 1 / 8 · 유효": [
  "공지 1 / 8 · 유효",
  "Alert 1 / 8 · Active",
  "通知 1 / 8 · 有効"
 ],
 "10분 미탑승 413명": [
  "10분 미탑승 413명",
  "413 still waiting at 10 min",
  "10分時点で未乗車413人"
 ],
 "탑승자 평균 22.7초": [
  "탑승자 평균 22.7초",
  "Mean wait for boarded riders 22.7 s",
  "乗車済みの人の平均待ち時間22.7秒"
 ],
 "탑승자 평균 29.7초": [
  "탑승자 평균 29.7초",
  "Mean wait for boarded riders 29.7 s",
  "乗車済みの人の平均待ち時間29.7秒"
 ],
 "10분 미탑승 697명": [
  "10분 미탑승 697명",
  "697 still waiting at 10 min",
  "10分時点で未乗車697人"
 ],
 "로봇 08:01:00": [
  "로봇 08:01:00",
  "Robot 08:01:00",
  "ロボット 08:01:00"
 ],
 "C동 46층 바로가기": [
  "C동 46층 바로가기",
  "Go to building C, floor 46",
  "C棟46階へ"
 ],
 "만차 68 / 81회": [
  "만차 68 / 81회",
  "At capacity 68 / 81 trips",
  "満員 68 / 81回"
 ],
 "만차 67 / 84회": [
  "만차 67 / 84회",
  "At capacity 67 / 84 trips",
  "満員 67 / 84回"
 ],
 "로봇 지연 115초": [
  "로봇 지연 115초",
  "Robot delay 115 s",
  "ロボットの遅延115秒"
 ],
 "화물 1건 · 6초": [
  "화물 1건 · 6초",
  "1 freight job · 6 s",
  "貨物1件 · 6秒"
 ],
 "로봇 지연 132초": [
  "로봇 지연 132초",
  "Robot delay 132 s",
  "ロボットの遅延132秒"
 ],
 "승객 − 화물 –": [
  "승객 − 화물 –",
  "Passenger − freight –",
  "乗客 − 貨物 –"
 ],
 "최장 1037초": [
  "최장 1037초",
  "Longest 1037 s",
  "最長1037秒"
 ],
 "최장 1095초": [
  "최장 1095초",
  "Longest 1095 s",
  "最長1095秒"
 ],
 "대기 38": [
  "대기 38",
  "Waiting 38",
  "待機38人"
 ],
 "대기 58": [
  "대기 58",
  "Waiting 58",
  "待機58人"
 ],
 "향후 1시간 · 동시 폐쇄 공지 최대 8대 · 미정 제외 0대": [
  "향후 1시간 · 동시 폐쇄 공지 최대 8대 · 미정 제외 0대",
  "Next 1 hour · Peak concurrent closures in alerts 8 · 0 excluding open-ended alerts",
  "今後1時間 · 同時休止の通知は最大8台 · 終了未定を除くと0台"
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
 "초기 시점": [
  "초기 시점",
  "Reset view",
  "視点を戻す"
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
 "Reset": [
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
 "시간": [
  "시간",
  "hours",
  "時間"
 ],
 "hours": [
  "시간",
  "hours",
  "時間"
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
  "실제 윤곽 · 가상 창",
  "Real outline · Simulated windows",
  "実際の輪郭・仮想窓"
 ],
 "Real outline · Simulated windows": [
  "실제 윤곽 · 가상 창",
  "Real outline · Simulated windows",
  "実際の輪郭・仮想窓"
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
 "회전 ↻": [
  "회전 ↻",
  "Rotate ↻",
  "回転 ↻"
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
 "적용 시작 1건 · 종료 0건 · 대상 보기": [
  "적용 시작 1건 · 종료 0건 · 대상 보기",
  "Starting 1 · Ending 0 · View affected items",
  "適用開始1件 · 終了0件 · 対象を見る"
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
