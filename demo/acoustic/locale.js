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
 "Acoustic Studio · 실측 기록 재생": [
  "Acoustic Studio · 실측 기록 재생",
  "Acoustic Studio · Measurement replay",
  "Acoustic Studio · 実測記録の再生"
 ],
 "Aetherion / Acoustic Studio": [
  "Aetherion / Acoustic Studio",
  "Aetherion / Acoustic Studio",
  "Aetherion / Acoustic Studio"
 ],
 "저장본 확인 중": [
  "저장본 확인 중",
  "Checking saved data…",
  "保存データを確認中"
 ],
 "회의실에서 복도까지": [
  "회의실에서 복도까지",
  "From meeting room to hallway",
  "会議室から廊下へ"
 ],
 "공개 실측 저장본 · 실시간 관측 아님 · 합성 모델과 별개": [
  "공개 실측 저장본 · 실시간 관측 아님 · 합성 모델과 별개",
  "Archived public measurements · No live feed · Independent of the simulation",
  "公開実測データの再生 · ライブ計測やシミュレーションとは別の記録"
 ],
 "경로 위치": [
  "경로 위치",
  "Position",
  "経路上の位置"
 ],
 "잔향 추정 T20": [
  "잔향 추정 T20",
  "Decay time T20",
  "推定残響時間 T20"
 ],
 "명료도 C50": [
  "명료도 C50",
  "Clarity C50",
  "明瞭度 C50"
 ],
 "피크 이후 에너지 감쇠 · dB": [
  "피크 이후 에너지 감쇠 · dB",
  "Energy decay after peak · dB",
  "ピーク後のエネルギー減衰 · dB"
 ],
 "━ 현재": [
  "━ 현재",
  "━ Current",
  "━ 現在"
 ],
 "기준": [
  "기준",
  "Reference",
  "基準"
 ],
 "┄ 선형 적합": [
  "┄ 선형 적합",
  "┄ Linear fit",
  "┄ 直線近似"
 ],
 "500밀리초 동안의 에너지 감쇠 곡선": [
  "500밀리초 동안의 에너지 감쇠 곡선",
  "Energy decay over 500 milliseconds",
  "500ミリ秒間のエネルギー減衰曲線"
 ],
 "비교 기준": [
  "비교 기준",
  "Reference",
  "比較基準"
 ],
 "회의실": [
  "회의실",
  "Meeting room",
  "会議室"
 ],
 "출입구": [
  "출입구",
  "Doorway",
  "出入口"
 ],
 "복도": [
  "복도",
  "Hallway",
  "廊下"
 ],
 "T20 신뢰도 비교 · R² ≥ 0.98 통과 · 변동폭은 작을수록 안정적": [
  "T20 신뢰도 비교 · R² ≥ 0.98 통과 · 변동폭은 작을수록 안정적",
  "T20 fit quality · Pass at R² ≥ 0.98 · Smaller spreads mean more stable estimates",
  "T20 の信頼性比較 · R² ≥ 0.98 で合格 · 変動幅が小さいほど安定"
 ],
 "측정 위치 선택": [
  "측정 위치 선택",
  "Select a measurement position",
  "測定位置を選択"
 ],
 "기록 재생": [
  "기록 재생",
  "Play records",
  "記録を再生"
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
 "일시 정지": [
  "일시 정지",
  "Pause",
  "一時停止"
 ],
 "저장본 재생": [
  "저장본 재생",
  "Playing back",
  "記録を再生中"
 ],
 "저장본 정지": [
  "저장본 정지",
  "Stopped",
  "再生停止中"
 ],
 "동작 줄이기 · 위치를 눌러 직접 이동": [
  "동작 줄이기 · 위치를 눌러 직접 이동",
  "Reduced motion · Tap a position to switch",
  "動きを減らす設定 · 位置をタップして移動"
 ],
 "2초마다 다음 측정 위치로 이동 · 마지막 위치에서 정지": [
  "2초마다 다음 측정 위치로 이동 · 마지막 위치에서 정지",
  "Advances every 2 seconds and stops at the last position",
  "2秒ごとに次の測定位置へ移動し、最後の位置で停止"
 ],
 "감쇠 단계별 비교 · 가장 큰 변화로 이동": [
  "감쇠 단계별 비교 · 가장 큰 변화로 이동",
  "Compare decay times · Jump to the largest change",
  "減衰レベル別に比較 · 変化が最大の区間へ"
 ],
 "인접 위치 변화 비교": [
  "인접 위치 변화 비교",
  "Compare adjacent positions",
  "隣り合う位置の変化を比較"
 ],
 "감쇠": [
  "감쇠",
  "Decay",
  "減衰"
 ],
 "현재": [
  "현재",
  "Current",
  "現在"
 ],
 "차이": [
  "차이",
  "Difference",
  "差"
 ],
 "미도달": [
  "미도달",
  "Not reached",
  "未到達"
 ],
 "동일": [
  "동일",
  "Same",
  "同じ"
 ],
 "잔향 시간과 명료도 목표로 위치 찾기": [
  "잔향 시간과 명료도 목표로 위치 찾기",
  "Find positions by decay time and clarity",
  "残響時間と明瞭度の目標から位置を探す"
 ],
 "T20 상한(초)": [
  "T20 상한(초)",
  "Max T20 (s)",
  "T20 上限（秒）"
 ],
 "예: 0.8": [
  "예: 0.8",
  "e.g. 0.8",
  "例：0.8"
 ],
 "C50 하한(dB) · 선택": [
  "C50 하한(dB) · 선택",
  "Min C50 (dB) · Optional",
  "C50 下限（dB）· 任意"
 ],
 "제한 없음": [
  "제한 없음",
  "No limit",
  "制限なし"
 ],
 "필요한 측정 위치 수": [
  "필요한 측정 위치 수",
  "Positions needed",
  "必要な測定地点数"
 ],
 "지정 안 함": [
  "지정 안 함",
  "Not set",
  "指定なし"
 ],
 "장애 모의 · 복구가 필요한 위치 확인": [
  "장애 모의 · 복구가 필요한 위치 확인",
  "Simulate outages · Find positions to restore",
  "障害シミュレーション · 復旧が必要な地点を確認"
 ],
 "사용 불가 위치 선택": [
  "사용 불가 위치 선택",
  "Select unavailable positions",
  "使用できない地点を選択"
 ],
 "현재 모의 장애 해제": [
  "현재 모의 장애 해제",
  "Clear simulated outages",
  "現在の模擬障害を解除"
 ],
 "현재 조합을 비교 기준으로 고정": [
  "현재 조합을 비교 기준으로 고정",
  "Pin this scenario",
  "現在の組み合わせを比較基準に固定"
 ],
 "인접 구간 점검 순서 · 목표 이탈과 감쇠 변화": [
  "인접 구간 점검 순서 · 목표 이탈과 감쇠 변화",
  "Inspection priority · Missed targets and decay changes",
  "隣接区間の点検順 · 目標からの逸脱と減衰の変化"
 ],
 "현재 목표와 점검 순서 고정": [
  "현재 목표와 점검 순서 고정",
  "Pin targets and priorities",
  "現在の目標と点検順を固定"
 ],
 "명료도 변화 분석 · 시간대별 에너지 비중": [
  "명료도 변화 분석 · 시간대별 에너지 비중",
  "Clarity changes · Energy share by time interval",
  "明瞭度の変化 · 時間区間別のエネルギー比率"
 ],
 "피크 이후 시간 구간별 에너지 비중 비교": [
  "피크 이후 시간 구간별 에너지 비중 비교",
  "Compare energy shares by time interval after the peak",
  "ピーク後の時間区間別にエネルギー比率を比較"
 ],
 "피크 이후": [
  "피크 이후",
  "After peak",
  "ピーク後"
 ],
 "측정 방법과 해석 한계": [
  "측정 방법과 해석 한계",
  "Measurement method and limitations",
  "測定方法と解釈上の注意"
 ],
 "· 5개 위치 발췌 및 감쇠 지표·그래프 재계산": [
  "· 5개 위치 발췌 및 감쇠 지표·그래프 재계산",
  "· Five positions selected, decay metrics and plots recalculated",
  "· 5地点を抽出し、減衰指標とグラフを再計算"
 ],
 "통과": [
  "통과",
  "Pass",
  "合格"
 ],
 "보류": [
  "보류",
  "Withheld",
  "保留"
 ],
 "변동폭": [
  "변동폭",
  "Spread",
  "変動幅"
 ],
 "구간 민감도": [
  "구간 민감도",
  "Fit-window range",
  "近似区間による幅"
 ],
 "신뢰구간 아님": [
  "신뢰구간 아님",
  "Not a confidence interval",
  "信頼区間ではありません"
 ],
 "선형 적합 −5 ~ −25 dB": [
  "선형 적합 −5 ~ −25 dB",
  "Linear fit −5 to −25 dB",
  "直線近似 −5～−25 dB"
 ],
 "낮은 적합도 · T20 비교 보류": [
  "낮은 적합도 · T20 비교 보류",
  "Poor fit · T20 comparison withheld",
  "適合度が低いため T20 比較を保留"
 ],
 "현재 위치가 비교 기준": [
  "현재 위치가 비교 기준",
  "Current position is the reference",
  "現在地が比較基準です"
 ],
 "C50 기준 위치": [
  "C50 기준 위치",
  "C50 reference",
  "C50 基準位置"
 ],
 "C50 차이": [
  "C50 차이",
  "C50 difference",
  "C50 の差"
 ],
 "초기음 비중 증가": [
  "초기음 비중 증가",
  "Higher early energy share",
  "初期音の比率が上昇"
 ],
 "초기음 비중 감소": [
  "초기음 비중 감소",
  "Lower early energy share",
  "初期音の比率が低下"
 ],
 "표시상 차이 없음": [
  "표시상 차이 없음",
  "No difference at this precision",
  "表示精度内で差なし"
 ],
 "100 ms 감쇠": [
  "100 ms 감쇠",
  "Decay at 100 ms",
  "100 ms 時点の減衰"
 ],
 "기준 대비 T20": [
  "기준 대비 T20",
  "T20 difference",
  "T20 の基準との差"
 ],
 "기준 위치 적합도 낮음 · T20 보류": [
  "기준 위치 적합도 낮음 · T20 보류",
  "Poor reference fit · T20 withheld",
  "基準位置の適合度が低いため T20 を保留"
 ],
 "현재 위치 적합도 낮음 · T20 보류": [
  "현재 위치 적합도 낮음 · T20 보류",
  "Poor current fit · T20 withheld",
  "現在位置の適合度が低いため T20 を保留"
 ],
 "위치 기록이 없거나 순서가 다릅니다.": [
  "위치 기록이 없거나 순서가 다릅니다.",
  "record missing or out of order.",
  "の記録がないか、順序が異なります。"
 ],
 "감쇠 곡선이 없습니다.": [
  "감쇠 곡선이 없습니다.",
  "decay curve missing.",
  "の減衰曲線がありません。"
 ],
 "위치의": [
  "위치의",
  "at",
  "地点の"
 ],
 "ms 감쇠 샘플이 없거나 유효하지 않습니다.": [
  "ms 감쇠 샘플이 없거나 유효하지 않습니다.",
  "ms decay sample missing or invalid.",
  "ms の減衰サンプルがないか、無効です。"
 ],
 "기록 불완전": [
  "기록 불완전",
  "Incomplete data",
  "記録が不完全です"
 ],
 "비교를 중단했습니다. 전체 저장본을 다시 열어 주세요.": [
  "비교를 중단했습니다. 전체 저장본을 다시 열어 주세요.",
  "Comparison stopped. Reopen the complete dataset.",
  "比較を中止しました。完全な保存データを開き直してください。"
 ],
 "저장본 불일치": [
  "저장본 불일치",
  "Inconsistent data",
  "保存データの不一致"
 ],
 "m 위치의 C50과 50 ms 감쇠값이 일치하지 않아 비교를 중단했습니다. 같은 버전의 HTML과 rir-records.js를 다시 열어 주세요.": [
  "m 위치의 C50과 50 ms 감쇠값이 일치하지 않아 비교를 중단했습니다. 같은 버전의 HTML과 rir-records.js를 다시 열어 주세요.",
  "m: C50 does not match the decay at 50 ms. Comparison stopped. Reopen matching versions of the HTML file and rir-records.js.",
  "m 地点で C50 と 50 ms 時点の減衰値が一致しないため比較を中止しました。同じバージョンの HTML と rir-records.js を開き直してください。"
 ],
 "저장본 연결 실패": [
  "저장본 연결 실패",
  "Could not load saved data",
  "保存データを読み込めません"
 ],
 "기록이 누락되었거나 손상되었습니다. 같은 폴더의 rir-records.js를 확인하세요. 대체 데이터는 표시하지 않습니다.": [
  "기록이 누락되었거나 손상되었습니다. 같은 폴더의 rir-records.js를 확인하세요. 대체 데이터는 표시하지 않습니다.",
  "Data is missing or damaged. Check rir-records.js in the same folder. No substitute data will be shown.",
  "記録が欠落しているか破損しています。同じフォルダーの rir-records.js を確認してください。代替データは表示しません。"
 ],
 "도달 → 미도달": [
  "도달 → 미도달",
  "Reached → Not reached",
  "到達 → 未到達"
 ],
 "미도달 → 도달": [
  "미도달 → 도달",
  "Not reached → Reached",
  "未到達 → 到達"
 ],
 "최대 변화": [
  "최대 변화",
  "Largest change",
  "最大の変化"
 ],
 "m → 현재": [
  "m → 현재",
  "m → Current",
  "m → 現在"
 ],
 "m · 단위 ms": [
  "m · 단위 ms",
  "m · Times in ms",
  "m · 単位 ms"
 ],
 "100 ms 이후": [
  "100 ms 이후",
  "After 100 ms",
  "100 ms 以降"
 ],
 "후기음 · 표시 정밀도에서 차이 없음": [
  "후기음 · 표시 정밀도에서 차이 없음",
  "Late energy · No difference at displayed precision",
  "後期音 · 表示精度内で差なし"
 ],
 "후기음 중 최대 변화 ·": [
  "후기음 중 최대 변화 ·",
  "Largest late energy change ·",
  "後期音の最大変化 ·"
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
 "· 낮은 적합도 · T20 비교 보류": [
  "· 낮은 적합도 · T20 비교 보류",
  "· Poor fit · T20 comparison withheld",
  "· 適合度が低いため T20 比較を保留"
 ],
 "· 선형 적합 −5 ~ −25 dB": [
  "· 선형 적합 −5 ~ −25 dB",
  "· Linear fit −5 to −25 dB",
  "· 直線近似 −5～−25 dB"
 ],
 "s · 신뢰구간 아님": [
  "s · 신뢰구간 아님",
  "s · Not a confidence interval",
  "s · 信頼区間ではありません"
 ],
 ", 변동폭": [
  ", 변동폭",
  ", spread",
  "、変動幅"
 ],
 "곳": [
  "곳",
  "positions",
  "地点"
 ],
 "보류 위치의 T20 재측정으로 판단이 달라질 수 있습니다": [
  "보류 위치의 T20 재측정으로 판단이 달라질 수 있습니다",
  "Retesting T20 at withheld positions could change the decision",
  "保留地点の T20 を再測定すると判断が変わる可能性があります"
 ],
 "보류 위치의 T20만 재측정해도": [
  "보류 위치의 T20만 재측정해도",
  "Retesting only withheld T20 values still leaves a shortfall of",
  "保留地点の T20 だけを再測定しても"
 ],
 "곳 이상 부족": [
  "곳 이상 부족",
  "or more positions",
  "地点以上不足"
 ],
 "다른 위치와 C50은 그대로 두고, 재측정 후보가 모두 T20을 통과한다고 가정한 상한": [
  "다른 위치와 C50은 그대로 두고, 재측정 후보가 모두 T20을 통과한다고 가정한 상한",
  "With all other readings and C50 unchanged, if every retest passes T20, the upper limit is",
  "他の地点と C50 は変えず、再測定候補がすべて T20 の条件を満たすと仮定した上限は"
 ],
 "곳입니다. 현재 충족 수에는 포함하지 않습니다.": [
  "곳입니다. 현재 충족 수에는 포함하지 않습니다.",
  "positions. Retest candidates are excluded from the current count.",
  "地点です。再測定候補は現在の達成数に含めません。"
 ],
 "C50 미달로 제외:": [
  "C50 미달로 제외:",
  "Excluded for low C50:",
  "C50 が下限未満のため除外："
 ],
 "m 보류 기록 보기 · R²": [
  "m 보류 기록 보기 · R²",
  "m · View withheld record · R²",
  "m の保留記録を見る · R²"
 ],
 "현재 조건으로": [
  "현재 조건으로",
  "Current limits allow at least",
  "現在の条件で"
 ],
 "곳 이상 확보 가능 · 변경 불필요": [
  "곳 이상 확보 가능 · 변경 불필요",
  "positions · No change needed",
  "地点以上確保可能 · 変更不要"
 ],
 "적합도 통과": [
  "적합도 통과",
  "Passing fits:",
  "適合度を満たすのは"
 ],
 "곳 · 현재 기록만으로는": [
  "곳 · 현재 기록만으로는",
  "positions · Current data cannot provide",
  "地点 · 現在の記録だけでは"
 ],
 "곳 확보 불가": [
  "곳 확보 불가",
  "positions",
  "地点を確保できません"
 ],
 "곳 부족 · 한 조건만 변경하는 경우 (미적용)": [
  "곳 부족 · 한 조건만 변경하는 경우 (미적용)",
  "positions short · Changing one limit at a time (preview)",
  "地点不足 · 条件を一つだけ変えた場合（未適用）"
 ],
 "T20만 변경해도 부족": [
  "T20만 변경해도 부족",
  "Changing T20 alone is insufficient",
  "T20 の変更だけでは不足"
 ],
 "T20 상한을": [
  "T20 상한을",
  "Raise the T20 limit to",
  "T20 上限を"
 ],
 "초로 높이면 가능": [
  "초로 높이면 가능",
  "s to meet the target",
  "秒に上げると達成可能"
 ],
 "C50만 변경해도 부족": [
  "C50만 변경해도 부족",
  "Changing C50 alone is insufficient",
  "C50 の変更だけでは不足"
 ],
 "C50 하한을": [
  "C50 하한을",
  "Lower the C50 minimum to",
  "C50 下限を"
 ],
 "dB로 낮추면 가능": [
  "dB로 낮추면 가능",
  "dB to meet the target",
  "dB に下げると達成可能"
 ],
 "T20 추정 범위에 따른 후보 수": [
  "T20 추정 범위에 따른 후보 수",
  "Candidate counts across T20 estimates",
  "T20 の推定範囲別候補数"
 ],
 "범위 상단에서도 필요 수 충족": [
  "범위 상단에서도 필요 수 충족",
  "Enough positions even at the upper bound",
  "上限側の推定値でも必要数を確保"
 ],
 "경계 위치 확인 필요 ·": [
  "경계 위치 확인 필요 ·",
  "Review borderline positions ·",
  "境界にある地点を要確認 ·"
 ],
 "곳 추가 확인": [
  "곳 추가 확인",
  "more to check",
  "地点を追加確認"
 ],
 "범위 하단에서도": [
  "범위 하단에서도",
  "Even at the lower bound:",
  "下限側の推定値でも"
 ],
 "곳 부족": [
  "곳 부족",
  "positions short",
  "地点不足"
 ],
 "상단 기준": [
  "상단 기준",
  "Upper bound",
  "上限側"
 ],
 "기본 T20": [
  "기본 T20",
  "Default T20",
  "標準 T20"
 ],
 "하단 기준": [
  "하단 기준",
  "Lower bound",
  "下限側"
 ],
 "경계 위치": [
  "경계 위치",
  "Borderline positions",
  "境界にある地点"
 ],
 "경계 위치 없음": [
  "경계 위치 없음",
  "No borderline positions",
  "境界にある地点なし"
 ],
 "· 적합도 보류 및 C50 미달 제외. 위치별 양 끝값 비교이며 확률이 아닙니다.": [
  "· 적합도 보류 및 C50 미달 제외. 위치별 양 끝값 비교이며 확률이 아닙니다.",
  "· Poor fits and low C50 excluded. These are endpoint comparisons, not probabilities.",
  "· 適合度不足の保留地点と C50 未達地点を除外。各地点の両端の値を比較したもので、確率ではありません。"
 ],
 "없음": [
  "없음",
  "None",
  "なし"
 ],
 "목표 일치": [
  "목표 일치",
  "Target met exactly",
  "目標と一致"
 ],
 "곳 여유": [
  "곳 여유",
  "positions to spare",
  "地点の余裕"
 ],
 "현재 후보": [
  "현재 후보",
  "Current candidates",
  "現在の候補"
 ],
 "충족 위치 수 동일": [
  "충족 위치 수 동일",
  "Same number of qualifying positions",
  "条件を満たす地点数は同じ"
 ],
 "비교 항목": [
  "비교 항목",
  "Metric",
  "比較項目"
 ],
 "고정 조합": [
  "고정 조합",
  "Pinned",
  "固定した組み合わせ"
 ],
 "현재 조합": [
  "현재 조합",
  "Current",
  "現在の組み合わせ"
 ],
 "사용 불가": [
  "사용 불가",
  "Unavailable",
  "使用不可"
 ],
 "남은 후보": [
  "남은 후보",
  "Remaining",
  "残りの候補"
 ],
 "필요": [
  "필요",
  "Required",
  "必要数"
 ],
 "장애 조합만 고정됩니다. 두 조합에 현재 음향 목표를 적용하며 새로고침하면 초기화됩니다.": [
  "장애 조합만 고정됩니다. 두 조합에 현재 음향 목표를 적용하며 새로고침하면 초기화됩니다.",
  "Only the outage scenario is pinned. Both scenarios use the current acoustic targets. Reload to reset.",
  "固定されるのは障害の組み合わせだけです。両方に現在の音響目標を適用します。再読み込みでリセットされます。"
 ],
 "비교 기준 해제": [
  "비교 기준 해제",
  "Unpin reference",
  "比較基準の固定を解除"
 ],
 "충족 위치 · 장애 전": [
  "충족 위치 · 장애 전",
  "Qualifying positions · Before outage",
  "条件を満たす地点 · 障害前"
 ],
 "→ 현재": [
  "→ 현재",
  "→ Current",
  "→ 現在"
 ],
 "→ 전체 복구 시": [
  "→ 전체 복구 시",
  "→ After full recovery",
  "→ 全復旧後"
 ],
 "필요한 측정 위치 수를 지정하면 복구 필요량이 표시됩니다.": [
  "필요한 측정 위치 수를 지정하면 복구 필요량이 표시됩니다.",
  "Set the required number of positions to see how many must be restored.",
  "必要な測定地点数を指定すると、復旧が必要な地点数が表示されます。"
 ],
 "목표 유지 · 여유": [
  "목표 유지 · 여유",
  "Target maintained · Spare capacity:",
  "目標を維持 · 余裕"
 ],
 "전체 복구 후에도": [
  "전체 복구 후에도",
  "Even after full recovery:",
  "全復旧後も"
 ],
 "곳 부족 · 목표 조건 재검토": [
  "곳 부족 · 목표 조건 재검토",
  "positions short · Review your targets",
  "地点不足 · 目標条件を再検討"
 ],
 "목표 회복에 최소": [
  "목표 회복에 최소",
  "To meet the target, at least",
  "目標達成には最低"
 ],
 "곳 복구 필요": [
  "곳 복구 필요",
  "positions must be restored",
  "地点の復旧が必要"
 ],
 "복구 시 후보로 돌아오는 위치:": [
  "복구 시 후보로 돌아오는 위치:",
  "Qualifying again after recovery:",
  "復旧で候補に戻る地点："
 ],
 "선택한 위치는 원래 목표 미충족 또는 보류 상태입니다.": [
  "선택한 위치는 원래 목표 미충족 또는 보류 상태입니다.",
  "The selected positions were already below target or withheld.",
  "選択した地点はもともと目標未達か保留です。"
 ],
 "사용 가능": [
  "사용 가능",
  "Available",
  "使用可能"
 ],
 "목표 이탈": [
  "목표 이탈",
  "New miss",
  "目標から逸脱"
 ],
 "연속 미달": [
  "연속 미달",
  "Consecutive misses",
  "連続未達"
 ],
 "측정 확인": [
  "측정 확인",
  "Check reading",
  "測定値を確認"
 ],
 "목표 회복·유지": [
  "목표 회복·유지",
  "Recovered or maintained",
  "目標回復・維持"
 ],
 "초 ·": [
  "초 ·",
  "s ·",
  "秒 ·"
 ],
 "C50 제한 없음": [
  "C50 제한 없음",
  "No C50 limit",
  "C50 制限なし"
 ],
 "경계": [
  "경계",
  "Borderline",
  "境界"
 ],
 "적합도 보류": [
  "적합도 보류",
  "Poor fit",
  "適合度不足で保留"
 ],
 "목표 이내": [
  "목표 이내",
  "Meets target",
  "目標内"
 ],
 "점검 기준 해제": [
  "점검 기준 해제",
  "Unpin priorities",
  "点検基準の固定を解除"
 ],
 "미도달 포함": [
  "미도달 포함",
  "Includes an unreached level",
  "未到達を含む"
 ],
 "순위 유지": [
  "순위 유지",
  "· Rank unchanged",
  "位を維持"
 ],
 "순위 →": [
  "순위 →",
  "→",
  "位 →"
 ],
 "순위": [
  "순위",
  "in rank",
  "位"
 ],
 "분류 유지": [
  "분류 유지",
  "Same category",
  "分類に変更なし"
 ],
 "고정": [
  "고정",
  "Pinned",
  "固定"
 ],
 "분류 변경": [
  "분류 변경",
  "Category changes",
  "分類変更"
 ],
 "구간 · 순위 변경": [
  "구간 · 순위 변경",
  "segments · Rank changes",
  "区間 · 順位変更"
 ],
 "구간": [
  "구간",
  "segments",
  "区間"
 ],
 "0보다 큰 목표 시간을 초 단위로 입력하세요.": [
  "0보다 큰 목표 시간을 초 단위로 입력하세요.",
  "Enter a target time greater than zero in seconds.",
  "目標時間を秒単位で、0 より大きい値で入力してください。"
 ],
 "C50 하한을 숫자로 입력하거나 비워 두세요.": [
  "C50 하한을 숫자로 입력하거나 비워 두세요.",
  "Enter a number for minimum C50 or leave it blank.",
  "C50 の下限を数値で入力するか、空欄にしてください。"
 ],
 "초과": [
  "초과",
  "Over limit",
  "超過"
 ],
 "C50 미달": [
  "C50 미달",
  "Low C50",
  "C50 未達"
 ],
 "미달": [
  "미달",
  "Below target",
  "未達"
 ],
 "충족": [
  "충족",
  "Met",
  "達成"
 ],
 "T20 재검토 · 초과량 보류": [
  "T20 재검토 · 초과량 보류",
  "Review T20 · Excess withheld",
  "T20 を再確認 · 超過量は保留"
 ],
 "T20 상단": [
  "T20 상단",
  "Upper T20 estimate",
  "T20 推定上限"
 ],
 "초 초과": [
  "초 초과",
  "s over limit",
  "秒超過"
 ],
 "dB 부족": [
  "dB 부족",
  "dB short",
  "dB 不足"
 ],
 "T20만 적용": [
  "T20만 적용",
  "T20 alone",
  "T20 のみ"
 ],
 "곳 · C50만 적용": [
  "곳 · C50만 적용",
  "positions · C50 alone",
  "地点 · C50 のみ"
 ],
 "C50 하한만 미달": [
  "C50 하한만 미달",
  "Only C50 below minimum",
  "C50 下限のみ未達"
 ],
 "T20만 경계·초과": [
  "T20만 경계·초과",
  "Only T20 borderline or over",
  "T20 のみ境界または超過"
 ],
 "두 조건 모두 미충족": [
  "두 조건 모두 미충족",
  "Miss both targets",
  "両条件とも未達"
 ],
 "동일한": [
  "동일한",
  "Same set of",
  "共通の"
 ],
 "곳 기준 (적합도 보류": [
  "곳 기준 (적합도 보류",
  "positions (poor fits excluded:",
  "地点を比較（適合度不足で"
 ],
 "곳 제외) ·": [
  "곳 제외) ·",
  "positions) ·",
  "地点除外）·"
 ],
 "전부 두 조건 충족": [
  "전부 두 조건 충족",
  "All meet both targets",
  "全地点で両条件を達成"
 ],
 "비교 가능한 위치 없음": [
  "비교 가능한 위치 없음",
  "No comparable positions",
  "比較可能な地点なし"
 ],
 "두 조건 충족": [
  "두 조건 충족",
  "Meet both targets",
  "両条件を達成"
 ],
 "· 범위와 보류 사유를 확인하세요.": [
  "· 범위와 보류 사유를 확인하세요.",
  "· Review the ranges and reasons for withholding.",
  "· 推定範囲と保留理由を確認してください。"
 ],
 "인접 위치에서 두 지점 모두 도달한 단계의 시간 차이를 절댓값으로 비교합니다. 미도달 전환은 순위에서 제외합니다. 선택하면 재생을 멈추고 두 위치를 비교합니다.": [
  "인접 위치에서 두 지점 모두 도달한 단계의 시간 차이를 절댓값으로 비교합니다. 미도달 전환은 순위에서 제외합니다. 선택하면 재생을 멈추고 두 위치를 비교합니다.",
  "The ranking uses the absolute change in crossing time between adjacent positions, only for levels reached at both. Selecting a pair pauses playback and compares the two positions.",
  "隣り合う両地点で到達したレベルについて、到達時間の差の絶対値を比較します。片方が未到達の区間は順位から除きます。選択すると再生が止まり、2地点を比較できます。"
 ],
 "피크 후 각 기준 이하로 처음 내려간 저장 시점(ms)입니다. 양수는 현재 위치가 더 늦다는 뜻입니다. 2.5 ms 간격으로 비교하며 500 ms 이내 미도달 시 차이를 계산하지 않습니다. T20 회귀와 별개입니다.": [
  "피크 후 각 기준 이하로 처음 내려간 저장 시점(ms)입니다. 양수는 현재 위치가 더 늦다는 뜻입니다. 2.5 ms 간격으로 비교하며 500 ms 이내 미도달 시 차이를 계산하지 않습니다. T20 회귀와 별개입니다.",
  "Each time is the first recorded sample at or below the threshold after the peak (ms). A positive difference means the current position reached it later. Samples are 2.5 ms apart. No difference is shown if either position fails to reach the threshold within 500 ms. This comparison is independent of the T20 fit.",
  "ピーク後に各レベル以下になった最初の記録時刻（ms）です。差が正なら現在位置のほうが遅く到達しています。2.5 ms 間隔で比較し、どちらかが 500 ms 以内に到達しない場合、差は算出しません。T20 の回帰分析とは独立した比較です。"
 ],
 "사용 불가 위치를 누르고 다시 눌러 복구하세요. 저장된 음향 조건을 유지한 가정이며 실제 장비 상태와 무관합니다. 다른 집계는 장애 전 기준입니다.": [
  "사용 불가 위치를 누르고 다시 눌러 복구하세요. 저장된 음향 조건을 유지한 가정이며 실제 장비 상태와 무관합니다. 다른 집계는 장애 전 기준입니다.",
  "Tap a position to mark it unavailable. Tap again to restore it. The simulation keeps the recorded acoustic conditions unchanged and does not reflect actual equipment status. Other totals use the pre-outage baseline.",
  "地点をタップすると使用不可になり、もう一度タップすると復旧します。記録された音響条件が変わらないと仮定したシミュレーションで、実際の機器状態とは無関係です。他の集計は障害前の状態に基づきます。"
 ],
 "회의실에서 복도 방향으로 목표 이탈, 연속 미달, 적합도 보류·경계, 그 외 순입니다. 같은 등급은 −20 dB 도달 시간 차이의 절댓값 순입니다. 모의 장애는 제외합니다.": [
  "회의실에서 복도 방향으로 목표 이탈, 연속 미달, 적합도 보류·경계, 그 외 순입니다. 같은 등급은 −20 dB 도달 시간 차이의 절댓값 순입니다. 모의 장애는 제외합니다.",
  "From the meeting room toward the hallway, priority goes to a newly missed target, consecutive misses, borderline or withheld fits, then other cases. Within each group, larger absolute changes in time to −20 dB come first. Simulated outages are ignored.",
  "会議室から廊下に向かって、新たな目標未達、連続未達、適合度不足による保留・境界、その他の順に点検します。同じ区分では −20 dB 到達時間の差の絶対値が大きい順です。模擬障害は考慮しません。"
 ],
 "구간별 추정 범위 전체가 상한 이하이면 목표 이내, 일부만 넘으면 경계입니다. R²가 0.98 미만이면 보류합니다. C50 하한을 입력하면 저장값이 하한 이상인 위치만 후보로 셉니다. 비우면 잔향 시간만 비교합니다. 위치를 눌러 곡선을 확인하세요. 초과량은 T20 추정 범위 상단과 상한의 차이입니다. 부족량은 C50 하한과 저장값의 차이입니다. 목표와의 차이이며 시공 효과나 인증 기준이 아닙니다.": [
  "구간별 추정 범위 전체가 상한 이하이면 목표 이내, 일부만 넘으면 경계입니다. R²가 0.98 미만이면 보류합니다. C50 하한을 입력하면 저장값이 하한 이상인 위치만 후보로 셉니다. 비우면 잔향 시간만 비교합니다. 위치를 눌러 곡선을 확인하세요. 초과량은 T20 추정 범위 상단과 상한의 차이입니다. 부족량은 C50 하한과 저장값의 차이입니다. 목표와의 차이이며 시공 효과나 인증 기준이 아닙니다.",
  "A position meets the target if its entire estimated range is at or below the limit. A range that straddles the limit is borderline. Fits with R² below 0.98 are withheld. Enter a C50 minimum to count only readings at or above it, or leave it blank to compare decay times alone. Tap a position to view its curve. T20 excess is the upper estimate minus the limit. C50 shortfall is the minimum minus the recorded value. These gaps describe your targets, not construction outcomes or certification criteria.",
  "推定範囲全体が上限以下なら目標内、一部が上限を超えれば境界とします。R² が 0.98 未満の場合は保留です。C50 の下限を入力すると、その値以上の地点だけを候補に含めます。空欄なら残響時間のみを比較します。地点をタップすると曲線を確認できます。超過量は T20 推定範囲の上端と上限の差、不足量は C50 の下限と記録値の差です。いずれも目標との差であり、施工効果や認証基準を示すものではありません。"
 ],
 "각 위치의 피크 이후 총에너지를 100%로 놓고 비교합니다. 차이는 현재 − 기준(%p)입니다. 절대 음량이나 반사면 등 물리적인 원인은 알 수 없습니다.": [
  "각 위치의 피크 이후 총에너지를 100%로 놓고 비교합니다. 차이는 현재 − 기준(%p)입니다. 절대 음량이나 반사면 등 물리적인 원인은 알 수 없습니다.",
  "Total energy after the peak is normalized to 100% at each position. Differences are current minus reference in percentage points. These shares cannot establish absolute loudness or identify physical causes such as reflecting surfaces.",
  "各地点でピーク後の総エネルギーを 100% とします。差は現在位置から基準位置を引いた値（パーセントポイント）です。絶対的な音量や反射面などの物理的な原因は特定できません。"
 ],
 "회의실 음원과 마이크 사이에 시야가 확보된 경로에서 101개 지점 중 5개를 추출했습니다. 재생 간격은 2초로 실제 이동 시간이 아닙니다. 48 kHz WAV 첫 채널의 최대 절댓값부터 제곱 신호를 역적분했습니다. 그래프는 2.5 ms 간격, 세로 눈금은 위부터 0, −15, −30, −45, −60 dB입니다. T20은 −5~−25 dB 회귀로 60 dB 감쇠 시간을 추정합니다. R²는 같은 구간의 선형 적합도입니다. 이 데모는 R²가 0.98 미만이면 T20과 기준 차이 표시를 보류합니다. 이 기준은 시연용입니다. 구간 민감도는 기본 구간과 −5~−20, −10~−25 dB에서 각각 외삽한 잔향 시간의 최솟값과 최댓값입니다. 위치별 변동폭은 세 추정값의 최댓값과 최솟값 차이를 기본 T20으로 나눈 백분율입니다. 막대는 다섯 위치 중 가장 큰 변동폭을 기준으로 비교합니다. 통과 여부는 R²만으로 정하며 변동폭은 구간 선택에 얼마나 민감한지 보여줍니다. 반복 측정 신뢰구간이나 절대 오차가 아닙니다. C50은 피크 후 첫 50 ms와 이후 에너지의 비입니다. 재생 전 C50에서 역산한 50 ms 잔류 에너지와 감쇠 곡선을 대조합니다. 두 값의 저장 반올림 오차를 합해 0.001 dB까지 허용합니다. C50 차이는 반올림 전 현재 값에서 기준 값을 뺀 것입니다. 양수는 기준보다 초기 에너지 비중이 높다는 뜻입니다. T20 회귀와 독립적으로 계산하며 실제 말소리 이해도를 직접 측정하지 않습니다. 잡음 보정과 대역 필터를 적용하지 않은 자체 분석이며 공인 측정값이 아닙니다.": [
  "회의실 음원과 마이크 사이에 시야가 확보된 경로에서 101개 지점 중 5개를 추출했습니다. 재생 간격은 2초로 실제 이동 시간이 아닙니다. 48 kHz WAV 첫 채널의 최대 절댓값부터 제곱 신호를 역적분했습니다. 그래프는 2.5 ms 간격, 세로 눈금은 위부터 0, −15, −30, −45, −60 dB입니다. T20은 −5~−25 dB 회귀로 60 dB 감쇠 시간을 추정합니다. R²는 같은 구간의 선형 적합도입니다. 이 데모는 R²가 0.98 미만이면 T20과 기준 차이 표시를 보류합니다. 이 기준은 시연용입니다. 구간 민감도는 기본 구간과 −5~−20, −10~−25 dB에서 각각 외삽한 잔향 시간의 최솟값과 최댓값입니다. 위치별 변동폭은 세 추정값의 최댓값과 최솟값 차이를 기본 T20으로 나눈 백분율입니다. 막대는 다섯 위치 중 가장 큰 변동폭을 기준으로 비교합니다. 통과 여부는 R²만으로 정하며 변동폭은 구간 선택에 얼마나 민감한지 보여줍니다. 반복 측정 신뢰구간이나 절대 오차가 아닙니다. C50은 피크 후 첫 50 ms와 이후 에너지의 비입니다. 재생 전 C50에서 역산한 50 ms 잔류 에너지와 감쇠 곡선을 대조합니다. 두 값의 저장 반올림 오차를 합해 0.001 dB까지 허용합니다. C50 차이는 반올림 전 현재 값에서 기준 값을 뺀 것입니다. 양수는 기준보다 초기 에너지 비중이 높다는 뜻입니다. T20 회귀와 독립적으로 계산하며 실제 말소리 이해도를 직접 측정하지 않습니다. 잡음 보정과 대역 필터를 적용하지 않은 자체 분석이며 공인 측정값이 아닙니다.",
  "Five of 101 positions were selected along a path with a clear line of sight between the source in the meeting room and the microphone. Playback advances every two seconds, independently of actual travel time. We integrated the squared signal backwards from the end of the first channel of the 48 kHz WAV file to its absolute peak. The graph samples the decay every 2.5 ms. From top to bottom, the scale reads 0, −15, −30, −45 and −60 dB. T20 estimates the time for a 60 dB decay by fitting a line from −5 to −25 dB. R² measures the fit over that interval. This demo withholds T20 and its difference from the reference when R² is below 0.98. This is an illustrative threshold. The sensitivity range spans the minimum and maximum decay times extrapolated from the default interval and two alternatives, −5 to −20 and −10 to −25 dB. The spread at each position is the difference between the highest and lowest of the three estimates divided by the default T20, expressed as a percentage. Bars are scaled to the largest spread across the five positions. Only R² determines whether the fit passes. The spread shows sensitivity to the fitting interval. It is neither a confidence interval from repeated measurements nor an absolute error. C50 compares energy in the first 50 ms after the peak with the remaining energy. Before playback we compare the residual energy level at 50 ms derived from C50 with the decay curve. The combined rounding tolerance is 0.001 dB. C50 differences subtract the reference from the current value before rounding. A positive difference indicates a higher share of early energy. This calculation is independent of the T20 fit and does not directly measure speech intelligibility. These are our own estimates without noise correction or band filtering, not certified measurements.",
  "会議室の音源とマイクの間に遮蔽物がない経路で測定した 101 地点のうち、5 地点を抽出しました。再生は 2 秒間隔で、実際の移動時間とは異なります。48 kHz の WAV ファイルの第 1 チャンネルを使い、信号の二乗を末尾から絶対値が最大となる時点まで逆積分しました。グラフの時間間隔は 2.5 ms で、縦軸は上から 0、−15、−30、−45、−60 dB です。T20 は −5～−25 dB の区間を直線近似し、60 dB 減衰するまでの時間を推定します。R² は同じ区間の適合度です。このデモでは R² が 0.98 未満の場合、T20 と基準との差の表示を保留します。これはデモ用の基準です。近似区間による幅は、標準区間と −5～−20、−10～−25 dB の各区間から外挿した残響時間の最小値から最大値までを示します。各地点の変動幅は、3 つの推定値の最大値と最小値の差を標準 T20 で割り、百分率で表したものです。棒の長さは 5 地点の最大変動幅を基準とします。合否は R² だけで判定します。変動幅は近似区間の選び方による影響を示し、繰り返し測定の信頼区間や絶対誤差ではありません。C50 はピーク後の最初の 50 ms とそれ以降のエネルギーの比です。再生前に C50 から逆算した 50 ms 時点の残留エネルギーと減衰曲線を照合します。両方の保存時の丸め誤差を合わせて 0.001 dB まで許容します。C50 の差は丸める前の現在値から基準値を引いた値です。正の値は基準より初期エネルギーの比率が高いことを示します。T20 の回帰分析とは独立に算出し、話し声の聞き取りやすさを直接測るものではありません。雑音補正や帯域フィルターを適用していない独自の分析であり、公認の測定値ではありません。"
 ],
 "A dataset of measured room impulse responses for the transition between coupled rooms": [
  "연결된 두 공간 사이의 이동 경로에서 측정한 실내 임펄스 응답 데이터셋",
  "A dataset of measured room impulse responses for the transition between coupled rooms",
  "連結した室間の移動に伴う室内インパルス応答の実測データセット"
 ],
 "┄": [
  "┄",
  "┄",
  "┄"
 ],
 "0 m": [
  "0 m",
  "0 m",
  "0 m"
 ],
 "0 ms": [
  "0 ms",
  "0 ms",
  "0 ms"
 ],
 "250 ms": [
  "250 ms",
  "250 ms",
  "250 ms"
 ],
 "500 ms": [
  "500 ms",
  "500 ms",
  "500 ms"
 ],
 "Thomas McKenzie, Sebastian Schlecht, Ville Pulkki (2021) ·": [
  "Thomas McKenzie, Sebastian Schlecht, Ville Pulkki (2021) ·",
  "Thomas McKenzie, Sebastian Schlecht, Ville Pulkki (2021) ·",
  "Thomas McKenzie, Sebastian Schlecht, Ville Pulkki (2021) ·"
 ],
 "·": [
  "·",
  "·",
  "·"
 ],
 "CC BY 4.0": [
  "CC BY 4.0",
  "CC BY 4.0",
  "CC BY 4.0"
 ],
 "50–100 ms": [
  "50–100 ms",
  "50–100 ms",
  "50–100 ms"
 ],
 "0–50 ms": [
  "0–50 ms",
  "0–50 ms",
  "0–50 ms"
 ],
 "-10 dB": [
  "-10 dB",
  "-10 dB",
  "-10 dB"
 ],
 "-20 dB": [
  "-20 dB",
  "-20 dB",
  "-20 dB"
 ],
 "-30 dB": [
  "-30 dB",
  "-30 dB",
  "-30 dB"
 ],
 "-20 dB · 최대 변화 +100 ms · 2.5 → 3.75 m": [
  "-20 dB · 최대 변화 +100 ms · 2.5 → 3.75 m",
  "-20 dB · Largest change +100 ms · 2.5 → 3.75 m",
  "-20 dB · 最大の変化 +100 ms · 2.5 → 3.75 m"
 ],
 "-30 dB · 도달 → 미도달 · 2.5 → 3.75 m": [
  "-30 dB · 도달 → 미도달 · 2.5 → 3.75 m",
  "-30 dB · Reached → Not reached · 2.5 → 3.75 m",
  "-30 dB · 到達 → 未到達 · 2.5 → 3.75 m"
 ],
 "7.8 dB": [
  "7.8 dB",
  "7.8 dB",
  "7.8 dB"
 ],
 "기준 0 m": [
  "기준 0 m",
  "Reference 0 m",
  "基準 0 m"
 ],
 "현재 0 m": [
  "현재 0 m",
  "Current 0 m",
  "現在 0 m"
 ],
 "저장본 정지 · 1 / 5": [
  "저장본 정지 · 1 / 5",
  "Stopped · 1 / 5",
  "再生停止中 · 1 / 5"
 ],
 "저장본 재생 · 1 / 5": [
  "저장본 재생 · 1 / 5",
  "Playing back · 1 / 5",
  "記録を再生中 · 1 / 5"
 ],
 "R² 0.9900 · 선형 적합 −5 ~ −25 dB": [
  "R² 0.9900 · 선형 적합 −5 ~ −25 dB",
  "R² 0.9900 · Linear fit −5 to −25 dB",
  "R² 0.9900 · 直線近似 −5～−25 dB"
 ],
 "구간 민감도 0.603 – 0.726 s · 신뢰구간 아님": [
  "구간 민감도 0.603 – 0.726 s · 신뢰구간 아님",
  "Fit-window range 0.603 – 0.726 s · Not a confidence interval",
  "近似区間による幅 0.603 – 0.726 s · 信頼区間ではありません"
 ],
 "0 m, R² 0.9900, 변동폭 18.0%, 통과": [
  "0 m, R² 0.9900, 변동폭 18.0%, 통과",
  "0 m, R² 0.9900, spread 18.0%, Pass",
  "0 m、R² 0.9900、変動幅 18.0%、合格"
 ],
 "C50 7.799 dB · 미달": [
  "C50 7.799 dB · 미달",
  "C50 7.799 dB · Below target",
  "C50 7.799 dB · 未達"
 ],
 "C50 7.799 dB · 충족": [
  "C50 7.799 dB · 충족",
  "C50 7.799 dB · Met",
  "C50 7.799 dB · 達成"
 ],
 "기준 0 m → 현재 0 m · 단위 ms": [
  "기준 0 m → 현재 0 m · 단위 ms",
  "Reference 0 m → Current 0 m · Times in ms",
  "基準 0 m → 現在 0 m · 単位 ms"
 ],
 "100 ms 감쇠 -13.7 dB · 현재 위치가 비교 기준": [
  "100 ms 감쇠 -13.7 dB · 현재 위치가 비교 기준",
  "Decay at 100 ms -13.7 dB · Current position is the reference",
  "100 ms 時点の減衰 -13.7 dB · 現在地が比較基準です"
 ],
 "기준 1.25 m → 현재 0 m · 단위 ms": [
  "기준 1.25 m → 현재 0 m · 단위 ms",
  "Reference 1.25 m → Current 0 m · Times in ms",
  "基準 1.25 m → 現在 0 m · 単位 ms"
 ],
 "100 ms 감쇠 -13.7 dB · 기준 대비 T20 -0.076 s": [
  "100 ms 감쇠 -13.7 dB · 기준 대비 T20 -0.076 s",
  "Decay at 100 ms -13.7 dB · T20 difference -0.076 s",
  "100 ms 時点の減衰 -13.7 dB · T20 の基準との差 -0.076 s"
 ],
 "C50 차이 +1.1 dB · 초기음 비중 증가": [
  "C50 차이 +1.1 dB · 초기음 비중 증가",
  "C50 difference +1.1 dB · Higher early energy share",
  "C50 の差 +1.1 dB · 初期音の比率が上昇"
 ],
 "후기음 중 최대 변화 · 50–100 ms 1.7%p 감소 / 100 ms 이후 1.7%p 감소": [
  "후기음 중 최대 변화 · 50–100 ms 1.7%p 감소 / 100 ms 이후 1.7%p 감소",
  "Largest late energy change · 50–100 ms 1.7 pp decrease / After 100 ms 1.7 pp decrease",
  "後期音の最大変化 · 50–100 ms 1.7ポイント減少 / 100 ms 以降 1.7ポイント減少"
 ],
 "기준 2.5 m → 현재 0 m · 단위 ms": [
  "기준 2.5 m → 현재 0 m · 단위 ms",
  "Reference 2.5 m → Current 0 m · Times in ms",
  "基準 2.5 m → 現在 0 m · 単位 ms"
 ],
 "100 ms 감쇠 -13.7 dB · 기준 위치 적합도 낮음 · T20 보류": [
  "100 ms 감쇠 -13.7 dB · 기준 위치 적합도 낮음 · T20 보류",
  "Decay at 100 ms -13.7 dB · Poor reference fit · T20 withheld",
  "100 ms 時点の減衰 -13.7 dB · 基準位置の適合度が低いため T20 を保留"
 ],
 "C50 차이 +2.3 dB · 초기음 비중 증가": [
  "C50 차이 +2.3 dB · 초기음 비중 증가",
  "C50 difference +2.3 dB · Higher early energy share",
  "C50 の差 +2.3 dB · 初期音の比率が上昇"
 ],
 "후기음 중 최대 변화 · 50–100 ms 4.3%p 감소": [
  "후기음 중 최대 변화 · 50–100 ms 4.3%p 감소",
  "Largest late energy change · 50–100 ms 4.3 pp decrease",
  "後期音の最大変化 · 50–100 ms 4.3ポイント減少"
 ],
 "기준 3.75 m → 현재 0 m · 단위 ms": [
  "기준 3.75 m → 현재 0 m · 단위 ms",
  "Reference 3.75 m → Current 0 m · Times in ms",
  "基準 3.75 m → 現在 0 m · 単位 ms"
 ],
 "100 ms 감쇠 -13.7 dB · 기준 대비 T20 -0.616 s": [
  "100 ms 감쇠 -13.7 dB · 기준 대비 T20 -0.616 s",
  "Decay at 100 ms -13.7 dB · T20 difference -0.616 s",
  "100 ms 時点の減衰 -13.7 dB · T20 の基準との差 -0.616 s"
 ],
 "C50 차이 +3.9 dB · 초기음 비중 증가": [
  "C50 차이 +3.9 dB · 초기음 비중 증가",
  "C50 difference +3.9 dB · Higher early energy share",
  "C50 の差 +3.9 dB · 初期音の比率が上昇"
 ],
 "후기음 중 최대 변화 · 100 ms 이후 8.6%p 감소": [
  "후기음 중 최대 변화 · 100 ms 이후 8.6%p 감소",
  "Largest late energy change · After 100 ms 8.6 pp decrease",
  "後期音の最大変化 · 100 ms 以降 8.6ポイント減少"
 ],
 "기준 5 m → 현재 0 m · 단위 ms": [
  "기준 5 m → 현재 0 m · 단위 ms",
  "Reference 5 m → Current 0 m · Times in ms",
  "基準 5 m → 現在 0 m · 単位 ms"
 ],
 "100 ms 감쇠 -13.7 dB · 기준 대비 T20 -0.568 s": [
  "100 ms 감쇠 -13.7 dB · 기준 대비 T20 -0.568 s",
  "Decay at 100 ms -13.7 dB · T20 difference -0.568 s",
  "100 ms 時点の減衰 -13.7 dB · T20 の基準との差 -0.568 s"
 ],
 "C50 차이 +1.8 dB · 초기음 비중 증가": [
  "C50 차이 +1.8 dB · 초기음 비중 증가",
  "C50 difference +1.8 dB · Higher early energy share",
  "C50 の差 +1.8 dB · 初期音の比率が上昇"
 ],
 "후기음 중 최대 변화 · 100 ms 이후 5.0%p 감소": [
  "후기음 중 최대 변화 · 100 ms 이후 5.0%p 감소",
  "Largest late energy change · After 100 ms 5.0 pp decrease",
  "後期音の最大変化 · 100 ms 以降 5.0ポイント減少"
 ],
 "1.25 m": [
  "1.25 m",
  "1.25 m",
  "1.25 m"
 ],
 "6.7 dB": [
  "6.7 dB",
  "6.7 dB",
  "6.7 dB"
 ],
 "기준 1.25 m": [
  "기준 1.25 m",
  "Reference 1.25 m",
  "基準 1.25 m"
 ],
 "현재 1.25 m": [
  "현재 1.25 m",
  "Current 1.25 m",
  "現在 1.25 m"
 ],
 "저장본 정지 · 2 / 5": [
  "저장본 정지 · 2 / 5",
  "Stopped · 2 / 5",
  "再生停止中 · 2 / 5"
 ],
 "저장본 재생 · 2 / 5": [
  "저장본 재생 · 2 / 5",
  "Playing back · 2 / 5",
  "記録を再生中 · 2 / 5"
 ],
 "R² 0.9899 · 선형 적합 −5 ~ −25 dB": [
  "R² 0.9899 · 선형 적합 −5 ~ −25 dB",
  "R² 0.9899 · Linear fit −5 to −25 dB",
  "R² 0.9899 · 直線近似 −5～−25 dB"
 ],
 "구간 민감도 0.672 – 0.807 s · 신뢰구간 아님": [
  "구간 민감도 0.672 – 0.807 s · 신뢰구간 아님",
  "Fit-window range 0.672 – 0.807 s · Not a confidence interval",
  "近似区間による幅 0.672 – 0.807 s · 信頼区間ではありません"
 ],
 "1.25 m, R² 0.9899, 변동폭 17.7%, 통과": [
  "1.25 m, R² 0.9899, 변동폭 17.7%, 통과",
  "1.25 m, R² 0.9899, spread 17.7%, Pass",
  "1.25 m、R² 0.9899、変動幅 17.7%、合格"
 ],
 "C50 6.688 dB · 미달": [
  "C50 6.688 dB · 미달",
  "C50 6.688 dB · Below target",
  "C50 6.688 dB · 未達"
 ],
 "C50 6.688 dB · 충족": [
  "C50 6.688 dB · 충족",
  "C50 6.688 dB · Met",
  "C50 6.688 dB · 達成"
 ],
 "기준 0 m → 현재 1.25 m · 단위 ms": [
  "기준 0 m → 현재 1.25 m · 단위 ms",
  "Reference 0 m → Current 1.25 m · Times in ms",
  "基準 0 m → 現在 1.25 m · 単位 ms"
 ],
 "100 ms 감쇠 -12.2 dB · 기준 대비 T20 +0.076 s": [
  "100 ms 감쇠 -12.2 dB · 기준 대비 T20 +0.076 s",
  "Decay at 100 ms -12.2 dB · T20 difference +0.076 s",
  "100 ms 時点の減衰 -12.2 dB · T20 の基準との差 +0.076 s"
 ],
 "C50 차이 -1.1 dB · 초기음 비중 감소": [
  "C50 차이 -1.1 dB · 초기음 비중 감소",
  "C50 difference -1.1 dB · Lower early energy share",
  "C50 の差 -1.1 dB · 初期音の比率が低下"
 ],
 "후기음 중 최대 변화 · 50–100 ms 1.7%p 증가 / 100 ms 이후 1.7%p 증가": [
  "후기음 중 최대 변화 · 50–100 ms 1.7%p 증가 / 100 ms 이후 1.7%p 증가",
  "Largest late energy change · 50–100 ms 1.7 pp increase / After 100 ms 1.7 pp increase",
  "後期音の最大変化 · 50–100 ms 1.7ポイント増加 / 100 ms 以降 1.7ポイント増加"
 ],
 "기준 1.25 m → 현재 1.25 m · 단위 ms": [
  "기준 1.25 m → 현재 1.25 m · 단위 ms",
  "Reference 1.25 m → Current 1.25 m · Times in ms",
  "基準 1.25 m → 現在 1.25 m · 単位 ms"
 ],
 "100 ms 감쇠 -12.2 dB · 현재 위치가 비교 기준": [
  "100 ms 감쇠 -12.2 dB · 현재 위치가 비교 기준",
  "Decay at 100 ms -12.2 dB · Current position is the reference",
  "100 ms 時点の減衰 -12.2 dB · 現在地が比較基準です"
 ],
 "기준 2.5 m → 현재 1.25 m · 단위 ms": [
  "기준 2.5 m → 현재 1.25 m · 단위 ms",
  "Reference 2.5 m → Current 1.25 m · Times in ms",
  "基準 2.5 m → 現在 1.25 m · 単位 ms"
 ],
 "100 ms 감쇠 -12.2 dB · 기준 위치 적합도 낮음 · T20 보류": [
  "100 ms 감쇠 -12.2 dB · 기준 위치 적합도 낮음 · T20 보류",
  "Decay at 100 ms -12.2 dB · Poor reference fit · T20 withheld",
  "100 ms 時点の減衰 -12.2 dB · 基準位置の適合度が低いため T20 を保留"
 ],
 "C50 차이 +1.2 dB · 초기음 비중 증가": [
  "C50 차이 +1.2 dB · 초기음 비중 증가",
  "C50 difference +1.2 dB · Higher early energy share",
  "C50 の差 +1.2 dB · 初期音の比率が上昇"
 ],
 "후기음 중 최대 변화 · 50–100 ms 2.6%p 감소": [
  "후기음 중 최대 변화 · 50–100 ms 2.6%p 감소",
  "Largest late energy change · 50–100 ms 2.6 pp decrease",
  "後期音の最大変化 · 50–100 ms 2.6ポイント減少"
 ],
 "기준 3.75 m → 현재 1.25 m · 단위 ms": [
  "기준 3.75 m → 현재 1.25 m · 단위 ms",
  "Reference 3.75 m → Current 1.25 m · Times in ms",
  "基準 3.75 m → 現在 1.25 m · 単位 ms"
 ],
 "100 ms 감쇠 -12.2 dB · 기준 대비 T20 -0.540 s": [
  "100 ms 감쇠 -12.2 dB · 기준 대비 T20 -0.540 s",
  "Decay at 100 ms -12.2 dB · T20 difference -0.540 s",
  "100 ms 時点の減衰 -12.2 dB · T20 の基準との差 -0.540 s"
 ],
 "C50 차이 +2.8 dB · 초기음 비중 증가": [
  "C50 차이 +2.8 dB · 초기음 비중 증가",
  "C50 difference +2.8 dB · Higher early energy share",
  "C50 の差 +2.8 dB · 初期音の比率が上昇"
 ],
 "후기음 중 최대 변화 · 100 ms 이후 6.9%p 감소": [
  "후기음 중 최대 변화 · 100 ms 이후 6.9%p 감소",
  "Largest late energy change · After 100 ms 6.9 pp decrease",
  "後期音の最大変化 · 100 ms 以降 6.9ポイント減少"
 ],
 "기준 5 m → 현재 1.25 m · 단위 ms": [
  "기준 5 m → 현재 1.25 m · 단위 ms",
  "Reference 5 m → Current 1.25 m · Times in ms",
  "基準 5 m → 現在 1.25 m · 単位 ms"
 ],
 "100 ms 감쇠 -12.2 dB · 기준 대비 T20 -0.492 s": [
  "100 ms 감쇠 -12.2 dB · 기준 대비 T20 -0.492 s",
  "Decay at 100 ms -12.2 dB · T20 difference -0.492 s",
  "100 ms 時点の減衰 -12.2 dB · T20 の基準との差 -0.492 s"
 ],
 "C50 차이 +0.7 dB · 초기음 비중 증가": [
  "C50 차이 +0.7 dB · 초기음 비중 증가",
  "C50 difference +0.7 dB · Higher early energy share",
  "C50 の差 +0.7 dB · 初期音の比率が上昇"
 ],
 "후기음 중 최대 변화 · 100 ms 이후 3.3%p 감소": [
  "후기음 중 최대 변화 · 100 ms 이후 3.3%p 감소",
  "Largest late energy change · After 100 ms 3.3 pp decrease",
  "後期音の最大変化 · 100 ms 以降 3.3ポイント減少"
 ],
 "2.5 m": [
  "2.5 m",
  "2.5 m",
  "2.5 m"
 ],
 "5.5 dB": [
  "5.5 dB",
  "5.5 dB",
  "5.5 dB"
 ],
 "기준 2.5 m": [
  "기준 2.5 m",
  "Reference 2.5 m",
  "基準 2.5 m"
 ],
 "현재 2.5 m": [
  "현재 2.5 m",
  "Current 2.5 m",
  "現在 2.5 m"
 ],
 "저장본 정지 · 3 / 5": [
  "저장본 정지 · 3 / 5",
  "Stopped · 3 / 5",
  "再生停止中 · 3 / 5"
 ],
 "저장본 재생 · 3 / 5": [
  "저장본 재생 · 3 / 5",
  "Playing back · 3 / 5",
  "記録を再生中 · 3 / 5"
 ],
 "R² 0.9755 · 낮은 적합도 · T20 비교 보류": [
  "R² 0.9755 · 낮은 적합도 · T20 비교 보류",
  "R² 0.9755 · Poor fit · T20 comparison withheld",
  "R² 0.9755 · 適合度が低いため T20 比較を保留"
 ],
 "구간 민감도 0.801 – 1.086 s · 신뢰구간 아님": [
  "구간 민감도 0.801 – 1.086 s · 신뢰구간 아님",
  "Fit-window range 0.801 – 1.086 s · Not a confidence interval",
  "近似区間による幅 0.801 – 1.086 s · 信頼区間ではありません"
 ],
 "2.5 m, R² 0.9755, 변동폭 29.0%, 보류": [
  "2.5 m, R² 0.9755, 변동폭 29.0%, 보류",
  "2.5 m, R² 0.9755, spread 29.0%, Withheld",
  "2.5 m、R² 0.9755、変動幅 29.0%、保留"
 ],
 "C50 5.481 dB · 미달": [
  "C50 5.481 dB · 미달",
  "C50 5.481 dB · Below target",
  "C50 5.481 dB · 未達"
 ],
 "C50 5.481 dB · 충족": [
  "C50 5.481 dB · 충족",
  "C50 5.481 dB · Met",
  "C50 5.481 dB · 達成"
 ],
 "기준 0 m → 현재 2.5 m · 단위 ms": [
  "기준 0 m → 현재 2.5 m · 단위 ms",
  "Reference 0 m → Current 2.5 m · Times in ms",
  "基準 0 m → 現在 2.5 m · 単位 ms"
 ],
 "100 ms 감쇠 -11.1 dB · 현재 위치 적합도 낮음 · T20 보류": [
  "100 ms 감쇠 -11.1 dB · 현재 위치 적합도 낮음 · T20 보류",
  "Decay at 100 ms -11.1 dB · Poor current fit · T20 withheld",
  "100 ms 時点の減衰 -11.1 dB · 現在位置の適合度が低いため T20 を保留"
 ],
 "C50 차이 -2.3 dB · 초기음 비중 감소": [
  "C50 차이 -2.3 dB · 초기음 비중 감소",
  "C50 difference -2.3 dB · Lower early energy share",
  "C50 の差 -2.3 dB · 初期音の比率が低下"
 ],
 "후기음 중 최대 변화 · 50–100 ms 4.3%p 증가": [
  "후기음 중 최대 변화 · 50–100 ms 4.3%p 증가",
  "Largest late energy change · 50–100 ms 4.3 pp increase",
  "後期音の最大変化 · 50–100 ms 4.3ポイント増加"
 ],
 "기준 1.25 m → 현재 2.5 m · 단위 ms": [
  "기준 1.25 m → 현재 2.5 m · 단위 ms",
  "Reference 1.25 m → Current 2.5 m · Times in ms",
  "基準 1.25 m → 現在 2.5 m · 単位 ms"
 ],
 "C50 차이 -1.2 dB · 초기음 비중 감소": [
  "C50 차이 -1.2 dB · 초기음 비중 감소",
  "C50 difference -1.2 dB · Lower early energy share",
  "C50 の差 -1.2 dB · 初期音の比率が低下"
 ],
 "후기음 중 최대 변화 · 50–100 ms 2.6%p 증가": [
  "후기음 중 최대 변화 · 50–100 ms 2.6%p 증가",
  "Largest late energy change · 50–100 ms 2.6 pp increase",
  "後期音の最大変化 · 50–100 ms 2.6ポイント増加"
 ],
 "기준 2.5 m → 현재 2.5 m · 단위 ms": [
  "기준 2.5 m → 현재 2.5 m · 단위 ms",
  "Reference 2.5 m → Current 2.5 m · Times in ms",
  "基準 2.5 m → 現在 2.5 m · 単位 ms"
 ],
 "100 ms 감쇠 -11.1 dB · 기준 위치 적합도 낮음 · T20 보류": [
  "100 ms 감쇠 -11.1 dB · 기준 위치 적합도 낮음 · T20 보류",
  "Decay at 100 ms -11.1 dB · Poor reference fit · T20 withheld",
  "100 ms 時点の減衰 -11.1 dB · 基準位置の適合度が低いため T20 を保留"
 ],
 "기준 3.75 m → 현재 2.5 m · 단위 ms": [
  "기준 3.75 m → 현재 2.5 m · 단위 ms",
  "Reference 3.75 m → Current 2.5 m · Times in ms",
  "基準 3.75 m → 現在 2.5 m · 単位 ms"
 ],
 "C50 차이 +1.6 dB · 초기음 비중 증가": [
  "C50 차이 +1.6 dB · 초기음 비중 증가",
  "C50 difference +1.6 dB · Higher early energy share",
  "C50 の差 +1.6 dB · 初期音の比率が上昇"
 ],
 "후기음 중 최대 변화 · 100 ms 이후 5.1%p 감소": [
  "후기음 중 최대 변화 · 100 ms 이후 5.1%p 감소",
  "Largest late energy change · After 100 ms 5.1 pp decrease",
  "後期音の最大変化 · 100 ms 以降 5.1ポイント減少"
 ],
 "기준 5 m → 현재 2.5 m · 단위 ms": [
  "기준 5 m → 현재 2.5 m · 단위 ms",
  "Reference 5 m → Current 2.5 m · Times in ms",
  "基準 5 m → 現在 2.5 m · 単位 ms"
 ],
 "C50 차이 -0.5 dB · 초기음 비중 감소": [
  "C50 차이 -0.5 dB · 초기음 비중 감소",
  "C50 difference -0.5 dB · Lower early energy share",
  "C50 の差 -0.5 dB · 初期音の比率が低下"
 ],
 "후기음 중 최대 변화 · 50–100 ms 3.4%p 증가": [
  "후기음 중 최대 변화 · 50–100 ms 3.4%p 증가",
  "Largest late energy change · 50–100 ms 3.4 pp increase",
  "後期音の最大変化 · 50–100 ms 3.4ポイント増加"
 ],
 "3.75 m": [
  "3.75 m",
  "3.75 m",
  "3.75 m"
 ],
 "3.9 dB": [
  "3.9 dB",
  "3.9 dB",
  "3.9 dB"
 ],
 "기준 3.75 m": [
  "기준 3.75 m",
  "Reference 3.75 m",
  "基準 3.75 m"
 ],
 "현재 3.75 m": [
  "현재 3.75 m",
  "Current 3.75 m",
  "現在 3.75 m"
 ],
 "저장본 정지 · 4 / 5": [
  "저장본 정지 · 4 / 5",
  "Stopped · 4 / 5",
  "再生停止中 · 4 / 5"
 ],
 "저장본 재생 · 4 / 5": [
  "저장본 재생 · 4 / 5",
  "Playing back · 4 / 5",
  "記録を再生中 · 4 / 5"
 ],
 "R² 0.9924 · 선형 적합 −5 ~ −25 dB": [
  "R² 0.9924 · 선형 적합 −5 ~ −25 dB",
  "R² 0.9924 · Linear fit −5 to −25 dB",
  "R² 0.9924 · 直線近似 −5～−25 dB"
 ],
 "구간 민감도 1.191 – 1.387 s · 신뢰구간 아님": [
  "구간 민감도 1.191 – 1.387 s · 신뢰구간 아님",
  "Fit-window range 1.191 – 1.387 s · Not a confidence interval",
  "近似区間による幅 1.191 – 1.387 s · 信頼区間ではありません"
 ],
 "3.75 m, R² 0.9924, 변동폭 15.1%, 통과": [
  "3.75 m, R² 0.9924, 변동폭 15.1%, 통과",
  "3.75 m, R² 0.9924, spread 15.1%, Pass",
  "3.75 m、R² 0.9924、変動幅 15.1%、合格"
 ],
 "C50 3.897 dB · 미달": [
  "C50 3.897 dB · 미달",
  "C50 3.897 dB · Below target",
  "C50 3.897 dB · 未達"
 ],
 "C50 3.897 dB · 충족": [
  "C50 3.897 dB · 충족",
  "C50 3.897 dB · Met",
  "C50 3.897 dB · 達成"
 ],
 "기준 0 m → 현재 3.75 m · 단위 ms": [
  "기준 0 m → 현재 3.75 m · 단위 ms",
  "Reference 0 m → Current 3.75 m · Times in ms",
  "基準 0 m → 現在 3.75 m · 単位 ms"
 ],
 "100 ms 감쇠 -8.9 dB · 기준 대비 T20 +0.616 s": [
  "100 ms 감쇠 -8.9 dB · 기준 대비 T20 +0.616 s",
  "Decay at 100 ms -8.9 dB · T20 difference +0.616 s",
  "100 ms 時点の減衰 -8.9 dB · T20 の基準との差 +0.616 s"
 ],
 "C50 차이 -3.9 dB · 초기음 비중 감소": [
  "C50 차이 -3.9 dB · 초기음 비중 감소",
  "C50 difference -3.9 dB · Lower early energy share",
  "C50 の差 -3.9 dB · 初期音の比率が低下"
 ],
 "후기음 중 최대 변화 · 100 ms 이후 8.6%p 증가": [
  "후기음 중 최대 변화 · 100 ms 이후 8.6%p 증가",
  "Largest late energy change · After 100 ms 8.6 pp increase",
  "後期音の最大変化 · 100 ms 以降 8.6ポイント増加"
 ],
 "기준 1.25 m → 현재 3.75 m · 단위 ms": [
  "기준 1.25 m → 현재 3.75 m · 단위 ms",
  "Reference 1.25 m → Current 3.75 m · Times in ms",
  "基準 1.25 m → 現在 3.75 m · 単位 ms"
 ],
 "100 ms 감쇠 -8.9 dB · 기준 대비 T20 +0.540 s": [
  "100 ms 감쇠 -8.9 dB · 기준 대비 T20 +0.540 s",
  "Decay at 100 ms -8.9 dB · T20 difference +0.540 s",
  "100 ms 時点の減衰 -8.9 dB · T20 の基準との差 +0.540 s"
 ],
 "C50 차이 -2.8 dB · 초기음 비중 감소": [
  "C50 차이 -2.8 dB · 초기음 비중 감소",
  "C50 difference -2.8 dB · Lower early energy share",
  "C50 の差 -2.8 dB · 初期音の比率が低下"
 ],
 "후기음 중 최대 변화 · 100 ms 이후 6.9%p 증가": [
  "후기음 중 최대 변화 · 100 ms 이후 6.9%p 증가",
  "Largest late energy change · After 100 ms 6.9 pp increase",
  "後期音の最大変化 · 100 ms 以降 6.9ポイント増加"
 ],
 "기준 2.5 m → 현재 3.75 m · 단위 ms": [
  "기준 2.5 m → 현재 3.75 m · 단위 ms",
  "Reference 2.5 m → Current 3.75 m · Times in ms",
  "基準 2.5 m → 現在 3.75 m · 単位 ms"
 ],
 "100 ms 감쇠 -8.9 dB · 기준 위치 적합도 낮음 · T20 보류": [
  "100 ms 감쇠 -8.9 dB · 기준 위치 적합도 낮음 · T20 보류",
  "Decay at 100 ms -8.9 dB · Poor reference fit · T20 withheld",
  "100 ms 時点の減衰 -8.9 dB · 基準位置の適合度が低いため T20 を保留"
 ],
 "C50 차이 -1.6 dB · 초기음 비중 감소": [
  "C50 차이 -1.6 dB · 초기음 비중 감소",
  "C50 difference -1.6 dB · Lower early energy share",
  "C50 の差 -1.6 dB · 初期音の比率が低下"
 ],
 "후기음 중 최대 변화 · 100 ms 이후 5.1%p 증가": [
  "후기음 중 최대 변화 · 100 ms 이후 5.1%p 증가",
  "Largest late energy change · After 100 ms 5.1 pp increase",
  "後期音の最大変化 · 100 ms 以降 5.1ポイント増加"
 ],
 "기준 3.75 m → 현재 3.75 m · 단위 ms": [
  "기준 3.75 m → 현재 3.75 m · 단위 ms",
  "Reference 3.75 m → Current 3.75 m · Times in ms",
  "基準 3.75 m → 現在 3.75 m · 単位 ms"
 ],
 "100 ms 감쇠 -8.9 dB · 현재 위치가 비교 기준": [
  "100 ms 감쇠 -8.9 dB · 현재 위치가 비교 기준",
  "Decay at 100 ms -8.9 dB · Current position is the reference",
  "100 ms 時点の減衰 -8.9 dB · 現在地が比較基準です"
 ],
 "기준 5 m → 현재 3.75 m · 단위 ms": [
  "기준 5 m → 현재 3.75 m · 단위 ms",
  "Reference 5 m → Current 3.75 m · Times in ms",
  "基準 5 m → 現在 3.75 m · 単位 ms"
 ],
 "100 ms 감쇠 -8.9 dB · 기준 대비 T20 +0.048 s": [
  "100 ms 감쇠 -8.9 dB · 기준 대비 T20 +0.048 s",
  "Decay at 100 ms -8.9 dB · T20 difference +0.048 s",
  "100 ms 時点の減衰 -8.9 dB · T20 の基準との差 +0.048 s"
 ],
 "C50 차이 -2.1 dB · 초기음 비중 감소": [
  "C50 차이 -2.1 dB · 초기음 비중 감소",
  "C50 difference -2.1 dB · Lower early energy share",
  "C50 の差 -2.1 dB · 初期音の比率が低下"
 ],
 "후기음 중 최대 변화 · 50–100 ms 5.2%p 증가": [
  "후기음 중 최대 변화 · 50–100 ms 5.2%p 증가",
  "Largest late energy change · 50–100 ms 5.2 pp increase",
  "後期音の最大変化 · 50–100 ms 5.2ポイント増加"
 ],
 "5 m": [
  "5 m",
  "5 m",
  "5 m"
 ],
 "6.0 dB": [
  "6.0 dB",
  "6.0 dB",
  "6.0 dB"
 ],
 "기준 5 m": [
  "기준 5 m",
  "Reference 5 m",
  "基準 5 m"
 ],
 "현재 5 m": [
  "현재 5 m",
  "Current 5 m",
  "現在 5 m"
 ],
 "저장본 정지 · 5 / 5": [
  "저장본 정지 · 5 / 5",
  "Stopped · 5 / 5",
  "再生停止中 · 5 / 5"
 ],
 "저장본 재생 · 5 / 5": [
  "저장본 재생 · 5 / 5",
  "Playing back · 5 / 5",
  "記録を再生中 · 5 / 5"
 ],
 "R² 0.9938 · 선형 적합 −5 ~ −25 dB": [
  "R² 0.9938 · 선형 적합 −5 ~ −25 dB",
  "R² 0.9938 · Linear fit −5 to −25 dB",
  "R² 0.9938 · 直線近似 −5～−25 dB"
 ],
 "구간 민감도 1.157 – 1.320 s · 신뢰구간 아님": [
  "구간 민감도 1.157 – 1.320 s · 신뢰구간 아님",
  "Fit-window range 1.157 – 1.320 s · Not a confidence interval",
  "近似区間による幅 1.157 – 1.320 s · 信頼区間ではありません"
 ],
 "5 m, R² 0.9938, 변동폭 13.0%, 통과": [
  "5 m, R² 0.9938, 변동폭 13.0%, 통과",
  "5 m, R² 0.9938, spread 13.0%, Pass",
  "5 m、R² 0.9938、変動幅 13.0%、合格"
 ],
 "C50 5.964 dB · 미달": [
  "C50 5.964 dB · 미달",
  "C50 5.964 dB · Below target",
  "C50 5.964 dB · 未達"
 ],
 "C50 5.964 dB · 충족": [
  "C50 5.964 dB · 충족",
  "C50 5.964 dB · Met",
  "C50 5.964 dB · 達成"
 ],
 "기준 0 m → 현재 5 m · 단위 ms": [
  "기준 0 m → 현재 5 m · 단위 ms",
  "Reference 0 m → Current 5 m · Times in ms",
  "基準 0 m → 現在 5 m · 単位 ms"
 ],
 "100 ms 감쇠 -10.3 dB · 기준 대비 T20 +0.568 s": [
  "100 ms 감쇠 -10.3 dB · 기준 대비 T20 +0.568 s",
  "Decay at 100 ms -10.3 dB · T20 difference +0.568 s",
  "100 ms 時点の減衰 -10.3 dB · T20 の基準との差 +0.568 s"
 ],
 "C50 차이 -1.8 dB · 초기음 비중 감소": [
  "C50 차이 -1.8 dB · 초기음 비중 감소",
  "C50 difference -1.8 dB · Lower early energy share",
  "C50 の差 -1.8 dB · 初期音の比率が低下"
 ],
 "후기음 중 최대 변화 · 100 ms 이후 5.0%p 증가": [
  "후기음 중 최대 변화 · 100 ms 이후 5.0%p 증가",
  "Largest late energy change · After 100 ms 5.0 pp increase",
  "後期音の最大変化 · 100 ms 以降 5.0ポイント増加"
 ],
 "기준 1.25 m → 현재 5 m · 단위 ms": [
  "기준 1.25 m → 현재 5 m · 단위 ms",
  "Reference 1.25 m → Current 5 m · Times in ms",
  "基準 1.25 m → 現在 5 m · 単位 ms"
 ],
 "100 ms 감쇠 -10.3 dB · 기준 대비 T20 +0.492 s": [
  "100 ms 감쇠 -10.3 dB · 기준 대비 T20 +0.492 s",
  "Decay at 100 ms -10.3 dB · T20 difference +0.492 s",
  "100 ms 時点の減衰 -10.3 dB · T20 の基準との差 +0.492 s"
 ],
 "C50 차이 -0.7 dB · 초기음 비중 감소": [
  "C50 차이 -0.7 dB · 초기음 비중 감소",
  "C50 difference -0.7 dB · Lower early energy share",
  "C50 の差 -0.7 dB · 初期音の比率が低下"
 ],
 "후기음 중 최대 변화 · 100 ms 이후 3.3%p 증가": [
  "후기음 중 최대 변화 · 100 ms 이후 3.3%p 증가",
  "Largest late energy change · After 100 ms 3.3 pp increase",
  "後期音の最大変化 · 100 ms 以降 3.3ポイント増加"
 ],
 "기준 2.5 m → 현재 5 m · 단위 ms": [
  "기준 2.5 m → 현재 5 m · 단위 ms",
  "Reference 2.5 m → Current 5 m · Times in ms",
  "基準 2.5 m → 現在 5 m · 単位 ms"
 ],
 "100 ms 감쇠 -10.3 dB · 기준 위치 적합도 낮음 · T20 보류": [
  "100 ms 감쇠 -10.3 dB · 기준 위치 적합도 낮음 · T20 보류",
  "Decay at 100 ms -10.3 dB · Poor reference fit · T20 withheld",
  "100 ms 時点の減衰 -10.3 dB · 基準位置の適合度が低いため T20 を保留"
 ],
 "C50 차이 +0.5 dB · 초기음 비중 증가": [
  "C50 차이 +0.5 dB · 초기음 비중 증가",
  "C50 difference +0.5 dB · Higher early energy share",
  "C50 の差 +0.5 dB · 初期音の比率が上昇"
 ],
 "후기음 중 최대 변화 · 50–100 ms 3.4%p 감소": [
  "후기음 중 최대 변화 · 50–100 ms 3.4%p 감소",
  "Largest late energy change · 50–100 ms 3.4 pp decrease",
  "後期音の最大変化 · 50–100 ms 3.4ポイント減少"
 ],
 "기준 3.75 m → 현재 5 m · 단위 ms": [
  "기준 3.75 m → 현재 5 m · 단위 ms",
  "Reference 3.75 m → Current 5 m · Times in ms",
  "基準 3.75 m → 現在 5 m · 単位 ms"
 ],
 "100 ms 감쇠 -10.3 dB · 기준 대비 T20 -0.048 s": [
  "100 ms 감쇠 -10.3 dB · 기준 대비 T20 -0.048 s",
  "Decay at 100 ms -10.3 dB · T20 difference -0.048 s",
  "100 ms 時点の減衰 -10.3 dB · T20 の基準との差 -0.048 s"
 ],
 "C50 차이 +2.1 dB · 초기음 비중 증가": [
  "C50 차이 +2.1 dB · 초기음 비중 증가",
  "C50 difference +2.1 dB · Higher early energy share",
  "C50 の差 +2.1 dB · 初期音の比率が上昇"
 ],
 "후기음 중 최대 변화 · 50–100 ms 5.2%p 감소": [
  "후기음 중 최대 변화 · 50–100 ms 5.2%p 감소",
  "Largest late energy change · 50–100 ms 5.2 pp decrease",
  "後期音の最大変化 · 50–100 ms 5.2ポイント減少"
 ],
 "기준 5 m → 현재 5 m · 단위 ms": [
  "기준 5 m → 현재 5 m · 단위 ms",
  "Reference 5 m → Current 5 m · Times in ms",
  "基準 5 m → 現在 5 m · 単位 ms"
 ],
 "100 ms 감쇠 -10.3 dB · 현재 위치가 비교 기준": [
  "100 ms 감쇠 -10.3 dB · 현재 위치가 비교 기준",
  "Decay at 100 ms -10.3 dB · Current position is the reference",
  "100 ms 時点の減衰 -10.3 dB · 現在地が比較基準です"
 ],
 "· 단위 ms": [
  "· 단위 ms",
  "· Times in ms",
  "· 単位 ms"
 ],
 "0곳": [
  "0곳",
  "0 positions",
  "0地点"
 ],
 "0곳 부족": [
  "0곳 부족",
  "Short by 0 positions",
  "0地点不足"
 ],
 "0곳 여유": [
  "0곳 여유",
  "0 positions to spare",
  "0地点の余裕"
 ],
 "0구간": [
  "0구간",
  "0 segments",
  "0区間"
 ],
 "1곳": [
  "1곳",
  "1 position",
  "1地点"
 ],
 "1곳 부족": [
  "1곳 부족",
  "Short by 1 position",
  "1地点不足"
 ],
 "1곳 여유": [
  "1곳 여유",
  "1 position to spare",
  "1地点の余裕"
 ],
 "1구간": [
  "1구간",
  "1 segment",
  "1区間"
 ],
 "1순위 유지": [
  "1순위 유지",
  "Still #1",
  "1位を維持"
 ],
 "1순위 → 2순위": [
  "1순위 → 2순위",
  "#1 → #2",
  "1位 → 2位"
 ],
 "1순위 → 3순위": [
  "1순위 → 3순위",
  "#1 → #3",
  "1位 → 3位"
 ],
 "1순위 → 4순위": [
  "1순위 → 4순위",
  "#1 → #4",
  "1位 → 4位"
 ],
 "2곳": [
  "2곳",
  "2 positions",
  "2地点"
 ],
 "2곳 부족": [
  "2곳 부족",
  "Short by 2 positions",
  "2地点不足"
 ],
 "2곳 여유": [
  "2곳 여유",
  "2 positions to spare",
  "2地点の余裕"
 ],
 "2구간": [
  "2구간",
  "2 segments",
  "2区間"
 ],
 "2순위 유지": [
  "2순위 유지",
  "Still #2",
  "2位を維持"
 ],
 "2순위 → 1순위": [
  "2순위 → 1순위",
  "#2 → #1",
  "2位 → 1位"
 ],
 "2순위 → 3순위": [
  "2순위 → 3순위",
  "#2 → #3",
  "2位 → 3位"
 ],
 "2순위 → 4순위": [
  "2순위 → 4순위",
  "#2 → #4",
  "2位 → 4位"
 ],
 "3곳": [
  "3곳",
  "3 positions",
  "3地点"
 ],
 "3곳 부족": [
  "3곳 부족",
  "Short by 3 positions",
  "3地点不足"
 ],
 "3곳 여유": [
  "3곳 여유",
  "3 positions to spare",
  "3地点の余裕"
 ],
 "3구간": [
  "3구간",
  "3 segments",
  "3区間"
 ],
 "3순위 유지": [
  "3순위 유지",
  "Still #3",
  "3位を維持"
 ],
 "3순위 → 1순위": [
  "3순위 → 1순위",
  "#3 → #1",
  "3位 → 1位"
 ],
 "3순위 → 2순위": [
  "3순위 → 2순위",
  "#3 → #2",
  "3位 → 2位"
 ],
 "3순위 → 4순위": [
  "3순위 → 4순위",
  "#3 → #4",
  "3位 → 4位"
 ],
 "4곳": [
  "4곳",
  "4 positions",
  "4地点"
 ],
 "4곳 부족": [
  "4곳 부족",
  "Short by 4 positions",
  "4地点不足"
 ],
 "4곳 여유": [
  "4곳 여유",
  "4 positions to spare",
  "4地点の余裕"
 ],
 "4구간": [
  "4구간",
  "4 segments",
  "4区間"
 ],
 "4순위 유지": [
  "4순위 유지",
  "Still #4",
  "4位を維持"
 ],
 "4순위 → 1순위": [
  "4순위 → 1순위",
  "#4 → #1",
  "4位 → 1位"
 ],
 "4순위 → 2순위": [
  "4순위 → 2순위",
  "#4 → #2",
  "4位 → 2位"
 ],
 "4순위 → 3순위": [
  "4순위 → 3순위",
  "#4 → #3",
  "4位 → 3位"
 ],
 "5곳": [
  "5곳",
  "5 positions",
  "5地点"
 ],
 "5곳 부족": [
  "5곳 부족",
  "Short by 5 positions",
  "5地点不足"
 ],
 "5곳 여유": [
  "5곳 여유",
  "5 positions to spare",
  "5地点の余裕"
 ],
 "5구간": [
  "5구간",
  "5 segments",
  "5区間"
 ],
 "감쇠 샘플이 없거나 유효하지 않습니다.": [
  "감쇠 샘플이 없거나 유효하지 않습니다.",
  "Decay sample missing or invalid.",
  "減衰サンプルがないか、無効です。"
 ],
 "선형 적합": [
  "선형 적합",
  "Linear fit",
  "直線近似"
 ],
 "단위 ms": [
  "단위 ms",
  "Times in ms",
  "単位 ms"
 ],
 "위치": [
  "위치",
  "Position",
  "位置"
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
