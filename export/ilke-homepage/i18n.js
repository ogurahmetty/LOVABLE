/* İLKE FREIGHT — homepage i18n (EN / TR / RU)
   Selector-driven so the HTML stays canonical English.
   mode: 'text' = textContent, 'html' = innerHTML (markup inside),
         'tail' = replace only the last text node (keeps swatch/dot spans). */
(function () {
  var KEY = 'ilke-lang';

  var STRINGS = [
    // ── Header / nav
    ['.site-nav a[href="#corridors"]', 'text', { en: 'Corridors', tr: 'Koridorlar', ru: 'Коридоры' }],
    ['.site-nav a[href="#capabilities"]', 'text', { en: 'Why İLKE', tr: 'Neden İLKE', ru: 'Почему İLKE' }],
    ['.site-nav a[href="#process"]', 'text', { en: 'How we work', tr: 'Nasıl çalışırız', ru: 'Как мы работаем' }],
    ['.site-nav a[href="#contact"]', 'text', { en: 'Contact', tr: 'İletişim', ru: 'Контакты' }],
    ['.header-cta', 'text', { en: 'Request a quote', tr: 'Teklif isteyin', ru: 'Запросить расчёт' }],

    // ── Hero
    ['.hero-eyebrow .eyebrow', 'text', {
      en: 'International road freight · İstanbul',
      tr: 'Uluslararası karayolu taşımacılığı · İstanbul',
      ru: 'Международные автоперевозки · Стамбул' }],
    ['#hero-headline', 'html', {
      en: 'The new normal runs <em>by road</em> — and we built our fleet for it.',
      tr: 'Yeni normal <em>karayolundan</em> geçiyor — filomuzu bunun için kurduk.',
      ru: 'Новая реальность движется <em>по дорогам</em> — и наш автопарк создан для этого.' }],
    ['.hero-sub', 'text', {
      en: 'Cross-border road freight between the EU, the CIS and the Gulf — through one hub: İstanbul. We clear the paperwork before the wheels turn.',
      tr: 'AB, BDT ve Körfez arasında sınır ötesi karayolu taşımacılığı — tek merkez: İstanbul. Tekerlekler dönmeden evrakları tamamlarız.',
      ru: 'Трансграничные автоперевозки между ЕС, СНГ и странами Залива — через один хаб: Стамбул. Мы оформляем документы до того, как колёса тронутся.' }],
    ['.hero-actions .btn-solid', 'text', { en: 'Request a quote', tr: 'Teklif isteyin', ru: 'Запросить расчёт' }],
    ['.hero-actions .btn-ghost', 'text', { en: 'Our corridors', tr: 'Koridorlarımız', ru: 'Наши коридоры' }],
    ['.map-legend .legend-item:nth-child(1)', 'tail', { en: 'EU', tr: 'AB', ru: 'ЕС' }],
    ['.map-legend .legend-item:nth-child(2)', 'tail', { en: 'CIS / Central Asia', tr: 'BDT / Orta Asya', ru: 'СНГ / Центральная Азия' }],
    ['.map-legend .legend-item:nth-child(3)', 'tail', { en: 'GCC / Middle East', tr: 'Körfez / Orta Doğu', ru: 'Залив / Ближний Восток' }],
    ['.hero-map-caption .caption', 'text', {
      en: 'Active lanes via İstanbul', tr: 'İstanbul üzerinden aktif hatlar', ru: 'Действующие маршруты через Стамбул' }],

    // ── Corridors
    ['#corridors .eyebrow', 'text', { en: 'The corridors', tr: 'Koridorlar', ru: 'Коридоры' }],
    ['#corridors .section-title', 'text', {
      en: 'Three blocs. One hub. One partner.',
      tr: 'Üç blok. Tek merkez. Tek partner.',
      ru: 'Три региона. Один хаб. Один партнёр.' }],
    ['#corridors .section-lede', 'text', {
      en: 'Most forwarders run one of these regions well. We run all three — because every lane we operate crosses the same hub, and we own what happens there.',
      tr: 'Çoğu forwarder bu bölgelerden yalnızca birini iyi işletir. Biz üçünü birden işletiyoruz — çünkü her hattımız aynı merkezden geçer ve orada olan her şeyin sorumluluğu bizdedir.',
      ru: 'Большинство экспедиторов хорошо работают лишь в одном из этих регионов. Мы работаем во всех трёх — каждый наш маршрут проходит через один хаб, и за всё, что там происходит, отвечаем мы.' }],
    ['.corridor-card:nth-child(1) .corridor-tag', 'tail', { en: 'Corridor 01', tr: 'Koridor 01', ru: 'Коридор 01' }],
    ['.corridor-card:nth-child(1) .corridor-name', 'text', { en: 'European Union', tr: 'Avrupa Birliği', ru: 'Европейский союз' }],
    ['.corridor-card:nth-child(1) .corridor-desc', 'text', {
      en: 'Industrial goods, machinery and project cargo between EU plants and Eastern markets. T1/T2 transit handled at origin, not at the border.',
      tr: 'AB fabrikaları ile Doğu pazarları arasında endüstriyel ürün, makine ve proje yükleri. T1/T2 transit sınırda değil, çıkış noktasında hazırlanır.',
      ru: 'Промышленные грузы, оборудование и проектные грузы между заводами ЕС и восточными рынками. Транзит T1/T2 оформляется в пункте отправки, а не на границе.' }],
    ['.corridor-card:nth-child(2) .corridor-tag', 'tail', { en: 'Corridor 02', tr: 'Koridor 02', ru: 'Коридор 02' }],
    ['.corridor-card:nth-child(2) .corridor-name', 'text', { en: 'CIS & Central Asia', tr: 'BDT & Orta Asya', ru: 'СНГ и Центральная Азия' }],
    ['.corridor-card:nth-child(2) .corridor-desc', 'text', {
      en: 'FTL and consolidated loads across the Caucasus and the steppe — the lanes Western forwarders find hardest to read, and the ones we know best.',
      tr: 'Kafkasya ve bozkır hatlarında FTL ve parsiyel yükler — Batılı forwarderların en zor çözdüğü, bizimse en iyi bildiğimiz hatlar.',
      ru: 'FTL и сборные грузы через Кавказ и степи — маршруты, которые западным экспедиторам труднее всего понять, а мы знаем их лучше всех.' }],
    ['.corridor-card:nth-child(3) .corridor-tag', 'tail', { en: 'Corridor 03', tr: 'Koridor 03', ru: 'Коридор 03' }],
    ['.corridor-card:nth-child(3) .corridor-name', 'text', { en: 'GCC & Middle East', tr: 'Körfez & Orta Doğu', ru: 'Залив и Ближний Восток' }],
    ['.corridor-card:nth-child(3) .corridor-desc', 'text', {
      en: 'Road freight into the Gulf — temperature-controlled, ADR and standard dry — with transit documentation prepared for every border on the route.',
      tr: 'Körfeze karayolu taşımacılığı — frigorifik, ADR ve standart kuru yük — güzergâhtaki her sınır için hazırlanmış transit evraklarıyla.',
      ru: 'Автоперевозки в страны Залива — рефрижераторные, ADR и стандартные сухие грузы — с транзитными документами под каждую границу маршрута.' }],
    ['.hub-line p', 'text', {
      en: 'Every lane crosses one hub: İstanbul. That is where the three corridors become one network.',
      tr: 'Her hat tek bir merkezden geçer: İstanbul. Üç koridor orada tek bir ağa dönüşür.',
      ru: 'Каждый маршрут проходит через один хаб: Стамбул. Именно там три коридора становятся одной сетью.' }],

    // ── Capabilities
    ['#capabilities .eyebrow', 'text', { en: 'Why İLKE', tr: 'Neden İLKE', ru: 'Почему İLKE' }],
    ['#capabilities .section-title', 'text', {
      en: 'Certainty on routes where others offer hope.',
      tr: 'Başkalarının umut vadettiği rotalarda kesinlik.',
      ru: 'Уверенность на маршрутах, где другие предлагают надежду.' }],
    ['#capabilities .section-lede', 'text', {
      en: 'İlke means "principle" in Turkish. It shows in how the work is done: documents right the first time, carriers we have run with for years, and one person who answers.',
      tr: 'Adımız "ilke", işimizi yapma biçimimizdir: ilk seferde doğru evrak, yıllardır birlikte çalıştığımız taşıyıcılar ve telefonu açan tek bir muhatap.',
      ru: 'İlke по-турецки значит «принцип». Это видно в работе: документы верны с первого раза, перевозчики, с которыми мы работаем годами, и один человек, который отвечает за всё.' }],
    ['.cap-block:nth-child(1) .cap-title', 'text', {
      en: 'Documentation that clears first time',
      tr: 'İlk seferde gümrükten geçen evrak',
      ru: 'Документы, проходящие с первого раза' }],
    ['.cap-block:nth-child(1) .cap-desc', 'text', {
      en: "We fill, check and pre-clear the paperwork before dispatch — so the truck doesn't wait at the border while someone fixes a mismatch.",
      tr: 'Evrakları sevkiyattan önce doldurur, kontrol eder ve ön onaydan geçiririz — araç, biri hatayı düzeltirken sınırda beklemez.',
      ru: 'Мы заполняем, проверяем и предварительно согласовываем документы до отправки — грузовик не ждёт на границе, пока кто-то исправляет ошибку.' }],
    ['.cap-block:nth-child(2) .cap-title', 'text', { en: 'Carrier networks', tr: 'Taşıyıcı ağları', ru: 'Сеть перевозчиков' }],
    ['.cap-block:nth-child(2) .cap-desc', 'text', {
      en: 'Established carriers across all three corridors — the EU, the CIS and the Gulf — vetted, insured, and known to us by name. Capacity you can book against, not capacity we hope to find.',
      tr: 'Üç koridorun tamamında — AB, BDT ve Körfezde — yerleşik taşıyıcılar: denetlenmiş, sigortalı ve ismen tanıdığımız. Bulmayı umduğumuz değil, üzerine rezervasyon yapabileceğiniz kapasite.',
      ru: 'Проверенные перевозчики во всех трёх коридорах — ЕС, СНГ и Залив: застрахованные и знакомые нам лично. Мощности, которые можно бронировать, а не надеяться найти.' }],
    ['.cap-block:nth-child(3) .cap-title', 'text', {
      en: 'Transparent lane operations', tr: 'Şeffaf hat operasyonları', ru: 'Прозрачные операции на маршруте' }],
    ['.cap-block:nth-child(3) .cap-desc', 'text', {
      en: 'You know where the truck is, which border is next, and what the documents say. No silence between pickup and delivery.',
      tr: 'Aracın nerede olduğunu, sıradaki sınırı ve evrakların ne dediğini bilirsiniz. Yükleme ile teslimat arasında sessizlik olmaz.',
      ru: 'Вы знаете, где грузовик, какая граница следующая и что в документах. Никакой тишины между загрузкой и доставкой.' }],
    ['.cap-block:nth-child(4) .cap-title', 'text', { en: 'A single point of contact', tr: 'Tek muhatap', ru: 'Один контакт по всем вопросам' }],
    ['.cap-block:nth-child(4) .cap-desc', 'text', {
      en: 'One operator owns your shipment end to end. When you call, the person who answers already knows the lane, the load and the paperwork.',
      tr: 'Sevkiyatınızı baştan sona tek bir operatör üstlenir. Aradığınızda telefonu açan kişi hattı, yükü ve evrakları zaten bilir.',
      ru: 'Вашу перевозку от начала до конца ведёт один оператор. Когда вы звоните, отвечающий уже знает маршрут, груз и документы.' }],

    // ── Process
    ['#process .eyebrow', 'text', { en: 'How we work', tr: 'Nasıl çalışırız', ru: 'Как мы работаем' }],
    ['#process .section-title', 'text', {
      en: 'From enquiry to delivery, one straight line.',
      tr: 'Talepten teslimata, dümdüz bir çizgi.',
      ru: 'От заявки до доставки — одна прямая линия.' }],
    ['.process-step:nth-child(1) .process-num', 'text', { en: 'Step 01', tr: 'Adım 01', ru: 'Шаг 01' }],
    ['.process-step:nth-child(1) .process-title', 'text', { en: 'Enquiry', tr: 'Talep', ru: 'Заявка' }],
    ['.process-step:nth-child(1) .process-desc', 'text', {
      en: 'Send the lane, the load and the dates. You get a firm quote and a named operator — not a ticket number.',
      tr: 'Hattı, yükü ve tarihleri gönderin. Size net bir fiyat ve isimli bir operatör döner — bilet numarası değil.',
      ru: 'Отправьте маршрут, груз и даты. Вы получите твёрдую цену и оператора с именем — а не номер тикета.' }],
    ['.process-step:nth-child(2) .process-num', 'text', { en: 'Step 02', tr: 'Adım 02', ru: 'Шаг 02' }],
    ['.process-step:nth-child(2) .process-title', 'text', {
      en: 'Documentation & compliance', tr: 'Evrak & uyum', ru: 'Документы и соответствие' }],
    ['.process-step:nth-child(2) .process-desc', 'text', {
      en: 'CMR, transit and certificates of origin prepared and checked against every border on the route — before dispatch.',
      tr: 'CMR, transit ve menşe şahadetnameleri güzergâhtaki her sınıra göre hazırlanır ve kontrol edilir — sevkiyattan önce.',
      ru: 'CMR, транзитные документы и сертификаты происхождения готовятся и проверяются под каждую границу маршрута — до отправки.' }],
    ['.process-step:nth-child(3) .process-num', 'text', { en: 'Step 03', tr: 'Adım 03', ru: 'Шаг 03' }],
    ['.process-step:nth-child(3) .process-title', 'text', { en: 'Dispatch', tr: 'Sevkiyat', ru: 'Отправка' }],
    ['.process-step:nth-child(3) .process-desc', 'text', {
      en: 'The truck moves only when the paperwork is ready to clear. Loading confirmed, seals recorded, documents in hand.',
      tr: 'Araç ancak evraklar gümrüğe hazır olduğunda hareket eder. Yükleme teyitli, mühürler kayıtlı, evraklar elde.',
      ru: 'Грузовик выезжает, только когда документы готовы к оформлению. Загрузка подтверждена, пломбы записаны, документы на руках.' }],
    ['.process-step:nth-child(4) .process-num', 'text', { en: 'Step 04', tr: 'Adım 04', ru: 'Шаг 04' }],
    ['.process-step:nth-child(4) .process-title', 'text', {
      en: 'Delivery across corridors', tr: 'Koridorlar boyunca teslimat', ru: 'Доставка через коридоры' }],
    ['.process-step:nth-child(4) .process-desc', 'text', {
      en: "Border by border, you're informed at each crossing. POD returned and archived on delivery.",
      tr: 'Sınır sınır, her geçişte bilgilendirilirsiniz. POD teslimatta iletilir ve arşivlenir.',
      ru: 'Граница за границей — вы в курсе на каждом переходе. POD передаётся и архивируется при доставке.' }],

    // ── Trust strip
    ['.photo-caption', 'text', {
      en: 'Our fleet — 50+ trucks · İstanbul', tr: 'Filomuz — 50+ çekici · İstanbul', ru: 'Наш автопарк — 50+ грузовиков · Стамбул' }],
    ['.trust .eyebrow', 'text', { en: 'The network in numbers', tr: 'Rakamlarla ağımız', ru: 'Сеть в цифрах' }],
    ['.trust .section-title', 'text', {
      en: 'Built for the corridors others avoid.',
      tr: 'Başkalarının kaçındığı koridorlar için kurulduk.',
      ru: 'Создано для коридоров, которых избегают другие.' }],
    ['.stat:nth-child(1) .stat-lbl', 'text', { en: 'Freight corridors', tr: 'Yük koridoru', ru: 'Грузовых коридора' }],
    ['.stat:nth-child(2) .stat-lbl', 'text', { en: 'Countries on active lanes', tr: 'Aktif hatlarda ülke', ru: 'Стран на действующих маршрутах' }],
    ['.stat:nth-child(3) .stat-lbl', 'text', { en: 'Trucks in our own fleet', tr: 'Öz mal çekici', ru: 'Грузовиков в собственном парке' }],
    ['.stat:nth-child(4) .stat-lbl', 'text', { en: 'Hub — İstanbul', tr: 'Merkez — İstanbul', ru: 'Хаб — Стамбул' }],

    // ── Closing CTA + contact card
    ['.closing .eyebrow', 'text', { en: 'Start a lane', tr: 'Bir hat başlatın', ru: 'Запустите маршрут' }],
    ['.closing-headline', 'text', {
      en: "Tell us the lane. We'll tell you exactly how it clears.",
      tr: 'Hattı söyleyin. Nasıl geçeceğini tam olarak söyleyelim.',
      ru: 'Назовите маршрут. Мы точно скажем, как он пройдёт границы.' }],
    ['.closing-sub', 'text', {
      en: "Send the route and the cargo. You'll hear back from an operator who has run it — with a firm quote and the document list, not a brochure.",
      tr: 'Rotayı ve yükü gönderin. Size o hattı bizzat çalışmış bir operatör dönüş yapar — broşürle değil, net fiyat ve evrak listesiyle.',
      ru: 'Отправьте маршрут и груз. Вам ответит оператор, который сам работал на этой линии — с твёрдой ценой и списком документов, а не с брошюрой.' }],
    ['.contact-card-title', 'text', { en: 'Reach an operator', tr: 'Bir operatöre ulaşın', ru: 'Связаться с оператором' }],
    ['.contact-note', 'text', {
      en: 'Replies within business hours · İstanbul (GMT+3)',
      tr: 'Mesai saatleri içinde yanıt · İstanbul (GMT+3)',
      ru: 'Ответ в рабочие часы · Стамбул (GMT+3)' }],

    // ── Footer
    ['.footer-desc', 'text', {
      en: 'International road freight between the EU, the CIS and the Gulf — through İstanbul.',
      tr: 'AB, BDT ve Körfez arasında uluslararası karayolu taşımacılığı — İstanbul üzerinden.',
      ru: 'Международные автоперевозки между ЕС, СНГ и Заливом — через Стамбул.' }],
    ['.footer-col:nth-child(1) .footer-col-title', 'text', { en: 'Corridors', tr: 'Koridorlar', ru: 'Коридоры' }],
    ['.footer-col:nth-child(1) a:nth-of-type(1)', 'text', { en: 'European Union', tr: 'Avrupa Birliği', ru: 'Европейский союз' }],
    ['.footer-col:nth-child(1) a:nth-of-type(2)', 'text', { en: 'CIS & Central Asia', tr: 'BDT & Orta Asya', ru: 'СНГ и Центральная Азия' }],
    ['.footer-col:nth-child(1) a:nth-of-type(3)', 'text', { en: 'GCC & Middle East', tr: 'Körfez & Orta Doğu', ru: 'Залив и Ближний Восток' }],
    ['.footer-col:nth-child(2) .footer-col-title', 'text', { en: 'Contact', tr: 'İletişim', ru: 'Контакты' }],
    ['.footer-col:nth-child(3) .footer-col-title', 'text', { en: 'Base', tr: 'Merkez', ru: 'База' }],
    ['.footer-col:nth-child(3) span:nth-of-type(2)', 'text', { en: 'İstanbul, Türkiye', tr: 'İstanbul, Türkiye', ru: 'Стамбул, Турция' }],
    ['.footer-col:nth-child(3) span:nth-of-type(3)', 'text', { en: 'Hub for three corridors', tr: 'Üç koridorun merkezi', ru: 'Хаб трёх коридоров' }],
    ['.footer-bottom span:nth-of-type(1)', 'text', {
      en: '© 2026 İLKE FREIGHT. All rights reserved.',
      tr: '© 2026 İLKE FREIGHT. Tüm hakları saklıdır.',
      ru: '© 2026 İLKE FREIGHT. Все права защищены.' }],
    ['.footer-bottom span:nth-of-type(2)', 'text', {
      en: 'FTL · LTL · Customs documentation · ADR',
      tr: 'FTL · LTL · Gümrük evrakları · ADR',
      ru: 'FTL · LTL · Таможенная документация · ADR' }]
  ];

  // Country chips — keyed by their English text (stored in data-en on first run)
  var COUNTRIES = {
    'Germany': { tr: 'Almanya', ru: 'Германия' },
    'France': { tr: 'Fransa', ru: 'Франция' },
    'Italy': { tr: 'İtalya', ru: 'Италия' },
    'Poland': { tr: 'Polonya', ru: 'Польша' },
    'Netherlands': { tr: 'Hollanda', ru: 'Нидерланды' },
    'Romania': { tr: 'Romanya', ru: 'Румыния' },
    'Bulgaria': { tr: 'Bulgaristan', ru: 'Болгария' },
    'Russia': { tr: 'Rusya', ru: 'Россия' },
    'Belarus': { tr: 'Belarus', ru: 'Беларусь' },
    'Kazakhstan': { tr: 'Kazakistan', ru: 'Казахстан' },
    'Azerbaijan': { tr: 'Azerbaycan', ru: 'Азербайджан' },
    'Georgia': { tr: 'Gürcistan', ru: 'Грузия' },
    'Uzbekistan': { tr: 'Özbekistan', ru: 'Узбекистан' },
    'Kyrgyzstan': { tr: 'Kırgızistan', ru: 'Кыргызстан' },
    'Turkmenistan': { tr: 'Türkmenistan', ru: 'Туркменистан' },
    'Saudi Arabia': { tr: 'Suudi Arabistan', ru: 'Саудовская Аравия' },
    'UAE': { tr: 'BAE', ru: 'ОАЭ' },
    'Qatar': { tr: 'Katar', ru: 'Катар' },
    'Kuwait': { tr: 'Kuveyt', ru: 'Кувейт' },
    'Iraq': { tr: 'Irak', ru: 'Ирак' },
    'Jordan': { tr: 'Ürdün', ru: 'Иордания' }
  };

  function setTail(el, value) {
    for (var i = el.childNodes.length - 1; i >= 0; i--) {
      var n = el.childNodes[i];
      if (n.nodeType === 3 && n.nodeValue.trim()) { n.nodeValue = value; return; }
    }
    el.appendChild(document.createTextNode(value));
  }

  function apply(lang) {
    document.documentElement.lang = lang;

    STRINGS.forEach(function (s) {
      var el = document.querySelector(s[0]);
      if (!el) return;
      var value = s[2][lang] || s[2].en;
      // Don't fight the Tweaks panel if a non-default headline variant is active
      if (s[0] === '#hero-headline') {
        var v = document.documentElement.dataset.headlineVariant;
        if (v && v !== 'new-normal') return;
      }
      if (s[1] === 'html') el.innerHTML = value;
      else if (s[1] === 'tail') setTail(el, value);
      else el.textContent = value;
    });

    document.querySelectorAll('.corridor-countries li').forEach(function (li) {
      if (!li.dataset.en) li.dataset.en = li.textContent.trim();
      var t = COUNTRIES[li.dataset.en];
      li.textContent = (lang !== 'en' && t && t[lang]) ? t[lang] : li.dataset.en;
    });

    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.classList.toggle('is-active', b.dataset.lang === lang);
      b.setAttribute('aria-pressed', b.dataset.lang === lang ? 'true' : 'false');
    });

    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  window.__ilkeApplyLang = function () {
    var saved;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    apply(saved === 'tr' || saved === 'ru' ? saved : 'en');
  };

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.lang-btn');
    if (b && b.dataset.lang) apply(b.dataset.lang);
  });

  window.__ilkeApplyLang();
})();
