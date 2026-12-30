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
 "두 계수기가 여러 번 일치할 때까지 기다리면 오판이 줄어들까?": [
  "두 계수기가 여러 번 일치할 때까지 기다리면 오판이 줄어들까?",
  "Do repeated matches between counters reduce errors?",
  "2台のカウンターの値が何度も一致するまで待つと誤判定は減る？"
 ],
 "모의 실험 8건 · 각 120분": [
  "모의 실험 8건 · 각 120분",
  "Independent simulation · 8 cases × 120 min",
  "独立した合成実験 · 8例 × 120分"
 ],
 "빈 층 4건과 사람이 가만히 있는 층 4건을 같은 조건에서 비교합니다. 위에서 하루 재생 설정을 바꿔도 이 결과는 달라지지 않습니다.": [
  "빈 층 4건과 사람이 가만히 있는 층 4건을 같은 조건에서 비교합니다. 위에서 하루 재생 설정을 바꿔도 이 결과는 달라지지 않습니다.",
  "Each policy uses the same four empty and four still-occupant cases, independent of daily replay settings.",
  "各方針に無人4例と静止した在室者がいる4例を共通で入力します。上の再生設定には左右されません。"
 ],
 "두 계수기의 연속 일치 횟수에 따른 첫 판정 오류와 평균 대기 시간": [
  "두 계수기의 연속 일치 횟수에 따른 첫 판정 오류와 평균 대기 시간",
  "Initial errors and average wait",
  "初回判定の誤りと平均待ち時間の比較"
 ],
 "오탐은 빈 층을 재실로, 미탐은 재실 층을 0명으로 판정한 경우입니다. 인원을 알 수 없는 사례도 전체 건수에는 포함하지만 오탐이나 미탐으로 세지 않습니다.": [
  "오탐은 빈 층을 재실로, 미탐은 재실 층을 0명으로 판정한 경우입니다. 인원을 알 수 없는 사례도 전체 건수에는 포함하지만 오탐이나 미탐으로 세지 않습니다.",
  "False positives indicate occupancy on empty floors and false negatives indicate zero on occupied floors. Unknowns count toward group totals but neither error count.",
  "誤検知は無人階を在室あり、見逃しは在室者がいる階を0人とした場合です。不明は両方の誤りの分子から除き、各群の分母に含めます。"
 ],
 "기본 방식은 처음으로 인원을 추정할 수 있을 때 바로 판단합니다. 비교 방식은 15분마다 두 계수기가 같은 인원을 가리키고 기존 판정 기준도 통과하는지 확인합니다. 같은 인원이 정한 횟수만큼 연속으로 나와야 합니다. 값이 빠지거나 서로 다르면 처음부터 다시 셉니다.": [
  "기본 방식은 처음으로 인원을 추정할 수 있을 때 바로 판단합니다. 비교 방식은 15분마다 두 계수기가 같은 인원을 가리키고 기존 판정 기준도 통과하는지 확인합니다. 같은 인원이 정한 횟수만큼 연속으로 나와야 합니다. 값이 빠지거나 서로 다르면 처음부터 다시 셉니다.",
  "The default uses the first valid estimate. Settings 1–3 require that many consecutive 15-minute readings with the same count from both counters passing existing checks. Gaps or conflicts reset the streak.",
  "標準では最初の有効な推定値を採用します。1～3回は、15分ごとに両カウンターが同じ人数を示し既存の判定を通過する必要連続回数です。欠測や矛盾で連続記録は途切れます。"
 ],
 "움직임 신호가 끊기면 판단을 미루는 게 좋을까?": [
  "움직임 신호가 끊기면 판단을 미루는 게 좋을까?",
  "Should we wait if the motion signal drops out?",
  "動きの信号が途切れたら判定を待つべき？"
 ],
 "빈 층 14건과 사람이 있는 층 98건을 모의 실험으로 비교합니다. 두 방식 모두 계수기의 값이 세 번 연속 일치해야 합니다. 판단을 미루는 방식은 움직임 신호가 빠지면 일치 횟수를 처음부터 다시 셉니다.": [
  "빈 층 14건과 사람이 있는 층 98건을 모의 실험으로 비교합니다. 두 방식 모두 계수기의 값이 세 번 연속 일치해야 합니다. 판단을 미루는 방식은 움직임 신호가 빠지면 일치 횟수를 처음부터 다시 셉니다.",
  "112 separate synthetic cases · 14 empty, 98 occupied. Both policies require three consecutive matches. The alternative resets the streak on missing motion data.",
  "別の合成112例 · 無人14例、在室98例。同じ入力で3回連続一致を求めます。保留案では動きのデータ欠測時に連続記録をリセットします。"
 ],
 "움직임 신호가 돌아오는 시점": [
  "움직임 신호가 돌아오는 시점",
  "Motion signal recovery",
  "動きの信号の復旧"
 ],
 "신호 대기": [
  "신호 대기",
  "Defer on missing data",
  "欠測時保留"
 ],
 "최대 간격": [
  "최대 간격",
  "Gap limit",
  "接続上限"
 ],
 "60초와 90초 기준에서 오류 구간이 똑같이 나뉩니다.": [
  "60초와 90초 기준에서 오류 구간이 똑같이 나뉩니다.",
  "The 60- and 90-second limits give the same error periods.",
  "60秒でも90秒でも誤差が続く区間は同じです。"
 ],
 "방에 몇 명이 있을 때 인원 추정이 자주 틀렸을까?": [
  "방에 몇 명이 있을 때 인원 추정이 자주 틀렸을까?",
  "Which room counts were hardest to estimate?",
  "実際に何人いたときに推定を間違えやすかった？"
 ],
 "오류율은 추정 인원이 기록과 다른 비율입니다. 오차는 기록과 추정이 평균 몇 명 차이 나는지 보여 줍니다. 행을 누르면 처음 틀린 시각으로, 모두 맞았다면 첫 기록으로 이동합니다.": [
  "오류율은 추정 인원이 기록과 다른 비율입니다. 오차는 기록과 추정이 평균 몇 명 차이 나는지 보여 줍니다. 행을 누르면 처음 틀린 시각으로, 모두 맞았다면 첫 기록으로 이동합니다.",
  "Error rate is the share of mismatched counts. Deviation is mean absolute error in people. Select a row for its first error or first sample if correct throughout.",
  "誤り率は人数が異なる標本の割合、誤差は平均絶対誤差（人）です。行を押すと最初の誤りへ、誤りがなければ最初の標本へ移動します。"
 ],
 "기록 간격을 90초까지 허용하면 점검 시각이 바뀔까?": [
  "기록 간격을 90초까지 허용하면 점검 시각이 바뀔까?",
  "Does allowing gaps of up to 90 seconds change the inspection time?",
  "記録の間隔を90秒まで許すと点検時刻は変わる？"
 ],
 "인원을 계속 많게 잡거나 계속 적게 잡은 기록을 한 구간으로 묶습니다. 기록 사이의 간격을 60초까지 허용할 때와 90초까지 허용할 때를 비교합니다. 나머지 점검 조건은 같습니다.": [
  "인원을 계속 많게 잡거나 계속 적게 잡은 기록을 한 구간으로 묶습니다. 기록 사이의 간격을 60초까지 허용할 때와 90초까지 허용할 때를 비교합니다. 나머지 점검 조건은 같습니다.",
  "Direction, wait and check limit stay fixed. The default breaks runs over 60 seconds. The alternative links errors in the same direction across gaps up to 90 seconds.",
  "方向、待ち時間、点検上限は維持します。標準では60秒超で区切り、下の仮定では90秒まで同方向の誤りをつなぎます。"
 ],
 "여러 구간을 한 번에 점검해도 실제 오류 건수는 그대로입니다. 기록이 없는 동안 방에 몇 명이 있었는지는 알 수 없습니다. 아래 시각을 누르면 공백 직후로 이동합니다.": [
  "여러 구간을 한 번에 점검해도 실제 오류 건수는 그대로입니다. 기록이 없는 동안 방에 몇 명이 있었는지는 알 수 없습니다. 아래 시각을 누르면 공백 직후로 이동합니다.",
  "Joining runs can group more samples into one check. Conditions between readings are unknown. This does not mean fewer actual errors. Select a time below to jump past the gap.",
  "区間をつなぐと1回の点検に含まれる標本が増える場合があります。観測間の状態は不明で、実際の誤りが減ったわけではありません。下の時刻で空白直後に移動します。"
 ],
 "‘전체’는 8건 모두의 평균입니다. 끝까지 인원을 알 수 없으면 120분을 기다린 것으로 봅니다. ‘완료’는 판정이 나온 경우만 셉니다. 잘못 판단한 경우를 포함해 표 위에서부터 차례로 8 / 6 / 6 / 6건입니다.": [
  "‘전체’는 8건 모두의 평균입니다. 끝까지 인원을 알 수 없으면 120분을 기다린 것으로 봅니다. ‘완료’는 판정이 나온 경우만 셉니다. 잘못 판단한 경우를 포함해 표 위에서부터 차례로 8 / 6 / 6 / 6건입니다.",
  "The average for all 8 cases assigns a 120-minute wait to unresolved cases. The second average covers only cases with a decision, including incorrect decisions. From top to bottom these total 8 / 6 / 6 / 6 cases.",
  "全8件の平均では、最後まで人数が分からなければ120分待ったものとします。判定が出たケースだけの平均には誤判定も含めます。該当件数は上から順に8 / 6 / 6 / 6件です。"
 ],
 "기록이 0명인 1997건 중 오류 1건 · 1명 이상인 782건 중 오류 192건. 인원 오차는 입퇴실 감지 오류와 다릅니다.": [
  "기록이 0명인 1997건 중 오류 1건 · 1명 이상인 782건 중 오류 192건. 인원 오차는 입퇴실 감지 오류와 다릅니다.",
  "Recorded count 0 · 1997 samples, 1 incorrect. Recorded count of 1 or more · 782 samples, 192 incorrect. Count errors differ from missed or spurious arrivals and departures.",
  "記録が0人の1997件中、誤りは1件。1人以上の782件中、誤りは192件。人数の誤りと入退室の検出ミスは別に扱います。"
 ],
 "기록 인원 3명, 표본 130건 중 추정 오류 0건, 평균 절대오차 0.000명": [
  "기록 인원 3명, 표본 130건 중 추정 오류 0건, 평균 절대오차 0.000명",
  "Recorded count 3. Of 130 samples, 0 were incorrect. Mean absolute error in people, 0.000.",
  "記録人数3人、標本130件中の推定誤り0件、平均絶対誤差0.000人"
 ],
 "기록 인원 3명, 표본 0건 중 추정 오류 0건, 평균 절대오차 계산할 수 없음": [
  "기록 인원 3명, 표본 0건 중 추정 오류 0건, 평균 절대오차 계산할 수 없음",
  "Recorded count 3. Of 0 samples, 0 were incorrect. Mean absolute error unavailable.",
  "記録人数3人、標本0件中の推定誤り0件、平均絶対誤差は算出できません"
 ],
 "계산할 수 없음": [
  "계산할 수 없음",
  "Unavailable",
  "算出できません"
 ],
 "15분 이상 지연된 값은 제외하고 센서별 최신 시각만 사용합니다. 같은 시각에 같은 값이 여러 번 들어오면 한 번만 셉니다. 값이 서로 다르면 인원을 알 수 없는 것으로 표시합니다. 확인 표시는 이 창과 시각에만 유지됩니다.": [
  "15분 이상 지연된 값은 제외하고 센서별 최신 시각만 사용합니다. 같은 시각에 같은 값이 여러 번 들어오면 한 번만 셉니다. 값이 서로 다르면 인원을 알 수 없는 것으로 표시합니다. 확인 표시는 이 창과 시각에만 유지됩니다.",
  "Only the latest reading per sensor is used. Readings at least 15 minutes late are excluded. Identical readings at the same time count once. Conflicts become unknown. Checkmarks apply only to this window and time.",
  "各センサーの最新値のみを使い、15分以上の遅延は除外します。同時刻の同一値は1回だけ数え、矛盾は不明とします。確認印はこの画面と時刻でのみ有効です。"
 ],
 "움직임 기록이 없으면 0명으로 단정하지 않기": [
  "움직임 기록이 없으면 0명으로 단정하지 않기",
  "Withhold zero counts if motion data is missing",
  "動きのデータ欠測時は0人判定を保留"
 ],
 "감지 기록을 반영할 기간": [
  "감지 기록을 반영할 기간",
  "Motion history window",
  "検知記録を参照する期間"
 ],
 "빗금은 인원을 추정할 수 없는 구간입니다. 화면에 0명으로 표시돼도 실제로는 사람이 있을 수 있습니다.": [
  "빗금은 인원을 추정할 수 없는 구간입니다. 화면에 0명으로 표시돼도 실제로는 사람이 있을 수 있습니다.",
  "Hatching means unknown. Neither an unknown result nor a zero estimate confirms vacancy.",
  "斜線は不明です。不明でも推定0人でも無人とは断定できません。"
 ],
 "최다 인원 / 첫 시각": [
  "최다 인원 / 첫 시각",
  "Peak / First seen",
  "ピーク / 初回時刻"
 ],
 "추정 가능 비율 / 미상": [
  "추정 가능 비율 / 미상",
  "Coverage / Unknown",
  "データ充足率 / 不明"
 ],
 "하루 48개 구간 중 인원을 추정할 수 있는 비율을 표시합니다. 미상 구간은 0~40명으로 두고 이용 시간과 누적 이용량의 범위를 계산합니다. 한 사람이 한 시간 머물면 1인시입니다. 최다 인원은 추정값이 있는 구간에서만 찾습니다.": [
  "하루 48개 구간 중 인원을 추정할 수 있는 비율을 표시합니다. 미상 구간은 0~40명으로 두고 이용 시간과 누적 이용량의 범위를 계산합니다. 한 사람이 한 시간 머물면 1인시입니다. 최다 인원은 추정값이 있는 구간에서만 찾습니다.",
  "Coverage is the share of 48 daily intervals with an estimate. Unknowns count as 0–40 people in the time and person-hour ranges. One person staying one hour counts as one person-hour. Peaks use estimated intervals only.",
  "1日48区間のうち推定できた割合を示します。不明の区間を0～40人として利用時間と延べ利用量の範囲を計算します。1人が1時間滞在すると1人時です。最多人数は推定できた区間だけで求めます。"
 ],
 "시부터 한 시간": [
  "시부터 한 시간",
  ":00 hour",
  "時台"
 ],
 "불을 조금 늦게 끄면 어떻게 달라질까요?": [
  "불을 조금 늦게 끄면 어떻게 달라질까요?",
  "What changes if lights stay on longer?",
  "消灯を遅らせると何が変わる？"
 ],
 "조명을 모두 켰을 때 전력": [
  "조명을 모두 켰을 때 전력",
  "Assumed lighting load for the room",
  "部屋全体の想定照明電力"
 ],
 "센서 하나를 제외하면 실제보다 많게 추정한 인원이 오히려 적게 나오거나, 반대로 적게 추정한 인원이 많게 나올 수 있습니다.": [
  "센서 하나를 제외하면 실제보다 많게 추정한 인원이 오히려 적게 나오거나, 반대로 적게 추정한 인원이 많게 나올 수 있습니다.",
  "Error reversal · Both estimates were wrong but on opposite sides of the recorded count.",
  "誤差の方向反転 · 前後とも誤りですが、記録人数を基準に誤差の向きが変わった場合です。"
 ],
 "인원을 계속 많게 또는 적게 추정한 구간": [
  "인원을 계속 많게 또는 적게 추정한 구간",
  "Consecutive errors in one direction",
  "同方向の誤判定が続いた区間"
 ],
 "12월 22일 기록 1,462건을 인원수별로 나눠 조도 센서 4개가 각각 측정한 평균 밝기를 구했습니다. 23일에는 네 센서의 밝기 조합이 어느 인원수의 평균과 가장 가까운지 비교해 인원을 추정합니다. 23일에 기록된 실제 인원은 결과를 확인할 때만 쓰고, CO₂는 참고용으로 표시합니다.": [
  "12월 22일 기록 1,462건을 인원수별로 나눠 조도 센서 4개가 각각 측정한 평균 밝기를 구했습니다. 23일에는 네 센서의 밝기 조합이 어느 인원수의 평균과 가장 가까운지 비교해 인원을 추정합니다. 23일에 기록된 실제 인원은 결과를 확인할 때만 쓰고, CO₂는 참고용으로 표시합니다.",
  "For each occupancy count we averaged four light sensor readings across 1,462 records from Dec 22. Each Dec 23 vector takes the count of its closest mean. Recorded test counts are used only for evaluation. CO₂ is for reference.",
  "12月22日の1,462件から人数別に照度センサー4台の平均を求めました。23日の各照度ベクトルに最も近い平均の人数を推定値とします。評価日の記録人数は評価専用で、CO₂は参考値です。"
 ],
 "같은 순간 분석": [
  "같은 순간 분석",
  "Analyse this moment",
  "この時点を分析"
 ],
 "선택 대안 · 연속 2회 판정, 5분 유예. 개선 후보 2개 시간대": [
  "선택 대안 · 연속 2회 판정, 5분 유예. 개선 후보 2개 시간대",
  "Selected option · 2 in a row, 5 min delay. 2 hours could improve",
  "選択中 · 連続2回で判定、猶予5分。改善候補は2時間帯"
 ],
 "연속 2회 판정 · 유예 5분 · 100 W": [
  "연속 2회 판정 · 유예 5분 · 100 W",
  "2 in a row · 5 min delay · 100 W",
  "連続2回で判定 · 猶予5分 · 100 W"
 ],
 "기록 3명, 표본 130건 중 오류 0건, 평균 절대오차 0.000": [
  "기록 3명, 표본 130건 중 오류 0건, 평균 절대오차 0.000",
  "Recorded 3 people: 130 samples, 0 wrong, mean absolute error 0.000",
  "記録3人：標本130件中、誤り0件、平均絶対誤差0.000"
 ],
 "기록상 0명에서 재실로 바뀐 때가 입실, 반대가 퇴실입니다. 같은 방향의 첫 전환을 기록 후 120초까지 한 번만 연결합니다. 다음 기록 전환부터는 제외합니다. 평균은 연결된 건만 계산하며 음수는 선행입니다. 연결되지 않은 추정은 허위 전환으로 집계합니다.": [
  "기록상 0명에서 재실로 바뀐 때가 입실, 반대가 퇴실입니다. 같은 방향의 첫 전환을 기록 후 120초까지 한 번만 연결합니다. 다음 기록 전환부터는 제외합니다. 평균은 연결된 건만 계산하며 음수는 선행입니다. 연결되지 않은 추정은 허위 전환으로 집계합니다.",
  "An entry is a change from 0 people to occupied in the record, and an exit is the reverse. Each is matched once with the first estimated change in the same direction within 120 seconds and before the next recorded change. Averages use matched changes only, and a negative value means the estimate came early. Unmatched estimates count as false changes.",
  "記録で0人から在室に変わった時が入室、その逆が退室です。同じ方向の最初の推定変化を、記録後120秒以内かつ次の記録変化の前に1回だけ対応付けます。平均は対応したものだけで計算し、負の値は推定が先行したことを示します。対応しない推定は誤った変化として数えます。"
 ],
 "나머지 8건": [
  "나머지 8건",
  "8 more",
  "残り8件"
 ],
 "판정 규칙": [
  "판정 규칙",
  "Decision rule",
  "判定規則"
 ],
 "붉은 막대는 사람이 있는데 센서가 0명으로 읽은 시간입니다. 버튼을 눌러 11시 3층부터 확인하세요.": [
  "붉은 막대는 사람이 있는데 센서가 0명으로 읽은 시간입니다. 버튼을 눌러 11시 3층부터 확인하세요.",
  "Red bars: people were there but sensors read zero. Press the button to see floor 3 at 11:00.",
  "赤い棒は、人がいるのにセンサーが0人と読んだ時間です。ボタンを押して3階の11時から確認します。"
 ],
 "Aetherion · 재실 관측실": [
  "Aetherion · 재실 관측실",
  "Aetherion · Occupancy monitor",
  "Aetherion · 在室モニター"
 ],
 "AETHERION": [
  "AETHERION",
  "AETHERION",
  "AETHERION"
 ],
 "합성 데이터 · 5개 층": [
  "합성 데이터 · 5개 층",
  "Synthetic data · 5 floors",
  "合成データ · 5フロア"
 ],
 "0명이라면 불을 꺼도 될까요?": [
  "0명이라면 불을 꺼도 될까요?",
  "Is it safe to turn off the lights when the count is zero?",
  "0人と表示されたら照明を消してもいいですか？"
 ],
 "센서가 사람을 놓친 순간을 찾아보고, 빈 층으로 잘못 판단하는 일을 줄여 보세요.": [
  "사람이 있는데도 빈 층으로 표시되는 순간을 찾고 감지 설정을 바꿔 보세요.",
  "Find out when an occupied floor appears empty, then adjust the sensor settings.",
  "人がいるのに無人と判定された場面を探し、センサーの設定を変えてみましょう。"
 ],
 "다음 실험 · 100층에서 센서 누락 찾기": [
  "다음 실험 · 100층에서 센서 누락 찾기",
  "Next · Find missing readings across 100 floors",
  "次の実験 · 100フロアからセンサーの欠測を探す"
 ],
 "재생": [
  "재생",
  "Play",
  "再生"
 ],
 "관측 시나리오": [
  "관측 시나리오",
  "Observation scenario",
  "観測シナリオ"
 ],
 "복합 장애": [
  "복합 장애",
  "Multiple faults",
  "複合障害"
 ],
 "누락과 충돌": [
  "누락과 충돌",
  "Missing and conflicting readings",
  "欠測と矛盾"
 ],
 "기본 잡음": [
  "기본 잡음",
  "Baseline noise",
  "通常のノイズ"
 ],
 "전체 계수 중단": [
  "전체 계수 중단",
  "All counters offline",
  "全カウンター停止"
 ],
 "3층 동시 오계수": [
  "3층 계수기 두 대가 모두 오작동",
  "Both counters miscount on floor 3",
  "3階のカウンターが2台とも誤計測"
 ],
 "감지 유효시간": [
  "움직임 감지 후 재실로 보는 시간",
  "How long motion counts as evidence",
  "動きの検知を有効とする時間"
 ],
 "현재만": [
  "현재만",
  "Now only",
  "現在のみ"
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
 "움직임 결측 시 0명 보류": [
  "움직임 결측 시 0명 보류",
  "Withhold zero counts if motion data is missing",
  "動きのデータ欠測時は0人判定を保留"
 ],
 "관측 시각": [
  "관측 시각",
  "Observation time",
  "観測時刻"
 ],
 "15분 간격": [
  "15분 간격",
  "Every 15 minutes",
  "15分間隔"
 ],
 "층별 추정 · 최대 40명": [
  "층별 추정 · 최대 40명",
  "Floor estimates · Up to 40 people",
  "階別の推定人数 · 最大40人"
 ],
 "사선은 미상입니다. 미상과 0명 추정 모두 공실을 확정할 수 없습니다.": [
  "사선은 미상입니다. 미상과 0명 추정 모두 공실을 확정할 수 없습니다.",
  "Hatching means unknown. Neither an unknown result nor a zero estimate confirms vacancy.",
  "斜線は不明です。不明でも推定0人でも無人とは断定できません。"
 ],
 "공기질 연동 · 최근 4구간": [
  "공기질 연동 · 최근 4구간",
  "Air quality link · Last 4 intervals",
  "空気質連携 · 直近4区間"
 ],
 "JSON 내려받기": [
  "JSON 내려받기",
  "Download JSON",
  "JSONをダウンロード"
 ],
 "선택 시각을 포함한 15분 간격 추정값입니다. 미상은 null로 저장합니다.": [
  "선택 시각을 포함한 15분 간격 추정값입니다. 미상은 null로 저장합니다.",
  "Estimates at 15-minute intervals through the selected time. Unknowns are stored as null.",
  "選択時刻を含む15分間隔の推定値です。不明はnullで保存します。"
 ],
 "로컬 JSON 읽기": [
  "로컬 JSON 읽기",
  "Open local JSON",
  "ローカルJSONを開く"
 ],
 "합성 관측 파일": [
  "합성 관측 파일",
  "Synthetic observation file",
  "合成観測データファイル"
 ],
 "파일은 미리보기로만 열립니다.": [
  "파일은 미리보기로만 열립니다.",
  "Files open in preview only.",
  "ファイルはプレビューのみです。"
 ],
 "층별 운영 보고서 · 08–20시": [
  "층별 운영 보고서 · 08–20시",
  "Floor operations report · 08:00–20:00",
  "階別運用レポート · 8～20時"
 ],
 "운영 보고서 CSV": [
  "운영 보고서 CSV",
  "Export report CSV",
  "運用レポートCSV"
 ],
 "층": [
  "층",
  "Floor",
  "階"
 ],
 "이용 시간": [
  "이용 시간",
  "Time in use",
  "利用時間"
 ],
 "사람·시간": [
  "사람·시간",
  "Person-hours",
  "延べ人数時間"
 ],
 "피크 / 최초 시각": [
  "피크 / 최초 시각",
  "Peak / First seen",
  "ピーク / 初回時刻"
 ],
 "완전성 / 미상": [
  "완전성 / 미상",
  "Coverage / Unknown",
  "データ充足率 / 不明"
 ],
 "각 층의 하루 48구간 중 추정 가능한 비율을 완전성으로 표시합니다. 미상은 0~40명으로 가정해 이용 시간과 사람·시간의 범위를 구합니다. 피크는 추정 가능 구간 기준입니다.": [
  "각 층의 하루 48구간 중 추정 가능한 비율을 완전성으로 표시합니다. 미상은 0~40명으로 가정해 이용 시간과 사람·시간의 범위를 구합니다. 피크는 추정 가능 구간 기준입니다.",
  "Coverage is the share of 48 daily intervals with an estimate per floor. Unknowns count as 0–40 people in time and person-hour ranges. Peaks use available estimates only.",
  "各階で1日48区間のうち推定可能な割合が充足率です。不明は0～40人として利用時間と延べ人数時間の範囲を求めます。ピークは推定できた区間のみが対象です。"
 ],
 "층별 재실 변화 · 인접 시각 47쌍": [
  "층별 재실 변화 · 인접 시각 47쌍",
  "Occupancy changes · 47 consecutive pairs per floor",
  "階別の在室人数の変化 · 隣接する47組"
 ],
 "두 시각의 추정값이 모두 있을 때만 방향을 표시합니다. 한쪽이라도 미상이면 판정을 보류합니다. 수치를 누르면 비교한 시각과 인원을 볼 수 있습니다.": [
  "두 시각의 추정값이 모두 있을 때만 방향을 표시합니다. 한쪽이라도 미상이면 판정을 보류합니다. 수치를 누르면 비교한 시각과 인원을 볼 수 있습니다.",
  "Direction is shown only when both estimates are available. If either is unknown, the decision is deferred. Select a number to see times and counts.",
  "両時点で推定できた場合のみ増減を表示します。片方でも不明なら判定を保留します。数値を選ぶと比較した時刻と人数を確認できます。"
 ],
 "증가": [
  "증가",
  "Increase",
  "増加"
 ],
 "감소": [
  "감소",
  "Decrease",
  "減少"
 ],
 "동일": [
  "동일",
  "Unchanged",
  "変化なし"
 ],
 "판정 보류": [
  "판정 보류",
  "Deferred",
  "判定保留"
 ],
 "우선 확인 층": [
  "우선 확인 층",
  "Floors to check first",
  "優先確認フロア"
 ],
 "하루 미상 구간이 사람·시간 범위를 가장 많이 넓힌 층을 모두 표시합니다. 버튼을 누르면 해당 층에서 가장 긴 미상 구간의 시작으로 이동합니다. 길이가 같으면 이른 구간을 선택합니다.": [
  "하루 미상 구간이 사람·시간 범위를 가장 많이 넓힌 층을 모두 표시합니다. 버튼을 누르면 해당 층에서 가장 긴 미상 구간의 시작으로 이동합니다. 길이가 같으면 이른 구간을 선택합니다.",
  "All floors tied for the widest person-hour range due to unknowns are shown. Jump to the start of each floor’s longest unknown period. Ties go to the earliest period.",
  "不明区間による延べ人数時間の幅が最大の階をすべて表示します。ボタンで各階の最長の不明区間の開始時刻に移動します。同じ長さなら早い方を選びます。"
 ],
 "하루 평가 · 240개 관측 구간": [
  "하루 평가 · 240개 관측 구간",
  "Daily evaluation · 240 observations",
  "1日の評価 · 240観測区間"
 ],
 "청소 실험은 현재 인원을 고정하고 저인원 층부터 방문합니다. 미상 층은 확인 전까지 보류합니다. 점수는 각 층 인원 × 남은 방문 수의 합이며 낮을수록 좋습니다.": [
  "청소 실험은 현재 인원을 고정하고 저인원 층부터 방문합니다. 미상 층은 확인 전까지 보류합니다. 점수는 각 층 인원 × 남은 방문 수의 합이며 낮을수록 좋습니다.",
  "Cleaning visits start on the least occupied floors with counts held constant. Unknown floors wait for verification. The score sums each count times remaining visits. Lower is better.",
  "清掃実験では現在の人数を固定し、少ない階から回ります。不明の階は確認まで保留します。各階の人数と残り訪問数の積を合計し、低いほど良い評価です。"
 ],
 "빈 층 오탐 분석": [
  "빈 층 오탐 분석",
  "False positives on empty floors",
  "無人フロアの誤検知分析"
 ],
 "실험 대상": [
  "실험 대상",
  "Test range",
  "実験対象"
 ],
 "1명": [
  "1명",
  "1 person",
  "1人"
 ],
 "1~2명": [
  "1~2명",
  "1–2 people",
  "1～2人"
 ],
 "처리 방식": [
  "처리 방식",
  "Method",
  "処理方法"
 ],
 "오탐": [
  "오탐",
  "False positives",
  "誤検知"
 ],
 "미탐": [
  "미탐",
  "False negatives",
  "見逃し"
 ],
 "미상": [
  "미상",
  "Unknown",
  "不明"
 ],
 "미상률": [
  "미상률",
  "Unknown rate",
  "不明率"
 ],
 "오탐은 빈 층을 재실로, 미탐은 재실 층을 0명으로 판정한 건수입니다. 미상은 별도로 집계합니다.": [
  "오탐은 빈 층을 재실로, 미탐은 재실 층을 0명으로 판정한 건수입니다. 미상은 별도로 집계합니다.",
  "False positives mark empty floors occupied. False negatives report zero on occupied floors. Unknowns are counted separately.",
  "誤検知は無人の階を在室あり、見逃しは在室者がいる階を0人とした件数です。不明は別に集計します。"
 ],
 "감지 시 유지는 현재 움직임이 감지된 경우에만 대상 추정값을 유지하고 나머지는 보류합니다. 비교 결과는 재생과 청소 순서에 반영하지 않습니다.": [
  "감지 시 유지는 현재 움직임이 감지된 경우에만 대상 추정값을 유지하고 나머지는 보류합니다. 비교 결과는 재생과 청소 순서에 반영하지 않습니다.",
  "Keep on motion accepts the selected estimates only when motion is detected now. Others are deferred. This comparison does not affect replay or cleaning order.",
  "動き検知時のみ採用する方式では、現在動きがなければ対象の推定値を保留します。比較結果は再生や清掃順に影響しません。"
 ],
 "독립 합성 실험 · 8사례 × 120분": [
  "독립 합성 실험 · 8사례 × 120분",
  "Independent simulation · 8 cases × 120 min",
  "独立した合成実験 · 8例 × 120分"
 ],
 "첫 판정을 기다리면 오판이 줄어들까?": [
  "첫 판정을 기다리면 오판이 줄어들까?",
  "Does waiting reduce initial errors?",
  "最初の判定を待つと誤りは減る？"
 ],
 "각 정책에 같은 빈 층 4건과 정지 재실 4건을 입력합니다. 위의 하루 재생 설정과 무관합니다.": [
  "각 정책에 같은 빈 층 4건과 정지 재실 4건을 입력합니다. 위의 하루 재생 설정과 무관합니다.",
  "Each policy uses the same four empty and four still-occupant cases, independent of daily replay settings.",
  "各方針に無人4例と静止した在室者がいる4例を共通で入力します。上の再生設定には左右されません。"
 ],
 "첫 판정 오류와 평균 대기시간 비교": [
  "첫 판정 오류와 평균 대기시간 비교",
  "Initial errors and average wait",
  "初回判定の誤りと平均待ち時間の比較"
 ],
 "일치": [
  "일치",
  "Agreement",
  "一致"
 ],
 "조건": [
  "조건",
  "Criteria",
  "条件"
 ],
 "빈 층": [
  "빈 층",
  "Empty floor",
  "無人階"
 ],
 "재실": [
  "재실",
  "Occupied",
  "在室"
 ],
 "전체": [
  "전체",
  "All",
  "全体"
 ],
 "평균 대기": [
  "평균 대기",
  "Mean wait",
  "平均待ち時間"
 ],
 "전체(분)": [
  "전체(분)",
  "All (min)",
  "全体（分）"
 ],
 "완료(분)": [
  "완료(분)",
  "Resolved (min)",
  "判定済み（分）"
 ],
 "오탐은 빈 층을 재실로, 미탐은 재실 층을 0명으로 판정한 경우입니다. 미상은 두 오류의 분자에서 제외하고 각 집단의 분모에는 포함합니다.": [
  "오탐은 빈 층을 재실로, 미탐은 재실 층을 0명으로 판정한 경우입니다. 미상은 두 오류의 분자에서 제외하고 각 집단의 분모에는 포함합니다.",
  "False positives indicate occupancy on empty floors and false negatives indicate zero on occupied floors. Unknowns count toward group totals but neither error count.",
  "誤検知は無人階を在室あり、見逃しは在室者がいる階を0人とした場合です。不明は両方の誤りの分子から除き、各群の分母に含めます。"
 ],
 "판정 규칙과 남은 오류 보기": [
  "판정 규칙과 남은 오류 보기",
  "Show decision rules and remaining errors",
  "判定規則と残る誤りを見る"
 ],
 "기본은 첫 유효 추정값을 채택합니다. 1~3회는 두 계수기가 같은 인원을 보고하고 기존 판정을 통과한 횟수입니다. 15분마다 관측하며 같은 값이 연속으로 필요합니다. 결측과 충돌은 연속 기록을 끊습니다.": [
  "기본은 첫 유효 추정값을 채택합니다. 1~3회는 두 계수기가 같은 인원을 보고하고 기존 판정을 통과한 횟수입니다. 15분마다 관측하며 같은 값이 연속으로 필요합니다. 결측과 충돌은 연속 기록을 끊습니다.",
  "The default uses the first valid estimate. Settings 1–3 require that many consecutive 15-minute readings with the same count from both counters passing existing checks. Gaps or conflicts reset the streak.",
  "標準では最初の有効な推定値を採用します。1～3回は、15分ごとに両カウンターが同じ人数を示し既存の判定を通過する必要連続回数です。欠測や矛盾で連続記録は途切れます。"
 ],
 "3회 조건에서도 두 계수기가 계속 0이고 움직임이 없는 재실 사례는 30분 뒤 0명으로 오판합니다. 계수기가 계속 불일치한 빈 층 1건과 재실 1건은 끝까지 미상입니다.": [
  "3회 조건에서도 두 계수기가 계속 0이고 움직임이 없는 재실 사례는 30분 뒤 0명으로 오판합니다. 계수기가 계속 불일치한 빈 층 1건과 재실 1건은 끝까지 미상입니다.",
  "Even with three matches, persistent zeros and no motion cause a false zero after 30 minutes. One empty and one occupied case remain unknown because the counters never agree.",
  "3回一致でも両カウンターが0のままで動きがない在室例は30分後に0人と誤判定されます。不一致が続く無人と在室の各1例は最後まで不明です。"
 ],
 "움직임 결측 시 첫 판정 비교": [
  "움직임 결측 시 첫 판정 비교",
  "Initial decisions with missing motion data",
  "動きのデータ欠測時の初回判定比較"
 ],
 "별도 합성 112건 · 빈 층 14건, 재실 98건. 같은 입력에서 연속 3회 일치를 요구합니다. 보류 대안은 움직임 값이 빠지면 일치 기록을 초기화합니다.": [
  "별도 합성 112건 · 빈 층 14건, 재실 98건. 같은 입력에서 연속 3회 일치를 요구합니다. 보류 대안은 움직임 값이 빠지면 일치 기록을 초기화합니다.",
  "112 separate synthetic cases · 14 empty, 98 occupied. Both policies require three consecutive matches. The alternative resets the streak on missing motion data.",
  "別の合成112例 · 無人14例、在室98例。同じ入力で3回連続一致を求めます。保留案では動きのデータ欠測時に連続記録をリセットします。"
 ],
 "움직임 복구": [
  "움직임 복구",
  "Motion signal recovery",
  "動きの信号の復旧"
 ],
 "45분 후": [
  "45분 후",
  "After 45 min",
  "45分後"
 ],
 "결측 없음": [
  "결측 없음",
  "No gaps",
  "欠測なし"
 ],
 "복구 없음": [
  "복구 없음",
  "No recovery",
  "復旧なし"
 ],
 "정책": [
  "정책",
  "Policy",
  "方針"
 ],
 "미상 보류율": [
  "미상 보류율",
  "Deferred as unknown",
  "不明による保留率"
 ],
 "미상은 오판에서 제외하고 전체 112건의 평균 대기에 120분으로 반영합니다. 모든 판정을 보류하면 오판도 0건입니다.": [
  "미상은 오판에서 제외하고 전체 112건의 평균 대기에 120분으로 반영합니다. 모든 판정을 보류하면 오판도 0건입니다.",
  "Unknowns do not count as errors but add 120 minutes each to the average across 112 cases. Deferring every decision yields zero errors.",
  "不明は誤りから除き、全112例の平均待ち時間には120分として含めます。すべて保留すれば誤りも0件です。"
 ],
 "Aetherion · 복합 건물 운영 현황": [
  "Aetherion · 복합 건물 운영 현황",
  "Aetherion · Campus operations",
  "Aetherion · 複合施設の運用状況"
 ],
 "AETHERION / 합성 100층": [
  "AETHERION / 합성 100층",
  "AETHERION / 100 simulated floors",
  "AETHERION / 合成100フロア"
 ],
 "5층 데모": [
  "5층 데모",
  "5-floor demo",
  "5フロアのデモ"
 ],
 "모의 운영 · 실제 접근 권한이나 장치와 연결되지 않습니다.": [
  "모의 운영 · 실제 접근 권한이나 장치와 연결되지 않습니다.",
  "Simulation only · No connection to real permissions or devices.",
  "模擬運用 · 実際のアクセス権限や機器とは連動しません。"
 ],
 "층 검색 · C48": [
  "층 검색 · C48",
  "Find a floor · C48",
  "階 · C48"
 ],
 "층 검색": [
  "층 검색",
  "Find a floor",
  "階を検索"
 ],
 "초기화": [
  "초기화",
  "Reset",
  "リセット"
 ],
 "건물·시각 설정": [
  "건물·시각 설정",
  "Building and time settings",
  "建物と時刻の設定"
 ],
 "건물": [
  "건물",
  "Building",
  "建物"
 ],
 "전체 건물": [
  "전체 건물",
  "All buildings",
  "全棟"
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
 "닫기": [
  "닫기",
  "Close",
  "閉じる"
 ],
 "합성 시각": [
  "합성 시각",
  "Simulated time",
  "シミュレーション時刻"
 ],
 "선택한 층": [
  "선택한 층",
  "Selected floor",
  "選択中の階"
 ],
 "이전 순위 층": [
  "이전 순위 층",
  "Previous floor in ranking",
  "前の順位の階"
 ],
 "← 이전": [
  "← 이전",
  "← Previous",
  "← 前へ"
 ],
 "다음 순위 층": [
  "다음 순위 층",
  "Next floor in ranking",
  "次の順位の階"
 ],
 "다음 →": [
  "다음 →",
  "Next →",
  "次へ →"
 ],
 "확인 우선순위": [
  "확인 우선순위",
  "Review priority",
  "確認の優先順位"
 ],
 "미상 수 → 일부 누락 수 → 추정 인원순": [
  "미상 수 → 일부 누락 수 → 추정 인원순",
  "Unknowns → Partial gaps → Estimated count",
  "不明数 → 一部欠測数 → 推定人数の順"
 ],
 "다음 6개 층 보기": [
  "다음 6개 층 보기",
  "Show next 6 floors",
  "次の6フロアを表示"
 ],
 "집계 기준과 한계": [
  "집계 기준과 한계",
  "Aggregation rules and limits",
  "集計基準と限界"
 ],
 "층마다 업무 12구역에 10석씩, 회의실 6곳에 각 8명으로 가정했습니다. 회의실을 포함한 168명은 합성 계산 상한입니다. 좌석 가용성이나 법정 수용 인원이 아닙니다.": [
  "층마다 업무 12구역에 10석씩, 회의실 6곳에 각 8명으로 가정했습니다. 회의실을 포함한 168명은 합성 계산 상한입니다. 좌석 가용성이나 법정 수용 인원이 아닙니다.",
  "Each floor has 12 work areas with 10 desks each and 6 meeting rooms for 8 each. The model caps occupancy at 168 including meeting rooms. This does not indicate available seats or legal capacity.",
  "各階に10席の執務エリア12区画と8人用会議室6室を想定します。会議室を含む168人は計算上の上限で、空席数や法定定員を示すものではありません。"
 ],
 "추정 범위는 알려진 값에 미상 구역의 0~최대 인원을 더합니다. 추정 오차는 포함하지 않습니다. 신뢰도는 관측 품질 등급으로, 미상이 있으면 낮음, 일부 센서 누락만 있으면 제한적, 그 외에는 양호입니다. 두 센서가 함께 틀릴 가능성은 남습니다.": [
  "추정 범위는 알려진 값에 미상 구역의 0~최대 인원을 더합니다. 추정 오차는 포함하지 않습니다. 신뢰도는 관측 품질 등급으로, 미상이 있으면 낮음, 일부 센서 누락만 있으면 제한적, 그 외에는 양호입니다. 두 센서가 함께 틀릴 가능성은 남습니다.",
  "Ranges add zero to capacity for each unknown area to the known count. They exclude estimation error. Reading quality is low with unknowns, limited with partial gaps only, and good otherwise. Both sensors can still be wrong together.",
  "既知の人数に不明区画ごとに0人から上限までを加え、推定誤差は含めません。観測品質は不明があれば低、一部欠測のみなら限定的、それ以外は良好です。両センサーが同時に誤る可能性は残ります。"
 ],
 "15분 이상 지연된 값은 제외하고 센서별 최신 시각만 사용합니다. 같은 시각의 동일값은 한 번만 사용하고 상충값은 미상 처리합니다. 확인 표시는 이 창과 시각에만 유지됩니다.": [
  "15분 이상 지연된 값은 제외하고 센서별 최신 시각만 사용합니다. 같은 시각의 동일값은 한 번만 사용하고 상충값은 미상 처리합니다. 확인 표시는 이 창과 시각에만 유지됩니다.",
  "Only the latest reading per sensor is used. Readings at least 15 minutes late are excluded. Identical readings at the same time count once. Conflicts become unknown. Checkmarks apply only to this window and time.",
  "各センサーの最新値のみを使い、15分以上の遅延は除外します。同時刻の同一値は1回だけ数え、矛盾は不明とします。確認印はこの画面と時刻でのみ有効です。"
 ],
 "재실 관측실": [
  "재실 관측실",
  "Occupancy monitor",
  "在室モニター"
 ],
 "화면 선택": [
  "화면 선택",
  "Select view",
  "画面を選択"
 ],
 "관리자 · 운영 분석": [
  "관리자 · 운영 분석",
  "Manager · Operations",
  "管理者 · 運用分析"
 ],
 "이용자 · 공간 찾기": [
  "이용자 · 공간 찾기",
  "User · Find space",
  "利用者 · 場所探し"
 ],
 "역할 선택": [
  "역할 선택",
  "Select role",
  "役割を選択"
 ],
 "관리실": [
  "관리실",
  "Control room",
  "管理室"
 ],
 "현장": [
  "현장",
  "On site",
  "現場"
 ],
 "건물주": [
  "건물주",
  "Building owner",
  "建物所有者"
 ],
 "입주사 직원": [
  "입주사 직원",
  "Tenant staff",
  "テナント従業員"
 ],
 "방문객": [
  "방문객",
  "Visitor",
  "来訪者"
 ],
 "100층 보기 →": [
  "100층 보기 →",
  "View 100 floors →",
  "100フロアを見る →"
 ],
 "층별 재실 추정": [
  "층별 재실 추정",
  "Estimated occupancy by floor",
  "階別の推定在室人数"
 ],
 "합성 데이터 · 15분 간격": [
  "합성 데이터 · 15분 간격",
  "Synthetic data · 15-minute intervals",
  "合成データ · 15分間隔"
 ],
 "● 추정 1명": [
  "● 추정 1명",
  "● Estimated 1 person",
  "● 推定1人"
 ],
 "● 혼잡 검토": [
  "● 혼잡 검토",
  "● Check crowding",
  "● 混雑要確認"
 ],
 "▧ 판정 보류": [
  "▧ 판정 보류",
  "▧ Deferred",
  "▧ 判定保留"
 ],
 "8시부터 19시 45분까지 재실 추정 추이": [
  "8시부터 19시 45분까지 재실 추정 추이",
  "Estimated occupancy from 08:00 to 19:45",
  "8時から19時45分までの推定在室人数の推移"
 ],
 "하루 재생": [
  "하루 재생",
  "Replay the day",
  "1日を再生"
 ],
 "5개 층 합성 실험 · 실제 예약·위치·접근 권한과 연동되지 않습니다.": [
  "5개 층 합성 실험 · 실제 예약·위치·접근 권한과 연동되지 않습니다.",
  "5 simulated floors · No live booking, location or access integration.",
  "5フロアの合成実験 · 実際の予約・位置情報・アクセス権限とは連動しません。"
 ],
 "덜 붐비는 층 찾기": [
  "덜 붐비는 층 찾기",
  "Find a quieter floor",
  "空いている階を探す"
 ],
 "추정 인원이 20명 미만인 층을 적은 순서로 표시합니다. 미상 층은 제외합니다. 0명 추정도 빈 좌석을 보장하지 않습니다.": [
  "추정 인원이 20명 미만인 층을 적은 순서로 표시합니다. 미상 층은 제외합니다. 0명 추정도 빈 좌석을 보장하지 않습니다.",
  "Floors with fewer than 20 estimated occupants appear in ascending order. Unknowns are excluded. Even a zero estimate does not guarantee a free seat.",
  "推定20人未満の階を人数の少ない順に表示します。不明の階は除外します。推定0人でも空席の保証はありません。"
 ],
 "자주 찾는 층": [
  "자주 찾는 층",
  "Frequent floors",
  "よく使う階"
 ],
 "지우기": [
  "지우기",
  "Clear",
  "消去"
 ],
 "현재 확인할 층": [
  "현재 확인할 층",
  "Floors to check now",
  "今確認する階"
 ],
 "20명 이상은 혼잡 검토 대상으로 표시합니다. 확인 표시는 현재 시각의 모의 기록이며 판정을 바꾸지 않습니다.": [
  "20명 이상은 혼잡 검토 대상으로 표시합니다. 확인 표시는 현재 시각의 모의 기록이며 판정을 바꾸지 않습니다.",
  "Counts of 20 or more flag possible crowding. Checkmarks are simulated records for this time and do not change the estimate.",
  "20人以上は混雑確認の対象です。確認印は現在時刻の模擬記録で判定に影響しません。"
 ],
 "실측 기록 재생 · Aetherion": [
  "실측 기록 재생 · Aetherion",
  "Recorded data replay · Aetherion",
  "実測記録の再生 · Aetherion"
 ],
 "합성 데모로 돌아가기": [
  "합성 데모로 돌아가기",
  "Back to simulation",
  "合成デモに戻る"
 ],
 "한 방의 재실 인원은 어떻게 바뀌었을까?": [
  "한 방의 재실 인원은 어떻게 바뀌었을까?",
  "How did occupancy change in one room?",
  "部屋の在室人数はどう変わった？"
 ],
 "공개 실측 저장본 연결 중": [
  "공개 실측 저장본 연결 중",
  "Loading archived public readings",
  "公開実測データの保存版を読み込み中"
 ],
 "기록 인원": [
  "기록 인원",
  "Recorded count",
  "記録人数"
 ],
 "조도 기반 추정": [
  "조도 기반 추정",
  "Light-based estimate",
  "照度による推定"
 ],
 "추정 − 기록": [
  "추정 − 기록",
  "Estimate − Recorded",
  "推定 − 記録"
 ],
 "최근 90개 관측의 인원 변화. 검정 실선은 기록, 파란 점선은 추정, 주황 영역은 불일치": [
  "최근 90개 관측의 인원 변화. 검정 실선은 기록, 파란 점선은 추정, 주황 영역은 불일치",
  "Occupancy over the last 90 readings. Solid black shows records, dashed blue shows estimates and orange highlights differences.",
  "直近90件の人数変化。黒実線は記録、青破線は推定、オレンジは不一致です。"
 ],
 "실선 기록 ·": [
  "실선 기록 ·",
  "Solid · Recorded ·",
  "実線 記録 ·"
 ],
 "점선 추정": [
  "점선 추정",
  "Dashed · Estimated",
  "破線 推定"
 ],
 "주황 불일치": [
  "주황 불일치",
  "Orange · Mismatch",
  "オレンジ 不一致"
 ],
 "기록 순서": [
  "기록 순서",
  "Record position",
  "記録順"
 ],
 "한 건씩": [
  "한 건씩",
  "Step forward",
  "1件ずつ"
 ],
 "다음 오차": [
  "다음 오차",
  "Next error",
  "次の誤差"
 ],
 "초당 재생 건수": [
  "초당 재생 건수",
  "Records per second",
  "1秒あたりの再生件数"
 ],
 "1건/초": [
  "1건/초",
  "1/s",
  "1件/秒"
 ],
 "5건/초": [
  "5건/초",
  "5/s",
  "5件/秒"
 ],
 "20건/초": [
  "20건/초",
  "20/s",
  "20件/秒"
 ],
 "재실 상태 전환": [
  "재실 상태 전환",
  "Occupancy transitions",
  "在室状態の遷移"
 ],
 "선택 시각 전후의 재실 여부": [
  "선택 시각 전후의 재실 여부",
  "Occupancy around the selected time",
  "選択時刻前後の在室状況"
 ],
 "시각": [
  "시각",
  "Time",
  "時刻"
 ],
 "기록": [
  "기록",
  "Recorded",
  "記録"
 ],
 "즉시": [
  "즉시",
  "Immediate",
  "即時"
 ],
 "2회 연속": [
  "2회 연속",
  "2 consecutive",
  "2回連続"
 ],
 "3회 연속": [
  "3회 연속",
  "3 consecutive",
  "3回連続"
 ],
 "← 이전 판정 차이": [
  "← 이전 판정 차이",
  "← Previous difference",
  "← 前の判定差"
 ],
 "다음 판정 차이 →": [
  "다음 판정 차이 →",
  "Next difference →",
  "次の判定差 →"
 ],
 "파란 테두리는 현재 시각, 주황 칸은 기록과 다른 판정, 점선은 60초 초과 공백입니다. 버튼은 세 방식의 결과가 서로 다른 표본으로 이동합니다. 0명 추정은 공실을 보장하지 않습니다.": [
  "파란 테두리는 현재 시각, 주황 칸은 기록과 다른 판정, 점선은 60초 초과 공백입니다. 버튼은 세 방식의 결과가 서로 다른 표본으로 이동합니다. 0명 추정은 공실을 보장하지 않습니다.",
  "Blue outlines mark the current time, orange cells differ from records, and dashed lines mark gaps over 60 seconds. Jump between samples where the three methods disagree. A zero estimate does not confirm vacancy.",
  "青枠は現在時刻、オレンジは記録と異なる判定、破線は60秒を超える空白です。ボタンで3方式の判定が異なる標本に移動します。推定0人でも無人とは限りません。"
 ],
 "우선 확인할 인원 변화": [
  "우선 확인할 인원 변화",
  "Count changes to review first",
  "優先して確認する人数変化"
 ],
 "기록 인원이 바뀐 두 표본의 증감을 비교합니다. 추정이 먼저 변한 경우도 포함하므로 미감지로 단정할 수 없습니다. 60초 초과 공백이나 추정 누락은 비교를 보류합니다.": [
  "기록 인원이 바뀐 두 표본의 증감을 비교합니다. 추정이 먼저 변한 경우도 포함하므로 미감지로 단정할 수 없습니다. 60초 초과 공백이나 추정 누락은 비교를 보류합니다.",
  "Compare two readings where the recorded count changed. The estimate may have changed first, so a mismatch need not mean a missed event. Gaps over 60 seconds and missing estimates are skipped.",
  "記録人数が変わった2標本の増減を比較します。推定が先に変化した場合もあるため、見逃しとは限りません。60秒を超える空白や推定欠測時は比較を保留します。"
 ],
 "소등을 기다리면 무엇이 달라질까?": [
  "소등을 기다리면 무엇이 달라질까?",
  "What changes if lights stay on longer?",
  "消灯を遅らせると何が変わる？"
 ],
 "재실 판정": [
  "재실 판정",
  "Occupancy decision",
  "在室判定"
 ],
 "연속 2회": [
  "연속 2회",
  "2 in a row",
  "連続2回"
 ],
 "연속 3회": [
  "연속 3회",
  "3 in a row",
  "連続3回"
 ],
 "소등 유예": [
  "소등 유예",
  "Off delay",
  "消灯猶予"
 ],
 "재실 중": [
  "재실 중",
  "Occupied",
  "在室中"
 ],
 "소등 상태": [
  "소등 상태",
  "Lights off",
  "消灯状態"
 ],
 "부재 중": [
  "부재 중",
  "Vacant",
  "不在中"
 ],
 "점등 상태": [
  "점등 상태",
  "Lights on",
  "点灯状態"
 ],
 "유예 중": [
  "유예 중",
  "During delay",
  "猶予中"
 ],
 "점등": [
  "점등",
  "On",
  "点灯"
 ],
 "평가": [
  "평가",
  "Evaluation",
  "評価"
 ],
 "제외": [
  "제외",
  "Excluded",
  "除外"
 ],
 "점등 낭비와 이용자 불편 추정": [
  "점등 낭비와 이용자 불편 추정",
  "Estimated lighting waste and occupant discomfort",
  "照明の無駄と利用者の不便の推定"
 ],
 "방 전체 점등 전력 가정": [
  "방 전체 점등 전력 가정",
  "Assumed lighting load for the room",
  "部屋全体の想定照明電力"
 ],
 "50 W": [
  "50 W",
  "50 W",
  "50 W"
 ],
 "100 W": [
  "100 W",
  "100 W",
  "100 W"
 ],
 "200 W": [
  "200 W",
  "200 W",
  "200 W"
 ],
 "유예": [
  "유예",
  "Delay",
  "猶予"
 ],
 "부재 점등": [
  "부재 점등",
  "Lit while vacant",
  "不在時点灯"
 ],
 "분:초": [
  "분:초",
  "min:sec",
  "分:秒"
 ],
 "부재 전력량": [
  "부재 전력량",
  "Energy while vacant",
  "不在時電力量"
 ],
 "Wh": [
  "Wh",
  "Wh",
  "Wh"
 ],
 "재실 소등": [
  "재실 소등",
  "Dark while occupied",
  "在室時消灯"
 ],
 "노출": [
  "노출",
  "Exposure",
  "影響量"
 ],
 "인·분": [
  "인·분",
  "person-min",
  "人・分"
 ],
 "시간대별 재실 판정과 점등 낭비": [
  "시간대별 재실 판정과 점등 낭비",
  "Hourly occupancy decisions and lighting waste",
  "時間帯別の在室判定と照明の無駄"
 ],
 "구간": [
  "구간",
  "Interval",
  "区間"
 ],
 "사람이 없는 층과 신호가 끊긴 층을 구별해 보세요.": [
  "사람이 없는 층과 신호가 끊긴 층을 구별해 보세요.",
  "Tell an empty floor from one with a lost signal.",
  "無人の階と信号が途切れた階を見分けましょう。"
 ],
 "만하임대 도서관 · 좌석 점유율": [
  "만하임대 도서관 · 좌석 점유율",
  "University of Mannheim Library · Seat occupancy",
  "マンハイム大学図書館 · 座席利用率"
 ],
 "도서관이 게시한 좌석 점유율입니다. 실제 인원과 다를 수 있으며 원본 관측 시각은 미제공입니다.": [
  "도서관이 게시한 좌석 점유율입니다. 실제 인원과 다를 수 있으며 원본 관측 시각은 미제공입니다.",
  "The library publishes seat occupancy, which may differ from actual headcounts. Observation times are not provided.",
  "図書館公表の座席利用率です。実際の人数とは異なる場合があり、元の観測時刻は非公開です。"
 ],
 "이전": [
  "이전",
  "Back",
  "戻る"
 ],
 "0명 오판 확인": [
  "0명 오판 확인",
  "See who was missed",
  "見落とされた人を見る"
 ],
 "자동 시연": [
  "자동 시연",
  "Auto demo",
  "自動デモ"
 ],
 "재실 모의 시각화": [
  "재실 모의 시각화",
  "Occupancy simulation",
  "在室シミュレーション"
 ],
 "재실 / 가상 체험": [
  "재실 / 가상 체험",
  "Occupancy / Simulation",
  "在室 / 模擬体験"
 ],
 "외부 자료": [
  "외부 자료",
  "External data",
  "外部資料"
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
 "재실 3D 모의 공간": [
  "재실 3D 모의 공간",
  "3D occupancy simulation",
  "在室3Dシミュレーション"
 ],
 "재실 2D 분석": [
  "재실 2D 분석",
  "2D occupancy analysis",
  "在室2D分析"
 ],
 "층 선택": [
  "층 선택",
  "F selected",
  "階を選択"
 ],
 "표식 1개 = 추정 1명 · 미상은 빈 층이 아닙니다": [
  "표식 1개 = 추정 1명 · 미상은 빈 층이 아닙니다",
  "1 marker ≈ 1 person · Unknown does not mean empty",
  "印1つ＝推定1人 · 不明は無人を意味しません"
 ],
 "판정 보류 적용": [
  "판정 보류 적용",
  "Hold the decision",
  "判定保留を適用"
 ],
 "하루 결과 비교": [
  "하루 결과 비교",
  "Compare daily results",
  "1日の結果を比較"
 ],
 "처음부터": [
  "처음부터",
  "Start over",
  "最初から"
 ],
 "가이드": [
  "가이드",
  "Guide",
  "ガイド"
 ],
 "3층에서 센서가 놓친 사람이 몇 명인지 확인하세요.": [
  "3층에서 센서가 놓친 사람이 몇 명인지 확인하세요.",
  "See how many people the sensors missed on 3F.",
  "3階でセンサーが見逃した人数を確認しましょう。"
 ],
 "시연 정지": [
  "시연 정지",
  "Stop demo",
  "デモ停止"
 ],
 "직접 체험": [
  "직접 체험",
  "Explore",
  "自由に操作"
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
  "原資料を見る"
 ],
 "도서관의 실제 점유율은 원본에서 확인하세요. 위 시각화에는 합성 데이터만 사용합니다.": [
  "도서관의 실제 점유율은 원본에서 확인하세요. 위 시각화에는 합성 데이터만 사용합니다.",
  "Visit the source for library occupancy. The visualization uses only synthetic data.",
  "図書館の実際の利用率は元資料で確認できます。上の図は合成データのみを使用しています。"
 ],
 "관측 시각 이동": [
  "관측 시각 이동",
  "Change observation time",
  "観測時刻を変更"
 ],
 "최다 추정": [
  "최다 추정",
  "Highest estimate",
  "推定人数の最大値"
 ],
 "미상 찾기": [
  "미상 찾기",
  "Find unknowns",
  "不明を探す"
 ],
 "정지": [
  "정지",
  "Stop",
  "停止"
 ],
 "직전과 비교 보류": [
  "직전과 비교 보류",
  "Previous comparison unavailable",
  "直前との比較を保留"
 ],
 "직전과 동일": [
  "직전과 동일",
  "Unchanged since last reading",
  "直前と同じ"
 ],
 "15분 전보다": [
  "15분 전보다",
  "Compared with 15 min ago:",
  "15分前より"
 ],
 "명 추정": [
  "명 추정",
  " people estimated",
  "人と推定"
 ],
 "신호가 불완전합니다. 빈 층으로 처리하지 않습니다.": [
  "신호가 불완전합니다. 빈 층으로 처리하지 않습니다.",
  "Signal incomplete. This floor is not treated as empty.",
  "信号が不完全です。無人の階として扱いません。"
 ],
 "0명 추정만으로 공실을 확정할 수 없습니다.": [
  "0명 추정만으로 공실을 확정할 수 없습니다.",
  "A zero estimate alone cannot confirm vacancy.",
  "推定0人だけでは無人と断定できません。"
 ],
 "짙은 칸일수록 추정 인원이 많습니다.": [
  "짙은 칸일수록 추정 인원이 많습니다.",
  "Darker cells indicate higher estimated counts.",
  "濃い色ほど推定人数が多くなります。"
 ],
 "층별 시간표를 누르면 해당 시각으로 이동합니다.": [
  "층별 시간표를 누르면 해당 시각으로 이동합니다.",
  "Select a time on the floor chart to jump there.",
  "階別の時間表を押すとその時刻に移動します。"
 ],
 "가상": [
  "가상",
  "Simulated",
  "仮想"
 ],
 "층별 추정": [
  "층별 추정",
  "By floor",
  "階別推定"
 ],
 "사선 미상": [
  "사선 미상",
  "Hatched: unknown",
  "斜線 不明"
 ],
 "흰색 0명 추정": [
  "흰색 0명 추정",
  "White: est. 0",
  "白 推定0人"
 ],
 "청록 재실 추정": [
  "청록 재실 추정",
  "Teal: occupied (est.)",
  "青緑 在室推定"
 ],
 "11시 3층 · 모의 인원 9명, 계수기는 0명입니다. 움직임 정보도 끊겼습니다. 이대로 소등하면 9명이 불편해집니다.": [
  "11시 3층 · 모의 인원 9명, 계수기는 0명입니다. 움직임 정보도 끊겼습니다. 이대로 소등하면 9명이 불편해집니다.",
  "11:00, 3F · 9 simulated people, counters read zero, no motion data. Lights off leaves 9 in the dark.",
  "11時の3階 · 模擬9人、カウンターは0人、動きの情報もなし。消灯すると9人が暗闇に残ります。"
 ],
 "같은 시각 · 0명 대신 미상으로 표시합니다. 미상은 빈 공간이 아니라 추가 확인이 필요한 곳입니다.": [
  "같은 시각 · 0명 대신 미상으로 표시합니다. 미상은 빈 공간이 아니라 추가 확인이 필요한 곳입니다.",
  "Same time · Zero becomes unknown. Check the space before treating it as empty.",
  "同じ時刻 · 0人の代わりに不明と表示します。不明は無人を意味せず、追加確認が必要です。"
 ],
 "5개 층 하루 비교 · 잘못된 0명 판정": [
  "5개 층 하루 비교 · 잘못된 0명 판정",
  "Daily comparison across 5 floors · False zeros",
  "5フロアの1日比較 · 0人の誤判定"
 ],
 "건. 미상은": [
  "건. 미상은",
  " cases. Unknown:",
  "件。不明は"
 ],
 "건입니다. 아래에서 다른 층을 선택해 보세요.": [
  "건입니다. 아래에서 다른 층을 선택해 보세요.",
  " cases. Select another floor below.",
  "件です。下で別の階を選んでください。"
 ],
 "명": [
  "명",
  " people",
  "人"
 ],
 "건": [
  "건",
  " cases",
  "件"
 ],
 "시": [
  "시",
  ":00",
  "時"
 ],
 "회": [
  "회",
  " times",
  "回"
 ],
 "기본": [
  "기본",
  "Default",
  "標準"
 ],
 "기존": [
  "기존",
  "Baseline",
  "従来"
 ],
 "결측 보류": [
  "결측 보류",
  "Defer on missing data",
  "欠測時保留"
 ],
 "읽기 실패 · occupancy-window-v1 합성 JSON의 형식과 범위를 확인하세요.": [
  "읽기 실패 · occupancy-window-v1 합성 JSON의 형식과 범위를 확인하세요.",
  "Cannot read file · Check the format and ranges of the synthetic occupancy-window-v1 JSON.",
  "読み込み失敗 · occupancy-window-v1合成JSONの形式と範囲を確認してください。"
 ],
 "미상 구간이 없어 우선 확인 층이 없습니다.": [
  "미상 구간이 없어 우선 확인 층이 없습니다.",
  "No unknown periods. No floors need priority review.",
  "不明区間がないため優先確認する階はありません。"
 ],
 "08:45부터 네 구간을 내려받을 수 있습니다.": [
  "08:45부터 네 구간을 내려받을 수 있습니다.",
  "Four intervals are available for download from 08:45.",
  "08:45から4区間分をダウンロードできます。"
 ],
 "미상 구간별 불확실성 폭": [
  "미상 구간별 불확실성 폭",
  "Uncertainty by unknown period",
  "不明区間ごとの不確実性の幅"
 ],
 "미상 구간 없음": [
  "미상 구간 없음",
  "No unknown periods",
  "不明区間なし"
 ],
 "선택 정책": [
  "선택 정책",
  "Selected policy",
  "選択中の方針"
 ],
 "0명 처리": [
  "0명 처리",
  "Treat as zero",
  "0人扱い"
 ],
 "미상 보류": [
  "미상 보류",
  "Defer as unknown",
  "不明として保留"
 ],
 "감지 시 유지": [
  "감지 시 유지",
  "Keep on motion",
  "動き検知時に維持"
 ],
 "평균 절대오차": [
  "평균 절대오차",
  "Mean absolute error",
  "平均絶対誤差"
 ],
 "미상 비율": [
  "미상 비율",
  "Unknown share",
  "不明の割合"
 ],
 "잘못된 0명": [
  "잘못된 0명",
  "False zero",
  "0人の誤判定"
 ],
 "움직임 미사용": [
  "움직임 미사용",
  "Ignore motion",
  "動き不使用"
 ],
 "빈 층 재실 오탐": [
  "빈 층 재실 오탐",
  "False positives on empty floors",
  "無人階の誤検知"
 ],
 "빈 층 보류": [
  "빈 층 보류",
  "Empty floors deferred",
  "無人階の保留"
 ],
 "오차는 추정 가능 구간만 집계합니다. 보류는 두 계수기가 모두 0일 때 적용합니다.": [
  "오차는 추정 가능 구간만 집계합니다. 보류는 두 계수기가 모두 0일 때 적용합니다.",
  "Errors cover available estimates only. Deferral applies when both counters show zero.",
  "誤差は推定可能な区間のみ集計します。両カウンターが0のとき保留を適用します。"
 ],
 "미상 · 재실 여부를 확인할 수 없어 청소 순서에서 보류합니다.": [
  "미상 · 재실 여부를 확인할 수 없어 청소 순서에서 보류합니다.",
  "Unknown · Cleaning is deferred until occupancy is verified.",
  "不明 · 在室状況を確認できるまで清掃を保留します。"
 ],
 "0명 추정 · 움직임이 없는 사람과 빈 층을 구분할 수 없습니다. 현장 확인이 필요합니다.": [
  "0명 추정 · 움직임이 없는 사람과 빈 층을 구분할 수 없습니다. 현장 확인이 필요합니다.",
  "Estimated zero · A still person cannot be distinguished from an empty floor. Check on site.",
  "推定0人 · 静止した人と無人階を区別できません。現場確認が必要です。"
 ],
 "재실 추정 · 청소 순서에 넣고 인원이 적은 층부터 방문합니다.": [
  "재실 추정 · 청소 순서에 넣고 인원이 적은 층부터 방문합니다.",
  "Occupied · On the cleaning route, which starts with the floors that have the fewest people.",
  "在室と推定 · 清掃順に入れ、人数の少ない階から回ります。"
 ],
 "출입 잔여": [
  "출입 잔여",
  "Net entries",
  "入退室差"
 ],
 "층 하루 재실 추정. 사선은 미상, 파란 점은 추정 인원, 회색 막대는 합성 정답": [
  "층 하루 재실 추정. 사선은 미상, 파란 점은 추정 인원, 회색 막대는 합성 정답",
  "F daily occupancy. Hatching: unknown. Blue dots: estimates. Gray bars: synthetic ground truth.",
  "階の1日の在室推定。斜線は不明、青点は推定人数、灰色の棒は合成正解値"
 ],
 "▮ 합성 정답": [
  "▮ 합성 정답",
  "▮ Synthetic ground truth",
  "▮ 合成正解値"
 ],
 "추정 보류": [
  "추정 보류",
  "Estimate withheld",
  "推定保留"
 ],
 "추정": [
  "추정",
  "Estimated",
  "推定"
 ],
 "미상 구간": [
  "미상 구간",
  "Unknown periods",
  "不明区間"
 ],
 "청소 순서 실험": [
  "청소 순서 실험",
  "Cleaning order experiment",
  "清掃順の実験"
 ],
 "전 층 보류": [
  "전 층 보류",
  "All floors deferred",
  "全階保留"
 ],
 "층 번호순": [
  "층 번호순",
  "Floor order",
  "階番号順"
 ],
 "추천순": [
  "추천순",
  "Recommended order",
  "推奨順"
 ],
 "보류": [
  "보류",
  "Deferred",
  "保留"
 ],
 "점": [
  "점",
  " pts",
  "点"
 ],
 "개 층": [
  "개 층",
  " floors",
  "フロア"
 ],
 "일시정지": [
  "일시정지",
  "Pause",
  "一時停止"
 ],
 "오탐 / 미탐": [
  "오탐 / 미탐",
  "False positives / negatives",
  "誤検知 / 見逃し"
 ],
 "표본 수": [
  "표본 수",
  "Samples",
  "標本数"
 ],
 "낭비 추정": [
  "낭비 추정",
  "Est. waste",
  "推定無駄量"
 ],
 "각 정시부터 다음 정시 전까지 비교합니다. 오탐은 빈 방을 재실로, 미탐은 재실을 빈 방으로 판정한 표본입니다. 부재 점등에는 소등 유예도 포함됩니다. 구간 버튼으로 첫 표본을 확인하세요.": [
  "각 정시부터 다음 정시 전까지 비교합니다. 오탐은 빈 방을 재실로, 미탐은 재실을 빈 방으로 판정한 표본입니다. 부재 점등에는 소등 유예도 포함됩니다. 구간 버튼으로 첫 표본을 확인하세요.",
  "Each row covers one clock hour. False positives mark empty rooms occupied and false negatives mark occupied rooms empty. Vacant lighting includes the off delay. Select an interval for its first sample.",
  "毎正時から次の正時直前までを比較します。誤検知は無人を在室、見逃しは在室を無人とした標本です。不在時点灯には消灯猶予も含みます。区間ボタンで最初の標本を確認できます。"
 ],
 "시간대별 개선 우선순위": [
  "시간대별 개선 우선순위",
  "Hourly improvement priorities",
  "時間帯別の改善優先順位"
 ],
 "비교 기준": [
  "비교 기준",
  "Reference policy",
  "比較基準"
 ],
 "기준 유예": [
  "기준 유예",
  "Reference delay",
  "基準の猶予"
 ],
 "분": [
  "분",
  " min",
  "分"
 ],
 "전체 기록 · 조명 정책 전후 비교": [
  "전체 기록 · 조명 정책 전후 비교",
  "Full record · Lighting policy comparison",
  "全記録 · 照明方針の変更前後"
 ],
 "지표": [
  "지표",
  "Metric",
  "指標"
 ],
 "기준": [
  "기준",
  "Baseline",
  "基準"
 ],
 "대안": [
  "대안",
  "Alternative",
  "代替案"
 ],
 "증감": [
  "증감",
  "Change",
  "増減"
 ],
 "절감은 기준에서 대안을 뺀 값입니다. 미상 점등은 켜짐과 꺼짐을 모두 고려하며 60초 초과 공백은 두 정책의 차이가 양방향으로 최대 전력까지 날 수 있다고 가정합니다. 기록 시작부터 끝까지의 보수적 범위이며 신뢰구간은 아닙니다.": [
  "절감은 기준에서 대안을 뺀 값입니다. 미상 점등은 켜짐과 꺼짐을 모두 고려하며 60초 초과 공백은 두 정책의 차이가 양방향으로 최대 전력까지 날 수 있다고 가정합니다. 기록 시작부터 끝까지의 보수적 범위이며 신뢰구간은 아닙니다.",
  "Savings equal baseline minus alternative. Unknown lights may be on or off. For gaps over 60 seconds the difference may reach full load in either direction. This conservative range spans the record and is not a confidence interval.",
  "節減量は基準から代替案を引いた値です。点灯不明時はオンとオフの両方を考慮し、60秒超の空白では双方に最大電力分の差を見込みます。記録全体の保守的な範囲であり、信頼区間ではありません。"
 ],
 "24개 시간대 중 부재 점등이 순감소한 구간을 예상 감소량 순으로 표시합니다. 동률은 이른 순입니다. 두 조건 모두 평가 가능한 시간만 사용하며 재실 중 새로 소등되는 시간이 있으면 순위에서 제외합니다. 오판과 유예는 원인별 순감소 시간이며 음수는 증가입니다. 버튼을 누르면 처음 차이가 난 절감 표본을 재생합니다. 실제 절감 실적은 아닙니다.": [
  "24개 시간대 중 부재 점등이 순감소한 구간을 예상 감소량 순으로 표시합니다. 동률은 이른 순입니다. 두 조건 모두 평가 가능한 시간만 사용하며 재실 중 새로 소등되는 시간이 있으면 순위에서 제외합니다. 오판과 유예는 원인별 순감소 시간이며 음수는 증가입니다. 버튼을 누르면 처음 차이가 난 절감 표본을 재생합니다. 실제 절감 실적은 아닙니다.",
  "Of 24 hours, those with a net drop in vacant lighting are ranked by estimated reduction, earlier first on ties. Only jointly evaluable periods count. Hours with new darkness while occupied are excluded. Error and delay show net reductions by cause. Negative values mean increases. Select an hour to replay its first saving. Savings are simulated.",
  "24時間帯から不在時点灯が純減したものを推定削減量順、同値なら早い順に表示します。両方で評価できる時間のみを使い、新たに在室時消灯が生じた時間帯は除外します。誤判定と猶予は原因別の純減時間で、負は増加です。ボタンで最初に削減が生じた標本を再生します。実績値ではありません。"
 ],
 "표본 수와 공백 확인": [
  "표본 수와 공백 확인",
  "Check sample counts and gaps",
  "標本数と空白を確認"
 ],
 "앞 표본의 기록 인원과 모의 점등 상태가 다음 관측까지 유지된다고 가정합니다. 60초 초과 간격과 시작 상태 미상은 제외하며 마지막 표본은 연장하지 않습니다. 인·분은 소등 시간에 재실 인원을 곱한 값입니다. 전력량과 불편 정도를 직접 측정한 결과는 아닙니다.": [
  "앞 표본의 기록 인원과 모의 점등 상태가 다음 관측까지 유지된다고 가정합니다. 60초 초과 간격과 시작 상태 미상은 제외하며 마지막 표본은 연장하지 않습니다. 인·분은 소등 시간에 재실 인원을 곱한 값입니다. 전력량과 불편 정도를 직접 측정한 결과는 아닙니다.",
  "Recorded count and simulated lighting carry forward until the next observation. Gaps over 60 seconds and unknown initial states are excluded. The last sample is not extended. Person-minutes multiply occupants by minutes in darkness. Energy and discomfort were not measured directly.",
  "記録人数と模擬点灯状態は次の観測まで続くと仮定します。60秒超の間隔と初期状態不明は除外し、最後の標本は延長しません。人・分は消灯時間に在室人数を掛けた値です。電力量や不便さを直接測定したものではありません。"
 ],
 "재실 중 소등 보기": [
  "재실 중 소등 보기",
  "Show darkness while occupied",
  "在室時消灯を見る"
 ],
 "부재 중 점등 보기": [
  "부재 중 점등 보기",
  "Show lighting while vacant",
  "不在時点灯を見る"
 ],
 "소등 시점 보기": [
  "소등 시점 보기",
  "Show switch-off times",
  "消灯時刻を見る"
 ],
 "유예시간을 눌러 재생에 적용하세요. 표는 표본 수이며 유예 중 점등은 다른 열과 겹칠 수 있습니다. 소등 상태에는 입실 직후 점등 지연도 포함됩니다.": [
  "유예시간을 눌러 재생에 적용하세요. 표는 표본 수이며 유예 중 점등은 다른 열과 겹칠 수 있습니다. 소등 상태에는 입실 직후 점등 지연도 포함됩니다.",
  "Select a delay for replay. The table counts samples. Delayed lighting can overlap other columns. Darkness includes the wait for lights after entry.",
  "猶予時間を押して再生に適用します。表は標本数で、猶予中点灯は他列と重複することがあります。消灯状態には入室直後の点灯遅れも含みます。"
 ],
 "모의 조명 규칙과 한계": [
  "모의 조명 규칙과 한계",
  "Lighting simulation rules and limits",
  "模擬照明の規則と限界"
 ],
 "초기 소등에서 재실 판정 시 점등합니다. 부재 판정부터 유예시간이 지난 첫 관측에 소등하며 재실 복귀 시 취소합니다. 미상은 동작을 보류하고 평가에서 제외합니다. 결측과 60초 초과 공백 뒤에는 유예시간을 다시 셉니다. 원본 조도값을 고정한 사후 비교로 조명 변경이 센서에 미치는 영향과 실제 전력량은 알 수 없습니다. 장치를 제어하지 않습니다.": [
  "초기 소등에서 재실 판정 시 점등합니다. 부재 판정부터 유예시간이 지난 첫 관측에 소등하며 재실 복귀 시 취소합니다. 미상은 동작을 보류하고 평가에서 제외합니다. 결측과 60초 초과 공백 뒤에는 유예시간을 다시 셉니다. 원본 조도값을 고정한 사후 비교로 조명 변경이 센서에 미치는 영향과 실제 전력량은 알 수 없습니다. 장치를 제어하지 않습니다.",
  "Lights start off and turn on when occupancy is detected. They turn off at the first reading after the vacancy delay unless occupancy returns. Unknowns suspend action and are excluded. Missing data and gaps over 60 seconds reset the timer. This retrospective comparison holds light readings fixed, so sensor feedback and actual energy use are unknown. No devices are controlled.",
  "初期は消灯し、在室判定で点灯します。不在判定から猶予時間が過ぎた最初の観測で消灯し、再び在室となれば取り消します。不明時は操作を保留し評価から除外します。欠測や60秒超の空白後は猶予を数え直します。元の照度を固定した事後比較のため、照明変更によるセンサーへの影響や実電力量は分かりません。機器は制御しません。"
 ],
 "조도 센서 하나를 빼면 판정이 달라질까?": [
  "조도 센서 하나를 빼면 판정이 달라질까?",
  "Does removing one light sensor change the decision?",
  "照度センサーを1つ外すと判定は変わる？"
 ],
 "계산에서 제외할 센서": [
  "계산에서 제외할 센서",
  "Sensor to omit",
  "計算から除くセンサー"
 ],
 "조도 1": [
  "조도 1",
  "Light 1",
  "照度1"
 ],
 "조도 2": [
  "조도 2",
  "Light 2",
  "照度2"
 ],
 "조도 3": [
  "조도 3",
  "Light 3",
  "照度3"
 ],
 "조도 4": [
  "조도 4",
  "Light 4",
  "照度4"
 ],
 "비교 시간대": [
  "비교 시간대",
  "Hour to compare",
  "比較時間帯"
 ],
 "하루 전체": [
  "하루 전체",
  "Full day",
  "終日"
 ],
 "원본 시각 기준입니다. 시간대 선택은 아래 비교와 사례 이동에만 적용됩니다.": [
  "원본 시각 기준입니다. 시간대 선택은 아래 비교와 사례 이동에만 적용됩니다.",
  "Original timestamps. The hour applies only to the comparison and case navigation below.",
  "元の時刻を使用します。時間帯の選択は下の比較と事例移動にのみ適用されます。"
 ],
 "다음 개선 사례": [
  "다음 개선 사례",
  "Next improvement",
  "次の改善例"
 ],
 "다음 악화 사례": [
  "다음 악화 사례",
  "Next regression",
  "次の悪化例"
 ],
 "오판 방향 전환 · 전후 모두 틀렸지만 기록 인원을 기준으로 오차의 방향이 바뀐 경우입니다.": [
  "오판 방향 전환 · 전후 모두 틀렸지만 기록 인원을 기준으로 오차의 방향이 바뀐 경우입니다.",
  "Error reversal · Both estimates were wrong but on opposite sides of the recorded count.",
  "誤差の方向反転 · 前後とも誤りですが、記録人数を基準に誤差の向きが変わった場合です。"
 ],
 "나머지 세 조도값으로 같은 기준과의 거리를 다시 계산합니다. 개선은 오판이 정답으로, 악화는 정답이 오판으로 바뀐 경우입니다. 이 비교만으로 센서 고장을 판단할 수 없습니다. 위 그래프는 네 센서를 모두 사용합니다.": [
  "나머지 세 조도값으로 같은 기준과의 거리를 다시 계산합니다. 개선은 오판이 정답으로, 악화는 정답이 오판으로 바뀐 경우입니다. 이 비교만으로 센서 고장을 판단할 수 없습니다. 위 그래프는 네 센서를 모두 사용합니다.",
  "Distances to the same references are recalculated with three sensors. Improvement means wrong to correct, regression means correct to wrong. This alone cannot diagnose a sensor fault. The chart above uses all four sensors.",
  "残る3つの照度で同じ基準との距離を再計算します。改善は誤りから正解、悪化は正解から誤りへの変化です。この比較だけで故障は判定できません。上のグラフは全4センサーを使用します。"
 ],
 "원본 시각 기준 · 시간대 미기재 · 약 30초 간격의 자료를 행 순서대로 재생합니다. 그래프 가로축은 관측 순서입니다. 실시간 연결이나 합성 보간은 없습니다.": [
  "원본 시각 기준 · 시간대 미기재 · 약 30초 간격의 자료를 행 순서대로 재생합니다. 그래프 가로축은 관측 순서입니다. 실시간 연결이나 합성 보간은 없습니다.",
  "Original times, time zone unspecified. Readings about 30 seconds apart play in row order. The horizontal axis shows observation order. No live feed or interpolation.",
  "原記録の時刻でタイムゾーンは未記載です。約30秒間隔の資料を行順に再生します。横軸は観測順です。リアルタイム接続や補間はありません。"
 ],
 "기록 인원별로 얼마나 틀렸을까?": [
  "기록 인원별로 얼마나 틀렸을까?",
  "How did errors vary by recorded count?",
  "記録人数ごとの誤りは？"
 ],
 "오류율": [
  "오류율",
  "Error rate",
  "誤り率"
 ],
 "표본": [
  "표본",
  "Samples",
  "標本"
 ],
 "오류": [
  "오류",
  "Errors",
  "誤り"
 ],
 "오차": [
  "오차",
  "Deviation",
  "誤差"
 ],
 "오류율은 인원수가 다른 표본의 비율이며 오차는 평균 절대오차(명)입니다. 각 행을 누르면 첫 오류로, 오류가 없으면 첫 표본으로 이동합니다.": [
  "오류율은 인원수가 다른 표본의 비율이며 오차는 평균 절대오차(명)입니다. 각 행을 누르면 첫 오류로, 오류가 없으면 첫 표본으로 이동합니다.",
  "Error rate is the share of mismatched counts. Deviation is mean absolute error in people. Select a row for its first error or first sample if correct throughout.",
  "誤り率は人数が異なる標本の割合、誤差は平均絶対誤差（人）です。行を押すと最初の誤りへ、誤りがなければ最初の標本へ移動します。"
 ],
 "오류가 몰린 15분": [
  "오류가 몰린 15분",
  "15-minute error hotspots",
  "誤りが集中した15分間"
 ],
 "오류 건수가 많은 상위 3개 구간입니다. 시작 시각부터 15분씩 집계하며 동률은 이른 순입니다.": [
  "오류 건수가 많은 상위 3개 구간입니다. 시작 시각부터 15분씩 집계하며 동률은 이른 순입니다.",
  "Top three intervals by error count. Each spans 15 minutes from its start. Earlier intervals win ties.",
  "開始時刻から15分ごとに集計した誤り件数の上位3区間です。同数なら早い順です。"
 ],
 "같은 방향의 오판이 이어진 구간": [
  "같은 방향의 오판이 이어진 구간",
  "Consecutive errors in one direction",
  "同方向の誤判定が続いた区間"
 ],
 "기본 추정의 첫 오류부터 마지막 오류까지 관측된 길이가 긴 순서입니다. 정상 판정, 방향 전환, 결측 또는 60초 초과 공백에서 끊습니다. 한 건만 있으면 지속 시간은 알 수 없습니다.": [
  "기본 추정의 첫 오류부터 마지막 오류까지 관측된 길이가 긴 순서입니다. 정상 판정, 방향 전환, 결측 또는 60초 초과 공백에서 끊습니다. 한 건만 있으면 지속 시간은 알 수 없습니다.",
  "Baseline errors are ranked by observed time from first to last error. Correct decisions, reversals, missing data and gaps over 60 seconds end a run. One sample cannot establish duration.",
  "基本推定の最初から最後の誤りまでの観測時間が長い順です。正解、方向転換、欠測、60秒超の空白で区切ります。1件のみでは持続時間は不明です。"
 ],
 "오판 방향": [
  "오판 방향",
  "Error direction",
  "誤判定の方向"
 ],
 "과소 추정": [
  "과소 추정",
  "Underestimate",
  "過小推定"
 ],
 "과대 추정": [
  "과대 추정",
  "Overestimate",
  "過大推定"
 ],
 "구간을 누르면 마지막 표본에서 직전 기록을 볼 수 있습니다.": [
  "구간을 누르면 마지막 표본에서 직전 기록을 볼 수 있습니다.",
  "Select an interval to see preceding readings at its last sample.",
  "区間を押すと最後の標本から直前の記録を確認できます。"
 ],
 "몇 분 뒤에 점검하면 어떤 오류를 놓칠까?": [
  "몇 분 뒤에 점검하면 어떤 오류를 놓칠까?",
  "Which errors would a delayed check miss?",
  "点検を遅らせるとどの誤りを見逃す？"
 ],
 "위에서 선택한 방향의 오판을 기록 인원과 사후 대조합니다. 같은 구간에서 기준 시간에 도달한 첫 표본에 한 번만 표시합니다. 실제 경보는 발송하지 않습니다.": [
  "위에서 선택한 방향의 오판을 기록 인원과 사후 대조합니다. 같은 구간에서 기준 시간에 도달한 첫 표본에 한 번만 표시합니다. 실제 경보는 발송하지 않습니다.",
  "Compare selected errors with recorded counts retrospectively. Only the first sample reaching the threshold in each run is flagged. No alerts are sent.",
  "選択した方向の誤判定を記録人数と事後照合します。各区間で基準時間に達した最初の標本に1回だけ印を付けます。実際の通知は送りません。"
 ],
 "연속 오판 기준": [
  "연속 오판 기준",
  "Consecutive error threshold",
  "連続誤判定の基準"
 ],
 "5분": [
  "5분",
  "5 min",
  "5分"
 ],
 "하루 점검 한도": [
  "하루 점검 한도",
  "Daily check limit",
  "1日の点検上限"
 ],
 "제한 없음": [
  "제한 없음",
  "Unlimited",
  "制限なし"
 ],
 "1회": [
  "1회",
  "Once",
  "1回"
 ],
 "2회": [
  "2회",
  "Twice",
  "2回"
 ],
 "3회": [
  "3회",
  "3 times",
  "3回"
 ],
 "4회": [
  "4회",
  "4 times",
  "4回"
 ],
 "선택한 방향에서 기준 도달 순서로 한 번씩 배정합니다. 기준 도달 전 오류는 대기, 끝내 도달하지 않은 구간은 기준 미달입니다. 배정과 한도 초과는 도달 시점부터의 표본만 셉니다. 실제 해결 건수는 아닙니다.": [
  "선택한 방향에서 기준 도달 순서로 한 번씩 배정합니다. 기준 도달 전 오류는 대기, 끝내 도달하지 않은 구간은 기준 미달입니다. 배정과 한도 초과는 도달 시점부터의 표본만 셉니다. 실제 해결 건수는 아닙니다.",
  "Assign one check per run in threshold order for the selected direction. Earlier errors are waiting. Runs that never qualify are below threshold. Assigned and over-limit counts start at the threshold. They do not represent resolved issues.",
  "選択した方向で基準到達順に1回ずつ割り当てます。到達前は待機、最後まで達しない区間は基準未満です。割当済みと上限超過は到達時点以降の標本のみ数えます。実際の解決件数ではありません。"
 ],
 "기록 공백을 다르게 보면 점검 배정도 바뀔까?": [
  "기록 공백을 다르게 보면 점검 배정도 바뀔까?",
  "Do gap assumptions change check assignments?",
  "空白の扱いで点検の割り当ては変わる？"
 ],
 "선택한 방향과 대기시간, 점검 한도를 그대로 적용합니다. 기본은 60초를 넘으면 끊고, 아래 가정은 90초까지 같은 방향의 오류를 이어 봅니다.": [
  "선택한 방향과 대기시간, 점검 한도를 그대로 적용합니다. 기본은 60초를 넘으면 끊고, 아래 가정은 90초까지 같은 방향의 오류를 이어 봅니다.",
  "Direction, wait and check limit stay fixed. The default breaks runs over 60 seconds. The alternative links errors in the same direction across gaps up to 90 seconds.",
  "方向、待ち時間、点検上限は維持します。標準では60秒超で区切り、下の仮定では90秒まで同方向の誤りをつなぎます。"
 ],
 "구간을 이으면 한 번의 점검에 묶이는 표본이 늘 수 있습니다. 관측 사이의 상태는 알 수 없으며 실제 오류가 줄었다는 뜻은 아닙니다. 아래 시각을 누르면 공백 직후로 이동합니다.": [
  "구간을 이으면 한 번의 점검에 묶이는 표본이 늘 수 있습니다. 관측 사이의 상태는 알 수 없으며 실제 오류가 줄었다는 뜻은 아닙니다. 아래 시각을 누르면 공백 직후로 이동합니다.",
  "Joining runs can group more samples into one check. Conditions between readings are unknown. This does not mean fewer actual errors. Select a time below to jump past the gap.",
  "区間をつなぐと1回の点検に含まれる標本が増える場合があります。観測間の状態は不明で、実際の誤りが減ったわけではありません。下の時刻で空白直後に移動します。"
 ],
 "시간대별 추정 오차": [
  "시간대별 추정 오차",
  "Hourly estimation errors",
  "時間帯別の推定誤差"
 ],
 "막대는 각 구간 표본 대비": [
  "막대는 각 구간 표본 대비",
  "Bars show the share of samples with",
  "棒は各区間の標本に対する"
 ],
 "과대(주황)": [
  "과대(주황)",
  "overestimates (orange)",
  "過大推定（オレンジ）"
 ],
 "와": [
  "와",
  "and",
  "と"
 ],
 "과소(파란 사선)": [
  "과소(파란 사선)",
  "underestimates (blue hatching)",
  "過小推定（青い斜線）"
 ],
 "비율입니다. 마지막 열은 평균 절대오차(명)입니다. 행을 누르면 첫 오류로 이동합니다. 오류가 없으면 첫 기록으로 이동합니다.": [
  "비율입니다. 마지막 열은 평균 절대오차(명)입니다. 행을 누르면 첫 오류로 이동합니다. 오류가 없으면 첫 기록으로 이동합니다.",
  "in each interval. The last column is mean absolute error in people. Select a row for its first error or first record if none.",
  "の割合です。最終列は平均絶対誤差（人）です。行を押すと最初の誤りへ、なければ最初の記録へ移動します。"
 ],
 "오류가 없는 시간대 보기": [
  "오류가 없는 시간대 보기",
  "Show hours without errors",
  "誤りのない時間帯を表示"
 ],
 "첫 입실과 마지막 퇴실 · 전환 비교": [
  "첫 입실과 마지막 퇴실 · 전환 비교",
  "First entry and last exit · Transition comparison",
  "最初の入室と最後の退室 · 遷移比較"
 ],
 "기록상 0명에서 재실로 바뀐 때가 입실, 반대가 퇴실입니다. 방 안에서 인원만 달라진 경우는 제외합니다.": [
  "기록상 0명에서 재실로 바뀐 때가 입실, 반대가 퇴실입니다. 방 안에서 인원만 달라진 경우는 제외합니다.",
  "Entry is a recorded change from zero to occupied. Exit is the reverse. Changes within an occupied room are excluded.",
  "記録が0人から在室に変われば入室、逆は退室です。在室中の人数だけの変化は除きます。"
 ],
 "선행 감지 허용": [
  "선행 감지 허용",
  "Allow early detection",
  "先行検知を許可"
 ],
 "없음": [
  "없음",
  "None",
  "なし"
 ],
 "30초까지": [
  "30초까지",
  "Up to 30 sec",
  "30秒まで"
 ],
 "확인 방식": [
  "확인 방식",
  "Confirmation method",
  "確認方法"
 ],
 "입실 평균": [
  "입실 평균",
  "Mean entry delay",
  "平均入室遅延"
 ],
 "퇴실 평균": [
  "퇴실 평균",
  "Mean exit delay",
  "平均退室遅延"
 ],
 "미감지": [
  "미감지",
  "Missed",
  "未検知"
 ],
 "허위 전환": [
  "허위 전환",
  "False transitions",
  "偽の遷移"
 ],
 "같은 방향의 첫 전환을 기록 후 120초까지 한 번만 연결합니다. 다음 기록 전환부터는 제외합니다. 평균은 연결된 건만 계산하며 음수는 선행입니다. 연결되지 않은 추정은 허위 전환으로 집계합니다.": [
  "같은 방향의 첫 전환을 기록 후 120초까지 한 번만 연결합니다. 다음 기록 전환부터는 제외합니다. 평균은 연결된 건만 계산하며 음수는 선행입니다. 연결되지 않은 추정은 허위 전환으로 집계합니다.",
  "Match the first same-direction transition once, up to 120 seconds after the record and before the next recorded transition. Averages use matched events only. Negative means early. Unmatched estimates count as false transitions.",
  "記録後120秒以内かつ次の記録遷移より前の同方向の最初の遷移を1回だけ対応付けます。平均は対応したもののみで、負は先行です。未対応の推定は偽の遷移として数えます。"
 ],
 "상세 보기": [
  "상세 보기",
  "Details",
  "詳細を見る"
 ],
 "행을 펼쳐 직전 표본부터 판정 구간까지 확인하세요. 기록 간격이 60초를 넘으면 공백으로 표시합니다. 간격만으로 센서 장애를 확정하지 않습니다. 위 재생 그래프는 원래의 즉시 추정값을 유지합니다.": [
  "행을 펼쳐 직전 표본부터 판정 구간까지 확인하세요. 기록 간격이 60초를 넘으면 공백으로 표시합니다. 간격만으로 센서 장애를 확정하지 않습니다. 위 재생 그래프는 원래의 즉시 추정값을 유지합니다.",
  "Expand a row to inspect from the prior reading through the decision window. Intervals over 60 seconds are gaps and do not prove sensor failure. The replay chart retains immediate estimates.",
  "行を開くと直前の標本から判定区間まで確認できます。60秒超の間隔は空白とし、間隔だけでセンサー故障と断定しません。上の再生グラフは即時推定のままです。"
 ],
 "확인을 기다리는 동안의 오판 비용": [
  "확인을 기다리는 동안의 오판 비용",
  "Cost of errors while awaiting confirmation",
  "確認待ちの誤判定コスト"
 ],
 "빈 방을 재실로 본 오탐과 사람이 있는데 빈 방으로 본 미탐에 각각 표본당 가중치를 적용합니다.": [
  "빈 방을 재실로 본 오탐과 사람이 있는데 빈 방으로 본 미탐에 각각 표본당 가중치를 적용합니다.",
  "Assign per-sample weights to false positives (empty marked occupied) and false negatives (occupied marked empty).",
  "無人を在室とした誤検知と在室を無人とした見逃しに、標本ごとの重みを設定します。"
 ],
 "1점": [
  "1점",
  "1 pt",
  "1点"
 ],
 "5점": [
  "5점",
  "5 pts",
  "5点"
 ],
 "10점": [
  "10점",
  "10 pts",
  "10点"
 ],
 "동일 가중치": [
  "동일 가중치",
  "Equal weights",
  "同じ重み"
 ],
 "합계": [
  "합계",
  "Total",
  "合計"
 ],
 "연속 확인 중에는 직전 상태를 유지합니다. 결측 또는 60초 초과 공백은 연속 횟수를 초기화합니다. 복구 후 직전 상태와 다르면 재확인 전까지 미상입니다. 재실 여부만 비교하며 인원수 차이와 전환 시각의 허용 범위는 반영하지 않습니다. 미상은 제외합니다. 실제 금액이나 시간당 비용이 아닌 표본별 모의 점수입니다.": [
  "연속 확인 중에는 직전 상태를 유지합니다. 결측 또는 60초 초과 공백은 연속 횟수를 초기화합니다. 복구 후 직전 상태와 다르면 재확인 전까지 미상입니다. 재실 여부만 비교하며 인원수 차이와 전환 시각의 허용 범위는 반영하지 않습니다. 미상은 제외합니다. 실제 금액이나 시간당 비용이 아닌 표본별 모의 점수입니다.",
  "The previous state holds during confirmation. Missing data or gaps over 60 seconds reset the streak. If the state changes after recovery it stays unknown until reconfirmed. Only presence is compared. Count differences, transition tolerances and unknowns are excluded. Scores are simulated per sample, not monetary or hourly costs.",
  "連続確認中は直前の状態を維持します。欠測や60秒超の空白で回数をリセットします。復旧後に直前と異なる場合は再確認まで不明です。在室の有無のみを比較し、人数差、遷移時刻の許容幅、不明は除きます。標本ごとの模擬点数で、金額や時間当たりの費用ではありません。"
 ],
 "공개 기록과 계산 방법": [
  "공개 기록과 계산 방법",
  "Public records and method",
  "公開記録と計算方法"
 ],
 "12월 22일의 1,462건에서 재실 인원별로 조도 센서 4개의 평균을 구했습니다. 23일의 각 조도 벡터와 거리가 가장 가까운 평균의 인원을 추정값으로 사용합니다. 기록 인원은 평가에만 쓰며 CO₂는 참고용입니다.": [
  "12월 22일의 1,462건에서 재실 인원별로 조도 센서 4개의 평균을 구했습니다. 23일의 각 조도 벡터와 거리가 가장 가까운 평균의 인원을 추정값으로 사용합니다. 기록 인원은 평가에만 쓰며 CO₂는 참고용입니다.",
  "For each occupancy count we averaged four light sensor readings across 1,462 records from Dec 22. Each Dec 23 vector takes the count of its closest mean. Recorded test counts are used only for evaluation. CO₂ is for reference.",
  "12月22日の1,462件から人数別に照度センサー4台の平均を求めました。23日の各照度ベクトルに最も近い平均の人数を推定値とします。評価日の記録人数は評価専用で、CO₂は参考値です。"
 ],
 "별도 단일 실험실의 비교 예시입니다. 5층 합성 데모의 계수기 모델이나 다른 건물의 성능을 검증하지 않습니다.": [
  "별도 단일 실험실의 비교 예시입니다. 5층 합성 데모의 계수기 모델이나 다른 건물의 성능을 검증하지 않습니다.",
  "This separate example covers one lab. It does not validate the five-floor simulation’s counters or performance in other buildings.",
  "別の実験室1室での比較例です。5階建て合成デモの計数モデルや他の建物での性能を検証するものではありません。"
 ],
 "Singh, A. & Chaudhari, S. (2018).": [
  "Singh, A. & Chaudhari, S. (2018).",
  "Singh, A. & Chaudhari, S. (2018).",
  "Singh, A. & Chaudhari, S. (2018)."
 ],
 "Room Occupancy Estimation": [
  "Room Occupancy Estimation",
  "Room Occupancy Estimation",
  "Room Occupancy Estimation"
 ],
 "· UCI Machine Learning Repository ·": [
  "· UCI Machine Learning Repository ·",
  "· UCI Machine Learning Repository ·",
  "· UCI Machine Learning Repository ·"
 ],
 "CC BY 4.0": [
  "CC BY 4.0",
  "CC BY 4.0",
  "CC BY 4.0"
 ],
 ". 2017년 12월 22~23일의 시각·조도·CO₂·인원 열을 추출하고 날짜 형식을 변환했습니다.": [
  ". 2017년 12월 22~23일의 시각·조도·CO₂·인원 열을 추출하고 날짜 형식을 변환했습니다.",
  ". Time, light, CO₂ and count columns for Dec 22–23, 2017 were extracted and dates reformatted.",
  "。2017年12月22～23日の時刻・照度・CO₂・人数列を抽出し日付形式を変換しました。"
 ],
 "직접 관측 없음": [
  "직접 관측 없음",
  "No direct readings",
  "直接観測なし"
 ],
 "인원수 충돌": [
  "인원수 충돌",
  "Conflicting counts",
  "人数の矛盾"
 ],
 "CO₂ 불일치": [
  "CO₂ 불일치",
  "CO₂ mismatch",
  "CO₂不一致"
 ],
 "교차 확인 부족": [
  "교차 확인 부족",
  "Insufficient corroboration",
  "裏付け不足"
 ],
 "움직임과 0명 충돌": [
  "움직임과 0명 충돌",
  "Motion conflicts with zero count",
  "動きと0人判定が矛盾"
 ],
 "두 계수기": [
  "두 계수기",
  "Both counters",
  "両カウンター"
 ],
 "단일 계수기 + CO₂": [
  "단일 계수기 + CO₂",
  "One counter + CO₂",
  "単一カウンター + CO₂"
 ],
 "최근 움직임 보류": [
  "최근 움직임 보류",
  "Deferred due to recent motion",
  "直近の動きにより保留"
 ],
 "움직임 결측 보류": [
  "움직임 결측 보류",
  "Deferred due to missing motion data",
  "動きの欠測により保留"
 ],
 "occupancy-window-v1 형식과 값 범위를 확인하세요.": [
  "occupancy-window-v1 형식과 값 범위를 확인하세요.",
  "Check the occupancy-window-v1 format and value ranges.",
  "occupancy-window-v1の形式と値の範囲を確認してください。"
 ],
 "기록 불일치 · 기준 저장본과 값이 달라 재생과 평가를 중단했습니다. 원본 room-data.js를 복원하세요.": [
  "기록 불일치 · 기준 저장본과 값이 달라 재생과 평가를 중단했습니다. 원본 room-data.js를 복원하세요.",
  "Record mismatch · Replay and evaluation stopped because values differ from the reference archive. Restore the original room-data.js.",
  "記録不一致 · 基準保存版と値が異なるため再生と評価を停止しました。元のroom-data.jsを復元してください。"
 ],
 "실측 저장본 · 실시간 아님 · 4,241건 기준값 일치": [
  "실측 저장본 · 실시간 아님 · 4,241건 기준값 일치",
  "Archived readings · Offline · All 4,241 records verified",
  "実測保存版 · リアルタイムではありません · 全4,241件が基準値と一致"
 ],
 "실측 저장본 · 실시간 아님": [
  "실측 저장본 · 실시간 아님",
  "Archived readings · Not live",
  "実測保存版 · リアルタイムではありません"
 ],
 "형식만 확인 · 이 환경에서 기준값 대조 불가": [
  "형식만 확인 · 이 환경에서 기준값 대조 불가",
  "Format checked only · Reference verification unavailable here",
  "形式のみ確認 · この環境では基準値と照合できません"
 ],
 "저장본 연결 실패 · 파일 누락 또는 형식 오류입니다. room-data.js와 room.js를 확인한 뒤 새로고침하세요. 합성값으로 대체하지 않습니다.": [
  "저장본 연결 실패 · 파일 누락 또는 형식 오류입니다. room-data.js와 room.js를 확인한 뒤 새로고침하세요. 합성값으로 대체하지 않습니다.",
  "Archive unavailable · Missing or invalid file. Check room-data.js and room.js and reload. No synthetic fallback is used.",
  "保存版の読み込み失敗 · ファイルがないか形式が不正です。room-data.jsとroom.jsを確認して再読み込みしてください。合成値では代替しません。"
 ],
 "기록 수 오류": [
  "기록 수 오류",
  "Invalid record count",
  "記録件数エラー"
 ],
 "기록 형식 오류": [
  "기록 형식 오류",
  "Invalid record format",
  "記録形式エラー"
 ],
 "기준 누락": [
  "기준 누락",
  "Missing reference",
  "基準値なし"
 ],
 "기록 시각 순서 오류": [
  "기록 시각 순서 오류",
  "Timestamps out of order",
  "記録時刻の順序エラー"
 ],
 "전체 평균은 미상에 120분을 적용한 8건의 평균입니다. 완료 평균은 첫 판정이 나온 사례만 포함하며 표 순서대로": [
  "전체 평균은 미상에 120분을 적용한 8건의 평균입니다. 완료 평균은 첫 판정이 나온 사례만 포함하며 표 순서대로",
  "The overall average covers 8 cases, counting unknowns as 120 minutes. The resolved average covers cases with an initial decision. Counts in table order:",
  "全体平均は不明を120分とした8例の平均です。判定済み平均は初回判定が出た例のみで、表の順に"
 ],
 "건입니다. 오판도 완료에 포함합니다.": [
  "건입니다. 오판도 완료에 포함합니다.",
  " cases. Incorrect decisions also count as resolved.",
  "件です。誤判定も判定済みに含みます。"
 ],
 "전체 불확실성 폭": [
  "전체 불확실성 폭",
  "Total uncertainty span",
  "不確実性の総幅"
 ],
 "사람·시간 중 우선 확인 층별": [
  "사람·시간 중 우선 확인 층별",
  " person-hours. Each priority floor contributes",
  "人・時間のうち優先確認階ごとに"
 ],
 "선택 정책 오탐": [
  "선택 정책 오탐",
  "Selected policy · False positives",
  "選択方針の誤検知"
 ],
 "건 중 출입만 양수": [
  "건 중 출입만 양수",
  " cases. Positive gate count only:",
  "件中、入退室のみ正"
 ],
 "CCTV만 양수": [
  "CCTV만 양수",
  "Positive CCTV count only",
  "CCTVのみ正"
 ],
 "모두 양수": [
  "모두 양수",
  "Both positive",
  "両方とも正"
 ],
 "한쪽 결측": [
  "한쪽 결측",
  "One missing",
  "片方欠測"
 ],
 "건. 결측은 별도로 분류합니다.": [
  "건. 결측은 별도로 분류합니다.",
  " cases. Missing readings are classified separately.",
  "件。欠測は別に分類します。"
 ],
 "최근 감지": [
  "최근 감지",
  "Last motion",
  "直近の検知"
 ],
 "기록 없음": [
  "기록 없음",
  "No record",
  "記録なし"
 ],
 "0명 추정 층은 방문 전 재실 여부를 확인하세요.": [
  "0명 추정 층은 방문 전 재실 여부를 확인하세요.",
  "Check occupancy before visiting floors estimated at zero.",
  "推定0人の階は訪問前に在室状況を確認してください。"
 ],
 "초기 시점": [
  "초기 시점",
  "Initial time",
  "初期時点"
 ],
 "공간 확대": [
  "공간 확대",
  "Zoom in",
  "空間を拡大"
 ],
 "실제 IFC 경계 · 선택 공간에 실험값을 대입한 예시입니다. 현장 실측이나 기류 해석이 아닙니다.": [
  "실제 IFC 경계 · 선택 공간에 실험값을 대입한 예시입니다. 현장 실측이나 기류 해석이 아닙니다.",
  "Actual IFC boundaries · Test values applied to the selected space. No field measurements or airflow simulation.",
  "実際のIFC境界 · 選択空間に実験値を当てはめた例です。現場実測や気流解析ではありません。"
 ],
 "가상 층의 추정값 · 현장 확인 필요": [
  "가상 층의 추정값 · 현장 확인 필요",
  "Simulated floor estimate · Verify on site",
  "仮想階の推定値 · 現場確認が必要"
 ],
 "단일 공간 배치 가정": [
  "단일 공간 배치 가정",
  "Single-space layout assumed",
  "単一空間への配置を想定"
 ],
 "공실 확인 필요": [
  "공실 확인 필요",
  "Verify vacancy",
  "無人確認が必要"
 ],
 "층 전체": [
  "층 전체",
  "Entire floor",
  "階全体"
 ],
 "후드": [
  "후드",
  "Hood",
  "フード"
 ],
 "가동": [
  "가동",
  "Running",
  "稼働"
 ],
 "환기": [
  "환기",
  "Ventilation",
  "換気"
 ],
 "주황 · 입자 농도 표현 청록 · 환기 실제 기류 해석 아님": [
  "주황 · 입자 농도 표현 청록 · 환기 실제 기류 해석 아님",
  "Orange: particles · Teal: ventilation · Illustrative only",
  "オレンジ：粒子濃度 青緑：換気 気流解析ではありません"
 ],
 "제외 후": [
  "제외 후",
  "After omission",
  "除外後"
 ],
 "시대": [
  "시대",
  ":00 hour",
  "時台"
 ],
 "인원 오판": [
  "인원 오판",
  "Incorrect count",
  "人数の誤判定"
 ],
 "추정 그대로": [
  "추정 그대로",
  "Estimate unchanged",
  "推定変化なし"
 ],
 "반대 방향": [
  "반대 방향",
  "Opposite direction",
  "逆方向"
 ],
 "변화량 차이": [
  "변화량 차이",
  "Different magnitude",
  "変化量の差"
 ],
 "기록 변화": [
  "기록 변화",
  "Recorded changes",
  "記録の変化"
 ],
 "건 중 증감 불일치": [
  "건 중 증감 불일치",
  " changes. Mismatched deltas:",
  "件中、増減不一致"
 ],
 "비교 보류": [
  "비교 보류",
  "Comparison deferred",
  "比較保留"
 ],
 "부재 점등 초": [
  "부재 점등 초",
  "Vacant light (s)",
  "不在時点灯（秒）"
 ],
 "재실 소등 초": [
  "재실 소등 초",
  "Occupied dark (s)",
  "在室時消灯（秒）"
 ],
 "불편 인·분": [
  "불편 인·분",
  "Discomfort (person-min)",
  "不便（人・分）"
 ],
 "낭비 Wh": [
  "낭비 Wh",
  "Waste (Wh)",
  "無駄（Wh）"
 ],
 "공통 평가 구간 없음": [
  "공통 평가 구간 없음",
  "No jointly evaluable intervals",
  "共通評価区間なし"
 ],
 "공통 평가": [
  "공통 평가",
  "Joint assessment",
  "共通評価"
 ],
 "W 가정. 증감은 대안에서 기준을 뺀 값입니다. 증가한 시간대도 포함합니다.": [
  "W 가정. 증감은 대안에서 기준을 뺀 값입니다. 증가한 시간대도 포함합니다.",
  "W assumed. Change equals alternative minus baseline, including hours with increases.",
  "W想定。増減は代替案から基準を引いた値で、増えた時間帯も含みます。"
 ],
 "절감 유지": [
  "절감 유지",
  "Savings hold",
  "節減を維持"
 ],
 "낭비 증가": [
  "낭비 증가",
  "Waste increases",
  "無駄が増加"
 ],
 "차이 없음": [
  "차이 없음",
  "No difference",
  "差なし"
 ],
 "절감 여부 불확실": [
  "절감 여부 불확실",
  "Savings uncertain",
  "節減できるか不確実"
 ],
 "부재 점등 절감 범위": [
  "부재 점등 절감 범위",
  "Vacant lighting savings range",
  "不在時点灯の節減範囲"
 ],
 "판정·인원 미상": [
  "판정·인원 미상",
  "Unknown decision or count",
  "判定・人数不明"
 ],
 "기록 공백": [
  "기록 공백",
  "Record gaps",
  "記録の空白"
 ],
 "선택 대안": [
  "선택 대안",
  "Selected alternative",
  "選択した代替案"
 ],
 "분 유예": [
  "분 유예",
  " min delay",
  "分猶予"
 ],
 "개선 후보": [
  "개선 후보",
  "Improvement candidates",
  "改善候補"
 ],
 "개 시간대": [
  "개 시간대",
  " hourly periods",
  "時間帯"
 ],
 "재실 소등 증가로 제외": [
  "재실 소등 증가로 제외",
  "Excluded for added darkness while occupied",
  "在室時消灯の増加により除外"
 ],
 "초 감소": [
  "초 감소",
  " s saved",
  "秒減少"
 ],
 "평가 제외": [
  "평가 제외",
  "Not assessed",
  "評価対象外"
 ],
 "이 조건에서는 우선 확인할 절감 구간이 없습니다.": [
  "이 조건에서는 우선 확인할 절감 구간이 없습니다.",
  "No priority savings periods under these settings.",
  "この条件で優先確認する節減区間はありません。"
 ],
 "시 첫 표본 보기": [
  "시 첫 표본 보기",
  ":00 · View first sample",
  "時の最初の標本を見る"
 ],
 "건 중 미상": [
  "건 중 미상",
  " readings. Unknown:",
  "件中、不明"
 ],
 "부재 중 유예": [
  "부재 중 유예",
  "Delay while vacant",
  "不在時の猶予"
 ],
 "초 중 재실 오판": [
  "초 중 재실 오판",
  " s, of which false occupancy:",
  "秒のうち在室誤判定"
 ],
 "유예 전 재실 판정": [
  "유예 전 재실 판정",
  "Occupancy before applying delay",
  "猶予適用前の在室判定"
 ],
 "빈 방을 재실로": [
  "빈 방을 재실로",
  "Empty marked occupied",
  "無人を在室と判定"
 ],
 "재실을 빈 방으로": [
  "재실을 빈 방으로",
  "Occupied marked empty",
  "在室を無人と判定"
 ],
 "모의 소등 전환": [
  "모의 소등 전환",
  "Simulated switch-offs",
  "模擬消灯回数"
 ],
 "유예 전보다 부재 중 점등": [
  "유예 전보다 부재 중 점등",
  "Additional vacant lighting vs. no delay",
  "猶予前より不在時点灯が"
 ],
 "건 증가": [
  "건 증가",
  " additional samples",
  "件増加"
 ],
 "미상으로 보류": [
  "미상으로 보류",
  "Deferred as unknown",
  "不明により保留"
 ],
 "소등 유예 중": [
  "소등 유예 중",
  "Off delay active",
  "消灯猶予中"
 ],
 "현재까지 평균 절대오차": [
  "현재까지 평균 절대오차",
  "Mean absolute error so far",
  "現在までの平均絶対誤差"
 ],
 "평가일": [
  "평가일",
  "Evaluation day",
  "評価日"
 ],
 "건 중 오류": [
  "건 중 오류",
  " samples. Errors:",
  "件中、誤り"
 ],
 "건. 인원 오차는 입퇴실 감지 오류와 다릅니다.": [
  "건. 인원 오차는 입퇴실 감지 오류와 다릅니다.",
  " cases. Count errors differ from entry and exit detection errors.",
  "件。人数誤差と入退室の検知誤りは異なります。"
 ],
 "연결 한계": [
  "연결 한계",
  "Gap limit",
  "接続上限"
 ],
 "오류 구간": [
  "오류 구간",
  "Error runs",
  "誤り区間"
 ],
 "초 공백": [
  "초 공백",
  " s gap",
  "秒の空白"
 ],
 "두 기준에서 구간 경계가 같습니다.": [
  "두 기준에서 구간 경계가 같습니다.",
  "Both thresholds give the same boundaries.",
  "両基準で区間の境界は同じです。"
 ],
 "구간 중 기준 도달": [
  "구간 중 기준 도달",
  " runs. Threshold met:",
  "区間中、基準到達"
 ],
 "건 중 대기": [
  "건 중 대기",
  " cases. Waiting:",
  "件中、待機"
 ],
 "초 후": [
  "초 후",
  " s later",
  "秒後"
 ],
 "기준을 충족한 구간이 없습니다.": [
  "기준을 충족한 구간이 없습니다.",
  "No runs meet the threshold.",
  "基準を満たす区間はありません。"
 ],
 "단일 표본": [
  "단일 표본",
  "Single sample",
  "単一標本"
 ],
 "해당 방향의 오류가 없습니다.": [
  "해당 방향의 오류가 없습니다.",
  "No errors in this direction.",
  "この方向の誤りはありません。"
 ],
 "기록 후 120초 내 시간 공백": [
  "기록 후 120초 내 시간 공백",
  "Gaps within 120 s of record",
  "記録後120秒以内の空白"
 ],
 "구간. 미감지와 시간 공백은 별도로 집계합니다.": [
  "구간. 미감지와 시간 공백은 별도로 집계합니다.",
  " intervals. Misses and gaps are counted separately.",
  "区間。未検知と時間の空白は別々に集計します。"
 ],
 "같은 방향 전환이 허용 시간 안에 확인됐습니다.": [
  "같은 방향 전환이 허용 시간 안에 확인됐습니다.",
  "A matching transition occurred within the allowed window.",
  "許容時間内に同方向の遷移を確認しました。"
 ],
 "판정 기준 밖": [
  "판정 기준 밖",
  "Outside decision window",
  "判定基準外"
 ],
 "에 이미 전환했습니다. 선행 30초 허용 시 연결됩니다.": [
  "에 이미 전환했습니다. 선행 30초 허용 시 연결됩니다.",
  " was the earlier transition. Allow 30 seconds of lead time to match it.",
  "にすでに遷移しました。30秒の先行を許可すると対応します。"
 ],
 "추정값 누락": [
  "추정값 누락",
  "Missing estimate",
  "推定値欠測"
 ],
 "신호 상태를 확인하세요.": [
  "신호 상태를 확인하세요.",
  "Check signal status.",
  "信号の状態を確認してください。"
 ],
 "시간 공백과 미감지가 겹칩니다. 직접 원인은 확인할 수 없습니다.": [
  "시간 공백과 미감지가 겹칩니다. 직접 원인은 확인할 수 없습니다.",
  "A gap overlaps the missed event. The cause is unknown.",
  "空白と未検知が重なっています。直接の原因は特定できません。"
 ],
 "허용 시간 내 일치하는 전환이 없습니다.": [
  "허용 시간 내 일치하는 전환이 없습니다.",
  "No matching transition within the allowed time.",
  "許容時間内に一致する遷移はありません。"
 ],
 "시간 공백": [
  "시간 공백",
  "Time gap",
  "時間の空白"
 ],
 "60초 초과 공백 없음": [
  "60초 초과 공백 없음",
  "No gaps over 60 s",
  "60秒超の空白なし"
 ],
 "재생에서": [
  "재생에서",
  "In replay:",
  "再生で"
 ],
 "건 중": [
  "건 중",
  " samples, including",
  "件中"
 ],
 "회 연속 확인의 합계는 오탐": [
  "회 연속 확인의 합계는 오탐",
  " consecutive checks · Total: false positives",
  "回連続確認の合計は誤検知"
 ],
 "점입니다.": [
  "점입니다.",
  " points.",
  "点です。"
 ],
 "모의 조명": [
  "모의 조명",
  "Simulated lighting",
  "模擬照明"
 ],
 "소등": [
  "소등",
  "Off",
  "消灯"
 ],
 "과대": [
  "과대",
  "Over",
  "過大"
 ],
 "과소": [
  "과소",
  "Under",
  "過小"
 ],
 "입실": [
  "입실",
  "Entry",
  "入室"
 ],
 "퇴실": [
  "퇴실",
  "Exit",
  "退室"
 ],
 "한도 초과": [
  "한도 초과",
  "Over limit",
  "上限超過"
 ],
 "기준 미달": [
  "기준 미달",
  "Below threshold",
  "基準未満"
 ],
 "배정": [
  "배정",
  "Assigned",
  "割当済み"
 ],
 "보기": [
  "보기",
  "View",
  "見る"
 ],
 "시작": [
  "시작",
  "Start",
  "開始"
 ],
 "기록 전환": [
  "기록 전환",
  "Recorded transitions",
  "記録上の遷移"
 ],
 "기록 간격": [
  "기록 간격",
  "Record interval",
  "記録間隔"
 ],
 "추정 누락": [
  "추정 누락",
  "Missing estimates",
  "推定欠測"
 ],
 "빈 방": [
  "빈 방",
  "Empty room",
  "無人の部屋"
 ],
 "조도": [
  "조도",
  "Illuminance",
  "照度"
 ],
 "판정 차이": [
  "판정 차이",
  "Decision differences",
  "判定差"
 ],
 "순위": [
  "순위",
  "Rank",
  "順位"
 ],
 "오판": [
  "오판",
  "Error",
  "誤判定"
 ],
 "판정": [
  "판정",
  "Decision",
  "判定"
 ],
 "초": [
  "초",
  " s",
  "秒"
 ],
 "시간": [
  "시간",
  " h",
  "時間"
 ],
 "확인": [
  "확인",
  "Check",
  "確認"
 ],
 "현재": [
  "현재",
  "Now",
  "現在"
 ],
 "실측 저장본": [
  "실측 저장본",
  "Archived readings",
  "実測保存版"
 ],
 "원본 시각": [
  "원본 시각",
  "Original time",
  "原記録時刻"
 ],
 "즉시 추정": [
  "즉시 추정",
  "Immediate estimate",
  "即時推定"
 ],
 "하루": [
  "하루",
  "Day",
  "1日"
 ],
 "개": [
  "개",
  " items",
  "件"
 ],
 "부터": [
  "부터",
  " onward",
  "から"
 ],
 "관리실 · 층별 비교": [
  "관리실 · 층별 비교",
  "Control room · Compare floors",
  "管理室 · 階別比較"
 ],
 "건물 요약 · 읽기 전용": [
  "건물 요약 · 읽기 전용",
  "Building summary · Read only",
  "建物概要 · 閲覧専用"
 ],
 "현장 단건 점검": [
  "현장 단건 점검",
  "On-site inspection",
  "現場の個別点検"
 ],
 "자주 찾는 공간": [
  "자주 찾는 공간",
  "Frequent spaces",
  "よく使う場所"
 ],
 "방문객 공간 안내": [
  "방문객 공간 안내",
  "Visitor guide",
  "来訪者向け案内"
 ],
 "합성 예시 12:15 · 비교적 덜 붐비는 층입니다. 좌석은 현장에서 확인하세요.": [
  "합성 예시 12:15 · 비교적 덜 붐비는 층입니다. 좌석은 현장에서 확인하세요.",
  "Simulated example at 12:15 · These floors are less crowded. Check seats on site.",
  "12:15の合成例 · 比較的空いている階です。空席は現地でご確認ください。"
 ],
 "층별 추세": [
  "층별 추세",
  "Trends by floor",
  "階別の推移"
 ],
 "부터 현재까지 첫 시각과 마지막 시각의 추정 차이입니다. 누락률은 이 기간 중 센서 4종 하나 이상이 누락된 구간 비율입니다.": [
  "부터 현재까지 첫 시각과 마지막 시각의 추정 차이입니다. 누락률은 이 기간 중 센서 4종 하나 이상이 누락된 구간 비율입니다.",
  " to now · Change compares the first and last estimates. The missing rate is the share of intervals missing at least one of four sensor types.",
  "から現在までの最初と最後の推定値の差です。欠測率はこの間に4種のセンサーのうち1種以上が欠けた区間の割合です。"
 ],
 "현재 추정": [
  "현재 추정",
  "Current estimate",
  "現在の推定"
 ],
 "순변화": [
  "순변화",
  "Net change",
  "純増減"
 ],
 "누락률": [
  "누락률",
  "Missing rate",
  "欠測率"
 ],
 "미해결 신호": [
  "미해결 신호",
  "Unresolved signals",
  "未解決の信号"
 ],
 "현재 미해결 신호 없음": [
  "현재 미해결 신호 없음",
  "No unresolved signals",
  "未解決の信号なし"
 ],
 "현재 미상·누락 또는 20명 이상인 층입니다. 현장 점검 기록과 동기화되지 않습니다.": [
  "현재 미상·누락 또는 20명 이상인 층입니다. 현장 점검 기록과 동기화되지 않습니다.",
  "Floors with unknowns, missing data or at least 20 people. Not synced with on-site inspection records.",
  "不明・欠測または20人以上の階です。現場点検記録とは同期しません。"
 ],
 "점검 시각": [
  "점검 시각",
  "Inspection time",
  "点検時刻"
 ],
 "현재 혼잡·미상·결측 대상이 없습니다.": [
  "현재 혼잡·미상·결측 대상이 없습니다.",
  "No crowding, unknowns or gaps to check.",
  "現在、混雑・不明・欠測の対象はありません。"
 ],
 "수신 상태 확인": [
  "수신 상태 확인",
  "Check reception",
  "受信状況を確認"
 ],
 "현장 대조": [
  "현장 대조",
  "Verify on site",
  "現場照合"
 ],
 "동선과 대기 인원 확인": [
  "동선과 대기 인원 확인",
  "Check routes and queues",
  "動線と待ち人数を確認"
 ],
 "추가 확인 항목 없음": [
  "추가 확인 항목 없음",
  "No further checks",
  "追加確認なし"
 ],
 "확인 표시 취소": [
  "확인 표시 취소",
  "Undo checkmark",
  "確認印を取り消す"
 ],
 "확인 표시": [
  "확인 표시",
  "Mark checked",
  "確認済みにする"
 ],
 "층을 선택하면 추천 목록에서 먼저 보여드립니다.": [
  "층을 선택하면 추천 목록에서 먼저 보여드립니다.",
  "Choose a floor to list it first in recommendations.",
  "階を選ぶとおすすめの先頭に表示します。"
 ],
 "추천 목록 첫 번째에 표시했습니다.": [
  "추천 목록 첫 번째에 표시했습니다.",
  "Shown first in recommendations.",
  "おすすめの先頭に表示しました。"
 ],
 "현재 미상이거나 20명 이상이라 추천에서 제외했습니다.": [
  "현재 미상이거나 20명 이상이라 추천에서 제외했습니다.",
  "Excluded because the count is unknown or at least 20.",
  "現在不明または20人以上のためおすすめから除外しました。"
 ],
 "이 브라우저에만 저장합니다.": [
  "이 브라우저에만 저장합니다.",
  "Saved only in this browser.",
  "このブラウザーだけに保存します。"
 ],
 "현재 화면에서만 유지됩니다.": [
  "현재 화면에서만 유지됩니다.",
  "Kept only in this view.",
  "この画面内でのみ保持します。"
 ],
 "층별 혼잡도 · 20명 미만은 추천": [
  "층별 혼잡도 · 20명 미만은 추천",
  "Crowding by floor · Under 20 recommended",
  "階別混雑度 · 20人未満がおすすめ"
 ],
 "동쪽 라운지": [
  "동쪽 라운지",
  "East lounge",
  "東ラウンジ"
 ],
 "모의 길 안내 →": [
  "모의 길 안내 →",
  "Preview directions →",
  "模擬ルート案内 →"
 ],
 "전 층 미상입니다. 다른 시각을 선택하세요.": [
  "전 층 미상입니다. 다른 시각을 선택하세요.",
  "All floors unknown. Choose another time.",
  "全階不明です。別の時刻を選んでください。"
 ],
 "현재 조건에 맞는 층이 없습니다. 다른 시각을 선택하세요.": [
  "현재 조건에 맞는 층이 없습니다. 다른 시각을 선택하세요.",
  "No matching floors. Choose another time.",
  "条件に合う階がありません。別の時刻を選んでください。"
 ],
 "1층 로비에서": [
  "1층 로비에서",
  "From the 1F lobby",
  "1階ロビーから"
 ],
 "층 동쪽 라운지까지 모의 경로": [
  "층 동쪽 라운지까지 모의 경로",
  "F east lounge · Simulated route",
  "階東ラウンジまでの模擬ルート"
 ],
 "로비": [
  "로비",
  "Lobby",
  "ロビー"
 ],
 "승강기": [
  "승강기",
  "Lift",
  "エレベーター"
 ],
 "모의 경로": [
  "모의 경로",
  "Simulated route",
  "模擬ルート"
 ],
 "승강기를 지나": [
  "승강기를 지나",
  "go past the lift and",
  "エレベーターを過ぎて"
 ],
 "승강기로": [
  "승강기로",
  "take the lift to",
  "エレベーターで"
 ],
 "층까지 이동한 뒤": [
  "층까지 이동한 뒤",
  "F, then",
  "階まで移動してから"
 ],
 "동쪽 복도를 따라가세요. 좌석은 현장에서 확인하세요.": [
  "동쪽 복도를 따라가세요. 좌석은 현장에서 확인하세요.",
  "follow the east corridor. Check seats on site.",
  "東側の廊下を進んでください。空席は現地でご確認ください。"
 ],
 "목록으로 돌아가기": [
  "목록으로 돌아가기",
  "Back to list",
  "一覧に戻る"
 ],
 "하루 추이": [
  "하루 추이",
  "Daily trend",
  "1日の推移"
 ],
 "이전과 비교 불가": [
  "이전과 비교 불가",
  "No previous comparison",
  "前回と比較不可"
 ],
 "15분 전 대비": [
  "15분 전 대비",
  "Change from 15 min ago",
  "15分前比"
 ],
 "카메라": [
  "카메라",
  "Camera",
  "カメラ"
 ],
 "수신": [
  "수신",
  "Received",
  "受信"
 ],
 "신호를 대조하세요. 미상은 빈 층을 의미하지 않습니다.": [
  "신호를 대조하세요. 미상은 빈 층을 의미하지 않습니다.",
  "Cross-check the signals. Unknown does not mean empty.",
  "信号を照合してください。不明は無人を意味しません。"
 ],
 "소등 전 현장 확인이 필요합니다.": [
  "소등 전 현장 확인이 필요합니다.",
  "Check on site before switching off lights.",
  "消灯前に現場確認が必要です。"
 ],
 "혼잡 가능성 · 이동 동선과 대기 인원을 확인하세요.": [
  "혼잡 가능성 · 이동 동선과 대기 인원을 확인하세요.",
  "Possible crowding · Check routes and queues.",
  "混雑の可能性 · 動線と待ち人数を確認してください。"
 ],
 "일부 신호 누락 · 다른 센서와 대조하세요.": [
  "일부 신호 누락 · 다른 센서와 대조하세요.",
  "Missing signals · Cross-check other sensors.",
  "一部信号欠測 · 他のセンサーと照合してください。"
 ],
 "다른 층을 누르거나 재생해 시간대별 변화를 확인하세요.": [
  "다른 층을 누르거나 재생해 시간대별 변화를 확인하세요.",
  "Select another floor or play to see changes over time.",
  "別の階を押すか再生して時間帯別の変化を確認してください。"
 ],
 "판단 보류": [
  "판단 보류",
  "Decision pending",
  "判断保留"
 ],
 "신호 상충": [
  "신호 상충",
  "Conflicting signals",
  "信号の矛盾"
 ],
 "공실 신호 일치": [
  "공실 신호 일치",
  "Vacancy signals agree",
  "無人信号が一致"
 ],
 "중복 상충": [
  "중복 상충",
  "Conflicting duplicates",
  "重複値の矛盾"
 ],
 "동일 시각 상충": [
  "동일 시각 상충",
  "Conflicting readings at the same time",
  "同時刻の矛盾"
 ],
 "건물별 재실 요약": [
  "건물별 재실 요약",
  "Occupancy by building",
  "建物別の在室概要"
 ],
 "현장 점검": [
  "현장 점검",
  "On-site check",
  "現場点検"
 ],
 "재실 현황": [
  "재실 현황",
  "Occupancy overview",
  "在室状況"
 ],
 "수신기": [
  "수신기",
  "Receivers",
  "受信機"
 ],
 "신호 감지": [
  "신호 감지",
  "Signal detected",
  "信号検知"
 ],
 "지연 제외": [
  "지연 제외",
  "Late readings excluded",
  "遅延除外"
 ],
 "동일 중복 제거": [
  "동일 중복 제거",
  "Duplicates removed",
  "同一重複を除去"
 ],
 "형식 오류": [
  "형식 오류",
  "Format errors",
  "形式エラー"
 ],
 "현장 인원 입력": [
  "현장 인원 입력",
  "Enter on-site counts",
  "現場人数を入力"
 ],
 "모의 입력입니다. 미확인은 비워 두세요. 센서 원본은 유지됩니다.": [
  "모의 입력입니다. 미확인은 비워 두세요. 센서 원본은 유지됩니다.",
  "Simulated input. Leave unchecked areas blank. Original readings are preserved.",
  "模擬入力です。未確認は空欄にしてください。元のセンサー値は保持されます。"
 ],
 "입력 초기화": [
  "입력 초기화",
  "Clear entries",
  "入力をリセット"
 ],
 "입력한 인원 검토": [
  "입력한 인원 검토",
  "Review entered counts",
  "入力人数を確認"
 ],
 "의 인원을 확인해 주세요": [
  "의 인원을 확인해 주세요",
  " · Verify occupancy",
  "の人数を確認してください"
 ],
 "현장 입력 반영": [
  "현장 입력 반영",
  "On-site entries applied",
  "現場入力を反映"
 ],
 "입력 반영": [
  "입력 반영",
  "Entries applied",
  "入力反映"
 ],
 "미확인": [
  "미확인",
  "Unchecked",
  "未確認"
 ],
 "결과 없음": [
  "결과 없음",
  "No results",
  "結果なし"
 ],
 "조회 층": [
  "조회 층",
  "Floors in view",
  "表示階"
 ],
 "일부 누락 구역": [
  "일부 누락 구역",
  "Areas with partial data",
  "一部欠測区画"
 ],
 "검색 결과가 없습니다. 건물과 층 번호를 확인하거나 초기화하세요.": [
  "검색 결과가 없습니다. 건물과 층 번호를 확인하거나 초기화하세요.",
  "No results. Check the building and floor number or reset.",
  "検索結果がありません。棟と階番号を確認するかリセットしてください。"
 ],
 "일치하는 층이 없습니다. C48처럼 입력하거나 초기화하세요.": [
  "일치하는 층이 없습니다. C48처럼 입력하거나 초기화하세요.",
  "No matching floor. Enter a code such as C48 or reset.",
  "一致する階がありません。C48のように入力するかリセットしてください。"
 ],
 "모의 추정": [
  "모의 추정",
  "Simulated estimate",
  "模擬推定"
 ],
 "명으로 추정돼요": [
  "명으로 추정돼요",
  " estimated occupants",
  "人と推定されます"
 ],
 "센서 추정": [
  "센서 추정",
  "Sensor estimate",
  "センサー推定"
 ],
 "파랑은 추정 합계, 사선은 미상에 따른 추가 가능 인원입니다.": [
  "파랑은 추정 합계, 사선은 미상에 따른 추가 가능 인원입니다.",
  "Blue shows the estimated total. Hatching shows possible additional occupants in unknown areas.",
  "青は推定合計、斜線は不明区画にいる可能性のある追加人数です。"
 ],
 "현장 입력 전 센서 기준입니다.": [
  "현장 입력 전 센서 기준입니다.",
  "Based on sensors before on-site entries.",
  "現場入力前のセンサー値に基づきます。"
 ],
 "미상 구역부터 출입·인원 센서의 시각과 현장 인원을 대조하세요.": [
  "미상 구역부터 출입·인원 센서의 시각과 현장 인원을 대조하세요.",
  "Start with unknown areas. Check entry and count sensor timestamps against on-site counts.",
  "不明区画から入退室・人数センサーの時刻と現場人数を照合してください。"
 ],
 "누락된 신호의 수신 상태를 확인하세요.": [
  "누락된 신호의 수신 상태를 확인하세요.",
  "Check reception for missing signals.",
  "欠測した信号の受信状況を確認してください。"
 ],
 "관측 이상 없음 · 좌석은 현장에서 확인하세요.": [
  "관측 이상 없음 · 좌석은 현장에서 확인하세요.",
  "No anomalies detected · Check seats on site.",
  "観測異常なし · 空席は現地でご確認ください。"
 ],
 "점검 표시 취소": [
  "점검 표시 취소",
  "Undo inspection mark",
  "点検印を取り消す"
 ],
 "점검 확인 표시": [
  "점검 확인 표시",
  "Mark inspected",
  "点検済みにする"
 ],
 "BLE 조명 수신망": [
  "BLE 조명 수신망",
  "BLE lighting receiver network",
  "BLE照明受信網"
 ],
 "구역 대조": [
  "구역 대조",
  " areas compared",
  "区画を照合"
 ],
 "모의 관측": [
  "모의 관측",
  "Simulated readings",
  "模擬観測"
 ],
 "인원 신호와 일치": [
  "인원 신호와 일치",
  "Matches occupancy signal",
  "人数信号と一致"
 ],
 "기기 방치": [
  "기기 방치",
  "Device left behind",
  "端末の置き忘れ"
 ],
 "일부 지연": [
  "일부 지연",
  "Partial delay",
  "一部遅延"
 ],
 "수신 단절": [
  "수신 단절",
  "Reception lost",
  "受信断"
 ],
 "구역당 가상 수신기 3개. 기기 수를 인원에 더하지 않습니다. 미상은 별도 확인합니다.": [
  "구역당 가상 수신기 3개. 기기 수를 인원에 더하지 않습니다. 미상은 별도 확인합니다.",
  "Three virtual receivers per area. Device counts are never added to headcounts. Verify unknowns separately.",
  "各区画に仮想受信機3台。端末数は人数に加えません。不明は別に確認します。"
 ],
 "구역별 관측": [
  "구역별 관측",
  "Readings by area",
  "区画別観測"
 ],
 "정상 수신": [
  "정상 수신",
  "Receiving normally",
  "正常受信"
 ],
 "조명 전력 ↗": [
  "조명 전력 ↗",
  "Lighting power ↗",
  "照明電力 ↗"
 ],
 "회의실 예약 ↗": [
  "회의실 예약 ↗",
  "Book a room ↗",
  "会議室予約 ↗"
 ],
 "같은 층 열기 · 시각과 모의 데이터는 별도입니다.": [
  "같은 층 열기 · 시각과 모의 데이터는 별도입니다.",
  "Open the same floor · Times and simulated data are independent.",
  "同じ階を開く · 時刻と模擬データは別です。"
 ],
 "미상 구역": [
  "미상 구역",
  "Unknown areas",
  "不明区画"
 ],
 "추정 범위 · 명": [
  "추정 범위 · 명",
  "Estimated range · people",
  "推定範囲 · 人"
 ],
 "회의실": [
  "회의실",
  "Meeting room",
  "会議室"
 ],
 "업무": [
  "업무",
  "Work area",
  "執務"
 ],
 "최대": [
  "최대",
  "Max.",
  "最大"
 ],
 "일부 누락": [
  "일부 누락",
  "Partial gaps",
  "一部欠測"
 ],
 "신뢰도": [
  "신뢰도",
  "Confidence",
  "信頼度"
 ],
 "낮음": [
  "낮음",
  "Low",
  "低"
 ],
 "제한적": [
  "제한적",
  "Limited",
  "限定的"
 ],
 "양호": [
  "양호",
  "Good",
  "良好"
 ],
 "추천": [
  "추천",
  "Recommended",
  "おすすめ"
 ],
 "혼잡 검토": [
  "혼잡 검토",
  "Check crowding",
  "混雑要確認"
 ],
 "혼잡": [
  "혼잡",
  "Crowded",
  "混雑"
 ],
 "누락": [
  "누락",
  "Missing",
  "欠測"
 ],
 "결측": [
  "결측",
  "Missing data",
  "欠測"
 ],
 "감지": [
  "감지",
  "Detected",
  "検知"
 ],
 "움직임": [
  "움직임",
  "Motion",
  "動き"
 ],
 "출입": [
  "출입",
  "Entry/exit",
  "入退室"
 ],
 "지연": [
  "지연",
  "Delayed",
  "遅延"
 ],
 "설정": [
  "설정",
  "Settings",
  "設定"
 ],
 "남은": [
  "남은",
  "Remaining",
  "残り"
 ],
 "정상": [
  "정상",
  "Online",
  "正常"
 ],
 "곳": [
  "곳",
  " areas",
  "か所"
 ],
 "등": [
  "등",
  " lights",
  "灯"
 ],
 "동": [
  "동",
  " block",
  "棟"
 ],
 "구역": [
  "구역",
  " areas",
  "区画"
 ],
 "분 전": [
  "분 전",
  " min ago",
  "分前"
 ],
 "간격": [
  "간격",
  "Interval",
  "間隔"
 ],
 "개선": [
  "개선",
  "Improved",
  "改善"
 ],
 "악화": [
  "악화",
  "Worsened",
  "悪化"
 ],
 "회 연속": [
  "회 연속",
  " consecutive",
  "回連続"
 ],
 "읽기 전용": [
  "읽기 전용",
  "Read only",
  "閲覧専用"
 ],
 "건물별 재실 요약 · 읽기 전용": [
  "건물별 재실 요약 · 읽기 전용",
  "Occupancy by building · Read only",
  "建物別の在室概要 · 閲覧専用"
 ],
 "현장 점검 · 우선 확인 층": [
  "현장 점검 · 우선 확인 층",
  "On-site inspection · Priority floors",
  "現場点検 · 優先確認階"
 ],
 "BIM 층": [
  "BIM 층",
  "BIM level",
  "BIM階"
 ],
 "BIM 공간": [
  "BIM 공간",
  "BIM space",
  "BIM空間"
 ],
 "전체 4개 층": [
  "전체 4개 층",
  "All 4 floors",
  "全4フロア"
 ],
 "현장 확인 필요": [
  "현장 확인 필요",
  "Check on site",
  "現場確認が必要"
 ],
 "공간": [
  "공간",
  "Space",
  "空間"
 ],
 "가상 체험": [
  "가상 체험",
  "Simulation",
  "模擬体験"
 ],
 "모의 시각화": [
  "모의 시각화",
  "Simulation",
  "模擬表示"
 ],
 "3D 모의 공간": [
  "3D 모의 공간",
  "3D simulation",
  "3D模擬空間"
 ],
 "0명": [
  "0명",
  "0 people",
  "0人"
 ],
 "0명 추정": [
  "0명 추정",
  "Estimated zero",
  "推定0人"
 ],
 "건 중 2회 연속 확인의 합계는 오탐": [
  "건 중 2회 연속 확인의 합계는 오탐",
  " samples. Two consecutive checks · False positives:",
  "件中、2回連続確認の合計は誤検知"
 ],
 "움직임 미사용 · 잘못된 0명 17건 / 빈 층 재실 오탐 32건 / 미상 19.6% / 빈 층 보류 15건 현재만 · 잘못된 0명 7건 / 빈 층 재실 오탐 32건 / 미상 25.0% / 빈 층 보류 18건 선택 정책 · 잘못된 0명 7건 / 빈 층 재실 오탐 32건 / 미상 25.0% / 빈 층 보류 18건 오차는 추정 가능 구간만 집계합니다. 보류는 두 계수기가 모두 0일 때 적용합니다.": [
  "움직임 미사용 · 잘못된 0명 17건 / 빈 층 재실 오탐 32건 / 미상 19.6% / 빈 층 보류 15건 현재만 · 잘못된 0명 7건 / 빈 층 재실 오탐 32건 / 미상 25.0% / 빈 층 보류 18건 선택 정책 · 잘못된 0명 7건 / 빈 층 재실 오탐 32건 / 미상 25.0% / 빈 층 보류 18건 오차는 추정 가능 구간만 집계합니다. 보류는 두 계수기가 모두 0일 때 적용합니다.",
  "Without motion · 17 false zeros / 32 false positives / 19.6% unknown / 15 empty floors deferred. Current only · 7 false zeros / 32 false positives / 25.0% unknown / 18 empty floors deferred. Selected policy · 7 false zeros / 32 false positives / 25.0% unknown / 18 empty floors deferred. Errors cover available estimates only. Deferral applies when both counters show zero.",
  "動き不使用 · 0人誤判定17件 / 無人階の誤検知32件 / 不明19.6% / 無人階保留15件。現在のみ · 0人誤判定7件 / 無人階の誤検知32件 / 不明25.0% / 無人階保留18件。選択方針 · 0人誤判定7件 / 無人階の誤検知32件 / 不明25.0% / 無人階保留18件。推定可能な区間のみ誤差を集計し、両カウンターが0のとき保留を適用します。"
 ],
 "전체 평균은 미상에 120분을 적용한 8건의 평균입니다. 완료 평균은 첫 판정이 나온 사례만 포함하며 표 순서대로 8 / 6 / 6 / 6건입니다. 오판도 완료에 포함합니다.": [
  "전체 평균은 미상에 120분을 적용한 8건의 평균입니다. 완료 평균은 첫 판정이 나온 사례만 포함하며 표 순서대로 8 / 6 / 6 / 6건입니다. 오판도 완료에 포함합니다.",
  "The overall mean covers 8 cases, counting unknowns as 120 minutes. Resolved means include only cases with a first decision, even if wrong. In table order: 8 / 6 / 6 / 6 cases.",
  "全体平均は不明を120分とした8例の平均です。判定済み平均は誤判定も含めて初回判定が出た例のみで、表の順に8 / 6 / 6 / 6件です。"
 ],
 "전체 8구간 중 기준 도달 4개 · 배정 4개 · 한도 초과 0개. 오류 193건 중 대기 40건 · 기준 미달 4건 · 배정 149건 · 한도 초과 0건": [
  "전체 8구간 중 기준 도달 4개 · 배정 4개 · 한도 초과 0개. 오류 193건 중 대기 40건 · 기준 미달 4건 · 배정 149건 · 한도 초과 0건",
  "8 runs · 4 reached threshold · 4 assigned · 0 over limit. Of 193 errors, 40 waiting, 4 below threshold, 149 assigned and 0 over limit.",
  "全8区間 · 基準到達4件 · 割当4件 · 上限超過0件。誤り193件のうち待機40件、基準未満4件、割当149件、上限超過0件。"
 ],
 "선택 정책 오탐 32건 중 출입만 양수 11건 · CCTV만 양수 8건 · 모두 양수 9건 · 한쪽 결측 4건. 결측은 별도로 분류합니다.": [
  "선택 정책 오탐 32건 중 출입만 양수 11건 · CCTV만 양수 8건 · 모두 양수 9건 · 한쪽 결측 4건. 결측은 별도로 분류합니다.",
  "32 false positives under the selected policy · 11 gate only, 8 CCTV only, 9 both positive, 4 missing one reading. Missing data is classified separately.",
  "選択方針の誤検知32件中、入退室のみ正11件、CCTVのみ正8件、両方正9件、片方欠測4件。欠測は別に分類します。"
 ],
 "공통 평가 83949초 · 제외 2411초 · 100 W 가정. 증감은 대안에서 기준을 뺀 값입니다. 증가한 시간대도 포함합니다.": [
  "공통 평가 83949초 · 제외 2411초 · 100 W 가정. 증감은 대안에서 기준을 뺀 값입니다. 증가한 시간대도 포함합니다.",
  "83,949 s assessed jointly · 2,411 s excluded · 100 W assumed. Change is alternative minus baseline, including hours with increases.",
  "共通評価83,949秒 · 除外2,411秒 · 100 W想定。増減は代替案から基準を引いた値で、増加した時間帯も含みます。"
 ],
 "부재 점등 절감 범위 · -47.39 ~ 86.56 Wh · 절감 여부 불확실 (판정·인원 미상 0초, 기록 공백 2411초)": [
  "부재 점등 절감 범위 · -47.39 ~ 86.56 Wh · 절감 여부 불확실 (판정·인원 미상 0초, 기록 공백 2411초)",
  "Vacant lighting savings · −47.39 to 86.56 Wh · Savings uncertain (unknown decisions or counts: 0 s, record gaps: 2,411 s)",
  "不在時点灯の節減範囲 · −47.39～86.56 Wh · 節減できるか不確実（判定・人数不明0秒、記録の空白2,411秒）"
 ],
 "기록 전환 4건 · 미감지 1건 · 기록 후 120초 내 시간 공백 1구간. 미감지와 시간 공백은 별도로 집계합니다.": [
  "기록 전환 4건 · 미감지 1건 · 기록 후 120초 내 시간 공백 1구간. 미감지와 시간 공백은 별도로 집계합니다.",
  "4 recorded transitions · 1 missed · 1 gap within 120 seconds of a transition. Misses and gaps are counted separately.",
  "記録上の遷移4件 · 未検知1件 · 記録後120秒以内の空白1区間。未検知と空白は別々に集計します。"
 ],
 "0분 유예 · 부재 중 점등 30초 중 재실 오판 30초, 소등 유예 0초. 평가 83949초 · 제외 2411초.": [
  "0분 유예 · 부재 중 점등 30초 중 재실 오판 30초, 소등 유예 0초. 평가 83949초 · 제외 2411초.",
  "No delay · 30 s lit while vacant, 30 s from false occupancy and 0 s from delay. Assessed 83,949 s · Excluded 2,411 s.",
  "猶予0分 · 不在時点灯30秒のうち在室誤判定30秒、消灯猶予0秒。評価83,949秒 · 除外2,411秒。"
 ],
 "빈 방 1997건 중 오류 1건 · 재실 782건 중 오류 192건. 인원 오차는 입퇴실 감지 오류와 다릅니다.": [
  "빈 방 1997건 중 오류 1건 · 재실 782건 중 오류 192건. 인원 오차는 입퇴실 감지 오류와 다릅니다.",
  "Empty: 1 error in 1,997 samples · Occupied: 192 errors in 782 samples. Count errors differ from entry and exit detection errors.",
  "無人1,997件中誤り1件 · 在室782件中誤り192件。人数誤差と入退室検知の誤りは異なります。"
 ],
 "하루 2779건 중 2회 연속 확인의 합계는 오탐 2건 × 1점 + 미탐 1건 × 1점 = 3점입니다.": [
  "하루 2779건 중 2회 연속 확인의 합계는 오탐 2건 × 1점 + 미탐 1건 × 1점 = 3점입니다.",
  "2,779 daily samples · Two consecutive checks: 2 false positives × 1 pt + 1 false negative × 1 pt = 3 pts.",
  "1日2,779件で2回連続確認の合計は誤検知2件 × 1点 + 見逃し1件 × 1点 = 3点です。"
 ],
 "전체 1,800구역 · 지연 제외 85건 · 동일 중복 제거 187건 · 형식 오류 0건": [
  "전체 1,800구역 · 지연 제외 85건 · 동일 중복 제거 187건 · 형식 오류 0건",
  "1,800 areas · 85 late readings excluded · 187 duplicates removed · 0 format errors",
  "全1,800区画 · 遅延除外85件 · 同一重複除去187件 · 形式エラー0件"
 ],
 "판정 기준 밖 · 15:26:16에 이미 전환했습니다. 선행 30초 허용 시 연결됩니다.": [
  "판정 기준 밖 · 15:26:16에 이미 전환했습니다. 선행 30초 허용 시 연결됩니다.",
  "Outside the window · The transition already occurred at 15:26:16. Allow 30 seconds of lead time to match it.",
  "判定基準外 · 15:26:16にすでに遷移しました。30秒の先行を許可すると対応します。"
 ],
 "유예 전 재실 판정 · 빈 방을 재실로 1건, 재실을 빈 방으로 0건 / 전체 2779건": [
  "유예 전 재실 판정 · 빈 방을 재실로 1건, 재실을 빈 방으로 0건 / 전체 2779건",
  "Before delay · 1 false positive and 0 false negatives in 2,779 samples",
  "猶予適用前の在室判定 · 全2,779件中、無人を在室と判定1件、在室を無人と判定0件"
 ],
 "전체 불확실성 폭 600사람·시간 중 우선 확인 층별 210사람·시간(35.0%)": [
  "전체 불확실성 폭 600사람·시간 중 우선 확인 층별 210사람·시간(35.0%)",
  "Each priority floor accounts for 210 of 600 person-hours of uncertainty (35.0%).",
  "不確実性の総幅600人・時間のうち、優先確認階ごとに210人・時間（35.0%）"
 ],
 "0분 유예 · 모의 소등 전환 2회 · 유예 전보다 부재 중 점등 0건 증가": [
  "0분 유예 · 모의 소등 전환 2회 · 유예 전보다 부재 중 점등 0건 증가",
  "No delay · 2 simulated switch-offs · 0 additional vacant lighting samples compared with no delay",
  "猶予0分 · 模擬消灯2回 · 猶予前より不在時点灯が0件増加"
 ],
 "평가일 2779건 중 오류 193건 · 과대 56건 · 과소 137건": [
  "평가일 2779건 중 오류 193건 · 과대 56건 · 과소 137건",
  "Evaluation day · 193 errors in 2,779 samples · 56 overestimates and 137 underestimates",
  "評価日2,779件中、誤り193件 · 過大56件 · 過小137件"
 ],
 "선택 대안 · 즉시 판정, 0분 유예. 개선 후보 2개 시간대": [
  "선택 대안 · 즉시 판정, 0분 유예. 개선 후보 2개 시간대",
  "Alternative · Immediate decision, no delay. 2 candidate hours.",
  "選択した代替案 · 即時判定、猶予0分。改善候補2時間帯"
 ],
 "기록 변화 8건 중 증감 불일치 3건 · 비교 보류 1건": [
  "기록 변화 8건 중 증감 불일치 3건 · 비교 보류 1건",
  "8 recorded changes · 3 mismatched deltas · 1 comparison deferred",
  "記録の変化8件中、増減不一致3件 · 比較保留1件"
 ],
 "층 번호순 89점 → 추천순 69점 · 보류 2개 층": [
  "층 번호순 89점 → 추천순 69점 · 보류 2개 층",
  "Floor order 89 pts → Recommended order 69 pts · 2 floors deferred",
  "階番号順89点 → 推奨順69点 · 2フロア保留"
 ],
 "11:30부터 현재까지 첫 시각과 마지막 시각의 추정 차이입니다. 누락률은 이 기간 중 센서 4종 하나 이상이 누락된 구간 비율입니다.": [
  "11:30부터 현재까지 첫 시각과 마지막 시각의 추정 차이입니다. 누락률은 이 기간 중 센서 4종 하나 이상이 누락된 구간 비율입니다.",
  "11:30 to now · Change compares the first and last estimates. The missing rate is the share of intervals missing at least one of four sensor types.",
  "11:30から現在までの最初と最後の推定値の差です。欠測率はこの間に4種のセンサーのうち1種以上が欠けた区間の割合です。"
 ],
 "직전과 비교 보류. 신호가 불완전합니다. 빈 층으로 처리하지 않습니다. 층별 시간표를 누르면 해당 시각으로 이동합니다.": [
  "직전과 비교 보류. 신호가 불완전합니다. 빈 층으로 처리하지 않습니다. 층별 시간표를 누르면 해당 시각으로 이동합니다.",
  "Previous comparison unavailable. Signal incomplete. This floor is not treated as empty. Select a time on the floor chart to jump there.",
  "直前との比較を保留. 信号が不完全です。無人の階として扱いません。 階別の時間表を押すとその時刻に移動します。"
 ],
 "A · 114건 중 미상 0건 · 평가 3417초 · 제외 183초 · 부재 중 유예 0초": [
  "A · 114건 중 미상 0건 · 평가 3417초 · 제외 183초 · 부재 중 유예 0초",
  "A · 114 readings. Unknown: 0 cases · Evaluation 3417 s · Excluded 183 s · Delay while vacant 0 s",
  "A · 114件中、不明 0件 · 評価 3417秒 · 除外 183秒 · 不在時の猶予 0秒"
 ],
 "B · 117건 중 미상 0건 · 평가 3539초 · 제외 61초 · 부재 중 유예 0초": [
  "B · 117건 중 미상 0건 · 평가 3539초 · 제외 61초 · 부재 중 유예 0초",
  "B · 117 readings. Unknown: 0 cases · Evaluation 3539 s · Excluded 61 s · Delay while vacant 0 s",
  "B · 117件中、不明 0件 · 評価 3539秒 · 除外 61秒 · 不在時の猶予 0秒"
 ],
 "C · 117건 중 미상 0건 · 평가 3539초 · 제외 61초 · 부재 중 유예 0초": [
  "C · 117건 중 미상 0건 · 평가 3539초 · 제외 61초 · 부재 중 유예 0초",
  "C · 117 readings. Unknown: 0 cases · Evaluation 3539 s · Excluded 61 s · Delay while vacant 0 s",
  "C · 117件中、不明 0件 · 評価 3539秒 · 除外 61秒 · 不在時の猶予 0秒"
 ],
 "1F · 혼잡 검토 ｜ 2F · 직접 관측 없음 / 누락 ｜ 3F · 움직임과 0명 충돌": [
  "1F · 혼잡 검토 ｜ 2F · 직접 관측 없음 / 누락 ｜ 3F · 움직임과 0명 충돌",
  "1F · Check crowding ｜ 2F · No direct readings / Missing ｜ 3F · Motion conflicts with zero count",
  "1F · 混雑要確認 ｜ 2F · 直接観測なし / 欠測 ｜ 3F · 動きと0人判定が矛盾"
 ],
 "기록 간격 15:27:17 → 15:28:18 (61초) · 추정 누락 0건": [
  "기록 간격 15:27:17 → 15:28:18 (61초) · 추정 누락 0건",
  "Record interval 15:27:17 → 15:28:18 (61 s) · Missing estimates 0 cases",
  "記録間隔 15:27:17 → 15:28:18 (61秒) · 推定欠測 0件"
 ],
 "367초 감소 · 오판 61초 / 유예 306초 · 평가 제외 183초": [
  "367초 감소 · 오판 61초 / 유예 306초 · 평가 제외 183초",
  "367 s saved · Error 61 s / Delay 306 s · Not assessed 183 s",
  "367秒減少 · 誤判定 61秒 / 猶予 306秒 · 評価対象外 183秒"
 ],
 "368초 감소 · 오판 62초 / 유예 306초 · 평가 제외 61초": [
  "368초 감소 · 오판 62초 / 유예 306초 · 평가 제외 61초",
  "368 s saved · Error 62 s / Delay 306 s · Not assessed 61 s",
  "368秒減少 · 誤判定 62秒 / 猶予 306秒 · 評価対象外 61秒"
 ],
 "조도 1–4 · 14 / 15 / 63 / 45 CO₂ 360 ppm": [
  "조도 1–4 · 14 / 15 / 63 / 45 CO₂ 360 ppm",
  "Light 1–4 · 14 / 15 / 63 / 45 CO₂ 360 ppm",
  "照度1–4 · 14 / 15 / 63 / 45 CO₂ 360 ppm"
 ],
 "15:26:46 · 추정 그대로 · 기록 0→1명 · 추정 1→1명": [
  "15:26:46 · 추정 그대로 · 기록 0→1명 · 추정 1→1명",
  "15:26:46 · Estimate unchanged · Recorded 0→1 person · Estimated 1→1 person",
  "15:26:46 · 推定変化なし · 記録 0→1人 · 推定 1→1人"
 ],
 "19:52:16 · 변화량 차이 · 기록 2→0명 · 추정 1→0명": [
  "19:52:16 · 변화량 차이 · 기록 2→0명 · 추정 1→0명",
  "19:52:16 · Different magnitude · Recorded 2→0 people · Estimated 1→0 people",
  "19:52:16 · 変化量の差 · 記録 2→0人 · 推定 1→0人"
 ],
 "12:49:00 · 추정 그대로 · 기록 1→2명 · 추정 1→1명": [
  "12:49:00 · 추정 그대로 · 기록 1→2명 · 추정 1→1명",
  "12:49:00 · Estimate unchanged · Recorded 1→2 people · Estimated 1→1 person",
  "12:49:00 · 推定変化なし · 記録 1→2人 · 推定 1→1人"
 ],
 "출입 누락 · CCTV 누락 · CO₂ 누락 · 직접 관측 없음": [
  "출입 누락 · CCTV 누락 · CO₂ 누락 · 직접 관측 없음",
  "Entry/exit Missing · CCTV Missing · CO₂ Missing · No direct readings",
  "入退室 欠測 · CCTV 欠測 · CO₂ 欠測 · 直接観測なし"
 ],
 "09:45–10:00 · 움직임과 0명 충돌 · 10사람·시간": [
  "09:45–10:00 · 움직임과 0명 충돌 · 10사람·시간",
  "09:45–10:00 · Motion conflicts with zero count · 10 person-hours",
  "09:45–10:00 · 動きと0人判定が矛盾 · 10延べ人数時間"
 ],
 "11:15–12:00 · 움직임과 0명 충돌 · 30사람·시간": [
  "11:15–12:00 · 움직임과 0명 충돌 · 30사람·시간",
  "11:15–12:00 · Motion conflicts with zero count · 30 person-hours",
  "11:15–12:00 · 動きと0人判定が矛盾 · 30延べ人数時間"
 ],
 "현재까지 평균 절대오차 0.000명 · 하루 전체 0.069명": [
  "현재까지 평균 절대오차 0.000명 · 하루 전체 0.069명",
  "Mean absolute error so far 0.000 people · Full day 0.069 people",
  "現在までの平均絶対誤差 0.000人 · 終日 0.069人"
 ],
 "14:45–15:30 · 움직임과 0명 충돌 · 30사람·시간": [
  "14:45–15:30 · 움직임과 0명 충돌 · 30사람·시간",
  "14:45–15:30 · Motion conflicts with zero count · 30 person-hours",
  "14:45–15:30 · 動きと0人判定が矛盾 · 30延べ人数時間"
 ],
 "12:15–12:30 · 움직임과 0명 충돌 · 10사람·시간": [
  "12:15–12:30 · 움직임과 0명 충돌 · 10사람·시간",
  "12:15–12:30 · Motion conflicts with zero count · 10 person-hours",
  "12:15–12:30 · 動きと0人判定が矛盾 · 10延べ人数時間"
 ],
 "13:45–14:15 · 움직임과 0명 충돌 · 20사람·시간": [
  "13:45–14:15 · 움직임과 0명 충돌 · 20사람·시간",
  "13:45–14:15 · Motion conflicts with zero count · 20 person-hours",
  "13:45–14:15 · 動きと0人判定が矛盾 · 20延べ人数時間"
 ],
 "F3 · 11:30 시작 · 미상 → 미상 → 0명 → 미상": [
  "F3 · 11:30 시작 · 미상 → 미상 → 0명 → 미상",
  "F3 · 11:30 Start · Unknown → Unknown → 0 people → Unknown",
  "F3 · 11:30 開始 · 不明 → 不明 → 0人 → 不明"
 ],
 "센서 추정 0–168명 · 신뢰도 낮음 · 일부 누락 0곳": [
  "센서 추정 0–168명 · 신뢰도 낮음 · 일부 누락 0곳",
  "Sensor estimate 0–168 people · Low confidence · Partial gaps 0 areas",
  "センサー推定 0–168人 · 信頼度 低 · 一部欠測 0か所"
 ],
 "10:30–10:45 · 직접 관측 없음 · 10사람·시간": [
  "10:30–10:45 · 직접 관측 없음 · 10사람·시간",
  "10:30–10:45 · No direct readings · 10 person-hours",
  "10:30–10:45 · 直接観測なし · 10延べ人数時間"
 ],
 "16:30–16:45 · 직접 관측 없음 · 10사람·시간": [
  "16:30–16:45 · 직접 관측 없음 · 10사람·시간",
  "16:30–16:45 · No direct readings · 10 person-hours",
  "16:30–16:45 · 直接観測なし · 10延べ人数時間"
 ],
 "19:30–19:45 · 교차 확인 부족 · 10사람·시간": [
  "19:30–19:45 · 교차 확인 부족 · 10사람·시간",
  "19:30–19:45 · Insufficient corroboration · 10 person-hours",
  "19:30–19:45 · 裏付け不足 · 10延べ人数時間"
 ],
 "18:30–18:45 · 교차 확인 부족 · 10사람·시간": [
  "18:30–18:45 · 교차 확인 부족 · 10사람·시간",
  "18:30–18:45 · Insufficient corroboration · 10 person-hours",
  "18:30–18:45 · 裏付け不足 · 10延べ人数時間"
 ],
 "08:30–08:45 · 교차 확인 부족 · 10사람·시간": [
  "08:30–08:45 · 교차 확인 부족 · 10사람·시간",
  "08:30–08:45 · Insufficient corroboration · 10 person-hours",
  "08:30–08:45 · 裏付け不足 · 10延べ人数時間"
 ],
 "15:30–16:00 · CO₂ 불일치 · 20사람·시간": [
  "15:30–16:00 · CO₂ 불일치 · 20사람·시간",
  "15:30–16:00 · CO₂ mismatch · 20 person-hours",
  "15:30–16:00 · CO₂不一致 · 20延べ人数時間"
 ],
 "12:45–13:15 · CO₂ 불일치 · 20사람·시간": [
  "12:45–13:15 · CO₂ 불일치 · 20사람·시간",
  "12:45–13:15 · CO₂ mismatch · 20 person-hours",
  "12:45–13:15 · CO₂不一致 · 20延べ人数時間"
 ],
 "18:15–18:30 · 인원수 충돌 · 10사람·시간": [
  "18:15–18:30 · 인원수 충돌 · 10사람·시간",
  "18:15–18:30 · Conflicting counts · 10 person-hours",
  "18:15–18:30 · 人数の矛盾 · 10延べ人数時間"
 ],
 "10:00–10:15 · 인원수 충돌 · 10사람·시간": [
  "10:00–10:15 · 인원수 충돌 · 10사람·시간",
  "10:00–10:15 · Conflicting counts · 10 person-hours",
  "10:00–10:15 · 人数の矛盾 · 10延べ人数時間"
 ],
 "49.4㎡ · 가상 층의 추정값 · 현장 확인 필요": [
  "49.4㎡ · 가상 층의 추정값 · 현장 확인 필요",
  "49.4㎡ · Simulated floor estimate · Verify on site",
  "49.4㎡ · 仮想階の推定値 · 現場確認が必要"
 ],
 "16:40:18 · 비교 보류 · 기록 1→2명": [
  "16:40:18 · 비교 보류 · 기록 1→2명",
  "16:40:18 · Comparison deferred · Recorded 1→2 people",
  "16:40:18 · 比較保留 · 記録 1→2人"
 ],
 "배정 · 13:43:07 보기 · 5분 6초 후": [
  "배정 · 13:43:07 보기 · 5분 6초 후",
  "Assigned · View 13:43:07 · 5 min 6 s later",
  "割当済み · 13:43:07 見る · 5分 6秒後"
 ],
 "출입 누락 · CCTV 누락 · 직접 관측 없음": [
  "출입 누락 · CCTV 누락 · 직접 관측 없음",
  "Entry/exit Missing · CCTV Missing · No direct readings",
  "入退室 欠測 · CCTV 欠測 · 直接観測なし"
 ],
 "배정 · 18:47:26 보기 · 5분 7초 후": [
  "배정 · 18:47:26 보기 · 5분 7초 후",
  "Assigned · View 18:47:26 · 5 min 7 s later",
  "割当済み · 18:47:26 見る · 5分 7秒後"
 ],
 "배정 · 13:30:52 보기 · 5분 6초 후": [
  "배정 · 13:30:52 보기 · 5분 6초 후",
  "Assigned · View 13:30:52 · 5 min 6 s later",
  "割当済み · 13:30:52 見る · 5分 6秒後"
 ],
 "배정 · 19:14:29 보기 · 5분 6초 후": [
  "배정 · 19:14:29 보기 · 5분 6초 후",
  "Assigned · View 19:14:29 · 5 min 6 s later",
  "割当済み · 19:14:29 見る · 5分 6秒後"
 ],
 "모의 조명 · 즉시 판정 · 유예 0분 · 소등": [
  "모의 조명 · 즉시 판정 · 유예 0분 · 소등",
  "Simulated lighting · Immediate decision · Delay 0 min · Off",
  "模擬照明 · 即時 判定 · 猶予 0分 · 消灯"
 ],
 "입실 15:26:46 · 미감지 · 시간 공백": [
  "입실 15:26:46 · 미감지 · 시간 공백",
  "Entry 15:26:46 · Missed · Time gap",
  "入室 15:26:46 · 未検知 · 時間の空白"
 ],
 "2순위 · 14시대 · 10.19 Wh 감소": [
  "2순위 · 14시대 · 10.19 Wh 감소",
  "#2 · 14:00 · 10.19 Wh saved",
  "2順位 · 14時台 · 10.19 Wh 減少"
 ],
 "1순위 · 19시대 · 10.22 Wh 감소": [
  "1순위 · 19시대 · 10.22 Wh 감소",
  "#1 · 19:00 · 10.22 Wh saved",
  "1順位 · 19時台 · 10.22 Wh 減少"
 ],
 "15:45 → 16:00 · 미상 → 17명": [
  "15:45 → 16:00 · 미상 → 17명",
  "15:45 → 16:00 · Unknown → 17 people",
  "15:45 → 16:00 · 不明 → 17人"
 ],
 "16:15 → 16:30 · 15명 → 미상": [
  "16:15 → 16:30 · 15명 → 미상",
  "16:15 → 16:30 · 15 people → Unknown",
  "16:15 → 16:30 · 15人 → 不明"
 ],
 "18:15 → 18:30 · 미상 → 미상": [
  "18:15 → 18:30 · 미상 → 미상",
  "18:15 → 18:30 · Unknown → Unknown",
  "18:15 → 18:30 · 不明 → 不明"
 ],
 "15:30 → 15:45 · 미상 → 미상": [
  "15:30 → 15:45 · 미상 → 미상",
  "15:30 → 15:45 · Unknown → Unknown",
  "15:30 → 15:45 · 不明 → 不明"
 ],
 "11:15 → 11:30 · 미상 → 미상": [
  "11:15 → 11:30 · 미상 → 미상",
  "11:15 → 11:30 · Unknown → Unknown",
  "11:15 → 11:30 · 不明 → 不明"
 ],
 "10:30 → 10:45 · 미상 → 8명": [
  "10:30 → 10:45 · 미상 → 8명",
  "10:30 → 10:45 · Unknown → 8 people",
  "10:30 → 10:45 · 不明 → 8人"
 ],
 "09:30 → 09:45 · 1명 → 미상": [
  "09:30 → 09:45 · 1명 → 미상",
  "09:30 → 09:45 · 1 person → Unknown",
  "09:30 → 09:45 · 1人 → 不明"
 ],
 "60초 초과 공백 없음 · 추정 누락 0건": [
  "60초 초과 공백 없음 · 추정 누락 0건",
  "No gaps over 60 s · Missing estimates 0 cases",
  "60秒超の空白なし · 推定欠測 0件"
 ],
 "14:00 → 14:15 · 미상 → 0명": [
  "14:00 → 14:15 · 미상 → 0명",
  "14:00 → 14:15 · Unknown → 0 people",
  "14:00 → 14:15 · 不明 → 0人"
 ],
 "14:45 → 15:00 · 미상 → 미상": [
  "14:45 → 15:00 · 미상 → 미상",
  "14:45 → 15:00 · Unknown → Unknown",
  "14:45 → 15:00 · 不明 → 不明"
 ],
 "13:00 → 13:15 · 미상 → 0명": [
  "13:00 → 13:15 · 미상 → 0명",
  "13:00 → 13:15 · Unknown → 0 people",
  "13:00 → 13:15 · 不明 → 0人"
 ],
 "11:00 → 11:15 · 0명 → 미상": [
  "11:00 → 11:15 · 0명 → 미상",
  "11:00 → 11:15 · 0 people → Unknown",
  "11:00 → 11:15 · 0人 → 不明"
 ],
 "13:30 → 13:45 · 0명 → 미상": [
  "13:30 → 13:45 · 0명 → 미상",
  "13:30 → 13:45 · 0 people → Unknown",
  "13:30 → 13:45 · 0人 → 不明"
 ],
 "11:45 → 12:00 · 미상 → 0명": [
  "11:45 → 12:00 · 미상 → 0명",
  "11:45 → 12:00 · Unknown → 0 people",
  "11:45 → 12:00 · 不明 → 0人"
 ],
 "13:45 → 14:00 · 미상 → 미상": [
  "13:45 → 14:00 · 미상 → 미상",
  "13:45 → 14:00 · Unknown → Unknown",
  "13:45 → 14:00 · 不明 → 不明"
 ],
 "19:30 → 19:45 · 미상 → 0명": [
  "19:30 → 19:45 · 미상 → 0명",
  "19:30 → 19:45 · Unknown → 0 people",
  "19:30 → 19:45 · 不明 → 0人"
 ],
 "3F · 움직임과 0명 충돌 · 현장 대조": [
  "3F · 움직임과 0명 충돌 · 현장 대조",
  "3F · Motion conflicts with zero count · Verify on site",
  "3F · 動きと0人判定が矛盾 · 現場照合"
 ],
 "12:30 → 12:45 · 0명 → 미상": [
  "12:30 → 12:45 · 0명 → 미상",
  "12:30 → 12:45 · 0 people → Unknown",
  "12:30 → 12:45 · 0人 → 不明"
 ],
 "12:00 → 12:15 · 0명 → 미상": [
  "12:00 → 12:15 · 0명 → 미상",
  "12:00 → 12:15 · 0 people → Unknown",
  "12:00 → 12:15 · 0人 → 不明"
 ],
 "14:30 → 14:45 · 0명 → 미상": [
  "14:30 → 14:45 · 0명 → 미상",
  "14:30 → 14:45 · 0 people → Unknown",
  "14:30 → 14:45 · 0人 → 不明"
 ],
 "15:15 → 15:30 · 미상 → 미상": [
  "15:15 → 15:30 · 미상 → 미상",
  "15:15 → 15:30 · Unknown → Unknown",
  "15:15 → 15:30 · 不明 → 不明"
 ],
 "11:30 → 11:45 · 미상 → 미상": [
  "11:30 → 11:45 · 미상 → 미상",
  "11:30 → 11:45 · Unknown → Unknown",
  "11:30 → 11:45 · 不明 → 不明"
 ],
 "18:30 → 18:45 · 미상 → 0명": [
  "18:30 → 18:45 · 미상 → 0명",
  "18:30 → 18:45 · Unknown → 0 people",
  "18:30 → 18:45 · 不明 → 0人"
 ],
 "10:15 → 10:30 · 8명 → 미상": [
  "10:15 → 10:30 · 8명 → 미상",
  "10:15 → 10:30 · 8 people → Unknown",
  "10:15 → 10:30 · 8人 → 不明"
 ],
 "12:45 → 13:00 · 미상 → 미상": [
  "12:45 → 13:00 · 미상 → 미상",
  "12:45 → 13:00 · Unknown → Unknown",
  "12:45 → 13:00 · 不明 → 不明"
 ],
 "10:00 → 10:15 · 미상 → 8명": [
  "10:00 → 10:15 · 미상 → 8명",
  "10:00 → 10:15 · Unknown → 8 people",
  "10:00 → 10:15 · 不明 → 8人"
 ],
 "15:00 → 15:15 · 미상 → 미상": [
  "15:00 → 15:15 · 미상 → 미상",
  "15:00 → 15:15 · Unknown → Unknown",
  "15:00 → 15:15 · 不明 → 不明"
 ],
 "16:30 → 16:45 · 미상 → 8명": [
  "16:30 → 16:45 · 미상 → 8명",
  "16:30 → 16:45 · Unknown → 8 people",
  "16:30 → 16:45 · 不明 → 8人"
 ],
 "19:15 → 19:30 · 2명 → 미상": [
  "19:15 → 19:30 · 2명 → 미상",
  "19:15 → 19:30 · 2 people → Unknown",
  "19:15 → 19:30 · 2人 → 不明"
 ],
 "09:45 → 10:00 · 미상 → 미상": [
  "09:45 → 10:00 · 미상 → 미상",
  "09:45 → 10:00 · Unknown → Unknown",
  "09:45 → 10:00 · 不明 → 不明"
 ],
 "18:00 → 18:15 · 9명 → 미상": [
  "18:00 → 18:15 · 9명 → 미상",
  "18:00 → 18:15 · 9 people → Unknown",
  "18:00 → 18:15 · 9人 → 不明"
 ],
 "08:30 → 08:45 · 미상 → 1명": [
  "08:30 → 08:45 · 미상 → 1명",
  "08:30 → 08:45 · Unknown → 1 person",
  "08:30 → 08:45 · 不明 → 1人"
 ],
 "08:15 → 08:30 · 0명 → 미상": [
  "08:15 → 08:30 · 0명 → 미상",
  "08:15 → 08:30 · 0 people → Unknown",
  "08:15 → 08:30 · 0人 → 不明"
 ],
 "12:15 → 12:30 · 미상 → 0명": [
  "12:15 → 12:30 · 미상 → 0명",
  "12:15 → 12:30 · Unknown → 0 people",
  "12:15 → 12:30 · 不明 → 0人"
 ],
 "입력 반영 0–168명 · 미확인 18곳": [
  "입력 반영 0–168명 · 미확인 18곳",
  "Entries applied 0–168 people · Unchecked 18 areas",
  "入力反映 0–168人 · 未確認 18か所"
 ],
 "수신기 3/3 정상 · 신호 감지 0등": [
  "수신기 3/3 정상 · 신호 감지 0등",
  "Receivers 3/3 Online · Signal detected 0 lights",
  "受信機 3/3 正常 · 信号検知 0灯"
 ],
 "즉시 판정 · 유예 0분 · 100 W": [
  "즉시 판정 · 유예 0분 · 100 W",
  "Immediate decision · Delay 0 min · 100 W",
  "即時 判定 · 猶予 0分 · 100 W"
 ],
 "BLE 조명 수신망 · 18구역 대조": [
  "BLE 조명 수신망 · 18구역 대조",
  "BLE lighting receiver network · 18 areas compared",
  "BLE照明受信網 · 18区画を照合"
 ],
 "C동 2층 · 12:15 모의 추정": [
  "C동 2층 · 12:15 모의 추정",
  "Building C · 2F · 12:15 Simulated estimate",
  "C棟 2階 · 12:15 模擬推定"
 ],
 "TalTech · CC BY 4.0": [
  "TalTech · CC BY 4.0",
  "TalTech · CC BY 4.0",
  "TalTech · CC BY 4.0"
 ],
 "허위 전환 · 입실 15:26:16": [
  "허위 전환 · 입실 15:26:16",
  "False transitions · Entry 15:26:16",
  "偽の遷移 · 入室 15:26:16"
 ],
 "과소 · 84건 · 42분 23초": [
  "과소 · 84건 · 42분 23초",
  "Under · 84 cases · 42 min 23 s",
  "過小 · 84件 · 42分 23秒"
 ],
 "과대 · 23건 · 11분 14초": [
  "과대 · 23건 · 11분 14초",
  "Over · 23 cases · 11 min 14 s",
  "過大 · 23件 · 11分 14秒"
 ],
 "과대 · 30건 · 14분 48초": [
  "과대 · 30건 · 14분 48초",
  "Over · 30 cases · 14 min 48 s",
  "過大 · 30件 · 14分 48秒"
 ],
 "F3 · 미상 구간별 불확실성 폭": [
  "F3 · 미상 구간별 불확실성 폭",
  "F3 · Uncertainty by unknown period",
  "F3 · 不明区間ごとの不確実性の幅"
 ],
 "과소 · 52건 · 26분 3초": [
  "과소 · 52건 · 26분 3초",
  "Under · 52 cases · 26 min 3 s",
  "過小 · 52件 · 26分 3秒"
 ],
 "19:09:23 · 61초 공백": [
  "19:09:23 · 61초 공백",
  "19:09:23 · 61 s gap",
  "19:09:23 · 61秒の空白"
 ],
 "현장 인원 입력 · 남은 18곳": [
  "현장 인원 입력 · 남은 18곳",
  "Enter on-site counts · Remaining 18 areas",
  "現場人数を入力 · 残り 18か所"
 ],
 "13:38:01 · 61초 공백": [
  "13:38:01 · 61초 공백",
  "13:38:01 · 61 s gap",
  "13:38:01 · 61秒の空白"
 ],
 "13:00:14 · 61초 공백": [
  "13:00:14 · 61초 공백",
  "13:00:14 · 61 s gap",
  "13:00:14 · 61秒の空白"
 ],
 "재생에서 14:10:11 보기": [
  "재생에서 14:10:11 보기",
  "Replay at 14:10:11",
  "再生で 14:10:11 見る"
 ],
 "재생에서 11:49:16 보기": [
  "재생에서 11:49:16 보기",
  "Replay at 11:49:16",
  "再生で 11:49:16 見る"
 ],
 "퇴실 19:52:16 · 0초": [
  "퇴실 19:52:16 · 0초",
  "Exit 19:52:16 · 0 s",
  "退室 19:52:16 · 0秒"
 ],
 "재생에서 19:52:16 보기": [
  "재생에서 19:52:16 보기",
  "Replay at 19:52:16",
  "再生で 19:52:16 見る"
 ],
 "재생에서 15:26:46 보기": [
  "재생에서 15:26:46 보기",
  "Replay at 15:26:46",
  "再生で 15:26:46 見る"
 ],
 "퇴실 14:10:11 · 0초": [
  "퇴실 14:10:11 · 0초",
  "Exit 14:10:11 · 0 s",
  "退室 14:10:11 · 0秒"
 ],
 "입실 11:49:16 · 0초": [
  "입실 11:49:16 · 0초",
  "Entry 11:49:16 · 0 s",
  "入室 11:49:16 · 0秒"
 ],
 "과대 · 1건 · 단일 표본": [
  "과대 · 1건 · 단일 표본",
  "Over · 1 case · Single sample",
  "過大 · 1件 · 単一標本"
 ],
 "판정 차이 8 / 2779건": [
  "판정 차이 8 / 2779건",
  "Decision differences 8 / 2779 cases",
  "判定差 8 / 2779件"
 ],
 "12:15 · 3층 · 미상": [
  "12:15 · 3층 · 미상",
  "12:15 · 3F · Unknown",
  "12:15 · 3階 · 不明"
 ],
 "3F · 움직임과 0명 충돌": [
  "3F · 움직임과 0명 충돌",
  "3F · Motion conflicts with zero count",
  "3F · 動きと0人判定が矛盾"
 ],
 "과소 · 1건 · 단일 표본": [
  "과소 · 1건 · 단일 표본",
  "Under · 1 case · Single sample",
  "過小 · 1件 · 単一標本"
 ],
 "F3 · 판정 보류 32건": [
  "F3 · 판정 보류 32건",
  "F3 · Deferred 32 cases",
  "F3 · 判定保留 32件"
 ],
 "업무 10 · 최대 10명": [
  "업무 10 · 최대 10명",
  "Work area 10 · Max. 10 people",
  "執務 10 · 最大 10人"
 ],
 "업무 12 · 최대 10명": [
  "업무 12 · 최대 10명",
  "Work area 12 · Max. 10 people",
  "執務 12 · 最大 10人"
 ],
 "업무 11 · 최대 10명": [
  "업무 11 · 최대 10명",
  "Work area 11 · Max. 10 people",
  "執務 11 · 最大 10人"
 ],
 "12:15 · 층별 추세": [
  "12:15 · 층별 추세",
  "12:15 · Trends by floor",
  "12:15 · 階別の推移"
 ],
 "업무 3 · 최대 10명": [
  "업무 3 · 최대 10명",
  "Work area 3 · Max. 10 people",
  "執務 3 · 最大 10人"
 ],
 "업무 12 · 판단 보류": [
  "업무 12 · 판단 보류",
  "Work area 12 · Decision pending",
  "執務 12 · 判断保留"
 ],
 "회의실 3 · 판단 보류": [
  "회의실 3 · 판단 보류",
  "Meeting room 3 · Decision pending",
  "会議室 3 · 判断保留"
 ],
 "회의실 1 · 최대 8명": [
  "회의실 1 · 최대 8명",
  "Meeting room 1 · Max. 8 people",
  "会議室 1 · 最大 8人"
 ],
 "회의실 5 · 최대 8명": [
  "회의실 5 · 최대 8명",
  "Meeting room 5 · Max. 8 people",
  "会議室 5 · 最大 8人"
 ],
 "회의실 5 · 판단 보류": [
  "회의실 5 · 판단 보류",
  "Meeting room 5 · Decision pending",
  "会議室 5 · 判断保留"
 ],
 "업무 10 · 판단 보류": [
  "업무 10 · 판단 보류",
  "Work area 10 · Decision pending",
  "執務 10 · 判断保留"
 ],
 "회의실 6 · 최대 8명": [
  "회의실 6 · 최대 8명",
  "Meeting room 6 · Max. 8 people",
  "会議室 6 · 最大 8人"
 ],
 "업무 4 · 최대 10명": [
  "업무 4 · 최대 10명",
  "Work area 4 · Max. 10 people",
  "執務 4 · 最大 10人"
 ],
 "업무 2 · 최대 10명": [
  "업무 2 · 최대 10명",
  "Work area 2 · Max. 10 people",
  "執務 2 · 最大 10人"
 ],
 "F3 · 11:15 확인": [
  "F3 · 11:15 확인",
  "F3 · 11:15 Check",
  "F3 · 11:15 確認"
 ],
 "전체 · 12:15 설정": [
  "전체 · 12:15 설정",
  "All · 12:15 Settings",
  "全体 · 12:15 設定"
 ],
 "회의실 4 · 판단 보류": [
  "회의실 4 · 판단 보류",
  "Meeting room 4 · Decision pending",
  "会議室 4 · 判断保留"
 ],
 "회의실 2 · 판단 보류": [
  "회의실 2 · 판단 보류",
  "Meeting room 2 · Decision pending",
  "会議室 2 · 判断保留"
 ],
 "업무 8 · 최대 10명": [
  "업무 8 · 최대 10명",
  "Work area 8 · Max. 10 people",
  "執務 8 · 最大 10人"
 ],
 "업무 7 · 최대 10명": [
  "업무 7 · 최대 10명",
  "Work area 7 · Max. 10 people",
  "執務 7 · 最大 10人"
 ],
 "회의실 6 · 판단 보류": [
  "회의실 6 · 판단 보류",
  "Meeting room 6 · Decision pending",
  "会議室 6 · 判断保留"
 ],
 "업무 9 · 최대 10명": [
  "업무 9 · 최대 10명",
  "Work area 9 · Max. 10 people",
  "執務 9 · 最大 10人"
 ],
 "회의실 3 · 최대 8명": [
  "회의실 3 · 최대 8명",
  "Meeting room 3 · Max. 8 people",
  "会議室 3 · 最大 8人"
 ],
 "업무 11 · 판단 보류": [
  "업무 11 · 판단 보류",
  "Work area 11 · Decision pending",
  "執務 11 · 判断保留"
 ],
 "업무 6 · 최대 10명": [
  "업무 6 · 최대 10명",
  "Work area 6 · Max. 10 people",
  "執務 6 · 最大 10人"
 ],
 "회의실 1 · 판단 보류": [
  "회의실 1 · 판단 보류",
  "Meeting room 1 · Decision pending",
  "会議室 1 · 判断保留"
 ],
 "미해결 신호 · 3개 층": [
  "미해결 신호 · 3개 층",
  "Unresolved signals · 3 floors",
  "未解決の信号 · 3フロア"
 ],
 "회의실 2 · 최대 8명": [
  "회의실 2 · 최대 8명",
  "Meeting room 2 · Max. 8 people",
  "会議室 2 · 最大 8人"
 ],
 "업무 5 · 최대 10명": [
  "업무 5 · 최대 10명",
  "Work area 5 · Max. 10 people",
  "執務 5 · 最大 10人"
 ],
 "회의실 4 · 최대 8명": [
  "회의실 4 · 최대 8명",
  "Meeting room 4 · Max. 8 people",
  "会議室 4 · 最大 8人"
 ],
 "업무 1 · 최대 10명": [
  "업무 1 · 최대 10명",
  "Work area 1 · Max. 10 people",
  "執務 1 · 最大 10人"
 ],
 "업무 4 · 판단 보류": [
  "업무 4 · 판단 보류",
  "Work area 4 · Decision pending",
  "執務 4 · 判断保留"
 ],
 "56.3% / 21구간": [
  "56.3% / 21구간",
  "56.3% / 21 intervals",
  "56.3% / 21区間"
 ],
 "업무 7 · 판단 보류": [
  "업무 7 · 판단 보류",
  "Work area 7 · Decision pending",
  "執務 7 · 判断保留"
 ],
 "업무 6 · 판단 보류": [
  "업무 6 · 판단 보류",
  "Work area 6 · Decision pending",
  "執務 6 · 判断保留"
 ],
 "업무 8 · 판단 보류": [
  "업무 8 · 판단 보류",
  "Work area 8 · Decision pending",
  "執務 8 · 判断保留"
 ],
 "업무 9 · 판단 보류": [
  "업무 9 · 판단 보류",
  "Work area 9 · Decision pending",
  "執務 9 · 判断保留"
 ],
 "업무 2 · 판단 보류": [
  "업무 2 · 판단 보류",
  "Work area 2 · Decision pending",
  "執務 2 · 判断保留"
 ],
 "2F · 미상 / 결측": [
  "2F · 미상 / 결측",
  "2F · Unknown / Missing data",
  "2F · 不明 / 欠測"
 ],
 "77.1% / 11구간": [
  "77.1% / 11구간",
  "77.1% / 11 intervals",
  "77.1% / 11区間"
 ],
 "업무 3 · 판단 보류": [
  "업무 3 · 판단 보류",
  "Work area 3 · Decision pending",
  "執務 3 · 判断保留"
 ],
 "업무 5 · 판단 보류": [
  "업무 5 · 판단 보류",
  "Work area 5 · Decision pending",
  "執務 5 · 判断保留"
 ],
 "업무 1 · 판단 보류": [
  "업무 1 · 판단 보류",
  "Work area 1 · Decision pending",
  "執務 1 · 判断保留"
 ],
 "75.0% / 12구간": [
  "75.0% / 12구간",
  "75.0% / 12 intervals",
  "75.0% / 12区間"
 ],
 "▮ 합성 정답 13명": [
  "▮ 합성 정답 13명",
  "▮ Synthetic ground truth 13 people",
  "▮ 合成正解値 13人"
 ],
 "1F · 혼잡 20명": [
  "1F · 혼잡 20명",
  "1F · Crowded 20 people",
  "1F · 混雑 20人"
 ],
 "81.3% / 9구간": [
  "81.3% / 9구간",
  "81.3% / 9 intervals",
  "81.3% / 9区間"
 ],
 "CO₂ 744 ppm": [
  "CO₂ 744 ppm",
  "CO₂ 744 ppm",
  "CO₂ 744 ppm"
 ],
 "85.4% / 7구간": [
  "85.4% / 7구간",
  "85.4% / 7 intervals",
  "85.4% / 7区間"
 ],
 "업무 12 · 미상": [
  "업무 12 · 미상",
  "Work area 12 · Unknown",
  "執務 12 · 不明"
 ],
 "회의실 1 · 미상": [
  "회의실 1 · 미상",
  "Meeting room 1 · Unknown",
  "会議室 1 · 不明"
 ],
 "업무 11 · 미상": [
  "업무 11 · 미상",
  "Work area 11 · Unknown",
  "執務 11 · 不明"
 ],
 "4.25–9.5시간": [
  "4.25–9.5시간",
  "4.25–9.5 h",
  "4.25–9.5時間"
 ],
 "회의실 4 · 미상": [
  "회의실 4 · 미상",
  "Meeting room 4 · Unknown",
  "会議室 4 · 不明"
 ],
 "회의실 2 · 미상": [
  "회의실 2 · 미상",
  "Meeting room 2 · Unknown",
  "会議室 2 · 不明"
 ],
 "업무 10 · 미상": [
  "업무 10 · 미상",
  "Work area 10 · Unknown",
  "執務 10 · 不明"
 ],
 "11:01:47부터": [
  "11:01:47부터",
  "11:01:47 onward",
  "11:01:47から"
 ],
 "회의실 3 · 미상": [
  "회의실 3 · 미상",
  "Meeting room 3 · Unknown",
  "会議室 3 · 不明"
 ],
 "구역별 관측 18곳": [
  "구역별 관측 18곳",
  "Readings across 18 areas",
  "区画別観測 18か所"
 ],
 "순위 1 / 100": [
  "순위 1 / 100",
  "Rank 1 / 100",
  "順位 1 / 100"
 ],
 "회의실 6 · 미상": [
  "회의실 6 · 미상",
  "Meeting room 6 · Unknown",
  "会議室 6 · 不明"
 ],
 "3층 · 하루 추이": [
  "3층 · 하루 추이",
  "3F · Daily trend",
  "3階 · 1日の推移"
 ],
 "회의실 5 · 미상": [
  "회의실 5 · 미상",
  "Meeting room 5 · Unknown",
  "会議室 5 · 不明"
 ],
 "8.25–11시간": [
  "8.25–11시간",
  "8.25–11 h",
  "8.25–11時間"
 ],
 "업무 2 · 미상": [
  "업무 2 · 미상",
  "Work area 2 · Unknown",
  "執務 2 · 不明"
 ],
 "업무 9 · 미상": [
  "업무 9 · 미상",
  "Work area 9 · Unknown",
  "執務 9 · 不明"
 ],
 "업무 3 · 미상": [
  "업무 3 · 미상",
  "Work area 3 · Unknown",
  "執務 3 · 不明"
 ],
 "업무 5 · 미상": [
  "업무 5 · 미상",
  "Work area 5 · Unknown",
  "執務 5 · 不明"
 ],
 "업무 4 · 미상": [
  "업무 4 · 미상",
  "Work area 4 · Unknown",
  "執務 4 · 不明"
 ],
 "업무 1 · 미상": [
  "업무 1 · 미상",
  "Work area 1 · Unknown",
  "執務 1 · 不明"
 ],
 "업무 6 · 미상": [
  "업무 6 · 미상",
  "Work area 6 · Unknown",
  "執務 6 · 不明"
 ],
 "업무 8 · 미상": [
  "업무 8 · 미상",
  "Work area 8 · Unknown",
  "執務 8 · 不明"
 ],
 "9–11.25시간": [
  "9–11.25시간",
  "9–11.25 h",
  "9–11.25時間"
 ],
 "업무 7 · 미상": [
  "업무 7 · 미상",
  "Work area 7 · Unknown",
  "執務 7 · 不明"
 ],
 "9.25–11시간": [
  "9.25–11시간",
  "9.25–11 h",
  "9.25–11時間"
 ],
 "최근 감지 현재": [
  "최근 감지 현재",
  "Last motion: now",
  "直近の検知 現在"
 ],
 "일부 누락 2": [
  "일부 누락 2",
  "Partial gaps 2",
  "一部欠測 2"
 ],
 "출입 잔여 0": [
  "출입 잔여 0",
  "Net entries 0",
  "入退室差 0"
 ],
 "● 추정 보류": [
  "● 추정 보류",
  "● Estimate withheld",
  "● 推定保留"
 ],
 "일부 누락 0": [
  "일부 누락 0",
  "Partial gaps 0",
  "一部欠測 0"
 ],
 "3F · 미상": [
  "3F · 미상",
  "3F · Unknown",
  "3F · 不明"
 ],
 "일부 누락 1": [
  "일부 누락 1",
  "Partial gaps 1",
  "一部欠測 1"
 ],
 "BIM 3D": [
  "BIM 3D",
  "BIM 3D",
  "BIM 3D"
 ],
 "CCTV 0": [
  "CCTV 0",
  "CCTV 0",
  "CCTV 0"
 ],
 "B동 13층": [
  "B동 13층",
  "Building B · 13F",
  "B棟 13階"
 ],
 "C동 21층": [
  "C동 21층",
  "Building C · 21F",
  "C棟 21階"
 ],
 "C동 40층": [
  "C동 40층",
  "Building C · 40F",
  "C棟 40階"
 ],
 "8–11시간": [
  "8–11시간",
  "8–11 h",
  "8–11時間"
 ],
 "움직임 감지": [
  "움직임 감지",
  "Motion Detected",
  "動き 検知"
 ],
 "미상 18": [
  "미상 18",
  "Unknown 18",
  "不明 18"
 ],
 "C동 6층": [
  "C동 6층",
  "Building C · 6F",
  "C棟 6階"
 ],
 "B동 4층": [
  "B동 4층",
  "Building B · 4F",
  "B棟 4階"
 ],
 "C동 2층": [
  "C동 2층",
  "Building C · 2F",
  "C棟 2階"
 ],
 "미상 2": [
  "미상 2",
  "Unknown 2",
  "不明 2"
 ],
 "CO₂": [
  "CO₂",
  "CO₂",
  "CO₂"
 ],
 "0구간": [
  "0구간",
  "0 intervals",
  "0区間"
 ],
 "0표본": [
  "0표본",
  "0 samples",
  "0標本"
 ],
 "1층": [
  "1층",
  "1F",
  "1階"
 ],
 "2층": [
  "2층",
  "2F",
  "2階"
 ],
 "3층": [
  "3층",
  "3F",
  "3階"
 ],
 "4층": [
  "4층",
  "4F",
  "4階"
 ],
 "5층": [
  "5층",
  "5F",
  "5階"
 ],
 "08시": [
  "08시",
  "08:00",
  "08時"
 ],
 "12시": [
  "12시",
  "12:00",
  "12時"
 ],
 "16시": [
  "16시",
  "16:00",
  "16時"
 ],
 "20시": [
  "20시",
  "20:00",
  "20時"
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
 "Prior comparison unavailable": [
  "직전과 비교 보류",
  "Prior comparison unavailable",
  "前回との比較を保留"
 ],
 "No change": [
  "직전과 동일",
  "No change",
  "前回と同じ"
 ],
 "공통 평가 83949초 · 제외 2411초 · 50 W 가정. 증감은 대안에서 기준을 뺀 값입니다. 증가한 시간대도 포함합니다.": [
  "공통 평가 83949초 · 제외 2411초 · 50 W 가정. 증감은 대안에서 기준을 뺀 값입니다. 증가한 시간대도 포함합니다.",
  "Compared over 83949 s · Excluded 2411 s · Assumes 50 W. Change is the alternative minus the baseline, including hours when consumption rose.",
  "共通評価83949秒 · 除外2411秒 · 50 Wと仮定。増減は代替案から基準を引いた値で、消費量が増えた時間帯も含みます。"
 ],
 "3순위 · 20시대 · 2.92 Wh 감소": [
  "3순위 · 20시대 · 2.92 Wh 감소",
  "Rank 3 · Hour 20 · Saved 2.92 Wh",
  "第3位 · 20時台 · 2.92 Wh削減"
 ],
 "하루 2779건 중 2회 연속 확인의 합계는 오탐 2건 × 10점 + 미탐 1건 × 1점 = 21점입니다.": [
  "하루 2779건 중 2회 연속 확인의 합계는 오탐 2건 × 10점 + 미탐 1건 × 1점 = 21점입니다.",
  "Daily samples 2779 · Require 2 consecutive checks · False positives 2 × 10 + false negatives 1 × 1 = 21 points.",
  "1日2779件、2回連続確認の場合、誤検知2件 × 10点 + 見逃し1件 × 1点 = 21点です。"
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
