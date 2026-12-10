/* ui.js — IDE shell: activity bar, sidebar views, command palette, settings/modes, menus, shortcuts */
const IC={ex:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',se:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',sc:'<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="9" r="2"/><path d="M6 7v10M18 11c0 4-8 2-12 6"/>',dl:'<path d="M12 4v11m0 0l-4-4m4 4l4-4M5 19h14"/>',cp:'<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>'};
const svg=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;
const AB=[['ex','Explorer'],['se','Search'],['sc','Source Control'],['dl','Download Resume'],['cp','Himanshu’s Copilot']];
const TT={ex:'PORTFOLIO',se:'SEARCH',sc:'SOURCE CONTROL'};
const RESUME='assets/Agrawal_Himanshu_Resume.pdf',RN='Agrawal_Himanshu_Resume.pdf';

/* ---------- settings & modes ---------- */
const DEF={theme:'Himanshu Dark',zen:0,pres:0,rm:0,bg:1,cur:1,fs:13};let cfg={...DEF};
try{Object.assign(cfg,JSON.parse(localStorage.getItem('hp-cfg')||'{}'))}catch(e){}
function save(){try{localStorage.setItem('hp-cfg',JSON.stringify(cfg))}catch(e){}}
function ap(){const b=document.body.classList;b.toggle('zen',!!cfg.zen);b.toggle('rm',!!cfg.rm);b.toggle('nobg',!cfg.bg);b.toggle('nocur',!cfg.cur);document.body.style.fontSize=(cfg.fs+(cfg.pres?4:0))+'px';save()}
function tg(k){cfg[k]=cfg[k]?0:1;ap();if($('#set').classList.contains('on'))S(1)}
function theme(k){cfg.theme=k;const t=TH[k],r=document.documentElement.style;['--bg','--side','--bg2','--fg','--mut','--acc','--a1','--a2','--a3'].forEach((v,i)=>r.setProperty(v,t[i]));$('#tn').textContent=t[9]+' '+k;pc();save()}
function nextTh(){const k=Object.keys(TH);theme(k[(k.indexOf(cfg.theme)+1)%k.length]);toast('Theme: '+cfg.theme)}
function S(keep){const s=$('#set'),sw=(k,l,v=cfg[k])=>`<div data-tg=${k}><span>${l}</span><i class="sw ${v?'on':''}"></i></div>`;
s.innerHTML=`<h5>🎨 COLOR THEME</h5>${Object.keys(TH).map(k=>`<div data-th="${k}"><span>${TH[k][9]} ${k}</span><span>${k==cfg.theme?'✓':''}</span></div>`).join('')}
<h5>🧩 MODES</h5>${sw('zen','Zen Mode · hide panels')}${sw('pres','Presentation Mode · larger text')}${sw('rm','Reduce Motion')}
<h5>✨ EFFECTS</h5>${sw('bg','Animated Background')}${sw('cur','Custom Cursor')}
<h5>🔠 EDITOR</h5><div><span>Font Size <b>${cfg.fs}px</b></span><span><button class=btn style="padding:0 8px;margin:0" data-fz=-1>A−</button> <button class=btn style="padding:0 8px;margin:0" data-fz=1>A+</button></span></div>
<h5>⚡ QUICK ACTIONS</h5><div data-a=pal>Command Palette<kbd>Ctrl+P</kbd></div><div data-a=term>Toggle Terminal<kbd>Ctrl+\`</kbd></div><div data-a=cp>Copilot Chat<kbd>Ctrl+Shift+C</kbd></div><div data-a=res>Download Resume</div><div data-a=fs>Toggle Fullscreen<kbd>F11</kbd></div><div data-a=reset>Reset Settings</div>
<h5>⌨ SHORTCUTS</h5><div>Search<kbd>Ctrl+Shift+F</kbd></div><div>Source Control<kbd>Ctrl+Shift+G</kbd></div><div>Toggle sidebar<kbd>Ctrl+B</kbd></div><div>Close overlay<kbd>Esc</kbd></div><div>Terminal history<kbd>↑ / ↓</kbd></div><h5>Portfolio v2.0 · HTML + CSS + JS</h5>`;
if(keep!==1)s.classList.toggle('on')}

/* ---------- activity bar & sidebar ---------- */
let vw='ex';
function hl(){const open=!$('#sb').classList.contains('off');document.querySelectorAll('#act [data-b]').forEach(b=>{const k=b.dataset.b;b.classList.toggle('on',(TT[k]&&open&&vw==k)||(k=='cp'&&$('#cp').classList.contains('on')))})}
function view(k,focus){const sb=$('#sb');if(vw==k&&!sb.classList.contains('off')&&!focus)sb.classList.add('off');else{sb.classList.remove('off');vw=k}
document.querySelectorAll('.sv').forEach(e=>e.classList.toggle('on',e.id=='v-'+vw));$('#sbt').textContent=TT[vw];if(vw=='sc')sc();if(focus&&vw=='se')setTimeout(()=>$('#si').focus(),50);hl()}
function T(id){const e=$('#'+id);e.classList.toggle(id=='sb'?'off':'on');if(id=='term'&&e.classList.contains('on'))setTimeout(()=>$('#ti').focus(),300);hl()}
function openT(){$('#term').classList.add('on');hl()}
function ptab(p){document.querySelectorAll('.tp').forEach(e=>e.classList.toggle('on',e.id==p));document.querySelectorAll('[data-p]').forEach(e=>e.classList.toggle('on',e.dataset.p==p));$('#tf').style.display=p=='to'?'flex':'none'}
function srch(q){q=q.toLowerCase().trim();const r=[];if(q.length>1){P.forEach(p=>{if((p[0]+p[2]+p[4]).toLowerCase().includes(q))r.push([p[0],'projects.js',p[3]])});X.forEach(x=>{if((x[0]+x[1]+x[4].join(' ')).toLowerCase().includes(q))r.push([x[0]+' @ '+x[1],'experience.ts',x[2]])});Object.entries(SK).forEach(([k,v])=>{const m=v.filter(s=>s.toLowerCase().includes(q));if(m.length)r.push([m.join(', '),'skills.json',k])})}
$('#sr').innerHTML=r.length?r.map(x=>`<div class="fi sr" data-o="${x[1]}"><span>${x[0]}<br><small class=mt>${x[1]} · ${x[2]}</small></span></div>`).join(''):q.length>1?'<p class=mt style="padding:8px 16px">No results found.</p>':''}
function sc(){$('#scv').innerHTML=`<div class=mt style="padding:6px 16px">⎇ main · up to date with origin</div><textarea id=cmsg rows=3 placeholder="Message (click Commit to email me)"></textarea><button class="btn p" id=cbtn style="margin:6px 16px;width:calc(100% - 32px)">✓ Commit</button><h4>GRAPH</h4>`+X.map(x=>`<div class="fi sr" data-o=experience.ts><span><span style=color:var(--a2)>●</span> ${x[0]}<br><small class=mt>${x[1]} · ${x[2]}</small></span></div>`).join('')}
function cm(){const m=$('#cmsg').value.trim();if(!m)return toast('Write a commit message first');location.href=`mailto:${E}?subject=${encodeURIComponent('Portfolio message')}&body=${encodeURIComponent(m)}`}

/* ---------- actions ---------- */
function dl(){const a=document.createElement('a');a.href=RESUME;a.download=RN;document.body.appendChild(a);a.click();a.remove();toast('⤓ Downloading '+RN)}
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2600)}
function fsT(){try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch(e){}}
function act(a){$('#set').classList.remove('on');({pal,term:()=>T('term'),cp:()=>T('cp'),res:dl,fs:fsT,reset:()=>{cfg={...DEF};theme(DEF.theme);ap();S(1);toast('Settings reset')}})[a]()}

/* ---------- command palette ---------- */
const CM=[['Open Himanshu’s Copilot','Ctrl+Shift+C',()=>T('cp'),'copilot ai chat'],['Toggle Terminal','Ctrl+`',()=>T('term'),'terminal console'],['Download Resume','',dl,'resume cv pdf'],['Toggle Sidebar','Ctrl+B',()=>T('sb'),'explorer'],['Search in Portfolio','Ctrl+Shift+F',()=>view('se',1),'find'],['Open Source Control','Ctrl+Shift+G',()=>view('sc',1),'git commits'],['Open Settings','',()=>S(),'preferences modes'],['Toggle Zen Mode','',()=>tg('zen'),'focus'],['Toggle Fullscreen','F11',fsT,''],['Color Theme: Next','',nextTh,'theme']];
let pi=0,pit=[];
function pal(){$('#ov').classList.add('on');$('#pi').value='';pl('');$('#pi').focus()}
function pl(q){q=q.toLowerCase();const c=q?CM.filter(x=>(x[0]+x[3]).toLowerCase().includes(q)):[CM[0]],f=FS.filter(x=>x[0].toLowerCase().includes(q));pit=[...c.map(x=>({c:x})),...f.map(x=>({f:x}))];pi=0;let h='',n=0;
if(c.length)h+='<h6>COMMANDS</h6>'+c.map(x=>`<div class=pr data-i=${n++}><span class=pic>${x[0].includes('Copilot')?svg('cp'):'›'}</span><span>${x[0]}</span><kbd>${x[1]}</kbd></div>`).join('');
if(f.length)h+='<h6>FILES</h6>'+f.map(x=>`<div class=pr data-i=${n++}><b class=fic style="background:${x[2]}33;color:${x[2]}">${x[1]}</b><span>${x[0]}</span><small>${x[5]}</small></div>`).join('');
$('#pl').innerHTML=h||'<p class=mt style="padding:12px">No matching results</p>';hp()}
function hp(){document.querySelectorAll('#pl .pr').forEach(e=>e.classList.toggle('on',+e.dataset.i==pi));const s=$('#pl .pr.on');if(s)s.scrollIntoView({block:'nearest'})}
function px(i){const it=pit[i];if(!it)return;$('#ov').classList.remove('on');it.c?it.c[2]():openF(it.f[0])}

/* ---------- menu bar ---------- */
const MN={File:[['Go to File…','Ctrl+P',pal],['Download Resume','',dl]],Edit:[['Search','Ctrl+Shift+F',()=>view('se',1)]],View:[['Command Palette','Ctrl+P',pal],['Toggle Sidebar','Ctrl+B',()=>T('sb')],['Zen Mode','',()=>tg('zen')],['Fullscreen','F11',fsT]],Go:FS.slice(0,6).map(f=>['Go to '+f[0],'',()=>openF(f[0])]),Run:[['Run “help” in Terminal','',()=>{openT();run('help')}]],Terminal:[['Toggle Terminal','Ctrl+`',()=>T('term')],['Clear Terminal','',()=>run('clear')]],Help:[['README.md','',()=>openF('README.md')],['Settings','',()=>S()]],Copilot:[['Open Copilot','Ctrl+Shift+C',()=>T('cp')]]};
let mcur=[];
function menu(el,k){const d=$('#md');if(d.dataset.k==k&&d.classList.contains('on'))return d.classList.remove('on');mcur=MN[k];d.dataset.k=k;d.innerHTML=mcur.map((m,i)=>`<div data-mi=${i}><span>${m[0]}</span><kbd>${m[1]}</kbd></div>`).join('');d.style.left=el.offsetLeft+'px';d.classList.add('on')}

/* ---------- events ---------- */
document.addEventListener('click',e=>{const t=e.target;let x;
if(!t.closest('#set,[data-b=gear]'))$('#set').classList.remove('on');
if(!t.closest('#md,[data-m]'))$('#md').classList.remove('on');
if(x=t.closest('[data-m]'))return menu(x,x.dataset.m);
if(x=t.closest('[data-mi]')){$('#md').classList.remove('on');return mcur[x.dataset.mi][2]()}
if(x=t.closest('[data-b]')){const k=x.dataset.b;return k=='gear'?S():k=='dl'?dl():k=='cp'?T('cp'):view(k)}
if(x=t.closest('[data-a]'))return act(x.dataset.a);
if(x=t.closest('[data-th]')){theme(x.dataset.th);return S(1)}
if(x=t.closest('[data-tg]'))return tg(x.dataset.tg);
if(x=t.closest('[data-fz]')){cfg.fs=Math.max(11,Math.min(18,cfg.fs+ +x.dataset.fz));ap();return S(1)}
if(x=t.closest('[data-x]')){const n=x.dataset.x;tabs=tabs.filter(k=>k!=n);if(!tabs.length)tabs=['home.tsx'];if(cur==n)cur=tabs[tabs.length-1];return show()}
if(x=t.closest('#pl .pr'))return px(+x.dataset.i);
if(x=t.closest('[data-o]'))return openF(x.dataset.o);
if(x=t.closest('[data-f]')){document.querySelectorAll('.flt button').forEach(b=>b.classList.toggle('on',b==x));return fp(x.dataset.f)}
if(x=t.closest('[data-q]'))return ask(x.dataset.q);
if(x=t.closest('[data-p]'))return ptab(x.dataset.p);
if(t.id=='tx')return T('term');if(t.id=='cbtn')return cm();if(t.id=='ov')$('#ov').classList.remove('on')});
document.addEventListener('submit',e=>{e.preventDefault();const i=e.target.id;
if(i=='mf')location.href=`mailto:${E}?subject=${encodeURIComponent($('#fs').value||'Portfolio enquiry from '+$('#fn').value)}&body=${encodeURIComponent($('#fm').value+'\n\n— '+$('#fn').value+' ('+$('#fe').value+')')}`;
if(i=='cf'){const v=$('#ci').value.trim();if(v){$('#ci').value='';ask(v)}}
if(i=='tf'){const v=$('#ti').value;$('#ti').value='';run(v)}});
$('#pi').oninput=e=>pl(e.target.value);$('#si').oninput=e=>srch(e.target.value);
document.addEventListener('keydown',e=>{const k=e.key.toLowerCase(),c=e.ctrlKey||e.metaKey,o=$('#ov').classList.contains('on');
if(c&&e.shiftKey&&k=='c'){e.preventDefault();return T('cp')}
if(c&&e.shiftKey&&k=='f'){e.preventDefault();return view('se',1)}
if(c&&e.shiftKey&&k=='g'){e.preventDefault();return view('sc',1)}
if(c&&k=='p'){e.preventDefault();return pal()}
if(c&&k=='`'){e.preventDefault();return T('term')}
if(c&&k=='b'){e.preventDefault();return T('sb')}
if(k=='f11'){e.preventDefault();return fsT()}
if(k=='escape'){$('#ov').classList.remove('on');$('#set').classList.remove('on');$('#md').classList.remove('on');return}
if(o){const n=Math.max(1,pit.length);if(k=='arrowdown'||k=='arrowup'){e.preventDefault();pi=(pi+(k=='arrowdown'?1:-1)+n)%n;hp()}if(k=='enter'){e.preventDefault();px(pi)}return}
if(document.activeElement==$('#ti')&&(k=='arrowup'||k=='arrowdown')){e.preventDefault();hi=Math.max(0,Math.min(H.length,hi+(k=='arrowup'?-1:1)));$('#ti').value=H[H.length-hi]||''}});

/* ---------- init ---------- */
$('#act').innerHTML=AB.map(([k,t])=>`<button data-b="${k}" title="${t}">${svg(k)}</button>`).join('')+'<div class=sp></div><button data-b=gear title=Settings>'+svg('gear')+'</button>';
$('#mb').innerHTML=Object.keys(MN).map(k=>`<span data-m="${k}">${k}</span>`).join('');
theme(cfg.theme);ap();show();rs();dr();view('ex',1);if(innerWidth<760){$('#sb').classList.add('off');hl()}
