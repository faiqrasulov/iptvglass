// English is the page itself; Russian and Azerbaijani replace it. The choice comes from ?lang=,
// then what the visitor picked before, then the browser's languages. macOS has no Azerbaijani,
// so the AZ install steps keep the English button names people actually see on screen.
(function () {
  var T = {
    ru: {
      "meta.title": "IPTV Glass — быстрый приватный IPTV-плеер для Mac",
      "nav.why": "Почему Glass", "nav.install": "Установка", "nav.tv": "Apple TV", "nav.faq": "Вопросы", "nav.download": "Скачать", "nav.skip": "Перейти к содержанию",
      "hero.eyebrow": "IPTV-плеер для Mac · скоро на Apple TV",
      "hero.h1a": "Ваш плейлист\u00a0—", "hero.h1b": "теперь настоящее\u00a0ТВ.",
      "hero.lead": "Добавьте M3U-ссылку или видеопортал, которые у вас уже есть. IPTV Glass превратит их в каналы с телепрограммой, архивом, фильмами и сериалами — и включит потоки, на которых другие плееры сдаются.",
      "hero.download": "Скачать для Mac",
      "hero.meta": "Бесплатная бета 0.1 · 39 МБ · macOS 14 и новее · Apple Silicon и Intel",
      "hero.assure": "При первом запуске macOS один раз спросит разрешение: бета пока не прошла нотаризацию Apple.",
      "hero.how": "Как это сделать →",
      "os.note": "IPTV Glass — программа для Mac, а это не Mac. Отправьте себе ссылку и скачайте её там.",
      "os.send": "Отправить себе ссылку",
      "os.copied": "Ссылка скопирована. Отправьте её себе и откройте на Mac.",
      "trust.1": "Плейлист — ваш. Каналов в программе нет.", "trust.2": "Без аккаунта и аналитики.", "trust.3": "Бета бесплатная.",
      "mock.groups": "Группы", "mock.all": "Все каналы", "mock.fav": "Избранное", "mock.news": "Новости", "mock.sport": "Спорт", "mock.films": "Кино", "mock.kids": "Детские",
      "mock.p1": "Вечернее шоу", "mock.p2": "Дерби · прямой эфир", "mock.p3": "Вечерние новости", "mock.p4": "Художественный фильм", "mock.p5": "Мультфильмы",
      "mock.n1": "Дневник путешествий", "mock.n2": "Студия после матча", "mock.n3": "Погода", "mock.n4": "Ночной фильм", "mock.n5": "Сказка на ночь",
      "mock.now": "Сейчас", "mock.next": "Далее", "mock.search": "Поиск каналов", "mock.qr": "С телефона", "mock.fcount": "12 000+", "inst.apps": "Программы",
      "mock.playlist": "Мой плейлист", "mock.count": "1 665 каналов", "mock.films2": "Фильмы и сериалы", "mock.recent": "Недавно смотрели",
      "why.kicker": "Для настоящих плейлистов", "why.h2": "Привычные проблемы IPTV — решены.",
      "why.1h": "«Этот поток не открывается»", "why.1p": "Внутри два движка: плеер Apple для обычных каналов и VLC для HEVC и 4K. Glass проверяет поток и выбирает тот, что показывает картинку.",
      "why.2h": "«Опять пустая программа»", "why.2p": "Glass находит бесплатную телепрограмму под ваш плейлист и сопоставляет каналы по названию. На нашем тестовом плейлисте — 1 650 из 1 665 каналов.",
      "why.3h": "«Пропустил начало»", "why.3p": "Смотрите передачу с начала или листайте программу назад — на каналах, для которых провайдер хранит архив.",
      "why.4h": "«Слишком много каналов»", "why.4p": "Группы, избранное, недавние и ⌘K, чтобы найти любой канал по названию. Просмотр программы другого канала не переключает канал.",
      "why.5h": "«Опять оборвалось»", "why.5p": "Каналы переподключаются сами, а после AirPlay картинка продолжается без переключения каналов.",
      "why.6h": "«Кто видит мои ссылки?»", "why.6p": "Никто. Без аккаунта, без аналитики, без нашего сервера. Плейлист и портал остаются на вашем Mac.",
      "more.h2": "И всё остальное, что вы ожидаете",
      "more.1": "Фильмы и сериалы с портала, с продолжением просмотра", "more.2": "Сетка телепрограммы с тем, что идёт сейчас", "more.3": "Перемотка прямого эфира",
      "more.4": "AirPlay на Apple TV", "more.5": "Картинка в картинке", "more.6": "Полный экран со списком каналов у края",
      "more.7": "English, Русский, Azərbaycan dili", "more.8": "Светлая и тёмная тема", "more.9": "Apple Silicon и Intel",
      "inst.kicker": "Установка", "inst.h2": "Три шага, одна минута",
      "inst.sub": "Бета пока не прошла нотаризацию Apple, поэтому macOS один раз попросит подтверждение. После этого программа открывается как любая другая.",
      "inst.1h": "Перетащите в «Программы»", "inst.1p": "Откройте IPTV-Glass.dmg из «Загрузок» и перетащите IPTV Glass на папку «Программы».",
      "inst.2h": "Откройте один раз", "inst.2p": "macOS сообщит, что не может проверить программу. Нажмите «Готово».",
      "inst.started": "Загрузка началась. Теперь три шага:", "inst.dlg": "Приложение «IPTV Glass» не открыто", "inst.done": "Готово", "inst.trash": "Переместить в Корзину",
      "inst.3h": "Разрешите",
      "inst.3p": "<b>macOS 15 и новее:</b> Системные настройки → Конфиденциальность и безопасность → прокрутите вниз → <b>Все равно открыть</b> и подтвердите.",
      "inst.blocked": "Программа «IPTV Glass» заблокирована для защиты Mac.", "inst.anyway": "Все равно открыть",
      "inst.3p14": "<b>macOS 14:</b> щёлкните IPTV Glass в «Программах» с клавишей Control → Открыть → Открыть.",
      "inst.term": "Удобнее через Терминал?", "inst.termp": "После шага 1 эта команда делает то же, что шаги 2 и 3:",
      "inst.then": "Затем вставьте ссылку на плейлист (M3U) или строку портала в открывшемся окне. Готово.",
      "tv.kicker": "Скоро", "tv.h2": "IPTV Glass для Apple TV",
      "tv.p": "Сделан под пульт Siri Remote: свайп — список каналов, вниз — звук и субтитры, вверх — информация с лентой каналов. Плейлист добавляется сканированием кода телефоном, без набора текста пультом.",
      "tv.t1": "Главное меню с плейлистами и недавними каналами", "tv.t2": "Фильмы и сериалы с постерами и продолжением",
      "tv.t3": "Предупреждает, если 4K-канал слишком тяжёлый, и предлагает HD-версию",
      "faq.h2": "Вопросы",
      "faq.1q": "Есть ли в IPTV Glass каналы?", "faq.1a": "Нет. Он воспроизводит плейлист или видеопортал, который у вас уже есть от провайдера. Он не продаёт, не содержит и не даёт ссылок на каналы.",
      "faq.2q": "На каких Mac он работает?", "faq.2a": "На Mac с Apple Silicon (M1 и новее) и на Mac с Intel, с macOS 14 Sonoma и новее.",
      "faq.3q": "Почему macOS предупреждает при первом запуске?", "faq.3a": "Apple проверяет программы из интернета (нотаризация). Бета её пока не прошла — это будет в первом полном выпуске. До тех пор разрешите запуск один раз, как показано выше.",
      "faq.4q": "Что программа отправляет в интернет?", "faq.4a": "Только то, что нужно для воспроизведения: плейлист и потоки от вашего провайдера и, если вы их используете, публичную телепрограмму и логотипы каналов, а также раз в день проверка новой версии на GitHub. Без аккаунта, без аналитики.",
      "faq.5q": "Какие плейлисты подходят?", "faq.5a": "Ссылки M3U и M3U8 (включая ссылки Xtream get.php), файлы плейлистов и строки видеопорталов (portal::…).",
      "faq.6q": "Это бесплатно?", "faq.6a": "Бета бесплатная.",
      "nav.films": "Фильмы",
      "nav.pt": "Mac + Apple TV",
      "pt.kicker": "Mac + Apple TV", "pt.h2": "Включить на Apple TV.",
      "pt.p": "Один клик на Mac отправляет канал в IPTV Glass на Apple TV. Приставка проигрывает его сама, поэтому картинка остаётся плавной — даже на каналах, которые AirPlay показать не может.",
      "pt.small": "Приложение для Apple TV скоро появится. Оно должно быть открыто на телевизоре и использовать тот же плейлист.",
      "pt.btn": "Apple TV", "pt.menu": "Включить на Apple TV", "pt.playing": "Играет на Apple TV",
      "films.kicker": "Видеопорталы", "films.h2": "И фильмы с сериалами.",
      "films.p": "Многие провайдеры дают ещё и библиотеку фильмов и сериалов — её часто называют видеопорталом (VOD). Добавьте строку портала рядом с каналами, и IPTV Glass превратит её в настоящую библиотеку.",
      "films.t1": "Постеры, годы и описания по категориям", "films.t2": "Сезоны и серии каждого сериала",
      "films.t3": "Поиск, фильтры по жанру и году и продолжение с места остановки", "films.t4": "Уже на Mac, скоро на Apple TV",
      "films.win": "Фильмы и сериалы", "films.search": "Поиск фильмов", "films.s1": "Сериал", "films.ep": "С2 · Э4", "films.seasons": "3 сезона",
      "faq.7q": "Что такое видеопортал?", "faq.7a": "Некоторые провайдеры дают, кроме каналов, библиотеку фильмов и сериалов. Она приходит строкой портала, которая начинается с portal::. Вставьте её как ссылку на плейлист — и IPTV Glass покажет библиотеку с постерами, сезонами и сериями.",
      "faq.8q": "Как получать новые версии?", "faq.8a": "Начиная с версии 0.1.1 IPTV Glass раз в день проверяет обновления и обновляется одним нажатием (проверку можно выключить в настройках). Версию 0.1.0 нужно один раз скачать заново с этой страницы.",
      "final.h2": "Готов, когда готов ваш плейлист.",
      "foot.releases": "Все версии",
      "foot.legal": "Часть потоков воспроизводится через VLCKit от VideoLAN (LGPL 2.1); лицензия — внутри программы. Apple TV, AirPlay и Mac — товарные знаки Apple Inc. Названия каналов на картинках вымышлены."
    },
    az: {
      "meta.title": "IPTV Glass — Mac üçün sürətli və məxfi IPTV pleyer",
      "nav.why": "Niyə Glass", "nav.install": "Quraşdırma", "nav.tv": "Apple TV", "nav.faq": "Suallar", "nav.download": "Yüklə", "nav.skip": "Məzmuna keç",
      "hero.eyebrow": "Mac üçün IPTV pleyer · tezliklə Apple TV-də",
      "hero.h1a": "Pleylistiniz", "hero.h1b": "əsl televiziyaya çevrilir.",
      "hero.lead": "Artıq sizdə olan M3U linkini və ya video portalı əlavə edin. IPTV Glass onu teleproqramı, arxivi, filmləri və serialları olan kanallara çevirir, başqa pleyerlərin aça bilmədiyi yayımları da oynadır.",
      "hero.download": "Mac üçün yüklə",
      "hero.meta": "Pulsuz beta 0.1 · 39 MB · macOS 14 və yenisi · Apple Silicon və Intel",
      "hero.assure": "İlk açılışda macOS bir dəfə icazə soruşur, çünki beta hələ Apple-ın notarizasiyasından keçməyib.",
      "hero.how": "Necə edilir →",
      "os.note": "IPTV Glass Mac proqramıdır, bu cihaz isə Mac deyil. Linki özünüzə göndərin və Mac-də yükləyin.",
      "os.send": "Linki Mac-imə göndər",
      "os.copied": "Link kopyalandı. Özünüzə göndərin və Mac-də açın.",
      "trust.1": "Pleylist sizindir. Proqramda kanal yoxdur.", "trust.2": "Hesab yoxdur, analitika yoxdur.", "trust.3": "Beta pulsuzdur.",
      "mock.groups": "Qruplar", "mock.all": "Bütün kanallar", "mock.fav": "Seçilmişlər", "mock.news": "Xəbərlər", "mock.sport": "İdman", "mock.films": "Kino", "mock.kids": "Uşaq",
      "mock.p1": "Axşam şousu", "mock.p2": "Derbi · canlı", "mock.p3": "Axşam xəbərləri", "mock.p4": "Bədii film", "mock.p5": "Cizgi filmləri",
      "mock.n1": "Səyahət gündəliyi", "mock.n2": "Matçdan sonra", "mock.n3": "Hava", "mock.n4": "Gecə filmi", "mock.n5": "Yuxu nağılı",
      "mock.now": "İndi", "mock.next": "Sonra", "mock.search": "Kanal axtarışı", "mock.qr": "Telefondan", "mock.fcount": "12 000+", "inst.apps": "Applications",
      "mock.playlist": "Pleylistim", "mock.count": "1 665 kanal", "mock.films2": "Filmlər və seriallar", "mock.recent": "Son baxılanlar",
      "why.kicker": "Əsl pleylistlər üçün", "why.h2": "Tanış IPTV problemləri — həll olunub.",
      "why.1h": "«Bu yayım açılmır»", "why.1p": "İçəridə iki mühərrik var: adi kanallar üçün Apple pleyeri, HEVC və 4K üçün VLC. Glass yayımı yoxlayır və görüntü göstərəni seçir.",
      "why.2h": "«Teleproqram yenə boşdur»", "why.2p": "Glass pleylistinizə uyğun pulsuz teleproqram tapır və kanalları adla uyğunlaşdırır. Test pleylistimizdə 1 665 kanaldan 1 650-si.",
      "why.3h": "«Əvvəlini qaçırdım»", "why.3p": "Provayderin arxiv saxladığı kanallarda verilişə əvvəldən baxın və ya proqramda geri qayıdın.",
      "why.4h": "«Kanal həddindən çoxdur»", "why.4p": "Qruplar, seçilmişlər, son baxılanlar və istənilən kanalı adla tapmaq üçün ⌘K. Başqa kanalın proqramına baxmaq kanalı dəyişmir.",
      "why.5h": "«Yenə kəsildi»", "why.5p": "Canlı kanallar özləri yenidən qoşulur, AirPlay-dən qayıdanda isə görüntü kanal dəyişmədən davam edir.",
      "why.6h": "«Linklərimi kim görür?»", "why.6p": "Heç kim. Hesab yoxdur, analitika yoxdur, bizim serverimiz yoxdur. Pleylist və portal Mac-inizdə qalır.",
      "more.h2": "Və gözlədiyiniz qalan hər şey",
      "more.1": "Portaldan filmlər və seriallar, qaldığınız yerdən davam", "more.2": "İndi nə getdiyini göstərən teleproqram cədvəli", "more.3": "Canlı yayımı geri çəkmək",
      "more.4": "Apple TV-yə AirPlay", "more.5": "Şəkil içində şəkil", "more.6": "Kənarda kanal siyahısı olan tam ekran",
      "more.7": "English, Русский, Azərbaycan dili", "more.8": "Açıq və tünd görünüş", "more.9": "Apple Silicon və Intel",
      "inst.kicker": "Quraşdırma", "inst.h2": "Üç addım, bir dəqiqə",
      "inst.sub": "Beta hələ Apple-ın notarizasiyasından keçməyib, ona görə macOS bir dəfə təsdiq istəyir. Sonra adi proqram kimi açılır.",
      "inst.1h": "Applications qovluğuna sürükləyin", "inst.1p": "Downloads-dan IPTV-Glass.dmg faylını açın və IPTV Glass-ı Applications qovluğunun üstünə sürükləyin.",
      "inst.2h": "Bir dəfə açın", "inst.2p": "macOS proqramı yoxlaya bilmədiyini deyəcək. Done düyməsini basın.",
      "inst.started": "Yükləmə başladı. İndi üç addım:", "inst.dlg": "“IPTV Glass” Not Opened", "inst.done": "Done", "inst.trash": "Move to Trash",
      "inst.3h": "İcazə verin",
      "inst.3p": "<b>macOS 15 və yenisi:</b> System Settings → Privacy &amp; Security → aşağı sürüşdürün → <b>Open Anyway</b>, sonra təsdiqləyin.",
      "inst.blocked": "“IPTV Glass” was blocked to protect your Mac.", "inst.anyway": "Open Anyway",
      "inst.3p14": "<b>macOS 14:</b> Applications qovluğunda IPTV Glass üzərinə Control düyməsini basıb klikləyin → Open → Open.",
      "inst.term": "Terminal daha rahatdır?", "inst.termp": "1-ci addımdan sonra bu əmr 2-ci və 3-cü addımları əvəz edir:",
      "inst.then": "Sonra açılan pəncərədə pleylist linkini (M3U) və ya portal sətrini yapışdırın. Hazırdır.",
      "tv.kicker": "Tezliklə", "tv.h2": "Apple TV üçün IPTV Glass",
      "tv.p": "Siri Remote üçün hazırlanıb: sürüşdürün — kanal siyahısı, aşağı — səs və altyazılar, yuxarı — kanal zolağı olan məlumat paneli. Pleylisti telefonla kodu skan edərək əlavə edin, pultla yazı yazmadan.",
      "tv.t1": "Pleylistləriniz və son baxılanlar olan əsas menyu", "tv.t2": "Posterlər və davametmə ilə filmlər və seriallar",
      "tv.t3": "4K kanal bu cihaz üçün ağır olanda xəbər verir və HD versiyasını təklif edir",
      "faq.h2": "Suallar",
      "faq.1q": "IPTV Glass-da kanallar varmı?", "faq.1a": "Xeyr. O, provayderinizdən artıq sizdə olan pleylisti və ya video portalı oynadır. Kanal satmır, daxil etmir və kanallara link vermir.",
      "faq.2q": "Hansı Mac-lərdə işləyir?", "faq.2a": "Apple Silicon (M1 və yenisi) və Intel prosessorlu Mac-lərdə, macOS 14 Sonoma və yenisi ilə.",
      "faq.3q": "macOS ilk dəfə niyə xəbərdarlıq edir?", "faq.3a": "Apple internetdən gələn proqramları notarizasiya adlı yoxlamadan keçirir. Beta hələ keçməyib; bu, ilk tam buraxılışla gələcək. O vaxta qədər yuxarıdakı kimi bir dəfə icazə verin.",
      "faq.4q": "İnternetə nə göndərir?", "faq.4a": "Yalnız oynatmaq üçün lazım olanı: provayderinizdən pleylist və yayımlar, istifadə etsəniz, açıq teleproqram və kanal loqoları, bir də gündə bir dəfə GitHub-da yeni versiya yoxlaması. Hesab yoxdur, analitika yoxdur.",
      "faq.5q": "Hansı pleylistlər işləyir?", "faq.5a": "M3U və M3U8 linkləri (Xtream get.php linkləri də), pleylist faylları və video portal sətirləri (portal::…).",
      "faq.6q": "Pulsuzdur?", "faq.6a": "Beta pulsuzdur.",
      "nav.films": "Filmlər",
      "nav.pt": "Mac + Apple TV",
      "pt.kicker": "Mac + Apple TV", "pt.h2": "Apple TV-də oynat.",
      "pt.p": "Mac-də bir klik kanalı Apple TV-dəki IPTV Glass-a göndərir. Qutu onu özü oynadır, buna görə görüntü hamar qalır — hətta AirPlay-in göstərə bilmədiyi kanallarda da.",
      "pt.small": "Apple TV tətbiqi tezliklə gəlir. O, televizorda açıq olmalı və eyni pleylistə malik olmalıdır.",
      "pt.btn": "Apple TV", "pt.menu": "Apple TV-də oynat", "pt.playing": "Apple TV-də oynayır",
      "films.kicker": "Video portallar", "films.h2": "Filmlər və seriallar da.",
      "films.p": "Bir çox provayder kanallardan əlavə filmlər və seriallar kitabxanası da verir — buna çox vaxt video portal (VOD) deyilir. Portal sətrini kanallarınızın yanına əlavə edin, IPTV Glass onu əsl kitabxanaya çevirəcək.",
      "films.t1": "Kateqoriyalar üzrə posterlər, illər və təsvirlər", "films.t2": "Hər serialın mövsümləri və seriyaları",
      "films.t3": "Axtarış, janr və il üzrə filtrlər və qaldığınız yerdən davam", "films.t4": "İndi Mac-də, tezliklə Apple TV-də",
      "films.win": "Filmlər və seriallar", "films.search": "Film axtarışı", "films.s1": "Serial", "films.ep": "M2 · S4", "films.seasons": "3 mövsüm",
      "faq.7q": "Video portal nədir?", "faq.7a": "Bəzi provayderlər kanallardan əlavə filmlər və seriallar kitabxanası da verir. O, portal:: ilə başlayan portal sətri kimi gəlir. Onu pleylist linki kimi yapışdırın, IPTV Glass kitabxananı posterlər, mövsümlər və seriyalarla göstərəcək.",
      "faq.8q": "Yeni versiyaları necə alım?", "faq.8a": "0.1.1 versiyasından başlayaraq IPTV Glass gündə bir dəfə yeniləməni yoxlayır və bir kliklə yenilənir (yoxlamanı ayarlarda söndürmək olar). 0.1.0 versiyasını isə bir dəfə bu səhifədən yenidən yükləyin.",
      "final.h2": "Pleylistiniz hazırdırsa, biz də hazırıq.",
      "foot.releases": "Bütün versiyalar",
      "foot.legal": "Bəzi yayımlar VideoLAN-ın VLCKit kitabxanası ilə oynadılır (LGPL 2.1); lisenziyası proqramın içindədir. Apple TV, AirPlay və Mac Apple Inc.-in ticarət nişanlarıdır. Şəkillərdəki kanal adları uydurmadır."
    }
  };

  var nodes = document.querySelectorAll("[data-i18n],[data-i18n-html]");
  var english = new Map();
  nodes.forEach(function (n) { english.set(n, n.hasAttribute("data-i18n-html") ? n.innerHTML : n.textContent); });
  var englishTitle = document.title;

  function apply(lang) {
    var t = T[lang] || null;
    nodes.forEach(function (n) {
      var key = n.getAttribute("data-i18n") || n.getAttribute("data-i18n-html");
      var html = n.hasAttribute("data-i18n-html");
      var value = t && t[key] != null ? t[key] : english.get(n);
      if (html) n.innerHTML = value; else n.textContent = value;
    });
    document.title = t && t["meta.title"] ? t["meta.title"] : englishTitle;
    document.documentElement.lang = t ? lang : "en";
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === (t ? lang : "en")));
    });
  }

  function pick() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q && (q === "en" || T[q])) return q;
    try { var saved = localStorage.getItem("lang"); if (saved) return saved; } catch (e) {}
    var langs = navigator.languages || [navigator.language || "en"];
    for (var i = 0; i < langs.length; i++) {
      var l = String(langs[i]).slice(0, 2).toLowerCase();
      if (l === "az" || l === "ru" || l === "en") return l;
    }
    return "en";
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      try { localStorage.setItem("lang", b.dataset.lang); } catch (e) {}
      try {
        var u = new URL(location.href); u.searchParams.set("lang", b.dataset.lang);
        history.replaceState(null, "", u);
      } catch (e) {}
      apply(b.dataset.lang);
    });
  });
  apply(pick());
})();
