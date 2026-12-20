(() => {
  const lang = document.documentElement.lang
  const t = (en,ko,ja) => ({en,ko,ja})[lang]
  const names = {
    desk:t('Control room','관리실','管理室'),
    field:t('On site','현장 점검','現場点検'),
    owner:t('Building owner','건물 소유주','建物所有者'),
    staff:t('Resident staff','상주 직원','常駐スタッフ'),
    guest:t('Visitor','방문객','来訪者')
  }
  const goals = {
    desk:t('Compare recovery','복구 결과 비교','復旧を比較'),
    field:t('Check one room','한 곳 점검','1室を点検'),
    owner:t('Review open issues','미해결 건 확인','未解決の確認'),
    staff:t('Find a meeting room','회의실 찾기','会議室を探す'),
    guest:t('Show visit details','방문 장소 확인','訪問先を確認')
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
  .staff-view{padding-top:8px}
  .staff-view>.actions{margin:4px 0;gap:5px}
  .staff-view>.actions a{min-height:44px;padding:5px 10px;font-size:15px}
  html .staff-view h1{margin:12px 0 4px;font-size:clamp(25px,3vw,38px)}
  .staff-view .note{margin:6px 0;font-size:14px;line-height:1.4}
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
    .staff-view>.actions a{font-size:14px;padding:4px 7px}
    .finder .compare button{padding:5px 8px}
    .staff-view .finder details{margin:5px 0;padding:0 9px}
  }
  @media(max-width:760px) and (max-height:690px){
    .staff-view>small,.staff-view .finder h2{display:none}
    .staff-view .finder{margin:4px 0;padding:8px;gap:4px}
    .staff-view>.actions a{padding:3px 5px}
    html .staff-view h1{font-size:21px;margin:4px 0}
    .staff-view .note{font-size:13px;margin:4px 0}
    .finder .filters label{line-height:1.3}
  }
`
  document.head.append(style)
  if (!Object.hasOwn(names,role)) {
    addEventListener('DOMContentLoaded',()=>{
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
        Object.entries(names).map(([key,name])=>`<a href="?role=${key}&amp;lang=${lang}"><strong>${goals[key]}</strong><small>${name}</small></a>`).join('')+'</div>')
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
    document.title=names[role]+' · Aetherion Labs'
    const home='./?lang='+lang
    const back=role==='guest'?'':`<a href="${home}#roles">← ${t('Guide','가이드','ガイド')}</a>`
    const langs=['en','ko','ja'].map((l,i)=>`<a href="${rootPath}${l==='en'?'':l+'/'}?role=${role}&amp;lang=${l}" lang="${l}">${['English','한국어','日本語'][i]}</a>`).join('')
    view.innerHTML=`<small>AETHERION LABS · ${names[role]}</small><div class="actions">${back}${langs}</div>
      <h1>${goals[role]}</h1><p class="note">${t('Synthetic example · No live connection. Views do not enforce permissions.','합성 예시 · 실제 연동 없음 · 화면 구분은 접근권한을 설정하지 않습니다.','模擬データ・実機接続なし。表示の切り替えは権限管理ではありません。')}</p>
      <div id="task" aria-busy="true">…</div>`
    const task=view.querySelector('#task')
    const go=(slug,label)=>`<a href="${home}&amp;from=${role}#tour-${slug}">${label} →</a>`
    const minutes=t('min','분','分')
    try {
      if(role==='guest'){
        task.innerHTML=`<article class="panel"><h2>${t('Sample visit · Meeting room C','방문 예시 · C 회의실','来訪例・会議室 C')}</h2>
          <div class="metric">10:00</div><p>10:00 – 10:30</p>
          <p>${t('Show the room letter at reception. No installation, sign-in or booking required for this preview.','안내 데스크에 회의실 문자를 보여 주세요. 앱 설치나 가입 없이 보는 예시이며 실제 예약은 없습니다.','受付で部屋の記号を提示してください。インストール・登録不要の例で、実際の予約はありません。')}</p>
          <button class="primary" aria-pressed="false">${t('Show room letter','회의실 크게 보기','部屋を大きく表示')}</button>
          <div hidden style="font:bold 120px/1.3 system-ui;text-align:center">C</div></article>`
        const button=task.querySelector('button')
        button.onclick=()=>{
          const panel=button.nextElementSibling
          panel.hidden=!panel.hidden
          button.setAttribute('aria-pressed',String(!panel.hidden))
        }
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
        task.innerHTML=`<article class="panel finder"><div class="settings"><h2>${t('Video meeting · 30 min','화상 회의 · 30분','ビデオ会議・30分')}</h2>
        <div class="filters"><label>${t('People','인원','人数')}<select id="capacity">${options([7,1,2,3,4,5,6,8,9,10])}</select></label>
        <label>${t('Start','시작','開始')}<select id="hour">${options(slots)}</select></label>
        <label>${t('Building / floor / room','동 / 층 / 회의실','棟 / 階 / 会議室')}<input type="search" maxlength="12" id="place" placeholder="C · C-48 · C-48-F" autocomplete="off"></label></div>

        <div class="actions"><button class="primary" id="save">${t('Remember filters','조건 저장','条件を保存')}</button>
        <button id="forget">${t('Clear saved filters','저장 해제','保存を解除')}</button></div><p role="status"></p>
        </div><div class="choices">
        <div class="compare" role="group" aria-label="${t('Available rooms by start time','시작 시간별 빈 회의실 수','開始時刻別の空室数')}"></div>
        <output aria-live="polite"></output><div id="matches"></div></div></article>
        <details class="scope"><summary>${t('600 rooms · simulation assumptions','600실 · 모의 조건 보기','600室・シミュレーション条件')}</summary>
        <p class="note">${t('600 simulated rooms · A 20, B 32, C 48 floors · No booking','모의 회의실 600개 · A동 20층, B동 32층, C동 48층 · 예약 기능 없음','模擬会議室600室・A棟20階、B棟32階、C棟48階・予約不可')}</p>
        <p class="note">${t('Six repeated room profiles per floor. Fixed sample schedule, not a forecast.','층마다 같은 6개 회의실 유형을 반복한 고정 모의 일정입니다. 실제 수요 예측이 아닙니다.','各階で同じ6室の構成を使う固定の模擬日程です。実需予測ではありません。')}</p></details>${go('meeting',t('Explore the six-room example','6실 예시 시간표 보기','6室の例を見る'))}`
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
          output.textContent=time.value+' · '+matches.length+' / '+inventory.length+' · '+t('Available · fewest spare seats first','이용 가능 · 빈 좌석 적은 순','空室・余席が少ない順')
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
          if(matches.length>3)results.insertAdjacentHTML('beforeend','<p class="note">'+t('Top 3 · Narrow by building or floor','상위 3개 · 동이나 층으로 좁혀 보세요','上位3室・棟や階で絞り込めます')+'</p>')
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
        const sample=(minute,ok)=>timeline(['North','South'],minute,ok)
        const now=sample(30,true)
        const pending=now.zones.filter(z=>z.stopped).map(z=>z.name).join(' · ')
        if(role==='field'){
          task.innerHTML=`<article class="panel"><small>01 / 01 · +30 ${minutes}</small>
          <h2>Lab · ${t('Supply check','급기 점검','給気点検')}</h2>
          <p>${t('The model shows no supply. Choose a simulated observation.','모델에서 급기가 중단됐습니다. 모의 관찰 결과 하나를 고르세요.','モデル上で給気が停止中です。模擬確認結果を選んでください。')}</p>
          <p role="status"></p></article><div class="actions touch"></div>`
          const state=task.querySelector('[role=status]')
          const actions=task.querySelector('.touch')
          let interacted=false
          function show(value='',done=false){
            state.textContent=value ? (done?t('Local note','화면 내 기록','画面内の記録'):t('Review','확인','確認'))+' · '+value : t('Unchecked','미점검','未確認')
            actions.replaceChildren()
            function action(title,fn){
              const b=document.createElement('button')
              b.textContent=title;b.onclick=()=>{interacted=true;fn()}
              if(!actions.childElementCount)b.className='primary'
              actions.append(b)
            }
            if(!value){
              for(const label of [t('No air','급기 없음','給気なし'),t('Uncertain','판단 보류','保留')])action(label,()=>show(label))
            }else{
              if(!done)action(t('Confirm','확인','確定'),()=>show(value,true))
              action(done?t('Undo','되돌리기','元に戻す'):t('Cancel','취소','取消'),()=>show())
            }
            if(interacted)actions.firstChild.focus()
          }
          show()
          task.insertAdjacentHTML('beforeend','<a href="?role=desk&amp;lang='+lang+'">← '+names.desk+'</a>')
        }else{
          const chart=(ok,title)=>`<article class="panel"><h2>${title}</h2>
            <p>${t('People without supply air','급기 중단 영향 인원','給気停止の影響人数')}</p>
            ${[0,10,20,30].map(m=>{
              const n=sample(m,ok).people
              return `<div class="point"><span>${m} ${minutes}</span><span class="track"><i style="width:${100*n/72}%"></i></span><strong>${n}</strong></div>`
            }).join('')}</article>`
          task.innerHTML=`<p>${t('Both fans stop at minute 10. Standby starts at minute 20 in the recovery case.','10분에 두 팬이 멈추고 복구 사례에서는 20분에 예비 팬이 가동됩니다.','10分で両ファンが停止し、復旧例では20分で予備ファンが起動します。')}</p>
          <div class="pair">${role==='desk'?chart(false,t('Start failed','기동 실패','起動失敗')):''}${chart(true,t('Partial recovery','부분 복구','一部復旧'))}</div>
          <article class="panel"><h2>${t('Unresolved rooms · partial recovery','미해결 공간 · 부분 복구','未復旧の部屋・一部復旧')} · 30 ${minutes}</h2>
          <div class="metric">${now.count} / ${now.zones.length}</div><p>${pending}</p></article>
          ${role==='desk'?'<div class="actions">'+go('fans',t('Compare on plan','도면 비교','図面で比較'))+'<a href="?role=field&amp;lang='+lang+'">'+t('Inspect Lab','Lab 점검','Lab 点検')+'</a></div>':''}`
        }
      }
    }catch{
      task.innerHTML=`<p role="alert">${t('Example unavailable','예시를 불러올 수 없습니다','読み込めません')}</p><button>${t('Retry','재시도','再試行')}</button>`
      task.querySelector('button').onclick=()=>location.reload()
    }finally{task.setAttribute('aria-busy','false')}
  })
})()
