;(()=>{
 // The release build includes both stylesheets in the cached guide script.
 // Keep the stylesheet links for unbundled previews and older browsers.
 const styles={"compact": "\n @media(min-width:900px){\n body:not(:has(iframe)){font-size:15px}\n body h1:not([class]){font-size:clamp(23px,2.15vw,32px);line-height:1.2;margin-block:12px 8px;letter-spacing:-.6px}\n body h2:not([class]){font-size:18px;line-height:1.35;margin-block:8px}\n body :is(button,select):not([class]):not([role=tab]):not(:has(svg,img,canvas)){font-size:13px;min-height:34px;padding-block:6px}\n body :is(th,td){font-size:13px;padding-block:6px}\n body main>section:not([class]){padding-block:14px}\n }\n @media(max-width:600px){\n body h1:not([class]){font-size:23px;line-height:1.22;margin-block:9px}\n body h2:not([class]){font-size:17px}\n }\n\n :where(main,article,section) :where(input[type=range],input[type=checkbox]){accent-color:#08796d}\n :where(main,article,section) :is(select,button,a,input,summary):focus-visible{outline:3px solid #cd8626;outline-offset:2px}\n :where(main,article,section) :is(th,td,output){font-variant-numeric:tabular-nums}\n @media(hover:hover){:where(article,section) button:enabled:hover{filter:brightness(.95)}}\n @media(pointer:coarse){:where(main,article,section) input[type=range]{min-height:28px}}\n @media(prefers-reduced-motion:no-preference){\n #profile i,#chart progress,.bars b{transition:width .24s,height .24s,background-color .2s}\n #plan button{transition:background-color .2s,border-color .2s}\n }\n #chart progress{border-radius:10px;overflow:hidden}\n #chart progress::-webkit-progress-bar{background:#cfe2df}\n #chart progress::-webkit-progress-value{background:linear-gradient(90deg,#01786c,#40b4a3);border-radius:10px}\n #board #plan button.free{box-shadow:inset 0 -3px #349582}\n #board #plan button.busy{background-image:repeating-linear-gradient(135deg,transparent 0 6px,#4766870a 6px 8px)}\n\n/* Only installed standalone guides reserve a navigation inset. */\nhtml:has(#labsPath){scroll-padding-top:var(--labs-clearance,0px)}\nhtml[data-labs-skin] :is(#clock,#clockB,#time,#stamp,time,#at,#elapsed,#hour,#metrics,output){\n font-variant-numeric:tabular-nums;letter-spacing:normal;line-height:1.4;overflow-wrap:anywhere\n}\nhtml[data-labs-skin] :is(#clock,#clockB,#time,time){font-weight:650}\nhtml[data-labs-skin] :is(#clock,#clockB){font-size:clamp(15px,1.2vw,18px)}\nhtml[data-labs-skin] :is(.transport,.quickFilters,.actions){row-gap:8px}\nhtml[data-labs-skin] :is(#toggleQuick,#tools,#workViz,#roles:not([hidden]),#message:not(:empty)){\n scroll-margin-block:6px\n}\nhtml[data-labs-skin=\"building-gym\"] :is(#toggleQuick,#workViz),\nhtml[data-labs-skin=\"room-intelligence\"] :is(#tools,#message:not(:empty)),\nhtml[data-labs-skin=\"occupancy-engine\"] #roles{top:var(--labs-clearance,0px)}\n@media(max-width:680px),(pointer:coarse){\n html[data-labs-skin] :is(.transport,.quickFilters,.actions,nav:not(#tabs)) :is(button,select):not([class]),\n html[data-labs-skin] :is(#play,#step,#next,#prev,#reset,#run,#confirm,#diff,#refresh,#example,#point){min-height:44px}\n html[data-labs-skin] input[type=range]{min-height:32px}\n}\n\n/* Keep the guide, transport and analysis panel on the same visual grid. */\n@media screen{\n html[data-labs-skin]{\n  --desk:#f1f5f8;--pane:#fff;--panel:#f1f6fa;--edge:#d6e2eb;--text:#152f45;--sub:#50677c;--focus:#006e66;\n  --data:#195cbb;--warn:#9a4518;--tint:#e2f4f0;--notice:#fff3de\n }\n html[data-labs-skin][data-theme=dark]{\n  color-scheme:dark;--desk:#0b1723;--pane:#142639;--panel:#1d3449;--edge:#38536c;\n  --text:#eff6ff;--sub:#b0c7dc;--focus:#78e0c7;--data:#90c7ff;--warn:#ffc087;\n  --tint:#123e42;--notice:#463428;--ls-paper:var(--desk);--ls-ink:var(--text);\n  --ls-pane:var(--pane);--ls-note:var(--sub);--ls-edge:var(--edge);--ls-mint:var(--focus)\n }\n html[data-labs-skin] :where(button,select,input,a,summary){touch-action:manipulation}\n html[data-labs-skin] :where(button,select,summary){cursor:pointer}\n html[data-labs-skin] button:disabled{cursor:default}\n html[data-labs-skin] :where(h1,h2,h3,p){text-wrap:pretty}\n html[data-labs-skin] :where(input[type=range]){accent-color:var(--focus);margin-inline:0}\n html[data-labs-skin] :is(#play,#dayPlay,#stAuto,#time,#clock,#dayHour,#speed){font-variant-numeric:tabular-nums;white-space:nowrap}\n html[data-labs-skin] :is(#play,#dayPlay,#stAuto){border-radius:9px;min-height:40px;padding-inline:12px}\n html[data-labs-skin] :is(.transport,.controls,#controls,.opts,.actions){align-items:center}\n html[data-labs-skin] :is(.transport,.controls,.opts,#controls) :is(button,select){min-height:38px;border-radius:8px}\n html[data-labs-skin] :is(#clock,time,#time,#clockB){letter-spacing:-.015em;font-weight:740}\n html[data-labs-skin] :is(td,th,output,.values,.metric,.stats,#numbers){font-variant-numeric:tabular-nums}\n html[data-labs-skin] :is(#controls,.transport,#deck,#viewer,.layout,#workspace) :is(input[type=range],button,select){box-sizing:border-box}\n html[data-labs-skin] #numbers strong{line-height:1.25;letter-spacing:-.025em}\n html[data-labs-skin] :where(table) tr{transition:background-color .18s}\n html[data-labs-skin] :where(input[type=range]){max-width:100%}\n html[data-labs-skin] :where(button,select,summary,a,input):focus-visible{outline:3px solid var(--data);outline-offset:3px}\n html[data-labs-skin] :is(.transport,#controls) input[type=range]{margin-inline:0}\n html[data-labs-skin][data-theme=dark] body{background:var(--desk);color:var(--text)}\n html[data-labs-skin][data-theme=dark] body :is(main,article,section,aside,form,nav,header,footer,.workspace,.panel,.sheet,.paper,.layout,.transport,.controls,.filters,.inputs,.actions,.options,.stats,.opts,.row,#metrics,#viewer,#controls,#content,#tabs,#deck,#overview,#analysisPanel,#chart,#panel,#quality,#replayPanel,#detail,#floorSummary,#audit,#review,#workspace,#board,#why,#nearby,#tools,#comparison,#plan,#view,#experiment,#stData,.sitePaths,.roomLinks,#entryLinks,.links,#settings,#study,.tripLead,#jump,#story,.st-nav,#workViz,details){\n  color:var(--text);background-color:var(--pane);border-color:var(--edge)\n }\n html[data-labs-skin][data-theme=dark] body :is(header,footer,.actions,.opts,.controls,.line,.row,.layout,.workspace,main>.legend,.links,.roomLinks,.sitePaths,#entryLinks,.filters,.st-nav,#settings,#jump,#study){background-color:transparent}\n html[data-labs-skin][data-theme=dark] body :is(#campus,#clockB,#time,time,#clock,#stamp,output,header b,header strong,header em,footer a,a:not([data-campus-entry]),summary,.mint,.good,#numbers strong){color:var(--focus)}\n html[data-labs-skin][data-theme=dark] body :is(h1,h2,h3,.title,#title,#headline,#zoneName,#status,#heading){color:var(--text)}\n html[data-labs-skin][data-theme=dark] body :is(p,small,label,.key,footer,.meta,.note,.caption,.legend,.explain,#reason,#context,#scope,#scale,#stamp,#recordStatus,#nextStep){color:var(--sub)}\n html[data-labs-skin][data-theme=dark] body :is(.blue,.data,.solo,#stats strong){color:var(--data)}\n html[data-labs-skin][data-theme=dark] body :is(.gold,.bad,.amber,.warning,.warn,#stats .bad){color:var(--warn)}\n html[data-labs-skin][data-theme=dark] body :is(input:not([type=range],[type=checkbox],[type=radio]),select,textarea,button:not([aria-pressed=true],[aria-selected=true],[data-z],.on,.active,.primary,.chosen,.selected,.floor,.seat,.busy,.free)){\n  color:var(--text);background-color:var(--panel);border-color:var(--edge)\n }\n html[data-labs-skin][data-theme=dark] body :is(button,[role=tab]):is(.on,.active,.chosen,.selected,.primary,[aria-pressed=true],[aria-selected=true]):not([data-z],.floor,.free,.busy),\n html[data-labs-skin][data-theme=dark] body :is(#play,#stAuto,#dayPlay,#go,#startWalk,#send,#confirm,#apply,#advance,#load,#locate,#suggestion,#peakLink){\n  background-color:var(--focus);color:#0c272d;border-color:var(--focus)\n }\n html[data-labs-skin][data-theme=dark] body :is(button,[role=tab]) :is(small,label,strong,b,em,span){color:inherit}\n html[data-labs-skin][data-theme=dark] body :is(table,tbody,td,th,tr,.metric,.metrics>div,.stats>div,.summary>div,.line,#stats,#numbers,#numbers>div,#values>div,.cells>div,.kpis>div,.plot,.paper){color:var(--text);border-color:var(--edge)}\n html[data-labs-skin][data-theme=dark] body :is(thead,th,#tourIntro,#experiment,#impact,#memo,#preview,#ticket,#numbers>div,#values>div,#feedback:not(:empty),#walk,#reason:not(:empty),#stData,#chart .head,#ab,#status:not(:empty),.metric.head,.air,.summary>div,.card,.stats>div,.kpis>div){\n  background-color:var(--panel);color:var(--text);border-color:var(--edge)\n }\n html[data-labs-skin][data-theme=dark] body :is(tbody,td,tr,table){background-color:transparent}\n html[data-labs-skin][data-theme=dark] body :is(tr.chosen,tr.focus,tr.active,tr.selected,td.chosen,th.chosen,tr:hover,#review,#profile,.current){background-color:var(--tint);color:var(--focus)}\n html[data-labs-skin][data-theme=dark] body :is(.warn,.bad,.alert,.warning,#why){background-color:var(--notice);color:var(--warn)}\n html[data-labs-skin][data-theme=dark] :is(#zoneBox,#numbers,#impact,#view,#detail,#summary,#summaryBox,#floorSummary,#stats,#panel,#viewer,#actions,.paper,.stats) :is(h2,h3,b,strong):not(button *){color:var(--text)}\n html[data-labs-skin][data-theme=dark] :is(#tourIntro,#experiment,#walk) :is(p,b,strong){color:var(--text)}\n html[data-labs-skin][data-theme=dark] body :is(#zones,#zones button,#zones b,#zones span,#plan button,.floor){color:#19364b}\n html[data-labs-skin][data-theme=dark] body :is(.floor,#plan button):not([aria-pressed=true]){background-color:#d8e7ef}\n html[data-labs-skin][data-theme=dark] body :is(input[type=range],.transport input[type=range]){background-color:transparent;accent-color:var(--focus)}\n html[data-labs-skin][data-theme=dark] body :is(#chart svg,svg#chart,svg#plot,#trend,canvas#chart){border-radius:8px;background:#e1ecf3}\n html[data-labs-skin][data-theme=dark] body :is(#plan,#chart,#viewer,#detail,main) :is(th,td) :is(a,small){color:var(--sub)}\n html[data-labs-skin][data-theme=dark] :is(#zoneBox,#desk,#impact,#chart,.shell){border-color:var(--edge)}\n html[data-labs-skin][data-theme=dark] :is(#info,#sunPanel,#experiment,.paper,.card,#viewer,#review,#plan) :is(p,small,label,summary){color:var(--sub)}\n html[data-labs-skin][data-theme=dark] .metric.gold :is(h2,strong,.hours),html[data-labs-skin][data-theme=dark] .legend .gold{color:var(--warn)}\n html[data-labs-skin][data-theme=dark] .metric.mint :is(h2,strong,.hours),html[data-labs-skin][data-theme=dark] .legend .mint{color:var(--focus)}\n}\n@media(prefers-reduced-motion:no-preference){\n html[data-labs-skin] :is(.bars b,#profile i,.bar>i,#plan button,progress,#floorTrack i,#summary i){transition:width .32s,height .32s,background-color .24s,transform .24s}\n html[data-labs-skin] :is(button,a,select){transition:background-color .16s,border-color .16s,color .16s}\n}\n@media(max-width:620px){\n html[data-labs-skin] :is(.transport,#controls,.controls) :is(select,button){min-height:40px}\n}\n\n/* Chart labels and status annotations keep their meaning in a dark panel. */\n@media screen{\n html[data-labs-skin][data-theme=dark] body :is(#story .st-label,#story .st-title,#story #stRead,#story #stWhy,#story #stStep,#story #stStamp,#story .st-fine,#bRead,#summary,#clarityChange,#panel #guide,#crossCaption,#floorSummary>*,#studioRead,.ls-note,.ls-note .context,.sun,#levelLabel,.timeHead #at,#lux,#lux b,#head,#sub,#difference,#pager #rank,.decision,.decision em,#events,#state,#peakCoverage,#pattern,#rainSlots,#wetRun,#rainTrend,#windowRain #recovery,#comparison #common,#coverage,#conditions,#msg,.axis span,#notice,.sheet strong,#dataState,#gv,#lv,#lv2,#sv,.sheet aside,.sheet aside b,.row>b,article>div>strong,#rooms label strong,#map label strong,#controls #reviewRooms>strong,#trend:not(canvas),.legend span){color:var(--text)!important}\n html[data-labs-skin][data-theme=dark] body :is(.st-main .st-guide label,#request label,.st-main .st-guide p,details summary,#floorSummary a,#qname,#qsub,#selectors label,#panel #guide,#effect,#tradeoff,#zoneDetail,#estimates,#wetBounds,#detourResult,#uncertain,#rampResult,#skyDelta,#trend:not(canvas),.decision,.decision em,#travel #detour,#hour>div,.roomLinks a,.ls a,.ls a strong,.sitePaths a,.sitePaths a span){\n  color:var(--text)!important;background-color:var(--panel)!important;border-color:var(--edge)\n }\n html[data-labs-skin][data-theme=dark] body :is(.sun,#qname,#qsub,#selectors label,#request label,#floorSummary a,details summary,.st-main .st-guide p){background-color:transparent!important}\n html[data-labs-skin][data-theme=dark] body :is(#metrics>div,.metrics>div,#hour>div,#bleRows>div,#workBox,#skyDelta,#effect,#sunPanel,#workViz,#levelLabel,#tradeoff,#zoneDetail,#estimates,.zoneReview,.st-guide){background-color:var(--panel)!important;color:var(--text)!important}\n html[data-labs-skin][data-theme=dark] body :is(#tradeoff,#metrics,.metrics,#hour,#bleRows,#detour,#zoneDetail,#estimates,#effect,#skyDelta,#workBox,#levelLabel) :is(div,strong,b,small,span,label){color:var(--text)!important}\n html[data-labs-skin][data-theme=dark] body :is(#bleRows>div,#floors .floor):not(.warn) :is(b,small){color:inherit!important}\n html[data-labs-skin][data-theme=dark] body :is(.mistake,#zones .bad b,#zoneBox .key>span,.rust,#pm,#readouts .inside,#inside){color:var(--warn)!important}\n html[data-labs-skin][data-theme=dark] body :is(.purple,#co2,#readouts .out,#out){color:var(--data)!important}\n html[data-labs-skin][data-theme=dark] body :is(#scene .key,#levels button,#filters button,#pager button,td button,aside>#guide,#views button:not([aria-pressed=true]),#quick #reset){\n  background-color:var(--panel)!important;color:var(--text)!important;border-color:var(--edge)\n }\n html[data-labs-skin][data-theme=dark] body :is(#levels,#views,#filters,#pager) button[aria-pressed=true]{background-color:var(--focus)!important;color:#112b35!important}\n html[data-labs-skin][data-theme=dark] body #levels button :is(span,b){color:inherit!important}\n html[data-labs-skin][data-theme=dark] body :is(#levels button .dots,#levels button .dots *){color:revert}\n html[data-labs-skin][data-theme=dark] body :is(.floor.warn,#floors button.floor.warn){background:#733c22;color:#fff}\n html[data-labs-skin][data-theme=dark] body :is(#stateRows,#lampRows,#lightImpact,#dailyRows) tr:not(.chosen,.focus,.active,.selected,.warn) td{color:var(--text);background-color:var(--pane)}\n html[data-labs-skin][data-theme=dark] body :is(.zoneReview,.ls-note,#filters,.st-nav,.stage .overlay,.roomLinks){color:var(--text)}\n html[data-labs-skin][data-theme=dark] .stage .overlay{background:var(--pane);border-radius:8px;padding:6px 9px}\n html[data-labs-skin][data-theme=dark] #studio #view{color:var(--text)}\n html[data-labs-skin][data-theme=dark] body .ls a *{color:var(--text)}\n html[data-labs-skin][data-theme=dark] body .ls a[aria-current]{border-color:var(--focus)!important}\n}\n\n@media screen{\n html[data-labs-skin][data-theme=dark] body :is(#windowRain,#floorSummary,#recovery:not(button),#rooms main aside,#map details,.sheet details,#filters #quick,#workBox){background:var(--panel)!important;color:var(--text)!important}\n html[data-labs-skin][data-theme=dark] body :is(#rooms main aside b,details p>strong,#recovery>b,#recovery>small,#windowRain>*,#floorSummary>*):not(button){color:var(--text)!important}\n html[data-labs-skin=building-failure-lab][data-theme=dark] body main>a{color:var(--focus)!important}\n html[data-labs-skin][data-theme=dark] body #trend:not(canvas){border-color:var(--edge)}\n}\n\n@media screen {\n html[data-labs-skin=occupancy-engine][data-theme=dark] body #overview tr td:last-child{color:#ffdc93;background:#4a361d}\n html[data-labs-skin=occupancy-engine][data-theme=dark] body #trend #chart #series{background:#172b38}\n html[data-labs-skin=building-gym] body>[data-campus-entry]{width:92%;max-width:1030px;margin:8px auto!important;padding:8px 13px!important;box-sizing:border-box}\n}\nhtml[data-labs-skin=building-gym][data-theme=dark] body .stage .hint{\n color:#f5faff;background:#192e40;padding:3px 8px;border-radius:6px\n}\n\n/* Match the top controls without resizing the viewports below them. */\nhtml[data-labs-skin=city] body:has(>#labsPath){padding-top:min(4vw,16px)}\nhtml[data-labs-skin=building-gym] body:has(>#labsPath)>nav:has(~iframe){padding-inline:max(10px,2%)}\n@media(max-width:980px){\n html[data-labs-skin=building-gym] body:has(>#labsPath)>nav:has(~iframe){padding-inline:10px}\n html[data-labs-skin=building-gym] body:has(>#labsPath)>main:has(#online):has(#steps){padding-inline:10px}\n}\n@media(max-width:380px){\n html[data-labs-skin=building-gym] main:has(#online) #steps{flex-wrap:wrap}\n html[data-labs-skin=building-gym] main:has(#online) #steps button{flex:1 1 45%;white-space:normal;min-height:44px}\n}\n@media(min-width:820px){\n html[data-labs-skin=occupancy-engine] body:has(>#labsPath):has(>main#viewer){padding-top:16px}\n}\n\nbody:has(>#labsPath) #searchBar:has(#query) #query{flex:1 1 0;width:0;min-width:0}\nbody:has(>#labsPath) #searchBar:has(#query) #clear{flex:none;white-space:nowrap}\n", "guide": "\n :host(:lang(ja)) section{word-break:normal}:host{--ink:#142f38;--muted:#49616b;--accent:#066b60;--line:#cedddc;--wash:#eaf3f1;--button:#08675d;--label:#fff}\n :host([data-night]){--ink:#edf5f3;--muted:#b3c6c6;--accent:#87e0c0;--line:#344b4b;--wash:#1c2e2f;--button:#95e2c9;--label:#102523}\n *{box-sizing:border-box}\n section{font:14px/1.5 system-ui,sans-serif;color:var(--ink);text-align:left;letter-spacing:0;word-break:keep-all;overflow-wrap:anywhere;max-width:var(--rail);margin:auto;padding:0 var(--gutter);container-type:inline-size}\n nav,.actions,a,button,.crumbs,.intro{display:flex;align-items:center}\n nav{justify-content:space-between;gap:8px;padding:6px 0}\n .crumbs{gap:12px}\n a,button{font:600 13px/1.35 system-ui;gap:6px;color:var(--accent);cursor:pointer;text-decoration:none;min-height:36px;padding:0;background:none;border:0}\n .up{font-weight:500;color:var(--muted)}\n .sep{width:6px;height:6px;border-right:1px solid var(--muted);border-top:1px solid var(--muted);transform:rotate(45deg);opacity:.65}\n #toggle{border:1px solid var(--line);border-radius:9px;padding:0 11px;color:var(--ink)}\n #toggle:after{content:'';width:6px;height:6px;border:solid currentColor;border-width:0 1.5px 1.5px 0;transform:rotate(45deg);margin:-3px 2px 0 5px}\n #toggle[aria-expanded=true]:after{transform:rotate(225deg);margin-top:3px}\n #toggle:hover,#toggle[aria-expanded=true]{background:var(--wash)}\n a:hover{text-decoration:underline}\n button:focus-visible,a:focus-visible{outline:3px solid #da962d;outline-offset:3px}\n .intro{justify-content:space-between;gap:18px;padding:5px 0 16px}\n strong{display:block;font-size:clamp(17px,2.1cqw,22px);line-height:1.35;font-weight:700;letter-spacing:-.025em;text-wrap:balance}\n p{margin:4px 0 0;color:var(--muted);line-height:1.5}\n .inner{border-bottom:1px solid var(--line)}\n #more{padding:15px 18px;background:var(--wash);border-radius:12px;margin:0 0 14px}\n #more b{font-size:13px;color:var(--accent)}\n #more p{max-width:78ch}\n .actions{gap:20px;flex-wrap:wrap;margin-top:10px}\n #go,#launch,#float{background:var(--button);color:var(--label);border-radius:9px;padding:0 15px;min-height:40px;flex:none}\n #float{position:fixed;bottom:max(14px,env(safe-area-inset-bottom));right:14px;box-shadow:0 3px 12px #102c3924}\n [hidden]{display:none!important}\n @container(max-width:680px){nav{padding:6px 0}.intro{align-items:start;flex-direction:column;gap:9px;padding:4px 0 12px}p{font-size:13px}a,button{font-size:12px;min-height:40px}#toggle{padding:0 9px}.crumbs{gap:9px}#more{padding:12px}.actions{gap:6px 14px}#launch{min-height:40px}}\n @container(max-width:350px){#toggle svg{display:none}.crumbs{gap:6px}#toggle{padding:0 6px}}\n  .langtools{display:flex;gap:6px;align-items:center}select{height:38px;min-height:38px;border:1px solid var(--line);border-radius:8px;font:600 12px system-ui;color:var(--ink);background:var(--wash);padding:0 5px;cursor:pointer}\n @container(max-width:440px){nav{flex-wrap:wrap}.langtools{margin-left:auto;gap:3px}.crumbs{gap:7px}#toggle svg{display:none}#toggle{padding:0 5px}.langtools select{max-width:76px}.intro{gap:6px}}\n\n #toggle[aria-expanded=true]{background:var(--wash);border-color:var(--accent);color:var(--accent)}\n #more{border-inline-start:3px solid var(--accent);padding:10px 14px;margin-bottom:12px;border-radius:0 9px 9px 0;background:var(--wash)}\n #more p{margin:4px 0 0;line-height:1.55}\n .actions a:hover,.crumbs a:hover{text-decoration:underline;text-underline-offset:4px}\n select:focus-visible{outline:3px solid #da962d;outline-offset:3px}\n @media(pointer:coarse){.actions a,#go,#toggle,#language{min-height:44px}}\n @container(max-width:440px){.actions{gap:6px 14px}#more{padding:9px 10px}}\n\n .lead{display:flex;align-items:center;gap:12px}\n .mark{display:grid;flex:none;place-items:center;color:var(--accent);background:var(--wash);width:41px;height:41px;border-radius:12px}\n #toggle:after{transition:transform .2s}\n #toggle[aria-expanded=true]:after{transform:rotate(225deg);margin-top:4px}\n .actions a{min-height:36px}\n @container(max-width:600px){.lead{align-items:start;gap:8px}.mark{width:28px;height:28px;border-radius:8px}.mark svg{width:18px;height:18px}.lead p{margin-left:-36px;margin-top:6px}}\n @media(prefers-reduced-motion:reduce){#toggle:after{transition:none}}\n\n/* Shared guide navigation */\n:host{--paper:#f8fbfb;color-scheme:light}\n:host([data-night]){--paper:#102027;color-scheme:dark}\nsection{background:transparent}\n.inner{padding-top:1px}\nnav:not([data-pinned]){background:transparent}\n:host([data-console]) :is(#toggle,#language,#theme){background:var(--paper)}\n.anchor{width:100%}\nnav{background:var(--paper);padding-block:5px}\nnav[data-pinned]{position:fixed;top:0;z-index:2;box-shadow:0 1px var(--line),0 6px 14px #001a2514}\nnav :is(a,select,button),#go,#launch,#float,.actions a,#systemTheme{min-height:44px}\n#theme{width:44px;flex:none;justify-content:center;font:24px/1 system-ui;border:1px solid var(--line);border-radius:10px;color:var(--accent)}\n#theme:hover,#theme:focus-visible{background:var(--wash)}\n#systemTheme{padding-inline:10px;border:1px solid var(--line);border-radius:9px}\n#systemTheme[aria-pressed=true]{color:var(--label);background:var(--button)}\n.actions{gap:4px 14px}\n.intro{padding-bottom:12px}\n@container(max-width:425px){\n .crumbs{gap:5px}\n .crumbs a{min-width:44px}\n .crumbs a svg,#toggle:after{display:none}\n .langtools{gap:4px}\n #language{padding-inline:2px;max-width:72px}\n #toggle{padding-inline:7px}\n}\n@container(max-width:320px){\n .crumbs .up,.crumbs .sep{display:none}\n #toggle{font-size:11px;padding-inline:5px}\n .langtools{gap:3px}\n}\n@media(forced-colors:active){#theme,#toggle{border:1px solid ButtonText}}\n\n.crumbs a:first-child{white-space:normal;text-wrap:balance;line-height:1.2}\n@container(max-width:525px){\n .crumbs .up,.crumbs .sep{display:none}\n .crumbs a:first-child{font-size:12px;letter-spacing:-.02em}\n .langtools{flex:none}\n}\n\n@container(max-width:440px){\n nav{flex-wrap:nowrap;gap:6px}\n .crumbs,.crumbs a:first-child{min-width:0}\n .crumbs a:first-child{overflow-wrap:anywhere}\n}\n"}
 function attachStyle(target,name){
  if(!styles||!('adoptedStyleSheets' in target)||!window.CSSStyleSheet?.prototype.replaceSync)return false
  const sheet=new CSSStyleSheet()
  sheet.replaceSync(styles[name])
  target.adoptedStyleSheets=[...target.adoptedStyleSheets,sheet]
  return true
 }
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
     if(!attachStyle(document,'compact'))document.head.append(css)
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
 if(key==='/demo/room-intelligence/visitor.html')record.splice(1,3,
  ui('빈 회의실을 예약하고 찾아가 볼까요?','Can you book a room and find it?','空き会議室を予約して、行き方を確認しましょう'),
  ui('방을 고르고 모의 예약을 누른 뒤 내 예약에서 길을 확인하세요.','Choose a room and select Book demo. Open your bookings for directions.','部屋を選んで模擬予約し、自分の予約から経路を確認します。'),
  ui('방의 위치와 로비에서의 거리를 확인하세요. 예약이 겹치면 다른 시간을 선택할 수 있습니다.','Check the distance from the lobby. If the room is taken, try another time.','ロビーからの距離を確認します。予約が重なった場合は時間を変更できます。'))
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
 if(!document.getElementById('guideSkin')&&!attachStyle(document,'compact'))document.head.append(compact)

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
 const skin=document.getElementById('guideSkin')?.innerHTML||
   (attachStyle(shadow,'guide')?'':'<link rel="stylesheet" href="/demo/guide.css">')
 shadow.innerHTML=`${skin}<section aria-label="${ui('데모 안내','Demo guide','デモガイド')}"><div class="inner">
 <div class="anchor"><nav aria-label="${ui('페이지 이동','Navigation','ナビゲーション')}"><div class="crumbs"><a href="${home}">${arrow}${ui('에테리온 오픈소스', 'Aetherion Open Source', 'エテリオンのオープンソース')}</a><i class="sep"></i><a class="up" href="${parent}">${parent===project?(ui('프로젝트 소개','Project','概要')):(ui(lighting?'빌딩 에너지':'상위 데모','Parent demo','親デモ'))}</a></div>
 <div class="langtools"><select aria-label="Language / 언어 / 言語" id="language"><option value="ko">한국어</option><option value="en">English</option><option value="ja">日本語</option></select><button id="toggle" aria-expanded="false" aria-controls="more">${book}${ui('체험 가이드','Guide','ガイド')}</button></div></nav></div>
 <div class="intro"><div class="lead"><span class="mark">${symbol}</span><div><strong>${topic}</strong><p>${action}</p></div></div></div>
 <div id="more" hidden><b>${role} · ${ui('확인할 점','What to look for','確認すること')}</b><p>${result}</p><div class="actions"><button id="go">${ui(lighting?'제어 설정 보기 ↓':'첫 조작 위치 보기 ↓','Show controls ↓','操作箇所を表示 ↓')}</button><a href="${project}">${ui('기술과 소스 보기 ↗','Technology & source ↗','技術とソース ↗')}</a></div></div>
 </div></section><button hidden id="float">↑ ${ui('가이드','Guide','ガイド')}</button>`
 const more=shadow.getElementById('more')
 const browse=document.createElement('a')
 browse.href=home+'?lang='+lang+'#demos'
 browse.textContent=ui('다른 데모 찾기','Find another demo','他のデモを探す')
 more.querySelector('.actions').append(browse)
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
  if(key.endsWith('/lighting/studio.html'))node=document.querySelector('nav button[aria-pressed="true"]')||document.querySelector('button[onclick="showView(1)"]')
  if(key.includes('/room-intelligence/')&&key.endsWith('/visitor.html')){
   node=document.querySelector('#bookingQuick select')||document.querySelector('#view [data-key="start"]')||document.querySelector('#tabs button')||node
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
