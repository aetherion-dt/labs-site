(() => {
  const lang = document.documentElement.lang
  const t = (en,ko,ja) => ({en,ko,ja})[lang]
  const brand = t('Aetherion Open Source', '에테리온 오픈소스', 'エテリオンのオープンソース')
  const names = {
    desk:t('Building manager','건물 관리자','建物管理者'),
    field:t('Field inspector','현장 점검자','現場点検員'),
    owner:t('Building owner','건물주','建物所有者'),
    staff:t('Tenant employee','입주사 직원','入居企業の社員'),
    guest:t('Visitor','방문객','来訪者')
  }
  const goals = {
    desk:t('Explore a fan outage','환기 팬 고장 대응하기','換気扇の故障に対応する'),
    field:t('Record airflow in one room','방별 환기 상태 기록하기','各部屋の換気状況を記録する'),
    owner:t('Compare the impact of a spare fan','예비 팬의 복구 효과 비교','予備ファンの効果を比較する'),
    staff:t('Find a meeting room','회의실 찾기','会議室を探す'),
    guest:t('Follow a route','회의실 찾아가기','会議室への案内')
  }
  const guidance={
    owner:t('Compare the impact on occupants before investing.','설비 투자 전, 건물 이용자에게 미치는 영향을 비교합니다.','設備投資の前に、利用者への影響を比較します。'),
    desk:t('Check affected areas and recovery times from the control room.','관리실에서 환기가 멈춘 구역과 복구 시간을 확인합니다.','管理室で換気が止まった区画と復旧時間を確認します。'),
    field:t('Visit the affected rooms and record what you find.','현장에서 각 공간을 확인하고 점검 결과를 남깁니다.','現場で各区画を確認し、点検結果を記録します。'),
    staff:t('Choose a time and group size to find a room at work.','근무하는 건물에서 시간과 인원에 맞는 회의실을 찾습니다.','勤務先で時間と人数に合う会議室を探します。'),
    guest:t('Follow directions from the lobby without installing an app.','앱 설치 없이 로비에서 목적지까지 길을 안내받습니다.','アプリを入れずにロビーから目的地までの道順を確認します。')
  }
  const role = new URLSearchParams(location.search).get('role')
  const rootPath = lang==='en' ? './' : '../'
  const style = document.createElement('style')
  style.textContent = `
  .role-links{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:22px}
  .role-links a,.context :is(a,button,select){display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--line);border-radius:14px;min-height:48px;padding:8px 15px;background:var(--bg);color:var(--ink);cursor:pointer;font:inherit}
  .role-links a:hover,.context a:hover{border-color:var(--accent)}
  .context{width:min(1024px,92%);margin:auto;padding:18px 0 48px;overflow-wrap:anywhere}
  .context :focus-visible{outline:3px solid var(--accent);outline-offset:3px}
  .context .pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:16px}
  .context .panel{padding:clamp(16px,3vw,32px);background:color-mix(in srgb,var(--accent) 5%,var(--bg));border-radius:20px;border:1px solid var(--line);margin:14px 0}
  html .context h1{font-size:clamp(30px,4vw,52px);margin:22px 0 12px}
  .context h2{font-size:21px;margin-bottom:12px}
  .context p{max-width:70ch;margin:10px 0}
  .context .primary{background:var(--accent);color:var(--bg)}
  .context .actions{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0}
  .context .metric{font:bold 42px/1.2 system-ui;color:var(--accent)}
  .context .point{display:grid;grid-template-columns:58px 1fr 32px;align-items:center;gap:12px;margin-top:16px;font-variant-numeric:tabular-nums}
  .context .track{background:var(--line);height:14px;border-radius:6px;overflow:hidden}
  .context .track i{display:block;height:100%;background:var(--accent)}
  .context select{display:block;min-width:112px}
  .context .touch button{min-height:60px;flex:1}
  .context .note{font-size:15px;color:var(--muted)}
  @media(max-width:600px){.context .pair{gap:0}.context .touch{position:sticky;bottom:0;padding:12px 0 calc(12px + env(safe-area-inset-bottom));background:var(--bg)}}
  `
  style.textContent+=`
  .role-links{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr))}
  .role-links a{align-items:start;flex-direction:column;gap:3px}
  .context .finder{padding:clamp(14px,2vw,26px)}
  .finder .filters{display:grid;grid-template-columns:1fr 1fr 2fr;gap:10px}
  .finder :is(input,select){display:block;background:var(--bg);color:inherit;font:inherit;min-width:0;width:100%;border:1px solid var(--line);border-radius:12px;min-height:48px;padding:8px}
  .finder label{font-size:16px;min-width:0}
  .finder output{display:block;font-weight:bold;margin:16px 0 8px}
  .finder details{background:var(--bg);border:1px solid var(--line);border-radius:12px;margin:8px 0;padding:0 14px}
  .finder summary{cursor:pointer;padding:14px 0;min-height:50px}
  .finder details[open]{border-color:var(--accent)}
  .finder .slots{display:grid;grid-template-columns:repeat(auto-fit,minmax(72px,1fr));gap:6px;padding-bottom:14px}
  .finder .slots span{padding:6px 2px;text-align:center;font-size:14px;border:1px solid var(--line);border-radius:8px}
  .finder .slots .free{color:var(--accent);font-weight:bold}
  .finder .slots .picked{outline:2px solid var(--ink)}
  @media(max-width:600px){
    .role-links,.finder .filters{grid-template-columns:1fr 1fr}
    .role-links a{padding:10px;font-size:15px}
    .finder .filters label:last-child{grid-column:span 2}
    .context .actions a[lang]{font-size:14px;padding:8px}
  }`
  style.textContent+=`
  .staff-view .finder{margin:12px 0;display:grid;grid-template-columns:minmax(270px,2fr) minmax(0,3fr);gap:24px}
  .finder .filters{grid-template-columns:1fr 1fr}
  .finder .filters label:last-child{grid-column:1/-1}
  .finder .actions{margin:10px 0 0;gap:6px}
  .finder .actions button{font-size:15px;flex:1;padding:6px 8px}
  .finder .compare{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
  .compare button{display:grid;gap:2px;justify-content:stretch;text-align:left;border-radius:10px;padding:8px 10px;font-size:15px}
  .compare button[aria-pressed=true]{background:var(--accent);color:var(--bg)}
  .compare strong{font-size:22px;line-height:1.15}
  .compare i{height:5px;background:currentColor;border-radius:4px}
  .finder output{margin:8px 0;font-size:15px;line-height:1.4}
  .finder summary{padding:11px 0;font-size:16px;min-height:48px}
  .staff-view .scope summary{min-height:44px;padding:10px 0;cursor:pointer;color:var(--accent)}
  .staff-view .scope p{max-width:72ch}
  @media(max-width:760px){
    .staff-view .finder{grid-template-columns:minmax(0,1fr);gap:8px;padding:12px}
    .finder h2{font-size:17px;margin:0 0 4px}
    .finder .filters{gap:4px 10px}
    .finder .actions{margin:6px 0}
    .finder [role=status]:empty{display:none}
    .finder .compare button{padding:5px 8px}
    .staff-view .finder details{margin:5px 0;padding:0 9px}
  }
  @media(max-width:760px) and (max-height:690px){
    .staff-view .finder h2{display:none}
    .staff-view .finder{margin:4px 0;padding:8px;gap:4px}
    .finder .filters label{line-height:1.3}
  }
`
  style.textContent+=`.guide .audience~.role-links{grid-template-columns:1fr}
@media(max-width:780px){.guide .topics .plate{width:46px;height:40px;flex-shrink:0}}
.context.console{width:min(1240px,100% - clamp(24px,6vw,72px));padding:14px 0 28px;--soft:color-mix(in srgb,var(--accent) 5%,var(--bg));font:15px/1.48 system-ui;letter-spacing:-.015em;word-break:keep-all}
.console .head,.console .flex{display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.console .head{border-bottom:1px solid var(--line);padding-bottom:10px}
.console .head a{font-size:14px;padding:5px 10px;min-height:40px;border:0}
.console .head a[lang]{border-radius:8px}
.console .head a.active{background:var(--soft);font-weight:750;color:var(--accent)}
.console h1{font:750 clamp(24px,3vw,38px)/1.2 system-ui;letter-spacing:-.045em;margin:20px 0 6px}
.console h2{font:700 18px/1.4 system-ui;margin:0}
.console .box{background:var(--bg);border:1px solid var(--line);border-radius:18px;padding:18px;min-width:0}
.console .gridops{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(320px,1fr);gap:14px;margin:16px 0}
.console .kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:16px 0}
.console .kpis div{padding-left:14px;border-left:2px solid var(--line);color:var(--muted);font-size:13px}
.console .kpis b{display:block;font:720 clamp(22px,2.4vw,32px)/1.3 system-ui;color:var(--ink);font-variant-numeric:tabular-nums}
.console .kpis div:first-child{border-color:#e17244}
.console .kpis div:first-child b{color:#c35726}
.console button,.console select{font-size:14px;min-height:44px;padding:8px 13px;border-radius:10px;font-weight:600}
.console button[aria-pressed=true]{background:var(--accent);color:var(--bg)}
.console svg{display:block;width:100%;max-height:365px;overflow:visible}
.console #plant{background:#ecf2f5;border-radius:12px;overflow:hidden;padding:8px}
.console svg text{font-family:system-ui;letter-spacing:0}
.console [data-room]{cursor:pointer}
.console [data-room]:focus{outline:none}
.console [data-room]:focus-visible rect:first-child{stroke:#005ee6;stroke-width:4}
.console .air{stroke-dasharray:6 7;animation:feed 1.2s linear infinite}
@keyframes feed{to{stroke-dashoffset:-26}}
@media(prefers-reduced-motion:reduce){.console .air{animation:none}}
.console .pick{display:flex;gap:6px;margin:10px 0}
.console .pick button{flex:1}
.console .note{font-size:14px;margin:6px 0;line-height:1.5}
.console #reading{padding:12px 0;font-weight:650}
.console input[type=range]{min-width:0;flex:1;width:100%;height:38px;accent-color:var(--accent);cursor:pointer}
.console .pill,.console #advice{background:var(--soft);padding:11px 14px;border-radius:10px;font-weight:600}
.console .plot{margin:12px 0}
.console .touch button{min-height:50px}
.console .touch{gap:5px;display:flex;flex-wrap:wrap}
.console .mini{font-size:13px;color:var(--muted)}
.console .end{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}
.console .end a{min-height:44px;font-size:14px;padding:7px 12px;border-radius:9px}
.console .chip{font-size:12px;font-weight:700;color:var(--accent);letter-spacing:.06em}
.console #checkLog{white-space:pre-line;line-height:1.9}
.console .way{background:#ecf2f5;border-radius:14px;padding:14px}
.console #ticket{font-weight:750;font-size:54px;line-height:1.15}
@media(max-width:810px){
 .context.console{width:min(610px,94%);padding-top:5px}
 .console .gridops{grid-template-columns:minmax(0,1fr);gap:8px;margin:8px 0}
 .console .head a{padding:4px 6px;font-size:13px}
 .console .head{padding-bottom:4px;gap:2px}
 .console .head .flex{gap:1px}
 html .context.console h1{margin:10px 0 4px;font-size:23px}
 .console .box{padding:10px;border-radius:13px}
 .console .kpis{gap:5px;margin:7px 0 10px}
 .console .kpis div{font-size:12px;padding-left:7px}
 .console .kpis b{font-size:21px}
 .console .note{font-size:13px;margin:4px 0}
 .console .pick{margin:6px 0}
 .console button,.console select{font-size:13px;min-height:42px;padding:6px 9px}
 .console #plant{padding:3px}
 .console #plant svg{max-height:250px}
 .console #reading{padding:7px 0;font-size:14px}
 .console .plot{margin:6px 0}
 .console .touch{position:static;padding:0}
 .console .head a[lang]{min-width:40px}
}

.context.staff-view :is(button,select){min-height:44px}
.console #tick,.console #lagText{color:var(--ink);font:700 14px system-ui;min-width:39px}
.console input[type=range]{padding:0}
.console #plant{margin-top:10px}
.console #plant svg{color:#193344}
.console #plant svg text{fill:#20384a}
.console #plant svg>text{fill:#fff}
.console .box details summary{cursor:pointer;color:var(--accent)}
`
  style.textContent+=`
   #roles{display:block;margin:0 0 16px}
   #roles:not(:has(a:not([hidden]))){display:none}
   #roles a[hidden]{display:none}
   #roles a:not([hidden]){width:100%;box-sizing:border-box;flex-flow:row wrap;align-items:center;justify-content:space-between;text-align:start;gap:6px 16px;padding:14px 16px;background:color-mix(in srgb,var(--accent) 5%,var(--bg))}
   #roles a span{color:var(--muted);font:500 15px/1.5 system-ui}
   #roles a strong{color:var(--accent);font:700 16px/1.5 system-ui}
  `
  document.head.append(style)
  if (!Object.hasOwn(names,role)) {
    document.addEventListener('DOMContentLoaded',()=>{
      const paths=document.querySelector('.paths')
      const origin=new URLSearchParams(location.search).get('from')
      const slug=({staff:'meeting',desk:'fans'})[origin]
      if(typeof slug==='string'){
        const link=document.createElement('a')
        link.className='btn'
        link.href='?role='+origin+'&lang='+lang
        link.textContent='← '+names[origin]
        document.querySelector('#tour-'+slug+' .tour > div:last-child').append(link)
      }
      paths.insertAdjacentHTML('beforebegin','<div class="role-links" id="roles">'+
        Object.entries(names).map(([key,name])=>`<a data-role="${key}" hidden href="?role=${key}&amp;lang=${lang}"><span>${guidance[key]}</span><strong>${goals[key]} →</strong></a>`).join('')+'</div>')
    })
    return
  }
  // Keep the catalogue out of the role view, including keyboard navigation.
  style.textContent+='body>main{display:none!important}'
  const load = path => new Promise((resolve,reject)=>{
    const script=document.createElement('script')
    script.src=rootPath+'demo/'+path
    script.onload=resolve
    script.onerror=reject
    document.head.append(script)
  })
  addEventListener('DOMContentLoaded',async()=>{
    const view=document.createElement('div')
    view.className='context'
    view.setAttribute('role','main')
    document.body.prepend(view)
    document.title=names[role]+' · '+brand
    const home='./?lang='+lang
    const back=`<a href="${home}&audience=${role}#roles">← ${t('Guide','가이드','ガイド')}</a>`
    const langs=['en','ko','ja'].map((l,i)=>`<a href="${rootPath}${l==='en'?'':l+'/'}?role=${role}&amp;lang=${l}" lang="${l}" aria-label="${['English','한국어','日本語'][i]}"><span class="wide">${['English','한국어','日本語'][i]}</span><span class="narrow" aria-hidden="true">${['EN','한','日'][i]}</span></a>`).join('')
    view.innerHTML=`<small>${brand} · ${names[role]}</small><div class="actions">${back}${langs}</div>
      <h1>${goals[role]}</h1><p class="note">${t('Synthetic example · No live connection. Views do not enforce permissions.','합성 예시 · 실제 연동 없음 · 화면 구분은 접근권한을 설정하지 않습니다.','模擬データ・実機接続なし。表示の切り替えは権限管理ではありません。')}</p>
      <div id="task" aria-busy="true">…</div>`
    const task=view.querySelector('#task')
    const go=(slug,label)=>`<a href="${home}&amp;from=${role}#tour-${slug}">${label} →</a>`
    const minutes=t('min','분','分')
    try {
        function consoleHeader(title,note){
    view.classList.add('console')
    const bar=document.createElement('div')
    bar.className='head'
    bar.innerHTML='<div class="flex">'+back+'<span class="chip"><span class="wide">'+brand+' / </span>'+names[role]+'</span></div><div class="flex">'+langs+'</div>'
    bar.querySelector('a[lang='+lang+']').classList.add('active')
    view.replaceChildren(bar)
    const h=document.createElement('h1');h.textContent=title
    const p=document.createElement('p');p.className='note';p.textContent=note
    view.append(h,p,task)
  }
  function operations(){
    const fld=role==='field',owner=role==='owner'
    const q=id=>document.getElementById(id)
    const labels=[t('Studio','스튜디오','スタジオ'),t('Forum','강당','講堂'),t('Archive','기록실','資料室'),t('Lab','실험실','実験室'),t('Office','사무실','事務室'),t('Gallery','전시실','展示室')]
    const units=t(' people','명','人'),nmin=t(' min','분','分')
    const air=t('Air on','공기 나옴','給気中'),off=t('Air off','공기 끊김','給気停止')
    const roomParam=Number(new URLSearchParams(location.search).get('zone'))
    let active=[0,1,2,3,4,5].includes(roomParam)&&new URLSearchParams(location.search).has("zone")?roomParam:3,minute=30,ok=true,delay=5,timer,notes={}
    const params=new URLSearchParams(location.search)
    const read=(key,fallback,limit)=>{const v=params.get(key);return v&&/^\d+$/.test(v)&&Number(v)<=limit?Number(v):fallback}
    minute=read('minute',30,60);delay=read('delay',5,10);ok=params.get('spare')!=='0'
    const scenario=()=>('&zone='+active+'&minute='+minute+'&delay='+delay+'&spare='+Number(ok))
    const state=(m,s=ok)=>timeline(['North','South'],m,s,delay)
    const cache=new Map()
    function series(s){
      const key=delay+'-'+s
      if(!cache.has(key))cache.set(key,Array.from({length:61},(_,i)=>state(i,s).people))
      return cache.get(key)
    }
    // Keep the chosen state in the address for a reload or a copied link. Browsers limit how often it may change.
    let saving
    function keep(){
      clearTimeout(saving)
      saving=setTimeout(()=>{
        const u=new URL(location.href)
        for(const [k,v] of new URLSearchParams(scenario()))u.searchParams.set(k,v)
        history.replaceState(history.state,'',u)
      },300)
    }
    const gain=(m,s)=>series(s).slice(0,m).reduce((a,b)=>a+b,0)
    consoleHeader(fld?t('Inspect the affected rooms','환기가 멈춘 방 점검하기','給気が止まった部屋の点検'):owner?t('How much disruption can one spare prevent?','예비 팬 한 대로 환기 중단의 영향을 얼마나 줄일까요?','予備ファンで減らせる影響'):t('Restore airflow after a fan outage','환기 팬 고장 대응','換気ファンの復旧'),
      fld?t('Simulated inspection. Select a room and record what you observe.','모의 현장 점검입니다. 도면에서 방을 선택하고 관찰 결과를 남기세요.','模擬点検。部屋を選択して観察結果を記録します。'):t('Two fans fail at 10 min. Test the standby fan at 20 min. Simulated building.','10분에 환기 팬 두 대가 멈춥니다. 20분에 예비 팬을 켜고 영향을 비교하세요. 모의 건물입니다.','10分でファン2台が停止。20分に予備機を始動して影響を比較します。模擬建物です。'))
    task.innerHTML=`<div class="kpis">${[t('Affected people','영향 인원','影響人数'),t('Rooms offline','환기가 멈춘 방','給気停止の部屋'),t('Peak CO₂ · ppm','최고 CO₂ · ppm','最大CO₂ · ppm')].map((v,i)=>'<div>'+v+'<b id="k'+i+'"></b></div>').join('')}</div>
    <div class="gridops"><section class="box"><div class="flex"><h2>${t('Air supply by room','방별 환기 상태','部屋ごとの換気')}</h2><span class="mini">${t('Schematic','개념도','模式図')} · 01F</span></div>
    <div id="plant"></div><div id="reading"></div>
    ${fld?'':`<div class="flex"><button id="play"></button><input aria-label="${t('Minutes','경과 시간','経過時間')}" id="clock" type="range" min="0" max="60" value="30"><b id="tick"></b></div>`}
    </section><section class="box" id="control"></section></div>
    <div class="end">${fld?'<a href="?role=desk&lang='+lang+'">← '+names.desk+'</a>':go('fans',t('Technical guide','작동 원리','技術解説'))+'<a href="'+rootPath+'demo/building-failure-lab/campus/campus.html?lang='+lang+'">'+t('100-floor model','100개 층 확장 데모','100フロアのデモ')+' ↗</a><a class="primary" id="inspect"></a>'}</div>`
    if(fld){
      q('control').innerHTML='<h2>'+t('Observed airflow','현장에서 확인한 환기','現場で確かめた換気')+'</h2><p role="status"></p><div class="touch"></div><p class="note">'+t('Notes stay in this page until reload.','점검 기록은 이 화면에만 남고 새로고침하면 지워집니다.','記録は再読み込みで消えます。')+'</p><div id="checkLog"></div>'
    }else{
      q('control').innerHTML=`<h2>${t('Standby fan','예비 팬 기동','予備機の始動')}</h2><div class="pick"><button id="fail">${t('Failed','기동 실패','失敗')}</button><button id="run">${t('Started','기동 성공','成功')}</button></div>
      <label class="flex">${t('Air arrival delay','공기 도달 지연','送風の遅れ')}<input id="lag" type="range" min="0" max="10" value="5"><b id="lagText"></b></label>
      <div id="advice" aria-live="polite"></div>
      <div class="plot"><div class="mini">${t('Affected people · 60 min','영향 인원 · 60분 추이','影響人数・60分')} </div><div id="curve"></div></div>
      <div class="mini">${t('Dashed line · failed start','점선은 기동 실패 시나리오','破線は起動失敗')}</div>
      <p id="cost"></p><details><summary>${t('Calculation','계산 근거','計算根拠')}</summary><p class="note">${t('The opening delay of 5 min is 3 min for the fan to start and 2 min for air to reach the rooms, as in the six-room demo. The spare serves North only. Main fans restart at minute 45 plus delay. Person-minutes sum affected people each minute. CO₂ is modeled, not measured.','처음 지연 5분은 6실 데모와 같이 팬 기동 3분에 공기가 방까지 오는 2분을 더한 값입니다. 예비 팬은 북측만 복구합니다. 주 팬은 45분에 같은 지연을 더해 복구됩니다. 공기가 끊긴 방의 인원을 1분마다 더합니다. CO₂는 실측이 아닌 계산값입니다.','初期値の5分は、6室のデモと同じくファンの起動3分と送風2分の合計です。予備機は北側のみ。主機は45分に遅延を加えた時点で復旧。毎分の影響人数を合計し、CO₂はモデルで推定します。')}</p></details>`
    }
    function fieldControls(pending){
      const box=task.querySelector('.touch'),status=task.querySelector('[role=status]')
      const saved=notes[active]
      status.textContent=pending||saved||t('Unchecked','미점검','未確認')
      box.replaceChildren()
      function add(name,fn,primary){
        const b=document.createElement('button');b.textContent=name
        if(primary)b.className='primary'
        b.onclick=()=>{fn();box.firstChild.focus({preventScroll:true})}
        box.append(b)
      }
      if(saved)add(t('Undo','되돌리기','元に戻す'),()=>{delete notes[active];render()})
      else if(pending){
        add(t('Confirm','확인','確定'),()=>{notes[active]=pending;render()},true)
        add(t('Cancel','취소','取消'),()=>fieldControls())
      }else for(const option of [off,air,t('Unsure','판단 보류','保留')])add(option,()=>fieldControls(option))
      q('checkLog').textContent=Object.entries(notes).map(([i,n])=>labels[i]+' · '+n+(n!==(state(minute).zones[i].stopped?off:air)?' · '+t('Recheck','재확인','再確認'):'')).join('\n')
    }
    const fan=(x,y,color)=>`<g transform="translate(${x} ${y})"><circle r="15" fill="white" stroke="${color}" stroke-width="2"/>${[0,90,180,270].map(a=>'<path transform="rotate('+a+')" d="M0 0Q-10 -8 0 -12Q8 -9 0 0" fill="'+color+'"/>').join('')}<circle r="3" fill="${color}"/></g>`
    function render(){
      keep()
      const data=state(minute)
      q('k0').textContent=data.people+units;q('k1').textContent=data.count+' / 6';q('k2').textContent=Math.round(data.peak).toLocaleString('en-US')
      const chosen=data.zones[active]
      const colors=['#007f71','#bf4c25']
      const plan=data.zones.map((z,i)=>{
        const x=10+i%3*158,y=i<3?10:194,col=colors[+z.stopped],cx=x+75,cy=i<3?124:194
        return `<path d="M${cx} 159 V${cy}" stroke="${col}" stroke-width="4" class="${z.stopped?'':'air'}"/>
        <g role="button" tabindex="0" aria-pressed="${i===active}" data-room="${i}" aria-label="${labels[i]} ${z.stopped?off:air}" transform="translate(${x} ${y})">
        <rect width="150" height="114" rx="6" stroke="${i===active?'#132f47':'#9cb1be'}" stroke-width="${i===active?4:1}" fill="${z.stopped?'#ffede1':'#f9fffd'}"/>
        <text x="11" y="26" font-weight="700" font-size="18" fill="#193344">${labels[i]}</text>
        <text x="11" y="51" font-weight="700" font-size="17" fill="${col}">${z.stopped?'×':'✓'} ${z.stopped?off:air}</text>
        <text x="11" y="76" font-size="16" fill="#344c60">${Math.round(z.ppm)} ppm</text>
        ${Array.from({length:z.people/4},(_,k)=>'<circle cx="'+(16+k*10)+'" cy="95" r="3.6" fill="'+col+'"/>').join('')}
        <text x="138" text-anchor="end" y="101" font-size="16" fill="#193344">${z.people+units}</text></g>`
      }).join('')
      q('plant').innerHTML=`<svg viewBox="0 0 486 318"><path d="M36 159H450" stroke="#a1b6c2" stroke-width="6"/>${plan}${fan(35,159,colors[+data.zones[0].stopped])}${fan(450,159,colors[+data.zones[3].stopped])}<rect x="146" y="140" width="194" height="38" rx="18" fill="#19364b"/><text x="243" y="165" fill="white" text-anchor="middle" font-size="17">${minute+nmin+' · '+(data.count===0?t('Normal','정상','正常'):data.count===6?t('Stopped','전체 중단','全停止'):t('North on','북측 복구','北側復旧'))}</text></svg>`
      q('reading').textContent=labels[active]+'  ·  '+(chosen.stopped?off:air)+'  ·  '+Math.round(chosen.ppm)+' ppm  ·  '+chosen.people+units
      if(fld){fieldControls();q('task').querySelector('.end a').href='?role=desk&lang='+lang+scenario();return}
      q('lag').value=delay;q('clock').value=minute;q('tick').textContent=minute+nmin;q('lagText').textContent=delay+nmin
      q('run').setAttribute('aria-pressed',ok);q('fail').setAttribute('aria-pressed',!ok)
      const diff=gain(minute,false)-gain(minute,ok)
      const total=gain(60,ok)
      q('advice').textContent=owner?t('60 min impact','60분 누적 영향','60分の累積影響')+' · '+total.toLocaleString('en-US')+t(' person-min',' 인·분','人分'):minute<10?t('All rooms supplied','모든 방에 공기가 공급됩니다.','全室正常です。'):data.count===0?t('Primary fans restored','주 팬 복구 완료','主機復旧'):minute<20+delay?t('Waiting for standby','예비 팬 기동 대기 중','予備機待機中'):ok?t('40 back on air. Check South.','40명이 있는 방은 환기 복구 · 남쪽 방 3곳은 점검 필요','40人復旧・南側3室を確認'):t('All six rooms are offline','방 6곳 모두 공기 끊김 · 기동 성공과 비교하세요.','6室停止・成功時と比較')
      q('cost').textContent=t('Avoided to date vs failure','예비 팬이 꺼져 있을 때보다 줄어든 누적 영향','失敗時と比べた累積削減')+' · '+diff.toLocaleString('en-US')+t(' person-min',' 인·분','人分')
      const curve=s=>series(s).map((n,m)=>[36+m*4.8,86-n]).map(([x,y],i)=>(i?'H'+x+' V':'M'+x+' ')+y).join(' ')
      q('curve').innerHTML=`<svg viewBox="0 0 340 111" aria-label="${q('advice').textContent}"><g fill="currentColor" font-size="12">${[0,32,72].map(n=>'<text x="4" y="'+(90-n)+'">'+n+'</text><path stroke="currentColor" opacity=".15" d="M34 '+(86-n)+'h290"/>').join('')}${[0,10,20,30,45,60].map(n=>'<text text-anchor="middle" x="'+(36+n*4.8)+'" y="105">'+n+'</text>').join('')}</g><g fill="none"><path d="${curve(false)}" stroke="#df7b4a" stroke-width="2.5" stroke-dasharray="4 4"/><path d="${curve(ok)}" stroke="#0e9486" stroke-width="3"/><path stroke="currentColor" d="M${36+minute*4.8} 7v82"/></g><circle r="5" fill="#008478" cx="${36+minute*4.8}" cy="${86-data.people}"/></svg>`
      for(const a of view.querySelectorAll('.head a[lang]')){const u=new URL(a.href);for(const [k,v] of new URLSearchParams(scenario()))u.searchParams.set(k,v);a.href=u.href}
      q('inspect').href='?role=field&lang='+lang+scenario()
      q('inspect').textContent=labels[active]+' · '+t('Inspect on site','현장 점검하기','現場で点検する')+' →'
    }
    function pick(e){
      const target=e.target.closest('[data-room]');if(!target)return
      active=+target.dataset.room;render()
      if(e.type==='keydown')q('plant').querySelector('[data-room="'+active+'"]').focus()
    }
    q('plant').onclick=pick;q('plant').onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();pick(e)}}
    if(!fld){
      function stop(){clearInterval(timer);timer=null;q('play').textContent=t('Play','재생','再生')+' ▷'}
      stop()
      q('clock').oninput=e=>{stop();minute=+e.target.value;render()}
      q('lag').oninput=e=>{delay=+e.target.value;render()}
      q('run').onclick=()=>{ok=true;render()};q('fail').onclick=()=>{ok=false;render()}
      q('play').onclick=()=>{if(timer)return stop();minute=0;render();q('play').textContent=t('Pause','정지','停止')+' Ⅱ';timer=setInterval(()=>{minute++;render();if(minute===60)stop()},220)}
    }
    render()
  }

      if(role==='guest'){
        consoleHeader(t('Find meeting room C','C 회의실 찾아가기','会議室Cへの行き方'),t('Illustrative route · No booking or location tracking','모의 방문 안내 · 예약 및 위치 추적 없음','模擬案内・予約や位置追跡なし'))
        const steps=[t('Start at reception','안내 데스크에서 출발','受付から出発'),t('Follow the corridor to the corner','복도를 따라 모퉁이까지 이동','廊下の角まで直進'),t('Turn left toward room C','왼쪽 C 회의실로 이동','左折して会議室Cへ'),t('Room C · arrived','C 회의실 도착','会議室Cに到着')]
        task.innerHTML=`<div class="gridops"><section class="box"><div class="way"><svg viewBox="0 0 360 214">
        <g fill="#fff" stroke="#afc4cb"><rect x="8" y="6" width="344" height="202" rx="6"/><path fill="#dce8ed" d="M10 8H105V90H10ZM115 8H211V90H115ZM105 144H212V206H105ZM222 144H350V206H222Z"/><rect x="222" y="8" width="128" height="82" fill="#b4e6d6"/></g>
        <g font-size="23" fill="#304c62" text-anchor="middle"><text x="54" y="52">A</text><text x="162" y="52">B</text><text x="285" y="52">C</text><text x="158" y="181">D</text><text x="285" y="181">E</text></g>
        <path d="M50 173V117H285V77" stroke="#0b8276" stroke-width="5" stroke-dasharray="6 4" fill="none"/><circle cx="285" cy="77" r="6" fill="#00776a"/><circle id="pos" r="10" fill="#1561ab" stroke="white" stroke-width="3"/></svg></div>
        <p id="step" role="status"></p><div class="flex"><button id="previous">${t('Back','이전','戻る')}</button><button class="primary" id="next">${t('Next','다음','次へ')}</button></div></section>
        <section class="box"><span class="chip">${t('Visitor pass · sample','방문 안내 · 예시','訪問案内・見本')}</span><div id="ticket">C</div><p>10:00 – 10:30</p><p>${t('Show the letter at reception.','안내 데스크에 회의실 문자를 보여 주세요.','受付で会議室名をお見せください。')}</p><a href="${home}&audience=guest#roles">${t('More for visitors','다른 방문객 체험','来訪者向け体験')} →</a></section></div>`
        let step=0
        function walk(n){
          step=Math.max(0,Math.min(3,n))
          const [x,y]=[[50,173],[50,117],[285,117],[285,77]][step]
          const p=task.querySelector('#pos');p.setAttribute('cx',x);p.setAttribute('cy',y)
          task.querySelector('#step').textContent=(step+1)+' / 4　'+steps[step]
          task.querySelector('#previous').disabled=!step;task.querySelector('#next').disabled=step===3
        }
        task.querySelector('#previous').onclick=()=>walk(step-1)
        task.querySelector('#next').onclick=()=>walk(step+1)
        walk(0)
      } else if(role==='staff'){
        await load('room-intelligence/routes.js')
        await load('room-intelligence/visitor-state.js')
        // Repeat the six room profiles per floor. Fixed seed, one synthetic day.
        const inventory=[]
        const slots=Array.from({length:18},(_,i)=>String(9+Math.floor(i/2)).padStart(2,'0')+ (i%2?':30':':00'))
        let seed=42
        for(const [block,levels] of Object.entries({A:20,B:32,C:48})){
          for(let level=1;level<=levels;level++){
            const day=newDay()
            day.bookings=[]
            rooms.forEach((room,index)=>{
              slots.forEach((_,slot)=>{
                seed=(Math.imul(seed,1664525)+1013904223)>>>0
                if(seed/4294967296<0.42){
                  const start=540+slot*30
                  day.bookings.push({room:index,start,end:start+30,status:'예약',mine:false})
                }
              })
            })
            rooms.forEach((room,index)=>{
              const code=block+'-'+String(level).padStart(2,'0')+'-'+room.id
              const free=slots.map((_,slot)=>!availability(day,index,540+slot*30,30,1,'화상'))
              inventory.push({code,size:room.size,free})
            })
          }
        }
        const options=values=>values.map(x=>`<option value="${x}">${x}</option>`).join('')
        view.classList.add('staff-view')
        consoleHeader(goals.staff,t('Choose a time and party size to compare available rooms. Sample bookings.','시간과 인원을 바꾸면 가능한 방과 가까운 시간대가 함께 바뀝니다. 모의 예약입니다.','時間と人数を変えて空室と前後の時間帯を比較します。模擬予約です。'))
        task.innerHTML=`<article class="panel finder"><div class="settings"><h2>${t('Video meeting · 30 min','화상 회의 · 30분','ビデオ会議・30分')}</h2>
        <div class="filters"><label>${t('People','인원','人数')}<select id="capacity">${options([7,1,2,3,4,5,6,8,9,10])}</select></label>
        <label>${t('Start','시작','開始')}<select id="hour">${options(slots)}</select></label>
        <label>${t('Building / floor / room','동 / 층 / 회의실','棟 / 階 / 会議室')}<input type="search" maxlength="12" id="place" placeholder="C · C-48 · C-48-F" autocomplete="off"></label></div>

        <div class="actions"><button class="primary" id="save">${t('Remember filters','조건 저장','条件を保存')}</button>
        <button id="forget">${t('Clear saved filters','저장 해제','保存を解除')}</button></div><p role="status"></p>
        </div><div class="choices">
        <div class="compare" role="group" aria-label="${t('Available rooms by start time','시작 시간별 빈 회의실 수','開始時刻別の空室数')}"></div>
        <output aria-live="polite"></output><div id="matches"></div></div></article>
        <details class="scope"><summary>${t('600 rooms · simulation assumptions','회의실 600개 · 모의 조건 보기','600室・シミュレーション条件')}</summary>
        <p class="note">${t('600 simulated rooms · A 20, B 32, C 48 floors · No booking','모의 회의실 600개 · A동 20층, B동 32층, C동 48층 · 예약 기능 없음','模擬会議室600室・A棟20階、B棟32階、C棟48階・予約不可')}</p>
        <p class="note">${t('Six repeated room profiles per floor. Fixed sample schedule, not a forecast.','층마다 같은 6개 회의실 유형을 반복한 고정 모의 일정입니다. 실제 수요 예측이 아닙니다.','各階で同じ6室の構成を使う固定の模擬日程です。実需予測ではありません。')}</p></details>${go('meeting',t('Explore the six-room example','회의실 6개의 예시 시간표 보기','6室の例を見る'))}`
        task.insertAdjacentHTML('beforeend','<div class="actions"><a href="'+rootPath+'demo/room-intelligence/campus/campus.html?role=staff&lang='+lang+'">'+t('Separate booking simulation','다른 일정으로 모의 예약하기','別の日程で予約を試す')+' →</a></div>')
        const [people,time]=task.querySelectorAll('select')
        time.value='10:00'
        const place=task.querySelector('#place')
        const results=task.querySelector('#matches')
        const output=task.querySelector('output')
        const status=task.querySelector('[role=status]')
        const key='labs-room-filters'
        const unavailable=t('Storage unavailable. Use the filters here.','저장할 수 없습니다. 현재 화면에서 조건을 바꿔 보세요.','保存できません。この画面で条件を変更してください。')
        const compare=task.querySelector('.compare')
        const picks=Array.from({length:3},()=>{
          const button=document.createElement('button')
          button.onclick=()=>{
            time.selectedIndex=Number(button.dataset.slot)
            time.onchange()
            picks.find(b=>b.getAttribute('aria-pressed')==='true').focus({preventScroll:true})
          }
          compare.append(button)
          return button
        })
        place.enterKeyHint='search'
        place.onkeydown=e=>{
          if(e.key==='Enter'&&!e.isComposing){
            e.preventDefault()
            results.querySelector('summary,button')?.focus()
          }
        }
        function fitSearch(){
          if(document.activeElement!==place)return
          const top=place.getBoundingClientRect().top
          const bottom=results.querySelector('summary,button')?.getBoundingClientRect().bottom
          const viewport=window.visualViewport
          const end=(viewport?.height||innerHeight)+(viewport?.offsetTop||0)
          if(bottom>end-8)window.scrollBy(0,Math.min(bottom-end+8,top-12))
        }
        place.addEventListener('focus',()=>requestAnimationFrame(fitSearch))
        window.visualViewport?.addEventListener('resize',fitSearch)
        window.addEventListener('resize',fitSearch)
        function update(){
          const slot=time.selectedIndex
          const query=place.value.trim().toUpperCase().replace(/[- ]/g,'').replace(/^([ABC])([1-9])([A-F]?)$/,'$10$2$3')
          const candidates=inventory.filter(r=>r.size>=+people.value&&r.code.replaceAll('-','').startsWith(query))
          const matches=candidates.filter(r=>r.free[slot]).sort((a,b)=>a.size-b.size)
          const start=Math.max(0,Math.min(slot-1,slots.length-3))
          const counts=picks.map((_,i)=>candidates.reduce((n,r)=>n+Number(r.free[start+i]),0))
          const max=Math.max(1,...counts)
          picks.forEach((button,i)=>{
            const index=start+i
            button.dataset.slot=index
            button.setAttribute('aria-pressed',String(index===slot))
            button.setAttribute('aria-label',slots[index]+' · '+counts[i]+t(' rooms available','실 가능','室空き'))
            button.innerHTML=`<span>${slots[index]}</span><strong>${counts[i]}</strong><i aria-hidden="true" style="width:${100*counts[i]/max}%"></i>`
          })
          output.textContent=time.value+' · '+matches.length+' / '+inventory.length+' · '+t('Available · fewest spare seats first','예약 가능 · 남는 좌석이 적은 순','空室・余席が少ない順')
          results.replaceChildren()
          if(!matches.length){
            const next=slots.findIndex((_,i)=>i>slot&&candidates.some(r=>r.free[i]))
            const reset=document.createElement('button')
            reset.textContent=next<0?t('Reset search','검색 초기화','検索をリセット'):t('Next opening','다음 빈 시간','次の空き')+' '+slots[next]
            reset.onclick=()=>{
              if(next<0){place.value='';people.value='7';time.value='10:00';place.focus()}
              else{time.selectedIndex=next;time.focus()}
              update()
            }
            results.append(reset)
            return
          }
          for(const room of matches.slice(0,3)){
            const card=document.createElement('details')
            const seat=t('seats','석','席')
            card.innerHTML=`<summary><strong>${room.code}</strong> · ${room.size} ${seat} · ${t('Spare','여유','余席')} ${room.size-people.value}</summary>
              <p>${t('30-minute slots · ○ free / × busy','30분 단위 · ○ 가능 / × 사용 중','30分単位・○ 空室 / × 使用中')}</p>
              <div class="slots">${slots.map((label,i)=>`<span class="${room.free[i]?'free':''} ${slot===i?'picked':''}">${label} ${room.free[i]?'○':'×'}</span>`).join('')}</div>`
            results.append(card)
          }
          if(matches.length>3)results.insertAdjacentHTML('beforeend','<p class="note">'+t('Top 3 · Narrow by building or floor','3개만 표시합니다. 동이나 층을 골라 보세요.','上位3室・棟や階で絞り込めます')+'</p>')
        }
        try{
          const saved=JSON.parse(localStorage.getItem(key))
          if(Array.isArray(saved)&&typeof saved[2]==='string')place.value=saved[2].slice(0,12)
          if(Array.isArray(saved)) [people,time].forEach((el,i)=>{if([...el.options].some(o=>o.value===saved[i]))el.value=saved[i]})
        }catch{status.textContent=unavailable}
        people.onchange=time.onchange=place.oninput=()=>{status.textContent='';update();fitSearch()}
        task.querySelector('#save').onclick=()=>{
          try{localStorage.setItem(key,JSON.stringify([people.value,time.value,place.value]));status.textContent=t('Saved on this browser','이 브라우저에 저장했습니다','このブラウザに保存しました')}catch{status.textContent=unavailable}
        }
        task.querySelector('#forget').onclick=()=>{
          try{localStorage.removeItem(key);status.textContent=t('Cleared','저장을 해제했습니다','解除しました')}catch{status.textContent=unavailable}
          people.value='7';time.value='10:00';place.value=''
          update()
        }
        update()
      } else {
        await load('building-failure-lab/model.js')
        operations()
      }
    }catch{
      task.innerHTML=`<p role="alert">${t('Example unavailable','예시를 불러올 수 없습니다','読み込めません')}</p><button>${t('Retry','재시도','再試行')}</button>`
      task.querySelector('button').onclick=()=>location.reload()
    }finally{task.setAttribute('aria-busy','false')}
  })
})()
