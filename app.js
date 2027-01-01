/* Barragem de Tênis: código da página. Os dados ficam no index.html. */
(function () {
'use strict';
const VER = "2026-12-31.3";
const API_URL = "https://barragem.barragemalpharp2027.workers.dev";
const STYLE = "\n/* VOICE: quadro de avisos do clube: esportivo, claro, direto\n   IDEA: o quadro da barragem, com as plaquinhas de nome em ordem, sobre o saibro\n   PICTURE: o próprio quadro de ranking, sob uma faixa de saibro com linhas de quadra e a bola\n   COLOUR and TYPE: verdes do logo Alphaville (lima #c5d92d, verde #7dc142, verde-escuro #3c7a1e para botões e texto), cabeçalho branco com o logo; Barlow Condensed + Barlow\n   LAYOUT: faixa branca com logo, título e categorias, abas fixas, uma coluna calma de até 920px\n   Os nomes --clay/--clayt ficaram da versão saibro: hoje guardam o verde principal e o verde de texto. */\n:root{color-scheme:light dark;--bg:#fff;--ink:#151a12;--mut:#5b6356;--ln:#e2e8db;--soft:#f3f7ed;--clay:#3c7a1e;--clayt:#2f6a14;--ball:#c5d92d;--bink:#1f2a06;--acc:#d98e0a;--warn:#8a5a00;--bad:#b3261e;--f1:'Barlow Condensed','Arial Narrow',sans-serif;--f2:Barlow,system-ui,-apple-system,'Segoe UI',sans-serif}\n@supports (color:light-dark(#fff,#000)){:root{--bg:light-dark(#fff,#11140f);--ink:light-dark(#151a12,#eef2e8);--mut:light-dark(#5b6356,#9da695);--ln:light-dark(#e2e8db,#283023);--soft:light-dark(#f3f7ed,#1a1f16);--clay:light-dark(#3c7a1e,#35701a);--clayt:light-dark(#2f6a14,#a3d45c);--warn:light-dark(#8a5a00,#f0c060);--bad:light-dark(#b3261e,#f2857c)}}\n:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}\n*{box-sizing:border-box;min-width:0}\nhtml{-webkit-text-size-adjust:100%;scroll-padding-top:64px}\nbody{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 var(--f2);overflow-x:clip}\nbody.lock{overflow:hidden}\nbody.hasbar{padding-bottom:var(--barh,84px)}\nbutton,input,textarea{font:inherit;color:inherit}\nbutton{cursor:pointer}\n:focus-visible{outline:3px solid var(--clayt);outline-offset:2px}\n.top :focus-visible{outline-color:#2f6a14}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}\n.wrap{max-width:920px;margin:0 auto;padding-inline:max(4vw,16px)}\n\n/* cabeçalho: sempre branco, nos dois temas, para o logo aparecer como a marca pede */\n.top{position:relative;overflow:hidden;background:#fff;color:#151a12;color-scheme:light}\n.top::after{content:'';position:absolute;left:0;right:0;bottom:0;height:5px;background:linear-gradient(90deg,#c5d92d,#7dc142 55%,#3c7a1e)}\n.lg{position:relative;padding-top:18px}\n.logo{display:block;height:68px;width:auto}\n.court{position:absolute;right:-34px;bottom:-8px;width:min(560px,96vw);pointer-events:none}\n.court .lines{stroke:#6db33f;opacity:.38}\n.hd{position:relative;padding-block:12px 27px}\nh1{margin:0 0 6px;font:700 clamp(36px,6.4vw,52px)/1.02 var(--f1);text-wrap:balance;max-width:14em}\n.sub{margin:0;font-weight:500;font-size:16px}\n.sub span{margin:0 .5em;opacity:.65}\n.cats{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}\n.cat{min-height:44px;padding:0 18px;border-radius:999px;border:1.5px solid #3c7a1e;background:rgba(255,255,255,.8);color:#2f6a14;font:600 19px/1 var(--f1)}\n.cat.on{background:#3c7a1e;border-color:#3c7a1e;color:#fff}\n.join{display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:999px;background:var(--ball);color:var(--bink);font:600 19px/1 var(--f1);text-decoration:none}\n.join:hover{text-decoration:underline;text-underline-offset:3px}\n\n/* abas */\n.tabbar{position:sticky;top:0;z-index:10;background:var(--bg);border-bottom:1px solid var(--ln)}\n.tabs{display:flex;gap:2px;overflow-x:auto;scrollbar-width:none}\n.tabs::-webkit-scrollbar{display:none}\n.tab{flex:none;min-height:50px;padding:0 14px;border:0;border-bottom:3px solid transparent;background:none;font:600 19px/1 var(--f1);color:var(--mut)}\n.tab.on{color:var(--ink);border-bottom-color:var(--clay)}\nmain{padding-block:22px 36px}\n.h2{margin:4px 0 2px;font:700 28px/1.1 var(--f1);text-wrap:balance}\n.h3{margin:30px 0 8px;font:700 22px/1.15 var(--f1)}\n.note{margin:4px 0 12px;color:var(--mut);font-size:14px}\n.empty{padding:28px 0}\n.demo{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 14px;margin-bottom:18px;padding:10px 14px;border-radius:10px;background:var(--soft);color:var(--mut);font-size:14px}\n\n/* quadro de ranking */\n.bh{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding-bottom:6px;border-bottom:2px solid var(--ink)}\n.bh span{font:600 16px/1 var(--f1);color:var(--mut)}\n.rk{display:grid;grid-template-columns:2.1em 2.6em minmax(0,1fr) auto;align-items:center;gap:0 10px;width:100%;padding:11px 4px 11px 10px;border:0;border-bottom:1px solid var(--ln);background:none;text-align:left}\n.rk:hover{background:var(--soft)}\n.rk .n{font:700 30px/1 var(--f1);text-align:right;font-variant-numeric:tabular-nums}\n.rk:nth-child(-n+3) .n{color:var(--clayt)}\n.mvc{text-align:center;white-space:nowrap}\n.mv{font:600 16px/1 var(--f1)}\n.mv.up{color:var(--clayt)}.mv.dn,.mv.eq{color:var(--mut)}\n.mv.nw{display:inline-block;padding:3px 5px;border-radius:5px;background:var(--soft);font:600 13px/1 var(--f2);color:var(--mut)}\n.nm,.who,.pick,.opt{display:flex;flex-direction:column;align-items:flex-start;font-weight:600;font-size:17px;line-height:1.25;text-align:left}\n.nm small,.who small,.pick small,.opt small{font-weight:400;font-size:13px;color:var(--mut)}\n.pt{display:flex;flex-direction:column;align-items:flex-end;gap:4px;font:700 30px/1 var(--f1);font-variant-numeric:tabular-nums;white-space:nowrap}\n.pa{padding:3px 7px;border-radius:6px;background:var(--ball);color:var(--bink);font:600 13px/1 var(--f2);font-style:normal}\n.legend{margin-top:14px}\n.rk.zf{box-shadow:inset 4px 0 0 var(--ball)}\n.rk.za{box-shadow:inset 4px 0 0 var(--acc)}\n.rk.zd{box-shadow:inset 4px 0 0 #3c7a1e}.rk.zr{box-shadow:inset 4px 0 0 #8b9285}\n.zl .d{background:#3c7a1e}.zl .r{background:#8b9285}\n.zl{display:flex;flex-wrap:wrap;gap:6px 16px;margin:0 0 10px;font-size:13px;color:var(--mut)}\n.zl i{display:inline-block;width:12px;height:12px;margin-right:6px;border-radius:3px;vertical-align:-1px}\n.zl .f{background:var(--ball);box-shadow:inset 0 0 0 1px rgba(0,0,0,.18)}\n.zl .a{background:var(--acc)}\n\n/* finais e acesso */\n.bk{margin:26px 0 34px}\n.bk .h3{margin:0 0 2px}\n.brk{display:flex;flex-direction:column;gap:10px;margin-top:10px}\n.ph{margin:12px 0 0;font:600 18px/1 var(--f1);color:var(--mut)}\n.bm{padding:10px 12px 12px;border:1px solid var(--ln);border-radius:12px;background:var(--bg)}\n.bm.pend{background:var(--soft)}\n.bh2{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;margin-bottom:2px;font:600 15px/1.2 var(--f1);color:var(--mut)}\n.bl{display:grid;grid-template-columns:3.6em minmax(0,1fr) 1.6em;align-items:center;gap:8px;min-height:40px;padding:4px 0}\n.bl+.bl{border-top:1px dashed var(--ln)}\n.sd{font:600 16px/1 var(--f1);color:var(--mut);white-space:nowrap}\n.bn{font-size:16px;font-weight:600;line-height:1.25}\n.bn i{font-style:normal;font-weight:400;color:var(--mut)}\n.bl .gm{font:700 26px/1 var(--f1);text-align:center;font-variant-numeric:tabular-nums}\n.bl.w .bn{font-weight:700}\n.bl.w .gm{color:var(--clayt)}\n.bl.l .bn,.bl.l .gm{color:var(--mut)}\n.champ{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 12px;margin-top:14px;padding:12px 16px;border-radius:12px;background:var(--ball);color:var(--bink)}\n.champ b{font:700 26px/1.1 var(--f1)}\n.outc{margin:14px 0 0;font-size:15px}\n@media (min-width:760px){\n.brk{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:auto repeat(4,auto);gap:10px 18px;align-items:center}\n.ph{margin:0;grid-row:1;align-self:end}.ph.q{grid-column:1}.ph.s{grid-column:2}.ph.f{grid-column:3}\n.q0{grid-area:2/1}.q1{grid-area:3/1}.q2{grid-area:4/1}.q3{grid-area:5/1}\n.s0{grid-area:2/2/4/3}.s1{grid-area:4/2/6/3}.f0{grid-area:2/3/6/4}\n.brk.ko4{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:auto repeat(2,auto)}.ko4 .ph.s{grid-column:1}.ko4 .ph.f{grid-column:2}.ko4 .s0{grid-area:2/1}.ko4 .s1{grid-area:3/1}.ko4 .f0{grid-area:2/2/4/3}\n}\n\n/* rodadas */\n.chips{display:flex;gap:6px;overflow-x:auto;padding:2px 2px 8px;margin-bottom:12px;scrollbar-width:thin}\n.chip{flex:none;display:inline-flex;align-items:center;gap:6px;min-width:52px;min-height:44px;padding:0 14px;border-radius:999px;border:1.5px solid var(--ln);background:var(--bg);font:600 19px/1 var(--f1)}\n.chip.on{background:var(--ink);border-color:var(--ink);color:var(--bg)}\n.chip.add{border-style:dashed;color:var(--clayt)}\n.chip.add.on{background:var(--clay);border:1.5px solid var(--clay);color:#fff}\n.dot{width:9px;height:9px;border-radius:50%;background:var(--ball);box-shadow:inset 0 0 0 1.5px var(--bink)}\n.rh{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:8px 16px;margin-bottom:14px}\n.due{display:flex;flex-direction:column;gap:4px;font-size:13px;color:var(--mut)}\n.due .in{min-width:170px;color:var(--ink)}\n.mts{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(min(100%,380px),1fr))}\n.mt{padding:12px 14px 14px;border:1px solid var(--ln);border-radius:14px;background:var(--bg)}\n.mt.pend{background:var(--soft)}\n.mh{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;margin-bottom:2px;font:600 17px/1.2 var(--f1);color:var(--mut)}\n.tags{display:flex;flex-wrap:wrap;gap:4px;justify-content:flex-end;align-items:center}\n.tag{display:inline-block;padding:3px 8px;border-radius:999px;background:var(--soft);color:var(--ink);font:600 13px/1.25 var(--f2);white-space:nowrap}\n.mt.pend .tag{background:var(--bg)}\n.tag.z{background:var(--ball);color:var(--bink)}\n.tag.warn{background:light-dark(#fdecc8,#3a2c10);color:var(--warn)}\n.wait{font-size:13px;font-family:var(--f2);font-weight:500;color:var(--mut)}\n.ln{display:grid;grid-template-columns:2.2em minmax(0,1fr) 1.6em 2.8em;align-items:center;gap:8px;padding:4px 0}\n.ln+.ln{border-top:1px dashed var(--ln)}\n.ln .ps{font:600 17px/1 var(--f1);color:var(--mut);text-align:right}\n.ln .gm{font:700 30px/1 var(--f1);text-align:center;font-variant-numeric:tabular-nums}\n.ln .pp{font:600 18px/1 var(--f1);text-align:right;color:var(--mut);white-space:nowrap}\n.ln.w .who{font-weight:700}\n.ln.w .gm{color:var(--clayt)}\n.ln.w .pp{color:var(--ink)}\n.ln.l .gm{color:var(--mut)}\n.who{min-height:42px;justify-content:center;padding:2px 0;border:0;background:none}\n.who:hover{text-decoration:underline;text-underline-offset:3px}\n.pick{min-height:42px;justify-content:center;padding:3px 10px;border-radius:8px;border:1.5px dashed var(--clayt);background:var(--bg)}\n.pick.on{background:var(--clay);border-style:solid;border-color:var(--clay);color:#fff}\n.pick.on small{color:#fff}\n.xtra .pick{display:inline-flex;vertical-align:middle}\n.xtra{margin:14px 0 0;font-size:15px}\n.hint{padding:10px 12px;border-radius:10px;background:var(--ball);color:var(--bink);font-weight:500}\n.pls{display:grid;gap:8px;grid-template-columns:repeat(auto-fill,minmax(min(100%,220px),1fr))}\n.pl{display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:48px;padding:8px 12px;border:1.5px solid var(--ln);border-radius:10px;background:var(--bg);text-align:left}\n.pl b{margin-right:4px;font:700 18px/1 var(--f1)}\n.pl small{font-size:13px;color:var(--mut);white-space:nowrap}\n.pl.off{background:var(--soft);color:var(--mut)}\n.pl.off span{text-decoration:line-through}\n.genbar{display:flex;flex-wrap:wrap;align-items:flex-end;gap:12px 16px;margin-top:16px;padding-top:16px;border-top:1px solid var(--ln)}\n.genbar .note{flex:1 1 160px;margin:0 0 12px}\n\n/* botões e formulários */\n.btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border:1.5px solid var(--ln);border-radius:10px;background:var(--bg);font-size:15px;font-weight:600}\n.btn:hover{border-color:var(--mut)}\n.btn.pri{background:var(--clay);border-color:var(--clay);color:#fff}\n.btn.ghost{background:transparent}\n.btn.danger{color:var(--bad)}\n.btn[disabled]{opacity:.45;cursor:not-allowed}\n.btn.wide{width:100%;margin-top:10px}\n.acts{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;margin-top:16px}\n.acts.start{justify-content:flex-start}\n.in{width:100%;min-height:44px;padding:9px 11px;border:1.5px solid var(--ln);border-radius:9px;background:var(--bg);font-size:16px}\n.in:focus{border-color:var(--clayt)}\ntextarea.in{min-height:150px;resize:vertical;line-height:1.45}\n.form{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr))}\n.form label{display:flex;flex-direction:column;gap:4px;font-size:14px;color:var(--mut)}\n.form .in{color:var(--ink)}\n.form.one{grid-template-columns:minmax(0,1fr);margin-top:12px}\n.how{margin:12px 0 4px;font-size:15px}\n.how summary{padding:10px 0;color:var(--clayt);font-weight:600;cursor:pointer}\n.how ol{margin:4px 0 0;padding-left:1.3em}\n.how li{margin:5px 0}\n.plist{border-top:1px solid var(--ln)}\n.pr{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;padding:8px 0;border-bottom:1px solid var(--ln)}\n.pr .ix{width:2.2em;text-align:right;font:700 19px/1 var(--f1);color:var(--mut)}\n.pr>.in{flex:1 1 200px;width:auto}\n.ctl{display:flex;align-items:center;gap:6px;margin-left:auto}\n.ip{font-size:13px;color:var(--mut);white-space:nowrap}\n.ic{min-width:44px;min-height:44px;border:1.5px solid var(--ln);border-radius:9px;background:var(--bg);font-size:17px}\n.ic[disabled]{opacity:.35;cursor:not-allowed}\n.tg{min-height:44px;padding:0 14px;border:1.5px solid var(--ln);border-radius:999px;background:var(--bg);font-size:14px;font-weight:600}\n.tg.out{background:var(--soft);color:var(--mut)}\n.row{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}\n.row .in{flex:1 1 220px;width:auto}\n\n/* regras */\n.rules{max-width:720px}\n.rules h3{margin:28px 0 8px;font:700 22px/1.15 var(--f1)}\n.rules table{width:100%;margin:8px 0 14px;border-collapse:collapse;font-size:15px}\n.rules th{padding:6px;border-bottom:2px solid var(--ink);font:600 16px/1.2 var(--f1);color:var(--mut);text-align:left}\n.rules td{padding:8px 6px;border-bottom:1px solid var(--ln);vertical-align:top}\n.rules .r{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}\n.rules ol,.rules ul{padding-left:1.3em}\n.rules li{margin:4px 0}\n\n/* rodapé, barra de publicação, janelas */\n.foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px 16px;padding-block:14px 24px;border-top:1px solid var(--ln);color:var(--mut);font-size:13px}\n.lnk{padding:12px 0;border:0;background:none;color:var(--clayt);font-size:14px;font-weight:600;text-decoration:underline;text-underline-offset:3px}\n.bar{position:fixed;left:0;right:0;bottom:0;z-index:20;background:var(--ink);color:var(--bg);box-shadow:0 -6px 24px rgba(0,0,0,.18)}\n.bar .in2{display:flex;flex-wrap:wrap;align-items:center;gap:8px;max-width:920px;margin:0 auto;padding:10px max(4vw,16px)}\n.bar .in2>span{flex:1 1 180px;font-weight:600}\n.bar .btn{background:transparent;border-color:color-mix(in srgb,var(--bg) 35%,transparent);color:var(--bg)}\n.bar .btn.pri{background:var(--ball);border-color:var(--ball);color:var(--bink)}\n.ov{position:fixed;inset:0;z-index:30;display:flex;align-items:flex-end;justify-content:center;background:rgba(12,18,8,.55)}\n.sheet{width:min(560px,100%);max-height:92vh;overflow:auto;padding:22px max(4vw,18px) 20px;border-radius:18px 18px 0 0;background:var(--bg);box-shadow:0 -10px 40px rgba(0,0,0,.25)}\n.sheet:focus{outline:none}\n@media (min-width:640px){.ov{align-items:center;padding:24px}.sheet{border-radius:16px}}\n.seg{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 4px}\n.seg button{min-height:44px;padding:0 14px;border:1.5px solid var(--ln);border-radius:999px;background:var(--bg);font-size:15px;font-weight:600}\n.seg .on,.opt.on,.sc.on{background:var(--clay);border-color:var(--clay);color:#fff}\n.opt.on small,.sc.on small{color:#fff}\n.lb{margin:14px 0 6px;font-size:15px;font-weight:600}\n.two{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n.opt{justify-content:center;gap:2px;min-height:60px;padding:10px 12px;border:1.5px solid var(--ln);border-radius:12px;background:var(--bg)}\n.scs{display:grid;grid-template-columns:repeat(auto-fill,minmax(66px,1fr));gap:8px}\n.sc{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:52px;border:1.5px solid var(--ln);border-radius:10px;background:var(--bg);font:700 23px/1 var(--f1)}\n.sc small{margin-top:3px;font:500 13px/1 var(--f2);opacity:.8}\n.pv{display:flex;flex-wrap:wrap;align-items:center;gap:6px 16px;margin-top:16px;padding:12px 14px;border-radius:10px;background:var(--soft);font-size:15px}\n.pv b{margin-left:4px;font:700 21px/1 var(--f1)}\n.ask{margin:4px 0 8px;font-size:17px}\n.spark{display:block;width:100%;height:auto;margin:12px 0 4px}\n.spark polyline{fill:none;stroke:var(--clay);stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round}\n.spark circle{fill:var(--bg);stroke:var(--clay);stroke-width:2}\n.spark .g{stroke:var(--ln);stroke-width:1;stroke-dasharray:3 3}\n.spl{display:flex;flex-wrap:wrap;justify-content:space-between;gap:2px 12px;color:var(--mut);font-size:13px}\n.hist{margin:14px 0 0;padding:0;list-style:none;border-top:1px solid var(--ln)}\n.hist li{display:grid;grid-template-columns:3.4em minmax(0,1fr) auto;gap:8px;align-items:baseline;padding:9px 0;border-bottom:1px solid var(--ln);font-size:15px}\n.rn{font:700 18px/1 var(--f1);color:var(--mut)}\n.hv{font:700 20px/1 var(--f1);white-space:nowrap}\n#toast{position:fixed;left:50%;bottom:24px;z-index:40;max-width:min(92vw,480px);padding:11px 16px;border-radius:10px;background:var(--ink);color:var(--bg);font-size:15px;font-weight:600;opacity:0;transform:translate(-50%,16px);transition:opacity .2s,transform .2s;pointer-events:none}\n#toast.on{opacity:1;transform:translate(-50%,0)}\nbody.hasbar #toast{bottom:calc(var(--barh,84px) + 12px)}\n@media (max-width:600px){.rk{grid-template-columns:1.8em 2.3em minmax(0,1fr) auto;gap:0 8px}.rk .n,.pt{font-size:27px}.h2{font-size:26px}.court{opacity:.85}}\n\n/* simulação */\n.sim-in .mt{animation:pop .5s both;animation-delay:calc(var(--d,0) * 110ms / var(--sp,1))}\n@keyframes pop{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}\n.flash{animation:flash calc(1.3s / var(--sp,1)) ease-out}\n@keyframes flash{0%{box-shadow:0 0 0 4px var(--ball);transform:scale(1.02)}100%{box-shadow:0 0 0 0 rgba(197,217,45,0);transform:none}}\n.bar.sim{background:#151a12;color:#eef2e8}\n.bar.sim .in2{display:grid;grid-template-columns:minmax(0,1fr);gap:8px}\n.bar.sim .btn{background:transparent;border-color:rgba(238,242,232,.35);color:#eef2e8}\n.bar.sim .btn.pri{background:var(--ball);border-color:var(--ball);color:var(--bink)}\n.simp{height:4px;border-radius:2px;background:rgba(238,242,232,.18);overflow:hidden}\n.simp i{display:block;height:100%;background:var(--ball);transition:width .4s}\n.simt b{display:block;margin-bottom:3px;font:700 19px/1.15 var(--f1);color:var(--ball)}\n.simt span{display:block;font-size:14px;line-height:1.45}\n.simt span b{display:inline;margin:0;font:600 14px/1.45 var(--f2);color:#eef2e8}\n.simc{display:flex;flex-wrap:wrap;gap:8px}\n.demo .acts .btn{min-height:44px}\n\n/* regras em detalhe */\n.toc{display:flex;gap:6px;overflow-x:auto;margin:10px 0 14px;padding:2px 0 8px;scrollbar-width:none}\n.toc::-webkit-scrollbar{display:none}\n.toc button{flex:none;min-height:44px;padding:0 14px;border:1.5px solid var(--ln);border-radius:999px;background:var(--bg);font:600 17px/1 var(--f1)}\n.rsec{scroll-margin-top:64px}\n.rules h3{margin:30px 0 8px}\n.chk{margin:14px 0 6px;padding:12px 14px;border-radius:10px;background:var(--soft);font-size:15px}\n.chk>b{display:block;margin-bottom:2px;font:700 17px/1.2 var(--f1);color:var(--clayt)}\n.chk p{margin:0}\n.calc{margin:16px 0 8px;padding:14px;border:1px solid var(--ln);border-radius:14px}\n.calc .lb{margin-top:0}\n.calc .seg{margin:8px 0}\n.calc .scs{margin:8px 0}\n.why{flex-basis:100%;font-size:14px;color:var(--mut)}\n.hist li.tot{border-bottom:0;font-weight:600}\n.hist i{font-style:normal;color:var(--mut)}\n.evbox{margin:0 0 16px;padding:12px 14px;border-radius:12px;background:var(--soft);border-left:4px solid var(--clay)}\n.evbox h3{margin:0 0 4px;font:600 17px/1.2 var(--f1);letter-spacing:.02em;text-transform:uppercase}\n.evbox ul{margin:0;padding:0;list-style:none}\n.evbox li{margin:8px 0 0;font-size:14px;line-height:1.5}\n.evbox .evr{display:inline-block;margin-right:4px;padding:1px 8px;border-radius:999px;background:var(--clay);color:#fff;font:600 12px/1.5 var(--f2)}\n.nm small .via{font-weight:600;color:var(--clayt)}\n.pdn{display:flex;flex-direction:column;gap:2px;min-width:0}.pdn small{color:var(--mut);font-size:13px}\n.grps{display:grid;gap:14px;margin-top:12px}\n.grp{padding:12px;border:1px solid var(--ln);border-radius:12px}\n.gh{margin:0 0 6px;font:600 20px/1.1 var(--f1)}\n.gt{width:100%;border-collapse:collapse;font-size:14px;margin-bottom:10px}\n.gt th{font-weight:600;color:var(--mut);text-align:left;padding:4px 6px;border-bottom:1px solid var(--ln)}\n.gt td{padding:5px 6px;border-bottom:1px solid var(--ln)}.gt .r{text-align:right;white-space:nowrap}\n.gt td small{color:var(--mut)}\n.gt tr.cl td{background:var(--soft);font-weight:600}\n.gms{display:grid;gap:8px}\n.brk.atp{margin-top:16px}\n@media (min-width:760px){\n.grps{grid-template-columns:repeat(2,minmax(0,1fr))}\n.brk.atp{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:auto repeat(2,auto)}\n.brk.atp .ph.s{grid-column:1}.brk.atp .ph.f{grid-column:2}\n.brk.atp .s0{grid-area:2/1}.brk.atp .s1{grid-area:3/1}.brk.atp .f0{grid-area:2/2/4/3}\n}\n.gms .bm{padding:6px 10px 8px;border-radius:10px}\n.gms .bh2{font-size:13px;margin-bottom:0}\n.gms .bl{min-height:28px;padding:2px 0;grid-template-columns:3em minmax(0,1fr) 1.4em;gap:6px}\n.gms .sd{font-size:14px}.gms .bn{font-size:15px}.gms .bl .gm{font-size:20px}\n.gms .btn.wide{margin-top:6px;padding:6px 10px;min-height:0;font-size:14px}\nselect{font:inherit;color:inherit}\nbutton.join{border:0;cursor:pointer}\n.iscb{margin:6px 0 18px;padding:2px 14px 14px;border-radius:12px;background:var(--soft)}\n.iscb .h3{margin:12px 0 4px}.iscb p{margin:4px 0}.iscb .acts{margin-top:10px}\n.duo{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n.tgl{display:flex;align-items:center;gap:10px;min-height:44px;font-size:15px}\n.tgl input{width:22px;height:22px;accent-color:var(--clay);flex:none}\n.ir .pdn{flex:1 1 220px}\n.ist{font-style:normal;font-weight:600}.ist-ok{color:var(--clayt)}.ist-wait{color:var(--mut)}.ist-in{color:var(--ink)}\n.okk{margin:6px 0 10px;font:600 22px/1.2 var(--f1)}\n.mail{margin:16px 0 6px;padding:12px 14px;border:1.5px dashed var(--ln);border-radius:12px;background:var(--soft)}\n.mail p{margin:6px 0}.mail .acts{margin-top:8px}\n.mail .mtag{color:var(--mut);font-size:13px}\n.mfrom{display:flex;flex-direction:column;padding-bottom:8px;border-bottom:1px solid var(--ln);font-size:15px}.mfrom span{color:var(--mut);font-size:14px}\n.imprev i{font-style:normal;color:var(--mut)}\n.imprev{margin:12px 0 4px;padding:10px 12px;border-radius:12px;background:var(--soft)}\n.imprev p{margin:6px 0}.imprev small{color:var(--mut);line-height:1.5}\n.sel{width:auto;min-width:0;padding:0 6px;font-size:15px}\n.imprev .lim{color:var(--clayt)}\n.dvs{display:inline-flex;gap:4px;margin-top:16px;padding:4px;border-radius:999px;background:#e9f0de}\n.dv{min-height:44px;padding:0 18px;border:0;border-radius:999px;background:transparent;color:#2f6a14;font:600 19px/1 var(--f1);letter-spacing:.01em}\n.dv.on{background:#3c7a1e;color:#fff}\n.dvs+.cats{margin-top:12px}\n.h2.sp{margin-top:34px}\n.nxt{margin-top:22px;padding:2px 16px 16px;border-radius:12px;background:var(--soft);border-left:4px solid var(--clay)}\n.nxt .h3{margin:14px 0 6px}.nxt p{margin:6px 0}\n.hst{margin-top:10px}.hs{padding:10px 0;border-bottom:1px solid var(--ln)}.hs p{margin:0}\n.hs ul{margin:6px 0 0;padding-left:18px;font-size:15px}.hs li{margin:3px 0}\n.note.sp{margin-top:18px}\n.aviso{margin:14px 0 4px;padding:10px 12px;border-radius:12px;background:var(--soft);font-size:14px}\n.aviso p{margin:0 0 6px}.aviso .lnk{padding:4px 0;font-size:14px}\n.tgl.ac{align-items:flex-start;font-size:14px;line-height:1.45;min-height:0;padding:6px 0}\n.tgl.ac input{margin-top:1px}\n.priv{margin:8px 0 0;padding-left:18px;font-size:15px}.priv li{margin:6px 0}\n.foot .fl{display:inline-flex;flex-wrap:wrap;gap:4px 16px;align-items:center}\n.priv a,.foot a.lnk{color:var(--clayt)}\n.dv small{font:600 12px/1 var(--f2);opacity:.75;margin-left:4px}\n.ir .zap{color:var(--clayt);font-weight:600}\n\n/* histórico da organização */\n.lg1{margin:0 0 14px;padding:12px 14px;border-radius:12px;background:var(--soft)}\n.lg1.lgp{border-left:4px solid var(--acc)}\n.lgh{margin:0 0 6px;font-size:15px}.lgh span{color:var(--mut);font-size:13px;margin-left:6px;overflow-wrap:anywhere}\n.lg1 ul{margin:0;padding-left:18px;font-size:14px}.lg1 li{margin:3px 0;overflow-wrap:anywhere}\n.lg1 li.lw{color:var(--bad);font-weight:600}\n.lg1 .acts{margin-top:10px}\n\n.join.dq{gap:7px;background:rgba(255,255,255,.85);color:#2f6a14;box-shadow:inset 0 0 0 1.5px #3c7a1e}\n.join.dq svg{width:17px;height:17px}\n.pjc{margin:0 0 18px;padding:14px 16px;border-radius:14px;border:2px solid var(--clay);background:var(--bg)}\n.pjc .h2{margin:0 0 4px}\n.pst{display:inline-block;padding:3px 9px;border-radius:999px;font:600 13px/1.25 var(--f2);background:var(--ball);color:var(--bink);white-space:nowrap}\n.pst.c{background:#fdecc8;background:light-dark(#fdecc8,#3a2c10);color:var(--warn)}\n.pjl{margin:6px 0 2px;font-size:16px;font-weight:600}\n.pjs{margin-top:18px;padding-top:6px;border-top:1px solid var(--ln)}\n.pjq .acts{margin-top:10px}#pjObs,#plMot{min-height:74px}\n.gm.st{grid-column:auto;font-size:20px;white-space:nowrap;text-align:right}\n.bl.st{grid-template-columns:3.2em minmax(0,1fr) auto}\n.gm.st i{display:inline-block;min-width:1.35em;text-align:center;font-style:normal}\n.s3{display:grid;grid-template-columns:minmax(0,1fr) repeat(3,64px);gap:8px;align-items:center;margin:8px 0}\n.s3 b{font-size:15px;line-height:1.2;overflow-wrap:anywhere}\n.s3 span{font-size:13px;color:var(--mut);text-align:center}\n.s3 select{padding:0 6px;text-align:center;min-width:0;width:100%}\n.lsn h4{margin:14px 0 2px;font-size:15px;line-height:1.3}\n.lsn h4 span{font-weight:400;color:var(--mut)}\n.lsn ul{list-style:none;margin:0;padding:0}\n.lsn li{margin:0;padding:7px 0;border-bottom:1px solid var(--ln);font-size:15px;line-height:1.35;overflow-wrap:anywhere}\n.lsn li:last-child{border-bottom:0}\n.pjz{margin:12px 0;padding:12px 14px;border:1px solid var(--ln);border-radius:12px;background:var(--soft)}\n.pjz p{margin:0}\n.pjz .n{font-size:20px;font-weight:600;margin:2px 0 10px}\n.pjz a.btn{display:inline-flex;align-items:center;justify-content:center;text-decoration:none}\n.bnv{display:inline-block;margin-left:7px;padding:1px 9px 2px;border-radius:999px;background:var(--ball);color:var(--bink);font-weight:600;font-size:12.5px;white-space:nowrap}\n.bnv.s{margin:0 7px 0 0}";
const ROOT_HTML = "\n<header class=\"top\">\n<svg class=\"court\" viewBox=\"0 0 500 240\" aria-hidden=\"true\" focusable=\"false\">\n<g class=\"lines\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.5\"><rect x=\"12\" y=\"10\" width=\"475\" height=\"219\"/><path d=\"M12 37.4H487M12 201.6H487M121.5 37.4V201.6M377.5 37.4V201.6M121.5 119.5H377.5M12 119.5H24M475 119.5H487\"/><path d=\"M249.5 0V240\" stroke-width=\"5\" stroke-dasharray=\"2 4\"/></g>\n<ellipse cx=\"420\" cy=\"214\" rx=\"15\" ry=\"4.5\" fill=\"#000\" opacity=\".2\"/><circle cx=\"414\" cy=\"200\" r=\"12\" fill=\"#d8eb45\"/><path d=\"M404.5 192.5c5.5 3.2 6.6 12 1.2 17.6M423.5 190.5c-5.5 3.2-6.6 12-1.2 17.6\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.8\" opacity=\".9\"/>\n</svg>\n<div class=\"wrap lg\"><img class=\"logo\" src=\"data:image/png;base64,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wIED/nFmWdZqtfzKVKvVt7zlLZ/61KdmZ2fpl51OZ9euXT/+8Y+vvfbaUqlEG9gjWXEcdzqdn/70p/V6nR5tlmUDAwP/4T/8BwJQfLJCJAnacs1mMwgCCppfANbxHOKBLc55u91+5JFH/uW//JdkmLIsi6IoSZKPfOQj73rXuzZs2MAYu/322//iL/5ienq6Xq9TLNFqtT71qU99/etfn5eA9ljLX/7ylyMjI+QiaUWq1erXvva1Ngopn7W21WrVarXzzjuPrpi0Z2ho6Omnn/YMOR+LPB9nba294447yAP6kO6qq65yzs3OzjZQ6M9f/OIXV61aRd/rM5tSqfStb32rXq8fzVmTKKXGxsa++c1vxnHcRKnVapOTk+9///spV/Veae3atXv37vWQEN34vn371q1bRxbCm5bPf/7zZHS9Q4/j2FrrEwj/4h/84Ac+YqYc/w1veEN/f3/RdXz4wx8uBmS0OckJ3HvvvT5qpOj5qquuqtVqvogSx/FnP/tZj6TSQ/zMZz5Dj8w/6BPlrJ1znU7HOVev12+66aYirC2l/MIXvlCr1XxZslarPfLIIytWrPAqzjnfsGHD5OSkv37Y+cV8MEmS//E//gfVi2gh+vr6/tW/+ldve9vbSijezRF2MDs7W0wDPUz6AvpzfXRcZIASCj0wMFCtVulJDAwM3HjjjV/60pco+SWvRCDALbfc0gP0F128UlCuZIz9u3/376655hpiA1Sr1aGhobGxsfe+971RBAfAkJIJISYnJ/fv30/OgVYwjuOf/vSnBw4coODVWkD4brjhhve///2Dg4OU2JL6UprlHVZRvIkiH/3e977Xo/EUC/793/99vV4nmCxNUyrQcQ4Epe9+97v+7caYJEne8573lEolHx8vdPTP4fqfI9FeFHcsQg10R9baIAja7fa99977d3/3d51Oh/ZztVq97rrrbr75ZgK5yHcPDQ1dcsklL33pSykroJj72Weffeqpp+alm36xjDGTk5N33XWXL6WHYdjf33/zzTf7spsv8mitO52O179izE7SA1wtNPs99+z3rje3JASi0ospN1y/fv3rX//6G2+8sVKpUIBCSOFDDz106NCho/kXShG2bNny4Q9/eHR0lPTGEwWuvvrqVatWUTjo8WQKtH0IG0XRLbfcQopIhscY84lPfILSEV9BpRckSUIofc/1FKPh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\" width=\"218\" height=\"176\" alt=\"Alphaville\"></div>\n<div class=\"wrap hd\" id=\"hd\"><h1>Barragem de Tênis 2027</h1><p class=\"sub\">Ranking, rodadas e resultados</p></div>\n</header>\n<nav class=\"tabbar\" aria-label=\"Seções\"><div class=\"wrap tabs\" id=\"tabs\"></div></nav>\n<main class=\"wrap\" id=\"main\"><p class=\"note\">Carregando o ranking…</p></main>\n<footer class=\"wrap foot\" id=\"ft\"></footer>\n<div id=\"bar\"></div>\n<div id=\"modal\"></div>\n<div id=\"toast\" role=\"status\" aria-live=\"polite\"></div>\n";
/* ===== Regras da barragem 2027 (lógica pura) ===== */
const SCORES = ['8-0', '8-1', '8-2', '8-3', '8-4', '8-5', '8-6', '9-7', '9-8'];
let WIN = 25, NROD = 3, DRAW = 10, SIZE = 20, CARGA = false;   // pontos por vitória; rodadas sem repetir confronto; sorteio até DRAW posições (0 = sem sorteio); jogadores por série, menos a última, para a série sem número próprio (0 = sem limite). A página ajusta pelos dados da temporada
const uid = () => Math.random().toString(36).slice(2, 9);
const clone = o => JSON.parse(JSON.stringify(o));
const idx = c => { const o = {}; c.players.forEach(p => { o[p.id] = p; }); return o; };
/* Largada com pontos (ajuste por barragem, S.carga; CARGA na barragem aberta): a temporada começa com uma classificação
   pronta. Cada jogador do ranking inicial pode ter p.ini, a pontuação inicial, e a rodada 1 já é sorteada pela faixa de
   posições. Sem p.ini (toda barragem com o ajuste desligado), o cálculo é o de sempre: todos começam com 0. */
const iniOf = p => (p && p.ini != null && isFinite(+p.ini) ? Math.round(+p.ini) : 0);
const hasIni = c => c.players.some(p => !p.since && iniOf(p) !== 0);
const CARGA_TXT = 'trazida das rodadas do Letzplay';

/* pontos de um jogo: {a, b} (a = desafiado, b = desafiante) ou null se sem resultado */
function ptsOf(m) {
  const r = m.r;
  if (!r) return null;
  if (r.t === 'x') return { a: 0, b: 0 };
  if (r.t === 'wo2') return { a: -5, b: -5 };
  const w = r.w, l = w === 'a' ? 'b' : 'a', o = {};
  if (r.t === 'wo') { o[w] = WIN; o[l] = -10; return o; }
  if (r.t === 'ab') { o[w] = WIN; o[l] = 0; return o; }
  const y = +r.sc.split('-')[1];
  o[w] = WIN + (y <= 2 ? 3 : 0) + (w === 'b' ? 3 : 0);
  o[l] = y <= 2 ? 1 : y <= 5 ? 2 : 4;
  return o;
}

function roundPts(rd) {
  const d = {};
  if (rd.bye) d[rd.bye] = 5;
  rd.m.forEach(m => {
    const p = ptsOf(m);
    if (p) { d[m.a] = (d[m.a] || 0) + p.a; d[m.b] = (d[m.b] || 0) + p.b; }
  });
  return d;
}

const closedCount = c => c.rds.filter(r => r.closed).length;

/* T[k] = classificação após a rodada k (T[0] = ranking inicial).
   Desempate: posição na rodada anterior (ordenação estável). */
/* Rodada depois da qual cada jogador que saiu (por desafio ou desistência) deixou a série, deduzida das escalações. */
function leftAt(c) {
  const L = {};
  c.players.forEach(p => {
    if (!p.out) return;
    let k = c.rds.length;
    for (let j = (p.since || 0) + 1; j <= c.rds.length; j++) if (!c.rds[j - 1].order.includes(p.id)) { k = j - 1; break; }
    L[p.id] = k;
  });
  return L;
}
/* Quem fazia parte da série na classificação após a rodada k (entradas e saídas feitas antes da rodada k + 1 já valem). */
function activeAt(c, k, LA) {
  LA = LA || leftAt(c);
  const by = idx(c);
  return id => { const p = by[id]; return !!p && (p.since || 0) <= k && (!p.out || k < LA[id]); };
}
function tables(c, upto) {
  const P = c.players, by = idx(c), LA = leftAt(c);
  const init = P.filter(p => !p.since), pts = {};
  init.forEach(p => { pts[p.id] = iniOf(p); });   // todos começam com 0, salvo pontuação inicial (p.ini, largada com pontos); a ordem do ranking inicial desempata
  let order = init.map(p => p.id);
  if (init.some(p => iniOf(p) !== 0)) order.sort((x, y) => pts[y] - pts[x]);   // com pontuação inicial, o ranking inicial segue os pontos (ordenação estável: a ordem da lista desempata)
  const T = [{ order, pts: { ...pts } }];
  for (let k = 1; k <= upto; k++) {
    const d = roundPts(c.rds[k - 1]);
    for (const id in d) if (id in pts) pts[id] += d[id];
    order = order.slice().sort((x, y) => pts[y] - pts[x]);
    const nw = P.filter(p => p.since === k);
    if (nw.length) {
      const act = order.filter(activeAt(c, k, LA));
      const lp = act.length ? pts[act[act.length - 1]] : 0;
      nw.forEach(p => { pts[p.id] = p.start != null ? p.start : lp; order.push(p.id); });
      order.sort((x, y) => pts[y] - pts[x]);
    }
    T.push({ order, pts: { ...pts } });
  }
  return T;
}

/* Pares de cima para baixo sem repetir o adversário da rodada anterior.
   Entre os arranjos possíveis, fica o de menor distância entre posições
   (soma dos quadrados), preferindo o vizinho mais próximo de cima para baixo. */
function pairUp(L, prev) {
  const pen = typeof prev === 'function' ? prev : (x, y) => (prev[x] === y ? 1000 : 0);
  const n = L.length, used = Array(n).fill(false), cur = [];
  let best = [], bc = Infinity, nodes = 0;
  const go = (cost, left) => {
    if (left === 0) { if (cost < bc) { bc = cost; best = cur.slice(); } return; }
    if (++nodes > 300000) return;
    const i = used.indexOf(false);
    used[i] = true;
    const cand = [];
    for (let j = i + 1; j < n; j++) if (!used[j]) cand.push([j, (j - i) ** 2 + pen(L[i], L[j])]);
    cand.sort((x, y) => x[1] - y[1]);
    for (const [j, cst] of cand) {
      if (cost + cst + (left - 2) / 2 >= bc) break;
      used[j] = true; cur.push([i, j]);
      go(cost + cst, left - 2);
      cur.pop(); used[j] = false;
    }
    used[i] = false;
  };
  go(0, n);
  return best;
}

/* confrontos bloqueados: mesmo par numa das NROD rodadas anteriores da série. Com 3, quem se enfrentou na rodada 1 não se repete na 2, na 3 nem na 4 */
const rodAnt = p => (NROD > 1 ? `${p}s ${NROD} rodadas anteriores` : `${p} rodada anterior`);   // p = 'na' ou 'da'
const nrodOf = S => (S.nrod == null || S.nrod === '' ? 3 : Math.min(9, Math.max(1, Math.round(+S.nrod) || 1)));
/* a regra por extenso, para a aba Regras */
const repTxt = () => { const R = Array.from({ length: NROD }, (_, i) => i + 2); return `Quem se enfrenta numa rodada não se enfrenta de novo ${NROD > 1 ? `nas ${NROD} rodadas seguintes` : 'na rodada seguinte'}. Exemplo: quem se enfrentou na rodada 1 não se enfrenta ${NROD > 1 ? `nas rodadas ${R.slice(0, -1).join(', ')} e ${R[NROD - 1]}` : 'na rodada 2'}, e pode se enfrentar de novo a partir da rodada ${NROD + 2}. A conta é por rodada da série, sem olhar a data.`; };
function recentPairs(c, k) {
  const pen = {};
  c.rds.slice(0, k).forEach((rd, j) => {
    if (k - j > NROD) return;
    const p = j === k - 1 ? 2000 : 1000;
    rd.m.forEach(m => { const a = m.a + '|' + m.b, b = m.b + '|' + m.a; pen[a] = pen[b] = Math.max(pen[a] || 0, p); pen['n' + a] = pen['n' + b] = rd.n; });
  });
  return pen;
}
/* Semente do sorteio: sai dos dados da própria rodada (categoria, número e jogadores na ordem da classificação).
   Gerar de novo com os mesmos jogadores dá exatamente o mesmo sorteio. */
function drawSeed(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; }
function drawRng(a) { return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
/* Sorteio da rodada. L = quem joga, na ordem da classificação. Do 1º para baixo, quem ainda não tem par sorteia o
   adversário entre os livres a até W posições e que não enfrentou nas NROD rodadas anteriores; quem é sorteado sai do pote.
   Se alguém ficar sem adversário possível, o sorteio inteiro é refeito. Devolve pares de índices [i, j], i < j,
   ou null se nenhum sorteio respeitar as regras. */
function drawPairs(L, W, pen, rnd) {
  const n = L.length;
  for (let t = 0; t < 3000; t++) {
    const used = Array(n).fill(false), out = [];
    let ok = true;
    for (let i = 0; i < n; i++) {
      if (used[i]) continue;
      used[i] = true;
      const cand = [];
      for (let j = i + 1; j < n && j - i <= W; j++) if (!used[j] && !pen(L[i], L[j])) cand.push(j);
      if (!cand.length) { ok = false; break; }
      const j = cand[Math.floor(rnd() * cand.length)];
      used[j] = true; out.push([i, j]);
    }
    if (ok) return out;
  }
  return null;
}
/* Gera a próxima rodada. off = ids afastados nesta rodada.
   Com DRAW > 0, os confrontos são sorteados: livre entre todos da série na rodada 1, até DRAW posições depois. Com DRAW = 0, 1º x 2º, 3º x 4º… */
function makeRound(c, off, due) {
  off = off || [];
  const k = c.rds.length, T = tables(c, k), by = idx(c);
  const order = T[k].order.filter(id => !by[id].out);
  const L = order.filter(id => !off.includes(id));
  const bye = L.length % 2 ? L.pop() : null;
  const pen = recentPairs(c, k), pf = (x, y) => pen[x + '|' + y] || 0;
  const draw = DRAW > 0 ? (k || CARGA ? DRAW : 0) : -1;   // 0 = sorteio livre entre todos (rodada 1 sem largada com pontos); N = até N posições; -1 = sem sorteio
  const pairs = (draw >= 0 && drawPairs(L, draw || Infinity, pf, drawRng(drawSeed(c.id + '|' + (k + 1) + '|' + L.join(','))))) || pairUp(L, pf);
  const rd = {
    n: k + 1, due: due || '', at: Date.now(), closed: false, order,
    off: off.filter(id => order.includes(id)), bye, draw,
    m: pairs.map(([i, j]) => ({ a: L[i], b: L[j], r: null }))
  };
  c.rds.push(rd);
  return rd;
}

/* troca dois jogadores de lugar numa rodada (jogos ainda sem resultado / folga) */
function swapIn(rd, x, y) {
  const at = id => {
    if (rd.bye === id) return ['bye'];
    for (let i = 0; i < rd.m.length; i++) {
      if (rd.m[i].a === id) return [i, 'a'];
      if (rd.m[i].b === id) return [i, 'b'];
    }
    return null;
  };
  const px = at(x), py = at(y);
  if (!px || !py) return false;
  const put = (p, id) => { if (p[0] === 'bye') rd.bye = id; else rd.m[p[0]][p[1]] = id; };
  put(px, y); put(py, x);
  const ix = id => rd.order.indexOf(id);
  rd.m.forEach(m => { if (ix(m.a) > ix(m.b)) { const t = m.a; m.a = m.b; m.b = t; } });
  return true;
}

function stats(c, upto) {
  const s = {};
  const get = id => (s[id] = s[id] || { j: 0, v: 0, d: 0 });
  c.players.forEach(p => get(p.id));
  c.rds.slice(0, upto == null ? c.rds.length : upto).forEach(rd => rd.m.forEach(m => {
    const r = m.r;
    if (!r || r.t === 'x') return;
    get(m.a).j++; get(m.b).j++;
    if (r.t === 'wo2') { get(m.a).d++; get(m.b).d++; return; }
    const w = r.w === 'a' ? m.a : m.b, l = r.w === 'a' ? m.b : m.a;
    get(w).v++; get(l).d++;
  }));
  return s;
}

/* Desafio de entrada: o novato desafia o último da série ci. Se vencer, entra com os pontos do desafiado,
   e o desafiado desce para a série de baixo em 1º, com os pontos do líder de lá + 1. Se perder, o novato entra
   na série de baixo em último, com a pontuação do último colocado de lá. O jogo não conta vitória nem derrota. */
/* Séries de tamanho fixo: todas, menos a última. Cada uma tem o seu número (size da série); sem ele, vale o número geral da
   barragem (SIZE). A última recebe a diferença. */
const fixedCat = (S, ci) => ci < S.cats.length - 1 && !S.cats[ci].esp && catSize(S, ci) > 0;
const fixedCats = S => S.cats.map((c, ci) => ci).filter(ci => fixedCat(S, ci));
/* "24", se todas têm o mesmo número, ou "30 na A e 32 na B" */
const sameSize = S => new Set(fixedCats(S).map(ci => catSize(S, ci))).size < 2;
const sizeTxt = S => { const F = fixedCats(S), L = F.map(ci => `${catSize(S, ci)} na ${catShort(S.cats[ci])}`); return sameSize(S) ? String(F.length ? catSize(S, F[0]) : 0) : L.slice(0, -1).join(', ') + ' e ' + L[L.length - 1]; };
/* Categoria Especial: fica acima de todas (cats[0], com esp: true). Começa com 8 ou 10 jogadores e cresce 2 por temporada,
   com os 2 primeiros da série de baixo, até ESP_MAX. Com ESP_MAX, sobe 1 e desce 1 (o último). No meio da temporada ela
   não recebe nem repõe ninguém: não tem desafio de entrada, e quem sai não é substituído. */
const ESP_MIN = 8, ESP_MAX = 16;
const espOf = S => (S.cats[0] && S.cats[0].esp ? S.cats[0] : null);
const catSize = (S, ci) => { const c = S.cats[ci]; return c.esp ? +c.size || 10 : c.size == null || c.size === '' ? SIZE : Math.max(0, Math.round(+c.size) || 0); };
const sizeOfId = id => { const ci = S.cats.findIndex(c => c.id === id); return ci < 0 ? SIZE : catSize(S, ci); };
const espFlow = (S, nE) => (!espOf(S) ? { up: 0, down: 0 } : nE >= ESP_MAX ? { up: 1, down: 1 } : { up: Math.min(2, ESP_MAX - nE), down: 0 });
const nAct = c => c.players.filter(p => !p.out).length;
const standing = c => { const K = closedCount(c), T = tables(c, K), by = idx(c); return { K, T, by, a: T[K].order.filter(id => !by[id].out) }; };
/* Desce o jogador id da série ci para a de baixo, em 1º, com a pontuação do líder de lá + 1. */
function moveDown(S, ci, id) {
  const up = S.cats[ci], lo = S.cats[ci + 1], p = idx(up)[id], L = standing(lo);
  const pts = (L.a.length ? L.T[L.K].pts[L.a[0]] : 0) + 1, did = uid();
  p.out = true; p.mv = lo.id;
  lo.players.push({ id: did, name: p.name, since: L.K, out: false, start: pts, via: 'desceu', from: up.id });
  return { did, pts };
}
/* Série de tamanho fixo que passou do limite: o último colocado (menos keep) desce para a de baixo em 1º, em cascata. */
function overflow(S, ci, keep, chain) {
  while (fixedCat(S, ci) && nAct(S.cats[ci]) > catSize(S, ci)) {
    const c = S.cats[ci], L = standing(c), a = L.a.filter(id => id !== keep), last = a[a.length - 1];
    if (!last) break;
    const r = moveDown(S, ci, last);
    chain.push({ name: L.by[last].name, from: c.id, to: S.cats[ci + 1].id, pts: r.pts, old: last, did: r.did });
    ci++; keep = r.did;
  }
}
/* Desafio de entrada: o novato desafia o último da série ci. Se vencer, entra com os pontos do desafiado, e o desafiado
   desce para a série de baixo em 1º, com os pontos do líder de lá + 1. Se perder, o novato entra na série de baixo em
   último, com a pontuação do último colocado de lá. Se a série de baixo passar do número dela, o último dela desce também
   (em 1º na seguinte), e assim por diante. O jogo não conta vitória nem derrota. */
function entryChallenge(S, ci, name, won) {
  const up = S.cats[ci], lo = S.cats[ci + 1], U = standing(up), Lo = standing(lo);
  const last = U.a[U.a.length - 1], chain = [];
  const ev = { t: 'desafio', at: Date.now(), up: up.id, lo: lo.id, novato: name, desafiado: U.by[last].name, won: !!won, r: U.K };
  if (won) {
    const p0 = U.T[U.K].pts[last], nid = uid();
    up.players.push({ id: nid, name, since: U.K, out: false, start: p0, via: 'desafio' });
    const r = moveDown(S, ci, last);
    Object.assign(ev, { pts: p0, ptsLo: r.pts, nid, did: r.did, old: last });
    overflow(S, ci + 1, r.did, chain);
  } else {
    const nid = uid(), lp = Lo.a.length ? Lo.T[Lo.K].pts[Lo.a[Lo.a.length - 1]] : 0;
    lo.players.push({ id: nid, name, since: Lo.K, out: false, start: lp, via: 'perdeu', from: up.id });   // pontos do último antes de alguém descer
    Object.assign(ev, { nid, ptsLo: lp });
    overflow(S, ci + 1, nid, chain);
  }
  if (chain.length) ev.chain = chain;
  (S.ev = S.ev || []).push(ev);
  return ev;
}
/* Saída da temporada. Numa série de tamanho fixo, o 1º da série de baixo sobe para a vaga, em último, com a pontuação
   do último colocado; se essa também for fixa, o 1º da seguinte sobe para ela, e assim por diante. */
function canQuit(S, ci) {
  if (!fixedCat(S, ci)) return '';
  for (let i = ci; i < S.cats.length; i++) { const c = S.cats[i]; if (c.rds.length && !c.rds[c.rds.length - 1].closed) return 'Feche as rodadas em andamento antes de registrar a saída: o 1º da série de baixo sobe para a vaga.'; }
  return '';
}
function quitPlayer(S, ci, id) {
  const c = S.cats[ci], p = idx(c)[id];
  if (!p || p.out) return null;
  const ev = { t: 'saida', at: Date.now(), up: c.id, name: p.name, r: closedCount(c), chain: [] };
  p.out = true;
  for (let i = ci; fixedCat(S, i) && nAct(S.cats[i]) < catSize(S, i); i++) {
    const up = S.cats[i], lo = S.cats[i + 1], L = standing(lo), U = standing(up), lead = L.a[0];
    if (!lead) break;
    const pts = U.a.length ? U.T[U.K].pts[U.a[U.a.length - 1]] : 0, nid = uid();
    L.by[lead].out = true; L.by[lead].mv = up.id;
    up.players.push({ id: nid, name: L.by[lead].name, since: U.K, out: false, start: pts, via: 'subiu', from: lo.id });
    ev.chain.push({ name: L.by[lead].name, from: lo.id, to: up.id, pts, old: lead, nid });
  }
  if (ev.chain.length) { ev.lo = ev.chain[0].from; (S.ev = S.ev || []).push(ev); }
  return ev;
}
/* Desafios de entrada marcados, ainda sem resultado. Um desafio na série i mexe nela e nas de baixo (cascata),
   então o sorteio da série ci espera pelos desafios marcados nas séries 0..ci. */
const pendFor = (S, ci) => (S.pend || []).filter(p => { const i = S.cats.findIndex(c => c.id === p.cat); return i >= 0 && i <= ci; });
/* Importação em lote das inscrições: linhas copiadas da planilha (Google Sheets copia separado por tab) ou um CSV.
   Com cabeçalho, acha as colunas Nome, Série e Confirmado pelo nome; sem cabeçalho, cada linha é um nome e vai para a
   série ciDef. Só entram os confirmados (se houver a coluna), sem repetir quem já está na temporada. Séries de tamanho
   fixo que passarem do limite mandam os últimos da lista para a série seguinte. E-mail, quadra e lote não entram:
   a página é pública. */
const normName = t => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
function parseRows(text) {
  const lines = String(text || '').replace(/\r/g, '').split('\n').filter(l => l.trim());
  if (!lines.length) return [];
  const d = lines[0].includes('\t') ? '\t' : lines[0].includes(';') ? ';' : ',';
  return lines.map(l => {
    if (d === '\t') return l.split('\t').map(x => x.trim());
    const out = []; let cur = '', q = false;
    for (let i = 0; i < l.length; i++) {
      const ch = l[i];
      if (q) { if (ch === '"' && l[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch; }
      else if (ch === '"') q = true; else if (ch === d) { out.push(cur.trim()); cur = ''; } else cur += ch;
    }
    out.push(cur.trim()); return out;
  });
}
const catKey = v => normName(String(v || '').replace(/^\s*(categoria|s[ée]rie)\s+/i, ''));
/* Núcleo da importação. entries: [{ name, ci, bad, conf }] na ordem de chegada; ci é a série pedida (−1 se não
   reconhecida, com o texto em bad) e conf === false marca quem não confirmou. Antes da rodada 1, cada um entra na série
   que pediu, mesmo passando do limite: a organização revisa as séries (sizeIssues avisa). Com a temporada em andamento,
   série de cima cheia manda os últimos da lista para a série de baixo; req guarda a série pedida de cada nome. */
function planEntries(S, entries) {
  const known = new Set(), lists = S.cats.map(() => []), skip = { conf: [], dup: [], serie: [] }, moved = S.cats.map(() => 0), req = {};
  S.cats.forEach(c => c.players.forEach(p => { if (!p.out) known.add(normName(p.name)); }));
  entries.forEach(e => {
    const name = String(e.name || '').replace(/\s+/g, ' ').trim().slice(0, 60);
    if (!name) return;
    if (e.conf === false) { skip.conf.push(name); return; }
    const k = normName(name); if (known.has(k)) { skip.dup.push(name); return; }
    if (!(e.ci >= 0 && e.ci < S.cats.length)) { skip.serie.push(name + (e.bad ? ' (' + e.bad + ')' : '')); return; }
    known.add(k); lists[e.ci].push(name); req[k] = e.ci;
  });
  for (let ci = 0; ci < S.cats.length - 1; ci++) {
    if (!fixedCat(S, ci) || !S.cats[ci].rds.length) continue;   // antes da rodada 1, cada um fica na série que pediu: a organização revisa as séries
    const room = Math.max(0, catSize(S, ci) - nAct(S.cats[ci])), extra = lists[ci].length - room;
    if (extra > 0) { lists[ci + 1].unshift(...lists[ci].splice(room)); moved[ci + 1] += extra; }
  }
  return { lists, moved, skip, req, total: lists.reduce((t, l) => t + l.length, 0) };
}
function planImport(S, text, ciDef) {
  const rows = parseRows(text), head = rows[0] || [], find = re => head.findIndex(h => re.test(normName(h)));
  const iNome = find(/nome/), hasHead = iNome >= 0, iSer = hasHead ? find(/serie|categoria/) : -1, iConf = hasHead ? find(/confirm/) : -1;
  const iPts = hasHead ? find(/^(pontos|pontuacao|pts)/) : -1, iOrd = hasHead ? find(/^(ordem|posicao|pos$|classificacao)/) : -1;
  const useC = !!S.carga && iPts >= 0 && S.cats.every(c => !c.rds.length);   // largada com pontos: lê Ordem e Pontos, só antes da rodada 1
  let entries = (hasHead ? rows.slice(1) : rows).map(r => {
    const e = { name: r[hasHead ? iNome : 0], ci: ciDef };
    if (iConf >= 0 && (!r[iConf] || /^(n[aã]o|no|false|falso|0|pendente)$/i.test(r[iConf].trim()))) e.conf = false;
    if (iSer >= 0) { const v = catKey(r[iSer]); e.ci = S.cats.findIndex(c => catKey(c.name) === v); e.bad = r[iSer] || ''; }
    if (useC) {
      const v = String(r[iPts] || '').replace(/\s/g, '').replace('−', '-');
      if (/^-?\d+([.,]0+)?$/.test(v)) e.ini = parseInt(v, 10); else if (v) e.badPts = true;
      const o = iOrd >= 0 ? String(r[iOrd] || '').replace(/[^\d]/g, '') : '';
      e.ord = o ? +o : Infinity;
    }
    return e;
  });
  if (useC) {
    if (iOrd >= 0) entries = entries.map((e, i) => [e, i]).sort((x, y) => (x[0].ord - y[0].ord) || (x[1] - y[1])).map(x => x[0]);
    if (iSer < 0) {   // sem a coluna Série: a ordem enche as séries de cima até o tamanho delas, e a última recebe o restante
      const last = S.cats.length - 1, cap = S.cats.map((c, ci) => (ci === last ? Infinity : c.esp ? 0 : fixedCat(S, ci) ? Math.max(0, catSize(S, ci) - nAct(c)) : Infinity)), seen = new Set();
      S.cats.forEach(c => c.players.forEach(p => { if (!p.out) seen.add(normName(p.name)); }));
      let ci = 0;
      entries.forEach(e => {
        const k = normName(e.name); if (!k || e.conf === false || seen.has(k)) return;
        seen.add(k); while (ci < last && cap[ci] <= 0) ci++;
        e.ci = ci; cap[ci]--;
      });
    }
  }
  const plan = Object.assign(planEntries(S, entries), { header: hasHead });
  if (useC) {
    plan.ini = {}; plan.badPts = [];
    entries.forEach(e => { const k = normName(String(e.name || '').replace(/\s+/g, ' ').trim().slice(0, 60)); if (!k) return; if (e.badPts) plan.badPts.push(String(e.name).trim()); if (e.ini != null && !(k in plan.ini)) plan.ini[k] = e.ini; });
    plan.bySize = iSer < 0;
  } else if (iPts >= 0) plan.ptsOff = S.carga ? 'rodada' : 'ajuste';   // a planilha traz pontos, mas eles não entram
  return plan;
}
/* Inscrições feitas pelo site ({ nome, cat, serie, conf, at }): entram por ordem de inscrição, cada uma na série
   escolhida (pelo id da série ou, se as séries foram recriadas, pelo nome: A, B, C). */
function planInsc(S, list) {
  const entries = (list || []).slice().sort((a, b) => (a.at || 0) - (b.at || 0)).map(r => {
    let ci = S.cats.findIndex(c => c.id === r.cat);
    if (ci < 0) ci = S.cats.findIndex(c => catKey(c.name) === catKey(r.serie));
    return { name: r.nome, ci, bad: r.serie || '', conf: r.conf ? true : false };
  });
  return planEntries(S, entries);
}
/* Confere a ficha de inscrição do site (G: o estado com as barragens). Devolve { f } com os campos limpos, ou { err, campo }. */
function checkInsc(G, x) {
  const t = (v, n) => String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, n);
  let z = String(x.whats || '').replace(/\D/g, '');
  if (z.length >= 12 && z.startsWith('55')) z = z.slice(2);   // +55 opcional
  const f = { nome: t(x.nome, 60), quadra: t(x.quadra, 10), lote: t(x.lote, 10), div: String(x.div || ''), cat: String(x.cat || ''), whats: z, email: t(x.email, 120).replace(/\s/g, '').toLowerCase() };
  if (f.nome.length < 5 || f.nome.split(' ').length < 2) return { err: 'Escreva o nome completo, com sobrenome.', campo: 'nome' };
  if (!f.quadra) return { err: 'Informe a quadra.', campo: 'quadra' };
  if (!f.lote) return { err: 'Informe o lote.', campo: 'lote' };
  const D = (G.divs || [G]).filter(d => !d.oculta), dv = D.find(d => d.id === f.div) || (D.length === 1 ? D[0] : null);   // barragem oculta não recebe inscrição
  if (!dv) return { err: 'Escolha a barragem: masculina ou feminina.', campo: 'div' };
  f.div = dv.id || ''; f.divNome = dv.name || '';
  const c = dv.cats.find(y => y.id === f.cat);
  if (!c) return { err: 'Escolha a série em que quer jogar.', campo: 'cat' };
  if (!/^[1-9]{2}9?\d{8}$/.test(z)) return { err: 'Informe o WhatsApp com DDD, por exemplo (16) 99999-9999.', campo: 'whats' };
  if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i.test(f.email)) return { err: 'Confira o e-mail: é para ele que vai o link de confirmação.', campo: 'email' };
  if (x.aceite !== true) return { err: 'Para enviar, marque a caixa de concordância com o aviso de privacidade.', campo: 'aceite' };
  f.serie = c.name;
  return { f };
}
function applyImport(S, plan) {
  plan.lists.forEach((names, ci) => { const c = S.cats[ci], k = c.rds.length; names.forEach(n => { const p = { id: uid(), name: n, since: k, out: false }, v = plan.ini && !k ? plan.ini[normName(n)] : null; if (v != null) p.ini = v; c.players.push(p); }); });
}
/* Cabem mais n jogadores na série ci? '' se sim, senão o motivo. Antes da rodada 1 da série não há trava: a organização
   monta as séries e sizeIssues avisa o que falta acertar. */
function roomIn(S, ci, n) {
  if (!fixedCat(S, ci) || !S.cats[ci].rds.length || nAct(S.cats[ci]) + n <= catSize(S, ci)) return '';
  const last = S.cats[S.cats.length - 1];
  return `A ${S.cats[ci].name} tem ${catSize(S, ci)} jogadores, o limite dela (Ajustes). Cadastre na ${last.name} ou use o desafio de entrada.`;
}
/* Antes da rodada 1: séries de cima fora do tamanho fixo. Passar do número da série trava o sorteio da rodada 1; menos, com gente
   nas séries de baixo, é só aviso. */
function sizeIssues(S) {
  const out = [];
  S.cats.forEach((c, ci) => {
    if (c.esp) { const n = nAct(c), sz = catSize(S, ci); if (!c.rds.length && n !== sz) out.push({ ci, n, sz, esp: true, over: true }); return; }   // a Especial precisa ter exatamente o número escolhido
    if (!fixedCat(S, ci) || c.rds.length) return;
    const n = nAct(c), sz = catSize(S, ci), below = S.cats.slice(ci + 1).some(x => nAct(x) > 0);
    if (n > sz || (n < sz && below)) out.push({ ci, n, sz, over: n > sz });
  });
  return out;
}
/* Antes da rodada 1, passa um jogador para outra série: descendo, entra em 1º na lista da série de baixo; subindo, em último. */
function moveSerie(S, from, to, id) {
  const a = S.cats[from], b = S.cats[to];
  if (!a || !b || a === b || a.rds.length || b.rds.length) return false;
  const i = a.players.findIndex(p => p.id === id); if (i < 0) return false;
  const [p] = a.players.splice(i, 1);
  if (to > from) b.players.unshift(p); else b.players.push(p);
  return true;
}
function canChallenge(S, ci) {
  const up = S.cats[ci], lo = S.cats[ci + 1];
  if (up && up.esp) return 'A Categoria Especial não tem desafio de entrada: as vagas dela saem só no fim da temporada.';
  if (!lo) return 'A última série não tem desafio de entrada: o novato entra nela com a pontuação do último colocado.';
  if ([up, lo].some(c => c.rds.length && !c.rds[c.rds.length - 1].closed)) return 'Feche a rodada em andamento antes de registrar o desafio.';
  if (!closedCount(up) || !closedCount(lo)) return 'Antes da primeira rodada, ajuste direto o ranking inicial.';
  if (!up.players.some(p => !p.out)) return 'A série ainda não tem jogadores.';
  return '';
}
/* ---------- masculina e feminina ----------
   O estado publicado guarda as barragens em divs; cada uma tem as próprias séries, rodadas, finais, histórico e regras
   (pontos, rodadas, sorteio, tamanho das séries). Título, subtítulo, inscrições e a marca de prévia são do site todo. */
const DIVF = ['total', 'win', 'norep', 'nrod', 'draw', 'size', 'cats', 'pend', 'po', 'hist', 'nota', 'ev'];
function blankDiv(id, name, series) {
  return { id, name, total: 10, win: 25, norep: 90, nrod: 3, draw: 10, size: 20, cats: series.map(x => ({ id: id + '-' + x.toLowerCase(), name: 'Categoria ' + x, players: [], rds: [] })), pend: [], po: null, hist: [], ev: [] };   // ids fixos: o mesmo estado em branco a cada carga
}
/* Estado antigo (uma barragem só, com as séries no topo) vira a Masculina; a Feminina entra vazia, com A e B. */
function migrate(st) {
  if (!st || typeof st !== 'object') return null;
  if (Array.isArray(st.divs) && st.divs.length && st.divs.every(d => d && Array.isArray(d.cats))) return st;
  if (!Array.isArray(st.cats) || !st.cats.length) return null;
  const d = { id: 'masc', name: 'Masculina' };
  DIVF.forEach(k => { if (st[k] !== undefined) d[k] = st[k]; delete st[k]; });
  if (typeof st.demo === 'string') { d.nota = st.demo; st.demo = true; }
  st.v = 2; st.divs = [d, blankDiv('fem', 'Feminina', ['A', 'B'])];
  return st;
}
function blankAll(title, sub) { const st = migrate(blankSeason(title, sub)); st.divs[0] = blankDiv('masc', 'Masculina', ['A', 'B', 'C']); return st; }

/* ---------- próxima temporada ----------
   Depois das finais e do acesso: quem venceu nas quartas do acesso fica com a vaga na série de cima, quem perdeu vai
   (ou fica) na de baixo, e os demais continuam na mesma série. Quem saiu da temporada não segue. A ordem de largada
   (que só desempata) segue a classificação final: primeiro quem veio da série de cima, depois os da própria série, por
   último quem subiu. Todos voltam a 0 ponto; a temporada encerrada vai para o histórico. */
const seasonDone = S => !!(S.po && S.po.br.every(b => resolveBracket(b).champ !== undefined));
/* Resultado da disputa de acesso: cada finalista vindo da série de baixo sobe e troca de lugar com um dos jogadores da série
   de cima que não chegaram à final. Desce quem caiu mais cedo (quartas antes de semifinal); no empate, o pior colocado na
   temporada. São no máximo 2 trocas. null = a disputa ainda não terminou. */
function accessOut(b) {
  const R = resolveBracket(b), up = b.c[0], lo = b.c[1];
  if (b.fmt === 'ko4') {   // disputa 2 x 2 (regra de 12/12/2026): cada semifinal vale uma vaga. Se vence o jogador de baixo, ele sobe e quem perdeu desce.
    if (R.sf.some(m => R.W(m) === undefined)) return null;
    const sobe = [], desce = [];
    R.sf.forEach(m => { const w = R.W(m), l = R.L(m); if (w && l && w.c === lo && l.c === up) { sobe.push(w); desce.push(l); } });
    return { sobe, desce };
  }
  if (R.champ === undefined) return null;   // chaves antigas, de 4 x 4: valem os finalistas
  const sobe = [R.f.a, R.f.b].filter(x => x && x.c === lo), out = [];
  R.qf.forEach(m => { const l = R.L(m); if (l && l.c === up) out.push({ x: l, ph: 0 }); });
  R.sf.forEach(m => { const l = R.L(m); if (l && l.c === up) out.push({ x: l, ph: 1 }); });
  out.sort((a, c) => a.ph - c.ph || c.x.pos - a.x.pos);
  return { sobe, desce: out.slice(0, sobe.length).map(o => o.x) };
}
function planNext(S) {
  const place = {}, rank = {}, ord = S.cats.map(actOrder), Z = zones(S, ord);
  ord.forEach((o, ci) => o.forEach((id, pos) => { place[id] = ci; rank[id] = ci * 1000 + pos; }));
  const moves = [], mv = (id, to) => { if (place[id] !== undefined && place[id] !== to) { moves.push({ p: id, from: place[id], to }); place[id] = to; } };
  ord.forEach((o, ci) => {   // quem sobe direto e quem desce direto, pela classificação final
    if (ci > 0) for (let k = 0; k < Z[ci].dir; k++) mv(o[k], ci - 1);
    for (let k = 0; k < Z[ci].rel; k++) mv(o[o.length - 1 - k], ci + 1);
  });
  (S.po ? S.po.br : []).forEach(b => {
    if (b.k !== 'a') return;
    const up = S.cats.findIndex(c => c.id === b.c[0]), lo = S.cats.findIndex(c => c.id === b.c[1]), out = accessOut(b);
    if (up < 0 || lo < 0 || !out) return;
    out.sobe.forEach(x => mv(x.p, up)); out.desce.forEach(x => mv(x.p, lo));
  });
  const lists = S.cats.map((c, ci) => Object.keys(place).filter(id => place[id] === ci).sort((a, b) => rank[a] - rank[b]));
  return { lists, moves };
}
function nextSeason(S, label) {
  if (!seasonDone(S)) return null;
  const pl = planNext(S), by = {};
  S.cats.forEach(c => c.players.forEach(p => { by[p.id] = p; }));
  (S.hist = S.hist || []).push({ label: label || '', at: Date.now(), total: S.total, cats: S.cats, po: S.po, ev: S.ev || [] });
  S.cats = S.cats.map((c, ci) => Object.assign({ id: c.id, name: c.name, players: pl.lists[ci].map(id => ({ id, name: by[id].name, since: 0, out: false })), rds: [] }, c.esp ? { esp: true, size: pl.lists[ci].length } : c.size != null ? { size: c.size } : {}));
  S.po = null; S.pend = []; S.ev = []; delete S.carga;   // largada com pontos vale só para a temporada em que foi ligada
  return pl;
}

function blankSeason(title, sub) {
  return {
    v: 1, rev: 0, demo: false,
    title: title || 'Barragem de Tênis 2027', sub: sub || 'Condomínio', total: 10, win: 25, norep: 90, nrod: 3, draw: 10, size: 20,
    cats: ['A', 'B', 'C'].map(x => ({ id: uid(), name: 'Categoria ' + x, players: [], rds: [] }))   // igual ao site em branco
  };
}

const FONTS = 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Barlow:wght@400;500;600&display=swap';
function headHTML(title) {
  return '<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<meta name="robots" content="noindex, nofollow">\n' +
    '<meta name="theme-color" content="#ffffff">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-title" content="Barragem">\n' +
    '<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="apple-touch-icon.png">\n<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">\n<title>' +
    String(title).replace(/&/g, '&amp;').replace(/</g, '&lt;') +
    '</title>\n<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="' +
    FONTS + '" rel="stylesheet">\n<style>body{margin:0;background:#fff;color:#151a12;font:16px/1.5 system-ui,sans-serif}.boot{padding:28px 20px;color:#5b6356}@media (prefers-color-scheme:dark){body{background:#11140f;color:#eef2e8}}</style>';
}
/* index.html = só os dados; o código fica em app.js (assim dá para atualizar o sistema sem mexer nos dados) */
function shellHTML(title, stateJSON, ver) {
  return '<!DOCTYPE html>\n<html lang="pt-BR">\n<head>\n' + headHTML(title) + '\n</head>\n<body>\n<div id="root"><p class="boot">Carregando a barragem…</p></div>\n<noscript><p class="boot">Ative o JavaScript para ver a barragem.</p></noscript>\n<script id="state" type="application/json">' +
    stateJSON + '</' + 'script>\n<script src="app.js?v=' + ver + '"></' + 'script>\n</body>\n</html>\n';
}

/* ===== Finais e acesso (mata-mata de 8: quartas, semi, final) ===== */
const QF = [[0, 7], [3, 4], [2, 5], [1, 6]];   // ordem da chave: 1x8, 4x5 | 3x6, 2x7
const actOrder = c => { const by = idx(c), K = closedCount(c); return tables(c, K)[K].order.filter(id => !by[id].out); };
/* zonas por categoria: f = Finals (só a de cima), up = 4 primeiros (acesso com a de cima), dn = 4 últimos (acesso com a de baixo) */
/* f = Finals; dir = sobem direto (os primeiros); up = disputam o acesso com a série de cima (logo depois dos que sobem direto);
   dn = 4 últimos, disputam o acesso com a série de baixo; rel = descem direto (só na Especial, com ESP_MAX).
   Sobem direto tantos quantas vagas a série de cima abre: enquanto a Especial cresce, 2 em cada série; depois, ninguém. */
function zones(S, ord) {
  ord = ord || S.cats.map(actOrder);
  const n = S.cats.length, e = espOf(S), fi = e ? 1 : 0, fl = espFlow(S, e ? ord[0].length : 0), d = Math.max(0, fl.up - fl.down);
  return ord.map((o, i) => {
    const L = o.length, isE = !!e && i === 0;
    const dn = !isE && i < n - 1 ? Math.min(2, L) : 0;
    const dir = e && i === 1 ? Math.min(fl.up, L - dn) : i > fi ? Math.min(d, Math.max(0, L - dn)) : 0;   // para a Especial sobem os primeiros da classificação: 2 enquanto ela cresce, 1 quando está cheia
    return { L, dn, dir, rel: isE ? Math.min(fl.down, L) : 0, up: i > fi ? Math.min(2, Math.max(0, L - dn - dir)) : 0, f: isE ? Math.min(4, L) : i === fi ? Math.min(8, L - dn) : 0 };
  });
}
function buildBrackets(S) {
  const ord = S.cats.map(actOrder), Z = zones(S, ord), br = [];
  const ref = (ci, k) => ({ c: S.cats[ci].id, p: ord[ci][k], pos: k + 1 });
  const empty = () => ({ qf: [null, null, null, null], sf: [null, null], f: null });
  const fi = espOf(S) ? 1 : 0;
  if (fi && Z[0].f >= 2) {   // Finals da Especial: os 4 primeiros, só semifinais (1º x 4º, 2º x 3º) e final
    const seeds = Array.from({ length: 8 }, (_, k) => (k < Z[0].f ? ref(0, k) : null));
    br.push({ k: 'f', fmt: 'ko4', c: [S.cats[0].id], seeds, r: empty() });
  }
  if (S.cats.length > fi && Z[fi].f >= 2) {
    const seeds = Array.from({ length: 8 }, (_, k) => (k < Z[fi].f ? ref(fi, k) : null));
    br.push({ k: 'f', fmt: 'atp', c: [S.cats[fi].id], seeds, gr: atpGroups(seeds), r: { g: [Array(6).fill(null), Array(6).fill(null)], sf: [null, null], f: null } });
  }
  for (let i = fi; i + 1 < S.cats.length; i++) {
    const zu = Z[i].dn, zl = Z[i + 1].up, Lu = ord[i].length, off = Z[i + 1].dir;
    if (!zu || !zl) continue;
    // 2 x 2: penúltimo de cima x 2º da disputa de baixo; último de cima x 1º da disputa de baixo. Os vencedores fazem a final.
    const U = k => (k < zu ? ref(i, Lu - zu + k) : null), D = k => (k < zl ? ref(i + 1, off + k) : null);
    br.push({ k: 'a', fmt: 'ko4', c: [S.cats[i].id, S.cats[i + 1].id], seeds: [U(0), D(0), U(1), D(1), null, null, null, null], r: empty() });
  }
  return br;
}
/* Finals no formato ATP: dois grupos de 4. O 1º vai para o Grupo 1 e o 2º para o Grupo 2; 3º/4º, 5º/6º e 7º/8º são
   sorteados, um para cada grupo (semente tirada dos próprios classificados). Todos contra todos no grupo; os 2 primeiros
   de cada grupo vão às semifinais cruzadas: 1º G1 x 2º G2 e 1º G2 x 2º G1. */
const GM = [[0, 3], [1, 2], [0, 2], [1, 3], [0, 1], [2, 3]];   // jogos do grupo, pela ordem de classificação dentro dele
function atpGroups(seeds) {
  const rnd = drawRng(drawSeed('finals|' + seeds.map(x => (x ? x.c + ':' + x.p : '-')).join(',')));
  const g = [[0], [1]];
  for (const k of [2, 4, 6]) { const x = rnd() < 0.5; g[x ? 0 : 1].push(k); g[x ? 1 : 0].push(k + 1); }
  return g;
}
const gamesOf = r => (!r ? null : r.t === 's' ? r.sc.split('-').map(Number) : r.t === 'wo' || r.t === 'ab' ? [8, 0] : null);
const koW = m => {
  if (m.a === undefined || m.b === undefined) return undefined;
  if (!m.a && !m.b) return null;
  if (!m.b) return m.a;
  if (!m.a) return m.b;
  return m.r ? (m.r.w === 'a' ? m.a : m.b) : undefined;
};
const koL = m => { const w = koW(m); if (w === undefined || w === null) return w; if (!m.a || !m.b) return null; return w === m.a ? m.b : m.a; };
/* Classificação do grupo: vitórias; dois empatados, confronto direto; três ou mais, saldo de games; depois a melhor
   colocação na temporada. W.O. e abandono contam 8-0. */
function resolveAtp(b) {
  const groups = b.gr.map((gi, g) => {
    const mem = gi.map(k => b.seeds[k] || null);
    const matches = GM.map(([x, y], i) => ({ a: mem[x], b: mem[y], r: (b.r.g[g] || [])[i] || null }));
    const st = mem.map((ref, j) => (ref ? { ref, j, v: 0, d: 0, gw: 0, gl: 0 } : null));
    matches.forEach((m, i) => {
      if (!m.a || !m.b || !m.r) return;
      const A = st[GM[i][0]], B = st[GM[i][1]];
      if (m.r.t === 'wo2' || m.r.t === 'x') { A.d++; B.d++; return; }
      const w = m.r.w === 'a' ? A : B, l = w === A ? B : A, gs = gamesOf(m.r);
      w.v++; l.d++;
      if (gs) { w.gw += gs[0]; w.gl += gs[1]; l.gw += gs[1]; l.gl += gs[0]; }
    });
    const h2h = (p, q) => { const m = matches.find(x => x.r && x.r.w && ((x.a === p.ref && x.b === q.ref) || (x.a === q.ref && x.b === p.ref))); return !m ? 0 : (m.r.w === 'a' ? m.a : m.b) === p.ref ? -1 : 1; };
    const sd = x => x.gw - x.gl, list = st.filter(Boolean).sort((p, q) => q.v - p.v), table = [];
    for (let i = 0; i < list.length;) {
      let j = i; while (j < list.length && list[j].v === list[i].v) j++;
      const tied = list.slice(i, j);
      tied.sort(tied.length === 2 ? (p, q) => h2h(p, q) || sd(q) - sd(p) || p.j - q.j : (p, q) => sd(q) - sd(p) || p.j - q.j);
      table.push(...tied); i = j;
    }
    return { mem, matches, table, done: matches.every(m => !m.a || !m.b || m.r) };
  });
  const ok = groups.every(g => g.done), q = groups.map(g => [0, 1].map(k => (ok ? (g.table[k] ? g.table[k].ref : null) : undefined)));
  const sf = [0, 1].map(i => ({ a: q[i][0], b: q[1 - i][1], r: b.r.sf[i] || null }));
  const f = { a: koW(sf[0]), b: koW(sf[1]), r: b.r.f || null };
  return { groups, qf: [], sf, f, champ: koW(f), vice: koL(f), W: koW, L: koL };
}
/* resolve a chave: undefined = ainda não decidido; null = vaga vazia (passa direto) */
function resolveBracket(b) {
  if (b.fmt === 'atp') return resolveAtp(b);
  const W = m => {
    if (m.a === undefined || m.b === undefined) return undefined;
    if (!m.a && !m.b) return null;
    if (!m.b) return m.a;
    if (!m.a) return m.b;
    return m.r ? (m.r.w === 'a' ? m.a : m.b) : undefined;
  };
  const Lz = m => { const w = W(m); if (w === undefined || w === null) return w; if (!m.a || !m.b) return null; return w === m.a ? m.b : m.a; };
  const qf = QF.map(([x, y], i) => ({ a: b.seeds[x] || null, b: b.seeds[y] || null, r: b.r.qf[i] || null }));
  const sf = [0, 1].map(i => ({ a: W(qf[2 * i]), b: W(qf[2 * i + 1]), r: b.r.sf[i] || null }));
  const f = { a: W(sf[0]), b: W(sf[1]), r: b.r.f || null };
  return { qf, sf, f, champ: W(f), vice: Lz(f), W, L: Lz };
}
/* jogo e resultado de uma fase: 'g0'/'g1' (grupos da Finals), 'qf', 'sf' ou 'f' */
function bracketMatch(R, ph, i) { return ph === 'f' ? R.f : ph[0] === 'g' ? R.groups[+ph[1]].matches[i] : R[ph][i]; }
function bracketRes(b, ph, i) { return ph === 'f' ? b.r.f : ph[0] === 'g' ? b.r.g[+ph[1]][i] : b.r[ph][i]; }
/* grava o resultado de um jogo da chave; se o vencedor mudar, limpa os jogos seguintes */
function setBracketResult(b, ph, i, r) {
  if (b.fmt === 'atp') {
    if (ph[0] === 'g') {
      const key = () => JSON.stringify(resolveAtp(b).sf.map(m => [m.a && m.a.p, m.b && m.b.p]));
      const before = key(); b.r.g[+ph[1]][i] = r;
      if (key() !== before) { b.r.sf = [null, null]; b.r.f = null; }
      return;
    }
    const old = ph === 'f' ? b.r.f : b.r.sf[i];
    if (ph === 'f') b.r.f = r; else b.r.sf[i] = r;
    if (ph === 'sf' && (old && old.w) !== (r && r.w)) b.r.f = null;
    return;
  }
  const old = ph === 'f' ? b.r.f : b.r[ph][i];
  if (ph === 'f') b.r.f = r; else b.r[ph][i] = r;
  if ((old && old.w) !== (r && r.w)) {
    if (ph === 'qf') { b.r.sf[Math.floor(i / 2)] = null; b.r.f = null; }
    if (ph === 'sf') b.r.f = null;
  }
}

/* ---------- histórico da organização: o que mudou entre a versão publicada (A) e a nova (B), em frases ---------- */
function diffLog(A, B) {
  const out = [], add = t => out.push(String(t).slice(0, 420));
  const sh = c => 'Categoria ' + (String(c ? c.name : '').replace(/^categoria\s+/i, '') || '?');
  const same = (x, y) => JSON.stringify(x == null ? null : x) === JSON.stringify(y == null ? null : y);
  const q = v => '“' + String(v == null ? '' : v).slice(0, 60) + '”';
  const lst = (names, max) => names.slice(0, max).join(', ') + (names.length > max ? ` e mais ${names.length - max}` : '');
  const resTxt = (r, na, nb) => !r ? 'sem resultado' : r.t === 'wo2' ? `W.O. duplo (${na} x ${nb})` : r.t === 'x' ? `jogo anulado (${na} x ${nb})`
    : `${r.w === 'a' ? na : nb} venceu ${r.w === 'a' ? nb : na} ${r.t === 'wo' ? 'por W.O.' : r.t === 'ab' ? 'por abandono' : 'por ' + r.sc}`;
  /* placar vindo da área do jogador (r.by, só no rascunho): quem lançou e como foi confirmado */
  const byTxt = (r, na, nb) => {
    const y = r && r.by; if (!y || !y.k) return '';
    const L = y.l === 'b' ? nb : na, O = y.l === 'b' ? na : nb;
    return ' (' + (y.k === 'c' ? `lançado por ${L}, confirmado por ${O}`
      : y.k === 'o' ? `lançado por ${L}, confirmado pela organização, sem a confirmação de ${O}`
      : y.k === 'x' ? `lançado por ${L}, contestado por ${O}, decidido pela organização`
      : y.k === 'w' ? `W.O. pedido por ${L}, decidido pela organização`
      : `definido pela organização; ${L} tinha ${y.o === 'wo' ? 'pedido W.O.' : 'lançado outro placar'} pela área do jogador${y.o === 'cont' ? ', contestado por ' + O : ''}`) + ')';
  };
  const resDiff = (where, ro, rn, O, N) => {
    if (same(ro, rn)) return;
    if (!ro) add(`${where}: resultado lançado: ${resTxt(rn, N[0], N[1])}${byTxt(rn, N[0], N[1])}`);
    else if (!rn) add(`${where}: resultado APAGADO (era: ${resTxt(ro, O[0], O[1])})`);
    else add(`${where}: resultado editado: ${resTxt(rn, N[0], N[1])}${byTxt(rn, N[0], N[1])} (antes: ${resTxt(ro, O[0], O[1])})`);
  };
  A = A || {}; B = B || {};
  [['title', 'título'], ['sub', 'subtítulo'], ['contato', 'e-mail de contato'], ['signup', 'link de inscrição']].forEach(([k, l]) => { if ((A[k] || '') !== (B[k] || '')) add(`Ajustes: ${l} alterado de ${q(A[k])} para ${q(B[k])}`); });
  if ((A.insc === true) !== (B.insc === true)) add(B.insc === true ? 'Ajustes: inscrições ABERTAS' : 'Ajustes: inscrições FECHADAS');
  const DA = A.divs || [], DB = B.divs || [], multi = DB.length > 1 || DA.length > 1;
  let gone = 0, total = 0;
  DA.forEach(d => (d.cats || []).forEach(c => { total += (c.players || []).length; }));
  DA.filter(d => !DB.some(x => x.id === d.id)).forEach(d => { const n = (d.cats || []).reduce((s, c) => s + (c.players || []).length, 0); gone += n; add(`Barragem ${d.name} EXCLUÍDA (${n} jogadores)`); });
  DB.forEach(dn => {
    const d0 = DA.find(x => x.id === dn.id), pre = multi ? dn.name + ' · ' : '', P = t => add(pre + t);
    if (!d0) P('barragem criada');
    const d = d0 || { cats: [], hist: [], pend: [] };
    if (d0) {
      if (d.name !== dn.name) add(`Barragem ${d.name} passou a se chamar ${dn.name}`);
      if (!!d.oculta !== !!dn.oculta) P(dn.oculta ? 'barragem OCULTA no site' : 'barragem visível no site');
      if (!!d.carga !== !!dn.carga) P(dn.carga ? 'Ajustes: largada com pontos LIGADA' : 'Ajustes: largada com pontos desligada');
      if (!!d.pj !== !!dn.pj) P(dn.pj ? 'Ajustes: lançamento de placar pelo jogador LIGADO' : 'Ajustes: lançamento de placar pelo jogador desligado');
      if (!!d.bola !== !!dn.bola) P(dn.bola ? 'Ajustes: bolas novas por conta do desafiante LIGADO' : 'Ajustes: bolas novas por conta do desafiante desligado');
      if (!!d.bola2 !== !!dn.bola2) P(dn.bola2 ? 'Ajustes: bolas novas levadas pelos dois jogadores LIGADO' : 'Ajustes: bolas novas levadas pelos dois jogadores desligado');
      [['total', 'número de rodadas'], ['win', 'pontos por vitória'], ['nrod', 'rodadas sem repetir confronto'], ['draw', 'faixa do sorteio'], ['size', 'tamanho das séries'], ['smin', 'mínimo da faixa divulgada nas regras'], ['smax', 'máximo da faixa divulgada nas regras']].forEach(([k, l]) => { if (!same(d[k], dn[k])) P(`Ajustes: ${l} de ${d[k] == null || d[k] === '' ? '(padrão)' : d[k]} para ${dn[k] == null || dn[k] === '' ? '(padrão)' : dn[k]}`); });
      if ((d.nota || '') !== (dn.nota || '')) P('Ajustes: aviso do topo alterado');
      if (!same(d.pend || [], dn.pend || [])) P('desafios de entrada pendentes alterados');
    }
    if ((dn.hist || []).length > (d.hist || []).length) { P('temporada encerrada e arquivada; nova temporada montada'); return; }
    if ((dn.hist || []).length < (d.hist || []).length) P('histórico de temporadas anteriores alterado');
    const C0 = d.cats || [], C1 = dn.cats || [];
    C0.filter(c => !C1.some(x => x.id === c.id)).forEach(c => P(`${sh(c)} EXCLUÍDA`));
    C1.forEach(c => { const o = C0.find(x => x.id === c.id); if (!o) P(`${sh(c)} criada`); else { if (o.name !== c.name) P(`${sh(o)} passou a se chamar ${c.name}`); const s0 = o.size == null && !c.esp ? d.size : o.size, s1 = c.size == null && !c.esp ? dn.size : c.size; if (!same(o.size, c.size) && !same(s0, s1)) P(`${sh(c)}: tamanho de ${s0 == null ? '?' : s0} para ${s1 == null ? '?' : s1}`); } });
    /* jogadores */
    const M0 = {}, M1 = {};
    C0.forEach(c => (c.players || []).forEach(p => { M0[p.id] = { p, c }; }));
    C1.forEach(c => (c.players || []).forEach(p => { M1[p.id] = { p, c }; }));
    const inc = {}, rem = {};
    Object.keys(M1).forEach(id => {
      const n = M1[id], o = M0[id], from = n.p.from ? C1.find(x => x.id === n.p.from) || C0.find(x => x.id === n.p.from) : null;
      if (!o) {
        if (n.p.via === 'subiu') P(`${n.p.name} subiu da ${sh(from)} para a ${sh(n.c)} (reposição de vaga)`);
        else if (n.p.via === 'desafio') P(`${n.p.name} entrou na ${sh(n.c)} pelo desafio de entrada`);
        else if (n.p.via === 'desceu') P(`${n.p.name} desceu da ${sh(from)} para a ${sh(n.c)}`);
        else if (n.p.via === 'perdeu') P(`${n.p.name} entrou na ${sh(n.c)} (perdeu o desafio na ${sh(from)})`);
        else (inc[n.c.id] = inc[n.c.id] || { c: n.c, L: [] }).L.push(n.p.name);
        return;
      }
      if (o.p.name !== n.p.name) P(`nome alterado: ${o.p.name} → ${n.p.name}`);
      if (iniOf(o.p) !== iniOf(n.p)) P(`pontuação inicial de ${n.p.name}: de ${iniOf(o.p)} para ${iniOf(n.p)}`);
      if (o.c.id !== n.c.id) P(`${n.p.name} passou da ${sh(o.c)} para a ${sh(n.c)}`);
      if (!o.p.out && n.p.out && !n.p.mv) P(`${n.p.name} marcado como FORA da temporada (${sh(n.c)})`);
      if (o.p.out && !n.p.out) P(`${n.p.name} voltou à temporada (${sh(n.c)})`);
    });
    Object.keys(M0).forEach(id => { if (!M1[id]) { const o = M0[id]; gone++; (rem[o.c.id] = rem[o.c.id] || { c: o.c, L: [] }).L.push(o.p.name); } });
    Object.keys(inc).forEach(k => { const g = inc[k]; if (g.L.length <= 4) g.L.forEach(n => P(`${n} incluído na ${sh(g.c)}`)); else P(`${g.L.length} jogadores incluídos na ${sh(g.c)}: ${lst(g.L, 30)}`); });
    Object.keys(rem).forEach(k => { const g = rem[k]; if (g.L.length <= 4) g.L.forEach(n => P(`${n} REMOVIDO da ${sh(g.c)}`)); else P(`${g.L.length} jogadores REMOVIDOS da ${sh(g.c)}: ${lst(g.L, 30)}`); });
    C1.forEach(c => {
      const o = C0.find(x => x.id === c.id); if (!o) return;
      const a = (o.players || []).map(p => p.id), b = (c.players || []).map(p => p.id);
      if (!(c.rds || []).length && a.length === b.length && a.join() !== b.join() && a.slice().sort().join() === b.slice().sort().join()) P(`ordem do ranking inicial alterada na ${sh(c)}`);
      /* rodadas */
      const by = {}; (o.players || []).concat(c.players || []).forEach(p => { by[p.id] = p.name; });
      const nm = id => (id && by[id]) || '?', R0 = o.rds || [], R1 = c.rds || [];
      for (let i = 0; i < Math.max(R0.length, R1.length); i++) {
        const ro = R0[i], rn = R1[i], w = `${sh(c)}, rodada ${i + 1}`;
        if (!ro) { P(`${w}: rodada sorteada (${(rn.m || []).length} jogos)`); (rn.m || []).forEach(m => resDiff(pre + w, null, m.r, [], [nm(m.a), nm(m.b)])); continue; }
        if (!rn) { P(`${w}: rodada EXCLUÍDA (tinha ${(ro.m || []).filter(m => m.r).length} resultados)`); continue; }
        if (!!ro.closed !== !!rn.closed) P(`${w}: rodada ${rn.closed ? 'fechada' : 'REABERTA'}`);
        if (!same(ro.due, rn.due)) P(`${w}: prazo alterado`);
        if (!same(ro.bye, rn.bye)) P(`${w}: folga passou de ${ro.bye ? nm(ro.bye) : 'ninguém'} para ${rn.bye ? nm(rn.bye) : 'ninguém'}`);
        if (!same((ro.off || []).slice().sort(), (rn.off || []).slice().sort())) P(`${w}: afastados alterados (agora: ${(rn.off || []).length ? lst((rn.off || []).map(nm), 10) : 'ninguém'})`);
        const m0 = ro.m || [], m1 = rn.m || [];
        for (let j = 0; j < Math.max(m0.length, m1.length); j++) {
          const x = m0[j], y = m1[j];
          if (!x) { P(`${w}: jogo incluído: ${nm(y.a)} x ${nm(y.b)}`); resDiff(pre + w, null, y.r, [], [nm(y.a), nm(y.b)]); continue; }
          if (!y) { P(`${w}: jogo REMOVIDO: ${nm(x.a)} x ${nm(x.b)}${x.r ? ' (tinha resultado: ' + resTxt(x.r, nm(x.a), nm(x.b)) + ')' : ''}`); continue; }
          if (x.a !== y.a || x.b !== y.b) P(`${w}: confronto alterado: ${nm(y.a)} x ${nm(y.b)} (antes: ${nm(x.a)} x ${nm(x.b)})`);
          resDiff(pre + w, x.r, y.r, [nm(x.a), nm(x.b)], [nm(y.a), nm(y.b)]);
        }
      }
    });
    /* finais e acesso */
    const p0 = d.po || null, p1 = dn.po || null;
    if (!p0 && p1) P('finais e acesso: chaves geradas');
    else if (p0 && !p1) P('finais e acesso: chaves EXCLUÍDAS');
    else if (p0 && p1) {
      const b0 = p0.br || [], b1 = p1.br || [];
      if (b0.length !== b1.length || b1.some((b, i) => !same(b.seeds, b0[i].seeds) || b.fmt !== b0[i].fmt)) P('finais e acesso: chaves refeitas');
      else b1.forEach((b, i) => {
        if (same(b.r, b0[i].r)) return;
        try {
          const ref = (cats, r) => { const c = r && cats.find(x => x.id === r.c), p = c && (c.players || []).find(x => x.id === r.p); return p ? p.name : '?'; };
          const cc = id => C1.find(x => x.id === id) || C0.find(x => x.id === id);
          const lab = b.k === 'f' ? 'Finals da ' + sh(cc(b.c[0])) : 'Acesso ' + sh(cc(b.c[1])) + ' → ' + sh(cc(b.c[0]));
          const Rn = resolveBracket(b), Ro = resolveBracket(b0[i]);
          const phs = b.fmt === 'atp' ? [['g0', 6, 'grupo 1'], ['g1', 6, 'grupo 2'], ['sf', 2, 'semifinal'], ['f', 1, 'final']] : [['qf', 4, 'quartas'], ['sf', 2, 'semifinal'], ['f', 1, 'final']];
          phs.forEach(([ph, n, l]) => { for (let k = 0; k < n; k++) {
            const ro = bracketRes(b0[i], ph, k) || null, rn = bracketRes(b, ph, k) || null; if (same(ro, rn)) continue;
            const mo = bracketMatch(Ro, ph, k) || {}, mn = bracketMatch(Rn, ph, k) || {};
            resDiff(`${pre}${lab}, ${l}${n > 1 && ph !== 'g0' && ph !== 'g1' ? ' ' + (k + 1) : ''}`, ro, rn, [ref(C0, mo.a), ref(C0, mo.b)], [ref(C1, mn.a), ref(C1, mn.b)]);
          } });
        } catch (e) { P('finais e acesso: resultados alterados'); }
      });
    }
  });
  if (!out.length) {
    const strip = o => { const c = JSON.parse(JSON.stringify(o)); delete c.rev; delete c.at; return JSON.stringify(c); };
    add(strip(A) === strip(B) ? 'Publicação sem alterações nos dados' : 'Outras alterações nos dados');
  }
  if (gone >= 5 && gone * 2 >= total) out.unshift(`ATENÇÃO: ${gone} de ${total} jogadores foram removidos nesta publicação`);
  return out.length > 150 ? out.slice(0, 150).concat(`… e mais ${out.length - 150} alterações`) : out;
}

/* ===== Interface ===== */
const $ = s => document.querySelector(s);
if (!document.getElementById('css')) { const st = document.createElement('style'); st.id = 'css'; st.textContent = STYLE; document.head.appendChild(st); }
$('#root').innerHTML = ROOT_HTML;
const TITLE = document.title || 'Barragem de Tênis';
const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const sign = n => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n);
const fmtD = s => { const p = String(s || '').split('-'); return p.length === 3 ? p[2] + '/' + p[1] : ''; };
const when = t => { const d = new Date(t); return isNaN(d) ? '' : d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) + ' às ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); };
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
  set(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sem armazenamento */ } }
};
const DK = 'barragem-rascunho', UK = 'barragem-ui', AK = 'barragem-org', PK = 'barragem-publicado', GHK = 'barragem-github', OD = 'barragem-organizador-aqui';
const MODE = window.claude && typeof window.claude.use === 'function' ? 'claude' : 'web';
/* servidor da barragem (inscrições, login da organização e publicação); vazio na prévia e nas cópias sem servidor */
const API = MODE === 'web' && typeof API_URL === 'string' ? API_URL.replace(/\/+$/, '') : '';
const SK = 'barragem-sessao', LK = 'barragem-limpar', MK = 'barragem-minha';   // MK: a inscrição feita neste aparelho (só nome e barragem)   // LK: inscrições importadas cujo contato será apagado quando a página for publicada
let eu = API ? store.get(SK) : null;   // quem entrou neste aparelho: { token, email, papel }
if (eu && !(eu.token && eu.email)) eu = null;
async function api(path, body, auth) {
  const h = {};
  if (body) h['Content-Type'] = 'application/json';
  if (auth && eu) h.Authorization = 'Bearer ' + eu.token;
  const r = await fetch(API + path, { method: body ? 'POST' : 'GET', headers: h, cache: 'no-store', body: body ? JSON.stringify(body) : undefined });
  let j = null;
  try { j = await r.json(); } catch (e) { j = null; }
  if (r.status === 401 && auth) sair(true);
  return { ok: r.ok, status: r.status, j: j || {} };
}
const insWeb = () => ({
  sim: false,
  async send(f) { const r = await api('/api/insc', f); if (!r.ok) throw r; return r.j; },
  async confirm(id) { const r = await api('/api/insc/confirmar', { id }, true); if (!r.ok) throw r; return (ISC || []).find(x => x.id === id) || null; },
  async pub() { const r = await api('/api/inscritos'); if (!r.ok) throw r; return r.j.L || []; },
  async list() { if (!eu) return []; const r = await api('/api/insc', null, true); if (!r.ok) throw r; return r.j.L || []; },
  async del(id) { const r = await api('/api/insc/apagar', { id }, true); if (!r.ok) throw r; },
  async purge(ids) { const r = await api('/api/insc/limpar', { ids }, true); if (!r.ok) throw r; }
});

/* E: o que está publicado; G: a cópia de trabalho (com as barragens em G.divs); S: a barragem aberta na tela (G.divs[ui.div]) */
let E = null, fresh = 0;
try { E = migrate(JSON.parse($('#state').textContent)); } catch (e) { E = null; }
if (!E) E = blankAll();
E.rev = E.rev || 0;
/* assinatura do conteúdo publicado: um rascunho só volta se foi feito sobre exatamente esta versão */
const sig = o => { const t = JSON.stringify(o); let h = 5381; for (let i = 0; i < t.length; i++) h = (h * 33 + t.charCodeAt(i)) | 0; return t.length + '.' + (h >>> 0).toString(36); };
if (MODE === 'web') {
  /* o site pode demorar a refletir a última publicação feita deste aparelho */
  const lp = store.get(PK);
  if (lp && migrate(lp.st) && lp.rev > E.rev) { E = lp.st; fresh = lp.at || 1; }
  else if (lp) store.set(PK, null);
}
let G = clone(E), S = null;
{
  const d = store.get(DK);
  if (d && d.base === E.rev && d.sig === sig(E) && migrate(d.st)) G = d.st;
  else if (d) store.set(DK, null);
}
const ui = Object.assign({ div: 0, cat: 0, tab: G.demo ? 'regras' : 'rank', rd: 0, rk: null }, store.get(UK) || {});
let admin = false, canAdmin = MODE === 'web', ART = null, DL = null, TEST = false;   // TEST: visitante testando o modo organizador na prévia (só no aparelho dele, sem publicar)
/* barragem oculta (Ajustes → Mostrar esta barragem no site): some do topo e da ficha para o público; a organização continua vendo */
const PD = () => G.divs.filter(d => !d.oculta);              // abertas ao público (ficha de inscrição)
const VD = () => G.divs.filter(d => admin || !d.oculta);     // as que aparecem para quem está vendo
const bindS = () => {
  if (!G.divs[ui.div]) ui.div = 0;
  if (!admin && G.divs[ui.div].oculta) { const i = G.divs.findIndex(d => !d.oculta); if (i >= 0) ui.div = i; }
  S = G.divs[ui.div];
};
bindS();
let modal = null, adj = null, off = [], dueNew = null, hist = [], busy = false, SIM = null;

/* ---------- inscrições pelo site ----------
   Na prévia (dentro do Claude) as inscrições ficam só neste aparelho e o e-mail de confirmação aparece na própria tela.
   No site, elas vão para o servidor da barragem, que manda o e-mail de confirmação e só mostra a lista à organização
   (liga quando o servidor estiver no ar). A página pública nunca guarda e-mail, quadra nem lote: na importação entra só o nome. */
const IK = 'barragem-inscricoes-teste';
const iscSeed = () => {
  const t0 = Date.now() - 6 * 864e5;
  return [['Artur Teixeira', '3', '12', 'masc', 'A', 1], ['Bruno Lacerda', '7', '4', 'masc', 'B', 1], ['Caio Menezes', '2', '18', 'masc', 'C', 0], ['Diego Fontana', '5', '9', 'masc', 'C', 1], ['Eduardo Pires', '1', '21', 'masc', 'A', 1],
    ['Beatriz Nogueira', '4', '6', 'fem', 'A', 1], ['Camila Rocha', '6', '15', 'fem', 'B', 1], ['Débora Lima', '2', '3', 'fem', 'B', 0]]
    .map(([nome, quadra, lote, div, s, ok], i) => ({ id: 'ex' + i, nome, quadra, lote, whats: '0000000000' + i, div, divNome: div === 'fem' ? 'Feminina' : 'Masculina', cat: '', serie: 'Categoria ' + s, email: normName(nome).replace(/ /g, '.') + '@exemplo.com', at: t0 + i * 6e5 * 60, conf: ok ? t0 + i * 6e5 * 60 + 12e5 : 0 }));
};
let ISC = null, iscMem = null;   // ISC: lista carregada para a organização
const INS = MODE !== 'claude' ? (API ? insWeb() : null) : {
  sim: true,
  all() { if (!iscMem) { const L = store.get(IK); iscMem = Array.isArray(L) ? L : iscSeed(); } return iscMem; },
  keep(L) { iscMem = L; store.set(IK, L); },
  async send(f) {
    const L = this.all(), o = L.find(r => r.email === f.email && normName(r.nome) === normName(f.nome));
    if (o && o.conf) return { r: o, dup: true };
    const r = Object.assign(o || { id: uid(), at: Date.now() }, f, { conf: 0 });
    if (!o) L.push(r);
    this.keep(L); return { r };
  },
  async confirm(id) { const L = this.all(), r = L.find(x => x.id === id); if (r && !r.conf) { r.conf = Date.now(); this.keep(L); } return r; },
  async list() { return this.all().slice(); },
  async pub() { return this.all().filter(r => r.conf).sort((a, b) => a.conf - b.conf).map(r => ({ nome: r.nome, div: r.div })); },
  async del(id) { this.keep(this.all().filter(x => x.id !== id)); },
  async purge(ids) { const L = this.all(), t = Date.now(); L.forEach(r => { if (ids.includes(r.id)) { r.email = ''; r.quadra = ''; r.lote = ''; r.imp = t; } }); this.keep(L); },
  async reset() { iscMem = null; store.set(IK, null); }
};
let IPUB = null;   // lista pública de inscritos confirmados (só nome e barragem)
async function pubLoad() { if (!INS) return; try { IPUB = await INS.pub(); } catch (e) { IPUB = IPUB || []; } }
const pubMine = () => (IPUB || []).filter(r => (r.div || G.divs[0].id) === S.id);
const minha = () => { const m = store.get(MK); return m && m.nome && (m.div || G.divs[0].id) === S.id ? m : null; };
const minhaOk = () => { const m = minha(); return !!m && pubMine().some(r => normName(r.nome) === normName(m.nome)); };
const showInsc = () => !!INS && !SIM && (inscAberta() || pubMine().length > 0);
/* ---------- histórico da organização ---------- */
const LGK = 'barragem-log';
let LOGS = null, logBusy = false;
const logSeed = () => { const h = 36e5, n = Date.now(); return [
  { id: 'e3', at: n - 3 * h, email: 'gestor.exemplo@email.com', rev: 3, ex: true, itens: ['Masculina · Categoria A, rodada 10: resultado editado: Enzo Esteves venceu Fernando Esteves por 8-6 (antes: Fernando Esteves venceu Enzo Esteves por 8-6)', 'Masculina · Categoria B, rodada 10: resultado APAGADO (era: Marcelo Borges venceu Valter Caldeira por 8-3)'] },
  { id: 'e2', at: n - 27 * h, email: 'organizador.exemplo@email.com', rev: 2, ex: true, itens: ['Masculina · Categoria C, rodada 10: resultado lançado: Igor Bittencourt venceu Caio Macedo por W.O.', 'Masculina · Kleber Telles marcado como FORA da temporada (Categoria Especial)', 'Masculina · Categoria A, rodada 10: rodada fechada'] },
  { id: 'e1', at: n - 50 * h, email: 'organizador.exemplo@email.com', rev: 1, ex: true, itens: ['Masculina · finais e acesso: chaves geradas', 'Ajustes: inscrições FECHADAS'] }]; };
async function logLoad() {
  if (logBusy) return; logBusy = true;
  try {
    if (MODE === 'claude') { const L = store.get(LGK); LOGS = (Array.isArray(L) ? L : []).concat(E.demo ? logSeed() : []); }
    else if (API && eu) { const r = await api('/api/log', null, true); LOGS = r.ok ? r.j.L || [] : LOGS || []; if (!r.ok && r.status === 404) LOGS = 'velho'; }
  } catch (e) { LOGS = LOGS || []; }
  logBusy = false;
}
const logWarn = t => /APAGAD|EXCLUÍD|REMOVID|ATENÇÃO|FORA da|REABERTA|OCULTA/.test(t);
const logItems = L => { const li = t => `<li${logWarn(t) ? ' class="lw"' : ''}>${esc(t)}</li>`; return L.length <= 12 ? `<ul>${L.map(li).join('')}</ul>` : `<ul>${L.slice(0, 10).map(li).join('')}</ul><details class="how"><summary>Ver as outras ${L.length - 10}</summary><ul>${L.slice(10).map(li).join('')}</ul></details>`; };
function vLog() {
  if (LOGS === null) { logLoad().then(() => { if (ui.tab === 'log' && !modal) render(); }); }
  let h = `<h2 class="h2">Histórico da organização</h2>
<p class="note">Cada vez que alguém toca em Publicar, fica registrado aqui quem publicou, quando e o que mudou. Só administradores e gestores veem esta área.${G.divs.some(d => d.pj) ? ' Placar vindo da área do jogador traz também quem lançou e quem confirmou.' : ''}${MODE === 'claude' ? ' Na prévia, o histórico é de exemplo e fica só neste aparelho.' : ''}</p>`;
  if (dirty()) h += `<div class="lg1 lgp"><p class="lgh"><b>Ainda não publicado</b> <span>${TEST ? 'no site oficial, entra no histórico quando você publicar' : 'entra no histórico quando você publicar'}</span></p>${logItems(diffLog(E, G))}</div>`;
  if (LOGS === 'velho') return h + '<p class="note">O servidor ainda está numa versão sem histórico. Atualize o worker.js no Cloudflare.</p>';
  if (LOGS === null) return h + '<p class="note">Carregando o histórico…</p>';
  if (!LOGS.length) return h + '<p class="note">Nenhuma publicação registrada ainda. O histórico começa na próxima publicação.</p>';
  h += LOGS.map(x => `<div class="lg1"><p class="lgh"><b>${esc(when(x.at))}</b> <span>versão ${esc(x.rev)} · ${esc(x.email)}${x.ex ? ' · exemplo' : ''}</span></p>${logItems(x.itens || [])}${x.dados && eu && eu.papel === 'admin' ? `<div class="acts start"><button class="btn" data-a="logcp" data-id="${esc(x.id)}">Copiar os dados desta versão</button></div>` : ''}</div>`).join('');
  if (MODE !== 'claude') h += eu && eu.papel === 'admin' ? `<p class="note">Para recuperar algo apagado: copie os dados da versão anterior ao erro e use Ajustes → Importar dados. Nada muda no site até você conferir e publicar. Os dados completos ficam guardados para as 40 publicações mais recentes. Só administradores veem o botão de copiar.</p>` : `<p class="note">Para recuperar algo apagado, fale com um administrador: só eles podem copiar os dados de uma versão anterior.</p>`;
  return h;
}
async function iscLoad() { if (!INS) return; try { ISC = await INS.list(); } catch (e) { ISC = ISC || []; } }
const inscAberta = () => INS && !INS.sim ? G.insc === true : G.insc !== false;
const iscOn = () => !!INS && inscAberta();
const iscMine = r => (r.div || G.divs[0].id) === S.id;   // inscrição da barragem aberta na tela
const DVN = () => (VD().length > 1 ? ' · ' + S.name : '');
/* WhatsApp: guardado só com os dígitos, DDD + número; mostrado como (16) 99123-4567 e aberto em wa.me */
const fmtZap = n => { const d = String(n || ''); return d.length === 11 ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}` : d.length === 10 ? `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}` : d; };
const zapLink = n => (n ? `https://wa.me/55${n}` : '');

const cat = () => S.cats[ui.cat] || S.cats[0];
const dirty = () => JSON.stringify(G) !== JSON.stringify(E);
const saveDraft = () => store.set(DK, dirty() ? { base: E.rev, sig: sig(E), st: G } : null);

function act(fn, msg, quiet) {
  if (SIM) return;
  const before = JSON.stringify(G);
  fn();
  if (JSON.stringify(G) !== before) { hist.push(before); if (hist.length > 60) hist.shift(); saveDraft(); }
  if (quiet) renderChrome(); else render();
  if (msg) toast(msg);
}
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.classList.add('on');
  clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 2800);
}
function ask(msg, yes, fn) { modal = { k: 'ask', msg, yes, fn }; renderModal(); }

/* ---------- área do jogador: o placar lançado pelo próprio jogador ----------
   Ligada por barragem (Ajustes → Lançamento pelo jogador) e só no site com servidor. O jogador entra com o e-mail da
   inscrição e um código; o servidor reconhece o e-mail por um código gerado a partir dele e não guarda o e-mail.
   O placar lançado espera a confirmação do adversário e, sempre, a aprovação da organização: ela aprova na aba Rodadas,
   o resultado entra no rascunho e vale quando ela publica. A marca de quem lançou e de quem confirmou (r.by) existe só
   no rascunho: vai para o Histórico e sai dos dados antes de publicar. */
const JK = 'barragem-jogador';
let ju = API ? store.get(JK) : null;   // a entrada do jogador neste aparelho: { token }
if (ju && !ju.token) ju = null;
let JU = null, juAt = 0, PLC = null, plcAt = 0, JOG = null, jogTxt = '', pjBusy = false, JOGF = null;   // JOGF: quem tem WhatsApp no servidor; JU: meus jogos; PLC: placares recebidos (organização); JOG: quem tem acesso (organização)
const pjAlgum = () => !!API && !SIM && VD().some(d => d.pj && !d.oculta);   // alguma barragem com a área do jogador ligada
const pjOrg = () => !!API && !!eu && admin && !SIM && !!S.pj;               // a organização, na barragem aberta
const mKey = (d, c, rd, m) => [d.id, c.id, rd.n, m.a, m.b].join('|');
const meuJogo = k => (ju && JU && Array.isArray(JU.J) ? JU.J.find(j => j.k === k) : null) || null;
const plcDe = k => (Array.isArray(PLC) ? PLC.find(x => x.k === k) : null) || null;
const pri1 = n => String(n || '').split(' ')[0];
const PST = { lan: 'aguardando o adversário', conf: 'confirmado pelos dois', cont: 'contestado', wo: 'W.O. pedido', rec: 'devolvido' };
const pjPill = st => (PST[st] ? `<span class="pst${st === 'cont' || st === 'wo' || st === 'rec' ? ' c' : ''}">${PST[st]}</span>` : '');
const pjRes = (r, a, b) => r.t === 'wo2' ? 'W.O. duplo' : r.t === 'x' ? 'Jogo anulado' : `${r.w === 'b' ? b : a} venceu ${r.w === 'b' ? a : b} ${r.t === 'wo' ? 'por W.O.' : r.t === 'ab' ? 'por abandono' : 'por ' + r.sc}`;
const semBy = st => { (st.divs || []).forEach(d => (d.cats || []).forEach(c => (c.rds || []).forEach(rd => (rd.m || []).forEach(m => { if (m.r && m.r.by) delete m.r.by; })))); return st; };
async function apiJ(path, body) {
  const h = {};
  if (body) h['Content-Type'] = 'application/json';
  if (ju) h.Authorization = 'Bearer ' + ju.token;
  const r = await fetch(API + path, { method: body ? 'POST' : 'GET', headers: h, cache: 'no-store', body: body ? JSON.stringify(body) : undefined });
  let j = null;
  try { j = await r.json(); } catch (e) { j = null; }
  return { ok: r.ok, status: r.status, j: j || {} };
}
/* sair da área do jogador neste aparelho; venceu = o servidor não aceitou mais a entrada */
function sairJ(venceu) {
  const tk = ju && ju.token;
  ju = null; JU = null; store.set(JK, null);
  if (modal && (modal.k === 'pj' || modal.k === 'pjlogin' || (modal.k === 'priv' && modal.pj))) modal = null;
  render();
  toast(venceu ? 'Sua entrada na área do jogador venceu. Entre de novo.' : 'Você saiu da sua área neste aparelho');
  if (tk && !venceu) fetch(API + '/api/j/sair', { method: 'POST', headers: { Authorization: 'Bearer ' + tk } }).catch(() => {});
}
async function juLoad() {
  if (!ju) return;
  juAt = Date.now();
  try {
    const r = await apiJ('/api/j/eu');
    if (r.ok) JU = r.j; else if (r.status === 401) sairJ(true);
  } catch (e) { /* sem conexão: fica com o que tem */ }
}
async function plcLoad() {
  if (!API || !eu) return;
  plcAt = Date.now();
  try { const r = await api('/api/plc', null, true); if (r.ok) PLC = r.j.L || []; else if (r.status === 404) PLC = 'velho'; else PLC = PLC || []; } catch (e) { PLC = PLC || []; }
}
async function jogLoad() {
  if (!API || !eu) return;
  try { const r = await api('/api/jog', null, true); if (r.ok) { JOG = r.j.L || []; JOGF = Array.isArray(r.j.F) ? r.j.F : null; } else if (r.status === 404) JOG = 'velho'; else JOG = JOG || []; } catch (e) { JOG = JOG || []; }
}
/* ao abrir a aba Rodadas, busca o que mudou no servidor (no máximo uma vez por minuto) */
function pjFresco() {
  if (ui.tab !== 'rodadas' || !API || SIM) return;
  const now = Date.now();
  if (ju && now - juAt > 6e4) juLoad().then(() => { if (!modal) render(); });
  if (pjOrg() && Array.isArray(PLC) && now - plcAt > 6e4) plcLoad().then(() => { if (!modal) render(); });
}
/* onde está, no rascunho da barragem aberta, o jogo de um placar recebido */
const plcOnde = x => {
  const ci = S.cats.findIndex(c => c.id === x.cat), c = S.cats[ci], rd = c && c.rds[x.rn - 1];
  const mi = rd && rd.n === x.rn && !rd.closed ? rd.m.findIndex(m => m.a === x.a && m.b === x.b) : -1;
  return mi >= 0 ? { ci, c, rd, mi, m: rd.m[mi] } : null;
};
/* resultado que a organização aprova ou lança num jogo com placar do jogador esperando: guarda quem lançou e como foi
   confirmado (c = pelo adversário, o = pela organização, x = contestado, w = W.O. pedido, d = a organização lançou outro) */
function pjMarca(r, d, c, rd, m) {
  const x = plcDe(mKey(d, c, rd, m));
  if (!x || !r) return r;
  const igual = x.t === r.t && x.w === r.w && (x.sc || '') === (r.sc || '');
  r.by = igual ? { k: { conf: 'c', lan: 'o', cont: 'x', wo: 'w' }[x.st] || 'o', l: x.por } : { k: 'd', l: x.por, o: x.st };
  return r;
}
function meuTxt(j) {
  const p = j.p, dois = j.lado === 'ab', ot = pri1(j.lado === 'b' ? j.a : j.b);
  if (j.r) return 'Resultado publicado: ' + pjRes(j.r, j.a, j.b) + '.';
  if (!p) return dois ? 'Depois do jogo, lance o placar aqui.' : 'Depois do jogo, um dos dois lança o placar aqui e o outro confirma.';
  if (p.st === 'lan') return dois ? 'Placar lançado. A confirmação fica com a organização.' : p.por === j.lado ? `Você lançou o placar. Falta ${ot} confirmar.` : `${ot} lançou o placar. Falta você confirmar.`;
  if (p.st === 'conf') return 'Placar confirmado pelos dois. Falta a aprovação final da organização.';
  if (p.st === 'cont') return 'O placar foi contestado. A organização vai decidir.';
  if (p.st === 'wo') return 'W.O. pedido. A organização vai decidir.';
  if (p.st === 'rec') return 'A organização devolveu o placar. Abra o jogo para ver o motivo.';
  return 'Placar aprovado pela organização.';
}
/* aba Rodadas, para o jogador que entrou: o jogo dele */
function vMeus() {
  if (!ju || !JU || !Array.isArray(JU.J)) return '';
  if (JU.aviso !== AVISO_V) return '<div class="pjc"><h2 class="h2">Área do jogador</h2><p>Para ver o seu jogo e lançar o placar, falta concordar com o aviso de privacidade atualizado.</p><div class="acts start"><button class="btn pri" data-a="pjMeu">Ver o aviso</button></div></div>';
  return JU.J.map((j, i) => `<div class="pjc"><h2 class="h2">Seu jogo da rodada ${esc(j.rn)}</h2><p class="note">${esc(j.a)} x ${esc(j.b)} · ${esc(j.catNome)}${VD().length > 1 ? ' · ' + esc(j.divNome) : ''}${j.due ? ' · prazo ' + fmtD(j.due) : ''}</p><p>${esc(meuTxt(j))}</p><div class="acts start"><button class="btn pri" data-a="pjMeu" data-i="${i}">Abrir meu jogo</button></div></div>`).join('');
}
/* aba Rodadas, para a organização: os placares que os jogadores da barragem aberta lançaram */
function vFila() {
  let h = '<h2 class="h2">Placares recebidos';
  if (PLC === null) { plcLoad().then(() => { if (ui.tab === 'rodadas' && !modal) render(); }); return h + '</h2><p class="note">Carregando…</p><div class="pjs"></div>'; }
  if (PLC === 'velho') return h + '</h2><p class="note">O servidor ainda está numa versão sem a área do jogador. Atualize o worker.js no Cloudflare.</p><div class="pjs"></div>';
  const T = PLC.filter(x => x.div === S.id).map(x => ({ x, o: plcOnde(x) })).filter(y => y.o), L = T.filter(y => !y.o.m.r), ja = T.length - L.length;
  h += (L.length ? ' (' + L.length + ')' : '') + '</h2>';
  if (!L.length) h += `<p class="note">Nenhum placar esperando aprovação${VD().length > 1 ? ' na ' + esc(S.name.toLowerCase()) : ''}.</p>`;
  h += L.map(({ x, o }) => {
    const by = idx(o.c), na = by[x.a] ? by[x.a].name : '?', nb = by[x.b] ? by[x.b].name : '?', de = x.por === 'b' ? nb : na, ot = x.por === 'b' ? na : nb, em = when(x.at), k = esc(x.k);
    const info = x.st === 'conf' ? `Lançado por ${de} em ${em}. Confirmado por ${ot}.`
      : x.st === 'lan' ? `Lançado por ${de} em ${em}. ${ot} ainda não confirmou.`
      : x.st === 'cont' ? `Lançado por ${de} em ${em}. ${ot} não concordou: “${x.msg}”`
      : `Pedido por ${de} em ${em}: o adversário não compareceu.`;
    const b = x.st === 'conf' ? `<button class="btn pri" data-a="plApr" data-k="${k}">Aprovar</button>`
      : x.st === 'lan' ? `<button class="btn pri" data-a="plApr" data-k="${k}">Confirmar e aprovar</button>`
      : x.st === 'cont' ? `<button class="btn pri" data-a="plApr" data-k="${k}">Aprovar o placar lançado</button><button class="btn" data-a="plOutro" data-k="${k}">Lançar outro placar</button>`
      : `<button class="btn pri" data-a="plApr" data-k="${k}">Lançar o W.O.</button>`;
    const nota = x.st === 'lan' ? `<p class="note">Sem a confirmação de ${esc(pri1(ot))}: o Histórico registra que foi a organização que confirmou.</p>` : '';
    return `<div class="lg1 pjq"><p class="lgh"><b>${esc(o.c.name)} · Jogo ${o.mi + 1} · ${esc(na)} x ${esc(nb)}</b> ${pjPill(x.st)}</p><p class="pjl">${esc(pjRes(x, na, nb))}</p><p class="note">${esc(info)}</p>${nota}<div class="acts start">${b}<button class="btn ghost danger" data-a="plRec" data-k="${k}">Recusar</button></div></div>`;
  }).join('');
  if (ja) h += `<p class="note">${ja === 1 ? '1 placar recebido já está com resultado neste rascunho: sai da fila quando você publicar.' : ja + ' placares recebidos já estão com resultado neste rascunho: saem da fila quando você publicar.'}</p>`;
  return h + '<div class="acts start"><button class="btn" data-a="plAtual">Atualizar a fila</button></div><div class="pjs"></div>';
}
const pjTopo = () => (SIM || !API ? '' : (pjOrg() ? vFila() : '') + vMeus());
/* lista de nomes por série, um por linha, em ordem alfabética */
const lsNomes = (t, L) => {
  if (!L.length) return '';
  const q = new Set(L.map(normName)), ja = new Set();
  return `<details class="how lsn"><summary>${t} (${L.length})</summary>${S.cats.map(c => {
    const N = c.players.filter(p => !p.out && !p.mv && q.has(normName(p.name)) && !ja.has(normName(p.name)) && ja.add(normName(p.name))).map(p => p.name).sort((a, b) => normName(a).localeCompare(normName(b), 'pt-BR'));
    return N.length ? `<h4>${esc(c.name)} <span>(${N.length})</span></h4><ul>${N.map(n => `<li>${esc(n)}</li>`).join('')}</ul>` : '';
  }).join('')}</details>`;
};
/* aba Jogadores, para a organização: quem consegue entrar na área do jogador e o cadastro do e-mail de quem falta */
function vAcesso() {
  if (!pjOrg()) return '';
  const h = `<h3 class="h3">Acesso à área do jogador${esc(DVN())}</h3>`;
  if (JOG === null) { jogLoad().then(() => { if (ui.tab === 'jog' && !modal) render(); }); return `<div class="iscb">${h}<p class="note">Carregando…</p></div>`; }
  if (JOG === 'velho') return `<div class="iscb">${h}<p class="note">O servidor ainda está numa versão sem a área do jogador. Atualize o worker.js no Cloudflare.</p></div>`;
  const tem = new Set(JOG.filter(x => x.div === S.id).map(x => x.nn)), nomes = [];
  S.cats.forEach(c => c.players.forEach(p => { if (!p.out && !p.mv && !nomes.some(n => normName(n) === normName(p.name))) nomes.push(p.name); }));
  const com = nomes.filter(n => tem.has(normName(n))), sem = nomes.filter(n => !tem.has(normName(n)));
  const fo = JOGF && new Set(JOGF.filter(x => x.div === S.id).map(x => x.nn)), za = new Set(JOG.filter(x => x.div === S.id && x.zap).map(x => x.nn));
  const semF = fo ? nomes.filter(n => !fo.has(normName(n))) : [], lib = nomes.filter(n => za.has(normName(n))), nlib = nomes.filter(n => !za.has(normName(n)));
  const zapB = fo ? `<p><b>${lib.length} de ${nomes.length} ${lib.length === 1 ? 'autorizou' : 'autorizaram'} mostrar o WhatsApp ao adversário.</b></p>
${lsNomes('Ver quem ainda não autorizou', nlib)}
${lsNomes('Ver quem está sem WhatsApp cadastrado', semF)}` : '';
  /* quem já entrou: aceitou o aviso na área do jogador. Inscrição feita depois de 23/12, 12h50, já veio com esse aviso aceito: não dá para afirmar */
  const ace = new Set(JOG.filter(x => x.div === S.id && x.ok).map(x => x.nn)), tarde = new Set((Array.isArray(ISC) ? ISC : []).filter(x => x.div === S.id && x.at >= Date.UTC(2026, 11, 23, 15, 50)).map(x => normName(x.nome)));
  const duv = n => tarde.has(normName(n)) && !za.has(normName(n)), ja = nomes.filter(n => ace.has(normName(n)) && !duv(n)), ns = nomes.filter(n => ace.has(normName(n)) && duv(n)), nja = nomes.filter(n => !ace.has(normName(n)));
  const entB = Array.isArray(ISC) ? `<p><b>${ja.length} de ${nomes.length} já ${ja.length === 1 ? 'entrou' : 'entraram'} na área do jogador.</b></p>
${lsNomes('Ver quem já entrou', ja)}
${lsNomes('Ver quem ainda não entrou', nja)}
${lsNomes('Sem como saber: inscritos depois de 23/12', ns)}` : '';
  return `<div class="iscb">${h}<p><b>${com.length} de ${nomes.length} ${nomes.length === 1 ? 'jogador' : 'jogadores'} com acesso.</b></p>
${lsNomes('Ver quem está sem acesso', sem)}
${entB}
${zapB}
<p class="note">Quem se inscreve pelo site ganha o acesso sozinho, quando a inscrição é importada e a página é publicada. Para os outros, e para quem trocou de e-mail, cadastre aqui: o servidor guarda só um código gerado a partir do e-mail, não o e-mail. Mudar o nome de um jogador tira o acesso dele; é só cadastrar de novo.${fo ? ' O WhatsApp vem da inscrição; para quem está sem número, ou trocou, escreva o novo na linha, com DDD. Só o jogador autoriza mostrar o número, na área dele.' : ''}</p>
<textarea class="in" id="jogTxt" rows="3" placeholder="${fo ? 'Um por linha: Nome completo; e-mail; WhatsApp (ou só um dos dois)' : 'Um por linha: Nome completo; e-mail'}" autocapitalize="off" spellcheck="false">${esc(jogTxt)}</textarea>
<div class="acts start"><button class="btn" data-a="jogAdd">${fo ? 'Cadastrar' : 'Cadastrar e-mails'}</button></div>
${com.length ? `<div class="row"><select class="in" id="jogDel" aria-label="Jogador que vai perder o acesso"><option value="">Tirar o acesso de…</option>${com.map(n => `<option>${esc(n)}</option>`).join('')}</select><button class="btn ghost danger" data-a="jogDel">Tirar acesso</button></div>` : ''}</div>`;
}
/* janelas da área do jogador */
const mPjLogin = () => {
  const m = modal;
  if (m.step === 2) return `<h2 class="h2">Digite o código</h2>
<p>Se <b>${esc(m.email)}</b> for de um jogador inscrito, um código de 6 números chegou nesse e-mail. Ele vale por 10 minutos. Se não achar, olhe no spam.</p>
<p class="note">Não chegou? O e-mail tem que ser o mesmo da inscrição. Se você trocou de e-mail, fale com a organização.</p>
<div class="form one"><label>Código<input class="in" id="pjCod" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000" value="${esc(m.code || '')}"></label></div>
<div class="acts"><button class="btn ghost" data-a="pjBack">Trocar e-mail</button><button class="btn pri" data-a="pjOk"${m.busy ? ' disabled' : ''}>${m.busy ? 'Entrando…' : 'Entrar'}</button></div>`;
  return `<h2 class="h2">Área do jogador</h2>
<p class="note">Para lançar o placar do seu jogo. Informe o e-mail da sua inscrição e mandamos um código para entrar. Neste aparelho, a entrada vale até o fim da temporada.</p>
<div class="form one"><label>E-mail<input class="in" id="pjMail" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" value="${esc(m.email || '')}"></label></div>
<div class="acts"><button class="btn ghost" data-a="close">Cancelar</button><button class="btn pri" data-a="pjSend"${m.busy ? ' disabled' : ''}>${m.busy ? 'Enviando…' : 'Enviar código'}</button></div>`;
};
const pjAtual = () => (modal && modal.k === 'pj' && JU && Array.isArray(JU.J) && JU.J.length ? JU.J[Math.min(Math.max(+modal.i || 0, 0), JU.J.length - 1)] : null);
/* WhatsApp: o do adversário (quando ele autorizou) e a escolha de mostrar o meu */
const pjZapAdv = (j, ot) => {
  if (!j.z || j.lado === 'ab') return '';
  if (j.z.st === 'ok') return `<div class="pjz"><p class="note">WhatsApp de ${ot}</p><p class="n">${esc(fmtZap(j.z.n))}</p><a class="btn pri" href="${esc(zapLink(j.z.n))}" target="_blank" rel="noopener">Chamar no WhatsApp</a></div>`;
  return `<div class="pjz"><p class="note">${j.z.st === 'sem' ? `${ot} autorizou mostrar o WhatsApp, mas o número não está cadastrado. Peça à organização.` : `${ot} ainda não liberou o WhatsApp. Peça à organização.`}</p></div>`;
};
const pjZapMeu = () => {
  const z = JU && JU.zap; if (!z) return '';
  const N = [...new Set((z.L || []).filter(Boolean))].map(fmtZap).join(' e '), dis = pjBusy ? ' disabled' : '';
  return `<h3 class="h3">Seu WhatsApp</h3><p class="note">${z.ok ? 'Aparece para o seu adversário da rodada.' : 'Não aparece para o adversário.'} ${N ? 'Número: ' + esc(N) + '. Se mudou, avise a organização.' : 'Seu número não está cadastrado: avise a organização.'}</p><div class="acts start"><button class="btn" data-a="pjZap" data-v="${z.ok ? 0 : 1}"${dis}>${z.ok ? 'Parar de mostrar' : 'Autorizar mostrar ao adversário'}</button></div>`;
};
function mPj() {
  const m = modal, fim = '<div class="acts"><button class="btn ghost" data-a="pjSair">Sair da minha área</button><button class="btn" data-a="close">Fechar</button></div>';
  if (!JU) return '<h2 class="h2">Área do jogador</h2><p class="note">Carregando…</p><div class="acts"><button class="btn" data-a="close">Fechar</button></div>';
  const quem = (JU.nomes || []).map(x => x.nome).join(' e ');
  if (JU.aviso !== AVISO_V) return `<h2 class="h2">Aviso de privacidade atualizado</h2>
<p class="note">Versão de 29/12/2026. Você entrou como ${esc(quem)}. Antes de usar a área do jogador, veja o que mudou:</p>
<ul class="priv"><li><b>E-mail:</b> continua sendo apagado quando a inscrição entra na barragem. Fica guardado só um código gerado a partir dele, que não permite ler o e-mail e serve apenas para reconhecer você quando entrar na área do jogador.</li>
<li><b>Placar:</b> o placar que você lança ou confirma aparece para o seu adversário e para a organização, que registra quem lançou e quem confirmou.</li>
<li><b>WhatsApp:</b> novidade. Se você autorizar, o seu número aparece para o seu adversário da rodada, na área do jogador, só para combinar o jogo. Quando a rodada fecha, deixa de aparecer para ele. Você decide abaixo e pode mudar quando quiser; sem autorizar, tudo o mais funciona igual.</li></ul>
${JU.zap ? `<label class="tgl ac"><input type="checkbox" data-c="pjz"${m.z ? ' checked' : ''}> Autorizo mostrar meu WhatsApp ao meu adversário da rodada (opcional)</label>` : ''}
<p class="note"><button class="lnk" data-a="privJ">Ler o aviso completo</button></p>
<div class="acts"><button class="btn ghost" data-a="pjSair">Não concordo, sair</button><button class="btn pri" data-a="pjAceite"${pjBusy ? ' disabled' : ''}>Li e concordo</button></div>`;
  const L = JU.J || [];
  if (!L.length) return `<h2 class="h2">Área do jogador</h2><p class="note">Você entrou como ${esc(quem)}.</p>
<p>${JU.pj ? 'Você não tem jogo aberto agora. Quando a organização publicar a próxima rodada, o seu jogo aparece aqui.' : 'O lançamento de placar pelo jogador não está ligado na sua barragem. Os resultados continuam com a organização.'}</p>${pjZapMeu()}${fim}`;
  const i = Math.min(Math.max(+m.i || 0, 0), L.length - 1), j = L[i], p = j.p, lado = j.lado, dois = lado === 'ab', nm = s => (s === 'b' ? j.b : j.a);
  const ot = esc(pri1(nm(lado === 'b' ? 'a' : 'b'))), res = p ? esc(pjRes(p, j.a, j.b)) : '', quando = p ? esc(when(p.at)) : '', meu = !!p && (dois || p.por === lado), dis = pjBusy ? ' disabled' : '';
  const dvJ = G.divs.find(d => d.id === j.div);
  const bolaJ = !dvJ || j.r ? '' : dvJ.bola ? `<p class="note"><b>Bolas novas:</b> ${dois ? esc(j.b) : lado === 'b' ? 'você' : ot} leva, por ser o desafiante.</p>`
    : dvJ.bola2 ? '<p class="note"><b>Bolas novas:</b> os dois levam um tubo novo; o vencedor fica com o tubo fechado.</p>' : '';
  let h = L.length > 1 ? `<div class="seg" role="group" aria-label="Seus jogos">${L.map((x, n) => `<button class="${n === i ? 'on' : ''}" data-a="pjIr" data-i="${n}" aria-pressed="${n === i}">${esc(pri1(x.lado === 'b' ? x.b : x.a))} · R${esc(x.rn)}</button>`).join('')}</div>` : '';
  h += `<h2 class="h2">Rodada ${esc(j.rn)} · seu jogo</h2><p class="note">${esc(j.a)} (desafiado) x ${esc(j.b)} (desafiante) · ${esc(j.catNome)}${VD().length > 1 ? ' · ' + esc(j.divNome) : ''}${j.due ? ' · prazo ' + fmtD(j.due) : ''}</p>${bolaJ}${m.v ? '' : pjZapAdv(j, ot)}<h3 class="h3">Placar</h3>`;
  if (m.v === 'pl' && !j.r) {
    const r = m.w && m.sc ? { t: 's', w: m.w, sc: m.sc } : null, pt = r && j.div === S.id ? ptsOf({ a: 'a', b: 'b', r }) : null;
    return h + `<p class="lb">Quem venceu?</p><div class="two">${['a', 'b'].map(s => `<button class="opt${m.w === s ? ' on' : ''}" data-a="pjW" data-v="${s}" aria-pressed="${m.w === s}">${esc(nm(s))}<small>${dois ? (s === 'a' ? 'desafiado' : 'desafiante') : s === lado ? 'você' : 'adversário'}</small></button>`).join('')}</div>
<p class="lb">Placar: games do vencedor x do perdedor</p><div class="scs">${SCORES.map(x => `<button class="sc${m.sc === x ? ' on' : ''}" data-a="pjS" data-v="${x}" aria-pressed="${m.sc === x}">${x}${x === '9-8' ? '<small>tie-break</small>' : ''}</button>`).join('')}</div>
<div class="pv" aria-live="polite">${pt ? `<span>${esc(j.a)} <b>${sign(pt.a)}</b></span><span>${esc(j.b)} <b>${sign(pt.b)}</b></span>${r.w === 'b' ? '<span class="tag z">Zebra +3</span>' : ''}` : r ? esc(pjRes(r, j.a, j.b)) : 'Escolha o vencedor e o placar.'}</div>
<p class="note">${dois ? 'O placar só vale depois que a organização aprovar.' : `O placar só vale depois que ${ot} confirmar e a organização aprovar.`}</p>
<div class="acts"><button class="btn ghost" data-a="pjVolta">Cancelar</button><button class="btn pri" data-a="pjPlOk"${r && !pjBusy ? '' : ' disabled'}>${pjBusy ? 'Enviando…' : dois ? 'Enviar para a organização' : 'Enviar para ' + ot + ' confirmar'}</button></div>`;
  }
  if (m.v === 'nao' && p && p.st === 'lan' && !j.r) return h + `<p class="pjl">${res}</p><p class="note">Diga o que está diferente. A organização recebe o placar lançado e a sua resposta, e decide.</p>
<div class="form one"><label>O que está diferente?<textarea class="in" id="pjObs" maxlength="200" placeholder="Por exemplo: foi 8-6, não 8-5">${esc(m.obs || '')}</textarea></label></div>
<div class="acts"><button class="btn ghost" data-a="pjVolta">Cancelar</button><button class="btn pri" data-a="pjNaoOk"${dis}>Enviar para a organização</button></div>`;
  const lancar = `<div class="acts start"><button class="btn pri" data-a="pjPl">Lançar placar</button>${dois ? '' : '<button class="btn" data-a="pjWo">O adversário não compareceu</button>'}</div>`;
  if (j.r) { const pt = j.div === S.id && !dois ? ptsOf({ a: 'a', b: 'b', r: j.r }) : null; h += `<p class="pjl">${esc(pjRes(j.r, j.a, j.b))}</p><p class="note">Resultado aprovado e publicado.${pt ? ' Você: ' + sign(pt[lado]) + ' pontos.' : ''} O site mostra para todos em 1 a 2 minutos.</p>`; }
  else if (!p) h += `<p class="note">${dois ? 'Depois do jogo, lance o placar aqui.' : 'Depois do jogo, um dos dois lança o placar e o outro confirma.'}</p>${lancar}`;
  else if (p.st === 'lan' && meu) h += `<p class="pjl">${res}</p><p class="note">${dois ? 'Lançado em ' + quando + '. Os dois lados deste jogo entram com o mesmo e-mail, então a confirmação fica com a organização.' : 'Você lançou em ' + quando + '. Falta ' + ot + ' confirmar: avise que o placar está no site.'}</p><div class="acts start"><button class="btn" data-a="pjPl">Corrigir placar</button></div>`;
  else if (p.st === 'lan') h += `<p class="pjl">${res}</p><p class="note">${ot} lançou este placar em ${quando}. Confere?</p><div class="acts start"><button class="btn pri" data-a="pjConf"${dis}>Confirmar</button><button class="btn" data-a="pjNao"${dis}>Não confere</button></div>`;
  else if (p.st === 'conf') h += `<p class="pjl">${res}</p><p class="note">Confirmado pelos dois. Falta a aprovação final da organização.</p>`;
  else if (p.st === 'cont') h += `<p class="pjl">${res}</p><p class="note">${meu ? ot + ' não concordou' : 'Você não concordou'}: “${esc(p.msg)}” A organização vai decidir.</p>`;
  else if (p.st === 'wo') h += `<p class="pjl">${res}</p><p class="note">${meu ? 'Você pediu o W.O.' : ot + ' pediu o W.O.'} A organização vai decidir.</p>`;
  else if (p.st === 'rec') h += `<p class="hint">A organização devolveu o placar: “${esc(p.msg)}” Lance de novo.</p>${lancar}`;
  else h += `<p class="pjl">${res}</p><p class="note">Aprovado pela organização.</p>`;
  return h + pjZapMeu() + fim;
}
const mPlRec = () => `<p>Recusar o placar de ${esc(modal.nomes)}? Ele volta para os jogadores lançarem de novo.</p>
<div class="form one"><label>Motivo (aparece para os jogadores)<textarea class="in" id="plMot" maxlength="200">${esc(modal.txt || '')}</textarea></label></div>
<div class="acts"><button class="btn ghost" data-a="close">Cancelar</button><button class="btn pri" data-a="plRecOk"${modal.busy ? ' disabled' : ''}>${modal.busy ? 'Enviando…' : 'Recusar'}</button></div>`;
/* manda uma ação do jogador ao servidor; a resposta traz os jogos dele já atualizados */
async function pjFaz(path, body, msg) {
  if (pjBusy || !ju) return false;
  pjBusy = true; if (modal) renderModal();
  let r = null;
  try { r = await apiJ(path, body); } catch (e) { r = null; }
  pjBusy = false;
  if (r && r.status === 401) { sairJ(true); return false; }
  if (r && r.ok) { JU = r.j; juAt = Date.now(); if (modal && modal.k === 'pj') modal = { k: 'pj', i: modal.i || 0, v: '' }; render(); if (msg) toast(msg); return true; }
  const e = r && r.j.err;
  toast(!r ? 'Sem conexão com o servidor. Tente de novo.' : r.status === 429 ? 'Muitos envios seguidos. Espere um pouco e tente de novo.'
    : e === 'jogo' ? 'Este jogo não está mais aberto no site. Recarregue a página.' : e === 'feito' ? 'Este jogo já tem resultado publicado.'
    : e === 'mudou' ? 'O placar mudou enquanto você olhava. Confira de novo.' : e === 'estado' ? 'Este placar já está com o adversário ou com a organização.'
    : e === 'lado' ? 'Quem lançou o placar não confirma: isso é com o adversário ou com a organização.' : e === 'aviso' ? 'Falta concordar com o aviso de privacidade.'
    : e === 'dados' ? 'Confira o que foi preenchido.' : 'O servidor respondeu com erro. Tente de novo.');
  if (r && ['jogo', 'feito', 'mudou', 'estado', 'aviso'].includes(e)) { await juLoad(); if (modal && modal.k === 'pj') modal.v = ''; }
  render();
  return false;
}
const PJA = {
  pjEntrar: () => { modal = { k: 'pjlogin', step: 1 }; renderModal(); const el = $('#pjMail'); if (el) el.focus(); },
  pjSend: async () => {
    const m = modal; if (!m || m.k !== 'pjlogin' || m.busy) return;
    const email = ($('#pjMail').value || '').replace(/\s/g, '').toLowerCase();
    if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i.test(email)) { toast('Confira o e-mail.'); return; }
    m.email = email; m.code = ''; m.busy = true; renderModal();
    let r = null;
    try { r = await apiJ('/api/j/login', { email }); } catch (e) { r = null; }
    m.busy = false;
    if (r && r.ok) m.step = 2;
    else toast(!r ? 'Sem conexão com o servidor. Tente de novo.' : r.status === 429 ? 'Muitos pedidos de código. Tente de novo daqui a 1 hora.' : r.j.err === 'mail' ? 'Não consegui mandar o e-mail agora. Tente de novo em alguns minutos.'
      : r.status === 401 || r.status === 404 || r.status === 503 ? 'A área do jogador ainda não está pronta no servidor. Avise a organização.' : 'O servidor respondeu com erro. Tente de novo.');
    if (modal === m) { renderModal(); const el = $('#pjCod'); if (el) el.focus(); }
  },
  pjBack: () => { if (modal && modal.k === 'pjlogin') { modal.step = 1; renderModal(); } },
  pjOk: async () => {
    const m = modal; if (!m || m.k !== 'pjlogin' || m.busy) return;
    const code = ($('#pjCod').value || '').replace(/\D/g, '');
    m.code = code;
    if (code.length !== 6) { toast('O código tem 6 números.'); return; }
    m.busy = true; renderModal();
    let r = null;
    try { r = await apiJ('/api/j/login/ok', { email: m.email, code }); } catch (e) { r = null; }
    m.busy = false;
    if (!r || !r.ok || !r.j.token) { toast(!r ? 'Sem conexão com o servidor. Tente de novo.' : r.status === 401 ? 'Código errado ou vencido. Confira ou peça outro.' : 'O servidor respondeu com erro. Tente de novo.'); if (modal === m) renderModal(); return; }
    ju = { token: r.j.token }; store.set(JK, ju);
    JU = { nomes: r.j.nomes || [], aviso: r.j.aviso || '', J: r.j.J || [], pj: !!r.j.pj, zap: r.j.zap }; juAt = Date.now();
    modal = { k: 'pj', i: 0, v: '' }; render();
    toast('Você entrou como ' + JU.nomes.map(x => x.nome).join(' e '));
  },
  pjMeu: t => {
    if (!ju) { PJA.pjEntrar(); return; }
    const k = t && t.dataset ? t.dataset.k : '', n = k && JU && Array.isArray(JU.J) ? JU.J.findIndex(j => j.k === k) : -1;
    modal = { k: 'pj', i: n >= 0 ? n : +(t && t.dataset && t.dataset.i) || 0, v: '' }; renderModal();
    juLoad().then(() => { if (modal && modal.k === 'pj' && !modal.v) render(); });   // o adversário pode ter lançado ou confirmado nesse meio-tempo
  },
  pjIr: t => { if (modal && modal.k === 'pj') { modal.i = +t.dataset.i || 0; modal.v = ''; renderModal(); } },
  pjPl: () => { const j = pjAtual(); if (!j || j.r) return; const p = j.p, tem = p && p.t === 's' && p.st === 'lan'; Object.assign(modal, { v: 'pl', w: tem ? p.w : null, sc: tem ? p.sc : null }); renderModal(); },
  pjW: t => { if (modal && modal.k === 'pj') { modal.w = t.dataset.v; renderModal(); } },
  pjS: t => { if (modal && modal.k === 'pj') { modal.sc = t.dataset.v; renderModal(); } },
  pjVolta: () => { if (modal && modal.k === 'pj') { modal.v = ''; renderModal(); } },
  pjPlOk: () => {
    const j = pjAtual(), m = modal; if (!j || !m.w || !m.sc) return;
    pjFaz('/api/j/placar', { k: j.k, t: 's', w: m.w, sc: m.sc }, j.lado === 'ab' ? 'Placar enviado para a organização.' : `Placar enviado. Falta ${pri1(j.lado === 'b' ? j.a : j.b)} confirmar.`);
  },
  pjConf: () => { const j = pjAtual(); if (j && j.p) pjFaz('/api/j/confirmar', { k: j.k, at: j.p.at }, 'Confirmado. Agora falta a aprovação da organização.'); },
  pjNao: () => { if (!pjAtual()) return; modal.v = 'nao'; modal.obs = ''; renderModal(); const el = $('#pjObs'); if (el) el.focus(); },
  pjNaoOk: () => {
    const j = pjAtual(), el = $('#pjObs'), t = (el ? el.value : '').trim(); if (!j || !j.p) return;
    modal.obs = t;
    if (t.length < 3) { toast('Escreva o que está diferente.'); return; }
    pjFaz('/api/j/contestar', { k: j.k, at: j.p.at, msg: t.slice(0, 200) }, 'Enviado para a organização decidir');
  },
  pjWo: () => {
    const j = pjAtual(); if (!j || j.r) return; const i = modal.i || 0;
    ask(`${j.lado === 'b' ? j.a : j.b} não compareceu no horário reservado, passada a tolerância de 10 minutos? O pedido de W.O. vai direto para a organização decidir.`, 'Pedir W.O.', () => { modal = { k: 'pj', i, v: '' }; pjFaz('/api/j/placar', { k: j.k, t: 'wo' }, 'Pedido de W.O. enviado para a organização'); });
  },
  pjZap: t => { const sim = t.dataset.v === '1'; pjFaz('/api/j/zap', { ok: sim }, sim ? 'Pronto. Seu adversário da rodada vê o seu WhatsApp.' : 'Pronto. Seu WhatsApp não aparece mais para o adversário.'); },
  pjAceite: () => pjFaz('/api/j/aceite', { aviso: AVISO_V, zap: !!(modal && modal.z) }, 'Pronto. Depois do jogo, é só lançar o placar aqui.'),
  pjSair: () => sairJ(),
  privJ: () => { if (modal && modal.k === 'pj') { modal = { k: 'priv', back: modal, pj: 1 }; renderModal(); } },
  /* organização: fila de placares recebidos */
  plApr: t => {
    const x = plcDe(t.dataset.k), o = x && x.div === S.id ? plcOnde(x) : null;
    if (!o || o.m.r) { toast('Este placar não está mais na fila. Toque em Atualizar a fila.'); return; }
    const r = pjMarca(x.t === 'wo' ? { t: 'wo', w: x.w } : { t: 's', w: x.w, sc: x.sc }, S, o.c, o.rd, o.m);
    act(() => { o.m.r = r; }, 'Aprovado. Falta publicar.');
  },
  plOutro: t => {
    const x = plcDe(t.dataset.k), o = x && x.div === S.id ? plcOnde(x) : null;
    if (!o || o.m.r) { toast('Este placar não está mais na fila. Toque em Atualizar a fila.'); return; }
    modal = { k: 'res', ci: o.ci, rn: o.rd.n, mi: o.mi, f: { t: 's', w: null, sc: null } }; renderModal();
  },
  plRec: t => {
    const x = plcDe(t.dataset.k), o = x && x.div === S.id ? plcOnde(x) : null; if (!x || !o) return;
    const by = idx(o.c);
    modal = { k: 'plrec', key: x.k, nomes: (by[x.a] ? by[x.a].name : '?') + ' x ' + (by[x.b] ? by[x.b].name : '?'), txt: '' }; renderModal();
  },
  plRecOk: async () => {
    const m = modal; if (!m || m.k !== 'plrec' || m.busy) return;
    const el = $('#plMot'); m.txt = (el ? el.value : '').trim(); m.busy = true; renderModal();
    let r = null;
    try { r = await api('/api/plc/recusar', { k: m.key, motivo: m.txt }, true); } catch (e) { r = null; }
    m.busy = false;
    if (r && (r.ok || r.status === 404)) { if (modal === m) modal = null; LOGS = null; await plcLoad(); render(); toast(r.ok ? 'Placar devolvido aos jogadores' : 'Este placar não estava mais na fila.'); return; }
    if (r && r.status === 401) return;
    toast(!r ? 'Sem conexão com o servidor. Tente de novo.' : 'O servidor respondeu com erro. Tente de novo.'); if (modal === m) renderModal();
  },
  plAtual: async () => { await plcLoad(); render(); toast('Fila atualizada'); },
  /* organização: acesso dos jogadores */
  jogAdd: async () => {
    const el = $('#jogTxt'); jogTxt = el ? el.value : jogTxt;
    const linhas = jogTxt.split(/\n/).map(x => x.trim()).filter(Boolean), nomes = {}, L = [], ruins = [];
    if (!linhas.length) { toast('Escreva uma linha por jogador: Nome completo; e-mail'); return; }
    S.cats.forEach(c => c.players.forEach(p => { if (!p.out && !p.mv) nomes[normName(p.name)] = p.name; }));
    linhas.forEach(ln => {
      const P = ln.split(/[;\t,]+/).map(x => x.trim()).filter(Boolean), email = (P.find(x => /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i.test(x)) || '').toLowerCase(), eFone = x => /^[\d\s()+.-]+$/.test(x) && /\d/.test(x), whats = JOGF ? (P.find(eFone) || '').replace(/\D/g, '').replace(/^55(?=\d{10,11}$)/, '') : '', nome = nomes[normName(P.filter(x => !/@/.test(x) && !(JOGF && eFone(x))).join(' '))];
      const temMail = P.some(x => /@/.test(x)), foneOk = !whats || /^[1-9]{2}9?\d{8}$/.test(whats);
      if ((email || (whats && !temMail)) && foneOk && nome && L.length < 200) L.push(Object.assign({ nome }, email && { email }, whats && { whats })); else ruins.push(ln);
    });
    if (!L.length) { toast('Não reconheci nenhuma linha. O nome tem que ser igual ao da lista de jogadores, seguido do e-mail' + (JOGF ? ' ou do WhatsApp com DDD.' : '.')); return; }
    if (pjBusy) return; pjBusy = true;
    let r = null;
    try { r = await api('/api/jog', { div: S.id, L }, true); } catch (e) { r = null; }
    pjBusy = false;
    if (r && r.status === 401) return;
    if (!r || !r.ok) { toast(!r ? 'Sem conexão com o servidor. Tente de novo.' : r.status === 404 ? 'O servidor ainda está numa versão sem a área do jogador.' : 'O servidor respondeu com erro. Tente de novo.'); return; }
    jogTxt = ruins.join('\n'); await jogLoad(); render();
    toast([r.j.n || !r.j.nf ? `${r.j.n} ${r.j.n === 1 ? 'acesso cadastrado' : 'acessos cadastrados'}` : '', r.j.nf ? `${r.j.nf} WhatsApp ${r.j.nf === 1 ? 'cadastrado' : 'cadastrados'}` : ''].filter(Boolean).join(' e ') + (ruins.length ? `. ${ruins.length === 1 ? '1 linha ficou' : ruins.length + ' linhas ficaram'} na caixa: confira o nome, o e-mail${JOGF ? ' e o WhatsApp' : ''}.` : ''));
  },
  jogDel: () => {
    const el = $('#jogDel'), nome = el ? el.value : '';
    if (!nome) { toast('Escolha o jogador.'); return; }
    ask(`Tirar o acesso de ${nome} à área do jogador? O código gerado a partir do e-mail, a autorização do WhatsApp e o número cadastrado aqui são apagados, e a entrada dele deixa de valer.`, 'Tirar acesso', async () => {
      let r = null;
      try { r = await api('/api/jog/apagar', { div: S.id, nome }, true); } catch (e) { r = null; }
      if (r && r.ok) { await jogLoad(); render(); toast('Acesso tirado'); } else if (!r || r.status !== 401) toast(!r ? 'Sem conexão com o servidor. Tente de novo.' : 'O servidor respondeu com erro. Tente de novo.');
    });
  }
};

/* ---------- cabeçalho, abas, rodapé ---------- */
function vHead(c) {
  const k = c.rds.length, last = c.rds[k - 1];
  const st = S.po ? (S.po.br.every(b => resolveBracket(b).champ !== undefined) ? 'Temporada encerrada' : 'Finais em andamento')
    : !k ? 'Temporada não iniciada'
    : !last.closed ? `Rodada ${k} de ${S.total} em andamento${last.due ? ' · prazo ' + fmtD(last.due) : ''}`
    : k >= S.total ? 'Temporada regular encerrada, finais a seguir' : `Rodada ${k} de ${S.total} encerrada`;
  const cats = S.cats.length > 1 || admin
    ? S.cats.map((x, i) => `<button class="cat${i === ui.cat ? ' on' : ''}" data-a="cat" data-i="${i}" aria-pressed="${i === ui.cat}">${esc(x.name)}</button>`).join('') : '';
  const join = SIM ? '' : INS && minhaOk() ? '<button class="join" data-a="tab" data-t="insc">Inscrito ✓</button>' : iscOn() ? '<button class="join" data-a="iscOpen">Quero participar</button>'
    : !INS && /^https:\/\/\S+$/i.test(G.signup || '') ? `<a class="join" href="${esc(G.signup)}" target="_blank" rel="noopener">Quero participar</a>` : '';
  const dq = SIM || MODE === 'claude' ? '' : '<a class="join dq" href="tv.html?voltar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.5 9.5l6.6-.9z" fill="currentColor"/></svg>Destaques</a>';   // a prévia não tem o tv.html
  const pj = pjAlgum() ? (ju ? '<button class="join" data-a="pjMeu">Meu jogo</button>' : '<button class="join" data-a="pjEntrar">Área do jogador</button>') : '';
  const dvs = VD().length > 1 && !SIM ? `<div class="dvs" role="group" aria-label="Barragem">${G.divs.map((d, i) => admin || !d.oculta ? `<button class="dv${i === ui.div ? ' on' : ''}" data-a="div" data-i="${i}" aria-pressed="${i === ui.div}">${esc(d.name)}${d.oculta ? ' <small>oculta</small>' : ''}</button>` : '').join('')}</div>` : '';
  return `<h1>${esc(G.title)}</h1><p class="sub">${G.sub ? esc(G.sub) + '<span aria-hidden="true">·</span>' : ''}${VD().length > 1 ? esc(S.name) + '<span aria-hidden="true">·</span>' : ''}${esc(st)}</p>${dvs}${cats || join || dq || pj ? `<div class="cats">${cats}${dq}${pj}${join}</div>` : ''}`;
}
const TABS = [['regras', 'Regras'], ['ajuda', 'Como usar'], ['rank', 'Ranking'], ['insc', 'Inscritos', 2], ['rodadas', 'Rodadas'], ['finais', 'Finais'], ['jog', 'Jogadores', 1], ['cfg', 'Ajustes', 1], ['log', 'Histórico', 3]];
const soAdm = () => !API || MODE === 'claude' || !!(eu && eu.papel === 'admin');   // no site oficial, importar dados, apagar tudo e recuperar versão são só do administrador
const logOn = () => admin && (MODE === 'claude' || (!!API && !!eu));   // o histórico fica no servidor; na prévia, é simulado no aparelho
const vTabs = () => TABS.filter(t => t[2] === 2 ? showInsc() : t[2] === 3 ? logOn() : !t[2] || admin).map(t => `<button class="tab${ui.tab === t[0] ? ' on' : ''}" data-a="tab" data-t="${t[0]}"${ui.tab === t[0] ? ' aria-current="page"' : ''}>${t[1]}</button>`).join('');
function vFoot() {
  let s = `<span>${E.at ? 'Atualizado em ' + esc(when(E.at)) : 'Regras da temporada 2027'}</span><span class="fl">${G.contato ? `<a class="lnk" href="mailto:${esc(G.contato)}">${esc(G.contato)}</a>` : ''}<button class="lnk" data-a="priv">Privacidade</button></span>`;
  if (MODE === 'claude') { if (canAdmin) s += `<button class="lnk" data-a="adm">${TEST ? (admin ? 'Sair do teste' : 'Testar como organizador') : admin ? 'Ver como visitante' : 'Voltar ao modo organizador'}</button>`; }
  else if (API) s += `<button class="lnk" data-a="adm">${admin ? 'Sair da organização' : 'Organização'}</button>`;
  else if (admin || store.get(OD) || location.hash === '#organizador' || location.protocol === 'file:' || E.demo) s += `<button class="lnk" data-a="adm">${admin ? 'Sair do modo organizador' : E.demo ? 'Testar como organizador' : 'Modo organizador'}</button>`;
  return s;
}
const vFresh = () => `<div class="demo"><span>Você está vendo a versão que publicou${fresh > 1 ? ' em ' + esc(when(fresh)) : ''}. Para os outros, o site atualiza em 1 a 2 minutos.</span></div>`;
function vBar() {
  if (SIM) return vSim();
  if (!admin || !dirty()) return '';
  const lbl = busy ? 'Publicando…' : 'Publicar';
  if (TEST) return `<div class="bar"><div class="in2"><span>Teste: fica só neste aparelho, nada é publicado</span>${hist.length ? '<button class="btn" data-a="undo">Desfazer</button>' : ''}<button class="btn" data-a="discard">Descartar</button></div></div>`;
  return `<div class="bar"><div class="in2"><span>Alterações ainda não publicadas</span>${hist.length ? '<button class="btn" data-a="undo">Desfazer</button>' : ''}<button class="btn" data-a="discard">Descartar</button><button class="btn pri" data-a="pub"${busy ? ' disabled' : ''}>${lbl}</button></div></div>`;
}
const vDemo = () => {
  if (SIM) return '<div class="demo"><span>Simulação: os resultados são sorteados pelo computador. Os confrontos, os pontos e o ranking seguem as regras.</span></div>';
  const tb = TEST ? `<button class="btn" data-a="adm">${admin ? 'Sair do teste' : 'Testar como organizador'}</button>` : '';
  if (!G.demo) return TEST ? `<div class="demo"><span>Teste do organizador: o que você mexer fica só neste aparelho, nada é publicado.</span><span class="acts start" style="margin:0">${tb}</span></div>` : '';
  return `<div class="demo"><span>${typeof S.nota === 'string' ? esc(S.nota) : typeof G.demo === 'string' ? esc(G.demo) : 'Dados de exemplo, só para mostrar como a página funciona.'}</span><span class="acts start" style="margin:0"><button class="btn pri" data-a="simStart">Assistir simulação da temporada</button>${tb}${admin ? '<button class="btn" data-a="wipe">Apagar exemplo e começar</button>' : ''}</span></div>`;
};

/* ---------- ranking ---------- */
function vRank(c) {
  if (!c.players.length) {
    return `<div class="empty"><h2 class="h2">Nenhum jogador nesta categoria</h2><p class="note">${admin ? 'Cadastre os jogadores na ordem do ranking inicial.' : 'A organização ainda vai cadastrar os jogadores.'}</p>${admin ? '<button class="btn pri" data-a="tab" data-t="jog">Cadastrar jogadores</button>' : ''}</div>`;
  }
  const K = closedCount(c), T = tables(c, K), by = idx(c);
  const k = ui.rk == null || ui.rk > K || ui.rk < 0 ? K : ui.rk, last = k === K;
  const cur = T[k], st = stats(c, k);
  const LA = leftAt(c), act_ = cur.order.filter(last ? id => !by[id].out : activeAt(c, k, LA)), out = last ? cur.order.filter(id => by[id].out) : [];
  const pp = k ? T[k - 1].order.filter(activeAt(c, k - 1, LA)) : null;
  const open = last && c.rds[K] && !c.rds[K].closed ? c.rds[K] : null;
  const part = open ? roundPts(open) : {};
  const wait = last ? c.players.filter(p => p.since > K && !p.out) : [];
  const ci = S.cats.indexOf(c), z = zones(S)[ci], nL = act_.length;
  const zcls = i => (i < z.f ? ' zf' : i < z.dir ? ' zd' : i < z.dir + z.up || i >= nL - z.dn ? ' za' : i >= nL - z.rel ? ' zr' : '');
  const rows = act_.map((id, i) => {
    const p = by[id], s = st[id];
    let mv = '';
    if (pp) {
      const j = pp.indexOf(id);
      mv = j < 0 ? '<span class="mv nw">novo</span>'
        : j > i ? `<span class="mv up" title="subiu ${j - i}">▲${j - i}</span>`
        : j < i ? `<span class="mv dn" title="caiu ${i - j}">▼${i - j}</span>` : '<span class="mv eq" title="manteve">=</span>';
    }
    const pa = id in part ? `<i class="pa" title="pontos já obtidos na rodada ${open.n}">${sign(part[id])}</i>` : '';
    return `<button class="rk${zcls(i)}" data-a="who" data-id="${esc(id)}" data-flip="${esc(id)}"><span class="n">${i + 1}</span><span class="mvc">${mv}</span><span class="nm">${esc(p.name)}<small>${s.j ? `${s.j} ${s.j > 1 ? 'jogos' : 'jogo'} · ${s.v}V ${s.d}D` : 'sem jogos ainda'}${p.since && p.since <= k ? ` · <b class="via">${viaTag(p)}</b>` : ''}</small></span><span class="pt">${cur.pts[id]}${pa}</span></button>`;
  }).join('');
  const sh = x => esc(catShort(x));
  const zl = [];
  if (z.f) zl.push(`<span><i class="f"></i>Finals da ${sh(c)} (${z.f} primeiros)</span>`);
  if (z.dir) zl.push(`<span><i class="d"></i>${z.dir === 1 ? 'Sobe' : 'Sobem'} direto para a ${sh(S.cats[ci - 1])} (${z.dir === 1 ? '1º' : z.dir + ' primeiros'})</span>`);
  if (z.up) zl.push(`<span><i class="a"></i>Acesso com a ${sh(S.cats[ci - 1])} (${z.dir ? (z.dir + 1) + (z.up === 2 ? 'º e ' : 'º ao ') + (z.dir + z.up) + 'º' : z.up + ' primeiros'})</span>`);
  if (z.rel) zl.push(`<span><i class="r"></i>Desce para a ${sh(S.cats[ci + 1])} (último)</span>`);
  if (z.dn) zl.push(`<span><i class="a"></i>Acesso com a ${sh(S.cats[ci + 1])} (${z.dn} últimos)</span>`);
  let notes = zl.length ? `<p class="zl">${zl.join('')}</p>` : '';
  if (open && Object.keys(part).length) notes += `<p class="note">Em amarelo, os pontos já conquistados na rodada ${open.n}. Eles entram na classificação quando a rodada for fechada.</p>`;
  notes += k ? '<p class="note">▲▼ mostram a variação de posição em relação à rodada anterior. Empate em pontos: vale a posição na rodada anterior.</p>'
    : hasIni(c) ? `<p class="note">Ranking inicial com a pontuação ${CARGA_TXT}. ${DRAW ? 'A rodada 1 já é sorteada pela faixa de posições. ' : ''}No empate em pontos, vale a ordem da classificação anterior.</p>`
    : `<p class="note">Todos começam com 0 ponto. ${DRAW ? 'A rodada 1 é sorteada entre todos da série; a ordem do ranking inicial desempata pontos iguais.' : 'A ordem do ranking inicial define os confrontos da rodada 1 e desempata pontos iguais.'}</p>`;
  if (k && hasIni(c)) notes += `<p class="note">Os pontos incluem a pontuação inicial, ${CARGA_TXT}.</p>`;
  if (wait.length) notes += `<p class="note">Entram no ranking quando a rodada ${wait[0].since} fechar: ${wait.map(p => esc(p.name)).join(', ')}.</p>`;
  const gone = out.filter(id => !by[id].mv), moved = out.filter(id => by[id].mv);
  const ci_ = S.cats.indexOf(c), dn_ = moved.filter(id => S.cats.indexOf(catById(by[id].mv)) > ci_), up_ = moved.filter(id => !dn_.includes(id));
  if (dn_.length) notes += `<p class="note">Desceu de série: ${dn_.map(id => esc(by[id].name) + ' (agora na ' + esc(catShort(catById(by[id].mv))) + ')').join(', ')}.</p>`;
  if (up_.length) notes += `<p class="note">Subiu de série para completar a de cima: ${up_.map(id => esc(by[id].name) + ' (agora na ' + esc(catShort(catById(by[id].mv))) + ')').join(', ')}.</p>`;
  if (gone.length) notes += `<p class="note">Fora da temporada: ${gone.map(id => esc(by[id].name) + ' (' + cur.pts[id] + ')').join(', ')}.</p>`;

  const chips = K ? `<div class="chips" role="group" aria-label="Classificação após cada rodada">${Array.from({ length: K + 1 }, (_, i) => `<button class="chip${i === k ? ' on' : ''}" data-a="rk" data-n="${i}" aria-pressed="${i === k}">${i ? 'R' + i : 'Inicial'}</button>`).join('')}</div>` : '';
  const back = last ? '' : `<p class="hint">Você está vendo a classificação após ${k ? 'a rodada ' + k : 'o ranking inicial'}. <button class="lnk" data-a="rk" data-n="${K}">Ver a atual</button></p>`;
  const evs = evOf(c).filter(e => last || e.r === k);
  return `${chips}${back}${evBox(evs, last ? 'Mudanças de série na temporada' : 'Mudanças de série depois desta rodada')}<div class="bh"><h2 class="h2">${k ? 'Classificação após a rodada ' + k : 'Ranking inicial'}</h2><span>pontos</span></div><div class="board">${rows}</div><div class="legend">${notes}</div>`;
}

const chainTxt = e => (e.chain || []).map(x => {
  const f = esc(catShort(catById(x.from))), t = esc(catShort(catById(x.to)));
  return e.t === 'saida' ? ` ${esc(x.name)}, 1º da ${f}, subiu para a ${t} em último, com ${x.pts} pontos.` : ` Como a ${f} tem ${sizeOfId(x.from)} jogadores, ${esc(x.name)}, último dela, desceu para a ${t} em 1º, com ${x.pts} pontos.`;
}).join('');
const evOf = c => (S.ev || []).filter(e => e.up === c.id || e.lo === c.id || (e.chain || []).some(x => x.to === c.id || x.from === c.id));
const evBox = (list, title) => list.length ? `<div class="evbox"><h3>${title}</h3><ul>${list.map(e => `<li><span class="evr">após a R${e.r}</span> ${evTxt(e)}</li>`).join('')}</ul></div>` : '';
const viaTag = p => p.via === 'desafio' ? 'entrou por desafio' : p.via === 'desceu' ? 'veio da ' + esc(catShort(catById(p.from))) : p.via === 'subiu' ? 'subiu da ' + esc(catShort(catById(p.from))) : p.via === 'perdeu' ? 'novato, perdeu o desafio na ' + esc(catShort(catById(p.from))) : p.since ? 'entrou após a R' + p.since : '';
function pdDo(id, won) {
  const p = (S.pend || []).find(x => x.id === id); if (!p) return;
  const ci = S.cats.findIndex(c => c.id === p.cat), c = S.cats[ci], lo = S.cats[ci + 1], why = canChallenge(S, ci);
  if (why) { toast(why); return; }
  const ev = entryChallenge(clone(S), ci, p.name, won);
  const msg = won ? `${p.name} entra na ${catShort(c)} com ${ev.pts} pontos (os de ${ev.desafiado}). ${ev.desafiado} desce para a ${catShort(lo)} em 1º, com ${ev.ptsLo} pontos.` : `${ev.desafiado} continua na ${catShort(c)}. ${p.name} entra na ${catShort(lo)} em último, com ${ev.ptsLo} pontos.`;
  ask(msg + chainAsk(ev) + ' Confirmar?', 'Confirmar', () => act(() => { entryChallenge(S, ci, p.name, won); S.pend = S.pend.filter(x => x.id !== id); }, `${p.name} entrou na ${catShort(won ? c : lo)}`));
}
const chainAsk = e => (e.chain || []).map(x => ` Como a ${catShort(catById(x.from))} tem ${sizeOfId(x.from)} jogadores, ${x.name}, último dela, desce para a ${catShort(catById(x.to))} em 1º, com ${x.pts} pontos.`).join('');
const evTxt = e => {
  const d = e.at ? ' (' + esc(new Date(e.at).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })) + ')' : '';
  if (e.t === 'saida') return `<b>Saída da temporada${d}:</b> ${esc(e.name)} deixou a ${esc(catShort(catById(e.up)))}.` + chainTxt(e);
  const up = esc(catShort(catById(e.up))), lo = esc(catShort(catById(e.lo)));
  return (e.won ? `<b>Desafio de entrada${d}:</b> o novato ${esc(e.novato)} venceu ${esc(e.desafiado)}, último da ${up}, e entrou na ${up} com ${e.pts} pontos. ${esc(e.desafiado)} desceu para a ${lo} em 1º, com ${e.ptsLo} pontos (líder da ${lo} + 1).`
    : `<b>Desafio de entrada${d}:</b> o novato ${esc(e.novato)} perdeu para ${esc(e.desafiado)}, que continua na ${up}. ${esc(e.novato)} entrou na ${lo} em último${e.ptsLo != null ? ', com ' + e.ptsLo + ' pontos' : ''}.`) + chainTxt(e);
};

/* ---------- rodadas ---------- */
function vRounds(c) {
  const n = c.rds.length, last = c.rds[n - 1];
  const canGen = admin && (!n || last.closed) && n < S.total && c.players.some(p => !p.out);
  let sel = ui.rd;
  if (!(sel >= 1 && sel <= n) && !(canGen && sel === n + 1)) sel = n || (canGen ? 1 : 0);
  ui.rd = sel;
  const chips = c.rds.map(r => `<button class="chip${r.n === sel ? ' on' : ''}" data-a="rd" data-n="${r.n}">R${r.n}${r.closed ? '' : '<i class="dot" title="em andamento"></i>'}</button>`).join('')
    + (canGen ? `<button class="chip add${sel === n + 1 ? ' on' : ''}" data-a="rd" data-n="${n + 1}">+ R${n + 1}</button>` : '');
  const pd = (!n || last.closed) ? pendFor(S, S.cats.indexOf(c)) : [];
  const pdh = pd.length ? `<p class="hint">Próximo sorteio aguardando o desafio de entrada: ${pd.map(p => esc(p.name) + ' x último da ' + esc(catShort(catById(p.cat)))).join('; ')}.</p>` : '';
  let body;
  if (!sel) body = `<div class="empty"><h2 class="h2">A primeira rodada ainda não foi gerada</h2><p class="note">${c.players.length ? 'Quando a organização gerar os confrontos, eles aparecem aqui.' : 'Cadastre os jogadores para começar.'}</p></div>`;
  else if (sel === n + 1) body = vGen(c);
  else body = vRound(c, c.rds[sel - 1]);
  return pjTopo() + (chips ? `<div class="chips">${chips}</div>` : '') + (sel === n + 1 ? '' : pdh) + body;
}
const pickBtn = (id, nm, role) => `<button class="pick${adj && adj.pick === id ? ' on' : ''}" data-a="pick" data-id="${esc(id)}">${esc(nm(id))}${role ? '<small>' + role + '</small>' : ''}</button>`;
function games(m) {
  const r = m.r;
  if (!r) return null;
  if (r.t === 's') { const g = r.sc.split('-'); return r.w === 'a' ? { a: g[0], b: g[1] } : { a: g[1], b: g[0] }; }
  if (r.t === 'wo') return r.w === 'a' ? { a: '8', b: '0' } : { a: '0', b: '8' };
  return null;
}
function vMatch(rd, m, i, nm, ps, pv, c) {
  const p = ptsOf(m), r = m.r, g = games(m), tags = [];
  if (r) {
    if (r.t === 'wo') tags.push('W.O.');
    else if (r.t === 'wo2') tags.push('W.O. duplo');
    else if (r.t === 'ab') tags.push('Abandono');
    else if (r.t === 'x') tags.push('Anulado');
    else {
      if (+r.sc.split('-')[1] <= 2) tags.push('Elástico +3');
      if (r.sc === '9-8') tags.push('Tie-break');
    }
  }
  let th = tags.map(t => `<span class="tag">${t}</span>`).join('');
  if (r && r.t === 's' && r.w === 'b') th = '<span class="tag z">Zebra +3</span>' + th;
  if (pv['n' + m.a + '|' + m.b]) th += `<span class="tag warn">Repete a R${pv['n' + m.a + '|' + m.b]}</span>`;
  const pk = !r && c && API && !SIM ? mKey(S, c, rd, m) : '', mj = pk ? meuJogo(pk) : null, px = pk && pjOrg() ? plcDe(pk) : null;
  if (!r) th += mj && mj.p && !mj.r && pjPill(mj.p.st) ? pjPill(mj.p.st) : px ? pjPill(px.st) : '<span class="wait">aguardando resultado</span>';
  const swap = adj && !r;
  const line = s => {
    const id = m[s], won = r && r.w === s && r.t !== 'wo2' && r.t !== 'x';
    const role = s === 'a' ? 'desafiado' : 'desafiante';
    const bola = S.bola && s === 'b' && !r && !rd.closed ? '<span class="bnv">leva as bolas novas</span>' : '';   // regra das bolas (Ajustes): some quando o jogo tem resultado
    const who = swap ? pickBtn(id, nm, role) : `<button class="who" data-a="who" data-id="${esc(id)}">${esc(nm(id))}<small>${role}${bola}</small></button>`;
    return `<div class="ln${won ? ' w' : r ? ' l' : ''}"><span class="ps">${ps(id)}º</span>${who}<span class="gm">${g ? g[s] : ''}</span><span class="pp">${p ? sign(p[s]) : ''}</span></div>`;
  };
  const btn = admin && !adj ? `<button class="btn wide${r ? '' : ' pri'}" data-a="res" data-i="${i}">${r ? 'Editar resultado' : 'Lançar resultado'}</button>` : mj && !admin ? `<button class="btn wide pri" data-a="pjMeu" data-k="${esc(pk)}">Abrir meu jogo</button>` : '';
  return `<article class="mt${r ? '' : ' pend'}" style="--d:${i}"><div class="mh"><span>Jogo ${i + 1}</span><span class="tags">${th}</span></div>${line('a')}${line('b')}${btn}</article>`;
}
function vRound(c, rd) {
  const by = idx(c), nm = id => (by[id] ? by[id].name : '?'), ps = id => rd.order.indexOf(id) + 1;
  const pv = recentPairs(c, rd.n - 1);
  const pend = rd.m.filter(m => !m.r).length, isLast = rd.n === c.rds.length;
  const status = rd.closed ? 'Encerrada' : pend ? `Em andamento · ${rd.m.length - pend} de ${rd.m.length} resultados lançados` : 'Todos os resultados lançados';
  let h = `<div class="rh"><div><h2 class="h2">Rodada ${rd.n}</h2><p class="note">${status}${rd.due ? ' · prazo ' + fmtD(rd.due) : ''}${rd.draw === 0 ? ' · sorteio livre' : rd.draw > 0 ? ' · sorteio até ' + rd.draw + ' posições' : ''}</p></div>`;
  if (admin) h += `<label class="due">Prazo para jogar<input type="date" class="in" data-c="due" value="${esc(rd.due)}"></label>`;
  h += '</div>';
  if (!S.bola && S.bola2 && !rd.closed && pend) h += '<p class="note"><span class="bnv s">bolas novas</span>Os dois jogadores levam um tubo novo; o vencedor fica com o tubo fechado.</p>';
  h += evBox(evOf(c).filter(e => e.r === rd.n - 1), 'Antes desta rodada');
  if (adj) h += `<p class="hint">${adj.pick ? 'Agora toque em quem vai trocar de lugar com ' + esc(nm(adj.pick)) + '.' : 'Toque em um jogador e depois em outro para trocá-los de jogo. Só jogos sem resultado podem ser ajustados.'}</p>`;
  h += `<div class="mts">${rd.m.map((m, i) => vMatch(rd, m, i, nm, ps, pv, c)).join('')}</div>`;
  if (rd.bye) h += `<p class="xtra"><b>Folga:</b> ${adj ? pickBtn(rd.bye, nm) : esc(nm(rd.bye))} (${ps(rd.bye)}º, número ímpar de jogadores) <span class="tag">+5</span></p>`;
  if (rd.off.length) h += `<p class="xtra"><b>Afastados:</b> ${rd.off.map(id => esc(nm(id))).join(', ')} <span class="tag">0</span></p>`;
  if (rd.closed) h += `<div class="acts start"><button class="btn" data-a="rkAt" data-n="${rd.n}">Ver classificação após a rodada ${rd.n}</button></div>`;
  if (admin) {
    const b = [];
    if (!rd.closed) {
      if (pend) b.push(`<button class="btn" data-a="adj">${adj ? 'Concluir ajuste' : 'Ajustar confrontos'}</button>`);
      b.push(`<button class="btn pri" data-a="closeRd"${pend ? ' disabled' : ''}>Fechar rodada e atualizar ranking</button>`);
    } else if (isLast) b.push('<button class="btn" data-a="reopen">Reabrir rodada</button>');
    if (isLast) b.push('<button class="btn ghost danger" data-a="delRd">Excluir rodada</button>');
    h += `<div class="acts start">${b.join('')}</div>`;
    if (!rd.closed && pend) h += `<p class="note">Faltam ${pend} resultado${pend > 1 ? 's' : ''} para fechar. Jogo não disputado: lance W.O., W.O. duplo ou anulado (decisão da comissão).</p>`;
  }
  return h;
}
/* Prazo sugerido, em mês fechado. Se outra série já gerou esta rodada, repete o prazo dela. Senão, é o último dia do mês
   seguinte ao da rodada anterior (prazo até o dia 15 conta como esticado do mês de trás). Na rodada 1, ou se essa data já
   passou, é o último dia deste mês; a partir do dia 20, do mês que vem. */
const fimMes = (a, m) => { const d = new Date(a, m + 1, 0); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
function prazoPad(c) {
  const k = c.rds.length, o = S.cats.map(x => x.rds[k]).find(r => r && r.due);
  if (o) return o.due;
  const p = k ? /^(\d{4})-(\d\d)-(\d\d)$/.exec(c.rds[k - 1].due || '') : null, h = new Date();
  const v = p ? fimMes(+p[1], +p[2] - (+p[3] <= 15 ? 1 : 0)) : '';
  return v && v >= hojeISO() ? v : fimMes(h.getFullYear(), h.getMonth() + (h.getDate() >= 20 ? 1 : 0));
}
function vGen(c) {
  const k = c.rds.length, T = tables(c, k), by = idx(c);
  const order = T[k].order.filter(id => !by[id].out);
  off = off.filter(id => order.includes(id));
  const L = order.filter(id => !off.includes(id)), bye = L.length % 2 ? L[L.length - 1] : null;
  const list = order.map((id, i) => {
    const o = off.includes(id);
    return `<button class="pl${o ? ' off' : ''}" data-a="tog" data-id="${esc(id)}" aria-pressed="${!o}"><span><b>${i + 1}º</b> ${esc(by[id].name)}</span><small>${o ? 'afastado' : id === bye ? 'folga +5' : 'joga'}</small></button>`;
  }).join('');
  const pd = pendFor(S, S.cats.indexOf(c)), over = !k && sizeIssues(S).some(x => x.over);
  return `<h2 class="h2">Gerar a rodada ${k + 1}</h2>${k ? '' : vSizes('Séries fora do tamanho:', over ? ` Com série de cima passando ${sameSize(S) ? 'de ' + sizeTxt(S) : 'do número dela'}, o sorteio da rodada 1 espera: acerte na aba Jogadores (ou mude o número da série, em Ajustes).` : ' Dá para sortear assim, mas o ideal é acertar antes, na aba Jogadores.')}${pd.length ? `<p class="hint">Desafio de entrada marcado: ${pd.map(p => esc(p.name) + ' x último da ' + esc(catShort(catById(p.cat)))).join('; ')}. O sorteio desta série só sai depois do resultado (aba Jogadores, na série do desafio).</p>` : ''}
<p class="note">Ordem pela classificação ${k ? 'após a rodada ' + k : 'inicial'}. Toque em quem comunicou afastamento (lesão, viagem etc.): não joga e não pontua nesta rodada.${bye ? ' Com número ímpar, o último colocado folga e recebe 5 pontos.' : ''}${DRAW ? (k || CARGA ? ` Os confrontos são sorteados entre jogadores a até ${DRAW} posições de distância, sem repetir adversário ${rodAnt('da')}.` : ' Na rodada 1, o sorteio é livre entre todos da série.') : ''}</p>
<div class="pls">${list}</div>
<div class="genbar"><label class="due">Prazo da rodada<input type="date" class="in" id="due" value="${esc(dueNew == null ? prazoPad(c) : dueNew)}"></label><span class="note">${L.length} jogam${bye ? ' · 1 folga' : ''}${off.length ? ' · ' + off.length + ' afastado' + (off.length > 1 ? 's' : '') : ''}</span><button class="btn pri" data-a="gen"${L.length < 2 || pd.length || over ? ' disabled' : ''}>${DRAW ? 'Sortear confrontos' : 'Gerar confrontos'}</button></div>
<p class="note">O prazo já vem no último dia do mês, igual em todas as séries. Dá para trocar aqui ou depois, na própria rodada.</p>`;
}

/* ---------- finais e acesso ---------- */
const catShort = c => String(c ? c.name : '').replace(/^categoria\s+/i, '') || '?';
const catById = id => S.cats.find(c => c.id === id);
const pname = r => { const c = r && catById(r.c), p = c && c.players.find(x => x.id === r.p); return p ? p.name : '?'; };
const seedLbl = r => { if (!r) return ''; const c = catById(r.c); return r.pos + 'º ' + (c && c.esp ? 'Esp' : catShort(c)); };   // 'Esp': o nome inteiro não cabe na coluna da chave
const brTitle = b => (b.k === 'f' ? 'Finals da ' + catShort(catById(b.c[0])) : 'Acesso ' + catShort(catById(b.c[1])) + ' → ' + catShort(catById(b.c[0])));
const PH = { qf: 'Quartas', sf: 'Semifinal', f: 'Final' };
const phName = (ph, i) => ph[0] === 'g' ? 'Grupo ' + (+ph[1] + 1) + ' · jogo ' + (i + 1) : ph === 'qf' ? 'Quartas · jogo ' + (i + 1) : ph === 'sf' ? 'Semifinal ' + (i + 1) : 'Final';
const phKey = (ph, i) => ph[0] === 'g' ? 'g' + ph[1] + 'm' + i : ph === 'qf' ? 'q' + i : ph === 'sf' ? 's' + i : 'f0';
/* melhor de três sets: semifinais e finais. r.sc guarda os sets do ponto de vista de quem venceu: "6-4 3-6 10-8" */
const B3 = ph => ph === 'sf' || ph === 'f';
const setW = (x, y, tb) => {   // quem fechou o set: 1, 2 ou 0 (placar que não fecha). O 3º set é um tie-break de 10 pontos, com 2 de vantagem
  const g = Math.max(x, y), p = Math.min(x, y), n = (g === 6 && p <= 4) || (g === 7 && (p === 5 || p === 6)), t = (g === 10 && p <= 8) || (g > 10 && g - p === 2);
  return (tb ? t : n) ? (x > y ? 1 : 2) : 0;
};
const bo3In = r => {   // resultado gravado -> campos da tela, na ordem a, b
  const o = {}; if (!r || r.t !== 's' || !/ /.test(r.sc || '')) return o;
  r.sc.split(' ').forEach((x, k) => { const v = x.split('-').map(Number); o['a' + k] = r.w === 'a' ? v[0] : v[1]; o['b' + k] = r.w === 'a' ? v[1] : v[0]; });
  return o;
};
function bo3Of(z) {   // campos da tela -> { r } ou { msg }
  const has = k => z['a' + k] != null && z['b' + k] != null, any = k => z['a' + k] != null || z['b' + k] != null, w = [0, 0, 0];
  for (let k = 0; k < 3; k++) { if (has(k)) { w[k] = setW(z['a' + k], z['b' + k], k === 2); if (!w[k]) return { msg: k === 2 ? 'Confira o 3º set: é um tie-break de 10 pontos, com 2 de vantagem.' : `Confira o ${k + 1}º set: esse placar não fecha um set.` }; } }
  if (!has(0) || !has(1)) return { msg: 'Informe os games de cada set.' };
  if (w[0] === w[1] && any(2)) return { msg: 'O jogo terminou em 2 sets: deixe o 3º em branco.' };
  if (w[0] !== w[1] && !has(2)) return { msg: 'Um set para cada: informe o tie-break de 10 pontos.' };
  const v = w[0] === w[1] ? w[0] : w[2], p = v === 1 ? ['a', 'b'] : ['b', 'a'], n = w[0] === w[1] ? 2 : 3;
  return { r: { t: 's', w: p[0], sc: Array.from({ length: n }, (_, k) => z[p[0] + k] + '-' + z[p[1] + k]).join(' ') } };
}
function vBm(b, R, ph, i, bi, live) {
  const m = bracketMatch(R, ph, i), r = m.r, z3 = r && r.t === 's' && / /.test(r.sc) ? bo3In(r) : null, g = z3 || (B3(ph) && r && r.t !== 's') ? null : games(m), tags = [];
  const name = phName(ph, i);
  const ph0 = ph === 'sf' ? 'Q' : 'S', base = ph === 'sf' ? 2 * i : 0;
  if (r && r.t === 'wo') tags.push('W.O.');
  if (r && r.t === 'ab') tags.push('Abandono');
  if (r && r.sc === '9-8') tags.push('Tie-break');
  const bye = m.a !== undefined && m.b !== undefined && (!m.a || !m.b) && (m.a || m.b);
  const line = (s, k) => {
    const ref = m[s], won = r && r.w === s;
    const nm = ref ? esc(pname(ref)) : ref === null ? '<i>sem adversário</i>' : b.fmt === 'atp' && ph === 'sf' ? `<i>${k ? '2º' : '1º'} do Grupo ${(k ? 1 - i : i) + 1}</i>` : `<i>vencedor ${ph0}${base + k + 1}</i>`;
    return `<div class="bl${won || (bye && ref) ? ' w' : r ? ' l' : ''}${z3 ? ' st' : ''}"><span class="sd">${esc(seedLbl(ref))}</span><span class="bn">${nm}</span>${z3 ? `<span class="gm st">${[0, 1, 2].filter(k => z3[s + k] != null).map(k => `<i>${z3[s + k]}</i>`).join('')}</span>` : `<span class="gm">${g ? g[s] : ''}</span>`}</div>`;
  };
  const can = admin && live && m.a && m.b;
  const key = phKey(ph, i);
  return `<div class="bm ${key}${!r && !bye && m.a && m.b ? ' pend' : ''}"><div class="bh2"><span>${name}</span><span class="tags">${tags.map(t => `<span class="tag">${t}</span>`).join('')}${bye ? '<span class="tag">passa direto</span>' : ''}</span></div>${line('a', 0)}${line('b', 1)}${can ? `<button class="btn wide${r ? '' : ' pri'}" data-a="poRes" data-b="${bi}" data-p="${ph}" data-i="${i}">${r ? 'Editar resultado' : 'Lançar resultado'}</button>` : ''}</div>`;
}
function vBracket(b, bi, live) {
  const R = resolveBracket(b), up = catById(b.c[0]), lo = catById(b.c[1]);
  const n = b.seeds.filter(Boolean).length;
  const ko4 = b.fmt === 'ko4', acc2 = ko4 && b.k === 'a', lows = (acc2 ? [b.seeds[1], b.seeds[3]] : b.seeds.slice(4)).filter(Boolean).map(x => x.pos), lowT = lows.length ? `${lows[0]}º ao ${lows[lows.length - 1]}º` : '4 primeiros';
  const nU = acc2 ? [b.seeds[0], b.seeds[2]].filter(Boolean).length : 0;
  const sub = b.k === 'f' ? `Os ${n} primeiros da ${esc(catShort(up))} em mata-mata${ko4 ? ': semifinais (1º x 4º e 2º x 3º) e final' : ''}, em melhor de três sets, com o 3º em tie-break de 10 pontos. Quem vence a final é o campeão.`
    : acc2 ? `${nU === 1 ? 'O último' : 'Os 2 últimos'} da ${esc(catShort(up))} contra o ${lows.map(x => x + 'º').join(' e o ')} da ${esc(catShort(lo))}. Quem vence cada semifinal fica com a vaga na ${esc(catShort(up))}: se o vencedor vem da ${esc(catShort(lo))}, ele sobe e quem perdeu para ele desce. A final entre os dois vencedores define o campeão do acesso. Semifinais e final em melhor de três sets, com o 3º em tie-break de 10 pontos.`
    : `Os 4 últimos da ${esc(catShort(up))} contra o ${lowT} da ${esc(catShort(lo))}. Cada finalista vindo da ${esc(catShort(lo))} sobe e troca de lugar com um dos 4 da ${esc(catShort(up))}: desce quem caiu mais cedo na disputa e, no empate, o pior colocado na temporada. São no máximo 2 trocas.`;
  let out = '';
  if (b.k === 'a') {
    const o = accessOut(b);
    if (o) out += `<p class="outc">${o.sobe.length ? `<b>${o.sobe.length > 1 ? 'Sobem' : 'Sobe'} para a ${esc(catShort(up))}:</b> ${o.sobe.map(x => esc(pname(x))).join(', ')}. <b>${o.desce.length > 1 ? 'Descem' : 'Desce'} para a ${esc(catShort(lo))}:</b> ${o.desce.map(x => esc(pname(x))).join(', ') || 'ninguém'}.` : `<b>Ninguém troca de série:</b> ${acc2 ? 'os vencedores das semifinais' : 'os finalistas'} são da ${esc(catShort(up))}.`}</p>`;
  }
  if (R.champ) out += `<div class="champ"><span>${b.k === 'f' ? CAMP() : CAMP() + ' do acesso'}</span><b>${esc(pname(R.champ))}</b><span>${esc(seedLbl(R.champ))}${R.vice ? ' · vice: ' + esc(pname(R.vice)) : ''}</span></div>`;
  return `<section class="bk"><h3 class="h3">${esc(brTitle(b))}</h3><p class="note">${sub}</p><div class="brk${ko4 ? ' ko4' : ''}">${ko4 ? '' : `<p class="ph q">Quartas de final</p>${[0, 1, 2, 3].map(i => vBm(b, R, 'qf', i, bi, live)).join('')}`}<p class="ph s">Semifinais</p>${[0, 1].map(i => vBm(b, R, 'sf', i, bi, live)).join('')}<p class="ph f">Final</p>${vBm(b, R, 'f', 0, bi, live)}</div>${out}</section>`;
}
function vAtp(b, bi, live) {
  const R = resolveBracket(b), up = catById(b.c[0]), all = R.groups.every(g => g.done);
  const grp = (g, gi) => {
    const rows = g.table.map((t, k) => `<tr class="${all && k < 2 ? 'cl' : ''}"><td class="r">${k + 1}</td><td>${esc(pname(t.ref))} <small>${esc(seedLbl(t.ref))}</small></td><td class="r">${t.v}-${t.d}</td><td class="r">${t.gw - t.gl > 0 ? '+' : ''}${t.gw - t.gl}</td></tr>`).join('');
    return `<div class="grp"><h4 class="gh">Grupo ${gi + 1}</h4><table class="gt"><thead><tr><th class="r">#</th><th>Jogador</th><th class="r">V-D</th><th class="r">Games</th></tr></thead><tbody>${rows}</tbody></table><div class="gms">${g.matches.map((m, i) => (m.a && m.b ? vBm(b, R, 'g' + gi, i, bi, live) : '')).join('')}</div></div>`;
  };
  const sub = `Os 8 primeiros da ${esc(catShort(up))}, no formato ATP: dois grupos de 4, com o 1º e o 2º em grupos diferentes e 3º/4º, 5º/6º e 7º/8º sorteados um para cada grupo. Todos jogam contra todos dentro do grupo, em set profissional; os 2 primeiros de cada grupo vão às semifinais cruzadas. Semifinais e final em melhor de três sets, com o 3º em tie-break de 10 pontos.`;
  const champ = R.champ ? `<div class="champ"><span>${CAMP()}</span><b>${esc(pname(R.champ))}</b><span>${esc(seedLbl(R.champ))}${R.vice ? ' · vice: ' + esc(pname(R.vice)) : ''}</span></div>` : '';
  return `<section class="bk"><h3 class="h3">${esc(brTitle(b))}</h3><p class="note">${sub}</p><div class="grps">${R.groups.map(grp).join('')}</div><div class="brk atp"><p class="ph s">Semifinais</p>${[0, 1].map(i => vBm(b, R, 'sf', i, bi, live)).join('')}<p class="ph f">Final</p>${vBm(b, R, 'f', 0, bi, live)}</div>${champ}</section>`;
}
const FEM = () => /fem/i.test(S.name || '');   // barragem feminina: campeã, jogadoras
const CAMP = () => (FEM() ? 'Campeã' : 'Campeão');
const pnameIn = (cats, ref) => { const c = ref && cats.find(x => x.id === ref.c), p = c && c.players.find(x => x.id === ref.p); return p ? p.name : '?'; };
function vNext() {
  if (!S.po || !admin) return '';
  if (!seasonDone(S)) return '<p class="note sp">Quando as finais e o acesso terminarem, aparece aqui o botão para começar a próxima temporada.</p>';
  const pl = planNext(S), by = {}; S.cats.forEach(c => c.players.forEach(p => { by[p.id] = p.name; }));
  const mv = pl.moves.map(m => `${esc(by[m.p])} (${esc(catShort(S.cats[m.from]))}&nbsp;→&nbsp;${esc(catShort(S.cats[m.to]))})`);
  const e = a => (a.length > 1 ? a.slice(0, -1).join(', ') + ' e ' + a[a.length - 1] : a.join(''));
  return `<section class="nxt"><h3 class="h3">Próxima temporada</h3><p>As finais e o acesso terminaram. A próxima temporada${esc(DVN() ? ' da ' + S.name : '')} começa com ${e(S.cats.map((c, ci) => `${pl.lists[ci].length} na ${esc(catShort(c))}`))}. ${mv.length ? 'Mudam de série: ' + e(mv) + '.' : 'Ninguém muda de série.'}</p>
<p class="note">Todos voltam a 0 ponto e esta temporada vai para o histórico, aqui embaixo. Quem saiu da temporada não segue; novatos entram pela inscrição. Antes da rodada 1, vocês revisam as séries na aba Jogadores.</p>
<div class="acts start"><button class="btn pri" data-a="nextGo">Começar a próxima temporada</button></div></section>`;
}
function vHist() {
  const H = S.hist || []; if (!H.length) return '';
  return `<section class="hst"><h3 class="h3">Temporadas anteriores</h3>${H.slice().reverse().map(h => {
    const nm = ref => esc(pnameIn(h.cats, ref)), cs = id => { const c = h.cats.find(x => x.id === id); return c ? esc(catShort(c)) : '?'; };
    const li = (h.po ? h.po.br : []).map(b => {
      const R = resolveBracket(b);
      if (b.k === 'f') return R.champ ? `<li><b>${CAMP()} da ${cs(b.c[0])}:</b> ${nm(R.champ)}${R.vice ? ' · vice: ' + nm(R.vice) : ''}</li>` : '';
      const o = accessOut(b) || { sobe: [], desce: [] }, sobe = o.sobe, desce = o.desce;
      return `<li><b>Acesso ${cs(b.c[1])} → ${cs(b.c[0])}:</b> ${sobe.length ? 'subiram ' + sobe.map(nm).join(', ') : 'ninguém subiu'}${desce.length ? '; desceram ' + desce.map(nm).join(', ') : ''}.</li>`;
    }).join('');
    return `<div class="hs"><p><b>${esc(h.label || 'Temporada')}</b>${h.at ? ' · encerrada em ' + esc(new Date(h.at).toLocaleDateString('pt-BR')) : ''}</p>${li ? `<ul>${li}</ul>` : ''}</div>`;
  }).join('')}</section>`;
}
function vFinals() {
  const live = !!S.po, B = live ? S.po.br : buildBrackets(S);
  let h = '<h2 class="h2">Finais e acesso</h2>';
  if (!B.length) return h + '<p class="note">As chaves aparecem quando as categorias tiverem jogadores cadastrados.</p>' + vHist();
  h += live ? `<p class="note">Chaves geradas em ${esc(when(S.po.at))}, com a classificação final da temporada regular.</p>`
    : '<p class="note">Projeção pela classificação atual. As chaves valem quando a organização gerar as finais, ao fim da temporada regular.</p>';
  if (admin) h += `<div class="acts start">${live ? '<button class="btn ghost danger" data-a="poDel">Excluir finais</button>' : '<button class="btn pri" data-a="poGen">Gerar finais com a classificação atual</button>'}</div>`;
  return h + B.map((b, bi) => (b.fmt === 'atp' ? vAtp(b, bi, live) : vBracket(b, bi, live))).join('') + vNext() + vHist();
}
function mPo() {
  const b = S.po.br[modal.bi], R = resolveBracket(b), m = bracketMatch(R, modal.ph, modal.i), f = modal.f;
  const name = phName(modal.ph, modal.i);
  const TY = [['s', 'Placar'], ['wo', 'W.O.'], ['ab', 'Abandono']];
  const b3 = B3(modal.ph) && f.t === 's', q3 = b3 ? bo3Of(f.z = f.z || {}) : null, r = b3 ? q3.r : resOf(f);
  const sel = (p, k) => `<select class="in" data-c="poz" data-k="${p}${k}" aria-label="${esc(pname(m[p]))}, ${k + 1}º set"><option value="">–</option>${Array.from({ length: k === 2 ? 31 : 8 }, (_, n) => `<option${f.z[p + k] === n ? ' selected' : ''}>${n}</option>`).join('')}</select>`;
  return `<h2 class="h2">${esc(brTitle(b))} · ${name}</h2>
<p class="note">${B3(modal.ph) ? 'Melhor de três sets, com o 3º em tie-break de 10 pontos.' : 'Set profissional de 8 games.'}</p>
<div class="seg" role="group" aria-label="Tipo de resultado">${TY.map(([k, l]) => `<button class="${f.t === k ? 'on' : ''}" data-a="ft" data-v="${k}" aria-pressed="${f.t === k}">${l}</button>`).join('')}</div>
${b3 ? '' : `<p class="lb">${f.t === 'wo' ? 'Quem compareceu? (vence por W.O.)' : f.t === 'ab' ? 'Quem venceu? (o outro abandonou)' : 'Quem venceu?'}</p>
<div class="two">${['a', 'b'].map(s => `<button class="opt${f.w === s ? ' on' : ''}" data-a="fw" data-v="${s}" aria-pressed="${f.w === s}">${esc(pname(m[s]))}<small>${esc(seedLbl(m[s]))}</small></button>`).join('')}</div>`}
${b3 ? `<div class="s3"><b></b><span>1º set</span><span>2º set</span><span>3º (10 pts)</span>${['a', 'b'].map(p => `<b>${esc(pname(m[p]))}</b>${[0, 1, 2].map(k => sel(p, k)).join('')}`).join('')}</div><p class="note">Games de cada um em cada set. Se ficar um set para cada, lance no 3º os pontos do tie-break (10-8, por exemplo).</p>` : f.t === 's' ? `<p class="lb">Placar: games do vencedor x do perdedor</p><div class="scs">${SCORES.map(x => `<button class="sc${f.sc === x ? ' on' : ''}" data-a="fs" data-v="${x}" aria-pressed="${f.sc === x}">${x}${x === '9-8' ? '<small>tie-break</small>' : ''}</button>`).join('')}</div>` : ''}
<div class="pv" aria-live="polite">${r ? `Vencedor: <b>${esc(pname(m[r.w]))}</b>${b3 ? `<span>${r.sc.replace(/ /g, ', ')}</span>` : ''}` : b3 ? q3.msg : f.t === 's' ? 'Escolha o vencedor e o placar.' : 'Escolha o vencedor.'}</div>
<div class="acts">${m.r ? '<button class="btn ghost danger" data-a="poclr">Apagar resultado</button>' : ''}<button class="btn ghost" data-a="close">Cancelar</button><button class="btn pri" data-a="posave"${r ? '' : ' disabled'}>Salvar</button></div>`;
}

/* ---------- jogadores e ajustes (organizador) ---------- */
const nJog = x => x + (x === 1 ? ' jogador' : ' jogadores');
/* aba pública Inscritos: quem confirmou a inscrição e ainda não foi colocado numa série */
function vInscritos() {
  const h = `<h2 class="h2">Inscritos${esc(DVN())}</h2>`, m = minha(), ok = minhaOk();
  const eu1 = !m ? '' : ok ? `<p class="okk">✓ Inscrição realizada: ${esc(m.nome)}</p>`
    : `<p class="hint">Falta confirmar a inscrição de ${esc(m.nome)}: abra o e-mail que mandamos e toque em Confirmar inscrição. Se não achar, olhe no spam. Depois de confirmar, volte aqui.</p>`;
  if (!IPUB) return h + eu1 + '<p class="note">Carregando a lista…</p>';
  const dentro = new Set(); S.cats.forEach(c => c.players.forEach(p => { if (!p.out) dentro.add(normName(p.name)); }));
  const L = pubMine().filter(r => !dentro.has(normName(r.nome))), nm = m ? normName(m.nome) : '';
  const rows = L.map((r, i) => `<div class="pr"><span class="pdn"><b>${i + 1}. ${esc(r.nome)}</b>${nm && normName(r.nome) === nm ? '<small>você</small>' : ''}</span><span class="ctl"><i class="ist ist-ok">inscrição confirmada</i></span></div>`).join('');
  return `${h}${eu1}
<p class="note">${L.length ? (L.length === 1 ? '1 inscrição confirmada' : L.length + ' inscrições confirmadas') + ', por ordem de confirmação. ' : ''}Quem aparece aqui fez a inscrição e confirmou pelo e-mail. As séries ainda não estão definidas: depois das inscrições, a organização faz a análise técnica dos inscritos e define a série de cada um, antes da rodada 1. A série pedida na ficha é uma indicação.</p>
<div class="plist">${rows || `<p class="note">${pubMine().length ? 'Os inscritos confirmados já estão nas séries: veja a aba Ranking.' : 'Ninguém confirmou a inscrição ainda.'}</p>`}</div>
${iscOn() ? `<div class="acts start"><button class="btn${m ? '' : ' pri'}" data-a="iscOpen">${m ? 'Fazer outra inscrição' : 'Quero participar'}</button></div>` : ''}`;
}
/* simulação de teste do organizador: roda a temporada numa cópia, com resultados sorteados; nada é gravado nem publicado */
const vSimBtn = () => G.demo || MODE === 'claude' ? '' : `<div class="iscb simb"><h3 class="h3">Simulação de teste${esc(DVN())}</h3>
<p class="note">Roda a temporada inteira com os jogadores cadastrados nas séries, com resultados sorteados pelo computador: rodadas, ranking, finais e acesso. Serve para conferir se está tudo certo antes de começar. Nada é publicado nem gravado: ao sair, tudo volta como estava.</p>
<div class="acts start"><button class="btn" data-a="simStart">Simular a temporada com estes jogadores</button></div></div>`;
function vIsc() {
  if (!INS) return '';
  const h = `<h3 class="h3">Inscrições pelo site${esc(DVN())}</h3>`;
  if (!ISC) return `<div class="iscb">${h}<p class="note">Carregando as inscrições…</p></div>`;
  const mine = ISC.filter(iscMine), pl = planInsc(S, mine), wait = mine.filter(r => !r.conf).length, dup = pl.skip.dup.length;
  const parts = [`<b>${pl.total} ${pl.total === 1 ? 'confirmada' : 'confirmadas'} para importar</b>`];
  if (wait) parts.push(`${wait} esperando a confirmação do e-mail`);
  if (dup) parts.push(`${dup} já ${dup === 1 ? 'está' : 'estão'} na barragem`);
  const txt = mine.length ? parts.join(' · ') : `Nenhuma inscrição ainda.${iscOn() ? ' O botão Quero participar fica no topo da página.' : ''}`;
  return `<div class="iscb">${h}<p>${txt}</p>${G.insc === false ? '<p class="note">Inscrições fechadas: o botão Quero participar está escondido (Ajustes).</p>' : ''}
<div class="acts start"><button class="btn${pl.total ? ' pri' : ''}" data-a="iscList">${pl.total ? `Ver e importar (${pl.total})` : 'Ver inscrições'}</button></div></div>`;
}
/* séries de cima fora do tamanho antes da rodada 1 */
/* Ajustes: criar a Categoria Especial, escolher 8, 10 ou 12 jogadores na primeira temporada, ou desfazer */
function vEspCfg() {
  const e = espOf(S), pre = !S.po && S.cats.every(c => !c.rds.length);
  if (!e) return pre ? `<h3 class="h3">Categoria Especial</h3>
<p class="note">Fica acima da ${esc(catShort(S.cats[0]))}, com 8 a 12 jogadores na primeira temporada (8, 10 ou 12), escolhidos pela comissão. A cada temporada sobem os 2 primeiros da ${esc(catShort(S.cats[0]))}, até ela ter ${ESP_MAX}; daí em diante sobe 1 e desce 1. Com menos de ${ESP_MIN} inscritos, ela não existe na temporada.</p>
<div class="acts start"><button class="btn" data-a="espAdd">Criar a Categoria Especial</button></div>` : '';
  const n = nAct(e);
  return `<h3 class="h3">Categoria Especial</h3>
<p class="note">${esc(e.name)}: ${n} ${n === 1 ? 'jogador' : 'jogadores'}. ${pre ? `Com menos de ${ESP_MIN} inscritos ela não existe na temporada: nesse caso, exclua a categoria na lista acima e os jogadores dela passam para a ${S.cats[1] ? esc(catShort(S.cats[1])) : 'série de baixo'}.` : 'O tamanho dela muda só no fim da temporada.'}</p>
${pre ? `<div class="form one"><label>Jogadores nesta temporada<select class="in" data-c="espsz">${[8, 10, 12, 14, 16].filter(v => v <= 12 || v === +e.size).map(v => `<option value="${v}"${+e.size === v ? ' selected' : ''}>${v}</option>`).join('')}</select></label></div>` : ''}`;
}
function vSizes(pre, post) {
  const iss = sizeIssues(S); if (!iss.length) return '';
  return `<p class="hint">${pre} ${iss.map(x => `a ${esc(S.cats[x.ci].name)} está com ${x.n} ${x.n === 1 ? 'jogador' : 'jogadores'} (${x.esp ? 'precisa ter ' + x.sz : (x.over ? 'passou de ' : 'precisa de ') + x.sz})`).join('; ')}.${post}</p>`;
}
function vPlayers(c) {
  const started = c.rds.length > 0, init = c.players.filter(p => !p.since);
  const free = S.cats.filter(x => x === c || !x.rds.length);   // séries que ainda não começaram: dá para trocar o jogador de série
  const ser = p => !started && free.length > 1 ? `<select class="in sel" data-c="ser" data-id="${esc(p.id)}" aria-label="Série de ${esc(p.name)}">${free.map(x => `<option value="${esc(x.id)}"${x === c ? ' selected' : ''}>Série ${esc(catShort(x))}</option>`).join('')}</select>` : '';
  const rows = c.players.map((p, i) => {
    const pid = esc(p.id);
    const ctl = !started
      ? `<span class="ip">${init.indexOf(p) + 1}º</span>${S.carga ? `<input class="in" style="width:4.6em;flex:0 0 auto;text-align:right" type="number" inputmode="numeric" step="1" data-c="pini" data-id="${pid}" value="${p.ini != null ? esc(p.ini) : ''}" placeholder="0" aria-label="Pontuação inicial de ${esc(p.name)}" title="Pontuação inicial">` : ''}${ser(p)}<button class="ic" data-a="up" data-id="${pid}" aria-label="Subir"${i ? '' : ' disabled'}>↑</button><button class="ic" data-a="dn" data-id="${pid}" aria-label="Descer"${i < c.players.length - 1 ? '' : ' disabled'}>↓</button><button class="ic" data-a="del" data-id="${pid}" aria-label="Remover">✕</button>`
      : p.mv ? `<span class="ip">${S.cats.indexOf(catById(p.mv)) > S.cats.indexOf(c) ? 'desceu para a ' : 'subiu para a '}${esc(catShort(catById(p.mv)))}</span>`
      : `${p.since ? `<span class="ip">${p.via === 'desafio' ? 'entrou por desafio' : p.via === 'desceu' ? 'veio da ' + esc(catShort(catById(p.from))) : p.via === 'perdeu' ? 'perdeu o desafio na ' + esc(catShort(catById(p.from))) : p.via === 'subiu' ? 'subiu da ' + esc(catShort(catById(p.from))) : 'entrou'} após a R${p.since}</span>` : ''}<button class="tg${p.out ? ' out' : ''}" data-a="out" data-id="${pid}" aria-pressed="${!p.out}">${p.out ? 'Fora da temporada' : 'Ativo'}</button>`;
    return `<div class="pr">${started ? '' : `<span class="ix">${i + 1}º</span>`}<input class="in" data-c="ren" data-id="${pid}" value="${esc(p.name)}" aria-label="Nome do jogador"><span class="ctl">${ctl}</span></div>`;
  }).join('');
  return `<h2 class="h2">Jogadores · ${esc(c.name)}</h2>
<p class="note">${started ? 'A temporada já começou e o ranking inicial está travado. Novos jogadores entram com a pontuação do último colocado e jogam a partir da próxima rodada gerada. Quem sai da temporada fica fora do ranking e dos confrontos.' + (fixedCat(S, S.cats.indexOf(c)) ? ` Esta série tem sempre ${catSize(S, S.cats.indexOf(c))} jogadores: novatos entram pelo desafio de entrada, e quem sai é substituído pelo 1º da série de baixo.` : '') : (S.carga ? 'Largada com pontos: cada jogador começa com a pontuação inicial do campo ao lado do nome (vazio vale 0), e o ranking inicial segue esses pontos. A ordem da lista desempata pontos iguais' + (DRAW ? ', e a rodada 1 já é sorteada pela faixa de posições. ' : '. ') : (DRAW ? 'A ordem da lista é o ranking inicial: ela desempata pontos iguais (a rodada 1 é sorteada entre todos da série). ' : 'A ordem da lista é o ranking inicial: ela define os confrontos da rodada 1 e desempata pontos iguais. ') + 'Todos começam com 0 ponto. ') + 'As setas ajustam a ordem' + (free.length > 1 ? ' e o seletor de série passa o jogador para outra série' : '') + '.'}</p>
${started ? '' : vSizes('Antes de sortear a rodada 1, acerte as séries:', ' Use o seletor de série ao lado de cada nome.')}${vIsc()}${vAcesso()}${vSimBtn()}
<div class="plist">${rows || '<p class="note">Nenhum jogador cadastrado.</p>'}</div>
<h3 class="h3">Adicionar jogadores</h3>
<textarea class="in" id="addn" placeholder="Um nome por linha${started ? '' : ', na ordem do ranking inicial'}"></textarea>
<div class="acts start"><button class="btn pri" data-a="add">Adicionar</button><button class="btn" data-a="insOpen">Importar inscrições da planilha</button></div>${vChallenge(c)}`;
}
function vChallenge(c) {
  const ci = S.cats.indexOf(c), lo = S.cats[ci + 1];
  let h = `<h3 class="h3">Desafio de entrada de novato</h3>`;
  if (!lo) return h + `<p class="note">A série ${esc(catShort(c))} é a última: o novato entra nela pela regra geral, com a pontuação do último colocado (use Adicionar jogadores).</p>`;
  h += `<p class="note">O novato desafia o último da ${esc(catShort(c))}. Se vencer, entra na ${esc(catShort(c))} com os pontos do desafiado, e o desafiado desce para a ${esc(catShort(lo))} em 1º, com a pontuação do líder de lá mais 1 ponto. Se perder, o novato entra na ${esc(catShort(lo))} em último, com a pontuação do último colocado de lá.${fixedCat(S, ci + 1) ? ` Como a ${esc(catShort(lo))} tem sempre ${catSize(S, ci + 1)} jogadores, nos dois casos o último dela desce para a ${esc(catShort(S.cats[ci + 2]))} em 1º, com a pontuação do líder de lá mais 1 ponto.` : ''} O jogo não conta como vitória nem derrota.</p>`;
  const why = canChallenge(S, ci), pend = (S.pend || []).filter(p => p.cat === c.id);
  if (pend.length) h += `<div class="plist">${pend.map(p => `<div class="pr"><span class="pdn"><b>${esc(p.name)}</b> x último da ${esc(catShort(c))}<small>desafio marcado${p.at ? ' em ' + esc(new Date(p.at).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })) : ''}</small></span><span class="ctl"><button class="btn pri" data-a="pdWin" data-id="${esc(p.id)}"${why ? ' disabled' : ''}>Venceu</button><button class="btn" data-a="pdLose" data-id="${esc(p.id)}"${why ? ' disabled' : ''}>Perdeu</button><button class="ic" data-a="pdDel" data-id="${esc(p.id)}" aria-label="Cancelar desafio">✕</button></span></div>`).join('')}</div>`;
  let last = null, act_ = [], T = null, K = 0;
  if (!why) { const by = idx(c); K = closedCount(c); T = tables(c, K); act_ = T[K].order.filter(id => !by[id].out); last = act_[act_.length - 1]; }
  return h + `<div class="row"><input class="in" id="novato" placeholder="Nome do novato" autocomplete="off"></div>
${why ? `<p class="hint">${esc(why)} Dá para marcar o desafio agora e lançar o resultado depois.</p>` : `<p class="xtra">Desafiado: <b>${esc(idx(c)[last].name)}</b> (${act_.length}º, ${T[K].pts[last]} pontos)</p>`}
<div class="acts start"><button class="btn${why ? ' pri' : ''}" data-a="desMark">Marcar desafio</button>${why ? '' : '<button class="btn pri" data-a="desWin">Novato venceu</button><button class="btn" data-a="desLose">Novato perdeu</button>'}</div>
<p class="note">Com o desafio marcado, o sorteio da próxima rodada da ${esc(catShort(c))} e das séries de baixo fica travado até o resultado.</p>`;
}
function vCfg() {
  const cats = S.cats.map((x, i) => `<div class="pr"><input class="in" data-c="cren" data-i="${i}" value="${esc(x.name)}" aria-label="Nome da categoria"><span class="ctl"><span class="ip">${x.esp ? 'especial · ' : ''}${x.players.length} jog. · ${x.rds.length} rod.</span><button class="ic" data-a="delcat" data-i="${i}" aria-label="Excluir categoria"${S.cats.length > 1 ? '' : ' disabled'}>✕</button></span></div>`).join('');
  const canDl = MODE === 'web' || DL, g = store.get(GHK), ok = g && g.token;
  const pubTxt = MODE === 'claude' ? 'Suas alterações ficam pendentes até você tocar em Publicar na barra de baixo.'
    : API ? `Ao tocar em Publicar, a nova versão vai para o site pelo servidor da barragem. Você entrou como ${esc(eu ? eu.email : '')} (${eu && eu.papel === 'admin' ? 'administrador' : 'gestor'}).`
    : ok ? `Ao tocar em Publicar, a nova versão vai para o GitHub (${esc(g.repo)}, arquivo ${esc(g.path)}). O token está salvo só neste aparelho.`
    : 'Para publicar direto daqui, configure o repositório do GitHub e um token, uma vez por aparelho. Sem isso, baixe o arquivo e envie para a hospedagem.';
  const ghBtns = MODE === 'web' && !API ? `<button class="btn${ok ? '' : ' pri'}" data-a="ghcfg">${ok ? 'Trocar repositório ou token' : 'Configurar publicação no GitHub'}</button>${ok ? '<button class="btn ghost danger" data-a="ghforget">Esquecer token</button>' : ''}` : '';
  return `<h2 class="h2">Site</h2>
<div class="form"><label>Título<input class="in" data-c="title" value="${esc(G.title)}"></label><label>Subtítulo<input class="in" data-c="sub" value="${esc(G.sub)}"></label><label>E-mail de contato<input class="in" type="email" inputmode="email" data-c="contato" value="${esc(G.contato || '')}" placeholder="barragem@exemplo.com" autocapitalize="off" spellcheck="false"></label></div>
<p class="note">O e-mail de contato aparece no rodapé e no aviso de privacidade: é por ele que os inscritos pedem para ver, corrigir ou apagar os dados.</p>
<h3 class="h3">Inscrições</h3>
<label class="tgl"><input type="checkbox" data-c="insc"${inscAberta() ? ' checked' : ''}> Inscrições abertas: mostra o botão “Quero participar” no topo da página</label>
<p class="note">${MODE === 'claude' ? 'Na prévia, as inscrições ficam só no aparelho de quem testa e o e-mail de confirmação aparece na própria tela.' : INS ? 'O botão só aparece no site depois de você marcar esta caixa e publicar. A pessoa preenche nome completo, quadra, lote, série, WhatsApp e e-mail e confirma pelo link que chega no e-mail. Os confirmados aparecem na aba Jogadores, em Inscrições pelo site.' : 'O formulário de inscrição passa a funcionar quando o servidor da barragem estiver no ar. Até lá, dá para importar uma lista colada de uma planilha, na aba Jogadores.'}</p>
<h2 class="h2 sp">${G.divs.length > 1 ? 'Barragem ' + esc(S.name) : 'Temporada'}</h2>
${G.divs.length > 1 ? `<p class="note">Cada barragem tem as próprias regras, séries e rodadas. Troque de barragem no topo da página.</p>
<label class="tgl"><input type="checkbox" data-c="divon"${S.oculta ? '' : ' checked'}> Mostrar esta barragem no site</label>
<p class="note">Desligada, ela some do topo da página e da ficha de inscrição para o público. A organização continua vendo e pode preparar tudo antes de ligar.</p>` : ''}
<div class="form">${G.divs.length > 1 ? `<label>Nome desta barragem<input class="in" data-c="dname" value="${esc(S.name)}"></label>` : ''}<label>Rodadas na temporada<input class="in" type="number" inputmode="numeric" min="1" max="40" data-c="total" value="${S.total}"></label><label>Pontos por vitória<input class="in" type="number" inputmode="numeric" min="1" max="100" data-c="win" value="${WIN}"></label><label>Rodadas sem repetir confronto<input class="in" type="number" inputmode="numeric" min="1" max="9" data-c="nrod" value="${NROD}"></label><label>Sorteio: até quantas posições de distância<input class="in" type="number" inputmode="numeric" min="0" max="30" data-c="draw" value="${DRAW}"></label>${S.cats.map((c, i) => c.esp || i === S.cats.length - 1 ? '' : `<label>Jogadores na série ${esc(catShort(c))}<input class="in" type="number" inputmode="numeric" min="0" max="60" data-c="csz" data-id="${esc(c.id)}" value="${catSize(S, i)}"></label>`).join('')}${S.cats.every(c => !c.rds.length) ? `<label>Faixa divulgada nas regras: mínimo<input class="in" type="number" inputmode="numeric" min="0" max="60" data-c="smin" value="${+S.smin || ''}" placeholder="vazio = sem faixa"></label><label>Faixa divulgada nas regras: máximo<input class="in" type="number" inputmode="numeric" min="0" max="60" data-c="smax" value="${+S.smax || ''}" placeholder="vazio = sem faixa"></label>` : ''}</div>
<p class="note">Sorteio: na rodada 1, o sorteio é livre entre todos da série; da rodada 2 em diante, cada jogador é sorteado contra alguém a até esse número de posições. Com 0, não há sorteio: 1º x 2º, 3º x 4º…</p>
<p class="note">Rodadas sem repetir confronto: com ${NROD}, quem se enfrentou na rodada 1 só pode se enfrentar de novo a partir da rodada ${NROD + 2}. Mudar este número só muda os próximos sorteios.</p>
<p class="note">Jogadores em cada série: a série fica sempre com o número dela. Quando alguém entra numa série cheia, o último dela desce para a de baixo em 1º; quando alguém sai, o 1º da de baixo sobe para a vaga. A ${esc(catShort(S.cats[S.cats.length - 1]))}, a última série, não tem campo: recebe a diferença. Com 0, a série não tem limite.</p>${S.cats.every(c => !c.rds.length) ? '<p class="note">As regras dizem que as séries foram previstas com 20 jogadores e que a comissão pode ajustar o número. Faixa divulgada nas regras: enquanto a comissão não fecha o número, preencha o mínimo e o máximo (por exemplo 24 e 30) e a aba Regras passa a dizer “para esta temporada, a previsão é de 24 a 30 jogadores por série”. O sorteio da rodada 1 continua exigindo o número exato dos campos Jogadores na série: acerte esses campos quando a comissão decidir. Depois da rodada 1, as regras mostram o número exato.</p>' : ''}
<label class="tgl"><input type="checkbox" data-c="carga"${S.carga ? ' checked' : ''}${S.cats.some(c => c.rds.length) ? ' disabled' : ''}> Largada com pontos (carga inicial)</label>
<p class="note">Para a barragem que começa a temporada com uma classificação pronta. Ligada: cada jogador pode ter uma pontuação inicial (aba Jogadores, ou colunas Ordem, Nome e Pontos na importação da planilha) e a rodada 1 já é sorteada pela faixa de posições, como as seguintes. Desligada: todos começam com 0 e a rodada 1 é sorteio livre. Só dá para mudar antes da rodada 1, e desligar apaga as pontuações iniciais desta barragem. Vale para esta temporada; a seguinte volta ao padrão.</p>
${API ? `<label class="tgl"><input type="checkbox" data-c="pj"${S.pj ? ' checked' : ''}> Lançamento pelo jogador (área do jogador)</label>
<p class="note">Ligado: cada jogador entra com o e-mail da inscrição e um código e lança o placar do próprio jogo; o adversário confirma e a organização dá a aprovação final, na aba Rodadas. Desligado: tudo continua como antes, só a organização lança resultados. O ajuste nasce desligado e só vale depois de publicar. Quem consegue entrar aparece na aba Jogadores, em Acesso à área do jogador.</p>` : ''}
<label class="tgl"><input type="checkbox" data-c="bola"${S.bola ? ' checked' : ''}> Bolas novas por conta do desafiante</label>
<p class="note">Ligado: nos jogos das rodadas que ainda não têm resultado, aparece “leva as bolas novas” ao lado do desafiante, e a aba Regras ganha a regra das bolas. Desligado: o site não fala de bolas. Não aparece no Finals nem na disputa de acesso. O ajuste nasce desligado e só vale depois de publicar.</p>
<label class="tgl"><input type="checkbox" data-c="bola2"${S.bola2 ? ' checked' : ''}> Bolas novas: os dois levam e o vencedor fica com o tubo fechado</label>
<p class="note">Ligado: a aba Regras ganha essa regra das bolas, e a rodada aberta e o “Meu jogo” lembram os jogadores. Não vale para o Finals nem para a disputa de acesso. Só uma das duas regras de bolas fica ligada por vez: marcar uma desmarca a outra. O ajuste nasce desligado e só vale depois de publicar.</p>
<h3 class="h3">Categorias</h3>
<div class="plist">${cats}</div>
<div class="row"><input class="in" id="newcat" placeholder="Nome da nova categoria"><button class="btn" data-a="addcat">Adicionar categoria</button></div>
${vEspCfg()}
<h3 class="h3">Publicação e cópias</h3>
<p class="note">${pubTxt}</p>
<div class="acts start">${ghBtns}${canDl ? '<button class="btn" data-a="dlhtml">Baixar cópia (HTML)</button>' : ''}<button class="btn" data-a="cpjson">Copiar dados (JSON)</button>${soAdm() ? '<button class="btn" data-a="imp">Importar dados</button>' : ''}</div>${soAdm() ? '' : '<p class="note">Importar dados e apagar tudo são operações só dos administradores.</p>'}
${soAdm() ? `<h3 class="h3">Recomeçar</h3>
<div class="acts start"><button class="btn ghost danger" data-a="wipe">Apagar tudo e começar do zero</button></div>` : ''}`;
}

/* ---------- regras em detalhe ---------- */
let calc = { w: 'b', t: 's', sc: '8-2' };
/* regras de bolas: cada ajuste guarda o dia em que foi ligado (AAAA-MM-DD). A data fica só nos dados e no Histórico; não aparece nas Regras */
/* segunda regra de bolas (d.bola2): os dois levam e o vencedor fica com o tubo fechado. Só uma das duas vale; se as duas vierem marcadas, vale a do desafiante */
const hojeISO = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const RS = [['partidas', 'Partidas'], ['largada', 'Largada'], ['confrontos', 'Confrontos'], ['pontos', 'Pontos'], ['classificacao', 'Classificação'], ['series', 'Séries'], ['especial', 'Especial'], ['novatos', 'Novatos'], ['condutas', 'Condutas'], ['finais', 'Finais'], ['simulacao', 'Simulação', 1], ['decisoes', 'A confirmar', 1]];
function vCalc() {
  const r = calc.t === 's' ? { t: 's', w: calc.w, sc: calc.sc } : calc.t === 'wo2' ? { t: 'wo2' } : { t: calc.t, w: calc.w };
  const p = ptsOf({ a: 'a', b: 'b', r }), seg = (k, v, l) => `<button class="${calc[k] === v ? 'on' : ''}" data-a="calc" data-k="${k}" data-v="${v}" aria-pressed="${calc[k] === v}">${l}</button>`;
  let why = '';
  if (calc.t === 's') { const y = +calc.sc.split('-')[1], parts = [String(WIN)]; if (y <= 2) parts.push('3 do elástico'); if (calc.w === 'b') parts.push('3 da zebra'); why = 'Vencedor: ' + (parts.length > 1 ? parts.join(' + ') + ' = ' + p[calc.w] : WIN) + '.'; }
  else if (calc.t === 'wo') why = `W.O. vale ${WIN} sem bônus; quem faltou perde 10.`;
  else if (calc.t === 'ab') why = `Abandono vale ${WIN} sem bônus; quem abandonou fica com 0.`;
  else why = 'Ninguém compareceu: −5 para cada.';
  return `<div class="calc"><p class="lb">Calculadora de pontos</p>
<div class="seg" role="group" aria-label="Como terminou">${seg('t', 's', 'Placar')}${seg('t', 'wo', 'W.O.')}${seg('t', 'ab', 'Abandono')}${seg('t', 'wo2', 'W.O. duplo')}</div>
${calc.t === 'wo2' ? '' : `<div class="seg" role="group" aria-label="Quem venceu">${seg('w', 'a', 'Venceu o desafiado')}${seg('w', 'b', 'Venceu o desafiante')}</div>`}
${calc.t === 's' ? `<div class="scs">${SCORES.map(x => `<button class="sc${calc.sc === x ? ' on' : ''}" data-a="calc" data-k="sc" data-v="${x}" aria-pressed="${calc.sc === x}">${x}</button>`).join('')}</div>` : ''}
<div class="pv"><span>Desafiado <b>${sign(p.a)}</b></span><span>Desafiante <b>${sign(p.b)}</b></span><span class="why">${why}</span></div></div>`;
}
function vRules() {
  const EC = espOf(S), C = S.cats.filter(c => !c.esp), sh = c => esc(catShort(c)), A = C[0] ? sh(C[0]) : 'A', T = S.total, ZR = zones(S), NE = EC ? nAct(EC) || +EC.size || 10 : 0, FLW = espFlow(S, NE), DIR = EC && S.cats[2] ? Math.max(0, FLW.up - FLW.down) : 0;
  const SIZE0 = 20, PRE = S.cats.every(c => !c.rds.length);
  const RG = PRE && +S.smin > 0 && +S.smax > +S.smin ? [+S.smin, +S.smax] : null;   // antes da rodada 1, as regras podem divulgar uma faixa (de 24 a 30) em vez do número exato
  const sec = (id, title, body) => `<section class="rsec" id="r-${id}"><h3>${title}</h3>${body}</section>`;
  const chk = body => `<div class="chk"><b>Como conferir</b>${body}</div>`;
  const toc = RS.filter(x => (!x[2] || G.demo) && (x[0] !== 'especial' || EC)).map(([id, l]) => `<button data-a="rgo" data-k="${id}">${l}</button>`).join('');
  let h = `<div class="rules"><h2 class="h2">Regras da barragem, em detalhe</h2>
<p class="note">Regras da temporada 2027, definidas pela comissão.</p>
<nav class="toc" aria-label="Seções das regras">${toc}</nav>`;
  if (VD().length > 1) h += `<p>A barragem tem duas disputas, ${VD().map(d => esc(d.name.toLowerCase())).join(' e ')}, cada uma com suas séries, ranking, rodadas e finais. As regras abaixo são as da ${esc(S.name.toLowerCase())}; troque de barragem no topo da página.</p>`;
  h += DRAW ? `<p>Modelo híbrido: os confrontos são sorteados (na rodada 1, entre todos da série; depois, entre jogadores a até ${DRAW} posições de distância), e a posição de cada jogador é definida pelos pontos acumulados na temporada. São ${T} rodadas, cerca de uma por mês. Em cada uma, todos jogam uma partida, salvo afastamento ou folga.</p>` : `<p>Modelo híbrido: os confrontos seguem a lógica da escada (vizinhos de ranking se enfrentam), mas a posição de cada jogador é definida pelos pontos acumulados na temporada. São ${T} rodadas, cerca de uma por mês. Em cada uma, todos jogam uma partida contra um adversário de posição próxima, salvo afastamento ou folga.</p>`;
  h += sec('partidas', 'Partidas', `<p>Cada jogo das rodadas é um set profissional de 8 games. Vence quem fizer 8 games com 2 de vantagem. Se chegar a 7-7, o set continua: 9-7 fecha com 2 de vantagem e, em 8-8, joga-se um tie-break de 7 pontos, registrado como 9-8.</p>
<p>Placares possíveis: 8-0, 8-1, 8-2, 8-3, 8-4, 8-5, 8-6, 9-7 e 9-8 (tie-break).</p>
<p>Nas finais, a fase de grupos também é em set profissional; as semifinais e as finais são em melhor de três sets, com o 3º set em tie-break de 10 pontos (veja Finais e acesso).</p>
<p><b>Quadra e horário:</b> os jogos usam as quadras 2 e 5, e a reserva é de 1 hora. Com atraso de mais de 10 minutos, a reserva fica perdida (veja Atraso, em Condutas). Ao completar a hora da reserva, é obrigatório parar o jogo e sair da quadra, mesmo que o set não tenha acabado. A reserva termina no horário marcado, mesmo que o jogo tenha começado atrasado. Se o set não terminou dentro da hora, o jogo continua em outro dia, a partir do placar em que parou, e o resultado só é lançado quando o set acabar.</p>${S.bola ? '\n<p><b>Bolas:</b> em cada jogo das rodadas, o desafiante leva um tubo de bolas novas. O site mostra quem é o desafiante, ao lado do nome. No Finals, esta regra não se aplica.</p>' : ''}${!S.bola && S.bola2 ? '\n<p><b>Bolas:</b> em cada jogo das rodadas, os dois jogadores levam um tubo de bolas novas. Um tubo é aberto para o jogo, e o vencedor fica com o tubo fechado. No Finals, esta regra não se aplica.</p>' : ''}`);
  h += sec('largada', 'Pontuação de largada', CARGA ? `<p>Nesta temporada, a barragem começa com a classificação que veio das rodadas do Letzplay: cada ${FEM() ? 'jogadora' : 'jogador'} larga com a pontuação inicial ${CARGA_TXT}, convertida para a regra de pontos desta barragem. Quem não tem pontuação inicial começa com 0.</p>
<p>O ranking inicial segue essa pontuação; no empate, vale a ordem da classificação anterior. ${DRAW ? 'Por isso a rodada 1 já é sorteada pela faixa de posições, como as seguintes.' : 'Ele define os confrontos da rodada 1 (1º x 2º, 3º x 4º…).'} Vitórias e derrotas contam a partir da rodada 1 desta barragem.</p>
<p>Quem entra com a temporada em andamento segue a seção Novatos.</p>
${chk('<p>Antes da rodada 1, a aba Ranking mostra a pontuação inicial de cada um, em ordem. Na ficha de cada nome, a primeira linha é a pontuação inicial.</p>')}` : `<p>Todos começam a temporada com 0 ponto.</p>
${DRAW ? '<p>A rodada 1 é sorteada entre todos da série. O ranking inicial continua valendo para desempatar pontos iguais, porque no empate fica na frente quem estava na frente antes, e para a folga da rodada 1, se o número de jogadores for ímpar.</p>' : '<p>O ranking inicial da categoria continua valendo para duas coisas: define os confrontos da rodada 1 (1º x 2º, 3º x 4º…) e desempata pontos iguais, porque no empate fica na frente quem estava na frente antes.</p>'}
<p>Quem entra com a temporada em andamento segue a seção Novatos.</p>
${chk('<p>Antes da rodada 1, a aba Ranking mostra todos com 0, na ordem do ranking inicial. Depois da rodada 1, todo vencedor fica à frente de todo perdedor.</p>')}`);
  if (DRAW) h += sec('confrontos', 'Sorteio dos confrontos', `<p>Quem faz o sorteio é a organização, pelo site, uma série de cada vez. Os jogadores não sorteiam nem escolhem adversário. O sistema monta os jogos nesta ordem:</p>
<ol><li>Se houver desafio de entrada marcado, o sorteio espera pelo resultado dele.</li>
<li>Saem do sorteio os afastados: quem comunicou lesão, viagem ou outro motivo antes da rodada.</li>
<li>Se sobrar número ímpar, o último colocado folga, ganha 5 pontos e também fica fora do sorteio (na rodada 1, o último do ranking inicial).</li>
${CARGA ? '<li><b>Em todas as rodadas, inclusive a 1:</b>' : `<li><b>Rodada 1:</b> sorteio livre entre todos da série.</li>
<li><b>Da rodada 2 em diante:</b>`} os jogadores são ordenados pela classificação. Do 1º para baixo, o sistema sorteia o adversário de cada um que ainda está sem jogo, entre os jogadores livres a até ${DRAW} posições de distância dele (contando só quem joga a rodada) e que ele não enfrentou ${rodAnt('na')}.</li>
<li>Quem já tem adversário sai do sorteio, então ninguém fica em dois jogos. Se alguém ficar sem adversário possível, o sistema refaz o sorteio inteiro.</li>
<li>Em cada par, o de melhor posição é o <b>desafiado</b> e o de pior posição é o <b>desafiante</b>.</li></ol>
<p><b>${CARGA ? 'Exemplo' : 'Exemplo da rodada 2 em diante'}:</b> o adversário do 1º é sorteado entre o 2º e o ${1 + DRAW}º. Se sair o 4º, o adversário do 2º é sorteado entre o 3º e o ${2 + DRAW}º, menos o 4º, que já tem jogo. E assim por diante, até todos terem adversário.</p>
<p>${repTxt()}</p>
<p>O sorteio usa uma semente tirada da própria rodada: categoria, número da rodada e jogadores na ordem da classificação. Gerar de novo com os mesmos jogadores dá exatamente o mesmo sorteio, então ninguém consegue sortear até sair o resultado que quer.</p>
<p>Se nenhum sorteio conseguir evitar repetição dentro dessa distância (caso muito raro), o sistema monta os pares pela proximidade no ranking, repetindo o mínimo possível.</p>
${chk(`<p>Na aba Rodadas, cada jogo mostra a posição de cada jogador no início da rodada e quem é desafiado e desafiante. ${CARGA ? 'Nenhum par' : 'Da rodada 2 em diante, nenhum par'} tem mais de ${DRAW} posições de distância e nenhum jogo leva a etiqueta “Repete a R…”.</p>`)}`);
  else h += sec('confrontos', 'Formação dos confrontos', `<p>A cada rodada, cada categoria monta os jogos nesta ordem:</p>
<ol><li>Ordenar os jogadores pela classificação após a rodada anterior. Na rodada 1, vale o ranking inicial.</li>
<li>Tirar os afastados: quem comunicou lesão, viagem ou outro motivo antes da rodada.</li>
<li>Se sobrar número ímpar, o último colocado folga e ganha 5 pontos.</li>
<li>Formar os pares de cima para baixo: 1º x 2º, 3º x 4º, 5º x 6º…</li>
<li>Ninguém repete um confronto ${rodAnt('da')}. Se o par natural repetir, o jogador enfrenta o próximo disponível da lista; se essa troca deixar outro par repetido, ajusta-se com o par imediatamente acima.</li>
<li>Em cada par, o de melhor posição é o <b>desafiado</b> e o de pior posição é o <b>desafiante</b>.</li></ol>
<p>${repTxt()}</p>
<p><b>Exemplo:</b> se o 1º e o 2º se enfrentaram ${rodAnt('na')}, a rodada fica 1º x 3º e 2º x 4º, e o resto segue normal (5º x 6º…), desde que esses pares também não tenham se enfrentado nesse intervalo.</p>
<p>Quando há mais de um jeito de evitar a repetição, vale o arranjo que mantém os adversários mais próximos no ranking. Em casos raros, um adversário pode ficar a 3 posições de distância.</p>
${chk(`<p>Na aba Rodadas, cada jogo mostra a posição de cada jogador no início da rodada e quem é desafiado e desafiante. Se algum jogo repetisse um confronto ${rodAnt('da')}, apareceria a etiqueta “Repete a R…”, o que não deve acontecer. Na simulação, a legenda da formação dos confrontos avisa quando a chave foi ajustada e quem folga.</p>`)}`);
  h += sec('pontos', 'Pontos por partida', `<p>O saldo de games define os pontos dos dois lados: vitória vale de ${WIN} a ${WIN + 6} pontos e derrota vale de 1 a 4.</p>
<table><thead><tr><th>Placar</th><th class="r">Vencedor</th><th class="r">Perdedor</th></tr></thead><tbody>
<tr><td>8-0, 8-1, 8-2 (bônus elástico)</td><td class="r">${WIN + 3}</td><td class="r">1</td></tr>
<tr><td>8-3, 8-4, 8-5</td><td class="r">${WIN}</td><td class="r">2</td></tr>
<tr><td>8-6, 9-7, 9-8 (tie-break)</td><td class="r">${WIN}</td><td class="r">4</td></tr></tbody></table>
<table><thead><tr><th>Situação especial</th><th class="r">Pontos</th></tr></thead><tbody>
<tr><td>Zebra: o desafiante vence (somado ao placar)</td><td class="r">+3 ao vencedor</td></tr>
<tr><td>W.O. (registrado como 8-0, sem bônus)</td><td class="r">+${WIN} / −10</td></tr>
<tr><td>W.O. duplo</td><td class="r">−5 cada</td></tr>
<tr><td>Abandono durante o jogo (sem bônus)</td><td class="r">+${WIN} / 0</td></tr>
<tr><td>Afastamento comunicado com antecedência</td><td class="r">0</td></tr>
<tr><td>Folga por número ímpar (o último colocado)</td><td class="r">+5</td></tr>
<tr><td>Jogo anulado pela comissão</td><td class="r">0 / 0</td></tr></tbody></table>
<p><b>Exemplos</b></p>
<ul><li>Desafiante vence por 8-2: ${WIN} + 3 (elástico) + 3 (zebra) = ${WIN + 6}. O desafiado fica com 1.</li>
<li>Desafiado vence por 9-8: ${WIN}. O desafiante fica com 4.</li>
<li>Desafiante vence por 8-5: ${WIN} + 3 (zebra) = ${WIN + 3}. O desafiado fica com 2.</li>
<li>Desafiado vence por 8-1: ${WIN} + 3 (elástico) = ${WIN + 3}. O desafiante fica com 1.</li>
<li>Desafiante vence por W.O.: ${WIN}, sem zebra. Quem faltou perde 10.</li></ul>
${vCalc()}
${chk('<p>Na aba Rodadas, cada jogo mostra os games e os pontos de cada lado, com as etiquetas Zebra +3, Elástico +3, Tie-break, W.O. e Abandono. Escolha o mesmo resultado na calculadora para conferir.</p>')}`);
  h += sec('classificacao', 'Classificação e desempate', `<p>Os pontos de cada jogador são tudo o que ganhou ou perdeu nas rodadas, partindo de 0: partidas, folgas e penalidades de W.O.</p>
<p>A classificação é a ordem decrescente desses pontos e só muda quando a rodada é fechada, com todos os resultados lançados. Durante a rodada, os pontos já conquistados aparecem em amarelo ao lado do total.</p>
<p>Empate em pontos: fica na frente quem estava na frente na rodada anterior (na rodada 1, vale o ranking inicial). Jogador novo empatado fica atrás.</p>
<p>Quem sai da temporada deixa o ranking e os confrontos; os pontos ficam registrados em “Fora da temporada”.</p>
${chk('<p>Toque no nome de um jogador: a ficha lista os pontos de cada rodada, e o total oficial é a soma das rodadas já fechadas. Na simulação, quando a rodada fecha, as linhas do ranking deslizam para as novas posições e quem subiu pisca em amarelo.</p>')}`);
  const lastC = C.length ? sh(C[C.length - 1]) : 'C';
  if (fixedCats(S).length) {
    const ups = fixedCats(S).map(ci => sh(S.cats[ci])), upsT = ups.length > 1 ? 'as séries ' + ups.slice(0, -1).join(', ') + ' e ' + ups[ups.length - 1] : 'a série ' + ups[0], upsV = ups.length > 1 ? 'têm' : 'tem';
    const UpsT = upsT[0].toUpperCase() + upsT.slice(1), cada = ups.length > 1 ? ' cada' : '', pl = ups.length > 1;
    /* a previsão inicial era de SIZE0 por série; a comissão pode ajustar antes da rodada 1, conforme as inscrições */
    const prev0 = `${UpsT} ${pl ? 'foram previstas' : 'foi prevista'} inicialmente com ${SIZE0} jogadores${cada}. A comissão pode ajustar o número de jogadores de cada série, se o número de inscritos for maior que o esperado.`;
    const szTxt = prev0 + (RG ? ` Para esta temporada, a previsão é de ${RG[0]} a ${RG[1]} jogadores por série, e o número exato será divulgado antes da rodada 1.` : '');   // o texto fica aberto: não afirma o número fechado, que aparece no Ranking
    h += sec('series', 'Tamanho das séries', `<p>${szTxt} A ${lastC}, a última série, fica com os demais inscritos e pode ter mais ou menos jogadores que as outras.</p>
<ul><li><b>Montagem das séries:</b> na inscrição, cada jogador escolhe a série em que quer jogar. Quando as inscrições terminam, a organização revisa as séries e fecha ${upsT} com o número definido pela comissão antes da rodada 1.</li>
<li><b>Alguém entra numa série cheia</b> (pelo desafio de entrada ou porque desceu): o último colocado dela desce para a série de baixo em 1º, com a pontuação do líder de lá mais 1 ponto. Se a de baixo também estiver cheia, o último dela desce para a seguinte, e assim por diante.</li>
<li><b>Jogador novo</b> entra na ${lastC}, pela regra geral, ou numa série de cima pelo desafio de entrada.</li></ul>
<p><b>Exemplo:</b> um novato vence o último da ${A}. O desafiado desce para a ${C[1] ? sh(C[1]) : 'B'} em 1º; com isso a ${C[1] ? sh(C[1]) : 'B'} ficaria com um jogador a mais, então o último da ${C[1] ? sh(C[1]) : 'B'} desce para a ${C[2] ? sh(C[2]) : lastC} em 1º, com o líder de lá mais 1 ponto.</p>
${chk(`<p>Na prévia, ${upsT} ${ups.length > 1 ? 'aparecem' : 'aparece'} sempre com o mesmo número de jogadores em todas as classificações, e o ranking da série mostra o registro de cada desafio.</p>`)}`);
  }
  h += sec('novatos', 'Entrada de novatos', `<p>Quem chega com a temporada em andamento tem dois caminhos:</p>
<ul><li><b>Regra geral:</b> entra ${fixedCats(S).length ? `na ${lastC}, a última série,` : 'numa série'} com a pontuação do último colocado naquele momento, fica logo atrás dele e joga a partir da rodada seguinte.</li>
<li><b>Desafio de entrada:</b> o novato desafia o último colocado de uma série que tenha outra abaixo dela${C.length > 1 ? ' (' + C.slice(0, -1).map(sh).join(' ou ') + ')' : ''}. Se vencer, entra na série com os pontos que o desafiado tinha antes do jogo, e o desafiado desce para a série de baixo em 1º lugar, com a pontuação do líder de lá mais 1 ponto. Se perder, o desafiado continua onde está e o novato entra na série de baixo em último lugar, com a pontuação do último colocado de lá.${C.length > 2 && fixedCat(S, S.cats.indexOf(C[1])) ? ` Nos dois casos, se a série de baixo estiver cheia, o último dela desce para a seguinte (veja Tamanho das séries).` : ''}</li></ul>
<p>O jogo do desafio de entrada não conta como vitória nem derrota e não dá pontos a ninguém: só define quem fica com a vaga. Ele acontece entre uma rodada e outra, e o sorteio da rodada seguinte só sai depois do resultado: com o desafio marcado, o sistema trava o sorteio da série do desafio e das de baixo.${C.length > 1 ? ` Na ${lastC}, a última série, o novato entra pela regra geral.` : ''}</p>
<p><b>Exemplo:</b> o último da ${A} tem 60 pontos e o líder da ${C[1] ? sh(C[1]) : 'B'} tem 140. O novato vence o desafio e entra na ${A} com 60; quem perdeu vai para a ${C[1] ? sh(C[1]) : 'B'} em 1º, com 141. Se o novato perder, ele entra na ${C[1] ? sh(C[1]) : 'B'} em último, com os pontos do último colocado de lá.</p>
${chk('<p>Na prévia e na simulação, o ranking da série mostra o registro do desafio, e a ficha do jogador indica como ele entrou ou de onde veio.</p>')}`);
  h += sec('condutas', 'Condutas e situações especiais', `<ul><li><b>Atraso:</b> tolerância de 10 minutos, impreterivelmente. Com atraso de mais de 10 minutos, a reserva fica perdida, e o adversário presente pode reivindicar a vitória por W.O.</li>
<li><b>W.O.:</b> quem não comparece perde 10 pontos, e o jogo fica registrado como 8-0 para o adversário.</li>
<li><b>Afastamento:</b> lesão, viagem ou outro motivo comunicado à organização antes da rodada. O jogador não joga, não pontua e não é penalizado.</li>
<li><b>Número ímpar:</b> o último colocado folga e recebe 5 pontos.</li>
<li><b>Novos jogadores:</b> veja Entrada de novatos.</li>
<li><b>Casos omissos:</b> decididos pela comissão organizadora. Na página, a organização pode anular um jogo (0 ponto para os dois) ou trocar jogadores de confronto antes do jogo.</li></ul>`);
  const B1 = C[1] ? sh(C[1]) : 'B', C2 = C[2] ? sh(C[2]) : 'C';
  if (EC) h += sec('especial', 'Categoria Especial', `<p>A ${sh(EC)} é a série principal, acima da ${A}. Tem ranking, rodadas e Finals próprios, com as mesmas regras de partida, pontos e sorteio.</p><ul>
<li><b>Primeira temporada:</b> de 8 a 12 jogadores (8, 10 ou 12). A comissão escolhe o número, conforme os inscritos, e define quem entra, pela análise técnica. Com menos de ${ESP_MIN} inscritos, a categoria não existe na temporada e esses inscritos vão para a análise das outras séries.</li>
<li><b>Crescimento:</b> a cada temporada, os 2 primeiros da classificação final da ${A} sobem para a ${sh(EC)} e ninguém desce, até ela ter ${ESP_MAX} jogadores.</li>
<li><b>Com ${ESP_MAX} jogadores:</b> a partir daí sobe só o 1º colocado da classificação final da ${A} e desce o último colocado da ${sh(EC)}.</li>
<li><b>Reposição das vagas:</b> enquanto a ${sh(EC)} cresce, a ${A} perde 2 jogadores por temporada. Para repor, os 2 primeiros da ${B1} sobem direto para a ${A}${C[2] ? ` e os 2 primeiros da ${C2} sobem direto para a ${B1}` : ''}, sem disputar o acesso. Com a ${sh(EC)} em ${ESP_MAX}, ninguém sobe direto.</li>
<li><b>No meio da temporada:</b> a ${sh(EC)} não tem desafio de entrada.</li></ul>
<p>Nesta temporada a ${sh(EC)} ${nAct(EC) ? 'tem' : 'terá'} ${NE} jogadores: ${FLW.down ? `sobe o 1º colocado da ${A} e desce o último da ${sh(EC)}` : `sobem os ${FLW.up} primeiros da ${A} e ninguém desce`}.</p>`);
  let fin = `<p>Ao fim das ${T} rodadas vêm as finais, com a classificação final como base. As finais não dão pontos: valem o título e as vagas.</p><ul>
<li><b>Formato dos jogos:</b> todos os jogos das semifinais e finais são em melhor de três sets${C.length > 1 ? ', inclusive na disputa de acesso' : ''}. Se ficar um set para cada, o 3º set é um tie-break de 10 pontos. A fase de grupos da Finals da ${A} é em set profissional de 8 games, como nas rodadas.</li>
${EC ? `<li><b>Finals da ${sh(EC)}:</b> os 4 primeiros da ${sh(EC)}, só com semifinais e final. Semifinais: 1º x 4º e 2º x 3º. Quem vence a final é o campeão da ${sh(EC)}.</li>` : ''}
<li><b>Finals da ${A}, no formato ATP:</b> os 8 primeiros da ${A} em dois grupos de 4. O 1º vai para o Grupo 1 e o 2º para o Grupo 2; 3º e 4º, 5º e 6º, 7º e 8º são sorteados, um para cada grupo. Dentro do grupo, todos jogam contra todos (3 jogos cada), em set profissional. Os 2 primeiros de cada grupo vão às semifinais cruzadas: 1º do Grupo 1 x 2º do Grupo 2 e 1º do Grupo 2 x 2º do Grupo 1. Quem vence a final é o campeão.</li>
<li><b>Classificação no grupo:</b> mais vitórias; com dois empatados, vale o confronto direto; com três ou mais, o saldo de games nos jogos do grupo; persistindo, a melhor colocação na temporada. W.O. e abandono contam 8-0.</li>`;
  C.slice(1).forEach((c, i) => {
    const u = sh(C[i]), d = sh(c), k = DIR;
    fin += `<li><b>Acesso ${d} → ${u}:</b> ${k ? `os ${k} primeiros da ${d} sobem direto para a ${u}, sem disputa. ` : ''}Os 2 últimos da ${u} disputam com ${k ? `o ${k + 1}º e o ${k + 2}º` : 'os 2 primeiros'} da ${d}, em dois jogos, que são as semifinais do acesso. O penúltimo da ${u} joga com o ${k + 2}º da ${d}, e o último da ${u}, com o ${k + 1}º da ${d}. Quem vence o jogo fica com a vaga na ${u}: se o vencedor é da ${d}, ele sobe e quem perdeu para ele desce. Os dois vencedores fazem a final, que define o campeão do acesso.</li>`;
  });
  if (C.length > 1) fin += `<li><b>Quem sobe e quem desce na disputa de acesso:</b> cada jogo vale uma vaga, então são no máximo 2 trocas por disputa. Se os dois vencedores forem da série de cima, ninguém troca.</li>`;
  fin += `<li><b>Próxima temporada:</b> começa depois das finais e do acesso, com as séries que saíram dali${EC ? ', das subidas diretas e da troca com a ' + sh(EC) : ''}. Os demais continuam na mesma série. Todos voltam a 0 ponto, e a ordem de largada (que só desempata) segue a classificação final. Novatos entram pela inscrição, e a organização revisa as séries antes da rodada 1.</li>`;
  fin += `</ul><p>Com a temporada em andamento, a aba Finais mostra a projeção das chaves pela classificação do momento. No ranking, uma faixa amarela marca a zona da Finals, uma faixa laranja marca a zona de acesso${EC ? ', uma verde marca quem sobe direto e uma cinza, quem desce da ' + sh(EC) : ''}. Se uma categoria tiver menos jogadores, a vaga vazia faz o adversário passar direto.</p>
${chk(`<p>Na simulação, depois da rodada ${T}, vêm as 3 rodadas dos grupos da Finals${EC ? ' da ' + A : ''}, depois as semifinais (${EC ? 'das duas Finals' : 'da Finals'} e do acesso) e as finais. Confira a tabela de cada grupo, os cruzamentos das semifinais e, no acesso, quem sobe e quem desce.</p>`)}`;
  h += sec('finais', 'Finais e acesso', fin);
  if (G.demo) {
    h += sec('simulacao', 'Como a simulação funciona', `<p>A simulação usa o mesmo sistema do site. O computador só sorteia os resultados: cada jogador fictício tem um nível escondido, os mais fortes vencem com mais frequência e as zebras acontecem. W.O., abandono e W.O. duplo aparecem de vez em quando. Ninguém é afastado na simulação: numa série com número par de jogadores, todos jogam todas as rodadas. Cada vez que a simulação roda, sai uma temporada diferente.</p>
<p>Formação dos confrontos, pontos, ranking, desempate, folgas, jogador novo e finais seguem as regras desta página.</p>
<p><b>Roteiro para conferir</b></p>
<ol><li>Rodada 1: ${DRAW ? (CARGA ? 'sorteio pela faixa de posições, sobre o ranking inicial.' : 'sorteio livre entre todos da série.') : 'os pares seguem o ranking inicial (1º x 2º, 3º x 4º…).'}</li>
<li>Da rodada 2 em diante: ${DRAW ? `ninguém pega adversário a mais de ${DRAW} posições, e ` : ''}nenhum jogo repete confronto ${rodAnt('da')}.</li>
<li>Número ímpar: o último colocado folga e ganha 5 pontos (na prévia, acontece na ${lastC} nas rodadas em que ela fica com número ímpar).</li>
<li>Cada placar dá os pontos da tabela; confira na calculadora.</li>
<li>Ao fechar a rodada, o total de cada um é a soma das rodadas, partindo de 0 (ficha do jogador).</li>
<li>Empate em pontos: quem estava na frente na rodada anterior continua na frente.</li>
<li>Na rodada 4, um jogador novo entra na ${C[2] ? sh(C[2]) : 'C'} com a pontuação do último colocado.</li>
<li>Antes da rodada 5, um novato vence o desafio contra o último da ${A} e entra com os pontos dele; o desafiado vai para a ${C[1] ? sh(C[1]) : 'B'} em 1º, com o líder de lá + 1${C.length > 2 && fixedCat(S, S.cats.indexOf(C[1])) ? `, e, como a ${sh(C[1])} está cheia, o último dela desce para a ${sh(C[2])} em 1º` : ''}.</li>
<li>Antes da rodada 7, outro novato perde o desafio na ${A} e entra na ${C[1] ? sh(C[1]) : 'B'} em último${C.length > 2 && fixedCat(S, S.cats.indexOf(C[1])) ? `; o último da ${sh(C[1])} desce para a ${sh(C[2])} em 1º` : ''}. Os dois casos aparecem em “Mudanças de série”, no topo do Ranking, e em “Antes desta rodada”, na aba Rodadas.</li>
<li>Nas finais: ${EC ? `Finals da ${sh(EC)} com os 4 primeiros, ` : ''}Finals${EC ? ' da ' + A : ''} com os 8 primeiros da ${A} e acesso com os 2 últimos de cada série contra 2 da série de baixo.</li></ol>
<p>Use Pausar para parar em qualquer momento. Na velocidade 1x a legenda fica mais fácil de ler.</p>`);
    h += sec('decisoes', 'Pontos para a comissão confirmar', `<p>O documento de regras não define estes pontos, e a página resolveu assim. A comissão pode confirmar ou mudar:</p>
<ul><li>W.O. “sem bônus”: sem elástico e sem zebra.</li>
<li>Repetição de confronto: a conta é por rodada da série (hoje, ${NROD}), sem olhar a data.</li>

<li>Folga: sempre do último colocado, mesmo que ele tenha folgado na rodada anterior.</li>
<li>${DRAW ? 'Sorteio: a distância conta só quem joga a rodada (sem afastados e sem a folga), e a semente sai dos dados da rodada, então gerar de novo dá o mesmo sorteio.' : 'Ajuste de confrontos: quando há mais de um jeito de evitar a repetição, vale o que deixa os adversários mais próximos no ranking.'}</li>
<li>“Anulado” (0 ponto para os dois) como opção da comissão para casos omissos.</li>
<li>Acesso: são 2 jogos, e quem vence o jogo fica com a vaga; a final só define o campeão do acesso.</li>
<li>Semifinais pela chave padrão, como descrito em Finais e acesso.</li>
<li>${EC ? `Finals na ${sh(EC)} (4 primeiros) e na ${A} (8 primeiros). As outras categorias não têm Finals` : `Finals só na ${A}`}, porque o topo e o fundo das outras categorias já estão nas disputas de acesso.</li></ul>
<p>Ainda em aberto: calendário e prazo de cada rodada, quem faz a reserva da quadra${S.bola || S.bola2 ? '' : ' e fornece as bolas'}, o limite de W.O. que exclui da temporada, a premiação e como montar o ranking inicial de cada categoria.</p>`);
  }
  return h + '</div>';
}

/* ---------- como usar ---------- */
function vHelp() {
  const org = admin || G.demo, A0 = S.cats.find(c => !c.esp), A = A0 ? esc(catShort(A0)) : 'A';
  const toc = [['jog', 'Para os jogadores'], org && ['org', 'Para a organização'], G.demo && ['previa', 'Na prévia']].filter(Boolean)
    .map(([id, l]) => `<button data-a="rgo" data-k="${id}">${l}</button>`).join('');
  let h = `<div class="rules"><h2 class="h2">Como usar a ferramenta</h2>
<p class="note">A página mostra a barragem para todos, sem login. ${pjAlgum() ? 'Pela área do jogador, cada jogador lança o placar do próprio jogo; a organização aprova e publica as atualizações.' : 'Só a organização lança resultados e publica as atualizações.'}</p>
<nav class="toc" aria-label="Seções">${toc}</nav>
<section class="rsec" id="r-jog"><h3>Para os jogadores</h3><ul>
${VD().length > 1 ? `<li><b>Masculina e feminina:</b> o botão no topo troca de barragem. Cada uma tem suas séries, ranking, rodadas e finais.</li>` : ''}<li><b>Categorias:</b> troque entre ${S.cats.map(c => esc(catShort(c))).join(', ')} nos botões do topo.</li>
<li><b>Inscrição:</b> o botão Quero participar, no topo, abre a ficha: nome completo, quadra, lote, ${PD().length > 1 ? 'barragem, ' : ''}série, WhatsApp e e-mail. A inscrição só vale depois de confirmar pelo link que chega no e-mail; se não achar o e-mail, olhe no spam. Confirmada, seu nome aparece na aba Inscritos. As séries são definidas pela organização depois das inscrições, com a análise técnica dos inscritos; a série pedida na ficha é uma indicação.</li>
${pjAlgum() ? '<li><b>Área do jogador:</b> depois do jogo, toque em Área do jogador, no topo, informe o e-mail da sua inscrição e digite o código que chega nele. Um dos dois jogadores lança o placar e o outro confirma, ou toca em Não confere e diz o que está diferente. O resultado só vale depois da aprovação da organização. Se o adversário não compareceu, o pedido de W.O. é feito por lá. O WhatsApp do adversário aparece no seu jogo, se ele autorizou; você escolhe se mostra o seu. Neste aparelho, a entrada vale até o fim da temporada.</li>' : ''}
${SIM || MODE === 'claude' ? '' : '<li><b>Destaques:</b> o botão Destaques, no topo, abre a tela de destaques da barragem, a mesma que passa na TV: líderes, maiores subidas e quedas e o ranking de cada série. No celular, ela fica melhor com o aparelho deitado.</li>'}
<li><b>No celular, como app:</b> no iPhone, abra esta página no Safari, toque em Compartilhar e em Adicionar à Tela de Início. No Android, abra no Chrome, toque nos três pontinhos e em Adicionar à tela inicial. O ícone da barragem fica junto dos outros apps e abre sempre a versão mais recente.</li>
<li><b>Privacidade:</b> nome, série e resultados são públicos; e-mail, quadra e lote ficam só com a organização e são apagados quando a inscrição entra na barragem; do e-mail fica só um código, que reconhece você na área do jogador. O aviso completo fica no rodapé, em Privacidade.</li>
<li><b>Ranking:</b> mostra a posição, a variação desde a rodada anterior (▲ subiu, ▼ caiu), os jogos com vitórias (V) e derrotas (D) e os pontos. Em amarelo, ao lado dos pontos, aparece o que cada um já ganhou na rodada em andamento.</li>
<li><b>Faixas no ranking:</b> a amarela marca a zona da Finals (8 primeiros da ${A}); a laranja marca a zona de acesso.</li>
<li><b>Rodadas anteriores:</b> os botões Inicial, R1, R2… no topo do Ranking mostram a classificação após cada rodada.</li>
<li><b>Ficha do jogador:</b> toque no nome para ver cada jogo com os pontos, o total e o gráfico da posição.</li>
<li><b>Rodadas:</b> escolha a rodada (R1, R2…) para ver os confrontos, quem é desafiado e desafiante, os placares, os pontos, a folga e os afastados. O ponto amarelo marca a rodada em andamento.</li>
<li><b>Finais:</b> durante a temporada, mostra a projeção pela classificação do momento: os grupos da Finals, no formato ATP, e as chaves do acesso. No fim, os jogos de verdade.</li>
<li><b>Regras:</b> todas as regras, com exemplos e uma calculadora de pontos.</li></ul></section>`;
  if (org) h += `<section class="rsec" id="r-org"><h3>Para a organização</h3><ol>
${G.demo ? '<li><b>Testar na prévia:</b> qualquer pessoa pode tocar em “Testar como organizador”, no quadro do topo da página, e experimentar as ferramentas: cadastrar, sortear, lançar resultados, importar inscrições, apagar os exemplos. Fica tudo só no aparelho de quem testou; Sair do teste volta à prévia.</li>' : ''}<li><b>Modo organizador:</b> no site, abra o endereço com <b>#organizador</b> no final, uma vez em cada aparelho. Aparecem as abas Jogadores e Ajustes.</li>
<li><b>Cadastrar jogadores:</b> na aba Jogadores, escolha a categoria e cole os nomes, um por linha, na ordem do ranking inicial. As setas ajustam a ordem e, antes da rodada 1, o seletor de série passa o jogador para outra série.</li>
<li><b>Gerar a rodada:</b> na aba Rodadas, toque em “+ R”, marque quem avisou afastamento, confira o prazo (já vem no último dia do mês) e toque em ${DRAW ? 'Sortear confrontos' : 'Gerar confrontos'}. Faça isso em cada série. Se houver desafio de entrada, lance o resultado antes: com o desafio marcado na aba Jogadores, o sorteio fica travado.</li>
<li><b>Lançar resultados:</b> em cada jogo, Lançar resultado. Escolha placar, W.O., abandono, W.O. duplo ou anulado, o vencedor e o placar; os pontos aparecem antes de salvar.</li>
${API ? '<li><b>Placar lançado pelo jogador:</b> em Ajustes, Lançamento pelo jogador liga a área do jogador da barragem aberta. Os placares chegam na aba Rodadas, em Placares recebidos: Aprovar (o adversário já confirmou), Confirmar e aprovar (sem a confirmação dele), Recusar (volta para os jogadores, com o motivo) ou lançar outro resultado. O que você aprova entra nas alterações pendentes e vale quando você publicar; o Histórico registra quem lançou e quem confirmou. Na aba Jogadores, Acesso à área do jogador mostra quem consegue entrar e cadastra o e-mail de quem falta.</li>' : ''}
${MODE === 'claude' || API ? '<li><b>Histórico:</b> a aba Histórico mostra quem publicou, quando e o que mudou (resultado lançado, editado ou apagado, jogador incluído ou removido, ajustes). Antes de publicar, ela lista o que está pendente. Para recuperar algo apagado, um administrador copia os dados da versão anterior e usa Importar dados.</li>' : ''}
<li><b>Ajustar confrontos:</b> antes dos jogos, Ajustar confrontos troca dois jogadores de lugar, para casos omissos.</li>
<li><b>Fechar a rodada:</b> com todos os resultados lançados, toque em Fechar rodada e atualizar ranking.</li>
<li><b>Publicar:</b> as alterações ficam pendentes na barra de baixo, com Desfazer e Descartar, até você tocar em Publicar. ${API ? 'Para entrar na organização, toque em Organização, no rodapé, informe seu e-mail e digite o código que chega nele.' : 'Na primeira vez, a página pede o token do GitHub, com o passo a passo na tela.'}</li>
<li><b>Inscrições:</b> o botão “Quero participar”, no topo, abre a ficha: nome completo, quadra, lote, série e e-mail. A pessoa confirma pelo link que chega no e-mail. Na aba Jogadores, em Inscrições pelo site, toque em Ver e importar: os confirmados entram por ordem de inscrição, cada um na série que escolheu. Depois, revise as séries: o seletor ao lado de cada nome passa o jogador para outra série${fixedCats(S).length ? `, e a página avisa se a ${esc(catShort(S.cats[0]))} ou outra série de cima não estiver com ${sameSize(S) ? sizeTxt(S) : 'o número dela (' + esc(sizeTxt(S)) + ')'}; passando ${sameSize(S) ? 'de ' + sizeTxt(S) : 'desse número'}, o sorteio da rodada 1 espera o acerto` : ''}. Na página aparece só o nome. Uma lista colada de uma planilha também funciona: Importar inscrições da planilha.</li>
<li><b>Jogador novo ou que saiu:</b> na aba Jogadores, adicione o nome (entra com a pontuação do último colocado) ou toque em Ativo para marcar Fora da temporada.${fixedCats(S).length ? ` As séries de cima têm sempre ${esc(sizeTxt(S))}: jogador novo entra na última série ou pelo desafio de entrada, e quem sai é substituído pelo 1º da série de baixo.` : ''}</li>
<li><b>Desafio de entrada:</b> na aba Jogadores da série, escreva o nome do novato e toque em Novato venceu ou Novato perdeu. A página faz a troca de série e ajusta os pontos; se o novato perder, ele entra em último na série de baixo.</li>
<li><b>Finais:</b> depois da última rodada, na aba Finais, toque em Gerar finais e lance os resultados das chaves.</li>
<li><b>Próxima temporada:</b> com as finais e o acesso decididos, a aba Finais mostra Começar a próxima temporada: as séries saem do acesso, todos voltam a 0 ponto e a temporada encerrada fica no histórico. Revise as séries na aba Jogadores e troque o ano no título, em Ajustes.</li>
<li><b>WhatsApp dos inscritos:</b> fica na lista de Inscrições pelo site, com o link para abrir a conversa e o botão para copiar nomes e números dos confirmados. Não vai para a página. Na área do jogador, o adversário da rodada vê o número só de quem autorizou.</li>
<li><b>Masculina e feminina:</b> cada barragem tem suas séries, rodadas, finais e ajustes. Em Ajustes, Mostrar esta barragem no site liga ou desliga cada uma para o público. Troque no topo da página; a aba Jogadores e os Ajustes valem para a barragem aberta.</li>
<li><b>Cópia de segurança:</b> em Ajustes, Copiar dados guarda uma cópia de tudo; Importar dados volta a cópia.</li></ol></section>`;
  if (G.demo) h += `<section class="rsec" id="r-previa"><h3>Na prévia</h3><ul>
<li><b>Assistir simulação da temporada:</b> o botão no topo joga as ${S.total} rodadas e as finais com resultados sorteados pelo computador.</li>
<li><b>Controles:</b> Pausar e Continuar, velocidade 1x, 2x ou 4x, Pular rodada e Sair. Com a simulação pausada, dá para navegar por todas as abas, ver a classificação de cada rodada e abrir a ficha dos jogadores.</li>
<li><b>Conferir as regras:</b> a aba Regras tem um roteiro do que verificar na simulação e a calculadora de pontos.</li>
<li><b>Organizador na prévia:</b> qualquer pessoa pode testar pelo botão Testar como organizador, no quadro do topo. O que ela mexer fica só no aparelho dela e nada afeta o site oficial.</li>
<li><b>Inscrição na prévia:</b> o botão Quero participar funciona, mas nenhum e-mail sai: o e-mail de confirmação aparece na própria tela. Já há 5 inscrições de exemplo para testar a importação.</li></ul></section>`;
  return h + '</div>';
}

/* ---------- janelas ---------- */
const resOf = f => f.t === 's' ? (f.w && f.sc ? { t: 's', w: f.w, sc: f.sc } : null) : (f.t === 'wo' || f.t === 'ab') ? (f.w ? { t: f.t, w: f.w } : null) : { t: f.t };
function mRes() {
  const c = S.cats[modal.ci], rd = c.rds[modal.rn - 1], m = rd.m[modal.mi], f = modal.f, by = idx(c);
  const nm = s => esc(by[m[s]] ? by[m[s]].name : '?');
  const TY = [['s', 'Placar'], ['wo', 'W.O.'], ['ab', 'Abandono'], ['wo2', 'W.O. duplo'], ['x', 'Anulado']];
  const needW = f.t === 's' || f.t === 'wo' || f.t === 'ab';
  const q = f.t === 'wo' ? 'Quem compareceu? (vence por W.O.)' : f.t === 'ab' ? 'Quem venceu? (o outro abandonou)' : 'Quem venceu?';
  const info = { s: '', wo: 'Registrado como 8-0, sem bônus: vencedor +10, faltoso −10.', ab: 'Vencedor +10, sem bônus; quem abandonou fica com 0.', wo2: 'Nenhum dos dois compareceu: −5 para cada.', x: 'Decisão da comissão: o jogo não vale pontos para ninguém.' }[f.t];
  const r = resOf(f), p = r ? ptsOf({ a: m.a, b: m.b, r }) : null;
  return `<h2 class="h2">Rodada ${rd.n} · Jogo ${modal.mi + 1}</h2>
<p class="note">${nm('a')} (desafiado) x ${nm('b')} (desafiante)</p>
<div class="seg" role="group" aria-label="Tipo de resultado">${TY.map(([k, l]) => `<button class="${f.t === k ? 'on' : ''}" data-a="ft" data-v="${k}" aria-pressed="${f.t === k}">${l}</button>`).join('')}</div>
${info ? `<p class="note">${info}</p>` : ''}
${needW ? `<p class="lb">${q}</p><div class="two">${['a', 'b'].map(s => `<button class="opt${f.w === s ? ' on' : ''}" data-a="fw" data-v="${s}" aria-pressed="${f.w === s}">${nm(s)}<small>${s === 'a' ? 'desafiado' : 'desafiante'}</small></button>`).join('')}</div>` : ''}
${f.t === 's' ? `<p class="lb">Placar: games do vencedor x do perdedor</p><div class="scs">${SCORES.map(x => `<button class="sc${f.sc === x ? ' on' : ''}" data-a="fs" data-v="${x}" aria-pressed="${f.sc === x}">${x}${x === '9-8' ? '<small>tie-break</small>' : ''}</button>`).join('')}</div>` : ''}
<div class="pv" aria-live="polite">${p ? `<span>${nm('a')} <b>${sign(p.a)}</b></span><span>${nm('b')} <b>${sign(p.b)}</b></span>${r.t === 's' && r.w === 'b' ? '<span class="tag z">Zebra +3</span>' : ''}` : (f.t === 's' ? 'Escolha o vencedor e o placar.' : 'Escolha o vencedor.')}</div>
<div class="acts">${m.r ? '<button class="btn ghost danger" data-a="rclr">Apagar resultado</button>' : ''}<button class="btn ghost" data-a="close">Cancelar</button><button class="btn pri" data-a="rsave"${r ? '' : ' disabled'}>Salvar</button></div>`;
}
function resTxt(m, s) {
  const r = m.r, won = r.w === s;
  if (r.t === 'wo2') return 'W.O. duplo';
  if (r.t === 'x') return 'anulado';
  if (r.t === 'wo') return won ? 'vitória por W.O.' : 'derrota por W.O.';
  if (r.t === 'ab') return won ? 'vitória (abandono do adversário)' : 'abandonou';
  const g = r.sc.split('-');
  return (won ? 'vitória ' + g[0] + '-' + g[1] : 'derrota ' + g[1] + '-' + g[0]) + (won && s === 'b' ? ' · zebra' : '');
}
function mWho() {
  const c = cat(), by = idx(c), p = by[modal.id];
  if (!p) return '<div class="acts"><button class="btn" data-a="close">Fechar</button></div>';
  const K = closedCount(c), T = tables(c, K);
  const LA = leftAt(c), posAt = k => { const o = T[k].order.filter(k === K ? x => !by[x].out : activeAt(c, k, LA)), i = o.indexOf(p.id); return i < 0 ? null : i + 1; };
  const P = T.map((t, k) => posAt(k)), now = P[K], nTot = T[K].order.filter(x => !by[x].out).length;
  const pts = P.map((v, k) => (v ? [k, v] : null)).filter(Boolean);
  let svg = '';
  if (pts.length > 1) {
    const W = 520, H = 100, X = k => 14 + k * (W - 28) / Math.max(1, K), Y = v => 12 + (v - 1) * (H - 24) / Math.max(1, nTot - 1);
    svg = `<svg class="spark" viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolução da posição no ranking; a linha mais alta é o 1º lugar"><line class="g" x1="14" y1="12" x2="${W - 14}" y2="12"/><line class="g" x1="14" y1="${H - 12}" x2="${W - 14}" y2="${H - 12}"/><polyline points="${pts.map(([k, v]) => X(k).toFixed(1) + ',' + Y(v).toFixed(1)).join(' ')}"/>${pts.map(([k, v]) => `<circle cx="${X(k).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="4"/>`).join('')}</svg><div class="spl"><span>${P[0] ? 'Início: ' + P[0] + 'º' : 'Entrou depois do início'}</span><span>linha de cima = 1º, de baixo = ${nTot}º</span><span>${now ? 'Agora: ' + now + 'º' : ''}</span></div>`;
  }
  const st0 = p.since ? (T[p.since] ? T[p.since].pts[p.id] : null) : T[0].pts[p.id];
  const items = c.rds.map(rd => {
    let t, v = '';
    if (rd.bye === p.id) { t = 'Folga'; v = '+5'; }
    else if (rd.off.includes(p.id)) { t = 'Afastado'; v = '0'; }
    else {
      const m = rd.m.find(x => x.a === p.id || x.b === p.id);
      if (!m) return '';
      const s = m.a === p.id ? 'a' : 'b', o = m[s === 'a' ? 'b' : 'a'], pt = ptsOf(m);
      t = `${s === 'a' ? 'Desafiado' : 'Desafiante'} contra ${esc(by[o] ? by[o].name : '?')} · ${m.r ? resTxt(m, s) : 'aguardando'}`;
      if (pt) v = sign(pt[s]);
    }
    return `<li><span class="rn">R${rd.n}</span><span>${t}${rd.closed ? '' : ' · <i>rodada em andamento</i>'}</span><span class="hv">${v}</span></li>`;
  }).join('');
  const head = st0 == null ? '' : `<li><span class="rn">Início</span><span>${p.via === 'desafio' ? 'Entrou por desafio de entrada, com os pontos do último colocado' : p.via === 'desceu' ? 'Veio da ' + esc(catShort(catById(p.from))) + ' após o desafio de entrada: líder + 1 ponto' : p.via === 'subiu' ? 'Subiu da ' + esc(catShort(catById(p.from))) + ' para a vaga de quem saiu, com a pontuação do último colocado' : p.via === 'perdeu' ? 'Perdeu o desafio de entrada na ' + esc(catShort(catById(p.from))) + ' e entrou aqui com a pontuação do último colocado' : p.since ? 'Entrou com a pontuação do último colocado' : iniOf(p) !== 0 ? 'Pontuação inicial, ' + CARGA_TXT + ' · ' + P[0] + 'º no ranking inicial' : 'Largada: ' + P[0] + 'º no ranking inicial'}</span><span class="hv">${st0}</span></li>`;
  const tot = tp_ => (tp_ == null ? '' : `<li class="tot"><span class="rn"></span><span>Total oficial${K ? ' após a rodada ' + K : ''}</span><span class="hv">${tp_}</span></li>`);
  const where = p.out ? 'Fora da temporada' : now ? now + 'º lugar' : 'Entra no ranking na próxima rodada';
  const tp = T[K].pts[p.id];
  return `<h2 class="h2">${esc(p.name)}</h2>
<p class="note">${where}${tp != null ? ' · ' + tp + ' pontos' : ''} · ${esc(c.name)}</p>
${svg}
${items || head ? `<ul class="hist">${head}${items}${tot(T[K].pts[p.id])}</ul>` : '<p class="note">Ainda não há rodadas.</p>'}
<div class="acts"><button class="btn" data-a="close">Fechar</button></div>`;
}
function ghGuess() {
  const m = location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i);
  if (!m) return { repo: '', path: 'index.html' };
  const seg = location.pathname.split('/').filter(Boolean).map(decodeURIComponent);
  let file = 'index.html';
  if (seg.length && /\.html?$/i.test(seg[seg.length - 1])) file = seg.pop();
  return { repo: m[1] + '/' + (seg.length ? seg[0] : m[1] + '.github.io'), path: seg.slice(1).concat(file).join('/') };
}
function mGh() {
  const g = Object.assign(ghGuess(), store.get(GHK) || {});
  return `<h2 class="h2">Publicar no GitHub</h2>
<p class="note">A página grava a nova versão no seu repositório e o GitHub Pages atualiza o site para todos em 1 a 2 minutos. Basta configurar uma vez neste aparelho.</p>
<div class="form one"><label>Repositório (usuário/nome)<input class="in" id="ghrepo" value="${esc(g.repo)}" placeholder="seu-usuario/barragem" autocapitalize="off" autocorrect="off" spellcheck="false"></label><label>Arquivo no repositório<input class="in" id="ghpath" value="${esc(g.path || 'index.html')}" autocapitalize="off" autocorrect="off" spellcheck="false"></label><label>Token do GitHub<input class="in" id="ghtok" type="password" value="${esc(g.token || '')}" placeholder="github_pat_..." autocomplete="off" spellcheck="false"></label></div>
<details class="how"><summary>Como criar o token</summary><ol><li>No GitHub: foto do perfil → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token.</li><li>Em Repository access, escolha “Only select repositories” e marque o repositório da barragem.</li><li>Em Permissions, dê a Contents o acesso “Read and write”.</li><li>Gere o token, copie e cole aqui.</li></ol></details>
<p class="note">O token fica guardado só neste aparelho e só vale para esse repositório. Não mande para ninguém.</p>
<div class="acts"><button class="btn ghost" data-a="dlpub">Baixar o arquivo</button><button class="btn ghost" data-a="close">Cancelar</button><button class="btn pri" data-a="ghgo"${busy ? ' disabled' : ''}>${busy ? 'Publicando…' : dirty() ? 'Salvar e publicar' : 'Salvar'}</button></div>`;
}
const mAsk = () => `<p class="ask">${esc(modal.msg)}</p><div class="acts"><button class="btn ghost" data-a="close">Cancelar</button><button class="btn pri" data-a="yes">${esc(modal.yes)}</button></div>`;
/* prévia de uma importação: quem entra em cada série (e quem foi para a de baixo porque a pedida lotou) e quem fica de fora */
const vPlan = (pl, lbl) => {
  const skip = (t, arr) => arr.length ? `<p class="note"><b>${t}: ${arr.length}</b> · ${arr.map(esc).join(', ')}</p>` : '';
  const nm = (x, ci) => { const r = pl.req && pl.req[normName(x)], v = pl.ini ? pl.ini[normName(x)] : null; return esc(x) + (pl.ini ? ` <b>${v != null ? v : 0}</b>` : '') + (r != null && r !== ci && !pl.ini ? ` <i>(pediu ${esc(catShort(S.cats[r]))})</i>` : ''); };
  const cg = pl.ini ? `<p class="note"><b>Largada com pontos:</b> ao lado de cada nome, a pontuação inicial. A ordem da lista é o ranking inicial${pl.bySize ? '; sem a coluna Série, a ordem encheu as séries de cima até o tamanho delas' : ''}.</p>${pl.badPts.length ? `<p class="note"><b class="lim">Pontos que não são número inteiro (entram com 0): ${pl.badPts.length}</b> · ${pl.badPts.map(esc).join(', ')}</p>` : ''}`
    : pl.ptsOff ? `<p class="note"><b class="lim">A planilha tem a coluna Pontos, mas os pontos não serão importados:</b> ${pl.ptsOff === 'ajuste' ? 'a Largada com pontos está desligada nesta barragem (Ajustes).' : 'a temporada já começou.'}</p>` : '';
  const over = (c, ci) => { const t = nAct(c) + pl.lists[ci].length; return fixedCat(S, ci) && !c.rds.length && t > catSize(S, ci) ? ` · <b class="lim">fica com ${t}, passa de ${catSize(S, ci)}: revise a série</b>` : ''; };
  return `<div class="imprev">${cg}${S.cats.map((c, ci) => pl.lists[ci].length ? `<p><b>${esc(c.name)}: ${nJog(pl.lists[ci].length)}</b>${pl.moved[ci] ? ` · ${pl.moved[ci]} ${pl.moved[ci] === 1 ? 'veio' : 'vieram'} da ${esc(catShort(S.cats[ci - 1]))}, que passou de ${catSize(S, ci - 1)}` : ''}${over(c, ci)}<br><small>${pl.lists[ci].map(x => nm(x, ci)).join(', ')}</small></p>` : '').join('') || '<p class="note">Nenhum nome para importar.</p>'}
${skip(lbl.conf, pl.skip.conf)}${skip('Já na barragem ou repetidos', pl.skip.dup)}${skip(lbl.serie, pl.skip.serie)}</div>`;
};
const mIns = () => {
  const pl = modal.plan;
  const prev = !pl ? '' : vPlan(pl, { conf: 'Sem confirmação, não entram', serie: 'Série não reconhecida, ajuste na planilha' }) + `
<div class="acts"><button class="btn pri" data-a="insGo"${pl.total ? '' : ' disabled'}>Importar ${nJog(pl.total)}</button></div>`;
  return `<h2 class="h2">Importar inscrições</h2>
<p class="note">Na planilha de inscrições, selecione tudo, com o cabeçalho, copie e cole aqui. O sistema acha as colunas Nome, Série e Confirmado, pega só os confirmados, separa por série e pula quem já está cadastrado.${fixedCats(S).length ? (S.cats.every(c => !c.rds.length) ? ` Antes da rodada 1, cada um entra na série que escolheu; depois, revise as séries na aba Jogadores (as de cima ficam com ${esc(sizeTxt(S))}).` : ` Com a temporada em andamento, série de cima cheia (${esc(sizeTxt(S))}) manda os últimos da lista para a série de baixo.`) : ''}</p>
<p class="note">Só os nomes vão para a página. E-mail, quadra e lote ficam na planilha, porque a página é pública. Uma lista só de nomes, sem cabeçalho, entra na ${esc(catShort(cat()))}.</p>${S.carga ? `<p class="note"><b>Largada com pontos ligada:</b> o sistema também lê as colunas Ordem e Pontos. A ordem define o ranking inicial e os pontos são a pontuação inicial de cada um. Sem a coluna Série, ${fixedCats(S).length ? `os primeiros ${catSize(S, fixedCats(S)[0])} da ordem vão para a ${esc(catShort(S.cats.find(c => !c.esp) || S.cats[0]))} e os demais para a série seguinte` : 'todos entram na última série'}.</p>` : ''}
<textarea class="in" id="insTxt" rows="7" placeholder="Cole aqui as linhas da planilha">${esc(modal.txt || '')}</textarea>
<div class="acts"><button class="btn" data-a="close">Cancelar</button><button class="btn${pl ? '' : ' pri'}" data-a="insPrev">Ver prévia</button></div>${prev}`;
};
/* aviso de privacidade: aparece no rodapé e na ficha de inscrição; a versão fica gravada em cada inscrição aceita */
const AVISO_V = '2026-12-29a';
function vPriv() {
  const ct = G.contato ? `<a href="mailto:${esc(G.contato)}">${esc(G.contato)}</a>` : 'o e-mail da organização';
  return `<h2 class="h2">Aviso de privacidade</h2>
<p class="note">Versão de 29/12/2026, com o WhatsApp para o adversário. Vale para a inscrição e para esta página.</p>
<ul class="priv">
<li><b>Quem cuida dos dados:</b> a organização da barragem, formada por moradores voluntários. Contato: ${ct}.</li>
<li><b>O que pedimos na inscrição:</b> nome completo, quadra, lote, ${PD().length > 1 ? 'barragem (masculina ou feminina), ' : ''}série, WhatsApp e e-mail.</li>
<li><b>Para quê:</b> o e-mail serve para confirmar a inscrição e, depois, para reconhecer você na área do jogador; quadra e lote, para conferir que a pessoa mora no condomínio; o WhatsApp, para a organização falar com você e incluir você no grupo da barragem e, se você autorizar, para o seu adversário da rodada combinar o jogo; nome${PD().length > 1 ? ', barragem' : ''} e série, para montar as séries.</li>
<li><b>O que fica público:</b> seu nome na lista de inscritos, assim que você confirma a inscrição; depois, nome, série, jogos, resultados, pontos e classificação. Tudo nesta página, aberta na internet. A página pede aos buscadores, como o Google, que não a mostrem nas pesquisas.</li>
<li><b>O que não fica público:</b> WhatsApp, e-mail, quadra e lote. Só a organização vê, com uma exceção: o WhatsApp, se você autorizar, aparece para o seu adversário da rodada. E-mail, quadra e lote são apagados quando a inscrição entra na barragem. Do e-mail fica guardado só um código gerado a partir dele, que não permite ler o e-mail e serve apenas para reconhecer você quando entrar na área do jogador. O WhatsApp fica com a organização enquanto você estiver na barragem.</li>
<li><b>Área do jogador:</b> para lançar o placar do seu jogo, você informa o e-mail da inscrição e recebe nele um código para entrar. O placar que você lança ou confirma aparece para o seu adversário e para a organização, que registra quem lançou e quem confirmou; depois de aprovado, o resultado fica público como os outros.</li>
<li><b>WhatsApp para o adversário:</b> só com a sua autorização, dada na área do jogador, que é opcional. Quem vê é o seu adversário, depois de entrar na área dele, enquanto a rodada está aberta. Você pode deixar de mostrar quando quiser, no mesmo lugar; quem já anotou o número continua com ele.</li>
<li><b>Onde os dados ficam:</b> em serviços de internet que podem guardá-los fora do Brasil (Cloudflare, Google e GitHub).</li>
<li><b>Menores de 18 anos:</b> a inscrição é feita pelo pai, pela mãe ou pelo responsável legal.</li>
<li><b>Seus direitos:</b> pelo contato acima, você pode pedir para ver, corrigir ou apagar seus dados, inclusive o código de acesso da área do jogador, e para sair da barragem. A organização também pode tirar seu nome dos resultados já publicados.</li>
<li><b>Base legal:</b> a sua concordância, dada na inscrição ou na área do jogador. Você pode retirá-la quando quiser, pelo mesmo contato.</li>
</ul>`;
}
const mPriv = () => vPriv() + `<div class="acts">${modal.back ? '<button class="btn pri" data-a="privBack">' + (modal.pj ? 'Voltar' : 'Voltar à inscrição') + '</button>' : '<button class="btn" data-a="close">Fechar</button>'}</div>`;
/* ficha de inscrição (qualquer visitante): formulário, depois "falta confirmar" e, confirmada, o recibo */
const first = s => String(s || '').split(' ')[0];
const mIscF = () => {
  const f = modal.f, st = modal.st;
  if (st === 'ok' || st === 'dup') return `<h2 class="h2">${st === 'dup' ? 'Você já está inscrito' : 'Inscrição confirmada'}</h2>
<p class="okk">✓ ${esc(f.nome)} · ${PD().length > 1 && f.divNome ? esc(f.divNome) + ' · ' : ''}${esc(f.serie)}</p>
<p class="note">${st === 'dup' ? 'Este e-mail já tem uma inscrição confirmada, não precisa fazer de novo.' : 'Pronto, sua inscrição vale.'} Seu nome aparece na aba Inscritos. A organização faz a análise técnica dos inscritos e define as séries antes da primeira rodada. Na página aparece só o seu nome; e-mail, quadra e lote ficam só com a organização.</p>
${INS.sim ? '<p class="note">Na prévia: no teste do organizador, a inscrição aparece na aba Jogadores, em Inscrições pelo site.</p>' : ''}
<div class="acts"><button class="btn pri" data-a="close">Fechar</button></div>`;
  if (st === 'sent') return `<h2 class="h2">Falta confirmar</h2>
<p>Mandamos um link para <b>${esc(f.email)}</b>. Abra o e-mail e toque em <b>Confirmar inscrição</b>. Sem confirmar, a inscrição não vale. Se não achar, olhe no spam.</p>
${INS.sim ? `<div class="mail" role="group" aria-label="E-mail de confirmação, simulado"><p class="mtag">Na prévia nenhum e-mail sai. Este é o e-mail que a pessoa recebe:</p>
<p class="mfrom"><b>${esc(G.title)}</b><span>Confirme sua inscrição</span></p>
<p>Olá, ${esc(first(f.nome))}! Recebemos sua inscrição na ${esc(G.title)}${PD().length > 1 && f.divNome ? ', barragem ' + esc(f.divNome.toLowerCase()) : ''}, na ${esc(f.serie)}. Para confirmar, toque no botão abaixo.</p>
<div class="acts start"><button class="btn pri" data-a="iscConf" data-id="${esc(f.id)}">Confirmar inscrição</button></div>
<p class="mtag">Se não foi você que se inscreveu, é só ignorar este e-mail.</p></div>` : ''}
<div class="acts"><button class="btn" data-a="close">Fechar</button></div>`;
  const pub = PD(), dv = pub.find(d => d.id === f.div) || pub[0] || S, dsz = dv.size == null || dv.size === '' ? 20 : Math.max(0, Math.round(+dv.size) || 0);
  const opt = dv.cats.map(c => `<option value="${esc(c.id)}"${f.cat === c.id ? ' selected' : ''}>${esc(c.name)}</option>`).join('');
  const dopt = pub.map(d => `<option value="${esc(d.id)}"${dv === d ? ' selected' : ''}>${esc(d.name)}</option>`).join('');
  const vag = dv.cats.slice(0, -1).filter(c => !c.esp).map(c => [catShort(c), c.size == null || c.size === '' ? dsz : Math.max(0, Math.round(+c.size) || 0)]).filter(x => x[1] > 0), vagIg = vag.every(x => x[1] === vag[0][1]), fixed = vag.map(x => x[0]), espC = dv.cats[0] && dv.cats[0].esp ? dv.cats[0] : null;
  return `<h2 class="h2">Quero participar</h2>
<p class="note">Inscrição na ${esc(G.title)}. Depois de enviar, confirme pelo link que chega no seu e-mail.</p>
<div class="form one"><label>Nome completo<input class="in" id="fNome" data-f="nome" value="${esc(f.nome)}" autocomplete="name" maxlength="60"></label>
<div class="duo"><label>Quadra<input class="in" id="fQuadra" data-f="quadra" value="${esc(f.quadra)}" maxlength="10" autocomplete="off"></label><label>Lote<input class="in" id="fLote" data-f="lote" value="${esc(f.lote)}" maxlength="10" autocomplete="off"></label></div>
${pub.length > 1 ? `<label>Barragem<select class="in" id="fDiv" data-f="div">${dopt}</select></label>` : ''}
<label>Série pretendida<select class="in" id="fCat" data-f="cat"><option value="">Escolha a série</option>${opt}</select></label>
<label>WhatsApp, com DDD<input class="in" id="fWhats" data-f="whats" type="tel" inputmode="tel" value="${esc(f.whats || '')}" autocomplete="tel-national" placeholder="(16) 99999-9999" maxlength="20"></label>
<label>E-mail<input class="in" id="fEmail" data-f="email" type="email" inputmode="email" value="${esc(f.email)}" autocomplete="email" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="120"></label></div>
<p class="note"><b>Análise técnica das séries:</b> a série escolhida aqui é uma indicação. Quando as inscrições terminarem, a organização faz a análise técnica dos inscritos e define a série de cada um, antes da rodada 1. ${fixed.length ? `${pub.length > 1 ? 'Na ' + esc(dv.name.toLowerCase()) + ', ' + (fixed.length > 1 ? 'as séries ' : 'a série ') : fixed.length > 1 ? 'As séries ' : 'A série '}${fixed.join(' e ')} ${vagIg ? `${fixed.length > 1 ? 'têm' : 'tem'} ${vag[0][1]} vagas${fixed.length > 1 ? ' cada' : ''}` : `têm ${vag.slice(0, -1).map(x => x[1]).join(', ')} e ${vag[vag.length - 1][1]} vagas, nessa ordem`}.` : ''}${espC ? ` A ${esc(catShort(espC))} tem ${+espC.size || 10} vagas, definidas pela comissão; com menos de ${ESP_MIN} inscritos, ela não acontece nesta temporada.` : ''}</p>
<div class="aviso"><p><b>Privacidade:</b> seu nome aparece na lista de inscritos assim que você confirmar a inscrição; depois, nome, série e resultados ficam públicos nesta página. WhatsApp, e-mail, quadra e lote ficam só com a organização; o WhatsApp só aparece para o seu adversário da rodada se você autorizar depois, na área do jogador; e-mail, quadra e lote são apagados quando a inscrição entra na barragem, e do e-mail fica só um código que reconhece você na área do jogador. Os dados podem ficar em servidores fora do Brasil. <button class="lnk" data-a="privF">Ler o aviso completo</button></p>
<label class="tgl ac"><input type="checkbox" id="fAceite" data-f="aceite"${f.aceite === true ? ' checked' : ''}> Li o aviso de privacidade e concordo. Se o inscrito tem menos de 18 anos, sou o pai, a mãe ou o responsável legal.</label></div>
<div class="acts"><button class="btn ghost" data-a="close">Cancelar</button><button class="btn pri" data-a="iscSend"${modal.busy ? ' disabled' : ''}>${modal.busy ? 'Enviando…' : 'Enviar inscrição'}</button></div>`;
};
/* lista das inscrições (organização): prévia da importação, todas as fichas e, na prévia, os atalhos de teste */
const mIsc = () => {
  const pre = S.cats.every(c => !c.rds.length);
  const L = (ISC || []).filter(iscMine).sort((a, b) => (a.at || 0) - (b.at || 0)), pl = planInsc(S, L), known = new Set();
  S.cats.forEach(c => c.players.forEach(p => { if (!p.out) known.add(normName(p.name)); }));
  const ser = r => { const c = S.cats.find(x => x.id === r.cat) || S.cats.find(x => catKey(x.name) === catKey(r.serie)); return c ? catShort(c) : String(r.serie || '?'); };
  const stat = r => !r.conf ? '<i class="ist ist-wait">esperando confirmar o e-mail</i>' : known.has(normName(r.nome)) ? '<i class="ist ist-in">já na barragem</i>' : '<i class="ist ist-ok">confirmada</i>';
  const rows = L.map(r => `<div class="pr ir"><span class="pdn"><b>${esc(r.nome)} · Série ${esc(ser(r))}</b><small>${r.whats ? `<a class="zap" href="${esc(zapLink(r.whats))}" target="_blank" rel="noopener">WhatsApp ${esc(fmtZap(r.whats))}</a> · ` : ''}${r.imp ? 'importada em ' + esc(when(r.imp)) + ' · e-mail, quadra e lote apagados' : `Quadra ${esc(r.quadra)} · Lote ${esc(r.lote)} · ${esc(r.email)}`}</small><small>${esc(when(r.at))} · ${stat(r)}</small></span><span class="ctl">${!r.conf ? `<button class="btn" data-a="iscConf" data-id="${esc(r.id)}">${INS.sim ? 'Simular confirmação' : 'Confirmar manualmente'}</button>` : ''}${INS.sim || (eu && eu.papel === 'admin') ? `<button class="ic" data-a="iscDel" data-id="${esc(r.id)}" aria-label="Excluir a inscrição de ${esc(r.nome)}">✕</button>` : ''}</span></div>`).join('');
  return `<h2 class="h2">Inscrições pelo site${esc(DVN())}</h2>
<p class="note">Entram os confirmados, por ordem de inscrição, cada um na série que escolheu. ${!fixedCats(S).length ? '' : pre ? `Depois, revise as séries na aba Jogadores: o seletor de série passa o jogador para outra, e a página avisa se uma série de cima não ficar com ${sameSize(S) ? sizeTxt(S) : 'o número dela (' + esc(sizeTxt(S)) + ')'}.` : `Com a temporada em andamento, série de cima cheia manda os últimos para a série de baixo.`} Quem já está na barragem é pulado. Dá para desfazer antes de publicar.</p>
${vPlan(pl, { conf: 'Esperando confirmar o e-mail, não entram', serie: 'Série que não existe mais' })}
<div class="acts"><button class="btn ghost" data-a="close">Fechar</button><button class="btn pri" data-a="iscGo"${pl.total ? '' : ' disabled'}>Importar ${nJog(pl.total)}</button></div>
<h3 class="h3">Todas as inscrições (${L.length})</h3>
<div class="plist">${rows || '<p class="note">Nenhuma inscrição ainda.</p>'}</div>
<p class="note">Só os nomes vão para a página. WhatsApp, e-mail, quadra e lote ficam só aqui, com a organização. E-mail, quadra e lote são apagados quando a inscrição é importada${INS.sim ? '' : ' e a página é publicada'}; o WhatsApp fica, para a organização falar com o jogador e incluir no grupo.${INS.sim ? '' : ' Do e-mail fica só um código, para o jogador entrar na área do jogador.'}</p>
${L.some(r => r.conf && r.whats) ? '<div class="acts start"><button class="btn" data-a="iscZap">Copiar nomes e WhatsApp dos confirmados</button></div>' : ''}
${INS.sim ? '<p class="note">Na prévia, estas inscrições ficam só neste aparelho e “Simular confirmação” faz o papel do clique no e-mail. <button class="lnk" data-a="iscReset">Voltar às inscrições de exemplo</button></p>' : ''}`;
};
const mLogin = () => {
  const m = modal;
  if (m.step === 2) return `<h2 class="h2">Digite o código</h2>
<p>Se <b>${esc(m.email)}</b> for de alguém da organização, um código de 6 números chegou nesse e-mail. Ele vale por 10 minutos. Se não achar, olhe no spam.</p>
<div class="form one"><label>Código<input class="in" id="lgCod" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000"></label></div>
<div class="acts"><button class="btn ghost" data-a="lgBack">Trocar e-mail</button><button class="btn pri" data-a="lgOk"${m.busy ? ' disabled' : ''}>${m.busy ? 'Entrando…' : 'Entrar'}</button></div>`;
  return `<h2 class="h2">Entrar na organização</h2>
<p class="note">Só para administradores e gestores da barragem. Informe seu e-mail e mandamos um código para entrar. Neste aparelho, a entrada vale por 30 dias.</p>
<div class="form one"><label>E-mail<input class="in" id="lgMail" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" value="${esc(m.email || '')}"></label></div>
<div class="acts"><button class="btn ghost" data-a="close">Cancelar</button><button class="btn pri" data-a="lgSend"${m.busy ? ' disabled' : ''}>${m.busy ? 'Enviando…' : 'Enviar código'}</button></div>`;
};
const mImp = () => `<h2 class="h2">Importar dados</h2><p class="note">Cole os dados copiados com “Copiar dados (JSON)”. Isso substitui tudo o que está na página; dá para desfazer antes de publicar.</p><textarea class="in" id="impt" rows="8"></textarea><div class="acts"><button class="btn ghost" data-a="close">Cancelar</button><button class="btn pri" data-a="impgo">Importar</button></div>`;
const mShow = () => `<h2 class="h2">Dados da barragem</h2><p class="note">Não consegui copiar automaticamente. Selecione o texto abaixo e copie.</p><textarea class="in" rows="8" readonly>${esc(modal.txt)}</textarea><div class="acts"><button class="btn" data-a="close">Fechar</button></div>`;

const focusKey = el => {
  if (!el || el === document.body || !el.dataset) return null;
  if (el.id) return '#' + CSS.escape(el.id);
  const d = el.dataset, k = d.c ? `[data-c="${d.c}"]` : d.a ? `[data-a="${d.a}"]` : null;
  if (!k) return null;
  return k + ['id', 'i', 'n', 't', 'v', 'b', 'p'].map(x => (d[x] != null ? `[data-${x}="${CSS.escape(d[x])}"]` : '')).join('');
};
function renderModal() {
  const el = $('#modal'), old = el.querySelector('.sheet'), top = old ? old.scrollTop : 0, kind = el.dataset.k || '';
  const fk = old && old.contains(document.activeElement) ? focusKey(document.activeElement) : null;
  if (!modal) { el.innerHTML = ''; el.dataset.k = ''; document.body.classList.remove('lock'); return; }
  const inner = { res: mRes, who: mWho, ask: mAsk, imp: mImp, show: mShow, gh: mGh, po: mPo, ins: mIns, iscf: mIscF, isc: mIsc, priv: mPriv, login: mLogin, pj: mPj, pjlogin: mPjLogin, plrec: mPlRec }[modal.k]();
  el.innerHTML = `<div class="ov" data-a="ov"><div class="sheet" role="dialog" aria-modal="true" tabindex="-1">${inner}</div></div>`;
  el.dataset.k = modal.k;
  document.body.classList.add('lock');
  const sh = el.querySelector('.sheet');
  sh.scrollTop = top;
  const f = fk && sh.querySelector(fk);
  if (f) f.focus(); else if (kind !== modal.k) sh.focus();
}
function renderChrome() {
  CARGA = !!S.carga; WIN = +S.win || 25; NROD = nrodOf(S); DRAW = S.draw == null || S.draw === '' ? 10 : Math.max(0, Math.round(+S.draw) || 0); SIZE = S.size == null || S.size === '' ? 20 : Math.max(0, Math.round(+S.size) || 0);
  if (!S.cats[ui.cat]) ui.cat = 0;
  if (!admin && (ui.tab === 'jog' || ui.tab === 'cfg')) ui.tab = 'rank';
  if (ui.tab === 'log' && !logOn()) ui.tab = 'rank';
  store.set(UK, ui);
  $('#hd').innerHTML = vHead(cat());
  $('#tabs').innerHTML = vTabs();
  $('#bar').innerHTML = vBar();
  $('#ft').innerHTML = vFoot();
  const bar = $('#bar').firstElementChild;
  document.body.classList.toggle('hasbar', !!bar);
  document.body.style.setProperty('--barh', (bar ? bar.offsetHeight : 0) + 'px');
}
function render() {
  const fk = $('#modal').contains(document.activeElement) ? null : focusKey(document.activeElement);
  if (!SIM && !admin && S.oculta && PD().length) { bindS(); ui.cat = 0; ui.rd = 0; ui.rk = null; }
  renderChrome();
  const v = { rodadas: vRounds, finais: vFinals, regras: vRules, ajuda: vHelp, jog: vPlayers, cfg: vCfg, log: vLog, insc: showInsc() ? vInscritos : vRank }[ui.tab] || vRank;
  $('#main').innerHTML = (fresh ? vFresh() : '') + (G.demo || TEST || SIM ? vDemo() : '') + v(cat());
  if (fk) { const f = document.querySelector(fk); if (f) f.focus({ preventScroll: true }); }
  renderModal();
}

/* ---------- publicar, baixar ---------- */
const buildDoc = st => shellHTML(TITLE, JSON.stringify(st).replace(/</g, '\\u003c'), VER);
async function saveFile(name, text) {
  if (MODE === 'claude') {
    if (!DL) { toast('Download indisponível nesta visualização.'); return false; }
    try { await DL.save({ filename: name, data: text }); return true; } catch (e) {
      const k = e && e.code;
      if (k !== 'declined') toast(k === 'host_unavailable' ? 'Abra a página num navegador de computador para baixar.' : 'Não foi possível baixar o arquivo.');
      return false;
    }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/html' }));
  a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  return true;
}
const nextDoc = () => buildDoc(Object.assign(clone(G), { rev: E.rev + 1, at: Date.now() }));
const b64e = str => { const u = new TextEncoder().encode(str); let b = ''; for (let i = 0; i < u.length; i += 0x8000) b += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(b); };
const b64d = str => new TextDecoder().decode(Uint8Array.from(atob(String(str).replace(/\s/g, '')), ch => ch.charCodeAt(0)));
const ghErr = st => st === 401 ? 'O GitHub recusou o token. Confira se foi copiado inteiro e se não venceu.'
  : st === 403 ? 'O token não tem permissão de escrita neste repositório (Contents: Read and write).'
  : st === 404 ? 'Repositório não encontrado, ou o token não tem acesso a ele.'
  : st === 409 || st === 422 ? 'O arquivo mudou no GitHub durante a publicação. Tente de novo.'
  : 'O GitHub respondeu com erro ' + st + '. Tente de novo.';
async function gh(cfg, method, body) {
  const url = 'https://api.github.com/repos/' + cfg.repo + '/contents/' + cfg.path.split('/').map(encodeURIComponent).join('/');
  const headers = { Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + cfg.token };
  if (body) headers['Content-Type'] = 'application/json';
  const r = await fetch(url, { method, headers, cache: 'no-store', body: body ? JSON.stringify(body) : undefined });
  let j = null;
  try { j = await r.json(); } catch (e) { j = null; }
  return { ok: r.ok, status: r.status, j };
}
async function publishGH(cfg) {
  const st = Object.assign(clone(G), { rev: E.rev + 1, at: Date.now() });
  busy = true; render();
  try {
    const cur = await gh(cfg, 'GET');
    if (!cur.ok && cur.status !== 404) throw { m: ghErr(cur.status) };
    let sha = null;
    if (cur.ok && cur.j && cur.j.sha) {
      sha = cur.j.sha;
      let remote = null;
      try { const mm = b64d(cur.j.content || '').match(/<script id="state" type="application\/json">([\s\S]*?)<\/script>/); if (mm) remote = JSON.parse(mm[1]); } catch (e) { remote = null; }
      if (remote && (remote.rev || 0) > E.rev) throw { m: 'O site já tem uma versão mais nova, publicada de outro aparelho. Recarregue a página e refaça suas alterações.' };
    }
    const body = { message: 'Barragem: versão ' + st.rev, content: b64e(buildDoc(st)) };
    if (sha) body.sha = sha;
    const put = await gh(cfg, 'PUT', body);
    if (!put.ok) throw { m: ghErr(put.status) };
    E = st; G = clone(st); bindS(); hist = []; fresh = st.at; modal = null;
    store.set(DK, null); store.set(PK, { rev: st.rev, st, at: st.at });
    toast('Publicado. O site atualiza para todos em 1 a 2 minutos.');
  } catch (e) {
    toast(e && e.m ? e.m : 'Sem conexão com o GitHub. Tente de novo.');
  }
  busy = false; render();
}
async function ghCheck(cfg) {
  busy = true; render();
  try {
    const r = await gh(cfg, 'GET');
    if (r.ok || r.status === 404) { modal = null; toast(r.ok ? 'Configuração salva. A escrita é confirmada na primeira publicação.' : 'Configuração salva. O arquivo será criado na primeira publicação.'); }
    else toast(ghErr(r.status));
  } catch (e) { toast('Sem conexão com o GitHub. Tente de novo.'); }
  busy = false; render();
}
async function publishAPI() {
  const st = Object.assign(clone(G), { rev: E.rev + 1, at: Date.now() });
  busy = true; render();
  try {
    const itens = diffLog(E, st); semBy(st);   // quem lançou e quem confirmou fica no Histórico, não nos dados da página
    const r = await api('/api/pub', { html: buildDoc(st), log: itens }, true);
    if (!r.ok) throw { m: r.status === 401 ? 'Sua entrada venceu. Entre de novo e publique: suas alterações continuam aqui.'
      : r.status === 409 ? 'O site já tem uma versão mais nova, publicada de outro aparelho. Recarregue a página e refaça suas alterações.'
      : r.status === 403 ? 'Esta publicação apaga boa parte dos jogadores ou dos resultados. Só um administrador pode publicá-la: fale com ele ou toque em Descartar.'
      : r.j.err === 'gh' ? 'O GitHub recusou a publicação (erro ' + r.j.status + '). Avise o administrador.'
      : r.j.err === 'config' ? 'O servidor ainda está sem a chave do GitHub. Avise o administrador.'
      : 'O servidor respondeu com erro. Tente de novo.' };
    E = st; G = clone(st); bindS(); hist = []; fresh = st.at; modal = null;
    store.set(DK, null); store.set(PK, { rev: st.rev, st, at: st.at });
    toast('Publicado. O site atualiza para todos em 1 a 2 minutos.');
    limparImportadas(st); LOGS = null; PLC = null; JOG = null; if (ju) juLoad().then(render);
  } catch (e) {
    toast(e && e.m ? e.m : 'Sem conexão com o servidor. Tente de novo.');
  }
  busy = false; render();
}
/* depois de publicar: apaga e-mail, quadra e lote das inscrições importadas que de fato entraram na versão publicada */
async function limparImportadas(st) {
  const pend = store.get(LK);
  if (!INS || !Array.isArray(pend) || !pend.length) return;
  try {
    const dentro = r => st.divs.some(d => d.id === (r.div || st.divs[0].id) && d.cats.some(c => c.players.some(p => !p.out && normName(p.name) === normName(r.nome))));
    const ids = (await INS.list()).filter(r => pend.includes(r.id) && r.conf && !r.imp && dentro(r)).map(r => r.id);
    if (ids.length) await INS.purge(ids);
    store.set(LK, null); JOG = null; await iscLoad(); render();
  } catch (e) { /* sem conexão: fica para a próxima publicação */ }
}
/* sair da organização neste aparelho; venceu = o servidor não aceitou mais a entrada */
async function sair(venceu) {
  const tk = eu && eu.token;
  eu = null; store.set(SK, null); admin = false; adj = null; ISC = null; PLC = null; JOG = null;
  if (!venceu) modal = null;
  render();
  if (venceu) toast('Sua entrada venceu. Toque em Organização e entre de novo.'); else toast('Você saiu da organização neste aparelho');
  if (tk && !venceu) { try { await fetch(API + '/api/sair', { method: 'POST', headers: { Authorization: 'Bearer ' + tk } }); } catch (e) { /* sem conexão: a entrada vence sozinha */ } }
}
async function publish() {
  if (API) {
    if (eu) publishAPI(); else { modal = { k: 'login', step: 1 }; renderModal(); }
    return;
  }
  if (MODE !== 'claude') {
    const g = store.get(GHK);
    if (g && g.token && g.repo) publishGH(g); else { modal = { k: 'gh' }; renderModal(); }
    return;
  }
  const st = Object.assign(clone(G), { rev: E.rev + 1, at: Date.now() });
  if (!ART) { toast('Abra a página do artifact no claude.ai para publicar.'); return; }
  busy = true; render();
  try {
    const itens = diffLog(E, st);
    await ART.publish(buildDoc(st));
    { const L = store.get(LGK), n = Array.isArray(L) ? L : []; n.unshift({ id: 'p' + st.rev, at: st.at, email: 'organizador (prévia)', rev: st.rev, itens }); store.set(LGK, n.slice(0, 50)); LOGS = null; }
    E = st; G = clone(st); bindS(); hist = []; store.set(DK, null);
    toast('Publicado');
  } catch (e) {
    const k = e && e.code;
    if (k === 'conflict') toast('Outra pessoa publicou antes. A página vai recarregar com a versão nova.');
    else if (['not_writer', 'not_granted', 'consent_required', 'capability_disabled', 'capability_removed', 'not_declared'].includes(k)) { canAdmin = false; admin = false; toast('Esta visualização é somente leitura: só o organizador publica.'); }
    else if (k === 'rate_limited') toast('Muitas publicações seguidas. Espere um pouco e tente de novo.');
    else toast('Não foi possível publicar agora. Tente de novo.');
  }
  busy = false; render();
}
function undo() {
  if (!hist.length) return;
  G = JSON.parse(hist.pop()); bindS(); adj = null; modal = null; saveDraft(); render(); toast('Desfeito');
}
function movePlayer(id, d) {
  const P = cat().players, i = P.findIndex(p => p.id === id), j = i + d;
  if (i < 0 || j < 0 || j >= P.length) return;
  const t = P[i]; P[i] = P[j]; P[j] = t;
}
const curRd = () => cat().rds[ui.rd - 1];

/* ---------- ações ---------- */
const A = {
  cat: t => { ui.cat = +t.dataset.i; ui.rd = 0; ui.rk = null; adj = null; off = []; render(); },
  div: t => { if (SIM) return; ui.div = +t.dataset.i; bindS(); ui.cat = 0; ui.rd = 0; ui.rk = null; adj = null; off = []; render(); },
  rk: t => { const n = +t.dataset.n, K = closedCount(cat()); ui.rk = n >= K ? null : n; render(); },
  rkAt: t => { ui.tab = 'rank'; ui.rk = +t.dataset.n; render(); const y = $('.tabbar').offsetTop; if (window.scrollY > y) window.scrollTo(0, y); },
  tab: t => {
    ui.tab = t.dataset.t; adj = null; render(); pjFresco();
    const y = $('.tabbar').offsetTop; if (window.scrollY > y) window.scrollTo(0, y);
  },
  who: t => { modal = { k: 'who', id: t.dataset.id }; renderModal(); },
  rd: t => { ui.rd = +t.dataset.n; adj = null; render(); },
  res: t => {
    const rd = curRd(), i = +t.dataset.i, r = rd.m[i].r;
    modal = { k: 'res', ci: ui.cat, rn: rd.n, mi: i, f: r ? { t: r.t, w: r.w || null, sc: r.sc || null } : { t: 's', w: null, sc: null } };
    renderModal();
  },
  ft: t => { modal.f.t = t.dataset.v; renderModal(); },
  fw: t => { modal.f.w = t.dataset.v; renderModal(); },
  fs: t => { modal.f.sc = t.dataset.v; renderModal(); },
  rsave: () => {
    const r = resOf(modal.f); if (!r) return;
    const { ci, rn, mi } = modal; modal = null;
    { const c = S.cats[ci], rd = c && c.rds[rn - 1], m = rd && rd.m[mi]; if (m && pjOrg()) pjMarca(r, S, c, rd, m); }
    act(() => { S.cats[ci].rds[rn - 1].m[mi].r = r; }, 'Resultado salvo');
  },
  rclr: () => { const { ci, rn, mi } = modal; modal = null; act(() => { S.cats[ci].rds[rn - 1].m[mi].r = null; }, 'Resultado apagado'); },
  close: () => { modal = null; renderModal(); },
  ov: () => { modal = null; renderModal(); },
  yes: () => { const f = modal.fn; modal = null; f(); },
  adj: () => { adj = adj ? null : { pick: null }; render(); },
  pick: t => {
    const id = t.dataset.id;
    if (!adj.pick || adj.pick === id) { adj.pick = adj.pick === id ? null : id; render(); return; }
    const x = adj.pick; adj.pick = null;
    act(() => { swapIn(curRd(), x, id); }, 'Jogadores trocados');
  },
  closeRd: () => { act(() => { curRd().closed = true; }, 'Rodada fechada. Ranking atualizado.'); },
  reopen: () => act(() => { curRd().closed = false; }, 'Rodada reaberta'),
  delRd: () => ask(`Excluir a rodada ${ui.rd} com todos os confrontos e resultados dela?`, 'Excluir rodada', () => act(() => {
    const c = cat(), n = c.rds.length; c.rds.pop(); c.players.forEach(p => { if (p.since === n) p.since = n - 1; }); ui.rd = 0; adj = null;
  }, 'Rodada excluída')),
  tog: t => { const id = t.dataset.id; off = off.includes(id) ? off.filter(x => x !== id) : off.concat(id); render(); },
  gen: () => { const pd = pendFor(S, S.cats.indexOf(cat())); if (pd.length) { toast('Lance antes o resultado do desafio de entrada marcado.'); return; }
    if (!cat().rds.length && sizeIssues(S).some(x => x.over)) { toast(sizeIssues(S).some(x => x.over && x.esp) ? 'A Categoria Especial está fora do número escolhido pela comissão: acerte na aba Jogadores ou em Ajustes.' : `Uma série de cima passou ${sameSize(S) ? 'de ' + sizeTxt(S) + ' jogadores' : 'do número dela'}: acerte na aba Jogadores.`); return; } act(() => { const rd = makeRound(cat(), off, dueNew == null ? prazoPad(cat()) : dueNew); ui.rd = rd.n; off = []; dueNew = null; }, 'Confrontos gerados'); },
  up: t => act(() => movePlayer(t.dataset.id, -1)),
  dn: t => act(() => movePlayer(t.dataset.id, 1)),
  del: t => {
    const c = cat(), p = idx(c)[t.dataset.id]; if (!p) return;
    ask(`Remover ${p.name} da ${c.name}?`, 'Remover', () => act(() => { c.players = c.players.filter(x => x.id !== p.id); }, 'Jogador removido'));
  },
  out: t => {
    const c = cat(), ci = S.cats.indexOf(c), p = idx(c)[t.dataset.id]; if (!p) return;
    if (p.out) { const w = roomIn(S, ci, 1); if (w) { toast(w); return; } act(() => { p.out = false; }, p.name + ' voltou à temporada'); return; }
    if (!fixedCat(S, ci)) { act(() => { p.out = true; }, p.name + ' fora da temporada'); return; }
    const w = canQuit(S, ci); if (w) { toast(w); return; }
    const lo = S.cats[ci + 1], L = lo && standing(lo).a;
    ask(`${p.name} sai da temporada.${L && L.length ? ` Para a ${catShort(c)} continuar com ${catSize(S, ci)}, ${idx(lo)[L[0]].name}, 1º da ${catShort(lo)}, sobe em último, com a pontuação do último colocado.` : ''}`, 'Confirmar saída', () => act(() => { quitPlayer(S, ci, p.id); }, p.name + ' fora da temporada'));
  },
  add: () => {
    const names = $('#addn').value.split('\n').map(s => s.trim()).filter(Boolean);
    if (!names.length) { toast('Digite pelo menos um nome.'); return; }
    const w = roomIn(S, S.cats.indexOf(cat()), names.length); if (w) { toast(w); return; }
    act(() => { const c = cat(), k = c.rds.length; names.forEach(n => c.players.push({ id: uid(), name: n.slice(0, 60), since: k, out: false })); },
      names.length > 1 ? names.length + ' jogadores adicionados' : 'Jogador adicionado');
  },
  addcat: () => {
    const v = $('#newcat').value.trim(); if (!v) { toast('Digite o nome da categoria.'); return; }
    act(() => { S.cats.push({ id: uid(), name: v.slice(0, 40), players: [], rds: [] }); ui.cat = S.cats.length - 1; }, 'Categoria criada');
  },
  delcat: t => {
    const i = +t.dataset.i, x = S.cats[i]; if (!x || S.cats.length < 2) return;
    if (x.esp && !x.rds.length && !S.po) {   // a Especial não vingou: os jogadores dela passam para o topo da série de baixo
      const lo = S.cats[1], n = x.players.filter(p => !p.out).length;
      ask(`Excluir a ${x.name}?${n ? ` ${n === 1 ? 'O jogador dela passa' : 'Os ' + n + ' jogadores dela passam'} para o topo da ${catShort(lo)}.` : ''}`, 'Excluir categoria', () => act(() => { lo.players.unshift(...x.players.filter(p => !p.out)); S.cats.splice(i, 1); ui.cat = 0; ui.rd = 0; }, 'Categoria Especial excluída'));
      return;
    }
    ask(`Excluir a ${x.name}, com ${x.players.length} jogadores e ${x.rds.length} rodadas?`, 'Excluir categoria', () => act(() => { S.cats.splice(i, 1); ui.cat = 0; ui.rd = 0; }, 'Categoria excluída'));
  },
  espAdd: () => {
    if (espOf(S) || S.po || S.cats.some(c => c.rds.length)) return;
    act(() => { let id = S.id + '-esp'; while (S.cats.some(c => c.id === id)) id = uid(); S.cats.unshift({ id, name: 'Categoria Especial', esp: true, size: 10, players: [], rds: [] }); ui.cat = 0; }, 'Categoria Especial criada, com 10 jogadores. Troque para 8 ou 12 aqui em Ajustes, se for o caso.');
  },
  wipe: () => !soAdm() ? toast('Só um administrador pode apagar tudo.') : ask('Apagar todas as categorias, jogadores e resultados? Dá para desfazer antes de publicar.', 'Apagar tudo', () => act(() => {
    G = Object.assign(blankAll(G.title, G.sub), { rev: E.rev, insc: G.insc, contato: G.contato }); bindS(); ui.cat = 0; ui.rd = 0; ui.tab = 'jog'; adj = null; off = [];
  }, 'Pronto. Cadastre os jogadores na ordem do ranking inicial.')),
  dlhtml: () => { saveFile('index.html', nextDoc()); },
  dlpub: async () => { if (await saveFile('index.html', nextDoc())) toast('Envie este arquivo para a hospedagem, no lugar do anterior.'); },
  ghcfg: () => { modal = { k: 'gh' }; renderModal(); },
  ghforget: () => ask('Apagar o token do GitHub guardado neste aparelho?', 'Apagar token', () => { const g = store.get(GHK); store.set(GHK, g ? { repo: g.repo, path: g.path } : null); render(); toast('Token apagado deste aparelho'); }),
  ghgo: () => {
    const repo = $('#ghrepo').value.trim().replace(/^https?:\/\/github\.com\//i, '').replace(/\.git$/i, '').replace(/\/+$/, '');
    const path = ($('#ghpath').value.trim() || 'index.html').replace(/^\/+/, '');
    const token = $('#ghtok').value.trim();
    if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) { toast('Informe o repositório no formato usuário/nome.'); return; }
    if (!token) { toast('Cole o token do GitHub.'); return; }
    const cfg = { repo, path, token };
    store.set(GHK, cfg);
    if (dirty()) publishGH(cfg); else ghCheck(cfg);
  },
  logcp: async t => {
    let txt = '';
    try { const r = await api('/api/log/dados?id=' + encodeURIComponent(t.dataset.id), null, true); if (!r.ok || !r.j.st) throw r; txt = r.j.st; } catch (e) { toast('Os dados desta versão não estão mais guardados.'); return; }
    try { await navigator.clipboard.writeText(txt); toast('Dados copiados. Para restaurar: Ajustes → Importar dados'); } catch (e) { modal = { k: 'show', txt }; renderModal(); }
  },
  cpjson: async () => {
    const txt = JSON.stringify(G);
    try { await navigator.clipboard.writeText(txt); toast('Dados copiados'); } catch (e) { modal = { k: 'show', txt }; renderModal(); }
  },
  imp: () => { modal = { k: 'imp' }; renderModal(); },
  insOpen: () => { modal = { k: 'ins', txt: '', plan: null }; renderModal(); },
  insPrev: () => { const t = ($('#insTxt').value || ''); if (!t.trim()) { toast('Cole as linhas da planilha.'); return; } modal.txt = t; modal.plan = planImport(S, t, S.cats.indexOf(cat())); renderModal(); },
  insGo: () => { const pl = modal.plan; if (!pl || !pl.total) return; modal = null; renderModal(); act(() => { applyImport(S, pl); }, pl.total + (pl.total === 1 ? ' jogador importado' : ' jogadores importados')); },
  iscOpen: () => { if (!INS) return; const pub = PD(); modal = { k: 'iscf', f: { nome: '', quadra: '', lote: '', div: (pub.includes(S) ? S : pub[0] || S).id, cat: '', whats: '', email: '' } }; renderModal(); },
  iscSend: async () => {
    const m = modal; if (!INS || !m || m.k !== 'iscf' || m.busy) return;
    ['nome', 'quadra', 'lote', 'div', 'cat', 'whats', 'email'].forEach(k => { const el = document.querySelector(`#modal [data-f="${k}"]`); if (el) m.f[k] = el.value; });
    const ac = document.querySelector('#modal [data-f="aceite"]'); if (ac) m.f.aceite = ac.checked;
    const r = checkInsc(G, m.f);
    if (r.err) { toast(r.err); const el = document.querySelector(`#modal [data-f="${r.campo}"]`); if (el) el.focus(); return; }
    m.busy = true; renderModal();
    try { const x = await INS.send(Object.assign(r.f, { aceite: Date.now(), aviso: AVISO_V })); m.f = Object.assign({}, x.r); m.st = x.dup ? 'dup' : 'sent'; store.set(MK, { nome: x.r.nome, div: x.r.div }); }
    catch (e) {
      const er = e && e.j && e.j.err;
      toast(er === 'fechadas' ? 'As inscrições não estão abertas no momento.' : er === 'limite' ? 'Muitas tentativas neste aparelho. Tente de novo daqui a 1 hora.'
        : er === 'mail' ? 'Não consegui mandar o e-mail de confirmação. Confira o endereço e tente de novo.' : er === 'dados' ? 'O servidor não aceitou os dados. Confira os campos e tente de novo.'
        : 'Não consegui enviar agora. Tente de novo em instantes.');
    }
    m.busy = false; await iscLoad(); await pubLoad();
    if (modal === m) render();
  },
  iscConf: async t => {
    let r = null;
    try { r = await INS.confirm(t.dataset.id); } catch (e) { toast('Não consegui confirmar agora. Tente de novo.'); return; }
    await iscLoad(); await pubLoad();
    if (modal && modal.k === 'iscf') { if (r) modal.f = Object.assign({}, r); modal.st = 'ok'; }
    render();
    if (modal && modal.k === 'isc') toast(r ? r.nome + ': inscrição confirmada' : 'Inscrição não encontrada');
  },
  iscList: () => { modal = { k: 'isc' }; renderModal(); iscLoad().then(() => { if (modal && modal.k === 'isc') renderModal(); }); },
  iscGo: async () => {
    const mine = (ISC || []).filter(iscMine), pl = planInsc(S, mine); if (!pl.total) return;
    const got = new Set(pl.lists.flat().map(normName)), ids = mine.filter(r => r.conf && got.has(normName(r.nome))).map(r => r.id);
    modal = null; renderModal();
    act(() => { applyImport(S, pl); }, nJog(pl.total) + (pl.total === 1 ? ' importado' : ' importados') + ' das inscrições');
    if (INS && ids.length && !INS.sim) { store.set(LK, [...new Set((store.get(LK) || []).concat(ids))]); return; }   // no site, o contato só é apagado depois de publicar
    if (INS && ids.length) { try { await INS.purge(ids); } catch (e) { toast('Não consegui apagar os contatos das inscrições importadas. Abra as inscrições e importe de novo mais tarde.'); } await iscLoad(); render(); }   // dado de contato só enquanto precisa
  },
  priv: () => { modal = { k: 'priv' }; renderModal(); },
  privF: () => { if (modal && modal.k === 'iscf') { modal = { k: 'priv', back: modal }; renderModal(); } },
  privBack: () => { modal = modal && modal.back; renderModal(); },
  iscDel: t => {
    const r = (ISC || []).find(x => x.id === t.dataset.id); if (!r) return;
    ask(`Excluir a inscrição de ${r.nome}? Ela sai da lista da organização${INS.sim ? '' : ' e não dá para desfazer'}.`, 'Excluir inscrição', async () => {
      try { await INS.del(r.id); } catch (e) { modal = { k: 'isc' }; render(); toast(e && e.status === 403 ? 'Só os administradores excluem inscrições.' : 'Não consegui excluir agora. Tente de novo.'); return; }
      await iscLoad(); modal = { k: 'isc' }; render(); toast('Inscrição excluída');
    });
  },
  iscZap: async () => {
    const txt = (ISC || []).filter(iscMine).filter(r => r.conf && r.whats).sort((a, b) => (a.at || 0) - (b.at || 0)).map(r => `${r.nome} · ${fmtZap(r.whats)}`).join('\n');
    if (!txt) return;
    try { await navigator.clipboard.writeText(txt); toast('Lista copiada: cole no WhatsApp ou numa planilha'); } catch (e) { modal = { k: 'show', txt }; renderModal(); }
  },
  iscReset: async () => { if (!INS || !INS.sim) return; await INS.reset(); await iscLoad(); render(); toast('As inscrições de exemplo voltaram'); },
  impgo: () => {
    if (!soAdm()) { toast('Só um administrador pode importar dados.'); return; }
    let d;
    try { d = JSON.parse($('#impt').value); } catch (e) { toast('Esse texto não é um JSON válido.'); return; }
    d = migrate(d);
    if (!d || !d.divs.every(v => v.cats.length && v.cats.every(c => Array.isArray(c.players) && Array.isArray(c.rds)))) { toast('Esses dados não são de uma barragem.'); return; }
    modal = null;
    act(() => { d.rev = E.rev; G = d; ui.div = 0; bindS(); ui.cat = 0; ui.rd = 0; }, 'Dados importados');
  },
  poRes: t => {
    const b = S.po.br[+t.dataset.b], ph = t.dataset.p, i = +t.dataset.i, r = bracketRes(b, ph, i);
    modal = { k: 'po', bi: +t.dataset.b, ph, i, f: Object.assign(r ? { t: r.t, w: r.w, sc: r.sc || null } : { t: 's', w: null, sc: null }, B3(ph) ? { z: bo3In(r) } : {}) };
    renderModal();
  },
  posave: () => {
    const r = B3(modal.ph) && modal.f.t === 's' ? bo3Of(modal.f.z || {}).r : resOf(modal.f); if (!r) return;
    const { bi, ph, i } = modal; modal = null;
    act(() => { setBracketResult(S.po.br[bi], ph, i, r); }, 'Resultado salvo');
  },
  poclr: () => { const { bi, ph, i } = modal; modal = null; act(() => { setBracketResult(S.po.br[bi], ph, i, null); }, 'Resultado apagado'); },
  poGen: () => {
    if (S.cats.some(c => c.rds.length && !c.rds[c.rds.length - 1].closed)) { toast('Feche as rodadas em andamento antes de gerar as finais.'); return; }
    const falta = S.cats.filter(c => c.players.length && c.rds.length < S.total);
    ask(falta.length ? `A temporada regular ainda não terminou (${falta.map(c => catShort(c) + ': ' + c.rds.length + ' de ' + S.total + ' rodadas').join(', ')}). Gerar as finais com a classificação atual mesmo assim?` : 'Gerar as finais com a classificação final da temporada regular?',
      'Gerar finais', () => act(() => { S.po = { at: Date.now(), br: buildBrackets(S) }; ui.tab = 'finais'; }, 'Finais geradas'));
  },
  nextGo: () => {
    if (!seasonDone(S)) return;
    const pl = planNext(S);
    ask(`Começar a próxima temporada${DVN() ? ' da ' + S.name : ''}? Séries: ${S.cats.map((c, ci) => catShort(c) + ' com ' + pl.lists[ci].length).join(', ')}. Todos voltam a 0 ponto e esta temporada vai para o histórico. Depois, revise as séries na aba Jogadores e troque o ano no título, em Ajustes. Dá para desfazer antes de publicar.`, 'Começar',
      () => act(() => { nextSeason(S, G.title); ui.tab = 'jog'; ui.cat = 0; ui.rd = 0; ui.rk = null; }, 'Nova temporada montada pelo acesso: revise as séries antes da rodada 1'));
  },
  poDel: () => ask('Excluir as finais e todos os resultados delas? A classificação da temporada regular não muda.', 'Excluir finais', () => act(() => { S.po = null; }, 'Finais excluídas')),
  calc: t => { calc[t.dataset.k] = t.dataset.v; render(); },
  rgo: t => { const el = document.getElementById('r-' + t.dataset.k); if (el) el.scrollIntoView({ behavior: RM() ? 'auto' : 'smooth', block: 'start' }); },
  simStart: () => simStart(),
  simExit: () => simExit(),
  simRestart: () => { simExit(); simStart(); },
  simPause: () => { SIM.paused = !SIM.paused; if (SIM.paused) { clearTimeout(SIM.timer); renderChrome(); } else simTick(); },
  simSpeed: () => { SIM.speed = SIM.speed === 1 ? 2 : SIM.speed === 2 ? 4 : 1; document.body.style.setProperty('--sp', SIM.speed); renderChrome(); },
  simSkip: () => { SIM.skip = true; SIM.paused = false; simTick(); },
  desMark: () => {
    const name = ($('#novato').value || '').trim().slice(0, 60); if (!name) { toast('Digite o nome do novato.'); return; }
    const c = cat(); act(() => { (S.pend = S.pend || []).push({ id: uid(), cat: c.id, name, at: Date.now() }); }, 'Desafio marcado: o sorteio fica travado até o resultado');
  },
  pdWin: t => pdDo(t.dataset.id, true),
  pdLose: t => pdDo(t.dataset.id, false),
  pdDel: t => { const p = (S.pend || []).find(x => x.id === t.dataset.id); if (!p) return; ask(`Cancelar o desafio de ${p.name}? O sorteio fica liberado.`, 'Cancelar desafio', () => act(() => { S.pend = S.pend.filter(x => x.id !== p.id); }, 'Desafio cancelado')); },
  desWin: () => {
    const name = ($('#novato').value || '').trim().slice(0, 60); if (!name) { toast('Digite o nome do novato.'); return; }
    const c = cat(), ci = S.cats.indexOf(c), lo = S.cats[ci + 1], ev = entryChallenge(clone(S), ci, name, true);
    ask(`${name} entra na ${catShort(c)} com ${ev.pts} pontos (os de ${ev.desafiado}). ${ev.desafiado} desce para a ${catShort(lo)} em 1º, com ${ev.ptsLo} pontos.${chainAsk(ev)} Confirmar?`, 'Confirmar troca',
      () => act(() => { entryChallenge(S, ci, name, true); }, `${name} entrou na ${catShort(c)}`));
  },
  desLose: () => {
    const name = ($('#novato').value || '').trim().slice(0, 60); if (!name) { toast('Digite o nome do novato.'); return; }
    const c = cat(), ci = S.cats.indexOf(c), lo = S.cats[ci + 1], ev = entryChallenge(clone(S), ci, name, false);
    ask(`${ev.desafiado} continua na ${catShort(c)}. ${name} entra na ${catShort(lo)} em último, com ${ev.ptsLo} pontos.${chainAsk(ev)} Confirmar?`, 'Confirmar',
      () => act(() => { entryChallenge(S, ci, name, false); }, `${name} entrou na ${catShort(lo)}`));
  },
  pub: () => { if (TEST) { toast('No teste nada é publicado. Use Descartar para voltar à prévia.'); return; } publish(); },
  discard: () => ask('Descartar as alterações que ainda não foram publicadas?', 'Descartar', () => {
    G = clone(E); bindS(); hist = []; adj = null; store.set(DK, null); store.set(LK, null); render(); toast('Alterações descartadas');
  }),
  undo: () => undo(),
  lgSend: async () => {
    const m = modal; if (!m || m.k !== 'login' || m.busy) return;
    const email = ($('#lgMail').value || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i.test(email)) { toast('Confira o e-mail.'); return; }
    m.email = email; m.busy = true; renderModal();
    let r = null;
    try { r = await api('/api/login', { email }); } catch (e) { r = null; }
    m.busy = false;
    if (r && r.ok) m.step = 2;
    else toast(!r ? 'Sem conexão com o servidor. Tente de novo.' : r.status === 429 ? 'Muitos pedidos de código. Tente de novo daqui a 1 hora.' : r.j.err === 'mail' ? 'Não consegui mandar o e-mail agora. Tente de novo em alguns minutos.' : 'O servidor respondeu com erro. Tente de novo.');
    if (modal === m) { renderModal(); const el = $('#lgCod'); if (el) el.focus(); }
  },
  lgBack: () => { if (modal && modal.k === 'login') { modal.step = 1; renderModal(); } },
  lgOk: async () => {
    const m = modal; if (!m || m.k !== 'login' || m.busy) return;
    const code = ($('#lgCod').value || '').replace(/\D/g, '');
    if (code.length !== 6) { toast('O código tem 6 números.'); return; }
    m.busy = true; renderModal();
    let r = null;
    try { r = await api('/api/login/ok', { email: m.email, code }); } catch (e) { r = null; }
    m.busy = false;
    if (!r || !r.ok || !r.j.token) { toast(!r ? 'Sem conexão com o servidor. Tente de novo.' : r.status === 401 ? 'Código errado ou vencido. Confira ou peça outro.' : 'O servidor respondeu com erro. Tente de novo.'); if (modal === m) renderModal(); return; }
    eu = { token: r.j.token, email: r.j.email, papel: r.j.papel }; store.set(SK, eu);
    admin = true; modal = null; render();
    toast('Você entrou como ' + (eu.papel === 'admin' ? 'administrador' : 'gestor'));
    await iscLoad(); render();
  },
  adm: () => {
    if (API) {
      if (admin) ask('Sair da organização neste aparelho? Alterações não publicadas continuam guardadas aqui.', 'Sair', () => sair());
      else { modal = { k: 'login', step: 1 }; renderModal(); }
      return;
    }
    admin = !admin; store.set(AK, admin); if (admin) store.set(OD, true); adj = null;
    if (TEST && !admin) { G = clone(E); bindS(); hist = []; store.set(DK, null); }   // sair do teste volta à prévia
    render();
    if (TEST) toast(admin ? 'Modo organizador de teste: o que você mexer fica só neste aparelho e não é publicado.' : 'Teste encerrado: a prévia voltou ao normal.');
  }
};
Object.assign(A, PJA);   // ações da área do jogador
const C = {
  ren: t => { const p = idx(cat())[t.dataset.id], v = t.value.trim(); if (!p) return; if (!v) { t.value = p.name; return; } act(() => { p.name = v.slice(0, 60); }, '', true); },
  espsz: t => { const e = espOf(S), n = +t.value; if (!e || ![8, 10, 12, 14, 16].includes(n)) return; act(() => { e.size = n; }, 'Categoria Especial com ' + n + ' jogadores nesta temporada', true); },
  cren: t => { const v = t.value.trim(), x = S.cats[+t.dataset.i]; if (!x) return; if (!v) { t.value = x.name; return; } act(() => { x.name = v.slice(0, 40); }, '', true); },
  title: t => act(() => { G.title = t.value.trim() || 'Barragem de Tênis'; }, '', true),
  divon: t => {
    if (!t.checked && PD().length === 1 && !S.oculta) { t.checked = true; toast('Pelo menos uma barragem precisa ficar no site.'); return; }
    act(() => { if (t.checked) delete S.oculta; else S.oculta = true; }, t.checked ? S.name + ' aparece no site' : S.name + ' oculta no site');
  },
  bola: t => act(() => { if (t.checked) { S.bola = hojeISO(); delete S.bola2; } else delete S.bola; },
    t.checked ? 'Bolas novas por conta do desafiante: ligado. Vale depois de publicar.' : 'Bolas novas por conta do desafiante: desligado. Vale depois de publicar.'),
  bola2: t => act(() => { if (t.checked) { S.bola2 = hojeISO(); delete S.bola; } else delete S.bola2; },
    t.checked ? 'Bolas novas levadas pelos dois: ligado. Vale depois de publicar.' : 'Bolas novas levadas pelos dois: desligado. Vale depois de publicar.'),
  poz: t => { if (!modal || modal.k !== 'po') return; const k = t.dataset.k, z = modal.f.z = modal.f.z || {}; if (t.value === '') delete z[k]; else z[k] = +t.value; renderModal(); const el = document.querySelector(`#modal [data-k="${k}"]`); if (el) el.focus(); },
  pjz: t => { if (modal && modal.k === 'pj') modal.z = t.checked; },
  pj: t => act(() => { if (t.checked) S.pj = true; else delete S.pj; }, t.checked ? 'Lançamento pelo jogador ligado. Vale depois de publicar.' : 'Lançamento pelo jogador desligado. Vale depois de publicar.'),
  carga: t => {
    if (S.cats.some(c => c.rds.length)) { t.checked = !!S.carga; toast('Só dá para mudar antes da rodada 1.'); return; }
    act(() => { if (t.checked) S.carga = true; else { delete S.carga; S.cats.forEach(c => c.players.forEach(p => { delete p.ini; })); } }, t.checked ? 'Largada com pontos ligada' : 'Largada com pontos desligada');
  },
  pini: t => {
    const c = cat(), p = idx(c)[t.dataset.id]; if (!p) return;
    const v = t.value.trim(), n = Math.round(+v);
    if (!S.carga || c.rds.length || (v !== '' && !(n >= -999 && n <= 9999))) { t.value = p.ini != null ? p.ini : ''; if (S.carga && !c.rds.length) toast('Use um número inteiro entre -999 e 9999.'); return; }
    act(() => { if (v === '') delete p.ini; else p.ini = n; }, '', true);
  },
  dname: t => { const v = t.value.trim().slice(0, 30); if (!v) { t.value = S.name; return; } act(() => { S.name = v; }); },
  win: t => { const n = Math.round(+t.value); if (!(n >= 1 && n <= 100)) { t.value = WIN; toast('Use um número entre 1 e 100.'); return; } act(() => { S.win = n; }, 'Vitória passa a valer ' + n + ' pontos'); },
  nrod: t => { const n = Math.round(+t.value); if (!(n >= 1 && n <= 9)) { t.value = NROD; toast('Use um número de 1 a 9.'); return; } act(() => { S.nrod = n; }, 'Confrontos sem repetir por ' + n + (n > 1 ? ' rodadas' : ' rodada')); },
  smin: t => { const n = Math.round(+t.value) || 0; if (!(n >= 0 && n <= 60)) { t.value = +S.smin || ''; toast('Use um número de 0 a 60.'); return; } act(() => { if (n) S.smin = n; else delete S.smin; }, n ? 'Faixa das regras: mínimo ' + n : 'Mínimo da faixa apagado'); },
  smax: t => { const n = Math.round(+t.value) || 0; if (!(n >= 0 && n <= 60)) { t.value = +S.smax || ''; toast('Use um número de 0 a 60.'); return; } act(() => { if (n) S.smax = n; else delete S.smax; }, n ? 'Faixa das regras: máximo ' + n : 'Máximo da faixa apagado'); },
  csz: t => {   // número de jogadores de uma série
    const ci = S.cats.findIndex(c => c.id === t.dataset.id), n = Math.round(+t.value); if (ci < 0) return;
    if (t.value === '' || !(n >= 0 && n <= 60)) { t.value = catSize(S, ci); toast('Use um número de 0 a 60.'); return; }
    act(() => { if (n === SIZE) delete S.cats[ci].size; else S.cats[ci].size = n; }, n ? 'Série ' + catShort(S.cats[ci]) + ' com ' + n + ' jogadores' : 'Série ' + catShort(S.cats[ci]) + ' sem limite de jogadores');
  },
  draw: t => { const n = Math.round(+t.value); if (!(n >= 0 && n <= 30)) { t.value = DRAW; toast('Use um número de 0 a 30.'); return; } act(() => { S.draw = n; }, n ? 'Sorteio até ' + n + ' posições de distância' : 'Sem sorteio: 1º x 2º, 3º x 4º…'); },
  ser: t => {
    const c = cat(), from = S.cats.indexOf(c), to = S.cats.findIndex(x => x.id === t.value), p = idx(c)[t.dataset.id];
    if (!p || to < 0 || to === from) return;
    act(() => { moveSerie(S, from, to, p.id); }, `${p.name} foi para a ${S.cats[to].name}`);
  },
  contato: t => { const v = t.value.trim().toLowerCase(); if (v && !/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i.test(v)) { toast('Confira o e-mail de contato.'); t.value = G.contato || ''; return; } act(() => { G.contato = v; }, '', true); },
  insc: t => act(() => { G.insc = !!t.checked; }, t.checked ? 'Inscrições abertas' : 'Inscrições fechadas'),
  sub: t => act(() => { G.sub = t.value.trim(); }, '', true),
  total: t => act(() => { const n = Math.round(+t.value) || 10, min = Math.max(1, ...S.cats.map(c => c.rds.length)); S.total = Math.min(40, Math.max(min, n)); t.value = S.total; }, '', true),
  due: t => act(() => { const rd = curRd(); if (rd) rd.due = t.value; })
};

document.addEventListener('click', e => {
  const t = e.target.closest('[data-a]');
  if (!t || t.disabled) return;
  if (t.dataset.a === 'ov' && e.target !== t) return;
  const f = A[t.dataset.a];
  if (f) f(t, e);
});
document.addEventListener('change', e => { const t = e.target, k = t.dataset && t.dataset.c; if (k && C[k]) C[k](t); });
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'due') dueNew = t.value;
  if (t.id === 'jogTxt') jogTxt = t.value;
  if (t.dataset && t.dataset.f && modal && modal.f) {   // ficha de inscrição: guarda o que foi digitado
    modal.f[t.dataset.f] = t.type === 'checkbox' ? t.checked : t.value;
    if (t.dataset.f === 'div') { modal.f.cat = ''; renderModal(); }   // trocou a barragem: as séries mudam
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal) { modal = null; renderModal(); } });

/* ---------- simulação animada da temporada (só na prévia) ---------- */
const RM = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
const mulberry = a => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
function simStart() {
  if (SIM || !(G.demo || admin)) return;
  if (!G.demo && S.cats.some(c => c.players.filter(p => !p.out).length < 2)) { toast('Para simular, cada série precisa de pelo menos 2 jogadores.'); return; }
  const rnd = mulberry(Date.now() % 2147483647), gauss = () => { let u = 0; for (let i = 0; i < 6; i++) u += rnd(); return u - 3; };
  const st = Object.assign(clone(S), { po: null, ev: [], cats: S.cats.map(c => Object.assign({ id: c.id, name: c.name, players: c.players.filter(p => !p.via && !(p.out && p.since)).map(p => Object.assign({ id: p.id, name: p.name, since: p.since || 0, out: false }, p.ini != null ? { ini: p.ini } : {})), rds: [] }, c.esp ? { esp: true, size: c.size } : c.size != null ? { size: c.size } : {})) });
  const skill = {};
  st.cats.forEach((c, ci) => {
    const init = c.players.filter(p => !p.since), N = Math.max(1, init.length - 1), base = 2.2 - 1.2 * ci;
    init.forEach((p, i) => { skill[p.id] = base + (1 - 2 * i / N) * 0.9 + gauss() * 0.7; });
    c.players.filter(p => p.since).forEach(p => { skill[p.id] = base + 0.7 + gauss() * 0.4; });
  });
  SIM = { real: S, realUi: Object.assign({}, ui), realAdmin: admin, rnd, gauss, skill, speed: 1, paused: false, skip: false, timer: 0, t: '', c: '', prog: 0, end: false };
  S = st; admin = false; modal = null; adj = null; Object.assign(ui, { cat: 0, tab: 'rank', rd: 0, rk: null });
  SIM.gen = story();
  simTick();
}
function simExit() {
  if (!SIM) return;
  clearTimeout(SIM.timer);
  S = SIM.real; admin = SIM.realAdmin; Object.assign(ui, SIM.realUi); SIM = null;
  $('#main').classList.remove('sim-in');
  render();
}
/* semifinais e finais: o equilíbrio sorteado em set profissional vira um placar em melhor de três sets */
function simSets(sc) {
  const pk = a => a[Math.floor(SIM.rnd() * a.length)], y = +sc.split('-')[1];
  if (y <= 3) return pk(['6-0', '6-1', '6-2']) + ' ' + pk(['6-1', '6-2', '6-3']);
  if (y <= 5) return pk(['6-3', '6-4', '7-5']) + ' ' + pk(['6-2', '6-3', '6-4']);
  const p = pk(['3-6', '4-6', '5-7', '6-7']), g = pk(['6-3', '6-4', '7-5', '7-6']);
  return (SIM.rnd() < 0.5 ? p + ' ' + g : g + ' ' + p) + ' ' + pk(['10-5', '10-7', '10-8', '11-9', '12-10']);
}
function simRes(a, b, ko) {
  const u = SIM.rnd();
  if (!ko) { if (u < 0.006) return { t: 'wo2' }; if (u < 0.03) return { t: 'wo', w: SIM.rnd() < 0.5 ? 'a' : 'b' }; if (u < 0.04) return { t: 'ab', w: SIM.rnd() < 0.5 ? 'a' : 'b' }; }
  const d = (SIM.skill[b] || 0) - (SIM.skill[a] || 0) + SIM.gauss() * 0.55, w = d > 0 ? 'b' : 'a', g = Math.abs(d);
  const o = g > 1.3 ? ['8-0', '8-1', '8-2', '8-2', '8-3'] : g > 0.7 ? ['8-2', '8-3', '8-4', '8-4', '8-5'] : g > 0.3 ? ['8-4', '8-5', '8-5', '8-6', '9-7'] : ['8-6', '8-6', '9-7', '9-8', '9-8'];
  return { t: 's', w, sc: o[Math.floor(SIM.rnd() * o.length)] };
}
const capCat = c => `<b>${esc(catShort(c))}:</b> `;
function capPair(k) {
  const c = cat(), rd = c.rds[k - 1], by = idx(c), n = id => esc(by[id] ? by[id].name : '?'), s = [];
  const L = rd.order.filter(id => !rd.off.includes(id) && id !== rd.bye), pv = recentPairs(c, k - 1);
  if (rd.draw >= 0) {
    s.push(rd.draw === 0 ? 'rodada 1, sorteio livre entre todos.' : k === 1 ? `sorteio pela ordem do ranking inicial: de cima para baixo, cada um pega alguém livre a até ${rd.draw} posições.` : `sorteio de cima para baixo: cada um pega alguém livre a até ${rd.draw} posições, sem repetir confronto ${rodAnt('da')}.`);
    if (rd.draw > 0 && rd.m.length) { const g = m => L.indexOf(m.b) - L.indexOf(m.a), f = rd.m.reduce((x, m) => (g(m) > g(x) ? m : x)); s.push(`Par mais distante: ${n(f.a)} (${L.indexOf(f.a) + 1}º) x ${n(f.b)} (${L.indexOf(f.b) + 1}º).`); }
  } else {
    s.push(k === 1 ? 'a rodada 1 segue o ranking inicial: 1º x 2º, 3º x 4º e assim por diante.' : `ordem por pontos, de cima para baixo (1º x 2º, 3º x 4º…), sem repetir confronto ${rodAnt('da')}.`);
    for (let i = 0; i + 1 < L.length; i += 2) { const q = pv['n' + L[i] + '|' + L[i + 1]]; if (q) { s.push(`${n(L[i])} e ${n(L[i + 1])} se enfrentaram na R${q}, então a chave foi ajustada.`); break; } }
  }
  const nw = k > 1 ? c.players.filter(p => p.since === k - 1) : [];
  if (nw.length) s.push(`Novo jogador: ${nw.map(p => n(p.id)).join(', ')} entra com a pontuação do último colocado.`);
  if (rd.bye) s.push(`Número ímpar (${rd.order.length} jogadores): ${n(rd.bye)}, último colocado, folga e ganha 5 pontos.`);
  return capCat(c) + s.join(' ');
}
function capRes(c, rd, m) {
  const by = idx(c), n = id => esc(by[id] ? by[id].name : '?'), pos = id => rd.order.indexOf(id) + 1, r = m.r, p = ptsOf(m);
  if (r.t === 'wo2') return capCat(c) + `W.O. duplo: ${n(m.a)} e ${n(m.b)} não compareceram. −5 para cada.`;
  const w = r.w === 'a' ? m.a : m.b, l = r.w === 'a' ? m.b : m.a, sl = r.w === 'a' ? 'b' : 'a';
  if (r.t === 'wo') return capCat(c) + `W.O.: ${n(l)} não compareceu. ${n(w)} ganha ${WIN} pontos e ${n(l)} perde 10.`;
  if (r.t === 'ab') return capCat(c) + `${n(l)} abandonou o jogo. ${n(w)} ganha ${WIN} pontos e ${n(l)} fica com 0.`;
  const y = +r.sc.split('-')[1], parts = [String(WIN)];
  if (y <= 2) parts.push('3 do elástico');
  if (r.w === 'b') parts.push('3 da zebra');
  const who = r.w === 'b' ? `zebra! ${n(w)} (desafiante, ${pos(w)}º) venceu ${n(l)} (${pos(l)}º)` : `${n(w)} (${pos(w)}º) venceu o desafiante ${n(l)} (${pos(l)}º)`;
  return capCat(c) + `${who} por ${r.sc}${r.sc === '9-8' ? ' no tie-break' : ''}: ${parts.length > 1 ? parts.join(' + ') + ' = ' : ''}${p[r.w]} pontos. ${n(l)} leva ${p[sl]}.`;
}
function capClose(c, k) {
  const by = idx(c), T = tables(c, k), a = T[k].order.filter(id => !by[id].out), b = T[k - 1].order.filter(id => !by[id].out);
  let best = null, up = 0;
  a.forEach((id, i) => { const j = b.indexOf(id); if (j >= 0 && j - i > up) { up = j - i; best = id; } });
  return capCat(c) + (best ? `maior subida: ${esc(by[best].name)} (▲${up}, agora ${a.indexOf(best) + 1}º). ` : '') + `Líder: ${esc(by[a[0]].name)}, com ${T[k].pts[a[0]]} pontos. Empate em pontos fica com quem estava na frente na rodada anterior.`;
}
function capBr(b, m, r, ph) {
  const w = r.w === 'a' ? m.a : m.b, l = r.w === 'a' ? m.b : m.a, how = r.t === 'wo' ? 'por W.O.' : r.t === 'ab' ? 'por abandono' : 'por ' + r.sc.replace(/ /g, ', ');
  let s = `<b>${esc(brTitle(b))}${ph[0] === 'g' ? ' · Grupo ' + (+ph[1] + 1) : ph === 'sf' && b.fmt === 'atp' ? ' · semifinal' : ''}:</b> ${esc(pname(w))} (${esc(seedLbl(w))}) venceu ${esc(pname(l))} (${esc(seedLbl(l))}) ${how}.`;
  if (b.k === 'a' && ph === 'sf') { const up = esc(catShort(catById(b.c[0]))); s += w.c === b.c[0] ? ` Está na final e mantém a vaga na ${up}.` : ` Está na final e sobe para a ${up}!`; }
  if (ph === 'f') s += b.k === 'f' ? ` ${esc(pname(w))} conquista o título!` : ` ${esc(pname(w))} vence o acesso.`;
  return s;
}
function capEnd() {
  const E = espOf(S), ord = S.cats.map(actOrder), Z = zones(S, ord), nm = {};
  S.cats.forEach(c => c.players.forEach(p => { nm[p.id] = p.name; }));
  const parts = S.po.br.map(b => {
    const R = resolveBracket(b);
    if (b.k === 'f') return R.champ ? `${CAMP()}${E ? ' da ' + esc(catShort(catById(b.c[0]))) : ''}: <b>${esc(pname(R.champ))}</b>.` : '';
    const up = catById(b.c[0]), lo = catById(b.c[1]), o = accessOut(b) || { sobe: [], desce: [] }, sobe = o.sobe, desce = o.desce;
    return `${E ? 'Disputa ' : ''}${esc(catShort(lo))} → ${esc(catShort(up))}: ${sobe.length ? 'sobem ' + sobe.map(x => esc(pname(x))).join(', ') : E ? 'ninguém troca de série' : 'ninguém sobe'}${desce.length ? '; descem ' + desce.map(x => esc(pname(x))).join(', ') : ''}.`;
  }).filter(Boolean);
  Z.forEach((z, ci) => {   // subida e descida diretas, pela classificação final
    if (ci > 0 && z.dir) parts.push(`${z.dir === 1 ? 'Sobe' : 'Sobem'} direto da ${esc(catShort(S.cats[ci]))} para a ${esc(catShort(S.cats[ci - 1]))}: ${ord[ci].slice(0, z.dir).map(id => esc(nm[id])).join(', ')}.`);
    if (z.rel) parts.push(`Desce da ${esc(catShort(S.cats[ci]))} para a ${esc(catShort(S.cats[ci + 1]))}: ${ord[ci].slice(-z.rel).map(id => esc(nm[id])).join(', ')}.`);
  });
  return parts.join(' ');
}
function* story() {
  const T = S.total, np = S.cats.reduce((t, c) => t + c.players.length, 0), nLate = S.cats.reduce((t, c) => t + c.players.filter(p => p.since).length, 0);
  yield { t: 'Temporada simulada', c: `${np - nLate} ${!G.demo ? (FEM() ? 'jogadoras' : 'jogadores') : FEM() ? 'jogadoras fictícias' : 'jogadores fictícios'} em ${S.cats.length} categorias${nLate ? ` (e mais ${nLate} que ${nLate > 1 ? 'entram' : 'entra'} durante a temporada)` : ''}. ${CARGA ? 'A largada é com a pontuação inicial ' + CARGA_TXT + '.' : 'Todos começam com 0 ponto.'} ${DRAW ? CARGA ? `Em todas as rodadas, cada um é sorteado contra alguém a até ${DRAW} posições.` : `A rodada 1 é sorteada entre todos da série; depois, cada um é sorteado contra alguém a até ${DRAW} posições. O ranking inicial só desempata pontos iguais.` : 'A rodada 1 segue o ranking inicial, que também desempata pontos iguais.'}`, d: 4200 };
  const DUE = Array.from({ length: T }, (_, i) => { const d = new Date(2027, i + 2, 0); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); });
  for (let k = 1; k <= T; k++) {
    if (G.demo && (k === 5 || k === 7) && S.cats.length > 1 && !canChallenge(S, 0)) {   // novatos fictícios só na prévia
      const won = k === 5, fem = /fem/i.test(S.name || ''), ev = entryChallenge(S, 0, won ? (fem ? 'Renata Valadares' : 'Rui Valadares') : (fem ? 'Tânia Arruda' : 'Tomás Arruda'), won);
      SIM.skill[ev.nid] = (won ? 2.6 : 1.2) + SIM.gauss() * 0.3; if (won) SIM.skill[ev.did] = SIM.skill[ev.old]; (ev.chain || []).forEach(x => { SIM.skill[x.did] = SIM.skill[x.old]; });
      ui.tab = 'rank'; ui.cat = 0; ui.rk = null;
      yield { t: 'Desafio de entrada de novato', c: evTxt(ev) + ' Esse jogo não conta como vitória nem derrota.', d: 6500, fx: 'flip', top: true, stop: true };
    }
    const rds = S.cats.map(c => makeRound(c, [], DUE[k - 1]));
    ui.tab = 'rodadas'; ui.rd = k; SIM.prog = (k - 1) / (T + 1.6);
    yield { t: `Rodada ${k} de ${T} · formação dos confrontos`, c: capPair(k), d: 3400, fx: 'reveal', top: true };
    const n = Math.max(...rds.map(r => r.m.length));
    for (let i = 0; i < n; i++) {
      rds.forEach(rd => { const m = rd.m[i]; if (m) m.r = simRes(m.a, m.b); });
      const c = cat(), rd = c.rds[k - 1], m = rd && rd.m[i];
      if (m) yield { t: `Rodada ${k} de ${T} · jogos`, c: capRes(c, rd, m), d: 1100, fx: { m: i } };
    }
    ui.tab = 'rank'; ui.rk = null;
    yield { t: `Rodada ${k} de ${T} · fechamento`, c: 'Com todos os resultados lançados, a rodada é fechada. Os pontos em amarelo entram no ranking.', d: 1500, top: true };
    rds.forEach(rd => { rd.closed = true; });
    ui.rk = null; SIM.prog = k / (T + 1.6);
    yield { t: `Rodada ${k} de ${T} · ranking atualizado`, c: capClose(cat(), k), d: 3600, fx: 'flip', stop: true };
  }
  S.po = { at: Date.now(), br: buildBrackets(S) };
  ui.tab = 'finais';
  yield { t: 'Fim da temporada regular', c: espOf(S) ? 'Os 4 primeiros da Especial e os 8 primeiros da A disputam as Finals. Quem está na faixa de subida direta já garantiu a vaga na série de cima. Os 2 últimos de cada série enfrentam 2 da série de baixo na disputa de acesso: quem vence o jogo fica com a vaga.' : 'Os 8 primeiros da A disputam a Finals. Os 2 últimos de cada categoria enfrentam os 2 primeiros da categoria de baixo na disputa de acesso: quem vence o jogo fica com a vaga.', d: 4600, top: true, stop: true };
  const PHN = { g1: 'Finals, 1ª rodada dos grupos', g2: 'Finals, 2ª rodada dos grupos', g3: 'Finals, 3ª rodada dos grupos', qf: 'quartas do acesso', sf: 'semifinais', f: 'final' };
  const PHS = ['g1', 'g2', 'g3', 'qf', 'sf', 'f'];
  const phGames = (b, ph) => b.fmt === 'atp'
    ? (ph[0] === 'g' ? [0, 1].flatMap(g => [0, 1].map(j => ['g' + g, 2 * (+ph[1] - 1) + j])) : ph === 'sf' ? [['sf', 0], ['sf', 1]] : ph === 'f' ? [['f', 0]] : [])
    : (ph[0] === 'g' ? [] : ph === 'qf' ? [0, 1, 2, 3].map(i => ['qf', i]) : ph === 'sf' ? [['sf', 0], ['sf', 1]] : [['f', 0]]);
  for (const ph of PHS) {
    for (let bi = 0; bi < S.po.br.length; bi++) {
      const b = S.po.br[bi];
      for (const [p, i] of phGames(b, ph)) {
        const R = resolveBracket(b), m = bracketMatch(R, p, i);
        if (!m || !m.a || !m.b) continue;
        const r = simRes(m.a.p, m.b.p, true);
        if (B3(p)) r.sc = simSets(r.sc);
        setBracketResult(b, p, i, r);
        SIM.prog = (T + 1.4 * (PHS.indexOf(ph) + 1) / PHS.length) / (T + 1.6);
        yield { t: 'Finais · ' + PHN[ph], c: capBr(b, m, r, p), d: 1800, fx: { bk: bi, key: phKey(p, i) } };
      }
      if (ph === 'g3' && b.fmt === 'atp') {
        const R = resolveBracket(b);
        yield { t: 'Finais · grupos encerrados', c: `<b>${esc(brTitle(b))}:</b> ` + R.groups.map((g, gi) => `no Grupo ${gi + 1}, ${g.table.slice(0, 2).map(t => esc(pname(t.ref))).join(' e ')}`).join('; ') + ' vão às semifinais (1º de um grupo contra o 2º do outro).', d: 3600, fx: { bk: bi, key: 's0' }, stop: true };
      }
    }
  }
  SIM.prog = 1; SIM.end = true;
  yield { t: 'Temporada encerrada', c: capEnd(), d: 0, stop: true, end: true };
}
const flipCap = () => { const m = new Map(); document.querySelectorAll('#main [data-flip]').forEach(el => m.set(el.dataset.flip, el.getBoundingClientRect().top)); return m; };
function flipPlay(before) {
  if (!before || !before.size || RM() || !Element.prototype.animate) return;
  document.querySelectorAll('#main [data-flip]').forEach(el => {
    const t0 = before.get(el.dataset.flip); if (t0 == null) return;
    const dy = t0 - el.getBoundingClientRect().top; if (Math.abs(dy) < 2) return;
    el.animate([{ transform: `translateY(${dy}px)` }, { transform: 'translateY(0)' }], { duration: 900 / SIM.speed, easing: 'cubic-bezier(.2,.8,.2,1)' });
    if (dy > 0) el.animate([{ backgroundColor: 'rgba(216,235,69,.5)' }, { backgroundColor: 'rgba(216,235,69,0)' }], { duration: 2200 / SIM.speed });
  });
}
function pulse(el) {
  if (!el) return;
  el.classList.add('flash');
  const r = el.getBoundingClientRect(), bh = ($('#bar').firstElementChild || {}).offsetHeight || 0;
  if (r.top < 60 || r.bottom > innerHeight - bh) el.scrollIntoView({ block: 'center', behavior: RM() ? 'auto' : 'smooth' });
}
function simTick() {
  if (!SIM) return;
  clearTimeout(SIM.timer);
  if (SIM.paused || SIM.end) return;
  let s = null, before = null;
  for (;;) {
    before = flipCap();
    const r = SIM.gen.next();
    if (r.done) { SIM.end = true; break; }
    s = r.value;
    if (!SIM.skip || s.stop) break;
  }
  SIM.skip = false;
  if (s) { SIM.t = s.t; SIM.c = s.c; }
  document.body.style.setProperty('--sp', SIM.speed);
  const main = $('#main');
  main.classList.remove('sim-in');
  render();
  if (s) {
    if (s.top) { const y = $('.tabbar').offsetTop; if (window.scrollY > y) window.scrollTo({ top: y, behavior: RM() ? 'auto' : 'smooth' }); }
    if (s.fx === 'reveal') main.classList.add('sim-in');
    else if (s.fx === 'flip') flipPlay(before);
    else if (s.fx && s.fx.m != null) pulse(main.querySelectorAll('.mt')[s.fx.m]);
    else if (s.fx && s.fx.bk != null) { const bk = main.querySelectorAll('.bk')[s.fx.bk]; pulse(bk && bk.querySelector('.' + s.fx.key)); }
    if (!s.end) SIM.timer = setTimeout(simTick, s.d / SIM.speed);
  }
}
function vSim() {
  const ctl = SIM.end ? '<button class="btn pri" data-a="simRestart">Recomeçar</button>'
    : `<button class="btn pri" data-a="simPause">${SIM.paused ? 'Continuar' : 'Pausar'}</button><button class="btn" data-a="simSpeed" aria-label="Velocidade ${SIM.speed}x">${SIM.speed}x</button><button class="btn" data-a="simSkip">${ui.tab === 'finais' ? 'Pular para o fim' : 'Pular rodada'}</button>`;
  return `<div class="bar sim"><div class="in2"><div class="simp" aria-hidden="true"><i style="width:${Math.round(SIM.prog * 100)}%"></i></div><div class="simt" aria-live="polite"><b>${esc(SIM.t)}</b><span>${SIM.c}</span></div><div class="simc">${ctl}<button class="btn" data-a="simExit">Sair</button></div></div></div>`;
}

/* ícone e modo app: um index.html publicado antes desta versão ainda não tem as marcações, então a página completa */
{ const tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.setAttribute('content', '#ffffff'); }   // index.html publicado antes das cores novas
if (MODE === 'web' && !document.querySelector('link[rel="manifest"]')) {
  [['link', { rel: 'manifest', href: 'manifest.webmanifest' }], ['link', { rel: 'apple-touch-icon', href: 'apple-touch-icon.png' }], ['link', { rel: 'icon', type: 'image/png', sizes: '192x192', href: 'icon-192.png' }],
    ['meta', { name: 'theme-color', content: '#ffffff' }], ['meta', { name: 'mobile-web-app-capable', content: 'yes' }], ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }], ['meta', { name: 'apple-mobile-web-app-title', content: 'Barragem' }]]
    .forEach(([t, at]) => { const el = document.createElement(t); Object.keys(at).forEach(k => el.setAttribute(k, at[k])); document.head.appendChild(el); });
}
/* aberto como app na tela do celular não há botão de recarregar: ao voltar depois de 10 minutos, a página busca a versão mais recente */
let saiuEm = 0;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { saiuEm = Date.now(); return; }
  const fora = saiuEm ? Date.now() - saiuEm : 0; saiuEm = 0;
  if (MODE !== 'web' || fora < 6e5 || modal || SIM || busy || (admin && dirty())) { if (fora > 6e4 && INS && !SIM) pubLoad().then(() => { if (!modal) render(); }); if (fora > 5e3) verNovo(); return; }
  location.replace(location.pathname + '?r=' + Date.now() + location.hash);
});
/* O app na tela do celular e o navegador guardam o index.html por alguns minutos. Ao abrir e ao voltar para a página, ela pergunta ao site,
   sem passar pelo que está guardado, se já existe uma publicação mais nova; se existe, recarrega por um endereço novo, que não está guardado. */
let vendo = false;
async function verNovo() {
  if (MODE !== 'web' || location.protocol === 'file:' || vendo || modal || SIM || busy || (admin && dirty())) return;
  vendo = true;
  try {
    const r = await fetch(location.pathname + '?t=' + Date.now(), { cache: 'no-store' });
    const m = r.ok && /<script id="state" type="application\/json">([\s\S]*?)<\/script>/.exec(await r.text());
    const rev = m ? +(JSON.parse(m[1]).rev || 0) : 0;
    let ja = 0; try { ja = +sessionStorage.getItem('barragem-rev') || 0; } catch (e) { }
    if (rev > E.rev && rev !== ja && !modal && !SIM && !busy && !(admin && dirty())) {   // uma tentativa por publicação: se o site ainda entregar a antiga, não fica recarregando
      try { sessionStorage.setItem('barragem-rev', String(rev)); } catch (e) { }
      location.replace(location.pathname + '?r=' + rev + location.hash);
    }
  } catch (e) { /* sem rede: fica com o que tem */ }
  vendo = false;
}
async function boot() {
  setTimeout(verNovo, 1500);
  if (API) {
    admin = !!eu; render(); pubLoad().then(render);
    if (ju) juLoad().then(render);
    if (eu) { api('/api/eu', null, true).then(r => { if (r.ok && eu && r.j.papel) { eu.papel = r.j.papel; store.set(SK, eu); } }).catch(() => {}); iscLoad().then(render); }
    else if (location.hash === '#organizador') { modal = { k: 'login', step: 1 }; renderModal(); }
    return;
  }
  if (MODE === 'web') { admin = store.get(AK) === true || location.hash === '#organizador'; if (admin) store.set(OD, true); render(); if (G.demo && location.hash === '#simulacao') simStart(); return; }
  const use = n => Promise.resolve().then(() => window.claude.use(n)).catch(() => null);
  const got = await Promise.all([use('artifact'), use('user'), use('downloads')]);
  ART = got[0]; DL = got[2];
  let ed = false;
  if (got[1]) { try { ed = (await got[1].canEdit()) || (await got[1].isOwner()); } catch (e) { ed = false; } }
  TEST = !ed && !!E.demo;   // pela prévia publicada, não pelo rascunho (que pode estar zerado)
  canAdmin = !!(ART && (ed || location.hash === '#organizador')) || TEST;
  admin = TEST ? store.get(AK) === true : canAdmin && store.get(AK) !== false;
  if (TEST && !admin && dirty()) { G = clone(E); bindS(); hist = []; store.set(DK, null); }
  await iscLoad(); await pubLoad();
  render();
  if (G.demo && location.hash === '#simulacao') simStart();
}
render();
boot();

})();
