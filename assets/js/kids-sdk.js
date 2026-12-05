/* Samirverse Kids SDK
   One small library shared by the home page and every game:
   - players (profiles), each with their own wallet and stickers
   - a coin wallet kept as a ledger of transactions (ready to sync to a server later)
   - settings (language, sound, break reminder, 3D quality)
   - English / Arabic words and right-to-left layout
   - the "Home + coins" bar and coin pop-ups inside games, and the break reminder

   Storage: IndexedDB (the browser's built-in database). If it is not available
   (private browsing, some embedded viewers) it falls back to localStorage, then to memory.
   Load it with: <script src="../../assets/js/catalog.js"></script>
                 <script src="../../assets/js/kids-sdk.js" data-game="city-driver" data-scope="key1,key2"></script>
*/
(function(){
'use strict';
const VERSION='1.4.0';
const me=document.currentScript;
const GAME=me&&me.dataset.game||null;
const ROOT=me?new URL('../../',me.src).href:location.href.replace(/[^/]*$/,'');
const CAT=window.KG_CATALOG||{STRINGS:{en:{},ar:{}},GAMES:[],STICKERS:[],AVATARS:[],art:{}};

/* ---------- tiny safe localStorage ---------- */
const LS={get(k,d){try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const uid=()=>{try{return crypto.randomUUID()}catch(e){return 'id-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10)}};
const nowISO=()=>new Date().toISOString();
const dayKey=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');

/* ---------- settings (read synchronously, games need them at once) ---------- */
const DEFAULTS={lang:'en',sound:true,breakMinutes:0,quality:'auto',apiBase:'',voice:'boy',limitMin:0};
let settings=Object.assign({},DEFAULTS,LS.get('kg-settings',{}));
function setSetting(k,v){settings[k]=v;LS.set('kg-settings',settings);applyLang();emit('kg:settings',settings)}

/* ---------- active player (sync), so each game's own saves can be kept per player ---------- */
let activeId=LS.get('kg-active',null);
if(!activeId){activeId=uid();LS.set('kg-active',activeId);LS.set('kg-pending-default',true)}
const SCOPED=(me&&me.dataset.scope||'').split(',').map(s=>s.trim()).filter(Boolean);
if(SCOPED.length&&window.Storage){
  const P=Storage.prototype,g=P.getItem,s=P.setItem,r=P.removeItem;
  const map=function(k){return(this===window.localStorage&&SCOPED.includes(k))?'p:'+activeId+':'+k:k};
  P.getItem=function(k){return g.call(this,map.call(this,k))};
  P.setItem=function(k,v){return s.call(this,map.call(this,k),v)};
  P.removeItem=function(k){return r.call(this,map.call(this,k))};
}

/* ---------- database ---------- */
const STORES=['profiles','ledger','progress','meta'];
function openIDB(){return new Promise((res,rej)=>{
  if(!('indexedDB' in window))return rej(new Error('no idb'));
  let req;try{req=indexedDB.open('game-galaxy',1)/* internal name kept from the first version so saved coins stay */}catch(e){return rej(e)}
  req.onupgradeneeded=()=>{const db=req.result;
    db.createObjectStore('profiles',{keyPath:'id'});
    const l=db.createObjectStore('ledger',{keyPath:'id'});l.createIndex('byProfile','profileId');l.createIndex('bySynced','synced');
    const p=db.createObjectStore('progress',{keyPath:'key'});p.createIndex('byProfile','profileId');
    db.createObjectStore('meta',{keyPath:'key'})};
  req.onsuccess=()=>res(req.result);req.onerror=()=>rej(req.error);
  setTimeout(()=>rej(new Error('idb timeout')),4000);
})}
function idbStore(db){
  const tx=(s,m)=>db.transaction(s,m).objectStore(s);
  const wrap=r=>new Promise((res,rej)=>{r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
  return{kind:'indexeddb',
    get:(s,k)=>wrap(tx(s,'readonly').get(k)),
    put:(s,v)=>wrap(tx(s,'readwrite').put(v)),
    del:(s,k)=>wrap(tx(s,'readwrite').delete(k)),
    all:s=>wrap(tx(s,'readonly').getAll()),
    by:(s,i,v)=>wrap(tx(s,'readonly').index(i).getAll(v)),
    clear:async()=>{for(const s of STORES)await wrap(tx(s,'readwrite').clear())}};
}
function lsStore(){
  const mem={};const load=s=>{if(!mem[s])mem[s]=LS.get('kgdb:'+s,{});return mem[s]};const save=s=>LS.set('kgdb:'+s,mem[s]);
  const key=(s,v)=>s==='progress'||s==='meta'?v.key:v.id;
  return{kind:'localstorage',
    get:async(s,k)=>load(s)[k],put:async(s,v)=>{load(s)[key(s,v)]=v;save(s)},del:async(s,k)=>{delete load(s)[k];save(s)},
    all:async s=>Object.values(load(s)),by:async(s,i,v)=>Object.values(load(s)).filter(x=>i==='byProfile'?x.profileId===v:x.synced===v),
    clear:async()=>{for(const s of STORES){mem[s]={};LS.del('kgdb:'+s)}}};
}
let DB=null;
const ready=(async()=>{
  try{DB=idbStore(await openIDB())}catch(e){DB=lsStore()}
  let p=await DB.get('profiles',activeId);
  if(!p){const all=await DB.all('profiles');
    if(all.length){p=all[0];activeId=p.id;LS.set('kg-active',p.id)}
    else if(GAME){p=newProfileObj('Player',0);p.id=activeId;await DB.put('profiles',p)}}
  LS.del('kg-pending-default');
  return p||null;
})();

/* ---------- events ---------- */
function emit(name,detail){try{window.dispatchEvent(new CustomEvent(name,{detail}))}catch(e){}}

/* ---------- profiles ---------- */
function newProfileObj(name,avatarIndex){return{id:uid(),name:String(name||'Player').slice(0,20),avatar:avatarIndex|0,createdAt:nowISO(),balance:0,totalEarned:0,stickers:[],lastBonusDay:null,streak:0}}
async function profiles(){await ready;return(await DB.all('profiles')).sort((a,b)=>a.createdAt<b.createdAt?-1:1)}
async function profile(){await ready;return activeId?await DB.get('profiles',activeId):null}
async function createProfile(name,avatarIndex){await ready;const p=newProfileObj(name,avatarIndex);await DB.put('profiles',p);await switchProfile(p.id);return p}
async function updateProfile(id,patch){await ready;const p=await DB.get('profiles',id);if(!p)return null;Object.assign(p,patch);await DB.put('profiles',p);emit('kg:profile',p);return p}
async function switchProfile(id){activeId=id;LS.set('kg-active',id);const p=await DB.get('profiles',id);emit('kg:profile',p);emit('kg:wallet',{balance:p?p.balance:0});return p}
async function removeProfile(id){await ready;await DB.del('profiles',id);for(const t of await DB.by('ledger','byProfile',id))await DB.del('ledger',t.id);for(const g of await DB.by('progress','byProfile',id))await DB.del('progress',g.key);
  for(const k of Object.keys(localStorage))if(k.startsWith('p:'+id+':'))LS.del(k);
  if(activeId===id){const rest=await profiles();if(rest.length)await switchProfile(rest[0].id);else{activeId=null;LS.del('kg-active')}}}

/* ---------- wallet (a ledger, like a bank statement) ---------- */
async function addTx(amount,kind,reason,gameId){
  await ready;let p=await profile();if(!p)return null;
  const tx={id:uid(),profileId:p.id,gameId:gameId||GAME||'home',amount:amount|0,kind,reason:String(reason||'').slice(0,80),createdAt:nowISO(),synced:0};
  await DB.put('ledger',tx);
  p.balance=(p.balance|0)+tx.amount;if(tx.amount>0)p.totalEarned=(p.totalEarned|0)+tx.amount;await DB.put('profiles',p);
  if(gameId||GAME){const key=p.id+':'+(gameId||GAME);const g=(await DB.get('progress',key))||{key,profileId:p.id,gameId:gameId||GAME,plays:0,seconds:0,coins:0,lastPlayed:null};if(tx.amount>0)g.coins+=tx.amount;await DB.put('progress',g)}
  emit('kg:wallet',{balance:p.balance,tx});return tx;
}
async function earn(amount,reason){amount=Math.round(amount);if(TR&&reason)reason=tr(reason);if(!(amount>0))return null;const tx=await addTx(amount,'earn',reason);if(tx&&GAME)coinPop(amount);return tx}
async function spend(amount,reason){await ready;const p=await profile();if(!p||p.balance<amount)return false;await addTx(-Math.abs(amount),'spend',reason,'home');return true}
async function balance(){const p=await profile();return p?p.balance|0:0}
async function history(limit=30){await ready;const p=await profile();if(!p)return[];return(await DB.by('ledger','byProfile',p.id)).sort((a,b)=>a.createdAt<b.createdAt?1:-1).slice(0,limit)}

/* daily treasure: 10 coins, +5 for every day in a row, up to 40 */
async function dailyStatus(){const p=await profile();if(!p)return{ready:false,streak:0};const today=dayKey();return{ready:p.lastBonusDay!==today,streak:p.streak|0}}
async function claimDaily(){
  await ready;const p=await profile();if(!p)return 0;const today=dayKey();if(p.lastBonusDay===today)return 0;
  const y=new Date();y.setDate(y.getDate()-1);const streak=p.lastBonusDay===dayKey(y)?(p.streak|0)+1:1;
  const amount=Math.min(40,10+(streak-1)*5);
  await updateProfile(p.id,{lastBonusDay:today,streak});await addTx(amount,'bonus','Daily treasure (day '+streak+')','home');return amount;
}
async function buySticker(id){
  const s=CAT.STICKERS.find(x=>x.id===id);const p=await profile();if(!s||!p||p.stickers.includes(id))return false;
  if(!await spend(s.price,'Sticker: '+s.name.en))return false;
  const fresh=await profile();fresh.stickers=[...fresh.stickers,id];await DB.put('profiles',fresh);emit('kg:profile',fresh);return true;
}

/* ---------- play time ---------- */
async function progressAll(){await ready;const p=await profile();if(!p)return[];return DB.by('progress','byProfile',p.id)}
let sessionStart=Date.now(),lastSaved=Date.now();
async function saveTime(){if(!GAME)return;await ready;const p=await profile();if(!p)return;const secs=Math.round((Date.now()-lastSaved)/1000);lastSaved=Date.now();if(secs<1)return;
  const key=p.id+':'+GAME;const g=(await DB.get('progress',key))||{key,profileId:p.id,gameId:GAME,plays:0,seconds:0,coins:0,lastPlayed:null};g.seconds+=secs;g.lastPlayed=nowISO();await DB.put('progress',g)}
async function countPlay(){if(!GAME)return;await ready;const p=await profile();if(!p)return;const key=p.id+':'+GAME;const g=(await DB.get('progress',key))||{key,profileId:p.id,gameId:GAME,plays:0,seconds:0,coins:0,lastPlayed:null};g.plays+=1;g.lastPlayed=nowISO();await DB.put('progress',g)}

/* ---------- export / reset / future sync ---------- */
async function exportAll(){await ready;const out={app:'samirverse',version:VERSION,exportedAt:nowISO(),settings};for(const s of STORES)out[s]=await DB.all(s);return out}
async function resetAll(){await ready;await DB.clear();for(const k of Object.keys(localStorage))if(k.startsWith('p:')||k.startsWith('kg'))LS.del(k);activeId=null}
/* When a backend exists, set settings.apiBase (e.g. https://api.example.com) and call sync().
   It sends unsynced ledger rows to POST {apiBase}/v1/wallet/transactions and marks them synced. */
async function sync(){
  if(!settings.apiBase||!navigator.onLine)return{skipped:true};await ready;
  const rows=(await DB.all('ledger')).filter(t=>!t.synced);if(!rows.length)return{sent:0};
  const res=await fetch(settings.apiBase.replace(/\/$/,'')+'/v1/wallet/transactions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({transactions:rows})});
  if(!res.ok)return{error:res.status};for(const t of rows){t.synced=1;await DB.put('ledger',t)}return{sent:rows.length};
}

/* ---------- words ---------- */
function t(key,vars){const L=CAT.STRINGS[settings.lang]||CAT.STRINGS.en;let s=(L&&L[key])||(CAT.STRINGS.en[key])||key;if(vars)for(const k in vars)s=s.split('{'+k+'}').join(vars[k]);return s}
function applyLang(){if(GAME)return;const ar=settings.lang==='ar';document.documentElement.lang=ar?'ar':'en';document.documentElement.dir=ar?'rtl':'ltr'}
applyLang();

/* ---------- Arabic inside games ----------
   A game adds an ar.js file that calls KidsSDK.i18n({map,re,words}) with its Arabic text.
   When the player's language is Arabic, the page text, buttons, messages and speech are swapped
   for the Arabic ones as they appear. English players see no change. */
const HAS_AR=/[؀-ۿ]/;
let TR=null;
const trKey=s=>String(s).replace(/\s+/g,' ').trim();
function trWord(w){if(!TR)return w;const k=trKey(w);return TR.words[k]||TR.words[k.toLowerCase()]||TR.map[k]||trText(k)||w}
function trText(s){if(!TR||typeof s!=='string')return null;const k=trKey(s);if(!k||HAS_AR.test(k))return null;
  if(Object.prototype.hasOwnProperty.call(TR.map,k))return TR.map[k];
  for(const [re,to] of TR.re){const m=k.match(re);if(m)return typeof to==='function'?to(m,trWord):k.replace(re,(...a)=>to.replace(/\$W?(\d)/g,(x,n)=>x[1]==='W'?trWord(a[+n]):a[+n]))}
  return null}
function tr(s){let r=trText(s);if(r==null&&TR&&typeof s==='string'){const w=trWord(s);if(w!==s)r=w}if(r==null)return s;return arLang()?arDigits(r):r}
function trSpeech(s){const whole=trText(s);if(whole!=null)return whole;
  const parts=trKey(s).match(/[^.!?]+[.!?]*/g)||[];let any=false;const out=parts.map(p=>{const r=trText(p);if(r!=null){any=true;return r}return p.trim()});return any?out.join(' '):s}
const TR_ATTRS=['aria-label','title','placeholder','alt'];
const TR_INLINE=/^(B|I|EM|STRONG|KBD|SMALL|BR|SPAN|U)$/;
function trAttrs(el){for(const a of TR_ATTRS){const v=el.getAttribute&&el.getAttribute(a);if(v){const r=trText(v);if(r!=null)el.setAttribute(a,r)}}}
function trNode(n){if(!TR||!n)return;
  if(n.nodeType===3){const r=trText(n.data);if(r!=null){const lead=n.data.match(/^\s*/)[0],tail=n.data.match(/\s*$/)[0];n.data=lead+r+tail;const p=n.parentElement;if(p&&!p.closest('svg'))p.dir='rtl'}return}
  if(n.nodeType!==1)return;const tag=n.tagName;if(tag==='SCRIPT'||tag==='STYLE'||tag==='svg'||n.closest('svg'))return;
  trAttrs(n);if(tag==='CANVAS')return;
  if(n.children.length&&[...n.children].every(c=>TR_INLINE.test(c.tagName))){const r=trText(n.innerHTML);if(r!=null){n.innerHTML=r;n.dir='rtl';return}}
  for(const c of [...n.childNodes])trNode(c)}
function i18n(pack){if(settings.lang!=='ar'||!pack)return;
  TR={map:Object.assign({'Full screen':'ملء الشاشة','Exit full screen':'الخروج من ملء الشاشة'},pack.map||{}),re:pack.re||[],words:pack.words||{}};
  if(document.body)trNode(document.body)}

/* ---------- Arabic numbers ----------
   In Arabic, numbers on every page show as ٠١٢٣٤٥٦٧٨٩ (and 5,500 as ٥٬٥٠٠). Game code keeps using normal numbers;
   only what is on the screen changes, right after the game's own Arabic text (above) is put in. */
const AR_D='٠١٢٣٤٥٦٧٨٩';
function arDigits(s){const L=/[A-Za-z]/;return s.replace(/[0-9]+(?:[.,][0-9]+)*/g,(m,i,all)=>L.test(all[i-1]||'')||L.test(all[i+m.length]||'')?m:m.replace(/,(?=\d{3})/g,'٬').replace(/\.(?=\d)/g,'٫').replace(/[0-9]/g,d=>AR_D[d]))}
function enDigits(s){return String(s).replace(/([٠-٩])٬(?=[٠-٩])/g,'$1,').replace(/([٠-٩])٫(?=[٠-٩])/g,'$1.').replace(/[٠-٩]/g,d=>AR_D.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d))}
const num=v=>Number(enDigits(String(v==null?'':v)).replace(/[,\s]/g,''));
const KEEP_DIGITS='script,style,svg,code,pre,kbd,textarea,[translate="no"],.kg-keep-digits';
function digitNode(n,ar){
  if(n.nodeType===3){const d=n.data;if(!d||!(ar?/[0-9]/:/[٠-٩]/).test(d)||/:\/\/|www\.|\.(com|io|html)\b/.test(d))return;const p=n.parentElement;if(!p||p.closest(KEEP_DIGITS))return;
    const v=ar?arDigits(d):enDigits(d);if(v!==d)n.data=v;return}
  if(n.nodeType!==1||n.closest(KEEP_DIGITS))return;
  for(const c of [...n.childNodes])digitNode(c,ar)}
function arLang(){return settings.lang==='ar'}
function fixNode(n){if(TR)trNode(n);if(arLang())digitNode(n,true)}
function startScreenFix(){if(!document.body)return document.addEventListener('DOMContentLoaded',startScreenFix);
  fixNode(document.body);
  new MutationObserver(ms=>{for(const m of ms){
      if(m.type==='attributes'){if(!TR)continue;const v=m.target.getAttribute(m.attributeName),r=v&&trText(v);if(r!=null)m.target.setAttribute(m.attributeName,r)}
      else fixNode(m.target)}})
    .observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:TR_ATTRS})}
startScreenFix();
window.addEventListener('kg:settings',()=>{if(document.body)digitNode(document.body,arLang())});

/* ---------- quality for 3D games ---------- */
function quality(){if(settings.quality==='high'||settings.quality==='low')return settings.quality;const coarse=matchMedia&&matchMedia('(pointer: coarse)').matches;const mem=navigator.deviceMemory||8;return(coarse&&(mem<=4||Math.min(screen.width,screen.height)<500))||mem<=2?'low':'high'}

/* ---------- inside a game: bar, coin pop-ups, break reminder ---------- */
function noPinchZoom(){if(window.__kgNoZoom)return;window.__kgNoZoom=1;
  const m=document.querySelector('meta[name="viewport"]');if(m&&!/user-scalable/.test(m.content))m.content+=', maximum-scale=1, user-scalable=no';
  const st=document.createElement('style');st.textContent='html,body{touch-action:pan-x pan-y}.stage,.stage *{touch-action:none}button,a,input,select{touch-action:manipulation}';document.head.appendChild(st);
  const stop=e=>e.preventDefault();
  for(const ev of ['gesturestart','gesturechange','gestureend'])document.addEventListener(ev,stop,{passive:false});
  document.addEventListener('touchmove',e=>{if(e.touches&&e.touches.length>1)e.preventDefault()},{passive:false});
  let lastTap=0;document.addEventListener('touchend',e=>{const n=Date.now();if(n-lastTap<320&&e.target.closest&&e.target.closest('.stage'))e.preventDefault();lastTap=n},{passive:false});
}
function injectGameChrome(){
  // a long press on the game window should not open the phone's copy/save menu
  document.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest('.stage'))e.preventDefault()});
  const css=`/* no grey/blue flash or text selection when tapping and holding the game window */
html{-webkit-tap-highlight-color:transparent}
.stage,.stage *{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.stage canvas{outline:none}
#kg-bar{position:relative;z-index:50;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px max(12px,env(safe-area-inset-right,0px)) 8px max(12px,env(safe-area-inset-left,0px));padding-top:calc(8px + env(safe-area-inset-top,0px));background:rgba(8,10,28,.92);border-bottom:1px solid rgba(255,255,255,.12);font-family:'Andika','Baloo Bhaijaan 2','Trebuchet MS',system-ui,sans-serif;color:#fff}
#kg-bar a,#kg-bar button,#kg-bar .kg-coins{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:4px 14px 4px 6px;border-radius:999px;background:rgba(255,255,255,.1);border:2px solid rgba(255,255,255,.18);color:#fff;text-decoration:none;font-weight:700;font-size:1rem;cursor:pointer}
#kg-bar a:focus-visible{outline:3px solid #ffc93c;outline-offset:2px}
#kg-bar .kg-home svg{width:30px;height:30px}
#kg-bar .kg-coins{padding:4px 16px 4px 6px;background:rgba(255,201,60,.16);border-color:rgba(255,201,60,.5);font-variant-numeric:tabular-nums}
#kg-bar .kg-coins svg{width:30px;height:30px}
#kg-bar .kg-av{width:34px;height:34px;border-radius:50%;overflow:hidden;display:inline-block}
#kg-bar .kg-av svg{width:34px;height:34px}
#kg-bar .kg-right{display:flex;gap:8px;align-items:center}
.kg-pop{position:fixed;z-index:60;pointer-events:none;font-family:'Lilita One','Arial Rounded MT Bold',sans-serif;font-size:1.6rem;color:#ffd54a;text-shadow:0 2px 0 #8a5300,0 0 14px rgba(255,200,60,.7);animation:kgpop 1.3s ease-out forwards}
@keyframes kgpop{0%{transform:translate(-50%,10px) scale(.6);opacity:0}20%{transform:translate(-50%,0) scale(1.15);opacity:1}100%{transform:translate(-50%,-50px) scale(1);opacity:0}}
.kg-break{position:fixed;inset:0;z-index:100;display:grid;place-items:center;background:rgba(5,8,25,.78);padding:16px}
.kg-break div{max-width:420px;background:#1b1f4a;border:3px solid #ffc93c;border-radius:24px;padding:24px;text-align:center;color:#fff;font-family:'Andika','Baloo Bhaijaan 2',sans-serif;font-size:1.15rem;display:flex;flex-direction:column;gap:14px}
.kg-break b{font-family:'Lilita One','Baloo Bhaijaan 2',sans-serif;font-size:1.8rem;font-weight:400;color:#ffc93c}
.kg-break button{align-self:center;border:none;border-radius:999px;background:#ffc93c;color:#3a2700;font-weight:700;font-size:1.1rem;padding:12px 26px;cursor:pointer}
button,a,[role=button]{touch-action:manipulation}
.stage canvas{max-height:calc(100svh - 70px)}
#kg-bar .kg-tool{padding:4px;width:44px;justify-content:center}
#kg-bar .kg-tool svg{width:24px;height:24px}
#kg-bar #mute{width:44px;height:44px;min-height:44px;padding:0;justify-content:center;border-radius:50%;background:rgba(255,255,255,.1);border:2px solid rgba(255,255,255,.18)}
html,body{overscroll-behavior-y:none}
@media (max-width:900px),(max-height:560px){
 #kg-bar{position:sticky;top:0}
 #kg-bar .kg-home span{display:none}
 #kg-bar .kg-home{padding:4px}
 .brand,.kg-only-brand{display:none!important}
 .stage{scroll-margin-top:var(--kgbar,62px)}
}
@media (prefers-reduced-motion:reduce){.kg-pop{animation-duration:.01s}}`;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  const bar=document.createElement('nav');bar.id='kg-bar';bar.setAttribute('aria-label','Samirverse');
  bar.innerHTML=`<a class="kg-home" href="${ROOT}index.html" aria-label="${t('home')}"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#7c5cff"/><path d="M8 16l8-7 8 7v8h-5v-5h-6v5H8z" fill="#fff"/></svg><span>${t('home')}</span></a>
    <div class="kg-right"><span class="kg-coins" aria-live="polite"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="#ffc93c" stroke="#a36b00" stroke-width="2.5"/><circle cx="16" cy="16" r="9" fill="none" stroke="#e0a100" stroke-width="2"/><path d="M16 10l1.8 3.8 4.2.5-3.1 2.9.8 4.1-3.7-2.1-3.7 2.1.8-4.1-3.1-2.9 4.2-.5z" fill="#fff3c4"/></svg><b id="kg-bal">0</b></span><span class="kg-av" id="kg-av"></span></div>`;
  document.body.insertBefore(bar,document.body.firstChild);
  const right=bar.querySelector('.kg-right');
  const mute=document.getElementById('mute');if(mute){right.insertBefore(mute,right.firstChild);const top=document.querySelector('header.top');if(top&&![...top.children].some(c=>!c.classList.contains('brand')))top.classList.add('kg-only-brand')}
  const fsOK=document.fullscreenEnabled&&!matchMedia('(display-mode: standalone)').matches;
  if(fsOK){const fb=document.createElement('button');fb.className='kg-tool';fb.setAttribute('aria-label','Full screen');fb.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';fb.onclick=()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().then(()=>setTimeout(focusStage,200)).catch(()=>{})}catch(e){}};right.insertBefore(fb,right.firstChild)}
  const setH=()=>document.documentElement.style.setProperty('--kgbar',bar.offsetHeight+'px');setH();try{new ResizeObserver(setH).observe(bar)}catch(e){addEventListener('resize',setH)}
  const upd=async()=>{const p=await profile();if(!p)return;document.getElementById('kg-bal').textContent=p.balance|0;const a=CAT.AVATARS[p.avatar|0];if(a&&CAT.art.avatar)document.getElementById('kg-av').innerHTML=CAT.art.avatar(a,34)};
  window.addEventListener('kg:wallet',upd);window.addEventListener('kg:profile',upd);upd();
  // show the player's own name in the game's big title
  profile().then(p=>{if(!p||!p.name||p.name==='Player'||p.name==='Samir')return;document.querySelectorAll('h1,h2').forEach(h=>{const w=document.createTreeWalker(h,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))if(n.nodeValue.includes('Samir'))n.nodeValue=n.nodeValue.split('Samir').join(p.name)});document.title=document.title.split('Samir').join(p.name)});
  if(!settings.sound){const m=document.getElementById('mute');if(m)setTimeout(()=>m.click(),50)}
  // break reminder (counts play time across games in this browser tab)
  if(settings.breakMinutes>0){let start=+sessionStorage.getItem('kg-play-start')||Date.now();sessionStorage.setItem('kg-play-start',start);
    setInterval(()=>{if(document.hidden||document.querySelector('.kg-break'))return;if(Date.now()-start>=settings.breakMinutes*60000){const o=document.createElement('div');o.className='kg-break';o.innerHTML=`<div role="alertdialog" aria-modal="true"><b>${t('breakTitle')}</b><span>${t('breakText')}</span><button>${t('breakOk')}</button></div>`;document.body.appendChild(o);try{speechSynthesis.cancel()}catch(e){}o.querySelector('button').onclick=()=>{o.remove();start=Date.now();sessionStorage.setItem('kg-play-start',start)};o.querySelector('button').focus()}},15000)}
  countPlay();setInterval(saveTime,30000);addEventListener('pagehide',saveTime);document.addEventListener('visibilitychange',()=>{if(document.hidden)saveTime();else lastSaved=Date.now()});
}
function isPhoneLayout(){return matchMedia('(max-width:900px),(max-height:560px)').matches}
function focusStage(){const st=document.querySelector('.stage');if(st&&isPhoneLayout())st.scrollIntoView({block:'start',behavior:'smooth'})}
let popBuf=0,popT=null;
function coinPop(n){popBuf+=n;clearTimeout(popT);popT=setTimeout(()=>{const el=document.createElement('div');el.className='kg-pop';el.textContent=t('earned',{n:popBuf});const c=document.querySelector('#kg-bar .kg-coins');const r=c?c.getBoundingClientRect():{left:innerWidth-80,bottom:60,width:0};el.style.left=(r.left+r.width/2)+'px';el.style.top=(Math.max(r.bottom,40)+6)+'px';if(r.bottom<0){el.style.top='12px'}document.body.appendChild(el);setTimeout(()=>el.remove(),1400);popBuf=0},350)}
noPinchZoom();if(GAME){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',injectGameChrome);else injectGameChrome()}

/* ---------- offline app (service worker) ---------- */
const WEB=/^https?:$/.test(location.protocol);
if(WEB&&!document.querySelector('link[rel=manifest]')){const l=document.createElement('link');l.rel='manifest';l.href=ROOT+'manifest.webmanifest';document.head.appendChild(l)}
let swReg=null;
if('serviceWorker' in navigator&&WEB){
  navigator.serviceWorker.register(ROOT+'sw.js').then(reg=>{swReg=reg;if(reg.waiting&&navigator.serviceWorker.controller)emit('kg:update');
    reg.addEventListener('updatefound',()=>{const nw=reg.installing;if(nw)nw.addEventListener('statechange',()=>{if(nw.state==='installed'&&navigator.serviceWorker.controller)emit('kg:update')})})}).catch(()=>{});
}
/* when a new version takes over: refresh the home and About pages once by themselves (games are left alone so a ride is never interrupted; they get the new version next time they open) */
if('serviceWorker' in navigator&&WEB){let had=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had){had=true;return}if(GAME)return;try{const last=+sessionStorage.getItem('kg-reloaded')||0;if(Date.now()-last<15000)return;sessionStorage.setItem('kg-reloaded',String(Date.now()))}catch(e){}if(document.querySelector('dialog[open]'))return;location.reload()})}
/* check the server for a newer version right now (the "Check for updates" button), and quietly every time the app is opened */
async function checkUpdate(){if(!('serviceWorker' in navigator)||!WEB)return'none';if(!navigator.onLine)return'offline';
  const reg=swReg||await navigator.serviceWorker.getRegistration();if(!reg)return'none';swReg=reg;
  try{await reg.update()}catch(e){return'offline'}
  const nw=reg.installing||reg.waiting;if(!nw)return'latest';
  if(reg.waiting){applyUpdate();return'updating'}
  await new Promise(res=>{const t=setTimeout(res,20000);nw.addEventListener('statechange',()=>{if(nw.state==='activated'||nw.state==='installed'||nw.state==='redundant'){clearTimeout(t);res()}})});
  if(reg.waiting)applyUpdate();else location.reload();return'updating'}
if('serviceWorker' in navigator&&WEB){document.addEventListener('visibilitychange',()=>{if(!document.hidden&&swReg&&navigator.onLine)swReg.update().catch(()=>{})})}
function updateWaiting(){return!!(swReg&&swReg.waiting&&navigator.serviceWorker.controller)}
function applyUpdate(){if(swReg&&swReg.waiting){navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true});swReg.waiting.postMessage('SKIP_WAITING')}else location.reload()}


/* ---------- kid voice: every game's spoken words use a boy or girl kid voice (Parents > Settings) ---------- */
const FEM=/female|woman|girl|princess|samantha|victoria|karen|moira|tessa|zira|susan|serena|fiona|allison|ava\b|joanna|salli|kimberly|ivy|kendra|emma|amy|aria|jenny|libby|sonia|natasha|clara|hazel|catherine|nicky|kathy|heera|veena|kate|zoe|nora|sara|laila|hoda|google us english$|x-(iob|iog|sfg|tpc|tpf|gba|gbc|gbg|gbs)|#female/i;
const MALE=/\bmale\b|\bman\b|boy|junior|daniel|alex\b|fred|david|mark|george|guy|tom\b|aaron|rishi|ryan|eric|brian|matthew|justin|joey|james|arthur|oliver|thomas|gordon|reed|eddy|rocko|ralph|albert|lee\b|naayf|maged|tarik|hamed|google uk english male|x-(iol|iom|tpd|gbb|gbd|rjs)|#male/i;
let voices=[];
const isMale=v=>MALE.test(v.name+' '+(v.voiceURI||''))&&!/female/i.test(v.name),isFem=v=>FEM.test(v.name+' '+(v.voiceURI||''))&&!isMale(v);
/* kid boy/girl: a man's or woman's voice made a little higher; young man/woman: the same voices at a normal pitch */
const VOICE_STYLE={boy:{male:true,kid:/junior/i,pitch:1.3,fallback:1.12},girl:{male:false,kid:/princess/i,pitch:1.5,fallback:1.5},man:{male:true,pitch:1,fallback:.72},woman:{male:false,pitch:1.08,fallback:1.08}};
function pickVoice(st,lang){const base=(lang||'en').slice(0,2).toLowerCase();const list=voices.filter(v=>(v.lang||'').toLowerCase().replace('_','-').startsWith(base));if(!list.length)return{v:null,match:false};
  if(st.kid){const k=list.find(v=>st.kid.test(v.name));if(k)return{v:k,match:true,kidVoice:true}}
  const want=list.filter(st.male?isMale:isFem);const loc=a=>a.find(v=>v.localService)||a[0];
  if(want.length)return{v:loc(want),match:true};return{v:loc(list),match:false}}

/* ---------- recorded voices: the same voice on every device ----------
   Made once with "Make Voices.bat" (Azure). When every sentence of a line has a file for the chosen voice,
   the files are played one after another; otherwise the device voice speaks, so nothing ever goes silent. */
let VREADY=null,VMAP=null;
if(WEB){fetch(ROOT+'assets/voices/ready.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(j=>{VREADY=j;if(j&&j.voices&&j.voices.length)fetch(ROOT+'assets/js/voice-lines.json').then(r=>r.json()).then(m=>{VMAP=m}).catch(()=>{})}).catch(()=>{})}
const vo=new Audio();vo.preload='auto';let voTok=0,voUrl=null;
const SILENT='data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//OEwAAAAAAAAAAAAEluZm8AAAAPAAAACQAABCAARUVFRUVFRUVFRUVdXV1dXV1dXV1dXXR0dHR0dHR0dHR0i4uLi4uLi4uLi4uioqKioqKioqKiorq6urq6urq6urq60dHR0dHR0dHR0dHo6Ojo6Ojo6Ojo6P//////////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQD8AAAAAAAAAQgDeb0IwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//NExAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExFMAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKYAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKwAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKwAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKwAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMu//NExKwAAANIAAAAADEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NExKwAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV';
function unlockVo(){document.removeEventListener('pointerdown',unlockVo,true);try{vo.muted=true;vo.src=SILENT;const p=vo.play();if(p)p.then(()=>{vo.pause();vo.muted=false}).catch(()=>{vo.muted=false})}catch(e){vo.muted=false}}
document.addEventListener('pointerdown',unlockVo,true);
const vnorm=s=>enDigits(s).toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
const vsplit=t=>(t.replace(/\s+/g,' ').trim().match(/[^.!?]+[.!?]*/g)||[]).map(x=>x.trim()).filter(x=>/[A-Za-z؀-ۿ]/.test(x));
function voiceFiles(text){const v=settings.voice||'boy';if(!VMAP||!VREADY||!(VREADY.voices||[]).includes(v))return null;const out=[];
  for(const s of vsplit(text)){const id=VMAP[vnorm(s)];if(!id)return null;out.push(ROOT+'assets/voices/'+v+'/'+id+'.mp3?v='+(VREADY.made||1))}return out.length?out:null}
async function playFiles(urls,u,fallback){const tok=++voTok;const fail=()=>{if(tok===voTok){voTok++;fallback()}};
  const load=url=>fetch(url).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>URL.createObjectURL(new Blob([b],{type:'audio/mpeg'})));
  let nextP=load(urls[0]);
  for(let i=0;i<urls.length;i++){let src;try{src=await nextP}catch(e){return fail()}if(tok!==voTok)return;
    if(i+1<urls.length)nextP=load(urls[i+1]);
    if(voUrl)URL.revokeObjectURL(voUrl);voUrl=src;vo.src=src;vo.muted=false;vo.volume=1;
    try{await vo.play()}catch(e){return fail()}
    await new Promise(res=>{vo.onended=res;vo.onerror=res;vo.onpause=()=>{if(tok!==voTok)res()}});if(tok!==voTok)return}
  try{u.onend&&u.onend()}catch(e){}}
let lastVoice='';
function kidVoice(u){const key=VOICE_STYLE[settings.voice]?settings.voice:'boy',st=VOICE_STYLE[key];if(TR&&u.text){const a=trSpeech(u.text);if(a!==u.text)u.text=a}if(!u.lang)u.lang=HAS_AR.test(u.text||'')?'ar':'en-US';
  const r=pickVoice(st,u.lang);if(r.v)u.voice=r.v;lastVoice=r.v?r.v.name:'';
  u.pitch=r.kidVoice?1.05:(r.match?st.pitch:st.fallback);u.rate=Math.max(.92,Math.min(1.1,u.rate||1))}
if('speechSynthesis' in window){try{const ss=window.speechSynthesis,orig=ss.speak.bind(ss);const load=()=>{try{voices=ss.getVoices()||[]}catch(e){}};load();
  if(ss.addEventListener)ss.addEventListener('voiceschanged',load);else ss.onvoiceschanged=load;
  ss.speak=function(u){try{kidVoice(u)}catch(e){}try{const files=voiceFiles(u.text||'');if(files){lastVoice=(VREADY.names&&VREADY.names[settings.voice]&&VREADY.names[settings.voice][HAS_AR.test(u.text||'')?'ar':'en'])||'Samirverse voice';playFiles(files,u,()=>orig(u));return}}catch(e){}return orig(u)};
  const oc=ss.cancel.bind(ss);ss.cancel=function(){voTok++;try{vo.pause()}catch(e){}return oc()}}catch(e){}}
function sayTest(){if(!('speechSynthesis' in window))return '';try{speechSynthesis.cancel();const ar=settings.lang==='ar';const lines={boy:ar?'مرحبا! أنا صديقك في اللعب.':'Hi! I am your game buddy. Let\u2019s play!',girl:ar?'مرحبا! هيا نلعب معًا.':'Hi! I am your game buddy. Let\u2019s play!',man:ar?'أهلًا! أنا مدرّبك في اللعب.':'Hello! I am your game coach. Ready to play?',woman:ar?'أهلًا! أنا مدرّبتك في اللعب.':'Hello! I am your game coach. Ready to play?'};const u=new SpeechSynthesisUtterance(lines[settings.voice]||lines.boy);speechSynthesis.speak(u);return lastVoice}catch(e){return ''}}


/* ---------- daily play time limit (a grown-up sets it in Parents > Settings) ----------
   Time counts on every Samirverse page while it is on screen. When today's time is used up, everything locks
   until tomorrow, unless a grown-up answers the question and adds more time. */
const PT_KEY='kg-playtime';let ptLast=Date.now(),locked=false,warned=0;
function ptGet(){const d=LS.get(PT_KEY,{}),k=dayKey();return d.day===k?{day:k,used:d.used||0,extra:d.extra||0}:{day:k,used:0,extra:0}}
function playTime(){const o=ptGet(),lim=(settings.limitMin|0)*60000;return{used:o.used,limit:lim,extra:o.extra,left:lim?Math.max(0,lim+o.extra-o.used):Infinity,locked:lim>0&&o.used>=lim+o.extra}}
function addTime(min){const o=ptGet();o.extra+=min*60000;LS.set(PT_KEY,o);warned=0;checkLock()}
function resetToday(){LS.set(PT_KEY,{day:dayKey(),used:0,extra:0});warned=0;checkLock()}
function fmtMin(ms){const m=Math.round(ms/60000),h=Math.floor(m/60),r=m%60;return h?(r?t('hm',{h,m:r}):t('hOnly',{h})):t('mOnly',{m})}
const ACs=[];['AudioContext','webkitAudioContext'].forEach(n=>{const O=window[n];if(!O)return;const W=function(...a){const c=new O(...a);ACs.push(c);return c};W.prototype=O.prototype;try{window[n]=W}catch(e){}});
function notice(msg){if(!document.body)return;const el=document.createElement('div');el.className='kg-notice';el.textContent=msg;document.body.appendChild(el);setTimeout(()=>el.remove(),6000)}
function ptTick(){const now=Date.now();if(!document.hidden&&!locked){const o=ptGet();o.used+=Math.min(now-ptLast,15000);LS.set(PT_KEY,o)}ptLast=now;checkLock()}
function checkLock(){const p=playTime();
  if(p.locked&&!locked)showLock();else if(!p.locked&&locked)hideLock();
  if(!p.locked&&p.limit){if(p.left<=60000&&warned<2){warned=2;notice(t('ptOneMin'))}else if(p.left<=5*60000&&warned<1){warned=1;notice(t('ptFiveMin'))}}}
const LOCK_CSS=`.kg-lock{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;background:radial-gradient(circle at 50% 30%,#2a2470,#0b0826 70%);padding:16px;overflow:auto;font-family:'Andika','Baloo Bhaijaan 2',sans-serif;color:#fff}
.kg-lock .kg-bx{max-width:460px;width:100%;background:#1b1f4a;border:3px solid #ffc93c;border-radius:28px;padding:26px 22px;text-align:center;display:flex;flex-direction:column;gap:14px;align-items:center;box-shadow:0 20px 60px rgba(0,0,0,.5)}
.kg-lock .kg-bx h2{margin:0;font-family:'Lilita One','Baloo Bhaijaan 2',sans-serif;font-weight:400;font-size:1.9rem;line-height:1.15;color:#ffc93c}
.kg-lock .kg-bx p{margin:0;font-size:1.1rem;line-height:1.5;color:#e3e6ff}
.kg-lock button,.kg-lock input{font:inherit}
.kg-lock .kg-b{border:none;border-radius:999px;background:#ffc93c;color:#3a2700;font-weight:700;font-size:1.05rem;padding:12px 22px;cursor:pointer;min-height:48px}
.kg-lock .kg-b.kg-g{background:transparent;color:#fff;border:2px solid #5a5fa8}
.kg-lock .kg-opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%}
.kg-lock input{width:100%;max-width:220px;text-align:center;font-size:1.4rem;padding:10px;border-radius:14px;border:2px solid #5a5fa8;background:#0f1236;color:#fff}
.kg-lock .kg-err{color:#ff8a8a}
.kg-lock [hidden]{display:none!important}
.kg-lock *{box-sizing:border-box;position:static}
.kg-lock .kg-bx{position:relative}
.kg-notice{position:fixed;left:50%;top:76px;transform:translateX(-50%);z-index:2147482000;background:#1b1f4a;color:#fff;border:3px solid #ffc93c;border-radius:18px;padding:10px 18px;font:700 1.05rem 'Andika','Baloo Bhaijaan 2',sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.4);max-width:calc(100vw - 24px);text-align:center;animation:kgn .3s ease-out}
@keyframes kgn{from{opacity:0;transform:translate(-50%,-10px)}}`;
let lockEl=null;
function showLock(){if(!document.body){document.addEventListener('DOMContentLoaded',checkLock,{once:true});return}
  locked=true;sleepOK();ACs.forEach(c=>{try{c.suspend()}catch(e){}});try{speechSynthesis.cancel()}catch(e){}
  if(!document.getElementById('kg-lock-css')){const st=document.createElement('style');st.id='kg-lock-css';st.textContent=LOCK_CSS;document.head.appendChild(st)}
  document.querySelectorAll('dialog[open]').forEach(d=>{try{d.close()}catch(e){}});
  const p=playTime();lockEl=document.createElement('div');lockEl.className='kg-lock';lockEl.setAttribute('role','alertdialog');lockEl.setAttribute('aria-modal','true');lockEl.dir=settings.lang==='ar'?'rtl':'ltr';
  lockEl.innerHTML=`<div class="kg-bx"><svg width="110" height="110" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#2a2f7a"/><path d="M62 22a30 30 0 1 0 16 42A26 26 0 0 1 62 22z" fill="#ffe08a"/><circle cx="26" cy="26" r="2.5" fill="#fff"/><circle cx="80" cy="30" r="2" fill="#fff"/><circle cx="74" cy="78" r="2.5" fill="#fff"/><path d="M38 56q4 4 8 0" stroke="#c9a33a" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="36" cy="48" r="2.6" fill="#7a5a10"/><circle cx="48" cy="48" r="2.6" fill="#7a5a10"/></svg>
    <h2>${t('ptOverTitle')}</h2><p>${t('ptOverText',{time:fmtMin(p.used)})}</p>
    <div class="kg-s1" style="display:flex;flex-direction:column;gap:10px;align-items:center"><button class="kg-b kg-g" data-a="grown">${t('ptGrownUp')}</button></div>
    <form class="kg-s2" hidden style="display:flex;flex-direction:column;gap:10px;align-items:center;width:100%"><label class="kg-q"></label><input inputmode="numeric" autocomplete="off" aria-label="answer"><p class="kg-err" hidden>${t('gateWrong')}</p><button class="kg-b" type="submit">${t('enter')}</button></form>
    <div class="kg-s3" hidden style="width:100%;display:flex;flex-direction:column;gap:12px"><p>${t('ptAddQ')}</p><div class="kg-opts"><button class="kg-b" data-add="15">+ ${t('mOnly',{m:15})}</button><button class="kg-b" data-add="30">+ ${t('mOnly',{m:30})}</button><button class="kg-b" data-add="60">+ ${t('hOnly',{h:1})}</button><button class="kg-b" data-add="120">+ ${t('hOnly',{h:2})}</button></div><button class="kg-b kg-g" data-a="off">${t('ptTurnOff')}</button></div></div>`;
  document.body.appendChild(lockEl);
  let qa=0,qb=0;const $l=s=>lockEl.querySelector(s);
  $l('[data-a="grown"]').onclick=()=>{qa=6+Math.floor(Math.random()*4);qb=3+Math.floor(Math.random()*7);$l('.kg-q').textContent=t('gateQ',{a:qa,b:qb});$l('.kg-s1').hidden=true;$l('.kg-s2').hidden=false;$l('.kg-s2').style.display='flex';$l('input').focus()};
  $l('.kg-s2').onsubmit=e=>{e.preventDefault();if(num($l('input').value)===qa*qb){$l('.kg-s2').hidden=true;$l('.kg-s2').style.display='none';$l('.kg-s3').hidden=false}else{$l('.kg-err').hidden=false;$l('input').value=''}};
  lockEl.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>addTime(+b.dataset.add));
  $l('[data-a="off"]').onclick=()=>{setSetting('limitMin',0);checkLock()};
}
function hideLock(){locked=false;if(lockEl){lockEl.remove();lockEl=null}ACs.forEach(c=>{try{c.resume()}catch(e){}});ptLast=Date.now();keepAwake()}

/* ---------- keep the screen on while a game is open (like phone games) ----------
   Uses the browser's Screen Wake Lock. The phone lets go of it by itself when the page is hidden,
   so we ask again when the game comes back. When play time is over the screen may sleep again. */
var wake=null;
async function keepAwake(){if(!GAME||!WEB||!('wakeLock' in navigator)||document.hidden||wake||locked)return;
  try{wake=await navigator.wakeLock.request('screen');wake.addEventListener('release',()=>{wake=null})}catch(e){wake=null}}
function sleepOK(){if(wake){try{wake.release()}catch(e){}wake=null}}
if(GAME){document.addEventListener('visibilitychange',()=>{if(!document.hidden)keepAwake()});
  // some browsers only allow it after a tap
  document.addEventListener('pointerdown',()=>{if(!wake)keepAwake()},{passive:true});
  if(document.readyState==='complete')keepAwake();else addEventListener('load',keepAwake,{once:true})}
window.addEventListener('keydown',e=>{if(locked&&!(e.target&&e.target.closest&&e.target.closest('.kg-lock'))){e.stopImmediatePropagation();e.preventDefault()}},true);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)ptLast=Date.now()});
setInterval(ptTick,5000);window.addEventListener('kg:settings',()=>checkLock());
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',checkLock,{once:true});else checkLock();


/* ---------- anonymous visit counts (GoatCounter: no cookies, no personal data) ----------
   Each page view on the live site is counted once, by page: "/" is the home page, "/games/fire-rescue/" a game.
   The home page reads the counts back to show "Played … times worldwide". Nothing about the player is sent. */
const GC='https://samirverse.goatcounter.com';
/* GoatCounter keeps each exact question in its cache for up to 4 hours. Counting started in late 2026, so asking "since"
   any day in 2025 gives the full count. We change that day every 5 minutes, so the answer is never older than that. */
const GC_SLOT=5*60000;
function gcStart(){const slot=Math.floor(Date.now()/GC_SLOT);return new Date(Date.UTC(2025,0,1)+(slot%480)*86400000).toISOString().slice(0,10)}
function gcPath(){let p=location.pathname;const base=new URL(ROOT,location.href).pathname;if(p.startsWith(base))p='/'+p.slice(base.length);p=p.replace(/index\.html$/,'');return p||'/'}
function liveSite(){try{return !!CAT.SITE_URL&&location.origin===new URL(CAT.SITE_URL).origin}catch(e){return false}}
function countVisit(){if(!liveSite()||!navigator.onLine)return;try{const q='p='+encodeURIComponent(gcPath())+'&t='+encodeURIComponent(document.title)+'&r='+encodeURIComponent(document.referrer||'')+'&s='+encodeURIComponent(screen.width+','+screen.height+','+(window.devicePixelRatio||1))+'&rnd='+Math.random().toString(36).slice(2);const i=new Image();i.referrerPolicy='no-referrer-when-downgrade';i.src=GC+'/count?'+q}catch(e){}}
try{if(localStorage.getItem('kg-wc-v')!=='3'){Object.keys(localStorage).filter(k=>k.startsWith('kg-wc')).forEach(k=>localStorage.removeItem(k));localStorage.setItem('kg-wc-v','3')}}catch(e){}
async function worldCount(path,fresh=true){const key='kg-wc:'+path,cached=LS.get(key,null);if(!fresh||!navigator.onLine||!WEB)return cached;
  const at=LS.get('kg-wc-at:'+path,0);if(cached!=null&&Date.now()-at<GC_SLOT-15000)return cached;LS.set('kg-wc-at:'+path,Date.now());
  try{const r=await fetch(GC+'/counter/'+(path==='TOTAL'?'TOTAL':encodeURIComponent(path))+'.json?start='+gcStart(),{cache:'no-store'});
    if(r.status===404){LS.set(key,0);return 0}if(!r.ok)return cached;const j=await r.json();const n=parseInt(String(j.count==null?'':j.count).replace(/\D/g,''),10);if(isNaN(n))return cached;LS.set(key,n);return n}catch(e){return cached}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',countVisit,{once:true});else countVisit();

window.KidsSDK={VERSION,GAME,ROOT,ready,settings:()=>Object.assign({},settings),setSetting,t,quality,i18n,tr,num,arDigits,
  profile,profiles,createProfile,updateProfile,switchProfile,removeProfile,
  earn,spend,balance,history,dailyStatus,claimDaily,buySticker,progressAll,exportAll,resetAll,sync,
  storageKind:()=>DB?DB.kind:'loading',updateWaiting,applyUpdate,focusStage,isPhoneLayout,sayTest,checkUpdate,playTime,addTime,resetToday,fmtMin,worldCount,gcPath};
})();
