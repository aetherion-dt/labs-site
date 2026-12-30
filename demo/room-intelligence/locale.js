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
 "08:00부터 09:59까지 측정한 CO₂ 값이 모두 누락되거나 30분씩 늦게 도착한다고 가정합니다. 각 시간대가 끝나기 전에 받은 해당 시간대의 값만 평균합니다. 2건 미만이면 판단을 보류하고, 늦게 받은 값은 다음 시간대에 넣지 않습니다.": [
  "08:00부터 09:59까지 측정한 CO₂ 값이 모두 누락되거나 30분씩 늦게 도착한다고 가정합니다. 각 시간대가 끝나기 전에 받은 해당 시간대의 값만 평균합니다. 2건 미만이면 판단을 보류하고, 늦게 받은 값은 다음 시간대에 넣지 않습니다.",
  "Only 08:00–09:59 is subject to complete loss or a 30-minute delay. Each hour averages its own readings received before the hour ends. Fewer than two means hold. Late values never carry over.",
  "08～09時台のみ全件欠測または30分遅延を仮定します。各時間の終了前に届いた当該時間の値だけを平均し、2件未満は保留します。遅着値は次の時間に含めません。"
 ],
 "시 59분까지 누적": [
  "시 59분까지 누적",
  ":59 · Cumulative total",
  "時59分までの累計"
 ],
 "08:00부터 09:59까지 CO₂ 측정값이 누락되거나 30분 늦게 오는 상황을 가정합니다.": [
  "08:00부터 09:59까지 CO₂ 측정값이 누락되거나 30분 늦게 오는 상황을 가정합니다.",
  "Assume CO₂ readings from 08:00 to 09:59 are missing or arrive 30 minutes late.",
  "08:00から09:59までのCO₂測定値が欠けるか、30分遅れて届くと仮定します。"
 ],
 "CO₂ 기준을 넘은 시간이 짧게 집계돼도 공기가 좋아졌다는 뜻은 아닙니다. 수신이 정상으로 돌아오는 10시와 비교하세요.": [
  "CO₂ 기준을 넘은 시간이 짧게 집계돼도 공기가 좋아졌다는 뜻은 아닙니다. 수신이 정상으로 돌아오는 10시와 비교하세요.",
  "A shorter estimated exceedance does not prove better air quality. Compare with recovery at 10:00.",
  "推定超過時間が短くても空気が改善したとは限りません。10時の復旧と比較してください。"
 ],
 "환기를 처음 강화하는 시각은 원본 기록에서 08시, 30분 지연 시 09시, 누락 시 10시입니다. 하루 동안 환기 상태는 세 경우 모두 2회 바뀝니다. 전환을 줄이려는 경우에도 첫 강화가 늦어지는지 함께 확인하세요. 환기 효과는 추정하지 않습니다.": [
  "환기를 처음 강화하는 시각은 원본 기록에서 08시, 30분 지연 시 09시, 누락 시 10시입니다. 하루 동안 환기 상태는 세 경우 모두 2회 바뀝니다. 전환을 줄이려는 경우에도 첫 강화가 늦어지는지 함께 확인하세요. 환기 효과는 추정하지 않습니다.",
  "Boost starts at 08:00 with original readings, 09:00 with delays and 10:00 with losses. All have two daily switches. When reducing switches, also check for a later first boost. Ventilation effects are not estimated.",
  "強化開始は元データで08時、遅延で09時、欠測で10時です。切替はすべて1日2回です。切替を減らす場合も初回強化の遅れを確認してください。換気効果は推定しません。"
 ],
 "잘못 취소한 예약": [
  "잘못 취소한 예약",
  "Bookings released by mistake",
  "誤って解除した予約"
 ],
 "확보": [
  "확보",
  "Recovered",
  "回収"
 ],
 "이 층에서 조건에 맞는 방": [
  "이 층에서 조건에 맞는 방",
  "Matches on selected floor",
  "選択階の条件一致"
 ],
 "% · 실제 이용률과 다릅니다": [
  "% · 실제 이용률과 다릅니다",
  "% · Independent of actual occupancy",
  "% · 実際の在室とは別"
 ],
 "빈방을 확인했으니 예약 풀기": [
  "빈방을 확인했으니 예약 풀기",
  "Confirm vacancy and release",
  "空室を確認して解放"
 ],
 "예약 시간에 아무도 오지 않으면 얼마나 기다릴까요?": [
  "예약 시간에 아무도 오지 않으면 얼마나 기다릴까요?",
  "How long should a room stay booked if nobody arrives?",
  "予約した人が来なければ何分待ちますか？"
 ],
 "예약을 풀기 전 대기 시간": [
  "예약을 풀기 전 대기 시간",
  "Wait before releasing",
  "解除までの猶予時間"
 ],
 "오지 않음": [
  "오지 않음",
  "No-show",
  "無断不参加"
 ],
 "신호가 없어 현장 확인 필요": [
  "신호가 없어 현장 확인 필요",
  "Sensor unknown · Check on site",
  "センサー不明 · 現地確認"
 ],
 "빈방인지 확인 필요": [
  "빈방인지 확인 필요",
  "Check for no-show",
  "未入室の確認が必要"
 ],
 "알 수 없음": [
  "알 수 없음",
  "Unknown",
  "不明"
 ],
 "합성 단지 · 3개 동 · 100개 층 · 600실. 실제 예약·접근 권한과 연결되지 않은 모의 화면입니다. 이 탭의 상태는 새로고침하면 사라집니다.": [
  "합성 단지 · 3개 동 · 100개 층 · 600실. 실제 예약·접근 권한과 연결되지 않은 모의 화면입니다. 이 탭의 상태는 새로고침하면 사라집니다.",
  "Simulated campus with 3 buildings, 100 floors and 600 rooms. It is not connected to real bookings or access rights. Reloading clears this tab's changes.",
  "3棟、100フロア、600室の模擬キャンパスです。実際の予約や入退室権限とは連動しません。再読み込みするとこのタブの変更は消えます。"
 ],
 "내 예약 0건": [
  "내 예약 0건",
  "My bookings (0)",
  "自分の予約（0件）"
 ],
 "09:00 시작 가능 4실": [
  "09:00 시작 가능 4실",
  "09:00 · 4 rooms free",
  "09:00から 4室"
 ],
 "C동 1층": [
  "C동 1층",
  "Building C, 1F",
  "C棟 1階"
 ],
 "B동 1층": [
  "B동 1층",
  "Building B, 1F",
  "B棟 1階"
 ],
 "A동 1층": [
  "A동 1층",
  "Building A, 1F",
  "A棟 1階"
 ],
 "회의실 6개로 예약부터 체크인까지 해 보기": [
  "회의실 6개로 예약부터 체크인까지 해 보기",
  "Go from booking to check-in with six rooms",
  "6室で予約からチェックインまで試す"
 ],
 "합성 실험": [
  "합성 실험",
  "Synthetic scenario",
  "合成データ実験"
 ],
 "600실 예약표": [
  "600실 예약표",
  "600-room schedule",
  "600室の予約表"
 ],
 "3D 운영실": [
  "3D 운영실",
  "3D operations center",
  "3D管理室"
 ],
 "이용자 예약 체험 ↗": [
  "이용자 예약 체험 ↗",
  "Try booking a room ↗",
  "予約を体験 ↗"
 ],
 "빈 회의실을 언제 열까요?": [
  "빈 회의실을 언제 열까요?",
  "When should unused rooms be released?",
  "空いている会議室をいつ開放しますか？"
 ],
 "09:00–10:00 · 회의실 6개 · 합성 예약 데이터만 사용합니다.": [
  "09:00–10:00 · 회의실 6개 · 합성 예약 데이터만 사용합니다.",
  "09:00–10:00 · Six rooms · Synthetic bookings only",
  "09:00–10:00 · 会議室6室 · 合成予約データのみ"
 ],
 "예약 조건": [
  "예약 조건",
  "Booking conditions",
  "予約条件"
 ],
 "해제 유예 시간": [
  "해제 유예 시간",
  "Release grace period",
  "解放までの猶予時間"
 ],
 "B실 도착 지연": [
  "B실 도착 지연",
  "Late arrival in room B",
  "B室の到着遅れ"
 ],
 "C·D실 센서 장애": [
  "C·D실 센서 장애",
  "Sensor outage in C and D",
  "C・D室のセンサー障害"
 ],
 "정책별 재사용 시간": [
  "정책별 재사용 시간",
  "Time recovered by policy",
  "方針別の再利用時間"
 ],
 "회수 가치와 오해제 비용": [
  "회수 가치와 오해제 비용",
  "Recovered value and false-release costs",
  "再利用の価値と誤解除のコスト"
 ],
 "정책": [
  "정책",
  "Policy",
  "方針"
 ],
 "가치": [
  "가치",
  "Value",
  "価値"
 ],
 "비용": [
  "비용",
  "Cost",
  "コスト"
 ],
 "순점수": [
  "순점수",
  "Net score",
  "純スコア"
 ],
 "비용 가정 조정": [
  "비용 가정 조정",
  "Adjust cost assumptions",
  "コストの前提を調整"
 ],
 "회수 1실·분당 점수": [
  "회수 1실·분당 점수",
  "Points per recovered room-minute",
  "再利用1室・1分あたりの点数"
 ],
 "중단 시간 · 1인당 분": [
  "중단 시간 · 1인당 분",
  "Interruption in minutes per person",
  "中断時間（分／人）"
 ],
 "미배정 추가 · 1인당 분": [
  "미배정 추가 · 1인당 분",
  "Extra wait per unseated person (min)",
  "席がない場合の追加待機時間（分／人）"
 ],
 "오해제 허용 한도": [
  "오해제 허용 한도",
  "False-release limit",
  "誤解除の許容上限"
 ],
 "추천 적용": [
  "추천 적용",
  "Apply recommendation",
  "推奨設定を適用"
 ],
 "되돌리기": [
  "되돌리기",
  "Revert",
  "元に戻す"
 ],
 "추천 기준과 한계": [
  "추천 기준과 한계",
  "How recommendations work and their limits",
  "推奨基準と限界"
 ],
 "개방 좌석": [
  "개방 좌석",
  "Available seats",
  "開放席数"
 ],
 "보행 속도": [
  "보행 속도",
  "Walking speed",
  "歩行速度"
 ],
 "중앙 통로 폐쇄": [
  "중앙 통로 폐쇄",
  "Close central aisle",
  "中央通路を閉鎖"
 ],
 "평면도 실험": [
  "평면도 실험",
  "Floor plan simulator",
  "平面図シミュレーション"
 ],
 "연습 도면": [
  "연습 도면",
  "Sample plan",
  "練習用図面"
 ],
 "도면 지우기 · 기본 배치": [
  "도면 지우기 · 기본 배치",
  "Clear plan and restore default layout",
  "図面を消して標準配置に戻す"
 ],
 "PNG / JPEG · 이 탭에서만 처리합니다. 도면 교체나 새로고침 시 편집 내용이 사라집니다.": [
  "PNG / JPEG · 이 탭에서만 처리합니다. 도면 교체나 새로고침 시 편집 내용이 사라집니다.",
  "PNG / JPEG · Processed in this tab only. Replacing the plan or reloading discards edits.",
  "PNG / JPEG · このタブ内でのみ処理します。図面の差し替えや再読み込みで編集内容は失われます。"
 ],
 "기본 합성 배치": [
  "기본 합성 배치",
  "Default synthetic layout",
  "標準の架空レイアウト"
 ],
 "설정 JSON 저장": [
  "설정 JSON 저장",
  "Save settings as JSON",
  "設定をJSONで保存"
 ],
 "설정 JSON 불러오기": [
  "설정 JSON 불러오기",
  "Load JSON settings",
  "JSON設定を読み込む"
 ],
 "도면 이미지는 제외합니다. 좌표와 실험 조건이 포함되므로 파일을 안전하게 보관하세요. 같은 원본 도면에서 불러오면 현재 설정을 대체합니다.": [
  "도면 이미지는 제외합니다. 좌표와 실험 조건이 포함되므로 파일을 안전하게 보관하세요. 같은 원본 도면에서 불러오면 현재 설정을 대체합니다.",
  "The image is excluded. Store the file securely because it contains coordinates and scenario settings. Loading it on the original plan replaces current settings.",
  "図面画像は含まれません。座標と実験条件が含まれるため安全に保管してください。同じ元図面で読み込むと現在の設定が置き換わります。"
 ],
 "복원 전 설정 비교": [
  "복원 전 설정 비교",
  "Compare settings before restoring",
  "復元前に設定を比較"
 ],
 "항목": [
  "항목",
  "Setting",
  "項目"
 ],
 "현재": [
  "현재",
  "Current",
  "現在"
 ],
 "불러올 값": [
  "불러올 값",
  "Incoming value",
  "読込値"
 ],
 "적용하면 현재 편집 내용과 실행 취소 기록이 사라집니다.": [
  "적용하면 현재 편집 내용과 실행 취소 기록이 사라집니다.",
  "Applying clears current edits and undo history.",
  "適用すると現在の編集内容と取り消し履歴が失われます。"
 ],
 "취소": [
  "취소",
  "Cancel",
  "キャンセル"
 ],
 "적용": [
  "적용",
  "Apply",
  "適用"
 ],
 "① 축척 설정 ② 출입구·좌석·분기점 배치 ③ 통로 연결": [
  "① 축척 설정 ② 출입구·좌석·분기점 배치 ③ 통로 연결",
  "① Set scale ② Place doors, seats and junctions ③ Connect paths",
  "① 縮尺を設定 ② 出入口・座席・分岐点を配置 ③ 通路を接続"
 ],
 "축척 기준점": [
  "축척 기준점",
  "Scale reference point",
  "縮尺の基準点"
 ],
 "통로 분기점": [
  "통로 분기점",
  "Path junction",
  "通路の分岐点"
 ],
 "좌석": [
  "좌석",
  "Seat",
  "座席"
 ],
 "통로 연결 / 차단": [
  "통로 연결 / 차단",
  "Connect or block a path",
  "通路を接続／遮断"
 ],
 "기준 거리(m)": [
  "기준 거리(m)",
  "Reference distance (m)",
  "基準距離（m）"
 ],
 "실행 취소": [
  "실행 취소",
  "Undo",
  "取り消す"
 ],
 "파랑은 통로, 빨간 점선은 폐쇄, 황토색 점선은 축척입니다. 통로가 교차할 때는 공통 분기점을 찍으세요. 좌석과 출입구는 경유할 수 없습니다.": [
  "파랑은 통로, 빨간 점선은 폐쇄, 황토색 점선은 축척입니다. 통로가 교차할 때는 공통 분기점을 찍으세요. 좌석과 출입구는 경유할 수 없습니다.",
  "Blue shows paths, dashed red shows closures and dashed ochre marks the scale. Place a shared junction at crossings. Seats and doors are endpoints only.",
  "青は通路、赤の破線は閉鎖、黄土色の破線は縮尺です。交差点には共通の分岐点を置きます。座席と出入口は経由できません。"
 ],
 "합성 예약 6건의 사후 점검입니다. 미배정 → 오해제 → 센서 장애 → 미회수 순이며 같은 단계에서는 미배정 인원과 모의 비용이 큰 방부터 표시합니다.": [
  "합성 예약 6건의 사후 점검입니다. 미배정 → 오해제 → 센서 장애 → 미회수 순이며 같은 단계에서는 미배정 인원과 모의 비용이 큰 방부터 표시합니다.",
  "Review six synthetic bookings after the fact. Unseated teams come first, then false releases, sensor outages and missed opportunities. Ties favor more unseated people and higher simulated costs.",
  "合成予約6件の事後点検です。未割当、誤解除、センサー障害、未回収の順で、同順位では未割当人数と想定コストが大きい部屋を優先します。"
 ],
 "회의실별 정책 비교": [
  "회의실별 정책 비교",
  "Compare policies by room",
  "会議室別に方針を比較"
 ],
 "결과가 다른 방만": [
  "결과가 다른 방만",
  "Only rooms with different outcomes",
  "結果が異なる部屋のみ"
 ],
 "정책과 센서 판정 방식": [
  "정책과 센서 판정 방식",
  "Policies and sensor logic",
  "方針とセンサーの判定方法"
 ],
 "예약 유지": [
  "예약 유지",
  "Keep booking",
  "予約維持"
 ],
 "시간 기준": [
  "시간 기준",
  "Time-based",
  "時間基準"
 ],
 "장애 시 보류": [
  "장애 시 보류",
  "Hold on outage",
  "障害時は保留"
 ],
 "오해제": [
  "오해제",
  "False release",
  "誤解除"
 ],
 "미배정": [
  "미배정",
  "Unseated",
  "未割当"
 ],
 "회수": [
  "회수",
  "Recovered",
  "回収"
 ],
 "유예": [
  "유예",
  "Grace period",
  "猶予"
 ],
 "보행": [
  "보행",
  "Walking",
  "歩行"
 ],
 "중단": [
  "중단",
  "Interruption",
  "中断"
 ],
 "순효과": [
  "순효과",
  "Net impact",
  "純効果"
 ],
 "센서 장애": [
  "센서 장애",
  "Sensor outage",
  "センサー障害"
 ],
 "오해제 비용": [
  "오해제 비용",
  "False-release cost",
  "誤解除コスト"
 ],
 "재사용": [
  "재사용",
  "Reuse",
  "再利用"
 ],
 "미회수": [
  "미회수",
  "Unrecovered",
  "未回収"
 ],
 "추천과 일치": [
  "추천과 일치",
  "Recommendation active",
  "推奨設定と一致"
 ],
 "현재 조건에서 점검할 이상이 없습니다.": [
  "현재 조건에서 점검할 이상이 없습니다.",
  "No issues to review under these conditions.",
  "現在の条件で点検が必要な異常はありません。"
 ],
 "A실 출입구": [
  "A실 출입구",
  "Room A entrance",
  "A室の出入口"
 ],
 "B실 출입구": [
  "B실 출입구",
  "Room B entrance",
  "B室の出入口"
 ],
 "C실 출입구": [
  "C실 출입구",
  "Room C entrance",
  "C室の出入口"
 ],
 "D실 출입구": [
  "D실 출입구",
  "Room D entrance",
  "D室の出入口"
 ],
 "E실 출입구": [
  "E실 출입구",
  "Room E entrance",
  "E室の出入口"
 ],
 "F실 출입구": [
  "F실 출입구",
  "Room F entrance",
  "F室の出入口"
 ],
 "0건": [
  "0건",
  "0 cases",
  "0件"
 ],
 "1건": [
  "1건",
  "1 case",
  "1件"
 ],
 "2건": [
  "2건",
  "2 cases",
  "2件"
 ],
 "3건": [
  "3건",
  "3 cases",
  "3件"
 ],
 "4건": [
  "4건",
  "4 cases",
  "4件"
 ],
 "5건": [
  "5건",
  "5 cases",
  "5件"
 ],
 "6건": [
  "6건",
  "6 cases",
  "6件"
 ],
 "오늘의 회의실 · Aetherion": [
  "오늘의 회의실 · Aetherion",
  "Today's meeting rooms · Aetherion",
  "今日の会議室 · Aetherion"
 ],
 "회의실 600개 검색 · Search 600 meeting rooms": [
  "회의실 600개 검색 · Search 600 meeting rooms",
  "Search 600 meeting rooms",
  "会議室600室を検索"
 ],
 "관리자 보기": [
  "관리자 보기",
  "Admin view",
  "管理者画面"
 ],
 "오늘의 회의실": [
  "오늘의 회의실",
  "Today's meeting rooms",
  "今日の会議室"
 ],
 "오늘 · 가상 시각": [
  "오늘 · 가상 시각",
  "Today · Simulated time",
  "今日 · 仮想時刻"
 ],
 "+5분": [
  "+5분",
  "+5 min",
  "+5分"
 ],
 "+15분": [
  "+15분",
  "+15 min",
  "+15分"
 ],
 "초기화": [
  "초기화",
  "Reset",
  "リセット"
 ],
 "회의실 운영 정책 실험": [
  "회의실 운영 정책 실험",
  "Explore room policies",
  "会議室運用方針の実験"
 ],
 "합성 예약 · 가상 센서 · 09:00–18:00": [
  "합성 예약 · 가상 센서 · 09:00–18:00",
  "Synthetic bookings · Virtual sensors · 09:00–18:00",
  "合成予約 · 仮想センサー · 09:00–18:00"
 ],
 "이 탭 안에서만 동작합니다. 새로고침하면 기록이 초기화됩니다.": [
  "이 탭 안에서만 동작합니다. 새로고침하면 기록이 초기화됩니다.",
  "Changes stay in this tab. Reloading clears the history.",
  "このタブ内でのみ動作します。再読み込みで履歴は消えます。"
 ],
 "빈 회의실 확인": [
  "빈 회의실 확인",
  "Verify vacancy",
  "空室を確認"
 ],
 "돌아가기": [
  "돌아가기",
  "Back",
  "戻る"
 ],
 "빈 방 확인 후 해제": [
  "빈 방 확인 후 해제",
  "Confirm vacancy and release",
  "空室を確認して解放"
 ],
 "합성 데이터 · 가상 시각": [
  "합성 데이터 · 가상 시각",
  "Synthetic data · Simulated time",
  "合成データ · 仮想時刻"
 ],
 "역할별 모의 화면 · 실제 접근권한 검증 및 예약·장치 연동 없음 · 합성 예약 · 가상 센서 · 09:00–18:00": [
  "역할별 모의 화면 · 실제 접근권한 검증 및 예약·장치 연동 없음 · 합성 예약 · 가상 센서 · 09:00–18:00",
  "Simulated roles · No access checks or connections to booking systems or devices · Synthetic bookings · Virtual sensors · 09:00–18:00",
  "役割別の模擬画面 · 実際の権限確認や予約・機器連携なし · 合成予約 · 仮想センサー · 09:00–18:00"
 ],
 "회의실 찾기 · Aetherion": [
  "회의실 찾기 · Aetherion",
  "Find a meeting room · Aetherion",
  "会議室を探す · Aetherion"
 ],
 "회의실 찾기": [
  "회의실 찾기",
  "Find a meeting room",
  "会議室を探す"
 ],
 "합성 단지 · 3개 동 · 100개 층 · 600실": [
  "합성 단지 · 3개 동 · 100개 층 · 600실",
  "Simulated campus · 3 buildings · 100 floors · 600 rooms",
  "仮想キャンパス · 3棟 · 計100フロア · 600室"
 ],
 "오늘 09:00": [
  "오늘 09:00",
  "Today 09:00",
  "今日 09:00"
 ],
 "회의실 번호 또는 이름": [
  "회의실 번호 또는 이름",
  "Room number or name",
  "会議室番号または名前"
 ],
 "C-4806 또는 별": [
  "C-4806 또는 별",
  "C-4806 or Star",
  "C-4806 または星"
 ],
 "시작": [
  "시작",
  "Start",
  "開始"
 ],
 "이용 시간": [
  "이용 시간",
  "Duration",
  "利用時間"
 ],
 "인원": [
  "인원",
  "People",
  "人数"
 ],
 "동 · 층 · 설비": [
  "동 · 층 · 설비",
  "Building, floor and equipment",
  "建物・階・設備"
 ],
 "건물": [
  "건물",
  "Building",
  "建物"
 ],
 "전체 동": [
  "전체 동",
  "All buildings",
  "全棟"
 ],
 "층": [
  "층",
  "Floor",
  "階"
 ],
 "설비": [
  "설비",
  "Equipment",
  "設備"
 ],
 "전체": [
  "전체",
  "All",
  "すべて"
 ],
 "화상": [
  "화상",
  "Video conferencing",
  "ビデオ会議"
 ],
 "화면": [
  "화면",
  "Display",
  "モニター"
 ],
 "보드": [
  "보드",
  "Whiteboard",
  "ホワイトボード"
 ],
 "조건 초기화": [
  "조건 초기화",
  "Reset filters",
  "条件をリセット"
 ],
 "빈 방만": [
  "빈 방만",
  "Available only",
  "空室のみ"
 ],
 "동별 예약 가능 회의실 수와 조건 일치 총수": [
  "동별 예약 가능 회의실 수와 조건 일치 총수",
  "Available rooms and total matches by building",
  "棟別の空室数と条件一致総数"
 ],
 "층별 회의실 지도": [
  "층별 회의실 지도",
  "Room map by floor",
  "フロア別会議室マップ"
 ],
 "이전 층": [
  "이전 층",
  "Previous floor",
  "下の階"
 ],
 "살펴볼 층": [
  "살펴볼 층",
  "Floor to view",
  "表示する階"
 ],
 "다음 층": [
  "다음 층",
  "Next floor",
  "上の階"
 ],
 "시작 시각별 가능 수 · 눌러서 변경": [
  "시작 시각별 가능 수 · 눌러서 변경",
  "Availability by start time · Tap to change",
  "開始時刻別の空室数 · タップして変更"
 ],
 "다음 8실 보기": [
  "다음 8실 보기",
  "Next 8 rooms",
  "次の8室を表示"
 ],
 "6실 데모": [
  "6실 데모",
  "6-room demo",
  "6室のデモ"
 ],
 "실제 예약·접근 권한과 연결되지 않은 모의 화면입니다. 이 탭의 상태는 새로고침하면 사라집니다.": [
  "실제 예약·접근 권한과 연결되지 않은 모의 화면입니다. 이 탭의 상태는 새로고침하면 사라집니다.",
  "Simulation only. No connection to real bookings or access controls. Reloading clears this tab's changes.",
  "実際の予約や入退室権限とは連動しない模擬画面です。再読み込みでこのタブの状態は消えます。"
 ],
 "닫기": [
  "닫기",
  "Close",
  "閉じる"
 ],
 "예약 확정": [
  "예약 확정",
  "Confirm booking",
  "予約を確定"
 ],
 "동일 유예 시간의 정책별 모의 점수": [
  "동일 유예 시간의 정책별 모의 점수",
  "Simulated scores with equal grace periods",
  "同一猶予時間の模擬スコア"
 ],
 "1인·분을 1점으로 환산합니다. 오해제된 팀 전원의 중단 시간에 배정자의 보행 시간과 미배정자의 추가 대기 시간을 더합니다. 순점수는 가치에서 비용을 뺀 값입니다. 실측 비용이 아니며 아래 회수 시간 추천과 저장 설정에는 반영되지 않습니다.": [
  "1인·분을 1점으로 환산합니다. 오해제된 팀 전원의 중단 시간에 배정자의 보행 시간과 미배정자의 추가 대기 시간을 더합니다. 순점수는 가치에서 비용을 뺀 값입니다. 실측 비용이 아니며 아래 회수 시간 추천과 저장 설정에는 반영되지 않습니다.",
  "One point per person-minute. Costs sum interruptions for everyone displaced, walking for those seated and extra waiting for the rest. Net score equals value minus cost. Estimates do not affect recommendations or saved settings.",
  "1人・分を1点とし、誤解除された全員の中断時間、着席者の歩行時間、未割当の人の追加待機時間を合算します。純スコアは価値からコストを引いた値です。実測値ではなく推奨や保存設定には反映されません。"
 ],
 "합성 예약 6건의 도착 결과를 알고 비교한 실험입니다. 유예 5~25분과 세 정책 중 한도 안에서 재사용 시간이 가장 긴 조합을 찾습니다. 동률이면 오해제와 이동 인원이 적은 순이며, 그래도 같으면 장애 시 보류를 우선합니다. 좌석과 이동 거리는 적용 후 확인하세요.": [
  "합성 예약 6건의 도착 결과를 알고 비교한 실험입니다. 유예 5~25분과 세 정책 중 한도 안에서 재사용 시간이 가장 긴 조합을 찾습니다. 동률이면 오해제와 이동 인원이 적은 순이며, 그래도 같으면 장애 시 보류를 우선합니다. 좌석과 이동 거리는 적용 후 확인하세요.",
  "Using six known synthetic arrivals, compare three policies with 5–25 minutes of grace to maximize reuse within the limit. Ties favor fewer false releases, then fewer people displaced, then holding on outage. Apply to see seats and distances.",
  "合成予約6件の到着結果を使い、3方針と5～25分の猶予から上限内で再利用時間が最長の組み合わせを選びます。同点では誤解除、移動人数の少ない順に優先し、さらに同じなら障害時保留を選びます。適用後に座席と移動距離を確認してください。"
 ],
 "로컬 도면 열기": [
  "로컬 도면 열기",
  "Open local plan",
  "端末の図面を開く"
 ],
 "① 축척 설정": [
  "① 축척 설정",
  "① Set scale",
  "① 縮尺設定"
 ],
 "② 출입구·좌석·분기점 배치": [
  "② 출입구·좌석·분기점 배치",
  "② Place doors, seats and junctions",
  "② 出入口・座席・分岐点を配置"
 ],
 "③ 통로 연결": [
  "③ 통로 연결",
  "③ Connect paths",
  "③ 通路を接続"
 ],
 "배치 도구": [
  "배치 도구",
  "Layout tools",
  "配置ツール"
 ],
 "도면 편집 및 이동 경로": [
  "도면 편집 및 이동 경로",
  "Plan editor and walking routes",
  "図面編集と移動経路"
 ],
 "회의실별 회수 시간과 순점수": [
  "회의실별 회수 시간과 순점수",
  "Recovered time and net score by room",
  "会議室別の回収時間と純スコア"
 ],
 "방별 순점수는 회수 가치에서 중단·보행·미배정 비용을 뺀 값입니다. 비용은 이동 전 회의실에 귀속합니다. 같은 자리를 여러 팀이 신청하면 배정 순서에 따라 비용이 달라질 수 있습니다.": [
  "방별 순점수는 회수 가치에서 중단·보행·미배정 비용을 뺀 값입니다. 비용은 이동 전 회의실에 귀속합니다. 같은 자리를 여러 팀이 신청하면 배정 순서에 따라 비용이 달라질 수 있습니다.",
  "Room score is recovered value less interruption, walking and unseated costs. Costs belong to the original room. Assignment order matters when teams compete for seats.",
  "純スコアは回収価値から中断・歩行・未割当コストを引いた値です。移動元の部屋に計上し、席が競合すると割当順で変わります。"
 ],
 "해제 즉시 대기 팀이 입실한다고 가정합니다. 노쇼 방의 남은 시간만 재사용으로 인정하며, 참석 예정인 팀의 방을 열면 오해제입니다. 이동 시간은 합성 도면에서 각 출입구부터 좌석까지 통로 거리의 합을 보행 속도로 나눈 값입니다. 기본 배치에서는 먼저 도착한 팀부터 같은 줄에 배정하며 미배정자는 합계에서 제외합니다.": [
  "해제 즉시 대기 팀이 입실한다고 가정합니다. 노쇼 방의 남은 시간만 재사용으로 인정하며, 참석 예정인 팀의 방을 열면 오해제입니다. 이동 시간은 합성 도면에서 각 출입구부터 좌석까지 통로 거리의 합을 보행 속도로 나눈 값입니다. 기본 배치에서는 먼저 도착한 팀부터 같은 줄에 배정하며 미배정자는 합계에서 제외합니다.",
  "A waiting team enters immediately. Only remaining no-show time counts as reuse. Releasing a room whose team arrives is a false release. Travel time is total door-to-seat path length on the synthetic plan divided by speed. Default seating assigns one row per team in arrival order and excludes unseated people from travel totals.",
  "解放直後に待機チームが入室すると仮定します。無断不参加の残り時間のみ再利用とし、来室するチームの部屋を解放すると誤解除です。移動時間は仮想図面の出入口から席までの通路距離の合計を歩行速度で割ります。標準配置では到着順にチームごとに同じ列に割り当て、未割当の人は合計から除きます。"
 ],
 "예약 유지는 항상 방을 보존합니다. 시간 기준은 유예 종료 시 감지 기록이 없으면 장애 중에도 해제합니다. 장애 시 보류는 센서가 정상인 방만 판정합니다. 판정 시각에 도착하면 참석으로 처리합니다.": [
  "예약 유지는 항상 방을 보존합니다. 시간 기준은 유예 종료 시 감지 기록이 없으면 장애 중에도 해제합니다. 장애 시 보류는 센서가 정상인 방만 판정합니다. 판정 시각에 도착하면 참석으로 처리합니다.",
  "Keep booking always retains the room. Time-based release frees it if no presence was detected by the deadline, even during outages. Hold on outage checks only working sensors. Arrival at the deadline counts as attendance.",
  "予約維持は常に部屋を確保します。時間基準では猶予終了時に検知記録がなければ障害中でも解放します。障害時保留は正常なセンサーの部屋だけを判定します。判定時刻の到着は出席扱いです。"
 ],
 "명 · 오해제 비용": [
  "명 · 오해제 비용",
  "people · False-release cost",
  "人 · 誤解除コスト"
 ],
 "점": [
  "점",
  "pts",
  "点"
 ],
 "점 (": [
  "점 (",
  "pts (",
  "点（"
 ],
 "점)": [
  "점)",
  "pts)",
  "点）"
 ],
 "우선 점검": [
  "우선 점검",
  "Priority review",
  "優先点検"
 ],
 "실": [
  "실",
  "rooms",
  "室"
 ],
 "명": [
  "명",
  "people",
  "人"
 ],
 "분": [
  "분",
  "min",
  "分"
 ],
 "전체 6실 예상 · 회수": [
  "전체 6실 예상 · 회수",
  "All 6 rooms · Recovery",
  "全6室の予測 · 回収"
 ],
 "실·분 / 오해제": [
  "실·분 / 오해제",
  "room-min / False releases",
  "室・分／誤解除"
 ],
 "건": [
  "건",
  "cases",
  "件"
 ],
 "대체 좌석과 접근 경로를 먼저 확인하세요.": [
  "대체 좌석과 접근 경로를 먼저 확인하세요.",
  "Check alternative seats and access routes first.",
  "まず代替席と経路を確認してください。"
 ],
 "(C·D실 동시 복구 가정)": [
  "(C·D실 동시 복구 가정)",
  "(Assuming C and D recover together)",
  "(C・D室の同時復旧を想定)"
 ],
 "분 · 합성 6실": [
  "분 · 합성 6실",
  "min · 6 simulated rooms",
  "分 · 仮想6室"
 ],
 "공간": [
  "공간",
  "Space",
  "空間"
 ],
 "선택됨": [
  "선택됨",
  "Selected",
  "選択中"
 ],
 "장애": [
  "장애",
  "Outage",
  "障害"
 ],
 "유지": [
  "유지",
  "Keep",
  "維持"
 ],
 "정책에 따라 판정이 달라지는 방": [
  "정책에 따라 판정이 달라지는 방",
  "Rooms with differing decisions",
  "方針で判定が変わる部屋"
 ],
 "모든 정책에서 판정이 같습니다.": [
  "모든 정책에서 판정이 같습니다.",
  "All policies give the same outcome.",
  "全方針で判定が同じです。"
 ],
 "분 · 모의 점수 · 예약 유지 기준 0점": [
  "분 · 모의 점수 · 예약 유지 기준 0점",
  "min · Simulated points · Keeping bookings scores zero",
  "分 · 模擬スコア · 予約維持は0点"
 ],
 "회수 시간 없음 · 손익분기 산정 불가": [
  "회수 시간 없음 · 손익분기 산정 불가",
  "No recovery · Break-even undefined",
  "回収時間なし · 損益分岐点は算出不可"
 ],
 "손익분기 약": [
  "손익분기 약",
  "Break-even ≈",
  "損益分岐点 約"
 ],
 "점/실·분": [
  "점/실·분",
  "pts/room-min",
  "点／室・分"
 ],
 "오해제 한도": [
  "오해제 한도",
  "False-release limit",
  "誤解除上限"
 ],
 "건 초과 · 점수와 무관하게 제외": [
  "건 초과 · 점수와 무관하게 제외",
  "over limit · Excluded regardless of score",
  "件超過 · 点数にかかわらず除外"
 ],
 "선택 가능한 손익분기 점수 없음": [
  "선택 가능한 손익분기 점수 없음",
  "No available rate covers costs",
  "費用を補える選択肢なし"
 ],
 "한도 충족 · 비용을 충당하는 최소 선택값": [
  "한도 충족 · 비용을 충당하는 최소 선택값",
  "Within limit · Lowest rate covering costs",
  "上限内 · 費用を補える最低選択値"
 ],
 "점/실·분 · 현재": [
  "점/실·분 · 현재",
  "pts/room-min · Current result",
  "点／室・分 · 現在"
 ],
 "손실": [
  "손실",
  "Loss",
  "損失"
 ],
 "손익 균형": [
  "손익 균형",
  "Break-even",
  "収支均衡"
 ],
 "이익": [
  "이익",
  "Gain",
  "利益"
 ],
 "현재 선택": [
  "현재 선택",
  "Current selection",
  "現在の選択"
 ],
 "실·분 회수 / 오해제": [
  "실·분 회수 / 오해제",
  "room-min recovered / False releases",
  "室・分回収／誤解除"
 ],
 "명 영향. 비용은 중단": [
  "명 영향. 비용은 중단",
  "people affected. Interruption cost",
  "人に影響。中断コスト"
 ],
 "점, 보행": [
  "점, 보행",
  "pts, walking",
  "点、歩行"
 ],
 "점, 미배정": [
  "점, 미배정",
  "pts, unseated",
  "点、未割当"
 ],
 "점입니다.": [
  "점입니다.",
  "pts.",
  "点です。"
 ],
 "예약 유지 · 한도 내 회수 불가": [
  "예약 유지 · 한도 내 회수 불가",
  "Keep booking · No recovery within limit",
  "予約維持 · 上限内で回収不可"
 ],
 "분 · 오해제": [
  "분 · 오해제",
  "min · False releases",
  "分 · 誤解除"
 ],
 "실,": [
  "실,",
  "rooms,",
  "室、"
 ],
 "명 이동 대상)": [
  "명 이동 대상)",
  "people displaced)",
  "人が移動対象）"
 ],
 "석": [
  "석",
  "seats",
  "席"
 ],
 "건 · 이동": [
  "건 · 이동",
  "cases · Travel",
  "件 · 移動"
 ],
 "분 · 미배정": [
  "분 · 미배정",
  "min · Unseated",
  "分 · 未割当"
 ],
 "판정": [
  "판정",
  "Decision",
  "判定"
 ],
 "노쇼": [
  "노쇼",
  "No-show",
  "無断不参加"
 ],
 "분 후 도착": [
  "분 후 도착",
  "min after start",
  "分後に到着"
 ],
 "참석 감지": [
  "참석 감지",
  "Presence detected",
  "出席を検知"
 ],
 "감지 없음": [
  "감지 없음",
  "No detection",
  "検知なし"
 ],
 "오해제된 방은": [
  "오해제된 방은",
  "Falsely released rooms",
  "誤解除された部屋は"
 ],
 "입니다.": [
  "입니다.",
  ".",
  "です。"
 ],
 "명이 이동 대상입니다.": [
  "명이 이동 대상입니다.",
  "people need to move.",
  "人が移動対象です。"
 ],
 "오해제된 방이 없습니다.": [
  "오해제된 방이 없습니다.",
  "No rooms were falsely released.",
  "誤解除された部屋はありません。"
 ],
 "환기가 필요해요": [
  "환기가 필요해요",
  "Please ventilate",
  "換気してほしい"
 ],
 "너무 더워요": [
  "너무 더워요",
  "Too hot",
  "暑すぎる"
 ],
 "너무 추워요": [
  "너무 추워요",
  "Too cold",
  "寒すぎる"
 ],
 "먼지가 느껴져요": [
  "먼지가 느껴져요",
  "Feels dusty",
  "ほこりっぽい"
 ],
 "비어 있음": [
  "비어 있음",
  "Vacant",
  "空室"
 ],
 "재실": [
  "재실",
  "Occupied",
  "在室"
 ],
 "미상": [
  "미상",
  "Unknown",
  "不明"
 ],
 "전체 개방": [
  "전체 개방",
  "All paths open",
  "全通路開放"
 ],
 "로비 북쪽 통로 폐쇄": [
  "로비 북쪽 통로 폐쇄",
  "North lobby path closed",
  "ロビー北通路閉鎖"
 ],
 "북쪽 통로와 A실 입구 폐쇄": [
  "북쪽 통로와 A실 입구 폐쇄",
  "North path and room A entrance closed",
  "北通路とA室入口閉鎖"
 ],
 "인실": [
  "인실",
  "seats",
  "人用"
 ],
 "입구 차단 · 길 안내에서 대체 좌석 확인": [
  "입구 차단 · 길 안내에서 대체 좌석 확인",
  "Entrance blocked · See directions for alternative seats",
  "入口閉鎖 · 経路案内で代替席を確認"
 ],
 "북쪽 통로 폐쇄 · 73 m 우회": [
  "북쪽 통로 폐쇄 · 73 m 우회",
  "North path closed · 73 m detour",
  "北通路閉鎖 · 73 m迂回"
 ],
 "합성 공기질": [
  "합성 공기질",
  "Simulated air quality",
  "模擬空気質"
 ],
 "오늘 빈 시간": [
  "오늘 빈 시간",
  "Today's openings",
  "今日の空き時間"
 ],
 "남은 시간 없음": [
  "남은 시간 없음",
  "No time left",
  "残り時間なし"
 ],
 "내 예약과 겹침": [
  "내 예약과 겹침",
  "Overlaps your booking",
  "自分の予約と重複"
 ],
 "예약 중복": [
  "예약 중복",
  "Booking conflict",
  "予約重複"
 ],
 "추천 시간 · 선택 후 예약하세요": [
  "추천 시간 · 선택 후 예약하세요",
  "Suggested times · Choose one to book",
  "おすすめ時間 · 選択して予約"
 ],
 "오늘 선택한 조건으로 가능한 대체 시간이 없습니다.": [
  "오늘 선택한 조건으로 가능한 대체 시간이 없습니다.",
  "No alternative times match today's criteria.",
  "今日の条件に合う代替時間はありません。"
 ],
 "조건 불일치": [
  "조건 불일치",
  "Doesn't match",
  "条件外"
 ],
 "예약": [
  "예약",
  "Book",
  "予約"
 ],
 "길 안내": [
  "길 안내",
  "Directions",
  "経路案内"
 ],
 "의견": [
  "의견",
  "Feedback",
  "ご意見"
 ],
 "추천 회의실": [
  "추천 회의실",
  "Suggested room",
  "おすすめの会議室"
 ],
 "예약 가능한 방 중 남는 좌석이 가장 적습니다. 여유": [
  "예약 가능한 방 중 남는 좌석이 가장 적습니다. 여유",
  "Fewest spare seats among available rooms. Spare seats",
  "空室の中で余り席が最少です。空き"
 ],
 "선택한 시간과 조건에 예약 가능한 방이 없습니다.": [
  "선택한 시간과 조건에 예약 가능한 방이 없습니다.",
  "No rooms match the selected time and criteria.",
  "指定の日時と条件に合う空室がありません。"
 ],
 "필수 설비": [
  "필수 설비",
  "Required equipment",
  "必須設備"
 ],
 "체크인": [
  "체크인",
  "Check in",
  "チェックイン"
 ],
 "시작 시각부터 체크인 가능": [
  "시작 시각부터 체크인 가능",
  "Check in from the start time",
  "開始時刻からチェックイン可能"
 ],
 "15분 연장": [
  "15분 연장",
  "Extend 15 min",
  "15分延長"
 ],
 "퇴실": [
  "퇴실",
  "Check out",
  "退室"
 ],
 "아직 예약이 없습니다.": [
  "아직 예약이 없습니다.",
  "No bookings yet.",
  "まだ予約がありません。"
 ],
 "출발": [
  "출발",
  "Start",
  "出発"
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
 "서": [
  "서",
  "West",
  "西"
 ],
 "동": [
  "동",
  "East",
  "東"
 ],
 "2층 · 위쪽이 북쪽": [
  "2층 · 위쪽이 북쪽",
  "Level 2 · North is up",
  "2階 · 上が北"
 ],
 "로비에서 목적지까지 경로": [
  "로비에서 목적지까지 경로",
  "Route from lobby to destination",
  "ロビーから目的地までの経路"
 ],
 "초록 실선은 이동 경로, 빨간 점선은 폐쇄 구간입니다.": [
  "초록 실선은 이동 경로, 빨간 점선은 폐쇄 구간입니다.",
  "Solid green marks your route. Dashed red marks closures.",
  "緑の実線は移動経路、赤の破線は閉鎖区間です。"
 ],
 "통로 모의 상황": [
  "통로 모의 상황",
  "Simulated path conditions",
  "通路の模擬状況"
 ],
 "로비 →": [
  "로비 →",
  "Lobby →",
  "ロビー →"
 ],
 "입구 차단": [
  "입구 차단",
  "Entrance blocked",
  "入口閉鎖"
 ],
 "명에게 대체 좌석을 안내합니다. 기존 예약은 유지되며 좌석은 확보되지 않습니다.": [
  "명에게 대체 좌석을 안내합니다. 기존 예약은 유지되며 좌석은 확보되지 않습니다.",
  "people directed to alternative seats. Your booking stays active. Seats are not guaranteed.",
  "人に代替席をご案内します。予約は維持されますが座席は確保されません。"
 ],
 "대체 좌석은 4석입니다. 인원이 많아 다른 회의실이 필요합니다.": [
  "대체 좌석은 4석입니다. 인원이 많아 다른 회의실이 필요합니다.",
  "Only four alternative seats are available. Your group needs another room.",
  "代替席は4席のみです。人数が多いため別の会議室が必要です。"
 ],
 "내 예약": [
  "내 예약",
  "My bookings",
  "自分の予約"
 ],
 "다른 방 찾기": [
  "다른 방 찾기",
  "Find another room",
  "別の部屋を探す"
 ],
 "처리 완료": [
  "처리 완료",
  "Resolved",
  "対応済み"
 ],
 "접수": [
  "접수",
  "Received",
  "受付済み"
 ],
 "처리 시작": [
  "처리 시작",
  "Start work",
  "対応開始"
 ],
 "접수된 의견이 없습니다.": [
  "접수된 의견이 없습니다.",
  "No feedback yet.",
  "ご意見はまだありません。"
 ],
 "쾌적성 의견": [
  "쾌적성 의견",
  "Comfort feedback",
  "快適性に関するご意見"
 ],
 "의견 접수": [
  "의견 접수",
  "Submit feedback",
  "意見を送る"
 ],
 "노쇼 유예": [
  "노쇼 유예",
  "No-show grace period",
  "未入室の猶予時間"
 ],
 "통로 관리": [
  "통로 관리",
  "Path management",
  "通路管理"
 ],
 "예약과 재실 신호는 독립적입니다. 유예 후 빈 방을 직접 확인한 경우에만 해제하세요.": [
  "예약과 재실 신호는 독립적입니다. 유예 후 빈 방을 직접 확인한 경우에만 해제하세요.",
  "Booking and occupancy signals are independent. Release only after the grace period and an in-person vacancy check.",
  "予約と在室信号は独立しています。猶予後に現地で空室を確認してから解放してください。"
 ],
 "현재 예약 없음": [
  "현재 예약 없음",
  "No current booking",
  "現在の予約なし"
 ],
 "예정": [
  "예정",
  "Upcoming",
  "予定"
 ],
 "재실 신호": [
  "재실 신호",
  "Occupancy signal",
  "在室信号"
 ],
 "노쇼 확인 필요": [
  "노쇼 확인 필요",
  "Check for no-show",
  "未入室の確認が必要"
 ],
 "예약 해제 검토": [
  "예약 해제 검토",
  "Review release",
  "予約解除を検討"
 ],
 "이용자 보기": [
  "이용자 보기",
  "User view",
  "利用者画面"
 ],
 "운영 현황": [
  "운영 현황",
  "Operations overview",
  "運用状況"
 ],
 "의견 처리": [
  "의견 처리",
  "Manage feedback",
  "意見対応"
 ],
 "이력": [
  "이력",
  "History",
  "履歴"
 ],
 "방 찾기": [
  "방 찾기",
  "Find a room",
  "部屋を探す"
 ],
 "쾌적성": [
  "쾌적성",
  "Comfort",
  "快適性"
 ],
 "기록이 없습니다.": [
  "기록이 없습니다.",
  "No records.",
  "記録なし。"
 ],
 "실 신호": [
  "실 신호",
  "room signal",
  "室の信号"
 ],
 "선택 · 예약 버튼으로 확정하세요.": [
  "선택 · 예약 버튼으로 확정하세요.",
  "selected · Tap Book to confirm.",
  "を選択 · 予約ボタンで確定してください。"
 ],
 "완료": [
  "완료",
  "Done",
  "完了"
 ],
 "처리 중": [
  "처리 중",
  "In progress",
  "対応中"
 ],
 "미체크인": [
  "미체크인",
  "Not checked in",
  "未チェックイン"
 ],
 "분. 현장에서 빈 방임을 확인했나요?": [
  "분. 현장에서 빈 방임을 확인했나요?",
  "min. Have you verified the room is empty in person?",
  "分。現地で空室を確認しましたか？"
 ],
 "확인 해제": [
  "확인 해제",
  "Release after verification",
  "確認後に解放"
 ],
 "여울": [
  "여울",
  "Brook",
  "せせらぎ"
 ],
 "화면 · 화상": [
  "화면 · 화상",
  "Display · Video",
  "モニター · ビデオ会議"
 ],
 "숲": [
  "숲",
  "Forest",
  "森"
 ],
 "화면 · 보드": [
  "화면 · 보드",
  "Display · Whiteboard",
  "モニター · ホワイトボード"
 ],
 "마루": [
  "마루",
  "Summit",
  "頂"
 ],
 "화면 · 화상 · 보드": [
  "화면 · 화상 · 보드",
  "Display · Video · Whiteboard",
  "モニター · ビデオ会議 · ホワイトボード"
 ],
 "뜰": [
  "뜰",
  "Garden",
  "庭"
 ],
 "달": [
  "달",
  "Moon",
  "月"
 ],
 "별": [
  "별",
  "Star",
  "星"
 ],
 "시간·인원 확인": [
  "시간·인원 확인",
  "Check time and group size",
  "時間と人数を確認"
 ],
 "센서 미상 · 현장 확인": [
  "센서 미상 · 현장 확인",
  "Sensor unknown · Check on site",
  "センサー不明 · 現地確認"
 ],
 "예약 없이 재실": [
  "예약 없이 재실",
  "Occupied without booking",
  "予約なしで在室"
 ],
 "예약 없음": [
  "예약 없음",
  "No booking",
  "予約なし"
 ],
 "정상 이용": [
  "정상 이용",
  "In use as booked",
  "正常利用"
 ],
 "체크인 · 재실 불일치": [
  "체크인 · 재실 불일치",
  "Check-in and presence disagree",
  "チェックインと在室が不一致"
 ],
 "재실 · 체크인 누락": [
  "재실 · 체크인 누락",
  "Occupied without check-in",
  "在室・未チェックイン"
 ],
 "유예 중": [
  "유예 중",
  "Within grace period",
  "猶予期間中"
 ],
 "예약 완료": [
  "예약 완료",
  "Booked",
  "予約完了"
 ],
 "시간 종료": [
  "시간 종료",
  "Time expired",
  "時間終了"
 ],
 "실 예약 시간 종료": [
  "실 예약 시간 종료",
  "booking ended",
  "室の予約時間終了"
 ],
 "종료된 예약입니다": [
  "종료된 예약입니다",
  "This booking has ended",
  "終了した予約です"
 ],
 "해제 조건 미충족": [
  "해제 조건 미충족",
  "Release criteria not met",
  "解除条件未達"
 ],
 "노쇼 해제": [
  "노쇼 해제",
  "Released after no-show",
  "未入室で解除"
 ],
 "내 예약만 변경 가능합니다": [
  "내 예약만 변경 가능합니다",
  "You can change only your own bookings",
  "自分の予約のみ変更可能です"
 ],
 "예약 시간에 이용하세요": [
  "예약 시간에 이용하세요",
  "Use during your booking",
  "予約時間内にご利用ください"
 ],
 "연장 불가 · 다음 예약 충돌 또는 운영 종료": [
  "연장 불가 · 다음 예약 충돌 또는 운영 종료",
  "Cannot extend · Next booking or closing time",
  "延長不可 · 次の予約と重複または利用時間外"
 ],
 "현재 상태에서 변경할 수 없습니다": [
  "현재 상태에서 변경할 수 없습니다",
  "Changes unavailable in this state",
  "現在の状態では変更できません"
 ],
 "통행 불가": [
  "통행 불가",
  "Inaccessible",
  "通行不可"
 ],
 "폐쇄": [
  "폐쇄",
  "Closed",
  "閉鎖"
 ],
 "번 좌석": [
  "번 좌석",
  "seat",
  "番席"
 ],
 "초": [
  "초",
  "sec",
  "秒"
 ],
 "한 줄에 팀 전체가 앉을 수 없습니다.": [
  "한 줄에 팀 전체가 앉을 수 없습니다.",
  "The team cannot fit in one row.",
  "チーム全員が同じ列に座れません。"
 ],
 "대체 좌석": [
  "대체 좌석",
  "Alternative seats",
  "代替席"
 ],
 "명 배정": [
  "명 배정",
  "seated",
  "人割当"
 ],
 "회의실 출입구에서 대체 좌석까지의 이동 경로": [
  "회의실 출입구에서 대체 좌석까지의 이동 경로",
  "Walking route from room doors to alternative seats",
  "会議室出入口から代替席までの経路"
 ],
 "빨간 점선은 폐쇄 통로, 회색은 빈자리, ×는 폐쇄입니다. 색상은 출발 회의실을 나타냅니다.": [
  "빨간 점선은 폐쇄 통로, 회색은 빈자리, ×는 폐쇄입니다. 색상은 출발 회의실을 나타냅니다.",
  "Dashed red marks blocked paths, gray shows empty seats and × means closed. Colors identify rooms of origin.",
  "赤の破線は閉鎖通路、灰色は空席、×は閉鎖です。色は移動元を示します。"
 ],
 "배정자 합계": [
  "배정자 합계",
  "Total seated",
  "割当人数合計"
 ],
 "이동 대상이 없습니다.": [
  "이동 대상이 없습니다.",
  "No one needs to move.",
  "移動対象者はいません。"
 ],
 "로컬 도면 · 합성 예약": [
  "로컬 도면 · 합성 예약",
  "Local plan · Simulated bookings",
  "端末の図面 · 合成予約"
 ],
 "합성 연습 도면": [
  "합성 연습 도면",
  "Synthetic sample plan",
  "架空の練習用図面"
 ],
 "열기 실패 · PNG/JPEG 20 MB, 24 MP 이하를 선택하세요. 기존 배치를 유지합니다.": [
  "열기 실패 · PNG/JPEG 20 MB, 24 MP 이하를 선택하세요. 기존 배치를 유지합니다.",
  "Cannot open. Choose PNG/JPEG up to 20 MB and 24 MP. Layout unchanged.",
  "読み込み失敗。20 MB・2400万画素以下のPNG/JPEGを選択してください。配置は維持されます。"
 ],
 "연결할 지점을 눌러 주세요.": [
  "연결할 지점을 눌러 주세요.",
  "Tap a point to connect.",
  "接続する点を選んでください。"
 ],
 "두 번째 기준점을 선택하세요.": [
  "두 번째 기준점을 선택하세요.",
  "Choose the second reference point.",
  "2番目の基準点を選択してください。"
 ],
 "거리를 입력하고 기준점 두 곳을 누르세요.": [
  "거리를 입력하고 기준점 두 곳을 누르세요.",
  "Enter the distance and tap two reference points.",
  "距離を入力し基準点を2つ選んでください。"
 ],
 "두 지점을 눌러 연결하세요. 다시 연결하면 폐쇄 또는 복구됩니다.": [
  "두 지점을 눌러 연결하세요. 다시 연결하면 폐쇄 또는 복구됩니다.",
  "Tap two points to connect. Repeat to block or reopen.",
  "2点を選んで接続し、繰り返すと閉鎖または再開できます。"
 ],
 "끝 지점을 선택하세요.": [
  "끝 지점을 선택하세요.",
  "Choose the endpoint.",
  "終点を選んでください。"
 ],
 "도면을 눌러 배치하세요. 같은 회의실을 다시 찍으면 이동합니다.": [
  "도면을 눌러 배치하세요. 같은 회의실을 다시 찍으면 이동합니다.",
  "Tap the plan to place. Tap again for the same room to move it.",
  "図面をタップして配置します。同じ会議室を再指定すると移動します。"
 ],
 "명 배정 /": [
  "명 배정 /",
  "seated /",
  "人割当／"
 ],
 "명 미배정": [
  "명 미배정",
  "unseated",
  "人未割当"
 ],
 "m · 총": [
  "m · 총",
  "m · Total",
  "m · 合計"
 ],
 "축척을 설정하세요.": [
  "축척을 설정하세요.",
  "Set the scale.",
  "縮尺を設定してください。"
 ],
 "실 · 전체 통로 개방 시 배정된 좌석 중 접근 불가(빨간 테두리)": [
  "실 · 전체 통로 개방 시 배정된 좌석 중 접근 불가(빨간 테두리)",
  "room · Seats assigned with all paths open that are now inaccessible (red outline)",
  "室 · 全通路開放時の割当席のうち到達不可の席（赤枠）"
 ],
 "번": [
  "번",
  "No.",
  "番"
 ],
 "번 배정": [
  "번 배정",
  "assigned",
  "番に割当"
 ],
 "이 브라우저에서는 원본 도면 확인을 지원하지 않습니다.": [
  "이 브라우저에서는 원본 도면 확인을 지원하지 않습니다.",
  "This browser cannot verify the original plan.",
  "このブラウザーでは元の図面を照合できません。"
 ],
 "설정 파일 다운로드를 요청했습니다.": [
  "설정 파일 다운로드를 요청했습니다.",
  "Settings download requested.",
  "設定ファイルのダウンロードを要求しました。"
 ],
 "저장할 수 없습니다. 축척 기준점 두 곳과 거리, 통로 및 설정 크기를 확인하세요.": [
  "저장할 수 없습니다. 축척 기준점 두 곳과 거리, 통로 및 설정 크기를 확인하세요.",
  "Cannot save. Check both reference points, distance, paths and settings size.",
  "保存不可。基準点2つ、距離、通路、設定サイズを確認してください。"
 ],
 "도면 불일치 · 같은 원본 도면에서만 복원할 수 있습니다. 기존 상태를 유지합니다.": [
  "도면 불일치 · 같은 원본 도면에서만 복원할 수 있습니다. 기존 상태를 유지합니다.",
  "Plan mismatch. Restore only on the original plan. No changes made.",
  "図面不一致。同じ元図面でのみ復元できます。変更はありません。"
 ],
 "불러오기 실패 · 도면과 설정 파일을 확인하세요. 기존 상태를 유지합니다.": [
  "불러오기 실패 · 도면과 설정 파일을 확인하세요. 기존 상태를 유지합니다.",
  "Load failed. Check the plan and settings file. No changes made.",
  "読み込み失敗。図面と設定ファイルを確認してください。変更はありません。"
 ],
 "미설정": [
  "미설정",
  "Unset",
  "未設定"
 ],
 "발생": [
  "발생",
  "Occurred",
  "発生"
 ],
 "통로": [
  "통로",
  "Paths",
  "通路"
 ],
 "폐쇄 통로": [
  "폐쇄 통로",
  "Closed paths",
  "閉鎖通路"
 ],
 "분기점": [
  "분기점",
  "Junctions",
  "分岐点"
 ],
 "기준 거리": [
  "기준 거리",
  "Reference distance",
  "基準距離"
 ],
 "해제 유예": [
  "해제 유예",
  "Release grace period",
  "解除猶予"
 ],
 "B실 지연": [
  "B실 지연",
  "Room B delay",
  "B室の遅れ"
 ],
 "원본 도면 일치 · 파일 지문 확인": [
  "원본 도면 일치 · 파일 지문 확인",
  "Original plan matches · File fingerprint verified",
  "元図面一致 · ファイル指紋確認済み"
 ],
 "도면 일치 · 같은 합성 연습 도면": [
  "도면 일치 · 같은 합성 연습 도면",
  "Plan matches · Same sample plan",
  "図面一致 · 同じ練習用図面"
 ],
 "배치 변경": [
  "배치 변경",
  "Layout changed",
  "配置変更あり"
 ],
 "배치 변경 없음": [
  "배치 변경 없음",
  "Layout unchanged",
  "配置変更なし"
 ],
 "복원을 취소했습니다. 기존 상태를 유지합니다.": [
  "복원을 취소했습니다. 기존 상태를 유지합니다.",
  "Restore canceled. No changes made.",
  "復元をキャンセルしました。変更はありません。"
 ],
 "설정을 복원했습니다.": [
  "설정을 복원했습니다.",
  "Settings restored.",
  "設定を復元しました。"
 ],
 "축척 필요": [
  "축척 필요",
  "Scale required",
  "縮尺が必要"
 ],
 "출입구 없음": [
  "출입구 없음",
  "No entrance",
  "出入口なし"
 ],
 "좌석 부족": [
  "좌석 부족",
  "Not enough seats",
  "座席不足"
 ],
 "통로 단절": [
  "통로 단절",
  "Path disconnected",
  "通路が途切れています"
 ],
 "접근 가능한 빈자리": [
  "접근 가능한 빈자리",
  "Reachable empty seats",
  "到達可能な空席"
 ],
 "석 / 필요": [
  "석 / 필요",
  "seats / Required",
  "席／必要"
 ],
 "석 · 팀 전체 미배정": [
  "석 · 팀 전체 미배정",
  "seats · Entire team unseated",
  "席 · チーム全員未割当"
 ],
 "정시": [
  "정시",
  "On time",
  "定刻"
 ],
 "센서 복구 후 재판정": [
  "센서 복구 후 재판정",
  "Reassess after sensor recovery",
  "センサー復旧後に再判定"
 ],
 "분으로 변경": [
  "분으로 변경",
  "min instead",
  "分に変更"
 ],
 "최대 유예 25분 초과 · 입실 의사 확인": [
  "최대 유예 25분 초과 · 입실 의사 확인",
  "Over 25 min maximum · Confirm attendance",
  "猶予上限25分超過 · 入室意思を確認"
 ],
 "장애 시 보류 정책 검토": [
  "장애 시 보류 정책 검토",
  "Consider holding on outage",
  "障害時保留を検討"
 ],
 "축척": [
  "축척",
  "Scale",
  "縮尺"
 ],
 "회의실 위치": [
  "회의실 위치",
  "Room locations",
  "会議室の位置"
 ],
 "좌석 위치·순서": [
  "좌석 위치·순서",
  "Seat positions and order",
  "座席の位置と順序"
 ],
 "통로 연결·폐쇄": [
  "통로 연결·폐쇄",
  "Path connections and closures",
  "通路の接続・閉鎖"
 ],
 "회의실 3D 운영실 · Aetherion": [
  "회의실 3D 운영실 · Aetherion",
  "3D meeting room operations · Aetherion",
  "会議室3D管理室 · Aetherion"
 ],
 "회의실": [
  "회의실",
  "Meeting rooms",
  "会議室"
 ],
 "600실 예약표 ↗": [
  "600실 예약표 ↗",
  "600-room schedule ↗",
  "600室の予約表 ↗"
 ],
 "탈린공대": [
  "탈린공대",
  "TalTech",
  "タリン工科大学"
 ],
 "실제 BIM · 모의 운영": [
  "실제 BIM · 모의 운영",
  "Real BIM · Simulated operations",
  "実際のBIM · 模擬運用"
 ],
 "탈린공대 4개 층 공간 모형. 회의실 선택 메뉴로도 조작할 수 있습니다.": [
  "탈린공대 4개 층 공간 모형. 회의실 선택 메뉴로도 조작할 수 있습니다.",
  "Four-floor model of TalTech. You can also use the room selector.",
  "タリン工科大学の4フロアの模型です。会議室選択メニューからも操作できます。"
 ],
 "회전": [
  "회전",
  "Rotate",
  "回転"
 ],
 "모의 회의실": [
  "모의 회의실",
  "Simulated room",
  "仮想会議室"
 ],
 "공간 선택 · 드래그 회전": [
  "공간 선택 · 드래그 회전",
  "Select a space · Drag to rotate",
  "空間を選択 · ドラッグで回転"
 ],
 "모의 운영": [
  "모의 운영",
  "Simulated operations",
  "模擬運用"
 ],
 "수요 예측": [
  "수요 예측",
  "Demand forecast",
  "需要予測"
 ],
 "실측 재생": [
  "실측 재생",
  "Measurement replay",
  "実測再生"
 ],
 "저장본 확인 중": [
  "저장본 확인 중",
  "Checking archive",
  "保存データを確認中"
 ],
 "평균 ppm": [
  "평균 ppm",
  "Mean ppm",
  "平均 ppm"
 ],
 "전 시간 대비": [
  "전 시간 대비",
  "Change from previous hour",
  "前時間比"
 ],
 "누적 강화": [
  "누적 강화",
  "Boost time to date",
  "強化累計"
 ],
 "24시간 CO₂ 평균과 모의 환기 전환선": [
  "24시간 CO₂ 평균과 모의 환기 전환선",
  "24-hour CO₂ averages and simulated ventilation threshold",
  "24時間のCO₂平均と模擬換気切替線"
 ],
 "재생": [
  "재생",
  "Play",
  "再生"
 ],
 "측정 시간대": [
  "측정 시간대",
  "Measurement hour",
  "測定時間帯"
 ],
 "다음": [
  "다음",
  "Next",
  "次へ"
 ],
 "수신 조건별 모의 판단": [
  "수신 조건별 모의 판단",
  "Simulated decisions by delivery scenario",
  "受信条件別の模擬判定"
 ],
 "조건": [
  "조건",
  "Scenario",
  "条件"
 ],
 "수신": [
  "수신",
  "Received",
  "受信"
 ],
 "모의 판단": [
  "모의 판단",
  "Simulated decision",
  "模擬判定"
 ],
 "실측 원본": [
  "실측 원본",
  "Original readings",
  "元の実測値"
 ],
 "누락 가정": [
  "누락 가정",
  "Simulated loss",
  "欠測を仮定"
 ],
 "지연 가정": [
  "지연 가정",
  "Simulated delay",
  "遅延を仮定"
 ],
 "비교 구간 이동": [
  "비교 구간 이동",
  "Jump to comparison period",
  "比較区間に移動"
 ],
 "07시": [
  "07시",
  "07:00",
  "07時"
 ],
 "직전": [
  "직전",
  "Before",
  "直前"
 ],
 "08시": [
  "08시",
  "08:00",
  "08時"
 ],
 "비교": [
  "비교",
  "Compare",
  "比較"
 ],
 "09시": [
  "09시",
  "09:00",
  "09時"
 ],
 "지연": [
  "지연",
  "Delay",
  "遅延"
 ],
 "10시": [
  "10시",
  "10:00",
  "10時"
 ],
 "복구": [
  "복구",
  "Recovery",
  "復旧"
 ],
 "11시": [
  "11시",
  "11:00",
  "11時"
 ],
 "재확인": [
  "재확인",
  "Recheck",
  "再確認"
 ],
 "23시": [
  "23시",
  "23:00",
  "23時"
 ],
 "마감": [
  "마감",
  "Cutoff",
  "締切"
 ],
 "환기 전환": [
  "환기 전환",
  "Ventilation changes",
  "換気切替"
 ],
 "초과 추정": [
  "초과 추정",
  "Estimated time above threshold",
  "推定超過時間"
 ],
 "미수신": [
  "미수신",
  "Not received",
  "未受信"
 ],
 "원본": [
  "원본",
  "Original",
  "元データ"
 ],
 "누락": [
  "누락",
  "Missing",
  "欠測"
 ],
 "하루 판단 차이": [
  "하루 판단 차이",
  "Daily decision differences",
  "1日の判定差"
 ],
 "원본과 모의 판단이 달라진 경우만 집계합니다. 항목을 누르면 해당 시간의 관측 근거가 열립니다.": [
  "원본과 모의 판단이 달라진 경우만 집계합니다. 항목을 누르면 해당 시간의 관측 근거가 열립니다.",
  "Only decisions differing from the original are counted. Select an hour to inspect the readings.",
  "元の判定と異なる場合だけ集計します。項目を押すとその時間の観測根拠が開きます。"
 ],
 "판단 동일 · 수신 부족": [
  "판단 동일 · 수신 부족",
  "Same decision · Fewer readings",
  "判定一致 · 受信不足"
 ],
 "수신 누락이나 지연을 가정했을 때, 원본보다 적은 관측값으로 같은 판단을 내린 경우입니다.": [
  "수신 누락이나 지연을 가정했을 때, 원본보다 적은 관측값으로 같은 판단을 내린 경우입니다.",
  "The decision stayed the same despite fewer readings under simulated loss or delay.",
  "欠測や遅延を仮定し、元より少ない観測値で同じ判定になったケースです。"
 ],
 "추가 지연에 민감한 시간": [
  "추가 지연에 민감한 시간",
  "Hours sensitive to further delays",
  "追加遅延の影響を受けやすい時間"
 ],
 "한 건씩 더 늦는다고 가정해 판단이 달라지는 경우를 찾습니다. 괄호는 변경 건수 / 비교 건수입니다. 같은 관측 조합은 한 번만 표시하며 이미 보류 중인 경우는 제외합니다.": [
  "한 건씩 더 늦는다고 가정해 판단이 달라지는 경우를 찾습니다. 괄호는 변경 건수 / 비교 건수입니다. 같은 관측 조합은 한 번만 표시하며 이미 보류 중인 경우는 제외합니다.",
  "Test one more late reading at a time. Parentheses show changed decisions / comparisons. Each combination appears once. Pending decisions are excluded.",
  "さらに1件ずつ遅れた場合に判定が変わるか調べます。括弧内は変更数／比較数です。同じ組み合わせは1回だけ表示し、保留中は除外します。"
 ],
 "직전 시간과 비교": [
  "직전 시간과 비교",
  "Compare with previous hour",
  "直前の時間と比較"
 ],
 "하루 상태 변화": [
  "하루 상태 변화",
  "Daily state changes",
  "1日の状態変化"
 ],
 "하루 전체에서 미복구 구간을 먼저 표시하고, 모두 복구됐다면 가장 긴 보류 구간을 표시합니다.": [
  "하루 전체에서 미복구 구간을 먼저 표시하고, 모두 복구됐다면 가장 긴 보류 구간을 표시합니다.",
  "Unresolved intervals come first. If all recovered, the longest hold is shown.",
  "未復旧区間を優先し、すべて復旧済みなら最長の保留区間を表示します。"
 ],
 "선택한 수신 조건에서 직전 시간과 달라진 행만 표시합니다. 보류 진입과 해제도 포함하며 실제 장치 전환 횟수와는 다릅니다.": [
  "선택한 수신 조건에서 직전 시간과 달라진 행만 표시합니다. 보류 진입과 해제도 포함하며 실제 장치 전환 횟수와는 다릅니다.",
  "Only changes from the previous hour under the selected scenario are shown. Entering and leaving hold count, so totals differ from physical switches.",
  "選択した受信条件で前の時間から変化した行のみ表示します。保留開始・解除を含み、実機の切替回数とは異なります。"
 ],
 "이동": [
  "이동",
  "Go",
  "移動"
 ],
 "모의 · 2건": [
  "모의 · 2건",
  "Simulation · 2 readings",
  "模擬 · 2件"
 ],
 "운영 검토 · 3건": [
  "운영 검토 · 3건",
  "Operational review · 3 readings",
  "運用確認 · 3件"
 ],
 "운영 검토는 서로 다른 15분 구간에서 3건 이상 수신해야 판단합니다. 위 비교표는 기존 2건 기준의 모의 결과입니다.": [
  "운영 검토는 서로 다른 15분 구간에서 3건 이상 수신해야 판단합니다. 위 비교표는 기존 2건 기준의 모의 결과입니다.",
  "Operational review requires at least three readings in distinct 15-minute intervals. The table above uses two readings for simulation.",
  "運用確認では異なる15分区間で3件以上受信した場合に判定します。上の比較表は従来の2件基準による模擬結果です。"
 ],
 "측정 오차에 따른 환기 판단": [
  "측정 오차에 따른 환기 판단",
  "How measurement error affects ventilation",
  "測定誤差による換気判定"
 ],
 "공통 오차 가정": [
  "공통 오차 가정",
  "Assumed shared error",
  "共通誤差の仮定"
 ],
 "없음": [
  "없음",
  "None",
  "なし"
 ],
 "선택한 수신 조건에서 하루 내내 같은 오차를 가정합니다. 실제 센서 사양이나 신뢰구간이 아닙니다. 950 ppm 이상에서 강화하며 보류 시간은 제외합니다. 기존 집계는 유지합니다.": [
  "선택한 수신 조건에서 하루 내내 같은 오차를 가정합니다. 실제 센서 사양이나 신뢰구간이 아닙니다. 950 ppm 이상에서 강화하며 보류 시간은 제외합니다. 기존 집계는 유지합니다.",
  "Assumes the same error all day for this scenario. This is neither a sensor specification nor a confidence interval. Boost starts at 950 ppm. Holds are excluded and existing totals stay unchanged.",
  "選択した受信条件で終日同じ誤差を仮定します。実際のセンサー仕様や信頼区間ではありません。950 ppm以上で強化し、保留時間は除外します。元の集計は変わりません。"
 ],
 "판단 근거 · 관측 4건 보기": [
  "판단 근거 · 관측 4건 보기",
  "Decision evidence · View 4 readings",
  "判定根拠 · 観測4件を表示"
 ],
 "수신 시각은 가정입니다. 다음 정시부터 도착한 값은 제외합니다.": [
  "수신 시각은 가정입니다. 다음 정시부터 도착한 값은 제외합니다.",
  "Arrival times are assumed. Readings arriving at or after the next hour are excluded.",
  "受信時刻は仮定です。次の正時以降に届いた値は除外します。"
 ],
 "관측": [
  "관측",
  "Observation",
  "観測"
 ],
 "수신 가정": [
  "수신 가정",
  "Assumed arrival",
  "想定受信時刻"
 ],
 "집계": [
  "집계",
  "Aggregation",
  "集計"
 ],
 "마감 후 수신 · 사후 재계산": [
  "마감 후 수신 · 사후 재계산",
  "Late arrivals · Retrospective calculation",
  "締切後の受信 · 事後再計算"
 ],
 "추가 ppm": [
  "추가 ppm",
  "Added ppm",
  "追加 ppm"
 ],
 "재판정": [
  "재판정",
  "Reassess",
  "再判定"
 ],
 "선택한 시간의 늦은 값만 차례로 더합니다. 당시 판단과 다음 시간 집계는 유지됩니다.": [
  "선택한 시간의 늦은 값만 차례로 더합니다. 당시 판단과 다음 시간 집계는 유지됩니다.",
  "Add only this hour's late readings in order. The original decision and next hour's totals stay unchanged.",
  "選択時間の遅着値だけを順に加えます。当時の判定と次の時間の集計は変わりません。"
 ],
 "마감 전 수신한 값을 한 건씩 빼고 다시 계산합니다.": [
  "마감 전 수신한 값을 한 건씩 빼고 다시 계산합니다.",
  "Recalculate by omitting one on-time reading at a time.",
  "締切前に届いた値を1件ずつ除いて再計算します。"
 ],
 "는 판단 변경이며 비율은 발생 확률이 아닙니다.": [
  "는 판단 변경이며 비율은 발생 확률이 아닙니다.",
  "marks a changed decision. The ratio is not a probability.",
  "は判定変更を示し、比率は発生確率ではありません。"
 ],
 "제외 시각": [
  "제외 시각",
  "Time omitted",
  "除外時刻"
 ],
 "제외 ppm": [
  "제외 ppm",
  "Omitted ppm",
  "除外 ppm"
 ],
 "950 ppm 초과 관측 1건을 15분으로 추정합니다. 미수신은 별도 집계하며 보류 중 직전 상태를 유지합니다. 전환은 대기": [
  "950 ppm 초과 관측 1건을 15분으로 추정합니다. 미수신은 별도 집계하며 보류 중 직전 상태를 유지합니다. 전환은 대기",
  "Each reading above 950 ppm represents 15 minutes. Missing readings are separate. Holds retain the last state. Only transitions between standby",
  "950 ppm超の観測1件を15分と推定します。未受信は別集計し、保留中は直前の状態を維持します。切替は待機"
 ],
 "강화 변경만 셉니다.": [
  "강화 변경만 셉니다.",
  "and boost count.",
  "強化の変更のみ数えます。"
 ],
 "08–09시대에만 전량 누락 또는 30분 지연을 가정합니다. 매시 종료 전 도착한 해당 시간 관측값만 평균하며 2건 미만은 보류합니다. 늦은 값은 다음 시간에 섞지 않습니다.": [
  "08–09시대에만 전량 누락 또는 30분 지연을 가정합니다. 매시 종료 전 도착한 해당 시간 관측값만 평균하며 2건 미만은 보류합니다. 늦은 값은 다음 시간에 섞지 않습니다.",
  "Only 08:00–09:59 is subject to complete loss or a 30-minute delay. Each hour averages its own readings received before the hour ends. Fewer than two means hold. Late values never carry over.",
  "08～09時台のみ全件欠測または30分遅延を仮定します。各時間の終了前に届いた当該時間の値だけを平均し、2件未満は保留します。遅着値は次の時間に含めません。"
 ],
 "원본 시각 · 시간대 미표기 · 단일 센서, 선택한 방과 무관합니다. 점선 950 ppm 이상은 모의 환기 강화입니다.": [
  "원본 시각 · 시간대 미표기 · 단일 센서, 선택한 방과 무관합니다. 점선 950 ppm 이상은 모의 환기 강화입니다.",
  "Original timestamps · Time zone unspecified · One sensor independent of the selected room. Simulated boost starts at the dashed 950 ppm line.",
  "元の時刻 · 時間帯表記なし · 選択した部屋とは無関係の単一センサーです。破線の950 ppm以上で模擬換気を強化します。"
 ],
 "출처": [
  "출처",
  "Source",
  "出典"
 ],
 "운영 시나리오": [
  "운영 시나리오",
  "Operating scenario",
  "運用シナリオ"
 ],
 "예약 후 미입실": [
  "예약 후 미입실",
  "Booked but empty",
  "予約後未入室"
 ],
 "정상 회의": [
  "정상 회의",
  "Normal meeting",
  "通常会議"
 ],
 "혼잡과 환기": [
  "혼잡과 환기",
  "Crowding and ventilation",
  "混雑と換気"
 ],
 "빈 방에 남은 BLE 기기": [
  "빈 방에 남은 BLE 기기",
  "BLE device left in empty room",
  "空室に残ったBLE機器"
 ],
 "센서 연결 끊김": [
  "센서 연결 끊김",
  "Sensor disconnected",
  "センサー切断"
 ],
 "회의 시작 후 경과 시간": [
  "회의 시작 후 경과 시간",
  "Time since meeting start",
  "会議開始からの経過時間"
 ],
 "재실 추정": [
  "재실 추정",
  "Estimated occupancy",
  "推定在室人数"
 ],
 "조명 출력": [
  "조명 출력",
  "Lighting output",
  "照明出力"
 ],
 "BLE 감지 기기": [
  "BLE 감지 기기",
  "BLE devices detected",
  "BLE検知機器"
 ],
 "조명 수신망": [
  "조명 수신망",
  "Lighting receiver network",
  "照明受信網"
 ],
 "정상": [
  "정상",
  "Normal",
  "正常"
 ],
 "일부 지연": [
  "일부 지연",
  "Partial delay",
  "一部遅延"
 ],
 "전체 단절": [
  "전체 단절",
  "Fully disconnected",
  "全断"
 ],
 "모의 예약 해제": [
  "모의 예약 해제",
  "Release simulated booking",
  "模擬予約を解除"
 ],
 "다음 주 요일": [
  "다음 주 요일",
  "Day next week",
  "来週の曜日"
 ],
 "월요일": [
  "월요일",
  "Monday",
  "月曜日"
 ],
 "화요일": [
  "화요일",
  "Tuesday",
  "火曜日"
 ],
 "수요일": [
  "수요일",
  "Wednesday",
  "水曜日"
 ],
 "목요일": [
  "목요일",
  "Thursday",
  "木曜日"
 ],
 "금요일": [
  "금요일",
  "Friday",
  "金曜日"
 ],
 "최근일에 더 큰 가중치를 줍니다. 막대를 누르면 해당 시간의 대비책을 볼 수 있습니다.": [
  "최근일에 더 큰 가중치를 줍니다. 막대를 누르면 해당 시간의 대비책을 볼 수 있습니다.",
  "Recent days carry more weight. Select a bar to see suggested actions for that hour.",
  "直近の日ほど重く評価します。棒を押すとその時間の対策を確認できます。"
 ],
 "내 예약 건수로 예측하기": [
  "내 예약 건수로 예측하기",
  "Forecast with my booking counts",
  "自分の予約件数で予測"
 ],
 "선택한 요일의 과거 5주를 오래된 순으로 입력하세요. 12실 중 매 정시 예약된 방 수만 사용합니다. 파일은 이 탭에서만 읽으며 새로고침 시 삭제됩니다.": [
  "선택한 요일의 과거 5주를 오래된 순으로 입력하세요. 12실 중 매 정시 예약된 방 수만 사용합니다. 파일은 이 탭에서만 읽으며 새로고침 시 삭제됩니다.",
  "Enter the last five weeks for this weekday, oldest first. Use only hourly counts of booked rooms out of 12. Files stay in this tab and are cleared on reload.",
  "選択曜日の過去5週分を古い順に入力してください。12室中、毎正時の予約室数のみ使用します。ファイルはこのタブ内でのみ読み、再読み込みで消去します。"
 ],
 "CSV 예시": [
  "CSV 예시",
  "Sample CSV",
  "CSV例"
 ],
 "선택 요일의 예약 수 CSV": [
  "선택 요일의 예약 수 CSV",
  "CSV of bookings for selected weekday",
  "選択曜日の予約件数CSV"
 ],
 "예시로 복귀": [
  "예시로 복귀",
  "Restore sample",
  "例に戻す"
 ],
 "데이터와 판단 기준": [
  "데이터와 판단 기준",
  "Data and decision rules",
  "データと判定基準"
 ],
 "실제 115개 공간 중 12곳을 가상 회의실로 배정했습니다. 색상은 선택한 방의 모의 상태와 다른 회의실 후보를 구분합니다. 층간 간격과 벽 높이는 설명용입니다. 실제 용도나 좌석 수를 의미하지 않습니다.": [
  "실제 115개 공간 중 12곳을 가상 회의실로 배정했습니다. 색상은 선택한 방의 모의 상태와 다른 회의실 후보를 구분합니다. 층간 간격과 벽 높이는 설명용입니다. 실제 용도나 좌석 수를 의미하지 않습니다.",
  "12 of 115 real spaces serve as virtual meeting rooms. Colors distinguish the selected room's simulated state from other candidates. Floor spacing and wall heights are illustrative. They do not indicate actual use or capacity.",
  "実在する115空間のうち12か所を仮想会議室としました。色は選択室の模擬状態と他の候補を区別します。階の間隔と壁の高さは説明用で、実際の用途や席数を示しません。"
 ],
 "예약 10:00–11:00. 10분간 연속 공실, 입실·체크인·BLE 신호 없음이 모두 성립하면 관리자에게 해제를 제안합니다. 결측·상충 시 해제하지 않습니다. 기기 수는 사람 수와 별개입니다. 예약 해제는 이 화면에만 적용됩니다.": [
  "예약 10:00–11:00. 10분간 연속 공실, 입실·체크인·BLE 신호 없음이 모두 성립하면 관리자에게 해제를 제안합니다. 결측·상충 시 해제하지 않습니다. 기기 수는 사람 수와 별개입니다. 예약 해제는 이 화면에만 적용됩니다.",
  "Booking 10:00–11:00. Release is suggested after 10 consecutive vacant minutes without entry, check-in or BLE signals. Missing or conflicting data blocks release. Device counts differ from headcounts. Release affects only this screen.",
  "予約は10:00～11:00。10分連続で空室かつ入室・チェックイン・BLE信号がない場合に管理者へ解除を提案します。欠測や矛盾があれば解除しません。機器数と人数は別です。解除はこの画面のみ有効です。"
 ],
 "보관된 CO₂ 7개 시계열의 10시 평균": [
  "보관된 CO₂ 7개 시계열의 10시 평균",
  "10:00 mean of seven archived CO₂ series",
  "保存されたCO₂時系列7本の10時平均"
 ],
 "ppm을 기준으로 면적·인원·시간을 적용한 단순 예시입니다. 950 ppm은 모의 전환값입니다. 환기·조명 명령은 전송하지 않습니다. 예측 오차는 앞선 4일로 5번째 날을 추정한 평균 절대 오차입니다.": [
  "ppm을 기준으로 면적·인원·시간을 적용한 단순 예시입니다. 950 ppm은 모의 전환값입니다. 환기·조명 명령은 전송하지 않습니다. 예측 오차는 앞선 4일로 5번째 날을 추정한 평균 절대 오차입니다.",
  "ppm is the baseline for a simple example using area, occupancy and time. 950 ppm is a simulated threshold. No ventilation or lighting commands are sent. Forecast error is the mean absolute error for day five predicted from the prior four days.",
  "ppmを基準に面積・人数・時間を用いた簡易例です。950 ppmは模擬切替値です。換気・照明指令は送信しません。予測誤差は前4日で5日目を予測した平均絶対誤差です。"
 ],
 "SmartlivingEPC · 출처와 저자": [
  "SmartlivingEPC · 출처와 저자",
  "SmartlivingEPC · Source and authors",
  "SmartlivingEPC · 出典と著者"
 ],
 "이미 처리한 요청입니다.": [
  "이미 처리한 요청입니다.",
  "This request has already been processed.",
  "処理済みのリクエストです。"
 ],
 "지금 가능": [
  "지금 가능",
  "Available now",
  "今すぐ利用可"
 ],
 "전체 보기": [
  "전체 보기",
  "View all",
  "すべて表示"
 ],
 "실제 예약 연동 없음": [
  "실제 예약 연동 없음",
  "No live booking integration",
  "実予約との連携なし"
 ],
 "지금은 빈 방이 없습니다. 전체 보기에서 다른 시간이나 조건을 선택하세요.": [
  "지금은 빈 방이 없습니다. 전체 보기에서 다른 시간이나 조건을 선택하세요.",
  "No rooms are free now. Select View all to change the time or filters.",
  "現在空室はありません。すべて表示から時間や条件を変更してください。"
 ],
 "취소 되돌리기": [
  "취소 되돌리기",
  "Undo cancellation",
  "キャンセルを取り消す"
 ],
 "확인 대기": [
  "확인 대기",
  "Awaiting verification",
  "確認待ち"
 ],
 "회전율": [
  "회전율",
  "Turnover",
  "回転率"
 ],
 "회": [
  "회",
  "times",
  "回"
 ],
 "오늘 누적 체크인": [
  "오늘 누적 체크인",
  "Check-ins today",
  "本日の累計チェックイン"
 ],
 "회의실 6개 · 퇴실 후에도 집계합니다.": [
  "회의실 6개 · 퇴실 후에도 집계합니다.",
  "Six rooms · Includes completed visits.",
  "会議室6室 · 退室後も集計します。"
 ],
 "유예 시간별 영향": [
  "유예 시간별 영향",
  "Impact of grace periods",
  "猶予時間別の影響"
 ],
 "지금 빈 방으로 확인될 경우 다시 열 수 있는 잔여 시간의 합계입니다. 센서 미상과 재실 중인 방은 제외합니다.": [
  "지금 빈 방으로 확인될 경우 다시 열 수 있는 잔여 시간의 합계입니다. 센서 미상과 재실 중인 방은 제외합니다.",
  "Total time that could be reopened if vacancy is confirmed now. Occupied rooms and unknown sensor states are excluded.",
  "今空室を確認できた場合に再開放できる残り時間の合計です。在室中とセンサー不明の部屋は除外します。"
 ],
 "분 유예 시 잔여 시간": [
  "분 유예 시 잔여 시간",
  "min grace · Time remaining",
  "分猶予時の残り時間"
 ],
 "시간 버튼으로 유예를 변경합니다. 예약은 자동 해제되지 않습니다.": [
  "시간 버튼으로 유예를 변경합니다. 예약은 자동 해제되지 않습니다.",
  "Use the time buttons to change the grace period. Bookings won't be released automatically.",
  "時間ボタンで猶予を変更できます。自動解除は行いません。"
 ],
 "현재 확인할 방이 없습니다.": [
  "현재 확인할 방이 없습니다.",
  "No rooms to check now.",
  "現在確認する部屋はありません。"
 ],
 "정책 분석": [
  "정책 분석",
  "Policy analysis",
  "方針分析"
 ],
 "추세": [
  "추세",
  "Trends",
  "推移"
 ],
 "실 관리실 확인 요청 기록 · 모의 이력에만 저장됩니다.": [
  "실 관리실 확인 요청 기록 · 모의 이력에만 저장됩니다.",
  "room · Office check requested in simulated history only.",
  "室 · 管理室への確認依頼を模擬履歴にのみ記録しました。"
 ],
 "가능한 시간이 없습니다.": [
  "가능한 시간이 없습니다.",
  "No available times.",
  "空き時間がありません。"
 ],
 "실 · 조건 선택 완료 · 예약 버튼으로 확정하세요.": [
  "실 · 조건 선택 완료 · 예약 버튼으로 확정하세요.",
  "room · Criteria selected · Tap Book to confirm.",
  "室 · 条件選択済み · 予約ボタンで確定してください。"
 ],
 "분 적용 · 자동 해제 없음": [
  "분 적용 · 자동 해제 없음",
  "min applied · No automatic release",
  "分適用 · 自動解除なし"
 ],
 "취소한 시각에만 복원할 수 있습니다.": [
  "취소한 시각에만 복원할 수 있습니다.",
  "Restore only at the original cancellation time.",
  "キャンセルした時刻にのみ復元できます。"
 ],
 "복원 불가": [
  "복원 불가",
  "Cannot restore",
  "復元不可"
 ],
 "실 예약 복원": [
  "실 예약 복원",
  "booking restored",
  "室の予約を復元"
 ],
 "입주사 직원 보기": [
  "입주사 직원 보기",
  "Tenant staff view",
  "入居企業の従業員画面"
 ],
 "단지 예약 현황": [
  "단지 예약 현황",
  "Campus bookings",
  "キャンパス予約状況"
 ],
 "방 이름 · 위치 · 설비": [
  "방 이름 · 위치 · 설비",
  "Room name · Location · Equipment",
  "部屋名 · 場所 · 設備"
 ],
 "동별 예약 현황": [
  "동별 예약 현황",
  "Bookings by building",
  "棟別予約状況"
 ],
 "전체 층": [
  "전체 층",
  "All floors",
  "全フロア"
 ],
 "내 예약과 시간이 겹쳐요": [
  "내 예약과 시간이 겹쳐요",
  "Overlaps my booking",
  "自分の予約と重複"
 ],
 "동 예약 가능": [
  "동 예약 가능",
  "building availability",
  "棟の空室"
 ],
 "실 중": [
  "실 중",
  "rooms total",
  "室中"
 ],
 "취소 확정": [
  "취소 확정",
  "Confirm cancellation",
  "キャンセルを確定"
 ],
 "예약 취소": [
  "예약 취소",
  "Cancel booking",
  "予約を取り消す"
 ],
 "가능": [
  "가능",
  "Available",
  "利用可"
 ],
 "18시 이전에 끝나도록 시간을 변경하세요.": [
  "18시 이전에 끝나도록 시간을 변경하세요.",
  "Choose a time that ends by 18:00.",
  "18時までに終了するよう時間を変更してください。"
 ],
 "이 시간에는 가능한 방이 없습니다.": [
  "이 시간에는 가능한 방이 없습니다.",
  "No room is free at this time.",
  "この時間に空いている部屋はありません。"
 ],
 "검색어 또는 인원·설비 조건을 변경하세요.": [
  "검색어 또는 인원·설비 조건을 변경하세요.",
  "Change the search term, group size or equipment.",
  "検索語・人数・設備条件を変更してください。"
 ],
 "명에게 추천": [
  "명에게 추천",
  "people recommended",
  "人におすすめ"
 ],
 "여유": [
  "여유",
  "Spare seats",
  "空き"
 ],
 "예약 정보 확인": [
  "예약 정보 확인",
  "Review booking",
  "予約情報を確認"
 ],
 "에 이미 예약했어요.": [
  "에 이미 예약했어요.",
  "already booked.",
  "に予約済みです。"
 ],
 "부터 가능한 방 찾기": [
  "부터 가능한 방 찾기",
  "onward · Find a room",
  "から空室を探す"
 ],
 "층 · 정원": [
  "층 · 정원",
  "floor · Capacity",
  "階 · 定員"
 ],
 "오늘 예약": [
  "오늘 예약",
  "Today's bookings",
  "今日の予約"
 ],
 "같은 시간": [
  "같은 시간",
  "Same time",
  "同じ時刻"
 ],
 "실 보기": [
  "실 보기",
  "view room",
  "室を表示"
 ],
 "같은 방": [
  "같은 방",
  "Same room",
  "同じ部屋"
 ],
 "보기": [
  "보기",
  "View",
  "表示"
 ],
 "오늘 남은 대안이 없습니다. 조건을 바꿔 주세요.": [
  "오늘 남은 대안이 없습니다. 조건을 바꿔 주세요.",
  "No more alternatives today. Change your criteria.",
  "今日の代替案はありません。条件を変更してください。"
 ],
 "다시 선택하세요.": [
  "다시 선택하세요.",
  "Select again.",
  "選び直してください。"
 ],
 "조건 외": [
  "조건 외",
  "Outside criteria",
  "条件外"
 ],
 "불가": [
  "불가",
  "Unavailable",
  "利用不可"
 ],
 "인": [
  "인",
  "people",
  "人"
 ],
 "공용 복도": [
  "공용 복도",
  "Shared corridor",
  "共用廊下"
 ],
 "모의 배치": [
  "모의 배치",
  "Simulated layout",
  "模擬配置"
 ],
 "시작 가능": [
  "시작 가능",
  "Available start",
  "開始可能"
 ],
 "실 가능": [
  "실 가능",
  "rooms available",
  "室利用可"
 ],
 "같은 시각 다른 층": [
  "같은 시각 다른 층",
  "Same time on another floor",
  "同時刻の別フロア"
 ],
 "같은 시각 대안": [
  "같은 시각 대안",
  "Other rooms at this time",
  "同時刻の代替案"
 ],
 "조명 전력 ↗": [
  "조명 전력 ↗",
  "Lighting power ↗",
  "照明電力 ↗"
 ],
 "재실 범위 ↗": [
  "재실 범위 ↗",
  "Occupancy range ↗",
  "在室範囲 ↗"
 ],
 "같은 층 열기 · 시각과 모의 데이터는 별도입니다.": [
  "같은 층 열기 · 시각과 모의 데이터는 별도입니다.",
  "Open same floor · Time and simulated data are independent.",
  "同じ階を開く · 時刻と模擬データは別です。"
 ],
 "예약표 열기": [
  "예약표 열기",
  "Open schedule",
  "予約表を開く"
 ],
 "석 여유": [
  "석 여유",
  "spare seats",
  "席空き"
 ],
 "선택 층 조건 일치": [
  "선택 층 조건 일치",
  "Matches on selected floor",
  "選択階の条件一致"
 ],
 "실 · 09–18시 예약률": [
  "실 · 09–18시 예약률",
  "rooms · Booking rate 09:00–18:00",
  "室 · 09～18時予約率"
 ],
 "% · 실제 재실과 별개": [
  "% · 실제 재실과 별개",
  "% · Independent of actual occupancy",
  "% · 実際の在室とは別"
 ],
 "취소됨 · 되돌리기": [
  "취소됨 · 되돌리기",
  "Canceled · Undo",
  "キャンセル済み · 元に戻す"
 ],
 "시간이 겹칩니다 · 다시 확인": [
  "시간이 겹칩니다 · 다시 확인",
  "Time conflict · Review",
  "時間重複 · 再確認"
 ],
 "검색 조건 열기": [
  "검색 조건 열기",
  "Open search filters",
  "検索条件を開く"
 ],
 "검색 조건 접기": [
  "검색 조건 접기",
  "Collapse filters",
  "検索条件を閉じる"
 ],
 "건물 운영 요약": [
  "건물 운영 요약",
  "Building overview",
  "建物運用概要"
 ],
 "관리실 현황": [
  "관리실 현황",
  "Operations desk",
  "管理室の状況"
 ],
 "현장 점검": [
  "현장 점검",
  "On-site inspection",
  "現地点検"
 ],
 "입주사 직원 · 회의실": [
  "입주사 직원 · 회의실",
  "Tenant staff · Meeting rooms",
  "入居企業の従業員 · 会議室"
 ],
 "오늘의 방문": [
  "오늘의 방문",
  "Today's visit",
  "今日の訪問"
 ],
 "600실 찾기": [
  "600실 찾기",
  "Search 600 rooms",
  "600室を検索"
 ],
 "단지 600실": [
  "단지 600실",
  "600 campus rooms",
  "キャンパス600室"
 ],
 "모의 화면": [
  "모의 화면",
  "Simulation",
  "模擬画面"
 ],
 "현재 예약": [
  "현재 예약",
  "Current bookings",
  "現在の予約"
 ],
 "/ 6실": [
  "/ 6실",
  "/ 6 rooms",
  "／6室"
 ],
 "미해결": [
  "미해결",
  "Unresolved",
  "未解決"
 ],
 "오늘": [
  "오늘",
  "Today",
  "今日"
 ],
 "기준": [
  "기준",
  "as of",
  "時点"
 ],
 "읽기 전용": [
  "읽기 전용",
  "Read only",
  "閲覧専用"
 ],
 "조치가 필요하면 회의실 탭을 여세요.": [
  "조치가 필요하면 회의실 탭을 여세요.",
  "Open the Rooms tab to take action.",
  "対応が必要な場合は会議室タブを開いてください。"
 ],
 "최근 5영업일 · 합성 기록": [
  "최근 5영업일 · 합성 기록",
  "Last 5 business days · Synthetic records",
  "直近5営業日 · 合成記録"
 ],
 "이용률은 하루 총 3,240실·분 중 실제 사용으로 가정한 시간의 비율입니다.": [
  "이용률은 하루 총 3,240실·분 중 실제 사용으로 가정한 시간의 비율입니다.",
  "Utilization is the share of 3,240 daily room-minutes assumed to be in use.",
  "利用率は1日計3,240室・分のうち使用中と仮定した時間の割合です。"
 ],
 "오늘 제외 · 예약과 노쇼는 건수": [
  "오늘 제외 · 예약과 노쇼는 건수",
  "Excludes today · Bookings and no-shows are counts",
  "本日を除く · 予約と無断不参加は件数"
 ],
 "일자": [
  "일자",
  "Date",
  "日付"
 ],
 "이용률": [
  "이용률",
  "Utilization",
  "利用率"
 ],
 "일 전": [
  "일 전",
  "days ago",
  "日前"
 ],
 "일 전 이용률": [
  "일 전 이용률",
  "days ago · Utilization",
  "日前の利用率"
 ],
 "직전 영업일 대비 이용률 +": [
  "직전 영업일 대비 이용률 +",
  "Utilization vs. previous business day +",
  "前営業日比の利用率 +"
 ],
 "%p · 노쇼": [
  "%p · 노쇼",
  "pp · No-shows",
  "ポイント · 無断不参加"
 ],
 "건 감소": [
  "건 감소",
  "fewer",
  "件減少"
 ],
 "미해결 항목": [
  "미해결 항목",
  "Open issues",
  "未解決項目"
 ],
 "점검 대기 없음": [
  "점검 대기 없음",
  "No inspections pending",
  "点検待ちなし"
 ],
 "미처리 쾌적성 의견": [
  "미처리 쾌적성 의견",
  "Unresolved comfort feedback",
  "未対応の快適性意見"
 ],
 "센서 미상이나 체크인 누락은 노쇼로 확정하지 않습니다.": [
  "센서 미상이나 체크인 누락은 노쇼로 확정하지 않습니다.",
  "An unknown sensor state or missed check-in alone does not confirm a no-show.",
  "センサー不明やチェックイン漏れだけで無断不参加とは判断しません。"
 ],
 "점검 완료 · 대기 중인 방이 없습니다.": [
  "점검 완료 · 대기 중인 방이 없습니다.",
  "Inspection complete · No rooms pending.",
  "点検完了 · 待機中の部屋はありません。"
 ],
 "점검 대기": [
  "점검 대기",
  "Inspection pending",
  "点検待ち"
 ],
 "요청 기록됨": [
  "요청 기록됨",
  "Request recorded",
  "依頼記録済み"
 ],
 "센서": [
  "센서",
  "Sensor",
  "センサー"
 ],
 "재실 여부를 확인하세요. 이 상태에서는 해제할 수 없습니다.": [
  "재실 여부를 확인하세요. 이 상태에서는 해제할 수 없습니다.",
  "Verify occupancy. Release is blocked in this state.",
  "在室を確認してください。この状態では解放できません。"
 ],
 "관리실 확인 요청 기록됨": [
  "관리실 확인 요청 기록됨",
  "Office check request recorded",
  "管理室への確認依頼を記録しました"
 ],
 "관리실 확인 요청": [
  "관리실 확인 요청",
  "Request office check",
  "管理室に確認を依頼"
 ],
 "점검 취소": [
  "점검 취소",
  "Cancel inspection",
  "点検をキャンセル"
 ],
 "오늘 09:00–09:30 · 모의 방문": [
  "오늘 09:00–09:30 · 모의 방문",
  "Today 09:00–09:30 · Simulated visit",
  "今日 09:00–09:30 · 模擬訪問"
 ],
 "2층 D실 · 뜰": [
  "2층 D실 · 뜰",
  "Level 2, room D · Garden",
  "2階 D室 · 庭"
 ],
 "퇴실이 완료됐어요": [
  "퇴실이 완료됐어요",
  "Checked out",
  "退室しました"
 ],
 "오늘의 방문이 끝났습니다.": [
  "오늘의 방문이 끝났습니다.",
  "Today's visit has ended.",
  "今日の訪問は終了しました。"
 ],
 "체크인 완료": [
  "체크인 완료",
  "Checked in",
  "チェックイン済み"
 ],
 "회의가 끝나면 퇴실을 눌러 주세요.": [
  "회의가 끝나면 퇴실을 눌러 주세요.",
  "Tap Check out when your meeting ends.",
  "会議終了時に退室を押してください。"
 ],
 "현재 통로로 갈 수 없습니다. 안내 데스크에 문의해 주세요.": [
  "현재 통로로 갈 수 없습니다. 안내 데스크에 문의해 주세요.",
  "This route is blocked. Please ask at reception.",
  "現在の通路は通れません。受付にお問い合わせください。"
 ],
 "2층 로비에서 D실까지 남쪽 복도 경로": [
  "2층 로비에서 D실까지 남쪽 복도 경로",
  "South corridor from level 2 lobby to room D",
  "2階ロビーからD室までの南廊下経路"
 ],
 "교차점": [
  "교차점",
  "Intersection",
  "交差点"
 ],
 "로비": [
  "로비",
  "Lobby",
  "ロビー"
 ],
 "↑ 북": [
  "↑ 북",
  "↑ North",
  "↑ 北"
 ],
 "D실에 도착했어요": [
  "D실에 도착했어요",
  "Arrived at room D",
  "D室に到着しました"
 ],
 "복도 교차점에서": [
  "복도 교차점에서",
  "From the intersection",
  "廊下の交差点から"
 ],
 "2층 로비에서": [
  "2층 로비에서",
  "From the level 2 lobby",
  "2階ロビーから"
 ],
 "남쪽으로": [
  "남쪽으로",
  "south",
  "南へ"
 ],
 "문 옆의 D실 표시와 예약 시간을 확인해 주세요.": [
  "문 옆의 D실 표시와 예약 시간을 확인해 주세요.",
  "Check the room D sign by the door and your booking time.",
  "ドア横のD室表示と予約時刻を確認してください。"
 ],
 "파란 점은 선택한 위치입니다. 실제 위치 추적 없이 단계별로 이동합니다.": [
  "파란 점은 선택한 위치입니다. 실제 위치 추적 없이 단계별로 이동합니다.",
  "The blue dot marks the selected position. Advance step by step without live tracking.",
  "青い点は選択位置です。実際の位置追跡は行わず段階的に進みます。"
 ],
 "이전 위치": [
  "이전 위치",
  "Previous position",
  "前の位置"
 ],
 "D실 도착": [
  "D실 도착",
  "At room D",
  "D室に到着"
 ],
 "교차점 도착": [
  "교차점 도착",
  "At intersection",
  "交差点に到着"
 ],
 "이미 D실에 있어요": [
  "이미 D실에 있어요",
  "Already in room D",
  "すでにD室にいます"
 ],
 "첫 예약 후 같은 방과 인원으로 다시 예약할 수 있습니다.": [
  "첫 예약 후 같은 방과 인원으로 다시 예약할 수 있습니다.",
  "After booking once, you can book the same room again for the same group size.",
  "初回予約後、同じ部屋と人数で再予約できます。"
 ],
 "최근 이용": [
  "최근 이용",
  "Recently used",
  "最近の利用"
 ],
 "같은 조건 선택": [
  "같은 조건 선택",
  "Use same criteria",
  "同じ条件を選択"
 ],
 "오늘 가능한 시간이 없습니다.": [
  "오늘 가능한 시간이 없습니다.",
  "No time available today.",
  "今日の空き時間はありません。"
 ],
 "인원에 맞는 방을 찾고 빈 시간을 비교하세요.": [
  "인원에 맞는 방을 찾고 빈 시간을 비교하세요.",
  "Find a room for your group and compare open times.",
  "人数に合う部屋を探して空き時間を比較してください。"
 ],
 "영국 의회 · 공개 회의 일정": [
  "영국 의회 · 공개 회의 일정",
  "UK Parliament · Public meetings",
  "英国議会 · 公開会議日程"
 ],
 "런던 현지 시각 · 전 14일~후 30일 공개 증언 일정 최대 100건. 일정이 없어도 빈 방으로 확정할 수 없습니다.": [
  "런던 현지 시각 · 전 14일~후 30일 공개 증언 일정 최대 100건. 일정이 없어도 빈 방으로 확정할 수 없습니다.",
  "London time · Up to 100 public evidence sessions from 14 days ago to 30 days ahead. An empty schedule does not confirm vacancy.",
  "ロンドン時間 · 14日前から30日後までの公開証言日程を最大100件表示します。予定がなくても空室とは限りません。"
 ],
 "모의 시각화": [
  "모의 시각화",
  "Simulated visualization",
  "模擬表示"
 ],
 "가상 체험": [
  "가상 체험",
  "Try the simulation",
  "仮想体験"
 ],
 "이전": [
  "이전",
  "Previous",
  "前へ"
 ],
 "자동 시연": [
  "자동 시연",
  "Auto demo",
  "自動デモ"
 ],
 "외부 자료": [
  "외부 자료",
  "External data",
  "外部資料"
 ],
 "원본 출처 ↗": [
  "원본 출처 ↗",
  "Original source ↗",
  "元の出典 ↗"
 ],
 "다시 확인": [
  "다시 확인",
  "Check again",
  "再確認"
 ],
 "처음부터": [
  "처음부터",
  "From the start",
  "最初から"
 ],
 "가이드": [
  "가이드",
  "Guide",
  "ガイド"
 ],
 "시작을 누르거나 위 화면을 직접 조작하세요. 예시 조건만 바뀝니다.": [
  "시작을 누르거나 위 화면을 직접 조작하세요. 예시 조건만 바뀝니다.",
  "Press Start or use the controls above. Only example settings change.",
  "開始を押すか上の画面を操作してください。変更されるのは例の条件だけです。"
 ],
 "시연 정지": [
  "시연 정지",
  "Stop demo",
  "デモ停止"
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
  "再開"
 ],
 "원본 보기": [
  "원본 보기",
  "View source",
  "原文を見る"
 ],
 "소스에 포함된 reference.py로 공개 일정을 조회하거나 원본 링크를 여세요.": [
  "소스에 포함된 reference.py로 공개 일정을 조회하거나 원본 링크를 여세요.",
  "Use the included reference.py to fetch public schedules or open the source link.",
  "同梱のreference.pyで公開日程を取得するか元のリンクを開いてください。"
 ],
 "공개 일정 조회": [
  "공개 일정 조회",
  "Check public schedule",
  "公開日程を確認"
 ],
 "조회 중": [
  "조회 중",
  "Loading",
  "取得中"
 ],
 "회의실 미확정": [
  "회의실 미확정",
  "Room unconfirmed",
  "会議室未確定"
 ],
 "조회 기간에 공개 일정이 없습니다.": [
  "조회 기간에 공개 일정이 없습니다.",
  "No public meetings in this period.",
  "対象期間に公開日程はありません。"
 ],
 "자료 수신 실패": [
  "자료 수신 실패",
  "Could not retrieve data",
  "データ受信失敗"
 ],
 "회의 시작 시간 조절": [
  "회의 시작 시간 조절",
  "Adjust meeting start time",
  "会議開始時刻を調整"
 ],
 "예약 조건 확인": [
  "예약 조건 확인",
  "Review booking criteria",
  "予約条件を確認"
 ],
 "다음 빈 시간": [
  "다음 빈 시간",
  "Next opening",
  "次の空き時間"
 ],
 "이후 빈 시간 없음": [
  "이후 빈 시간 없음",
  "No later opening",
  "以降の空きなし"
 ],
 "로 이동": [
  "로 이동",
  "Go to",
  "へ移動"
 ],
 "예약 가능 · 여유": [
  "예약 가능 · 여유",
  "Available · Spare seats",
  "予約可 · 空き"
 ],
 "추천": [
  "추천",
  "Recommended",
  "おすすめ"
 ],
 "실 · 조건을 만족하면서 남는 좌석이 가장 적습니다.": [
  "실 · 조건을 만족하면서 남는 좌석이 가장 적습니다.",
  "rooms · Fewest spare seats that meet your criteria.",
  "室 · 条件を満たし余り席が最少です。"
 ],
 "현재 조건에 맞는 방이 없습니다.": [
  "현재 조건에 맞는 방이 없습니다.",
  "No rooms match these criteria.",
  "現在の条件に合う部屋がありません。"
 ],
 "시간표를 눌러 방과 시각을 바꿔 보세요.": [
  "시간표를 눌러 방과 시각을 바꿔 보세요.",
  "Tap the schedule to change room and time.",
  "時間表を押して部屋と時刻を変更できます。"
 ],
 "시": [
  "시",
  "h",
  "時"
 ],
 "회색 기존 예약": [
  "회색 기존 예약",
  "Gray: booked",
  "灰色は予約済み"
 ],
 "예약 가능": [
  "예약 가능",
  "Available to book",
  "予約可"
 ],
 "× 조건 불일치": [
  "× 조건 불일치",
  "× Does not match",
  "× 条件外"
 ],
 "3인 회의에 맞는 방을 찾습니다. 선택된 방의 여유 좌석을 확인하세요.": [
  "3인 회의에 맞는 방을 찾습니다. 선택된 방의 여유 좌석을 확인하세요.",
  "Find a room for three. Check spare seats in the selected room.",
  "3人用の部屋を探します。選択した部屋の余り席を確認してください。"
 ],
 "인원을 7명으로 바꿨습니다. 같은 시간에 정원이 충분한 방만": [
  "인원을 7명으로 바꿨습니다. 같은 시간에 정원이 충분한 방만",
  "Group size changed to seven. Only rooms with enough seats at this time",
  "7人に変更しました。同時刻に定員を満たす部屋のみ"
 ],
 "로 표시됩니다.": [
  "로 표시됩니다.",
  "are marked accordingly.",
  "と表示されます。"
 ],
 "화상 설비를 추가하고 시작 시간을 옮겼습니다. 회의실별 기존 예약과 비교하세요.": [
  "화상 설비를 추가하고 시작 시간을 옮겼습니다. 회의실별 기존 예약과 비교하세요.",
  "Video conferencing added and start time changed. Compare existing bookings by room.",
  "ビデオ会議設備を追加し開始時刻を変更しました。各室の既存予約と比較してください。"
 ],
 "예약 조건 확인을 누르면 실제 데모의 예약 버튼으로 이동합니다. 시연만으로 예약되지는 않습니다.": [
  "예약 조건 확인을 누르면 실제 데모의 예약 버튼으로 이동합니다. 시연만으로 예약되지는 않습니다.",
  "Review booking criteria takes you to the demo's booking button. The guide alone makes no booking.",
  "予約条件を確認するとデモの予約ボタンに移動します。デモの再生だけでは予約されません。"
 ],
 "판단 보류": [
  "판단 보류",
  "Decision on hold",
  "判定保留"
 ],
 "신호 상충": [
  "신호 상충",
  "Conflicting signals",
  "信号矛盾"
 ],
 "공실 신호 일치": [
  "공실 신호 일치",
  "Vacancy signals agree",
  "空室信号一致"
 ],
 "사용 중": [
  "사용 중",
  "In use",
  "使用中"
 ],
 "신호 누락": [
  "신호 누락",
  "Missing signal",
  "信号欠落"
 ],
 "현장 확인": [
  "현장 확인",
  "Check on site",
  "現地確認"
 ],
 "미사용 의심": [
  "미사용 의심",
  "Possibly unused",
  "未使用の可能性"
 ],
 "입실 대기": [
  "입실 대기",
  "Awaiting entry",
  "入室待ち"
 ],
 "측정 확인": [
  "측정 확인",
  "Check readings",
  "測定確認"
 ],
 "일반 환기": [
  "일반 환기",
  "Normal ventilation",
  "通常換気"
 ],
 "대기": [
  "대기",
  "Standby",
  "待機"
 ],
 "예시와 같은 머리글과 5행을 사용하세요.": [
  "예시와 같은 머리글과 5행을 사용하세요.",
  "Use the example header and five rows.",
  "例と同じヘッダーと5行を使用してください。"
 ],
 "각 행에는 0~12 범위의 정수 9개만 입력하세요.": [
  "각 행에는 0~12 범위의 정수 9개만 입력하세요.",
  "Enter exactly nine integers from 0 to 12 per row.",
  "各行に0～12の整数を9個だけ入力してください。"
 ],
 "대": [
  "대",
  "devices",
  "台"
 ],
 "/4 정상": [
  "/4 정상",
  "/4 online",
  "／4 正常"
 ],
 "예약 해제됨": [
  "예약 해제됨",
  "Booking released",
  "予約解除済み"
 ],
 "해제": [
  "해제",
  "Release",
  "解除"
 ],
 "분 확보": [
  "분 확보",
  "min recovered",
  "分確保"
 ],
 "모의 예약만 해제했습니다. 초기화로 다시 시작하세요.": [
  "모의 예약만 해제했습니다. 초기화로 다시 시작하세요.",
  "Only the simulated booking was released. Reset to start again.",
  "模擬予約のみ解除しました。リセットして再開してください。"
 ],
 "10분 이상 연속 공실입니다. 현장 확인 후 모의 예약을 해제할 수 있습니다.": [
  "10분 이상 연속 공실입니다. 현장 확인 후 모의 예약을 해제할 수 있습니다.",
  "Vacant for at least 10 consecutive minutes. Verify on site before releasing the simulated booking.",
  "10分以上連続で空室です。現地確認後に模擬予約を解除できます。"
 ],
 "BLE 신호와 공실 판단이 다릅니다. 기기 수를 인원으로 환산하지 않습니다.": [
  "BLE 신호와 공실 판단이 다릅니다. 기기 수를 인원으로 환산하지 않습니다.",
  "BLE signals conflict with vacancy. Device counts are not converted to people.",
  "BLE信号と空室判定が矛盾しています。機器数を人数には換算しません。"
 ],
 "모의 CO₂가 설정값을 넘었습니다. 환기 강화 요청을 표시합니다.": [
  "모의 CO₂가 설정값을 넘었습니다. 환기 강화 요청을 표시합니다.",
  "Simulated CO₂ exceeds the threshold. A ventilation boost request is shown.",
  "模擬CO₂が設定値を超えたため換気強化の依頼を表示します。"
 ],
 "시간을 움직여 재실과 공기질에 따른 제어 변화를 확인하세요.": [
  "시간을 움직여 재실과 공기질에 따른 제어 변화를 확인하세요.",
  "Adjust time to see controls respond to occupancy and air quality.",
  "時刻を動かして在室と空気質による制御の変化を確認してください。"
 ],
 "시작 후 10분간 입실을 기다립니다. 재생하거나 시간을 옮겨 보세요.": [
  "시작 후 10분간 입실을 기다립니다. 재생하거나 시간을 옮겨 보세요.",
  "Waiting for entry for the first 10 minutes. Play or adjust time.",
  "開始後10分間は入室を待ちます。再生または時刻変更をお試しください。"
 ],
 "재실과 공기질을 확인할 수 없어 예약과 조명 상태를 유지합니다.": [
  "재실과 공기질을 확인할 수 없어 예약과 조명 상태를 유지합니다.",
  "Occupancy and air quality unavailable. Booking and lighting are unchanged.",
  "在室と空気質を確認できないため予約と照明を維持します。"
 ],
 "조명 수신기 보고가 누락돼 예약 해제와 자동 감광을 보류합니다.": [
  "조명 수신기 보고가 누락돼 예약 해제와 자동 감광을 보류합니다.",
  "Lighting receiver reports missing. Release and automatic dimming are on hold.",
  "照明受信機の報告がないため予約解除と自動減光を保留します。"
 ],
 "정지 Ⅱ": [
  "정지 Ⅱ",
  "Pause Ⅱ",
  "一時停止 Ⅱ"
 ],
 "2KB 이하의 예약 건수 파일만 사용하세요.": [
  "2KB 이하의 예약 건수 파일만 사용하세요.",
  "Use a booking count file no larger than 2 KB.",
  "2 KB以下の予約件数ファイルを使用してください。"
 ],
 "내 CSV · 같은 요일 5주 · 12실 기준": [
  "내 CSV · 같은 요일 5주 · 12실 기준",
  "My CSV · Same weekday for 5 weeks · 12 rooms",
  "自分のCSV · 同じ曜日5週分 · 12室"
 ],
 "합성 예약 이력 · 같은 요일 5주 · 12실 기준": [
  "합성 예약 이력 · 같은 요일 5주 · 12실 기준",
  "Synthetic bookings · Same weekday for 5 weeks · 12 rooms",
  "合成予約履歴 · 同じ曜日5週分 · 12室"
 ],
 "시 최대": [
  "시 최대",
  "h peak",
  "時 最大"
 ],
 "실 예상": [
  "실 예상",
  "rooms expected",
  "室予想"
 ],
 "시 · 여유": [
  "시 · 여유",
  "h · Spare capacity",
  "時 · 空き"
 ],
 "실.": [
  "실.",
  "rooms.",
  "室。"
 ],
 "대체 시간 안내를 준비하세요.": [
  "대체 시간 안내를 준비하세요.",
  "Prepare alternative time suggestions.",
  "代替時間の案内を準備してください。"
 ],
 "예상 수요가 공급 이내입니다.": [
  "예상 수요가 공급 이내입니다.",
  "Expected demand is within capacity.",
  "予想需要は供給の範囲内です。"
 ],
 "과거 검증 오차": [
  "과거 검증 오차",
  "Historical validation error",
  "過去データの検証誤差"
 ],
 "관측 목록 형식 오류": [
  "관측 목록 형식 오류",
  "Invalid observation list",
  "観測一覧の形式エラー"
 ],
 "행": [
  "행",
  "row",
  "行"
 ],
 "행 형식 오류": [
  "행 형식 오류",
  "invalid row format",
  "行の形式エラー"
 ],
 "날짜·시각 오류": [
  "날짜·시각 오류",
  "invalid date or time",
  "日時エラー"
 ],
 "시각 역순": [
  "시각 역순",
  "timestamps out of order",
  "時刻が逆順"
 ],
 "농도 오류": [
  "농도 오류",
  "invalid concentration",
  "濃度エラー"
 ],
 "누락 구간": [
  "누락 구간",
  "missing interval",
  "欠測区間"
 ],
 "중복 구간": [
  "중복 구간",
  "duplicate interval",
  "重複区間"
 ],
 "행)": [
  "행)",
  "rows)",
  "行）"
 ],
 "관측 수 불일치": [
  "관측 수 불일치",
  "Observation count mismatch",
  "観測件数不一致"
 ],
 "건 / 96건": [
  "건 / 96건",
  "readings / 96",
  "件／96件"
 ],
 "외": [
  "외",
  "more",
  "ほか"
 ],
 "환기 강화": [
  "환기 강화",
  "Boost ventilation",
  "換気強化"
 ],
 "보류": [
  "보류",
  "Hold",
  "保留"
 ],
 "전환 +": [
  "전환 +",
  "Switches +",
  "切替 +"
 ],
 "회 · 초과 추정 +": [
  "회 · 초과 추정 +",
  "times · Estimated exceedance +",
  "回 · 推定超過 +"
 ],
 "첫 시간 · 비교 기준": [
  "첫 시간 · 비교 기준",
  "First hour · Baseline",
  "最初の時間 · 比較基準"
 ],
 "분은 초과 여부를 알 수 없습니다.": [
  "분은 초과 여부를 알 수 없습니다.",
  "min with unknown exceedance status.",
  "分は超過の有無が不明です。"
 ],
 "기준을 넘는 관측이 이어져도 상태가 같으면 전환은 늘지 않습니다.": [
  "기준을 넘는 관측이 이어져도 상태가 같으면 전환은 늘지 않습니다.",
  "Consecutive high readings add no switches if the state stays the same.",
  "基準超過が続いても状態が同じなら切替回数は増えません。"
 ],
 "직전 유효 판단에서": [
  "직전 유효 판단에서",
  "Previous valid decision",
  "直前の有効判定から"
 ],
 "상태로 바뀌었습니다.": [
  "상태로 바뀌었습니다.",
  "is the new state.",
  "に変わりました。"
 ],
 "관측값과 환기 판단을 따로 비교하세요.": [
  "관측값과 환기 판단을 따로 비교하세요.",
  "Compare readings and ventilation decisions separately.",
  "観測値と換気判定は別々に比較してください。"
 ],
 "판단 보류 · 전량 미수신입니다. 센서 연결과 현장 상태를 확인하세요.": [
  "판단 보류 · 전량 미수신입니다. 센서 연결과 현장 상태를 확인하세요.",
  "Decision on hold · No readings received. Check sensor connection and site conditions.",
  "判定保留 · 全件未受信です。センサー接続と現場の状態を確認してください。"
 ],
 "/4건 수신. 다른 시점의 관측값을 확보한 뒤 재확인하세요.": [
  "/4건 수신. 다른 시점의 관측값을 확보한 뒤 재확인하세요.",
  "/4 received. Obtain readings from other times and reassess.",
  "／4件受信。別の時点の観測値を確保して再確認してください。"
 ],
 "(1건 미수신)": [
  "(1건 미수신)",
  "(1 missing)",
  "(1件未受信)"
 ],
 "개 시간대": [
  "개 시간대",
  "hourly intervals",
  "時間帯"
 ],
 "원본과 판단이 다른 시간대가 없습니다.": [
  "원본과 판단이 다른 시간대가 없습니다.",
  "No hourly decisions differ from the original.",
  "元の判定と異なる時間帯はありません。"
 ],
 "추가 점검할 시간대가 없습니다.": [
  "추가 점검할 시간대가 없습니다.",
  "No other hours to review.",
  "追加点検が必要な時間帯はありません。"
 ],
 "/4건 수신": [
  "/4건 수신",
  "/4 received",
  "／4件受信"
 ],
 "판단이 바뀌는 추가 지연 사례가 없습니다.": [
  "판단이 바뀌는 추가 지연 사례가 없습니다.",
  "No extra delay changes the decision.",
  "追加遅延で判定が変わるケースはありません。"
 ],
 "건)": [
  "건)",
  "readings)",
  "件）"
 ],
 "하루 기록에 운영 검토 보류 구간이 없습니다.": [
  "하루 기록에 운영 검토 보류 구간이 없습니다.",
  "No operational review holds today.",
  "1日の記録に運用確認の保留区間はありません。"
 ],
 "시간 연속 보류": [
  "시간 연속 보류",
  "consecutive hours on hold",
  "時間連続保留"
 ],
 "건 수신": [
  "건 수신",
  "readings received",
  "件受信"
 ],
 "보류 시작": [
  "보류 시작",
  "Hold begins",
  "保留開始"
 ],
 "기록 종료까지 미복구": [
  "기록 종료까지 미복구",
  "Unresolved at end of record",
  "記録終了まで未復旧"
 ],
 "/4건 · 모의": [
  "/4건 · 모의",
  "/4 · Simulation",
  "／4件 · 模擬"
 ],
 "/ 검토": [
  "/ 검토",
  "/ Review",
  "／確認"
 ],
 "모의 환기 강화": [
  "모의 환기 강화",
  "Simulated boost",
  "模擬換気強化"
 ],
 "모의 대기": [
  "모의 대기",
  "Simulated standby",
  "模擬待機"
 ],
 "시간": [
  "시간",
  "hours",
  "時間"
 ],
 "4개 관측값 평균": [
  "4개 관측값 평균",
  "Mean of 4 readings",
  "観測4件の平均"
 ],
 "강화": [
  "강화",
  "Boost",
  "強化"
 ],
 "시대까지 누적": [
  "시대까지 누적",
  "h · Cumulative through this hour",
  "時台までの累計"
 ],
 "관측 부족 · 오차 범위와 판단 모두 보류": [
  "관측 부족 · 오차 범위와 판단 모두 보류",
  "Too few readings · Error range and decision pending",
  "観測不足 · 誤差範囲と判定を保留"
 ],
 "대기와 강화 모두 가능 · 측정값 확인": [
  "대기와 강화 모두 가능 · 측정값 확인",
  "Standby or boost possible · Check readings",
  "待機・強化の両方が可能 · 測定値を確認"
 ],
 "하루 강화": [
  "하루 강화",
  "Daily boost",
  "1日の強化"
 ],
 "시간 · 보류": [
  "시간 · 보류",
  "h · Hold",
  "時間 · 保留"
 ],
 "판단이 달라질 수 있는 시간 보기 (": [
  "판단이 달라질 수 있는 시간 보기 (",
  "View hours where decisions may change (",
  "判定が変わり得る時間を表示（"
 ],
 "개)": [
  "개)",
  "intervals)",
  "件）"
 ],
 "판단 변경 가능 구간 없음": [
  "판단 변경 가능 구간 없음",
  "No hours with potential changes",
  "判定変更の可能性がある区間なし"
 ],
 "수신 가정 시 마감 판단과 처음 달라집니다.": [
  "수신 가정 시 마감 판단과 처음 달라집니다.",
  "assumed arrival marks the first change from the cutoff decision.",
  "受信と仮定すると締切時の判定から初めて変わります。"
 ],
 "늦은 값을 반영해도 마감 판단은 같습니다.": [
  "늦은 값을 반영해도 마감 판단은 같습니다.",
  "Late readings do not change the cutoff decision.",
  "遅着値を含めても締切時の判定は同じです。"
 ],
 "포함": [
  "포함",
  "Included",
  "含む"
 ],
 "마감 후": [
  "마감 후",
  "After cutoff",
  "締切後"
 ],
 "한 건 더 늦으면": [
  "한 건 더 늦으면",
  "One more late reading",
  "さらに1件遅れると"
 ],
 "가지 중": [
  "가지 중",
  "cases tested",
  "通りのうち"
 ],
 "가지 판단 변경": [
  "가지 판단 변경",
  "decisions change",
  "通りで判定変更"
 ],
 "이미 판단 보류 중 · 추가 지연 비교 불가": [
  "이미 판단 보류 중 · 추가 지연 비교 불가",
  "Already on hold · Cannot compare additional delays",
  "判定保留中 · 追加遅延の比較不可"
 ],
 "마감 전": [
  "마감 전",
  "Before cutoff",
  "締切前"
 ],
 "건 · 2건 미만으로 판단 보류": [
  "건 · 2건 미만으로 판단 보류",
  "readings · Hold below 2",
  "件 · 2件未満のため判定保留"
 ],
 "08시부터 수신 조건이 달라집니다.": [
  "08시부터 수신 조건이 달라집니다.",
  "Delivery conditions change at 08:00.",
  "08時から受信条件が変わります。"
 ],
 "초과 추정이 짧아도 공기가 개선됐다고 볼 수 없습니다. 10시 복구와 비교하세요.": [
  "초과 추정이 짧아도 공기가 개선됐다고 볼 수 없습니다. 10시 복구와 비교하세요.",
  "A shorter estimated exceedance does not prove better air quality. Compare with recovery at 10:00.",
  "推定超過時間が短くても空気が改善したとは限りません。10時の復旧と比較してください。"
 ],
 "강화 시점은 원본 08시, 지연 09시, 누락 10시입니다. 하루 전환은 모두 2회입니다. 전환을 줄이려는 경우에도 첫 강화가 늦어지는지 함께 확인하세요. 환기 효과는 추정하지 않습니다.": [
  "강화 시점은 원본 08시, 지연 09시, 누락 10시입니다. 하루 전환은 모두 2회입니다. 전환을 줄이려는 경우에도 첫 강화가 늦어지는지 함께 확인하세요. 환기 효과는 추정하지 않습니다.",
  "Boost starts at 08:00 with original readings, 09:00 with delays and 10:00 with losses. All have two daily switches. When reducing switches, also check for a later first boost. Ventilation effects are not estimated.",
  "強化開始は元データで08時、遅延で09時、欠測で10時です。切替はすべて1日2回です。切替を減らす場合も初回強化の遅れを確認してください。換気効果は推定しません。"
 ],
 "가정 적용 중": [
  "가정 적용 중",
  "Scenario active",
  "仮定を適用中"
 ],
 "→ 누락 시 보류 / 지연 시": [
  "→ 누락 시 보류 / 지연 시",
  "→ Hold if missing / If delayed",
  "→ 欠測時は保留／遅延時"
 ],
 "10시 수신 복구 · 이전 미수신 구간은 유지": [
  "10시 수신 복구 · 이전 미수신 구간은 유지",
  "10:00 delivery restored · Earlier gaps retained",
  "10時に受信復旧 · 過去の未受信区間は維持"
 ],
 "가정 적용 전 · 현재 판단 동일": [
  "가정 적용 전 · 현재 판단 동일",
  "Before scenario · Same decision",
  "仮定適用前 · 現在の判定は同じ"
 ],
 "2025-03-22 · 실측 저장본 · 96개 구간 확인 · 실시간 아님": [
  "2025-03-22 · 실측 저장본 · 96개 구간 확인 · 실시간 아님",
  "2025-03-22 · Archived readings · 96 intervals verified · Not live",
  "2025-03-22 · 実測保存データ · 96区間確認 · リアルタイムではありません"
 ],
 "수동 탐색": [
  "수동 탐색",
  "Manual navigation",
  "手動移動"
 ],
 "정지": [
  "정지",
  "Pause",
  "一時停止"
 ],
 "저장본 판단 보류 · 원본 행과 15분 구간을 확인하세요.": [
  "저장본 판단 보류 · 원본 행과 15분 구간을 확인하세요.",
  "Archive decision on hold · Check raw rows and 15-minute intervals.",
  "保存データの判定保留 · 元の行と15分区間を確認してください。"
 ],
 "저장본 불러오기 실패 · 실시간 연결 없음 · 측정 판단 보류": [
  "저장본 불러오기 실패 · 실시간 연결 없음 · 측정 판단 보류",
  "Archive load failed · No live feed · Decision on hold",
  "保存データ読込失敗 · リアルタイム接続なし · 判定保留"
 ],
 "장애 시 보류 · 50실·분 회수 / 오해제 1건 · 6명 영향. 비용은 중단 30.00점, 보행 5.64점, 미배정 0.00점입니다.": [
  "장애 시 보류 · 50실·분 회수 / 오해제 1건 · 6명 영향. 비용은 중단 30.00점, 보행 5.64점, 미배정 0.00점입니다.",
  "Hold on outage · 50 room-min recovered / 1 false release affecting 6 people. Costs in points: interruption 30.00, walking 5.64, unseated 0.00.",
  "障害時保留 · 50室・分回収／誤解除1件・6人に影響。中断30.00点、歩行5.64点、未割当0.00点です。"
 ],
 "예약 가능 · 여유 1석. 추천 A·D실 · 조건을 만족하면서 남는 좌석이 가장 적습니다. 시간표를 눌러 방과 시각을 바꿔 보세요.": [
  "예약 가능 · 여유 1석. 추천 A·D실 · 조건을 만족하면서 남는 좌석이 가장 적습니다. 시간표를 눌러 방과 시각을 바꿔 보세요.",
  "Available · 1 spare seat. Rooms A and D best fit your group with the fewest spare seats. Tap the schedule to change room or time.",
  "予約可 · 余り1席。条件に合い余り席が最少のA・D室がおすすめです。時間表で部屋と時刻を変更できます。"
 ],
 "현재 선택 · 장애 시 보류 · 손익분기 약 0.713점/실·분 / 오해제 한도 1건 초과 · 점수와 무관하게 제외": [
  "현재 선택 · 장애 시 보류 · 손익분기 약 0.713점/실·분 / 오해제 한도 1건 초과 · 점수와 무관하게 제외",
  "Selected · Hold on outage · Break-even ≈ 0.713 pts/room-min / 1 false release over limit · Excluded regardless of score",
  "現在の選択 · 障害時保留 · 損益分岐点 約0.713点／室・分 · 誤解除上限を1件超過のため点数にかかわらず除外"
 ],
 "Contains Parliamentary information licensed under the": [
  "Contains Parliamentary information licensed under the",
  "Contains Parliamentary information licensed under the",
  "次のライセンスに基づく議会情報を含みます"
 ],
 "전체 6실 예상 · 회수 50 → 100실·분 / 오해제 1 → 1건": [
  "전체 6실 예상 · 회수 50 → 100실·분 / 오해제 1 → 1건",
  "6 rooms · Recovery 50 → 100 room-min / False releases 1 → 1",
  "全6室予測 · 回収50 → 100室・分／誤解除1 → 1件"
 ],
 "전체 6실 예상 · 회수 50 → 46실·분 / 오해제 1 → 0건": [
  "전체 6실 예상 · 회수 50 → 46실·분 / 오해제 1 → 0건",
  "6 rooms · Recovery 50 → 46 room-min / False releases 1 → 0",
  "全6室予測 · 回収50 → 46室・分／誤解除1 → 0件"
 ],
 "합성 단지 · 3개 동 · 100개 층 · 600실 오늘 09:00": [
  "합성 단지 · 3개 동 · 100개 층 · 600실 오늘 09:00",
  "Simulated campus · 3 buildings · 100 floors · 600 rooms · Today 09:00",
  "仮想キャンパス · 3棟 · 計100フロア · 600室 · 今日09:00"
 ],
 "정책에 따라 판정이 달라지는 방 4실 · A, B, C, D": [
  "정책에 따라 판정이 달라지는 방 4실 · A, B, C, D",
  "4 rooms with policy-dependent outcomes · A, B, C, D",
  "方針で判定が変わる4室 · A, B, C, D"
 ],
 "예약 가능한 방 중 남는 좌석이 가장 적습니다. 여유 1석": [
  "예약 가능한 방 중 남는 좌석이 가장 적습니다. 여유 1석",
  "Best fit among available rooms · 1 spare seat",
  "空室の中で余り席が最少です。余り1席"
 ],
 "유예 10분 · 모의 점수 · 예약 유지 기준 0점": [
  "유예 10분 · 모의 점수 · 예약 유지 기준 0점",
  "Grace period 10 min · Simulated score · Keeping the booking scores 0 points",
  "猶予10分 · 模擬スコア · 予約維持は0点"
 ],
 "오해제된 방은 B입니다. 6명이 이동 대상입니다.": [
  "오해제된 방은 B입니다. 6명이 이동 대상입니다.",
  "Room B was released in error. Six people need to move.",
  "B室が誤解除されました。6人が移動対象です。"
 ],
 "추천 회의실 · 3명 · 09:00–09:30": [
  "추천 회의실 · 3명 · 09:00–09:30",
  "Suggested room · 3 people · 09:00–09:30",
  "おすすめ会議室 · 3人 · 09:00–09:30"
 ],
 "같은 시각 다른 층 · A-02 여울 4인 ›": [
  "같은 시각 다른 층 · A-02 여울 4인 ›",
  "Same time on another floor · A-02 Brook · 4 seats ›",
  "同時刻の別フロア · A-02 せせらぎ 4人 ›"
 ],
 "3. D실 · 센서 장애 · 미회수 50분": [
  "3. D실 · 센서 장애 · 미회수 50분",
  "3. Room D · Sensor outage · 50 min unrecovered",
  "3. D室 · センサー障害 · 未回収50分"
 ],
 "4인실 · 화면 · 화상 · 여유 1석": [
  "4인실 · 화면 · 화상 · 여유 1석",
  "4 seats · Display · Video · 1 spare seat",
  "4人用 · モニター · ビデオ会議 · 余り1席"
 ],
 "B실 · 6명 406 m · 5.64분": [
  "B실 · 6명 406 m · 5.64분",
  "Room B · 6 people · 406 m · 5.64 min",
  "B室 · 6人 406 m · 5.64分"
 ],
 "3명에게 추천 · 09:00–09:30": [
  "3명에게 추천 · 09:00–09:30",
  "Recommended for 3 · 09:00–09:30",
  "3人におすすめ · 09:00–09:30"
 ],
 "배정자 합계 406 m · 5.64분": [
  "배정자 합계 406 m · 5.64분",
  "Total for seated people · 406 m · 5.64 min",
  "割当者合計 406 m · 5.64分"
 ],
 "09:00 · 30분 4/6실 가능": [
  "09:00 · 30분 4/6실 가능",
  "09:00 · 30 min · 4/6 rooms available",
  "09:00 · 30分 6室中4室利用可"
 ],
 "장애 시 보류 · 우선 점검 3실": [
  "장애 시 보류 · 우선 점검 3실",
  "Hold on outage · 3 rooms to review",
  "障害時保留 · 優先点検3室"
 ],
 "09:00 · A실 여울 · 4석": [
  "09:00 · A실 여울 · 4석",
  "09:00 · Room A Brook · 4 seats",
  "09:00 · A室 せせらぎ · 4席"
 ],
 "ROOM INTELLIGENCE": [
  "ROOM INTELLIGENCE",
  "ROOM INTELLIGENCE",
  "会議室インテリジェンス"
 ],
 "예약 가능 400 / 600실": [
  "예약 가능 400 / 600실",
  "400 of 600 rooms available",
  "600室中400室予約可"
 ],
 "AETHERION / 회의실": [
  "AETHERION / 회의실",
  "AETHERION / Meeting rooms",
  "AETHERION / 会議室"
 ],
 "유예 10분 · 합성 6실": [
  "유예 10분 · 합성 6실",
  "10 min grace · 6 simulated rooms",
  "猶予10分 · 仮想6室"
 ],
 "1. B실 · 오해제 6명": [
  "1. B실 · 오해제 6명",
  "1. Room B · 6 people displaced",
  "1. B室 · 誤解除6人"
 ],
 "공용 복도 · 모의 배치": [
  "공용 복도 · 모의 배치",
  "Shared corridor · Simulated layout",
  "共用廊下 · 模擬配置"
 ],
 "대체 좌석 · 6명 배정": [
  "대체 좌석 · 6명 배정",
  "Alternative seats · 6 seated",
  "代替席 · 6人割当"
 ],
 "지금 가능 · 09:00": [
  "지금 가능 · 09:00",
  "Available now · 09:00",
  "今すぐ利用可 · 09:00"
 ],
 "오해제 비용 35.64점": [
  "오해제 비용 35.64점",
  "False-release cost 35.64 pts",
  "誤解除コスト35.64点"
 ],
 "2. C실 · 센서 장애": [
  "2. C실 · 센서 장애",
  "2. Room C · Sensor outage",
  "2. C室 · センサー障害"
 ],
 "A실 여울 · D실 뜰": [
  "A실 여울 · D실 뜰",
  "Room A Brook · Room D Garden",
  "A室 せせらぎ · D室 庭"
 ],
 "여울 · 1석 여유 ›": [
  "여울 · 1석 여유 ›",
  "Brook · 1 spare seat ›",
  "せせらぎ · 余り1席 ›"
 ],
 "오해제 비용 0.00점": [
  "오해제 비용 0.00점",
  "False-release cost 0.00 pts",
  "誤解除コスト0.00点"
 ],
 "유예 14분으로 변경": [
  "유예 14분으로 변경",
  "Set grace period to 14 min",
  "猶予を14分に変更"
 ],
 "회의실 / 가상 체험": [
  "회의실 / 가상 체험",
  "Meeting rooms / Simulation",
  "会議室／仮想体験"
 ],
 "A동 1층 · 여울": [
  "A동 1층 · 여울",
  "Building A, level 1 · Brook",
  "A棟1階 · せせらぎ"
 ],
 "예약 정보 확인 ›": [
  "예약 정보 확인 ›",
  "Review booking ›",
  "予約情報を確認 ›"
 ],
 "09:05로 이동": [
  "09:05로 이동",
  "Go to 09:05",
  "09:05へ移動"
 ],
 "09:10 판정": [
  "09:10 판정",
  "09:10 decision",
  "09:10 判定"
 ],
 "09:00 예약": [
  "09:00 예약",
  "Book at 09:00",
  "09:00 予約"
 ],
 "4/4 정상": [
  "4/4 정상",
  "4/4 online",
  "4/4 正常"
 ],
 "회수 50분": [
  "회수 50분",
  "50 min recovered",
  "回収50分"
 ],
 "미배정 0명": [
  "미배정 0명",
  "No one unseated",
  "未割当0人"
 ],
 "가능 ›": [
  "가능 ›",
  "Available ›",
  "利用可 ›"
 ],
 "재생 ▷": [
  "재생 ▷",
  "Play ▷",
  "再生 ▷"
 ],
 "회전 ↻": [
  "회전 ↻",
  "Rotate ↻",
  "回転 ↻"
 ],
 "장애 시 보류 · 유예 14분 | 재사용 50 → 46분 · 오해제 1 → 0건": [
  "장애 시 보류 · 유예 14분 | 재사용 50 → 46분 · 오해제 1 → 0건",
  "Hold on outage · 14 min grace | Reuse 50 → 46 min · False releases 1 → 0",
  "障害時保留 · 猶予14分 | 再利用50 → 46分 · 誤解除1 → 0件"
 ],
 "· 실제 예약·접근 권한과 연결되지 않은 모의 화면입니다. 이 탭의 상태는 새로고침하면 사라집니다.": [
  "· 실제 예약·접근 권한과 연결되지 않은 모의 화면입니다. 이 탭의 상태는 새로고침하면 사라집니다.",
  "· Simulation only. No connection to real bookings or access controls. Reloading clears this tab's changes.",
  "· 実際の予約や入退室権限とは連動しない模擬画面です。再読み込みでこのタブの状態は消えます。"
 ],
 "합성 공기질 CO₂ 840 ppm · PM2.5 11 µg/m³": [
  "합성 공기질 CO₂ 840 ppm · PM2.5 11 µg/m³",
  "Simulated air quality CO₂ 840 ppm · PM2.5 11 µg/m³",
  "模擬空気質 CO₂ 840 ppm · PM2.5 11 µg/m³"
 ],
 "합성 공기질 CO₂ 920 ppm · PM2.5 15 µg/m³": [
  "합성 공기질 CO₂ 920 ppm · PM2.5 15 µg/m³",
  "Simulated air quality CO₂ 920 ppm · PM2.5 15 µg/m³",
  "模擬空気質 CO₂ 920 ppm · PM2.5 15 µg/m³"
 ],
 "합성 공기질 CO₂ 780 ppm · PM2.5 13 µg/m³": [
  "합성 공기질 CO₂ 780 ppm · PM2.5 13 µg/m³",
  "Simulated air quality CO₂ 780 ppm · PM2.5 13 µg/m³",
  "模擬空気質 CO₂ 780 ppm · PM2.5 13 µg/m³"
 ],
 "합성 공기질 CO₂ 610 ppm · PM2.5 8 µg/m³": [
  "합성 공기질 CO₂ 610 ppm · PM2.5 8 µg/m³",
  "Simulated air quality CO₂ 610 ppm · PM2.5 8 µg/m³",
  "模擬空気質 CO₂ 610 ppm · PM2.5 8 µg/m³"
 ],
 "미배정 0 → 0명 · 오해제 비용 35.64 → 35.64점": [
  "미배정 0 → 0명 · 오해제 비용 35.64 → 35.64점",
  "Unseated 0 → 0 · False-release cost 35.64 → 35.64 pts",
  "未割当 0 → 0人 · 誤解除コスト 35.64 → 35.64点"
 ],
 "합성 공기질 CO₂ 680 ppm · PM2.5 9 µg/m³": [
  "합성 공기질 CO₂ 680 ppm · PM2.5 9 µg/m³",
  "Simulated air quality CO₂ 680 ppm · PM2.5 9 µg/m³",
  "模擬空気質 CO₂ 680 ppm · PM2.5 9 µg/m³"
 ],
 "합성 공기질 CO₂ 710 ppm · PM2.5 7 µg/m³": [
  "합성 공기질 CO₂ 710 ppm · PM2.5 7 µg/m³",
  "Simulated air quality CO₂ 710 ppm · PM2.5 7 µg/m³",
  "模擬空気質 CO₂ 710 ppm · PM2.5 7 µg/m³"
 ],
 "미배정 0 → 0명 · 오해제 비용 35.64 → 0.00점": [
  "미배정 0 → 0명 · 오해제 비용 35.64 → 0.00점",
  "Unseated 0 → 0 · False-release cost 35.64 → 0.00 pts",
  "未割当 0 → 0人 · 誤解除コスト 35.64 → 0.00点"
 ],
 "순효과 14.36 → 46.00점 (+31.64점)": [
  "순효과 14.36 → 46.00점 (+31.64점)",
  "Net impact 14.36 → 46.00 pts (+31.64 pts)",
  "純効果 14.36 → 46.00点 (+31.64点)"
 ],
 "Open Parliament Licence v3.0": [
  "Open Parliament Licence v3.0",
  "Open Parliament Licence v3.0",
  "Open Parliament Licence v3.0"
 ],
 "순효과 14.36 → 64.36점 (+50.00점)": [
  "순효과 14.36 → 64.36점 (+50.00점)",
  "Net impact 14.36 → 64.36 pts (+50.00 pts)",
  "純効果 14.36 → 64.36点 (+50.00点)"
 ],
 "오해제 2건 · 이동 7.90분 · 미배정 0명": [
  "오해제 2건 · 이동 7.90분 · 미배정 0명",
  "False releases: 2 · Travel 7.90 min · Unseated 0 people",
  "誤解除 2件 · 移動 7.90分 · 未割当 0人"
 ],
 "오해제 1건 · 이동 5.64분 · 미배정 0명": [
  "오해제 1건 · 이동 5.64분 · 미배정 0명",
  "False releases: 1 · Travel 5.64 min · Unseated 0 people",
  "誤解除 1件 · 移動 5.64分 · 未割当 0人"
 ],
 "오해제 0건 · 이동 0.00분 · 미배정 0명": [
  "오해제 0건 · 이동 0.00분 · 미배정 0명",
  "False releases: 0 · Travel 0.00 min · Unseated 0 people",
  "誤解除 0件 · 移動 0.00分 · 未割当 0人"
 ],
 "A동 5층 · 4인실 · 화면 · 화상": [
  "A동 5층 · 4인실 · 화면 · 화상",
  "Building A, 5F · 4 seats · Display · Video",
  "A棟 5階 · 4人用 · モニター · ビデオ会議"
 ],
 "A동 2층 · 4인실 · 화면 · 화상": [
  "A동 2층 · 4인실 · 화면 · 화상",
  "Building A, 2F · 4 seats · Display · Video",
  "A棟 2階 · 4人用 · モニター · ビデオ会議"
 ],
 "A동 4층 · 4인실 · 화면 · 화상": [
  "A동 4층 · 4인실 · 화면 · 화상",
  "Building A, 4F · 4 seats · Display · Video",
  "A棟 4階 · 4人用 · モニター · ビデオ会議"
 ],
 "6번 좌석 81 m · 67.5초": [
  "6번 좌석 81 m · 67.5초",
  "Seat 6 81 m · 67.5 sec",
  "6番席 81 m · 67.5秒"
 ],
 "4번 좌석 61 m · 50.8초": [
  "4번 좌석 61 m · 50.8초",
  "Seat 4 61 m · 50.8 sec",
  "4番席 61 m · 50.8秒"
 ],
 "5번 좌석 71 m · 59.2초": [
  "5번 좌석 71 m · 59.2초",
  "Seat 5 71 m · 59.2 sec",
  "5番席 71 m · 59.2秒"
 ],
 "1번 좌석 61 m · 50.8초": [
  "1번 좌석 61 m · 50.8초",
  "Seat 1 61 m · 50.8 sec",
  "1番席 61 m · 50.8秒"
 ],
 "2번 좌석 71 m · 59.2초": [
  "2번 좌석 71 m · 59.2초",
  "Seat 2 71 m · 59.2 sec",
  "2番席 71 m · 59.2秒"
 ],
 "3번 좌석 61 m · 50.8초": [
  "3번 좌석 61 m · 50.8초",
  "Seat 3 61 m · 50.8 sec",
  "3番席 61 m · 50.8秒"
 ],
 "A동 5층 · 4인실 · 보드": [
  "A동 5층 · 4인실 · 보드",
  "Building A, 5F · 4 seats · Whiteboard",
  "A棟 5階 · 4人用 · ホワイトボード"
 ],
 "A동 2층 · 4인실 · 보드": [
  "A동 2층 · 4인실 · 보드",
  "Building A, 2F · 4 seats · Whiteboard",
  "A棟 2階 · 4人用 · ホワイトボード"
 ],
 "A동 1층 · 4인실 · 보드": [
  "A동 1층 · 4인실 · 보드",
  "Building A, 1F · 4 seats · Whiteboard",
  "A棟 1階 · 4人用 · ホワイトボード"
 ],
 "A동 4층 · 4인실 · 보드": [
  "A동 4층 · 4인실 · 보드",
  "Building A, 4F · 4 seats · Whiteboard",
  "A棟 4階 · 4人用 · ホワイトボード"
 ],
 "14분 후 도착 · 6명": [
  "14분 후 도착 · 6명",
  "14 min after start · 6 people",
  "14分後到着 · 6人"
 ],
 "7분 후 도착 · 2명": [
  "7분 후 도착 · 2명",
  "7 min after start · 2 people",
  "7分後到着 · 2人"
 ],
 "0분 후 도착 · 3명": [
  "0분 후 도착 · 3명",
  "0 min after start · 3 people",
  "0分後到着 · 3人"
 ],
 "0분 후 도착 · 1명": [
  "0분 후 도착 · 1명",
  "0 min after start · 1 person",
  "0分後到着 · 1人"
 ],
 "A-0201 · 여울": [
  "A-0201 · 여울",
  "A-0201 · Brook",
  "A-0201 · せせらぎ"
 ],
 "◈ AETHERION": [
  "◈ AETHERION",
  "◈ AETHERION",
  "◈ AETHERION"
 ],
 "A-0401 · 여울": [
  "A-0401 · 여울",
  "A-0401 · Brook",
  "A-0401 · せせらぎ"
 ],
 "A-0501 · 여울": [
  "A-0501 · 여울",
  "A-0501 · Brook",
  "A-0501 · せせらぎ"
 ],
 "C동 192/288": [
  "C동 192/288",
  "Building C, 192/288",
  "C棟 192/288"
 ],
 "B동 128/192": [
  "B동 128/192",
  "Building B, 128/192",
  "B棟 128/192"
 ],
 "CO₂ · ppm": [
  "CO₂ · ppm",
  "CO₂ · ppm",
  "CO₂ · ppm"
 ],
 "CC BY 4.0": [
  "CC BY 4.0",
  "CC BY 4.0",
  "CC BY 4.0"
 ],
 "A동 80/120": [
  "A동 80/120",
  "Building A, 80/120",
  "A棟 80/120"
 ],
 "별 · 10인실": [
  "별 · 10인실",
  "Star · 10 seats",
  "星 · 10人用"
 ],
 "여울 · 4인실": [
  "여울 · 4인실",
  "Brook · 4 seats",
  "せせらぎ · 4人用"
 ],
 "마루 · 8인실": [
  "마루 · 8인실",
  "Summit · 8 seats",
  "頂 · 8人用"
 ],
 "마루 · 8인": [
  "마루 · 8인",
  "Summit · 8 people",
  "頂 · 8人"
 ],
 "뜰 · 4인실": [
  "뜰 · 4인실",
  "Garden · 4 seats",
  "庭 · 4人用"
 ],
 "여울 · 4인": [
  "여울 · 4인",
  "Brook · 4 people",
  "せせらぎ · 4人"
 ],
 "숲 · 6인실": [
  "숲 · 6인실",
  "Forest · 6 seats",
  "森 · 6人用"
 ],
 "달 · 6인실": [
  "달 · 6인실",
  "Moon · 6 seats",
  "月 · 6人用"
 ],
 "오해제 3명": [
  "오해제 3명",
  "False releases: 3 people",
  "誤解除 3人"
 ],
 "오해제 6명": [
  "오해제 6명",
  "False releases: 6 people",
  "誤解除 6人"
 ],
 "Zenodo": [
  "Zenodo",
  "Zenodo",
  "Zenodo"
 ],
 "마감 전 수신한 값을 한 건씩 빼고 다시 계산합니다. *는 판단 변경이며 비율은 발생 확률이 아닙니다.": [
  "마감 전 수신한 값을 한 건씩 빼고 다시 계산합니다. *는 판단 변경이며 비율은 발생 확률이 아닙니다.",
  "Recalculate without each on-time reading in turn. * marks a changed decision. The ratio is not a probability.",
  "締切前の受信値を1件ずつ除いて再計算します。*は判定変更を示し、比率は発生確率ではありません。"
 ],
 "950 ppm 초과 관측 1건을 15분으로 추정합니다. 미수신은 별도 집계하며 보류 중 직전 상태를 유지합니다. 전환은 대기↔강화 변경만 셉니다.": [
  "950 ppm 초과 관측 1건을 15분으로 추정합니다. 미수신은 별도 집계하며 보류 중 직전 상태를 유지합니다. 전환은 대기↔강화 변경만 셉니다.",
  "Each reading above 950 ppm represents 15 minutes. Missing readings are counted separately. Holds retain the last state. Only switches between standby and boost count.",
  "950 ppm超の観測1件を15分と推定します。未受信は別集計し、保留中は直前の状態を維持します。待機と強化の間の切替のみ数えます。"
 ],
 "Room Intelligence · Aetherion": [
  "Room Intelligence · Aetherion",
  "Room Intelligence · Aetherion",
  "会議室インテリジェンス · Aetherion"
 ],
 "○ 예약 가능": [
  "○ 예약 가능",
  "○ Available",
  "○ 予約可"
 ],
 "회의실 모의 시각화": [
  "회의실 모의 시각화",
  "Meeting room simulation",
  "会議室の模擬表示"
 ],
 "A동": [
  "A동",
  "Building A",
  "A棟"
 ],
 "B동": [
  "B동",
  "Building B",
  "B棟"
 ],
 "C동": [
  "C동",
  "Building C",
  "C棟"
 ],
 "실·분": [
  "실·분",
  "room-min",
  "室・分"
 ],
 "인·분": [
  "인·분",
  "person-min",
  "人・分"
 ],
 "A실": [
  "A실",
  "Room A",
  "A室"
 ],
 "B실": [
  "B실",
  "Room B",
  "B室"
 ],
 "C실": [
  "C실",
  "Room C",
  "C室"
 ],
 "D실": [
  "D실",
  "Room D",
  "D室"
 ],
 "E실": [
  "E실",
  "Room E",
  "E室"
 ],
 "F실": [
  "F실",
  "Room F",
  "F室"
 ],
 "A동 예약 가능": [
  "A동 예약 가능",
  "Available in building A",
  "A棟の空室"
 ],
 "B동 예약 가능": [
  "B동 예약 가능",
  "Available in building B",
  "B棟の空室"
 ],
 "C동 예약 가능": [
  "C동 예약 가능",
  "Available in building C",
  "C棟の空室"
 ],
 "1일 전 이용률": [
  "1일 전 이용률",
  "Utilization 1 day ago",
  "1日前の利用率"
 ],
 "2일 전 이용률": [
  "2일 전 이용률",
  "Utilization 2 days ago",
  "2日前の利用率"
 ],
 "3일 전 이용률": [
  "3일 전 이용률",
  "Utilization 3 days ago",
  "3日前の利用率"
 ],
 "4일 전 이용률": [
  "4일 전 이용률",
  "Utilization 4 days ago",
  "4日前の利用率"
 ],
 "5일 전 이용률": [
  "5일 전 이용률",
  "Utilization 5 days ago",
  "5日前の利用率"
 ],
 "5분 유예 시 잔여 시간": [
  "5분 유예 시 잔여 시간",
  "Time left with 5 min grace",
  "猶予5分での残り時間"
 ],
 "10분 유예 시 잔여 시간": [
  "10분 유예 시 잔여 시간",
  "Time left with 10 min grace",
  "猶予10分での残り時間"
 ],
 "15분 유예 시 잔여 시간": [
  "15분 유예 시 잔여 시간",
  "Time left with 15 min grace",
  "猶予15分での残り時間"
 ],
 "20분 유예 시 잔여 시간": [
  "20분 유예 시 잔여 시간",
  "Time left with 20 min grace",
  "猶予20分での残り時間"
 ],
 "25분 유예 시 잔여 시간": [
  "25분 유예 시 잔여 시간",
  "Time left with 25 min grace",
  "猶予25分での残り時間"
 ],
 "00시": [
  "00시",
  "00:00",
  "00時"
 ],
 "01시": [
  "01시",
  "01:00",
  "01時"
 ],
 "02시": [
  "02시",
  "02:00",
  "02時"
 ],
 "03시": [
  "03시",
  "03:00",
  "03時"
 ],
 "04시": [
  "04시",
  "04:00",
  "04時"
 ],
 "05시": [
  "05시",
  "05:00",
  "05時"
 ],
 "06시": [
  "06시",
  "06:00",
  "06時"
 ],
 "12시": [
  "12시",
  "12:00",
  "12時"
 ],
 "13시": [
  "13시",
  "13:00",
  "13時"
 ],
 "14시": [
  "14시",
  "14:00",
  "14時"
 ],
 "15시": [
  "15시",
  "15:00",
  "15時"
 ],
 "16시": [
  "16시",
  "16:00",
  "16時"
 ],
 "17시": [
  "17시",
  "17:00",
  "17時"
 ],
 "18시": [
  "18시",
  "18:00",
  "18時"
 ],
 "19시": [
  "19시",
  "19:00",
  "19時"
 ],
 "20시": [
  "20시",
  "20:00",
  "20時"
 ],
 "21시": [
  "21시",
  "21:00",
  "21時"
 ],
 "22시": [
  "22시",
  "22:00",
  "22時"
 ],
 "9시": [
  "9시",
  "09:00",
  "9時"
 ],
 "4석": [
  "4석",
  "4 seats",
  "4席"
 ],
 "6석": [
  "6석",
  "6 seats",
  "6席"
 ],
 "8석": [
  "8석",
  "8 seats",
  "8席"
 ],
 "10석": [
  "10석",
  "10 seats",
  "10席"
 ],
 "12석": [
  "12석",
  "12 seats",
  "12席"
 ],
 "4인실": [
  "4인실",
  "4 seats",
  "4人用"
 ],
 "6인실": [
  "6인실",
  "6 seats",
  "6人用"
 ],
 "8인실": [
  "8인실",
  "8 seats",
  "8人用"
 ],
 "10인실": [
  "10인실",
  "10 seats",
  "10人用"
 ],
 "12인실": [
  "12인실",
  "12 seats",
  "12人用"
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
 if(lang==='en'&&value)value=value.replace(/\b1 rooms to review\b/,'1 room to review')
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
