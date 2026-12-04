/* Samirverse home page */
(async function(){
'use strict';
const K=window.KidsSDK,C=window.KG_CATALOG,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const t=(k,v)=>K.t(k,v);
const lang=()=>K.settings().lang==='ar'?'ar':'en';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const COIN='<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="#ffc93c" stroke="#a36b00" stroke-width="2.5"/><circle cx="16" cy="16" r="9" fill="none" stroke="#e0a100" stroke-width="2"/><path d="M16 10l1.8 3.8 4.2.5-3.1 2.9.8 4.1-3.7-2.1-3.7 2.1.8-4.1-3.1-2.9 4.2-.5z" fill="#fff3c4"/></svg>';
const PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z" fill="#fff"/></svg>';
let P=null;

/* ---------- little sounds ---------- */
let actx=null;function tone(f,t0,d,type='triangle',vol=.1){if(!K.settings().sound)return;try{actx=actx||new(window.AudioContext||window.webkitAudioContext)();const o=actx.createOscillator(),g=actx.createGain(),s=actx.currentTime+t0;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(vol,s+.02);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g).connect(actx.destination);o.start(s);o.stop(s+d+.05)}catch(e){}}
const yay=()=>{tone(523,0,.15);tone(659,.1,.15);tone(784,.2,.15);tone(1046,.3,.35)};
const tick=()=>tone(880,0,.08,'sine',.06);

/* ---------- toast + confetti ---------- */
let toastT;function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('show'),2600)}
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const cv=$('#confetti'),g=cv.getContext('2d');cv.width=innerWidth;cv.height=innerHeight;const cols=['#ffc93c','#ff4f9a','#39d27a','#58c4ff','#7c5cff','#ff6b1a'];
  const ps=[...Array(140)].map(()=>({x:innerWidth/2+(Math.random()-.5)*200,y:innerHeight*.45,vx:(Math.random()-.5)*14,vy:-Math.random()*16-4,r:Math.random()*TAU,vr:(Math.random()-.5)*.4,c:cols[Math.floor(Math.random()*cols.length)],w:6+Math.random()*6,h:4+Math.random()*4}));
  let n=0;(function f(){g.clearRect(0,0,cv.width,cv.height);for(const p of ps){p.vy+=.45;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.fillStyle=p.c;g.fillRect(-p.w/2,-p.h/2,p.w,p.h);g.restore()}if(++n<110)requestAnimationFrame(f);else g.clearRect(0,0,cv.width,cv.height)})()}
const TAU=Math.PI*2;

/* ---------- words on the page ---------- */
function applyTexts(){$$('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n)});$$('[data-i18n-label]').forEach(el=>{el.setAttribute('aria-label',t(el.dataset.i18nLabel));el.title=t(el.dataset.i18nLabel)});document.title=t('appName');$('#lang-note').hidden=lang()!=='ar';$('#new-name').placeholder=t('namePh');$('#ver').textContent=t('version',{v:K.VERSION});const y=new Date().getFullYear();$('#yr').textContent=y>2026?'2026–'+y:'2026'}

/* ---------- render ---------- */
async function renderTop(){
  P=await K.profile();const a=C.AVATARS[(P&&P.avatar)|0];
  $('#bal').textContent=P?P.balance|0:0;
  $('#chip-av').innerHTML=C.art.avatar(a,38);$('#chip-name').textContent=P?P.name:'';
  $('#big-av').innerHTML=C.art.avatar(a,124);
  $('#hello-title').textContent=P?t('hello',{name:P.name}):t('welcome');$('#chest-card').hidden=!P;
  const b=P?P.balance|0:0;$('#hello-sub').innerHTML=`<b>${b===1?t('coin1'):t('coins',{n:b})}</b>`;
  const d=await K.dailyStatus();$('#daily-btn').disabled=!d.ready;$('#daily-btn').textContent=d.ready?t('dailyOpen'):t('dailyDone');
  $('#chest-card').classList.toggle('ready',d.ready);$('#chest').classList.toggle('open',!d.ready);
  $('#streak').textContent=d.streak>1?t('streak',{n:d.streak}):'';
}
async function renderGames(){
  const prog=await K.progressAll();const L=lang();
  $('#games').innerHTML=C.GAMES.map(g=>{const pr=prog.find(x=>x.gameId===g.id);
    return `<a class="game" href="${g.path}" style="--gc:${g.color};--gc2:${g.accent}">
      <div class="art">${C.art.gameArt(g.id)}${pr&&pr.plays?`<span class="plays">${esc(t('lastPlayed',{n:pr.plays}))}</span>`:''}</div>
      <div class="body"><h3>${esc(g.title[L])}</h3><p>${esc(g.blurb[L])}</p>
        <div class="tags">${g.skills[L].map(s=>`<span class="tag">${esc(s)}</span>`).join('')}</div>
        <p class="world" data-world="${g.id}" hidden>${GLOBE}<span></span></p>
        <div class="foot2"><span class="earn">${COIN}${esc(g.earn[L])}</span><span class="playbtn">${PLAY}${esc(t('play'))}</span></div></div></a>`}).join('');
}
/* worldwide counts from GoatCounter (anonymous); the last numbers are remembered for offline */
const GLOBE='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="#3fb4ff"/><path d="M6 8c2 0 2 2 4 2s1 3 3 3 1 3 3 3M14 4c0 2-2 2-2 4s3 1 4 0 3 0 4 1" fill="none" stroke="#2bd17e" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="12" r="9.5" fill="none" stroke="#0b5e99" stroke-width="1.5"/></svg>';
const nfmt=n=>Number(n).toLocaleString('en-US');
async function renderWorld(fresh){
  /* ask for the site total first; if nobody has been counted yet, every game is 0 too, so no need to ask about each one */
  let tot=await K.worldCount('TOTAL',fresh);if(tot==null&&fresh)tot=await K.worldCount('/',fresh);
  const show=(id,n)=>{const el=document.querySelector(`[data-world="${id}"]`);if(!el||n==null)return;el.querySelector('span').textContent=n===0?t('plays0'):n===1?t('plays1'):t('playsN',{n:nfmt(n)});el.hidden=false};
  for(const g of C.GAMES){if(tot===0)show(g.id,0);else K.worldCount('/games/'+g.id+'/',fresh).then(n=>show(g.id,n))}
  const v=$('#visits');if(v&&tot!=null){v.querySelector('span').textContent=tot>0?t('visitsN',{n:nfmt(tot)}):t('visits0');v.hidden=false}}
async function renderShop(){
  P=await K.profile();const L=lang(),own=new Set(P?P.stickers:[]),bal=P?P.balance|0:0;
  $('#album').textContent=t('album',{n:own.size,t:C.STICKERS.length});
  $('#stickers').innerHTML=C.STICKERS.map(s=>{const o=own.has(s.id),can=bal>=s.price;
    return `<div class="st ${o?'own':can?'':'locked'}">${C.art.sticker(s.id,84)}<b>${esc(s.name[L])}</b>${o?`<span class="badge">${esc(t('owned'))}</span>`:
      `<button class="btn ${can?'sun':''}" data-buy="${s.id}" ${can?'':'disabled'}><span class="price">${COIN}${s.price}</span>${esc(t('buy'))}</button>${can?'':`<span class="need">${esc(t('need',{n:s.price-bal}))}</span>`}`}</div>`}).join('');
  $$('[data-buy]').forEach(b=>b.addEventListener('click',async()=>{b.disabled=true;if(await K.buySticker(b.dataset.buy)){yay();confetti();toast(t('bought'));bump()}await renderAll()}));
}
async function renderAll(){await renderTop();await renderGames();renderWorld(false);await renderShop()}
renderWorld(true);setInterval(()=>{if(!document.hidden)renderWorld(true)},600000);
function bump(){const w=$('#wallet');w.classList.remove('bump');void w.offsetWidth;w.classList.add('bump')}

/* ---------- daily treasure ---------- */
$('#daily-btn').addEventListener('click',async()=>{const n=await K.claimDaily();if(n>0){$('#chest').classList.add('open');yay();confetti();toast(t('dailyGot',{n}));bump()}renderAll()});

/* ---------- players ---------- */
function openDlg(id){const d=$(id);if(!d.open)d.showModal()}
function closeDlg(id){const d=$(id);if(d.open)d.close()}
$$('[data-close]').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
let pickedAv=0,firstRun=false,editId=null;
function avName(a,i){const l=K.settings().lang;return a.name?(a.name[l]||a.name.en):'Look '+(i+1)}
function renderAvGrid(){$('#av-grid').innerHTML=C.AVATARS.map((a,i)=>`<button type="button" role="radio" aria-checked="${i===pickedAv}" aria-label="${esc(avName(a,i))}" title="${esc(avName(a,i))}" data-av="${i}">${C.art.avatar(a,100)}</button>`).join('');
  $$('[data-av]').forEach(b=>b.addEventListener('click',()=>{pickedAv=+b.dataset.av;tick();renderAvGrid()}))}
function setEditMode(on){$('#new-lang').hidden=on;$('#new-name').hidden=on;$('#new-name-lbl').hidden=on;$('#new-name').required=!on;$('#new-submit').textContent=on?t('save'):t('start')}
async function openEdit(){const p=await K.profile();if(!p)return openNew(true);editId=p.id;firstRun=false;pickedAv=p.avatar|0;$('#new-title').textContent=t('changeLook');$('#new-cancel').hidden=false;$('#new-name').value=p.name;setEditMode(true);renderAvGrid();openDlg('#dlg-new');setTimeout(()=>{const b=$('#av-grid [aria-checked="true"]');b&&b.focus()},50)}
$('#big-av-btn').addEventListener('click',openEdit);
/* language choice when creating a player (can be changed later in My profile) */
function renderNewLang(){const cur=K.settings().lang==='ar'?'ar':'en';$('#new-lang-seg').innerHTML=[['en','English'],['ar','العربية']].map(([v,l])=>`<button type="button" role="radio" aria-checked="${cur===v}" aria-pressed="${cur===v}" data-newlang="${v}">${l}</button>`).join('');
  $$('[data-newlang]').forEach(b=>b.onclick=()=>{K.setSetting('lang',b.dataset.newlang);tick();applyTexts();renderAll();renderNewLang();$('#new-title').textContent=firstRun?t('welcome'):t('addPlayer');$('#new-submit').textContent=t('start');$('#new-name').placeholder=t('namePh');renderAvGrid()})}
function openNew(first){editId=null;setEditMode(false);firstRun=!!first;pickedAv=Math.floor(Math.random()*C.AVATARS.length);$('#new-title').textContent=first?t('welcome'):t('addPlayer');$('#new-cancel').hidden=!!first;$('#new-name').value='';renderNewLang();renderAvGrid();closeDlg('#dlg-who');openDlg('#dlg-new');setTimeout(()=>$('#new-name').focus(),50)}
$('#dlg-new').addEventListener('cancel',e=>{if(firstRun)e.preventDefault()});
$('#new-cancel').addEventListener('click',()=>closeDlg('#dlg-new'));
$('#new-form').addEventListener('submit',async e=>{e.preventDefault();if(editId){await K.updateProfile(editId,{avatar:pickedAv});editId=null;closeDlg('#dlg-new');yay();toast(t('lookSaved'));await renderAll();return}const name=$('#new-name').value.trim();if(!name){$('#new-name').focus();return}await K.createProfile(name,pickedAv);closeDlg('#dlg-new');yay();await renderAll()});
async function openWho(){const all=await K.profiles();const cur=await K.profile();
  $('#who-list').innerHTML=all.map(p=>`<button class="who" data-pid="${p.id}" aria-current="${cur&&cur.id===p.id}">${C.art.avatar(C.AVATARS[p.avatar|0],52)}<span>${esc(p.name)}</span><span class="wc">${p.balance|0}</span></button>`).join('');
  $$('[data-pid]').forEach(b=>b.addEventListener('click',async()=>{await K.switchProfile(b.dataset.pid);tick();closeDlg('#dlg-who');renderAll()}));openDlg('#dlg-who')}
/* ---------- my profile: tap your picture to change your look, language, sound, voice and graphics ---------- */
async function openMe(){const p=await K.profile();if(!p)return openNew(true);
  $('#me-av-img').innerHTML=C.art.avatar(C.AVATARS[p.avatar|0],92);$('#me-name').textContent=p.name;const b=p.balance|0;$('#me-coins').textContent=b===1?t('coin1'):t('coins',{n:b});
  renderMe();openDlg('#dlg-me')}
function renderMe(){const el=$('#me-settings');
  el.innerHTML=`<div class="set"><b>${esc(t('language'))}</b>${seg('lang',[['en','English'],['ar','العربية']])}</div>
    <div class="set"><b>${esc(t('sound'))}</b>${seg('sound',[[true,t('on')],[false,t('off')]])}</div>
    <div class="set"><b>${esc(t('voice'))}</b>${seg('voice',[['boy',t('voiceBoy')],['girl',t('voiceGirl')],['man',t('voiceMan')],['woman',t('voiceWoman')]])}<button class="btn ghost small" id="voice-test" type="button">${esc(t('voiceTest'))}</button><small class="dim" id="voice-name"></small></div>
    <div class="set"><b>${esc(t('quality'))}</b>${seg('quality',[['auto',t('qAuto')],['high',t('qHigh')],['low',t('qLow')]])}</div>`;
  el.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>{let v=b.dataset.val;if(v==='true')v=true;else if(v==='false')v=false;K.setSetting(b.dataset.set,v);tick();applyTexts();renderAll();renderMe();$('#me-coins').textContent='';K.profile().then(p=>{if(p){const n=p.balance|0;$('#me-coins').textContent=n===1?t('coin1'):t('coins',{n})}});if(b.dataset.set==='voice')voiceTest()});
  $('#voice-test').onclick=voiceTest}
$('#player-chip').addEventListener('click',openMe);
function openWhatsNew(){const W=C.WHATSNEW&&C.WHATSNEW[0];if(!W)return;const L=lang();
  $('#wn-sub').textContent=t('wnSub',{v:W.v});
  $('#wn-list').innerHTML=W.items.map((it,i)=>`<li${i===0&&W.game?' class="hot"':''}><span class="ic" aria-hidden="true">${it.i}</span><span>${esc(it[L]||it.en)}</span></li>`).join('');
  const g=W.game&&C.GAMES.find(x=>x.id===W.game),pl=$('#wn-play');if(g){pl.hidden=false;pl.href=g.path;pl.innerHTML=PLAY.replace('#fff','currentColor')+esc(t('wnPlay',{game:g.title[L]}))}else pl.hidden=true;
  openDlg('#dlg-wn');tick()}
$('#ver').addEventListener('click',openWhatsNew);
/* ---------- share: the phone's own share menu, or copy / WhatsApp / email on computers ---------- */
async function share(){const url=C.SITE_URL,title=t('appName'),text=t('shareText');
  if(navigator.share){try{await navigator.share({title,text,url});return}catch(e){if(e&&e.name==='AbortError')return}}
  $('#share-url').value=url;$('#share-wa').href='https://wa.me/?text='+encodeURIComponent(text+' '+url);$('#share-mail').href='mailto:?subject='+encodeURIComponent(title)+'&body='+encodeURIComponent(text+'\n\n'+url);
  closeDlg('#dlg-me');openDlg('#dlg-share')}
async function copyLink(){const url=C.SITE_URL;try{await navigator.clipboard.writeText(url)}catch(e){const i=$('#share-url');i.focus();i.select();try{document.execCommand('copy')}catch(_){}}tick();const b=$('#share-copy');if(b.closest('dialog[open]')){b.textContent=t('linkCopied');setTimeout(()=>{b.textContent=t('copyLink')},1800)}else toast(t('linkCopied'))}
$('#share-btn').addEventListener('click',share);$('#me-share').addEventListener('click',share);$('#share-copy').addEventListener('click',copyLink);
$('#me-av').addEventListener('click',()=>{closeDlg('#dlg-me');openEdit()});
/* change your name in My profile */
function nameEdit(on){$('#me-namebox').hidden=on;$('#me-nameform').hidden=!on;if(on){$('#me-name-in').value=$('#me-name').textContent;setTimeout(()=>{const i=$('#me-name-in');i.focus();i.select()},30)}}
$('#me-rename').addEventListener('click',()=>nameEdit(true));
$('#me-nameform').addEventListener('submit',async e=>{e.preventDefault();const v=$('#me-name-in').value.trim().slice(0,20);if(!v){$('#me-name-in').focus();return}const p=await K.profile();if(p)await K.updateProfile(p.id,{name:v});$('#me-name').textContent=v;nameEdit(false);yay();renderAll()});
$('#dlg-me').addEventListener('close',()=>nameEdit(false));
$('#me-switch').addEventListener('click',()=>{closeDlg('#dlg-me');openWho()});
$('#wallet').addEventListener('click',()=>document.querySelector('.shop').scrollIntoView({behavior:'smooth'}));
$('#who-add').addEventListener('click',()=>openNew(false));

/* ---------- parents ---------- */
let ga=0,gb=0;
$('#parents-btn').addEventListener('click',()=>{ga=6+Math.floor(Math.random()*4);gb=3+Math.floor(Math.random()*7);$('#gate-q').textContent=t('gateQ',{a:ga,b:gb});$('#gate-in').value='';$('#gate-err').hidden=true;$('#gate').hidden=false;$('#panel').hidden=true;openDlg('#dlg-parents');setTimeout(()=>$('#gate-in').focus(),50)});
$('#gate-form').addEventListener('submit',e=>{e.preventDefault();if(+$('#gate-in').value===ga*gb){$('#gate').hidden=true;$('#panel').hidden=false;showTab('players')}else{$('#gate-err').hidden=false}});
$$('[data-tab]').forEach(b=>b.addEventListener('click',()=>showTab(b.dataset.tab)));
function showTab(name){$$('[data-tab]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.tab===name)));['players','settings','activity','data'].forEach(n=>$('#tab-'+n).hidden=n!==name);({players:tabPlayers,settings:tabSettings,activity:tabActivity,data:tabData})[name]()}
async function tabPlayers(){const el=$('#tab-players'),all=await K.profiles();
  el.innerHTML=`<div class="plist">${all.map(p=>`<div class="prow" data-row="${p.id}">${C.art.avatar(C.AVATARS[p.avatar|0],40)}<span class="nm">${esc(p.name)}</span><span>${COIN.replace('<svg','<svg width="20" height="20"')} ${p.balance|0}</span><button class="btn ghost" data-ren="${p.id}">${esc(t('rename'))}</button><button class="btn ghost" data-del="${p.id}">${esc(t('remove'))}</button></div>`).join('')}</div><div class="row"><button class="btn sun" id="p-add">${esc(t('addPlayer'))}</button></div>`;
  $('#p-add').onclick=()=>{closeDlg('#dlg-parents');openNew(false)};
  $$('[data-ren]').forEach(b=>b.onclick=()=>{const row=b.closest('.prow'),id=b.dataset.ren,p=all.find(x=>x.id===id);row.innerHTML=`${C.art.avatar(C.AVATARS[p.avatar|0],40)}<input class="input" maxlength="20" value="${esc(p.name)}" aria-label="${esc(t('rename'))}"><button class="btn sun">OK</button>`;const inp=row.querySelector('input');inp.focus();row.querySelector('.btn').onclick=async()=>{if(inp.value.trim())await K.updateProfile(id,{name:inp.value.trim().slice(0,20)});tabPlayers();renderAll()}});
  $$('[data-del]').forEach(b=>b.onclick=()=>{const row=b.closest('.prow'),id=b.dataset.del,p=all.find(x=>x.id===id);row.innerHTML=`<span class="nm">${esc(t('confirmRemove',{name:p.name}))}</span><button class="btn danger">${esc(t('yesRemove'))}</button><button class="btn ghost">${esc(t('cancel'))}</button>`;const[y,n]=row.querySelectorAll('.btn');y.onclick=async()=>{await K.removeProfile(id);const left=await K.profiles();tabPlayers();await renderAll();if(!left.length){closeDlg('#dlg-parents');openNew(true)}};n.onclick=tabPlayers})}
function seg(key,opts){const cur=K.settings()[key];return `<div class="seg">${opts.map(([v,l])=>`<button aria-pressed="${String(cur)===String(v)}" data-set="${key}" data-val="${v}">${esc(l)}</button>`).join('')}</div>`}
function tabSettings(){const el=$('#tab-settings');const lm=K.settings().limitMin|0,inH=lm>0&&lm%60===0;
  el.innerHTML=`<div class="set"><b>${esc(t('ptLimit'))}</b><p class="note">${esc(t('ptLimitHelp'))}</p>
      <div class="lim"><input class="input" id="lim-n" type="number" inputmode="numeric" min="1" max="1440" value="${lm?(inH?lm/60:lm):''}" placeholder="30" aria-label="${esc(t('ptLimit'))}">
        <select class="input" id="lim-u" aria-label="${esc(t('ptMinutes'))} / ${esc(t('ptHours'))}"><option value="1"${inH?'':' selected'}>${esc(t('ptMinutes'))}</option><option value="60"${inH?' selected':''}>${esc(t('ptHours'))}</option></select>
        <button class="btn sun" id="lim-save" type="button">${esc(t('ptSave'))}</button><button class="btn ghost" id="lim-off" type="button" aria-pressed="${!lm}">${esc(t('ptNoLimit'))}</button></div>
      <p class="lim-status" id="lim-status"></p>
      <div class="row" id="lim-more"${lm?'':' hidden'}><button class="btn ghost small" id="lim-add" type="button">${esc(t('ptAdd15'))}</button><button class="btn ghost small" id="lim-reset" type="button">${esc(t('ptReset'))}</button></div></div>
    <div class="set"><b>${esc(t('breakRem'))}</b>${seg('breakMinutes',[[0,t('never')],[20,t('minutes',{n:20})],[30,t('minutes',{n:30})],[45,t('minutes',{n:45})],[60,t('minutes',{n:60})]])}</div>
    <p class="note">${esc(t('kidSettingsNote'))}</p>`;
  const status=()=>{const p=K.playTime();$('#lim-status').textContent=t('ptToday',{used:K.fmtMin(p.used)})+(p.limit?' · '+t('ptLeft',{left:K.fmtMin(p.left)}):'')};status();
  $('#lim-save').onclick=()=>{const n=parseFloat($('#lim-n').value);if(!(n>0)){$('#lim-n').focus();return}const mins=Math.min(1440,Math.round(n*(+$('#lim-u').value)));K.setSetting('limitMin',mins);tick();toast(t('ptSaved'));tabSettings()};
  $('#lim-off').onclick=()=>{K.setSetting('limitMin',0);tick();tabSettings()};
  const add=$('#lim-add');if(add)add.onclick=()=>{K.addTime(15);tick();toast(t('ptSaved'));status()};
  const rs=$('#lim-reset');if(rs)rs.onclick=()=>{K.resetToday();tick();toast(t('ptSaved'));status()};
  $$('#tab-settings [data-set]').forEach(b=>b.onclick=()=>{let v=b.dataset.val;if(/^\d+$/.test(v))v=+v;K.setSetting(b.dataset.set,v);tick();tabSettings()})}
function voiceTest(){const n=K.sayTest(),el=$('#voice-name');if(el)el.textContent=n?t('voiceUsing',{name:n}):''}
async function tabActivity(){const el=$('#tab-activity'),L=lang(),prog=await K.progressAll(),hist=await K.history(25),p=await K.profile();
  const rows=C.GAMES.map(g=>{const r=prog.find(x=>x.gameId===g.id)||{plays:0,seconds:0,coins:0};return `<tr><td>${esc(g.title[L])}</td><td class="num">${r.plays}</td><td class="num">${esc(t('minutesShort',{n:Math.round(r.seconds/60)}))}</td><td class="num">${r.coins}</td></tr>`}).join('');
  el.innerHTML=`<p><b>${esc(p?p.name:'')}</b> · ${COIN.replace('<svg','<svg width="18" height="18"')} ${p?p.balance|0:0} (${p?p.totalEarned|0:0} total)</p>
   <div class="tablewrap"><table><thead><tr><th></th><th class="num">▶</th><th class="num">${esc(t('time'))}</th><th class="num">${COIN.replace('<svg','<svg width="18" height="18"')}</th></tr></thead><tbody>${rows}</tbody></table></div>
   <h3>${esc(t('history'))}</h3>${hist.length?`<div class="tablewrap"><table><tbody>${hist.map(h=>`<tr><td>${new Date(h.createdAt).toLocaleString(L==='ar'?'ar':'en',{dateStyle:'short',timeStyle:'short'})}</td><td>${esc(h.reason)}</td><td class="num ${h.amount>0?'pos':'neg'}">${h.amount>0?'+':''}${h.amount}</td></tr>`).join('')}</tbody></table></div>`:`<p class="dim">${esc(t('noHistory'))}</p>`}`}
function tabData(){const el=$('#tab-data');
  el.innerHTML=`<p>${esc(t('storageNote'))}</p><p class="dim">Storage: ${esc(K.storageKind())} · SDK ${esc(K.VERSION)}</p>
   <div class="row"><button class="btn ghost" id="d-copy">${esc(t('exportData'))}</button><button class="btn danger" id="d-reset">${esc(t('resetAll'))}</button></div><div id="d-confirm"></div>`;
  $('#d-copy').onclick=async()=>{const data=JSON.stringify(await K.exportAll(),null,2);try{await navigator.clipboard.writeText(data);toast(t('copied'))}catch(e){const ta=document.createElement('textarea');ta.value=data;ta.className='input';ta.rows=8;$('#d-confirm').replaceChildren(ta);ta.select()}};
  $('#d-reset').onclick=()=>{$('#d-confirm').innerHTML=`<p>${esc(t('confirmReset'))}</p><div class="row"><button class="btn danger" id="d-yes">${esc(t('yesRemove'))}</button><button class="btn ghost" id="d-no">${esc(t('cancel'))}</button></div>`;
    $('#d-no').onclick=()=>$('#d-confirm').replaceChildren();$('#d-yes').onclick=async()=>{await K.resetAll();closeDlg('#dlg-parents');location.reload()}}}

/* ---------- install + offline ---------- */
let bip=null;const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
addEventListener('beforeinstallprompt',e=>{e.preventDefault();bip=e;if(!standalone)$('#install-btn').hidden=false});
if(ios&&!standalone)$('#install-btn').hidden=false;
$('#install-btn').addEventListener('click',async()=>{if(bip){bip.prompt();await bip.userChoice;bip=null;$('#install-btn').hidden=true}else openDlg('#dlg-ios')});
addEventListener('appinstalled',()=>$('#install-btn').hidden=true);
function setOffline(ok){$('#offline-chip').classList.toggle('wait',!ok);$('#offline-text').textContent=ok?t('offline'):t('offlineNot')}
setOffline(false);
try{if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){navigator.serviceWorker.ready.then(()=>setOffline(true)).catch(()=>{});setTimeout(async()=>{try{if(!await navigator.serviceWorker.getRegistration())$('#offline-chip').hidden=true}catch(e){$('#offline-chip').hidden=true}},4000)}else if(location.protocol==='file:'){$('#offline-text').textContent=t('fileMode')}else $('#offline-chip').hidden=true}catch(e){$('#offline-chip').hidden=true}
const showUpdate=()=>{$('#update').hidden=false};addEventListener('kg:update',showUpdate);setTimeout(()=>{if(K.updateWaiting())showUpdate()},1500);
$('#update-btn').addEventListener('click',()=>K.applyUpdate());
$('#check-upd').addEventListener('click',async()=>{const b=$('#check-upd');if(b.disabled)return;b.disabled=true;toast(t('checking'));
  try{const r=await K.checkUpdate();toast(r==='updating'?t('updating'):r==='offline'?t('updOffline'):t('latest'))}catch(e){toast(t('latest'))}
  setTimeout(()=>{b.disabled=false},2500)});

/* ---------- live updates from other tabs / games ---------- */
addEventListener('kg:wallet',()=>renderTop());
addEventListener('pageshow',e=>{if(e.persisted)renderAll()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)renderAll()});

/* ---------- start ---------- */
applyTexts();
await K.ready;
P=await K.profile();
await renderAll();
if(!P){openNew(true)}
/* What's new: once per version for returning players (brand-new players just start playing) */
{const seen=(()=>{try{return localStorage.getItem('kg-seen-version')}catch(e){return null}})();const mark=()=>{try{localStorage.setItem('kg-seen-version',K.VERSION)}catch(e){}};
  if(!P)mark();else if(seen!==K.VERSION&&C.WHATSNEW&&C.WHATSNEW.length){mark();setTimeout(()=>{if(!document.querySelector('dialog[open]'))openWhatsNew()},700)}else mark()}
})();
