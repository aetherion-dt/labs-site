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
 "Open City · 싱가포르 강수 관측": [
  "Open City · 싱가포르 강수 관측",
  "Open City · Singapore rainfall",
  "Open City · シンガポールの降雨観測"
 ],
 "싱가포르 강수 관측": [
  "싱가포르 강수 관측",
  "Singapore rainfall",
  "シンガポールの降雨観測"
 ],
 "최신 관측 조회": [
  "최신 관측 조회",
  "Fetch latest readings",
  "最新の観測値を取得"
 ],
 "저장본": [
  "저장본",
  "Archive",
  "保存記録"
 ],
 "관측소 위치도 · 북쪽 ↑": [
  "관측소 위치도 · 북쪽 ↑",
  "Station map · North ↑",
  "観測所の位置 · 北 ↑"
 ],
 "싱가포르 관측소 위경도 분포": [
  "싱가포르 관측소 위경도 분포",
  "Singapore stations by latitude and longitude",
  "シンガポールの観測所の緯度・経度分布"
 ],
 "민트색 원은 강수 · 회색은 0 mm · × 미수신 · 주황 테두리는 선택 지점": [
  "민트색 원은 강수 · 회색은 0 mm · × 미수신 · 주황 테두리는 선택 지점",
  "Mint circles indicate rain, gray means 0 mm, × means no reading. The orange ring marks the selected station.",
  "ミント色は降雨、灰色は0 mm、×は未受信。オレンジの枠は選択中の観測所です。"
 ],
 "시각별 유효율 · 0–100%": [
  "시각별 유효율 · 0–100%",
  "Valid readings over time · 0–100%",
  "時刻別の有効データ率 · 0～100%"
 ],
 "직전 → 현재 (mm/5분) · 선택하면 지도에 표시됩니다. 미수신은 응답에 값이 없다는 뜻이며 장비 고장 여부는 알 수 없습니다.": [
  "직전 → 현재 (mm/5분) · 선택하면 지도에 표시됩니다. 미수신은 응답에 값이 없다는 뜻이며 장비 고장 여부는 알 수 없습니다.",
  "Previous → current (mm/5 min). Select a station to locate it on the map. A missing value in the response does not establish equipment failure.",
  "前回 → 今回（mm/5分）。観測所を選ぶと地図に表示されます。未受信は応答に値がないことを示し、機器の故障かどうかは判断できません。"
 ],
 "관측소 선택": [
  "관측소 선택",
  "Select a station",
  "観測所を選択"
 ],
 "마리나베이 건물 배치 및 관측소 방향": [
  "마리나베이 건물 배치 및 관측소 방향",
  "Marina Bay buildings and direction to the station",
  "マリーナベイの建物配置と観測所の方向"
 ],
 "마리나베이 1.1 km 지도 · 주황 화살표는 관측소 방향": [
  "마리나베이 1.1 km 지도 · 주황 화살표는 관측소 방향",
  "Marina Bay · 1.1 km map. The orange arrow points toward the station.",
  "マリーナベイ周辺1.1 kmの地図。オレンジの矢印は観測所の方向です。"
 ],
 "시간별 강수 관측소 수 · 주황색은 선택 시각": [
  "시간별 강수 관측소 수 · 주황색은 선택 시각",
  "Stations reporting rain over time · Orange marks the selected time",
  "降雨を観測した地点数の推移 · オレンジは選択時刻"
 ],
 "시각별 강수 관측소 수": [
  "시각별 강수 관측소 수",
  "Stations reporting rain by time",
  "時刻別の降雨観測地点数"
 ],
 "기록 시각": [
  "기록 시각",
  "Observation time",
  "観測時刻"
 ],
 "이전": [
  "이전",
  "Previous",
  "前へ"
 ],
 "기록 재생": [
  "기록 재생",
  "Play records",
  "記録を再生"
 ],
 "다음": [
  "다음",
  "Next",
  "次へ"
 ],
 "시각 고정": [
  "시각 고정",
  "Pin time",
  "基準時刻を固定"
 ],
 "고정 해제": [
  "고정 해제",
  "Unpin",
  "固定を解除"
 ],
 "일시 정지": [
  "일시 정지",
  "Pause",
  "一時停止"
 ],
 "점검 순서": [
  "점검 순서",
  "Review order",
  "確認順"
 ],
 "현재 연속 누락 우선": [
  "현재 연속 누락 우선",
  "Longest current gap first",
  "現在の連続欠測が長い順"
 ],
 "수신 후 재누락 우선": [
  "수신 후 재누락 우선",
  "Recurring gaps first",
  "受信再開後の再欠測が多い順"
 ],
 "최근 6회 중 다른 지점에 유효값이 있는 시각만 비교합니다. 재누락은 미확인 이후 수신이 확인되고 다시 빠진 경우만 셉니다. 장비 장애 여부는 별도 확인이 필요합니다.": [
  "최근 6회 중 다른 지점에 유효값이 있는 시각만 비교합니다. 재누락은 미확인 이후 수신이 확인되고 다시 빠진 경우만 셉니다. 장비 장애 여부는 별도 확인이 필요합니다.",
  "Of the last six intervals, only those with valid readings elsewhere are compared. A gap counts as recurring only after reporting resumes. Check equipment separately.",
  "直近6回のうち、他の地点で有効な値が得られた時刻だけを比較します。欠測後に受信が再開し、再び欠測した場合のみ再欠測と数えます。機器の故障は別途確認してください。"
 ],
 "이전 15분 → 최근 15분 · 증가량순 · 6회 모두 수신한 지점만 비교합니다. 지점을 누르면 지도에 표시됩니다.": [
  "이전 15분 → 최근 15분 · 증가량순 · 6회 모두 수신한 지점만 비교합니다. 지점을 누르면 지도에 표시됩니다.",
  "Previous 15 min → latest 15 min, ranked by increase. Only stations with all six readings are compared. Select one to see it on the map.",
  "前の15分 → 直近15分の増加量順。6回すべて受信した地点だけを比較します。地点を選ぶと地図に表示されます。"
 ],
 "선택 지점에서 가까운 순 · 직선거리 근사 · 같은 시각의 5분 강수량": [
  "선택 지점에서 가까운 순 · 직선거리 근사 · 같은 시각의 5분 강수량",
  "Nearest first · Approximate straight-line distance · Five-minute rainfall at the same time",
  "選択地点から近い順 · 直線距離の概算 · 同時刻の5分間雨量"
 ],
 "관측소의 5분 누적 강수량입니다. 지도 중심의 강수량이나 침수 예측을 의미하지 않습니다. 최신 조회는 직접 누를 때만 실행합니다.": [
  "관측소의 5분 누적 강수량입니다. 지도 중심의 강수량이나 침수 예측을 의미하지 않습니다. 최신 조회는 직접 누를 때만 실행합니다.",
  "Each reading is the station’s five-minute rainfall total. It does not indicate rainfall at the map center or predict flooding. Latest readings are fetched only on request.",
  "各観測所の5分間の積算雨量です。地図中心の雨量や浸水予測を示すものではありません。最新値はボタンを押したときだけ取得します。"
 ],
 "저장된 실측 기록": [
  "저장된 실측 기록",
  "Archived observations",
  "保存済みの実測記録"
 ],
 "저장 기록 · 수신 지연 판정 제외": [
  "저장 기록 · 수신 지연 판정 제외",
  "Archive · Delay checks off",
  "保存記録 · 遅延判定の対象外"
 ],
 "미수신": [
  "미수신",
  "No reading",
  "未受信"
 ],
 "강수": [
  "강수",
  "Rain",
  "降雨"
 ],
 "무강수": [
  "무강수",
  "No rain",
  "降雨なし"
 ],
 "유효": [
  "유효",
  "Valid",
  "有効"
 ],
 "곳": [
  "곳",
  "stations",
  "地点"
 ],
 "회": [
  "회",
  "times",
  "回"
 ],
 "Marina Bay": [
  "Marina Bay",
  "Marina Bay",
  "マリーナベイ"
 ],
 "관측 자료 요청 중…": [
  "관측 자료 요청 중…",
  "Fetching observations…",
  "観測データを取得中…"
 ],
 "요청 한도 초과": [
  "요청 한도 초과",
  "Request limit reached",
  "リクエスト上限に達しました"
 ],
 "연결 또는 자료 확인 실패": [
  "연결 또는 자료 확인 실패",
  "Could not connect or validate the data",
  "接続またはデータの確認に失敗しました"
 ],
 "기존 표시 유지": [
  "기존 표시 유지",
  "Keeping previous readings",
  "前回の表示を維持"
 ],
 "개별 미확인 이력": [
  "개별 미확인 이력",
  "Stations with gaps",
  "個別の欠測履歴"
 ],
 "최신 전체 자료 부족 · 현재 비교 보류": [
  "최신 전체 자료 부족 · 현재 비교 보류",
  "Latest network data unavailable · Comparison paused",
  "最新の観測網データ不足 · 比較保留"
 ],
 "· 비교 제외": [
  "· 비교 제외",
  "· Excluded",
  "· 比較対象外"
 ],
 "/6시점": [
  "/6시점",
  "/6 intervals",
  "/6時点"
 ],
 "현재 미확인": [
  "현재 미확인",
  "Current reading unavailable",
  "現在値なし"
 ],
 "연속 미확인": [
  "연속 미확인",
  "Consecutive gaps",
  "連続欠測"
 ],
 "현재 수신": [
  "현재 수신",
  "Reporting now",
  "受信中"
 ],
 "· 누락": [
  "· 누락",
  "· Missing",
  "· 欠測"
 ],
 "재누락": [
  "재누락",
  "Recurring gaps",
  "再欠測"
 ],
 "회 ·": [
  "회 ·",
  "times ·",
  "回 ·"
 ],
 "30분 비교 가능 · 6회 연속 유효": [
  "30분 비교 가능 · 6회 연속 유효",
  "30-minute comparison ready · 6 valid readings in a row",
  "30分間の比較が可能 · 6回連続で有効"
 ],
 "최신값 미확인 · 연속 6회 수신 필요": [
  "최신값 미확인 · 연속 6회 수신 필요",
  "Latest reading unavailable · 6 consecutive readings required",
  "最新値なし · 6回連続の受信が必要"
 ],
 "수신 재개": [
  "수신 재개",
  "Reporting resumed",
  "受信再開"
 ],
 "기록 보충 중": [
  "기록 보충 중",
  "Collecting readings",
  "データ蓄積中"
 ],
 "· 연속": [
  "· 연속",
  "· Consecutive readings",
  "· 連続受信"
 ],
 "/6회 · 앞으로": [
  "/6회 · 앞으로",
  "/6 · After another",
  "/6回 · あと"
 ],
 "회 연속 수신 시": [
  "회 연속 수신 시",
  "consecutive readings, compare in",
  "回連続で受信すれば"
 ],
 "분 뒤 비교 가능": [
  "분 뒤 비교 가능",
  "min",
  "分後に比較可能"
 ],
 "전체": [
  "전체",
  "Total",
  "全体"
 ],
 "곳 · 최신값 미확인": [
  "곳 · 최신값 미확인",
  "stations · Latest missing",
  "地点 · 最新値なし"
 ],
 "· 기록 부족": [
  "· 기록 부족",
  "· Insufficient history",
  "· 記録不足"
 ],
 "· 비교 가능": [
  "· 비교 가능",
  "· Comparable",
  "· 比較可能"
 ],
 "15분 강수 증가": [
  "15분 강수 증가",
  "Rainfall up over 15 min at",
  "15分間雨量が増加した地点"
 ],
 "곳 · 비교 가능": [
  "곳 · 비교 가능",
  "stations · Comparable",
  "地点 · 比較可能"
 ],
 "15분 강수 비교 보류 · 완전한 기록 없음": [
  "15분 강수 비교 보류 · 완전한 기록 없음",
  "15-minute comparison paused · No complete records",
  "15分間雨量の比較保留 · 記録が揃った地点なし"
 ],
 "최근 5분 강수 없음": [
  "최근 5분 강수 없음",
  "No rain in the last 5 min",
  "直近5分間は降雨なし"
 ],
 "최근 5분 미확인 · 연속 여부 보류": [
  "최근 5분 미확인 · 연속 여부 보류",
  "Latest 5 min missing · Wet streak unknown",
  "直近5分間は欠測 · 降雨の連続性は不明"
 ],
 "최소": [
  "최소",
  "At least",
  "少なくとも"
 ],
 "· 시작 미확인": [
  "· 시작 미확인",
  "· Start unknown",
  "· 開始時刻不明"
 ],
 "5분 강수 기록 ·": [
  "5분 강수 기록 ·",
  "Rain in 5-minute intervals ·",
  "5分間の降雨記録 ·"
 ],
 "회 연속": [
  "회 연속",
  "in a row",
  "回連続"
 ],
 "최근 30분 누적": [
  "최근 30분 누적",
  "Last 30 min",
  "直近30分間の積算雨量"
 ],
 "30분 합계 보류 ·": [
  "30분 합계 보류 ·",
  "30-minute total unavailable ·",
  "30分間の合計保留 ·"
 ],
 "/6 수신": [
  "/6 수신",
  "/6 received",
  "/6回受信"
 ],
 "15분 비교 보류 · 관측 누락": [
  "15분 비교 보류 · 관측 누락",
  "15-minute comparison paused · Missing readings",
  "15分間の比較保留 · 欠測あり"
 ],
 "증가": [
  "증가",
  "increase",
  "増加"
 ],
 "감소": [
  "감소",
  "decrease",
  "減少"
 ],
 "동일": [
  "동일",
  "unchanged",
  "変化なし"
 ],
 "이전 15분": [
  "이전 15분",
  "Previous 15 min",
  "前の15分"
 ],
 "→ 최근 15분": [
  "→ 최근 15분",
  "→ Latest 15 min",
  "→ 直近15分"
 ],
 "5분별 mm ·": [
  "5분별 mm ·",
  "mm per 5 min ·",
  "5分ごとの雨量（mm） ·"
 ],
 "· — 미확인": [
  "· — 미확인",
  "· — unavailable",
  "· — 未確認"
 ],
 "목록 제외": [
  "목록 제외",
  "Not listed",
  "一覧に掲載なし"
 ],
 "값 오류": [
  "값 오류",
  "Invalid value",
  "無効な値"
 ],
 "유효 진입": [
  "유효 진입",
  "Became valid",
  "有効に転換"
 ],
 "유효 이탈": [
  "유효 이탈",
  "No longer valid",
  "有効値なし"
 ],
 "강수 시작": [
  "강수 시작",
  "Rain started",
  "降雨開始"
 ],
 "강수 종료": [
  "강수 종료",
  "Rain stopped",
  "降雨終了"
 ],
 "수신·강수 상태가 바뀐 지점": [
  "수신·강수 상태가 바뀐 지점",
  "Reporting or rain status changed at",
  "受信・降雨状況が変化した地点"
 ],
 "5분 전 기록 없음 · 변화 비교 보류": [
  "5분 전 기록 없음 · 변화 비교 보류",
  "No reading 5 min earlier · Comparison paused",
  "5分前の記録なし · 変化の比較を保留"
 ],
 "· 이탈": [
  "· 이탈",
  "· Lost",
  "· 離脱"
 ],
 "· 구성 변화로 강수 지점": [
  "· 구성 변화로 강수 지점",
  "· Reporting changes shifted the wet count by",
  "· 観測所の構成変化による降雨地点数の増減"
 ],
 "5분 전 대비 · 공통": [
  "5분 전 대비 · 공통",
  "Compared with 5 min ago · Shared stations",
  "5分前との比較 · 共通"
 ],
 "곳 중 강수": [
  "곳 중 강수",
  "stations · Reporting rain",
  "地点のうち降雨"
 ],
 "공통 관측소 없음 · 강수 변화 비교 보류": [
  "공통 관측소 없음 · 강수 변화 비교 보류",
  "No shared stations · Rainfall comparison paused",
  "共通の観測所なし · 降雨変化の比較保留"
 ],
 "최대 증가": [
  "최대 증가",
  "Largest rise",
  "最大増加"
 ],
 "최대 감소": [
  "최대 감소",
  "Largest drop",
  "最大減少"
 ],
 "mm / 5분": [
  "mm / 5분",
  "mm / 5 min",
  "mm / 5分"
 ],
 "두 시점 비교 불가": [
  "두 시점 비교 불가",
  "Cannot compare these times",
  "2時点の比較不可"
 ],
 "최대 증감 ·": [
  "최대 증감 ·",
  "Largest changes ·",
  "最大増減 ·"
 ],
 "공통 지점 강수량 변화 없음": [
  "공통 지점 강수량 변화 없음",
  "No rainfall change at shared stations",
  "共通地点の雨量に変化なし"
 ],
 "단일 시각": [
  "단일 시각",
  "Single reading",
  "1時点のみ"
 ],
 "수신값만 0": [
  "수신값만 0",
  "Available readings all zero",
  "受信分はすべて0"
 ],
 "강수 없음": [
  "강수 없음",
  "No rain",
  "降雨なし"
 ],
 "현재": [
  "현재",
  "Now",
  "現在"
 ],
 "선택 지점 미수신 · 비교 보류": [
  "선택 지점 미수신 · 비교 보류",
  "Selected station missing · Comparison paused",
  "選択地点は未受信 · 比較保留"
 ],
 "선택 지점과 인근": [
  "선택 지점과 인근",
  "Rain here and at",
  "選択地点と近隣"
 ],
 "곳에 강수 기록": [
  "곳에 강수 기록",
  "nearby stations",
  "地点で降雨"
 ],
 "선택 지점 0 mm · 인근 강수 기록": [
  "선택 지점 0 mm · 인근 강수 기록",
  "0 mm here · Rain nearby",
  "選択地点は0 mm · 近隣で降雨"
 ],
 "· 일부 자료 부족": [
  "· 일부 자료 부족",
  "· Partial data",
  "· 一部データ不足"
 ],
 "인근 자료 부족 · 비교 보류": [
  "인근 자료 부족 · 비교 보류",
  "Insufficient nearby data · Comparison paused",
  "近隣データ不足 · 比較保留"
 ],
 "4곳 중 선택 지점만 강수 기록": [
  "4곳 중 선택 지점만 강수 기록",
  "Only the selected station recorded rain out of four",
  "4地点中、選択地点のみ降雨"
 ],
 "4곳 모두 0 mm": [
  "4곳 모두 0 mm",
  "All four stations recorded 0 mm",
  "4地点すべて0 mm"
 ],
 "4곳 비교 불가 · 관측소 목록 부족": [
  "4곳 비교 불가 · 관측소 목록 부족",
  "Fewer than four stations listed · Cannot compare",
  "観測所が4地点未満のため比較不可"
 ],
 "2곳 이상 강수 확인": [
  "2곳 이상 강수 확인",
  "Rain confirmed at two or more stations",
  "2地点以上で降雨を確認"
 ],
 "2곳 미만 확정": [
  "2곳 미만 확정",
  "Fewer than two wet stations confirmed",
  "降雨地点は2地点未満と確定"
 ],
 "2곳 이상 여부 미확정": [
  "2곳 이상 여부 미확정",
  "Rain at two or more stations uncertain",
  "2地点以上で降雨があったかは未確定"
 ],
 "· 미확인": [
  "· 미확인",
  "· Unknown readings",
  "· 未確認"
 ],
 "곳을 모두 무강수 또는 모두 강수로 가정": [
  "곳을 모두 무강수 또는 모두 강수로 가정",
  "stations assumed all dry or all wet",
  "地点をすべて降雨なし、またはすべて降雨ありと仮定"
 ],
 "4곳 중 강수": [
  "4곳 중 강수",
  "Rain out of four stations",
  "4地点中、降雨"
 ],
 "곳 ·": [
  "곳 ·",
  "stations ·",
  "地点 ·"
 ],
 "비교할 다른 관측소 없음": [
  "비교할 다른 관측소 없음",
  "No other station to compare",
  "比較できる他の観測所なし"
 ],
 "인근": [
  "인근",
  "Nearby",
  "近隣"
 ],
 "전체 미수신 · 비교 보류": [
  "전체 미수신 · 비교 보류",
  "No readings · Comparison paused",
  "全地点未受信 · 比較保留"
 ],
 "이전 API 응답": [
  "이전 API 응답",
  "Previous API response",
  "前回のAPI応答"
 ],
 "· 미래 시각 확인 필요": [
  "· 미래 시각 확인 필요",
  "· Check future timestamp",
  "· 未来の時刻を要確認"
 ],
 "· 지연 · 현재 상태 미확인": [
  "· 지연 · 현재 상태 미확인",
  "· Delayed · Current status unknown",
  "· 遅延 · 現在の状況は不明"
 ],
 "실시간 API · 조회 시점": [
  "실시간 API · 조회 시점",
  "Live API · At retrieval",
  "リアルタイムAPI · 取得時点"
 ],
 "기기 시계와 관측 시각을 확인하세요": [
  "기기 시계와 관측 시각을 확인하세요",
  "Check the device clock and observation time",
  "端末の時計と観測時刻を確認してください"
 ],
 "관측 후": [
  "관측 후",
  "Observation age",
  "観測から"
 ],
 "분 경과 ·": [
  "분 경과 ·",
  "min ·",
  "分経過 ·"
 ],
 "과거 관측값 표시 중 · 최신 관측을 다시 조회하세요": [
  "과거 관측값 표시 중 · 최신 관측을 다시 조회하세요",
  "Showing older readings · Fetch the latest data",
  "過去の観測値を表示中 · 最新値を再取得してください"
 ],
 "15분 초과 시 지연": [
  "15분 초과 시 지연",
  "Delayed after 15 min",
  "15分を超えると遅延扱い"
 ],
 "이후 상태 변화 없음": [
  "이후 상태 변화 없음",
  "No further changes",
  "これ以降の変化なし"
 ],
 "시각 불연속": [
  "시각 불연속",
  "Time gap",
  "時刻の不連続"
 ],
 "다음 변화 ·": [
  "다음 변화 ·",
  "Next change ·",
  "次の変化 ·"
 ],
 "전체 수신 공백 또는 시각 불일치 · 관측망 비교 보류": [
  "전체 수신 공백 또는 시각 불일치 · 관측망 비교 보류",
  "Network gap or irregular times · Comparison paused",
  "全地点の欠測または時刻の不一致 · 観測網の比較を保留"
 ],
 "새 누락": [
  "새 누락",
  "New gaps",
  "新規欠測"
 ],
 "양끝 누락": [
  "양끝 누락",
  "Missing at both ends",
  "両端で欠測"
 ],
 "중간 누락": [
  "중간 누락",
  "Gaps in between",
  "途中で欠測"
 ],
 "시간순 미수신": [
  "시간순 미수신",
  "Missing readings, earlier → later",
  "未受信地点数の推移"
 ],
 "기준": [
  "기준",
  "Pinned",
  "基準"
 ],
 "다른 시각으로 이동하세요": [
  "다른 시각으로 이동하세요",
  "Move to another time",
  "別の時刻に移動してください"
 ],
 "· 누락 또는 시각 불일치로 비교 보류": [
  "· 누락 또는 시각 불일치로 비교 보류",
  "· Comparison paused due to gaps or irregular times",
  "· 欠測または時刻の不一致により比較保留"
 ],
 "mm/5분 · 상태 전환": [
  "mm/5분 · 상태 전환",
  "mm/5 min · Status changes",
  "mm/5分 · 状態変化"
 ],
 "· 전 지점 수신": [
  "· 전 지점 수신",
  "· All stations reporting",
  "· 全地点受信"
 ],
 "시점": [
  "시점",
  "intervals",
  "時点"
 ],
 "· 누락 구간의 피크는 알 수 없음": [
  "· 누락 구간의 피크는 알 수 없음",
  "· Peak unknown during gaps",
  "· 欠測区間のピークは不明"
 ],
 "시각 중복 또는 불규칙 · 기간 전체 비교 불가": [
  "시각 중복 또는 불규칙 · 기간 전체 비교 불가",
  "Duplicate or irregular times · Full-period comparison unavailable",
  "時刻の重複または不規則な間隔 · 全期間の比較不可"
 ],
 "최대": [
  "최대",
  "Peak",
  "最大"
 ],
 "관측 최대": [
  "관측 최대",
  "Observed peak",
  "観測最大値"
 ],
 "강수 지점 최다": [
  "강수 지점 최다",
  "Most wet stations",
  "降雨地点数の最大値"
 ],
 "수신 중 최다": [
  "수신 중 최다",
  "Most among reporting stations",
  "受信分の最大値"
 ],
 "선택": [
  "선택",
  "Selected",
  "選択"
 ],
 "SGT · 저장본 기준 · 동률은 순환": [
  "SGT · 저장본 기준 · 동률은 순환",
  "SGT · Archive · Ties cycle",
  "SGT · 保存記録 · 同率は順に表示"
 ],
 "조회": [
  "조회",
  "Retrieved",
  "取得"
 ],
 "/ 유효": [
  "/ 유효",
  "/ Valid",
  "/ 有効"
 ],
 "중심에서 약": [
  "중심에서 약",
  "Approx. distance from center",
  "中心から約"
 ],
 "강수 지점 ·": [
  "강수 지점 ·",
  "Rain at ·",
  "降雨地点 ·"
 ],
 "외": [
  "외",
  "and another",
  "ほか"
 ],
 "유효 관측소 모두 0 mm": [
  "유효 관측소 모두 0 mm",
  "All valid stations recorded 0 mm",
  "有効値のある全地点で0 mm"
 ],
 "전체 미수신 · 강수 여부 판단 불가": [
  "전체 미수신 · 강수 여부 판단 불가",
  "No readings · Rain status unknown",
  "全地点未受信 · 降雨の有無は不明"
 ],
 "· 기존 표시 유지": [
  "· 기존 표시 유지",
  "· Keeping the previous display",
  "· 前回の表示を維持"
 ],
 "Rainfall across Singapore": [
  "Rainfall across Singapore",
  "Rainfall across Singapore",
  "シンガポール全域の降雨量"
 ],
 "Singapore Open Data Licence 1.0": [
  "Singapore Open Data Licence 1.0",
  "Singapore Open Data Licence 1.0",
  "シンガポール・オープンデータライセンス 1.0"
 ],
 "© OpenStreetMap contributors · ODbL": [
  "© OpenStreetMap contributors · ODbL",
  "© OpenStreetMap contributors · ODbL",
  "© OpenStreetMap contributors · ODbL"
 ],
 "AETHERION / OPEN CITY": [
  "AETHERION / OPEN CITY",
  "AETHERION / OPEN CITY",
  "AETHERION / OPEN CITY"
 ],
 "강수 0 / 유효 92곳": [
  "강수 0 / 유효 92곳",
  "Rain at 0 / 92 reporting stations",
  "有効92地点のうち降雨0地点"
 ],
 "강수 1 / 유효 92곳": [
  "강수 1 / 유효 92곳",
  "Rain at 1 / 92 reporting stations",
  "有効92地点のうち降雨1地点"
 ],
 "강수 2 / 유효 92곳": [
  "강수 2 / 유효 92곳",
  "Rain at 2 / 92 reporting stations",
  "有効92地点のうち降雨2地点"
 ],
 "미수신 0곳": [
  "미수신 0곳",
  "No missing readings",
  "未受信0地点"
 ],
 "유효 92/92 · 100.0%": [
  "유효 92/92 · 100.0%",
  "Valid readings 92/92 · 100.0%",
  "有効データ 92/92 · 100.0%"
 ],
 "유효 진입 0 · 이탈 0 · 구성 변화로 강수 지점 0곳": [
  "유효 진입 0 · 이탈 0 · 구성 변화로 강수 지점 0곳",
  "Valid stations gained 0 · Lost 0 · Net effect on wet count 0",
  "有効地点の増加0 · 減少0 · 構成変化による降雨地点数の増減なし"
 ],
 "전체 92곳 · 최신값 미확인 0 · 기록 부족 0 · 비교 가능 92": [
  "전체 92곳 · 최신값 미확인 0 · 기록 부족 0 · 비교 가능 92",
  "92 stations · 0 missing · 0 incomplete · 92 comparable",
  "全92地点 · 最新値なし0 · 記録不足0 · 比較可能92"
 ],
 "인근 3곳 · 유효 3곳 중 강수 0곳": [
  "인근 3곳 · 유효 3곳 중 강수 0곳",
  "3 nearby · All 3 reporting · No rain",
  "近隣3地点 · 有効3地点のうち降雨0地点"
 ],
 "4곳 중 강수 0곳 · 2곳 미만 확정": [
  "4곳 중 강수 0곳 · 2곳 미만 확정",
  "0 of 4 wet · Fewer than two confirmed",
  "4地点中降雨0地点 · 2地点未満と確定"
 ],
 "0.0 mm / 5분": [
  "0.0 mm / 5분",
  "0.0 mm / 5 min",
  "0.0 mm / 5分"
 ],
 "0.2 mm / 5분": [
  "0.2 mm / 5분",
  "0.2 mm / 5 min",
  "0.2 mm / 5分"
 ],
 "최근 30분 누적 0.0 mm": [
  "최근 30분 누적 0.0 mm",
  "Last 30 min · 0.0 mm",
  "直近30分間の積算雨量 0.0 mm"
 ],
 "이전 15분 0.0 → 최근 15분 0.0 mm · 동일": [
  "이전 15분 0.0 → 최근 15분 0.0 mm · 동일",
  "Previous 15 min 0.0 → Latest 15 min 0.0 mm · Unchanged",
  "前の15分 0.0 → 直近15分 0.0 mm · 変化なし"
 ],
 "5분별 mm · 0.0 / 0.0 / 0.0 / 0.0 / 0.0 / 0.0": [
  "5분별 mm · 0.0 / 0.0 / 0.0 / 0.0 / 0.0 / 0.0",
  "mm per 5 min · 0.0 / 0.0 / 0.0 / 0.0 / 0.0 / 0.0",
  "5分ごとの雨量（mm） · 0.0 / 0.0 / 0.0 / 0.0 / 0.0 / 0.0"
 ],
 "중심에서 약 1.4 km": [
  "중심에서 약 1.4 km",
  "About 1.4 km from the center",
  "中心から約1.4 km"
 ],
 "개별 미확인 이력 0곳 · 비교 제외 0/6시점": [
  "개별 미확인 이력 0곳 · 비교 제외 0/6시점",
  "No station gaps · 0/6 intervals excluded",
  "個別欠測0地点 · 比較対象外0/6時点"
 ],
 "15분 강수 증가 0곳 · 비교 가능 92/92": [
  "15분 강수 증가 0곳 · 비교 가능 92/92",
  "Rainfall increased at 0 stations · 92/92 comparable",
  "15分間雨量の増加0地点 · 比較可能92/92"
 ],
 "실시간 API": [
  "실시간 API",
  "Live API",
  "リアルタイムAPI"
 ],
 "API · 지연 · 현재 상태 미확인": [
  "API · 지연 · 현재 상태 미확인",
  "API delayed · Current status unknown",
  "API遅延 · 現在の状況は不明"
 ],
 "API · 미래 시각 확인 필요": [
  "API · 미래 시각 확인 필요",
  "API · Check future timestamp",
  "API · 未来の時刻を要確認"
 ],
 "요청 한도 초과 · 기존 표시 유지": [
  "요청 한도 초과 · 기존 표시 유지",
  "Request limit reached · Keeping previous readings",
  "リクエスト上限に達したため前回の表示を維持"
 ],
 "연결 또는 자료 확인 실패 · 기존 표시 유지": [
  "연결 또는 자료 확인 실패 · 기존 표시 유지",
  "Connection or data validation failed · Keeping previous readings",
  "接続またはデータの確認に失敗したため前回の表示を維持"
 ],
 "시각별 유효율": [
  "시각별 유효율",
  "Valid readings over time",
  "時刻別の有効データ率"
 ],
 "비교 보류": [
  "비교 보류",
  "Comparison paused",
  "比較保留"
 ],
 "미확인": [
  "미확인",
  "Unknown",
  "未確認"
 ],
 "수신": [
  "수신",
  "Received",
  "受信"
 ],
 "비교 가능": [
  "비교 가능",
  "Comparable",
  "比較可能"
 ],
 "강수 지점": [
  "강수 지점",
  "Stations reporting rain",
  "降雨地点"
 ],
 "기록 부족": [
  "기록 부족",
  "Insufficient history",
  "記録不足"
 ],
 "최신값 미확인": [
  "최신값 미확인",
  "Latest reading unavailable",
  "最新値なし"
 ],
 "상태 전환": [
  "상태 전환",
  "Status changes",
  "状態変化"
 ],
 "mm/5분": [
  "mm/5분",
  "mm/5 min",
  "mm/5分"
 ],
 "비교 제외": [
  "비교 제외",
  "Excluded",
  "比較対象外"
 ],
 "누락": [
  "누락",
  "Missing",
  "欠測"
 ],
 "연속": [
  "연속",
  "Consecutive readings",
  "連続受信"
 ],
 "시작 미확인": [
  "시작 미확인",
  "Start unknown",
  "開始時刻不明"
 ],
 "— 미확인": [
  "— 미확인",
  "— unavailable",
  "— 未確認"
 ],
 "이탈": [
  "이탈",
  "Lost",
  "離脱"
 ],
 "구성 변화로 강수 지점": [
  "구성 변화로 강수 지점",
  "Reporting changes shifted the wet count by",
  "観測所の構成変化による降雨地点数の増減"
 ],
 "일부 자료 부족": [
  "일부 자료 부족",
  "Partial data",
  "一部データ不足"
 ],
 "미래 시각 확인 필요": [
  "미래 시각 확인 필요",
  "Check future timestamp",
  "未来の時刻を要確認"
 ],
 "지연 · 현재 상태 미확인": [
  "지연 · 현재 상태 미확인",
  "Delayed · Current status unknown",
  "遅延 · 現在の状況は不明"
 ],
 "누락 또는 시각 불일치로 비교 보류": [
  "누락 또는 시각 불일치로 비교 보류",
  "Comparison paused due to gaps or irregular times",
  "欠測または時刻の不一致により比較保留"
 ],
 "전 지점 수신": [
  "전 지점 수신",
  "All stations reporting",
  "全地点受信"
 ],
 "누락 구간의 피크는 알 수 없음": [
  "누락 구간의 피크는 알 수 없음",
  "Peak unknown during gaps",
  "欠測区間のピークは不明"
 ],
 "NEA ·": [
  "NEA ·",
  "NEA ·",
  "NEA ·"
 ],
 "·": [
  "·",
  "·",
  "·"
 ],
 "×": [
  "×",
  "×",
  "×"
 ],
 "S108 유효 25/25 · 전 지점 수신 25/25 시점": [
  "S108 유효 25/25 · 전 지점 수신 25/25 시점",
  "S108 valid at 25/25 times · All stations reported at 25/25 times",
  "S108 有効25/25時点 · 全地点受信25/25時点"
 ],
 "선택 22:25 SGT · 저장본 기준 · 동률은 순환": [
  "선택 22:25 SGT · 저장본 기준 · 동률은 순환",
  "Selected 22:25 SGT · Archive · Cycle through tied peaks",
  "選択時刻 22:25 SGT · 保存記録 · 同率のピークは順に表示"
 ],
 "5분 전 대비 · 공통 92곳 중 강수 0 → 0곳": [
  "5분 전 대비 · 공통 92곳 중 강수 0 → 0곳",
  "Rain at 0 → 0 of 92 shared stations over the last 5 min",
  "5分前との比較 · 共通92地点のうち降雨は0→0地点"
 ],
 "강수 지점 최다 · 2곳 23:05 ↗": [
  "강수 지점 최다 · 2곳 23:05 ↗",
  "Most stations reporting rain · 2 at 23:05 ↗",
  "降雨地点数の最多時刻 · 2地点 23:05 ↗"
 ],
 "S108 최대 · 강수 없음": [
  "S108 최대 · 강수 없음",
  "S108 peak · No rain",
  "S108 最大雨量 · 降雨なし"
 ],
 "조회 2026-12-21": [
  "조회 2026-12-21",
  "Retrieved 2026-12-21",
  "取得日 2026-12-21"
 ],
 "S119 · Nicoll Highway · 1.9 km · 0.0 mm": [
  "S119 · Nicoll Highway · 1.9 km · 0.0 mm",
  "S119 · Nicoll Highway · 1.9 km · 0.0 mm",
  "S119 · Nicoll Highway · 1.9 km · 0.0 mm"
 ],
 "S214 · Tanjong Rhu · 2.6 km · 0.0 mm": [
  "S214 · Tanjong Rhu · 2.6 km · 0.0 mm",
  "S214 · Tanjong Rhu · 2.6 km · 0.0 mm",
  "S214 · Tanjong Rhu · 2.6 km · 0.0 mm"
 ],
 "S234 · S234 · 2.9 km · 0.0 mm": [
  "S234 · S234 · 2.9 km · 0.0 mm",
  "S234 · S234 · 2.9 km · 0.0 mm",
  "S234 · S234 · 2.9 km · 0.0 mm"
 ],
 "2026-12-20 22:25 SGT": [
  "2026-12-20 22:25 SGT",
  "2026-12-20 22:25 SGT",
  "2026-12-20 22:25 SGT"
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
 "30분 합계 보류 · 1/6 수신": [
  "30분 합계 보류 · 1/6 수신",
  "30 min total pending · 1/6 readings received",
  "30分の合計は保留 · 1/6件受信"
 ],
 "기록 보충 중 · 연속 1/6회 · 앞으로 5회 연속 수신 시 25분 뒤 비교 가능": [
  "기록 보충 중 · 연속 1/6회 · 앞으로 5회 연속 수신 시 25분 뒤 비교 가능",
  "Collecting readings · 1/6 consecutive · Compare after 5 more uninterrupted readings in 25 min",
  "記録を補完中 · 連続1/6回 · あと5回連続で受信すると25分後に比較できます"
 ],
 "수신 재개 · 연속 1/6회 · 앞으로 5회 연속 수신 시 25분 뒤 비교 가능": [
  "수신 재개 · 연속 1/6회 · 앞으로 5회 연속 수신 시 25분 뒤 비교 가능",
  "Reception resumed · 1/6 consecutive · Compare after 5 more uninterrupted readings in 25 min",
  "受信再開 · 連続1/6回 · あと5回連続で受信すると25分後に比較できます"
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
