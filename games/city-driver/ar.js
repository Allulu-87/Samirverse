/* City Driver in Arabic. Used only when the player's language is Arabic (see KidsSDK.i18n).
   map: exact English text -> Arabic.  re: sentences with names or numbers in them ($W1 = translate that part).
   words: names of people, places and vehicles that go inside those sentences (and on the 3D signs). */
window.KidsSDK && KidsSDK.i18n({
  map: {
    // top of the page
    "Samir's City Driver": 'سمير سائق المدينة',
    'Drive your taxi around the city. Pick up people and take them where they need to go!': 'قُد التاكسي في المدينة. خذ الركاب معك وأوصلهم إلى حيث يريدون!',
    'Turn sound off': 'أطفئ الصوت',
    'Turn sound on': 'شغّل الصوت',
    'Sound on/off': 'تشغيل الصوت وإيقافه',
    '3D city driving game': 'لعبة قيادة في مدينة ثلاثية الأبعاد',
    'The 3D city needs an internet connection to load. Please connect and reload the page.': 'تحتاج المدينة إلى الإنترنت لتظهر. اتصل بالإنترنت ثم أعد تحميل الصفحة.',

    // game window
    'Get ready to drive!': 'استعد للقيادة!',
    'Coins': 'العملات',
    'Passengers': 'الركاب',
    'Safe driver stars': 'نجوم القيادة الآمنة',
    'Speed': 'السرعة',
    'rides': 'رحلات',
    'safe': 'أمان',
    'km/h': 'كم/س',
    'Change camera': 'غيّر الكاميرا',
    'Steer left': 'لِف يسارًا',
    'Steer right': 'لِف يمينًا',
    'Horn': 'البوق',
    'BEEP': 'بيب',
    'OUT': 'انزل',
    'IN': 'اركب',
    'STOP': 'قف',
    'GO': 'انطلق',
    'Get out of the taxi': 'انزل من التاكسي',
    'Get into the taxi': 'اركب التاكسي',
    'Brake and reverse': 'الفرامل والرجوع للخلف',
    'Gas pedal': 'دوّاسة البنزين',

    // start screen
    'Ready to drive, Samir?': 'هل أنت مستعد للقيادة يا سمير؟',
    'Who are you?': 'من أنت؟',
    'Boy': 'ولد',
    'Yellow cap': 'قبعة صفراء',
    'Girl': 'بنت',
    'Pink dress': 'فستان وردي',
    'Pick your car:': 'اختر سيارتك:',
    'Pick a color:': 'اختر لونًا:',
    'Taxi': 'تاكسي',
    'Takes passengers': 'ينقل الركاب',
    'Supercar': 'سيارة خارقة',
    'Super fast!': 'سريعة جدًا!',
    'Sports car': 'سيارة رياضية',
    'Quick and sporty': 'سريعة ورياضية',
    'Luxury car': 'سيارة فخمة',
    'Big and shiny': 'كبيرة ولامعة',
    'Start driving!': 'ابدأ القيادة!',
    'Buckle up! Red means stop. Green means go.': 'اربط حزام الأمان! الأحمر يعني قف. الأخضر يعني انطلق.',

    // cards under the game
    'How to drive': 'كيف تقود',
    'Press <b>GO</b> to drive, <b>STOP</b> to brake (hold it to go backwards), and the arrows to turn. <b>BEEP</b> honks the horn!':
      'اضغط <b>انطلق</b> لتقود، و<b>قف</b> لتتوقف (اضغط عليه طويلًا لترجع للخلف)، والأسهم لتلف. زر <b>بيب</b> يطلق البوق!',
    'Press <b>OUT</b> to get out and walk, and <b>IN</b> next to your taxi to drive again.':
      'اضغط <b>انزل</b> لتنزل وتمشي، واضغط <b>اركب</b> بجانب التاكسي لتقود من جديد.',
    'Keyboard: <kbd>↑</kbd> <kbd>↓</kbd> <kbd>←</kbd> <kbd>→</kbd>, <kbd>Space</kbd> horn, <kbd>E</kbd> get out / in, <kbd>C</kbd> camera.':
      'لوحة المفاتيح: <kbd>↑</kbd> <kbd>↓</kbd> <kbd>←</kbd> <kbd>→</kbd> للقيادة، <kbd>Space</kbd> للبوق، <kbd>E</kbd> للنزول والركوب، <kbd>C</kbd> للكاميرا.',
    'Traffic lights': 'إشارات المرور',
    'Red means STOP and wait.': 'الأحمر يعني قف وانتظر.',
    'Yellow means slow down.': 'الأصفر يعني خفّف السرعة.',
    'Green means GO.': 'الأخضر يعني انطلق.',
    'Be a safe driver': 'كن سائقًا آمنًا',
    'Wait at red lights and stop for people on the white stripes (the crosswalk). Good drivers earn green safe stars!':
      'انتظر عند الإشارة الحمراء، وتوقف للناس على الخطوط البيضاء (ممر المشاة). السائق الجيد يربح نجوم الأمان الخضراء!',
    'Look at the little map in the corner: drive to the green dot to find your passenger.':
      'انظر إلى الخريطة الصغيرة في الزاوية: اذهب إلى النقطة الخضراء لتجد الراكب.',

    // messages and speech
    'Buckle up, driver! Red means stop. Green means go. Look at the little map and drive to the green dot to find your first passenger.':
      'اربط حزام الأمان أيها السائق! الأحمر يعني قف، والأخضر يعني انطلق. انظر إلى الخريطة الصغيرة واذهب إلى النقطة الخضراء لتجد أول راكب.',
    'Stop the taxi first, then get out.': 'أوقف التاكسي أولًا، ثم انزل.',
    'You got out! Walk around with GO and the arrows. Press IN next to your taxi to drive.':
      'نزلت من التاكسي! امشِ بزر انطلق والأسهم. اضغط اركب بجانب التاكسي لتقود من جديد.',
    'Walk back to your taxi to get in. Look at the little map!': 'ارجع إلى التاكسي لتركب. انظر إلى الخريطة الصغيرة!',
    'Back in the taxi. Buckle up!': 'عدت إلى التاكسي. اربط حزام الأمان!',
    'Red light! Remember: red means STOP.': 'إشارة حمراء! تذكّر: الأحمر يعني قف.',
    'Great! You waited for the green light. +1 safe star': 'رائع! انتظرت الإشارة الخضراء. تم إضافة نجمة أمان',
    'Watch out! Always stop for people on the crosswalk.': 'انتبه! توقف دائمًا للناس على ممر المشاة.',
    'Thank you, driver! You are the best taxi driver in the city!': 'شكرًا أيها السائق! أنت أفضل سائق تاكسي في المدينة!',
    'Great job! Finding your next passenger...': 'أحسنت! نبحث عن الراكب التالي...',
    'Hello! Please take me to the Park. I want to feed the ducks!': 'مرحبًا! خذني إلى الحديقة من فضلك. أريد أن أطعم البط!',
    'To the Hospital, please. My patients are waiting!': 'إلى المستشفى من فضلك. مرضاي ينتظرونني!',
    'To the Bakery, please. The bread is in the oven!': 'إلى المخبز من فضلك. الخبز في الفرن!',
    'Please take me to School. I do not want to be late!': 'خذني إلى المدرسة من فضلك. لا أريد أن أتأخر!',
    'To the Space Museum, please. I am giving a talk about the Moon!': 'إلى متحف الفضاء من فضلك. سأتحدث للناس عن القمر!',
    'To the Fire Station, please. But drive safely!': 'إلى مركز الإطفاء من فضلك. لكن قُد بأمان!',
    'Can you take me to the Toy Shop? It is my birthday!': 'هل تأخذني إلى محل الألعاب؟ اليوم عيد ميلادي!',

    // coin history
    'Safe driving': 'قيادة آمنة',
    'City Driver coin': 'عملة سائق المدينة'
  },
  re: [
    [/^Pick up <b>(.+?)<\/b>! Follow the green dot on the map\.$/, 'خذ <b>$W1</b> معك! اتبع النقطة الخضراء على الخريطة.'],
    [/^(.+?) says: please bring your taxi!$/, '$W1: أحضر التاكسي من فضلك!'],
    [/^Take (.+?) to the <b>(.+?)<\/b>\.$/, 'أوصل $W1 إلى <b>$W2</b>.'],
    [/^Slow down to pick up <b>(.+?)<\/b>!$/, 'خفّف السرعة لتأخذ <b>$W1</b>!'],
    [/^Slow down! You are at the <b>(.+?)<\/b>\.$/, 'خفّف السرعة! وصلت إلى <b>$W1</b>.'],
    [/^Thank you, driver! \+(\d+) coins( and a safe star for careful driving)?$/, m => 'شكرًا أيها السائق! تم إضافة ' + m[1] + ' عملة' + (m[2] ? ' ونجمة أمان لأنك قدت بحذر' : '')],
    [/^Siren! A (.+?) is coming\. Slow down and let it pass!$/, 'صفّارة! $W1 قادمة. خفّف السرعة ودعها تمر!'],
    [/^Well done! You let the (.+?) pass\. \+1 safe star$/, 'أحسنت! أفسحت الطريق لها. تم إضافة نجمة أمان'],
    [/^Car color (\d+)$/, 'لون السيارة $1'],
    [/^(\d+) m$/, '$1 م'],
    [/^Taxi ride to (.+)$/, 'توصيلة إلى $W1']
  ],
  words: {
    'grandma': 'الجدة', 'a doctor': 'الطبيب', 'a chef': 'الطاهي', 'a school kid': 'التلميذ',
    'an astronaut': 'رائد الفضاء', 'a firefighter': 'رجل الإطفاء', 'a little girl': 'الطفلة الصغيرة',
    'ambulance': 'سيارة إسعاف', 'police car': 'سيارة شرطة', 'fire truck': 'سيارة إطفاء',
    'PARK': 'الحديقة', 'HOSPITAL': 'المستشفى', '+ HOSPITAL': '+ المستشفى', 'BAKERY': 'المخبز', 'SCHOOL': 'المدرسة',
    'SPACE MUSEUM': 'متحف الفضاء', 'FIRE STATION': 'مركز الإطفاء', 'TOY SHOP': 'محل الألعاب',
    'CAFE': 'مقهى', 'PHARMACY': 'صيدلية', 'MARKET': 'سوق', 'BOOKS': 'كتب', 'BURGERS': 'برجر',
    'FLOWERS': 'زهور', 'BANK': 'بنك', 'JUICE': 'عصير'
  }
});
