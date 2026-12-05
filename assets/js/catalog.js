/* Samirverse catalog: games, stickers, avatars, and the words in English and Arabic.
   Add a new game here and it shows up on the home page. */
(function(){
'use strict';

/* the public address of the site, used by the Share button */
const SITE_URL='https://allulu-87.github.io/Samirverse/';


/* "What's new": shown once to returning players after the app updates. Add a new entry at the top for each version
   (and change VERSION in kids-sdk.js to match). "game" adds a big Play button for that game. */
const WHATSNEW=[
  {v:'1.4.0',game:'space-quest',items:[
    {i:'🌍',en:'Every game now speaks Arabic! Space Quest, Sky Pilot and Planet Smasher join City Driver and Fire Rescue. Choose العربية in your profile.',ar:'كل الألعاب تتكلم العربية الآن! رحلة الفضاء والطيّار الصغير ومحطّم الكواكب انضمت إلى سائق المدينة ورجل الإطفاء.'},
    {i:'🔢',en:'Playing in Arabic? Numbers now show as Arabic digits too.',ar:'الأرقام تظهر الآن بالأرقام العربية: ١، ٢، ٣…'},
    {i:'📱',en:'The screen stays on while you play, just like phone games.',ar:'الشاشة تبقى مضاءة وأنت تلعب، مثل ألعاب الهاتف.'}
  ]},
  {v:'1.3.1',game:'fire-rescue',items:[
    {i:'🚒',en:'Fire Rescue now speaks Arabic too! Choose العربية in your profile.',ar:'رجل الإطفاء يتكلم العربية الآن! كل الكلمات والأصوات في اللعبة بالعربية.'}
  ]},
  {v:'1.3.0',game:'city-driver',items:[
    {i:'🗣️',en:'New game voices: Kid boy, Kid girl, Young man and Young woman now sound the same on every phone and computer.',ar:'أصوات جديدة للألعاب: الولد والبنت والشاب والشابة أصبحت أصواتهم واحدة على كل هاتف وكمبيوتر.'},
    {i:'🚕',en:'City Driver now speaks Arabic! Choose العربية in your profile.',ar:'سائق المدينة يتكلم العربية الآن! كل الكلمات والأصوات في اللعبة بالعربية.'}
  ]},
  {v:'1.2.0',game:'fire-rescue',items:[
    {i:'🚒',en:'New game: Fire Rescue! Drive the fire truck, jump out with the hose and put out fires all over the city.',ar:'لعبة جديدة: رجل الإطفاء! قُد شاحنة الإطفاء، وانزل بالخرطوم، وأطفئ الحرائق في كل أنحاء المدينة.'},
    {i:'🗺️',en:'A little map in City Driver and Fire Rescue shows you where to go.',ar:'خريطة صغيرة في سائق المدينة ورجل الإطفاء تدلّك على الطريق.'},
    {i:'🧒',en:'My profile: tap your picture to change your name, look, language and game voice.',ar:'ملفي: اضغط على صورتك لتغيّر اسمك وشكلك ولغتك وصوت اللعبة.'},
    {i:'🎨',en:'16 brand-new looks to choose from.',ar:'16 شكلًا جديدًا لتختار منها.'},
    {i:'🌍',en:'See how many times each game was played around the world.',ar:'شاهد كم مرة لُعبت كل لعبة حول العالم.'},
    {i:'📤',en:'Share Samirverse with your friends.',ar:'شارك عالم سمير مع أصدقائك.'}
  ]}
];

const GAMES=[
  {id:'space-quest',path:'games/space-quest/index.html',color:'#7c5cff',accent:'#ffc93c',
   title:{en:'Space Quest',ar:'رحلة الفضاء'},
   blurb:{en:'Meet the Sun, Moon and planets, dig down to Earth\'s lava, and fly your spaceship.',ar:'تعرّف على الشمس والقمر والكواكب، واحفر حتى حمم الأرض، وطِر بسفينتك الفضائية.'},
   skills:{en:['Planets','Earth science','Moon shapes'],ar:['الكواكب','علوم الأرض','أطوار القمر']},
   earn:{en:'5 coins for every star',ar:'5 عملات لكل نجمة'}},
  {id:'sky-pilot',path:'games/sky-pilot/index.html',color:'#1e88e5',accent:'#ffb020',
   title:{en:'Sky Pilot',ar:'الطيّار الصغير'},
   blurb:{en:'Fly a passenger jet from Dubai and land it in cities around the world.',ar:'قُد طائرة ركاب من دبي واهبط بها في مدن حول العالم.'},
   skills:{en:['Flying','World cities','Airplane parts'],ar:['الطيران','مدن العالم','أجزاء الطائرة']},
   earn:{en:'Coins for every landing',ar:'عملات عند كل هبوط'}},
  {id:'city-driver',path:'games/city-driver/index.html',color:'#f4b400',accent:'#39d27a',
   title:{en:'City Driver',ar:'سائق المدينة'},
   blurb:{en:'Drive around a 3D city, pick up passengers and learn the rules of the road.',ar:'تجوّل في مدينة ثلاثية الأبعاد، وأوصل الركاب، وتعلّم قواعد الطريق.'},
   skills:{en:['Road safety','Traffic lights','Driving'],ar:['السلامة على الطريق','إشارات المرور','القيادة']},
   earn:{en:'Coins on the road and for every ride',ar:'عملات على الطريق ومع كل رحلة'}},
  {id:'fire-rescue',path:'games/fire-rescue/index.html',color:'#e8312a',accent:'#3fb4ff',
   title:{en:'Fire Rescue',ar:'رجل الإطفاء'},
   blurb:{en:'Drive the fire truck, jump out with the hose, and put out fires all over the city.',ar:'قُد شاحنة الإطفاء، وانزل بالخرطوم، وأطفئ الحرائق في كل أنحاء المدينة.'},
   skills:{en:['Fire safety','Call 997','Driving'],ar:['السلامة من الحرائق','اتصل بـ 997','القيادة']},
   earn:{en:'Coins for every fire you put out',ar:'عملات مع كل حريق تطفئه'}},
  {id:'planet-smasher',path:'games/planet-smasher/index.html',color:'#ff6b1a',accent:'#ffd166',
   title:{en:'Planet Smasher',ar:'محطّم الكواكب'},
   blurb:{en:'Hit planets with meteors, lasers and black holes, and see the lava inside.',ar:'اضرب الكواكب بالنيازك والليزر والثقوب السوداء، وشاهد الحمم في داخلها.'},
   skills:{en:['Space rocks','Planets','Black holes'],ar:['الصخور الفضائية','الكواكب','الثقوب السوداء']},
   earn:{en:'5 coins for every planet smashed',ar:'5 عملات لكل كوكب تحطّمه'}}
];

const STICKERS=[
  {id:'star',price:15,name:{en:'Gold star',ar:'نجمة ذهبية'}},
  {id:'moon',price:15,name:{en:'Moon',ar:'القمر'}},
  {id:'rocket',price:20,name:{en:'Rocket',ar:'صاروخ'}},
  {id:'saturn',price:20,name:{en:'Ringed planet',ar:'كوكب بحلقات'}},
  {id:'palm',price:20,name:{en:'Palm tree',ar:'نخلة'}},
  {id:'plane',price:25,name:{en:'Jet plane',ar:'طائرة نفاثة'}},
  {id:'taxi',price:25,name:{en:'Taxi',ar:'سيارة أجرة'}},
  {id:'ufo',price:30,name:{en:'UFO',ar:'صحن طائر'}},
  {id:'firetruck',price:35,name:{en:'Fire truck',ar:'سيارة إطفاء'}},
  {id:'dino',price:40,name:{en:'Dinosaur',ar:'ديناصور'}},
  {id:'astronaut',price:50,name:{en:'Astronaut',ar:'رائد فضاء'}},
  {id:'trophy',price:80,name:{en:'Champion cup',ar:'كأس البطل'}}
];

/* 16 looks. Saved players keep their number, so looks 1-8 keep their old theme.
   bg = light circle behind the kid (always light, so every hair color stands out), shirt = top color,
   style = hair, hat = headwear or special look, acc = accent color for hats, bows, hijab, cape. */
const AVATARS=[
  {name:{en:'Astronaut',ar:'رائد فضاء'},  bg:'#cfe3ff',skin:'#e0ac80',hair:'#2b1b10',style:'short', hat:'astro', shirt:'#eef3fb',mouth:'grin'},
  {name:{en:'Pilot',ar:'طيّار'},          bg:'#d4f3f7',skin:'#f1c9a5',hair:'#6b3a1e',style:'ponytail',hat:'pilot',shirt:'#1e88e5',acc:'#ff4f9a'},
  {name:{en:'Sporty',ar:'رياضي'},         bg:'#d8f5e4',skin:'#c68b5e',hair:'#1a1a1a',style:'short', hat:'cap',   shirt:'#f4b400',acc:'#e53935'},
  {name:{en:'Pretty bow',ar:'الفيونكة'},  bg:'#ffe1ec',skin:'#e0ac80',hair:'#3b2314',style:'long',  hat:'bow',   shirt:'#ff4f9a',acc:'#ff4f9a',eyes:'happy'},
  {name:{en:'Royal',ar:'التاج الملكي'},   bg:'#e6dcff',skin:'#9c6a43',hair:'#1a1a1a',style:'curly', hat:'crown', shirt:'#7c5cff',mouth:'grin'},
  {name:{en:'Kitty',ar:'القطّة'},          bg:'#dff3ff',skin:'#ffe0c4',hair:'#e0a441',style:'bob',   hat:'cat',   shirt:'#39d27a',acc:'#ff8c42'},
  {name:{en:'Bunny',ar:'الأرنب'},          bg:'#e3f9d9',skin:'#f1c9a5',hair:'#4a2f1a',style:'short', hat:'bunny', shirt:'#00acc1',eyes:'happy'},
  {name:{en:'Robot',ar:'روبوت'},          bg:'#ffdcc8',kind:'robot',shirt:'#8e9aaf'},
  {name:{en:'Ghutra',ar:'الغترة'},        bg:'#bfe2ff',skin:'#d9a57a',hat:'ghutra',shirt:'#fbfbfb',mouth:'grin'},
  {name:{en:'Hijab',ar:'الحجاب'},         bg:'#fff1c2',skin:'#e8b892',hat:'hijab',acc:'#8a63ff',shirt:'#8a63ff',eyes:'happy'},
  {name:{en:'Space buns',ar:'كعكات الشعر'},bg:'#ffe1ec',skin:'#8d5a3a',hair:'#1a1a1a',style:'buns',shirt:'#ff6b1a',acc:'#ffc93c',mouth:'grin'},
  {name:{en:'Braids',ar:'الضفائر'},        bg:'#d8f5e4',skin:'#6e4529',hair:'#1a1a1a',style:'braids',shirt:'#e53935',acc:'#ffc93c'},
  {name:{en:'Smarty',ar:'الذكي'},          bg:'#e6dcff',skin:'#ffe0c4',hair:'#d2552b',style:'spiky', hat:'glasses',shirt:'#1e88e5',mouth:'grin'},
  {name:{en:'Superhero',ar:'البطل الخارق'},bg:'#fff1c2',skin:'#c68b5e',hair:'#2b1b10',style:'short', hat:'hero',  shirt:'#1e88e5',acc:'#e53935'},
  {name:{en:'Alien',ar:'كائن فضائي'},     bg:'#ffdcc8',kind:'alien',skin:'#7ee08a',shirt:'#7c5cff'},
  {name:{en:'Dino',ar:'الديناصور'},        bg:'#fff1c2',skin:'#f1c9a5',hat:'dino',acc:'#39b86a',shirt:'#39b86a',eyes:'happy',mouth:'grin'}
];

const STRINGS={
 en:{
  appName:'Samirverse',tagline:'Play, learn and collect coins!',
  hello:'Hi, {name}!',coins:'{n} coins',coin1:'1 coin',pick:'Pick a game',play:'Play',
  dailyOpen:'Open today\'s treasure',dailyDone:'Treasure opened! Come back tomorrow.',dailyGot:'You found {n} coins!',streak:'{n}-day streak',
  shop:'Sticker shop',shopIntro:'Spend your coins on stickers for your album.',buy:'Buy',owned:'In your album',need:'Need {n} more',bought:'New sticker!',
  album:'My album: {n} of {t}',offline:'Ready to play without internet',offlineNot:'Getting ready for offline play...',fileMode:'To install the app and play offline, open "Start Samirverse" in this folder.',
  install:'Install the app',installIos:'To install: tap the Share button, then "Add to Home Screen".',parents:'For parents',
  who:'Who\'s playing?',addPlayer:'Add a player',welcome:'Welcome to Samirverse!',yourName:'What\'s your name?',namePh:'Type your name',pickLook:'Pick your look',changeLook:'Change my look',save:'Save',lookSaved:'Your new look is saved!',start:'Let\'s play!',
  home:'Home',breakTitle:'Time for a break!',breakText:'You have played for a while. Stretch, drink some water and rest your eyes.',breakOk:'OK, I will rest',
  gamesEnglish:'The games are in English for now.',earned:'+{n}',updateReady:'A new version is ready.',update:'Update',close:'Close',
  lastPlayed:'Played {n} times',newGame:'New!',howEarn:'Earn coins:',
  gateTitle:'Grown-ups only',gateQ:'What is {a} × {b}?',gateWrong:'Not quite. Ask a grown-up to help.',enter:'Enter',
  pPlayers:'Players',pSettings:'Settings',pActivity:'Activity',pData:'Data',
  rename:'Rename',remove:'Remove',confirmRemove:'Remove {name} and all their coins? This cannot be undone.',yesRemove:'Yes, remove',cancel:'Cancel',
  language:'Language',sound:'Sound in games',hm:'{h} h {m} min',hOnly:'{h} h',mOnly:'{m} min',ptFiveMin:'5 minutes of play time left today!',ptOneMin:'1 minute left! Time to finish up.',ptOverTitle:'Play time is over for today!',ptOverText:'You played for {time} today. Great job! Come back tomorrow for more fun.',ptGrownUp:'I am a grown-up',ptAddQ:'How much more time for today?',ptTurnOff:'Turn off the time limit',ptLimit:'Daily play time',ptLimitHelp:'When this much time is played in a day, Samirverse locks until tomorrow. A grown-up can add more time.',ptNoLimit:'No limit',ptSave:'Save',ptSaved:'Saved!',ptMinutes:'minutes',ptHours:'hours',ptToday:'Today: {used} played',ptLeft:'{left} left',ptAdd15:'+15 min today',ptReset:'Start today again',myProfile:'My profile',switchPlayer:'Switch player',done:'Done',kidSettingsNote:'Language, sound, voice and graphics are in each player\'s profile: tap the picture at the top.',changeName:'Change my name',nameSaved:'Name saved!',playsN:'Played {n} times worldwide',plays1:'Played once worldwide',plays0:'Be the first to play!',visitsN:'Samirverse has been visited {n} times around the world',visits0:'You are one of the very first visitors to Samirverse!',wnTitle:'What\'s new in Samirverse!',wnSub:'Version {v}',wnPlay:'Play {game}',wnOk:'Cool!',wnBtn:'What\'s new',share:'Share',shareTitle:'Share Samirverse',shareText:'Play Samirverse! Free, fun games made by Samir, a 7-year-old game designer.',copyLink:'Copy link',linkCopied:'Link copied!',whatsapp:'WhatsApp',email:'Email',checkUpd:'Check for updates',checking:'Checking for updates...',latest:'You have the newest version!',updating:'New version found! Updating...',updOffline:'Connect to the internet to check for updates.',voice:'Game voice',voiceBoy:'Kid boy',voiceGirl:'Kid girl',voiceMan:'Young man',voiceWoman:'Young woman',voiceUsing:'Voice: {name}',voiceTest:'Hear it',on:'On',off:'Off',breakRem:'Break reminder',minutes:'{n} minutes',never:'Never',
  quality:'3D graphics',qAuto:'Automatic',qHigh:'Best looking',qLow:'Faster (for older phones)',
  history:'Coin history',noHistory:'No coins yet.',time:'Play time',minutesShort:'{n} min',
  exportData:'Copy all data',copied:'Copied!',resetAll:'Erase everything',confirmReset:'Erase all players, coins and stickers on this device?',
  storageNote:'Players, coins and stickers are saved on this device only. Samirverse only counts visits anonymously (no cookies, no personal data).',
  arBeta:'العربية',english:'English',version:'Version {v}',
  madeEyebrow:'Made by a kid, for kids',madeTitle:'Samir made these games',madeText:'Samir is 7. He dreamed up every game here and built them with his dad and AI, because he thinks kids should get to make things with AI too.',madeBtn:'Read Samir\'s story',about:'About Samir',rights:'All rights reserved.',byline:'Samirverse by Samir.'
 },
 ar:{
  appName:'عالم سمير',tagline:'العب وتعلّم واجمع العملات!',
  hello:'مرحبًا يا {name}!',coins:'{n} عملة',coin1:'عملة واحدة',pick:'اختر لعبة',play:'العب',
  dailyOpen:'افتح كنز اليوم',dailyDone:'فتحت الكنز! عُد غدًا.',dailyGot:'وجدت {n} عملة!',streak:'سلسلة {n} يوم',
  shop:'متجر الملصقات',shopIntro:'استخدم عملاتك لشراء ملصقات لألبومك.',buy:'اشترِ',owned:'في ألبومك',need:'تحتاج {n} أخرى',bought:'ملصق جديد!',
  album:'ألبومي: {n} من {t}',offline:'جاهزة للعب بدون إنترنت',offlineNot:'نجهّز اللعب بدون إنترنت...',fileMode:'لتثبيت التطبيق واللعب بدون إنترنت، افتح "Start Samirverse" في هذا المجلد.',
  install:'ثبّت التطبيق',installIos:'للتثبيت: اضغط زر المشاركة ثم "إضافة إلى الشاشة الرئيسية".',parents:'للوالدين',
  who:'من يلعب الآن؟',addPlayer:'أضف لاعبًا',welcome:'أهلًا بك في عالم سمير!',yourName:'ما اسمك؟',namePh:'اكتب اسمك',pickLook:'اختر شكلك',changeLook:'غيّر شكلي',save:'حفظ',lookSaved:'تم حفظ شكلك الجديد!',start:'هيا نلعب!',
  home:'الرئيسية',breakTitle:'حان وقت الاستراحة!',breakText:'لعبت لفترة. تمدّد واشرب بعض الماء وأرِح عينيك.',breakOk:'حسنًا، سأرتاح',
  gamesEnglish:'الألعاب باللغة الإنجليزية حاليًا.',earned:'+{n}',updateReady:'يوجد إصدار جديد.',update:'تحديث',close:'إغلاق',
  lastPlayed:'لعبت {n} مرة',newGame:'جديد!',howEarn:'اربح العملات:',
  gateTitle:'للكبار فقط',gateQ:'كم يساوي {a} × {b}؟',gateWrong:'ليس تمامًا. اطلب المساعدة من شخص كبير.',enter:'دخول',
  pPlayers:'اللاعبون',pSettings:'الإعدادات',pActivity:'النشاط',pData:'البيانات',
  rename:'تغيير الاسم',remove:'حذف',confirmRemove:'هل تريد حذف {name} وكل عملاته؟ لا يمكن التراجع عن ذلك.',yesRemove:'نعم، احذف',cancel:'إلغاء',
  language:'اللغة',sound:'الصوت في الألعاب',hm:'{h} س {m} د',hOnly:'{h} ساعة',mOnly:'{m} دقيقة',ptFiveMin:'بقيت 5 دقائق من وقت اللعب اليوم!',ptOneMin:'بقيت دقيقة واحدة! حان وقت الإنهاء.',ptOverTitle:'انتهى وقت اللعب لليوم!',ptOverText:'لعبت {time} اليوم. أحسنت! عُد غدًا لمزيد من المرح.',ptGrownUp:'أنا شخص كبير',ptAddQ:'كم من الوقت الإضافي لليوم؟',ptTurnOff:'إيقاف حدّ الوقت',ptLimit:'وقت اللعب اليومي',ptLimitHelp:'عندما يصل وقت اللعب في اليوم إلى هذا الحد، يُقفل عالم سمير حتى الغد. يستطيع الكبار إضافة وقت.',ptNoLimit:'بلا حد',ptSave:'حفظ',ptSaved:'تم الحفظ!',ptMinutes:'دقائق',ptHours:'ساعات',ptToday:'اليوم: {used} من اللعب',ptLeft:'متبقٍّ {left}',ptAdd15:'+15 دقيقة اليوم',ptReset:'ابدأ اليوم من جديد',myProfile:'ملفي',switchPlayer:'تغيير اللاعب',done:'تم',kidSettingsNote:'اللغة والصوت والرسومات موجودة في ملف كل لاعب: اضغط على الصورة في الأعلى.',changeName:'غيّر اسمي',nameSaved:'تم حفظ الاسم!',playsN:'لُعبت {n} مرة حول العالم',plays1:'لُعبت مرة واحدة حول العالم',plays0:'كن أول من يلعب!',visitsN:'زار الناس عالم سمير {n} مرة من حول العالم',visits0:'أنت من أوائل زوّار عالم سمير!',wnTitle:'ما الجديد في عالم سمير!',wnSub:'الإصدار {v}',wnPlay:'العب {game}',wnOk:'رائع!',wnBtn:'ما الجديد',share:'مشاركة',shareTitle:'شارك عالم سمير',shareText:'العب في عالم سمير! ألعاب ممتعة ومجانية صمّمها سمير، مصمّم ألعاب عمره 7 سنوات.',copyLink:'نسخ الرابط',linkCopied:'تم نسخ الرابط!',whatsapp:'واتساب',email:'البريد',checkUpd:'البحث عن تحديثات',checking:'جارٍ البحث عن تحديثات...',latest:'لديك أحدث نسخة!',updating:'وجدنا نسخة جديدة! جارٍ التحديث...',updOffline:'اتصل بالإنترنت للبحث عن تحديثات.',voice:'صوت اللعبة',voiceBoy:'ولد',voiceGirl:'بنت',voiceMan:'شاب',voiceWoman:'شابة',voiceUsing:'الصوت: {name}',voiceTest:'استمع',on:'تشغيل',off:'إيقاف',breakRem:'تذكير بالاستراحة',minutes:'{n} دقيقة',never:'أبدًا',
  quality:'رسومات ثلاثية الأبعاد',qAuto:'تلقائي',qHigh:'أجمل شكل',qLow:'أسرع (للهواتف القديمة)',
  history:'سجل العملات',noHistory:'لا توجد عملات بعد.',time:'وقت اللعب',minutesShort:'{n} د',
  exportData:'نسخ كل البيانات',copied:'تم النسخ!',resetAll:'مسح كل شيء',confirmReset:'هل تريد مسح كل اللاعبين والعملات والملصقات على هذا الجهاز؟',
  storageNote:'يُحفظ اللاعبون والعملات والملصقات على هذا الجهاز فقط. يحسب عالم سمير عدد الزيارات فقط وبدون أسماء (بلا ملفات تعريف ولا بيانات شخصية).',
  arBeta:'العربية',english:'English',version:'الإصدار {v}',
  madeEyebrow:'صنعها طفل للأطفال',madeTitle:'سمير صنع هذه الألعاب',madeText:'عمر سمير 7 سنوات. تخيّل كل لعبة هنا وبناها مع والده بمساعدة الذكاء الاصطناعي، لأنه يرى أن الأطفال أيضًا يستحقون أن يصنعوا أشياء بالذكاء الاصطناعي.',madeBtn:'اقرأ قصة سمير',about:'عن سمير',rights:'جميع الحقوق محفوظة.',byline:'عالم سمير.'
 }
};

/* ---------- drawings (inline SVG, no image files needed) ---------- */
let AVN=0;
function shade(h,f){const n=parseInt(h.slice(1),16),c=v=>Math.max(0,Math.min(255,Math.round(v*f))).toString(16).padStart(2,'0');return '#'+c(n>>16)+c(n>>8&255)+c(n&255)}
function avatar(a,size){
  a=a||AVATARS[0];
  const s=size||96,id='kgav'+(++AVN),O='#2b2250',L=`stroke="${O}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"`;
  const sk=a.skin||'#e0ac80',hr=a.hair||'#2b1b10',sh=a.shirt||'#ff6b6b',ac=a.acc||sh,st=a.style||'',hat=a.hat||'',kind=a.kind||'kid';
  let cape='',behind='',back='',body='',neck='',ears='',head='',face='',front='',top='';
  /* body */
  body=`<path d="M14 102c2-17 15-27 36-27s34 10 36 27z" fill="${sh}" ${L}/>`;
  if(hat==='ghutra')body=`<path d="M14 102c2-17 15-27 36-27s34 10 36 27z" fill="${sh}" ${L}/><path d="M50 78v24" stroke="#d9dde6" stroke-width="2"/>`;
  else if(kind!=='robot')body+=`<path d="M42 76l8 7 8-7" fill="none" ${L}/>`;
  if(hat==='astro')body+=`<rect x="58" y="84" width="10" height="7" rx="2" fill="#ff5252" ${L}/>`;
  if(hat==='hero'){cape=`<path d="M20 102l10-30h40l10 30z" fill="${ac}" ${L}/>`;body+=`<path d="M50 84l3 6 6 .5-4.6 4 1.5 6-5.9-3.4-5.9 3.4 1.5-6-4.6-4 6-.5z" fill="#ffc93c" ${L} stroke-width="1.4"/>`}
  if(hat==='dino')body+=`<path d="M38 90q12 6 24 0" fill="none" stroke="${shade(ac,.75)}" stroke-width="2"/>`;
  neck=`<path d="M44 62h12v14h-12z" fill="${shade(sk,.86)}" ${L}/>`;
  ears=`<circle cx="29" cy="50" r="5.2" fill="${sk}" ${L}/><circle cx="71" cy="50" r="5.2" fill="${sk}" ${L}/>`;
  head=`<ellipse cx="50" cy="48" rx="21" ry="22" fill="${sk}" ${L}/>`;
  /* face */
  const brow=kind==='alien'?'':`<path d="M37.5 43q4-2.6 8 0M54.5 43q4-2.6 8 0" fill="none" stroke="${(hat==='hijab'||hat==='ghutra'||hat==='dino')?'#3a2a20':shade(hr,.8)}" stroke-width="2.2" stroke-linecap="round"/>`;
  const eyes=a.eyes==='happy'
    ?`<path d="M38.5 51.5q3.5-4.5 7 0M54.5 51.5q3.5-4.5 7 0" fill="none" stroke="${O}" stroke-width="2.6" stroke-linecap="round"/>`
    :`<ellipse cx="42" cy="50" rx="3.1" ry="3.9" fill="${O}"/><ellipse cx="58" cy="50" rx="3.1" ry="3.9" fill="${O}"/><circle cx="43.1" cy="48.6" r="1.25" fill="#fff"/><circle cx="59.1" cy="48.6" r="1.25" fill="#fff"/>`;
  const mouth=a.mouth==='grin'
    ?`<path d="M42.5 58.5h15q-1.5 9-7.5 9t-7.5-9z" fill="#8c2633" ${L} stroke-width="2"/><path d="M44.5 59.5h11v2.6h-11z" fill="#fff"/><path d="M46.5 65q3.5-2.6 7 0" fill="#ff8c9b"/>`
    :`<path d="M43 59q7 6.5 14 0" fill="none" stroke="${O}" stroke-width="2.6" stroke-linecap="round"/>`;
  const nose=`<path d="M48.6 55.2q1.4 1.4 2.8 0" fill="none" stroke="${shade(sk,.68)}" stroke-width="2" stroke-linecap="round"/>`;
  const cheeks=`<circle cx="35.5" cy="57.5" r="3.8" fill="#ff7b93" opacity=".45"/><circle cx="64.5" cy="57.5" r="3.8" fill="#ff7b93" opacity=".45"/>`;
  let mask='';
  if(hat==='hero')mask=`<path d="M31 45q19-6 38 0l-1.5 9.5q-17.5 4-35 0z" fill="${ac}" ${L}/><ellipse cx="42" cy="50" rx="4.6" ry="4" fill="#fff"/><ellipse cx="58" cy="50" rx="4.6" ry="4" fill="#fff"/>`;
  face=cheeks+mask+brow+eyes+nose+mouth;
  if(hat==='glasses')face+=`<circle cx="42" cy="50" r="7" fill="rgba(255,255,255,.28)" stroke="${O}" stroke-width="2.6"/><circle cx="58" cy="50" r="7" fill="rgba(255,255,255,.28)" stroke="${O}" stroke-width="2.6"/><path d="M49 49.5h2M35 49l-5-2M65 49l5-2" stroke="${O}" stroke-width="2.6" stroke-linecap="round"/>`;
  /* hair */
  const H=`fill="${hr}" ${L}`;
  const fringe=`<path d="M28 47c-3-16 7-25 22-25s25 9 22 25c-6-4-10-9-12-15-6 7-18 10-27 10-2 1-4 3-5 5z" ${H}/>`;
  const parted=`<path d="M28 48c-3-16 7-26 22-26s25 10 22 26c-8-3-16-10-21-18c-5 8-13 15-23 18z" ${H}/>`;
  if(st==='short')front=`<path d="M28 47c-3-15 6-25 22-25s25 10 22 25c-2-6-5-9-9-11-8 5-22 6-30 2-2 2-4 5-5 9z" ${H}/>`;
  if(st==='spiky')front=`<path d="M28.5 46c-2-9 0-15 4-19l-1-9 7.5 5 4-9 6 7 5-8 4 8 8-4-1.5 9c5 5 7 11 6 20-4-7-9-10-15-11-9 3-19 3-25 2z" ${H}/>`;
  if(st==='curly')front=[[31,41,7],[31,32,8],[38,25,8],[47,21.5,8],[56,22,8],[64,26,8],[70,33,8],[70,41,7],[41,33,7],[51,31,7],[60,33,6.5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" ${H}/>`).join('');
  if(st==='long'){behind=`<path d="M26 44c-5 18-6 36-3 50h54c3-14 2-32-3-50z" ${H}/>`;front=parted}
  if(st==='bob'){back=`<path d="M27 44c-4 10-4 22 0 28h46c4-6 4-18 0-28z" ${H}/>`;front=fringe}
  if(st==='ponytail'){back=`<path d="M66 32c16-4 24 10 19 26-3 9-9 13-14 11 5-9 4-20-6-28z" ${H}/><circle cx="68" cy="32" r="3.4" fill="${ac}" ${L} stroke-width="1.6"/>`;front=fringe}
  if(st==='buns'){back=`<circle cx="31" cy="27" r="9.5" ${H}/><circle cx="69" cy="27" r="9.5" ${H}/><path d="M24 31q7 4 14 0M62 31q7 4 14 0" fill="none" stroke="${ac}" stroke-width="3" stroke-linecap="round"/>`;front=parted}
  if(st==='braids'){back=[28,72].map(x=>[55,63,71,79].map(y=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="5" ${H}/>`).join('')+`<circle cx="${x}" cy="85" r="3" fill="${ac}" ${L} stroke-width="1.6"/>`).join('');front=parted}
  const noEars=['long','bob','braids'].includes(st);
  /* headwear */
  if(hat==='astro'){top=`<circle cx="50" cy="48" r="33" fill="rgba(200,230,255,.22)" stroke="#eef3fb" stroke-width="5"/><circle cx="50" cy="48" r="35.6" fill="none" stroke="${O}" stroke-width="2"/><circle cx="50" cy="48" r="30.4" fill="none" stroke="${O}" stroke-width="1.6"/><path d="M29 36q7-13 22-16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".75"/>`}
  if(hat==='pilot'){top=`<path d="M27 45c0-16 10-24 23-24s23 8 23 24z" fill="#8a5a33" ${L}/><path d="M27 42h7v15q-3.5 3-7 0zM73 42h-7v15q3.5 3 7 0z" fill="#8a5a33" ${L}/><path d="M30 37h40" stroke="${O}" stroke-width="3.4"/><circle cx="41" cy="36" r="6" fill="#9fdcff" ${L} stroke-width="2.4"/><circle cx="59" cy="36" r="6" fill="#9fdcff" ${L} stroke-width="2.4"/><path d="M38 34l3-2" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><path d="M56 34l3-2" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>`}
  if(hat==='cap'){top=`<path d="M27 41c0-13 10-20 23-20s23 7 23 20z" fill="${ac}" ${L}/><path d="M52 39h31q2 6-6 7l-25-1z" fill="${shade(ac,.82)}" ${L}/><circle cx="50" cy="21" r="2.6" fill="${ac}" ${L} stroke-width="1.6"/><path d="M38 24q-2 8-1 16M62 24q2 8 1 16" fill="none" stroke="${shade(ac,.75)}" stroke-width="1.6"/>`}
  if(hat==='bow'){top=`<path d="M62 24l-12-9v18zM62 24l12-9v18z" fill="${ac}" ${L}/><circle cx="62" cy="24" r="4" fill="${shade(ac,.82)}" ${L}/>`}
  if(hat==='crown'){top=`<path d="M31 29l-2-14 10 8 11-12 11 12 10-8-2 14z" fill="#ffc93c" ${L}/><circle cx="50" cy="21" r="2.6" fill="#ff4f9a"/><circle cx="38.5" cy="25" r="2" fill="#4fc3ff"/><circle cx="61.5" cy="25" r="2" fill="#4fc3ff"/>`}
  if(hat==='cat'){top=`<path d="M29 33l1-19 13 10z" fill="${ac}" ${L}/><path d="M71 33l-1-19-13 10z" fill="${ac}" ${L}/><path d="M32 27l.6-8 5.5 4.3zM68 27l-.6-8-5.5 4.3z" fill="#ffb3c7"/><path d="M28 34q22-16 44 0" fill="none" stroke="${O}" stroke-width="5.6" stroke-linecap="round"/><path d="M28 34q22-16 44 0" fill="none" stroke="${ac}" stroke-width="3" stroke-linecap="round"/>`}
  if(hat==='bunny'){back+=`<g transform="rotate(-12 39 28)"><ellipse cx="39" cy="14" rx="7.5" ry="15" fill="#fff" ${L}/><ellipse cx="39" cy="15" rx="3.4" ry="10" fill="#ffb3c7"/></g><g transform="rotate(12 61 28)"><ellipse cx="61" cy="14" rx="7.5" ry="15" fill="#fff" ${L}/><ellipse cx="61" cy="15" rx="3.4" ry="10" fill="#ffb3c7"/></g>`}
  if(hat==='ghutra'){back=`<path d="M23 52c-2-22 10-34 27-34s29 12 27 34l9 50H14z" fill="#fff" ${L}/><path d="M30 70l-6 30M70 70l6 30" stroke="#d9dde6" stroke-width="2"/>`;front=`<path d="M28 43c2-15 42-15 44 0c-12-5-32-5-44 0z" fill="#fff" ${L}/>`;top=`<path d="M28 30q22-13 44 0" fill="none" stroke="#1e1e1e" stroke-width="4" stroke-linecap="round"/><path d="M28.5 35q21.5-12 43 0" fill="none" stroke="#1e1e1e" stroke-width="4" stroke-linecap="round"/>`}
  if(hat==='hijab'){back=`<path d="M22 56c-2-24 10-37 28-37s30 13 28 37c2 14 8 26 14 46H8c6-20 12-32 14-46z" fill="${ac}" ${L}/><path d="M28 74q22 14 44 0" fill="none" stroke="${shade(ac,.78)}" stroke-width="2.2"/>`;head=`<ellipse cx="50" cy="50" rx="17.5" ry="19.5" fill="${sk}" ${L}/>`;top=`<path d="M33 36q17-10 34 0" fill="none" stroke="${shade(ac,.78)}" stroke-width="2"/>`}
  if(hat==='dino'){const sp=[[30,30],[37,22],[45,17.5],[55,17.5],[63,22],[70,30]].map(([x,y])=>`<path d="M${x-5} ${y+4}l${5} -10 ${5} 10z" fill="#ffc93c" ${L} stroke-width="1.8"/>`).join('');back=sp+`<path d="M22 58c-4-26 8-40 28-40s32 14 28 40l6 44H16z" fill="${ac}" ${L}/>`;head=`<ellipse cx="50" cy="51" rx="18" ry="19" fill="${sk}" ${L}/>`;top=[36,43,50,57,64].map(x=>`<path d="M${x-3} 33.5l3 5 3-5z" fill="#fff" stroke="${O}" stroke-width="1.2" stroke-linejoin="round"/>`).join('')+`<circle cx="36" cy="26" r="2" fill="${shade(ac,.7)}"/><circle cx="64" cy="26" r="2" fill="${shade(ac,.7)}"/>`}
  const covered=['ghutra','hijab','dino'].includes(hat);
  if(covered){ears='';neck='';if(hat!=='ghutra')front=''}
  else if(noEars)ears='';
  /* special kinds */
  if(kind==='robot'){
    back=`<path d="M50 9v13" stroke="${O}" stroke-width="2.4"/><circle cx="50" cy="9" r="4.6" fill="#ff5252" ${L}/>`;
    neck=`<path d="M44 66h12v10h-12z" fill="#9aa6bb" ${L}/>`;
    ears=`<rect x="20" y="40" width="7" height="16" rx="3" fill="#ffc93c" ${L}/><rect x="73" y="40" width="7" height="16" rx="3" fill="#ffc93c" ${L}/>`;
    head=`<rect x="25" y="22" width="50" height="46" rx="13" fill="#dfe6f1" ${L}/><rect x="31" y="31" width="38" height="28" rx="8" fill="#263052" ${L} stroke-width="1.8"/>`;
    face=`<circle cx="41" cy="43" r="4.4" fill="#4dfcb4"/><circle cx="59" cy="43" r="4.4" fill="#4dfcb4"/><path d="M42 51.5q8 5 16 0" fill="none" stroke="#4dfcb4" stroke-width="2.6" stroke-linecap="round"/><circle cx="33" cy="64" r="1.6" fill="${O}"/><circle cx="67" cy="64" r="1.6" fill="${O}"/>`;
    body=`<path d="M14 102c2-17 15-27 36-27s34 10 36 27z" fill="#b5c0d3" ${L}/><rect x="42" y="84" width="16" height="10" rx="3" fill="#263052" ${L} stroke-width="1.6"/><circle cx="46.5" cy="89" r="1.8" fill="#ff5252"/><circle cx="53.5" cy="89" r="1.8" fill="#ffc93c"/>`;
    front='';top='';
  }
  if(kind==='alien'){
    back=`<path d="M40 30L31 12M60 30l9-18" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/><circle cx="31" cy="12" r="4.4" fill="#ffc93c" ${L}/><circle cx="69" cy="12" r="4.4" fill="#ffc93c" ${L}/>`;
    ears='';neck=`<path d="M45 62h10v14h-10z" fill="${shade(sk,.86)}" ${L}/>`;
    head=`<path d="M50 24c16 0 25 10 25 24 0 14-12 24-25 24S25 62 25 48c0-14 9-24 25-24z" fill="${sk}" ${L}/>`;
    face=`<ellipse cx="40" cy="47" rx="6" ry="7.6" fill="${O}" transform="rotate(-12 40 47)"/><ellipse cx="60" cy="47" rx="6" ry="7.6" fill="${O}" transform="rotate(12 60 47)"/><circle cx="41.6" cy="44" r="2" fill="#fff"/><circle cx="61.6" cy="44" r="2" fill="#fff"/><path d="M44 60q6 5 12 0" fill="none" stroke="${O}" stroke-width="2.6" stroke-linecap="round"/><circle cx="33" cy="58" r="3.4" fill="#ff7b93" opacity=".4"/><circle cx="67" cy="58" r="3.4" fill="#ff7b93" opacity=".4"/>`;
    front='';top='';
  }
  const bg=a.bg||'#cfe3ff';
  return `<svg viewBox="0 0 100 100" width="${s}" height="${s}" aria-hidden="true"><defs><clipPath id="${id}"><circle cx="50" cy="50" r="48"/></clipPath><radialGradient id="${id}g" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><circle cx="50" cy="50" r="48" fill="${bg}"/><circle cx="50" cy="50" r="48" fill="url(#${id}g)"/><g clip-path="url(#${id})">${cape}${behind}${body}${back}${neck}${ears}${head}${face}${front}${top}</g><circle cx="50" cy="50" r="47" fill="none" stroke="#fff" stroke-width="2.4" opacity=".9"/></svg>`;
}

const ST={
  star:`<path d="M50 8l12 26 28 3-21 19 6 28-25-14-25 14 6-28-21-19 28-3z" fill="#ffc93c" stroke="#b5520f" stroke-width="4" stroke-linejoin="round"/><circle cx="40" cy="46" r="4" fill="#5a2d00"/><circle cx="60" cy="46" r="4" fill="#5a2d00"/><path d="M42 58q8 7 16 0" stroke="#5a2d00" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
  moon:`<circle cx="50" cy="50" r="38" fill="#e8e6dc"/><circle cx="36" cy="38" r="7" fill="#c9c6b8"/><circle cx="62" cy="62" r="10" fill="#c9c6b8"/><circle cx="64" cy="34" r="5" fill="#c9c6b8"/><circle cx="34" cy="64" r="4" fill="#c9c6b8"/>`,
  rocket:`<path d="M50 6c16 12 22 32 18 56H32C28 38 34 18 50 6z" fill="#f4f6fb" stroke="#2b3170" stroke-width="3"/><circle cx="50" cy="36" r="9" fill="#58c4ff" stroke="#2b3170" stroke-width="3"/><path d="M32 52L18 70l16-2zM68 52l14 18-16-2z" fill="#ff5252" stroke="#2b3170" stroke-width="3" stroke-linejoin="round"/><path d="M40 62h20l-4 12h-12z" fill="#555"/><path d="M42 74q8 22 16 0z" fill="#ff9f1c"/><path d="M46 74q4 12 8 0z" fill="#fff0a0"/>`,
  saturn:`<ellipse cx="50" cy="52" rx="44" ry="13" fill="none" stroke="#d9b26a" stroke-width="6" transform="rotate(-18 50 52)"/><circle cx="50" cy="50" r="24" fill="#f1d9a0"/><path d="M28 44q22 6 44 0M27 54q23 6 46 0" stroke="#d9b26a" stroke-width="4" fill="none"/><path d="M8 64q42 2 84-26" stroke="#d9b26a" stroke-width="6" fill="none" stroke-linecap="round"/>`,
  palm:`<path d="M48 92c2-22 0-40 6-58" stroke="#8a7354" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M54 32C40 18 22 22 12 34c14-6 28-6 42-2zM54 32c14-16 32-12 40 2-14-6-26-6-40-2zM54 32c-6-16 2-26 14-28-8 8-10 18-14 28zM54 32c-18 0-28 12-28 26 8-12 16-20 28-26zM54 32c16 2 24 14 22 28-6-12-12-22-22-28z" fill="#3f9e4d"/><circle cx="52" cy="36" r="4" fill="#7a4f2a"/><circle cx="58" cy="37" r="4" fill="#7a4f2a"/><path d="M20 94h60" stroke="#e8c88a" stroke-width="8" stroke-linecap="round"/>`,
  plane:`<path d="M10 52c0-6 8-10 20-10h46c10 0 16 6 16 10s-6 10-16 10H30c-12 0-20-4-20-10z" fill="#f4f6fb" stroke="#2b3170" stroke-width="3"/><path d="M44 52L30 82h10l22-30zM44 50L34 24h8l18 24z" fill="#1e88e5" stroke="#2b3170" stroke-width="3" stroke-linejoin="round"/><path d="M12 50L6 34h8l8 12z" fill="#1e88e5" stroke="#2b3170" stroke-width="3"/><circle cx="80" cy="50" r="3" fill="#2b3170"/><g fill="#58c4ff"><circle cx="64" cy="49" r="2.4"/><circle cx="56" cy="49" r="2.4"/><circle cx="48" cy="49" r="2.4"/><circle cx="72" cy="49" r="2.4"/></g>`,
  taxi:`<path d="M10 64v-12c0-4 4-8 8-8h8l10-14h30l12 14h6c4 0 6 4 6 8v12z" fill="#ffc928" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/><path d="M40 34h12v12H30zM56 34h10l10 12H56z" fill="#9fd3ff" stroke="#2b2b2b" stroke-width="2.5"/><rect x="40" y="20" width="20" height="9" rx="2" fill="#fff" stroke="#2b2b2b" stroke-width="2.5"/><text x="50" y="27.5" font-size="7" text-anchor="middle" font-family="Arial" font-weight="700">TAXI</text><circle cx="28" cy="66" r="9" fill="#2b2b2b"/><circle cx="74" cy="66" r="9" fill="#2b2b2b"/><circle cx="28" cy="66" r="4" fill="#bbb"/><circle cx="74" cy="66" r="4" fill="#bbb"/><path d="M12 56h86" stroke="#2b2b2b" stroke-width="2" stroke-dasharray="4 4"/>`,
  ufo:`<ellipse cx="50" cy="42" rx="18" ry="16" fill="#9fe8ff" stroke="#2b3170" stroke-width="3"/><circle cx="50" cy="42" r="6" fill="#39d27a"/><circle cx="48" cy="40" r="1.6" fill="#111"/><circle cx="53" cy="40" r="1.6" fill="#111"/><ellipse cx="50" cy="56" rx="40" ry="12" fill="#b9c3d6" stroke="#2b3170" stroke-width="3"/><g fill="#ffc93c"><circle cx="24" cy="56" r="3.5"/><circle cx="38" cy="60" r="3.5"/><circle cx="50" cy="61" r="3.5"/><circle cx="62" cy="60" r="3.5"/><circle cx="76" cy="56" r="3.5"/></g><path d="M34 68l-10 24h52l-10-24z" fill="rgba(255,240,140,.45)"/>`,
  firetruck:`<rect x="8" y="42" width="60" height="26" rx="3" fill="#d32f2f" stroke="#2b2b2b" stroke-width="3"/><path d="M68 42h12l10 12v14H68z" fill="#d32f2f" stroke="#2b2b2b" stroke-width="3" stroke-linejoin="round"/><path d="M72 46h7l6 8H72z" fill="#9fd3ff"/><path d="M10 36h56M14 36v-6M24 36v-6M34 36v-6M44 36v-6M54 36v-6M64 36v-6M10 30h56" stroke="#ddd" stroke-width="3"/><rect x="72" y="36" width="10" height="6" rx="2" fill="#2f80ff"/><circle cx="24" cy="70" r="8" fill="#2b2b2b"/><circle cx="76" cy="70" r="8" fill="#2b2b2b"/><path d="M12 56h54" stroke="#fff" stroke-width="3"/>`,
  dino:`<path d="M20 74c0-22 14-34 34-34 8-14 22-18 30-10 6 6 2 16-8 16-4 10-6 18-6 28z" fill="#43a047" stroke="#1b5e20" stroke-width="3" stroke-linejoin="round"/><path d="M20 70c-8 0-14-4-16-10 6 2 10 2 16 0z" fill="#43a047" stroke="#1b5e20" stroke-width="3"/><circle cx="76" cy="34" r="3" fill="#111"/><path d="M30 74v12h8V74M56 74v12h8V74" stroke="#1b5e20" stroke-width="3" fill="#43a047"/><path d="M36 42l4-8 4 6 4-8 4 6 4-8" fill="none" stroke="#ffc93c" stroke-width="3" stroke-linejoin="round"/><path d="M78 42q4 2 8-2" stroke="#1b5e20" stroke-width="2.5" fill="none"/>`,
  astronaut:`<rect x="30" y="56" width="40" height="34" rx="10" fill="#eef1f7" stroke="#2b3170" stroke-width="3"/><circle cx="50" cy="40" r="24" fill="#eef1f7" stroke="#2b3170" stroke-width="3"/><rect x="34" y="30" width="32" height="22" rx="11" fill="#2b3a5c"/><path d="M40 36q6-4 10 0" stroke="#9fd3ff" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="42" y="64" width="16" height="10" rx="2" fill="#58c4ff"/><circle cx="46" cy="69" r="2" fill="#ff5252"/><circle cx="54" cy="69" r="2" fill="#ffc93c"/>`,
  trophy:`<path d="M30 14h40v18c0 14-8 24-20 24S30 46 30 32z" fill="#ffc93c" stroke="#b5520f" stroke-width="3"/><path d="M30 20H16c0 14 6 20 16 20M70 20h14c0 14-6 20-16 20" fill="none" stroke="#b5520f" stroke-width="4"/><rect x="44" y="56" width="12" height="14" fill="#ffc93c" stroke="#b5520f" stroke-width="3"/><rect x="30" y="70" width="40" height="14" rx="3" fill="#7a4f2a" stroke="#4a2c14" stroke-width="3"/><path d="M50 22l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#fff6c8"/>`
};
function sticker(id,size){return `<svg viewBox="0 0 100 100" width="${size||80}" height="${size||80}" aria-hidden="true">${ST[id]||''}</svg>`}

const GA={
 'space-quest':`<defs><radialGradient id="gq1" cx=".35" cy=".35"><stop offset="0" stop-color="#7fd0ff"/><stop offset=".6" stop-color="#1f6fd1"/><stop offset="1" stop-color="#0b2f6e"/></radialGradient><radialGradient id="gq2"><stop offset="0" stop-color="#fff7c2"/><stop offset=".5" stop-color="#ffc93c"/><stop offset="1" stop-color="#ff8a1f" stop-opacity="0"/></radialGradient></defs>
  <rect width="320" height="200" fill="#170f3d"/><g fill="#fff">${stars(40,1)}</g>
  <circle cx="40" cy="36" r="70" fill="url(#gq2)"/><circle cx="40" cy="36" r="28" fill="#ffd54a"/>
  <circle cx="190" cy="120" r="56" fill="url(#gq1)"/><path d="M160 96c14-8 26 4 20 14s-24 4-28 12c-4 6 6 16-4 18-10-10-6-36 12-44zM210 140c12-6 26 0 24 10s-18 14-28 8z" fill="#4cc06a"/>
  <path d="M150 168a56 56 0 0 1 0-0" />
  <circle cx="278" cy="58" r="16" fill="#e6e6e6"/><circle cx="273" cy="54" r="3" fill="#bdbdbd"/><circle cx="283" cy="64" r="4" fill="#bdbdbd"/>
  <g transform="translate(78 132) rotate(-35)"><path d="M0-22c9 7 12 18 10 30H-10C-12-4-9-15 0-22z" fill="#f4f6fb"/><circle cx="0" cy="-6" r="5" fill="#58c4ff"/><path d="M-10 4l-8 10 9-1zM10 4l8 10-9-1z" fill="#ff5252"/><path d="M-5 8q5 16 10 0z" fill="#ff9f1c"/></g>`,
 'sky-pilot':`<defs><linearGradient id="gp1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f86e0"/><stop offset="1" stop-color="#bfe3ff"/></linearGradient></defs>
  <rect width="320" height="200" fill="url(#gp1)"/><circle cx="270" cy="42" r="20" fill="#fff6c8"/>
  <g fill="#fff" opacity=".95"><ellipse cx="60" cy="150" rx="60" ry="18"/><ellipse cx="96" cy="140" rx="36" ry="20"/><ellipse cx="250" cy="160" rx="70" ry="20"/><ellipse cx="220" cy="148" rx="30" ry="16"/><ellipse cx="180" cy="70" rx="34" ry="10"/></g>
  <g transform="translate(160 100) rotate(-8)"><path d="M-80 0c0-7 10-12 24-12h86c14 0 22 8 22 12s-8 12-22 12h-86c-14 0-24-5-24-12z" fill="#f4f6fb" stroke="#2b3170" stroke-width="2"/><path d="M-14 2l-26 40h14l38-40zM-14-2l-18-30h12l30 30z" fill="#1e88e5" stroke="#2b3170" stroke-width="2"/><path d="M-78-2l-10-28h12l14 22z" fill="#d7263d"/><g fill="#24334d">${[...Array(9)].map((_,i)=>`<rect x="${-50+i*9}" y="-5" width="4" height="5" rx="1.5"/>`).join('')}</g><path d="M32-6h10l8 6H34z" fill="#1b2740"/><path d="M-6 10h22v8h-22z" fill="#c9ced8"/></g>
  <path d="M0 200 L60 182 L120 192 L190 178 L320 196 V200Z" fill="#e2bf78"/>`,
 'city-driver':`<rect width="320" height="200" fill="#8fd0ff"/><circle cx="280" cy="34" r="16" fill="#fff6c8"/>
  <g><rect x="10" y="40" width="50" height="110" fill="#5f87a8"/><rect x="66" y="70" width="44" height="80" fill="#e6e3dc"/><rect x="116" y="20" width="40" height="130" fill="#7aa3c6"/><rect x="162" y="60" width="54" height="90" fill="#d8c39f"/><rect x="222" y="34" width="44" height="116" fill="#4b6a86"/><rect x="272" y="80" width="44" height="70" fill="#c8b6a2"/></g>
  <g fill="#cde6ff" opacity=".8">${[...Array(36)].map((_,i)=>`<rect x="${16+(i%6)*52}" y="${48+Math.floor(i/6)*16}" width="9" height="8"/>`).join('')}</g>
  <rect y="150" width="320" height="50" fill="#4a4d52"/><path d="M0 175h320" stroke="#e8c64a" stroke-width="3" stroke-dasharray="16 12"/>
  <g transform="translate(150 158)"><path d="M-46 20v-10c0-4 3-7 7-7h8l10-14h36l12 14h8c4 0 7 3 7 7v10z" fill="#ffc928" stroke="#222" stroke-width="2"/><path d="M-17-8h14v12h-24zM1-8h12l10 12H1z" fill="#1b2740"/><rect x="-12" y="-20" width="22" height="8" rx="2" fill="#fff" stroke="#222" stroke-width="1.5"/><circle cx="-26" cy="21" r="8" fill="#222"/><circle cx="28" cy="21" r="8" fill="#222"/><circle cx="-26" cy="21" r="3.5" fill="#bbb"/><circle cx="28" cy="21" r="3.5" fill="#bbb"/></g>
  <g transform="translate(286 104)"><rect x="-4" y="0" width="5" height="46" fill="#3b4048"/><rect x="-8" y="-24" width="13" height="30" rx="3" fill="#1d2026"/><circle cx="-1.5" cy="-17" r="4" fill="#ff2a2a"/><circle cx="-1.5" cy="-8" r="4" fill="#333"/><circle cx="-1.5" cy="1" r="4" fill="#333"/></g>
  <path d="M40 150c2-16 0-26 4-38" stroke="#8a7354" stroke-width="4" fill="none"/><path d="M44 112c-10-8-20-6-26 2 8-4 16-4 26-2zM44 112c8-10 20-8 26 0-8-4-16-4-26 0zM44 112c-12 0-18 8-18 16 6-8 10-12 18-16z" fill="#3f9e4d"/>`,
 'fire-rescue':`<defs><linearGradient id="fr1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff3b0"/><stop offset=".35" stop-color="#ffb020"/><stop offset=".75" stop-color="#ff5a12"/><stop offset="1" stop-color="#d81e00" stop-opacity="0"/></linearGradient></defs>
  <rect width="320" height="200" fill="#ffd2a8"/><rect width="320" height="120" fill="#8fd0ff" opacity=".55"/>
  <g fill="#555" opacity=".55"><circle cx="196" cy="34" r="22"/><circle cx="222" cy="22" r="18"/><circle cx="174" cy="20" r="14"/><circle cx="246" cy="36" r="16"/></g>
  <rect x="150" y="44" width="120" height="110" fill="#c8b6a2"/><g fill="#5f87a8">${[...Array(9)].map((_,i)=>`<rect x="${162+(i%3)*36}" y="${56+Math.floor(i/3)*30}" width="22" height="20"/>`).join('')}</g>
  <path d="M174 98c-10-16 2-30 0-46 14 10 20 24 14 38 6-4 8-10 8-16 10 12 8 28-4 34z" fill="url(#fr1)"/><path d="M226 70c-8-14 2-24 0-36 12 8 16 18 12 30 4-3 6-8 6-12 8 10 6 22-4 26z" fill="url(#fr1)"/>
  <rect y="150" width="320" height="50" fill="#4a4d52"/><path d="M0 178h320" stroke="#e8c64a" stroke-width="3" stroke-dasharray="16 12"/>
  <path d="M100 122q40-70 86-40" fill="none" stroke="#7cc8ff" stroke-width="7" stroke-linecap="round" opacity=".9"/><path d="M100 122q40-70 86-40" fill="none" stroke="#e6f6ff" stroke-width="2.5" stroke-linecap="round"/>
  <g transform="translate(70 158)"><path d="M-58 22v-30h66v-14h28l14 18h6v26z" fill="#e8312a" stroke="#222" stroke-width="2"/><path d="M12 -20h14l11 15h-25z" fill="#1b2740"/><path d="M-54 -14h58" stroke="#e6e9ee" stroke-width="4"/><path d="M-54 -20h58M-48 -20v6M-36 -20v6M-24 -20v6M-12 -20v6M0 -20v6" stroke="#e6e9ee" stroke-width="2"/><rect x="-56" y="4" width="98" height="4" fill="#ffd23f"/><rect x="12" y="-28" width="16" height="6" rx="2" fill="#ff2a2a"/><rect x="28" y="-28" width="8" height="6" rx="2" fill="#2a6bff"/><path d="M26 -14l4 -6 6 2" stroke="#ccc" stroke-width="3" fill="none"/><circle cx="-38" cy="23" r="9" fill="#222"/><circle cx="26" cy="23" r="9" fill="#222"/><circle cx="-38" cy="23" r="4" fill="#bbb"/><circle cx="26" cy="23" r="4" fill="#bbb"/></g>
  <g transform="translate(300 146)"><rect x="-7" y="-14" width="14" height="18" rx="3" fill="#d32f2f" stroke="#222" stroke-width="1.5"/><rect x="-10" y="-18" width="20" height="5" rx="2" fill="#d32f2f" stroke="#222" stroke-width="1.5"/><rect x="-11" y="-9" width="22" height="4" fill="#ccc"/></g>`,
 'planet-smasher':`<defs><radialGradient id="gs1" cx=".4" cy=".4"><stop offset="0" stop-color="#ffab7a"/><stop offset=".7" stop-color="#b8441f"/><stop offset="1" stop-color="#5a1d0a"/></radialGradient><radialGradient id="gs2"><stop offset="0" stop-color="#fffbe6"/><stop offset=".3" stop-color="#ffd166"/><stop offset=".7" stop-color="#ff6b1a"/><stop offset="1" stop-color="#9d0208"/></radialGradient></defs>
  <rect width="320" height="200" fill="#07071a"/><g fill="#fff">${stars(50,7)}</g>
  <circle cx="160" cy="104" r="66" fill="url(#gs1)"/><path d="M160 104l30-40 6 30 34 8-30 16 4 34-28-22-30 22 6-32-30-14 32-6z" fill="url(#gs2)"/>
  <g fill="#ff9f1c"><path d="M228 46l52-40" stroke="#ff9f1c" stroke-width="6" stroke-linecap="round"/><path d="M216 60l40-30" stroke="#ffd166" stroke-width="3" stroke-linecap="round" opacity=".7"/></g><circle cx="226" cy="48" r="12" fill="#7a6a5a"/>
  <g fill="#ffd166">${[...Array(14)].map((_,i)=>`<rect x="${90+((i*53)%150)}" y="${30+((i*37)%140)}" width="5" height="5" transform="rotate(${i*20} ${92+((i*53)%150)} ${32+((i*37)%140)})"/>`).join('')}</g>
  <path d="M40 160q30-60 80-50" stroke="#ff3d6e" stroke-width="4" fill="none" stroke-linecap="round"/>`
};
function stars(n,seed){let out='',s=seed||1;const r=()=>{s=(s*9301+49297)%233280;return s/233280};for(let i=0;i<n;i++)out+=`<circle cx="${(r()*320).toFixed(1)}" cy="${(r()*200).toFixed(1)}" r="${(r()*1.3+.3).toFixed(2)}" opacity="${(.4+r()*.6).toFixed(2)}"/>`;return out}
function gameArt(id){return `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${GA[id]||''}</svg>`}

window.KG_CATALOG={SITE_URL,WHATSNEW,GAMES,STICKERS,AVATARS,STRINGS,art:{avatar,sticker,gameArt}};
})();
