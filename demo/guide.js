;(()=>{
 // The release build includes both stylesheets in the cached guide script.
 // Keep the stylesheet links for unbundled previews and older browsers.
 const styles={"compact": "\n @media(min-width:900px){\n body:not(:has(iframe)){font-size:15px}\n body h1:not([class]){margin-block:12px 8px}\n body h2:not([class]){font-size:18px;line-height:1.35;margin-block:8px}\n body :is(button,select):not([class]):not([role=tab]):not(:has(svg,img,canvas)){font-size:13px;min-height:34px;padding-block:6px}\n body :is(th,td){font-size:13px;padding-block:6px}\n body main>section:not([class]){padding-block:14px}\n }\n @media(max-width:600px){\n body h1:not([class]){margin-block:9px}\n body h2:not([class]){font-size:17px}\n }\n\n /* One title size on every demo, the same as the question in the shared bar. */\n html:has(#labsPath) body h1{font-size:20px!important;line-height:1.3!important;letter-spacing:-.03em!important}\n @media(min-width:760px){html:has(#labsPath) body h1{font-size:24px!important}}\n\n :where(main,article,section) :where(input[type=range],input[type=checkbox]){accent-color:#08796d}\n :where(main,article,section) :is(select,button,a,input,summary):focus-visible{outline:3px solid #cd8626;outline-offset:2px}\n :where(main,article,section) :is(th,td,output){font-variant-numeric:tabular-nums}\n @media(hover:hover){:where(article,section) button:enabled:hover{filter:brightness(.95)}}\n @media(pointer:coarse){:where(main,article,section) input[type=range]{min-height:28px}}\n @media(prefers-reduced-motion:no-preference){\n #profile i,#chart progress,.bars b{transition:width .24s,height .24s,background-color .2s}\n #plan button{transition:background-color .2s,border-color .2s}\n }\n #chart progress{border-radius:10px;overflow:hidden}\n #chart progress::-webkit-progress-bar{background:#cfe2df}\n #chart progress::-webkit-progress-value{background:linear-gradient(90deg,#01786c,#40b4a3);border-radius:10px}\n #board #plan button.free{box-shadow:inset 0 -3px #349582}\n #board #plan button.busy{background-image:repeating-linear-gradient(135deg,transparent 0 6px,#4766870a 6px 8px)}\n\n/* Only installed standalone guides reserve a navigation inset. */\nhtml:has(#labsPath){scroll-padding-top:var(--labs-clearance,0px)}\nhtml[data-labs-skin] :is(#clock,#clockB,#time,#stamp,time,#at,#elapsed,#hour,#metrics,output){\n font-variant-numeric:tabular-nums;letter-spacing:normal;line-height:1.4;overflow-wrap:anywhere\n}\nhtml[data-labs-skin] :is(#clock,#clockB,#time,time){font-weight:650}\nhtml[data-labs-skin] :is(#clock,#clockB){font-size:clamp(15px,1.2vw,18px)}\nhtml[data-labs-skin] :is(.transport,.quickFilters,.actions){row-gap:8px}\nhtml[data-labs-skin] :is(#toggleQuick,#tools,#workViz,#roles:not([hidden]),#message:not(:empty)){\n scroll-margin-block:6px\n}\nhtml[data-labs-skin=\"building-gym\"] :is(#toggleQuick,#workViz),\nhtml[data-labs-skin=\"room-intelligence\"] :is(#tools,#message:not(:empty)),\nhtml[data-labs-skin=\"occupancy-engine\"] #roles{top:var(--labs-clearance,0px)}\n@media(max-width:680px),(pointer:coarse){\n html[data-labs-skin] :is(.transport,.quickFilters,.actions,nav:not(#tabs)) :is(button,select):not([class]),\n html[data-labs-skin] :is(#play,#step,#next,#prev,#reset,#run,#confirm,#diff,#refresh,#example,#point){min-height:44px}\n html[data-labs-skin] input[type=range]{min-height:32px}\n}\n\n/* Keep the guide, transport and analysis panel on the same visual grid. */\n@media screen{\n html[data-labs-skin]{\n  --desk:#f1f5f8;--pane:#fff;--panel:#f1f6fa;--edge:#d6e2eb;--text:#152f45;--sub:#50677c;--focus:#006e66;\n  --data:#195cbb;--warn:#9a4518;--tint:#e2f4f0;--notice:#fff3de\n }\n html[data-labs-skin][data-theme=dark]{\n  color-scheme:dark;--desk:#0b1723;--pane:#142639;--panel:#1d3449;--edge:#38536c;\n  --text:#eff6ff;--sub:#b0c7dc;--focus:#78e0c7;--data:#90c7ff;--warn:#ffc087;\n  --tint:#123e42;--notice:#463428;--ls-paper:var(--desk);--ls-ink:var(--text);\n  --ls-pane:var(--pane);--ls-note:var(--sub);--ls-edge:var(--edge);--ls-mint:var(--focus)\n }\n html[data-labs-skin] :where(button,select,input,a,summary){touch-action:manipulation}\n html[data-labs-skin] :where(button,select,summary){cursor:pointer}\n html[data-labs-skin] button:disabled{cursor:default}\n html[data-labs-skin] :where(h1,h2,h3,p){text-wrap:pretty}\n html[data-labs-skin] :where(input[type=range]){accent-color:var(--focus);margin-inline:0}\n html[data-labs-skin] :is(#play,#dayPlay,#stAuto,#time,#clock,#dayHour,#speed){font-variant-numeric:tabular-nums;white-space:nowrap}\n html[data-labs-skin] :is(#play,#dayPlay,#stAuto){border-radius:9px;min-height:40px;padding-inline:12px}\n html[data-labs-skin] :is(.transport,.controls,#controls,.opts,.actions){align-items:center}\n html[data-labs-skin] :is(.transport,.controls,.opts,#controls) :is(button,select){min-height:38px;border-radius:8px}\n html[data-labs-skin] :is(#clock,time,#time,#clockB){letter-spacing:-.015em;font-weight:740}\n html[data-labs-skin] :is(td,th,output,.values,.metric,.stats,#numbers){font-variant-numeric:tabular-nums}\n html[data-labs-skin] :is(#controls,.transport,#deck,#viewer,.layout,#workspace) :is(input[type=range],button,select){box-sizing:border-box}\n html[data-labs-skin] #numbers strong{line-height:1.25;letter-spacing:-.025em}\n html[data-labs-skin] :where(table) tr{transition:background-color .18s}\n html[data-labs-skin] :where(input[type=range]){max-width:100%}\n html[data-labs-skin] :where(button,select,summary,a,input):focus-visible{outline:3px solid var(--data);outline-offset:3px}\n html[data-labs-skin] :is(.transport,#controls) input[type=range]{margin-inline:0}\n html[data-labs-skin][data-theme=dark] body{background:var(--desk);color:var(--text)}\n html[data-labs-skin][data-theme=dark] body :is(main,article,section,aside,form,nav,header,footer,.workspace,.panel,.sheet,.paper,.layout,.transport,.controls,.filters,.inputs,.actions,.options,.stats,.opts,.row,#metrics,#viewer,#controls,#content,#tabs,#deck,#overview,#analysisPanel,#chart,#panel,#quality,#replayPanel,#detail,#floorSummary,#audit,#review,#workspace,#board,#why,#nearby,#tools,#comparison,#plan,#view,#experiment,#stData,.sitePaths,.roomLinks,#entryLinks,.links,#settings,#study,.tripLead,#jump,#story,.st-nav,#workViz,details){\n  color:var(--text);background-color:var(--pane);border-color:var(--edge)\n }\n html[data-labs-skin][data-theme=dark] body :is(header,footer,.actions,.opts,.controls,.line,.row,.layout,.workspace,main>.legend,.links,.roomLinks,.sitePaths,#entryLinks,.filters,.st-nav,#settings,#jump,#study){background-color:transparent}\n html[data-labs-skin][data-theme=dark] body :is(#campus,#clockB,#time,time,#clock,#stamp,output,header b,header strong,header em,footer a,a:not([data-campus-entry]),summary,.mint,.good,#numbers strong){color:var(--focus)}\n html[data-labs-skin][data-theme=dark] body :is(h1,h2,h3,.title,#title,#headline,#zoneName,#status,#heading){color:var(--text)}\n html[data-labs-skin][data-theme=dark] body :is(p,small,label,.key,footer,.meta,.note,.caption,.legend,.explain,#reason,#context,#scope,#scale,#stamp,#recordStatus,#nextStep){color:var(--sub)}\n html[data-labs-skin][data-theme=dark] body :is(.blue,.data,.solo,#stats strong){color:var(--data)}\n html[data-labs-skin][data-theme=dark] body :is(.gold,.bad,.amber,.warning,.warn,#stats .bad){color:var(--warn)}\n html[data-labs-skin][data-theme=dark] body :is(input:not([type=range],[type=checkbox],[type=radio]),select,textarea,button:not([aria-pressed=true],[aria-selected=true],[data-z],.on,.active,.primary,.chosen,.selected,.floor,.seat,.busy,.free)){\n  color:var(--text);background-color:var(--panel);border-color:var(--edge)\n }\n html[data-labs-skin][data-theme=dark] body :is(button,[role=tab]):is(.on,.active,.chosen,.selected,.primary,[aria-pressed=true],[aria-selected=true]):not([data-z],.floor,.free,.busy),\n html[data-labs-skin][data-theme=dark] body :is(#play,#stAuto,#dayPlay,#go,#startWalk,#send,#confirm,#apply,#advance,#load,#locate,#suggestion,#peakLink){\n  background-color:var(--focus);color:#0c272d;border-color:var(--focus)\n }\n html[data-labs-skin][data-theme=dark] body :is(button,[role=tab]) :is(small,label,strong,b,em,span){color:inherit}\n html[data-labs-skin][data-theme=dark] body :is(table,tbody,td,th,tr,.metric,.metrics>div,.stats>div,.summary>div,.line,#stats,#numbers,#numbers>div,#values>div,.cells>div,.kpis>div,.plot,.paper){color:var(--text);border-color:var(--edge)}\n html[data-labs-skin][data-theme=dark] body :is(thead,th,#tourIntro,#experiment,#impact,#memo,#preview,#ticket,#numbers>div,#values>div,#feedback:not(:empty),#walk,#reason:not(:empty),#stData,#chart .head,#ab,#status:not(:empty),.metric.head,.air,.summary>div,.card,.stats>div,.kpis>div){\n  background-color:var(--panel);color:var(--text);border-color:var(--edge)\n }\n html[data-labs-skin][data-theme=dark] body :is(tbody,td,tr,table){background-color:transparent}\n html[data-labs-skin][data-theme=dark] body :is(tr.chosen,tr.focus,tr.active,tr.selected,td.chosen,th.chosen,tr:hover,#review,#profile,.current){background-color:var(--tint);color:var(--focus)}\n html[data-labs-skin][data-theme=dark] body :is(.warn,.bad,.alert,.warning,#why){background-color:var(--notice);color:var(--warn)}\n html[data-labs-skin][data-theme=dark] :is(#zoneBox,#numbers,#impact,#view,#detail,#summary,#summaryBox,#floorSummary,#stats,#panel,#viewer,#actions,.paper,.stats) :is(h2,h3,b,strong):not(button *){color:var(--text)}\n html[data-labs-skin][data-theme=dark] :is(#tourIntro,#experiment,#walk) :is(p,b,strong){color:var(--text)}\n html[data-labs-skin][data-theme=dark] body :is(#zones,#zones button,#zones b,#zones span,#plan button,.floor){color:#19364b}\n html[data-labs-skin][data-theme=dark] body :is(.floor,#plan button):not([aria-pressed=true]){background-color:#d8e7ef}\n html[data-labs-skin][data-theme=dark] body :is(input[type=range],.transport input[type=range]){background-color:transparent;accent-color:var(--focus)}\n html[data-labs-skin][data-theme=dark] body :is(#chart svg,svg#chart,svg#plot,#trend,canvas#chart){border-radius:8px;background:#e1ecf3}\n html[data-labs-skin][data-theme=dark] body :is(#plan,#chart,#viewer,#detail,main) :is(th,td) :is(a,small){color:var(--sub)}\n html[data-labs-skin][data-theme=dark] :is(#zoneBox,#desk,#impact,#chart,.shell){border-color:var(--edge)}\n html[data-labs-skin][data-theme=dark] :is(#info,#sunPanel,#experiment,.paper,.card,#viewer,#review,#plan) :is(p,small,label,summary){color:var(--sub)}\n html[data-labs-skin][data-theme=dark] .metric.gold :is(h2,strong,.hours),html[data-labs-skin][data-theme=dark] .legend .gold{color:var(--warn)}\n html[data-labs-skin][data-theme=dark] .metric.mint :is(h2,strong,.hours),html[data-labs-skin][data-theme=dark] .legend .mint{color:var(--focus)}\n}\n@media(prefers-reduced-motion:no-preference){\n html[data-labs-skin] :is(.bars b,#profile i,.bar>i,#plan button,progress,#floorTrack i,#summary i){transition:width .32s,height .32s,background-color .24s,transform .24s}\n html[data-labs-skin] :is(button,a,select){transition:background-color .16s,border-color .16s,color .16s}\n}\n@media(max-width:620px){\n html[data-labs-skin] :is(.transport,#controls,.controls) :is(select,button){min-height:40px}\n}\n\n/* Chart labels and status annotations keep their meaning in a dark panel. */\n@media screen{\n html[data-labs-skin][data-theme=dark] body :is(#story .st-label,#story .st-title,#story #stRead,#story #stWhy,#story #stStep,#story #stStamp,#story .st-fine,#bRead,#summary,#clarityChange,#panel #guide,#crossCaption,#floorSummary>*,#studioRead,.ls-note,.ls-note .context,.sun,#levelLabel,.timeHead #at,#lux,#lux b,#head,#sub,#difference,#pager #rank,.decision,.decision em,#events,#state,#peakCoverage,#pattern,#rainSlots,#wetRun,#rainTrend,#windowRain #recovery,#comparison #common,#coverage,#conditions,#msg,.axis span,#notice,.sheet strong,#dataState,#gv,#lv,#lv2,#sv,.sheet aside,.sheet aside b,.row>b,article>div>strong,#rooms label strong,#map label strong,#controls #reviewRooms>strong,#trend:not(canvas),.legend span){color:var(--text)!important}\n html[data-labs-skin][data-theme=dark] body :is(.st-main .st-guide label,#request label,.st-main .st-guide p,details summary,#floorSummary a,#qname,#qsub,#selectors label,#panel #guide,#effect,#tradeoff,#zoneDetail,#estimates,#wetBounds,#detourResult,#uncertain,#rampResult,#skyDelta,#trend:not(canvas),.decision,.decision em,#travel #detour,#hour>div,.roomLinks a,.ls a,.ls a strong,.sitePaths a,.sitePaths a span){\n  color:var(--text)!important;background-color:var(--panel)!important;border-color:var(--edge)\n }\n html[data-labs-skin][data-theme=dark] body :is(.sun,#qname,#qsub,#selectors label,#request label,#floorSummary a,details summary,.st-main .st-guide p){background-color:transparent!important}\n html[data-labs-skin][data-theme=dark] body :is(#metrics>div,.metrics>div,#hour>div,#bleRows>div,#workBox,#skyDelta,#effect,#sunPanel,#workViz,#levelLabel,#tradeoff,#zoneDetail,#estimates,.zoneReview,.st-guide){background-color:var(--panel)!important;color:var(--text)!important}\n html[data-labs-skin][data-theme=dark] body :is(#tradeoff,#metrics,.metrics,#hour,#bleRows,#detour,#zoneDetail,#estimates,#effect,#skyDelta,#workBox,#levelLabel) :is(div,strong,b,small,span,label){color:var(--text)!important}\n html[data-labs-skin][data-theme=dark] body :is(#bleRows>div,#floors .floor):not(.warn) :is(b,small){color:inherit!important}\n html[data-labs-skin][data-theme=dark] body :is(.mistake,#zones .bad b,#zoneBox .key>span,.rust,#pm,#readouts .inside,#inside){color:var(--warn)!important}\n html[data-labs-skin][data-theme=dark] body :is(.purple,#co2,#readouts .out,#out){color:var(--data)!important}\n html[data-labs-skin][data-theme=dark] body :is(#scene .key,#levels button,#filters button,#pager button,td button,aside>#guide,#views button:not([aria-pressed=true]),#quick #reset){\n  background-color:var(--panel)!important;color:var(--text)!important;border-color:var(--edge)\n }\n html[data-labs-skin][data-theme=dark] body :is(#levels,#views,#filters,#pager) button[aria-pressed=true]{background-color:var(--focus)!important;color:#112b35!important}\n html[data-labs-skin][data-theme=dark] body #levels button :is(span,b){color:inherit!important}\n html[data-labs-skin][data-theme=dark] body :is(#levels button .dots,#levels button .dots *){color:revert}\n html[data-labs-skin][data-theme=dark] body :is(.floor.warn,#floors button.floor.warn){background:#733c22;color:#fff}\n html[data-labs-skin][data-theme=dark] body :is(#stateRows,#lampRows,#lightImpact,#dailyRows) tr:not(.chosen,.focus,.active,.selected,.warn) td{color:var(--text);background-color:var(--pane)}\n html[data-labs-skin][data-theme=dark] body :is(.zoneReview,.ls-note,#filters,.st-nav,.stage .overlay,.roomLinks){color:var(--text)}\n html[data-labs-skin][data-theme=dark] .stage .overlay{background:var(--pane);border-radius:8px;padding:6px 9px}\n html[data-labs-skin][data-theme=dark] #studio #view{color:var(--text)}\n html[data-labs-skin][data-theme=dark] body .ls a *{color:var(--text)}\n html[data-labs-skin][data-theme=dark] body .ls a[aria-current]{border-color:var(--focus)!important}\n}\n\n@media screen{\n html[data-labs-skin][data-theme=dark] body :is(#windowRain,#floorSummary,#recovery:not(button),#rooms main aside,#map details,.sheet details,#filters #quick,#workBox){background:var(--panel)!important;color:var(--text)!important}\n html[data-labs-skin][data-theme=dark] body :is(#rooms main aside b,details p>strong,#recovery>b,#recovery>small,#windowRain>*,#floorSummary>*):not(button){color:var(--text)!important}\n html[data-labs-skin=building-failure-lab][data-theme=dark] body main>a{color:var(--focus)!important}\n html[data-labs-skin][data-theme=dark] body #trend:not(canvas){border-color:var(--edge)}\n}\n\n@media screen {\n html[data-labs-skin=occupancy-engine][data-theme=dark] body #overview tr td:last-child{color:#ffdc93;background:#4a361d}\n html[data-labs-skin=occupancy-engine][data-theme=dark] body #trend #chart #series{background:#172b38}\n}\nhtml[data-labs-skin=building-gym][data-theme=dark] body .stage .hint{\n color:#f5faff;background:#192e40;padding:3px 8px;border-radius:6px\n}\n\n/* Match the top controls without resizing the viewports below them. */\nhtml[data-labs-skin=city] body:has(>#labsPath){padding-top:min(4vw,16px)}\nhtml[data-labs-skin=building-gym] body:has(>#labsPath)>nav:has(~iframe){padding-inline:max(10px,2%)}\n@media(max-width:980px){\n html[data-labs-skin=building-gym] body:has(>#labsPath)>nav:has(~iframe){padding-inline:10px}\n}\n@media(min-width:820px){\n html[data-labs-skin=occupancy-engine] body:has(>#labsPath):has(>main#viewer){padding-top:16px}\n}\n\nbody:has(>#labsPath) #searchBar:has(#query) #query{flex:1 1 0;width:0;min-width:0}\nbody:has(>#labsPath) #searchBar:has(#query) #clear{flex:none;white-space:nowrap}\n\n/* These pages start right below the bar. Give the title the same room as elsewhere. */\nhtml[data-labs-skin=\"occupancy-engine\"] #labsPath{padding-bottom:8px}\n", "guide": ":host(:lang(ja)) section{word-break:normal}:host{--ink:#142f38;--muted:#49616b;--accent:#066b60;--line:#cedddc;--wash:#eaf3f1;--button:#08675d;--label:#fff}\n :host([data-night]){--ink:#edf5f3;--muted:#b3c6c6;--accent:#87e0c0;--line:#344b4b;--wash:#1c2e2f;--button:#95e2c9;--label:#102523}\n *{box-sizing:border-box}\n section{font:14px/1.5 system-ui,sans-serif;color:var(--ink);text-align:left;letter-spacing:0;word-break:keep-all;overflow-wrap:anywhere;max-width:var(--rail);margin:auto;padding:0 var(--gutter);container-type:inline-size}\n nav,.actions,a,button,.crumbs,.intro{display:flex;align-items:center}\n nav{justify-content:space-between;gap:8px;padding:6px 0}\n .crumbs{gap:12px}\n a,button{font:600 13px/1.35 system-ui;gap:6px;color:var(--accent);cursor:pointer;text-decoration:none;min-height:36px;padding:0;background:none;border:0}\n .up{font-weight:500;color:var(--muted)}\n .sep{width:6px;height:6px;border-right:1px solid var(--muted);border-top:1px solid var(--muted);transform:rotate(45deg);opacity:.65}\n #toggle{border:1px solid var(--line);border-radius:9px;padding:0 11px;color:var(--ink)}\n #toggle:after{content:'';width:6px;height:6px;border:solid currentColor;border-width:0 1.5px 1.5px 0;transform:rotate(45deg);margin:-3px 2px 0 5px}\n #toggle[aria-expanded=true]:after{transform:rotate(225deg);margin-top:3px}\n #toggle:hover,#toggle[aria-expanded=true]{background:var(--wash)}\n a:hover{text-decoration:underline}\n button:focus-visible,a:focus-visible{outline:3px solid #da962d;outline-offset:3px}\n .intro{justify-content:space-between;gap:18px;padding:5px 0 16px}\n strong,h1{display:block;margin:0;font-size:20px;line-height:1.3;font-weight:700;letter-spacing:-.03em;text-wrap:balance}\n @media(min-width:760px){.intro :is(strong,h1){font-size:24px}}\n p{margin:4px 0 0;color:var(--muted);line-height:1.5}\n .inner{border-bottom:1px solid var(--line)}\n #more{padding:15px 18px;background:var(--wash);border-radius:12px;margin:0 0 14px}\n #more b{font-size:13px;color:var(--accent)}\n #more p{max-width:78ch}\n .actions{gap:20px;flex-wrap:wrap;margin-top:10px}\n #go,#launch,#float{background:var(--button);color:var(--label);border-radius:9px;padding:0 15px;min-height:40px;flex:none}\n #float{position:fixed;bottom:max(14px,env(safe-area-inset-bottom));right:14px;box-shadow:0 3px 12px #102c3924}\n [hidden]{display:none!important}\n @container(max-width:680px){nav{padding:6px 0}.intro{align-items:start;flex-direction:column;gap:9px;padding:4px 0 12px}p{font-size:13px}a,button{font-size:12px;min-height:40px}#toggle{padding:0 9px}.crumbs{gap:9px}#more{padding:12px}.actions{gap:6px 14px}#launch{min-height:40px}}\n @container(max-width:350px){#toggle svg{display:none}.crumbs{gap:6px}#toggle{padding:0 6px}}\n  .langtools{display:flex;gap:6px;align-items:center}select{appearance:none;-webkit-appearance:none;height:38px;min-height:38px;border:1px solid var(--line);border-radius:8px;font:600 12px system-ui;color:var(--ink);background:var(--wash);padding:0 22px 0 9px;margin:0;cursor:pointer}\n  /* Our own arrow: Safari draws a wider one over the last letter of the language. */\n  .pick{position:relative;display:flex}.pick::after{content:\"\";position:absolute;right:9px;top:50%;width:5px;height:5px;margin-top:-5px;border:solid var(--ink);border-width:0 1.5px 1.5px 0;transform:rotate(45deg);pointer-events:none}\n @container(max-width:440px){nav{flex-wrap:wrap}.langtools{margin-left:auto;gap:3px}.crumbs{gap:7px}#toggle svg{display:none}#toggle{padding:0 5px}.pick select{padding:0 19px 0 7px}.pick::after{right:7px}.intro{gap:6px}}\n\n #toggle[aria-expanded=true]{background:var(--wash);border-color:var(--accent);color:var(--accent)}\n #more{border-inline-start:3px solid var(--accent);padding:10px 14px;margin-bottom:12px;border-radius:0 9px 9px 0;background:var(--wash)}\n #more p{margin:4px 0 0;line-height:1.55}\n .actions a:hover,.crumbs a:hover{text-decoration:underline;text-underline-offset:4px}\n select:focus-visible{outline:3px solid #da962d;outline-offset:3px}\n @media(pointer:coarse){.actions a,#go,#toggle,#language{min-height:44px}}\n @container(max-width:440px){.actions{gap:6px 14px}#more{padding:9px 10px}}\n\n #toggle:after{transition:transform .2s}\n #toggle[aria-expanded=true]:after{transform:rotate(225deg);margin-top:4px}\n .actions a{min-height:36px}\n @media(prefers-reduced-motion:reduce){#toggle:after{transition:none}}\n\n/* Shared guide navigation */\n:host{--paper:#f8fbfb;color-scheme:light}\n:host([data-night]){--paper:#102027;color-scheme:dark}\nsection{background:transparent}\n.inner{padding-top:1px}\nnav:not([data-pinned]){background:transparent}\n:host([data-console]) :is(#toggle,#language,#theme){background:var(--paper)}\n.anchor{width:100%}\nnav{background:var(--paper);padding-block:5px}\nnav[data-pinned]{position:fixed;top:0;z-index:2;box-shadow:0 1px var(--line),0 6px 14px #001a2514}\nnav :is(a,select,button),#go,#launch,#float,.actions a,#systemTheme{min-height:44px}\n#theme{width:44px;flex:none;justify-content:center;font:24px/1 system-ui;border:1px solid var(--line);border-radius:10px;color:var(--accent)}\n#theme:hover,#theme:focus-visible{background:var(--wash)}\n#systemTheme{padding-inline:10px;border:1px solid var(--line);border-radius:9px}\n#systemTheme[aria-pressed=true]{color:var(--label);background:var(--button)}\n.actions{gap:4px 14px}\n.intro{padding-bottom:12px}\n@container(max-width:425px){\n .crumbs{gap:5px}\n .crumbs a{min-width:44px}\n .crumbs a svg,#toggle:after{display:none}\n .langtools{gap:4px}\n #toggle{padding-inline:7px}\n}\n@container(max-width:320px){\n .crumbs .up,.crumbs .sep{display:none}\n #toggle{font-size:11px;padding-inline:5px}\n .langtools{gap:3px}\n}\n@media(forced-colors:active){#theme,#toggle{border:1px solid ButtonText}}\n\n.crumbs a:first-child{white-space:normal;text-wrap:balance;line-height:1.2}\n@container(max-width:525px){\n .crumbs .up,.crumbs .sep{display:none}\n .crumbs a:first-child{font-size:12px;letter-spacing:-.02em}\n .langtools{flex:none}\n}\n\n@container(max-width:440px){\n nav{flex-wrap:nowrap;gap:6px}\n .crumbs,.crumbs a:first-child{min-width:0}\n .crumbs a:first-child{overflow-wrap:break-word;word-break:keep-all}\n}\n\n/* One primary action. Links share an even grid on phones and the theme choice stays quiet. */\n#systemTheme[aria-pressed=true]{color:var(--accent);background:transparent;border-color:var(--accent)}\n.actions #systemTheme{margin-left:auto}\n@container(max-width:600px){\n .actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 12px}\n .actions #go{grid-column:1/-1;justify-content:center}\n .actions #systemTheme{margin-left:0;justify-content:center}\n}\n\n/* One-line bar above pages with their own title */\n#more strong{font-size:17px;margin-bottom:2px}\n#more strong~b{display:block;margin-top:8px}\n\n/* The line closes the bar on every demo. A title in the bar starts where a page's own title does. */\n.inner{border:0}\n.anchor{box-sizing:content-box;border-bottom:1px solid var(--line)}\n.intro{padding:10px 0 4px}\n#more{margin:12px 0}\n@container(max-width:800px){\n .crumbs .up,.crumbs .sep{display:none}\n .crumbs a:first-child{font-size:12px}\n}\n@container(max-width:360px){\n .langtools{gap:3px}\n #toggle{font-size:0;gap:0;min-width:44px;justify-content:center}\n #toggle svg{display:block;width:18px;height:18px}\n .crumbs a:first-child{font-size:11px;word-break:normal}\n}\n"}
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
  }else{
   // A demo opened in a window on the home page follows the theme chosen there.
   const follow=()=>{
    try{const chosen=window.parent.document.documentElement.dataset.theme;if(chosen)document.documentElement.dataset.theme=chosen}catch{}
   }
   follow()
   addEventListener('DOMContentLoaded',follow)
   addEventListener('load',follow)
  }
  return
 }
 // An iPhone enlarges the whole page when a field with small text gets focus, and leaves it enlarged.
 // A maximum scale prevents that. Pinch zoom keeps working, because iOS ignores the limit for gestures.
 if(/iPhone|iPod/.test(navigator.userAgent)){
  const viewport=document.querySelector('meta[name="viewport"]')
  if(viewport&&!viewport.content.includes('maximum-scale'))viewport.content+=',maximum-scale=1'
 }
 const pages={
 "/demo/floorplan-engine/index.html": ["시설 관리자", "휠체어가 통과하기 어려운 문은 어디일까요?", "예시 도면을 바꾼 뒤 휠체어가 통과하기 어려운 문을 찾아보세요.", "폭과 단차를 바꾸면 도달할 수 있는 방이 달라집니다. 저장한 JSON 파일은 길찾기에서 열 수 있습니다.", "plan", "/ko/floorplan-engine/", "/ko/floorplan-engine/"],
 "/demo/floorplan-engine/ifc.html": ["현장 담당자", "어느 문부터 실측해야 할까요?", "통과에 필요한 폭을 바꿔 문마다 남는 여유를 비교하세요.", "공개 설계 자료에서 가져온 치수입니다. 문을 열었을 때 실제로 쓸 수 있는 폭은 다를 수 있습니다.", "width", "/demo/floorplan-engine/", "/ko/floorplan-engine/"],
 "/demo/floorplan-engine/campus.html": ["방문객", "다른 층에는 어떻게 갈까요?", "층을 고른 뒤 출발지와 목적지를 바꿔 보세요.", "계단 이용 여부에 따라 경로가 달라집니다. 예시 건물에서 계산한 결과입니다.", "level", "/demo/floorplan-engine/", "/ko/floorplan-engine/"],
 "/demo/wayfinding/index.html": ["방문객", "가는 길에 문이 닫혀 있다면 어디로 돌아갈까요?", "목적지를 바꾸고 경로에 있는 문 하나를 닫아 보세요.", "거리를 비교하세요. 경로가 끊기면 통과를 막는 조건이 표시됩니다.", "to", "/ko/wayfinding/", "/ko/wayfinding/"],
 "/demo/wayfinding/building.html": ["설계 담당자", "어느 방까지 갈 수 있을까요?", "통과에 필요한 폭을 바꿔 보세요. 어느 방까지 갈 수 있나요?", "도면에서 확인할 수 없는 치수는 실제 현장에서 확인해야 합니다.", "width", "/demo/wayfinding/", "/ko/wayfinding/"],
 "/demo/wayfinding/robots.html": ["운영 관리자", "좁은 통로에서는 어느 로봇이 기다릴까요?", "재생한 뒤 로봇이 만나는 지점에서 일시 정지하세요.", "대기 위치와 도착 순서를 비교하세요. 실제 로봇에 명령을 보내지 않습니다.", "play", "/demo/wayfinding/", "/ko/wayfinding/"],
 "/demo/wayfinding/arrival.html": ["시설 관리자", "사람들이 어디서 기다릴까요?", "재생을 누르고 이동하는 사람과 대기 줄을 살펴보세요.", "조건을 바꿔 대기 줄의 변화를 비교하는 모의 실험입니다.", "play", "/demo/wayfinding/", "/ko/wayfinding/"],
 "/demo/wayfinding/studio.html": ["공간 설계자", "안내판을 어디에 두면 좋을까요?", "도면을 고르고 안내판 위치를 바꿔 보세요.", "경로를 따라 걸으며 갈림길에서 안내판이 보이는지 확인하세요.", "plan", "/demo/wayfinding/", "/ko/wayfinding/"],
 "/demo/wayfinding/grid.html": ["주차장 관리자", "출구까지 안내가 이어질까요?", "주차장을 바꾸고 화살표를 따라가세요.", "주차장 30곳은 서로 다른 배치를 시험하기 위해 만든 예시입니다.", "site", "/demo/wayfinding/", "/ko/wayfinding/"],

 "/demo/acoustic/room-decay/replay.html": [
  "건물 담당자",
  "회의실에서 복도로 나가면 목소리가 얼마나 울릴까요?",
  "‘들어 보기’를 누르고 자리를 바꿔 보세요.",
  "막대는 첫 소리보다 0.05초 넘게 늦게 온 울림의 비율입니다. 회의실 안 14%에서 문 바로 밖 29%로 늘었다가 2.5 m 밖에서는 20%로 줄어듭니다. 울림은 실제로 잰 기록이고 목소리는 계산으로 더했습니다. 자리마다 소리 크기가 얼마나 다른지는 기록에 없습니다.",
  "play",
  "/ko/acoustic/",
  "/ko/acoustic/"
 ],
 "/demo/building-failure-lab/air-replay/index.html": [
  "급식실 담당자",
  "후드를 언제 켜야 조리실에 남는 입자가 줄어들까요?",
  "‘2D 분석’을 누르고 후드를 켜기까지 걸리는 시간을 5분에서 0분으로 줄여 보세요.",
  "후드를 바로 켜면 한 시간 동안의 최고 농도가 306에서 187 µg/m³로 낮아집니다. 초록색은 후드로 빨려 들어간 입자, 주황색은 실내에 남은 입자, 파란색은 환기로 들어온 공기입니다. 모두 모의 실험 결과입니다.",
  "flatView",
  "/demo/building-failure-lab/",
  "/ko/building-failure-lab/"
 ],
 "/demo/building-failure-lab/air-replay/outdoor.html": [
  "시설 담당자",
  "실외 공기질 데이터가 다시 들어오면 곧바로 환기해도 될까요?",
  "‘재생’을 누르고 바로 환기할 때와 측정값을 더 확인한 뒤 환기할 때의 막대를 비교하세요.",
  "주황색은 측정값이 없거나 늦게 들어와 환기를 멈춘 시간입니다. 테두리만 있는 칸은 측정값을 추가로 확인한 시간입니다. 두 시간 연속 정상일 때만 환기를 재개하면 작동 상태가 바뀌는 횟수가 8회에서 4회로 줄지만, 총 4시간을 더 기다리게 됩니다.",
  "play",
  "/demo/building-failure-lab/air-replay/",
  "/ko/building-failure-lab/"
 ],
 "/demo/building-failure-lab/campus/campus.html": [
  "시설 담당자",
  "고장 난 공조기 중 어느 것부터 고칠까요?",
  "1번 공조기를 선택한 상태에서 ‘복구해 보기’를 누르세요.",
  "사람이 있는 구역 중 15분 뒤 CO₂ 농도가 1,000 ppm을 넘는 곳을 주황색으로 표시했습니다. B동 1~4층의 공조기를 고치면 고장 난 공조기는 6대에서 5대, 영향을 받는 구역은 144곳에서 120곳으로 줄어듭니다. 주황색이던 14곳은 모두 초록색으로 바뀝니다. 물음표는 기록이 부족해 점검 순서를 정하기 어려운 공조기입니다.",
  "work",
  "/demo/building-failure-lab/campus/",
  "/ko/building-failure-lab/"
 ],
 "/demo/building-failure-lab/campus/index.html": [
  "건물 관리자",
  "사무실이 답답하다는 연락이 오면 무엇부터 확인할까요?",
  "이용자 화면에서 ‘답답해요’를 고르고 ‘환기 요청 보내기’를 누르세요. 관리자 화면으로 바꿔 ‘점검 완료로 표시’를 누르면 어떻게 될까요?",
  "45분 뒤 사무실의 예상 CO₂ 농도는 그대로 둘 때 1,087 ppm, 지금 환기를 복구할 때 899 ppm입니다. 이용자 화면에서는 요청부터 관리자의 점검 결과까지 확인할 수 있습니다.",
  "feel",
  "/demo/building-failure-lab/",
  "/ko/building-failure-lab/"
 ],
 "/demo/building-failure-lab/index.html": [
  "시설 담당자",
  "환기팬 두 대가 멈추면 어느 방부터 다시 환기될까요?",
  "‘재생’을 누르세요. 경과 시간이 25분을 넘으면 ‘기동 실패’로 바꿔 몇 명이 영향을 받는지 비교해 보세요.",
  "예비 팬이 돌면 25분부터 북쪽 방에 바깥공기가 들어옵니다. 환기가 끊긴 방에 있는 사람은 32명으로 줄어듭니다. 예비 팬이 돌지 않으면 50분까지 72명 그대로입니다. 주황색 방은 사람이 있는데도 바깥공기가 들어오지 않는 곳입니다.",
  "play",
  "/ko/building-failure-lab/",
  "/ko/building-failure-lab/"
 ],
 "/demo/building-gym/campus/fleet.html": [
  "조명 운영자",
  "건물 세 동에서 어느 구역의 조명부터 점검할까요?",
  "‘어디부터 점검할까요?’에서 ‘점검할 구역 전체’를 ‘통신 끊긴 조명’이나 ‘재실 신호 없음’으로 바꿔 보세요.",
  "사람이 있는데 어두운 구역이 먼저, 재실 신호가 없는 구역이 그다음, 빈 곳에 켜진 조명이 마지막입니다. 통신이 끊긴 조명은 밝기 60%에 머문 것으로 계산한 모의 값입니다.",
  "filter",
  "/demo/building-gym/campus/",
  "/ko/building-gym/"
 ],
 "/demo/building-gym/campus/index.html": [
  "건물주",
  "조명 장비와 층수에 따라 하루 전기요금이 얼마나 달라질까요?",
  "장비별 하루 전기요금에서 층수를 바꾸고, 켜기·끄기 전용과 밝기 조절을 번갈아 고르세요.",
  "시간 예약으로 켤 때와 비교한 하루 요금과 전력량이 나란히 나옵니다. 장비 가격은 빠져 있고, 건물은 가상입니다.",
  "floors",
  "/demo/building-gym/",
  "/ko/building-gym/"
 ],
 "/demo/building-gym/index.html": [
  "에너지 관리자",
  "사무실이 비었을 때 냉난방을 끄면 전기를 얼마나 아낄까요?",
  "여름, 겨울, 약한 난방, 센서 끊김을 차례로 누르세요.",
  "‘항상 켜 둠’과 ‘사람 있을 때만’을 비교해 보세요. 일주일간 쓴 전력량과 근무 중 실내 온도가 쾌적한 범위를 벗어난 시간을 함께 봅니다. 센서 신호가 끊기면 빈 사무실을 구분할 수 없어 두 방식의 전력량이 같아집니다. 모의 실험 결과입니다.",
  "trials",
  "/ko/building-gym/",
  "/ko/building-gym/"
 ],
 "/demo/building-gym/lighting/ble.html": [
  "설비 엔지니어",
  "천장 조명에 달린 수신기로 사람과 두고 간 기기를 구분할 수 있을까요?",
  "입실, 기기 방치, 수신 장애, 퇴실을 차례로 누르세요.",
  "기기만 남으면 확인 필요, 수신기가 꺼지면 알 수 없음으로 표시하고 조명 밝기는 그대로 둡니다. 신호는 모의이며 실제 BLE 장비로 측정하지 않았습니다.",
  "steps",
  "/demo/building-gym/lighting/",
  "/ko/building-gym/"
 ],
 "/demo/building-gym/lighting/index.html": [
  "조명 관리자",
  "사람이 없거나 햇빛이 드는 곳의 조명을 줄이면 하루에 전기를 얼마나 아낄까요?",
  "조명 정책에서 시간 예약과 재실 + 일광을 번갈아 고르고, 층별 점등 분포에서 구역을 하나 누르세요.",
  "막대그래프로 제어 방식별 하루 전력량을 비교하세요. 구역을 누르면 밝기가 달라진 이유를 볼 수 있습니다. 재실 미상을 켜면 비었는지 알 수 없는 구역은 불을 끄지 않습니다.",
  "mode",
  "/demo/building-gym/",
  "/ko/building-gym/"
 ],
 "/demo/building-gym/lighting/sites.html": [
  "조명 설계자",
  "시간에 따라 창가 조명을 얼마나 줄일 수 있을까요?",
  "하루 재생을 눌러 햇빛 방향과 창문 색을 따라간 뒤, 하늘을 흐림으로 바꾸세요.",
  "자연광이 많을수록 조명의 평균 출력이 낮아집니다. 건물 형태는 공개 자료를 바탕으로 만들고 조명은 가상으로 설치했습니다. 화면에 표시된 비율은 조명 출력입니다. 실제 절감률을 알려면 전력량을 비교해야 합니다.",
  "dayPlay",
  "/demo/building-gym/lighting/",
  "/ko/building-gym/"
 ],
 "/demo/building-gym/lighting/solar-replay/index.html": [
  "조명 제어 담당자",
  "일사량 측정값이 다시 들어오면 조명을 얼마나 빠르게 낮출까요?",
  "천천히, 중간, 바로를 차례로 누른 뒤, 돌아왔을 때의 햇빛을 400으로 바꾸세요.",
  "천천히 낮추면 1분에 1%p씩만 어두워지지만 전력을 더 씁니다. 400 W/m²에서는 37분이 걸리고 바로 낮출 때보다 165 Wh를 더 씁니다. 햇빛은 하루 실측 기록이고 조명은 가상이며, 200·400·800은 가정한 값입니다.",
  "speed",
  "/demo/building-gym/lighting/",
  "/ko/building-gym/"
 ],
 "/demo/building-gym/lighting/studio.html": [
  "조명 설계자",
  "건물에 따라 조명을 줄일 수 있는 곳이 어떻게 다를까요?",
  "정책 비교, 탈린공대 3D, 세계 9곳 3D, BLE 센서망 가운데 하나를 고르세요.",
  "탈린공대와 세계 9곳은 공개 자료로 만든 건물이고, 정책 비교는 가상 건물입니다. BLE 센서망은 블루투스 수신기가 달린 조명을 보여 줍니다. 사람과 조명은 모두 가상입니다.",
  "",
  "/demo/building-gym/lighting/",
  "/ko/building-gym/"
 ],
 "/demo/building-gym/lighting/twin.html": [
  "조명 관리자",
  "자연광을 활용해 조명을 줄이기 좋은 방은 어디일까요?",
  "‘따라 해보기’를 누르거나 ‘공간별 절감 지도’에서 방을 하나 고르세요.",
  "창가 쪽과 안쪽의 조명 출력이 따로 나오고, 자연광에 맞춰 줄일 때와 아닐 때의 하루 전력량을 비교합니다. 도면은 실제 건물이고 사람과 조명은 가상입니다.",
  "startWalk",
  "/demo/building-gym/lighting/",
  "/ko/building-gym/"
 ],
 "/demo/city/rain/rain.html": [
  "건물 관리자",
  "비가 얼마나 왔는지, 가장 가까운 관측소만 보면 될까요?",
  "지도에서 건물 위치를 눌러 보세요. 선택한 지점은 A, 가장 가까운 관측소는 B로 표시됩니다.",
  "처음 보이는 두 곳은 2.6 km 거리인데 하루 강수량이 30.2 mm와 5.6 mm로 5.4배 다릅니다. 재생을 누르면 두 합계가 언제 벌어졌는지 보입니다. ✕는 값이 없는 곳으로 0 mm와 다릅니다. 하루치 실측 기록이며 예보가 아닙니다.",
  "station",
  "/ko/city/",
  "/ko/city/"
 ],
 "/demo/elevator-lab/alerts.html": [
  "교통 운영자",
  "어느 역의 승강기가 언제까지 운행을 멈추나요?",
  "역을 눌러 공지 원문을 확인하세요. 재생하면 어느 역부터 운행 중단 공지가 나왔는지 볼 수 있습니다.",
  "막대는 공지에 적힌 운행 중단 기간입니다. 실제 운행을 멈춘 시간과는 차이가 있을 수 있습니다.",
  "lines",
  "/demo/elevator-lab/",
  "/ko/elevator-lab/"
 ],
 "/demo/elevator-lab/campus/index.html": [
  "건물 관리자",
  "출근 시간에 관리자와 이용자는 각각 무엇을 볼까요?",
  "관리실, 현장 점검, 건물 소유주, 입주사 직원, 방문객 화면을 바꿔 보세요.",
  "관리실에서 로봇의 출발 시각을 바꾸면 다른 화면에도 같은 시각이 표시됩니다.",
  "roles",
  "/demo/elevator-lab/",
  "/ko/elevator-lab/"
 ],
 "/demo/elevator-lab/campus/peak.html": [
  "시설 기획자",
  "승강기마다 운행 층을 나누면 몇 층에서 더 빨리 탈 수 있을까요?",
  "층당 40명과 200명을 바꿔 가며 두 방식의 대기 시간을 비교하세요.",
  "48층 건물에 층마다 40명이 있을 때는 2~13층에서만 더 빨리 탑니다. 전체 인원의 95%가 타기까지 걸리는 시간은 1분 14초에서 2분 32초로 늘어납니다. 반대로 층마다 200명이 몰리면 18분 2초에서 14분 15초로 줄어듭니다.",
  "staff",
  "/demo/elevator-lab/campus/",
  "/ko/elevator-lab/"
 ],
 "/demo/elevator-lab/index.html": [
  "로봇 도입 담당자",
  "우리 건물에서는 로봇을 언제 보내면 좋을까요?",
  "예시 건물을 고르거나 층수, 승강기, 근무 인원을 우리 건물에 맞게 입력하세요.",
  "승강기가 출근 인원을 감당하는지 먼저 알려주고, 승객 대기가 거의 늘지 않는 출발 시각을 추천합니다. 그래프에서 다른 시각을 누르면 대기가 얼마나 늘어나는지 보입니다.",
  "presets",
  "/ko/elevator-lab/",
  "/ko/elevator-lab/"
 ],
 "/demo/elevator-lab/recovery.html": [
  "관리실 담당자",
  "승강기가 다시 운행하면 대기 시간도 바로 줄어들까요?",
  "그래프에서 승객의 도착 시각을 누르세요. 운행이 중단됐을 때와 계속 운행했을 때의 대기 시간을 비교해 보세요.",
  "두 막대의 차이가 운행 중단으로 더 기다린 시간입니다. 운행을 재개해도 이 차이는 몇 분간 남습니다.",
  "plot",
  "/demo/elevator-lab/",
  "/ko/elevator-lab/"
 ],
 "/demo/occupancy-engine/campus/index.html": [
  "시설 담당자",
  "어느 층부터 직접 가서 확인할까요?",
  "‘미상’인 층을 누르고 ‘현장에서 확인하기’를 누르세요.",
  "‘미상’은 센서 정보만으로 몇 명이 있는지 알 수 없는 상태입니다. 빈방으로 보지 마세요. 화면 위에서 역할을 바꿔 같은 시각의 정보를 비교하세요. 인원은 실험용으로 만든 값입니다.",
  "levels",
  "/demo/occupancy-engine/",
  "/ko/occupancy-engine/"
 ],
 "/demo/occupancy-engine/campus/scale.html": [
  "관제 담당자",
  "어느 층에서 센서 신호가 끊겼을까요?",
  "‘다음’을 눌러 인원을 모르는 구역이 많은 층부터 보세요.",
  "각 층은 18개 구역으로 나뉩니다. ‘미상 18곳’이면 층 전체가 끊긴 것이므로 구역보다 층 통신 장비를 먼저 확인합니다. 인원은 실험용으로 만든 값입니다.",
  "next",
  "/demo/occupancy-engine/campus/",
  "/ko/occupancy-engine/"
 ],
 "/demo/occupancy-engine/index.html": [
  "조명·청소 담당자",
  "0명으로 표시된 층이 정말 비어 있을까요?",
  "‘0명 오판 확인’을 눌러 센서가 사람을 놓친 장면을 찾아보세요.",
  "그래프의 붉은 막대가 ‘놓친 사람’입니다. 빗금은 0명이 아니라 인원을 알 수 없는 시간입니다. 5개 층의 인원은 실험용으로 만든 값입니다.",
  "stNext",
  "/ko/occupancy-engine/",
  "/ko/occupancy-engine/"
 ],
 "/demo/occupancy-engine/room.html": [
  "조명 담당자",
  "아직 사람이 있는데 조명이 꺼질 수 있을까요?",
  "‘끄기 전 기다림’을 ‘5분’에서 ‘없음’으로 바꿔 보세요.",
  "‘빈방에 켜짐’은 11분 14초에서 1분 2초로 줄지만 ‘사람이 있는데 꺼짐’은 30초 그대로입니다. 인원은 한 방에서 2017년 12월 23일에 센 기록이고, 조명은 계산한 결과입니다.",
  "lampDelay",
  "/demo/occupancy-engine/",
  "/ko/occupancy-engine/"
 ],
 "/demo/room-intelligence/campus/campus.html": [
  "입주사 직원",
  "회의실 600개 중 어디가 비어 있을까요?",
  "‘시작’과 ‘이용 시간’, ‘인원’을 고르세요.",
  "처음 조건에서는 ‘예약 가능 400 / 600실’입니다. 추천한 방의 ‘예약 정보 확인’을 누르면 예약을 연습할 수 있습니다. 방과 예약은 실험용으로 만든 것입니다.",
  "start",
  "/demo/room-intelligence/",
  "/ko/room-intelligence/"
 ],
 "/demo/room-intelligence/campus/twin/index.html": [
  "회의실 관리자",
  "예약한 회의실에 실제로 사람이 있을까요?",
  "‘지금 확인 3’에서 ‘R1’과 ‘R78’을 비교해 보세요.",
  "R78은 12분째 비어 있어 ‘모의 예약 해제’를 누를 수 있습니다. R1은 10시 5분에 센서가 끊겨 비었는지 알 수 없으므로 예약을 그대로 둡니다. ‘가서 확인 (모의)’을 누르면 R1에 몇 명이 있었는지 나옵니다. 도면은 실제 건물이고 인원과 예약은 실험용으로 만든 값입니다. ‘실측 재생’의 CO₂만 실제 센서 기록입니다.",
  "reviewRooms",
  "/demo/room-intelligence/",
  "/ko/room-intelligence/"
 ],
 "/demo/room-intelligence/campus/visitor.html": [
  "입주사 직원·관리실",
  "회의실을 예약하면 관리실에는 어떻게 보일까요?",
  "‘모의 예약’을 누른 뒤 ‘관리실’을 열어 보세요.",
  "이용자가 바꾼 예약이 관리실 화면에도 바로 나타납니다. 데모에서만 쓰는 가상 예약입니다.",
  "stPeople",
  "/demo/room-intelligence/",
  "/ko/room-intelligence/"
 ],
 "/demo/room-intelligence/index.html": [
  "회의실 관리자",
  "예약자가 오지 않으면 언제 다른 사람이 써도 될까요?",
  "‘예약을 풀기 전 대기 시간’을 10분보다 길게 설정해 보세요.",
  "‘장애 시 보류’는 센서 신호가 끊긴 회의실의 예약을 유지합니다. 대기 시간을 10분에서 14분으로 늘리면 다른 팀이 쓸 수 있는 시간은 50분에서 46분으로 줄지만, 늦게 온 팀의 예약을 잘못 취소하는 경우는 1건에서 0건으로 줄어듭니다. ‘실측 하루’에서 실제 사무실 기록으로 비교해 보세요.",
  "g",
  "/ko/room-intelligence/",
  "/ko/room-intelligence/"
 ],
 "/demo/room-intelligence/visitor.html": [
  "입주사 직원",
  "빈 회의실을 예약하고 찾아가 볼까요?",
  "‘인원’과 시간을 고르고 ‘모의 예약’을 누르세요.",
  "‘내 예약’에 방과 시간, 로비에서 가는 길이 나옵니다. 연습용이라 실제 예약은 만들어지지 않습니다.",
  "stPeople",
  "/demo/room-intelligence/",
  "/ko/room-intelligence/"
 ],
 "/demo/building-gym/operations/office/index.html": [
  "시설 관리자",
  "불을 켜면 바로 밝아질까요?",
  "A실의 12:40과 13:05를 눌러 점등 신호, 밝기 설정, 천장 조도를 비교하세요.",
  "천장 센서에는 자연광과 조명이 함께 반영됩니다. 설정값만으로 실제 책상 위 밝기를 판단하기 어렵습니다.",
  "stories",
  "/demo/building-gym/operations/",
  "/ko/building-gym/"
 ],
 "/demo/building-gym/lighting/workplane/index.html": [
  "조명 관리자",
  "책상을 높이면 구석도 밝아질까요?",
  "80 cm에서 120 cm로 높인 뒤 가운데와 모서리의 측정값을 비교하세요.",
  "높이에 따른 변화는 위치마다 다릅니다. 자연광 탭에서는 층 평균과 개별 지점의 차이를 따로 확인하세요.",
  "levels",
  "/demo/building-gym/lighting/",
  "/ko/building-gym/"
 ],
 "/demo/building-failure-lab/air-replay/classroom/index.html": [
  "학교 시설 관리자",
  "창가와 반대편의 CO₂는 얼마나 달라졌을까요?",
  "C 교실에서 맞통풍을 시작한 뒤 10분 동안 2구역과 5구역의 변화를 보세요.",
  "각 센서가 기록한 변화량을 비교하세요. 교실 모형은 측정 위치를 설명하기 위한 예시입니다.",
  "play",
  "/demo/building-failure-lab/air-replay/",
  "/ko/building-failure-lab/"
 ],
 "/demo/building-gym/operations/school/index.html": [
  "학교 시설 관리자",
  "같은 공조기를 쓰는 세 교실의 차이는?",
  "13:45의 교실별 CO₂를 비교하세요. 전력량은 22실을 담당하는 공조기 전체 값입니다.",
  "세 교실의 농도 차이와 공조기 전체의 전력량을 구분하세요. 개별 교실의 소비량은 측정되지 않았습니다.",
  "events",
  "/demo/building-gym/operations/",
  "/ko/building-gym/"
 ],
 "/demo/city/kitakyushu/index.html": [
  "도시·시설 운영자",
  "같은 지점도 시간에 따라 어떻게 달라질까요?",
  "역 앞과 캠퍼스 중 한 곳을 고른 뒤 재생하거나 비교 카드를 눌러 시점을 바꿔 보세요.",
  "역 앞은 2025년의 방향별 통행량, 캠퍼스는 2018년의 냉난방 열 부하입니다. 연도와 단위가 달라 두 지역을 직접 비교할 수 없습니다.",
  "play",
  "/ko/city/",
  "/ko/city/"
 ]
}
 const key=location.pathname.replace(/\/$/,'/index.html')
 // Names of the pages that the bar leads back to.
 const places={
  '/demo/building-gym/operations/':['통합 운영','Operations','建物運用'],
  '/demo/wayfinding/':['길찾기','Routes','経路'],
  '/demo/floorplan-engine/':['도면','Plans','図面'],
  '/demo/building-failure-lab/':['환기 장애','Fan outage','換気障害'],
  '/demo/building-failure-lab/air-replay/':['조리실 후드','Kitchen hood','厨房フード'],
  '/demo/building-failure-lab/campus/':['환기 요청','Ventilation request','換気の依頼'],
  '/demo/building-gym/':['냉난방','Heating and cooling','冷暖房'],
  '/demo/building-gym/campus/':['조명 운영비','Lighting costs','照明の運用費'],
  '/demo/building-gym/lighting/':['업무층 조명','Office lighting','オフィス照明'],
  '/demo/elevator-lab/':['승강기 배차','Elevator dispatch','エレベーター配車'],
  '/demo/elevator-lab/campus/':['역할별 승강기','Elevators by role','役割別エレベーター'],
  '/demo/occupancy-engine/':['재실','Occupancy','在室'],
  '/demo/occupancy-engine/campus/':['층별 재실','Occupancy by floor','階別の在室'],
  '/demo/room-intelligence/':['회의실','Meeting rooms','会議室'],
 }
 // The studio opens the world sites inside its frame when the address names one.
 const shown=key.endsWith('/studio.html')&&location.search.includes('site=')?key.replace('studio','sites'):key
 const record=pages[shown]
 if(!record)return
 const lang=window.labLocale?.lang||document.documentElement.lang,en=lang==='en',ja=lang==='ja'
 const ui=(ko,en,jp)=>lang==='ko'?ko:lang==='ja'?jp:en
 const rows=[
 ["Facility manager", "Which door cuts off a room?", "Choose a sample plan and find a door that blocks a wheelchair.", "Changing the clear width or step can change which rooms are reachable. Save the JSON to open it in Wayfinding.", "施設管理者", "どのドアで通れなくなる？", "別の図面を選び、車いすが通れないドアを探します。", "幅や段差で行ける部屋が変わります。保存したJSONはWayfindingで開けます。"],
 ["Field technician", "Which door should you measure first?", "Change the required width and compare the clearance at each door.", "The dimensions come from a published design. Actual openings may be narrower.", "現場担当者", "どのドアから測る？", "必要な通行幅を変え、各ドアの余裕を比べます。", "公開設計図の寸法です。実際の有効幅は狭い場合があります。"],
 ["Visitor", "How do you reach a different floor?", "Select a floor, then change the starting point and destination.", "Compare routes with and without stairs in the sample building.", "来訪者", "別の階へどう行く？", "階を選び、出発地と目的地を変えます。", "サンプルの建物で階段を使う場合と使わない場合の経路を比べます。"],
 ["Visitor", "What changes when a door closes?", "Choose a destination and close a door on the route.", "Compare the distance. If no route remains, look for the condition that blocks passage.", "来訪者", "ドアを閉じるとどこを迂回する？", "目的地を選び、途中のドアを一つ閉じてみます。", "距離を比較します。通れなくなると、その原因が表示されます。"],
 ["Designer", "Which rooms are reachable?", "Change the required width and find rooms that lose their connection.", "Missing dimensions require verification on site.", "設計者", "どの部屋まで行ける？", "必要な幅を変えて行けなくなる部屋を探します。", "図面にない寸法は現地で確認してください。"],
 ["Operator", "Which robot waits in a shared passage?", "Start playback and pause as two routes meet.", "Compare waiting points and arrival order. No commands are sent to robots.", "運用担当者", "狭い通路でどのロボットが待つ？", "再生し、経路が交わる場所で一時停止します。", "待機位置と到着順を比較します。実機には指令を送りません。"],
 ["Facility manager", "Where do queues form?", "Play the scenario and follow people as they arrive and leave.", "Change the conditions and compare simulated queues.", "施設管理者", "どこに列ができる？", "再生して、人の動きと待ち行列を確認します。", "条件を変えて行列の変化を比べるシミュレーションです。"],
 ["Designer", "Where should the next sign go?", "Choose a plan and move a sign.", "Walk the route and check whether the sign is visible at each turn.", "設計者", "案内板はどこに置く？", "図面を選んで案内板を移動します。", "経路を歩き、分岐点で案内板が見えるかを確認します。"],
 ["Parking manager", "Can you follow the signs to the exit?", "Change the car park and follow the arrows.", "The 30 sample car parks represent different layouts.", "駐車場管理者", "出口まで案内が続く？", "駐車場を変えて矢印をたどります。", "30か所は異なる配置を比べるためのサンプルです。"],

 ["Building manager", "How much does a voice echo as you walk out of a meeting room?", "Press “Listen”, then change the spot.", "Bars show the share of echo: sound that comes more than 0.05 s after the first. It grows from 14% in the room to 29% just outside the door, then falls to 20% at 2.5 m. The echo was measured and the voice was added by calculation. The record has no loudness.", "建物管理者", "会議室から廊下へ出ると、声はどれくらい響く？", "「聴く」を押して、場所を変えてみてください。", "棒は、最初の音から0.05秒より後に届いた響きの割合です。会議室の中の14%からドアのすぐ外では29%に増え、2.5 m外では20%に下がります。響きは実測の記録で、声は計算で加えました。場所ごとの音の大きさの違いは記録にありません。"],
 ["School kitchen manager", "When should the hood start so fewer particles stay in the kitchen?", "Press 2D analysis, then move Hood delay from 5 to 0 minutes.", "The highest level in 60 minutes falls from 306 to 187 µg/m³. Green marks particles caught by the hood, orange marks particles left in the room and blue marks ventilation air. The values come from a model.", "給食室の担当者", "フードをいつ動かすと、調理室に残る粒子が減る？", "2D分析を押し、フードの遅れを5分から0分に動かします。", "60分間の最高濃度が306から187 µg/m³に下がります。緑はフードが捕らえた粒子、オレンジは室内に残る粒子、青は換気の空気です。モデルで計算した値です。"],
 ["Facility manager", "Should ventilation resume as soon as outdoor readings return?", "Press Play and compare the bars under Immediate and Confirm.", "Solid orange cells are hours stopped because a reading is missing or late. Outlined cells wait for more normal readings. With 2 normal hours, switches fall from 8 to 4 and the wait grows by 4 hours.", "施設担当者", "外気の記録が戻ったら、すぐに換気を再開してよい？", "再生を押し、即時再開と確認条件の下の帯を比べます。", "オレンジのマスは記録がない、または遅れたため換気を止めた時間、枠だけのマスは正常な記録を待った時間です。2時間連続で正常を確認すると切替回数は8回から4回に減り、待機は4時間増えます。"],
 ["Facility manager", "Which failed air handler comes first?", "Number 1 is selected. Press “Try the repair”.", "Orange marks occupied zones that pass 1,000 ppm CO₂ in 15 minutes. Repairing Building B, floors 1–4 lowers the faults from 6 to 5 and the affected zones from 144 to 120, and all 14 orange zones turn green. A question mark means there are no readings, so the unit cannot be ranked.", "施設担当者", "故障した空調機、どこから見る？", "1番が選ばれています。「復旧を試す」を押します。", "オレンジは15分後にCO₂が1,000 ppmを超え、人がいる区画です。B棟 1〜4階を復旧すると故障は6台から5台、影響区画は144から120に減り、オレンジの14区画がすべて緑に変わります。?は記録がなく順番を決められない空調機です。"],
 ["Building manager", "What does a manager check when someone reports stuffy air?", "Choose Stuffy, press Request ventilation, then press Mark as checked on the Manager side.", "The model puts office CO₂ at minute 45 at 1,087 ppm with no change and 899 ppm if restored now. The Occupant side then shows the request, the check and the result.", "建物管理者", "息苦しいという依頼が来たら、管理者は何を見て判断する？", "利用者画面で息苦しいを選んで換気を依頼するを押し、管理者画面で点検済みにするを押します。", "オフィスの45分のCO₂は、このままなら1,087 ppm、いま復旧すれば899 ppmと計算されます。利用者画面には依頼、管理者の点検、結果が順に表示されます。"],
 ["Facility manager", "Which rooms get air back first when two fans stop?", "Press Play. After minute 25, switch to Start fails and compare the number under Affected.", "When the spare fan starts, outdoor air reaches the north rooms at minute 25 and 32 people stay affected. When it fails, all 72 wait until minute 50. Orange marks occupied rooms without outdoor air.", "施設担当者", "換気ファンが2台止まると、どの部屋から換気が戻る？", "再生を押し、25分を過ぎたら起動失敗に切り替えて影響人数を比べます。", "予備ファンが動くと25分に北側の部屋へ外気が届き、影響人数は32人に減ります。動かないと50分まで72人です。オレンジは、人がいるのに外気が届かない部屋です。"],
 ["Lighting operator", "Which lights in three buildings need a check first?", "Under Which zones first?, change All zones to check to Light offline or No occupancy signal.", "Zones too dim for the people in them come first, zones with no occupancy signal second, and lights burning for nobody last. Lights that went offline are counted at a fixed 60% output. All values are simulated.", "照明管理者", "3棟のうち、どの区画の照明から点検する？", "「どこから点検する？」で「点検する区画すべて」を「通信断の照明」か「在室信号なし」に変えます。", "在室中なのに暗い区画が先、在室信号のない区画が次、無人で点いたままの照明が最後です。通信が切れた照明は明るさ60%のままと仮定した模擬の値です。"],
 ["Owner", "How do the equipment and the number of floors change the daily electricity cost?", "Under Daily electricity cost by equipment, change Floors and switch between On/off only and Dimmable.", "Each row shows the daily cost and energy next to running on Schedule. Equipment prices are left out and the building is virtual.", "建物所有者", "機器と階数で、1日の電気料金はどう変わる？", "機器別の1日の電気料金で階数を変え、点灯・消灯のみと調光対応を切り替えます。", "時間指定で点灯した場合と比べた1日の料金と電力量が並びます。機器の価格は含まず、建物は仮想です。"],
 ["Energy manager", "How much do energy and comfort change when heating and cooling stop in an empty office?", "Press Summer, Winter, Weak heat and Sensor lost in turn.", "Compare a week of electricity and uncomfortable hours for Always on and Only when occupied. Without the sensor nobody knows when the room is empty, so both offices use the same electricity. This is a simulation.", "エネルギー管理者", "人がいない時間に空調を止めると、電力と不快な時間はどれだけ変わる？", "夏、冬、弱い暖房、センサー断を順に押します。", "常時運転と在室時のみ、2つのオフィスの1週間の電力量と不快な勤務時間を見比べます。センサーが途切れると無人の時間が分からないため、両方の電力量が同じになります。模擬計算です。"],
 ["Engineer", "Can receivers in ceiling lights tell a person from a device left behind?", "Press Arrival, Left behind, Signal loss and Departure in turn.", "A device left alone shows Check, and failed receivers show Unknown. In both cases the suggested output is No change. The signals are simulated; no real BLE hardware was measured.", "設備技術者", "天井照明の受信機で、人と置き忘れた機器を区別できる？", "入室、置き忘れ、受信障害、退室を順に押します。", "機器だけが残ると要確認、受信機が止まると不明と表示し、照明の明るさはそのまま保ちます。信号は模擬で、実際のBLE機器では測定していません。"],
 ["Lighting operator", "How much daily electricity do vacant and sunlit zones save when their lights dim?", "Under Lighting policy, switch between Schedule and Occupancy + daylight, then select a zone under Lighting by floor.", "Each policy shows its daily kWh as a bar, and a selected zone explains its brightness. Turn on Unknown occupancy and a zone that cannot be confirmed as empty stays lit.", "照明管理者", "空室と日の当たる区画の照明を抑えると、1日の電力はどれだけ変わる？", "照明の制御方式で時間指定と在室＋昼光を切り替え、階別の点灯状況から区画を選びます。", "方式ごとの1日の電力量が棒で並び、区画を選ぶとその明るさになった理由が表示されます。在室不明をオンにすると、空室と確認できない区画は消灯しません。"],
 ["Lighting designer", "How far can lights near windows dim as the sun moves?", "Press Play day to follow the sun and the window colors, then change Sky to Cloudy.", "Average output falls as Daylight index rises. Building shapes come from open data, the lights are simulated, and the figure is not an energy saving.", "照明設計者", "太陽が動くと、窓際の照明はどこまで暗くできる？", "1日を再生を押して日差しの向きと窓の色を追い、空模様を曇りに変えます。", "昼光指数が上がると平均出力は下がります。建物の形は公開データ、照明は模擬で、この数値は節電率ではありません。"],
 ["Lighting controls engineer", "How fast should lights dim again when the sunlight record returns after a gap?", "Press Slow, Medium and At once in turn, then set Sunlight when the record returns to 400.", "Slow dims by 1 point a minute but uses more electricity: at 400 W/m² it takes 37 minutes and 165 Wh more than At once. The sunlight is one measured day, the lights are virtual, and 200, 400 and 800 are assumed values.", "照明制御の担当者", "日射の記録が途切れて戻ったら、照明をどの速さで再び下げる？", "ゆっくり、中間、すぐを順に押し、記録が戻ったときの日射を400に変えます。", "「ゆっくり」は1分に1ポイントずつ下げますが、電力は増えます。400 W/m²では37分かかり、「すぐ」より165 Wh多く使います。日射は1日の実測記録、照明は仮想で、200・400・800は仮定の値です。"],
 ["Lighting designer", "Where can lights dim in different buildings?", "Choose Policies, TalTech 3D, 9 sites in 3D or BLE sensors.", "The TalTech and worldwide buildings come from open data; Policies shows a virtual building. BLE sensors shows lights with Bluetooth receivers. People and lights are simulated in every view.", "照明設計者", "建物によって、照明を減らせる場所はどう違う？", "方式の比較、タリン工科大学 3D、世界9か所 3D、BLEセンサーから一つ選びます。", "タリン工科大学と世界9か所は公開データの建物、方式の比較は仮想の建物です。BLEセンサーはBluetooth受信機付きの照明を示します。人と照明はすべて模擬です。"],
 ["Lighting operator", "Which rooms can dim their lights as daylight comes in?", "Press Start guided tour, or pick a room in Daylight dimming map.", "Output is shown separately for Near the window and Deeper inside, and the room’s daily energy is compared with and without daylight dimming. The floor plan is real; people and lights are simulated.", "照明管理者", "昼光に合わせて照明を減らせるのはどの部屋？", "ガイドを開始を押すか、空間別の節電マップで部屋を選びます。", "窓側と奥側の照明出力を別々に示し、昼光に合わせて減らす場合と減らさない場合の1日の電力量を比べます。図面は実在の建物、人と照明は模擬です。"],
 ["Building manager", "Is the nearest rain gauge enough?", "Tap the place on the map where your building would be. That gauge becomes A and the nearest one B.", "The two gauges shown first are 2.6 km apart. They recorded 30.2 mm and 5.6 mm that day, a factor of 5.4. Press Play to see when the totals drew apart. A cross means no reading, which is not the same as 0 mm. These are measured totals of one day, not a forecast.", "建物の管理者", "雨量は、最寄りの観測所だけで十分？", "地図で建物があると考える場所を選びます。そこがA、最寄りの観測所がBになります。", "最初の2か所は2.6 kmしか離れていませんが、1日の雨量は30.2 mmと5.6 mmで5.4倍違います。再生を押すと、合計がいつ開いたか分かります。✕は欠測で、0 mmとは違います。1日分の実測の記録で、予報ではありません。"],
 ["Transit operator", "Which stations have closed elevators, and for how long?", "Select a station to read its notice. Press Play to see the order in which closures began.", "Bars show how long a notice applies, which can differ from the actual downtime.", "交通担当者", "どの駅のエレベーターが、どれだけ止まっている？", "駅を選ぶと告知の原文が表示されます。再生すると、停止が始まった順に確認できます。", "棒は告知の適用期間です。実際の停止時間とは異なることがあります。"],
 ["Building manager", "How does the same morning look to each role?", "Switch between the control room, field, owner, staff and visitor views.", "A robot time changed in the control room carries over to the other roles.", "建物管理者", "同じ朝が、役割ごとにどう見える？", "管理室、現場、オーナー、従業員、来訪者の画面を切り替えます。", "管理室で変えたロボットの時刻は、ほかの役割の画面にも反映されます。"],
 ["Facility planner", "Which floors gain when elevators are split into zones?", "Switch between 40 and 200 people per floor and compare the two rules.", "With 48 floors and 40 people per floor, only floors 2–13 board sooner, and the time until 95% have boarded grows from 1 min 14 s to 2 min 32 s. In the overload with 200 per floor it falls from 18 min 2 s to 14 min 15 s.", "施設計画の担当者", "ゾーンに分けると、どの階の待ち時間が短くなる？", "各階40人と200人を切り替えて、2つの方式の待ち時間を比べます。", "48階建てで各階40人なら、早く乗れるのは2〜13階だけで、全体の95%が乗るまでの時間は1分14秒から2分32秒に延びます。各階200人の過負荷では18分2秒から14分15秒に縮みます。"],
 ["Robot planner", "When should a robot leave in your building?", "Pick an example, or enter your own floors, lifts and people.", "The answer says whether the lifts keep up with the morning, then gives a departure that adds almost no waiting. Press another time in the chart to see what it costs.", "ロボット導入担当者", "自分の建物では、ロボットをいつ出せばいい？", "例を選ぶか、階数、台数、在館人数を自分の建物に合わせて入力します。", "朝の人数を運びきれるかを先に示し、乗客の待ちがほとんど増えない出発時刻をすすめます。グラフで別の時刻を押すと、待ちがどれだけ増えるか分かります。"],
 ["Control room", "Do waits drop as soon as a stopped elevator returns?", "Select an arrival time in the chart and compare it with the same morning without the outage.", "The gap between the two bars is the effect of the outage. It lasts for minutes after service resumes.", "管理室", "止まったエレベーターが戻ると、待ち時間はすぐ減る？", "グラフで到着時刻を選び、停止がなかった場合の待ち時間と比べます。", "2本の棒の差が停止の影響です。運転再開後も数分間続きます。"],
 ["Facility manager", "Which floor needs a check now?", "Select an “Unknown” floor, then “Check on site”.", "Unknown does not mean empty. It means the sensors cannot settle the count. Switch the role at the top to see the same moment for that person. The numbers are made up for this experiment.", "施設担当者", "今確認すべき階はどこですか？", "「不明」の階を選び、「現地で確認する」を押します。", "不明は無人という意味ではなく、センサーだけでは人数を決められないという意味です。上の役割を切り替えると、同じ時刻がその役割に合わせて表示されます。人数は実験用に作った値です。"],
 ["Control room operator", "Which floors lost their sensors?", "Press “Next” to see the worst floors first.", "Each floor has 18 zones. “18 unknown” means the whole floor is offline, so check its network equipment before the zones. The numbers are made up for this experiment.", "監視担当者", "センサーが途切れた階はどこ？", "「次へ」を押し、不明の多い階から順に見ます。", "1フロアは18区画です。「不明18か所」なら階全体が途切れているので、区画より先に階の通信機器を確認します。人数は実験用に作った値です。"],
 ["Lighting or cleaning manager", "Does zero really mean empty?", "Press “See who was missed”.", "Red bars on the chart are “People missed”. Hatching means the count is unknown, not zero. All five floors use made-up numbers for this experiment.", "照明・清掃の担当者", "0人なら本当に無人ですか？", "「見落とされた人を見る」を押します。", "グラフの赤い棒が「見逃した人」です。斜線は0人ではなく、人数が分からない時間です。5フロアの人数は実験用に作った値です。"],
 ["Lighting manager", "Would sensor-based lighting leave someone in the dark?", "Change “Wait before off” from “5 min” to “None”.", "“On in an empty room” falls from 11 min 14 s to 1 min 2 s, but “Off with people inside” stays at 30 s. People were counted in one room on 23 December 2017. The lighting is calculated.", "照明担当者", "センサーで消すと人が暗闇に残る？", "「消灯までの猶予」を「5分」から「なし」に変えます。", "「無人なのに点灯」は11分14秒から1分2秒に減りますが、「人がいるのに消灯」は30秒のままです。人数は2017年12月23日に1室で数えた記録、照明は計算結果です。"],
 ["Tenant employee", "Which of 600 rooms is free now?", "Choose “Start”, “Duration” and “People”.", "The first screen shows “400 of 600 rooms available”. Press “Review booking” on the suggested room to practise a booking. Rooms and bookings are made up for this experiment.", "入居企業の社員", "600室のうち空いている部屋は？", "「開始」、「利用時間」、「人数」を選びます。", "最初の条件では「600室中400室予約可」です。おすすめの部屋の「予約情報を確認」を押すと予約を練習できます。部屋と予約は実験用に作ったものです。"],
 ["Meeting room manager", "Is anyone really in the booked room?", "Compare “R1” and “R78” under “Check now 3”.", "R78 has been empty for 12 minutes, so “Release simulated booking” is available. R1 lost its sensor at 10:05, so nobody can tell whether it is empty and the booking stays. “Visit (simulated)” shows how many people were in R1. The floor plan is a real building. People and bookings are made up for this experiment. Only the CO₂ under “Recorded CO₂” comes from a real sensor.", "会議室の管理者", "予約された部屋に本当に人はいる？", "「要確認 3」の「R1」と「R78」を比べます。", "R78は12分間無人なので「模擬予約を解除」を押せます。R1は10時5分にセンサーが途切れて無人かどうか分からないため、予約をそのまま残します。「現地で確認（模擬）」を押すと、R1に何人いたかが分かります。図面は実際の建物、人と予約は実験用に作った値です。「実測再生」のCO₂だけが実際のセンサーの記録です。"],
 ["Tenant or control desk", "How does each role see a booking?", "Press “Book demo”, then open “Control desk”.", "A change made in one role appears in the others at once. This is practice, so no real booking is made.", "入居企業・管理室", "同じ予約は役割ごとにどう見える？", "「模擬予約」を押し、「管理室」を開きます。", "ある役割での変更は、ほかの役割の画面にもすぐ表示されます。練習用のため、実際の予約は行いません。"],
 ["Meeting room manager", "How long to wait for a late team?", "Move “Wait before releasing” above 10 min.", "With “Hold on outage”, which never releases a room while its sensor is down, going from 10 to 14 minutes lowers the time won back from 50 to 46 minutes, and wrong releases of a late team’s room from 1 to 0. “One recorded day” repeats the test on a day recorded in a real office.", "会議室の管理者", "来ない予約の部屋をいつ開放する？", "「解除までの猶予時間」を10分より長くしてみます。", "センサーが止まった部屋は解除しない「障害時は保留」では、10分を14分に延ばすと、取り戻す時間は50分から46分に減り、遅れて来たチームの部屋を誤って解除する件数は1件から0件になります。「実測の1日」では実際の事務室の1日の記録で同じ試験をします。"],
 ["Tenant employee", "Can you book a room and find it?", "Choose “People” and a time, then press “Book demo”.", "“My bookings” shows the room, the time and the way from the lobby. This is practice, so no real booking is made.", "入居企業の社員", "空き会議室を予約して行ってみよう", "「人数」と時間を選び、「模擬予約」を押します。", "「自分の予約」に部屋、時間、ロビーからの行き方が表示されます。練習用のため、実際の予約は行いません。"],
 ["Facility manager", "Did the light level follow the switch?", "Compare the signal, setpoint and ceiling sensor at 12:40 and 13:05 in Room A.", "The ceiling sensor responds to both daylight and electric light. The setpoint alone cannot tell you the light level at the desk.", "施設管理者", "点灯信号の後、すぐに明るくなる？", "A室の12:40と13:05を選び、点灯信号、調光設定、天井照度を比べます。", "天井センサーは昼光と照明の両方を捉えます。設定値だけでは机上の明るさは分かりません。"],
 ["Lighting manager", "Are the corners brighter at standing height?", "Raise the desk from 80 to 120 cm. Tap the middle and an edge to compare the readings.", "The change varies by location. In the daylight study, compare the floor average with an individual reading.", "照明管理者", "机を高くすると隅まで明るくなる？", "机の高さを80 cmから120 cmに変え、中央と隅の照度を比べます。", "高さによる変化は場所ごとに異なります。昼光の画面ではフロア平均と各地点の差を比べてください。"],
 ["School facilities manager", "Does fresh air reach every desk equally?", "Play ten minutes in classroom C and compare the sensors in zones 2 and 5.", "Compare the change at each sensor. The model illustrates the measurement locations.", "学校の施設管理者", "窓側と反対側でCO₂の下がり方は違う？", "C教室で通風を始めてからの10分間を再生し、区画2と5を比べます。", "各センサーの変化量を比べてください。教室の模型は測定位置を示すための模式図です。"],
 ["School facilities manager", "One air handler, three CO₂ readings?", "Compare the rooms at 13:45. The meter serves 22 rooms in total.", "Compare classroom CO₂ separately from the shared unit’s energy. There are no individual room meters in this view.", "学校の施設管理者", "同じ空調機でも教室によって差が出る？", "13:45の各教室のCO₂を比較します。電力量は22室を担当する空調機全体の値です。", "教室ごとのCO₂濃度と空調機全体の使用電力量を分けて見てください。各室の電力量は示していません。"],
 ["City and facility managers", "How does one place change over time?", "Choose the station or the campus. Play the day or use the comparison card to jump to the other time.", "The station shows directional foot traffic in 2025. The campus shows thermal load in 2018. Compare times within each record.", "都市・施設の運営担当者", "同じ場所でも時間帯によってどう変わる？", "駅前かキャンパスを選び、再生するか比較カードで時刻を移動します。", "駅前は2025年の方向別通行量、キャンパスは2018年の冷暖房負荷です。年と単位が異なるため、それぞれの記録の中で比べてください。"]
 ]
 if(en||ja)record.splice(0,4,...rows[Object.keys(pages).indexOf(shown)].slice(ja?4:0,ja?8:4))
 const [role,topic,action,result,id,up,source]=record
 const home=ui('/ko/','/','/ja/'),parent=up.replace('/ko/',home),project=source.replace('/ko/',home)
 const root=document.documentElement
 // Recorded-data pages render their own charts and 3D scenes. Reuse their
 // native theme switch so a color change also repaints the canvases.
 const field=/^\/demo\/(?:city\/kitakyushu|building-gym\/(?:lighting\/workplane|operations\/(?:office|school))|building-failure-lab\/air-replay\/classroom)\/index\.html$/.test(key)
 const nativeTheme=field?document.getElementById('theme'):null
 const darkClass=key.endsWith('/classroom/index.html')||key.endsWith('/kitakyushu/index.html')
 if(field){
  const own=document.getElementById('back')?.closest('header,nav')
  const bar=own?.closest('header')||own
  const method=bar?.querySelector('#source,#method')
  const line=document.querySelector('main .lead .small,main .intro .label')
  if(method&&line){
   const caption=document.createElement('div')
   caption.className='fieldCaption'
   line.before(caption)
   caption.append(line,method)
  }
  if(bar)bar.style.display='none'
  const rules=document.createElement('style')
  rules.textContent=`.fieldCaption{display:flex;align-items:center;gap:6px 12px;flex-wrap:wrap;margin-bottom:3px}
  .fieldCaption :is(.label,.small){margin:0}
  .fieldCaption :is(#source,#method){display:inline-flex;align-items:center;gap:4px;min-height:34px;margin:0;border:0;background:transparent;color:inherit;font-size:13px;text-decoration:underline;text-underline-offset:3px;padding:2px 0}
  .fieldCaption :is(#source,#method){width:auto;max-width:none;min-width:max-content;white-space:nowrap}
  .fieldCaption svg{width:16px;height:16px}
  @media(max-width:759px){
    body>main .fieldCaption{justify-content:space-between;gap:4px}
    body>main .fieldCaption :is(.label,.small){display:block;flex:1;line-height:1.35}
    main.bound .lead{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 8px;align-items:center;margin-block:10px 8px}
    main.bound .lead>div,main.bound .fieldCaption{display:contents}
    .lead .fieldCaption .small{grid-area:1/1}
    main.bound .lead #pickDay{grid-area:1/2;position:static;justify-self:end;align-self:center}
    main.bound .lead h1{grid-area:2/1}
    .lead .fieldCaption #method{grid-area:2/2;justify-self:end}
  }
  body>main h1{font-size:24px;line-height:1.26;letter-spacing:-.035em;text-wrap:balance}
  @media(max-width:759px){body>main h1{font-size:20px}}
  @media(max-width:600px){html body>main:is(.page,.bound,.wrap,main){box-sizing:border-box;width:100%;margin-inline:auto;padding-inline:12px}}`
  document.head.append(rules)
 }
 const plain=field||['/demo/building-failure-lab/index.html','/demo/occupancy-engine/index.html'].includes(key)
 const system=matchMedia('(prefers-color-scheme: dark)')
 const valid=value=>value==='light'||value==='dark'
 const loadTheme=()=>{try{return localStorage.getItem('labs-theme')}catch{return null}}
 const initialTheme=field&&new URL(location.href).searchParams.get('theme')
 let preference=valid(initialTheme)?initialTheme:loadTheme()
 const current=()=>valid(preference)?preference:system.matches?'dark':'light'
 const compact=document.createElement('link');compact.rel='stylesheet';compact.href='/demo/compact.css'

 const routes=/^\/demo\/(wayfinding|floorplan-engine)\//.test(key)
 if(!field&&!routes&&!document.getElementById('guideSkin')&&!attachStyle(document,'compact'))document.head.append(compact)

 const host=document.createElement('div')
 host.id='labsPath'
 host.style.cssText='display:block;position:relative;grid-column:1/-1;width:100%;box-sizing:border-box;flex:none;z-index:10'
 document.body.prepend(host)
 const shadow=host.attachShadow({mode:'open'})
 host.lang=lang
 host.toggleAttribute('data-night',current()==='dark')
 host.style.setProperty('--rail','1240px')
 host.style.setProperty('--gutter','clamp(12px,3vw,36px)')
 const arrow='<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M13 8H3m5-5L3 8l5 5"/></svg>'
 const group=key.split('/')[2]
 if(routes){
  const plan=group==='floorplan-engine'
  const cross=document.createElement('a')
  cross.href='/demo/'+(plan?'wayfinding':'floorplan-engine')+'/?lang='+lang
  cross.className='routeSwap'
  cross.textContent=plan?ui('길찾기 →','Routes →','経路へ →'):ui('도면 편집 →','Edit plan →','図面編集 →')
  const mast=document.querySelector('.mast')
  const heading=document.querySelector('main > h1')
  if(heading){
   const row=document.createElement('div')
   row.className='routeHeading'
   heading.before(row)
   row.append(heading,cross)
  }else if(mast)mast.append(cross)
  const save=document.getElementById('save')
  if(plan&&save){
   save.dataset.wayfinding=cross.href+'#open'
   save.addEventListener('click',()=>queueMicrotask(()=>{
    const link=document.querySelector('#note a')
    if(link?.href===save.dataset.wayfinding)link.removeAttribute('target')
   }))
  }
  if(!plan&&location.hash==='#open'){
   const picker=document.getElementById('open')
   if(picker){
    const note=document.createElement('p')
    note.textContent=ui('저장한 floorplan.json을 선택하세요. 도면은 이 기기에서만 읽습니다.','Choose your saved floorplan.json. The file stays on this device.','保存したfloorplan.jsonを選択してください。図面はこの端末内で読み込みます。')
    const guide=picker.closest('#file')
    if(guide){
     guide.prepend(note)
     const focusPicker=()=>{
      if(picker.disabled)return
      watcher.disconnect()
      picker.focus({preventScroll:true})
      picker.scrollIntoView({block:'center',behavior:'instant'})
     }
     const watcher=new MutationObserver(focusPicker)
     watcher.observe(picker,{attributes:true,attributeFilter:['disabled']})
     addEventListener('load',focusPicker,{once:true})
     const file=document.getElementById('pick')
     file?.addEventListener('change',()=>{note.remove();history.replaceState(null,'',location.pathname+location.search)},{once:true})
    }
   }
  }
 }
 const book='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" stroke="currentColor" fill="none" stroke-width="1.5" stroke-linejoin="round"><path d="M10 5Q6 2 2 4v12q4-2 8 1 4-3 8-1V4q-4-2-8 1v12"/></svg>'
 const skin=document.getElementById('guideSkin')?.innerHTML||
   (attachStyle(shadow,'guide')?'':'<link rel="stylesheet" href="/demo/guide.css">')
 // A page that shows its own title keeps this bar to one line. The question then opens the guide panel.
 const headings=[...document.querySelectorAll('h1')],titled=headings.some(h=>{
  const box=h.getBoundingClientRect()
  return box.width>40&&box.height>14&&getComputedStyle(h).clipPath==='none'
 })
 // A title that already asks the question is not repeated in the panel.
 const plainText=t=>t.replace(/\s+/g,' ').trim(),named=headings.some(h=>plainText(h.textContent)===plainText(topic))
 const tag=headings.length?'strong':'h1'
 host.toggleAttribute('data-slim',titled)
 shadow.innerHTML=`${skin}<section aria-label="${ui('데모 안내','Demo guide','デモガイド')}"><div class="inner">
 <div class="anchor"><nav aria-label="${ui('페이지 이동','Navigation','ナビゲーション')}"><div class="crumbs"><a href="${home}?lang=${lang}">${arrow}${ui('에테리온 오픈소스', 'Aetherion Open Source', 'エテリオンの<wbr>オープンソース')}</a><i class="sep"></i><a class="up" href="${parent}">${ui(...places[up]||['프로젝트 소개','Project','概要'])}</a></div>
 <div class="langtools"><span class="pick"><select aria-label="Language / 언어 / 言語" id="language"><option value="ko">한국어</option><option value="en">English</option><option value="ja">日本語</option></select></span><button id="toggle" aria-label="${ui('체험 가이드','Guide','ガイド')}" aria-expanded="false" aria-controls="more">${book}${ui('체험 가이드','Guide','ガイド')}</button></div></nav></div>
 ${titled?'':`<div class="intro"><div class="lead"><${tag}>${topic}</${tag}><p>${action}</p></div></div>`}
 <div id="more" hidden>${titled?`${named?'':`<strong>${topic}</strong>`}<p>${action}</p>`:''}<b>${role} · ${ui('확인할 점','What to look for','確認すること')}</b><p>${result}</p><div class="actions"><button id="go">${ui('시작할 곳으로 이동 ↓','Show controls ↓','操作箇所を表示 ↓')}</button><a href="${project}">${ui('기술과 소스 보기 ↗','Technology & source ↗','技術とソース ↗')}</a></div></div>
 </div></section><button hidden id="float">↑ ${ui('가이드','Guide','ガイド')}</button>`
 const more=shadow.getElementById('more')
 // A restored tab and a direct link can both start on a secondary study.
 let studyControl
 if(document.getElementById('fieldStudy')&&document.querySelector('[data-tabs]')){
  const studyGuide=()=>{
   const active=document.querySelector('#bookingAudit:not([hidden]),#longMeetings:not([hidden]),#fieldStudy:not([hidden])')
   const audit=active?.id==='bookingAudit'
   const sg=active?.id==='fieldStudy'&&active.querySelector('select')?.value.startsWith('SG')
   const long=active?.id==='longMeetings'
   const booking=!!document.getElementById('longMeetings')
   const question=audit?ui('예약한 시간에 방을 썼을까요?','Was the booked room used?','予約した時間に利用された？'):
    sg?ui('다른 건물에서도 잘 감지할까요?','Do the rules transfer?','別の建物でも検知できる？'):
    long?ui('늦게 온 팀의 예약을 지킬 수 있을까요?','Can a late team keep its booking?','遅れて来たチームの予約を守れる？'):
    booking?ui('얼마나 기다린 뒤 방을 열까요?','How long should the room stay reserved?','何分待ってから解除する？'):
    ui('건물에 따라 어떤 신호가 유용할까요?','Which signals work in each building?','建物ごとに有効な信号は？')
   const hint=audit?ui('S2를 선택하고 예약 시간만 비교해 보세요.','Choose S2 and switch to booked time only.','S2を選び、予約時間だけで比較します。'):
    sg?ui('강의실 두 곳의 빈방 감지율을 비교하세요.','Compare vacancy recall in both lecture rooms.','講義室2室の空室検出率を比較します。'):
    long?ui('예약 길이를 90분으로 바꾸고 겹친 건수를 비교하세요.','Choose 90 minutes and compare conflicts.','予約時間を90分に変えて重複件数を比較します。'):
    booking?ui('대기를 15분으로 늘려 오류와 확보 시간을 비교하세요.','Try a 15-minute wait and compare errors with time gained.','15分待って誤解除と空き時間を比較します。'):
    ui('벨기에와 올보르 E실을 번갈아 선택해 보세요.','Switch between Belgium and Aalborg room E.','ベルギーとオールボーE室を切り替えます。')
   const detail=audit?ui('움직임이 감지되지 않아도 사람이 있을 수 있습니다.','No motion does not prove vacancy.','動きがなくても在室の可能性があります。'):
    sg?ui('평가 날짜보다 앞선 기록으로 방마다 규칙을 골랐습니다.','Earlier dates determine the rule per room.','評価日より前の記録で部屋ごとに判定方法を選びました。'):
    long?ui('주황색 구간만 검토하면 늦은 입실과 겹칠 가능성이 줄지만 이용 시간도 줄어듭니다.','Checking only the orange interval can avoid later arrivals but leaves less usable time.','オレンジの範囲に限ると遅い入室との重複を避けられますが、利用時間も短くなります。'):
    booking?ui('오류율은 해제한 예약 중 실제 이용과 겹친 비율입니다.','An error is a released slot that overlaps recorded use.','解除後に利用記録があると誤解除です。'):
    ui('재실 여부와 인원 오차를 구분합니다. 벨기에에서는 재실 여부만 확인할 수 있습니다.','Presence and count error differ. The Belgian office has only presence labels.','在室の有無と人数誤差を分けます。ベルギーは在室の有無だけを記録しています。')
   const heading=shadow.querySelector('.lead > :first-child')||more.querySelector('strong')
   const instruction=shadow.querySelector('.lead p')||more.querySelector('p')
   if(heading)heading.textContent=active?question:topic
   if(instruction)instruction.textContent=active?hint:action
   more.querySelector('b + p').textContent=active?detail:result
   more.querySelector('b').textContent=(active&&!booking?ui('건물 관리자','Building manager','建物管理者'):role)+' · '+ui('확인할 점','What to look for','確認すること')
   studyControl=active?.querySelectorAll('select')[audit?0:long?1:booking?2:0]
  }
  document.getElementById('fieldStudy').addEventListener('change',studyGuide)
  document.addEventListener('sectionshow',studyGuide)
  studyGuide()
 }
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
  if(e.key==='Escape'&&!more.hidden){toggleGuide();get('toggle').focus({preventScroll:true})}
 })
 const get=k=>shadow.getElementById(k),bar=shadow.querySelector('section')
 const themeName=value=>value==='dark'?ui('다크','Dark','ダーク'):ui('라이트','Light','ライト')
 function paint(){
  const value=current()
  const night=value==='dark'
  host.toggleAttribute('data-night',night)
  if(nativeTheme){
   const dark=darkClass?root.classList.contains('dark'):root.dataset.theme==='dark'
   if(dark!==night)nativeTheme.click()
  }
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
  if(routes)window.dispatchEvent(new StorageEvent('storage',{key:'labs-theme',newValue:value}))
 }
 // Their own theme buttons would repeat the one in the bar.
 if(plain||routes){
  const own=document.createElement('style')
  own.textContent=routes?`
    .mast :is(.brand,#theme,#language){display:none!important}
    .mast{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:10px auto 14px}
    .mast nav{order:0;flex:1 1 auto}
    .routeHeading{display:flex;gap:10px;align-items:center;justify-content:space-between;margin:0 0 6px}
    main h1{font-size:24px;line-height:1.3;text-wrap:balance}
    .routeSwap{flex:none;display:inline-flex;min-height:40px;padding:6px 10px;align-items:center;font-size:14px;font-weight:650;color:inherit;border-radius:9px;border:1px solid var(--line);text-decoration:none}
    .routeSwap:hover{background:color-mix(in srgb,currentColor 8%,transparent)}
    @media(max-width:759px){main h1{font-size:20px}.mast nav{flex:1 0 100%;overflow:auto}.routeSwap{margin-left:auto;min-height:40px}}
  `:'#skin,#themeSwitch{display:none!important}'
  document.head.append(own)
 }else root.dataset.labsSkin=group
 const themeButton=document.createElement('button')
 themeButton.id='theme'
 themeButton.type='button'
 themeButton.onclick=()=>choose(current()==='dark'?'light':'dark')
 get('language').parentElement.after(themeButton)
 const autoButton=document.createElement('button')
 autoButton.id='systemTheme'
 autoButton.type='button'
 autoButton.onclick=()=>choose(null)
 more.querySelector('.actions').append(autoButton)
 for(const frame of document.querySelectorAll('iframe'))frame.addEventListener('load',paint)
 system.addEventListener('change',paint)
 addEventListener('storage',event=>{
  if(event.key===null||event.key==='labs-theme'){preference=loadTheme();paint()}
 })
 paint()

 // Match the guide to the visible content column, including nested campus pages.
 function alignGuide(){
  // The bar starts at the very top on every demo, whatever padding the page itself has.
  host.style.marginTop='0'
  const above=host.getBoundingClientRect().top+scrollY
  host.style.marginTop=above>0?-above+'px':'0'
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
 // Recalculate the rail before paint when a layout change precedes window.resize.
 let railWidth = 0
 new ResizeObserver(([entry])=>{
  if(entry.contentRect.width===railWidth)return
  railWidth=entry.contentRect.width
  alignGuide()
  positionNav()
 }).observe(host)
 new ResizeObserver(queueNav).observe(nav)
 addEventListener('load',positionNav,{once:true})
 addEventListener('resize',positionNav)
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
 // The panel sits at the top of the page. Closing it returns to the place where it was opened.
 let place=null
 function toggleGuide(){
  const opening=more.hidden
  if(opening)place=scrollY>0?scrollY:null
  const back=!opening&&place!==null&&more.getBoundingClientRect().bottom>0
  expand(opening)
  if(back)scrollTo({top:place,behavior:'instant'})
  else if(opening&&place!==null)bar.scrollIntoView({block:'start',behavior:'instant'})
 }
 get('toggle').onclick=toggleGuide
 get('float').onclick=()=>{place=scrollY;expand(true);bar.scrollIntoView({block:'start'});get('toggle').focus({preventScroll:true})}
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
  let node=studyControl||document.getElementById(id)
  if(key.endsWith('/lighting/studio.html'))node=document.querySelector('nav button[aria-pressed="true"]')||document.querySelector('button[onclick="showView(1)"]')
  if(node){
   const details=node.closest('details:not([open])')
   if(details)details.open=true
  }
  // A chart, list or tab row leads to its first usable control.
  const controls='button,select,input,a[href],[tabindex="0"]'
  if(node&&!node.matches(controls))node=[...node.querySelectorAll(controls)].find(e=>e.offsetWidth&&!e.disabled)||node
  if(id==='dayPlay'&&!node)node=document.querySelector('iframe:not([hidden])')?.contentDocument?.getElementById(id)
  if(!node?.offsetWidth||node.disabled)node=[...document.querySelectorAll('button,select,input')].find(e=>e.offsetWidth&&!e.disabled)
  if(!node)return
  expand(false)
  // A control that is already in view stays there, together with what it changes.
  const box=node.getBoundingClientRect(),framed=node.ownerDocument!==document
  if(framed||box.top<nav.offsetHeight||box.bottom>innerHeight)node.scrollIntoView({block:'center'})
  node.focus({preventScroll:true})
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

// Each location owns its controls. The selector only changes the destination.
;(() => {
 if (self !== top) return
 const groups = [
 {
  "project": "acoustic",
  "names": [
   "음향",
   "Acoustics",
   "音響"
  ],
  "items": [
   [
    "/demo/acoustic/room-decay/replay.html",
    "회의실과 복도의 잔향",
    "Room and corridor echo",
    "会議室と廊下の残響"
   ]
  ]
 },
 {
  "project": "building-failure-lab",
  "names": [
   "환기·공기질",
   "Ventilation & air quality",
   "換気・空気質"
  ],
  "items": [
   [
    "/demo/building-failure-lab/",
    "환기 장애와 복구",
    "Fan failure and recovery",
    "換気の停止と復旧"
   ],
   [
    "/demo/building-failure-lab/air-replay/",
    "조리실 후드 작동 시점",
    "When to start the hood",
    "厨房フードの起動時刻"
   ],
   [
    "/demo/building-failure-lab/air-replay/classroom/",
    "교실 좌석별 환기 효과",
    "Ventilation by classroom seat",
    "教室の座席別の換気効果"
   ],
   [
    "/demo/building-failure-lab/air-replay/outdoor.html",
    "실외 미세먼지와 환기",
    "Outdoor PM₂.₅ and ventilation",
    "屋外のPM₂.₅と換気"
   ],
   [
    "/demo/building-failure-lab/campus/",
    "환기 요청과 점검",
    "Ventilation requests",
    "換気の依頼と点検"
   ],
   [
    "/demo/building-failure-lab/campus/campus.html",
    "100층 건물 환기 장애",
    "Ventilation across 100 floors",
    "100階建てビルの換気障害"
   ]
  ]
 },
 {
  "project": "building-gym",
  "names": [
   "통합 운영·에너지",
   "Operations & energy",
   "ビル運用・エネルギー"
  ],
  "items": [
   [
    "/demo/building-gym/operations/",
    "통합 3D 운영실",
    "3D operations room",
    "3D統合管理室"
   ],
   [
    "/demo/building-gym/",
    "빈 사무실 냉난방",
    "HVAC in an empty office",
    "無人のオフィスの空調"
   ],
   [
    "/demo/building-gym/operations/office/",
    "사무실 조명 실측",
    "Measured office lighting",
    "オフィス照明の実測"
   ],
   [
    "/demo/building-gym/operations/school/",
    "교실 세 곳의 공조기",
    "Three classrooms, one air handler",
    "3教室で共有する空調機"
   ],
   [
    "/demo/building-gym/campus/",
    "조명 운영비와 밝기 요청",
    "Lighting costs and requests",
    "照明費と明るさの要望"
   ],
   [
    "/demo/building-gym/campus/fleet.html",
    "건물 세 동의 조명 점검",
    "Lighting across three buildings",
    "3棟の照明点検"
   ]
  ]
 },
 {
  "project": "building-gym",
  "names": [
   "무선조명",
   "Wireless lighting",
   "無線照明"
  ],
  "items": [
   [
    "/demo/building-gym/lighting/",
    "조명 정책 비교",
    "Lighting policies",
    "照明制御の比較"
   ],
   [
    "/demo/building-gym/lighting/twin.html",
    "탈린공대 3D 조명 트윈",
    "TalTech lighting twin",
    "タリン工科大学の照明ツイン"
   ],
   [
    "/demo/building-gym/lighting/studio.html",
    "조명 스튜디오",
    "Lighting studio",
    "照明スタジオ"
   ],
   [
    "/demo/building-gym/lighting/sites.html",
    "도시별 햇빛과 창가 조명",
    "Daylight across cities",
    "都市別の日射と窓際の照明"
   ],
   [
    "/demo/building-gym/lighting/solar-replay/",
    "일조 기록이 끊긴 구간",
    "Gaps in sunlight records",
    "日射記録の欠測"
   ],
   [
    "/demo/building-gym/lighting/workplane/",
    "책상 높이와 조도",
    "Desk height and illuminance",
    "机の高さと照度"
   ],
   [
    "/demo/building-gym/lighting/ble.html",
    "BLE 기기와 재실 여부",
    "BLE devices and occupancy",
    "BLE端末と在室状況"
   ]
  ]
 },
 {
  "project": "city",
  "names": [
   "도시 데이터",
   "City data",
   "都市データ"
  ],
  "items": [
   [
    "/demo/city/kitakyushu/",
    "기타큐슈 역세권과 캠퍼스",
    "Kitakyushu station and campus",
    "北九州の駅周辺とキャンパス"
   ],
   [
    "/demo/city/rain/rain.html",
    "싱가포르 강우 관측",
    "Rainfall in Singapore",
    "シンガポールの雨量"
   ]
  ]
 },
 {
  "project": "elevator-lab",
  "names": [
   "승강기",
   "Elevators",
   "エレベーター"
  ],
  "items": [
   [
    "/demo/elevator-lab/",
    "로봇과 화물 배차",
    "Robot and freight dispatch",
    "ロボット・貨物の配車"
   ],
   [
    "/demo/elevator-lab/recovery.html",
    "운행 재개 후 대기 시간",
    "Waits after service resumes",
    "運転再開後の待ち時間"
   ],
   [
    "/demo/elevator-lab/campus/peak.html",
    "고층 건물 출근 시간대",
    "High-rise morning rush",
    "高層ビルの通勤時間"
   ],
   [
    "/demo/elevator-lab/campus/",
    "역할별 운행 관리",
    "Operations by role",
    "役割別の運行管理"
   ],
   [
    "/demo/elevator-lab/alerts.html",
    "역 승강기 폐쇄 공지",
    "Station elevator closures",
    "駅の運転休止情報"
   ]
  ]
 },
 {
  "project": "floorplan-engine",
  "names": [
   "도면 분석",
   "Floor plans",
   "図面解析"
  ],
  "items": [
   [
    "/demo/floorplan-engine/",
    "길을 막는 문 찾기",
    "Blocked doors",
    "通れないドア"
   ],
   [
    "/demo/floorplan-engine/ifc.html",
    "실제 주택의 문 폭",
    "Door widths in a real home",
    "実住宅のドア幅"
   ],
   [
    "/demo/floorplan-engine/campus.html",
    "100개 층의 통행 장애",
    "Blocked routes across 100 floors",
    "100フロアの通行障害"
   ]
  ]
 },
 {
  "project": "occupancy-engine",
  "names": [
   "재실 관리",
   "Occupancy",
   "在室管理"
  ],
  "items": [
   [
    "/demo/occupancy-engine/",
    "5개 층의 재실 추정",
    "Occupancy on five floors",
    "5フロアの在室推定"
   ],
   [
    "/demo/occupancy-engine/campus/",
    "역할별 재실 관리",
    "Occupancy by role",
    "役割別の在室管理"
   ],
   [
    "/demo/occupancy-engine/campus/scale.html",
    "100개 층의 신호 누락",
    "Signal gaps on 100 floors",
    "100フロアの信号欠落"
   ],
   [
    "/demo/occupancy-engine/room.html",
    "실측 기록과 자동 소등",
    "Sensor records and lights off",
    "実測記録と自動消灯"
   ]
  ]
 },
 {
  "project": "room-intelligence",
  "names": [
   "회의실",
   "Meeting rooms",
   "会議室"
  ],
  "items": [
   [
    "/demo/room-intelligence/",
    "미사용 예약 감지",
    "Unused bookings",
    "未使用の予約"
   ],
   [
    "/demo/room-intelligence/campus/twin/",
    "회의실 3D 운영실",
    "3D room management",
    "会議室の3D管理"
   ],
   [
    "/demo/room-intelligence/campus/campus.html",
    "회의실 600개 검색",
    "Find a room among 600",
    "600室から検索"
   ],
   [
    "/demo/room-intelligence/campus/visitor.html",
    "예약 한 건을 역할별로 보기",
    "One booking, different roles",
    "予約を役割別に確認"
   ],
   [
    "/demo/room-intelligence/visitor.html",
    "예약과 길 안내",
    "Book and find a room",
    "予約と道案内"
   ]
  ]
 },
 {
  "project": "wayfinding",
  "names": [
   "길찾기·로봇",
   "Wayfinding & robots",
   "経路案内・ロボット"
  ],
  "items": [
   [
    "/demo/wayfinding/",
    "건물 안 길찾기",
    "Indoor navigation",
    "館内経路案内"
   ],
   [
    "/demo/wayfinding/building.html",
    "도면과 경로 점검",
    "Check a floor plan",
    "図面と経路の確認"
   ],
   [
    "/demo/wayfinding/robots.html",
    "로봇의 복도·승강기 이동",
    "Robots in halls and lifts",
    "廊下とエレベーターでのロボット移動"
   ],
   [
    "/demo/wayfinding/arrival.html",
    "방문과 출차",
    "Arrival and departure",
    "来訪と出庫"
   ],
   [
    "/demo/wayfinding/studio.html",
    "안내판 배치",
    "Sign placement",
    "案内板の配置"
   ],
   [
    "/demo/wayfinding/grid.html",
    "주차장 30곳의 안내판",
    "Signs in 30 car parks",
    "駐車場30か所の案内板"
   ]
  ]
 }
]
 const path = location.pathname.replace(/index\.html$/, '')
 const active = groups.find(g => g.items.some(([url]) => url === path))
 if (!active) return
 const guide = document.getElementById('labsPath')
 const scope = guide?.shadowRoot
 const operations = path === '/demo/building-gym/operations/'
 const slot = operations ? document.querySelector('header nav') : scope?.querySelector('.crumbs')
 if (!slot) return
 const host = document.createElement('div')
 host.id = 'scenePicker'
 host.style.cssText = 'display:flex;flex:none;align-items:center'
 const root = host.attachShadow({mode:'open'})
 const lang = guide?.lang || document.documentElement.lang
 const t = (ko,en,ja) => ({en,ja,ko})[lang] || en
 const label = t('데모 목록','Demos','デモ一覧')
 const base = lang === 'en' ? '/' : '/' + lang + '/'
 const dest = url => url + '?lang=' + lang
 const home = slot.querySelector('a')
 const link = slot.querySelector('a:last-child')
 if (operations) {
   link.href = base + 'building-gym/'
   slot.style.flex = '1'
   const fit = document.createElement('style')
   fit.textContent = '@media(max-width:370px){header:has(#scenePicker){gap:4px}header:has(#scenePicker) .right select{max-width:68px}header:has(#scenePicker) #home{font-size:11px;word-break:normal}}'
   document.head.append(fit)
 } else if (link && link !== home) {
   // Use the project overview when the first experiment isn't the parent.
   const parent = link.pathname.replace(/index\.html$/,'')
   const entry = active.items.find(([url]) => url === parent)
   if (!entry || parent === path || parent === '/demo/'+active.project+'/') {
     link.href = base + active.project + '/'
     link.textContent = t('프로젝트 소개','Project','プロジェクト概要')
   } else link.href = dest(parent)
 }
 const css = "*{box-sizing:border-box}\n:host{--fg:#163238;--muted:#45616b;--line:#d7e4e5;--bg:#fff;--fill:#e5f5f0;--accent:#006559}\n:host([night]){--fg:#ebf8f9;--muted:#a5bbc8;--line:#344957;--bg:#10222e;--fill:#173e40;--accent:#80e6cb}\nbutton,a{display:flex;align-items:center;gap:9px;min-height:44px;font:550 14px/1.4 system-ui;color:inherit;text-decoration:none;background:none;border:0;cursor:pointer}\nbutton{justify-content:center;padding:0 9px;border-radius:9px}\na{padding:9px 12px;border-radius:8px}\nbutton:hover,a:hover{background:var(--fill)}\n:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}\n#open{color:inherit;min-width:44px;font-size:13px;gap:7px;border:1px solid color-mix(in srgb,currentColor 22%,transparent)}\n#open:hover{color:var(--accent)}\ndialog{position:fixed;inset:0 auto 0 0;margin:0;padding:0;width:min(370px,94vw);max-width:none;max-height:100dvh;height:100dvh;\n  background:var(--bg);color:var(--fg);border:0;box-shadow:8px 0 30px #061e3620;overflow:hidden;text-align:left;\n  font:14px/1.4 system-ui;letter-spacing:normal;word-break:normal;overscroll-behavior:contain}\ndialog[open]{display:flex;flex-direction:column}\ndialog::backdrop{background:#071b2c80}\nheader,footer{padding:9px 16px;display:flex;align-items:center;justify-content:space-between;gap:6px}\nheader{border-bottom:1px solid var(--line);padding-top:max(9px,env(safe-area-inset-top))}\nheader b{font-size:17px;padding-left:6px}\nheader button{font-size:24px;min-width:44px}\nfooter{border-top:1px solid var(--line);padding-bottom:max(9px,env(safe-area-inset-bottom));flex-wrap:wrap}\nfooter a{color:var(--accent);padding:5px 6px;font-size:13px}\nnav{flex:1;min-height:0;overflow-y:auto;padding:10px 14px 20px;overscroll-behavior:contain;scrollbar-width:thin}\nh2{margin:8px 12px 6px;font-size:13px;color:var(--muted)}\nh2:not(:first-child){border-top:1px solid var(--line);padding-top:16px;margin-top:14px}\nnav a::after{content:'›';margin-left:auto;font-size:17px;color:var(--muted)}\n[aria-current=page]{background:var(--fill);color:var(--accent);font-weight:700}\n[aria-current=page]::after{content:'✓';color:inherit}\n@media(max-width:740px){#open{padding:0}#open span{display:none}}\n@media(prefers-reduced-motion:no-preference){dialog[open]{animation:enter .16s ease-out}@keyframes enter{from{transform:translateX(-24px);opacity:.5}}}\n"
 if (css && 'adoptedStyleSheets' in root && window.CSSStyleSheet?.prototype.replaceSync) {
   const sheet = new CSSStyleSheet()
   sheet.replaceSync(css)
   root.adoptedStyleSheets = [sheet]
 } else {
   const link = document.createElement('link')
   link.rel = 'stylesheet'
   link.href = '/demo/sections.css'
   root.append(link)
 }
 const box = document.createElement('div')
 box.innerHTML = `<button id="open" type="button" aria-haspopup="dialog" aria-controls="scenes" aria-expanded="false" aria-label="${label}" title="${label}"><svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path d="M2 4h16M2 10h16M2 16h16" stroke="currentColor" stroke-linecap="round" stroke-width="1.8"/></svg><span>${label}</span></button>
  <dialog id="scenes" aria-labelledby="label"><header><b id="label">${label}</b><button type="button" aria-label="${t('닫기','Close','閉じる')}" autofocus>×</button></header>
  <nav aria-label="${label}"></nav><footer><a href="${base+active.project}/">${t('프로젝트 소개','Project','プロジェクト概要')}</a><a href="${dest(base)}#demos">${t('전체 데모 찾기','Find all demos','すべてのデモ')} →</a></footer></dialog>`
 root.append(box)
 const button = root.getElementById('open'), dialog = root.getElementById('scenes'), list = dialog.querySelector('nav')
 function section(group) {
   const heading = document.createElement('h2')
   heading.textContent = t(...group.names)
   list.append(heading)
   for (const [url,...names] of group.items) {
     const a = document.createElement('a')
     a.textContent = t(...names)
     a.href = dest(url)
     if (url === path) {
       a.setAttribute('aria-current','page')
       a.onclick = e => { e.preventDefault(); dialog.close() }
     }
     list.append(a)
   }
 }
 if (active.project === 'acoustic') active.items.unshift(
   ['https://acoustic.atrn.ai/', '좌석별 소리', 'Listening position', '座席と音の違い'],
   ['https://acoustic.atrn.ai/rooms/', '공간별 소음', 'Room noise', '部屋の騒音']
 )
 section(active)
 for (const group of groups) if (group !== active && group.project === active.project) section(group)
 // Link to the next task using the labels from its own project.
 const related = {
   'room-intelligence': ['occupancy-engine/room.html', 'acoustic/room-decay/replay.html',
                         'building-gym/operations/'],
   'occupancy-engine': ['room-intelligence/', 'building-gym/lighting/twin.html',
                        'building-gym/operations/', 'building-failure-lab/campus/'],
   'building-gym': ['occupancy-engine/room.html', 'room-intelligence/campus/twin/',
                    'building-failure-lab/'],
   'building-failure-lab': ['building-gym/operations/', 'occupancy-engine/'],
   'elevator-lab': ['wayfinding/robots.html', 'wayfinding/'],
   'wayfinding': ['floorplan-engine/', 'elevator-lab/', 'room-intelligence/visitor.html'],
   'floorplan-engine': ['wayfinding/building.html', 'wayfinding/robots.html'],
 }
 const routes = {
   '/demo/room-intelligence/visitor.html': ['wayfinding/', 'wayfinding/arrival.html'],
   '/demo/building-gym/operations/school/': ['building-failure-lab/air-replay/classroom/'],
   '/demo/building-failure-lab/air-replay/classroom/': ['building-gym/operations/school/'],
   '/demo/building-gym/lighting/ble.html': ['occupancy-engine/', 'occupancy-engine/room.html'],
   '/demo/wayfinding/robots.html': ['elevator-lab/', 'floorplan-engine/'],
   '/demo/wayfinding/grid.html': [],
   '/demo/wayfinding/arrival.html': ['room-intelligence/visitor.html'],
 }
 const next = routes[path] || related[active.project] || []
 const items = next.map(key => groups.filter(g=>g.project!==active.project)
   .flatMap(g=>g.items).find(([url])=>url==='/demo/'+key)).filter(Boolean)
 if (items.length) section({names:['함께 보기','Related demos','関連デモ'],items})
 button.onclick = () => {
   host.toggleAttribute('night',guide?.hasAttribute('data-night')||document.documentElement.dataset.theme==='dark')
   dialog.showModal()
   list.scrollTop = 0
   list.querySelector('[aria-current]')?.scrollIntoView({block:'nearest'})
   button.setAttribute('aria-expanded','true')
 }
 dialog.onclose = () => { button.setAttribute('aria-expanded','false');button.focus({preventScroll:true}) }
 dialog.querySelector('button').onclick = () => dialog.close()
 dialog.onclick = e => { if (e.target === dialog && e.clientX >= dialog.getBoundingClientRect().right) dialog.close() }
 dialog.addEventListener('keydown',e=>e.stopPropagation())
 addEventListener('pageshow', event => {
   if (event.persisted && dialog.open) dialog.close()
 })
 if (operations) slot.before(host)
 else {
   const tools = slot.closest('nav')
   tools.prepend(host)
   tools.style.justifyContent = 'flex-start'
   slot.style.marginInlineEnd = 'auto'
 }
})()
